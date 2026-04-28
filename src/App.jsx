import React, { useState } from "react";
import { image } from "./assets/assest";

export default function JapaCounter() {
  const max = 108;
  const [count, setCount] = useState(1);
  const [round, setRound] = useState(0);

  const chant = () => {
    if (count === max) {
      setCount(1);
      setRound((r) => r + 1);
    } else {
      setCount((c) => c + 1);
    }
  };

  const back = () => {
    if (count === 1) {
      setCount(max);
      setRound((r) => (r > 0 ? r - 1 : 0));
    } else {
      setCount((c) => c - 1);
    }
  };

  const reset = () => {
    setCount(1);
    setRound(0);
  };

  const progress = (count / max) * 100;

  // Helper for visual bead preview (circular dots for current mala progress)
  const renderBeadsPreview = () => {
    let beads = [];
    const totalBeadsToShow = 18;
    const step = Math.ceil(max / totalBeadsToShow);
    for (let i = 1; i <= max; i += step) {
      const isActive = i <= count;
      beads.push(
        <div
          key={i}
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: isActive ? "#f97316" : "#e2e8f0",
            margin: "0 2px",
            transition: "all 0.2s ease",
            boxShadow: isActive ? "0 0 4px #f97316" : "none"
          }}
        />
      );
    }
    return beads;
  };

  // Render 16 dots for rounds completion (fully centered)
  const totalRoundsGoal = 16;
  const renderRoundDots = () => {
    let dots = [];
    for (let i = 1; i <= totalRoundsGoal; i++) {
      const isCompleted = i <= round;
      dots.push(
        <div
          key={i}
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            background: isCompleted
              ? "linear-gradient(145deg, #f59e0b, #ea580c)"
              : "#fde68a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "6px",
            boxShadow: isCompleted
              ? "0 4px 10px rgba(234,88,12,0.3)"
              : "inset 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.05)",
            transition: "all 0.2s ease",
            border: isCompleted ? "none" : "1px solid #fed7aa",
            color: isCompleted ? "white" : "#b45309",
            fontWeight: "bold",
            fontSize: "13px",
            cursor: "default"
          }}
        >
          {isCompleted ? "🌸" : i}
        </div>
      );
    }
    return dots;
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at 10% 30%, #fff5e6, #ffedd5)",
        padding: "16px",
        fontFamily: "'Segoe UI', 'Inter', system-ui, sans-serif"
      }}
    >
      <div
        style={{
          maxWidth: "560px",
          width: "100%",
          margin: "0 auto",
          background: "rgba(255, 255, 255, 0.96)",
          backdropFilter: "blur(2px)",
          borderRadius: "48px",
          boxShadow: "0 25px 45px -12px rgba(0, 0, 0, 0.25), 0 4px 12px rgba(0,0,0,0.05)",
          overflow: "hidden",
          padding: "24px 20px 30px",
          transition: "all 0.2s",
          border: "1px solid rgba(251, 191, 36, 0.3)"
        }}
      >
        {/* Header with Krishna image */}
        <div style={{ textAlign: "center", marginBottom: "10px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "12px"
            }}
          >
            <img
              src={image}
              alt="Lord Krishna with Flute"
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid #fbbf24",
                boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                background: "#fff2df"
              }}
              onError={(e) => {
                e.target.src =
                  "https://i.ibb.co/xfz3H7j/krishna-flute-cartoon.png";
                e.target.onerror = () => {
                  e.target.src =
                    "https://cdn-icons-png.flaticon.com/512/2957/2957080.png";
                };
              }}
            />
          </div>
          <h1
            style={{
              fontSize: "1.9rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #b45309, #f97316)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              margin: "6px 0 4px"
            }}
          >
            🪷 Japa Mala
          </h1>
          <p
            style={{
              color: "#b45309",
              fontWeight: 500,
              letterSpacing: "0.5px",
              background: "#fff1e0",
              display: "inline-block",
              padding: "4px 14px",
              borderRadius: "40px",
              fontSize: "0.85rem"
            }}
          >
            🙏 Hare Krishna 🙏
          </p>
        </div>



        {/* ROUNDS SECTION WITH 16 DOTS - FULLY CENTERED */}
        <div
          style={{
            marginTop: "28px",
            background: "#fff7ed",
            borderRadius: "36px",
            padding: "18px 12px",
            border: "1px solid #fde68a",
            textAlign: "center"
          }}
        >
          <h3
            style={{
              fontSize: "0.9rem",
              letterSpacing: "1px",
              fontWeight: 700,
              color: "#b45309",
              marginBottom: "16px"
            }}
          >
            🔁 ROUNDS COMPLETED (16 Malas)
          </h3>

          {/* 16 Dots Grid - Centered with flex wrap */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "6px",
              maxWidth: "430px",
              margin: "0 auto 16px auto"
            }}
          >
            {renderRoundDots()}
          </div>

          {/* Round number text - centered */}
          <div
            style={{
              marginTop: "8px",
              fontSize: "1.2rem",
              fontWeight: 700,
              color: "#15803d",
              background: "#f0f9e8",
              display: "inline-block",
              padding: "4px 20px",
              borderRadius: "40px"
            }}
          >
            {round} / 16 Rounds
          </div>
          <p style={{ fontSize: "0.7rem", color: "#88613b", marginTop: "10px" }}>
            🌸 Each filled dot represents one complete round (108 chants)
          </p>
        </div>

                {/* CURRENT BEAD SECTION - FULLY CENTERED */}
                <div
          style={{
            margin: "20px 0 16px",
            padding: "18px 12px",
            borderRadius: "40px",
            background: "linear-gradient(145deg, #fffaf0, #fff3e2)",
            border: "1px solid #fed7aa",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.02), 0 6px 12px rgba(0,0,0,0.05)",
            textAlign: "center"
          }}
        >
          <p
            style={{
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "#9b4d0e",
              letterSpacing: "1px"
            }}
          >
            📿 CURRENT BEAD
          </p>
          <h2
            style={{
              fontSize: "72px",
              margin: "8px 0",
              fontWeight: 800,
              background: "linear-gradient(145deg, #d45a1a, #f97316)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              lineHeight: 1
            }}
          >
            {count}
          </h2>
          <p style={{ fontSize: "0.9rem", fontWeight: 500, color: "#7c4a2e" }}>
            of 108 sacred beads
          </p>
        </div>

        {/* Mini Beads Visual Strip - Centered */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "4px",
            margin: "12px 0 8px",
            padding: "6px 0"
          }}
        >
          {renderBeadsPreview()}
        </div>

        {/* Progress Bar */}
        <div style={{ marginTop: "12px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.8rem",
              fontWeight: 600
            }}
          >
            <span style={{ color: "#b45309" }}>🧘 Chanting progress</span>
            <span
              style={{
                background: "#fef3c7",
                padding: "2px 10px",
                borderRadius: "30px",
                color: "#b45309"
              }}
            >
              {Math.round(progress)}%
            </span>
          </div>
          <div
            style={{
              height: "12px",
              background: "#fee2c5",
              borderRadius: "30px",
              overflow: "hidden",
              marginTop: "8px",
              boxShadow: "inset 0 1px 2px rgba(0,0,0,0.1)"
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "linear-gradient(90deg, #f59e0b, #f97316, #ea580c)",
                borderRadius: "30px",
                transition: "width 0.2s ease"
              }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "14px",
            marginTop: "28px",
            marginBottom: "16px"
          }}
        >
          <button
            onClick={back}
            style={{
              flex: 1,
              padding: "14px 0",
              borderRadius: "60px",
              border: "none",
              background: "#fef2e8",
              fontWeight: 700,
              fontSize: "1rem",
              color: "#b45309",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px"
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#ffe5d0")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#fef2e8")
            }
          >
            ⬅ Back
          </button>

          <button
            onClick={chant}
            style={{
              flex: 1.6,
              padding: "14px 0",
              borderRadius: "60px",
              border: "none",
              background: "linear-gradient(105deg, #f97316, #ea580c)",
              fontWeight: 700,
              fontSize: "1.2rem",
              color: "white",
              cursor: "pointer",
              transition: "transform 0.1s, box-shadow 0.2s",
              boxShadow: "0 8px 18px rgba(234,88,12,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            📿 Chant
          </button>

          <button
            onClick={reset}
            style={{
              flex: 1,
              padding: "14px 0",
              borderRadius: "60px",
              border: "none",
              background: "#fef2e8",
              fontWeight: 700,
              fontSize: "1rem",
              color: "#a1622b",
              cursor: "pointer",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px"
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#ffe3ce")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#fef2e8")
            }
          >
            🔄 Reset
          </button>
        </div>

        {/* Inspirational footer based on rounds */}
        <div
          style={{
            marginTop: "20px",
            padding: "12px 8px",
            background: "linear-gradient(120deg, #fff0e0, #fff7e8)",
            borderRadius: "60px",
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "#a0521a",
            textAlign: "center",
            borderLeft: "3px solid #fbbf24",
            borderRight: "3px solid #fbbf24"
          }}
        >
          {round === 0 && "✨ Begin your sacred japa journey ✨"}
          {round === 1 && "🌈 One round complete! Haribol! 🌈"}
          {round >= 2 && round <= 4 && `🙌 ${round} rounds — Blissful chanting! 🙌`}
          {round >= 5 && round <= 10 && `🌸 ${round} rounds — Divine grace flows 🌸`}
          {round > 10 && round < 16 && `🔥 ${round} rounds! You're inspiring! 🙏🔥`}
          {round === 16 && `🎉🏆 16 ROUNDS COMPLETE! GLORY TO SRILA PRABHUPADA! 🏆🎉`}
        </div>

        {/* Hare Krishna Maha Mantra */}
        <div
          style={{
            marginTop: "18px",
            fontSize: "0.72rem",
            color: "#b87c4a",
            textAlign: "center",
            fontWeight: 500,
            letterSpacing: "0.3px"
          }}
        >
          🕉️ Hare Krishna Hare Krishna Krishna Krishan Hare Hare 🕉️ <br />
          Hare Rama Hare Rama • Rama Rama Hare Hare
        </div>
      </div>
    </div>
  );
}