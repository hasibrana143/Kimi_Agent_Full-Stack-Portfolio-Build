import { useEffect, useState } from "react";
import { onCLS, onFID, onLCP, onFCP, onTTFB, onINP } from "web-vitals";
import { sendEvent } from "@/components/Analytics";

interface WebVitalsData {
  name: string;
  value: number;
  delta?: number;
  id: string;
  navigationType?: string;
}

interface PerformanceMetrics {
  cls: number;
  fid: number;
  lcp: number;
  fcp: number;
  ttfb: number;
  inp: number;
}

export function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    cls: 0,
    fid: 0,
    lcp: 0,
    fcp: 0,
    ttfb: 0,
    inp: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const reportWebVitals = (metric: WebVitalsData) => {
      setMetrics((prev) => ({
        ...prev,
        [metric.name.toLowerCase()]: Math.round(metric.value),
      }));

      // Send to analytics
      sendEvent("web_vitals", {
        category: "Performance",
        action: metric.name,
        value: Math.round(metric.value),
        custom_parameters: {
          metric_name: metric.name,
          metric_value: metric.value,
          metric_delta: metric.delta,
          metric_id: metric.id,
          navigation_type: metric.navigationType,
          timestamp: new Date().toISOString(),
        },
      });

      // Log to console in development
      if (import.meta.env.DEV) {
        console.log(`${metric.name}: ${metric.value}ms`);
      }
    };

    try {
      // Track Core Web Vitals
      onCLS(reportWebVitals);
      onFID(reportWebVitals);
      onLCP(reportWebVitals);
      onFCP(reportWebVitals);
      onTTFB(reportWebVitals);
      onINP(reportWebVitals);

      setIsLoading(false);
    } catch (error) {
      console.error("Failed to initialize performance monitoring:", error);
      setHasError(true);
      setIsLoading(false);

      // Track error
      sendEvent("performance_monitor_error", {
        category: "Error",
        action: "Performance Monitor Error",
        label: String(error),
        custom_parameters: {
          error_message: error instanceof Error ? error.message : String(error),
          error_stack: error instanceof Error ? error.stack : undefined,
        },
      });
    }

    // Monitor long tasks
    if ("PerformanceObserver" in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.duration > 50) {
              // Only track tasks longer than 50ms
              sendEvent("long_task", {
                category: "Performance",
                action: "Long Task",
                value: Math.round(entry.duration),
                custom_parameters: {
                  task_duration: entry.duration,
                  task_name: entry.name,
                  start_time: entry.startTime,
                },
              });
            }
          }
        });

        observer.observe({ entryTypes: ["longtask"] });
      } catch (error) {
        console.warn("Failed to monitor long tasks:", error);
      }
    }

    // Monitor memory usage (if available)
    if ("memory" in performance) {
      const checkMemoryUsage = () => {
        const memoryInfo = (performance as any).memory;
        if (memoryInfo) {
          const memoryUsage = {
            used: Math.round(memoryInfo.usedJSHeapSize / 1024 / 1024), // MB
            total: Math.round(memoryInfo.totalJSHeapSize / 1024 / 1024), // MB
            limit: Math.round(memoryInfo.jsHeapSizeLimit / 1024 / 1024), // MB
          };

          // Track high memory usage
          if (memoryInfo.usedJSHeapSize > memoryInfo.jsHeapSizeLimit * 0.8) {
            sendEvent("high_memory_usage", {
              category: "Performance",
              action: "High Memory Usage",
              value: memoryUsage.used,
              custom_parameters: memoryUsage,
            });
          }
        }
      };

      // Check memory usage every 30 seconds
      const memoryInterval = setInterval(checkMemoryUsage, 30000);

      // Initial check
      checkMemoryUsage();

      return () => {
        clearInterval(memoryInterval);
      };
    }
  }, []);

  // Performance debugging component (hidden by default)
  if (import.meta.env.DEV) {
    return (
      <div className="fixed bottom-4 right-4 z-50 bg-black/80 backdrop-blur-sm rounded-lg p-4 text-white text-xs font-mono opacity-50 hover:opacity-100 transition-opacity">
        <div className="font-bold mb-2">Performance Metrics</div>
        <div className="space-y-1">
          <div>LCP: {metrics.lcp}ms</div>
          <div>FID: {metrics.fid}ms</div>
          <div>CLS: {metrics.cls.toFixed(3)}</div>
          <div>FCP: {metrics.fcp}ms</div>
          <div>TTFB: {metrics.ttfb}ms</div>
          <div>INP: {metrics.inp}ms</div>
        </div>
        {isLoading && <div className="mt-2 text-yellow-400">Loading...</div>}
        {hasError && (
          <div className="mt-2 text-red-400">Error loading metrics</div>
        )}
      </div>
    );
  }

  return null; // This component doesn't render anything in production
}
