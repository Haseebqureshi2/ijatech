"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

type Language = "fr" | "en"

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  fr: {
    // Navigation
    "nav.about": "À propos",
    "nav.services": "Services",
    "nav.contact": "Contact",
    
    // Hero / About
    "hero.tagline": "Services Numériques & IA",
    "hero.title": "Votre partenaire de confiance pour la transformation digitale",
    "hero.description": "IJATECH est une société de services numériques (ESN) spécialisée en ingénierie informatique et intelligence artificielle. Basée à Paris et Casablanca, nous accompagnons les entreprises dans leur évolution technologique.",
    "hero.cta": "Découvrir nos services",
    
    // About
    "about.title": "À propos",
    "about.mission": "Notre mission",
    "about.mission.text": "Accompagner les entreprises dans leur transformation digitale en leur apportant une expertise technique de haut niveau et des solutions innovantes adaptées à leurs besoins.",
    "about.expertise": "Notre expertise",
    "about.expertise.text": "Fort de plusieurs années d'expérience, notre équipe d'ingénieurs maîtrise les technologies les plus avancées pour concevoir et développer des solutions performantes.",
    "about.presence": "Notre présence",
    "about.presence.text": "Avec des bureaux à Paris et Casablanca, nous offrons une proximité client optimale et des équipes disponibles pour répondre à vos besoins.",
    
    // Services
    "services.title": "Services",
    "services.subtitle": "Une expertise complète pour vos projets digitaux",
    "services.web.title": "Développement Web & Mobile",
    "services.web.desc": "Applications web modernes, sites e-commerce, applications mobiles iOS et Android avec les dernières technologies.",
    "services.ai.title": "Intelligence Artificielle",
    "services.ai.desc": "Machine Learning, Deep Learning, NLP, Computer Vision. Des solutions IA sur mesure pour optimiser vos processus.",
    "services.cloud.title": "Cloud & DevOps",
    "services.cloud.desc": "Migration cloud, architecture microservices, CI/CD. Expertise AWS, Azure et Google Cloud Platform.",
    "services.cyber.title": "Cybersécurité",
    "services.cyber.desc": "Audit de sécurité, tests de pénétration, mise en conformité RGPD et protection de vos données.",
    "services.data.title": "Data & Analytics",
    "services.data.desc": "Data Engineering, Business Intelligence, visualisation de données et pipelines ETL.",
    "services.consulting.title": "Conseil & Stratégie",
    "services.consulting.desc": "Accompagnement stratégique, architecture SI, intégration de systèmes et conduite du changement.",
    
    // Contact
    "contact.title": "Contact",
    "contact.subtitle": "Prêt à démarrer votre projet ? Contactez-nous.",
    "contact.email": "ismail.jawhari@ijatech.net",
    "contact.phone": "+33 7 69 37 66 15",
    "contact.paris": "Paris, France",
    "contact.casablanca": "Casablanca, Maroc",
    "contact.cta": "Nous contacter",
    
    // Footer
    "footer.rights": "Tous droits réservés.",
  },
  en: {
    // Navigation
    "nav.about": "About",
    "nav.services": "Services",
    "nav.contact": "Contact",
    
    // Hero / About
    "hero.tagline": "Digital Services & AI",
    "hero.title": "Your trusted partner for digital transformation",
    "hero.description": "IJATECH is a digital services company specializing in IT engineering and artificial intelligence. Based in Paris and Casablanca, we support businesses in their technological evolution.",
    "hero.cta": "Discover our services",
    
    // About
    "about.title": "About",
    "about.mission": "Our mission",
    "about.mission.text": "Supporting companies in their digital transformation by providing high-level technical expertise and innovative solutions tailored to their needs.",
    "about.expertise": "Our expertise",
    "about.expertise.text": "With several years of experience, our team of engineers masters the most advanced technologies to design and develop high-performance solutions.",
    "about.presence": "Our presence",
    "about.presence.text": "With offices in Paris and Casablanca, we offer optimal client proximity and teams available to meet your needs.",
    
    // Services
    "services.title": "Services",
    "services.subtitle": "Comprehensive expertise for your digital projects",
    "services.web.title": "Web & Mobile Development",
    "services.web.desc": "Modern web applications, e-commerce sites, iOS and Android mobile apps with cutting-edge technologies.",
    "services.ai.title": "Artificial Intelligence",
    "services.ai.desc": "Machine Learning, Deep Learning, NLP, Computer Vision. Custom AI solutions to optimize your processes.",
    "services.cloud.title": "Cloud & DevOps",
    "services.cloud.desc": "Cloud migration, microservices architecture, CI/CD. AWS, Azure and Google Cloud Platform expertise.",
    "services.cyber.title": "Cybersecurity",
    "services.cyber.desc": "Security audits, penetration testing, GDPR compliance and data protection.",
    "services.data.title": "Data & Analytics",
    "services.data.desc": "Data Engineering, Business Intelligence, data visualization and ETL pipelines.",
    "services.consulting.title": "Consulting & Strategy",
    "services.consulting.desc": "Strategic guidance, IS architecture, system integration and change management.",
    
    // Contact
    "contact.title": "Contact",
    "contact.subtitle": "Ready to start your project? Get in touch.",
    "contact.email": "ismail.jawhari@ijatech.net",
    "contact.phone": "+33 7 69 37 66 15",
    "contact.paris": "Paris, France",
    "contact.casablanca": "Casablanca, Morocco",
    "contact.cta": "Contact us",
    
    // Footer
    "footer.rights": "All rights reserved.",
  },
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr")

  const t = useCallback(
    (key: string): string => {
      return translations[language][key as keyof typeof translations.fr] || key
    },
    [language]
  )

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
