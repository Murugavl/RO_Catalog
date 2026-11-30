
export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#e6ddcd] bg-[#f6f1e8]">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#292720]">Ponsri Enterprises</p>
          <p className="mt-1 text-xs text-[#81786c]">Clean water, thoughtfully delivered.</p>
        </div>
        <p className="text-xs text-[#81786c]">&copy; {new Date().getFullYear()} Ponsri Enterprises</p>
        <div className="flex flex-col items-center gap-2 text-sm sm:items-end">
          <a href="https://www.instagram.com/ponsri_enterprises/" target="_blank" rel="noopener noreferrer" className="text-[#5f5a51] transition-colors hover:text-[#b57b35]">
            Instagram <span aria-hidden="true">↗</span>
          </a>
          <a href="tel:+919597794387" className="text-[#5f5a51] transition-colors hover:text-[#b57b35]">
              +91 95977 94387
            </a>
          <a href="mailto:ponsrienterprises@gmail.com" className="text-[#5f5a51] transition-colors hover:text-[#b57b35]">
              ponsrienterprises@gmail.com
            </a>
        </div>
      </div>
    </footer>
  );
}
