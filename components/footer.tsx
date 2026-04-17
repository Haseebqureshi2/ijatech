"use client"

import { useI18n } from "@/lib/i18n"

export function Footer() {
  const { t } = useI18n()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} IJATECH. {t("footer.rights")}
          </p>
          <p className="text-sm font-medium text-foreground">
            IJATECH
          </p>
        </div>
      </div>
    </footer>
  )
}
