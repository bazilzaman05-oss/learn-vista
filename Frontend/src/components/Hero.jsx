
import {
  GraduationCap,
  BookOpen,
  Plane,
  Layers,
  ArrowRight,
} from "lucide-react";

import studentImage from "../assets/transparent boy.png";
import AbstractBackground from "./AbstractBackground.jsx";

function Hero() {
  const whatsappUrl = "https://wa.me/918590654221";

  const whatsappMessage = encodeURIComponent(
    "Hello Learn Vista, I would like free career guidance."
  );

  return (
    <section className="px-3 pb-8 pt-3 md:px-6">

      <div className="
        relative isolate overflow-hidden
        rounded-[28px]
        border border-[#D2E6DF]
        bg-white
        px-4 pt-12
        md:px-10 md:pt-16
        lg:pt-20
      ">

        {/* Abstract Background */}

        <AbstractBackground />

        {/* Hero Content */}

        <div className="
          relative z-10 mx-auto
          flex max-w-5xl flex-col
          items-center text-center
        ">

          {/* Badge */}

          <div className="
            mb-6 inline-flex items-center gap-3
            rounded-full
            border border-[#D2E6DF]
            bg-white/80
            px-5 py-2.5
            backdrop-blur-md
            md:px-7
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
              EDUCATION CONSULTANCY
            </span>

          </div>

          {/* Main Heading */}

          <h1 className="
            text-[clamp(30px,7.5vw,44px)]
            font-extralight
            leading-[1.1]
            tracking-tight
            text-[#123D39]
            md:text-6xl
            lg:text-[72px]
          ">

            YOUR FUTURE.

            <span className="
              mt-2 block
              font-semibold
              text-[#008F83]
            ">
              OUR GUIDANCE.
            </span>

          </h1>

          {/* Subtitle */}

          <p className="
            mx-auto mt-5 max-w-2xl
            text-sm leading-relaxed
            text-[#365B55]
            md:text-lg
            lg:text-xl
          ">
            Your Trusted Partner for Domestic & International Admissions.
          </p>

          {/* Action Buttons */}

          <div className="
            mt-7 flex w-full flex-wrap
            items-center justify-center
            gap-3 md:mt-8 md:gap-4
          ">

            {/* Career Guidance Button */}

            <a
              href={`${whatsappUrl}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group inline-flex items-center
                justify-center gap-2
                rounded-full
                bg-[#008F83]
                px-5 py-3.5
                text-xs font-medium text-white
                transition-all duration-300 ease-out

                hover:bg-[#006D64]
                hover:shadow-[0_6px_20px_#008F8325]
                motion-safe:hover:-translate-y-0.5

                active:bg-[#006D64]
                motion-safe:active:scale-[0.97]

                motion-reduce:transition-none
                md:px-7 md:py-4 md:text-sm
              "
            >
              Get Free Career Guidance

              <ArrowRight
                size={17}
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-1
                  motion-safe:group-active:translate-x-1
                  motion-reduce:transition-none
                "
              />

            </a>

            {/* Explore Courses Button */}

            <a
              href="#courses"
              className="
                inline-flex items-center
                justify-center
                rounded-full
                border border-[#B4E1D8]
                bg-white/80
                px-5 py-3.5
                text-xs font-medium
                text-[#123D39]
                backdrop-blur-md
                transition-all duration-300 ease-out

                hover:bg-[#E4F5F0]
                hover:border-[#008F83]/50
                motion-safe:hover:-translate-y-0.5

                active:bg-[#E4F5F0]
                active:border-[#008F83]/50
                motion-safe:active:scale-[0.97]

                motion-reduce:transition-none
                md:px-7 md:py-4 md:text-sm
              "
            >
              Explore Courses
            </a>

          </div>

        </div>

        {/* Student Visual Section */}

        <div className="
          relative z-10
          mx-auto mt-10
          h-[300px] max-w-[1000px]
          sm:h-[380px]
          md:h-[450px]
          lg:h-[520px]
        ">

          {/* Mint Green Background Shape */}

          <div className="
            absolute bottom-0 left-1/2
            h-[80%] w-[90%]
            -translate-x-1/2
            rounded-t-[50%]
            bg-[linear-gradient(145deg,#B4E1D8,#E4F5F0)]
            md:w-[78%]
          " />

          {/* Decorative Curved Line */}

          <svg
            viewBox="0 0 1000 450"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0
              h-full w-full
            "
          >
            <path
              d="M100 240 Q500 -160 900 240"
              stroke="#009C95"
              strokeWidth="1.5"
              fill="none"
              opacity="0.55"
            />
          </svg>

          {/* Student Image */}

          <img
            src={studentImage}
            alt="Student studying with books and a laptop"
            className="
              absolute bottom-0 left-1/2
              z-10 h-full
              w-[90%]
              -translate-x-1/2
              object-contain object-bottom
              grayscale
              md:w-[75%]
              lg:w-[70%]
            "
          />

          {/* Choose a Course */}

          <a
            href="#courses"
            className="
              group absolute left-[2%] top-[12%]
              z-20 flex -rotate-6
              items-center gap-2
              rounded-xl
              border border-white/80
              bg-white/85
              px-3 py-3
              text-[#123D39]
              shadow-[0_8px_30px_#008F8312]
              backdrop-blur-xl
              transition-all duration-300 ease-out

              motion-safe:hover:rotate-0
              motion-safe:hover:-translate-y-1
              motion-safe:hover:scale-[1.03]
              hover:border-[#008F83]/30
              hover:bg-white
              hover:shadow-[0_12px_30px_#008F8325]

              motion-safe:active:scale-95
              motion-safe:active:rotate-0
              active:bg-[#E4F5F0]
              active:border-[#008F83]/30

              motion-reduce:transition-none
              md:left-[10%]
              md:rounded-2xl md:px-6 md:py-4
            "
          >

            <GraduationCap
              className="
                h-5 w-5 text-[#008F83]
                transition-transform duration-300
                motion-safe:group-hover:scale-110
                motion-safe:group-active:scale-105
                motion-reduce:transition-none
                md:h-7 md:w-7
              "
              strokeWidth={1.6}
            />

            <span className="text-[10px] font-medium md:text-sm">
              Choose a Course
            </span>

          </a>

          {/* Select a College */}

          <a
            href={`${whatsappUrl}?text=${encodeURIComponent(
              "Hello Learn Vista, I need guidance in choosing a college."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group absolute left-0 top-[43%]
              z-20 flex -rotate-6
              items-center gap-2
              rounded-xl
              border border-white/80
              bg-white/85
              px-3 py-3
              text-[#123D39]
              shadow-[0_8px_30px_#008F8312]
              backdrop-blur-xl
              transition-all duration-300 ease-out

              motion-safe:hover:rotate-0
              motion-safe:hover:-translate-y-1
              motion-safe:hover:scale-[1.03]
              hover:border-[#008F83]/30
              hover:bg-white
              hover:shadow-[0_12px_30px_#008F8325]

              motion-safe:active:scale-95
              motion-safe:active:rotate-0
              active:bg-[#E4F5F0]
              active:border-[#008F83]/30

              motion-reduce:transition-none
              md:left-[2%]
              md:rounded-2xl md:px-6 md:py-4
            "
          >

            <BookOpen
              className="
                h-5 w-5 text-[#008F83]
                transition-transform duration-300
                motion-safe:group-hover:scale-110
                motion-safe:group-active:scale-105
                motion-reduce:transition-none
                md:h-7 md:w-7
              "
              strokeWidth={1.6}
            />

            <span className="text-[10px] font-medium md:text-sm">
              Select a College
            </span>

          </a>

          {/* Study Abroad */}

          <a
            href={`${whatsappUrl}?text=${encodeURIComponent(
              "Hello Learn Vista, I would like to know more about study abroad opportunities."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group absolute right-[2%] top-[12%]
              z-20 flex rotate-6
              items-center gap-2
              rounded-xl
              border border-white/80
              bg-white/85
              px-3 py-3
              text-[#123D39]
              shadow-[0_8px_30px_#008F8312]
              backdrop-blur-xl
              transition-all duration-300 ease-out

              motion-safe:hover:rotate-0
              motion-safe:hover:-translate-y-1
              motion-safe:hover:scale-[1.03]
              hover:border-[#008F83]/30
              hover:bg-white
              hover:shadow-[0_12px_30px_#008F8325]

              motion-safe:active:scale-95
              motion-safe:active:rotate-0
              active:bg-[#E4F5F0]
              active:border-[#008F83]/30

              motion-reduce:transition-none
              md:right-[10%]
              md:rounded-2xl md:px-6 md:py-4
            "
          >

            <Plane
              className="
                h-5 w-5 text-[#008F83]
                transition-transform duration-300
                motion-safe:group-hover:scale-110
                motion-safe:group-active:scale-105
                motion-reduce:transition-none
                md:h-7 md:w-7
              "
              strokeWidth={1.6}
            />

            <span className="text-[10px] font-medium md:text-sm">
              Study Abroad
            </span>

          </a>

          {/* Credit Transfer */}

          <a
            href={`${whatsappUrl}?text=${encodeURIComponent(
              "Hello Learn Vista, I would like to know more about Credit Transfer."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group absolute right-0 top-[43%]
              z-20 flex rotate-6
              items-center gap-2
              rounded-xl
              border border-white/80
              bg-white/85
              px-3 py-3
              text-[#123D39]
              shadow-[0_8px_30px_#008F8312]
              backdrop-blur-xl
              transition-all duration-300 ease-out

              motion-safe:hover:rotate-0
              motion-safe:hover:-translate-y-1
              motion-safe:hover:scale-[1.03]
              hover:border-[#008F83]/30
              hover:bg-white
              hover:shadow-[0_12px_30px_#008F8325]

              motion-safe:active:scale-95
              motion-safe:active:rotate-0
              active:bg-[#E4F5F0]
              active:border-[#008F83]/30

              motion-reduce:transition-none
              md:right-[2%]
              md:rounded-2xl md:px-6 md:py-4
            "
          >

            <Layers
              className="
                h-5 w-5 text-[#008F83]
                transition-transform duration-300
                motion-safe:group-hover:scale-110
                motion-safe:group-active:scale-105
                motion-reduce:transition-none
                md:h-7 md:w-7
              "
              strokeWidth={1.6}
            />

            <span className="text-[10px] font-medium md:text-sm">
              Credit Transfer
            </span>

          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;
