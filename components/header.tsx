export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-background/8 backdrop-blur-md border-b border-border z-50">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-primary">meryem BENAHMED</div>
        <div className="hidden md:flex gap-8">
          <a href="#projects" className="text-muted-foreground hover:text-foreground transition">
            Projects
          </a>
          <a href="#skills" className="text-muted-foreground hover:text-foreground transition">
            Skills
          </a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground transition">
            Contact
          </a>
        </div>
        <a
          href="/cv.pdf"
          download
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition"
        >
          Download CV
        </a>
      </nav>
    </header>
  )
}
