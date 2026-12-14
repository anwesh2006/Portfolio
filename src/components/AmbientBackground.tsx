import { Circle, Crosshair, Plus } from "lucide-react";

export function AmbientBackground() {
  return (
    <div className="ambient-background pointer-events-none fixed inset-0 z-0 select-none overflow-hidden" aria-hidden="true">
      <div className="ambient-grid" />
      <Crosshair className="ambient-figure ambient-figure-crosshair" strokeWidth={0.65} />
      <Circle className="ambient-figure ambient-figure-circle" strokeWidth={0.6} />
      <Plus className="ambient-figure ambient-figure-plus" strokeWidth={0.85} />
    </div>
  );
}
