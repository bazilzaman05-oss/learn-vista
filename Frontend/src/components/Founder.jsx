
import founderImage from "../assets/transparent boy.png";
import AbstractBackground from "./AbstractBackground.jsx";

function Founder() {
  return (
    <section
      id="founder"
      className="
        scroll-mt-28
        px-3 pt-6 pb-8
        md:px-6 md:pt-10 md:pb-12
      "
    >

      {/* Main Curved Container */}

      <div className="
        relative isolate overflow-hidden
        rounded-[28px]
        border border-[#D2E6DF]
        bg-white
        px-5 py-12
        md:px-10 md:py-14
        lg:py-16
      ">

        <AbstractBackground />

        <div className="relative z-10">

          {/* Section Heading */}

          <div className="mb-10 text-center md:mb-12">

            {/* Founder Badge */}

            <div className="
              mb-5 inline-flex items-center gap-3
              rounded-full
              border border-[#D2E6DF]
              bg-white/80
              px-5 py-2.5
              backdrop-blur-md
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
                OUR FOUNDER
              </span>

            </div>

            {/* Main Heading */}

            <h2 className="
              text-[clamp(26px,5vw,38px)]
              font-bold
              leading-[1.2]
              tracking-tight
              text-[#123D39]
              md:text-4xl
              lg:text-5xl
            ">
              The Vision Behind Learn Vista.
            </h2>

            {/* Heading Underline */}

            <div className="
              mx-auto mt-5
              h-[3px] w-14
              rounded-full
              bg-[#008F83]
            " />

          </div>

          {/* Founder Content Container */}

          <div className="
            mx-auto grid max-w-[1050px]
            grid-cols-1 items-center
            gap-8
            lg:grid-cols-2 lg:gap-12
          ">

            {/* Left Side - Founder Information */}

            <div className="order-2 lg:order-1">

              {/* Founder Name */}

              <h3 className="
                text-2xl font-bold
                tracking-tight
                text-[#123D39]
                md:text-3xl
              ">
                Aksar Yaseen KM
              </h3>

              {/* Designation */}

              <p className="
                mt-2
                text-sm font-medium
                text-[#008F83]
                md:text-base
              ">
                Founder, Learn Vista
              </p>

              {/* Founder Introduction */}

              <p className="
                mt-6
                text-sm leading-[1.9]
                text-[#365B55]
                md:text-base
              ">
                Aksar Yaseen KM is the founder of Learn Vista,
                an educational consultancy dedicated to helping
                students discover the right academic opportunities
                and make confident decisions about their future.
              </p>

              {/* Founder's Story */}

              <div className="
                mt-7
                rounded-[20px]
                border border-[#B4E1D8]
                bg-white/65
                p-5 md:p-6
                backdrop-blur-md

                transition-all duration-300 ease-out
                hover:border-[#008F83]/40
                hover:bg-white/90
                hover:shadow-[0_8px_25px_#008F8310]
                motion-reduce:transition-none
              ">

                <h4 className="
                  text-lg font-semibold
                  text-[#123D39]
                  md:text-xl
                ">
                  Founder's Story
                </h4>

                <p className="
                  mt-4
                  text-sm leading-[1.9]
                  text-[#365B55]
                  md:text-[15px]
                ">
                  Choosing the right educational path can be
                  challenging for many students. Learn Vista aims
                  to simplify this journey through reliable
                  information, personalised guidance and meaningful
                  opportunities.
                </p>

                <p className="
                  mt-5
                  text-sm leading-[1.9]
                  text-[#365B55]
                  md:text-[15px]
                ">
                  With a student-centred approach, Learn Vista
                  focuses on connecting aspirations with
                  opportunities and helping students build their
                  futures with confidence.
                </p>

              </div>

            </div>

            {/* Right Side - Founder Image */}

            <div className="
              group relative order-1
              mx-auto w-full max-w-[460px]
              overflow-hidden
              rounded-[20px]
              border border-[#D2E6DF]
              bg-[#E4F5F0]

              shadow-[0_8px_25px_#008F8310]
              transition-shadow duration-300
              hover:shadow-[0_12px_30px_#008F8320]

              lg:order-2
            ">

              <img
                src={founderImage}
                alt="Aksar Yaseen KM, Founder of Learn Vista"
                loading="lazy"
                className="
                  h-[350px] w-full
                  object-cover object-[50%_60%]
                  sm:h-[420px]
                  lg:h-[520px]

                  transition-transform duration-500
                  motion-safe:group-hover:scale-[1.03]
                  motion-reduce:transition-none
                "
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Founder;
