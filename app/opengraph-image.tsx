import { ImageResponse } from "next/og";
import { INVESTIGATION_COUNT } from "@/content/stats";

export const alt = "Preem Pareva, Product Analyst in AdTech: I find out why a metric moved, prove the fix, and build the monitor.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview for WhatsApp, LinkedIn and Slack: name, role, what I do, and proof.
export default function OgImage() {
  const proof = [
    { v: "~5% → ~0.4%", l: "false alarm resolved" },
    { v: "39 → 5", l: "alerts in a replayed week" },
    { v: INVESTIGATION_COUNT, l: "investigations written up" },
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0b",
          color: "#f3f0e8",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 700, letterSpacing: 2 }}>
            PREEM PAREVA
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#c8ff3d" }} />
          </div>
          <div style={{ fontSize: 22, color: "#9a9aa2", letterSpacing: 3 }}>PRODUCT ANALYST · ADTECH · MUMBAI</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
          <div>I find out why a metric moved,</div>
          <div>prove the fix with an experiment,</div>
          <div style={{ display: "flex", color: "#c8ff3d" }}>and build the monitor.</div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {proof.map((p) => (
            <div
              key={p.l}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "18px 22px",
                border: "1px solid #2a2a30",
                borderRadius: 18,
                background: "#141416",
              }}
            >
              <div style={{ fontSize: 40, fontWeight: 700, color: "#c8ff3d" }}>{p.v}</div>
              <div style={{ fontSize: 22, color: "#9a9aa2" }}>{p.l}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
