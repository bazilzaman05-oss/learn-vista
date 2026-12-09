
import { useState } from "react";
import { Link } from "react-router-dom";
import AbstractBackground from "./AbstractBackground.jsx";

import {
  Stethoscope,
  Pill,
  BriefcaseBusiness,
  HeartPulse,
  Cog,
  BookOpen,
  Monitor,
  Scale,
  Search,
  ArrowUpRight,
} from "lucide-react";

function CourseCategories() {
  const [search, setSearch] = useState("");

  const categories = [
    {
      title: "Medical & Nursing",
      slug: "medical-nursing",
      icon: Stethoscope,
    },
    {
      title: "Pharmacy",
      slug: "pharmacy",
      icon: Pill,
    },
    {
      title: "Management",
      slug: "management",
      icon: BriefcaseBusiness,
    },
    {
      title: "Allied Health Science",
      slug: "allied-health-science",
      icon: HeartPulse,
    },
    {
      title: "Engineering",
      slug: "engineering",
      icon: Cog,
    },
    {
      title: "Arts & Science",
      slug: "arts-science",
      icon: BookOpen,
    },
    {
      title: "Computer Science & IT",
      slug: "computer-science-it",
      icon: Monitor,
    },
    {
      title: "Law & Design",
      slug: "law-design",
      icon: Scale,
    },
  ];

  const filteredCategories = categories.filter((category) =>
    category.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section
      id="courses"
      className="scroll-mt-28 px-3 pt-4 pb-8 md:px-6 md:pt-10 md:pb-12"
    >

      {/* Main Curved Container */}

      <div className="
        relative isolate overflow-hidden
        rounded-[28px]
        border border-[#D2E6DF]
        bg-white
        px-4 py-16
        md:px-10 md:py-24
      ">

        {/* Abstract Background */}

        <AbstractBackground />

        {/* Main Content */}

        <div className="relative z-10 mx-auto max-w-[1440px]">

          {/* Section Heading */}

          <div className="mx-auto max-w-4xl text-center">

            <div className="
              mb-7 inline-flex items-center gap-3
              rounded-full border border-[#B4E1D8]
              bg-white/80 px-6 py-2.5
              backdrop-blur-md
            ">

              <span className="h-2 w-2 rounded-full bg-[#009C95]" />

              <span className="text-[10px] font-semibold tracking-wider text-[#123D39] md:text-sm">
                EXPLORE COURSES
              </span>

            </div>

            {/* Main Heading */}

            <h2 className="
              text-[clamp(25px,6.5vw,34px)]
              font-semibold leading-tight
              tracking-tight text-[#123D39]
              md:text-4xl lg:text-5xl
            ">
              FIND YOUR RIGHT PATH.
            </h2>

            {/* Underline */}

            <div className="mx-auto mt-6 h-[2px] w-16 rounded-full bg-[#008F83] md:w-20" />

            {/* Description */}

            <p className="mt-6 text-sm leading-relaxed text-[#365B55] md:text-lg">
              Discover a wide range of courses aligned with
              your interests and career aspirations.
            </p>

          </div>

          {/* Search Bar */}

          <div className="
            mx-auto mt-10 flex max-w-xl items-center gap-3
            rounded-full border border-[#D2E6DF]
            bg-white/90 px-5 py-4
            backdrop-blur-md
            transition-colors duration-300
            focus-within:border-[#008F83]
          ">

            <Search
              size={20}
              className="shrink-0 text-[#008F83]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              aria-label="Search courses"
              className="
                w-full bg-transparent
                text-sm text-[#123D39]
                outline-none
                placeholder:text-[#52736D]
                md:text-base
              "
            />

          </div>

          {/* Course Cards */}

          <div className="
            mt-10 grid grid-cols-2
            gap-3 md:gap-5
            lg:grid-cols-4
          ">

            {filteredCategories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.slug}
                  to={`/courses/${category.slug}`}
                  className="
                    group relative flex min-h-[160px] flex-col
                    rounded-[22px]
                    border border-[#B4E1D8]
                    bg-white/75
                    backdrop-blur-md
                    p-5 transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#008F83]/50
                    hover:bg-white/95
                    hover:shadow-md
                    md:min-h-[210px] md:p-7
                  "
                >

                  {/* Course Icon */}

                  <div className="
                    flex h-12 w-12 items-center justify-center
                    rounded-xl border border-[#008F83]/15
                    bg-[#D3EDE5]
                    text-[#008F83]
                    md:h-14 md:w-14
                  ">

                    <Icon size={26} strokeWidth={1.6} />

                  </div>

                  {/* Arrow Icon */}

                  <ArrowUpRight
                    size={18}
                    className="
                      absolute right-4 top-5
                      text-[#008F83]/60
                      transition-transform
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5
                      md:right-6 md:top-7
                    "
                  />

                  {/* Course Name */}

                  <h3 className="
                    mt-auto pt-6 text-sm font-medium
                    leading-snug text-[#123D39]
                    md:text-lg
                  ">
                    {category.title}
                  </h3>

                </Link>
              );
            })}

          </div>

          {/* Empty Search Result */}

          {filteredCategories.length === 0 && (
            <p className="mt-10 text-center text-[#365B55]">
              No matching courses found.
            </p>
          )}

        </div>

      </div>

    </section>
  );
}

export default CourseCategories;
