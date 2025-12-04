"use client"

import { ExternalLink } from "lucide-react"

interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  link: string
  image: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "Pharmacy & Stock Management System",
    description:
      "Built a React-based web system for pharmacy stock management with CRUD functionality and user-friendly UI.",
    tags: ["UI/UX", "React", "Design System"],
    link: "https://example.com/project1",
    image: "/Web mockup designn.jpg",
  },
  {
    id: 2,
    title: "Meal Planner App",
    description: "Analytics dashboard with real-time data visualization and customizable widgets",
    tags: ["Dashboard", "React", "Data Viz"],
    link: "https://www.figma.com/design/QjYVymZvPcxhq4SCOBYOgc/meal-planner?t=z2HL5HicwwDFacF7-0",
    image: "/UI_UX about healthy food blue and dark.jpg",
  },
  {
    id: 3,
    title: "Maintenance & Stock Management System",
    description: "End-to-end mobile app design with user research and high-fidelity prototypes",
    tags: ["Mobile", "Figma", "UX Research"],
    link: "https://www.figma.com/design/5dbSgDF9WrCbiXAOv5saoC/website_ui?node-id=0-1&p=f&t=LYpnZHjWjWTNfY2E-0",
    image: "/Sales Management Mobile App - Salmage.jpg",
  },
  {
    id: 4,
    title: "Fitness App",
    description: "Comprehensive design system with components, guidelines, and documentation",
    tags: ["Design System", "Components", "Documentation"],
    link: "https://example.com/project4",
    image: "/Fitness App Design - Diet Application.jpg",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6" style={{ backgroundColor: "var(--color-background)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance" style={{ color: "#0F52BA" }}>
            Featured Projects
          </h2>
          <div className="h-1 w-16 rounded-full" style={{ backgroundColor: "var(--color-accent)" }}></div>
          <p className="mt-6 text-lg max-w-2xl" style={{ color: "var(--color-muted-foreground)" }}>
            Explore a curated selection of projects showcasing design and development expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-105"
              style={{
                backgroundColor: "#EFF0F2",
                border: `1px solid var(--color-border)`,
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, #eff0f28d 0%, #0f53ba2c 100%)`,
                }}
              />

              {/* Image Container */}
              <div className="h-56 overflow-hidden relative">
                <img
                  src={project.image || "/placeholder.svg?height=224&width=400&query=project"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white text-sm font-semibold">Project {index + 1}</span>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8 relative z-10">
                <h3 className="text-2xl font-bold mb-3 line-clamp-2" style={{ color: "#0E1428" }}>
                  {project.title}
                </h3>
                <p className="mb-6 leading-relaxed" style={{ color: "var(--color-muted-foreground)" }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 text-sm font-medium rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-105"
                      style={{
                        backgroundColor: "var(--color-primary)",
                        color: "var(--color-primary-foreground)",
                        opacity: 0.8,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-semibold group/link transition-all duration-300"
                  style={{ color: "var(--color-accent)" }}
                >
                  <span>View Project</span>
                  <ExternalLink className="w-5 h-5 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
