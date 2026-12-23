import Icon from "../Icon";

const paths = {
  close: <path d="M6 6l12 12M18 6L6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  trash: <><path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13" /><path d="M10.500 11v5M13.500 11v5" /></>,
  copy: <><rect x="8.500" y="8.500" width="11" height="12" rx="2" /><path d="M15.500 5.500v-1A1.500 1.500 0 0014 3H6a2 2 0 00-2 2v9a1.500 1.500 0 001.500 1.500H6" /></>,
  image: <><rect x="3" y="4.500" width="18" height="15" rx="2.500" /><circle cx="8.500" cy="9.500" r="1.600" /><path d="M3.500 17l5-4.500 3.500 3 3.500-4 5 5" /></>,
  eye: <><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z" /><circle cx="12" cy="12" r="2.800" /></>,
  eyeOff: <><path d="M9.700 5.800A8.800 8.800 0 0112 5.500c6 0 9.500 6.500 9.500 6.500a17 17 0 01-2.700 3.500M6.300 7.600A16.500 16.500 0 002.500 12S6 18.500 12 18.500a9 9 0 004.300-1.100" /><path d="M10 10a2.800 2.800 0 004 4M4 4l16 16" /></>,
  save: <><path d="M4 5.500A1.500 1.500 0 015.500 4H16l4 4v10.500a1.500 1.500 0 01-1.500 1.500h-13A1.500 1.500 0 014 18.500z" /><path d="M8 4v5h7V4M8 20v-6h8v6" /></>,
  lock: <><rect x="4.500" y="10.500" width="15" height="10" rx="2.500" /><path d="M8 10.500V8a4 4 0 018 0v2.500M12 14.500v2" /></>,
  power: <path d="M12 3v8M6.500 6.500a8 8 0 1011 0" />,
  spinner: <path d="M12 3a9 9 0 109 9" />,
  alert: <><path d="M12 3.500l9.500 16.500h-19z" /><path d="M12 10v4.500M12 17v.1" /></>,
};

export default function AdminIcon({ name, className = "size-5 shrink-0" }) {
  if (name === "grip") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        {[6, 12, 18].map((y) => [9, 15].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" />))}
      </svg>
    );
  }
  if (!paths[name]) return <Icon name={name} className={className} />;
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
