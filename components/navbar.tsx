import Link from "next/link"
import { ModeToggle } from "./mode-toggle"
import { Button } from "./ui/button"
import { auth } from "@/lib/auth"
import { MessageSquare, Menu } from "lucide-react"

export async function Navbar() {
  const session = await auth()

  return (
    <header className="fixed top-0 w-full z-[100] transition-all duration-700">
      <div className="container mx-auto px-6 lg:px-10 h-24 flex items-center justify-between">
        
        {/* Left Side: Contact Us */}
        <div className="flex items-center gap-2">
          <Link href="/contact" className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-4 hover:opacity-60 transition-opacity">
            <div className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center bg-background/50 backdrop-blur-sm">
              <MessageSquare className="w-3.5 h-3.5" />
            </div>
            <span className="hidden md:inline">Contact Us</span>
          </Link>
        </div>

        {/* Center: Logo Box (Dipping down like the reference) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0">
          <Link href="/" className="block">
            <div className="bg-[#f2e9e1] dark:bg-slate-900 px-12 py-8 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-x border-b border-black/5 dark:border-white/5 rounded-b-[2rem]">
              <h1 className="text-4xl lg:text-5xl font-serif italic tracking-tighter leading-none text-slate-800 dark:text-white">
                Nova<span className="opacity-10">skai</span>
              </h1>
            </div>
          </Link>
        </div>

        {/* Right Side: Menu */}
        <div className="flex items-center gap-6">
          <div className="hidden md:block">
            <ModeToggle />
          </div>
          <button className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:opacity-60 transition-opacity group">
            <span className="hidden md:inline">Menu</span>
            <div className="w-10 h-10 border border-black/10 dark:border-white/10 flex flex-col items-center justify-center gap-1.5 bg-background/50 backdrop-blur-sm group-hover:bg-slate-900 group-hover:text-white transition-all">
               <div className="w-5 h-[1px] bg-current" />
               <div className="w-5 h-[1px] bg-current" />
            </div>
          </button>
        </div>

      </div>
    </header>
  )
}
