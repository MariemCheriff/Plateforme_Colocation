import { useLayoutEffect, useRef, useCallback } from "react";

/** Card */
export const ScrollStackItem = ({ children, itemClassName = "" }) => (
  <div
    className={`scroll-stack-card relative w-full h-72 sm:h-80 my-6 sm:my-8 p-6 sm:p-10 rounded-[28px] sm:rounded-[36px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] box-border origin-top will-change-transform ${itemClassName}`.trim()}
    style={{ backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
  >
    {children}
  </div>
);

/** Stack */
const ScrollStack = ({
  children,
  className = "",
  // spacing/behavior
  compact = true,              // ⬅️ make the section short/tight
  itemDistance = 24,           // gap between stacked cards
  itemScale = 0.025,           // per-card pre-scale
  itemStackDistance = 14,      // vertical offset per card while stacked
  stackPosition = "35%",       // where the stack sits in viewport
  scaleEndPosition = "25%",
  baseScale = 0.92,
  rotationAmount = 0,          // per-card rotation while stacking
  blurAmount = 0.6,            // blur for deeper cards
  onStackComplete,
}) => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const lastTransformsRef = useRef(new Map());
  const tickingRef = useRef(false);
  const completedRef = useRef(false);

  const parsePercentage = useCallback((value, viewportHeight) => {
    if (typeof value === "string" && value.includes("%")) {
      return (parseFloat(value) / 100) * viewportHeight;
    }
    return parseFloat(value) || 0;
  }, []);

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

  const update = useCallback(() => {
    tickingRef.current = false;

    const container = containerRef.current;
    if (!container) return;

    const viewportH = window.innerHeight;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // Container metrics
    const rect = container.getBoundingClientRect();
    const containerStart = scrollY + rect.top;
    const containerH = container.offsetHeight;

    const stackPx = parsePercentage(stackPosition, viewportH);
    const endScalePx = parsePercentage(scaleEndPosition, viewportH);

    // End sentinel OR computed compact end near container end
    const endEl = container.querySelector(".scroll-stack-end");
    const endDocTop = endEl
      ? endEl.getBoundingClientRect().top + scrollY
      : containerStart + Math.max(containerH - viewportH * 0.3, 0); // ⬅️ compact release ~near bottom

    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      const cardDocTop = card.getBoundingClientRect().top + scrollY;

      // scale progress
      const triggerStart = cardDocTop - stackPx - itemStackDistance * i;
      const triggerEnd = cardDocTop - endScalePx;
      const scaleT = clamp01((scrollY - triggerStart) / (triggerEnd - triggerStart || 1));

      const targetScale = baseScale + i * itemScale;
      const scale = 1 - scaleT * (1 - targetScale);

      // pin window
      const pinStart = triggerStart;
      const pinEnd = endDocTop;
      const isPinned = scrollY >= pinStart && scrollY <= pinEnd;

      let translateY = 0;
      if (isPinned) {
        translateY = scrollY - cardDocTop + stackPx + itemStackDistance * i;
      } else if (scrollY > pinEnd) {
        translateY = pinEnd - cardDocTop + stackPx + itemStackDistance * i;
      }

      const rotation = rotationAmount ? i * rotationAmount * scaleT : 0;

      // blur depth
      let blur = 0;
      if (blurAmount) {
        let topIdx = 0;
        for (let j = 0; j < cardsRef.current.length; j++) {
          const jCard = cardsRef.current[j];
          if (!jCard) continue;
          const jDocTop = jCard.getBoundingClientRect().top + scrollY;
          const jStart = jDocTop - stackPx - itemStackDistance * j;
          if (scrollY >= jStart) topIdx = j;
        }
        if (i < topIdx) blur = Math.max(0, (topIdx - i) * blurAmount);
      }

      const newT = {
        translateY: Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        rotation: Math.round(rotation * 100) / 100,
        blur: Math.round(blur * 100) / 100,
      };

      const last = lastTransformsRef.current.get(i);
      const changed =
        !last ||
        Math.abs(last.translateY - newT.translateY) > 0.1 ||
        Math.abs(last.scale - newT.scale) > 0.001 ||
        Math.abs(last.rotation - newT.rotation) > 0.1 ||
        Math.abs(last.blur - newT.blur) > 0.1;

      if (changed) {
        const transform = `translate3d(0, ${newT.translateY}px, 0) scale(${newT.scale}) rotate(${newT.rotation}deg)`;
        card.style.transform = transform;
        card.style.filter = newT.blur > 0 ? `blur(${newT.blur}px)` : "";
        lastTransformsRef.current.set(i, newT);
      }

      // notify on last card
      if (i === cardsRef.current.length - 1) {
        const inView = scrollY >= pinStart && scrollY <= pinEnd;
        if (inView && !completedRef.current) {
          completedRef.current = true;
          onStackComplete?.();
        } else if (!inView && completedRef.current) {
          completedRef.current = false;
        }
      }
    });
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    onStackComplete,
    parsePercentage,
  ]);

  const onScroll = useCallback(() => {
    if (!tickingRef.current) {
      tickingRef.current = true;
      requestAnimationFrame(update);
    }
  }, [update]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    cardsRef.current = Array.from(container.querySelectorAll(".scroll-stack-card"));

    cardsRef.current.forEach((card, i, arr) => {
      if (i < arr.length - 1) card.style.marginBottom = `${itemDistance}px`;
      card.style.willChange = "transform, filter";
      card.style.transformOrigin = "top center";
      card.style.backfaceVisibility = "hidden";
      card.style.transform = "translateZ(0)";
      card.style.webkitTransform = "translateZ(0)";
      card.style.perspective = "1000px";
      card.style.webkitPerspective = "1000px";
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // first paint
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      lastTransformsRef.current.clear();
      cardsRef.current = [];
      completedRef.current = false;
      tickingRef.current = false;
    };
  }, [onScroll, itemDistance]);

  return (
    <section
      ref={containerRef}
      className={[
        "relative w-full",
        compact ? "py-10 sm:py-12" : "py-[20vh]",
        className,
      ].join(" ")}
      /* section height now is = cards' height + small vertical padding */
    >
      <div className={compact ? "px-4 sm:px-6 lg:px-12" : "px-6 sm:px-10 lg:px-20"}>
        {children}
        <div className="scroll-stack-end w-full h-px" />
      </div>
    </section>
  );
};

export default ScrollStack;
