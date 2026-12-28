import type { Metadata } from "next";
import { A, POLICIES } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for Trance Medicine sessions, training and website.",
};

export default function Legal() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 px-6" style={{ backgroundColor: "#2F2925" }}>
        <div className="max-w-2xl mx-auto">
          <h1
            className="text-4xl md:text-5xl leading-tight"
            style={{ fontFamily: "Georgia, serif", color: "#EADDC8" }}
          >
            Terms of Service
          </h1>
        </div>
      </section>

      {/* The privacy policy moved to its own page; #privacy keeps old links working. */}
      <section id="privacy" className="py-12 px-6" style={{ backgroundColor: "#EADDC8" }}>
        <div className="max-w-2xl mx-auto text-base leading-relaxed" style={{ color: "#2F2925" }}>
          <p className="mb-4">Each policy has its own page:</p>
          <ul className="list-disc pl-6">
            {POLICIES.map((p) => (
              <li key={p.href} className="mb-2">
                <A href={p.href}>{p.label}</A>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Terms */}
      <section id="terms" className="py-20 px-6" style={{ backgroundColor: "#2F2925" }}>
        <div className="max-w-2xl mx-auto">
          <h2
            className="text-2xl mb-8"
            style={{ fontFamily: "Georgia, serif", color: "#D9AA3A" }}
          >
            The Terms
          </h2>
          <p className="text-xs mb-8 italic" style={{ color: "#B38A32" }}>
            Last updated December 27, 2026.
          </p>
          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "#EADDC8" }}>
            {[
              {
                title: "Scope of Practice",
                body: "Hypnosis services provided here are not therapy, not medical treatment, and not a substitute for professional mental health care. Referrals to appropriate professionals are made when indicated. Clients are responsible for disclosing relevant medical and mental health history during intake.",
              },
              {
                title: "Session Policies",
                body: "Private sessions can be moved with at least 48 hours of notice. Session fees are not refundable. Late arrivals may result in a shortened session at the full session rate. Sessions are not recorded without explicit consent. Session content is held in confidence by the practitioner within applicable legal and ethical limits.",
              },
              {
                title: "Program Enrollment",
                body: "Enrollment in The Quiet Fire CPH program is subject to the terms provided at the time of enrollment. Tuition is not refundable. Completion requirements and deferral options are outlined in the enrollment agreement. Course materials remain the intellectual property of Trance Medicine and may not be reproduced or distributed without written permission.",
              },
              {
                title: "Limitation of Liability",
                body: "No guarantees of specific outcomes are made for any service, session, or program. Clients and students take full responsibility for their own wellbeing and decisions. Trance Medicine is not liable for decisions made based on information provided through this site or any of its programs.",
              },
            ].map((section) => (
              <div key={section.title}>
                <h3
                  className="text-base mb-3"
                  style={{ fontFamily: "Georgia, serif", color: "#B38A32" }}
                >
                  {section.title}
                </h3>
                <p>{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
