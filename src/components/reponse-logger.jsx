"use client";

import { useEffect } from "react";

export function ResponseLogger() {
  useEffect(() => {
    const requestId = document.querySelector('meta[name="x-request-id"]')?.getAttribute("content");
    
    if (requestId) {
      fetch("/api/logger", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          level: "info",
          requestId,
          response: {
            url: window.location.href,
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString(),
            referrer: document.referrer,
            title: document.title,
          },
        }),
      }).catch((error) => {
        console.warn("Failed to log response:", error);
      });
    }
  }, []);

  return null;
}