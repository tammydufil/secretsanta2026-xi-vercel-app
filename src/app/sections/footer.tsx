import TextLink from "../components/text-link";
import { TextLink_cids } from "../_cids";
import { textLinkData as textLinkDataContent } from "../content";
/** Site footer. */
export default function Footer({ textLinkData = textLinkDataContent } = {}) {
  return (
    <footer className="block py-8 text-color-001 bg-clr-2" data-cid="n91">
      <div className="h-7 flex mx-auto px-6 justify-between items-center gap-4 text-xs leading-4 max-w-5xl max-md:h-15 max-md:px-4 max-md:flex-col" data-cid="n92">
        <div className="h-7 block" data-cid="n93">
          <span className="inline [font-family:'Playfair_Display',_Georgia,_Cambria,_'Times_New_Roman',_serif,_Georgia,_serif] text-lg font-bold leading-7" data-cid="n94">
            🎅 Tolaram Secret Santa
          </span>
          {" "}
          <span className="inline text-clr-9" data-cid="n95">
            — Christmas 2026
          </span>
        </div>
        <div className="h-4 flex items-center gap-5 text-color-007" data-cid="n96">
          {textLinkData.map((d, i) => <TextLink key={i} d={d} cids={TextLink_cids[i]} />)}
        </div>
      </div>
    </footer>
  );
}
