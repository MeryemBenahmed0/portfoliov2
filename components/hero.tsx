export default function Hero() {
  return (
   
<section
  className="min-h-screen flex items-center justify-center pt-20 px-6 text-white"
  style={{
    backgroundImage: "url('/heroo.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
<div className="max-w-4xl w-full p-6 rounded-lg backdrop-blur-[5px] hover:backdrop-blur-[20px] transition-all duration-300"
     style={{ backgroundColor: "rgba(27, 61, 141, 0.6)" }}>


    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          UI/UX Designer & Developer
        </h1>
        <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
          Crafting pixel-perfect digital experiences that blend thoughtful design with robust engineering. I create
          interfaces that are both beautiful and functional.
        </p>
        <div className="flex gap-4">
          <a
            href="#projects"
            className="bg-[#0F52BA] text-primary-foreground px-6 py-3 rounded-md hover:opacity-90 transition font-medium"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="bg-[#0F52BA] text-primary-foreground px-6 py-3 rounded-md hover:opacity-90 transition font-medium"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center">
        <div
          className="w-64 h-64 rounded-2xl bg-cover bg-center transition-all duration-500 hover:blur-sm"
          style={{ backgroundImage: "url('/téléchargement (19).jpg')" }}
        ></div>
      </div>
    </div>
  </div>
</section>

  )
}
