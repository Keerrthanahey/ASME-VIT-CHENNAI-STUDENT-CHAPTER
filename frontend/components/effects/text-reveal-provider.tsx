"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const TEXT_SELECTOR = "h1, h2, h3, h4, p, blockquote, figcaption, li, a, button, label, small, dt, dd, th, td, span, strong, em, b, i, code, .asme-chat-message, .asme-chat-text";

export function TextRevealProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Keep reveal/typewriter effects on public chapter pages only.
    // Auth and dashboard screens should render their text normally.
    const privateRoute = /(?:^|\/)(?:login|signup|sign-up|register|dashboard)(?:\/|$)/i.test(pathname);
    const root = rootRef.current;
    if (privateRoute) return;
    if (!root) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("asme-text-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });

    const observeText = (scope: ParentNode) => {
      const candidates = Array.from(scope.querySelectorAll<HTMLElement>(TEXT_SELECTOR));
      if (scope instanceof HTMLElement && scope.matches(TEXT_SELECTOR)) candidates.unshift(scope);
      candidates.forEach((element) => {
        if (element.closest("[data-no-text-reveal]") || element.classList.contains("asme-text-reveal")) return;
        if (element.parentElement?.closest(TEXT_SELECTOR)) return;
        if (!element.textContent?.trim()) return;
        element.classList.add("asme-text-reveal");
        const length = element.textContent.trim().length;
        const steps = Math.min(120, Math.max(10, length));
        const duration = Math.min(2.8, Math.max(0.55, length * 0.018));
        element.style.setProperty("--asme-type-steps", String(steps));
        element.style.setProperty("--asme-type-duration", duration + "s");
        observer.observe(element);
      });
    };

    observeText(root);
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) observeText(node.matches(TEXT_SELECTOR) ? node.parentElement ?? root : node);
        });
      });
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return <div ref={rootRef} className="asme-text-motion-root">{children}</div>;
}
