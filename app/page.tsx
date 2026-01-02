import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            I build backend systems that{" "}
            <span className="text-primary">don't break</span> when users show up.
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
            Top-rated Laravel, Full-Stack, and DevOps engineer with 7+ years of
            experience. I turn broken systems into reliable, scalable solutions.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button size="lg" asChild>
              <a href="/contact">Book a Call</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/case-studies">View Case Studies</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Proof Strip */}
      <section className="border-y bg-muted/50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold">Top Rated</div>
              <div className="text-sm text-muted-foreground">Upwork</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">7+ Years</div>
              <div className="text-sm text-muted-foreground">Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">SaaS & APIs</div>
              <div className="text-sm text-muted-foreground">Specialized</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">Global</div>
              <div className="text-sm text-muted-foreground">Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="container mx-auto px-4 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            What I Actually Do
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Not buzzwords. Real outcomes.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Backend Systems That Scale</CardTitle>
              <CardDescription>
                Architecture that grows with your business, not against it.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Laravel Rescue & Performance</CardTitle>
              <CardDescription>
                Fix broken systems, optimize slow queries, refactor legacy code.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>API Integrations & Automation</CardTitle>
              <CardDescription>
                Connect systems, automate workflows, build reliable APIs.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>DevOps & CI/CD</CardTitle>
              <CardDescription>
                Deploy with confidence. Zero-downtime deployments, automated testing.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Long-term Partnerships</CardTitle>
              <CardDescription>
                Not just a contractor. A technical partner who owns outcomes.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-y bg-muted/50">
        <div className="container mx-auto px-4 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              If your system is slow, unstable, or duct-taped — let's fix it.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Book a call to discuss your project. No fluff, just solutions.
            </p>
            <div className="mt-10">
              <Button size="lg" asChild>
                <a href="/contact">Get Started</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
