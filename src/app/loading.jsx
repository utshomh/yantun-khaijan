export default function Loading() {
  return (
    <div className="flex-1 px-6 flex items-center justify-center bg-base-100 text-primary">
      <div className="text-center space-y-4 px-6">
        {/* Spinner */}
        <div className="mx-auto h-8 w-8 rounded-full border-4 border-secondary/40 border-t-primary animate-spin"></div>

        {/* Loading text */}
        <p className="text-sm tracking-wide opacity-80">Loading…</p>
      </div>
    </div>
  );
}
