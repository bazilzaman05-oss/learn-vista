
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Globe,
  Building2,
  Landmark,
} from "lucide-react";

import Navbar from "../components/Navbar";
import AbstractBackground from "../components/AbstractBackground";

const courseNames = {
  "medical-nursing": "Medical & Nursing",
  "pharmacy": "Pharmacy",
  "management": "Management",
  "allied-health-science": "Allied Health Science",
  "engineering": "Engineering",
  "arts-science": "Arts & Science",
  "computer-science-it": "Computer Science & IT",
  "law-design": "Law & Design",
};

const locations = [
  { name: "Bangalore", icon: Building2 },
  { name: "Mangalore", icon: Building2 },
  { name: "Mysore", icon: Landmark },
  { name: "Chennai", icon: Landmark },
  { name: "Coimbatore", icon: Building2 },
  { name: "Kerala", icon: MapPin },
  { name: "Hyderabad", icon: Landmark },
  { name: "Study Abroad", icon: Globe },
];

function CourseLocations() {
  const { category } = useParams();

  const courseName = courseNames[category];

  const whatsappNumber = "918590654221";

  const getWhatsappUrl = (location) => {
    const message = `Hello Learn Vista, I would like to know more about ${courseName} admission opportunities in ${location}. Please provide more details.`;

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-white p-3 md:px-[2.5%]">

      <main className="
        min-h-[calc(100vh-24px)]
        overflow-clip
        rounded-[30px]
        border border-[#D2E6DF]
        bg-white text-[#123D39]
      ">

        <Navbar />

        <section className="px-3 pb-12 pt-3 md:px-6 md:pb-20">

          <div className="
            relative isolate overflow-hidden
            rounded-[28px]
            border border-[#D2E6DF]
            bg-white px-5 py-10
            md:px-10 md:py-16
          ">

            <AbstractBackground />

            <div className="relative z-10 mx-auto max-w-[1440px]">

              {/* Back Button */}

              <Link
                to="/#courses"
                className="
                  inline-flex items-center gap-2
                  rounded-full border border-[#D2E6DF]
                  bg-white/70 px-4 py-2.5
                  text-sm font-medium text-[#008F83]
                  transition-colors
                  hover:bg-[#E4F5F0]
                "
              >
                <ArrowLeft size={17} />
                Back to Courses
              </Link>

              {courseName ? (
                <>

                  {/* Page Heading */}

                  <div className="mx-auto mt-10 max-w-4xl text-center">

                    <div className="
                      mb-7 inline-flex items-center gap-3
                      rounded-full border border-[#B4E1D8]
                      bg-white/80 px-6 py-2.5
                    ">
                      <span className="h-2 w-2 rounded-full bg-[#009C95]" />

                      <span className="text-xs font-semibold tracking-wider text-[#123D39]">
                        EXPLORE LOCATIONS
                      </span>
                    </div>

                    <h1 className="
                      text-3xl font-extralight
                      uppercase leading-tight
                      tracking-tight text-[#123D39]
                      md:text-5xl lg:text-6xl
                      font-semibold
                    ">
                      {courseName}
                    </h1>

                    <div className="mx-auto mt-6 h-[2px] w-16 rounded-full bg-[#008F83]" />

                    <p className="
                      mx-auto mt-6 max-w-2xl
                      text-sm leading-relaxed
                      text-[#365B55] md:text-lg
                    ">
                      Choose your preferred location and
                      connect with our admission experts
                      to explore your educational opportunities.
                    </p>

                  </div>

                  {/* Location Cards */}

                  <div className="
                    mt-12 grid grid-cols-2
                    gap-3 md:gap-5 lg:grid-cols-4
                  ">

                    {locations.map((location) => {
                      const Icon = location.icon;

                      return (
                        <a
                          key={location.name}
                          href={getWhatsappUrl(location.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Enquire about ${courseName} in ${location.name} on WhatsApp`}
                          className="
                            group relative flex min-h-[170px]
                            flex-col items-center justify-center
                            rounded-[22px]
                            border border-[#D2E6DF]
                            bg-white/80 p-5
                            text-center backdrop-blur-md
                            transition-all duration-300
                            hover:-translate-y-1
                            hover:border-[#008F83]/50
                            hover:bg-[#E4F5F0]
                            hover:shadow-md
                            md:min-h-[220px] md:p-8
                          "
                        >

                          <ArrowUpRight
                            size={18}
                            className="
                              absolute right-4 top-4
                              text-[#008F83]/60
                              transition-transform
                              group-hover:translate-x-0.5
                              group-hover:-translate-y-0.5
                            "
                          />

                          <div className="
                            flex h-16 w-16 items-center
                            justify-center rounded-2xl
                            bg-[#D3EDE5]
                            text-[#008F83]
                            md:h-20 md:w-20
                          ">
                            <Icon
                              size={34}
                              strokeWidth={1.4}
                            />
                          </div>

                          <h2 className="
                            mt-5 text-sm font-medium
                            text-[#123D39] md:text-lg
                          ">
                            {location.name}
                          </h2>

                          <p className="mt-2 text-xs text-[#52736D]">
                            Enquire Now
                          </p>

                        </a>
                      );
                    })}

                  </div>
                </>
              ) : (
                <div className="py-20 text-center">
                  <h1 className="text-3xl font-light text-[#123D39]">
                    Course not found
                  </h1>

                  <p className="mt-4 text-[#365B55]">
                    Please return to the course categories.
                  </p>
                </div>
              )}

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default CourseLocations;
