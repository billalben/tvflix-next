import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-6 text-center">
      <h2 className="text-[4rem] font-bold text-white">Page not found</h2>
      <p className="text-on-surface-variant">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-primary px-6 py-3 text-[1.5rem] font-bold text-white hover:bg-primary-variant"
      >
        Back to home
      </Link>
    </div>
  );
}
