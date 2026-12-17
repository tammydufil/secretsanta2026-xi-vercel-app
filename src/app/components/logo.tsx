import type { ReactNode } from "react";
export type LogoData = {
  icon: ReactNode;
  text: string;
};
/** A logo. */
export default function Logo({ d, cids }: { d: LogoData; cids: string[] }) {
  return (
    <span data-cid={cids[0]} className="h-4 flex items-center gap-1.5">
      <svg data-cid={cids[1]} className="block overflow-hidden align-middle text-color-004 h-4 w-4" data-component="icon" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d.icon}</svg>
      {d.text}
    </span>
  );
}
