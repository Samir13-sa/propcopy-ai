import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, Clock, Megaphone, Sparkles, FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PropCopy AI — Property listings & ads in seconds" },
      { name: "description", content: "PropCopy AI writes polished property listings and social media ads for real estate agents in seconds." },
      { property: "og:title", content: "PropCopy AI — Property listings & ads in seconds" },
      { property: "og:description", content: "Polished listings and social ads for real estate agents, written in seconds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  { icon: Building2, title: "Add property details", text: "Beds, baths, square footage, location and the features that make it special." },
  { icon: Sparkles, title: "Let AI write", text: "PropCopy crafts a compelling listing description and ready-to-post social ads." },
  { icon: Megaphone, title: "Copy & publish", text: "Paste it into the MLS, Instagram or Facebook. Every version is saved for later." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background bg-hero">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-primary">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <FileText className="h-4 w-4" />
          </span>
          PropCopy AI
        </Link>
        <Button asChild variant="ghost">
          <Link to="/auth">Log in</Link>
        </Button>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="py-16 text-center md:py-28">
          <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 text-accent" /> Listings written in under 10 seconds
          </p>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-tight text-primary md:text-6xl">
            Property copy that sells, <span className="text-accent">written for you.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            PropCopy AI turns a few property details into polished MLS listings and scroll-stopping social media ads — so you can spend time with clients, not keyboards.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/auth" search={{ mode: "signup" }}>
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground">3 free generations · no card needed</p>
          </div>
        </section>

        <section className="grid gap-6 pb-24 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-2xl border bg-card p-8 shadow-soft">
              <div className="mb-5 flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <span className="font-display text-3xl text-border">0{i + 1}</span>
              </div>
              <h2 className="font-display text-xl font-semibold text-primary">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} PropCopy AI
      </footer>
    </div>
  );
}
