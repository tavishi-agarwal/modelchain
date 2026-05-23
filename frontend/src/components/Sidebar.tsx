"use client";
import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  Home, 
  Terminal, 
  Upload, 
  Activity, 
  LayoutGrid, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Cpu,
  User
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface SidebarProps {
  children: React.ReactNode;
}

export function SidebarLayout({ children }: SidebarProps) {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = React.useState(false)
  const [isMobileOpen, setIsMobileOpen] = React.useState(false)

  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Marketplace", href: "/marketplace", icon: LayoutGrid },
    { name: "Upload Model", href: "/upload", icon: Upload },
    { name: "Developer Dashboard", href: "/dashboard", icon: Activity },
  ]

  // Mock User Session (NextAuth credentials backup)
  const mockUser = {
    username: "dev_showcase",
    email: "showcase@modelchain.ai",
    role: "Developer Partner"
  }

  const toggleSidebar = () => setIsCollapsed(!isCollapsed)
  const closeMobile = () => setIsMobileOpen(false)

  return (
    <div className="flex min-h-screen bg-background text-foreground mesh-grid">
      {/* --- Desktop Sidebar --- */}
      <motion.aside
        animate={{ width: isCollapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="hidden md:flex flex-col flex-shrink-0 h-screen sticky top-0 border-r border-zinc-800 bg-zinc-950/60 backdrop-blur-md z-30"
      >
        {/* Logo Section */}
        <div className="flex items-center justify-between p-4 h-16 border-b border-zinc-800/80">
          <Link href="/" className="flex items-center gap-2 overflow-hidden">
            <Cpu className="h-6 w-6 text-teal-400 flex-shrink-0" />
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-bold text-lg tracking-wider bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent"
                >
                  ModelChain
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <button 
            onClick={toggleSidebar}
            className="p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 cursor-pointer transition-colors"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link 
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group ${
                  isActive 
                    ? "text-teal-400 font-medium" 
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
                }`}
              >
                {/* Active Indicator bar */}
                {isActive && (
                  <motion.div 
                    layoutId="activeTab" 
                    className="absolute left-0 w-[3px] h-6 bg-gradient-to-b from-teal-400 to-indigo-500 rounded-r"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                
                <item.icon className={`h-5 w-5 flex-shrink-0 ${isActive ? "text-teal-400" : "text-zinc-500 group-hover:text-zinc-300"}`} />
                
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      className="whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            )
          })}
        </nav>

        {/* User profile details */}
        <div className="p-3 border-t border-zinc-800/80">
          <div className={`flex items-center gap-3 px-2 py-2 rounded-lg bg-zinc-900/40 border border-zinc-800/50 ${isCollapsed ? "justify-center" : ""}`}>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-teal-500 to-indigo-500 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-teal-900/20">
              <User className="h-4 w-4" />
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-zinc-200 truncate">{mockUser.username}</p>
                <p className="text-[10px] text-zinc-500 truncate">{mockUser.role}</p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* --- Mobile Header --- */}
      <div className="flex md:hidden flex-col w-full min-h-screen">
        <header className="flex items-center justify-between px-4 h-16 border-b border-zinc-800/80 bg-zinc-950/60 backdrop-blur-md sticky top-0 z-30">
          <Link href="/" className="flex items-center gap-2">
            <Cpu className="h-6 w-6 text-teal-400" />
            <span className="font-bold text-md tracking-wider bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">
              ModelChain
            </span>
          </Link>
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-2 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50 cursor-pointer"
          >
            <Menu className="h-6 w-6" />
          </button>
        </header>

        {/* Page contents for mobile */}
        <main className="flex-1 flex flex-col p-4 md:p-8">
          {children}
        </main>
      </div>

      {/* --- Mobile Drawer overlay --- */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobile}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />

            {/* Slide-out drawer menu */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-zinc-950 border-r border-zinc-800 z-50 flex flex-col p-4 md:hidden"
            >
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <Cpu className="h-6 w-6 text-teal-400" />
                  <span className="font-bold text-lg tracking-wider bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">
                    ModelChain
                  </span>
                </div>
                <button
                  onClick={closeMobile}
                  className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobile}
                      className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all duration-200 ${
                        isActive 
                          ? "bg-zinc-900 text-teal-400 font-medium border-l-2 border-teal-500" 
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
                      }`}
                    >
                      <item.icon className={`h-5 w-5 ${isActive ? "text-teal-400" : "text-zinc-500"}`} />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </nav>

              <div className="pb-4 pt-4 border-t border-zinc-800/80">
                <div className="flex items-center gap-3 px-3 py-3 rounded-lg bg-zinc-900/40 border border-zinc-800/50">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-teal-500 to-indigo-500 flex items-center justify-center text-white font-semibold">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-200">{mockUser.username}</p>
                    <p className="text-xs text-zinc-500">{mockUser.role}</p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* --- Desktop Main Page wrapper --- */}
      <main className="hidden md:flex flex-col flex-1 min-h-screen overflow-y-auto p-8 lg:p-12 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  )
}
