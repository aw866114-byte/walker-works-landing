export const metadata = {
  title: "Why You Shouldn't Rent Your Website | Walker Works",
  description: "Rented website builders own your site, your list and your leads — and charge you monthly for the privilege. Here's the case for owning it outright.",
};

const BLOCKS: { h?: string; p: string[] }[] = [
  { p: ["Most small business websites today are rented. You sign up to a builder, pick a template, pay a monthly fee, and as long as you keep paying, your site stays up. It feels cheap and easy at the start. The catch shows up later — because on a rented platform, you don't actually own the thing your business runs on."] },
  { h: "What renting really costs", p: ["The monthly fee is the least of it. On a rented platform the enquiries often route through them, the customer list lives in their system, and the site itself can't leave — try to move and you start from scratch. Put your prices up, change your terms, or go quiet and your leverage is gone, because they hold the asset. You're building your shopfront on land you don't own."] },
  { h: "The case for owning it outright", p: ["A website you own outright is a business asset, not a subscription. One agreed price up front, it's yours, and every enquiry comes straight to you — your leads, your list, your business. No monthly bill for the privilege of staying online, and no one else holding the keys to the front door of your business."] },
  { h: "Owned doesn't mean harder", p: ["The old trade-off was that owning meant complexity — servers, updates, things to maintain. That's no longer true. A well-built owned site is fast, mobile-first, and needs no more from you than a rented one, without the rent. Walker Works builds exactly that: bespoke sites for established operators, owned outright, live in days rather than months."] }
];

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 20px", fontFamily: "-apple-system, Segoe UI, Roboto, sans-serif", lineHeight: 1.7, color: "#1f1b16" }}>
      <h1 style={{ fontSize: 30, lineHeight: 1.25, marginBottom: 24 }}>Why you shouldn't rent your website</h1>
      {BLOCKS.map((b, i) => (
        <section key={i}>
          {b.h ? <h2 style={{ fontSize: 20, marginTop: 28, marginBottom: 8 }}>{b.h}</h2> : null}
          {b.p.map((t, j) => (
            <p key={j} style={{ margin: "12px 0" }}>{t}</p>
          ))}
        </section>
      ))}
      <p style={{ marginTop: 32 }}>
        <a href={"https://walkerworks.co"} style={{ display: "inline-block", background: "#a8703d", color: "#fff", padding: "12px 22px", borderRadius: 8, textDecoration: "none", fontWeight: 600 }}>See the work</a>
      </p>
    </main>
  );
}
