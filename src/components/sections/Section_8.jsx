export function Section_8() {
  return (
    <div className="content-container my-10 flex h-90 items-center justify-center rounded-2xl border border-border bg-amber-200">
      Section_8
    </div>
  )
}
// // // // // // import { useRef } from 'react'
// // // // // // import useScroll from '@/hooks/useScroll'
// // // // // // import { Reveal } from '@/lib/reveal'

// import { MoveRight } from 'lucide-react'

// // // // // // const effects = {
// // // // // //   rise: ['translate-y-8 opacity-0', 'translate-y-0 opacity-100'],
// // // // // //   aperture: ['[clip-path:inset(34%_32%)]', '[clip-path:inset(0)]'],
// // // // // // }

// // // // // // export function Section_5() {
// // // // // //   const stack = useRef(null)

// // // // // //   useScroll(stack, (el) => {
// // // // // //     const cards = Array.from(el.children)
// // // // // //     cards.slice(0, -1).forEach((card, i) => {
// // // // // //       const distance =
// // // // // //         cards[i + 1].getBoundingClientRect().top - card.getBoundingClientRect().top
// // // // // //       const t = clamp(1 - distance / card.offsetHeight)
// // // // // //       card.style.scale = 1 - 0.1 * t
// // // // // //       card.style.filter = `brightness(${1 - 0.4 * t})`
// // // // // //     })
// // // // // //   })

// // // // // //   return (
// // // // // //     <section id="sea" className="px-gutter py-section">
// // // // // //       <Reveal as="h2" className="display mx-auto mb-20 max-w-[12ch] text-center">
// // // // // //         Out from the mole
// // // // // //       </Reveal>
// // // // // //       <div ref={stack} className="grid gap-[8svh] pb-[4svh]">
// // // // // //         {outings.map((outing, i) => (
// // // // // //           <article
// // // // // //             key={outing.name}
// // // // // //             style={{ top: `calc(11svh + ${i * 14}px)` }}
// // // // // //             className="bg-paper sticky grid h-[76svh] min-h-115 origin-top grid-rows-[42%_1fr] overflow-hidden rounded-xs shadow-card md:grid-cols-[1.45fr_1fr] md:grid-rows-1"
// // // // // //           >
// // // // // //             <img
// // // // // //               src={outing.src}
// // // // // //               alt={outing.alt}
// // // // // //               loading="lazy"
// // // // // //               className="size-full min-h-0 object-cover"
// // // // // //             />
// // // // // //             <div className="grid content-between gap-4 p-5 md:p-10">
// // // // // //               <p className="label text-rust">{outing.when}</p>
// // // // // //               <div className="grid gap-3.5">
// // // // // //                 <h3 className="display text-[clamp(32px,4.2vw,64px)]">{outing.name}</h3>
// // // // // //                 <p className="text-[15.5px] md:text-[17px]">{outing.text}</p>
// // // // // //               </div>
// // // // // //             </div>
// // // // // //           </article>
// // // // // //         ))}
// // // // // //       </div>
// // // // // //     </section>
// // // // // //   )
// // // // // // }

// // // // // // const clamp = (v) => Math.min(1, Math.max(0, v))

// // // // // // const img = (id, w = 1600) =>
// // // // // //   `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=60`

// // // // // // const outings = [
// // // // // //   {
// // // // // //     when: '10:00 · daily, May to October',
// // // // // //     name: 'The boat to the coves',
// // // // // //     src: img('1782179284031-6a6df0f9288b', 1000),
// // // // // //     alt: 'A white wooden fishing boat in turquoise water',
// // // // // //     text: "Davide takes the house's wooden gozzo along the cliffs to three coves you cannot reach on foot. Back for lunch, or not.",
// // // // // //   },
// // // // // //   {
// // // // // //     when: 'Any hour · at the foot of the house',
// // // // // //     name: 'The ladder in the wall',
// // // // // //     src: img('1565248728198-b3ab877c5042', 1000),
// // // // // //     alt: 'A steel ladder down a rocky shore into clear water',
// // // // // //     text: 'Eight metres of clear water under the sea rooms. Towels, a cold shower and a bench on the landing.',
// // // // // //   },
// // // // // //   {
// // // // // //     when: '17:00 · Tuesdays and Fridays',
// // // // // //     name: 'The lighthouse walk',
// // // // // //     src: img('1768828327216-a3cf6a9f84b9', 1000),
// // // // // //     alt: 'A small orange lighthouse on a green headland',
// // // // // //     text: 'Forty minutes along the headland to the light, with a basket from the kitchen for the way back as the day goes.',
// // // // // //   },
// // // // // //   {
// // // // // //     when: '06:30 · Thursdays',
// // // // // //     name: 'The market with Rosa',
// // // // // //     src: img('1779517935352-0e232f9a84fe', 1000),
// // // // // //     alt: 'Two fishermen sorting the catch into orange crates',
// // // // // //     text: 'Follow the cook along the quay at first light, choose the fish, and eat what you chose at one o’clock.',
// // // // // //   },
// // // // // // ]
// // import { useRef } from 'react'
// // import useScroll, { clamp } from '@/hooks/useScroll'
// // import { Reveal } from '@/components/ui/reveal'

// // // TODO: point these at your files in /public and write real alt text.
// // const services = [
// //   {
// //     forWho: 'For teams that need new meetings',
// //     name: 'Lead generation',
// //     src: '/public/trash/hillary-black-odxkey72c-unsplash.webp',
// //     alt: 'A target buyer list being built and verified',
// //     text: 'We define your ideal buyers, build and verify the list, and run outbound that puts qualified conversations on your calendar.',
// //   },
// //   {
// //     forWho: 'For teams that already have an audience',
// //     name: 'Email marketing',
// //     src: '/public/trash/firmbee-com-jrh5laq-mis-unsplash.webp',
// //     alt: 'An email sequence open next to its reply rates',
// //     text: 'Sequences, newsletters and lifecycle emails, written, sent and tuned for replies. Domains and deliverability are handled for you.',
// //   },
// //   {
// //     forWho: 'For teams that need steady pipeline',
// //     name: 'Demand generation',
// //     src: '/public/trash/airfocus-dvqiwyafv7a-unsplash.webp',
// //     alt: 'Content, paid and event campaigns planned together',
// //     text: 'Content, paid and events working together, so the right buyers already know you before we ever email them.',
// //   },
// // ]

// // const radius = 'rounded-[0.8rem]'

// // export function Section_5() {
// //   const stack = useRef(null)

// //   // As the next card slides over, shrink the one underneath and dim it.
// //   // Reads first, writes second, and dims with an overlay's opacity (cheap) rather than a CSS filter.
// //   useScroll(stack, (el) => {
// //     const cards = Array.from(el.children)
// //     const tops = cards.map((card) => card.getBoundingClientRect().top)

// //     for (let i = 0; i < cards.length - 1; i++) {
// //       const t = clamp(1 - (tops[i + 1] - tops[i]) / cards[i].offsetHeight)
// //       cards[i].style.scale = 1 - 0.1 * t
// //       cards[i].lastElementChild.style.opacity = 0.4 * t
// //     }
// //   })

// //   return (
// //     <section id="services" className="content-container section-padding">
// //       <Reveal
// //         as="h2"
// //         className="mx-auto mb-12 max-w-[18ch] text-center text-[clamp(32px,4.4vw,60px)] leading-[1.02] font-semibold tracking-tight text-balance md:mb-20"
// //       >
// //         Three ways we fill your pipeline
// //       </Reveal>

// //       <div ref={stack} className="grid gap-[8svh] pb-[4svh]">
// //         {services.map((service, i) => (
// //           <article
// //             key={service.name}
// //             style={{ top: `calc(6rem + ${i * 14}px)` }}
// //             className={`sticky grid h-[76svh] min-h-115 origin-top grid-rows-[42%_1fr] overflow-hidden border border-border bg-card shadow-lift will-change-[scale] md:grid-cols-[1.45fr_1fr] md:grid-rows-1 ${radius}`}
// //           >
// //             <img
// //               src={service.src}
// //               alt={service.alt}
// //               loading="lazy"
// //               decoding="async"
// //               className="size-full min-h-0 object-cover"
// //             />

// //             <div className="grid content-between gap-4 p-5 md:p-10">
// //               <p className="text-sm font-medium text-primary">{service.forWho}</p>
// //               <div className="grid gap-3.5">
// //                 <h3 className="text-[clamp(28px,3.6vw,56px)] leading-[1.02] font-semibold tracking-tight">
// //                   {service.name}
// //                 </h3>
// //                 <p className="text-base text-muted-foreground md:text-lg">
// //                   {service.text}
// //                 </p>
// //               </div>
// //             </div>

// //             {/* Dimming overlay. Must stay the last child: the scroll handler writes its opacity. */}
// //             <div
// //               aria-hidden="true"
// //               className="pointer-events-none absolute inset-0 bg-black opacity-0"
// //             />
// //           </article>
// //         ))}
// //       </div>
// //     </section>
// //   )
// // }
// // // // import { useEffect, useRef } from 'react';
// // // // import gsap from 'gsap';
// // // // import { ScrollTrigger } from 'gsap/ScrollTrigger';

// // // // const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
// // // // const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// // // // function pose(p, i, reduced) {
// // // //   const enter = i === 0 ? 1 : clamp(p - (i - 1), 0, 1);
// // // //   const depth = clamp(p - i, 0, 3);
// // // //   if (reduced)
// // // //     return { y: 0, scale: 1, rx: 0, rz: 0, shade: Math.min(depth, 1) * 0.5, opacity: enter >= 1 ? 1 : enter };
// // // //   const e = easeOut(enter);
// // // //   return {
// // // //     y: (1 - e) * 130 - depth * 3.2,
// // // //     scale: (1 - depth * 0.07) * (0.9 + 0.1 * e),
// // // //     rx: (1 - e) * 22 - depth * 9,
// // // //     rz: (1 - e) * (i % 2 ? 5 : -5) + 0,
// // // //     shade: Math.min(depth, 2) * 0.34,
// // // //     opacity: depth > 2.6 ? clamp((3 - depth) / 0.4, 0, 1) : 1,
// // // //   };
// // // // }

// // // // const toTransform = (q) =>
// // // //   'translate3d(0,' +
// // // //   q.y.toFixed(3) +
// // // //   '%,0) perspective(1400px) rotateX(' +
// // // //   q.rx.toFixed(3) +
// // // //   'deg) rotateZ(' +
// // // //   q.rz.toFixed(3) +
// // // //   'deg) scale(' +
// // // //   q.scale.toFixed(4) +
// // // //   ')';

// // // // const pad2 = (n) => (n < 10 ? '0' : '') + n;

// // // // const MONO = 'ui-monospace,"SF Mono","Cascadia Mono",Menlo,Consolas,monospace';

// // // // const CSS =
// // // //   '.tss-track{position:relative;width:100%}' +
// // // //   '.tss-stage{position:sticky;top:0;display:flex;flex-direction:column;overflow:hidden;background:var(--color-background);color:var(--color-foreground);box-sizing:border-box;padding:clamp(20px,4vh,44px) 16px clamp(20px,4vh,40px)}' +
// // // //   '.tss-head{position:relative;z-index:5;width:100%;max-width:1280px;margin:0 auto 22px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-left: auto; margin-right: auto; width: 100%; padding-left: 1rem; padding-right: 1rem;}' +
// // // //   '.tss-eyebrow{font:500 11px/1 ' +
// // // //   MONO +
// // // //   ';letter-spacing:.12em;color:var(--color-muted-foreground);display:flex;align-items:center;gap:12px}' +
// // // //   '.tss-count b{font-weight:500;color:var(--color-foreground);font-size:22px;letter-spacing:0}' +
// // // //   '.tss-rail{width:90px;height:2px;border-radius:2px;background:var(--color-border);overflow:hidden}' +
// // // //   '.tss-rail i{display:block;height:100%;width:100%;background:var(--color-foreground);transform-origin:0 50%;transform:scaleX(0)}' +
// // // //   '.tss-deck{position:relative;flex:1;width:100%;max-width:1280px;margin:clamp(24px,6vh,60px) auto 0;min-height:0}' +
// // // //   '.tss-card{position:absolute;inset:0;border-radius:30px;overflow:hidden;transform-origin:50% 0;will-change:transform;backface-visibility:hidden;background:#0c0c0e;color:#fff;' +
// // // //   'box-shadow:0 1px 0 rgba(255,255,255,.18) inset,0 0 0 1px rgba(0,0,0,.08),0 50px 90px -40px rgba(8,10,20,.55),0 18px 0px -40px rgba(8,10,20,.45)}' +
// // // //   '.tss-card>img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;transform:scale(1.06)}' +
// // // //   ".tss-card::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(6,7,12,.82) 0%,rgba(6,7,12,.55) 38%,rgba(6,7,12,0) 70%),linear-gradient(0deg,rgba(6,7,12,.6),rgba(6,7,12,0) 45%)}" +
// // // //   '.tss-shade{position:absolute;inset:0;z-index:4;background:#05060a;opacity:0;pointer-events:none}' +
// // // //   '.tss-body{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(22px,3.4vw,44px)}' +
// // // //   '.tss-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}' +
// // // //   '.tss-num{font:400 clamp(56px,9vw,112px)/.8 Georgia,serif;letter-spacing:-.04em;color:var(--tss-accent);opacity:.95}' +
// // // //   '.tss-kicker{font:500 11px/1 ' +
// // // //   MONO +
// // // //   ';letter-spacing:.12em;text-transform:uppercase;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.12);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2)}' +
// // // //   '.tss-bottom{max-width:520px;display:flex;flex-direction:column;gap:14px}' +
// // // //   '.tss-title{margin:0;font:600 clamp(28px,4.2vw,52px)/1.05 Georgia,serif;letter-spacing:-.02em;color:#fff}' +
// // // //   '.tss-desc{margin:0;font-size:clamp(14px,1.3vw,17px);line-height:1.55;color:rgba(255,255,255,.8)}' +
// // // //   '.tss-tags{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}' +
// // // //   '.tss-tags li{display:flex;align-items:center;gap:8px;font-size:12px;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.18)}' +
// // // //   '.tss-tags li::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--tss-accent)}' +
// // // //   '.tss-foot{display:flex;align-items:center;gap:22px;flex-wrap:wrap;margin-top:6px}' +
// // // //   '.tss-price{display:flex;flex-direction:column;gap:2px}';

// // // // function TiltStackScroll({
// // // //   cards,
// // // //   heading = 'Five ways up the mountain',
// // // //   height = '100svh',
// // // //   snap = true,
// // // //   className = '',
// // // // }) {
// // // //   const track = useRef(null);
// // // //   const els = useRef([]);
// // // //   const shades = useRef([]);
// // // //   const count = useRef(null);
// // // //   const rail = useRef(null);
// // // //   const headWords = useRef(null);
// // // //   const n = cards.length;

// // // //   useEffect(() => {
// // // //     gsap.registerPlugin(ScrollTrigger);
// // // //     const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
// // // //     let reduced = mq.matches;
// // // //     let last = -1;
// // // //     let p = 0;

// // // //     const paint = () => {
// // // //       for (let i = 0; i < n; i++) {
// // // //         const el = els.current[i];
// // // //         if (!el) continue;
// // // //         const q = pose(p, i, reduced);
// // // //         el.style.transform = toTransform(q);
// // // //         el.style.opacity = String(q.opacity);
// // // //         const sh = shades.current[i];
// // // //         if (sh) sh.style.opacity = String(q.shade);
// // // //       }
// // // //       const idx = Math.round(p);
// // // //       if (idx !== last && count.current) {
// // // //         last = idx;
// // // //         count.current.textContent = pad2(idx + 1);
// // // //       }
// // // //       if (rail.current) rail.current.style.transform = 'scaleX(' + (n > 1 ? p / (n - 1) : 1).toFixed(4) + ')';
// // // //     };

// // // //     const trigger = ScrollTrigger.create({
// // // //       trigger: track.current,
// // // //       start: 'top top',
// // // //       end: 'bottom bottom',
// // // //       onUpdate: (self) => {
// // // //         p = self.progress * Math.max(n - 1, 0);
// // // //         paint();
// // // //       },
// // // //       snap:
// // // //         snap && !reduced && n > 1
// // // //           ? { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: 'power2.inOut' }
// // // //           : undefined,
// // // //     });
// // // //     paint();

// // // //     // Entrance: the heading words rise, the first card lands from a tilt.
// // // //     // In a context so a StrictMode remount reverts the from() states instead of freezing them.
// // // //     const ctx = gsap.context(() => {
// // // //       if (reduced) return;
// // // //       const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
// // // //       const words = headWords.current ? headWords.current.querySelectorAll('.tss-w') : [];
// // // //       intro.from(words, { yPercent: 110, opacity: 0, rotate: 4, duration: 1.1, stagger: 0.06 }, 0.1);
// // // //       if (els.current[0])
// // // //         intro.from(
// // // //           els.current[0],
// // // //           { yPercent: 18, rotateX: 18, scale: 0.92, opacity: 0, duration: 1.4, clearProps: 'rotateX' },
// // // //           0.25
// // // //         );
// // // //       intro.eventCallback('onComplete', paint);
// // // //     });

// // // //     const on = () => {
// // // //       reduced = mq.matches;
// // // //       paint();
// // // //     };
// // // //     mq.addEventListener('change', on);
// // // //     return () => {
// // // //       mq.removeEventListener('change', on);
// // // //       trigger.kill();
// // // //       ctx.revert();
// // // //       paint();
// // // //     };
// // // //   }, [n, snap]);

// // // //   return (
// // // //     <div
// // // //       ref={track}
// // // //       className={'tss-track ' + className}
// // // //       style={{ height: 'calc(' + height + ' * ' + Math.max(n, 1) + ')' }}
// // // //     >
// // // //       <style>{CSS}</style>
// // // //       <section className="tss-stage" style={{ height }} aria-roledescription="carousel" aria-label={heading}>
// // // //         <header className="tss-head">
// // // //           <div className="block max-w-md space-y-4">
// // // //             <h2 className="heading-lg">{heading}</h2>
// // // //             <p className="text-lead">
// // // //               Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, amet assumenda ducimus?
// // // //             </p>
// // // //           </div>
// // // //         </header>
// // // //         <div className="tss-deck">
// // // //           {cards.map((c, i) => (
// // // //             <article
// // // //               key={c.title + i}
// // // //               className="tss-card"
// // // //               ref={(el) => {
// // // //                 els.current[i] = el;
// // // //               }}
// // // //               style={{ zIndex: i + 1, ['--tss-accent']: c.accent ?? '#f4d35e' }}
// // // //               aria-roledescription="slide"
// // // //               aria-label={pad2(i + 1) + ' of ' + pad2(n) + ': ' + c.title}
// // // //             >
// // // //               <img src={c.image} alt={c.alt ?? ''} draggable={false} loading={i < 2 ? 'eager' : 'lazy'} />

// // // //               <div className="tss-body">
// // // //                 <div className="tss-top">
// // // //                   {/* <span className="tss-num">{pad2(i + 1)}</span> */}
// // // //                   <span className="tss-kicker">{c.kicker}</span>
// // // //                 </div>

// // // //                 <div className="tss-bottom">
// // // //                   <h3 className="tss-title">{c.title}</h3>
// // // //                   <p className="tss-desc">{c.description}</p>

// // // //                   <ul className="tss-tags">
// // // //                     {c.tags?.map((t) => (
// // // //                       <li key={t}>{t}</li>
// // // //                     ))}
// // // //                   </ul>

// // // //                   <div className="tss-foot">
// // // //                     {/* <div className="tss-price">
// // // //         <strong>{c.price}</strong>
// // // //         <span>{c.priceNote}</span>
// // // //       </div> */}
// // // //                     <button type="button" className="btn btn-primary">
// // // //                       Book this route →
// // // //                     </button>
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             </article>
// // // //           ))}
// // // //         </div>
// // // //       </section>
// // // //     </div>
// // // //   );
// // // // }

// // // // const SEA = '/home/austin-distel-mpN7xjKQ_Ns-unsplash.jpg';
// // // // const WAVES = '/home/brooke-cagle-g1Kr4Ozfoac-unsplash.jpg';
// // // // const LAVENDER = '/home/carlos-gil-NujX4F9S_mo-unsplash.jpg';
// // // // const NIGHT = '/home/donn-strain-pdJ67ZGJnSI-unsplash.jpg';

// // // // export function Section_5() {
// // // //   return (
// // // //     <TiltStackScroll
// // // //       eyebrow="Summer routes · 2026"
// // // //       heading="Five ways up the mountain"
// // // //       cards={[
// // // //         {
// // // //           title: 'Above the Cloud Sea',
// // // //           kicker: '7 days · Valais',
// // // //           description:
// // // //             'Hut to hut along the high ridges, timed so you wake above the inversion. Packs carried ahead, mountain guide included.',
// // // //           image: SEA,
// // // //           tags: ['Hut stays', 'Guide', '2,900 m'],
// // // //           price: '€1,840',
// // // //           priceNote: 'per person',
// // // //           accent: '#f6c177',
// // // //         },

// // // //         {
// // // //           title: 'The Coast Path North',
// // // //           kicker: '6 days · Atlantic',
// // // //           description:
// // // //             'Cliff tops, sea pools and a lighthouse at the end of every day. Wild swims are optional, the chowder is not.',
// // // //           image: WAVES,
// // // //           tags: ['Coastal', 'Swims', 'B&Bs'],
// // // //           price: '€1,120',
// // // //           priceNote: 'per person',
// // // //           accent: '#8fd3f4',
// // // //         },
// // // //         {
// // // //           title: 'Lavender & Still Water',
// // // //           kicker: '5 days · Provence',
// // // //           description:
// // // //             'Slow loops through the plateau in bloom, with evenings by the lake and a long lunch in a different village each day.',
// // // //           image: LAVENDER,
// // // //           tags: ['Slow', 'Food', 'June only'],
// // // //           price: '€1,390',
// // // //           priceNote: 'per person',
// // // //           accent: '#c9b6ff',
// // // //         },
// // // //         {
// // // //           title: 'Summit Under Stars',
// // // //           kicker: '3 days · Mont Blanc',
// // // //           description:
// // // //             'A night ascent for experienced climbers, roped up by headlamp to stand on top for sunrise. Crampons and fitness required.',
// // // //           image: NIGHT,
// // // //           tags: ['Hard', 'Night climb', '4,000 m'],
// // // //           price: '€2,250',
// // // //           priceNote: 'per climber',
// // // //           accent: '#ff9e7a',
// // // //         },
// // // //       ]}
// // // //     />
// // // //   );
// // // // }
// // // // export function Section_5() {
// // // //   return (
// // // //     <div className="content-container flex h-90 items-center justify-center rounded-2xl border border-border bg-amber-200">
// // // //       Section_5
// // // //     </div>
// // // //   )
// // // // }
// // // export function Section_4() {
// // //   return (
// // //     <div className="content-container my-10 flex h-90 items-center justify-center rounded-2xl border border-border bg-amber-200">
// // //       Section_4
// // //     </div>
// // //   )
// // // }
// import { useMemo, useRef } from 'react';
// import { motion, MotionConfig, useInView } from 'motion/react';
// import { Check, ChevronRight } from 'lucide-react';
// import { cn } from '@/lib/cn';

// const EASE = [0.42, 0, 0, 1];
// const REVEAL_EASE = [0.22, 1, 0.36, 1];

// const ROWS = [
//   {
//     tone: 'primary',
//     eyebrow: 'For demand gen teams',
//     title: 'Launch campaigns with confidence',
//     body: 'Every campaign is checked from audience match to lead validation, so what reaches sales is ready to talk.',
//     cta: { label: 'Explore lead generation', href: '#bant-lead-gen' },
//     visual: 'checklist',
//     data: {
//       title: 'Campaign launch checklist',
//       rows: [
//         { label: 'Audience match', value: 'Approved' },
//         { label: 'BANT criteria', value: 'Verified' },
//         { label: 'Lead validation', value: 'Done in 48 hrs' },
//         { label: 'CRM handoff', value: 'Confirmed' },
//       ],
//       stat: { value: 98, suffix: '%', label: 'Leads accepted by sales' },
//     },
//   },
//   {
//     tone: 'surface',
//     reverse: true,
//     eyebrow: 'For growth leaders',
//     title: 'Plan, launch and scale',
//     body: 'We map the full program timeline up front, so every stakeholder knows what happens next and when.',
//     cta: { label: 'Explore our methodology', href: '#our-philosophy' },
//     visual: 'timeline',
//     data: {
//       title: 'Your path to pipeline',
//       stages: [
//         { label: 'Discovery & setup', weeks: 2 },
//         { label: 'Launch & optimize', weeks: 3 },
//       ],
//       total: 5,
//       note: 'Qualified leads flowing by week five',
//     },
//   },
// ];

// /* ---------- Copy reveal (replaces GSAP + ScrollTrigger) ---------- */
// const copyContainer = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.1 } },
// };

// const copyItem = {
//   hidden: { opacity: 0, y: 28 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: REVEAL_EASE } },
// };

// /* ---------- Odometer ---------- */
// function Reel({ digit, lh, delay }) {
//   return (
//     <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
//       <motion.span
//         className="flex flex-col"
//         initial={{ y: 0 }}
//         animate={{ y: -digit * lh }}
//         transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay }}
//       >
//         {Array.from({ length: 10 }, (_, d) => (
//           <span key={d} className="block" style={{ height: lh, lineHeight: `${lh}px` }}>
//             {d}
//           </span>
//         ))}
//       </motion.span>
//     </span>
//   );
// }

// function Odometer({ value, size, run, suffix = '' }) {
//   const lh = Math.round(size * 1.05);

//   return (
//     <span
//       className="inline-flex font-semibold tabular-nums"
//       style={{ fontSize: size, height: lh, lineHeight: `${lh}px` }}
//       role="img"
//       aria-label={`${value}${suffix}`}
//     >
//       <span aria-hidden="true" className="inline-flex select-none">
//         {String(value)
//           .split('')
//           .map((c, i) => (
//             <Reel key={i} digit={run ? Number(c) : 0} lh={lh} delay={0.3 + i * 0.08} />
//           ))}
//         {suffix}
//       </span>
//     </span>
//   );
// }

// /* ---------- Visuals ---------- */
// function ChecklistVisual({ title, rows, stat, inView }) {
//   const show = inView ? { opacity: 1, y: 0 } : undefined;

//   return (
//     <div className="relative mt-14 w-[min(380px,78vw)]">
//       <motion.div
//         className="bg-foreground text-background rounded-item absolute -top-20 -right-1 z-10 px-5 py-4 shadow-lg md:-right-16"
//         initial={{ opacity: 0, y: 24 }}
//         animate={show}
//         transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
//       >
//         <div className="text-primary">
//           <Odometer value={stat.value} size={44} run={inView} suffix={stat.suffix} />
//         </div>
//         <p className="text-background/70 mt-1 text-sm">{stat.label}</p>
//       </motion.div>

//       <motion.div
//         className="rounded-card border border-white/20 bg-white/10 p-2 backdrop-blur-md"
//         initial={{ opacity: 0, y: 60 }}
//         animate={show}
//         transition={{ duration: 0.95, ease: EASE }}
//       >
//         <div className="bg-surface text-foreground rounded-lg p-4">
//           <p className="heading-md pb-3">{title}</p>
//           <ul>
//             {rows.map((r, i) => (
//               <motion.li
//                 key={r.label}
//                 className="border-border flex items-center justify-between gap-4 border-t py-2.5 text-sm"
//                 initial={{ opacity: 0, y: 14 }}
//                 animate={show}
//                 transition={{ duration: 0.7, ease: EASE, delay: 0.35 + i * 0.09 }}
//               >
//                 <span className="text-muted-foreground flex items-center gap-2">
//                   <motion.span
//                     className="bg-primary grid size-4 place-items-center rounded-full text-white"
//                     initial={{ scale: 0 }}
//                     animate={inView ? { scale: 1 } : undefined}
//                     transition={{ type: 'spring', bounce: 0.5, duration: 0.5, delay: 0.8 + i * 0.2 }}
//                   >
//                     <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
//                   </motion.span>
//                   {r.label}
//                 </span>
//                 <span className="font-medium">{r.value}</span>
//               </motion.li>
//             ))}
//           </ul>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

// function TimelineVisual({ title, stages, total, note, inView }) {
//   // Pure computation: each bar starts where the previous one ends.
//   const bars = useMemo(
//     () =>
//       stages.reduce((acc, s) => {
//         const prev = acc[acc.length - 1];
//         return [...acc, { ...s, start: prev ? prev.start + prev.weeks : 0 }];
//       }, []),
//     [stages]
//   );

//   return (
//     <motion.div
//       className="border-border bg-surface text-foreground rounded-card w-[min(440px,80vw)] border p-5"
//       initial={{ opacity: 0, y: 60 }}
//       animate={inView ? { opacity: 1, y: 0 } : undefined}
//       transition={{ duration: 0.95, ease: EASE }}
//     >
//       <div className="flex items-baseline justify-between text-sm">
//         <span className="font-medium">{title}</span>
//         <span className="text-muted-foreground">{total} weeks</span>
//       </div>

//       <div className="bg-background mt-4 flex h-10 overflow-hidden rounded-lg">
//         {bars.map((s, i) => (
//           <motion.div
//             key={s.label}
//             className={cn(
//               'flex h-full items-center px-3 text-xs font-medium',
//               i === 0 ? 'bg-primary text-white' : 'bg-foreground text-background'
//             )}
//             style={{ width: `${(s.weeks / total) * 100}%`, transformOrigin: 'left' }}
//             initial={{ scaleX: 0 }}
//             animate={inView ? { scaleX: 1 } : undefined}
//             transition={{ duration: 0.9, ease: EASE, delay: 0.4 + (s.start / total) * 1.2 }}
//           >
//             <span className="truncate">{s.label}</span>
//           </motion.div>
//         ))}
//       </div>

//       <div className="text-muted-foreground mt-2 flex justify-between text-xs tabular-nums" aria-hidden="true">
//         {Array.from({ length: total + 1 }, (_, i) => (
//           <span key={i}>{i}</span>
//         ))}
//       </div>

//       <motion.p
//         className="text-muted-foreground mt-4 flex items-center gap-2 text-sm"
//         initial={{ opacity: 0 }}
//         animate={inView ? { opacity: 1 } : undefined}
//         transition={{ delay: 1.6, duration: 0.6 }}
//       >
//         <span className="bg-foreground text-background rounded-sm px-1.5 py-0.5 text-xs font-semibold">Then</span>
//         {note}
//       </motion.p>
//     </motion.div>
//   );
// }

// const VISUALS = { checklist: ChecklistVisual, timeline: TimelineVisual };

// /* Decorative vertical lines on both edges of the visual panel */
// function EdgeLines({ side, direction }) {
//   return (
//     <div
//       aria-hidden="true"
//       className={cn('pointer-events-none absolute inset-y-0 w-1/4 opacity-30', side)}
//       style={{
//         backgroundImage: 'repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 9px)',
//         maskImage: `linear-gradient(${direction}, #000, transparent)`,
//         WebkitMaskImage: `linear-gradient(${direction}, #000, transparent)`,
//       }}
//     />
//   );
// }

// /* ---------- Feature row ---------- */
// function FeatureRow({ eyebrow, title, body, cta, visual, data, reverse, tone }) {
//   const rowRef = useRef(null);
//   const inView = useInView(rowRef, { once: true, margin: '0px 0px -25% 0px' });
//   const Visual = VISUALS[visual];
//   const isPrimary = tone === 'primary';

//   return (
//     <div ref={rowRef} className="grid w-full items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
//       <motion.div
//         className={cn('max-w-md', reverse && 'md:order-2')}
//         variants={copyContainer}
//         initial="hidden"
//         animate={inView ? 'visible' : 'hidden'}
//       >
//         <motion.p variants={copyItem} className="text-primary text-xs font-semibold tracking-[0.16em] uppercase">
//           {eyebrow}
//         </motion.p>
//         <motion.h2 variants={copyItem} className="heading-lg mt-4 text-balance">
//           {title}
//         </motion.h2>
//         <motion.p variants={copyItem} className="text-lead mt-4">
//           {body}
//         </motion.p>
//         {cta && (
//           <motion.div variants={copyItem} className="mt-7">
//             <a href={cta.href} className="btn btn-outline">
//               {cta.label}
//               <ChevronRight className="size-4" aria-hidden="true" />
//             </a>
//           </motion.div>
//         )}
//       </motion.div>

//       <div
//         className={cn(
//           'rounded-card relative flex w-full items-center justify-center overflow-hidden px-5 py-16 md:aspect-7/5 md:px-8 md:py-0',
//           isPrimary
//             ? 'from-primary to-secondary bg-linear-to-br text-white'
//             : 'border-border bg-surface text-foreground border',
//           reverse && 'md:order-1'
//         )}
//       >
//         <EdgeLines side="left-0" direction="90deg" />
//         <EdgeLines side="right-0" direction="270deg" />
//         <div className="relative">
//           <Visual {...data} inView={inView} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export  function Section_5() {
//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="section-padding bg-background text-foreground w-full">
//         <div className="content-container flex flex-col gap-24">
//           {ROWS.map((row) => (
//             <FeatureRow key={row.title} {...row} />
//           ))}
//         </div>
//       </section>
//     </MotionConfig>
//   );
// }
// import LinkButton from '../../miniComponents/LinkButton';
// import { useEffect, useRef } from 'react'
// import { animate, stagger } from 'motion'

// const ASSET = (id) =>
//   `https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/${id}.svg`
// const MARK = ASSET('409b2de1-6b00-4a67-bb3c-1c822ec6ce82')
// const PEEPS = [
//   '381d6479-f5b5-49ca-82f3-474c87c62996',
//   '9df39fca-20db-4273-bf7e-488d04a13321',
//   '3c8ee64a-67b3-4a2c-84d5-c665c725e7c5',
//   '3ccafa92-f479-4885-a6fb-0af92993b7f6',
//   '735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0',
//   '3f775475-8920-4f55-b7c1-16bf192a0b1f',
//   'b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca',
//   '4bd0452d-b321-4488-b57a-0c52dc73ceb1',
//   '5d3553c5-a46f-4238-bcb5-02ff60b0f907',
//   '6669baf9-e6d8-476b-abd4-e3d52517aee8',
//   '2a2fffcb-9e4e-4610-a2ec-c2c334e29001',
//   '742a5c0b-c77f-4ab3-96eb-dbca387f5ff8',
//   'da0b3073-d6fd-46d2-a1f6-747fbfedf2b1',
//   'd9738cd5-9685-47c4-9eab-e004c4d83776',
//   '706557e0-8408-4b07-bcab-2968cf4c493e',
//   '45a054f3-181d-4746-983d-12be5078e2f0',
//   '38ab3806-883c-4868-9198-a1db96941d06',
//   '6a165ed6-e6e5-4695-9aff-bd2cd51c4b1e',
//   'c5d7e55b-3899-4297-8632-a5f6a186ac05',
//   '25b3470e-e046-42f5-9b36-591d37e72d28',
// ].map(ASSET)

// const DEFAULT_DATA = [
//   {
//     tag: 'Hiring',
//     tc: 'caution',
//     signal: 'Linear is hiring 4 Account Executives',
//     lab: 'Email · Opening line',
//     line: 'Saw you’re adding four AEs this quarter —',
//     rtag: 'Interested',
//     rc: 'route',
//     reply: 'Timing is good — can you do Thursday at 2pm?',
//   },
//   {
//     tag: 'Intent',
//     tc: 'route',
//     signal: 'Someone from Ramp viewed /pricing 3×',
//     lab: 'Email · Opening line',
//     line: 'Noticed your team has been comparing plans —',
//     rtag: 'Question',
//     rc: 'plain',
//     reply: 'What does pricing look like for 3 seats?',
//   },
//   {
//     tag: 'Funding',
//     tc: 'caution',
//     signal: 'Attio raised a $52M Series B',
//     lab: 'Email · Why now',
//     line: 'Fresh Series B, first SDRs',
//     rtag: 'Referral',
//     rc: 'caution',
//     reply: 'Please reach out to our Head of Growth',
//   },
//   {
//     tag: 'Hiring',
//     tc: 'caution',
//     signal: 'Figma is hiring 24 Account Executives',
//     lab: 'Sequence · Step 1',
//     line: 'Figma’s new AEs',
//     rtag: 'Interested',
//     rc: 'route',
//     reply: 'Can we do a demo next Tuesday?',
//   },
// ]

// const CSS = `
// .rch{
//   --route:var(--primary);
//   --tint:color-mix(in oklab,var(--primary) 12%,var(--card));
//   --rline:color-mix(in oklab,var(--primary) 24%,transparent);
//   --ink:var(--foreground);
//   --ink2:color-mix(in oklab,var(--foreground) 75%,transparent);
//   --mute:color-mix(in oklab,var(--foreground) 60%,transparent);
//   --hair:color-mix(in oklab,var(--foreground) 9%,transparent);
//   --c1:var(--primary);
//   --c2:oklch(0.82 0.11 25);
//   --c3:oklch(0.84 0.09 305);
//   --c4:var(--accent);
//   --ac:190,40,120;
// }
// .rch,.rch *{box-sizing:border-box}
// .rch{position:relative;width:100%;height:100vh;min-height:920px;overflow:hidden;background:var(--background);color:var(--ink);font-family:var(--font-sans);-webkit-font-smoothing:antialiased}
// .rch a{color:inherit;text-decoration:none}
// .rch .bg{position:absolute;inset:0;overflow:hidden;background:var(--background)}
// .rch .bg i{position:absolute;border-radius:50%;filter:blur(90px);opacity:.22;will-change:transform}
// .rch .b1{left:-14%;top:48%;width:58%;height:84%;background:var(--c1);animation:rch-d1 24s ease-in-out infinite alternate}
// .rch .b2{left:24%;top:58%;width:54%;height:76%;background:var(--c2);animation:rch-d2 28s ease-in-out infinite alternate}
// .rch .b3{right:-16%;top:42%;width:56%;height:88%;background:var(--c3);animation:rch-d3 26s ease-in-out infinite alternate}
// .rch .b4{left:52%;top:52%;width:26%;height:36%;background:var(--c4);animation:rch-d2 20s ease-in-out infinite alternate-reverse}
// .rch .dome{position:absolute;left:-28%;right:-28%;top:-52%;height:112%;border-radius:50%;background:radial-gradient(closest-side,var(--background) 64%,color-mix(in oklab,var(--background) 86%,transparent) 78%,transparent 100%)}
// .rch .grain{position:absolute;inset:0;width:100%;height:100%;opacity:.05}
// @keyframes rch-d1{to{transform:translate(9%,-7%) scale(1.08)}}
// @keyframes rch-d2{to{transform:translate(-8%,-5%) scale(1.1)}}
// @keyframes rch-d3{to{transform:translate(-7%,6%) scale(1.06)}}
// .rch .fx{position:absolute;z-index:3;left:0;top:0;width:100%;height:100%;pointer-events:none}
// .rch .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 24px;border-radius:var(--radius-control);border:1px solid var(--border);background:var(--card);color:var(--ink);font-size:15px;font-weight:600;white-space:nowrap;transition:background .2s,color .2s,transform .35s cubic-bezier(.3,1.6,.5,1),box-shadow .3s}
// .rch .btn:hover{background:var(--foreground);color:var(--background)}
// .rch .btn.pri{border-color:transparent;background:var(--primary);color:var(--primary-foreground);box-shadow:var(--shadow-glow)}
// .rch .btn.pri:hover{opacity:.92;background:var(--primary);color:var(--primary-foreground);transform:translateY(-1px)}
// .rch .btn:focus-visible{outline:2px solid var(--ring);outline-offset:3px}
// .rch .hero{position:absolute;z-index:6;left:0;right:0;top:84px;padding:0 20px;text-align:center}
// .rch h1{max-width:1080px;margin:0 auto;font-size:clamp(40px,6.2vw,80px);line-height:1.02;letter-spacing:-.035em;font-weight:500;text-wrap:balance}
// .rch h1 .w{display:inline-block}
// .rch h1 .acc{color:var(--primary)}
// .rch .ph{position:relative;white-space:nowrap}
// .rch .ph::after{content:"";position:absolute;z-index:-1;left:-.04em;right:-.04em;bottom:.09em;height:.3em;border-radius:.12em;background:var(--rline);transform:scaleX(0);transform-origin:0 50%;opacity:0}
// .rch .ph.hit::after{animation:rch-mark 1.8s cubic-bezier(.5,0,.2,1)}
// .rch .ph.lit::after{transform:none;opacity:1}
// @keyframes rch-mark{0%{transform:scaleX(0);opacity:1}28%{transform:scaleX(1);opacity:1}76%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
// .rch .lead{max-width:760px;margin:22px auto 0;font-size:clamp(16px,1.4vw,18px);line-height:1.6;color:var(--mute);text-wrap:balance}
// .rch .ctas{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:26px}
// .rch .beacon{position:absolute;z-index:5;left:50%;top:452px;width:60px;height:60px;margin-left:-30px}
// .rch .btile{width:100%;height:100%;border-radius:var(--radius-card);background:var(--primary);display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 0 0 6px color-mix(in oklab,var(--background) 60%,transparent),0 0 0 7px rgba(var(--ac),.2),0 18px 34px -12px rgba(var(--ac),.75)}
// .rch .btile img{width:27px;height:31px;display:block;filter:brightness(0) invert(1)}
// .rch .compose{position:absolute;z-index:5;left:50%;top:526px;pointer-events:none}
// .rch .cen{position:absolute;left:0;top:0;transform:translateX(-50%);width:max-content}
// .rch .cbox{display:flex;align-items:center;gap:8px;height:30px;padding:0 13px 0 5px;border-radius:var(--radius-control);background:color-mix(in oklab,var(--card) 92%,transparent);border:1px solid var(--hair);box-shadow:var(--shadow-soft);font-size:13px;white-space:nowrap;transform:scale(0);transform-origin:50% 0}
// .rch .cbox .lab{height:20px;padding:0 9px;border-radius:var(--radius-control);background:var(--tint);color:var(--primary);font-size:11.5px;font-weight:600;line-height:20px}
// .rch .caret{width:1.5px;height:14px;margin-left:-6px;background:var(--route);animation:rch-blink 1s steps(1) infinite}
// @keyframes rch-blink{50%{opacity:0}}
// .rch .crowd{position:absolute;z-index:2;left:0;right:0;top:580px;height:340px;pointer-events:none}
// .rch .pw{position:absolute;left:0}
// .rch .pe{width:100%;height:100%;will-change:transform;transform-origin:50% 88%}
// .rch .hp{position:relative;width:100%;height:100%}
// .rch .pw img{display:block;width:100%;height:100%;transition:filter .45s,transform .5s cubic-bezier(.3,1.6,.5,1)}
// .rch .ok{position:absolute;left:64%;top:8%;width:24px;height:24px;border-radius:50%;background:var(--route);box-shadow:0 0 0 2.5px var(--card),0 6px 12px -4px rgba(var(--ac),.6);display:grid;place-items:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.7,.5,1)}
// .rch .ok svg{width:13px;height:13px}
// .rch .pw.done .ok{transform:scale(1)}
// .rch .tip{position:absolute;z-index:4;left:0;top:0;pointer-events:none;will-change:transform}
// .rch .tip .cen{top:auto;bottom:0}
// .rch .tbox{position:relative;display:flex;align-items:center;gap:8px;height:36px;padding:0 13px 0 7px;border-radius:var(--radius-item);background:var(--card);color:var(--ink);border:1px solid var(--hair);box-shadow:var(--shadow-lift);font-size:13px;font-weight:600;white-space:nowrap;transform:scale(0);transform-origin:50% 100%}
// .rch .tbox::after{content:"";position:absolute;left:50%;bottom:-5px;width:9px;height:9px;margin-left:-5px;background:var(--card);border-right:1px solid var(--hair);border-bottom:1px solid var(--hair);transform:rotate(45deg)}
// .rch .tbox.reply{font-weight:500}
// .rch .tg{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:var(--radius-control);font-size:12px;font-weight:600}
// .rch .tg.caution{color:oklch(0.5 0.12 75);background:color-mix(in oklab,oklch(0.8 0.14 85) 25%,var(--card))}
// .rch .tg.route{color:var(--primary);background:var(--tint)}
// .rch .tg.plain{color:var(--ink2);background:var(--muted)}
// @media (max-width:640px){.rch .btile{transform:scale(.85)}}
// @media (prefers-reduced-motion:reduce){.rch *{animation:none!important;transition:none!important}}
// `

// export function Section_10({
//   brand = 'Revvknew Media',
//   data = DEFAULT_DATA,
//   className = '',
// }) {
//   const ref = useRef(null)

//   useEffect(() => {
//     const root = ref.current
//     const $ = (s) => root.querySelector(s)
//     const frozen =
//       !!navigator.webdriver || matchMedia('(prefers-reduced-motion: reduce)').matches
//     const A = frozen ? null : animate
//     let seed = frozen ? 11 : (Math.random() * 1e9) | 0
//     const rnd = () => {
//       seed = (seed + 0x6d2b79f5) | 0
//       let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
//       t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
//       return ((t ^ (t >>> 14)) >>> 0) / 4294967296
//     }
//     const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)

//     const fx = $('.fx'),
//       g = fx.getContext('2d'),
//       dpr = Math.min(devicePixelRatio || 1, 2)
//     let W = root.clientWidth,
//       H = root.clientHeight
//     const size = () => {
//       W = root.clientWidth
//       H = root.clientHeight
//       fx.width = W * dpr
//       fx.height = H * dpr
//       g.setTransform(dpr, 0, 0, dpr, 0, 0)
//     }
//     size()
//     const ro = new ResizeObserver(size)
//     ro.observe(root)

//     /* The beams use the theme's --primary (oklch) → converted to RGB via a 1px canvas.
//        Re-read whenever the .dark class flips on <html>. */
//     const toRGB = (v) => {
//       const c = document.createElement('canvas')
//       c.width = c.height = 1
//       const x = c.getContext('2d', { willReadFrequently: true })
//       x.fillStyle = '#be2878'
//       x.fillStyle = v
//       x.fillRect(0, 0, 1, 1)
//       const d = x.getImageData(0, 0, 1, 1).data
//       return `${d[0]},${d[1]},${d[2]}`
//     }
//     let AC = '190,40,120',
//       COL = `rgb(${AC})`
//     const al = (o) => `rgba(${AC},${o})`
//     const readAC = () => {
//       const v = getComputedStyle(document.documentElement)
//         .getPropertyValue('--primary')
//         .trim()
//       if (v) AC = toRGB(v)
//       COL = `rgb(${AC})`
//       root.style.setProperty('--ac', AC)
//     }
//     readAC()
//     const mo = new MutationObserver(readAC)
//     mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

//     const BY = 482,
//       TOP = 580,
//       BH = 340

//     /* the crowd: people nobody has a reason to email stay faded; farther away = lighter */
//     const crowd = $('.crowd'),
//       P = []
//     crowd.innerHTML = ''
//     const fade = (p) =>
//       `blur(${Math.max(0, (74 - p.t) * 0.045).toFixed(2)}px) contrast(${(0.36 + 0.3 * p.depth).toFixed(2)}) brightness(${(1 / (0.68 + 0.15 * p.depth)).toFixed(2)})`
//     function place(p, anywhere) {
//       p.t = 31 + rnd() * 54
//       p.depth = (p.t - 31) / 54
//       p.w = 146 + (p.t - 31.8) * 2.62
//       p.h = p.w * 1.35
//       p.dir = rnd() < 0.5 ? 1 : -1
//       p.speed = 108 / (12 + rnd() * 26)
//       p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110
//       p.v = 1
//       p.state = 'walk'
//       p.reached = false
//       p.ph = rnd() * 6.283
//       p.f = 1.5 + p.speed * 0.22
//       p.bob = 0
//       p.px = (p.x / 100) * W
//       p.el.className = 'pw'
//       p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(1)}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`
//       p.img.src = PEEPS[(rnd() * PEEPS.length) | 0]
//       p.img.style.filter = fade(p)
//       p.img.style.transform = `scaleX(${p.dir})`
//     }
//     for (let i = 0; i < 42; i++) {
//       const el = document.createElement('div')
//       el.innerHTML =
//         '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>'
//       crowd.appendChild(el)
//       const p = {
//         el,
//         pe: el.firstChild,
//         hp: el.firstChild.firstChild,
//         img: el.querySelector('img'),
//       }
//       place(p, true)
//       P.push(p)
//     }
//     const head = (p) => [p.px, TOP + (BH * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob]

//     /* three reaches can be in the air at once */
//     const S = [0, 1, 2].map(() => {
//       const tip = document.createElement('div')
//       tip.className = 'tip'
//       tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>'
//       root.appendChild(tip)
//       return { tip, box: tip.querySelector('.tbox'), p: null }
//     })
//     const btile = $('.btile'),
//       cbox = $('.cbox'),
//       clab = $('.cbox .lab'),
//       ctxt = $('.cbox .txt')
//     let comp = null
//     const pop = (el, on) => {
//       if (A)
//         A(
//           el,
//           { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] },
//           on ? { type: 'spring', stiffness: 420, damping: 22 } : { duration: 0.2 },
//         )
//       else {
//         el.style.transform = `scale(${on ? 1 : 0})`
//         el.style.opacity = on ? '1' : '0'
//       }
//     }
//     const flip = (s) => {
//       const d = s.d,
//         set = () => {
//           s.box.className = 'tbox reply'
//           s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>“${d.reply}”`
//         }
//       if (A)
//         A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: 'easeIn' }).then(() => {
//           set()
//           A(s.box, { rotateX: [-90, 0] }, { type: 'spring', stiffness: 480, damping: 20 })
//         })
//       else set()
//     }
//     const hop = (p) => {
//       if (A)
//         A(
//           p.hp,
//           { y: [0, -26, 0], scale: [1, 1.06, 1] },
//           { duration: 0.6, ease: [0.3, 0, 0.3, 1] },
//         )
//     }
//     const bump = (k) => {
//       if (A) A(btile, { scale: [1, k, 1] }, { duration: 0.45, ease: [0.3, 0, 0.2, 1] })
//     }
//     const hit = (c) => {
//       if (frozen) return
//       const e = $('.' + c)
//       e.classList.remove('hit')
//       void e.offsetWidth
//       e.classList.add('hit')
//     }

//     let side = 1,
//       di = 0,
//       nextAt = 0.6
//     function pick() {
//       const act = S.filter((s) => s.p).map((s) => s.p.px),
//         cx = W / 2
//       const ok = (p) => {
//         if (p.state !== 'walk' || p.reached || p.t < 47) return false
//         const f = p.px + ((p.dir * p.speed) / 100) * W * 2.4
//         return (
//           p.px > W * 0.13 &&
//           p.px < W * 0.87 &&
//           f > W * 0.1 &&
//           f < W * 0.9 &&
//           Math.abs(p.px - cx) > 120 &&
//           act.every((a) => Math.abs(a - p.px) > 400)
//         )
//       }
//       let c = P.filter(ok)
//       const pref = c.filter((p) => (p.px - cx) * side > 0)
//       if (pref.length) c = pref
//       if (!c.length) return null
//       side = -side
//       return c[(rnd() * c.length) | 0]
//     }
//     function start(now) {
//       const s = S.find((s) => !s.p)
//       if (!s) {
//         nextAt = now + 0.2
//         return
//       }
//       const p = pick()
//       if (!p) {
//         nextAt = now + 0.3
//         return
//       }
//       s.p = p
//       s.d = data[di++ % data.length]
//       s.t0 = now
//       s.st = 0
//       s.ly = 0
//       nextAt = now + 2.4
//       p.state = 'locked'
//       p.el.style.zIndex = 200
//       p.img.style.filter = 'none'
//       p.img.style.transform = `scaleX(${p.dir}) scale(1.07)`
//     }
//     const envelope = (x, y, rot, sc) => {
//       g.save()
//       g.translate(x, y)
//       g.rotate(rot)
//       g.scale(sc, sc)
//       g.globalAlpha = 1
//       g.setLineDash([])
//       g.shadowColor = al(0.55)
//       g.shadowBlur = 16
//       g.fillStyle = '#fff'
//       g.strokeStyle = COL
//       g.lineWidth = 2
//       g.lineJoin = 'round'
//       g.beginPath()
//       g.roundRect(-15, -10.5, 30, 21, 4)
//       g.fill()
//       g.shadowBlur = 0
//       g.stroke()
//       g.beginPath()
//       g.moveTo(-12.5, -7.5)
//       g.lineTo(0, 2.5)
//       g.lineTo(12.5, -7.5)
//       g.stroke()
//       g.restore()
//     }

//     function drawReach(s, a, now, hx, hy) {
//       const p = s.p,
//         P0 = [W / 2, BY],
//         P1 = [(P0[0] + hx) / 2, Math.min(BY, hy) - (26 + Math.abs(hx - P0[0]) * 0.07)]
//       const B = (u) => {
//         const v = 1 - u
//         return [
//           v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
//           v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
//         ]
//       }
//       const seg = (u0, u1, n) => {
//         g.beginPath()
//         for (let i = 0; i <= n; i++) {
//           const q = B(u0 + ((u1 - u0) * i) / n)
//           i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])
//         }
//         g.stroke()
//       }
//       g.strokeStyle = COL
//       g.lineCap = 'round'
//       if (a < 3.75) {
//         /* target ring locks onto the head */
//         const R = p.w * 0.27,
//           k = Math.min(1, a / 0.5),
//           e = 1 - Math.pow(1 - k, 3)
//         g.save()
//         g.translate(hx, hy)
//         g.rotate(now * 1.2)
//         g.globalAlpha = 0.9 * k
//         g.lineWidth = 2
//         g.setLineDash([R * 0.5, R * 0.285])
//         g.beginPath()
//         g.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832)
//         g.stroke()
//         g.restore()
//       }
//       if (a < 6.2) {
//         /* the thread: dashed while aiming, solid while the reply comes back */
//         g.save()
//         g.lineWidth = 1.2
//         if (a < 3.75) {
//           g.globalAlpha = 0.55
//           g.setLineDash([3, 6])
//           g.lineDashOffset = -now * 24
//           seg(0, Math.min(1, a / 0.6), 28)
//         } else {
//           g.globalAlpha = 0.35 * Math.min(1, (6.2 - a) / 0.4)
//           seg(0, 1, 28)
//         }
//         g.restore()
//       }
//       if (a >= 2.9 && a < 3.75) {
//         /* the email is thrown along the arc */
//         const u = ease((a - 2.9) / 0.85)
//         g.save()
//         g.shadowColor = al(0.8)
//         g.shadowBlur = 14
//         for (let i = 0; i < 14; i++) {
//           const u1 = u - (0.46 * i) / 14,
//             u0 = u - (0.46 * (i + 1)) / 14
//           if (u1 <= 0) break
//           const f = 1 - i / 14
//           g.globalAlpha = f * 0.22
//           g.lineWidth = 16 * f
//           seg(Math.max(0, u0), u1, 3)
//           g.globalAlpha = f * 0.95
//           g.lineWidth = 6 * f + 1
//           seg(Math.max(0, u0), u1, 3)
//         }
//         g.restore()
//         const q = B(u),
//           q2 = B(Math.min(1, u + 0.02)),
//           dx = q2[0] - q[0]
//         envelope(
//           q[0],
//           q[1],
//           Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) * (dx >= 0 ? 1 : -1) * 0.6,
//           Math.min(1, (a - 2.9) / 0.15),
//         )
//       }
//       if (a >= 3.75 && a < 4.4) {
//         /* it lands */
//         const k = (a - 3.75) / 0.65,
//           e = 1 - Math.pow(1 - k, 3)
//         g.save()
//         g.globalAlpha = 1 - k
//         g.lineWidth = 2.5
//         g.beginPath()
//         g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.32, 0, 6.2832)
//         g.stroke()
//         g.lineWidth = 2
//         for (let i = 0; i < 10; i++) {
//           const an = (i / 10) * 6.2832 + s.t0,
//             r0 = p.w * 0.3 + e * p.w * 0.22,
//             r1 = r0 + 12 * (1 - k)
//           g.beginPath()
//           g.moveTo(hx + Math.cos(an) * r0, hy + Math.sin(an) * r0)
//           g.lineTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1)
//           g.stroke()
//         }
//         g.restore()
//       }
//       if (a >= 5.3 && a < 6) {
//         /* the reply travels back to the inbox */
//         const u = 1 - ease((a - 5.3) / 0.7)
//         g.save()
//         for (let i = 0; i < 8; i++) {
//           const u0 = u + (0.22 * i) / 8,
//             u1 = u + (0.22 * (i + 1)) / 8
//           if (u0 >= 1) break
//           g.globalAlpha = (1 - i / 8) * 0.7
//           g.lineWidth = 3 * (1 - i / 10)
//           seg(u0, Math.min(1, u1), 3)
//         }
//         const q = B(u)
//         g.globalAlpha = 1
//         g.shadowColor = al(0.8)
//         g.shadowBlur = 12
//         g.fillStyle = COL
//         g.beginPath()
//         g.arc(q[0], q[1], 6, 0, 6.2832)
//         g.fill()
//         g.shadowBlur = 0
//         g.fillStyle = '#fff'
//         g.beginPath()
//         g.arc(q[0], q[1], 2.4, 0, 6.2832)
//         g.fill()
//         g.restore()
//       }
//     }

//     let mx = 0,
//       tmx = 0
//     const onMove = (e) => {
//       tmx = (e.clientX - root.getBoundingClientRect().left) / W - 0.5
//     }
//     addEventListener('pointermove', onMove)
//     function tick(now, dt, draw) {
//       mx += (tmx - mx) * Math.min(1, dt * 4)
//       for (const p of P) {
//         const tv = p.state === 'walk' ? 1 : p.state === 'locked' ? 0.45 : 0
//         p.v += (tv - p.v) * Math.min(1, dt * 5)
//         p.x += p.dir * p.speed * p.v * dt
//         if ((p.x > 111 || p.x < -11) && p.state === 'walk') place(p, false)
//         const s = Math.sin(now * Math.PI * p.f + p.ph)
//         p.bob = -Math.abs(s) * (1.5 + 2.5 * p.depth) * p.v
//         p.px = (p.x / 100) * W - mx * p.depth * W * 0.02
//         if (draw)
//           p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(-p.h / 2 + p.bob).toFixed(1)}px,0) rotate(${(s * 0.7 * p.v).toFixed(2)}deg)`
//       }
//       if (now >= nextAt) start(now)
//       if (draw) g.clearRect(0, 0, W, H)
//       for (const s of S) {
//         if (!s.p) continue
//         const a = now - s.t0,
//           p = s.p,
//           d = s.d
//         if (s.st < 1 && a >= 0.9) {
//           s.st = 1
//           s.box.className = 'tbox'
//           s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`
//           pop(s.box, true)
//         }
//         if (s.st < 2 && a >= 1.8) {
//           s.st = 2
//           comp = { d, t0: now, n: -1 }
//           clab.textContent = d.lab
//           ctxt.textContent = ''
//           pop(cbox, true)
//         }
//         if (s.st < 3 && a >= 2.9) {
//           s.st = 3
//           if (comp && comp.d === d) {
//             pop(cbox, false)
//             comp = null
//           }
//           bump(1.16)
//           hit('p1')
//         } /* first highlight lights up as an email is thrown */
//         if (s.st < 4 && a >= 3.75) {
//           s.st = 4
//           p.state = 'read'
//           p.reached = true
//           p.img.style.filter = `drop-shadow(0 0 14px ${al(0.6)})`
//           hop(p)
//         }
//         if (s.st < 5 && a >= 4.45) {
//           s.st = 5
//           flip(s)
//           hit('p2')
//         } /* second highlight lights up as the reply arrives */
//         if (s.st < 6 && a >= 6) {
//           s.st = 6
//           bump(1.1)
//           p.el.classList.add('done')
//         }
//         if (s.st < 7 && a >= 6.7) {
//           s.st = 7
//           pop(s.box, false)
//           p.state = 'walk'
//           p.el.style.zIndex = p.t | 0
//           p.img.style.transform = `scaleX(${p.dir})`
//           p.img.style.filter = `drop-shadow(0 0 8px ${al(0.45)})`
//         }
//         if (a >= 7.1) {
//           s.p = null
//           continue
//         }
//         if (draw) {
//           const [hx, hy] = head(p)
//           s.hx = hx
//           s.ty = hy - p.h * 0.21 - 14
//           let lift = 0
//           for (const o of S)
//             if (
//               o !== s &&
//               o.p &&
//               o.t0 < s.t0 &&
//               Math.abs(o.hx - hx) < 350 &&
//               Math.abs(o.ty - s.ty) < 46
//             )
//               lift = -46 /* two bubbles never sit on each other */
//           s.ly += (lift - s.ly) * Math.min(1, dt * 8)
//           s.tip.style.transform = `translate(${hx.toFixed(1)}px,${(s.ty + s.ly).toFixed(1)}px)`
//           drawReach(s, a, now, hx, hy)
//         }
//       }
//       if (comp) {
//         const L = comp.d.line,
//           n = Math.ceil(Math.min(1, (now - comp.t0) / 0.8) * L.length)
//         if (n !== comp.n) {
//           comp.n = n
//           ctxt.textContent = L.slice(0, n)
//         }
//       }
//     }

//     let raf = 0
//     if (frozen) {
//       /* screenshots and reduced motion: run until an email is in the air, then hold that frame */
//       let i = 0
//       for (; i < 1500; i++) {
//         tick(i / 60, 1 / 60, false)
//         if (
//           i > 420 &&
//           S.filter((s) => s.p).length > 1 &&
//           S.some((s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4)
//         )
//           break
//       }
//       tick(i / 60, 0, true)
//       $('.p1').classList.add('lit')
//     } else {
//       animate(
//         root.querySelectorAll('h1 .w'),
//         { opacity: [0, 1], y: [28, 0], filter: ['blur(10px)', 'blur(0px)'] },
//         { duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.08) },
//       )
//       animate(
//         root.querySelectorAll('.lead,.ctas'),
//         { opacity: [0, 1], y: [16, 0] },
//         {
//           duration: 0.8,
//           ease: [0.2, 0.7, 0.2, 1],
//           delay: stagger(0.1, { startDelay: 0.35 }),
//         },
//       )
//       animate(
//         btile,
//         { scale: [0, 1] },
//         { type: 'spring', stiffness: 300, damping: 16, delay: 0.6 },
//       )
//       animate(crowd, { opacity: [0, 1] }, { duration: 0.9 })
//       /* frames can come slowly in a busy tab: let the clock catch up so the loop stays in real time */
//       let last = performance.now(),
//         now = 0
//       const loop = (ms) => {
//         const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000))
//         last = ms
//         now += dt
//         tick(now, dt, true)
//         raf = requestAnimationFrame(loop)
//       }
//       loop(last)
//     }

//     return () => {
//       cancelAnimationFrame(raf)
//       ro.disconnect()
//       mo.disconnect()
//       removeEventListener('pointermove', onMove)
//       S.forEach((s) => s.tip.remove())
//       crowd.innerHTML = ''
//     }
//   }, [data])

//   return (
//     <section ref={ref} className={`rch ${className}`}>
//       <style>{CSS}</style>
//       <div className="bg" aria-hidden="true">
//         <i className="b1" />
//         <i className="b2" />
//         <i className="b3" />
//         <i className="b4" />
//         <div className="dome" />
//         <svg className="grain">
//           <filter id="rch-n">
//             <feTurbulence
//               type="fractalNoise"
//               baseFrequency=".8"
//               numOctaves={2}
//               stitchTiles="stitch"
//             />
//             <feColorMatrix type="saturate" values="0" />
//           </filter>
//           <rect width="100%" height="100%" filter="url(#rch-n)" />
//         </svg>
//       </div>

//       <div className="hero">
//         <h1>
//           <span className="ph p1">
//             <span className="w">B2B</span> <span className="w">leads</span>
//           </span>{' '}
//           <span className="w">that</span> <span className="w">turn</span>{' '}
//           <span className="w">into</span>{' '}
//           <span className="ph p2">
//             <span className="acc">
//               <span className="w">booked</span> <span className="w">meetings.</span>
//             </span>
//           </span>
//         </h1>
//         <p className="lead">
//           {brand} is a B2B demand generation agency. We combine email marketing, digital
//           campaigns.
//         </p>
//         <div className="ctas">
//           <a className="btn pri" href="#contact">
//             Book a free strategy call
//           </a>
//           <a className="btn" href="#services">
//             Explore our services
//           </a>
//         </div>
//       </div>
//       <div className="crowd" aria-hidden="true" />
//       <canvas className="fx" aria-hidden="true" />
//       <div className="beacon" aria-hidden="true">
//         <div className="btile">
//           <img src={MARK} alt="" />
//         </div>
//       </div>
//       <div className="compose" aria-hidden="true">
//         <div className="cen">
//           <div className="cbox">
//             <span className="lab" />
//             <span className="txt" />
//             <i className="caret" />
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
