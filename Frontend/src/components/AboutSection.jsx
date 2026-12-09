
import {
  ShieldCheck,
  Users,
  GraduationCap,
} from "lucide-react";

import AbstractBackground from "./AbstractBackground.jsx";

function AboutSection() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Trust & Transparency",
      description:
        "Honest guidance and reliable information for confident decisions.",
    },
    {
      icon: Users,
      title: "Personalised Guidance",
      description:
        "Individual support tailored to your interests and career goals.",
    },
    {
      icon: GraduationCap,
      title: "Student-Centred Approach",
      description:
        "Putting every student's aspirations and future first.",
    },
  ];

  return (
    <section
      id="about"
      className="
        scroll-mt-28
        px-3 pt-2 pb-8
        md:px-6 md:pt-4 md:pb-12
      "
    >

      {/* Main Curved Container */}

      <div className="
        relative isolate overflow-hidden
        rounded-[28px]
        border border-[#D2E6DF]
        bg-white
        px-5 py-12
        md:px-12 md:py-16
        lg:py-20
      ">

        {/* Abstract Background */}

        <AbstractBackground />

        {/* About Content */}

        <div className="
          relative z-10
          mx-auto max-w-6xl
          text-center
        ">

          {/* About Us Badge */}

          <div className="
            mb-6 inline-flex items-center gap-3
            rounded-full
            border border-[#D2E6DF]
            bg-white/80
            px-5 py-2.5
            backdrop-blur-md

            transition-colors duration-300
            hover:border-[#008F83]/40
          ">

            <span className="
              h-2 w-2 rounded-full
              bg-[#009C95]
              shadow-[0_0_10px_#009C95]
            " />

            <span className="
              text-[10px] font-semibold
              tracking-wider text-[#123D39]
              md:text-xs
            ">
              ABOUT US
            </span>

          </div>

          {/* Main Heading */}

          <h2 className="
            mt-2
            text-[clamp(28px,6vw,42px)]
            font-semibold
            leading-[1.15]
            tracking-tight
            text-[#123D39]
            md:text-5xl
            lg:text-6xl
          ">
            Meet Learn Vista.
          </h2>

          {/* Heading Underline */}

          <div className="
            mx-auto mt-5
            h-[3px] w-14
            rounded-full
            bg-[#008F83]
          " />

          {/* Description */}

          <p className="
            mx-auto mt-7 max-w-3xl
            text-sm leading-relaxed
            text-[#365B55]
            md:text-base lg:text-lg
          ">
            Learn Vista is a trusted educational consultancy
            based in Malappuram, Kerala. With over 8 years of
            experience, we help students make informed decisions
            about their education and future careers.
          </p>

          <p className="
            mx-auto mt-4 max-w-3xl
            text-sm leading-relaxed
            text-[#365B55]
            md:text-base lg:text-lg
          ">
            We specialise in domestic and international
            admissions, providing personalised guidance to
            help students choose the right courses,
            colleges and career opportunities.
          </p>

          {/* Core Value Cards */}

          <div className="
            mt-10 grid grid-cols-1
            gap-4
            md:mt-12 md:grid-cols-3 md:gap-6
          ">

            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="
                    group
                    flex flex-col
                    items-center justify-center
                    rounded-[22px]
                    border border-[#B4E1D8]
                    bg-white/75
                    px-5 py-7
                    text-center
                    backdrop-blur-md

                    transition-all duration-300 ease-out

                    motion-safe:hover:-translate-y-1
                    hover:border-[#008F83]/50
                    hover:bg-white/95
                    hover:shadow-[0_10px_25px_#008F8315]

                    motion-safe:active:scale-[0.98]
                    active:bg-white/95
                    active:border-[#008F83]/50
                    active:duration-100

                    motion-reduce:transition-none

                    md:px-6 md:py-9
                  "
                >

                  {/* Value Icon */}

                  <Icon
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="
                      mb-4 h-9 w-9
                      text-[#008F83]

                      transition-transform duration-300
                      motion-safe:group-hover:scale-110
                      motion-safe:group-active:scale-95
                      motion-reduce:transition-none

                      md:h-10 md:w-10
                    "
                  />

                  {/* Value Title */}

                  <h3 className="
                    text-base font-semibold
                    text-[#123D39]

                    transition-colors duration-300
                    group-hover:text-[#008F83]

                    md:text-lg
                  ">
                    {value.title}
                  </h3>

                  {/* Value Description */}

                  <p className="
                    mt-3 text-xs leading-relaxed
                    text-[#365B55]
                    md:text-sm
                  ">
                    {value.description}
                  </p>

                </article>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;
