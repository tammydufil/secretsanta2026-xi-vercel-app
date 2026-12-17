import Icon from "../svgs/svg-icon";
import Icon2 from "../svgs/svg-icon2";
import Logo, { type LogoData } from "../components/logo";
import { Logo_cids } from "../_cids";
const Logo_data: LogoData[] = [
    { icon: <>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
        </>, text: "Verified Secret Matching" },
    { icon: <>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </>, text: "Private Anonymous Chat" },
    { icon: <>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </>, text: "Less guessing. More gifting." }
];
/** Logo Cloud section. */
export default function LogoCloudSection({ logos = Logo_data } = {}) {
  return (
    <section className="block mx-auto pt-12 pb-20 px-6 max-w-5xl max-md:pb-16 max-md:px-4" data-cid="n24">
      <div className="h-127.5 grid items-center gap-10 grid-rows-[510px] grid-cols-12 max-md:h-[68.9875rem] max-md:grid-rows-[642.781px_421px] max-lg:grid-cols-1 md:max-lg:h-[875.5px] md:max-lg:grid-rows-[462px_373.5px]" data-cid="n25">
        <div className="h-127.5 block col-start-[span_7] col-end-[span_7] max-md:h-[40.175rem] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:h-115.5" data-cid="n26">
          <span className="h-7 inline-flex py-1.5 px-3.5 rounded-full items-center gap-1 text-clr-2 text-xs font-medium leading-4" data-cid="n27">
            🎅 Tolaram Secret Santa — Christmas 2026
          </span>
          <h1 className="block mt-6 text-primary [font-family:'Playfair_Display',_Georgia,_Cambria,_'Times_New_Roman',_serif,_Georgia,_serif] text-5xl font-bold leading-12 tracking-[-1.2px] max-md:text-4xl max-md:leading-[2.5rem] max-md:tracking-[-0.9px]" data-cid="n28" data-component="heading">
            {"Ho Ho Ho! Everyone has a secret. "}
            <span className="inline text-clr-4 italic" data-cid="n29">
              Yours comes with a gift.
            </span>
          </h1>
          <p className="w-full h-19.5 block mt-6 text-muted-foreground leading-6.5 max-w-lg max-md:h-26" data-cid="n30">
            {"Welcome to "}
            <strong className="inline font-bold" data-cid="n31">
              Tolaram Secret Santa 2026
            </strong>
            ! Sign up to join the celebration, swipe your gift vibe, chat anonymously with your Santa, and count down together to our Christmas Grand Reveal.
          </p>
          <div className="flex mt-6 pt-1 gap-3 max-md:flex-col" data-cid="n32">
            <a className="h-13.5 block cursor-pointer max-md:h-13" data-cid="n33" data-component="link" href="/auth?mode=register">
              <div className="inline-flex py-3.5 px-6 rounded-[20px] justify-center items-center gap-2.5 text-color-001 font-medium text-center bg-primary shadow-[var(--clr-0)_0px_0px_0px_0px,var(--clr-0)_0px_0px_0px_0px,var(--color-003)_0px_4px_20px_-2px] h-[3.25rem] w-auto max-md:w-full hover:bg-color-004" data-cid="n34" data-component="button">
                {"🎅 Join as Participant "}
                <Icon cid={"n35"} />
              </div>
            </a>
            <a className="h-13.5 block cursor-pointer" data-cid="n36" data-component="link" href="/auth">
              <div className="border border-solid border-color-005 inline-flex py-3.5 px-6 rounded-[20px] justify-center items-center gap-2.5 text-primary font-medium text-center h-[3.375rem] w-auto max-md:w-full hover:bg-clr-10" data-cid="n37" data-component="button">
                Sign In (Participant / Admin)
              </div>
            </a>
          </div>
          <div className="w-full block mt-6 pt-2 max-w-md" data-cid="n38">
            <form className="h-13.5 border border-solid border-accent flex p-2 rounded-[20px] gap-2 bg-color-001 shadow-[var(--clr-0)_0px_0px_0px_0px,var(--clr-0)_0px_0px_0px_0px,var(--color-003)_0px_4px_20px_-2px] max-md:h-24.5 max-md:flex-col" data-cid="n39">
              <label className="w-px h-px block absolute min-w-0 -m-px overflow-hidden whitespace-nowrap text-nowrap cursor-default" data-cid="n40" htmlFor="join-code-input">
                Enter circle join code or invite link
              </label>
              <input className="w-75 h-9 block py-2 px-3 flex-1 overflow-clip text-sm leading-5 cursor-text max-md:w-[20.3125rem] focus:outline-clr-0 focus:[outline-style:solid] focus:outline-2" data-cid="n41" data-component="input" id="join-code-input" placeholder="Have a join code? e.g. TOLARAM-2026" type="text" value="" />
              <button className="flex px-3.5 rounded-2xl justify-center items-center gap-1.5 text-primary text-sm leading-5 text-center bg-clr-5 cursor-pointer h-9 hover:bg-clr-11" data-cid="n42" data-component="button" type="submit">
                {"Join a Circle "}
                <Icon2 cid={"n43"} />
              </button>
            </form>
          </div>
          <div className="flex mt-6 pt-1 flex-wrap items-center gap-y-2 gap-x-5 text-muted-foreground text-xs leading-4" data-cid="n44">
            {logos.map((d, i) => <Logo key={i} d={d} cids={Logo_cids[i]} />)}
          </div>
        </div>
        <div className="block col-start-[span_5] col-end-[span_5] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial]" data-cid="n51">
          <div className="h-[25.8125rem] border-2 border-solid border-border block relative p-7 rounded-4xl overflow-hidden text-color-001 shadow-[var(--clr-0)_0px_0px_0px_0px,var(--clr-0)_0px_0px_0px_0px,var(--accent)_0px_12px_32px_-4px] max-md:h-[26.3125rem] max-md:p-6 md:max-lg:h-[373.5px]" style={{ backgroundImage: "linear-gradient(to right bottom, var(--primary), var(--clr-2), var(--clr-3))" }} data-cid="n52">
            <div className="w-30 h-24 block absolute -top-12 -right-12 opacity-15 text-8xl leading-24 pointer-events-none" data-cid="n53">
              🎅
            </div>
            <div className="flex relative mt-5 justify-between items-center" data-cid="n54">
              <span className="block text-color-006 text-xs font-semibold leading-4 tracking-[1.2px] uppercase" data-cid="n55">
                🎄 Tolaram Secret Mission
              </span>
              <span className="block py-1 px-3 rounded-full text-xs leading-4 bg-surface" data-cid="n56">
                {"❄️ Snow & Magic"}
              </span>
            </div>
            <div className="block relative mt-5 p-4 rounded-[20px] text-foreground bg-background shadow-[var(--clr-0)_0px_0px_0px_0px,var(--clr-0)_0px_0px_0px_0px,var(--color-003)_0px_4px_20px_-2px]" data-cid="n57">
              <p className="block text-color-004 text-xs font-semibold leading-4 tracking-[0.6px] uppercase" data-cid="n58">
                Your Secret Recipient’s Vibe
              </p>
              <p className="block mt-2 [font-family:'Playfair_Display',_Georgia,_Cambria,_'Times_New_Roman',_serif,_Georgia,_serif] text-xl font-bold leading-7" data-cid="n59">
                The Cozy Collector ✨
              </p>
              <p className="block mt-2 text-muted-foreground text-xs leading-[1.25rem]" data-cid="n60">
                Loves specialty coffee, thoughtful books, and desk accessories. Prefers practical gifts and asked to avoid strong perfumes.
              </p>
            </div>
            <div className="border border-solid border-surface block relative mt-5 p-4 rounded-[20px] bg-clr-6" data-cid="n61">
              <p className="block text-color-006 text-[0.6875rem] leading-[1.0625rem] tracking-[0.55px] uppercase" data-cid="n62">
                Anonymous Chat · Secret Santa 🎅
              </p>
              <p className="block mt-1.5 text-clr-7 text-sm leading-5" data-cid="n63">
                “Ho ho ho! Do you prefer coffee beans or a thermal travel mug?”
              </p>
              <p className="block mt-1.5 text-clr-8 text-xs leading-4 text-right" data-cid="n64">
                “Coffee beans always win! ☕🎄”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
