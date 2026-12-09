
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

import logo from "../assets/logo black.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = "https://wa.me/918590654221";

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/#about" },
    { name: "Services", href: "/#services" },
    { name: "Courses", href: "/#courses" },
    { name: "Our Founder", href: "/#founder" },
  ];

  return (
    <header className="
      sticky top-0 z-50
      border-b border-[#D2E6DF]/60
      bg-white/85
      backdrop-blur-xl
      px-5 py-3
      lg:px-[4.5%]
    ">

      <div className="
        mx-auto flex max-w-[1440px]
        items-center justify-between
        gap-5
      ">

        {/* Logo */}

        <a href="/" className="shrink-0">
          <img
            src={logo}
            alt="Learn Vista"
            className="
              h-9 w-auto
              object-contain
              md:h-12
            "
          />
        </a>

        {/* Desktop Navigation */}

        <nav className="
          hidden lg:flex
          items-center gap-7
          rounded-full
          border border-[#D2E6DF]
          bg-[#F0F7F5]
          px-8 py-2.5
        ">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
                relative whitespace-nowrap
                text-sm font-medium
                text-[#123D39]

                transition-colors duration-300
                hover:text-[#008F83]

                after:absolute
                after:-bottom-1
                after:left-0
                after:h-[2px]
                after:w-0
                after:rounded-full
                after:bg-[#008F83]
                after:transition-all
                after:duration-300
                hover:after:w-full
                motion-reduce:after:transition-none
              "
            >
              {link.name}
            </a>
          ))}

        </nav>

        {/* Desktop WhatsApp Button */}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
            hidden lg:inline-flex
            shrink-0 items-center
            justify-center gap-2
            rounded-full
            bg-[#008F83]
            px-5 py-3
            text-sm font-semibold
            text-white

            transition-all duration-300
            hover:bg-[#006D64]
            hover:shadow-[0_6px_15px_#008F8320]
            motion-safe:active:scale-95
            motion-reduce:transition-none
          "
        >

          <MessageCircle size={18} strokeWidth={1.8} />

          WhatsApp Us

        </a>

        {/* Mobile Menu Button */}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="
            flex h-10 w-10
            items-center justify-center
            rounded-xl
            border border-[#D2E6DF]
            bg-[#E4F5F0]
            text-[#123D39]

            transition-all duration-200
            hover:bg-[#D3EDE5]
            motion-safe:active:scale-95
            motion-reduce:transition-none

            lg:hidden
          "
        >

          {isOpen ? <X size={22} /> : <Menu size={22} />}

        </button>

      </div>

      {/* Mobile Navigation */}

      {isOpen && (
        <nav
          id="mobile-navigation"
          className="
            mt-4 flex flex-col gap-2
            rounded-[20px]
            border border-[#D2E6DF]
            bg-white
            p-4
            lg:hidden
          "
        >

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="
                rounded-xl
                px-4 py-3
                text-sm font-medium
                text-[#123D39]

                transition-colors duration-200
                hover:bg-[#E4F5F0]
                active:bg-[#D3EDE5]
              "
            >
              {link.name}
            </a>
          ))}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="
              mt-2 flex items-center
              justify-center gap-2
              rounded-full
              bg-[#008F83]
              px-5 py-3
              text-sm font-semibold
              text-white

              transition-all duration-200
              active:bg-[#006D64]
              motion-safe:active:scale-[0.98]
            "
          >

            <MessageCircle size={18} />

            WhatsApp Us

          </a>

        </nav>
      )}

    </header>
  );
}

export default Navbar;
