import { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book Michael Ridley for stand-up shows, podcast appearances, or send a message.",
};

const contactOptions = [
  {
    title: "Stand-Up Booking",
    description: "Book Michael for your venue or event",
    email: "RadioRidleyRadio@gmail.com",
    subject: "Stand-Up Booking Inquiry",
    icon: (
      <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
  },
  {
    title: "Podcast / Media",
    description: "Guest on the podcast or media inquiries",
    email: "RadioRidleyRadio@gmail.com",
    subject: "Podcast Inquiry",
    icon: (
      <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 0112.728 0" />
      </svg>
    ),
  },
  {
    title: "General Questions",
    description: "Say hi or ask anything",
    email: "RadioRidleyRadio@gmail.com",
    subject: "",
    icon: (
      <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

const socialLinks = [
  { name: "Instagram", url: "https://instagram.com/ridleysweaty", color: "hover:text-pink-500" },
  { name: "YouTube", url: "https://youtube.com/@MichaelRidleyComedy", color: "hover:text-red-500" },
  { name: "TikTok", url: "https://tiktok.com/@michaelridleycomedy", color: "hover:text-white" },
  { name: "Patreon", url: "https://patreon.com/radioridleyradio", color: "hover:text-orange-500" },
];

export default function ContactPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/30 to-black" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 blur-3xl"
          style={{ background: "radial-gradient(ellipse, var(--color-primary), transparent)" }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <span
              className="inline-block text-sm font-bold uppercase tracking-widest mb-4 animate-fade-in"
              style={{ color: "var(--color-primary)" }}
            >
              Let&apos;s Connect
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up">
              GET IN TOUCH
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto animate-fade-in opacity-0 stagger-2">
              For booking inquiries, podcast appearances, or just to say hi.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-8 relative">
        <div className="absolute inset-0 bg-black" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {contactOptions.map((option, index) => (
              <a
                key={option.title}
                href={`mailto:${option.email}${option.subject ? `?subject=${encodeURIComponent(option.subject)}` : ""}`}
                className="p-6 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-all card-hover text-center animate-fade-in opacity-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className="w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  {option.icon}
                </div>
                <h3 className="font-bold text-white text-lg mb-2">{option.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{option.description}</p>
                <span className="text-sm" style={{ color: "var(--color-primary)" }}>
                  {option.email}
                </span>
              </a>
            ))}
          </div>

          {/* Contact Form */}
          <div className="p-8 md:p-10 rounded-2xl bg-gray-900/50 border border-gray-800">
            <h2 className="text-2xl font-bold text-white mb-8">
              Send a Message
            </h2>
            <ContactForm />
          </div>

          {/* Social Links */}
          <div className="mt-16 text-center">
            <p className="text-gray-400 mb-6">Or find me on social media</p>
            <div className="flex flex-wrap justify-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-6 py-3 bg-gray-800 rounded-full text-gray-400 font-medium transition-all hover:scale-105 ${social.color}`}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
