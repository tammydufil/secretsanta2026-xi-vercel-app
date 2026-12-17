import FeatureCard, { type FeatureCardData } from "../components/feature-card";
import { FeatureCard_cids } from "../_cids";
const FeatureCard_data: FeatureCardData[] = [
    { icon: <>
          <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
          <circle cx="12" cy="12" r="10" />
          </>, title: "1. Swipe Your Gift Vibe", description: "Swipe quick gift cards so your Secret Santa knows what makes you smile—no awkward guessing." },
    { icon: <>
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          </>, title: "2. Chat Anonymously", description: "Ask your recipient questions and reply to your Secret Santa while identities stay completely secret." },
    { icon: <>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          </>, title: "3. Trade Mystery Clues", description: "Drop playful clues, complete Christmas challenges, and submit your Secret Santa prediction." },
    { icon: <>
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
          <path d="M20 3v4" />
          <path d="M22 5h-4" />
          <path d="M4 17v2" />
          <path d="M5 18H3" />
          </>, title: "4. Christmas Grand Reveal", description: "Unwrap your animated gift box when the countdown hits zero and share festive memories." }
];
/** Feature Grid section. */
export default function FeatureGridSection({ features = FeatureCard_data } = {}) {
  return (
    <section className="border-t border-solid border-t-color-003 border-b border-b-color-003 block py-14" data-cid="n65">
      <div className="block mx-auto px-6 max-w-5xl max-md:px-4" data-cid="n66">
        <div className="block" data-cid="n67">
          <p className="block text-color-004 text-xs font-semibold leading-4 tracking-[1.2px] uppercase" data-cid="n68">
            ❄️ How Tolaram Secret Santa Works
          </p>
          <h2 className="block mt-1 text-primary [font-family:'Playfair_Display',_Georgia,_Cambria,_'Times_New_Roman',_serif,_Georgia,_serif] text-3xl font-bold leading-9" data-cid="n69" data-component="heading">
            Four festive steps to Christmas joy
          </h2>
        </div>
        <div className="w-full grid mt-8 gap-4 grid-rows-[216.5px] max-md:grid-rows-[169px_169px_169px_169px] md:max-lg:grid-rows-[169px_169px] grid-cols-1 md:grid-cols-2 lg:grid-cols-4" data-cid="n70">
          {features.map((d, i) => <FeatureCard key={i} d={d} cids={FeatureCard_cids[i]} />)}
        </div>
      </div>
    </section>
  );
}
