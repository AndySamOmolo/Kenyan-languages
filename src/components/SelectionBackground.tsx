"use client";

export function SelectionBackground() {
  const blobs = [
    { c: "rgba(201,168,76,0.09)", x: "10%", y: "15%", w: 500 },
    { c: "rgba(123,201,68,0.06)", x: "60%", y: "55%", w: 420 },
    { c: "rgba(232,137,42,0.07)", x: "5%", y: "65%", w: 360 },
    { c: "rgba(74,158,232,0.06)", x: "70%", y: "5%", w: 300 },
    { c: "rgba(156,204,74,0.05)", x: "40%", y: "80%", w: 280 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden z-0">
      {/* Dark base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg,#030201 0%,#080503 50%,#020102 100%)",
        }}
      />
      {/* Floating color clouds */}
      {blobs.map((b, i) => (
        <div
          key={i}
          className="absolute blur-[40px]"
          style={{
            left: b.x,
            top: b.y,
            width: b.w,
            height: b.w,
            background: `radial-gradient(circle,${b.c} 0%,transparent 70%)`,
            animation: `lugha-float ${5 + i}s ${i * 0.7}s ease-in-out infinite alternate`,
          }}
        />
      ))}
      {/* Dot grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.035]"
        aria-hidden
      >
        <defs>
          <pattern
            id="dg"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dg)" />
      </svg>
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center,transparent 40%,rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  );
}
