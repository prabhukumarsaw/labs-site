import Link from "next/link"
import { ModeToggle } from "./mode-toggle"
import { Button } from "./ui/button"
import { signIn, signOut, auth } from "@/lib/auth"
import { LayoutDashboard, LogOut, Package, BookOpen, Info, Phone } from "lucide-react"

export async function Navbar() {
  const session = await auth()

  return (
    <header className="fixed top-0 w-full z-50 bg-background/50 backdrop-blur-xl border-b border-white/5 transition-all duration-500 hover:bg-background/80">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-[0.2em] uppercase hover:opacity-70 transition-opacity">
          Nova<span className="text-blue-500">Soft</span>
        </Link>
        
        <div className="flex items-center gap-12">
          <nav className="hidden lg:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
            <Link href="/products" className="hover:text-foreground transition-colors">Products</Link>
            <Link href="/blog" className="hover:text-foreground transition-colors">Insights</Link>
            <Link href="/about" className="hover:text-foreground transition-colors">Philosophy</Link>
          </nav>

          <div className="flex items-center gap-6">
            <div className="h-4 w-px bg-white/10 hidden md:block" />
            <ModeToggle />
            
            {session ? (
              <div className="flex items-center gap-4">
                 {session.user?.image ? (
                   <img src={session.user.image} alt={session.user.name || ""} className="w-7 h-7 rounded-full opacity-80" />
                 ) : (
                   <div className="w-7 h-7 rounded-full bg-blue-600/20 text-[10px] flex items-center justify-center font-bold">
                      {session.user?.name?.charAt(0) || "U"}
                   </div>
                 )}
                <form
                  action={async () => {
                    "use server"
                    await signOut()
                  }}
                >
                  <Button variant="ghost" size="sm" className="text-[10px] uppercase tracking-widest h-8 px-4 opacity-70 hover:opacity-100">
                    Sign Out
                  </Button>
                </form>
              </div>
            ) : (
              <Button variant="default" size="sm" className="bg-white text-black hover:bg-white/90 text-[10px] font-bold uppercase tracking-widest rounded-none h-10 px-6 transition-all" asChild>
                <Link href="/contact">Book a Meeting</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
