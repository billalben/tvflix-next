export function Spinner({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block rounded-full border-[3px] border-white border-r-transparent animate-spin-slow ${className}`}
      aria-hidden
    />
  );
}
