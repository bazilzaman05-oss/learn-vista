
function Services() {
  const services = [
    {
      number: "01",
      title: "Domestic & International Admissions",
      description:
        "Explore educational opportunities across India and abroad. We guide you in choosing the right course, institution and destination for your academic future.",
    },
    {
      number: "02",
      title: "Credit Transfer",
      description:
        "Continue your academic journey with expert guidance on credit transfer, eligible institutions, documentation and academic progression.",
    },
    {
      number: "03",
      title: "Career Guidance & Counselling",
      description:
        "Make confident decisions about your future through personalised counselling, career planning and course selection based on your interests and aspirations.",
    },
  ];

  const whatsappNumber = "918590654221";

  const getWhatsappUrl = (service) => {
    const message = `Hello Learn Vista, I would like to know more about your ${service} services. Please provide more details.`;

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section
      id="services"
      className="scroll-mt-28 px-3 py-16 md:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}

        <div className="mx-auto max-w-4xl text-center">

          <div className="
            mb-7 inline-flex items-center gap-3
            rounded-full border border-[#B4E1D8]
            bg-white/80 px-6 py-2.5
          ">

            <span className="h-2 w-2 rounded-full bg-[#009C95]" />

            <span className="text-[10px] font-semibold tracking-wider text-[#123D39] md:text-sm">
              OUR SERVICES
            </span>

          </div>

          <h2 className="
            text-[clamp(24px,6.5vw,32px)]
            font-semibold leading-tight
            tracking-tight text-[#123D39]
            md:text-4xl lg:text-5xl
          ">
            GUIDANCE AT EVERY STEP.
          </h2>

          <div className="mx-auto mt-6 h-[2px] w-16 rounded-full bg-[#008F83] md:w-20" />

          <p className="
            mx-auto mt-6 max-w-2xl
            text-sm leading-relaxed
            text-[#365B55] md:text-lg
          ">
            Comprehensive educational support, from choosing
            your path to securing your admission.
          </p>

        </div>

        {/* Service Cards */}

        <div className="
          mt-12 grid grid-cols-1
          gap-4 md:mt-16 md:gap-5
          lg:grid-cols-3
        ">

          {services.map((service) => (
            <article
              key={service.number}
              className="
                group flex min-h-[300px] flex-col
                rounded-[22px]
                border border-[#D2E6DF]
                bg-[radial-gradient(ellipse_at_top_right,#D3EDE5_0%,transparent_55%),linear-gradient(135deg,#FFFFFF,#F0F9F6)]
                p-6 transition-all duration-300
                hover:border-[#008F83]/40
                hover:shadow-md
                md:p-8 lg:min-h-[380px]
              "
            >

              {/* Number */}

              <span className="
                text-5xl font-extralight
                leading-none tracking-tighter
                text-[#008F83]/45
                transition-colors duration-300
                group-hover:text-[#008F83]
                md:text-6xl
              ">
                {service.number}
              </span>

              {/* Content */}

              <div className="flex flex-1 flex-col pt-10">

                <h3 className="
                  text-lg font-medium leading-snug
                  text-[#123D39] md:text-xl
                ">
                  {service.title}
                </h3>

                <p className="
                  mt-4 text-sm leading-[1.8]
                  text-[#365B55] md:text-base
                ">
                  {service.description}
                </p>

                {/* WhatsApp Learn More */}

                <div className="mt-auto pt-6">

                  <a
                    href={getWhatsappUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Learn more about ${service.title} on WhatsApp`}
                    className="
                      flex w-full items-center justify-center
                      rounded-xl
                      border border-[#008F83]/40
                      bg-white/60 px-5 py-3
                      text-sm font-medium text-[#008F83]
                      transition-all duration-300
                      hover:bg-[#008F83]
                      hover:text-white
                    "
                  >
                    Learn More
                  </a>

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;
