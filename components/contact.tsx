"use client"

import type React from "react"

import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    // console.log("Form submitted:", formData)
    // send form to https://formspree.io/f/xgvpvgpa
    fetch("https://formspree.io/f/xgvpvgpa", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (response.ok) {
          // console.log("Form submitted successfully")
          setFormData({ name: "", email: "", message: "" })
        } else {
          // console.error("Form submission failed")
        }
      })
      .catch((error) => {
        // console.error("Error submitting form:", error)
      })
  }

  return (
    <section id="contact" className="py-20 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-lg text-muted-foreground">
            Ready to elevate your brand's social media presence? Get in touch today.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Phone</p>
              <a href="tel:+251981782121" className="text-lg font-semibold hover:text-accent transition-colors">
                +251 981 782 121
              </a>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Email</p>
              <a
                href="mailto:kehlenethan43@gmail.com"
                className="text-lg font-semibold hover:text-accent transition-colors"
              >
                kehlenethan43@gmail.com
              </a>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Location</p>
              <p className="text-lg font-semibold">Addis Ababa, Ethiopia</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
              required
            />
            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-border">
          {[
            { label: "Platforms", value: "5+" },
            { label: "Brands", value: "50+" },
            { label: "Followers", value: "500K+" },
            { label: "Engagement", value: "High" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-2xl font-bold text-accent">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
