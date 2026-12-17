export default function Icon2({ cid }: { cid?: string }) {
  return (
    <svg className="block overflow-hidden align-middle h-3.5 w-3.5 focus:outline-clr-12 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-cid={cid}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
