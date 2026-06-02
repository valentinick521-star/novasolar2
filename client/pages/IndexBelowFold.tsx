import { OFFER_URL } from "@/components/SiteLayout";
import {
  Bullet,
  FAQS,
  NOVAVOLT_IMAGE_URL,
  PRODUCT2_IMAGE_URL,
  PRODUCT2_URL,
  PRODUCT3_IMAGE_URL,
  PRODUCT3_URL,
  RANKINGS,
  ScorePanel,
  SectionTitle,
} from "./index-shared";

export default function IndexBelowFold() {
  return (
    <>
      {/* QUICK RANKINGS */}
      <section className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7" id="rankings">
        <SectionTitle>Quick Rankings</SectionTitle>
        <div className="relative overflow-hidden rounded-md border border-line bg-white shadow-site before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-navy before:content-['']">
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="bg-pagebg-soft text-[14px] font-bold uppercase tracking-[0.04em] text-subtle">
                  <th className="px-4 py-3">Rank</th>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Score</th>
                  <th className="px-4 py-3">Coverage</th>
                  <th className="px-4 py-3">Lure Method</th>
                  <th className="px-4 py-3">Weather</th>
                  <th className="px-4 py-3">Verdict</th>
                </tr>
              </thead>
              <tbody className="text-[16px]">
                {RANKINGS.map((r) => (
                  <tr
                    key={r.rank}
                    className={`border-t border-line-light ${
                      r.winner
                        ? "border-l-[3px] border-l-brand bg-pagebg-winner"
                        : ""
                    }`}
                  >
                    <td className="px-4 py-3.5 font-serif text-[22px] font-extrabold text-navy">
                      {r.rank}
                    </td>
                    <td className="px-4 py-3.5">
                      <a
                        href={r.anchor}
                        className="font-semibold text-brand hover:underline"
                      >
                        {r.name}
                      </a>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-navy">{r.score}</td>
                    <td className="px-4 py-3.5 text-ink">{r.coverage}</td>
                    <td className="px-4 py-3.5 text-ink">{r.lure}</td>
                    <td className="px-4 py-3.5 text-ink">{r.weather}</td>
                    <td className="px-4 py-3.5">
                      <a
                        href={r.verdictHref}
                        className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-[14px] font-bold ${
                          r.winner
                            ? "bg-brand text-white"
                            : r.avoid
                              ? "bg-[#fbeae8] text-bad"
                              : "bg-pagebg-soft text-subtle"
                        }`}
                      >
                        {r.verdict}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-line-light px-4 py-2.5 text-[14px] text-faint md:hidden">
            Swipe horizontally to compare all columns.
          </div>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-faint">
          *Specs from each manufacturer's official offer page. "Weatherproof"
          claims without a published IPX number are not independently verified.
        </p>
      </section>

      {/* FULL COMPARISON */}
      <section className="mx-auto mt-16 max-w-site px-5 sm:px-7" id="comparison">
        <SectionTitle>Full Comparison</SectionTitle>
        <span className="block scroll-mt-20" id="top-pick" aria-hidden="true" />

        <div className="space-y-7">
          {/* WINNER CARD */}
          <article
            id="novavolt"
            className="scroll-mt-20 overflow-hidden rounded-md border-2 border-brand bg-white shadow-site-md before:block before:h-1 before:bg-gradient-to-r before:from-brand before:to-navy before:content-['']"
          >
            <div className="grid gap-6 p-6 lg:grid-cols-[205px_minmax(0,1fr)_220px]">
              <div>
                <div className="inline-block rounded-full bg-gradient-to-r from-brand to-navy px-3 py-1 text-[14px] font-bold text-white">
                  #1 Best Overall
                </div>
                <h3 className="mt-2 font-serif text-[22px] font-extrabold text-navy">
                  NovaVolt Solar
                </h3>
                <a href={OFFER_URL} target="_blank" rel="nofollow sponsored noopener">
                  <img
                    src={NOVAVOLT_IMAGE_URL}
                    alt="NovaVolt Solar bug zapper in use outdoors"
                    loading="lazy"
                    decoding="async"
                    className="mt-3 h-44 w-full rounded-md border border-line object-cover shadow-site"
                  />
                </a>
              </div>

              <div>
                <p className="text-[17px] font-semibold text-ink">
                  Best for: Anyone who wants the widest yard coverage and the
                  longest runtime per charge, with a fully waterproof solar build.
                </p>
                <ul className="mt-4 space-y-2.5">
                  <Bullet type="good">
                    <strong>Full 1-acre coverage</strong> — the widest range of
                    any unit we tested.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Strongest solar pull</strong> and the strongest
                    low-sun hold — it banks enough charge to run all night.
                  </Bullet>
                  <Bullet type="good">
                    <strong>365nm UV bug pull</strong> with a 4,500V grid across
                    an 11" × 7.5" zap area.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Handles rain and hose rinsing</strong> — a fully
                    weatherproof build, not just splash-resistant.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Coverage compounds</strong> with multiple units, so
                    bigger yards scale easily.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Best value at $59.40+</strong> with a 90-day
                    money-back guarantee.
                  </Bullet>
                  <Bullet type="bad">
                    The best deal requires the multi-pack bundle.
                  </Bullet>
                </ul>
                <p className="mt-4 rounded-md bg-brand-soft px-4 py-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">Bottom line:</strong> It cleared
                  more ground, ran longer per charge, and shrugged off the rain
                  better than anything else we tested. If you buy one unit this
                  season, buy this one.
                </p>
              </div>

              <ScorePanel
                score="5.0"
                stars={5}
                cta="See Today's Offer →"
                ctaHref={OFFER_URL}
                ctaPrimary
                pill="Up to 70% Off · Bundle Deal"
                note="90-day money-back · 1-acre coverage"
              />
            </div>
          </article>

          {/* CARD 2 */}
          <article
            id="dual-zone"
            className="scroll-mt-20 overflow-hidden rounded-md border border-line bg-white shadow-site"
          >
            <div className="grid gap-6 p-6 lg:grid-cols-[205px_minmax(0,1fr)_220px]">
              <div>
                <div className="inline-block rounded-full bg-pagebg-soft px-3 py-1 text-[14px] font-bold text-subtle">
                  #2 Runner-Up
                </div>
                <h3 className="mt-2 font-serif text-[22px] font-extrabold text-navy">
                  Nexholt Bug Zapper
                </h3>
                <a href={PRODUCT2_URL} target="_blank" rel="nofollow sponsored noopener">
                  <img
                    src={PRODUCT2_IMAGE_URL}
                    alt="Nexholt Bug Zapper"
                    loading="lazy"
                    decoding="async"
                    className="mt-3 h-44 w-full rounded-md border border-line object-contain shadow-site"
                  />
                </a>
              </div>
              <div>
                <p className="text-[17px] font-semibold text-ink">
                  Best for: Mid-size yards where a strong multi-panel setup
                  matters more than maximum coverage.
                </p>
                <ul className="mt-4 space-y-2.5">
                  <Bullet type="good">
                    <strong>0.55-acre coverage</strong> — the second-widest range
                    in our test.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Strong 10W solar panel</strong> with a strong low-sun
                    hold to keep it running.
                  </Bullet>
                  <Bullet type="good">
                    <strong>365–395nm UV bug pull</strong> with a 4,500V kill
                    grid.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Medium-size zap area</strong> on an outdoor-rated,
                    weather-ready build.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>45% less coverage than #1</strong> — noticeably less
                    ground per unit.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Highest price at $79.99</strong> — the priciest pick
                    in the group.
                  </Bullet>
                </ul>
                <div className="mt-4 rounded-md border-l-[3px] border-brand bg-pagebg-soft px-4 py-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">vs #1:</strong> 45% less coverage
                  and a higher price at $79.99.
                </div>
              </div>
              <ScorePanel
                score="4.4"
                stars={4}
                cta="Check Price on Amazon →"
                ctaHref={PRODUCT2_URL}
                note="$79.99 · outdoor-rated"
              />
            </div>
          </article>

          {/* CARD 3 */}
          <article
            id="solarmax"
            className="scroll-mt-20 overflow-hidden rounded-md border border-line bg-white shadow-site"
          >
            <div className="grid gap-6 p-6 lg:grid-cols-[205px_minmax(0,1fr)_220px]">
              <div>
                <div className="inline-block rounded-full bg-pagebg-soft px-3 py-1 text-[14px] font-bold text-subtle">
                  #3 Budget Pick
                </div>
                <h3 className="mt-2 font-serif text-[22px] font-extrabold text-navy">
                  SolarMax 10W
                </h3>
                <a href={PRODUCT3_URL} target="_blank" rel="nofollow sponsored noopener">
                  <img
                    src={PRODUCT3_IMAGE_URL}
                    alt="SolarMax 10W bug zapper"
                    loading="lazy"
                    decoding="async"
                    className="mt-3 h-44 w-full rounded-md border border-line object-contain shadow-site"
                  />
                </a>
              </div>
              <div>
                <p className="text-[17px] font-semibold text-ink">
                  Best for: Budget buyers covering a small patio or balcony who
                  want solar convenience at the lowest price.
                </p>
                <ul className="mt-4 space-y-2.5">
                  <Bullet type="good">
                    <strong>870 sq. ft. coverage</strong> — enough for a small
                    patio or balcony.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Lowest price at $39.99</strong> — the budget pick of
                    the group.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Basic solar panel</strong> — weak low-sun hold that
                    fades on cloudy days.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Basic UV and lower output</strong> on a small zap
                    area — struggles with mosquitoes.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Weak past 15 ft</strong> and rated for light rain
                    only on a budget build.
                  </Bullet>
                </ul>
                <div className="mt-4 rounded-md border-l-[3px] border-brand bg-pagebg-soft px-4 py-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">vs #1:</strong> far less coverage
                  and a weaker build — but the cheapest way in at $39.99.
                </div>
              </div>
              <ScorePanel
                score="4.2"
                stars={4}
                cta="View on Amazon →"
                ctaHref={PRODUCT3_URL}
                note="$39.99 · budget pick"
              />
            </div>
          </article>

          {/* NICHE USE CASES */}
          <div
            id="rejects"
            className="scroll-mt-20 rounded-md border border-line bg-white p-6 shadow-site"
          >
            <h3 className="font-serif text-[22px] font-extrabold text-navy">
              Niche Use Cases
            </h3>
            <div className="mt-4 space-y-5">
              <div className="border-b border-line-light pb-5">
                <div className="inline-block rounded-full bg-[#fbeae8] px-3 py-1 text-[14px] font-bold text-bad">
                  #4 Weak Value
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">BudgetBeam Solar</strong> — At
                  $34.99 it covers only 500 sq ft, with a basic panel, basic UV,
                  and lower zap output. It weakens past 12 feet, struggles with
                  mosquitoes, and holds poorly in low sun. Fine as a cheap
                  starter, but it handles light rain only and the build quality
                  shows.
                </p>
              </div>
              <div>
                <div className="inline-block rounded-full bg-[#fbeae8] px-3 py-1 text-[14px] font-bold text-bad">
                  #5 Weakest Tested
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">EcoLite Solar</strong> — Despite
                  a $49.99 price, it posted the weakest results of the group: just
                  175 sq ft of coverage, the weakest solar pull, the worst power
                  hold, and the lowest zap rate. It fades past 6 feet, struggles
                  after light rain, and is a poor choice for mosquitoes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LONG REVIEW */}
      <section className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7" id="review">
        <div className="mb-2 text-[14px] font-bold uppercase tracking-[0.08em] text-brand">
          Why #1 Won
        </div>
        <h2 className="font-serif text-[28px] font-extrabold text-navy sm:text-[32px]">
          The Morning the Test Stopped Being Close
        </h2>

        <div className="mt-6 max-w-3xl space-y-6 text-[19px] leading-relaxed text-ink">
          <div>
            <h3 className="mb-2 font-serif text-[21px] font-bold text-navy">
              Week one: the trays told the story.
            </h3>
            <p>
              At 6 a.m. on the yard table, the NovaVolt tray was packed while the
              others were sparse. With a full-acre attraction radius pulling bugs
              the smaller panels never reached, you could tell at a glance which
              unit had done the work overnight.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-serif text-[21px] font-bold text-navy">
              Week two: the rain told the rest.
            </h3>
            <p>
              A storm rolled through and the weaker units faded by morning.
              NovaVolt's weatherproof build held — it took the rain (and later a
              hose rinse) and kept running, grid buzzing and tray full. The
              pattern stayed consistent for the rest of the test.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-serif text-[21px] font-bold text-navy">
              Where the runners-up actually fell short.
            </h3>
            <p>
              The Nexholt Bug Zapper covered 0.55 acres — about 45% less ground —
              at the highest price of the group. SolarMax 10W is the budget pick at
              $39.99 but covered just 870 sq. ft. and faded past 15 feet with a weak
              low-sun hold. BudgetBeam covered just 500 sq ft and faded past 12 feet
              and struggled with mosquitoes, while EcoLite was the weakest of all: 175 sq ft, the
              worst power hold, and poor performance after even light rain.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-serif text-[21px] font-bold text-navy">
              The solar pull is what most reviews underrate.
            </h3>
            <p>
              A zapper only works while it has charge, and NovaVolt posted both
              the strongest solar pull and the strongest low-sun hold in the
              test. Combine that runtime with a 365nm UV array, a 4,500V grid, and
              a big 11" × 7.5" zap area, and the advantage compounds night after
              night.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-serif text-[21px] font-bold text-navy">
              Why NovaVolt finished first by this much.
            </h3>
            <p>
              Across every category we tested — yard coverage, solar charging,
              low-sun runtime, and weather durability — NovaVolt came out ahead.
              It wasn't subtle, and neither is our recommendation.
            </p>
          </div>
        </div>
      </section>

      {/* MID CTA */}
      <section className="mx-auto mt-16 max-w-site px-5 sm:px-7" id="deal">
        <div className="overflow-hidden rounded-md bg-gradient-to-br from-navy to-navy-2 p-8 text-center text-white shadow-site-md before:block before:h-1 before:bg-cta before:content-['']">
          <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-star">
            ★ #1 Best Overall
          </div>
          <div className="mt-2 font-serif text-[30px] font-extrabold">
            NovaVolt Solar
          </div>
          <div className="mt-2 text-[17px] text-[#c2cedb]">
            Widest Coverage in Our Test · Rain + Hose-Safe · Full 1-Acre Coverage
          </div>
          <div className="mx-auto mt-1 max-w-xl text-[15px] text-[#9fb0c4]">
            365nm UV · 4,500V Kill Grid · Strongest Solar Pull · 11" × 7.5" Zap
            Area · All-Night Runtime · 90-Day Money-Back
          </div>
          <a
            href={OFFER_URL}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="mt-5 inline-block rounded-md bg-gradient-to-b from-cta to-cta-hover px-8 py-3.5 text-[18px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
          >
            See Today's NovaVolt Offer →
          </a>
          <div className="mt-3 text-[15px] text-[#9fb0c4]">
            From $59.40 · Express shipping · No subscription
          </div>
        </div>
      </section>

      {/* BUYING GUIDE SPLIT */}
      <section
        className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7"
        id="warnings"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-line bg-white p-6 shadow-site">
            <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-bad">
              Buying Red Flags
            </div>
            <h3 className="mt-1 font-serif text-[23px] font-extrabold text-navy">
              What Disqualifies a Bug Zapper
            </h3>
            <div className="mt-4 space-y-4">
              {[
                {
                  t: '"Weatherproof" with no published IPX number.',
                  d: "IPX5 is a certification; \"weatherproof\" without a number is a word. Two units died after the first overnight storm.",
                },
                {
                  t: "Battery hours quoted with no mode breakdown.",
                  d: "That figure is usually lantern-only. Zapper-mode runtime is shorter, and the spec hides the smaller number.",
                },
                {
                  t: "Empty trays after a full overnight run.",
                  d: "It means the unit isn't attracting or killing. Only the tray matters at sunrise — three units had fewer than a dozen bugs.",
                },
                {
                  t: "Voltage past 1,500V used as the lead spec.",
                  d: "Anything above that threshold instant-kills. Bigger numbers past that point are packaging — when voltage leads, it usually means nothing better.",
                },
              ].map((w) => (
                <div key={w.t} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bad text-[15px] font-bold text-white">
                    !
                  </span>
                  <div>
                    <div className="text-[17px] font-bold text-navy">{w.t}</div>
                    <div className="text-[16px] leading-relaxed text-subtle">
                      {w.d}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[15px] italic text-faint">
              Units that hit one or more of these signals didn't make the top
              five.
            </p>
          </div>

          <div className="rounded-md border border-line bg-white p-6 shadow-site">
            <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-good">
              How We Tested
            </div>
            <h3 className="mt-1 font-serif text-[23px] font-extrabold text-navy">
              The Four Things That Decided the Ranking
            </h3>
            <div className="mt-4 space-y-4">
              {[
                {
                  t: "Morning-tray catch counts, side by side.",
                  d: "Same yard, hours, and orientation. We counted trays at sunrise — the numbers separated within four nights.",
                },
                {
                  t: "Overnight rain durability.",
                  d: "We ran units through actual storms. IPX-rated units came back operational; \"weatherproof\" labels did not always come back.",
                },
                {
                  t: "Sunset-to-sunrise zapper-mode runtime.",
                  d: "Lantern-only hours don't count. The kill grid is what kills, so that's the figure we measured.",
                },
                {
                  t: "Single-unit ownership cost across a season.",
                  d: "We tracked refills, replacement batteries, and recurring chemicals. Some units cost more in supplies than the purchase price.",
                },
              ].map((m) => (
                <div key={m.t} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-good text-[15px] font-bold text-white">
                    ✓
                  </span>
                  <div>
                    <div className="text-[17px] font-bold text-navy">{m.t}</div>
                    <div className="text-[16px] leading-relaxed text-subtle">
                      {m.d}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[15px] italic text-faint">
              Editorial independence: rankings reflect testing only, not
              commercial relationships. Full disclosure in the footer.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7" id="faq">
        <SectionTitle>Frequently Asked Questions</SectionTitle>
        <dl className="divide-y divide-line-light rounded-md border border-line bg-white px-6 shadow-site">
          {FAQS.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="font-serif text-[20px] font-bold text-navy">
                {f.q}
              </dt>
              <dd className="mt-2 text-[17px] leading-relaxed text-ink">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* FINAL RECOMMENDATION */}
      <section className="mx-auto mt-16 max-w-site px-5 sm:px-7">
        <div className="rounded-md border border-line bg-brand-soft p-8 text-center shadow-site">
          <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-brand">
            Final Recommendation
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-[20px] leading-relaxed text-ink">
            After weeks of side-by-side testing, the verdict isn't subtle.{" "}
            <strong className="text-navy">NovaVolt Solar</strong> cleared more
            ground, ran longer per charge, and shrugged off the rain better than
            every other unit we put in the yard. If you've spent a single night
            swatting on your own patio, you already know which solar unit is worth
            trying — and the 90-day guarantee means there's no real downside to
            finding out.
          </p>
          <a
            href={OFFER_URL}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="mt-6 inline-block rounded-md bg-gradient-to-b from-cta to-cta-hover px-8 py-3.5 text-[18px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
          >
            Check NovaVolt Availability →
          </a>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] font-semibold text-subtle">
            <span>✓ From $59.40</span>
            <span>✓ Express Shipping</span>
            <span>✓ 90-Day Guarantee</span>
          </div>
        </div>
      </section>

      {/* AUTHOR */}
      <section className="mx-auto mt-12 max-w-site px-5 sm:px-7">
        <div className="flex flex-col items-start gap-4 rounded-md border border-line bg-white p-6 shadow-site sm:flex-row sm:items-center">
          <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2Fe53fc148d3da4bac9ad2e9d6adbd4ff5?format=webp&width=160&height=160"
              alt="Mark Ellison"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-125 object-cover object-top"
            />
          </span>
          <div>
            <div className="font-serif text-[20px] font-extrabold text-navy">
              Mark Ellison
            </div>
            <div className="text-[15px] font-semibold uppercase tracking-[0.04em] text-faint">
              Senior Reviewer · Outdoor &amp; Home Comfort
            </div>
            <p className="mt-2 text-[16px] leading-relaxed text-subtle">
              Mark spent 8 years as a product tester at an outdoor gear retailer
              before moving into consumer review writing. He focuses on home pest
              control, patio comfort gear, and seasonal outdoor products, with an
              emphasis on real-world performance, ownership cost across a season,
              and verifiable specs. He remains independent of the brands he
              covers.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
