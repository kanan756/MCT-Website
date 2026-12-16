"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

interface ContentProtectionConfig {
  masterContentProtection?: boolean;
  disableRightClick?: boolean;
  disableTextSelection?: boolean;
  disableCopyPaste?: boolean;
  disableImageDrag?: boolean;
  disableDevToolsShortcuts?: boolean;
  disablePrinting?: boolean;
}

export default function ContentProtectionGuard() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname?.startsWith("/admin") || pathname?.startsWith("/aws-admin")) {
      return;
    }

    let cleanup: (() => void) | undefined;

    fetch("/aws-admin/api/content-protection")
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg: ContentProtectionConfig | null) => {
        if (!cfg) return;
        const allOn = Boolean(cfg.masterContentProtection);
        const noRightClick = allOn || Boolean(cfg.disableRightClick);
        const noSelect = allOn || Boolean(cfg.disableTextSelection);
        const noCopy = allOn || Boolean(cfg.disableCopyPaste);
        const noDrag = allOn || Boolean(cfg.disableImageDrag);
        const noDevTools = allOn || Boolean(cfg.disableDevToolsShortcuts);
        const noPrint = allOn || Boolean(cfg.disablePrinting);

        const onContext = (e: MouseEvent) => {
          if (noRightClick) e.preventDefault();
        };
        const onSelect = (e: Event) => {
          if (noSelect) e.preventDefault();
        };
        const onCopy = (e: ClipboardEvent) => {
          if (noCopy) e.preventDefault();
        };
        const onDrag = (e: DragEvent) => {
          if (noDrag && (e.target as HTMLElement)?.tagName === "IMG") {
            e.preventDefault();
          }
        };
        const onKeyDown = (e: KeyboardEvent) => {
          if (!noDevTools) return;
          const key = e.key.toUpperCase();
          if (
            e.key === "F12" ||
            ((e.ctrlKey || e.metaKey) && e.shiftKey && ["I", "J", "C"].includes(key)) ||
            ((e.ctrlKey || e.metaKey) && ["U", "S", "C"].includes(key))
          ) {
            e.preventDefault();
          }
        };

        if (noSelect) {
          document.body.style.userSelect = "none";
          document.body.style.webkitUserSelect = "none";
        }

        let printStyle: HTMLStyleElement | null = null;
        if (noPrint) {
          printStyle = document.createElement("style");
          printStyle.textContent = "@media print { body { display: none !important; } }";
          document.head.appendChild(printStyle);
        }

        document.addEventListener("contextmenu", onContext);
        document.addEventListener("selectstart", onSelect);
        document.addEventListener("copy", onCopy);
        document.addEventListener("cut", onCopy);
        document.addEventListener("dragstart", onDrag);
        document.addEventListener("keydown", onKeyDown);

        cleanup = () => {
          document.removeEventListener("contextmenu", onContext);
          document.removeEventListener("selectstart", onSelect);
          document.removeEventListener("copy", onCopy);
          document.removeEventListener("cut", onCopy);
          document.removeEventListener("dragstart", onDrag);
          document.removeEventListener("keydown", onKeyDown);
          document.body.style.userSelect = "";
          document.body.style.webkitUserSelect = "";
          if (printStyle && printStyle.parentNode) {
            printStyle.parentNode.removeChild(printStyle);
          }
        };
      })
      .catch(() => {});

    return () => {
      if (cleanup) cleanup();
    };
  }, [pathname]);

  return null;
}
