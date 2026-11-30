import { CONTACT_INFO } from '../components/ContactButtons';

const contactOptions = [
  { eyebrow: 'Call us', title: 'A real conversation.', detail: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone}`, action: 'Call our team', icon: '↗' },
  { eyebrow: 'WhatsApp', title: 'Ask us anything.', detail: 'Usually the quickest way to reach us.', href: `https://wa.me/${CONTACT_INFO.whatsapp}`, action: 'Start a chat', icon: '↗' },
  { eyebrow: 'Email', title: 'Write when it suits you.', detail: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}`, action: 'Send an email', icon: '↗' },
];

export default function Contact() {
  return (
    <section className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:py-16 lg:px-8">
      <div className="grid gap-10 border-b border-[#e6ddcd] pb-10 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:pb-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">We’re local and ready to help</p>
          <h1 className="mt-4 max-w-2xl text-5xl leading-[1.08] text-[#292720] sm:text-6xl">Let’s find the right water for your home.</h1>
        </div>
        <p className="max-w-md text-sm leading-7 text-[#656057] sm:text-base">Questions about a model, installation, or service? Get in touch with Ponsri Enterprises in Rajapalayam.</p>
      </div>

      <div className="grid gap-4 py-8 md:grid-cols-3 md:py-12">
        {contactOptions.map((option, index) => (
          <article key={option.eyebrow} className={`flex min-h-[260px] flex-col rounded-3xl p-7 sm:p-8 ${index === 0 ? 'bg-[#b57b35] text-white' : 'border border-[#e6ddcd] bg-white text-[#292720]'}`}>
            <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${index === 0 ? 'text-white/65' : 'text-[#81786c]'}`}>{option.eyebrow}</p>
            <h2 className={`mt-5 text-3xl ${index === 0 ? 'text-white' : 'text-[#292720]'}`}>{option.title}</h2>
            <p className={`mt-3 break-words text-sm leading-6 ${index === 0 ? 'text-white/75' : 'text-[#656057]'}`}>{option.detail}</p>
            <a href={option.href} className={`mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold ${index === 0 ? 'text-white' : 'text-[#b57b35]'}`}>
              {option.action} <span aria-hidden="true">{option.icon}</span>
            </a>
          </article>
        ))}
      </div>

      <div className="flex flex-col gap-3 border-t border-[#e6ddcd] pt-6 text-sm text-[#81786c] sm:flex-row sm:items-center sm:justify-between">
        <p>Serving Rajapalayam and surrounding areas.</p>
        <p>We look forward to hearing from you.</p>
      </div>
    </section>
  );
}
