import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Briefcase, 
  CheckCircle2, 
  BarChart3, 
  MessageSquare, 
  FileText,
  ArrowRight,
  LayoutDashboard
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl">
          <Image src="/images/logo.png" alt="AgencyCRM Logo" width={32} height={32} className="rounded-md" />
          <span>AgencyCRM</span>
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <a className="text-sm font-medium hover:underline underline-offset-4" href="#features">Features</a>
          <a className="text-sm font-medium hover:underline underline-offset-4" href="#solutions">Solutions</a>
          <a className="text-sm font-medium hover:underline underline-offset-4" href="#pricing">Pricing</a>
        </nav>
        <div className="ml-4">
          <Button size="sm">Get Started</Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image 
              src="/images/hero-bg.png" 
              alt="Hero Background" 
              fill 
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-white" />
          </div>
          
          <div className="container relative z-10 px-4 md:px-6 mx-auto text-center">
            <Badge variant="outline" className="mb-4 py-1 px-4 text-sm font-medium border-teal-200 bg-teal-50 text-teal-700">
              The #1 CRM for Digital Agencies
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-slate-900">
              Manage Clients, Projects & <br className="hidden md:block" />
              <span className="text-teal-600">Growth in One Place</span>
            </h1>
            <p className="max-w-[700px] mx-auto text-slate-600 md:text-xl mb-10">
              The all-in-one SaaS platform designed specifically for digital agencies. 
              Streamline onboarding, track deliverables, and scale your agency with ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8">
                Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="px-8">
                Book a Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-20 bg-slate-50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4">Everything your agency needs</h2>
              <p className="text-slate-600 max-w-[600px] mx-auto">
                Stop juggling multiple tools. AgencyCRM brings your entire workflow into a single, unified dashboard.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Users className="h-10 w-10 text-teal-600" />}
                title="Client Management"
                description="Centralized database for all client contacts, history, and communication."
              />
              <FeatureCard 
                icon={<Briefcase className="h-10 w-10 text-teal-600" />}
                title="Project Tracking"
                description="Visual project boards to track every deliverable from start to finish."
              />
              <FeatureCard 
                icon={<FileText className="h-10 w-10 text-teal-600" />}
                title="Invoicing & Billing"
                description="Automated invoicing and payment tracking integrated with your projects."
              />
              <FeatureCard 
                icon={<MessageSquare className="h-10 w-10 text-teal-600" />}
                title="Client Portal"
                description="White-labeled portal for clients to view progress and share documents."
              />
              <FeatureCard 
                icon={<BarChart3 className="h-10 w-10 text-teal-600" />}
                title="Agency Analytics"
                description="Deep insights into agency performance, profitability, and team capacity."
              />
              <FeatureCard 
                icon={<LayoutDashboard className="h-10 w-10 text-teal-600" />}
                title="Lead Pipeline"
                description="Manage your sales funnel and convert more leads into long-term clients."
              />
            </div>
          </div>
        </section>

        {/* Social Proof / Stats */}
        <section className="py-20 border-y bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-teal-600 mb-2">500+</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Agencies</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-teal-600 mb-2">10k+</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Projects</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-teal-600 mb-2">$50M+</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Invoiced</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-teal-600 mb-2">99.9%</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Uptime</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-teal-900 text-white">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-6">Ready to scale your agency?</h2>
            <p className="text-teal-100 max-w-[600px] mx-auto mb-10 text-lg">
              Join hundreds of digital agencies that have streamlined their operations with AgencyCRM.
            </p>
            <Button size="lg" className="bg-white text-teal-900 hover:bg-teal-50 px-10 font-bold">
              Get Started Now
            </Button>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t bg-slate-50">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Image src="/images/logo.png" alt="AgencyCRM Logo" width={24} height={24} className="rounded-sm" />
            <span>AgencyCRM</span>
          </div>
          <p className="text-sm text-slate-500">
            © 2025 AgencyCRM Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-slate-500 hover:text-teal-600">Privacy Policy</a>
            <a href="#" className="text-sm text-slate-500 hover:text-teal-600">Terms of Service</a>
            <a href="#" className="text-sm text-slate-500 hover:text-teal-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="border-none shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
      <CardHeader>
        <div className="mb-4">{icon}</div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-slate-600 text-base">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
