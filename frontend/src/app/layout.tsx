import type { Metadata } from "next"
import "./globals.css"
import { SidebarLayout } from "../components/Sidebar"
import { AuthProvider } from "../context/AuthContext"

export const metadata: Metadata = {
  title: "ModelChain - Premium AI Model Marketplace",
  description: "Browse, upload, and execute live PyTorch tensor inferences in the next-generation developer-first AI model registry.",
  keywords: ["AI", "PyTorch", "Model Marketplace", "FastAPI", "Developer Dashboard", "Linear UI"],
  authors: [{ name: "ModelChain Core Team" }],
  viewport: "width=device-width, initial-scale=1",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-foreground antialiased font-sans">
        <AuthProvider>
          <SidebarLayout>
            {children}
          </SidebarLayout>
        </AuthProvider>
      </body>
    </html>
  )
}
