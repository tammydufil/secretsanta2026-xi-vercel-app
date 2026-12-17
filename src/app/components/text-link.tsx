export type TextLinkData = {
  href: string;
  label: string;
};
/** A text link. */
export default function TextLink({ d, cids }: { d: TextLinkData; cids: string[] }) {
  return (
    <a data-cid={cids[0]} className="block cursor-pointer hover:text-color-006 hover:outline-color-006 hover:[text-decoration-color:var(--color-006)]" data-component="link" href={d.href}>
      {d.label}
    </a>
  );
}
