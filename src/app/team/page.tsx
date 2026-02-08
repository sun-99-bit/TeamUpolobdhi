
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const teamDetailed = [
  {
    name: "Aaryan Gupta",
    role: "Team Lead",
    skills: ["Leadership", "React", "Node.js", "System Design"],
    image: PlaceHolderImages[0].imageUrl,
    hint: PlaceHolderImages[0].imageHint,
    desc: "Aaryan oversees the entire project lifecycle, ensuring technical excellence and strategic alignment."
  },
  {
    name: "Sarah J. Miller",
    role: "ML Engineer",
    skills: ["Python", "PyTorch", "Data Science", "Computer Vision"],
    image: PlaceHolderImages[1].imageUrl,
    hint: PlaceHolderImages[1].imageHint,
    desc: "Sarah implements core intelligent features, specializing in making applications smart and predictive."
  },
  {
    name: "Leo Richardson",
    role: "Lead Designer",
    skills: ["UI/UX", "Figma", "Tailwind", "Animation"],
    image: PlaceHolderImages[2].imageUrl,
    hint: PlaceHolderImages[2].imageHint,
    desc: "Leo is the creative force behind our aesthetics, focusing on accessibility and immersive interfaces."
  },
  {
    name: "Maya Chen",
    role: "Frontend Architect",
    skills: ["Next.js", "TypeScript", "Performance", "Web Vitals"],
    image: PlaceHolderImages[3].imageUrl,
    hint: PlaceHolderImages[3].imageHint,
    desc: "Maya transforms complex designs into lightning-fast, pixel-perfect web experiences."
  }
]

export default function Team() {
  return (
    <div className="container mx-auto px-4 py-20 space-y-12 animate-fade-in">
      <div className="space-y-4 max-w-2xl">
        <h1 className="text-4xl font-bold">Meet the Talent</h1>
        <p className="text-xl text-muted-foreground">
          A dedicated crew of experts working at the intersection of design and engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {teamDetailed.map((member, index) => (
          <div 
            key={member.name}
            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center glass-card p-8 rounded-3xl group`}
          >
            <div className="relative w-full lg:w-1/3 aspect-square overflow-hidden rounded-2xl">
              <Image 
                src={member.image} 
                alt={member.name} 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={member.hint}
              />
            </div>
            <div className="w-full lg:w-2/3 space-y-6">
              <div className="space-y-2">
                <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">{member.role}</Badge>
                <h2 className="text-3xl font-bold">{member.name}</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                {member.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {member.skills.map(skill => (
                  <Badge key={skill} variant="secondary" className="px-3 py-1 bg-secondary/10 hover:bg-secondary/20 text-secondary-foreground transition-colors">
                    {skill}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-4 pt-4">
                <Button variant="outline" size="icon" className="rounded-full">
                  <Github className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Linkedin className="h-5 w-5" />
                </Button>
                <Button variant="ghost" className="gap-2 group/btn">
                  View Projects <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
