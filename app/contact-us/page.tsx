"use client";

import { useState } from "react";
import {
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  MessageCircle,
  ExternalLink,
  Navigation
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const branches = [
  {
    city: "Dubai - Headquarters & Factory",
    address: "Land No. TP 010102 - Technopark - Mina Jebel Ali - National Industries Park - Dubai, UAE",
    phone: "+971 55885 0631",
    whatsapp: "+971 43444091",
    email: "Info@baitalnokhada.Com",
    timing: "Mon – Sat: 8:00 AM – 6:00 PM",
    mapUrl: "https://www.google.com/maps/place/%D8%A8%D9%8A%D8%AA+%D8%A7%D9%84%D9%86%D9%88%D8%AE%D8%B0%D8%A9+-+BAITALNOKHADA+TENTS+FACTORY+-HEAD+OFFICE+DUBAI%E2%80%AD/@24.934106,55.065001,10z/data=!4m6!3m5!1s0x3e5f0da58ab6364d:0xb668e74c8c5b934b!8m2!3d24.9341063!4d55.065001!16s%2Fg%2F11k3_kdvx5?hl=en&entry=ttu&g_ep=EgoyMDI2MDkwMS4wIKXMDSoASAFQAw%3D%3D",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d463096.34941468964!2d55.065001!3d24.934106!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f0da58ab6364d%3A0xb668e74c8c5b934b!2z2KjZitiqINin2YTZhtmI2K7YsNipIC0gQkFJVEFMTk9LSEFEQSBURU5UUyBGQUNUT1JZIC1IRUFEIE9GRklDRSBEVUJBSQ!5e0!3m2!1sen!2sae!4v1789797127922!5m2!1sen!2sae",
  },
  {
    city: "Abu Dhabi Branch",
    address: "Musaffah - ICAD I, Abu Dhabi, UAE",
    phone: "+971 55497 2465",
    whatsapp: "+971 43444091",
    email: "info@baitalnokhada.com",
    timing: "Mon – Sat: 8:00 AM – 6:00 PM",
    mapUrl: "https://www.google.com/maps/place/Bait+Al+Nokhada+Tents+and+Fabric+Shade+Factory+LLC/@24.329919,54.506679,10z/data=!4m6!3m5!1s0x3e5e3f5897d3f4bd:0x85a564def64cac9!8m2!3d24.329919!4d54.506679!16s%2Fg%2F1pp2vgtxq?hl=en&entry=tts&shorturl=1",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d465340.88139722793!2d54.506679!3d24.329919!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e3f5897d3f4bd%3A0x85a564def64cac9!2sBait%20Al%20Nokhada%20Tents%20and%20Fabric%20Shade%20Factory%20LLC!5e0!3m2!1sen!2sae!4v1789797480170!5m2!1sen!2sae",
  },

  {
    city: "Saudi Arabia (KSA)",
    address: "Office, No. 32, Abdalrahman Al Rosis Center, Olaya St, Riyadh 12211, Saudi Arabia",
    phone: "+966 54 691 7670",
    whatsapp: "+971 43444091",
    email: "info.ksa@baitalnokhada.com",
    timing: "Sun – Thu: 8:30 AM – 5:30 PM",
    mapUrl: "https://www.google.com/maps/place/Bait+Al+Nokhada+Tents+And+Fabric+Shades+L.L.C/@24.682873,46.690347,10z/data=!4m6!3m5!1s0x3e2f03a6ffaa6281:0xfabe7d0cdc115b44!8m2!3d24.6828729!4d46.6903469!16s%2Fg%2F11tnjxbp2l?ll=24.682873,46.690347&z=10&t=m&hl=en&gl=US&mapclient=embed&cid=18068016249242213188&entry=tts&shorturl=1",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d464035.9394153128!2d46.690347!3d24.682873!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03a6ffaa6281%3A0xfabe7d0cdc115b44!2zQmFpdCBBbCBOb2toYWRhIFRlbnRzIEwuTC5DINmF2LXZhti5INio2YrYqiDYp9mE2YbZiNiu2LDYqSDZhNmE2K7ZitmFIC0g2YHYsdi5INin2YTYsdmK2KfYtg!5e0!3m2!1sen!2sus!4v1789797578373!5m2!1sen!2sus",
  },
];

const BASE_URL = "https://baitalnokhada.com";


export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to send inquiry");
      }

      setSubmitted(true);
      setFormData({ name: "", company: "", email: "", phone: "", message: "" });
    } catch {
      setErrorMsg("Something went wrong. Please try again or contact us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  const contactSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        "url": BASE_URL,
        "name": "Bait Al Nokhada Tents Factory",
        "inLanguage": "en-US"
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BASE_URL}/contact-us/#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": `${BASE_URL}/`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Contact Us",
            "item": `${BASE_URL}/contact-us/`
          }
        ]
      },
      {
        "@type": "ContactPage",
        "@id": `${BASE_URL}/contact-us/#webpage`,
        "url": `${BASE_URL}/contact-us/`,
        "name": "Contact Us | Bait Al Nokhada Tents Factory (UAE & KSA)",
        "description": "Get in touch with Bait Al Nokhada tent specialists in Dubai, Abu Dhabi, and Riyadh.",
        "inLanguage": "en-US",
        "isPartOf": {
          "@id": `${BASE_URL}/#website`
        },
        "breadcrumb": {
          "@id": `${BASE_URL}/contact-us/#breadcrumb`
        },
        "mainEntity": [
          {
            "@type": "LocalBusiness",
            "name": "Bait Al Nokhada - Dubai Headquarters & Factory",
            "image": `${BASE_URL}/logo.png`,
            "telephone": "+971558850631",
            "email": "Info@baitalnokhada.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Land No. TP 010102 - Technopark - Mina Jebel Ali - National Industries Park",
              "addressLocality": "Dubai",
              "addressRegion": "Dubai",
              "addressCountry": "AE"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 24.93410630,
              "longitude": 55.06500100
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "08:00",
              "closes": "18:00"
            }
          },
          {
            "@type": "LocalBusiness",
            "name": "Bait Al Nokhada - Abu Dhabi Branch",
            "telephone": "+971554972465",
            "email": "info@baitalnokhada.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Musaffah - ICAD I",
              "addressLocality": "Abu Dhabi",
              "addressRegion": "Abu Dhabi",
              "addressCountry": "AE"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 24.329919,
              "longitude": 54.506679
            }
          },
          {
            "@type": "LocalBusiness",
            "name": "Bait Al Nokhada - Saudi Arabia (KSA) Office",
            "telephone": "+966546917670",
            "email": "info.ksa@baitalnokhada.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Office, No. 32, Abdalrahman Al Rosis Center, Olaya St",
              "addressLocality": "Riyadh",
              "postalCode": "12211",
              "addressCountry": "SA"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 24.682873,
              "longitude": 46.690347
            }
          }
        ]
      }
    ]
  };

  return (
    <main className="min-h-screen bg-[#FDFCF7] text-[#090D16] selection:bg-[#df9d17] selection:text-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <Navbar />

      {/* Header Banner */}
      <section className="relative pt-32 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/60 overflow-hidden bg-[#FDFCF7]">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(#df9d17 1px, transparent 1px)", backgroundSize: "36px 36px" }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#df9d17]/5 blur-[180px] rounded-full pointer-events-none" />

        <div className="site-container max-w-7xl mx-auto w-full text-center space-y-5 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase bg-[#df9d17]/10 text-[#df9d17] border border-[#df9d17]/30 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>GET IN TOUCH • FAST RESPONSE</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-black tracking-tight text-[#0B1220] leading-[1.2] font-heading uppercase">
            CONNECT WITH OUR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbc200] via-[#e6b224] to-[#df9d17]">
              TENT SPECIALISTS
            </span>
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-normal leading-relaxed">
            Request an instant factory quote, discuss your project requirements, or speak directly with our team in the UAE and Saudi Arabia.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Branch Info */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#FDFCF7]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Quote & RFP Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/80 p-8 sm:p-12 shadow-xs">
            {submitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#df9d17]/10 text-[#df9d17] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-[#0B1220] font-heading">Proposal Request Received</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto font-normal">
                  Our technical engineering team is reviewing your requirements and will contact you with a preliminary specification & pricing draft within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-black hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-black text-[#0B1220] font-heading">Request a Factory Quote</h2>
                  <p className="text-xs text-slate-500 mt-1">Please share your project details and our team will get back to you shortly.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Your Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FDFCF7] border border-slate-200 focus:border-[#df9d17] text-[#0B1220] text-sm outline-none transition-colors placeholder:text-slate-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Company / Entity Name</label>
                    <input
                      type="text"
                      placeholder="Company or Entity Name (Optional)"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FDFCF7] border border-slate-200 focus:border-[#df9d17] text-[#0B1220] text-sm outline-none transition-colors placeholder:text-slate-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                    <input
                      required
                      type="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FDFCF7] border border-slate-200 focus:border-[#df9d17] text-[#0B1220] text-sm outline-none transition-colors placeholder:text-slate-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Contact Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="+971 50 000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FDFCF7] border border-slate-200 focus:border-[#df9d17] text-[#0B1220] text-sm outline-none transition-colors placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Project Dimensions & Site Specifics</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project (dimensions, location, tent type, or required date)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFCF7] border border-slate-200 focus:border-[#df9d17] text-[#0B1220] text-sm outline-none transition-colors resize-none placeholder:text-slate-400"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-600 font-medium">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-[#df9d17] hover:bg-black disabled:opacity-60 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-[1.01] shadow-md shadow-[#df9d17]/20 transition-all cursor-pointer"
                >
                  <span>{loading ? "SENDING..." : "SUBMIT INQUIRY"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Regional Hubs Directory */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#df9d17]">
                DIRECT CONTACTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B1220] font-heading">
                Factory & Regional Offices
              </h2>
            </div>

            <div className="space-y-4">
              {branches.map((branch, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-3 hover:border-[#df9d17]/50 shadow-xs transition-all"
                >
                  <div className="flex items-center gap-2 text-[#df9d17] font-bold text-sm">
                    <Building2 className="w-4 h-4" />
                    <span className="text-[#0B1220] font-heading">{branch.city}</span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-3.5 h-3.5 text-[#df9d17] shrink-0 mt-0.5" />
                      <span>{branch.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Phone className="w-3.5 h-3.5 text-[#df9d17] shrink-0" />
                      <a href={`tel:${branch.phone}`} className="hover:text-[#df9d17] font-medium transition-colors">
                        {branch.phone}
                      </a>
                    </div>

                    {branch.whatsapp && (
                      <div className="flex items-center gap-2.5">
                        <MessageCircle className="w-3.5 h-3.5 text-[#df9d17] shrink-0" />
                        <a
                          href={`https://wa.me/${branch.whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#df9d17] font-medium transition-colors"
                        >
                          {branch.whatsapp}
                        </a>
                      </div>
                    )}

                    <div className="flex items-center gap-2.5">
                      <Mail className="w-3.5 h-3.5 text-[#df9d17] shrink-0" />
                      <a href={`mailto:${branch.email}`} className="hover:text-[#df9d17] font-medium transition-colors">
                        {branch.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5 text-slate-500 pt-1 border-t border-slate-100">
                      <Clock className="w-3.5 h-3.5 text-[#df9d17] shrink-0" />
                      <span>{branch.timing}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 3. Interactive Regional Branch Maps Grid */}
      <section className="py-16 sm:py-20 pb-20 sm:pb-28 border-t border-slate-200/60 bg-[#FDFCF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-[#df9d17]">
              <Navigation className="w-3.5 h-3.5" />
              <span>OUR LOCATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B1220] font-heading">
              Visit Our Factory & Regional Offices
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-normal">
              Find our manufacturing facilities and branch offices on Google Maps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
            {branches.map((branch, idx) => (
              <div
                key={idx}
                className="w-full rounded-3xl overflow-hidden bg-white border border-slate-200/80 hover:border-[#df9d17]/50 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md group"
              >
                {/* ضبط خريطة جوجل بنسبة أبعاد مقيدة 16/10 لتمنع تمدد الكرت */}
                <div className="relative w-full aspect-[16/10] bg-slate-100 overflow-hidden">
                  <iframe
                    src={branch.embedUrl}
                    title={`Map for ${branch.city}`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full border-0 grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 pointer-events-auto"
                  />
                </div>

                {/* Card Meta & External Map Link */}
                <div className="p-6 space-y-4 flex flex-col justify-between grow">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-[#0B1220] group-hover:text-[#df9d17] transition-colors flex items-center gap-2 font-heading">
                      <Building2 className="w-4 h-4 text-[#df9d17] shrink-0" />
                      <span>{branch.city}</span>
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {branch.address}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-[#df9d17] text-slate-800 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border border-slate-200 hover:border-[#df9d17] transition-all shadow-xs group/btn"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
