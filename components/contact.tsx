"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Linkedin, Github, Send, CheckCircle } from "lucide-react"

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-b from-[#0E1428] to-[#0E1428]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-[#FDFFFC] text-balance">Let's Work Together</h2>
          <p className="text-lg text-[#FDFFFC]/60 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Get in touch and let's create something amazing.
          </p>
        </div>

        {/* Main Container */}
        <div className="grid md:grid-cols-5 gap-12">
          {/* Contact Info - Left Side */}
          <div className="md:col-span-2 space-y-8">
            {/* Email Card */}
            <div className="group">
              <div className="flex items-start gap-4 p-6 rounded-xl bg-[#FDFFFC]/5 backdrop-blur-sm border border-[#FDFFFC]/10 hover:border-[#EA9010]/30 transition-all duration-300">
                <div className="p-3 bg-[#EA9010]/20 rounded-lg group-hover:bg-[#EA9010]/30 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-[#EA9010]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#FDFFFC] mb-1">Email</h3>
                  <a
                    href="mailto:meryembenahmed06@gmail.com"
                    className="text-[#EA9010] hover:text-[#EA9010]/80 transition-colors text-sm"
                  >
                    meryembenahmed06@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links Card */}
            <div>
              <h3 className="font-semibold text-[#FDFFFC] mb-4 flex items-center gap-2">Social Links</h3>
              <div className="space-y-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#FDFFFC]/5 backdrop-blur-sm border border-[#FDFFFC]/10 hover:border-[#0F52BA]/30 hover:bg-[#0F52BA]/10 transition-all duration-300 group"
                >
                  <Linkedin className="w-5 h-5 text-[#0F52BA] group-hover:scale-110 transition-transform" />
                  <span className="text-[#FDFFFC] group-hover:text-[#0F52BA] transition-colors">LinkedIn</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#FDFFFC]/5 backdrop-blur-sm border border-[#FDFFFC]/10 hover:border-[#0F52BA]/30 hover:bg-[#0F52BA]/10 transition-all duration-300 group"
                >
                  <Github className="w-5 h-5 text-[#0F52BA] group-hover:scale-110 transition-transform" />
                  <span className="text-[#FDFFFC] group-hover:text-[#0F52BA] transition-colors">GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form - Right Side */}
          <div className="md:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Input */}
              <div className="group">
                <label htmlFor="name" className="block text-sm font-medium text-[#FDFFFC] mb-2">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="your name"
                  className="w-full px-4 py-3 bg-[#FDFFFC]/10 border border-[#FDFFFC]/20 text-[#FDFFFC] placeholder-[#FDFFFC]/40 rounded-lg focus:outline-none focus:border-[#EA9010]/50 focus:bg-[#FDFFFC]/15 focus:ring-2 focus:ring-[#EA9010]/20 transition-all duration-300"
                  required
                />
              </div>

              {/* Email Input */}
              <div className="group">
                <label htmlFor="email" className="block text-sm font-medium text-[#FDFFFC] mb-2">
                  Your Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-[#FDFFFC]/10 border border-[#FDFFFC]/20 text-[#FDFFFC] placeholder-[#FDFFFC]/40 rounded-lg focus:outline-none focus:border-[#EA9010]/50 focus:bg-[#FDFFFC]/15 focus:ring-2 focus:ring-[#EA9010]/20 transition-all duration-300"
                  required
                />
              </div>

              {/* Message Textarea */}
              <div className="group">
                <label htmlFor="message" className="block text-sm font-medium text-[#FDFFFC] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full px-4 py-3 bg-[#FDFFFC]/10 border border-[#FDFFFC]/20 text-[#FDFFFC] placeholder-[#FDFFFC]/40 rounded-lg focus:outline-none focus:border-[#EA9010]/50 focus:bg-[#FDFFFC]/15 focus:ring-2 focus:ring-[#EA9010]/20 transition-all duration-300 resize-none"
                  required
                />
              </div>

              {submitted && (
                <div className="flex items-center gap-3 p-4 bg-[#EA9010]/20 border border-[#EA9010]/40 rounded-lg animate-in fade-in slide-in-from-top-2 duration-300">
                  <CheckCircle className="w-5 h-5 text-[#EA9010]" />
                  <span className="text-[#EA9010]">Message sent successfully!</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
