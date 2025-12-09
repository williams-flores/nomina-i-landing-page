"use client"

import React, { useState, useEffect } from "react"
import { ThemeToggleButton } from "./theme-toggle-button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  Sparkles,
  CheckCircle,
  Users,
  FileText,
  Calculator,
  BarChart3,
  Settings,
  Loader2,
  Bot,
  Mic,
  MousePointer,
  FileBarChart,
  Brain,
  Palette,
  Search,
  Bell,
  Leaf,
  Upload,
  Clock,
  Zap,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

export function HeroSection() {
  const [email, setEmail] = useState("")
  const [feedback, setFeedback] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [currentAiFeature, setCurrentAiFeature] = useState(0)

  const newFeatures = [
    {
      icon: Zap,
      title: "Nómina automática",
      description: "Calcula y paga la nómina de tus empleados en un solo clic.",
    },
    {
      icon: FileText,
      title: "Recibos de pago",
      description: "Genera y envía los recibos de pago de tus empleados de forma automática.",
    },
    {
      icon: Bot,
      title: "Nomi - Nuestra IA",
      description: "Resuelve tus dudas sobre la nómina y obtén reportes personalizados.",
    },
    {
      icon: CheckCircle,
      title: "Seguridad garantizada",
      description: "Mantenemos la información de tus empleados segura y protegida.",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAiFeature((prev) => (prev + 1) % newFeatures.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [newFeatures.length])

  const handleOpenModal = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setIsModalOpen(true)
  }

  const handleFinalSubmit = async () => {
    setIsLoading(true)
    setIsModalOpen(false)

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, feedback }),
      })

      if (response.ok) {
        setIsSubmitted(true)
      }
    } catch (error) {
      console.error("Error:", error)
      // Aquí podrías añadir un toast o alerta para el usuario
    } finally {
      setIsLoading(false)
    }
  }

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "empleados", label: "Empleados", icon: Users },
    { id: "nomina", label: "Nómina", icon: Calculator },
    { id: "reportes", label: "Reportes", icon: FileText },
    { id: "asistente", label: "Nomi", icon: Bot },
    { id: "config", label: "Configuración", icon: Settings },
  ]

  const tabContent: Record<string, { title: string; description: string; icon: React.ReactNode; highlight: string }> = {
    dashboard: {
      title: "Panel de Control",
      description: "Visualiza el estado de tu nómina en tiempo real en diferentes monedas (BCV,USD,EUR)",
      icon: <BarChart3 className="w-8 h-8 text-indigo-600" />,
      highlight: "Todo en un solo lugar",
    },
    empleados: {
      title: "Registra con Voz",
      description: "Añade empleados dictando sus datos. Sin formularios largos. o sube su CV (la informacion como sueldos o bancos, las puede escribir directamente)",
      icon: <Mic className="w-8 h-8 text-indigo-600" />,
      highlight: "Solo habla, Nominai trascribe",
    },
    nomina: {
      title: "Nómina en 3 Clics",
      description: "Calcula sueldos, deducciones y bonos automáticamente.",
      icon: <MousePointer className="w-8 h-8 text-indigo-600" />,
      highlight: "Ahorra tiempo, hazlo en segundos",
    },
    reportes: {
      title: "Reportes Personalizados",
      description: "Genera cualquier reporte: por empleado o todos los empleados, período o concepto.",
      icon: <FileBarChart className="w-8 h-8 text-indigo-600" />,
      highlight: "Exporta en PDF o Excel",
    },
    config: {
      title: "Personalizable",
      description: "Adapta NOMINAI y a Nomi a las reglas de tu empresa",
      icon: <Palette className="w-8 h-8 text-indigo-600" />,
      highlight: "Tu nómina, tus reglas",
    },
    asistente: {
      title: "Nomi Predice",
      description: "Nomi puede ser capacitada con tus datos de empleados, reportes y estadísticas para realizar análisis y obtener los datos que desees.",
      icon: <Brain className="w-8 h-8 text-indigo-600" />,
      highlight: "Tu asistente 24/7 y analista",
    },
  }

  const CurrentFeatureIcon = newFeatures[currentAiFeature].icon

  return (
    <>
      <section className="min-h-screen flex flex-col bg-background">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between border-b bg-background/90 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-foreground font-sans">NOMINAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
            <a href="#info" className="hover:text-foreground transition-colors">
              Info
            </a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">
              Testimonios
            </a>
            <a href="#contacto" className="hover:text-foreground transition-colors">
              Contacto
            </a>
            <ThemeToggleButton />
            <a
              href="#waitlist-form"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-all"
            >
              Unirse a la Waitlist
            </a>
          </nav>
        </header>

        {/* Main Content - Two Columns */}
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Left Column - Value Prop + Waitlist */}
          <div className="lg:w-[40%] p-8 lg:p-12 flex flex-col justify-center">
            <div className="max-w-md">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-600 px-3 py-1.5 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>En desarrollo</span>
              </div>

              {/* Value Proposition */}
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight font-sans">
                La nómina
                <br />
                inteligente.
              </h1>

              <p className="text-lg text-muted-foreground mb-8">
                Automatiza cálculos, genera recibos y simula escenarios con Nomi - Nuestra Inteligencia Artificial. Todo en la nube, seguro y siempre
                disponible.
              </p>

              {/* Waitlist Form */}
              {!isSubmitted ? (
                <form onSubmit={handleOpenModal} className="space-y-4" id="waitlist-form">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Únete a la lista de espera y sé el primero en saberlo. forma parte de nosotros  
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border bg-background focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-foreground"
                      placeholder="tu@email.com"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-medium hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Procesando...
                      </>
                    ) : (
                      "Unirse a la Waitlist"
                    )}
                  </button>
                  <p className="text-xs text-muted-foreground text-center">
                    Solo recibirás notificaciones sobre el lanzamiento.
                  </p>
                </form>
              ) : (
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-xl border border-indigo-200 dark:border-indigo-800">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle className="w-6 h-6 text-indigo-600" />
                    <span className="font-semibold text-foreground">¡Estás en la lista!</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Gracias por tu feedback. Te notificaremos cuando NOMINAI esté listo.</p>
                </div>
              )}
            </div>
          </div>
          {/* Right Column - App Preview */}
          
          <div className="lg:w-[60%] bg-gradient-to-br from-indigo-50 to-purple-50/50 dark:from-slate-900 dark:to-slate-800 p-6 lg:p-10 flex items-center justify-center">
          
            <div className="w-full max-w-3xl relative">
              <h3 className="font-bold ml-8 mb-2">Hechale Un Vistazo A Lo Que Va Hacer Nominai ⬇️ ⬇️</h3>

              <div className="bg-card rounded-2xl shadow-2xl shadow-indigo-200/50 dark:shadow-black/50 overflow-hidden border">
                {/* App Top Bar with Search */}
                <div className="flex">
                  {/* Sidebar Header */}
                  <div className="w-36 bg-indigo-600 px-3 py-3 flex items-center gap-2">
                    <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                      <Leaf className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="font-semibold text-white text-xs">NominAI</span>
                  </div>
                  {/* Search Bar */}
                  <div className="flex-1 px-4 py-3 flex items-center justify-between bg-card border-b">
                    <div className="flex items-center gap-2 bg-muted/50 rounded-full px-3 py-1.5 flex-1 max-w-xs">
                      <Search className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Buscar empleado...</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-muted-foreground" />
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-full" />
                    </div>
                  </div>
                </div>

                {/* App Content */}
                <div className="flex min-h-[280px]">
                  {/* Sidebar Navigation */}
                  <div className="w-36 bg-card/80 dark:bg-card/50 backdrop-blur-sm py-2 flex flex-col border-r">
                    {tabs.slice(0, 2).map((tab) => {
                      const Icon = tab.icon
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex items-center gap-2 px-3 py-2 mx-1.5 my-0.5 transition-all text-left rounded-lg shadow-sm transform duration-200 ${
                            activeTab === tab.id
                              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                              : "text-indigo-700 dark:text-indigo-400 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/40 bg-indigo-50/70 dark:bg-indigo-900/20 hover:scale-105 hover:shadow-lg"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-xs font-medium">{tab.label}</span>
                        </button>
                      )
                    })}

                    {/* Section Label */}
                    <div className="px-3 py-2 mt-1">
                      <span className="text-[9px] font-semibold text-indigo-400 uppercase tracking-wider">Gestión</span>
                    </div>

                    {tabs.slice(2).map((tab) => {
                      const Icon = tab.icon
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                           className={`flex items-center gap-2 px-3 py-2 mx-1.5 my-0.5 transition-all text-left rounded-lg shadow-sm transform duration-200 ${
                            activeTab === tab.id
                              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                              : "text-indigo-700 dark:text-indigo-400 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/40 bg-indigo-50/70 dark:bg-indigo-900/20 hover:scale-105 hover:shadow-lg"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-xs font-medium">{tab.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Main Content Area */}
                  <div className="flex-1 p-5 bg-muted/30 flex flex-col">
                    {activeTab === "dashboard" ? (
                      <>
                        {/* Dashboard Header */}
                        <div className="mb-4">
                          <h2 className="text-lg font-bold text-foreground">Resumen General</h2>
                          <p className="text-xs text-muted-foreground">2da Quincena Diciembre 2025</p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2 mb-4">
                          <button className="text-xs px-3 py-1.5 rounded-lg border bg-card text-muted-foreground font-medium">
                            Reportes
                          </button>
                          <button className="text-xs px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-medium flex items-center gap-1">
                            <span className="text-[10px]">▶</span> Ejecutar Nómina
                          </button>
                        </div>

                        {/* Stats Card */}
                        <div className="bg-card p-4 rounded-xl border mb-3">
                          <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Costo Empresa</div>
                          <div className="text-2xl font-bold text-foreground">$48,500</div>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-red-600 text-lg">↑ +2.5%</span>
                            <span className="text-xs text-muted-foreground">vs mes anterior</span>
                          </div>
                        </div>

                        {/* Secondary Stats */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-card p-3 rounded-xl border">
                            <div className="text-[10px] text-muted-foreground uppercase">Empleados</div>
                            <div className="text-lg font-bold text-foreground">24</div>
                          </div>
                          <div className="bg-card p-3 rounded-xl border">
                            <div className="text-[10px] text-muted-foreground uppercase">Próximo Pago</div>
                            <div className="text-lg font-bold text-indigo-600">3 días</div>
                          </div>
                        </div>
                      </>
                    ) : (
                      /* Contenido dinámico para otras tabs */
                      <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-4">
                                {React.cloneElement(
                                  tabContent[activeTab].icon as React.ReactElement<{ className?: string }>,
                                  {
                                    className: "w-7 h-7 text-indigo-600 dark:text-indigo-400 ",
                                  }
                                )}
                              </div>
                        <p className="text-sm text-muted-foreground mb-4 max-w-xs">{tabContent[activeTab].description}</p>
                        <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 px-3 py-1.5 rounded-full text-xs font-medium ">
                          <Sparkles className="w-3 h-3" />
                          {tabContent[activeTab].highlight}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 w-full">
                <div className="bg-white rounded-xl p-3 shadow-lg shadow-indigo-200/50 dark:shadow-black/50 border-2 border-indigo-500 dark:border-indigo-800 relative overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-2 relative">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Brain className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-900">Nomi - Nuestra IA</h3>
                      </div>
                    </div>
                    {/* Carousel controls */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setCurrentAiFeature((prev) => (prev - 1 + newFeatures.length) % newFeatures.length)}
                        className="w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                      </button>
                      <button
                        onClick={() => setCurrentAiFeature((prev) => (prev + 1) % newFeatures.length)}
                        className="w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 flex items-center justify-center transition-colors"
                      >
                        <ChevronRight className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                      </button>
                    </div>
                  </div>

                  {/* Carousel Content */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CurrentFeatureIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-gray-900 dark:text-gray-900">{newFeatures[currentAiFeature].title}</h4>
                      <p className="text-xs font-medium text-gray-900 dark:text-gray-900 truncate">{newFeatures[currentAiFeature].description}</p>
                    </div>
                  </div>

                  {/* Dots indicator */}
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    {newFeatures.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentAiFeature(index)}
                        className={`h-1.5 rounded-full transition-all ${
                          index === currentAiFeature ? "w-4 bg-indigo-600" : "w-1.5 bg-indigo-200 dark:bg-indigo-800 hover:bg-indigo-300 dark:hover:bg-indigo-700"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* App Preview Label */}
              <p className="text-center text-sm text-muted-foreground mt-4">Haz clic en el menú para explorar</p>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Un último paso</DialogTitle>
            <DialogDescription>
              Tu correo es <span className="font-semibold text-indigo-600">{email}</span>. Para validar nuestro producto, nos sería de gran ayuda que nos dijeras:
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <label htmlFor="feedback" className="text-sm font-medium">
              ¿Qué problema o tarea te gustaría resolver con NOMINAI?
            </label>
            <Textarea
              id="feedback"
              placeholder="Ej: 'Calcular las prestaciones sociales', 'Generar el archivo para el banco', etc."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </div>
          <DialogFooter>
            <button
              type="button"
              onClick={handleFinalSubmit}
              className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-all"
            >
              Confirmar y Enviar Feedback
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
