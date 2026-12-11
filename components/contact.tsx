"use client"

import type React from "react"
import emailjs from "@emailjs/browser"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { profile } from "@/content/profile"

export function Contact() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    emailjs
      .send(
        "service_hsrceo2",     // from EmailJS dashboard
        "template_76qadal",    // from EmailJS dashboard
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "Jnb2XFEIkfB93HcEP"      // from EmailJS account
      )
      .then(
        (result) => {
          console.log("Message sent:", result.text)
          alert("Message sent successfully!")
          setFormData({ name: "", email: "", subject: "", message: "" })
          setLoading(false)
        },
        (error) => {
          console.error("Error:", error.text)
          alert("Something went wrong, please try again.")
          setLoading(false)
        }
      )
  }


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="section-space bg-muted/30">
      <div className="site-container">
        <div className="mb-12 text-center sm:mb-14">
          <h2 className="section-heading mb-4 text-foreground">Get In Touch</h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Let&apos;s build something useful.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="mb-5 text-xl font-semibold text-foreground sm:text-2xl">Let&apos;s Connect</h3>
              <p className="mb-8 text-base leading-relaxed text-muted-foreground sm:text-lg">
                I&apos;m open to remote full-time, contract, and freelance opportunities. If you&apos;re building a product, improving an existing application, or need a developer to take ownership of a feature from idea to production, let&apos;s talk.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Email</h4>
                  <p className="text-muted-foreground">{profile.links.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Phone</h4>
                  <p className="text-muted-foreground">+2347032571478</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Location</h4>
                  <p className="text-muted-foreground">Currently in Nigeria and available for remote work worldwide</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold tracking-tight">Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Name
                    </Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Bernard/Your Company's Name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="yourname/company@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">
                    Subject
                  </Label>
                  <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Short summary of what am building" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Hi Bernard My Company/I need your expertise in the development of my apps and sites"
                  />
                </div>

                <Button disabled={loading} type="submit" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
