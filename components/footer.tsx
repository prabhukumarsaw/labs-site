import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t py-12 bg-muted/40 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 tracking-tighter">
              Nova<span className="text-blue-500">Soft</span>
            </h3>
            <p className="text-muted-foreground text-sm">
              Empowering your digital future with advanced software products and state-of-the-art solutions.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/products/enterprise-crm" className="hover:text-foreground transition-colors">Enterprise CRM</Link>
              </li>
              <li>
                <Link href="/products/cloud-analytics" className="hover:text-foreground transition-colors">Cloud Analytics</Link>
              </li>
              <li>
                <Link href="/products/ai-platform" className="hover:text-foreground transition-colors">AI Platform</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-foreground transition-colors">Sitemap</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} NovaSoft. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
