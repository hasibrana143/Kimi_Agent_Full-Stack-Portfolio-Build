 import { useEffect, useState } from "react";
import { onCLS, onFID, onFCP, onLCP, onTTFB, type Metric } from "web-vitals";

export interface WebVitalsData {
  cls: number;
  fid: number;
  fcp: number;
  lcp: number;
  ttfb: number;
  scores: {
    cls: "good" | "needs-improvement" | "poor";
    fid: "good" | "needs-improvement" | "poor";
    fcp: "good" | "needs-improvement" | "poor";
    lcp: "good" | "needs-improvement" | "poor";
    ttfb: "good" | "needs-improvement" | "poor";
  };
}

interface UseWebVitalsOptions {
  onMetric?: (metric: Metric) => void;
  onReport?: (data: WebVitalsData) => void;
  thresholds?: {
    cls?: number;
    fid?: number;
    fcp?: number;
    lcp?: number;
    ttfb?: number;
  };
}

function getScore(
  value: number,
  thresholds: { good: number; poor: number },
): "good" | "needs-improvement" | "poor" {
  if (value <= thresholds.good) return "good";
  if (value <= thresholds.poor) return "needs-improvement";
  return "poor";
}

function calculateScores(
  metrics: Omit<WebVitalsData, "scores">,
): WebVitalsData["scores"] {
  return {
    cls: getScore(metrics.cls, { good: 0.1, poor: 0.25 }),
    fid: getScore(metrics.fid, { good: 100, poor: 300 }),
    fcp: getScore(metrics.fcp, { good: 1800, poor: 3000 }),
    lcp: getScore(metrics.lcp, { good: 2500, poor: 4000 }),
    ttfb: getScore(metrics.ttfb, { good: 800, poor: 1800 }),
  };
}

export function useWebVitals(options: UseWebVitalsOptions = {}) {
  const [vitals, setVitals] = useState<WebVitalsData>({
    cls: 0,
    fid: 0,
    fcp: 0,
    lcp: 0,
    ttfb: 0,
    scores: {
      cls: "good",
      fid: "good",
      fcp: "good",
      lcp: "good",
      ttfb: "good",
    },
  });

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const metrics: Partial<Omit<WebVitalsData, "scores">> = {};
    let metricsCount = 0;
    const totalMetrics = 5;

    const handleMetric = (metric: Metric) => {
      try {
        const value = metric.value;

        switch (metric.name) {
          case "CLS":
            metrics.cls = value;
            break;
          case "FID":
            metrics.fid = value;
            break;
          case "FCP":
            metrics.fcp = value;
            break;
          case "LCP":
            metrics.lcp = value;
            break;
          case "TTFB":
            metrics.ttfb = value;
            break;
        }

        metricsCount++;

        // Call custom handler if provided
        if (options.onMetric) {
          options.onMetric(metric);
        }

        // Send to Google Analytics if available
        if (typeof window !== "undefined" && window.gtag) {
          window.gtag("event", metric.name, {
            value: Math.round(metric.name === "CLS" ? value * 1000 : value),
            metric_id: metric.id,
            metric_value: value,
            event_category: "Web Vitals",
            event_label: metric.name,
            custom_map: {
              theme: "dark",
              device_type:
                /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                  navigator.userAgent,
                )
                  ? "mobile"
                  : "desktop",
            },
          });
        }

        // Send to custom analytics endpoint
        if (typeof window !== "undefined") {
          fetch("/api/analytics/web-vitals", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              metric: metric.name,
              value: value,
              id: metric.id,
              timestamp: new Date().toISOString(),
              url: window.location.href,
              userAgent: navigator.userAgent,
              theme: "dark",
            }),
            // Use keepalive to ensure the request is sent even if the page is unloading
            keepalive: true,
          }).catch((error) => {
            console.warn("Failed to send web vital to analytics:", error);
          });
        }

        // Check if all metrics have been collected
        if (
          metricsCount >= totalMetrics &&
          metrics.cls !== undefined &&
          metrics.fid !== undefined &&
          metrics.fcp !== undefined &&
          metrics.lcp !== undefined &&
          metrics.ttfb !== undefined
        ) {
          const vitalsData: WebVitalsData = {
            cls: metrics.cls!,
            fid: metrics.fid!,
            fcp: metrics.fcp!,
            lcp: metrics.lcp!,
            ttfb: metrics.ttfb!,
            scores: calculateScores(metrics as Omit<WebVitalsData, "scores">),
          };

          setVitals(vitalsData);
          setIsLoading(false);

          // Call custom report handler if provided
          if (options.onReport) {
            options.onReport(vitalsData);
          }

          // Log performance summary
          console.log("Web Vitals Summary:", vitalsData);
        }
      } catch (error) {
        console.error("Error handling web vital:", error);
        setHasError(true);
        setIsLoading(false);
      }
    };

    // Start collecting metrics
    try {
      onCLS(handleMetric);
      onFID(handleMetric);
      onFCP(handleMetric);
      onLCP(handleMetric);
      onTTFB(handleMetric);
    } catch (error) {
      console.error("Error initializing web vitals:", error);
      setHasError(true);
      setIsLoading(false);
    }

    // Timeout after 30 seconds
    const timeoutId = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false);
        console.warn("Web vitals collection timed out");
      }
    }, 30000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [options.onMetric, options.onReport]);

  // Performance improvement suggestions
  const suggestions = {
    cls:
      vitals.scores.cls === "poor"
        ? "Reduce layout shifts by using fixed dimensions for images and avoiding DOM manipulations that change element positions."
        : null,
    fid:
      vitals.scores.fid === "poor"
        ? "Reduce input delay by breaking up long tasks and optimizing JavaScript execution."
        : null,
    fcp:
      vitals.scores.fcp === "poor"
        ? "Improve First Contentful Paint by optimizing server response time, reducing render-blocking resources, and using resource hints."
        : null,
    lcp:
      vitals.scores.lcp === "poor"
        ? "Optimize Largest Contentful Paint by optimizing images, using a CDN, and improving server response times."
        : null,
    ttfb:
      vitals.scores.ttfb === "poor"
        ? "Reduce Time to First Byte by using a CDN, optimizing server performance, and implementing caching strategies."
        : null,
  };

  return {
    vitals,
    isLoading,
    hasError,
    suggestions,
    // Helper functions
    getScoreColor: (metric: keyof WebVitalsData["scores"]) => {
      const score = vitals.scores[metric];
      switch (score) {
        case "good":
          return "text-green-400";
        case "needs-improvement":
          return "text-yellow-400";
        case "poor":
          return "text-red-400";
        default:
          return "text-gray-400";
      }
    },
    getScoreIcon: (metric: keyof WebVitalsData["scores"]) => {
      const score = vitals.scores[metric];
      switch (score) {
        case "good":
          return "🟢";
        case "needs-improvement":
          return "🟡";
        case "poor":
          return "🔴";
        default:
          return "⚪";
      }
    },
  };
}

// Utility function to format metric values
export function formatMetricValue(
  value: number,
  metric: keyof WebVitalsData,
): string {
  switch (metric) {
    case "cls":
      return (value * 1000).toFixed(0) + "ms";
    case "fid":
    case "fcp":
    case "lcp":
    case "ttfb":
      return value.toFixed(0) + "ms";
    default:
      return value.toFixed(2);
  }
}

// Utility function to get performance insights
export function getPerformanceInsights(vitals: WebVitalsData): string[] {
  const insights: string[] = [];

  if (vitals.scores.cls === "poor") {
    insights.push(
      "High layout shift detected. Consider optimizing images and avoiding dynamic content injection.",
    );
  }

  if (vitals.scores.lcp === "poor") {
    insights.push(
      "Slow Largest Contentful Paint. Optimize images and consider using a CDN.",
    );
  }

  if (vitals.scores.fid === "poor") {
    insights.push(
      "High input delay detected. Break up long-running JavaScript tasks.",
    );
  }

  if (vitals.scores.ttfb === "poor") {
    insights.push(
      "Slow server response time. Consider using a CDN and optimizing server performance.",
    );
  }

  if (vitals.scores.fcp === "poor") {
    insights.push(
      "Slow First Contentful Paint. Reduce render-blocking resources and optimize critical CSS.",
    );
  }

  if (insights.length === 0) {
    insights.push("Great performance! Your Core Web Vitals are looking good.");
  }

  return insights;
}
