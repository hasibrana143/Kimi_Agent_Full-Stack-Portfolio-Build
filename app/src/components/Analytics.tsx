import { useEffect, useState } from "react";
import { useWebVitals, type WebVitalsData } from "@/hooks/useWebVitals";
import { io } from "socket.io-client";

// Extend Window interface for gtag
declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, unknown>,
    ) => void;
  }
}

interface AnalyticsEvent {
  event?: string;
  category?: string;
  action?: string;
  label?: string;
  value?: number;
  custom_parameters?: Record<string, unknown>;
}

interface UserInteraction {
  type: "click" | "scroll" | "hover" | "focus" | "blur";
  element: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

export function Analytics() {
  const [, setUserInteractions] = useState<UserInteraction[]>([]);
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.on("visitorCount", (count: number) => {
      setVisitorCount(count);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Track web vitals
  useWebVitals({
    onReport: (data: WebVitalsData) => {
      // Send web vitals to analytics
      sendEvent("web_vitals_report", {
        event: "web_vitals_report",
        category: "Performance",
        action: "Core Web Vitals",
        custom_parameters: { ...data } as Record<string, unknown>,
      });
    },
  });

  // Track page views
  useEffect(() => {
    const pagePath = window.location.pathname + window.location.search;

    // Google Analytics 4
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("config", "GA_MEASUREMENT_ID", {
        page_path: pagePath,
        page_title: document.title,
        custom_map: {
          dimension1: "theme",
          dimension2: "device_type",
          dimension3: "session_duration",
        },
      });
    }

    // Custom analytics
    sendEvent("page_view", {
      event: "page_view",
      category: "Navigation",
      action: "Page View",
      label: pagePath,
      custom_parameters: {
        title: document.title,
        theme: "dark",
        device_type:
          /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent,
          )
            ? "mobile"
            : "desktop",
        timestamp: new Date().toISOString(),
      },
    });
  }, []);

  // Track user interactions
  useEffect(() => {
    // Use refs to avoid stale closures
    const sessionDurationRef = { current: 0 };
    const userInteractionsRef = { current: [] as UserInteraction[] };

    const updateUserInteractions = (interactions: UserInteraction[]) => {
      userInteractionsRef.current = interactions;
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const interaction: UserInteraction = {
        type: "click",
        element: getElementSelector(target),
        timestamp: Date.now(),
        metadata: {
          tagName: target.tagName,
          className: target.className,
          id: target.id,
          textContent: target.textContent?.slice(0, 50),
        },
      };

      const newInteractions = [
        ...userInteractionsRef.current.slice(-99),
        interaction,
      ];
      updateUserInteractions(newInteractions);
      setUserInteractions(newInteractions);

      // Track specific button clicks
      if (target.tagName === "BUTTON" || target.closest("button")) {
        const button =
          target.tagName === "BUTTON" ? target : target.closest("button")!;
        const buttonText = button.textContent?.trim() || "Unknown Button";

        sendEvent("button_click", {
          event: "button_click",
          category: "User Interaction",
          action: "Button Click",
          label: buttonText,
          custom_parameters: {
            button_selector: getElementSelector(button),
            button_classes: button.className,
            button_id: button.id,
          },
        });
      }

      // Track link clicks
      if (target.tagName === "A" || target.closest("a")) {
        const link = target.tagName === "A" ? target : target.closest("a")!;
        const href = link.getAttribute("href") || "";

        sendEvent("link_click", {
          event: "link_click",
          category: "User Interaction",
          action: "Link Click",
          label: href,
          custom_parameters: {
            link_text: link.textContent?.trim(),
            link_target: (link as HTMLAnchorElement).target,
            is_external:
              href.startsWith("http") &&
              !href.includes(window.location.hostname),
          },
        });
      }
    };

    const handleScroll = () => {
      const scrollDepth = Math.round(
        (window.scrollY / document.documentElement.scrollHeight) * 100,
      );

      // Track scroll depth milestones
      if (scrollDepth % 25 === 0) {
        sendEvent("scroll_depth", {
          event: "scroll_depth",
          category: "User Interaction",
          action: "Scroll Depth",
          value: scrollDepth,
          custom_parameters: {
            scroll_depth_percent: scrollDepth,
            viewport_height: window.innerHeight,
            document_height: document.documentElement.scrollHeight,
          },
        });
      }
    };

    const handleBeforeUnload = () => {
      // Send final analytics before page unload using refs to get current values
      sendEvent("session_end", {
        event: "session_end",
        category: "Session",
        action: "Session End",
        value: sessionDurationRef.current,
        custom_parameters: {
          session_duration_seconds: sessionDurationRef.current,
          total_interactions: userInteractionsRef.current.length,
          scroll_depth: Math.round(
            (window.scrollY / document.documentElement.scrollHeight) * 100,
          ),
        },
      });
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  // Track time on page
  useEffect(() => {
    const startTime = Date.now();

    return () => {
      const timeOnPage = Math.round((Date.now() - startTime) / 1000);

      sendEvent("time_on_page", {
        event: "time_on_page",
        category: "Engagement",
        action: "Time on Page",
        value: timeOnPage,
        custom_parameters: {
          time_on_page_seconds: timeOnPage,
          page_url: window.location.href,
          page_title: document.title,
        },
      });
    };
  }, []);

  // Track form interactions
  useEffect(() => {
    const handleFormSubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement;
      const formId = form.id || form.name || "Unknown Form";

      sendEvent("form_submit", {
        event: "form_submit",
        category: "User Interaction",
        action: "Form Submit",
        label: formId,
        custom_parameters: {
          form_selector: getElementSelector(form),
          form_action: form.action,
          form_method: form.method,
          form_fields_count: form.elements.length,
        },
      });
    };

    document.addEventListener("submit", handleFormSubmit);

    return () => {
      document.removeEventListener("submit", handleFormSubmit);
    };
  }, []);

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 px-3 py-1.5 bg-dark-light/80 backdrop-blur-md border border-dark-lighter rounded-full shadow-glow pointer-events-none transition-all duration-300">
      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
      <span className="text-[10px] font-medium text-white uppercase tracking-wider">
        {visitorCount} Live {visitorCount === 1 ? "Visitor" : "Visitors"}
      </span>
    </div>
  );
}

// Helper function to get a unique selector for an element
function getElementSelector(element: Element): string {
  if (element.id) {
    return `#${element.id}`;
  }

  if (element.className) {
    return `${element.tagName.toLowerCase()}.${element.className.split(" ").join(".")}`;
  }

  return element.tagName.toLowerCase();
}

// Send analytics event
export function sendEvent(eventName: string, data: AnalyticsEvent) {
  // Google Analytics 4
  if (typeof window !== "undefined" && window.gtag) {
    const gtagParams: Record<string, unknown> = {};
    if (data.category) gtagParams.event_category = data.category;
    if (data.label) gtagParams.event_label = data.label;
    if (data.value) gtagParams.value = data.value;
    if (data.custom_parameters) {
      Object.assign(gtagParams, data.custom_parameters);
    }
    window.gtag("event", eventName, gtagParams);
  }

  // Custom analytics endpoint
  if (typeof window !== "undefined") {
    const body: Record<string, unknown> = {
      event: eventName,
      timestamp: new Date().toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent,
    };
    if (data.category) body.category = data.category;
    if (data.action) body.action = data.action;
    if (data.label) body.label = data.label;
    if (data.value) body.value = data.value;
    if (data.custom_parameters) body.custom_parameters = data.custom_parameters;

    fetch("/api/analytics/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {
      // Silently ignore analytics errors
    });
  }
}
