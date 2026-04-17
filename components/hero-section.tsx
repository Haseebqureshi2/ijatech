"use client"

import { useI18n } from "@/lib/i18n"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  const { t } = useI18n()

  return (
    <section id="about" className="min-h-screen flex flex-col justify-center pt-16">
      <div className="max-w-5xl mx-auto px-6 py-24">
        <div className="space-y-8">
          {/* Tagline */}
          <p className="text-primary text-sm font-medium tracking-wider uppercase">
            {t("hero.tagline")}
          </p>
          
          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-foreground text-balance max-w-3xl">
            {t("hero.title")}
          </h1>
          
          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {t("hero.description")}
          </p>

          {/* CTA */}
          <div className="pt-4">
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
            >
              {t("hero.cta")}
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* About Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 pt-12 border-t border-border">
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground">{t("about.mission")}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("about.mission.text")}
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground">{t("about.expertise")}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("about.expertise.text")}
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground">{t("about.presence")}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("about.presence.text")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
