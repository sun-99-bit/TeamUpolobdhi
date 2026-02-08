
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Code, Layout, Rocket, Zap, Globe, Cpu } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 md:pt-32 pb-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.15),transparent_50%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,hsl(var(--secondary)/0.15),transparent_50%)]" />
        
        <div className="container mx-auto px-4 text-center space-y-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto">
            Upolobdhi – <span className="text-primary">Discover.</span> Build. Innovate.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A diverse collective of engineers and designers dedicated to building robust digital experiences and solving complex problems through technology.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/team">
              <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/20">View Team</Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="rounded-full px-8">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-2xl transition-all duration-300 hover:scale-105">
            <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-6">
              <Globe className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Collaboration</h3>
            <p className="text-muted-foreground">
              We believe in the power of shared knowledge. Our team works seamlessly across disciplines to deliver integrated solutions.
            </p>
          </div>
          <div className="glass-card p-8 rounded-2xl transition-all duration-300 hover:scale-105">
            <div className="h-12 w-12 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary mb-6">
              <Cpu className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Innovation</h3>
            <p className="text-muted-foreground">
              Pushing boundaries is in our DNA. We leverage the latest technologies in AI, Web, and Design to create future-proof apps.
            </p>
          </div>
          <div className="glass-card p-8 rounded-2xl transition-all duration-300 hover:scale-105">
            <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent-foreground mb-6">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Problem Solving</h3>
            <p className="text-muted-foreground">
              Challenges are opportunities. We approach every hurdle with a data-driven mindset and creative flair.
            </p>
          </div>
        </div>
      </section>

      {/* Stats/Social Proof */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-12 md:gap-24 text-center">
          <div>
            <div className="text-4xl font-bold text-primary">50+</div>
            <div className="text-sm text-muted-foreground font-medium uppercase mt-2">Projects Completed</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary">4</div>
            <div className="text-sm text-muted-foreground font-medium uppercase mt-2">Specialized Members</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary">99%</div>
            <div className="text-sm text-muted-foreground font-medium uppercase mt-2">Client Satisfaction</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary">24/7</div>
            <div className="text-sm text-muted-foreground font-medium uppercase mt-2">Dedicated Support</div>
          </div>
        </div>
      </section>
    </div>
  )
}
