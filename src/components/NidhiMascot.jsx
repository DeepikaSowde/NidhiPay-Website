import { useEffect, useRef } from "react";
import gsap from "gsap";

const MASCOT_STATES = {
  IDLE: "idle",
  ENTER: "enter",
  WALK: "walk",
  GRAB: "grab",
  PULL: "pull",
  CELEBRATE: "celebrate",
};

/**
 * Independent, rigged 3D-styled cream-white NidhiPay mascot with transparent background.
 * Supports states: "idle" | "enter" | "walk" | "grab" | "pull" | "celebrate".
 * All limbs pivot strictly around their shoulder/hip sockets so hands and feet
 * stay seamlessly connected throughout every animation frame.
 */
const NidhiMascot = ({ state = MASCOT_STATES.IDLE, className = "" }) => {
  const rootRef = useRef(null);
  const rigRef = useRef(null);
  const headRef = useRef(null);
  const torsoRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftLegRef = useRef(null);
  const rightLegRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  // Continuous natural eye blink
  useEffect(() => {
    const blinkCtx = gsap.context(() => {
      gsap
        .timeline({ repeat: -1, repeatDelay: 2.8 })
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 0.1,
          transformOrigin: "50% 50%",
          duration: 0.08,
          ease: "power1.in",
        })
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 1,
          duration: 0.1,
          ease: "power1.out",
        });
    }, rootRef);

    return () => blinkCtx.revert();
  }, []);

  // Rigged state machine — limbs rotate strictly around their sockets (no detachment)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const allParts = [
        rigRef.current,
        headRef.current,
        torsoRef.current,
        leftArmRef.current,
        rightArmRef.current,
        leftLegRef.current,
        rightLegRef.current,
      ];
      gsap.killTweensOf(allParts);

      switch (state) {
        case MASCOT_STATES.ENTER: {
          gsap.to(rigRef.current, {
            y: -5,
            rotation: -3,
            duration: 0.24,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(leftArmRef.current, {
            rotation: 12,
            duration: 0.24,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(rightArmRef.current, {
            rotation: -12,
            duration: 0.24,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(leftLegRef.current, {
            rotation: 16,
            duration: 0.22,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(rightLegRef.current, {
            rotation: -16,
            duration: 0.22,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          break;
        }

        case MASCOT_STATES.WALK: {
          gsap.to(rigRef.current, {
            y: -4,
            rotation: 0,
            duration: 0.22,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(headRef.current, {
            rotation: -2.5,
            duration: 0.44,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(leftArmRef.current, {
            rotation: 16,
            duration: 0.22,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(rightArmRef.current, {
            rotation: -16,
            duration: 0.22,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(leftLegRef.current, {
            rotation: -20,
            duration: 0.22,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(rightLegRef.current, {
            rotation: 20,
            duration: 0.22,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          break;
        }

        case MASCOT_STATES.GRAB: {
          gsap.to(rigRef.current, {
            y: 0,
            rotation: -5,
            duration: 0.2,
            ease: "power2.out",
          });
          gsap.to(headRef.current, {
            rotation: -4,
            duration: 0.2,
            ease: "power2.out",
          });
          // Rotate left arm forward/up around shoulder socket to reach curtain edge
          gsap.to(leftArmRef.current, {
            rotation: 36,
            duration: 0.2,
            ease: "power2.out",
          });
          // Balance right arm naturally behind
          gsap.to(rightArmRef.current, {
            rotation: 14,
            duration: 0.2,
            ease: "power2.out",
          });
          gsap.to([leftLegRef.current, rightLegRef.current], {
            rotation: 0,
            duration: 0.2,
            ease: "power2.out",
          });
          break;
        }

        case MASCOT_STATES.PULL: {
          // Lean back slightly to the right while pulling curtain rightward
          gsap.to(rigRef.current, {
            y: 1,
            rotation: 8,
            duration: 0.25,
            ease: "power2.out",
          });
          gsap.to(headRef.current, {
            rotation: 5,
            duration: 0.25,
            ease: "power2.out",
          });
          // Pulling arm holds curtain edge with a gentle tug oscillation
          gsap.to(leftArmRef.current, {
            rotation: 32,
            duration: 0.22,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          // Right arm braces naturally
          gsap.to(rightArmRef.current, {
            rotation: -18,
            duration: 0.25,
            ease: "power2.out",
          });
          gsap.to(leftLegRef.current, {
            rotation: -15,
            duration: 0.2,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(rightLegRef.current, {
            rotation: 15,
            duration: 0.2,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          break;
        }

        case MASCOT_STATES.CELEBRATE: {
          gsap.to(rigRef.current, {
            y: -9,
            rotation: 0,
            duration: 0.24,
            yoyo: true,
            repeat: -1,
            ease: "power1.out",
          });
          gsap.to(headRef.current, {
            rotation: 4,
            duration: 0.24,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(leftArmRef.current, {
            rotation: -14,
            duration: 0.22,
            ease: "power2.out",
          });
          // Raise right arm cleanly around its shoulder socket and wave
          gsap.to(rightArmRef.current, {
            rotation: -115,
            duration: 0.2,
            ease: "power2.out",
            onComplete: () => {
              gsap.to(rightArmRef.current, {
                rotation: -92,
                duration: 0.16,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
              });
            },
          });
          gsap.to([leftLegRef.current, rightLegRef.current], {
            rotation: 0,
            duration: 0.2,
          });
          break;
        }

        case MASCOT_STATES.IDLE:
        default: {
          gsap.to(rigRef.current, {
            y: -3,
            rotation: 0,
            duration: 1.4,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to(headRef.current, {
            rotation: 2,
            duration: 1.8,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
          gsap.to([leftArmRef.current, rightArmRef.current], {
            rotation: 0,
            duration: 0.35,
          });
          gsap.to([leftLegRef.current, rightLegRef.current], {
            rotation: 0,
            duration: 0.35,
          });
          break;
        }
      }
    }, rootRef);

    return () => ctx.revert();
  }, [state]);

  return (
    <div ref={rootRef} className={`select-none ${className}`}>
      <svg
        viewBox="0 0 180 200"
        className="h-full w-full overflow-visible drop-shadow-[0_12px_18px_rgba(6,78,56,0.18)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          {/* Warm Cream-White 3D Clay Gradients */}
          <radialGradient id="clayCreamHead" cx="38%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="62%" stopColor="#F9F1E2" />
            <stop offset="100%" stopColor="#E6D7BE" />
          </radialGradient>

          <radialGradient id="clayCreamBody" cx="38%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="60%" stopColor="#F6EDE0" />
            <stop offset="100%" stopColor="#E2D2B8" />
          </radialGradient>

          <linearGradient id="clayCreamLimb" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFBF4" />
            <stop offset="65%" stopColor="#F2E6D4" />
            <stop offset="100%" stopColor="#DFCEB4" />
          </linearGradient>

          {/* Deep Forest Green Brand Accents */}
          <linearGradient id="clayGreenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#087653" />
            <stop offset="100%" stopColor="#05412F" />
          </linearGradient>

          {/* NidhiPay Orange Brand Accents */}
          <linearGradient id="clayOrangeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFA94D" />
            <stop offset="55%" stopColor="#F28C28" />
            <stop offset="100%" stopColor="#C65A19" />
          </linearGradient>
        </defs>

        <g ref={rigRef} style={{ transformOrigin: "90px 140px" }}>
          {/* Left Leg (pivots from hip socket at 76, 146) */}
          <g ref={leftLegRef} style={{ transformOrigin: "76px 146px" }}>
            <rect
              x="68"
              y="142"
              width="16"
              height="28"
              rx="8"
              fill="url(#clayCreamLimb)"
              stroke="#E5D6BE"
              strokeWidth="1"
            />
            {/* Connected Green Shoe */}
            <rect
              x="61"
              y="163"
              width="25"
              height="14"
              rx="7"
              fill="url(#clayGreenGrad)"
            />
            <ellipse
              cx="72"
              cy="167"
              rx="7"
              ry="2.2"
              fill="#FFFFFF"
              opacity="0.25"
            />
          </g>

          {/* Right Leg (pivots from hip socket at 104, 146) */}
          <g ref={rightLegRef} style={{ transformOrigin: "104px 146px" }}>
            <rect
              x="96"
              y="142"
              width="16"
              height="28"
              rx="8"
              fill="url(#clayCreamLimb)"
              stroke="#E5D6BE"
              strokeWidth="1"
            />
            {/* Connected Green Shoe */}
            <rect
              x="94"
              y="163"
              width="25"
              height="14"
              rx="7"
              fill="url(#clayGreenGrad)"
            />
            <ellipse
              cx="105"
              cy="167"
              rx="7"
              ry="2.2"
              fill="#FFFFFF"
              opacity="0.25"
            />
          </g>

          {/* Right Arm (pivots naturally from right shoulder socket at 118, 110) */}
          <g ref={rightArmRef} style={{ transformOrigin: "118px 110px" }}>
            <path
              d="M116 105 C128 109 136 122 140 134 C142 140 132 143 128 137 C124 128 118 118 112 115 Z"
              fill="url(#clayCreamLimb)"
              stroke="#E5D6BE"
              strokeWidth="1"
            />
            {/* Connected Cream Hand at wrist (135, 138) */}
            <circle
              cx="135"
              cy="138"
              r="8.5"
              fill="url(#clayCreamHead)"
              stroke="#E5D6BE"
              strokeWidth="1"
            />
            <circle cx="133" cy="135" r="2.5" fill="#FFFFFF" opacity="0.6" />
          </g>

          {/* Compact 3D Cream-White Torso */}
          <g ref={torsoRef}>
            <rect
              x="58"
              y="96"
              width="64"
              height="56"
              rx="27"
              fill="url(#clayCreamBody)"
              stroke="#E6D8C2"
              strokeWidth="1.2"
            />
            {/* Soft Deep Forest Green Vest / Inner Belly Panel */}
            <ellipse cx="90" cy="126" rx="20" ry="17" fill="url(#clayGreenGrad)" />
            {/* Orange NidhiPay Badge Accent */}
            <circle cx="90" cy="126" r="8.5" fill="url(#clayOrangeGrad)" />
            <path
              d="M86.5 126.5L89.2 129.2L94 123.8"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Left Arm (pivots naturally from left shoulder socket at 62, 110) */}
          <g ref={leftArmRef} style={{ transformOrigin: "62px 110px" }}>
            <path
              d="M64 105 C52 109 44 122 40 134 C38 140 48 143 52 137 C56 128 62 118 68 115 Z"
              fill="url(#clayCreamLimb)"
              stroke="#E5D6BE"
              strokeWidth="1"
            />
            {/* Connected Cream Hand with Orange Cuff Accent at wrist (45, 138) */}
            <circle
              cx="45"
              cy="138"
              r="8.5"
              fill="url(#clayCreamHead)"
              stroke="#E5D6BE"
              strokeWidth="1"
            />
            <circle cx="43" cy="135" r="2.5" fill="#FFFFFF" opacity="0.6" />
          </g>

          {/* 3D Rounded Cream-White Head */}
          <g ref={headRef} style={{ transformOrigin: "90px 88px" }}>
            <rect
              x="47"
              y="28"
              width="86"
              height="74"
              rx="36"
              fill="url(#clayCreamHead)"
              stroke="#E6D8C2"
              strokeWidth="1.2"
            />
            {/* Soft 3D Clay Specular Highlight */}
            <ellipse
              cx="72"
              cy="40"
              rx="18"
              ry="6"
              fill="#FFFFFF"
              opacity="0.7"
            />

            {/* Small Orange Cap Accent */}
            <path
              d="M58 37 C63 23 76 18 90 18 C104 18 117 23 122 37 Z"
              fill="url(#clayOrangeGrad)"
            />
            <rect
              x="53"
              y="34"
              width="74"
              height="8"
              rx="4"
              fill="#DF7014"
            />

            {/* Deep Forest Green Facial Details */}
            <g ref={leftEyeRef}>
              <ellipse cx="76" cy="64" rx="5.8" ry="7.2" fill="#064E38" />
              <circle cx="74" cy="61.5" r="2.1" fill="#FFFFFF" />
            </g>
            <g ref={rightEyeRef}>
              <ellipse cx="104" cy="64" rx="5.8" ry="7.2" fill="#064E38" />
              <circle cx="102" cy="61.5" r="2.1" fill="#FFFFFF" />
            </g>

            {/* Warm Rosy Cheeks */}
            <ellipse
              cx="66"
              cy="74"
              rx="5.5"
              ry="3.2"
              fill="#F28C28"
              opacity="0.28"
            />
            <ellipse
              cx="114"
              cy="74"
              rx="5.5"
              ry="3.2"
              fill="#F28C28"
              opacity="0.28"
            />

            {/* Friendly Deep Green Smile */}
            <path
              d="M82 76 C86 81.5 94 81.5 98 76"
              stroke="#064E38"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

export default NidhiMascot;
