
import { useEffect, useRef, useState } from "react";

import {
  GraduationCap,
  University,
  BadgeCheck,
  Award,
} from "lucide-react";

import AbstractBackground from "./AbstractBackground.jsx";

function Statistics() {
  const sectionRef = useRef(null);

  const [admissions, setAdmissions] = useState(10000);
  const [colleges, setColleges] = useState(399);
  const [experience, setExperience] = useState(8);

  // Number Counter Animation

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    let animationFrame;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const duration = 1500;
        const startTime = performance.now();

        setAdmissions(0);
        setColleges(0);
        setExperience(0);

        const animate = (currentTime) => {
          const progress = Math.min(
            (currentTime - startTime) / duration,
            1
          );

          const easedProgress = 1 - Math.pow(1 - progress, 3);

          setAdmissions(Math.floor(10000 * easedProgress));
          setColleges(Math.floor(399 * easedProgress));
          setExperience(Math.floor(8 * easedProgress));

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };

        animationFrame = requestAnimationFrame(animate);

        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  // Statistics Data

  const statistics = [
    {
      value: `${admissions.toLocaleString("en-IN")}+`,
      label: "Successful Admissions",
      icon: GraduationCap,
    },
    {
      value: `${colleges}+`,
      label: "Partner Colleges",
      icon: University,
    },
    {
      value: "Verified",
      label: "College Listings",
      icon: BadgeCheck,
    },
    {
      value: `${experience}+`,
      label: "Years of Experience",
      icon: Award,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="
        mt-10 px-3 pb-8
        md:mt-20 md:px-6 md:pb-12
      "
    >

      {/* Main Curved Container */}

      <div className="
        relative isolate overflow-hidden
        rounded-[28px]
        border border-[#D2E6DF]
        bg-white
        p-4 md:p-8 lg:p-10
      ">

        {/* Abstract Background */}

        <AbstractBackground />

        {/* Statistics Cards */}

        <div className="
          relative z-10
          mx-auto grid max-w-[1440px]
          grid-cols-2 gap-3
          md:grid-cols-4 md:gap-5
        ">

          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.label}
                className="
                  group flex min-h-[150px] flex-col
                  items-center justify-center
                  rounded-[22px]
                  border border-[#B4E1D8]
                  bg-white/75
                  backdrop-blur-md
                  px-3 py-6 text-center

                  transition-all duration-300 ease-out

                  motion-safe:hover:-translate-y-1
                  hover:border-[#008F83]/50
                  hover:bg-white/95
                  hover:shadow-[0_10px_25px_#008F8315]

                  motion-safe:active:scale-[0.98]
                  active:border-[#008F83]/50
                  active:bg-white/95
                  active:duration-100

                  motion-reduce:transition-none

                  md:min-h-[190px] md:p-6
                "
              >

                {/* Statistics Icon */}

                <Icon
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="
                    mb-4 h-7 w-7
                    text-[#008F83]
                    transition-transform duration-300

                    motion-safe:group-hover:scale-110
                    motion-safe:group-active:scale-95
                    motion-reduce:transition-none

                    md:h-9 md:w-9
                  "
                />

                {/* Statistics Value */}

                <h2 className="
                  text-2xl font-bold
                  tracking-tight text-[#008F83]
                  tabular-nums

                  transition-transform duration-300
                  motion-safe:group-hover:scale-105
                  motion-reduce:transition-none

                  md:text-3xl lg:text-4xl
                ">
                  {stat.value}
                </h2>

                {/* Statistics Label */}

                <p className="
                  mt-3 text-xs font-medium
                  text-[#365B55]
                  md:text-sm
                ">
                  {stat.label}
                </p>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Statistics;
