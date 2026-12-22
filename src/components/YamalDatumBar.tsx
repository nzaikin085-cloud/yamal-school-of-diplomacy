export function YamalDatumBar({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-1 w-[72px] shrink-0 overflow-hidden rounded-none ${className}`}
    >
      <span className="h-full w-6 bg-[#FBB900]" />
      <span className="h-full w-6 bg-[#EB5793]" />
      <span className="h-full w-6 bg-[#17A553]" />
    </span>
  );
}
