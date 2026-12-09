
import { useId } from "react";

function AbstractBackground() {
  const id = useId();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] bg-white"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient
            id={`${id}-mint`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#E4F5F0" />
            <stop offset="100%" stopColor="#B4E1D8" />
          </linearGradient>

          <linearGradient
            id={`${id}-teal`}
            x1="0%"
            y1="0%"
            x2="80%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#D3EDE5" />
            <stop offset="100%" stopColor="#ACDCD1" />
          </linearGradient>
        </defs>

        {/* Top Left Curve */}

        <path
          d="M0 0 H420 C390 170 170 270 0 330 Z"
          fill={`url(#${id}-mint)`}
        />

        {/* Right Side Abstract Curve */}

        <path
          d="M1440 80
             C1250 28 1230 300 1035 310
             C840 330 1050 90 820 170
             C640 240 685 460 870 510
             C1080 575 1180 430 1440 450 Z"
          fill={`url(#${id}-teal)`}
          opacity="0.75"
        />

        {/* Bottom Left Wave */}

        <path
          d="M0 660
             C200 540 480 530 585 690
             C680 820 600 940 550 980
             L360 980
             C450 860 480 770 410 745
             C300 695 240 815 205 900
             H0 Z"
          fill={`url(#${id}-mint)`}
        />

        {/* Bottom Right Curve */}

        <path
          d="M1440 500
             C1180 500 1160 680 910 900
             H1440 Z"
          fill={`url(#${id}-teal)`}
        />
      </svg>
    </div>
  );
}

export default AbstractBackground;
