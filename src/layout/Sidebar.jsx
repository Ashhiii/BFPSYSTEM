
import {
  HiOutlineClipboardList,
  HiOutlineDocumentText,
  HiOutlineRefresh,
  HiOutlineTrash,
  HiOutlineViewGrid,
  HiOutlineBadgeCheck,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi";

import bfpLogo from "../assets/logo/bfp-logo.png";

import {
  sidebarWrapOpen,
  sidebarWrapClosed,
  navBtn,
} from "./shellStyles";

import LockButton from "./LockButton";

export default function Sidebar({
  collapsed,
  setCollapsed,
  active,
  navigate,
  onLock,
}) {
  const wrapStyle = collapsed
    ? sidebarWrapClosed
    : sidebarWrapOpen;

  const iconStyle = {
    fontSize: 20,
    color: "#fff",
  };

  const sectionLabel = {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: 1,
    color: "#fcd34d",
    opacity: 0.9,
    padding: collapsed ? "10px 6px" : "12px 16px 4px",
    textTransform: "uppercase",
  };

  const christmasNav = (isActive) => ({
    ...navBtn(isActive, collapsed),
    transition: "all 0.25s ease",
    borderLeft: isActive
      ? "3px solid #fbbf24"
      : "3px solid transparent",
    background: isActive
      ? "rgba(22,101,52,0.35)"
      : "transparent",
  });

  // GENERATE SNOWFLAKES
  const snowflakes = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 12 + 8}px`,
    duration: `${Math.random() * 8 + 6}s`,
    delay: `${Math.random() * 10}s`,
    opacity: Math.random() * 0.5 + 0.2,
  }));

  // COLLAPSE BUTTON
  const toggleButtonStyle = {
    position: "absolute",
    top: 450,
    right: -15,
    width: 30,
    height: 30,
    borderRadius: "50%",
    background: "#fbbf24",
    border: "2px solid rgba(255,255,255,0.7)",
    color: "#7f1d1d",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    zIndex: 20,
    boxShadow: "0 3px 10px rgba(0,0,0,0.25)",
    transition: "all 0.25s ease",
    padding: 0,
  };

  return (
    <aside
      style={{
        ...wrapStyle,
        background: `
          linear-gradient(
            180deg,
            #991b1b 0%,
            #7f1d1d 55%,
            #450a0a 100%
          )
        `,
        borderRight: "1px solid rgba(251,191,36,0.35)",
        position: "relative",
        overflow: "visible",
        boxShadow: "4px 0 20px rgba(0,0,0,0.18)",
      }}
    >
      {/* CHRISTMAS TOP ACCENT */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background:
            "linear-gradient(90deg, #dc2626, #fbbf24, #15803d, #dc2626)",
          zIndex: 3,
        }}
      />

      {/* ANIMATED FALLING SNOWFLAKES */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {snowflakes.map((snow) => (
          <span
            key={snow.id}
            style={{
              position: "absolute",
              top: -30,
              left: snow.left,
              fontSize: snow.size,
              color: "#fff",
              opacity: snow.opacity,
              pointerEvents: "none",
              userSelect: "none",
              animation: `sidebarSnowfall ${snow.duration} ${snow.delay} linear infinite`,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* SNOWFLAKE ANIMATION STYLE */}
      <style>
        {`
          @keyframes sidebarSnowfall {
            0% {
              transform: translateY(-30px) rotate(0deg);
            }

            100% {
              transform: translateY(110vh) rotate(360deg);
            }
          }
        `}
      </style>

      {/* STATIC SNOWFLAKE DECORATIONS */}
      <div
        style={{
          position: "absolute",
          top: 85,
          right: -15,
          fontSize: 65,
          color: "#fff",
          opacity: 0.07,
          pointerEvents: "none",
        }}
      >
        ❄
      </div>

      <div
        style={{
          position: "absolute",
          top: "45%",
          left: -15,
          fontSize: 55,
          color: "#fff",
          opacity: 0.06,
          pointerEvents: "none",
        }}
      >
        ❄
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 100,
          right: -10,
          fontSize: 55,
          color: "#fbbf24",
          opacity: 0.06,
          pointerEvents: "none",
        }}
      >
        ✦
      </div>

      {/* LOGO SECTION */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: collapsed
            ? "16px 10px 12px"
            : "16px 12px 12px",
          justifyContent: collapsed
            ? "center"
            : "flex-start",
          borderBottom: "1px solid rgba(255,255,255,0.15)",
          marginBottom: 8,
          width: collapsed ? "auto" : "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* BFP LOGO WITH SANTA HAT */}
        <div
          style={{
            position: "relative",
            width: collapsed ? 40 : 48,
            height: collapsed ? 40 : 48,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              overflow: "hidden",
              border: "2px solid #fbbf24",
              background: "rgba(255,255,255,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 12px rgba(251,191,36,0.4)",
            }}
          >
            <img
              src={bfpLogo}
              alt="BFP Logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          {/* SANTA HAT */}
          <div
            style={{
              position: "absolute",
              top: collapsed ? -12 : -13,
              right: collapsed ? -4 : -5,
              width: 31,
              height: 29,
              transform: "rotate(22deg)",
              pointerEvents: "none",
              zIndex: 5,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 5,
                width: 0,
                height: 0,
                borderLeft: "11px solid transparent",
                borderRight: "11px solid transparent",
                borderBottom: "25px solid #dc2626",
                filter:
                  "drop-shadow(1px 2px 2px rgba(0,0,0,0.3))",
              }}
            />

            <div
              style={{
                position: "absolute",
                bottom: 3,
                left: 1,
                width: 27,
                height: 7,
                borderRadius: 5,
                background: "#fff",
                boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
              }}
            />

            <div
              style={{
                position: "absolute",
                top: -2,
                right: 1,
                width: 9,
                height: 9,
                borderRadius: "50%",
                background: "#fff",
                boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
              }}
            />
          </div>
        </div>

        {/* SYSTEM TITLE */}
        {!collapsed && (
          <div style={{ lineHeight: 1.15 }}>
            <div
              style={{
                fontWeight: 950,
                fontSize: 14,
                color: "#fff",
                letterSpacing: 0.5,
              }}
            >
              BFP SYSTEM
            </div>

            <div
              style={{
                fontSize: 10,
                opacity: 0.8,
                color: "#fff",
              }}
            >
              Bureau of Fire Protection
            </div>
          </div>
        )}
      </div>

      {/* DASHBOARD */}
      <div
        style={christmasNav(active.dashboard)}
        onClick={() => navigate("/app/dashboard")}
      >
        <HiOutlineViewGrid style={iconStyle} />
        {!collapsed && <span>Dashboard</span>}
      </div>

      {/* FIRE RECORDS */}
      {!collapsed && (
        <div style={sectionLabel}>Records</div>
      )}

      <div
        style={christmasNav(active.records)}
        onClick={() => navigate("/app/records")}
      >
        <HiOutlineClipboardList style={iconStyle} />
        {!collapsed && <span>Records</span>}
      </div>

      <div
        style={christmasNav(active.documents)}
        onClick={() => navigate("/app/documents")}
      >
        <HiOutlineDocumentText style={iconStyle} />
        {!collapsed && <span>Documents</span>}
      </div>

      <div
        style={christmasNav(active.renewed)}
        onClick={() => navigate("/app/renewed")}
      >
        <HiOutlineRefresh style={iconStyle} />
        {!collapsed && <span>Renewed</span>}
      </div>

      {/* FIRE CLEARANCE */}
      {!collapsed && (
        <div style={sectionLabel}>Clearance</div>
      )}

      <div
        style={christmasNav(active.clearance)}
        onClick={() => navigate("/app/clearances")}
      >
        <HiOutlineBadgeCheck style={iconStyle} />
        {!collapsed && <span>Clearance</span>}
      </div>

      {/* DELETION */}
      {!collapsed && (
        <div style={sectionLabel}>Deletion</div>
      )}

      <div
        style={christmasNav(active.filemgmt)}
        onClick={() => navigate("/app/filemgmt")}
      >
        <HiOutlineTrash style={iconStyle} />
        {!collapsed && <span>Data Deletion</span>}
      </div>

      {/* LOCK BUTTON */}
      <div
        style={{
          marginTop: "auto",
          paddingBottom: 15,
          position: "relative",
          zIndex: 1,
        }}
      >
        <LockButton
          collapsed={collapsed}
          onClick={onLock}
        />
      </div>

      {/* COLLAPSE / EXPAND BUTTON */}
      <button
        type="button"
        title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        aria-label={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        onClick={() => setCollapsed(!collapsed)}
        style={toggleButtonStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#fff";
          e.currentTarget.style.transform = "scale(1.12)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#fbbf24";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        {collapsed ? (
          <HiChevronRight size={19} />
        ) : (
          <HiChevronLeft size={19} />
        )}
      </button>
    </aside>
  );
}
