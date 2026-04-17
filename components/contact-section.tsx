"use client"

import { useI18n } from "@/lib/i18n"
import { Mail, Phone, ArrowUpRight } from "lucide-react"

export function ContactSection() {
  const { t } = useI18n()

  return (
    <section id="contact" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-primary text-sm font-medium tracking-wider uppercase">
                Contact
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
                {t("contact.subtitle")}
              </h2>
            </div>

            <div className="space-y-4">
              <a
                href="mailto:ismail.jawhari@ijatech.net"
                className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
              >
                <Mail className="w-5 h-5" />
                <span className="text-lg">{t("contact.email")}</span>
                <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="tel:+33769376615"
                className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
              >
                <Phone className="w-5 h-5" />
                <span className="text-lg">{t("contact.phone")}</span>
                <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          {/* Right Column - Locations */}
          <div className="space-y-8">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground uppercase tracking-wider">France</p>
              <p className="text-foreground">{t("contact.paris")}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Maroc</p>
              <p className="text-foreground">{t("contact.casablanca")}</p>
            </div>
            <div className="pt-4">
              <a
                href="https://www.linkedin.com/company/ijatech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
