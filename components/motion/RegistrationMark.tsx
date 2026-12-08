export function RegistrationMark({ className }: { className?: string }) {
  return (
    <svg
      className={`registration-mark ${className ?? ""}`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="20" cy="20" r="7" />
      <circle cx="20" cy="20" r="14" />
      <path d="M20 0v13M20 27v13M0 20h13M27 20h13" />
    </svg>
  );
}
