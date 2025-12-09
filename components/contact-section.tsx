"use client"

import type React from "react"

import { useState } from "react"
import { Mail, MessageSquare, Send, Loader2, CheckCircle } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simular envío
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  return (
    <section id="contacto" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0F172A] mb-4 font-sans">Contáctanos</h2>
          <p className="text-lg text-[#475569]">¿Tienes preguntas? Escríbenos y te responderemos pronto.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F172A] mb-1">Email</h3>
                <p className="text-[#475569]">hola@nominai.app</p>
                <p className="text-sm text-[#475569]/70">Respondemos en 24-48 horas</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#10B981]/10 rounded-xl flex items-center justify-center shrink-0">
                <MessageSquare className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F172A] mb-1">Soporte</h3>
                <p className="text-[#475569]">soporte@nominai.app</p>
                <p className="text-sm text-[#475569]/70">Para usuarios en la waitlist</p>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <p className="text-sm text-[#475569]">
                <span className="font-medium text-[#0F172A]">NOMINAI</span> está en desarrollo activo. Únete a nuestra
                waitlist para ser de los primeros en probarlo y recibir beneficios exclusivos de early adopter.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#0F172A] mb-2">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none transition-all text-[#0F172A]"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#0F172A] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none transition-all text-[#0F172A]"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#0F172A] mb-2">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none transition-all text-[#0F172A] resize-none"
                    placeholder="¿En qué podemos ayudarte?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#2563EB] text-white py-3.5 rounded-xl font-medium hover:bg-[#1d4ed8] transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar mensaje
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="bg-[#10B981]/10 p-8 rounded-xl border border-[#10B981]/20 text-center">
                <CheckCircle className="w-12 h-12 text-[#10B981] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#0F172A] mb-2">¡Mensaje enviado!</h3>
                <p className="text-[#475569]">Gracias por contactarnos. Te responderemos pronto.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
