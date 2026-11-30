import { useState } from 'react';
import { Link } from 'react-router-dom';

const reviews = [
  { name: 'Arun Kumar', rating: 5, text: 'Excellent service and water quality is top notch.' },
  { name: 'Priya S.', rating: 4, text: 'The installation was quick. The machine works perfectly for our borewell water.' },
  { name: 'Rajesh R.', rating: 5, text: 'Best RO dealer in Rajapalayam. Very professional support.' },
  { name: 'Karthikeya M.', rating: 4.5, text: 'The team understood our needs, recommended a suitable purifier, and completed the installation neatly.' },
  { name: 'Anitha Shree', rating: 5, text: 'The purifier is easy to use, and the team clearly explained the installation and care.' },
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
      <section className="relative overflow-hidden bg-[#f6f1e8] text-[#292720]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[590px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:px-8 lg:py-14">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#a56d2c]">
              <span className="h-px w-9 bg-[#b57b35]" />
              Ponsri · Rajapalayam
            </p>
            <h1 className="text-balance text-5xl leading-[1.02] text-[#292720] sm:text-6xl lg:text-7xl">
              Pure water.<br />
              <span className="font-serif italic text-[#a56d2c]">Clear choice.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-[#656057] sm:text-lg sm:leading-8">
              A better everyday starts with water you can trust. Explore our purifiers and get straightforward help from a local team.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/models" className="inline-flex items-center gap-3 rounded-full bg-[#302b23] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#51412d]">
                Discover our models <span aria-hidden="true">→</span>
              </Link>
              <Link to="/contact" className="px-3 py-3 text-sm font-semibold text-[#5f5a51] transition-colors hover:text-[#292720]">
                Talk with our team
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-3 border-t border-[#d9cdb9] pt-5 text-xs tracking-wide text-[#656057]">
              <span className="h-2 w-2 rounded-full bg-[#b57b35]" />
              Local service · Personal guidance · Ongoing care
            </div>
          </div>

          <div className="relative mx-auto flex h-[310px] w-full max-w-[500px] items-center justify-center overflow-hidden rounded-[2rem] border border-[#e6ddcd] bg-[#f6f1e8] shadow-[0_24px_70px_rgba(41,37,31,0.10)] sm:h-[390px] lg:h-[450px]">
            <svg viewBox="0 0 500 450" role="img" aria-label="A water purifier in a bright, modern kitchen" className="h-full w-full">
              <rect width="500" height="450" fill="#f6f1e8" />
              <path d="M0 0h500v450H0z" fill="#f6f1e8" />
              <rect x="44" y="46" width="172" height="178" rx="86" fill="#f0e8dc" />
              <path d="M72 130a58 58 0 0 1 116 0v67H72z" fill="#fcf8f0" />
              <path d="M130 72v125M72 135h116" stroke="#d9cdb9" strokeWidth="5" />
              <path d="M0 324h500v126H0z" fill="#f0e8dc" />
              <path d="M0 323h500" stroke="#d9cdb9" strokeWidth="4" />
              <path d="M34 347h432v103H34z" fill="#e6ddcd" />
              <path d="M250 347v103M35 365h431" stroke="#d9cdb9" strokeWidth="3" />
              <rect x="195" y="128" width="166" height="194" rx="25" fill="#fcf8f0" stroke="#d9cdb9" strokeWidth="4" />
              <path d="M219 154h118a13 13 0 0 1 13 13v100a13 13 0 0 1-13 13H219a13 13 0 0 1-13-13V167a13 13 0 0 1 13-13Z" fill="#f6f1e8" />
              <rect x="230" y="175" width="90" height="58" rx="12" fill="#f0e8dc" />
              <path d="M245 190h60M245 205h42M245 220h51" stroke="#b57b35" strokeLinecap="round" strokeWidth="5" />
              <circle cx="278" cy="251" r="7" fill="#a56d2c" />
              <path d="M361 181h26v12h-26M387 193v45h-26" fill="none" stroke="#8a5827" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7" />
              <path d="M363 239h20" stroke="#8a5827" strokeLinecap="round" strokeWidth="7" />
              <rect x="411" y="288" width="34" height="35" rx="4" fill="#fcf8f0" stroke="#d9cdb9" strokeWidth="3" />
              <path d="M416 295h24v20h-24z" fill="#f0e8dc" />
              <path d="M425 255v32" stroke="#8a5827" strokeLinecap="round" strokeWidth="5" />
              <circle cx="426" cy="249" r="8" fill="#d9cdb9" />
              <path d="M45 323c7-23 13-37 25-43 4 18 2 31-5 43M57 323c16-15 24-19 38-18-8 12-18 18-33 20M427 323c-5-21-3-34 7-45 8 15 9 29 3 45M435 323c13-13 24-16 37-12-8 11-19 16-36 15" fill="#b29162" />
              <path d="M48 323h54M418 323h54" stroke="#a56d2c" strokeLinecap="round" strokeWidth="5" />
            </svg>
            <span className="absolute left-5 top-5 rounded-full border border-[#e6ddcd] bg-[#fcf8f0]/95 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#51412d]">Thoughtful water care</span>
            <span className="absolute bottom-5 left-5 rounded-full bg-[#fcf8f0]/95 px-4 py-2 text-xs font-semibold text-[#292720] sm:text-sm">Made for everyday living</span>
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

      <section className="bg-[#f6f1e8] px-5 py-16 sm:px-8 sm:py-20" aria-label="Customer testimonials">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a56d2c]">Customer feedback</p>
            <h2 className="mt-3 text-4xl text-[#292720] sm:text-5xl">What people are saying.</h2>
            <p className="mt-3 text-sm text-[#656057]">A few notes from our customers in Rajapalayam.</p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl" aria-live="polite">
            <div className="flex items-center justify-center gap-3 sm:gap-8">
              <button type="button" onClick={() => shiftReview(-1)} aria-label="Previous customer review" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d9cdb9] bg-[#fcf8f0] text-lg text-[#51412d] transition-colors hover:border-[#b57b35] hover:text-[#8a5827]">←</button>
              <div className="flex items-center justify-center gap-3 sm:gap-7" aria-label="Choose a customer review">
                {[-1, 0, 1].map((offset) => {
                  const index = (activeReview + offset + reviews.length) % reviews.length;
                  const item = reviews[index];
                  const initials = item.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase();
                  const isActive = offset === 0;
                  return (
                    <button
                      key={`${offset}-${item.name}`}
                      type="button"
                      onClick={() => setActiveReview(index)}
                      aria-label={`Show review from ${item.name}`}
                      aria-pressed={isActive}
                      className={`flex shrink-0 items-center justify-center rounded-full font-semibold transition-all ${isActive ? 'h-20 w-20 border-4 border-[#b57b35] bg-[#302b23] text-2xl text-white shadow-lg sm:h-24 sm:w-24' : 'h-12 w-12 border border-[#e6ddcd] bg-[#e7e1d7] text-sm text-[#81786c] sm:h-14 sm:w-14'}`}
                    >
                      {initials}
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => shiftReview(1)} aria-label="Next customer review" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d9cdb9] bg-[#fcf8f0] text-lg text-[#51412d] transition-colors hover:border-[#b57b35] hover:text-[#8a5827]">→</button>
            </div>

            <div className="mx-auto mt-8 max-w-2xl text-center">
              <div role="img" className="flex items-center justify-center gap-1 text-xl text-[#c48a43]" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, index) => {
                  const ratingForStar = review.rating - index;
                  return (
                    <span key={index} aria-hidden="true" className="relative inline-block text-[#d9cdb9]">
                      ★
                      {ratingForStar >= 1 ? (
                        <span className="absolute inset-0 text-[#c48a43]">★</span>
                      ) : ratingForStar >= 0.5 ? (
                        <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden text-[#c48a43]">★</span>
                      ) : null}
                    </span>
                  );
                })}
              </div>
              <blockquote className="mt-5 text-lg italic leading-8 text-[#51412d] sm:text-2xl sm:leading-9">
                “{review.text}”
              </blockquote>
              <p className="mt-5 text-sm font-bold text-[#292720]">{review.name}</p>
              <p className="mt-1 text-xs text-[#81786c]">Ponsri customer</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
