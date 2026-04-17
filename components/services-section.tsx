"use client"

import { useI18n } from "@/lib/i18n"
import { 
  Code2, 
  Brain, 
  Cloud, 
  Shield, 
  Database, 
  Lightbulb,
  Plus
} from "lucide-react"
import { useState } from "react"

const services = [
  { 
    icon: Code2, 
    titleKey: "services.web.title", 
    descKey: "services.web.desc",
  },
  { 
    icon: Brain, 
    titleKey: "services.ai.title", 
    descKey: "services.ai.desc",
  },
  { 
    icon: Cloud, 
    titleKey: "services.cloud.title", 
    descKey: "services.cloud.desc",
  },
  { 
    icon: Shield, 
    titleKey: "services.cyber.title", 
    descKey: "services.cyber.desc",
  },
  { 
    icon: Database, 
    titleKey: "services.data.title", 
    descKey: "services.data.desc",
  },
  { 
    icon: Lightbulb, 
    titleKey: "services.consulting.title", 
    descKey: "services.consulting.desc",
  },
]

function ServiceItem({ service, t }: { service: typeof services[0], t: (key: string) => string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-4">
          <service.icon className="w-5 h-5 text-primary" />
          <span className="text-foreground font-medium group-hover:text-primary transition-colors">
            {t(service.titleKey)}
          </span>
        </div>
        <Plus className={`w-5 h-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-45' : ''}`} />
      </button>
      {isOpen && (
        <div className="pb-5 pl-9">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t(service.descKey)}
          </p>
        </div>
      )}
    </div>
  )
}

export function ServicesSection() {
  const { t } = useI18n()

  return (
    <section id="services" className="py-24 bg-card">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Title */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
              {t("services.title")}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {t("services.subtitle")}
            </p>
          </div>

          {/* Right Column - Accordion */}
          <div>
            {services.map((service, index) => (
              <ServiceItem key={index} service={service} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
