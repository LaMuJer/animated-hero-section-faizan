import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const AVATARS = [
  "https://i.pravatar.cc/100?img=3",
  "https://i.pravatar.cc/100?img=5",
  "https://i.pravatar.cc/100?img=7",
  "https://i.pravatar.cc/100?img=11",
  "https://i.pravatar.cc/100?img=13",
  "https://i.pravatar.cc/100?img=21",
  "https://i.pravatar.cc/100?img=24",
];

function Avatar({ src }) {
  return (
    <div className="size-14 rounded-full ring-2 ring-white/40 overflow-hidden shadow-lg bg-white/10 backdrop-blur-sm">
      <img src={src} alt="avatar" className="w-full h-full object-cover" />
    </div>
  );
}

function DashedRing({ dash = 4, gap = 5, stroke = "#c47ed4", idx }) {
  return (
    <svg
      className={`dashed-ring dashed-ring--${idx} absolute inset-0 w-full h-full`}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
    >
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="none"
        stroke={stroke}
        strokeWidth="0.3"
        strokeDasharray={`${dash} ${gap}`}
        opacity="1"
      />
    </svg>
  );
}

function OrbitGroup({ children, radiusPx, idx }) {
  return (
    <div
      className={`orbit orbit--${idx} absolute inset-0`}
      style={{ transformOrigin: "50% 50%", "--orbit-rot": "0deg" }}
    >
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: radiusPx * 2, height: radiusPx * 2 }}
      >
        <DashedRing idx={idx} />
      </div>
      {children}
    </div>
  );
}

function PositionedAvatar({ src, angle, radiusPx }) {
  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        transformOrigin: "50% 50%",
        transform: `translate(-50%, -50%) rotate(var(--orbit-rot)) rotate(${angle}deg) translateY(-${radiusPx}px) rotate(calc(-1 * var(--orbit-rot)))`,
      }}
    >
      <Avatar src={src} />
    </div>
  );
}

export default function OrbitalUI() {
  // Bigger stage
  const SIZE = 900;

  // Bigger orbits (px from center)
  const RADII = [160, 280, 400];

  const scopeRef = useRef(null);

  useGSAP(
    () => {
      gsap.set([".orbit--1", ".orbit--2", ".orbit--3"], {
        css: { "--orbit-rot": "0deg" },
      });

      // Orbit rotations
      gsap.to(".orbit--1", {
        duration: 24,
        ease: "none",
        repeat: -1,
        css: { "--orbit-rot": "360deg" },
      });
      gsap.to(".orbit--2", {
        duration: 36,
        ease: "none",
        repeat: -1,
        css: { "--orbit-rot": "-360deg" },
      });
      gsap.to(".orbit--3", {
        duration: 48,
        ease: "none",
        repeat: -1,
        css: { "--orbit-rot": "360deg" },
      });

      // Dash ring rotations (independent spin for visual flair)
      gsap.to(".dashed-ring--1", {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 12,
        ease: "none",
        repeat: -1,
      });
      gsap.to(".dashed-ring--2", {
        rotation: -360,
        transformOrigin: "50% 50%",
        duration: 18,
        ease: "none",
        repeat: -1,
      });
      gsap.to(".dashed-ring--3", {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 24,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: scopeRef }
  );

  return (
    <div
      ref={scopeRef}
      className="w-full h-full flex items-center justify-center bg-black py-16"
    >
      <div
        className="relative aspect-square"
        style={{ width: SIZE, height: SIZE }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(181,116,255,0.08), transparent 70%)",
            filter: "blur(2px)",
          }}
        />

        {RADII.map((r, i) => (
          <OrbitGroup key={i} idx={i + 1} radiusPx={r}>
            {i === 0 && (
              <>
                <PositionedAvatar src={AVATARS[0]} angle={-35} radiusPx={r} />
                <PositionedAvatar src={AVATARS[1]} angle={145} radiusPx={r} />
              </>
            )}
            {i === 1 && (
              <>
                <PositionedAvatar src={AVATARS[2]} angle={-10} radiusPx={r} />
                <PositionedAvatar src={AVATARS[3]} angle={210} radiusPx={r} />
                <PositionedAvatar src={AVATARS[4]} angle={100} radiusPx={r} />
              </>
            )}
            {i === 2 && (
              <>
                <PositionedAvatar src={AVATARS[5]} angle={-60} radiusPx={r} />
                <PositionedAvatar src={AVATARS[6]} angle={40} radiusPx={r} />
              </>
            )}
          </OrbitGroup>
        ))}

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-48 rounded-full border border-white/30 grid place-items-center">
          <div className="size-28 rounded-full grid place-items-center bg-white/5 border border-white/20">
            <svg
              viewBox="0 0 24 24"
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M7 7l5-3 5 3-5 3-5-3z" />
              <path d="M7 12l5 3 5-3" />
              <path d="M7 17l5 3 5-3" />
            </svg>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-full" />
      </div>
    </div>
  );
}
