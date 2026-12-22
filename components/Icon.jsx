const paths = {
  home: <><path d="M3.500 11L12 3.500l8.500 7.500" /><path d="M5.500 9.500V20a1 1 0 001 1H10v-6h4v6h3.500a1 1 0 001-1V9.500" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M4 7l8 6 8-6" /></>,
  phone: <path d="M5 3.5h4l1.5 4.5-2.2 1.6a12 12 0 006 6l1.6-2.2 4.6 1.5v4a2 2 0 01-2.2 2C10 20.2 3.800 14 3 5.700A2 2 0 015 3.500z" />,
  pin: <><path d="M12 21.500s7-6.200 7-11.500a7 7 0 10-14 0c0 5.300 7 11.500 7 11.500z" /><circle cx="12" cy="10" r="2.500" /></>,
  map: <><path d="M3 6.500l6-2.500 6 2.500 6-2.500v13.500l-6 2.500-6-2.500-6 2.500z" /><path d="M9 4v13.500M15 6.500V20" /></>,
  user: <><circle cx="12" cy="8" r="3.800" /><path d="M4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500" /></>,
  chat: <><path d="M12 3.500c-5 0-9 3.400-9 7.800 0 2.200 1 4.200 2.700 5.600L5 20.500l4.200-1.800c.9.200 1.800.4 2.800.4 5 0 9-3.400 9-7.800s-4-7.800-9-7.800z" /><path d="M8 11.500h.1M12 11.500h.1M16 11.500h.1" /></>,
  send: <path d="M21 3L3 10.500l7 3 3 7zM10 13.500L21 3" />,
  headset: <><path d="M4 15v-3a8 8 0 0116 0v3" /><rect x="3" y="13" width="4" height="6" rx="1.500" /><rect x="17" y="13" width="4" height="6" rx="1.500" /><path d="M19 19c0 1.500-2 2.500-5 2.500" /></>,
  bolt: <path d="M13 2.500L5 13.500h5.500l-1 8L19 9.500h-6z" />,
  shield: <><path d="M12 2.800l8 3v6c0 5-3.400 8-8 9.600-4.600-1.600-8-4.600-8-9.600v-6z" /><path d="M8.500 12l2.500 2.500 4.500-4.800" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="M8 12.500l3 3 5.500-6" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5.500M12 7.600v.1" /></>,
  monitor: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M9 20h6M12 16v4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  trophy: <><path d="M8 4h8v5a4 4 0 01-8 0z" /><path d="M8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M8.500 20h7" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 12.500l9 5 9-5M3 16.500l9 5 9-5" /></>,
  card: <><rect x="3" y="5.500" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h3" /></>,
  calendar: <><rect x="3.500" y="5" width="17" height="15.500" rx="2.500" /><path d="M3.500 10h17M8 2.500v4M16 2.500v4" /></>,
  play: <><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="M10 9l5 3-5 3z" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100" /></>,
  grid: <><rect x="4" y="4" width="6.500" height="6.500" rx="1.500" /><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500" /><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500" /><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500" /></>,
  book: <path d="M12 6.500C10.500 5 8 4.500 4 4.500v14c4 0 6.500.5 8 2 1.500-1.500 4-2 8-2v-14c-4 0-6.500.5-8 2zM12 6.500v14" />,
  flame: <path d="M12 3c1 3.500 5.500 5.500 5.500 10.500a5.500 5.500 0 01-11 0c0-2 1-3.500 2-4.500.2 1.500 1 2.500 2 2.500 0-3 .5-5.500 1.500-8.500z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M18.700 5.300l-1.800 1.800M7.100 16.900l-1.800 1.800" /></>,
  moon: <path d="M20 14.500A8.500 8.500 0 019.500 4a8.500 8.500 0 1010.500 10.500z" />,
  tool: <path d="M20 7.500a4.500 4.500 0 01-6.200 4.200L6 19.500a2 2 0 01-2.800-2.800l7.800-7.800A4.500 4.500 0 0116.500 3l-3 3 .8 2.700 2.700.8z" />,
  search: <><circle cx="11" cy="11" r="6.500" /><path d="M16 16l4.500 4.500" /></>,
  stick: <><rect x="8" y="3" width="8" height="15" rx="2.500" /><path d="M10 18v3h4v-3" /></>,
  box: <><rect x="3" y="8" width="18" height="9" rx="4" /><path d="M12 12.500v.1" /></>,
  sound: <><path d="M4 9.500h3.500L13 5v14l-5.500-4.500H4z" /><path d="M16 9a4 4 0 010 6M19 6.500a8 8 0 010 11" /></>,
  mobile: <><rect x="6.500" y="2.500" width="11" height="19" rx="2.500" /><path d="M10.500 18.500h3" /></>,
  tablet: <><rect x="4" y="3" width="16" height="18" rx="2.500" /><path d="M11 18h2" /></>,
  tv: <><rect x="2.500" y="6" width="19" height="13" rx="2" /><path d="M8 2.500L12 6l4-3.500M10 10l5 2.500-5 2.500zM7 22h10" /></>,
};

export default function Icon({ name, className = "size-5 shrink-0" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
