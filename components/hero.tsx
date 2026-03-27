'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Phone, ArrowRight, Star, Calculator } from 'lucide-react'
import Image from 'next/image'
import ScrollReveal from './scroll-reveal'

export default function Hero() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    details: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry! We will contact you shortly.')
    setFormData({ name: '', phone: '', email: '', details: '' })
  }

  return (
    <section id="quote" className="relative overflow-hidden pt-48 pb-24 md:pt-56 md:pb-40 lg:pt-60 lg:pb-48 transition-colors duration-500">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 -m-32 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Left Column: Text Content */}
          <div className="w-full lg:w-3/5 text-left">
            <ScrollReveal direction="left" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-blue/20 text-gray-900 text-sm font-bold mb-6 border border-accent-blue/20">
                <Star className="w-4 h-4 fill-accent-blue text-accent-blue" />
                <span>Top Rated Interstate Moving Expert</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[1.1] mb-6 tracking-tight">
                Long-Distance <span className="text-primary-foreground bg-accent-blue px-3 rounded-lg whitespace-nowrap">Moves</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-600 mb-8 font-medium leading-relaxed max-w-xl">
                Crossing state lines? We cover FL, GA, AL, SC, TN and beyond. Safe, reliable, and stress-free state-to-state moving. Our professional crews handle every detail to ensure your belongings arrive safely.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a href="tel:+15619510128" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto h-16 bg-accent-blue hover:bg-accent-blue/90 text-primary-foreground text-base font-bold px-8 rounded-full shadow-lg shadow-accent-blue/20 transition-all hover:scale-[1.02] gap-2 active:scale-95">
                    <Phone className="w-5 h-5 text-primary-foreground" />
                    (561) 951-0128
                  </Button>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Form (Top Right) */}
          <div className="w-full lg:w-2/5">
            <ScrollReveal direction="right" delay={0.2}>
              <div className="bg-white/80 backdrop-blur-sm p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-primary/10 border border-primary/20">
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-accent-blue/20 p-3 rounded-xl text-gray-900">
                    <Calculator className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 leading-tight">Fast Quote</h3>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">Free & No-Obligation</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <Input
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="h-14 bg-gray-50/50 border-gray-100 focus:bg-white rounded-2xl px-5 text-base text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <Input
                      placeholder="Phone Number"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="h-14 bg-gray-50/50 border-gray-100 focus:bg-white rounded-2xl px-5 text-base text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <Input
                      placeholder="Email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="h-14 bg-gray-50/50 border-gray-100 focus:bg-white rounded-2xl px-5 text-base text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <Textarea
                      placeholder="Tell us about your move..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      required
                      className="min-h-[100px] bg-gray-50/50 border-gray-100 focus:bg-white rounded-2xl px-5 py-4 text-base text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-16 bg-accent-blue hover:bg-accent-blue/90 text-primary-foreground text-lg font-black tracking-tight rounded-2xl shadow-lg shadow-accent-blue/25 transition-all active:scale-[0.98] mt-4"
                  >
                    Get My Quote <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Binary Hidden Image container keeps the structure but is hidden as requested */}
        <div className="w-full mt-12 hidden">
          <ScrollReveal direction="up" delay={0.3}>
            <div className="relative aspect-[12/4] w-full max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-black">
              <Image
                src="/h.jpeg"
                alt="Movers Escargot Header Banner"
                fill
                className="object-contain"
                priority
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
