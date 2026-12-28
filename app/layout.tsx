import type { Metadata } from "next"
import "@fontsource/plus-jakarta-sans/400.css"
import "@fontsource/plus-jakarta-sans/500.css"
import "@fontsource/plus-jakarta-sans/600.css"
import "@fontsource/plus-jakarta-sans/700.css"
import "@fontsource/jetbrains-mono/400.css"
import "@fontsource/jetbrains-mono/500.css"
import "@fontsource/jetbrains-mono/600.css"
import { Navbar } from "@/components/navbar"
import { AuthProvider } from "@/src/context/auth-context"
import { ThemeProvider } from "@/src/context/theme-context"
import { APP_FULL_TITLE, APP_NAME, PROJECT_METADATA } from "@/src/constants"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} — ${APP_FULL_TITLE}`,
    template: `%s | ${APP_NAME}`,
  },
  description:
    "An AI web-based student performance prediction system for Northwest University Kano using Extra Tree Classifier, Random Forest, and Logistic Regression.",
  openGraph: {
    title: `${APP_NAME} — ${APP_FULL_TITLE}`,
    description:
      "Proactive academic risk classification, continuous assessment analytics, and personalized study recommendations for Northwest University Kano.",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} — ${APP_FULL_TITLE}`,
    description:
      "AI-powered academic risk classification and intervention platform for Northwest University Kano.",
  },
}

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem('nwu-theme');
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <ThemeProvider>
          <AuthProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
            >
              Skip to main content
            </a>
            <Navbar />
            <div id="main-content" className="flex-1 flex flex-col">
              {children}
            </div>
            <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <p className="text-pretty">
                  {APP_FULL_TITLE} — Department of {PROJECT_METADATA.department},{" "}
                  {PROJECT_METADATA.university}
                </p>
                <p className="tabular-nums">
                  {PROJECT_METADATA.studentName} ({PROJECT_METADATA.matricNumber}) ·
                  Supervisor: {PROJECT_METADATA.supervisor}
                </p>
              </div>
            </footer>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
