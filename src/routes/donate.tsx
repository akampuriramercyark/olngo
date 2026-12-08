import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import {
  Card,
  Note,
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";
import { CopyAddress } from "~/components/copy-address";

export const Route = createFileRoute("/donate")({
  head: () =>
    pageHead({
      path: "/donate",
      title: "Donate — OLNGO",
      description: "Giving options for OLNGO: one-time, recurring, programme-specific and unrestricted gifts. Online payment is being set up.",
    }),
  component: Donate,
});

const options = [
  {
    title: "One-time gift",
    body: "A single donation to the work, given when it suits you.",
  },
  {
    title: "Recurring gift",
    body: "A regular gift that lets OLNGO plan programme work over time.",
  },
  {
    title: "Program-specific gift",
    body: "Direct your gift to child protection, the empowerment of young girls, or poverty alleviation.",
  },
  {
    title: "Unrestricted gift",
    body: "Let OLNGO apply the gift where it is most needed across the two country programmes.",
  },
];

const ETH_ADDRESS = "0x9a9602D2E568349A89Bec6100EF85239f30B1BcA";
const ETH_ADDRESS_2 = "0x2dF6Bbe75806fD0dF9A62F30Bc1740c2dCf9E6A5";

// Supplied by the owner on 2026-12-05. Format checked: 34 characters, version 0,
// base58check checksum valid — a Bitcoin mainnet address beginning with "1".
const BTC_ADDRESS = "16PaaGhyVfvyQn7s1aXvj3z8LwB53fY9jM";

const crypto: {
  name: string;
  code: string;
  address?: string;
  label?: string;
  note?: string;
}[] = [
  {
    name: "Bitcoin",
    code: "BTC",
    address: BTC_ADDRESS,
    label: "Bitcoin (BTC) address",
    note: "Bitcoin (BTC) sent on the Bitcoin network only. This address does not accept Ethereum, tokens or any other coin, and anything else sent to it is lost.",
  },
  {
    name: "Ethereum",
    code: "ETH",
    address: ETH_ADDRESS,
    label: "Ethereum (ETH) address",
    note: "Ether (ETH) sent on the Ethereum network. Tokens on the Ethereum network (ERC-20) sent to this address arrive at the same wallet — ask the office team before sending one.",
  },
  {
    name: "Ethereum — second wallet",
    code: "ETH",
    address: ETH_ADDRESS_2,
    label: "Ethereum (ETH) address — second wallet",
    note: "OLNGO's second Ethereum wallet, in the same format as the address above.",
  },
];

function Donate() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Donate"
        lead="One-time, recurring, programme-specific or unrestricted — every gift goes to OLNGO's work in Uganda and Malawi."
      >
        <p className="text-sm leading-relaxed text-ink-500">
          OLNGO does not take card or other online payments. Gifts are arranged
          by email with the office team, or given in cryptocurrency below.
        </p>
      </PageHero>

      <Section tone="white">
        <div className="rounded-2xl border border-sand-200 bg-white p-6 sm:p-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand-600">
            How to give
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Gifts are arranged with OLNGO's office team
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-700">
            OLNGO does not take card or other online payments. Email the office
            team with the option you want — one-time or recurring, a programme
            or unrestricted — and they will send the bank transfer or mobile
            money details for Uganda or Malawi, and confirm what your gift will
            support.
          </p>
          <a
            href="mailto:olngogm@gmail.com?subject=Giving%20to%20OLNGO"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Email the office team about a gift →
          </a>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-600">
            Cryptocurrency is the one route that can be given straight from this
            page — the addresses are published below, and this page is the only
            place to trust an address from.
          </p>
        </div>
      </Section>

      <Section tone="sand100">
        <SectionHeading
          eyebrow="Giving options"
          title="Four ways to give"
          lead="Four ways to give. Each one is arranged today by email with the office team."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {options.map((o, i) => (
            <Card key={o.title} className="flex flex-col">
              <p className="font-display text-sm text-brand-600">0{i + 1}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                {o.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
                {o.body}
              </p>
            </Card>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Note title="How each option is arranged">
            Every option above is arranged by email with the office team, who
            send the bank transfer or mobile money details for the country you
            want to support. Gifts are made in Uganda shillings in Uganda and
            Malawi kwacha in Malawi; the two currencies are never added together.
          </Note>
          <Note title="Programme-specific giving">
            A gift can be directed to a programme area or to one of the two
            country programmes. OLNGO will confirm how designated gifts are
            recorded and reported.
          </Note>
        </div>

        <div className="mt-6 rounded-2xl border border-sand-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
            Giving in kind
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">
            You can give items, not only money
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-600">
            OLNGO also accepts donated goods for the children, young people and
            families it works with in Uganda and Malawi. If you have something to
            give, write to the office team first — they will tell you what is
            needed most at the moment, and how to get it to them.
          </p>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {[
              "Bags and shoes, including school bags",
              "Scholastic materials — books, pens, exercise books, geometry sets",
              "Clothing for children, young people and adults",
              "Food and household basics",
              "Anything else you think would help — ask us",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-2.5 text-sm leading-relaxed text-ink-700"
              >
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href="mailto:olngogm@gmail.com?subject=Donation%20of%20items"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Email the office team about a donation of items →
          </a>
          <p className="mt-3 text-xs leading-relaxed text-ink-500">
            Please email before sending or delivering anything, so the item is
            expected and reaches the right programme.
          </p>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Cryptocurrency"
            title="Crypto donations"
            lead="OLNGO accepts Bitcoin and Ethereum. One Bitcoin address and two Ethereum addresses are published below — use the one that matches the coin you are sending."
          />
          <div>
            <ul className="divide-y divide-sand-200 overflow-hidden rounded-2xl border border-sand-200 bg-white">
              {crypto.map((c) => (
                <li
                  key={c.name}
                  className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-semibold text-ink-900">{c.name}</p>
                    <p className="text-xs uppercase tracking-[0.16em] text-ink-500">
                      {c.code}
                    </p>
                  </div>
                  {c.address ? (
                    <p className="rounded-md border border-brand-700/30 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">
                      Address published
                    </p>
                  ) : (
                    <p className="rounded-md border border-dashed border-sand-300 bg-sand-100 px-3 py-1.5 text-xs font-medium text-ink-600">
                      Address not yet published
                    </p>
                  )}
                </li>
              ))}
            </ul>
            {crypto
              .filter((c) => c.address)
              .map((c) => (
                <div key={c.name}>
                  <CopyAddress
                    address={c.address as string}
                    label={c.label ?? `${c.name} (${c.code}) address`}
                  />
                  {c.note ? (
                    <p className="mt-2 text-xs leading-relaxed text-ink-600">
                      {c.note}
                    </p>
                  ) : null}
                </div>
              ))}
            <div className="mt-5 space-y-4">
              <Note title="Only trust the addresses on this page" tone="clay">
                The three addresses above are the only cryptocurrency addresses
                OLNGO has published. Do not send anything to an address sent to
                you by message, posted in a comment, or found on any other
                website — and check the address character by character before
                you send.
              </Note>
              <Note title="Send each coin on its own network">
                Bitcoin goes to the address beginning 16Paa…, and only Bitcoin.
                Ether goes to one of the two addresses beginning 0x, and only
                Ether or an Ethereum token. A coin sent to the wrong address
                cannot be recovered — not by OLNGO, and not by this website.
              </Note>
              <Note title="Keys are never held by this platform" tone="brand">
                Donations are received at the published wallet address. This
                platform does not hold a private key, and OLNGO will never ask
                you for a seed phrase or a private key.
              </Note>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sand100">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Transparency"
            title="Where your money goes"
            lead="How gifts are used, how they are reported, and what a donor receives."
          />
          <div className="grid gap-4">
            <Card>
              <h3 className="text-lg font-semibold tracking-tight">
                What your gift is used for
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                A designated gift goes to the programme area or country programme
                you name; an unrestricted gift goes where OLNGO judges the need
                greatest across the two country programmes. Each campaign on this
                site publishes what it raised and what the funds were allocated
                to — see{" "}
                <Link
                  to="/campaigns"
                  className="font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
                >
                  campaigns
                </Link>
                .
              </p>
            </Card>
            <Card>
              <h3 className="text-lg font-semibold tracking-tight">
                What you receive
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                The office team confirms every gift in writing, so you have a
                record of what you gave and what it was designated for. If you
                need a receipt for a particular purpose, say so in your email and
                OLNGO will tell you what it can provide.
              </p>
            </Card>
            <Card>
              <h3 className="text-lg font-semibold tracking-tight">
                Questions before you give
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                OLNGO is writing its full donor policy — allocation, receipting,
                reporting and refunds — and it is not published here yet. Ask the
                office team at{" "}
                <a
                  href="mailto:olngogm@gmail.com"
                  className="font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
                >
                  olngogm@gmail.com
                </a>{" "}
                and they will answer before you send anything.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Other ways to support"
            title="Sponsor a programme, or partner with us"
            lead="Sponsorship funds a programme over time; institutional partnership supports the work at scale."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/sponsor" className={btn.onDark}>
              Become a sponsor
            </Link>
            <Link to="/partner" className={btn.onDarkOutline}>
              Partner with us
            </Link>
            <Link to="/contact" className={btn.onDarkOutline}>
              Contact us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
