"use client";

import Link from "next/link";
import {
  BookOpen,
  Brain,
  FileQuestion,
  BarChart3,
  Upload,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Zap,
  Award,
  Clock,
  Calendar } from
"lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle } from
"@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-b from-white to-neutral-50"
      data-oid="c_ot-a:">

      {/* Navigation */}
      <nav
        className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-neutral-200 z-50"
        data-oid="p87e6lz">

        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          data-oid="5z74v8n">

          <div
            className="flex justify-between items-center h-16"
            data-oid="qhq.p5z">

            <div className="flex items-center gap-2" data-oid="-1qr_hf">
              <div
                className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center"
                data-oid="egnf6kk">

                <span
                  className="text-white font-bold text-xl"
                  data-oid="aruqzn-">

                  E
                </span>
              </div>
              <span
                className="font-display font-bold text-2xl bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent"
                data-oid="-6103bq">

                EduAI
              </span>
            </div>

            <div
              className="hidden md:flex items-center gap-8"
              data-oid="svbqn:n">

              <Link
                href="#features"
                className="text-neutral-700 hover:text-primary-600 font-medium"
                data-oid="4jzlbui">

                Features
              </Link>
              <Link
                href="#how-it-works"
                className="text-neutral-700 hover:text-primary-600 font-medium"
                data-oid="a1b7im.">

                How It Works
              </Link>
              <Link
                href="#pricing"
                className="text-neutral-700 hover:text-primary-600 font-medium"
                data-oid="3o7rhor">

                Pricing
              </Link>
            </div>

            <div className="flex items-center gap-3" data-oid="p.fn3.s">
              <Link href="/login" data-oid="9:i39it">
                <Button variant="ghost" data-oid="9j4lonc">
                  Login
                </Button>
              </Link>
              <Link href="/register" data-oid="7xfpghr">
                <Button data-oid="kh5yl:o">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8" data-oid="nujpr83">
        <div className="max-w-7xl mx-auto" data-oid="iqen97g">
          <div className="text-center max-w-4xl mx-auto" data-oid="zpu4nq1">
            <Badge variant="primary" className="mb-4" data-oid="yitu8mm">
              <Sparkles className="h-3 w-3 mr-1" data-oid="3m1h97f" />
              AI-Powered Learning Platform
            </Badge>

            <h1
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 mb-6"
              data-oid="4buqui-">

              Transform Your Learning with{" "}
              <span
                className="bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 bg-clip-text text-transparent"
                data-oid="luo0bw8">

                AI Intelligence
              </span>
            </h1>

            <p
              className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto"
              data-oid="ko7njgp">

              Upload books, generate quizzes instantly, get AI-powered answers,
              and receive automated grading. The future of education is here.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              data-oid="z.qq9qi">

              <Link href="/register" data-oid="-_9xxkh">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  data-oid="2d1:amy">

                  Start Learning Free
                  <ArrowRight className="ml-2 h-5 w-5" data-oid="ox4ggwd" />
                </Button>
              </Link>
              <Link href="#demo" data-oid="6u2e3tt">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                  data-oid="-9xioa6">

                  Watch Demo
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto"
              data-oid="tkqk:rq">

              <div data-oid="qw71w1c">
                <div
                  className="text-3xl font-bold text-primary-600"
                  data-oid="584.plk">

                  50K+
                </div>
                <div
                  className="text-sm text-neutral-600 mt-1"
                  data-oid="vtk44ss">

                  Active Students
                </div>
              </div>
              <div data-oid="lw4ff8d">
                <div
                  className="text-3xl font-bold text-primary-600"
                  data-oid="lio:lzu">

                  10K+
                </div>
                <div
                  className="text-sm text-neutral-600 mt-1"
                  data-oid="h1jau1u">

                  Teachers
                </div>
              </div>
              <div data-oid=":40vdt.">
                <div
                  className="text-3xl font-bold text-primary-600"
                  data-oid="uxigr83">

                  1M+
                </div>
                <div
                  className="text-sm text-neutral-600 mt-1"
                  data-oid="mf.szx0">

                  Quizzes Generated
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
        data-oid="8-_2nbl">

        <div className="max-w-7xl mx-auto" data-oid="ohlw8fr">
          <div className="text-center mb-16" data-oid="7:oqzsj">
            <h2
              className="font-display text-4xl font-bold text-neutral-900 mb-4"
              data-oid="joiqemx">

              Powerful Features for Modern Learning
            </h2>
            <p
              className="text-lg text-neutral-600 max-w-2xl mx-auto"
              data-oid="9b-.9.p">

              Everything you need to enhance education with artificial
              intelligence
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            data-oid="31ipiho">

            <FeatureCard
              icon={Upload}
              title="Smart Book Upload"
              description="Upload PDFs, DOCX, or EPUB files. Our AI instantly processes and indexes your content for easy access."
              color="primary"
              data-oid="zp:5hq-" />


            <FeatureCard
              icon={Brain}
              title="AI Q&A Assistant"
              description="Ask questions about any topic. Get instant, accurate answers with source citations from your materials."
              color="secondary"
              data-oid="lgkfj8e" />


            <FeatureCard
              icon={FileQuestion}
              title="Auto Quiz Generation"
              description="Generate custom quizzes from any chapter or topic in seconds. Multiple question types supported."
              color="accent"
              data-oid="apqdzw." />


            <FeatureCard
              icon={BarChart3}
              title="Smart Analytics"
              description="Track performance, identify weak areas, and monitor progress with detailed visual reports."
              color="primary"
              data-oid="21h:jpg" />


            <FeatureCard
              icon={Zap}
              title="Instant Grading"
              description="Automated grading for objective questions. AI-assisted grading for subjective answers."
              color="secondary"
              data-oid="m2s-rj3" />


            <FeatureCard
              icon={Award}
              title="Study Tools"
              description="Generate summaries, flashcards, and mind maps automatically from your study materials."
              color="accent"
              data-oid="rh720zv" />

          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="py-20 px-4 sm:px-6 lg:px-8"
        data-oid="-ruegg9">

        <div className="max-w-7xl mx-auto" data-oid="0sskp_j">
          <div className="text-center mb-16" data-oid="dpx0p52">
            <h2
              className="font-display text-4xl font-bold text-neutral-900 mb-4"
              data-oid="m3-v0-_">

              How It Works
            </h2>
            <p className="text-lg text-neutral-600" data-oid="-2.x1gg">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8" data-oid="c3qakz1">
            <StepCard
              number={1}
              title="Upload Your Books"
              description="Drag and drop your study materials. We support PDF, DOCX, TXT, and EPUB formats."
              icon={Upload}
              data-oid="xwonqdm" />


            <StepCard
              number={2}
              title="Generate & Learn"
              description="Create quizzes, ask questions, and get AI-powered summaries instantly from your content."
              icon={Sparkles}
              data-oid="hsuys8o" />


            <StepCard
              number={3}
              title="Track Progress"
              description="View detailed analytics, monitor performance, and identify areas for improvement."
              icon={BarChart3}
              data-oid="hd59ypk" />

          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
        data-oid=":.bf5_2">

        <div className="max-w-7xl mx-auto" data-oid="-5nv3r1">
          <div className="text-center mb-16" data-oid="d:azm8m">
            <h2
              className="font-display text-4xl font-bold text-neutral-900 mb-4"
              data-oid="b605l47">

              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-neutral-600" data-oid="6odp7si">
              Choose the plan that works best for you
            </p>
          </div>

          <div
            className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
            data-oid="odu6xgz">

            <PricingCard
              name="Free"
              price="$0"
              description="Perfect for trying out"
              features={[
              "Upload up to 5 books",
              "Generate 10 quizzes/month",
              "Basic AI Q&A",
              "Standard analytics"]
              }
              data-oid="ecuz-gm" />


            <PricingCard
              name="Premium Student"
              price="$9.99"
              description="For serious learners"
              features={[
              "Unlimited book uploads",
              "Unlimited quiz generation",
              "Advanced AI Q&A",
              "Detailed analytics",
              "Study tools (flashcards, summaries)",
              "Priority support"]
              }
              featured
              data-oid="c832715" />


            <PricingCard
              name="Premium Teacher"
              price="$19.99"
              description="For educators"
              features={[
              "Everything in Student plan",
              "Manage multiple classes",
              "Grade student submissions",
              "Question paper generator",
              "Class analytics & reports",
              "Bulk operations"]
              }
              data-oid="5zyz:_q" />

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" data-oid="3-9fjkx">
        <div className="max-w-4xl mx-auto text-center" data-oid="h:cmcn:">
          <div
            className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 shadow-xl"
            data-oid="qv-w9b1">

            <h2
              className="font-display text-3xl md:text-4xl font-bold text-white mb-4"
              data-oid="krnqgof">

              Ready to Transform Your Learning?
            </h2>
            <p className="text-xl text-primary-100 mb-8" data-oid="b3yfht2">
              Join thousands of students and teachers already using EduAI
            </p>
            <Link href="/register" data-oid="lk4jpup">
              <Button
                size="lg"
                className="bg-white text-primary-700 hover:bg-neutral-100"
                data-oid="u.xbdih">

                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" data-oid="hygagt7" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="bg-neutral-900 text-neutral-300 py-12 px-4 sm:px-6 lg:px-8"
        data-oid="nw6lylk">

        <div className="max-w-7xl mx-auto" data-oid="0ahvp-a">
          <div className="grid md:grid-cols-4 gap-8" data-oid="0sk1dy4">
            <div data-oid="an8jj38">
              <div className="flex items-center gap-2 mb-4" data-oid="-gw4f:t">
                <div
                  className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center"
                  data-oid="6quwauw">

                  <span className="text-white font-bold" data-oid="60iiq-8">
                    E
                  </span>
                </div>
                <span
                  className="font-display font-bold text-xl text-white"
                  data-oid="q9lbn6_">

                  EduAI
                </span>
              </div>
              <p className="text-sm text-neutral-400" data-oid="ir296af">
                AI-powered education platform for the future of learning.
              </p>
            </div>

            <div data-oid="i:-acfk">
              <h3 className="font-semibold text-white mb-4" data-oid="dt5euth">
                Product
              </h3>
              <ul className="space-y-2 text-sm" data-oid="_dlgpse">
                <li data-oid="e.tvacm">
                  <Link
                    href="#features"
                    className="hover:text-white"
                    data-oid="8hyqmhx">

                    Features
                  </Link>
                </li>
                <li data-oid="vdsy3to">
                  <Link
                    href="#pricing"
                    className="hover:text-white"
                    data-oid="a8.i35_">

                    Pricing
                  </Link>
                </li>
                <li data-oid="3di2qew">
                  <Link
                    href="#"
                    className="hover:text-white"
                    data-oid="8gfpa:e">

                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div data-oid="eqdpbwe">
              <h3 className="font-semibold text-white mb-4" data-oid="p2_7ci7">
                Company
              </h3>
              <ul className="space-y-2 text-sm" data-oid="n9pms0q">
                <li data-oid="o9ednbt">
                  <Link
                    href="#"
                    className="hover:text-white"
                    data-oid="5._7iyv">

                    About
                  </Link>
                </li>
                <li data-oid="nxoqqwr">
                  <Link
                    href="#"
                    className="hover:text-white"
                    data-oid="h41mpl2">

                    Blog
                  </Link>
                </li>
                <li data-oid=".-cn6ie">
                  <Link
                    href="#"
                    className="hover:text-white"
                    data-oid="edoswdj">

                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div data-oid="kghc1hi">
              <h3 className="font-semibold text-white mb-4" data-oid="b4_2:pl">
                Support
              </h3>
              <ul className="space-y-2 text-sm" data-oid="7z-.dah">
                <li data-oid=".s320ln">
                  <Link
                    href="#"
                    className="hover:text-white"
                    data-oid="qbrdad2">

                    Help Center
                  </Link>
                </li>
                <li data-oid="0h6c:0d">
                  <Link
                    href="#"
                    className="hover:text-white"
                    data-oid="r0.fzik">

                    Contact
                  </Link>
                </li>
                <li data-oid="87b0x_2">
                  <Link
                    href="#"
                    className="hover:text-white"
                    data-oid="fbj7q:y">

                    Privacy
                  </Link>
                </li>
                <li data-oid="7uy37ik">
                  <Link
                    href="#"
                    className="hover:text-white"
                    data-oid="5fe98zz">

                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="border-t border-neutral-800 mt-12 pt-8 text-center text-sm text-neutral-400"
            data-oid="8mwgzt:">

            © 2024 EduAI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>);

}

interface FeatureCardProps {
  icon: React.ComponentType<{className?: string;}>;
  title: string;
  description: string;
  color: "primary" | "secondary" | "accent";
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  color
}: FeatureCardProps) {
  const colorClasses = {
    primary: "from-primary-500 to-primary-600",
    secondary: "from-secondary-500 to-secondary-600",
    accent: "from-accent-500 to-accent-600"
  };

  return (
    <Card
      className="border-2 hover:border-primary-200 transition-all"
      data-oid="n-k3_2z">

      <CardHeader data-oid="iwjh0ck">
        <div
          className={`h-12 w-12 rounded-lg bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center mb-4`}
          data-oid="1u:.brt">

          <Icon className="h-6 w-6 text-white" data-oid="6_6w7r3" />
        </div>
        <CardTitle className="text-xl" data-oid="vkbh85g">
          {title}
        </CardTitle>
        <CardDescription className="text-base" data-oid="6aamjtn">
          {description}
        </CardDescription>
      </CardHeader>
    </Card>);

}

interface StepCardProps {
  number: number;
  title: string;
  description: string;
  icon: React.ComponentType<{className?: string;}>;
}

function StepCard({ number, title, description, icon: Icon }: StepCardProps) {
  return (
    <div className="relative" data-oid="h8g407s">
      <div
        className="flex flex-col items-center text-center"
        data-oid="o7_khy2">

        <div
          className="h-16 w-16 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center text-white text-2xl font-bold mb-4"
          data-oid="f_vckjt">

          {number}
        </div>
        <Icon className="h-8 w-8 text-primary-600 mb-4" data-oid="-it-x6z" />
        <h3
          className="font-display text-xl font-semibold text-neutral-900 mb-2"
          data-oid="hheizki">

          {title}
        </h3>
        <p className="text-neutral-600" data-oid="73p4d_y">
          {description}
        </p>
      </div>
    </div>);

}

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
}

function PricingCard({
  name,
  price,
  description,
  features,
  featured
}: PricingCardProps) {
  return (
    <Card
      className={
      featured ? "border-2 border-primary-600 shadow-xl scale-105" : ""
      }
      data-oid="hes_:fn">

      <CardHeader data-oid="p67yq4u">
        {featured &&
        <Badge variant="primary" className="w-fit mb-2" data-oid="_59:wx7">
            Most Popular
          </Badge>
        }
        <CardTitle className="text-2xl" data-oid="rrgx40:">
          {name}
        </CardTitle>
        <CardDescription data-oid="iwb_v.9">{description}</CardDescription>
        <div className="mt-4" data-oid="6nyl_64">
          <span
            className="text-4xl font-bold text-neutral-900"
            data-oid="quvb-tm">

            {price}
          </span>
          <span className="text-neutral-600" data-oid="n0_zxpg">
            /month
          </span>
        </div>
      </CardHeader>
      <CardContent data-oid="y8bcxwf">
        <ul className="space-y-3 mb-6" data-oid="qnlfck5">
          {features.map((feature, index) =>
          <li
            key={index}
            className="flex items-start gap-3"
            data-oid="v6yh65i">

              <CheckCircle
              className="h-5 w-5 text-secondary-500 flex-shrink-0 mt-0.5"
              data-oid="l:gkmor" />

              <span className="text-neutral-700" data-oid="-_1f:h7">
                {feature}
              </span>
            </li>
          )}
        </ul>
        <Button
          className="w-full"
          variant={featured ? "primary" : "outline"}
          data-oid="lajap:r">

          Get Started
        </Button>
      </CardContent>
    </Card>);

}