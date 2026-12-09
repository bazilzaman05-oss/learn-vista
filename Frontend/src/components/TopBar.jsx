
import { MapPin, Phone } from "lucide-react";

function Topbar() {
  return (
    <div className="bg-[#008F83] px-4 py-2.5 text-white md:px-10">

      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">

        {/* Location and Phone */}

        <div className="flex flex-wrap items-center gap-3 md:gap-6">

          <div className="flex items-center gap-2">
            <MapPin size={15} />

            <span className="text-[11px] md:text-sm">
              Malappuram, Kerala
            </span>
          </div>

          <a
            href="tel:+918590654221"
            className="flex items-center gap-2 transition-opacity hover:opacity-75"
          >
            <Phone size={15} />

            <span className="text-[11px] md:text-sm">
              +91 85906 54221
            </span>
          </a>

        </div>

        {/* Right Side Text */}

        <p className="hidden text-sm font-medium lg:block">
          Professional Educational Consultancy
        </p>

      </div>

    </div>
  );
}

export default Topbar;
