import Link from "next/link";

// The frame and text styles shared by this site's policy pages, and the list the
// footer reads. When a policy changes, change the date on its own page. The pages
// describe what the site really does, so update them when a form, an embed, a
// cookie or a payment rule changes. The company is named on these pages only.

export const POLICIES = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/dmca", label: "DMCA Policy" },
  { href: "/acceptable-use", label: "Acceptable Use Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/refunds", label: "Refund Policy" },
  { href: "/cookies", label: "Cookies Policy" },
];

const linkStyle = { color: "#8A4F36", textDecoration: "underline", textUnderlineOffset: "3px" };

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} style={linkStyle}>
        {children}
      </Link>
    );
  }
  const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} style={linkStyle} {...newTab}>
      {children}
    </a>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl mt-12 mb-4" style={{ fontFamily: "Georgia, serif", color: "#8A4F36" }}>{children}</h2>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-base leading-relaxed mb-4">{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-6 mb-4">{children}</ul>;
}

export function LI({ children }: { children: React.ReactNode }) {
  return <li className="text-base leading-relaxed mb-2">{children}</li>;
}

export default function PolicyPage({
  title,
  date,
  children,
}: {
  title: string;
  date: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="py-20 px-6" style={{ backgroundColor: "#2F2925" }}>
        <div className="max-w-2xl mx-auto">
          <h1
            className="text-4xl md:text-5xl leading-tight mb-6"
            style={{ fontFamily: "Georgia, serif", color: "#EADDC8" }}
          >
            {title}
          </h1>
          <p className="text-sm mb-2" style={{ color: "#d4c4a8" }}>
            Effective date: {date}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#d4c4a8" }}>
            Covers: this website, trancemedicine.com. Operated by The 8th Fire, Inc., an Ontario, Canada
          corporation, which is the “we” on this page.
          </p>
        </div>
      </section>
      <section className="pt-4 pb-20 px-6" style={{ backgroundColor: "#EADDC8", color: "#2F2925" }}>
        <div className="max-w-2xl mx-auto break-words">{children}</div>
      </section>
    </>
  );
}
