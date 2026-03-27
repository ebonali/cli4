'use client'

import { Truck, Home, Globe, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import ScrollReveal from './scroll-reveal'

export default function Services() {
  const services = [
    {
      icon: <Truck className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Local Moving',
      description: 'Fast moves in your local area with care.',
      color: 'bg-accent-blue/15 text-accent-blue',
    },
    {
      icon: <Globe className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Long-Distance Moves',
      description: 'Safe interstate moving across FL, GA, AL, SC, TN and beyond. We manage complex logistics for a seamless state-to-state move.',
      color: 'bg-indigo-500/15 text-indigo-600',
    },
    {
      icon: <Home className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Residential Moving',
      description: 'Safe, reliable, and stress-free moves.',
      color: 'bg-primary/15 text-primary',
    },
    {
      icon: <Clock className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Same-Day Moves',
      description: 'Need to move now? We offer rapid, same-day relocation services across West Palm Beach.',
      color: 'bg-green-500/15 text-green-600',
    },
  ]

  return (
    <section id="services" className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} direction="up" delay={index * 0.05}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group h-full bg-white border border-gray-100 p-6 md:p-8 rounded-[2rem] shadow-sm hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className={`inline-flex items-center justify-center p-4 rounded-2xl mb-6 transition-transform duration-500 group-hover:scale-110 ${service.color}`}>
                  {service.icon}
                </div>

                <h3 className="text-[15px] md:text-lg font-black text-gray-900 mb-2 group-hover:text-primary transition-colors leading-tight">
                  {service.title}
                </h3>
                <p className="text-[12px] md:text-sm text-gray-500 font-medium leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
