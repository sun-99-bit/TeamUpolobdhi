
import Link from "next/link"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full border-t bg-background py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-primary">Upolobdhi</h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            Discovering solutions, building future tech, and innovating across boundaries.
          </p>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
          <nav className="flex flex-col gap-2">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link>
            <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
            <Link href="/team" className="text-sm text-muted-foreground hover:text-primary transition-colors">Team</Link>
            <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
          </nav>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wider">Socials</h4>
          <div className="flex gap-4">
            <Link href="#" className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-all">
              <Github className="h-5 w-5" />
            </Link>
            <Link href="#" className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-all">
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link href="#" className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-all">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="#" className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-all">
              <Mail className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
        <p>© 2026 Upolobdhi. All rights reserved.</p>
      </div>
    </footer>
  )
}
