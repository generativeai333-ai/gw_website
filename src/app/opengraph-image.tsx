import { ImageResponse } from "next/og";

export const alt = "GrowWhats — AI Email & WhatsApp Marketing Platform";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #FFFFFF 0%, #FFF7F4 55%, #F5F7F9 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#1D334A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FF7A59",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            GW
          </div>
          <div style={{ display: "flex", fontSize: "34px", fontWeight: 800 }}>
            <span style={{ color: "#2E475D" }}>Grow</span>
            <span style={{ color: "#FF7A59" }}>Whats</span>
          </div>
        </div>

        {/* Main Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "#FCECE7",
              color: "#FF7A59",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            AI-Powered Email &amp; WhatsApp Marketing
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.12,
              color: "#2E475D",
              letterSpacing: "-0.02em",
            }}
          >
            Turn Every Conversation Into Growth.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#516F90",
            }}
          >
            Create engaging email campaigns, connect on the official WhatsApp
            Business Platform, and automate customer journeys in one place.
          </div>
        </div>

        {/* Footer Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #EAF0F4",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#516F90",
            fontWeight: 600,
          }}
        >
          <span>growwhats.com</span>
          <span style={{ color: "#00BDA5" }}>Email + WhatsApp + AI Automation</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
