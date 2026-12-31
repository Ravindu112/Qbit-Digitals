import { useEffect, useRef } from "react";
import { createCubeRenderer } from "./cube-renderer";

export default function BitCube() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current!;
    const context = surface.getContext("2d");
    if (!context) return;
    const draw = createCubeRenderer(context);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let visible = false;
    let frame = 0;
    let previous = 0;
    let time = 0;
    const rotation = new DOMMatrix();
    let turn = 0;
    let targetTurn = 0;
    let tilt = 0;
    let targetTilt = 0;
    let spread = 0;
    let targetSpread = 0;
    let drag: { id: number; x: number; y: number } | null = null;

    function render() {
      const hover = new DOMMatrix().rotateSelf(tilt, turn, 0);
      draw(time, hover.multiplySelf(rotation), spread);
    }

    function animate(now: number) {
      const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
      previous = now;
      if (!drag && !reducedMotion.matches) time += dt;
      const ease = 1 - Math.exp(-dt * 7);
      turn += (targetTurn - turn) * ease;
      tilt += (targetTilt - tilt) * ease;
      spread += (targetSpread - spread) * (1 - Math.exp(-dt * 6));
      render();
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible && !document.hidden) {
        frame = requestAnimationFrame(animate);
      }
    }

    function release() {
      if (drag && surface.hasPointerCapture(drag.id)) {
        surface.releasePointerCapture(drag.id);
      }
      drag = null;
      targetTurn = 0;
      targetTilt = 0;
      targetSpread = 0;
    }

    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      surface.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      rotation.preMultiplySelf(new DOMMatrix().rotateSelf(tilt, turn, 0));
      turn = targetTurn = 0;
      tilt = targetTilt = 0;
      targetSpread = 1;
    }

    function move(event: PointerEvent) {
      if (!event.isPrimary) return;
      if (drag && drag.id === event.pointerId) {
        // Apply each movement in screen space, even when the cube is upside down.
        const degrees = 300 / surface.clientWidth;
        const dx = (event.clientX - drag.x) * degrees;
        const dy = (event.clientY - drag.y) * degrees;
        rotation.preMultiplySelf(new DOMMatrix().rotateSelf(-dy, dx, 0));
        drag.x = event.clientX;
        drag.y = event.clientY;
      } else if (event.pointerType === "mouse" && !reducedMotion.matches) {
        targetSpread = 0.35;
        targetTurn = (event.offsetX / surface.clientWidth - 0.5) * 37;
        targetTilt = (0.5 - event.offsetY / surface.clientHeight) * 28;
      }
    }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, Math.max(1.5, window.devicePixelRatio));
      surface.width = Math.min(1400, Math.round(surface.clientWidth * ratio));
      surface.height = Math.round((surface.width * 6) / 7);
      render();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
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

  return (
    <div className="art" aria-hidden="true">
      <div className="field" />
      <canvas ref={canvas} width="700" height="600" />
    </div>
  );
}
