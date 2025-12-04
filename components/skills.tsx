"use client"

import type React from "react"

import { Sparkles, Code2, Palette, Zap } from "lucide-react"

interface Skill {
  name: string
  category: string
  rating: number
  icon: React.ReactNode
}

const skills: Skill[] = [
  { name: "UI Design", category: "Design", rating: 95, icon: <Palette className="w-5 h-5" /> },
  { name: "UX Research", category: "Design", rating: 90, icon: <Sparkles className="w-5 h-5" /> },
  { name: "Figma", category: "Tools", rating: 95, icon: <Palette className="w-5 h-5" /> },
  { name: "React", category: "Development", rating: 92, icon: <Code2 className="w-5 h-5" /> },
  { name: "TypeScript", category: "Development", rating: 88, icon: <Code2 className="w-5 h-5" /> },
  { name: "CSS/Tailwind", category: "Development", rating: 94, icon: <Zap className="w-5 h-5" /> },
  { name: "Prototyping", category: "Design", rating: 92, icon: <Sparkles className="w-5 h-5" /> },
  { name: "Web Accessibility", category: "Development", rating: 89, icon: <Code2 className="w-5 h-5" /> },
]

const categoryIcons: Record<string, React.ReactNode> = {
  Design: <Palette className="w-4 h-4" />,
  Tools: <Zap className="w-4 h-4" />,
  Development: <Code2 className="w-4 h-4" />,
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-gradient-to-b from-transparent via-transparent to-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F52BA]/10 border border-[#0F52BA]/20 mb-6">
            <Sparkles className="w-4 h-4 text-[#0F52BA]" />
            <span className="text-sm font-medium text-[#0F52BA]">Skills & Expertise</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0E1428] mb-4">Professional Toolkit</h2>
          <p className="text-lg text-[#0E1428]/60 max-w-2xl mx-auto">
            Mastering design and development across multiple domains
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group relative p-6 rounded-xl bg-[#FDFFFC] border border-[#0E1428]/10 hover:border-[#0F52BA]/30 transition-all duration-300 hover:shadow-lg hover:shadow-[#0F52BA]/10"
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0F52BA]/5 to-[#EA9010]/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-[#0F52BA]/10 text-[#0F52BA]">{skill.icon}</div>
                      <div>
                        <h3 className="font-semibold text-lg text-[#0E1428]">{skill.name}</h3>
                        <p className="text-sm text-[#0E1428]/50 flex items-center gap-1">
                          <span>{categoryIcons[skill.category]}</span>
                          {skill.category}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold text-[#EA9010]">{skill.rating}</span>
                    <p className="text-xs text-[#0E1428]/40">out of 100</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="w-full h-2 bg-[#0E1428]/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0F52BA] to-[#94B7F0] rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${skill.rating}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#0E1428]/40 text-right">{skill.rating}% proficiency</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Footer */}
        <div className="mt-16 pt-12 border-t border-[#0E1428]/10">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-[#0F52BA] mb-2">8+</p>
              <p className="text-sm text-[#0E1428]/60">Core Skills</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#EA9010] mb-2">90%</p>
              <p className="text-sm text-[#0E1428]/60">Avg Proficiency</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#0E1428] mb-2">3</p>
              <p className="text-sm text-[#0E1428]/60">Categories</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
