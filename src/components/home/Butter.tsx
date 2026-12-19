// A pat of butter seen from the side, 60 by 30.
export function ButterShape() {
  return (
    <>
      <rect className="butter-side" width="60" height="30" rx="7" />
      <path className="butter-top" d="M7 0H53A7 7 0 0 1 60 7V11H0V7A7 7 0 0 1 7 0Z" />
    </>
  );
}

type ButterProps = {
  className?: string;
};

export function Butter({ className }: ButterProps) {
  return (
    <svg className={className} viewBox="0 0 60 30" aria-hidden="true">
      <ButterShape />
    </svg>
  );
}
