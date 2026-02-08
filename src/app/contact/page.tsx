
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function Contact() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Message Sent!",
        description: "We've received your inquiry and will get back to you shortly.",
      })
    }, 1500)
  }

  return (
    <div className="container mx-auto px-4 py-20 space-y-16 animate-fade-in">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold">Get In Touch</h1>
        <p className="text-xl text-muted-foreground">
          Have a project in mind or just want to say hi? We're all ears.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="glass-card p-8 rounded-3xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="John Doe" required className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" required className="bg-background/50" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px] bg-background/50" required />
            </div>
            <Button type="submit" className="w-full gap-2 text-lg h-12" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
              <Send className="h-5 w-5" />
            </Button>
          </form>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-muted bg-primary/5 hover:bg-primary/10 transition-colors">
            <CardHeader>
              <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-2">
                <Mail className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Email Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">hello@upolobdhi.tech</p>
              <p className="text-muted-foreground text-sm">support@upolobdhi.tech</p>
            </CardContent>
          </Card>

          <Card className="border-muted bg-secondary/5 hover:bg-secondary/10 transition-colors">
            <CardHeader>
              <div className="h-10 w-10 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary mb-2">
                <Phone className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Call Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">+1 (555) 000-0000</p>
              <p className="text-muted-foreground text-sm">Mon-Fri, 9am - 6pm</p>
            </CardContent>
          </Card>

          <Card className="border-muted bg-accent/5 hover:bg-accent/10 transition-colors">
            <CardHeader>
              <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent-foreground mb-2">
                <MapPin className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Office</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">123 Innovation Drive</p>
              <p className="text-muted-foreground text-sm">Tech Valley, CA 94000</p>
            </CardContent>
          </Card>

          <Card className="border-muted bg-muted hover:bg-muted/80 transition-colors">
            <CardHeader>
              <div className="h-10 w-10 rounded-lg bg-foreground/10 flex items-center justify-center text-foreground mb-2">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Support</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">Help Center Access</p>
              <p className="text-muted-foreground text-sm">Documentation</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
