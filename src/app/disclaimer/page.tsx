import type { Metadata } from "next";
import PolicyPage, { A, H2, P } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Hypnosis is not therapy or medical treatment. Who should not do it, what is not promised, and where to find help right now.",
  alternates: { canonical: "/disclaimer" },
};

export default function Disclaimer() {
  return (
    <PolicyPage title="Disclaimer" date="December 27, 2026">
      <H2>If you are in danger now</H2>
      <P>
        Nobody watches this website for emergencies. In Canada or the United States, call or text{" "}
        <A href="tel:988">988</A> at any hour. First Nations, Inuit and Métis people in Canada can
        call the Hope for Wellness Help Line at <A href="tel:+18552423310">1-855-242-3310</A>. If
        you are in immediate danger, call 911 or your local emergency number.
      </P>

      <H2>Not therapy, not medicine</H2>
      <P>
        Hypnosis, as it is offered here, is not therapy, not medical treatment, and not a substitute
        for mental health care. The book, the newsletter, the guided practices and this website are
        not medical, psychological or legal advice. Do not stop or delay care because of something
        you read here.
      </P>

      <H2>When hypnosis is not safe</H2>
      <P>
        Do not book a session or use a guided practice if any of these is true for you now: active
        psychosis, thoughts of suicide, severe dissociative identity disorder, uncontrolled
        epilepsy, or intoxication. Other conditions need to be talked through at intake, so tell us
        about your medical and mental health history. If you are unsure, ask your doctor first.
      </P>
      <P>
        Never listen to a guided practice while driving, using machinery, or doing anything that
        needs your full attention.
      </P>

      <H2>What the certificate means</H2>
      <P>
        The Quiet Fire is a 100-hour training aligned with the standards of the International
        Certification Board of Clinical Hypnotherapists. The certificate is not a government
        licence, and it does not allow you to practise psychotherapy, medicine or any other
        regulated profession. Before you see clients, find out what the law requires where you live.
      </P>

      <H2>No promised results</H2>
      <P>
        Nobody can honestly guarantee what a session, a training or a book will do for you. We do
        not. The quotation on the home page is one person’s experience, and yours may be different.
      </P>

      <H2>Morrow</H2>
      <P>
        Morrow is an AI chatbot. AI makes mistakes, and it can state them with confidence. Its
        replies are not advice. Check anything that matters, such as a price or a date, on the page
        itself or with us.
      </P>

      <H2>Accuracy</H2>
      <P>
        We try to keep every page correct, and we fix mistakes when we find them. Session prices,
        training dates and tuition can change. We confirm them with you before you pay. The website
        is provided as it is, without warranties of any kind, to the extent the law allows.
      </P>

      <H2>Links</H2>
      <P>
        Some pages link to other websites. We do not control them, and they set their own terms.
      </P>

      <H2>Legal limits</H2>
      <P>
        To the extent the law allows, we are not responsible for loss or harm that results from
        using this website or relying on what is written here. Some places do not allow that kind of
        limit. Where that is so, you keep every right the law gives you.
      </P>

      <H2>Changes and questions</H2>
      <P>
        Any change will be posted here with a new effective date. If something on this page is
        unclear, <A href="/contact">write to us</A>.
      </P>
    </PolicyPage>
  );
}
