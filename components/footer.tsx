import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[#f2e9e1] dark:bg-slate-950 text-slate-800 dark:text-slate-200 py-24 lg:py-40 border-t border-black/5 dark:border-white/5">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-24">
          <div className="lg:col-span-2">
            <h2 className="text-8xl lg:text-[12rem] font-serif italic tracking-tighter leading-none mb-12 opacity-80">
              Nova<span className="opacity-10">skai</span>
            </h2>
            <p className="text-lg font-light max-w-sm leading-relaxed opacity-60">
              A flagship development of high-tier digital infrastructure, designed for the long term.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-10 opacity-40">The Collection</h4>
            <ul className="space-y-4">
              {["Archive", "Current Works", "Methodology", "Philosophy"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-xs font-bold uppercase tracking-[0.3em] hover:opacity-100 opacity-60 transition-opacity">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-10 opacity-40">Inquiries</h4>
            <ul className="space-y-4">
              {["Contact Us", "Private View", "Invest", "Career"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-xs font-bold uppercase tracking-[0.3em] hover:opacity-100 opacity-60 transition-opacity">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-black/10 dark:border-white/10 pt-10 gap-8">
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">© {new Date().getFullYear()} Novaskai</span>
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">Developed by ENDOVER</span>
          </div>
          
          <div className="flex gap-10">
            {["Instagram", "LinkedIn", "Vimeo"].map((social) => (
              <Link key={social} href="#" className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40 hover:opacity-100 transition-opacity">
                {social}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
