import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center text-primary">
      <div className="max-w-lg text-center space-y-4 px-6">
        <h1 className="text-4xl font-semibold tracking-tight">
          Page not found
        </h1>

        <p className="text-secondary leading-relaxed opacity-90">
          The page you’re looking for doesn’t exist.
        </p>

        <div>
          <Link
            href="/"
            className="inline-block text-sm font-medium underline underline-offset-4 text-accent hover:opacity-80 transition-opacity"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
