import type { Metadata } from "next";
import PolicyPage, { A, H2, P } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "There are no refunds for sessions, groups, workshops or the CPH training. How to move a private session with 48 hours of notice.",
  alternates: { canonical: "/refunds" },
};

export default function RefundPolicy() {
  return (
    <PolicyPage title="Refund Policy" date="December 27, 2026">
      <H2>The short version</H2>
      <P>
        There are no refunds for private sessions, session packages, group programs, workshops,
        retreats, or The Quiet Fire CPH training. We tell you the price before you pay, so please{" "}
        <A href="/contact">ask us anything</A> you need to know first.
      </P>

      <H2>Moving a private session</H2>
      <P>
        Life happens. Give us at least 48 hours of notice and we will move your session to another
        time. With less notice than that, or if you do not arrive, the fee is not refunded and we
        may not be able to move it. If you arrive late, the session may be shorter at the full rate.
      </P>

      <H2>The Quiet Fire CPH training</H2>
      <P>
        Tuition is not refundable, whether you pay all at once or by a payment plan. Your enrollment
        agreement sets out the completion requirements and any option to defer.
      </P>

      <H2>The book</H2>
      <P>
        If you bought the book from a shop, ask that shop, since its own return policy applies. If
        you got your copy from us and it arrived damaged or misprinted,{" "}
        <A href="/contact">write to us</A> and we will put it right.
      </P>

      <H2>Your rights</H2>
      <P>
        Nothing here takes away a right you have under consumer protection law where you live,
        including Ontario’s Consumer Protection Act.
      </P>

      <H2>Changes and questions</H2>
      <P>
        Any change will be posted here with a new effective date. It will not change the terms of
        something you have already paid for. For anything else, <A href="/contact">write to us</A>.
      </P>
    </PolicyPage>
  );
}
