import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Code2,
  Globe2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Zap,
} from "lucide-react";

const SERVICES = [
  {
    icon: MessageSquare,
    title: "Bulk SMS Campaigns",
    description:
      "Send promotional, informational, and festival offer SMS to thousands of customers across Nepal in both English and Nepali (Unicode).",
  },
  {
    icon: ShieldCheck,
    title: "OTP & Transactional SMS",
    description:
      "High-priority routing for login verification, 2FA, password resets, and banking alerts with sub-second delivery.",
  },
  {
    icon: Code2,
    title: "SMS Gateway REST API",
    description:
      "Clean HTTP/JSON API that integrates smoothly with PHP, Laravel, Node.js, Python, Java, WordPress, and custom business software.",
  },
  {
    icon: Server,
    title: "SMPP v3.4 Connectivity",
    description:
      "Dedicated high-throughput SMPP transceiver binds for aggregators, telecom partners, and enterprise messaging workloads.",
  },
  {
    icon: Lock,
    title: "Branded Sender ID",
    description:
      "Send messages using your registered company or brand name (e.g., YOURBRAND) so customers immediately recognize and trust your alerts.",
  },
  {
    icon: Zap,
    title: "Real-Time Delivery Reports",
    description:
      "Track every SMS from submission to handset delivery with instant DLR webhook callbacks and detailed logs.",
  },
];

const SOLUTIONS = [
  {
    icon: ShoppingBag,
    title: "E-Commerce & Online Stores",
    points: [
      "Order confirmation & COD verification SMS",
      "Dispatch, courier & delivery status updates",
      "Cart recovery & seasonal sale campaigns",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps & SaaS Platforms",
    points: [
      "Fast phone number OTP signup & login",
      "Booking, ride & appointment notifications",
      "Automated user onboarding & security alerts",
    ],
  },
  {
    icon: Landmark,
    title: "Banks, Finance & Cooperatives",
    points: [
      "Instant deposit, withdrawal & balance alerts",
      "EMI & loan installment due reminders",
      "Secure OTP for mobile & internet banking",
    ],
  },
  {
    icon: GraduationCap,
    title: "Schools, Colleges & Consultancies",
    points: [
      "Daily student attendance alerts to parents",
      "Exam schedules, results & fee reminders",
      "Urgent holiday & emergency broadcasts",
    ],
  },
  {
    icon: Layers,
    title: "ERP, CRM & Billing Software",
    points: [
      "Automated invoice & payment receipt SMS",
      "Support ticket & service status updates",
      "Subscription renewal & expiry reminders",
    ],
  },
  {
    icon: HeartPulse,
    title: "Hospitals, Clinics & Labs",
    points: [
      "Doctor appointment booking confirmations",
      "Lab test & diagnostic report ready alerts",
      "Follow-up visit & health camp reminders",
    ],
  },
];

const FAQS = [
  {
    q: "Which mobile networks in Nepal are supported?",
    a: "WebstudioSMS supports all major Nepali telecom operators including Nepal Telecom (NTC) and Ncell, ensuring reliable delivery nationwide.",
  },
  {
    q: "Can we integrate WebstudioSMS with our website, mobile app, or billing software?",
    a: "Yes. You can integrate using our simple HTTP REST API (compatible with PHP, Laravel, Node.js, Python, WordPress/WooCommerce, and mobile apps) or via SMPP v3.4 for high-volume software.",
  },
  {
    q: "Do you support Nepali Unicode SMS?",
    a: "Yes, our gateway fully supports Nepali Unicode (Devanagari) messages as well as standard English text.",
  },
  {
    q: "Can we use our own company name as the Sender ID?",
    a: "Yes. Businesses can apply for a branded alphanumeric Sender ID (subject to operator approval and compliance guidelines in Nepal).",
  },
  {
    q: "How do we check if an SMS was delivered?",
    a: "Every message includes real-time Delivery Reports (DLR) pushed automatically to your application via webhook callbacks or viewable in your account logs.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-blue-400" />
              Kathmandu, Nepal
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-blue-400" />
              support@webstudiosms.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span>Direct NTC &amp; Ncell Connectivity</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-700 text-white flex items-center justify-center font-bold text-sm shadow-sm">
              WS
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900">
                WebstudioSMS
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500 -mt-1">
                Nepal SMS Gateway
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-blue-700 transition">
              Services
            </a>
            <a href="#solutions" className="hover:text-blue-700 transition">
              Solutions
            </a>
            <a href="#faq" className="hover:text-blue-700 transition">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="mailto:support@webstudiosms.com?subject=WebstudioSMS%20Inquiry"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 transition"
            >
              Contact Sales
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Trusted Bulk SMS &amp; API Platform in Nepal
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
                Reliable Bulk SMS, OTP &amp; Gateway API for{" "}
                <span className="text-blue-700">Nepali Businesses &amp; Software</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Connect your mobile apps, e-commerce websites, ERP systems, schools, and
                financial institutions directly to{" "}
                <strong className="text-slate-800">Nepal Telecom (NTC)</strong> and{" "}
                <strong className="text-slate-800">Ncell</strong> with fast delivery,
                branded Sender IDs, and real-time delivery reports.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#solutions"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 transition"
                >
                  Explore Solutions
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="mailto:support@webstudiosms.com?subject=WebstudioSMS%20Demo%20Request"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  Request Demo
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 max-w-lg">
                <div>
                  <div className="text-xl font-bold text-slate-900">NTC &amp; Ncell</div>
                  <div className="text-xs text-slate-500">All-Nepal Coverage</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900">99.9%</div>
                  <div className="text-xs text-slate-500">Gateway Uptime</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900">REST + SMPP</div>
                  <div className="text-xs text-slate-500">Instant Integration</div>
                </div>
              </div>
            </div>

            {/* Right Visual Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Live SMS Dispatch Preview
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      WebstudioSMS Switching Core
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Operational
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-blue-700">
                        Sender: WEBSTUDIOSMS
                      </span>
                      <span className="text-emerald-700 font-medium">
                        Delivered &bull; NTC
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Your login OTP is <strong>749201</strong>. Please do not share this
                      code with anyone.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-blue-700">
                        Sender: E-SHOP NP
                      </span>
                      <span className="text-emerald-700 font-medium">
                        Delivered &bull; Ncell
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Namaste! Your order #NP-4821 (NPR 2,450) is out for delivery in
                      Kathmandu.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-blue-700">
                        Sender: ACADEMY
                      </span>
                      <span className="text-emerald-700 font-medium">
                        Delivered &bull; Unicode
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      आदरणीय अभिभावक, भोलि विद्यालय नियमित समयमा सञ्चालन हुनेछ।
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 text-[11px] text-slate-500">
                  <span>NTC &amp; Ncell Direct Routing</span>
                  <span>English &amp; Nepali Unicode</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Carrier & Platform Highlights */}
        <section className="bg-slate-900 text-slate-200 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Nepal Telecom (NTC)</div>
              <div className="text-xs text-slate-400">Direct &amp; Reliable Routing</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Ncell Axiata</div>
              <div className="text-xs text-slate-400">High-Speed Delivery</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">HTTP API &amp; SMPP v3.4</div>
              <div className="text-xs text-slate-400">Developer-Ready Gateway</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Local Nepal Support</div>
              <div className="text-xs text-slate-400">Kathmandu Technical Team</div>
            </div>
          </div>
        </section>

        {/* Core Services */}
        <section id="services" className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Core Services
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                Complete SMS Messaging Infrastructure for Nepal
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Everything you need to send promotional campaigns, automated OTPs, and
                transactional notifications at scale.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="rounded-xl border border-slate-200 bg-white p-6 hover:border-blue-300 hover:shadow-md transition"
                  >
                    <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Industry & Software Solutions */}
        <section id="solutions" className="py-16 lg:py-20 bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Built for Apps, E-Commerce &amp; Software
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                Tailored SMS Solutions Across Every Sector in Nepal
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Whether you run an online store, mobile app, cooperative, school, or
                custom billing software, WebstudioSMS keeps your users informed.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SOLUTIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-slate-100 text-blue-700 flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 lg:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Frequently Asked Questions
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                Common Questions About WebstudioSMS
              </h2>
            </div>

            <div className="space-y-4">
              {FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-blue-700 text-white py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h2 className="text-2xl font-bold">
                Ready to Start Sending SMS in Nepal?
              </h2>
              <p className="mt-1 text-sm text-blue-100">
                Get in touch with our team to set up your WebstudioSMS account and
                integrate your app or software today.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:support@webstudiosms.com?subject=WebstudioSMS%20Account%20Setup"
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-50 transition"
              >
                Contact Support
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-blue-700 text-white flex items-center justify-center font-bold text-xs">
                WS
              </div>
              <span className="font-bold text-base text-white">WebstudioSMS</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Enterprise Bulk SMS, OTP, HTTP API, and SMPP v3.4 messaging platform for
              businesses, apps, e-commerce, and software across Nepal.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#services" className="hover:text-white transition">
                  Bulk SMS &amp; OTP
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition">
                  Industry Solutions
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition">
                  FAQ
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="https://sms.webstudiosms.com/api/v1/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-600 transition"
                >
                  API Docs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Contact (Nepal)
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <Building2 className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <span>Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <a
                  href="mailto:support@webstudiosms.com"
                  className="hover:text-white transition"
                >
                  support@webstudiosms.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe2 className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <a
                  href="https://webstudionepal.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  https://webstudionepal.com/
                </a>
              </li>
            </ul>
          </div>

          {/* Channel Partner */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Channel Partner
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Official Technology &amp; Channel Partner in Nepal:
            </p>
            <a
              href="https://webstudionepal.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="Visit Webstudio Nepal"
              className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5 hover:border-blue-500 transition"
            >
              <img
                src="/images/webstudionepal-logo.webp"
                alt="Webstudio Nepal - Channel Partner"
                className="h-10 w-auto object-contain"
              />
            </a>
          </div>
        </div>

        <div className="border-t border-slate-900 py-4 px-4">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              &copy; {new Date().getFullYear()} WebstudioSMS. All rights reserved.
            </span>
            <span>
              Channel Partner:{" "}
              <a
                href="https://webstudionepal.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white underline underline-offset-2"
              >
                webstudionepal.com
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
