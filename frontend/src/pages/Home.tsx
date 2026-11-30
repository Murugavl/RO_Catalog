import { useState } from 'react';
import { Link } from 'react-router-dom';

const reviews = [
  { name: 'Arun Kumar', rating: 5, text: 'Excellent service and water quality is top notch.' },
  { name: 'Priya S.', rating: 4, text: 'The installation was quick. The machine works perfectly for our borewell water.' },
  { name: 'Rajesh R.', rating: 5, text: 'Best RO dealer in Rajapalayam. Very professional support.' },
];

const services = [
  { index: '01', title: 'Find your match', text: 'Get clear guidance based on your home, your water source, and what matters to you.' },
  { index: '02', title: 'Installed with care', text: 'Our local team makes setup straightforward and helps you get started with confidence.' },
  { index: '03', title: 'Support that stays', text: 'A familiar local point of contact for servicing and questions after installation.' },
];

export default function Home() {
  const [activeReview, setActiveReview] = useState(0);
  const review = reviews[activeReview];

  const shiftReview = (step: number) => {
    setActiveReview((index) => (index + step + reviews.length) % reviews.length);
  };

  return (
    <div className="overflow-hidden">
      <section className="relative overflow-hidden bg-[#e8f2ef] text-[#183f48]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[590px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:px-8 lg:py-14">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#397d78]">
              <span className="h-px w-9 bg-[#58a69c]" />
              Ponsri · Rajapalayam
            </p>
            <h1 className="text-balance text-5xl leading-[1.02] text-[#183f48] sm:text-6xl lg:text-7xl">
              Pure water.<br />
              <span className="font-serif italic text-[#337f79]">Clear choice.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-[#526b6b] sm:text-lg sm:leading-8">
              A better everyday starts with water you can trust. Explore our purifiers and get straightforward help from a local team.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/models" className="inline-flex items-center gap-3 rounded-full bg-[#206a70] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#17565d]">
                Discover our models <span aria-hidden="true">→</span>
              </Link>
              <Link to="/contact" className="px-3 py-3 text-sm font-semibold text-[#47666a] transition-colors hover:text-[#183f48]">
                Talk with our team
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-3 border-t border-[#183f48]/15 pt-5 text-xs tracking-wide text-[#526b6b]">
              <span className="h-2 w-2 rounded-full bg-[#58a69c]" />
              Local service · Personal guidance · Ongoing care
            </div>
          </div>

          <div className="relative mx-auto h-[310px] w-full max-w-[500px] overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_24px_70px_rgba(27,76,82,0.18)] sm:h-[390px] lg:h-[450px]">
            <img src="/hero-water-bg.jpg" alt="Clear water flowing through a fresh, green setting" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#123c4a]/55 via-transparent to-[#123c4a]/10" />
            <span className="absolute left-5 top-5 rounded-full border border-white/45 bg-white/75 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#183f48]">Water, made clear</span>
            <span className="absolute bottom-5 left-5 text-xs font-semibold tracking-wide text-white sm:text-sm">Everyday water care · Rajapalayam</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a56d2c]">Water care, made personal</p>
            <h2 className="mt-4 max-w-md text-4xl leading-tight text-[#292720] sm:text-5xl">Not just a purifier. A better routine.</h2>
          </div>
          <div>
            <p className="max-w-2xl text-base leading-7 text-[#656057] sm:text-lg sm:leading-8">
              Choosing a water purifier shouldn’t feel complicated. We bring together trusted systems, careful installation, and people you can reach when you need help.
            </p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#b57b35] transition-colors hover:text-[#8a5827]">
              Get personal guidance <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="mt-12 grid gap-3 border-t border-[#e6ddcd] pt-6 md:grid-cols-3 md:gap-6">
          {services.map((service) => (
            <article key={service.index} className="group rounded-2xl px-4 py-5 transition-colors hover:bg-[#f0e8dc] sm:px-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.16em] text-[#c48a43]">{service.index}</span>
                <span className="text-xl text-[#b29162] transition-transform group-hover:translate-x-1">↗</span>
              </div>
              <h3 className="mt-7 text-2xl text-[#292720]">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#656057]">{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f0e8dc]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.65fr_1.35fr] lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a56d2c]">A good place to start</p>
            <h2 className="mt-3 text-4xl leading-tight text-[#292720] sm:text-5xl">See what suits you.</h2>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-sm leading-6 text-[#656057] sm:text-base">Browse the collection, compare specifications, and find a model that fits your home.</p>
            <Link to="/models" className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-[#302b23] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#51412d] sm:self-auto">
              View the collection <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#fcf8f0] px-5 py-16 sm:px-8 sm:py-20" aria-label="Customer testimonials">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a56d2c]">Customer feedback</p>
              <h2 className="mt-3 text-4xl text-[#292720] sm:text-5xl">Good words, from good people.</h2>
            </div>
            <p className="text-sm text-[#656057]">A few notes from our customers in Rajapalayam.</p>
          </div>

          <div>
            <div className="relative mx-auto flex aspect-square w-full max-w-[28rem] flex-col items-center justify-center rounded-full border border-[#dfd0b8] bg-[#f0e8dc] px-7 text-center shadow-[inset_0_0_0_10px_rgba(252,248,240,0.65),0_18px_48px_rgba(41,37,31,0.08)] sm:px-12" aria-live="polite">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#81786c]">
                Customer note · {String(activeReview + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}
              </p>
              <div role="img" className="mt-3 flex items-center gap-1 text-[#a56d2c]" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }, (_, index) => <span key={index} aria-hidden="true">★</span>)}
              </div>
              <blockquote className="mt-4 max-w-[19rem] font-serif text-lg leading-snug text-[#292720] sm:text-2xl">
                “{review.text}”
              </blockquote>
              <div className="mt-4">
                <div>
                  <p className="text-sm font-bold text-[#292720]">{review.name}</p>
                  <p className="mt-1 text-xs text-[#656057]">Ponsri customer</p>
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-center gap-4">
              <button type="button" onClick={() => shiftReview(-1)} aria-label="Previous customer review" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9cdb9] text-lg text-[#51412d] transition-colors hover:border-[#b57b35] hover:text-[#8a5827]">←</button>
              <div className="flex items-center gap-2" aria-label="Choose a customer review">
                {reviews.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveReview(index)}
                    aria-label={`Show review from ${item.name}`}
                    aria-pressed={activeReview === index}
                    className={`h-2 rounded-full transition-all ${activeReview === index ? 'w-8 bg-[#b57b35]' : 'w-2 bg-[#81786c]/40 hover:bg-[#81786c]/70'}`}
                  />
                ))}
              </div>
              <button type="button" onClick={() => shiftReview(1)} aria-label="Next customer review" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9cdb9] text-lg text-[#51412d] transition-colors hover:border-[#b57b35] hover:text-[#8a5827]">→</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
