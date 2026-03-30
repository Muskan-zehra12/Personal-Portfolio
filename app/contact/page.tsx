"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">Contact Me</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            I'm currently available for new opportunities. Let's build something amazing together!
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-center gap-6 rounded-3xl border border-border bg-card p-6 transition-all hover:border-primary/30">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Email</p>
                <a href="mailto:muskanaleem14@gmail.com" className="text-lg font-bold hover:text-primary transition-colors">
                  muskanaleem14@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-6 rounded-3xl border border-border bg-card p-6 transition-all hover:border-primary/30">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Phone</p>
                <a href="tel:+923132868625" className="text-lg font-bold hover:text-primary transition-colors">
                  +92 313 2868625
                </a>
              </div>
            </div>

            <div className="flex items-center gap-6 rounded-3xl border border-border bg-card p-6 transition-all hover:border-primary/30">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Linkedin size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">LinkedIn</p>
                <a 
                  href="https://www.linkedin.com/in/muskanzehra12/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-lg font-bold hover:text-primary transition-colors"
                >
                  Muskan Zehra
                </a>
              </div>
            </div>

            <div className="flex items-center gap-6 rounded-3xl border border-border bg-card p-6 transition-all hover:border-primary/30">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Github size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">GitHub</p>
                <a 
                  href="https://github.com/Muskan-zehra12" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-lg font-bold hover:text-primary transition-colors"
                >
                  @Muskan-zehra12
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-border bg-secondary/20 p-8 md:p-12">
            <form className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                <input
                  type="text"
                  id="subject"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="How can I help?"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  placeholder="Your Message..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-95"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
