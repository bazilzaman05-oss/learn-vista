
function CityIcon({ city, className = "" }) {
  const icons = {
    bangalore: (
      <>
        <path d="M5 44h86M10 44V27h76v17" />
        <path d="M25 27V20h46v7M37 20V14h22v6" />
        <path d="M39 14Q48 0 57 14M48 5V1" />
        <path d="M10 27l8-8 8 8M70 27l8-8 8 8" />
        <path d="M17 31v13M25 31v13M33 31v13M63 31v13M71 31v13M79 31v13" />
        <path d="M41 44V31h14v13M6 48h84" />
      </>
    ),

    mangalore: (
      <>
        <path d="M5 43q7-5 14 0t14 0t14 0t14 0t14 0t14 0" />
        <path d="M6 49q7-5 14 0t14 0t14 0t14 0t14 0t14 0" />
        <path d="M19 39l5-25h12l5 25M22 24h16M21 32h18" />
        <path d="M21 14h18V8H21zM19 8l11-7 11 7" />
        <path d="M26 10h8M29 35v4" />
        <path d="M69 39q-4-13 2-24" />
        <path d="M71 15q-13-9-20 2M71 15q-13-1-15 9M71 15q8-11 18-2M71 15q14 0 17 10" />
      </>
    ),

    mysore: (
      <>
        <path d="M5 45h86M9 45V28h78v17" />
        <path d="M10 28V20h14v8M72 28v-8h14v8" />
        <path d="M9 20q8-16 16 0M71 20q8-16 16 0" />
        <path d="M34 28V17h28v11M33 17q15-23 30 0" />
        <path d="M48 5V1M17 10V6M79 10V6" />
        <path d="M17 45V34q5-8 10 0v11M35 45V34q5-8 10 0v11M51 45V34q5-8 10 0v11M69 45V34q5-8 10 0v11" />
        <path d="M5 49h86" />
      </>
    ),

    chennai: (
      <>
        <path d="M5 45h86M9 45V32h78v13" />
        <path d="M38 45V17h20v28M35 17h26" />
        <path d="M39 17V10h18v7M39 10l9-9 9 9" />
        <circle cx="48" cy="24" r="5" />
        <path d="M48 21v3l3 2M44 45V34h8v11" />
        <path d="M15 37v8M23 37v8M31 37v8M65 37v8M73 37v8M81 37v8" />
        <path d="M5 49h86" />
      </>
    ),

    coimbatore: (
      <>
        <path d="M4 44L35 16l16 15L63 18l29 26H4z" />
        <path d="M35 16l-7 18 11-5 12 2M63 18l-5 15 9-4" />
        <path d="M15 43q-3-13 1-23M16 20q-10-9-14 0M16 20q11-8 17 1" />
        <path d="M80 43q3-12 0-22M80 21q-10-7-15 1M80 21q9-8 14 0" />
        <path d="M5 49h86" />
      </>
    ),

    kerala: (
      <>
        <path d="M4 46q7-4 14 0t14 0t14 0t14 0t14 0t14 0" />
        <path d="M17 40q-6-17 3-32" />
        <path d="M20 8Q5 0 2 13M20 8Q5 8 9 21M20 8q13-12 21 1M20 8q18 0 20 14" />
        <path d="M34 34h58l-9 9H45z" />
        <path d="M42 34V21l8-5h27l9 5v13" />
        <path d="M39 21h50M52 25v9M62 25v9M72 25v9" />
        <path d="M36 49h52" />
      </>
    ),

    hyderabad: (
      <>
        <path d="M18 45V15h9v30M69 45V15h9v30" />
        <path d="M15 15h15M66 15h15" />
        <path d="M18 10h9v5M69 10h9v5" />
        <path d="M17 10l5-9 6 9M68 10l5-9 6 9" />
        <path d="M27 23h42v22H27z" />
        <path d="M27 18h42M35 18v-5h26v5" />
        <path d="M37 45V34q11-17 22 0v11" />
        <path d="M18 26h9M18 35h9M69 26h9M69 35h9" />
        <path d="M10 49h76" />
      </>
    ),

    abroad: (
      <>
        <circle cx="43" cy="26" r="23" />
        <ellipse cx="43" cy="26" rx="11" ry="23" />
        <path d="M20 26h46M24 15h38M24 37h38M43 3v46" />
        <path d="M65 7l25 7-11 5-5 12-4-13-10-7z" />
        <path d="M72 18l18-4" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 96 52"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-14 w-24 ${className}`}
      aria-hidden="true"
    >
      {icons[city] || icons.abroad}
    </svg>
  );
}

export default CityIcon;
