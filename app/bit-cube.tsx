import { useEffect, useRef } from "react";
import { createCubeRenderer } from "./cube-renderer";

export default function BitCube({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const setPaused = useRef<(value: boolean) => void>(null);

  useEffect(() => {
    const surface = canvas.current!;
    const context = surface.getContext("2d");
    if (!context) return;
    const draw = createCubeRenderer(context);

    let stopped = true;
    let visible = false;
    let frame = 0;
    let previous = 0;
    let time = 0;
    let turn = 0;
    let targetTurn = 0;
    // Keep the last drag angle when the temporary hover tilt settles.
    let rotation = 0;
    let tilt = 0;
    let targetTilt = 0;
    let spread = 0;
    let targetSpread = 0;
    let drag: { id: number; start: number; angle: number } | null = null;

    function animate(now: number) {
      const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
      previous = now;
      time += dt;
      const ease = 1 - Math.exp(-dt * (drag ? 19 : 7));
      turn += (targetTurn - turn) * ease;
      tilt += (targetTilt - tilt) * ease;
      spread += (targetSpread - spread) * (1 - Math.exp(-dt * 6));
      draw(time, turn, tilt, spread);
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!stopped && visible && !document.hidden) {
        frame = requestAnimationFrame(animate);
      }
    }

    function release() {
      if (drag && surface.hasPointerCapture(drag.id)) {
        surface.releasePointerCapture(drag.id);
      }
      drag = null;
      targetTurn = rotation;
      targetTilt = 0;
      targetSpread = 0;
    }

    function down(event: PointerEvent) {
      if (stopped || !event.isPrimary || event.button !== 0) return;
      surface.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, start: event.clientX, angle: turn };
      rotation = turn;
      targetTurn = turn;
      targetSpread = 1;
    }

    function move(event: PointerEvent) {
      if (stopped || !event.isPrimary) return;
      if (drag && drag.id === event.pointerId) {
        const distance = (event.clientX - drag.start) / surface.clientWidth;
        rotation = drag.angle + distance * 5;
        targetTurn = rotation;
      } else if (event.pointerType === "mouse") {
        targetSpread = 0.35;
        targetTurn =
          rotation + (event.offsetX / surface.clientWidth - 0.5) * 0.65;
        targetTilt = event.offsetY / surface.clientHeight - 0.5;
      }
    }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, Math.max(1.5, window.devicePixelRatio));
      surface.width = Math.min(1400, Math.round(surface.clientWidth * ratio));
      surface.height = Math.round((surface.width * 6) / 7);
      draw(time, turn, tilt, spread);
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    setPaused.current = (value) => {
      stopped = value;
      if (stopped) release();
      sync();
    };
    resize.observe(surface);
    observer.observe(surface);
    document.addEventListener("visibilitychange", sync);
    surface.addEventListener("pointerdown", down);
    surface.addEventListener("pointermove", move);
    surface.addEventListener("lostpointercapture", release);
    surface.addEventListener("pointerleave", release);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      surface.removeEventListener("pointerdown", down);
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("lostpointercapture", release);
      surface.removeEventListener("pointerleave", release);
    };
  }, []);

  useEffect(() => setPaused.current?.(paused), [paused]);

  return (
    <div className="art" aria-hidden="true">
      <div className="field" />
      <canvas ref={canvas} width="700" height="600" />
    </div>
  );
}
