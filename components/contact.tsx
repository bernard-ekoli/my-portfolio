"use client"

import type React from "react"
import emailjs from "@emailjs/browser"
import { useRef, useState } from "react"
import { Github, Mail, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { profile } from "@/content/profile"

type ContactField = "name" | "email" | "subject" | "message"
type ContactValues = Record<ContactField, string>
type ContactErrors = Partial<Record<ContactField, string>>

const fieldLimits: Record<ContactField, number> = {
  name: 100,
  email: 254,
  subject: 160,
  message: 5000,
}

const emptyForm: ContactValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
}

function isContactField(value: string): value is ContactField {
  return Object.prototype.hasOwnProperty.call(emptyForm, value)
}

function validateForm(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const trimmedValues: ContactValues = {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  }

  if (!trimmedValues.name) {
    errors.name = "Enter your name."
  } else if (trimmedValues.name.length > fieldLimits.name) {
    errors.name = `Name must be ${fieldLimits.name} characters or fewer.`
  }

  if (!trimmedValues.email) {
    errors.email = "Enter your email address."
  } else if (
    trimmedValues.email.length > fieldLimits.email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValues.email)
  ) {
    errors.email = "Enter a valid email address."
  }

  if (!trimmedValues.subject) {
    errors.subject = "Enter a subject."
  } else if (trimmedValues.subject.length > fieldLimits.subject) {
    errors.subject = `Subject must be ${fieldLimits.subject} characters or fewer.`
  }

  if (!trimmedValues.message) {
    errors.message = "Enter a message."
  } else if (trimmedValues.message.length < 10) {
    errors.message = "Message must be at least 10 characters."
  } else if (trimmedValues.message.length > fieldLimits.message) {
    errors.message = `Message must be ${fieldLimits.message} characters or fewer.`
  }

  return errors
}

export function Contact() {
  const submissionInProgress = useRef(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<ContactValues>(emptyForm)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [website, setWebsite] = useState("")
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error"
    message: string
  } | null>(null)

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target

    if (name === "website") {
      setWebsite(value)
      return
    }

    if (isContactField(name)) {
      const field = name
      setFormData((previous) => ({ ...previous, [field]: value }))
      setErrors((previous) => {
        if (!(field in previous)) {
          return previous
        }
        const next = { ...previous }
        delete next[field]
        return next
      })
      setSubmitStatus(null)
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submissionInProgress.current) {
      return
    }

    const nextErrors = validateForm(formData)
    setErrors(nextErrors)
    setSubmitStatus(null)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    if (website.trim()) {
      setSubmitStatus({
        type: "error",
        message: "We couldn't submit this message. Please use the email link instead.",
      })
      return
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) {
      setSubmitStatus({
        type: "error",
        message: "The contact form is temporarily unavailable. Please email me directly.",
      })
      return
    }

    submissionInProgress.current = true
    setLoading(true)
    try {
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        },
        { publicKey }
      )

      if (result.status < 200 || result.status >= 300) {
        throw new Error(`Email service returned status ${result.status}.`)
      }

      setSubmitStatus({
        type: "success",
        message: "Your message was sent. Thanks for getting in touch.",
      })
      setFormData(emptyForm)
      setErrors({})
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Your message couldn't be sent. Please try again or email me directly.",
      })
    } finally {
      submissionInProgress.current = false
      setLoading(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-space bg-muted/30">
      <div className="site-container">
        <div className="mb-9 max-w-2xl space-y-3 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Contact
          </p>
          <h2 id="contact-heading" className="section-heading text-foreground">
            Let&apos;s work together.
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            I&apos;m open to remote engineering opportunities, interesting projects and
            conversations about software development.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="space-y-5">
            <Card className="surface-card">
              <CardHeader>
                <CardTitle className="text-lg">Get in touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <a
                  href={`mailto:${profile.links.email}`}
                  className="flex items-center gap-3 rounded-md text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:outline-offset-4"
                >
                  <span className="flex size-10 items-center justify-center rounded-md border border-border bg-muted">
                    <Mail aria-hidden="true" className="size-4 text-primary" />
                  </span>
                  {profile.links.email}
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="flex items-center gap-3 rounded-md text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:outline-offset-4"
                >
                  <span className="flex size-10 items-center justify-center rounded-md border border-border bg-muted">
                    <Github aria-hidden="true" className="size-4 text-primary" />
                  </span>
                  GitHub profile
                </a>
              </CardContent>
            </Card>

            <div className="rounded-lg border border-border px-5 py-4">
              <p className="text-sm font-medium text-foreground">{profile.availability}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Available to discuss remote engineering opportunities and software projects.
              </p>
            </div>
          </div>

          <Card className="surface-card">
            <CardHeader>
              <CardTitle className="text-lg">Send a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form noValidate onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      maxLength={fieldLimits.name}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="text-sm text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      maxLength={fieldLimits.email}
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="text-sm text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    maxLength={fieldLimits.subject}
                    required
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="text-sm text-destructive">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    minLength={10}
                    maxLength={fieldLimits.message}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-sm text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[10000px] top-auto size-px overflow-hidden"
                >
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    value={website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {submitStatus && (
                  <p
                    role={submitStatus.type === "error" ? "alert" : "status"}
                    aria-live={submitStatus.type === "error" ? "assertive" : "polite"}
                    className={
                      submitStatus.type === "success"
                        ? "text-sm text-foreground"
                        : "text-sm text-destructive"
                    }
                  >
                    {submitStatus.message}{" "}
                    {submitStatus.type === "error" && (
                      <a
                        href={`mailto:${profile.links.email}`}
                        className="font-medium underline underline-offset-4"
                      >
                        Email me directly
                      </a>
                    )}
                  </p>
                )}

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Your name, email and message are sent through EmailJS to deliver your
                  inquiry. Please don&apos;t include sensitive information.
                </p>

                <Button disabled={loading} type="submit" className="w-full">
                  <Send aria-hidden="true" className="size-4" />
                  {loading ? "Sending..." : "Send message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
