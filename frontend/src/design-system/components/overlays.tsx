/**
 * Overlays — Drawer (UI 3.4)
 * Wrappers do projeto (nenhuma lib externa). Estrutura sem lógica de negócio.
 */
import { ReactNode } from "react";
import { colors, motion, spacing, typography } from "../tokens";

/* ------------------------------ Drawer ---------------------------------- */

export interface DrawerProps {
  open: boolean;
  title?: string;
  onClose?: () => void;
  side?: "right" | "left";
  children: ReactNode;
}

export function Drawer({ open, title, onClose, side = "right", children }: DrawerProps) {
  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        display: "flex",
        justifyContent: side === "right" ? "flex-end" : "flex-start",
      }}
    >
      <div
        onClick={onClose}
        style={{ position: "absolute", inset: 0, background: "color-mix(in srgb, var(--color-bg) 72%, transparent)", backdropFilter: "blur(3px)" }}
      />
      <aside
        style={{
          position: "relative",
          width: 460,
          maxWidth: "94vw",
          height: "100%",
          background: `linear-gradient(180deg, ${colors.surface} 0%, color-mix(in srgb, ${colors.surfaceAlt} 32%, ${colors.surface}) 100%)`,
          borderLeft: side === "right" ? `1px solid ${colors.border}` : "none",
          borderRight: side === "left" ? `1px solid ${colors.border}` : "none",
          boxShadow: "-18px 0 42px rgba(0,0,0,0.28)",
          display: "flex",
          flexDirection: "column",
          animation: `drawer-in ${motion.duration.normal} ${motion.easing.standard}`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: spacing["4"],
            borderBottom: `1px solid ${colors.border}`,
            background: `linear-gradient(180deg, ${colors.surface} 0%, color-mix(in srgb, ${colors.surfaceAlt} 32%, ${colors.surface}) 100%)`,
            position: "sticky",
            top: 0,
            zIndex: 1,
          }}
        >
          <span style={{ fontWeight: typography.weight.semibold, color: colors.textPrimary, fontSize: typography.size.xs, textTransform: "uppercase", letterSpacing: "0.04em" }}>{title}</span>
          {onClose && (
            <button onClick={onClose} style={closeBtn} aria-label="Fechar">✕</button>
          )}
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: spacing["4"] }}>{children}</div>
      </aside>
      <style>{`@keyframes drawer-in { from { opacity:0; transform: translateX(24px);} to { opacity:1; transform:none;} }`}</style>
    </div>
  );
}

const closeBtn = {
  background: "transparent",
  border: "none",
  color: colors.textMuted,
  cursor: "pointer",
  fontSize: typography.size.lg,
  transition: motion.transition.fast,
};
