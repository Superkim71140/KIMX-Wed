export interface WebVitalsMetric {
  id: string;
  name: "CLS" | "FCP" | "FID" | "INP" | "LCP" | "TTFB";
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  delta: number;
  pathname: string;
  deviceClass: "desktop" | "mobile" | "unknown";
}

export function validateWebVitalsMetric(payload: unknown): payload is WebVitalsMetric {
  if (!payload || typeof payload !== "object") return false;
  const p = payload as Record<string, unknown>;
  const names = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
  const ratings = ["good", "needs-improvement", "poor"];
  const deviceClasses = ["desktop", "mobile", "unknown"];

  return (
    typeof p.id === "string" &&
    typeof p.name === "string" &&
    names.includes(p.name) &&
    typeof p.value === "number" &&
    typeof p.rating === "string" &&
    ratings.includes(p.rating) &&
    typeof p.delta === "number" &&
    typeof p.pathname === "string" &&
    typeof p.deviceClass === "string" &&
    deviceClasses.includes(p.deviceClass)
  );
}
