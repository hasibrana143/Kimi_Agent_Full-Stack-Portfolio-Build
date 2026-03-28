const CACHE_NAME = "portfolio-dark-v1";
const urlsToCache = ["/", "/offline.html", "/manifest.json"];

// Install event - cache resources
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Opened cache");
      return cache.addAll(urlsToCache);
    }),
  );

  // Skip waiting and activate immediately
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log("Deleting old cache:", cacheName);
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );

  // Claim clients immediately
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return (
          response ||
          fetch(event.request).then((response) => {
            // Don't cache non-successful responses
            if (
              !response ||
              response.status !== 200 ||
              response.type !== "basic"
            ) {
              return response;
            }

            // Clone the response
            const responseToCache = response.clone();

            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });

            return response;
          })
        );
      })
      .catch(() => {
        // Network request failed, try to get from cache
        if (event.request.destination === "document") {
          return caches.match("/offline.html");
        }

        // For images, try to return a placeholder
        if (event.request.destination === "image") {
          return new Response(
            '<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#1a1a1a"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#ff5a65" font-family="Arial, sans-serif" font-size="16">Offline</text></svg>',
            {
              headers: { "Content-Type": "image/svg+xml" },
            },
          );
        }
      }),
  );
});

// Background sync for offline form submissions
self.addEventListener("sync", (event) => {
  if (event.tag === "contact-form-submission") {
    event.waitUntil(handleContactFormSubmission());
  }
});

async function handleContactFormSubmission() {
  try {
    const cache = await caches.open(CACHE_NAME);
    const requests = await cache.keys();

    for (const request of requests) {
      if (request.url.includes("/api/contact")) {
        const response = await fetch(request);

        if (response.ok) {
          // Remove from cache after successful submission
          await cache.delete(request);

          // Notify user
          self.clients.matchAll().then((clients) => {
            clients.forEach((client) => {
              client.postMessage({
                type: "FORM_SUBMITTED",
                message: "Your message has been sent successfully!",
              });
            });
          });
        }
      }
    }
  } catch (error) {
    console.error("Failed to handle contact form submission:", error);
  }
}

// Push notifications
self.addEventListener("push", (event) => {
  const options = {
    body: event.data
      ? event.data.text()
      : "New notification from your portfolio!",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    vibrate: [200, 100, 200],
    tag: "portfolio-notification",
    actions: [
      {
        action: "view",
        title: "View Portfolio",
        icon: "/icon-192.png",
      },
      {
        action: "dismiss",
        title: "Dismiss",
        icon: "/icon-192.png",
      },
    ],
  };

  event.waitUntil(
    self.registration.showNotification("Alex Chen Portfolio", options),
  );
});

// Handle notification clicks
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  if (event.action === "view") {
    event.waitUntil(clients.openWindow("/"));
  }
});

// Periodic background sync for updates
self.addEventListener("periodicsync", (event) => {
  if (event.tag === "content-update") {
    event.waitUntil(updateContent());
  }
});

async function updateContent() {
  try {
    // Fetch latest content from server
    const response = await fetch("/api/content/latest");
    const data = await response.json();

    // Update cache with new content
    const cache = await caches.open(CACHE_NAME);

    // Update cached content
    for (const item of data.items) {
      await cache.add(item.url);
    }

    console.log("Content updated successfully");
  } catch (error) {
    console.error("Failed to update content:", error);
  }
}
