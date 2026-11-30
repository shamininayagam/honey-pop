import { HONEY_IMAGES } from '../data/honeypopData';

export function StoryAndPollinators() {
  return (
    <>
      {/* 3. Brand Story: "Rewilding Cities, One Sunny Jar at a Time" */}
      <section id="story" className="bg-warm-yellow border-b-2 border-dark-brown py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="p-gutter-sm rounded-xl bg-light-surface-container-lowest border-2 border-dark-brown honey-shadow-lg">
              <img
                src={HONEY_IMAGES.storyMeadow}
                alt="Honey jar in front of blooming wildflowers"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover rounded-lg border-2 border-dark-brown"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="inline-flex w-fit px-gutter-md py-gutter-xs rounded-full bg-cobalt-blue text-light-on-tertiary border-2 border-dark-brown font-mono text-label-md uppercase">
              THE HONEYHIVE STORY
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-dark-brown text-balance">
              Rewilding Cities, One Sunny Jar at a Time
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              HoneyPop began as the HoneyHive collective with one clear aspiration: replace lifeless, heat-blasted supermarket syrup with raw, pollinator-first honey that actively restores urban biodiversity. We partner with young city apiarists to turn concrete rooftops into blooming wildflower sanctuaries—and 5% of every jar funds youth-led bee sanctuaries.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border-2 border-dark-brown font-mono text-label-md uppercase">
                COLD-EXTRACTED
              </span>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-coral-pink border-2 border-dark-brown font-mono text-label-md uppercase">
                PLASTIC-FREE GLASS
              </span>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-honey-gold border-2 border-dark-brown font-mono text-label-md uppercase">
                YOUTH APIARY FUND
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. "Pollinators First. Always." Three Feature Cards in a Bento Layout */}
      <section id="pollinators" className="bg-light-surface border-b-2 border-dark-brown py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm max-w-prose">
              <span className="inline-flex w-fit px-gutter-md py-gutter-xs rounded-full bg-honey-gold border-2 border-dark-brown font-mono text-label-md uppercase">
                HOW WE HARVEST
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-dark-brown text-balance">
                Pollinators First. Always.
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
              Every jar is traceable to its rooftop meadow, never pasteurized, and bottled in reusable glass.
            </p>
          </div>

          {/* Asymmetrical Bento Grid (1 large spanning left card + 2 stacked right cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            {/* Bento Card 1 (Hero Feature) */}
            <article className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-xl bg-light-surface-container-low border-2 border-dark-brown honey-shadow-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex w-fit px-gutter-sm py-gutter-xs rounded-full bg-honey-gold border border-dark-brown font-mono text-label-md uppercase">
                    REWILDING
                  </span>
                  <span className="material-symbols-outlined text-headline-md text-cobalt-blue" aria-hidden="true">
                    yard
                  </span>
                </div>
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-brown">
                  42+ Rooftop Meadows
                </h3>
                <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                  We partner with young urban apiarists to plant native wildflower strips across concrete rooftops, creating safe foraging corridors for honeybees and native pollinators year-round.
                </p>
              </div>
              <div className="w-full aspect-[4/3] rounded-lg overflow-hidden border-2 border-dark-brown bg-light-surface-container-lowest">
                <img
                  src={HONEY_IMAGES.bentoRooftop}
                  alt="Wildflower honey jar surrounded by sunlit meadow flowers"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </article>

            {/* Right Stacked Bento Column */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-gutter-lg">
              {/* Bento Card 2 */}
              <article className="flex flex-col sm:flex-row lg:flex-col justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container border-2 border-dark-brown honey-shadow">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="inline-flex w-fit px-gutter-sm py-gutter-xs rounded-full bg-coral-pink border border-dark-brown font-mono text-label-md uppercase">
                      RAW CRAFT
                    </span>
                    <span className="material-symbols-outlined text-headline-md text-dark-brown" aria-hidden="true">
                      science
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-dark-brown">
                    Never Heated, Never Cut
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Cold-extracted and coarse-strained only—keeping live enzymes, wildflower pollen, and bold botanical character intact.
                  </p>
                </div>
                <div className="w-full aspect-[4/3] rounded-md overflow-hidden border-2 border-dark-brown bg-light-surface-container-lowest">
                  <img
                    src={HONEY_IMAGES.bentoWildflowers}
                    alt="Sunlit meadow wildflowers"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </article>

              {/* Bento Card 3 */}
              <article className="flex flex-col sm:flex-row lg:flex-col justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-high border-2 border-dark-brown honey-shadow">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="inline-flex w-fit px-gutter-sm py-gutter-xs rounded-full bg-cobalt-blue text-light-on-tertiary border border-dark-brown font-mono text-label-md uppercase">
                      CIRCULAR
                    </span>
                    <span className="material-symbols-outlined text-headline-md text-cobalt-blue" aria-hidden="true">
                      recycling
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-dark-brown">
                    5% Funds Bee Sanctuaries
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Every jar is plastic-free, endlessly reusable glass, and 5% of every drop directly funds youth-led bee sanctuaries.
                  </p>
                </div>
                <div className="w-full aspect-[4/3] rounded-md overflow-hidden border-2 border-dark-brown bg-light-surface-container-lowest">
                  <img
                    src={HONEY_IMAGES.bentoSanctuary}
                    alt="Reusable glass honey jars and honeycomb on sunlit table"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
