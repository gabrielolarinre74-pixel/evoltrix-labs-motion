// A shared 28-unit grid keeps the accent and the main outline optically aligned.
const paths = [
  [
    "M3 7.5 14 2.8l11 4.7L14 12 3 7.5ZM3 19.5 14 24l11-4.5",
    "M3 13.5 14 18l11-4.5",
  ],
  [
    "M5 18.5a4 4 0 0 1-1-7.3 5 5 0 0 1 4.4-6.1A3.4 3.4 0 0 1 14 4v17a4.6 4.6 0 0 1-9-2.5Zm0 0c.1-2 1.2-3.3 3.1-3.9M14 11h6V6M14 17h7l3 3",
    "M22 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM23 11h2M18.5 22v2",
  ],
  [
    "M6 4h16q3 0 3 3v14q0 3-3 3H6q-3 0-3-3V7q0-3 3-3ZM3 10h22M7 7h.1M10 7h.1",
    "m12 14-3 3 3 3m4-6 3 3-3 3",
  ],
  [
    "M10 2.5h8q3.5 0 3.5 3.5v16q0 3.5-3.5 3.5h-8Q6.5 25.5 6.5 22V6q0-3.5 3.5-3.5ZM12 6h4",
    "M12 22h4",
  ],
  [
    "M3 7h22M3 20h22M7 9v11M21 9v11M14 9v11",
    "M5 4.5h4.5V9H5ZM18.5 4.5H23V9h-4.5Z",
  ],
  [
    "M9.5 4H6q-3 0-3 3v4q0 3 3 3h11m1.5 10H22q3 0 3-3v-4q0-3-3-3h-5M7 21h6",
    "m14 11 3 3-3 3M16 4h6",
  ],
];
export function ServiceIcon({ index }: { index: number }) {
  const [base, detail] = paths[index];
  return (
    <svg
      className="serviceIcon"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={base} />
      <path
        d={detail}
        stroke="#e24618"
        fill={index === 4 ? "var(--paper)" : "none"}
      />
    </svg>
  );
}
