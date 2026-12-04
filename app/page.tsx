import Image from "next/image";

export default function Home() {
  return (
    <main id="main" className="flex justify-center px-4 py-10 md:py-20 bg-neutral-50 text-neutral-900">
      <div className="w-full max-w-2xl space-y-12">
        <a href="#main" aria-label="Juan Villarreal home" className="inline-block text-3xl font-extrabold tracking-[-0.1em]">
          jv<span className="text-[#316348]">.</span>
        </a>
        <section className="space-y-4">
          <Image
            src="https://github.com/xocelot.png"
            alt="Juan Villarreal"
            width={80}
            height={80}
            unoptimized
            className="w-20 h-20 rounded-full border border-neutral-300"
          />

          <div className="space-y-3">
            <h1 className="intro-title">
              I’m Juan.
              <br />
              Technical Creator · DevRel · Growth
            </h1>

            <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
              I&apos;m a DevRel and Web3 growth operator with a software
              engineering background. I turn complex infrastructure into
              technical content that drives developer adoption and community
              engagement. Currently producing videos on agentic workflows, MCP
              and coding agents at Hackmamba. Built a 100K+ audience from zero,
              turning technical documentation into videos, tutorials and campaigns.
            </p>
            <a href="/JuanVillarreal_resume.pdf" download className="inline-flex min-h-10 items-center justify-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-neutral-100">
              Download resume
            </a>
          </div>
        </section>

        <section id="content">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold leading-snug text-neutral-900">Content</h2>
            <p className="text-sm leading-relaxed text-neutral-600">
              Technical walkthroughs on AI agents, MCP integrations, developer tools
              and blockchain infrastructure. 20+ videos delivered, with 50K+ views
              across all channels.
            </p>
          </div>
          <div className="mt-5 overflow-hidden rounded-xl border border-neutral-200 bg-white">
            <iframe
              src="https://www.youtube-nocookie.com/embed/0g-qnMqwXvs?start=34"
              title="How to Add Real-Time News Search to Claude Code (Live Demo)"
              className="aspect-video w-full border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <p className="p-4 text-sm">
              <a
                href="https://www.youtube.com/watch?v=0g-qnMqwXvs&t=34s"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Adding real-time news search to Claude Code · Hackmamba
              </a>
            </p>
          </div>
        </section>

        <section className="space-y-4" id="projects">
          <h2 className="text-2xl font-semibold leading-snug text-neutral-900">
            Projects
          </h2>

          <div className="space-y-3">
            <a
              href="https://www.youtube.com/channel/UCGu6O9-vlYHWZT6SFIpp4Kw"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-100 hover:shadow-md hover:-translate-y-[2px] transition-all duration-200"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
                <span className="font-semibold">Hackmamba — Technical Videos</span>
                <span>2026–Now</span>
              </div>
              <p className="text-sm mt-1 text-neutral-800">
                Hands-on software videos covering agentic workflows, MCP servers,
                Claude Code and AI developer tools. From building the demo to
                explaining it on camera.
              </p>
            </a>

            {/* Progressive dApp */}
            <a
              href="https://simple-dapp-lemon.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-100 hover:shadow-md hover:-translate-y-[2px] transition-all duration-200"
            >
              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span className="font-semibold flex items-center gap-1">
                  Progressive dApp
                </span>
                <span>2025–Now</span>
              </div>
              <p className="text-sm mt-1 text-neutral-800">
                Progressive dApp with multiple smart contract implementations
                built step by step.
              </p>
            </a>

            {/* Tiny Scouts */}
            <a
              href="https://x.com/thescoutsnft"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-100 hover:shadow-md hover:-translate-y-[2px] transition-all duration-200"
            >
              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span className="font-semibold flex items-center gap-1">
                  Tiny Scouts{" "}
                </span>
                <span>2021–2023</span>
              </div>
              <p className="text-sm mt-1 text-neutral-800">
                NFT collection that sold out in 7 minutes and later migrated to
                Polygon. Led development, launch strategy and community growth.
              </p>
            </a>

            {/* Kujira Network */}
            <a
              href="https://x.com/RujiraAcademy/status/1750519159455424916"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-100 hover:shadow-md hover:-translate-y-[2px] transition-all duration-200"
            >
              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span className="font-semibold flex items-center gap-1">
                  Kujira Network (Ambassador){" "}
                </span>
                <span>2024</span>
              </div>
              <p className="text-sm mt-1 text-neutral-800">
                Developer education and video tutorials covering wallets,
                onboarding and DeFi products in the Kujira ecosystem.
              </p>
            </a>

            {/* Bircle AI */}
            <a
              href="https://bircle.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-100 hover:shadow-md hover:-translate-y-[2px] transition-all duration-200"
            >
              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span className="font-semibold flex items-center gap-1">
                  Bircle AI — LLM Dashboard{" "}
                </span>
                <span>2022–2024</span>
              </div>
              <p className="text-sm mt-1 text-neutral-800">
                Internal dashboards for monitoring LLM chatbots, built with
                Next.js and TypeScript.
              </p>
            </a>
          </div>
        </section>

        <section className="space-y-4" id="skills">
          <h2 className="text-2xl font-semibold leading-snug text-neutral-900">Skills</h2>
          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-4">
            {[
              { title: "Technical Content & DevRel", items: ["Technical videos", "Developer tutorials", "Technical demos", "Technical writing", "Developer education", "Developer advocacy"] },
              { title: "AI & Developer Tools", items: ["Agentic workflows", "AI agents", "MCP servers", "Claude Code", "Codex", "OpenRouter", "Playwright", "REST APIs", "SDK integrations"] },
              { title: "Development", items: ["TypeScript", "JavaScript", "Python", "React", "Next.js", "Node.js", "Git", "GitHub"] },
              { title: "Web3 & Growth", items: ["Blockchain infrastructure", "DeFi", "Embedded wallets", "Content strategy", "Audience building", "Community programs", "GTM strategy"] },
            ].map((group) => (
              <div key={group.title} className="grid gap-2 py-4 sm:grid-cols-[160px_1fr] sm:gap-5">
                <h3 className="text-sm font-semibold text-neutral-900">{group.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600">{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4" id="contact">
          <h2 className="text-2xl font-semibold leading-snug text-neutral-900">
            Contact
          </h2>

          <div className="p-4 bg-white border border-neutral-200 rounded-xl space-y-2 text-sm">
            <p>
              Email:{" "}
              <a
                href="mailto:villarrealjm2@gmail.com"
                className="underline underline-offset-4 hover:text-neutral-900"
              >
                villarrealjm2@gmail.com
              </a>
            </p>
            <p>
              GitHub:{" "}
              <a
                href="https://github.com/xocelot"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-neutral-900"
              >
                @xocelot
              </a>
            </p>
            <p>
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/villarreal-juan"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-neutral-900"
              >
                Juan Villarreal
              </a>
            </p>
            <p>
              X:{" "}
              <a
                href="https://x.com/juancetor"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-neutral-900"
              >
                @juancetor
              </a>
            </p>
          </div>
        </section>

        <div className="p-4 bg-white border border-neutral-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-sm text-neutral-700">
            Want to talk about technical content, developer tools or Web3?
          </p>
          <a
            href="https://cal.com/juanvillarreal/15min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Book a call
          </a>
        </div>

        <footer className="py-6 border-t border-neutral-200 text-xs text-neutral-500">
          <p>{new Date().getFullYear()} — Juan Villarreal</p>
          <p>Technical software videos, developer education and Web3 growth.</p>
        </footer>
      </div>
    </main>
  );
}
