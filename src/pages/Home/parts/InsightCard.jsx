
import React from "react";
import {
  HiOutlineDatabase,
  HiOutlineRefresh,
  HiOutlineDownload,
} from "react-icons/hi";

export default function InsightCard({
  C,
  totalRecords,
  renewedCount,
  onDownloadAll,
  onPrint,
}) {
  const snowflakes = ["❄", "❅", "❆", "✦", "❄", "✧"];

  return (
    <div
      className="christmas-insight-card"
      style={{
        padding: 28,
        borderRadius: 26,
        background: `linear-gradient(135deg, ${C.primaryDark}, ${C.primary} 60%, #351010)`,
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        boxShadow: C.shadow,
      }}
    >
      <style>{`
        @keyframes snowFall {
          0% {
            transform: translateY(-50px) rotate(0deg);
            opacity: 0;
          }
          15% { opacity: .8; }
          85% { opacity: .8; }
          100% {
            transform: translateY(380px) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes floatChristmas {
          0%, 100% {
            transform: translateY(0) rotate(-8deg);
          }
          50% {
            transform: translateY(-13px) rotate(8deg);
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: .35;
            transform: scale(.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.3);
          }
        }

        @keyframes glowChristmas {
          0%, 100% {
            box-shadow: 0 0 8px rgba(255,255,255,.12);
          }
          50% {
            box-shadow: 0 0 22px rgba(255,255,255,.35);
          }
        }

        .christmas-snow {
          position: absolute;
          top: -30px;
          color: white;
          pointer-events: none;
          animation: snowFall linear infinite;
          z-index: 1;
        }

        .christmas-float {
          position: absolute;
          pointer-events: none;
          animation: floatChristmas 4s ease-in-out infinite;
          z-index: 1;
        }

        .christmas-star {
          position: absolute;
          color: #ffe9a8;
          pointer-events: none;
          animation: twinkle 2s ease-in-out infinite;
        }

        .christmas-stat {
          animation: glowChristmas 4s ease-in-out infinite;
        }

        .christmas-download {
          transition: all .2s ease;
        }

        .christmas-download:hover {
          background: rgba(255,255,255,.25) !important;
          transform: translateY(-3px) scale(1.06);
        }

        @media (max-width: 520px) {
          .christmas-insight-card {
            padding: 20px !important;
          }

          .christmas-stat-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .christmas-snow,
          .christmas-float,
          .christmas-star,
          .christmas-stat {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.22,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "rgba(255,255,255,.22)",
            position: "absolute",
            right: -260,
            top: -260,
            filter: "blur(2px)",
          }}
        />
        <div
          style={{
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "rgba(0,0,0,.20)",
            position: "absolute",
            left: -220,
            bottom: -220,
            filter: "blur(2px)",
          }}
        />
      </div>

      {/* Falling snowflakes */}
      {snowflakes.map((snow, index) => (
        <div
          key={index}
          className="christmas-snow"
          style={{
            left: `${10 + index * 15}%`,
            fontSize: 18 + (index % 3) * 5,
            animationDuration: `${7 + index * 1.5}s`,
            animationDelay: `${index * -2}s`,
          }}
        >
          {snow}
        </div>
      ))}

      <div
        style={{
          position: "absolute",
          top: 15,
          right: 50,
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
          top: 0,
          left: 100,
          fontSize: 100,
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
          top: 10,
          left: 500,
          fontSize: 100,
          color: "#fff",
          opacity: 0.07,
          pointerEvents: "none",
        }}
      >
        ❄
      </div>

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div
              style={{
                fontWeight: 900,
                fontSize: 15,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              Overview
              <span style={{ fontSize: 18 }}></span>
            </div>

            <div
              style={{
                marginTop: 6,
                fontSize: 12,
                opacity: 0.8,
                fontWeight: 600,
              }}
            >
              Summary of your system data
            </div>

            <div
              style={{
                marginTop: 9,
                fontSize: 11,
                fontWeight: 700,
                color: "#ffe6a3",
                letterSpacing: 1,
              }}
            >
            </div>
          </div>

          <IconActionBtn
            title="Download Selected"
            onClick={onDownloadAll}
            icon={<HiOutlineDownload size={17} />}
          />
        </div>

        <div
          className="christmas-stat-grid"
          style={{
            marginTop: 20,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
        >
          <StatPill
            label="Total Records"
            value={totalRecords}
            icon={<HiOutlineDatabase size={22} />}
          />

          <StatPill
            label="Renewed"
            value={renewedCount}
            icon={<HiOutlineRefresh size={22} />}
          />
        </div>
      </div>
    </div>
  );
}

function IconActionBtn({ title, icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className="christmas-download"
      style={{
        border: "1px solid rgba(255,255,255,0.25)",
        background: "rgba(255,255,255,0.12)",
        color: "#fff",
        width: 38,
        height: 38,
        borderRadius: 14,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        boxShadow: "0 10px 26px rgba(0,0,0,0.18)",
      }}
    >
      {icon}
    </button>
  );
}

function StatPill({ label, value, small, icon }) {
  return (
    <div
      className="christmas-stat"
      style={{
        borderRadius: 20,
        padding: 16,
        background: "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.20)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        boxShadow: "0 10px 26px rgba(0,0,0,0.18)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            opacity: 0.85,
          }}
        >
          {label}
        </div>

        <div
          style={{
            marginTop: 8,
            fontSize: small ? 16 : 34,
            fontWeight: 900,
            lineHeight: 1.05,
          }}
        >
          {value}
        </div>
      </div>

      <div
        style={{
          width: 42,
          height: 42,
          borderRadius: 14,
          background: "rgba(255,255,255,0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
    </div>
  );
}
