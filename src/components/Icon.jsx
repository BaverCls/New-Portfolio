const paths = {
  arrow: <path d="M19.800 12H4.800M10.800 5.400 4.200 12l6.600 6.600" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  previous: <path d="m14.500 6-6 6 6 6" />,
  next: <path d="m9.500 6 6 6-6 6" />,
  moon: <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" />,
  sun: <><circle cx="12" cy="12" r="4.2" /><path d="M12 3v1.6M12 19.400V21M3 12h1.600M19.400 12H21M5.600 5.600l1.200 1.200M17.200 17.200l1.200 1.200M5.600 18.400l1.200-1.200M17.200 6.800l1.200-1.200" /></>,
  pause: <path fill="currentColor" stroke="none" d="M7 5h3.400v14H7zM13.600 5H17v14h-3.400z" />,
  play: <path fill="currentColor" stroke="none" d="M8 5l11 7-11 7z" />,
};

export default function Icon({ name, className }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
