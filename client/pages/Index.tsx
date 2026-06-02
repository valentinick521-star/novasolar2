import { lazy, Suspense, useEffect, useState } from "react";
import { OFFER_URL } from "@/components/SiteLayout";
import {
  NOVAVOLT_IMAGE_SRCSET,
  NOVAVOLT_IMAGE_URL,
  Stars,
} from "./index-shared";

const IndexBelowFold = lazy(() => import("./IndexBelowFold"));

function useDeferredMount(delay = 4500) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;
    let timeout = 0;
    const events = ["scroll", "pointerdown", "touchstart", "keydown"];

    const cleanup = () => {
      window.clearTimeout(timeout);
      events.forEach((eventName) => window.removeEventListener(eventName, trigger));
    };

    const trigger = () => {
      if (done) return;
      done = true;
      setReady(true);
      cleanup();
    };

    const opts: AddEventListenerOptions = { passive: true, once: true };
    events.forEach((eventName) => window.addEventListener(eventName, trigger, opts));
    timeout = window.setTimeout(trigger, delay);

    return cleanup;
  }, [delay]);

  return ready;
}

export default function Index() {
  const showBelowFold = useDeferredMount();

  return (
    <>
      {/* HERO */}
      <section className="hero-section mx-auto max-w-site px-5 pt-3.5 sm:px-7 sm:pt-5" id="top">
        <div className="hero-grid grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_310px]">
          <div>
            <h1 className="hero-title font-serif text-[clamp(29px,4.6vw,44px)] font-extrabold leading-[1.1] text-navy">
              Top 5 Best Bug Zappers of 2026
            </h1>
            <p className="hero-subtitle mt-3 font-sans text-[23px] font-normal leading-snug text-[#46586b]">
              Most mosquito defenses fail for one overlooked reason. We tested the
              leading solar bug zappers to find the one that actually lets you
              enjoy peaceful summer nights again.
            </p>

            <div className="hero-byline mt-5 flex items-center gap-2.5 border-y border-line-light py-3">
              <span className="author-avatar-frame block h-[34px] w-[34px] shrink-0 overflow-hidden rounded-full border border-line">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2Fe53fc148d3da4bac9ad2e9d6adbd4ff5?format=webp&width=96&height=96"
                  alt="Mark Ellison"
                  width={76}
                  height={76}
                  decoding="async"
                  loading="lazy"
                  className="author-avatar-img h-full w-full scale-125 object-cover object-top"
                />
              </span>
              <div className="text-[15px] leading-tight">
                <div className="font-semibold text-ink">
                  By Mark Ellison · Senior Reviewer
                </div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.04em] text-faint">
                  Updated June 2026
                </div>
              </div>
            </div>

            <div className="hero-copy mt-5 space-y-4 text-[18px] leading-relaxed text-ink">
              <p>
                Picture a typical summer evening. You're getting ready for the
                grill or letting the kids play outside. You spray everyone down,
                light the candles, maybe plug in a zapper… and within minutes the
                protection starts fading. Soon you're swatting again.
              </p>
              <p>Sound familiar?</p>
              <p>
                That's because mosquitoes are out 24/7 — some during the day,
                most at night — and they never stop. Every traditional defense
                (sprays, candles, refills, plug-in zappers) only works as long as
                you keep showing up to maintain it. The effort is completely
                one-sided.
              </p>
              <p>
                That's when we set out to test the top solar bug zappers to find
                out what actually solves this. The ones with the strongest pull
                or brightest light helped, but the real difference-maker was
                simpler: the defense that literally never stops running.
              </p>
              <p>
                When protection dies, even for a few hours, mosquitoes regain the
                advantage and the compounding effect is lost. When it runs 24/7
                without any effort from you, you stay ahead — night after night.
                The Nova Volt was the only model that never died. It charged
                itself during the day (even on cloudy days) and kept running all
                night.
              </p>
              <p>
                The result? Quiet, bite-free evenings where you can actually
                enjoy the grill, the kids can play outside without getting eaten
                alive, and nobody complains about mosquitoes when the sliding door
                opens.
              </p>
            </div>
          </div>

          {/* Top pick card */}
          <aside className="top-pick-card rounded-b-md border border-t-[3px] border-line border-t-brand bg-white p-6 text-center shadow-site lg:sticky lg:top-[82px]">
            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#5076d9] px-3 py-1 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white">
              <span>★</span> #1 Best Overall
            </div>
            <div className="mt-4 font-serif text-[26px] font-extrabold text-navy">
              NovaVolt Solar
            </div>
            <img
              src={NOVAVOLT_IMAGE_URL}
              srcSet={NOVAVOLT_IMAGE_SRCSET}
              sizes="(min-width: 1024px) 360px, 100vw"
              alt="NovaVolt Solar bug zapper in use outdoors"
              width={760}
              height={1140}
              loading="lazy"
              decoding="async"
              className="my-4 w-full rounded-md object-contain"
            />
            <p className="text-[16px] leading-relaxed text-subtle">
              The clear winner from start to finish — the strongest solar pull we
              tested, full 1-acre coverage, and a build that shrugged off rain and
              hose rinsing.
            </p>
            <div className="my-4">
              <div className="font-serif text-[48px] font-extrabold leading-none text-navy">
                5.0
              </div>
              <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-faint">
                Editor Score
              </div>
            </div>
            <Stars filled={5} label="Five star editorial rating. Best overall." />
            <div className="mt-3 rounded-md bg-brand-soft px-3 py-2 text-[13px] font-extrabold uppercase tracking-[0.04em] text-navy">
              13,129+ users gave this brand 5 stars
            </div>
            <a
              href={OFFER_URL}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="mt-4 block w-full rounded-md bg-gradient-to-b from-cta to-cta-hover px-4 py-3.5 text-[17px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
            >
              See Today's Offer →
            </a>
            <div className="mt-3 text-[14px] text-subtle">
              From $59.40 · Express shipping · 90-day money-back
            </div>
          </aside>
        </div>
      </section>

      {showBelowFold && (
        <Suspense fallback={null}>
          <IndexBelowFold />
        </Suspense>
      )}
    </>
  );
}
