import type { ReactNode } from "react";
export type FeatureCardData = {
  icon: ReactNode;
  title: string;
  description: string;
};
/** A feature card. */
export default function FeatureCard({ d, cids }: { d: FeatureCardData; cids: string[] }) {
  return (
    <div data-cid={cids[0]} className="border border-solid border-accent block p-5 rounded-[28px] bg-color-001 shadow-[var(--clr-0)_0px_0px_0px_0px,var(--clr-0)_0px_0px_0px_0px,var(--color-003)_0px_4px_20px_-2px]">
      <div data-cid={cids[1]} className="flex rounded-[20px] justify-center items-center text-primary bg-color-003 h-10 w-10">
        <svg data-cid={cids[2]} className="block overflow-hidden align-middle h-5 w-5" data-component="icon" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d.icon}</svg>
      </div>
      <h3 data-cid={cids[3]} className="block mt-2.5 [font-family:'Playfair_Display',_Georgia,_Cambria,_'Times_New_Roman',_serif,_Georgia,_serif] text-lg font-bold leading-7" data-component="heading">
        {d.title}
      </h3>
      <p data-cid={cids[4]} className="block mt-2.5 text-muted-foreground text-xs leading-[1.25rem]">
        {d.description}
      </p>
    </div>
  );
}
