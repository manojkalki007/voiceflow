
import Link from "next/link"
import Image from "next/image"
import { Mic2, PhoneCall, Zap, BarChart3, ShieldCheck, Globe, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
            <Mic2 className="size-6" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tighter">VoiceFlow AI</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#solutions">
            Solutions
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#pricing">
            Pricing
          </Link>
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none max-w-4xl mx-auto">
                  Automate Your Business Calls with <span className="text-primary">AI Voice Agents</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl dark:text-gray-400 mt-4">
                  Deploy conversational AI agents that talk like humans. Run campaigns, capture leads, and integrate with your CRM—all in one platform.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-8">
                <Button size="lg" className="h-12 px-8 text-lg font-semibold shadow-xl shadow-primary/20">
                  <Link href="/dashboard" className="flex items-center gap-2">
                    Start Building <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="h-12 px-8 text-lg font-semibold">
                  Book a Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-12 lg:grid-cols-3">
              {[
                {
                  title: "Human-Like Voice AI",
                  desc: "State-of-the-art TTS and STT from ElevenLabs, Deepgram, and OpenAI for crystal clear conversations.",
                  icon: Mic2,
                  color: "bg-blue-100 text-blue-600"
                },
                {
                  title: "Smart Campaign Manager",
                  desc: "Upload CSVs, schedule calls, and track progress with real-time success metrics and lead scoring.",
                  icon: BarChart3,
                  color: "bg-purple-100 text-purple-600"
                },
                {
                  title: "Instant CRM Sync",
                  desc: "Seamlessly push leads and call summaries to Salesforce, Zoho, and HubSpot in real-time.",
                  icon: ShieldCheck,
                  color: "bg-green-100 text-green-600"
                }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-all">
                  <div className={`${feature.color} p-3 rounded-xl mb-6`}>
                    <feature.icon className="size-8" />
                  </div>
                  <h3 className="text-xl font-bold font-headline mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground overflow-hidden relative">
          <div className="container px-4 md:px-6 mx-auto relative z-10">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
                  Scale your operations without adding headcount
                </h2>
                <p className="text-primary-foreground/80 md:text-xl leading-relaxed">
                  VoiceFlow AI agents handle 24/7 support, outbound prospecting, and appointment scheduling so your team can focus on closing deals.
                </p>
                <ul className="space-y-3">
                  {[
                    "99.9% Telephony Uptime",
                    "Multi-language Support (40+)",
                    "Real-time Sentiment Analysis",
                    "Custom Voice Cloning"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Zap className="size-5 text-secondary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" size="lg" className="mt-4 font-bold h-12">
                  Explore Enterprise Solutions
                </Button>
              </div>
              <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden border-8 border-white/10 shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/voiceflow-ui/1000/800"
                  alt="VoiceFlow Dashboard"
                  fill
                  className="object-cover"
                  data-ai-hint="dashboard analytics"
                />
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2" />
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 border-t">
          <div className="container px-4 md:px-6 mx-auto text-center space-y-8">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
              Ready to automate your voice communication?
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="h-12 px-8 text-lg font-bold">
                Get Started for Free
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8 text-lg">
                View Pricing
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              No credit card required. Start with 10 free minutes.
            </p>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-8 w-full shrink-0 items-center px-4 md:px-6 border-t bg-slate-50">
        <p className="text-xs text-muted-foreground">© 2024 VoiceFlow AI Inc. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy Policy
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Telephony Compliance
          </Link>
        </nav>
      </footer>
    </div>
  )
}
