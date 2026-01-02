import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-8">
          {/* Left Column - Content */}
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              <span className="block">Hi, I'm </span>
              <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                Your Name
              </span>
            </h1>
            
            <h2 className="text-xl font-medium text-muted-foreground sm:text-2xl">
              Web Developer & Designer
            </h2>
            
            <p className="mx-auto max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              I build exceptional digital experiences with modern web technologies.
              Focused on creating beautiful, responsive, and user-friendly applications.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link 
                href="/projects"
                className="rounded-md bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
              >
                View My Work
              </Link>
              <Link
                href="/contact"
                className="rounded-md bg-foreground/5 px-6 py-3 text-center text-sm font-medium text-foreground shadow-sm hover:bg-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/20 sm:text-base"
              >
                Contact Me
              </Link>
            </div>
          </div>
          
          {/* Right Column - Image/Illustration */}
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 blur-3xl"></div>
            <div className="relative flex h-full w-full items-center justify-center">
              <div className="h-4/5 w-4/5 overflow-hidden rounded-full border-4 border-primary/20 bg-background/50 backdrop-blur-sm">
                {/* Replace with your image */}
                <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                  <span className="text-sm">Your Photo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills/Technologies Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Technologies I Work With
          </h2>
          
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {[
              { name: 'Next.js', icon: '⚡' },
              { name: 'React', icon: '⚛️' },
              { name: 'TypeScript', icon: '📘' },
              { name: 'Tailwind CSS', icon: '🎨' },
              { name: 'Node.js', icon: '🟢' },
              { name: 'Git', icon: '🔀' },
            ].map((tech) => (
              <div 
                key={tech.name}
                className="flex flex-col items-center justify-center space-y-2 rounded-lg bg-background p-6 text-center shadow-sm transition-all hover:scale-105 hover:shadow-md"
              >
                <span className="text-3xl">{tech.icon}</span>
                <span className="font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            I'm currently available for freelance work. Let's build something amazing together!
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-lg"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
