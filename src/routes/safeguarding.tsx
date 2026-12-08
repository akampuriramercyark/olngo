import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { PageHero, Section } from "~/components/page";
import { Inline } from "~/components/placeholder";
import { pageHead } from "~/lib/seo";

export const Route = createFileRoute("/safeguarding")({
  head: () =>
    pageHead({
      path: "/safeguarding",
      title: "Safeguarding & Child Protection Policy — OLNGO",
      description:
        "OLNGO's Safeguarding & Child Protection Policy: who it protects, the code of conduct, how to report a concern, how concerns are handled, and consent for photographs and stories.",
    }),
  component: Safeguarding,
});

/** The fourteen sections, in the policy's own order, for the page nav. */
const sections = [
  { id: "purpose", title: "Purpose" },
  { id: "who-this-policy-protects", title: "Who This Policy Protects" },
  { id: "safeguarding-commitments", title: "Our Safeguarding Commitments" },
  { id: "code-of-conduct", title: "Code of Conduct" },
  { id: "safe-recruitment", title: "Safe Recruitment and Screening" },
  { id: "safe-program-delivery", title: "Safe Program Delivery" },
  { id: "reporting-a-concern", title: "Reporting a Safeguarding Concern" },
  { id: "how-concerns-are-handled", title: "How Safeguarding Concerns Are Handled" },
  { id: "photographs-and-consent", title: "Photographs, Videos, Stories and Consent" },
  { id: "confidentiality", title: "Confidentiality and Protection of Information" },
  { id: "protection-against-retaliation", title: "Protection Against Retaliation" },
  { id: "training-and-awareness", title: "Training and Awareness" },
  { id: "review-and-accountability", title: "Review and Accountability" },
  { id: "policy-approval", title: "Policy Approval" },
] as const;

/* ---------------------------------------------------------------------------
 * Small typographic helpers, so every section reads the same way.
 * ------------------------------------------------------------------------ */

function P({ children }: { children: ReactNode }) {
  return <p className="text-[0.975rem] leading-[1.75] text-ink-700">{children}</p>;
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="text-[0.975rem] font-semibold leading-[1.7] text-ink-900">
      {children}
    </p>
  );
}

function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="pt-2 text-lg font-semibold tracking-tight text-ink-950">
      {children}
    </h3>
  );
}

function Bullets({ items }: { items: ReadonlyArray<ReactNode> }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li
          key={i}
          className="relative pl-5 text-[0.95rem] leading-[1.7] text-ink-700 before:absolute before:left-0 before:top-[0.62em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-600/60"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Numbered({ items }: { items: ReadonlyArray<ReactNode> }) {
  return (
    <ol className="space-y-2.5">
      {items.map((item, i) => (
        <li
          key={i}
          className="grid grid-cols-[1.6rem_1fr] gap-1 text-[0.95rem] leading-[1.7] text-ink-700"
        >
          <span
            aria-hidden="true"
            className="font-display text-sm font-semibold text-brand-700"
          >
            {i + 1}.
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function PolicySection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 border-t border-sand-200 pt-10 first:border-0 first:pt-0"
    >
      <h2
        id={`${id}-heading`}
        className="text-2xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-[1.7rem]"
      >
        <span className="mr-2 text-brand-700">{number}.</span>
        {title}
      </h2>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

/** A labelled line in the contact or approval block. */
function Blank({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const supplied = !value.startsWith("[Insert");
  const isEmail = /^[^@\s]+@[^@\s]+$/.test(value);
  return (
    <div className="grid gap-1 border-b border-dashed border-sand-300 pb-2.5 last:border-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="text-sm font-semibold text-ink-900">{label}</dt>
      <dd className="text-[0.95rem] leading-relaxed text-ink-700">
        {!supplied ? (
          <Inline>{value}</Inline>
        ) : isEmail ? (
          <a
            href={`mailto:${value}`}
            className="underline decoration-brand-700/40 underline-offset-2 transition hover:decoration-brand-700"
          >
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

function Safeguarding() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Safeguarding & Child Protection Policy"
        lead="OLNGO is committed to protecting children, girls, vulnerable individuals, and communities from abuse, exploitation, neglect, harm, and inappropriate conduct."
      >
        <dl className="grid gap-x-10 gap-y-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-ink-900">Policy owner</dt>
            <dd className="text-ink-600">OLNGO Management</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-900">Applies to</dt>
            <dd className="text-ink-600">Uganda and Malawi operations</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-semibold text-ink-900">Review cycle</dt>
            <dd className="text-ink-600">
              Annual, and whenever a significant safeguarding incident or policy
              change requires review
            </dd>
          </div>
        </dl>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Sections of this policy" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
              On this page
            </p>
            <ol className="mt-4 space-y-1.5 border-l border-sand-200">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px flex gap-2 border-l border-transparent py-1 pl-3 text-sm leading-snug text-ink-600 transition hover:border-brand-600 hover:text-brand-700"
                  >
                    <span aria-hidden="true" className="tabular-nums text-ink-400">
                      {i + 1}.
                    </span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-[68ch] space-y-10">
            <PolicySection id="purpose" number={1} title="Purpose">
              <P>
                OLNGO is committed to protecting children, girls, vulnerable
                individuals, and communities from abuse, exploitation, neglect,
                harm, and inappropriate conduct.
              </P>
              <P>
                We recognize that our responsibility to safeguard extends to
                everyone who comes into contact with our organization, including
                through our programs, outreach activities, communications,
                fundraising, partnerships, digital platforms, and community
                engagement.
              </P>
              <P>
                Safeguarding is a responsibility shared by all representatives of
                OLNGO. We will take concerns seriously, act promptly, protect
                confidentiality, and prioritize the safety and dignity of
                affected individuals.
              </P>
            </PolicySection>

            <PolicySection id="who-this-policy-protects" number={2} title="Who This Policy Protects">
              <Lead>This policy protects:</Lead>
              <Bullets
                items={[
                  "Children under the age of 18, regardless of gender, background, disability, nationality, or circumstances.",
                  "Street-connected children and children experiencing homelessness, neglect, exploitation, or other forms of vulnerability.",
                  "Girls and young women participating in our programs or receiving support.",
                  "Vulnerable adults and individuals experiencing poverty, displacement, disability, abuse, or exploitation.",
                  "Beneficiaries, community members, and individuals interacting with OLNGO personnel.",
                  "Anyone who may be exposed to harm through OLNGO's activities, representatives, communications, or operations.",
                ]}
              />
              <P>
                OLNGO recognizes that certain individuals face increased
                safeguarding risks due to poverty, social exclusion, gender
                inequality, disability, age, dependency, or lack of access to
                protection services.
              </P>
            </PolicySection>

            <PolicySection id="safeguarding-commitments" number={3} title="Our Safeguarding Commitments">
              <Lead>OLNGO commits to:</Lead>
              <Numbered
                items={[
                  "Prioritizing the safety, dignity, rights, and best interests of children and vulnerable individuals.",
                  "Preventing abuse, exploitation, neglect, harassment, discrimination, and inappropriate relationships.",
                  "Providing safe environments for activities, outreach, education, mentorship, and community engagement.",
                  "Ensuring that staff, representatives, and partners understand their safeguarding responsibilities.",
                  "Establishing safe and accessible reporting mechanisms.",
                  "Responding to safeguarding concerns promptly, fairly, and confidentially.",
                  "Taking appropriate action against individuals who violate safeguarding standards.",
                  "Respecting the wishes and dignity of survivors while taking necessary protective action.",
                  "Preventing retaliation against individuals who report concerns in good faith.",
                  "Reviewing our safeguarding practices continuously and learning from incidents.",
                ]}
              />
            </PolicySection>

            <PolicySection id="code-of-conduct" number={4} title="Code of Conduct">
              <P>
                Every OLNGO employee, representative, contractor, consultant,
                partner, or individual acting on behalf of OLNGO must:
              </P>
              <H3>Expected conduct</H3>
              <Bullets
                items={[
                  "Treat all children, girls, beneficiaries, colleagues, and community members with respect.",
                  "Maintain professional boundaries at all times.",
                  "Use appropriate, respectful, and non-discriminatory language.",
                  "Obtain appropriate permission before photographing, recording, or interviewing individuals.",
                  "Conduct interactions with beneficiaries in safe, observable, and accountable environments.",
                  "Respect cultural differences while upholding human rights and safeguarding standards.",
                  "Report suspected abuse, exploitation, neglect, misconduct, or unsafe situations.",
                  "Use organizational resources and authority responsibly.",
                  "Respect confidentiality and protect personal information.",
                  "Follow safeguarding instructions during activities, outreach, travel, and community visits.",
                ]}
              />
              <H3>Prohibited conduct</H3>
              <Lead>OLNGO strictly prohibits:</Lead>
              <Bullets
                items={[
                  "Sexual exploitation, sexual abuse, or sexual harassment.",
                  "Physical abuse, corporal punishment, threats, intimidation, or humiliation.",
                  "Emotional or psychological abuse.",
                  "Neglect or deliberate withholding of essential assistance as punishment.",
                  "Discrimination, bullying, or degrading treatment.",
                  "Exploiting beneficiaries for personal, financial, political, or sexual gain.",
                  "Romantic or sexual relationships with children under 18.",
                  "Sexual relationships with beneficiaries where power imbalance, dependency, coercion, exploitation, or misuse of authority exists.",
                  "Giving money, gifts, or assistance in exchange for sexual favors or inappropriate personal relationships.",
                  "Soliciting personal loans, favors, services, or money from beneficiaries.",
                  "Taking children or beneficiaries to private residences or isolated locations without approved authorization and appropriate safeguards.",
                  "Communicating privately with children through personal social media accounts or disappearing-message platforms without authorized safeguards.",
                  "Sharing identifiable images, personal stories, case information, or sensitive details without appropriate authorization.",
                  "Using organizational authority to manipulate, threaten, silence, or retaliate against someone reporting a concern.",
                  "Concealing safeguarding incidents or interfering with reporting and investigation processes.",
                ]}
              />
              <P>
                Violations may result in disciplinary action, removal from duties,
                termination of engagement, referral to authorities, or legal
                action where appropriate.
              </P>
            </PolicySection>

            <PolicySection id="safe-recruitment" number={5} title="Safe Recruitment and Screening">
              <P>
                OLNGO recognizes that safeguarding begins before an individual is
                engaged.
              </P>
              <P>
                We commit to safer recruitment practices proportionate to the role
                and level of contact with children and vulnerable individuals.
              </P>
              <Lead>Recruitment procedures may include:</Lead>
              <Bullets
                items={[
                  "Clear safeguarding expectations in job descriptions and recruitment notices.",
                  "Identity verification.",
                  "Verification of qualifications and employment history where relevant.",
                  "Reference checks, including safeguarding-related questions where appropriate.",
                  "Criminal record or police background checks where legally available, appropriate, and required.",
                  "Safeguarding questions during interviews for relevant roles.",
                  "Assessment of an applicant's suitability to work with children or vulnerable individuals.",
                  "Signing of the OLNGO Code of Conduct and Safeguarding Policy.",
                  "Safeguarding induction and training before undertaking relevant responsibilities.",
                  "Probation and ongoing supervision.",
                ]}
              />
              <P>
                No individual should be permitted unsupervised access to children
                or vulnerable beneficiaries until appropriate checks, approvals,
                training, and safeguards are completed.
              </P>
              <P>
                Safeguarding screening must be conducted fairly, lawfully,
                consistently, and without unlawful discrimination.
              </P>
            </PolicySection>

            <PolicySection id="safe-program-delivery" number={6} title="Safe Program Delivery">
              <P>
                All OLNGO activities must be planned and delivered with
                safeguarding risks in mind.
              </P>
              <Lead>Program teams should:</Lead>
              <Bullets
                items={[
                  "Conduct safeguarding risk assessments for activities, outreach, events, travel, and projects.",
                  "Ensure appropriate supervision and safe staff-to-participant arrangements.",
                  "Avoid isolated or inappropriate one-to-one situations.",
                  "Ensure children can access help from a responsible adult.",
                  "Provide safe and appropriate transportation arrangements.",
                  "Establish clear expectations for staff, participants, and partners.",
                  "Identify safe locations for activities and confidential conversations.",
                  "Ensure that assistance is never conditional on personal favors, inappropriate relationships, or participation in publicity.",
                  "Consider additional safeguards for participants with disabilities or specific protection needs.",
                ]}
              />
            </PolicySection>

            <PolicySection id="reporting-a-concern" number={7} title="Reporting a Safeguarding Concern">
              <P>
                Anyone may report a safeguarding concern involving OLNGO, its
                personnel, activities, partners, or beneficiaries.
              </P>
              <Lead>Concerns may include:</Lead>
              <Bullets
                items={[
                  "Abuse or suspected abuse of a child or vulnerable person.",
                  "Sexual exploitation, abuse, or harassment.",
                  "Physical violence or threats.",
                  "Neglect or unsafe living or program conditions.",
                  "Inappropriate staff or beneficiary relationships.",
                  "Misconduct by an OLNGO representative.",
                  "Unsafe photography, filming, or sharing of personal information.",
                  "Failure to follow safeguarding procedures.",
                  "Retaliation against someone raising a concern.",
                ]}
              />

              <H3>How to report</H3>
              <Lead>Concerns may be reported through:</Lead>
              <Bullets
                items={[
                  "The designated OLNGO Safeguarding Officer.",
                  "The official safeguarding email address.",
                  "The complaints route published on the OLNGO website.",
                  "A country safeguarding focal person in Uganda or Malawi.",
                  "OLNGO management, where appropriate.",
                  "Relevant local authorities or child protection services when immediate protection or statutory intervention is necessary.",
                ]}
              />

              <div className="rounded-xl border border-sand-200 bg-sand-50 p-5">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
                  Safeguarding contact details
                </p>
                <dl className="mt-4 space-y-2.5">
                  <Blank label="Safeguarding Officer" value="Abbey Muwanguzi" />
                  <Blank label="Email" value="olngogm@gmail.com" />
                  <Blank label="Uganda contact" value="[Insert official contact]" />
                  <Blank label="Malawi contact" value="[Insert official contact]" />
                  <Blank
                    label="Emergency contact instructions"
                    value="[Insert verified local emergency and child protection referral information]"
                  />
                </dl>
              </div>

              <P>
                Reports may be made by beneficiaries, staff, parents or guardians,
                partners, community members, donors, or other concerned
                individuals.
              </P>
              <P>
                A person does not need proof to report a concern. Reasonable
                suspicion, a disclosure, or an observed risk is sufficient.
              </P>
              <P>
                Anonymous reports may be accepted, although limited information
                may affect our ability to investigate or follow up.
              </P>

              <H3>If a child or vulnerable person discloses abuse</H3>
              <Lead>The person receiving the disclosure should:</Lead>
              <Bullets
                items={[
                  "Remain calm and listen carefully.",
                  "Take the person seriously.",
                  "Allow them to speak without interruption.",
                  "Avoid leading questions or pressuring them for details.",
                  "Never promise absolute secrecy.",
                  "Explain that the information may need to be shared with people who can help protect them.",
                  "Reassure them that they are not to blame.",
                  "Record the disclosure accurately using the person's own words where possible.",
                  "Report the concern immediately through the safeguarding reporting procedure.",
                  "Take immediate action to protect the person from imminent danger.",
                ]}
              />
              <P>
                Do not confront the alleged perpetrator, conduct your own
                investigation, or attempt to mediate an abuse allegation.
              </P>
              <P>
                If someone is in immediate danger, prioritize their safety and
                contact appropriate emergency services or protection authorities.
              </P>
            </PolicySection>

            <PolicySection id="how-concerns-are-handled" number={8} title="How Safeguarding Concerns Are Handled">
              <P>
                OLNGO will respond to safeguarding reports using the following
                process:
              </P>

              <div className="space-y-6">
                <div className="space-y-3 border-l-2 border-brand-200 pl-5">
                  <H3>Step 1: Receive and record</H3>
                  <P>
                    The concern is received and recorded securely, including the
                    date, nature of the concern, individuals involved where known,
                    and any immediate safety issues.
                  </P>
                </div>

                <div className="space-y-3 border-l-2 border-brand-200 pl-5">
                  <H3>Step 2: Immediate safety assessment</H3>
                  <P>
                    The Safeguarding Officer or authorized person assesses
                    whether the affected individual requires immediate protection,
                    medical assistance, emergency support, safe accommodation, or
                    referral.
                  </P>
                </div>

                <div className="space-y-3 border-l-2 border-brand-200 pl-5">
                  <H3>Step 3: Initial review</H3>
                  <P>
                    The concern is assessed to determine its seriousness,
                    appropriate response, reporting obligations, and whether
                    external authorities or specialist services should be
                    involved.
                  </P>
                </div>

                <div className="space-y-3 border-l-2 border-brand-200 pl-5">
                  <H3>Step 4: Protective action</H3>
                  <Lead>Appropriate protective measures may include:</Lead>
                  <Bullets
                    items={[
                      "Removing an individual from contact with beneficiaries while a concern is assessed.",
                      "Adjusting duties or program access.",
                      "Providing medical, psychosocial, or protection referrals.",
                      "Implementing safety plans.",
                      "Informing appropriate guardians or authorities when safe, lawful, and appropriate.",
                    ]}
                  />
                  <P>Protective measures are not a determination of guilt.</P>
                </div>

                <div className="space-y-3 border-l-2 border-brand-200 pl-5">
                  <H3>Step 5: Investigation or referral</H3>
                  <P>
                    OLNGO will conduct or arrange an appropriate investigation,
                    subject to its capacity, the nature of the allegation, and
                    applicable laws.
                  </P>
                  <P>
                    Where a concern involves criminal conduct, child abuse, sexual
                    violence, or another matter requiring statutory intervention,
                    it may be referred to appropriate authorities or qualified
                    specialists.
                  </P>
                  <Lead>Investigations must:</Lead>
                  <Bullets
                    items={[
                      "Be impartial and appropriately authorized.",
                      "Respect the dignity and rights of all parties.",
                      "Protect confidentiality.",
                      "Avoid unnecessary interviews or repeated questioning of survivors.",
                      "Avoid interference with official investigations.",
                      "Preserve relevant records and evidence.",
                      "Prevent retaliation.",
                    ]}
                  />
                </div>

                <div className="space-y-3 border-l-2 border-brand-200 pl-5">
                  <H3>Step 6: Outcome and action</H3>
                  <P>
                    Depending on the findings, OLNGO may take disciplinary action,
                    remove an individual from responsibilities, terminate an
                    engagement, strengthen protective measures, refer the matter
                    to authorities, or take other appropriate action.
                  </P>
                </div>

                <div className="space-y-3 border-l-2 border-brand-200 pl-5">
                  <H3>Step 7: Follow-up and closure</H3>
                  <P>
                    The organization will monitor the safety and wellbeing of
                    affected individuals where appropriate, document the outcome,
                    review lessons learned, and close the case when authorized.
                  </P>
                </div>
              </div>

              <P>
                Safeguarding records will be stored securely and access restricted
                to authorized personnel.
              </P>
            </PolicySection>

            <PolicySection id="photographs-and-consent" number={9} title="Photographs, Videos, Stories and Consent">
              <P>
                OLNGO recognizes that photographs, videos, interviews,
                testimonials, and stories can create safeguarding, privacy, and
                dignity risks.
              </P>
              <Lead>We commit to:</Lead>
              <Bullets
                items={[
                  "Obtaining appropriate informed consent before publishing identifiable images, videos, stories, or testimonials.",
                  "Obtaining parental or guardian consent for children, alongside age-appropriate assent from the child where appropriate.",
                  "Explaining how the material will be used, where it may appear, and whether it may be shared online or used in fundraising.",
                  "Never pressuring a beneficiary to participate in publicity.",
                  "Never making assistance, sponsorship, education, or program participation conditional on agreeing to publicity.",
                  "Avoiding images or narratives that humiliate, stigmatize, expose, or unnecessarily reveal personal circumstances.",
                  "Avoiding disclosure of a child's location, school, routine, contact details, or other identifying information where doing so could create risk.",
                  "Reviewing images and stories before publication for safeguarding concerns.",
                  "Allowing individuals to decline or withdraw consent for future use where reasonably possible and subject to lawful recordkeeping obligations.",
                ]}
              />
              <P>
                OLNGO will not publish identifiable images, stories, or information
                about children in situations that may expose them to abuse,
                stigma, exploitation, retaliation, or harm.
              </P>
              <P>
                Images and stories must represent individuals truthfully and
                respectfully. They must not be manipulated to misrepresent
                circumstances or outcomes.
              </P>
            </PolicySection>

            <PolicySection id="confidentiality" number={10} title="Confidentiality and Protection of Information">
              <P>
                Safeguarding reports, case records, identities, disclosures, and
                investigation materials are confidential.
              </P>
              <P>
                Information may only be shared with authorized individuals who
                need it to protect someone, assess a concern, fulfil legal
                obligations, or conduct an appropriate response.
              </P>
              <Lead>OLNGO will:</Lead>
              <Bullets
                items={[
                  "Limit access to safeguarding records.",
                  "Store records securely.",
                  "Avoid discussing cases in public or informal channels.",
                  "Avoid sharing case details with donors, media, or unauthorized personnel.",
                  "Use secure methods when transferring information.",
                  "Maintain appropriate records of decisions and disclosures.",
                  "Protect reporters and affected individuals from unnecessary exposure.",
                ]}
              />
              <P>
                Confidentiality cannot be guaranteed where information must be
                disclosed to protect someone from harm or meet a legal obligation.
              </P>
            </PolicySection>

            <PolicySection id="protection-against-retaliation" number={11} title="Protection Against Retaliation">
              <Lead>OLNGO prohibits retaliation against anyone who:</Lead>
              <Bullets
                items={[
                  "Reports a concern in good faith.",
                  "Participates in an investigation.",
                  "Raises a safeguarding risk.",
                  "Refuses to engage in inappropriate conduct.",
                  "Supports a person who has experienced abuse or exploitation.",
                ]}
              />
              <P>
                Retaliation may itself constitute misconduct and may result in
                disciplinary action.
              </P>
              <P>
                Knowingly making a malicious or deliberately false allegation may
                be addressed through appropriate organizational procedures.
                However, a report will not be treated as malicious merely because
                it cannot be substantiated.
              </P>
            </PolicySection>

            <PolicySection id="training-and-awareness" number={12} title="Training and Awareness">
              <P>
                OLNGO will ensure relevant staff, representatives, and partners
                receive safeguarding guidance appropriate to their
                responsibilities.
              </P>
              <Lead>Training may include:</Lead>
              <Bullets
                items={[
                  "Child safeguarding principles.",
                  "Recognizing abuse, exploitation, and neglect.",
                  "Professional boundaries.",
                  "Reporting procedures.",
                  "Safe communication and digital conduct.",
                  "Consent and photography.",
                  "Confidentiality.",
                  "Safeguarding risks during outreach and program activities.",
                ]}
              />
              <P>
                Safeguarding guidance will be communicated during onboarding and
                periodically reinforced.
              </P>
            </PolicySection>

            <PolicySection id="review-and-accountability" number={13} title="Review and Accountability">
              <P>
                The Safeguarding Officer is responsible for coordinating
                safeguarding reporting, documentation, and follow-up.
              </P>
              <Lead>Management is responsible for:</Lead>
              <Bullets
                items={[
                  "Approving this policy.",
                  "Ensuring safeguarding responsibilities are assigned.",
                  "Providing appropriate resources and oversight.",
                  "Reviewing safeguarding incidents and organizational risks.",
                  "Ensuring staff understand and comply with this policy.",
                  "Taking appropriate action when violations occur.",
                ]}
              />
              <P>
                This policy will be reviewed at least annually, following serious
                incidents, organizational changes, or relevant legal or regulatory
                developments.
              </P>
              <P>
                OLNGO reserves the right to amend this policy to strengthen
                protection and accountability.
              </P>
            </PolicySection>

            <PolicySection id="policy-approval" number={14} title="Policy Approval">
              <P>
                This policy applies to OLNGO operations, personnel,
                representatives, programs, and relevant partnerships in Uganda and
                Malawi.
              </P>
              <div className="rounded-xl border border-sand-200 bg-sand-50 p-5">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
                  Approval block
                </p>
                <dl className="mt-4 space-y-2.5">
                  <Blank label="Approved by" value="[Name / Governing Board]" />
                  <Blank label="Position" value="[Authorized position]" />
                  <Blank label="Approval date" value="[Insert date]" />
                  <Blank label="Effective date" value="[Insert date]" />
                  <Blank label="Next review date" value="[Insert date]" />
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-ink-500">
                  These five entries are OLNGO's own placeholders. They remain
                  blank on this page until OLNGO supplies and approves the names
                  and dates.
                </p>
              </div>
              <P>
                OLNGO believes safeguarding is not simply a policy requirement. It
                is a responsibility to protect people, uphold their dignity, and
                ensure that the trust placed in our organization is never abused.
              </P>
            </PolicySection>
          </div>
        </div>
      </Section>
    </>
  );
}
