import Link from "next/link";

type SectionHeadingProps = {
  /** Shown as the page's breadcrumb trail (Home / eyebrow), not as a label over the heading. */
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  titleAs?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  titleAs = "h2",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const TitleTag = titleAs;

  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignment}`}>
      {titleAs === "h1" ? (
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{eyebrow}</li>
          </ol>
        </nav>
      ) : null}
      <TitleTag style={{ fontSize: titleAs === "h1" ? "var(--text-display-s)" : undefined }}>{title}</TitleTag>
      <p className="lead text-(--text-muted)">{description}</p>
    </div>
  );
}
