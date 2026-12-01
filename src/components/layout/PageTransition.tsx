import { Outlet } from "@tanstack/react-router";

/**
 * Render one route at a time. Animating a live Outlet on exit duplicates the incoming
 * page and its forms while the previous wrapper is leaving.
 */
export function PageTransition() {
  return (
    <div className="min-h-[50vh]">
      <Outlet />
    </div>
  );
}
