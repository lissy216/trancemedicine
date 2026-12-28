import type { Metadata } from "next";
import PolicyPage, { A, H2, P } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Cookies Policy",
  description:
    "Which cookies trancemedicine.com uses, which other companies may set their own, and how to refuse them.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPolicy() {
  return (
    <PolicyPage title="Cookies Policy" date="December 27, 2026">
      <H2>What a cookie is</H2>
      <P>
        A cookie is a small text file that a website leaves in your browser so it can recognize you
        later. Some keep you signed in. Others follow you from one site to the next.
      </P>

      <H2>The short version</H2>
      <P>
        This website sets no cookies of its own. There is no advertising. The one place another
        company may set cookies is the booking calendar on the private sessions page.
      </P>

      <H2>Counting visits</H2>
      <P>
        We use two tools from Vercel, the company that hosts this website: Web Analytics and Speed
        Insights. They tell us how many people visit, which pages are read, roughly where visitors
        are, what kind of device they use, and how quickly the pages load. Neither one sets a
        cookie. We see totals, never names.
      </P>

      <H2>Other companies</H2>
      <P>
        The <A href="/sessions/private">private sessions page</A> contains a booking calendar run by
        Calendly. When you open that page, Calendly loads and may set its own cookies, some for
        running the calendar and some for its own statistics. Its{" "}
        <A href="https://calendly.com/legal/privacy-notice">privacy notice</A> explains them. If you
        would rather avoid that, <A href="/contact">write to us</A> and we will find a time
        together.
      </P>

      <H2>Morrow</H2>
      <P>
        Your conversation with Morrow is not stored in your browser. It is gone when you close or
        reload the page. The <A href="/privacy">privacy policy</A> explains where your messages go
        while you are talking.
      </P>

      <H2>Security</H2>
      <P>
        Vercel also protects this website from attacks. If its systems suspect that a visitor is a
        bot, they may show a brief security check and set a short-lived cookie to remember that the
        check was passed.
      </P>

      <H2>Your browser</H2>
      <P>
        You can block or delete cookies in your browser’s settings at any time. Every page here will
        still open.
      </P>

      <H2>If this changes</H2>
      <P>
        If we add a cookie, this page will say what it does, and we will ask you first wherever the
        law requires it.
      </P>

      <H2>Contact</H2>
      <P>Use the <A href="/contact">contact form</A>. Every message is read.</P>
    </PolicyPage>
  );
}
