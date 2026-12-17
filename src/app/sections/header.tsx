/** Page header. */
export default function Header() {
  return (
    <header className="h-16 block sticky top-0 z-30 text-color-001 bg-primary shadow-[var(--clr-0)_0px_0px_0px_0px,var(--clr-0)_0px_0px_0px_0px,var(--color-003)_0px_4px_20px_-2px]" data-cid="n15">
      <div className="flex mx-auto px-6 justify-between items-center max-w-5xl h-16 max-md:px-4" data-cid="n16">
        <a className="h-11 flex items-center gap-2.5 cursor-pointer" data-cid="n17" data-component="link" href="/">
          <div className="border-2 border-solid border-border flex rounded-[20px] justify-center items-center shrink-0 text-lg leading-7 shadow-[var(--clr-0)_0px_0px_0px_0px,var(--clr-0)_0px_0px_0px_0px,var(--clr-1)_0px_6px_24px_-4px] [animation-name:santaFloat] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] h-9 w-9 hover:transform-[matrix(0.999712,0.0240174,-0.0240174,0.999712,0,-5.06434)] focus:transform-[matrix(0.999956,0.00933606,-0.00933606,0.999956,0,-3.80239)]" style={{ backgroundImage: "linear-gradient(to right bottom, var(--color-004), var(--clr-2))" }} data-cid="n18" aria-hidden="true">
            🎅
          </div>
          <div className="h-11 block" data-cid="n19">
            <span className="block [font-family:'Playfair_Display',_Georgia,_Cambria,_'Times_New_Roman',_serif,_Georgia,_serif] text-xl font-bold leading-5 tracking-[-0.5px]" data-cid="n20">
              Tolaram Secret Santa
            </span>
            <span className="inline text-color-006 text-[0.625rem] font-semibold leading-[0.9375rem] tracking-[1px] uppercase" data-cid="n21">
              ❄ Christmas 2026 Celebration ❄
            </span>
          </div>
        </a>
        <a className="h-9 block cursor-pointer" data-cid="n22" data-component="link" href="/auth">
          <div className="inline-flex px-3.5 rounded-2xl justify-center items-center gap-1.5 text-clr-3 text-sm font-semibold leading-5 text-center bg-color-006 shadow-[var(--clr-0)_0px_0px_0px_0px,var(--clr-0)_0px_0px_0px_0px,var(--clr-1)_0px_6px_24px_-4px] h-9 hover:[filter:brightness(1.05)]" data-cid="n23" data-component="button">
            Sign In
          </div>
        </a>
      </div>
    </header>
  );
}
