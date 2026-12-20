"use client";

import { useEffect, useRef } from "react";

const TEXT_SELECTOR = "h1, h2, h3, h4, p, blockquote, figcaption";

export function TextRevealProvider({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("asme-text-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    const observeText = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>(TEXT_SELECTOR).forEach((element) => {
        if (
          element.closest("nav, footer, [role='dialog'], [data-no-text-reveal]") ||
          element.classList.contains("asme-text-reveal")
        ) return;

        element.classList.add("asme-text-reveal");
        const siblings = element.parentElement
          ? Array.from(element.parentElement.children).filter((child) =>
              child.matches(TEXT_SELECTOR)
            )
          : [];
        const stagger = Math.min(Math.max(siblings.indexOf(element), 0), 5) * 65;
        element.style.setProperty("--asme-text-delay", `${stagger}ms`);
        observer.observe(element);
      });
    };

    observeText(root);
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches(TEXT_SELECTOR)) {
              observeText(node.parentElement ?? root);
            } else {
              observeText(node);
            }
          }
        });
      });
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return <div ref={rootRef} className="asme-text-motion-root">{children}</div>;
}
