
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const team = [
  {
    name: "Aaryan Gupta",
    role: "Team Lead & Full Stack",
    bio: "Visionary leader with a passion for scalable architectures. 5+ years of experience in React and Node.js.",
    image: PlaceHolderImages[0].imageUrl,
    hint: PlaceHolderImages[0].imageHint,
    links: { github: "#", linkedin: "#", mail: "aaryan@example.com" }
  },
  {
    name: "Sarah J. Miller",
    role: "ML Engineer",
    bio: "AI researcher focusing on computer vision and neural networks. Making machines smarter every day.",
    image: PlaceHolderImages[1].imageUrl,
    hint: PlaceHolderImages[1].imageHint,
    links: { github: "#", linkedin: "#", mail: "sarah@example.com" }
  },
  {
    name: "Leo Richardson",
    role: "UI/UX Designer",
    bio: "Crafting beautiful, accessible, and intuitive user experiences. Design is not just how it looks, but how it works.",
    image: PlaceHolderImages[2].imageUrl,
    hint: PlaceHolderImages[2].imageHint,
    links: { github: "#", linkedin: "#", mail: "leo@example.com" }
  },
  {
    name: "Maya Chen",
    role: "Frontend Developer",
    bio: "Next.js and TypeScript enthusiast. Dedicated to building high-performance, responsive web applications.",
    image: PlaceHolderImages[3].imageUrl,
    hint: PlaceHolderImages[3].imageHint,
    links: { github: "#", linkedin: "#", mail: "maya@example.com" }
  }
]

export default function About() {
  return (
    <div className="container mx-auto px-4 py-20 space-y-16 animate-fade-in">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold">About Upolobdhi</h1>
        <p className="text-xl text-muted-foreground">
          We are a cohesive team of tech enthusiasts from diverse backgrounds, 
          united by a single goal: creating meaningful impact through digital innovation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((member) => (
          <Card key={member.name} className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 border-muted">
            <CardHeader className="flex items-center justify-center pt-8">
              <Avatar className="h-32 w-32 border-4 border-primary/20 group-hover:border-primary transition-colors duration-300">
                <AvatarImage src={member.image} alt={member.name} data-ai-hint={member.hint} />
                <AvatarFallback className="bg-muted text-xl">{member.name[0]}</AvatarFallback>
              </Avatar>
            </CardHeader>
            <CardContent className="text-center space-y-4 pb-8">
              <div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-sm font-medium text-primary">{member.role}</p>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {member.bio}
              </p>
              <div className="flex justify-center gap-4 pt-2">
                <Link href={member.links.github} className="text-muted-foreground hover:text-primary transition-colors">
                  <Github className="h-5 w-5" />
                </Link>
                <Link href={member.links.linkedin} className="text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="h-5 w-5" />
                </Link>
                <Link href={`mailto:${member.links.mail}`} className="text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-5 w-5" />
                </Link>
              </div>
            </CardContent>
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Card>
        ))}
      </div>
    </div>
  )
}
