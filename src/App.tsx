import { useState, useEffect } from "react";

const COLORS = {
  black: "#0a0a0a",
  charcoal: "#1a1a1a",
  darkGray: "#2a2a2a",
  midGray: "#4a4a4a",
  lightGray: "#e8e8e8",
  white: "#ffffff",
  lime: "#c8e600",
  limeLight: "#d4f000",
  limeDark: "#a0b800",
  accent: "#f5f5f0",
  gold: "#d4af37",
};

const services = [
  {
    id: 1,
    icon: "📧",
    title: "Email & Calendar Management",
    description: "Inbox zero strategies, meeting scheduling, and calendar optimization so you never miss what matters.",
    price: "Starting at $299/mo",
  },
  {
    id: 2,
    icon: "📋",
    title: "Project Management",
    description: "End-to-end project coordination, deadline tracking, and team communication management.",
    price: "Starting at $399/mo",
  },
  {
    id: 3,
    icon: "⚙️",
    title: "Daily Operations",
    description: "Streamlined daily workflows, task delegation, and operational support to keep your business running.",
    price: "Starting at $349/mo",
  },
  {
    id: 4,
    icon: "✅",
    title: "Personal Tasks",
    description: "Research, bookings, travel planning, and personal errands handled with care and efficiency.",
    price: "Starting at $199/mo",
  },
  {
    id: 5,
    icon: "✨",
    title: "Additional Services",
    description: "Custom solutions tailored to your unique needs. Let's talk about what you need most.",
    price: "Custom Pricing",
  },
];

const packages = [
  {
    name: "Starter",
    hours: "10 hrs/mo",
    price: "$299",
    features: ["Email Management", "Calendar Scheduling", "Basic Task Support", "Weekly Check-ins"],
    highlight: false,
  },
  {
    name: "Professional",
    hours: "25 hrs/mo",
    price: "$599",
    features: ["All Starter Features", "Project Management", "Daily Operations", "Priority Response", "Bi-weekly Strategy Calls"],
    highlight: true,
  },
  {
    name: "Executive",
    hours: "Unlimited",
    price: "$999",
    features: ["All Professional Features", "Dedicated Support", "Personal Tasks", "Same-day Response", "Weekly Strategy Sessions", "Custom Workflows"],
    highlight: false,
  },
];

const testimonials = [
  { name: "Sarah M.", role: "CEO, StartupCo", text: "Kiara transformed how I manage my time. I recovered 15 hours a week." },
  { name: "David R.", role: "Real Estate Investor", text: "Professional, reliable, and always one step ahead. Highly recommend." },
  { name: "Lisa T.", role: "Content Creator", text: "My inbox is finally manageable. Worth every penny." },
];

// ---- COMPONENTS ----

function NavBar({ activeScreen, setScreen }: { activeScreen: string; setScreen: (s: string) => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? `${COLORS.black}f0` : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${COLORS.darkGray}` : "none",
      padding: "16px 24px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      transition: "all 0.3s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: COLORS.lime,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 900, color: COLORS.black,
          fontFamily: "'Playfair Display', serif",
        }}>K</div>
        <span style={{
          color: COLORS.white, fontSize: 16,
          fontFamily: "'Playfair Display', serif", letterSpacing: 1,
        }}>TROOVINE</span>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        {["Home", "Services", "Pricing", "Contact"].map(item => (
          <button key={item} onClick={() => setScreen(item.toLowerCase())} style={{
            background: activeScreen === item.toLowerCase() ? COLORS.lime : "transparent",
            border: "none", borderRadius: 20, padding: "6px 14px",
            color: activeScreen === item.toLowerCase() ? COLORS.black : `${COLORS.white}99`,
            fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500, transition: "all 0.2s",
          }}>{item}</button>
        ))}
      </div>
    </nav>
  );
}

function HomeScreen({ setScreen }: { setScreen: (s: string) => void }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ minHeight: "100vh", background: COLORS.black, fontFamily: "'DM Sans', sans-serif" }}>

      {/* Hero */}
      <div style={{
        minHeight: "100vh", position: "relative", overflow: "hidden",
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "100px 24px 60px",
      }}>
        {/* Background elements */}
        <div style={{
          position: "absolute", top: -100, right: -100,
          width: 500, height: 500, borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.lime}15 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: -50, left: -50,
          width: 300, height: 300, borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.lime}08 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />

        {/* Tag line */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: `${COLORS.lime}15`, border: `1px solid ${COLORS.lime}33`,
          borderRadius: 20, padding: "6px 16px", marginBottom: 24,
          width: "fit-content",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.6s ease 0.1s",
        }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.lime, animation: "pulse 2s infinite" }} />
          <span style={{ color: COLORS.lime, fontSize: 13, fontWeight: 500, letterSpacing: 1 }}>
            AVAILABLE FOR NEW CLIENTS
          </span>
        </div>

        {/* Main heading */}
        <h1 style={{
          color: COLORS.white, margin: "0 0 8px",
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(36px, 8vw, 72px)",
          lineHeight: 1.1, fontWeight: 700,
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.6s ease 0.2s",
        }}>
          Kiara Johnson
        </h1>

        <div style={{
          display: "flex", alignItems: "center", gap: 12, marginBottom: 20,
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.6s ease 0.3s",
        }}>
          <div style={{ height: 2, width: 40, background: COLORS.lime }} />
          <span style={{
            color: COLORS.lime, fontSize: "clamp(14px, 3vw, 18px)",
            letterSpacing: 3, fontWeight: 500, textTransform: "uppercase",
          }}>Virtual Assistant</span>
        </div>

        <p style={{
          color: `${COLORS.white}88`, fontSize: "clamp(15px, 2.5vw, 18px)",
          maxWidth: 480, lineHeight: 1.7, marginBottom: 40,
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.6s ease 0.4s",
        }}>
          Helping you focus on what matters most. Based in Houston, Texas — serving clients virtually worldwide.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: "flex", gap: 12, flexWrap: "wrap",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.6s ease 0.5s",
        }}>
          <button onClick={() => setScreen("contact")} style={{
            background: COLORS.lime, color: COLORS.black,
            border: "none", borderRadius: 50, padding: "14px 32px",
            fontSize: 15, fontWeight: 700, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5,
            transition: "all 0.2s", boxShadow: `0 8px 32px ${COLORS.lime}44`,
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${COLORS.lime}66`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 8px 32px ${COLORS.lime}44`; }}
          >
            Work With Me →
          </button>
          <button onClick={() => setScreen("services")} style={{
            background: "transparent", color: COLORS.white,
            border: `1px solid ${COLORS.white}33`, borderRadius: 50, padding: "14px 32px",
            fontSize: 15, fontWeight: 500, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.lime; e.currentTarget.style.color = COLORS.lime; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = `${COLORS.white}33`; e.currentTarget.style.color = COLORS.white; }}
          >
            View Services
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: 32, marginTop: 60, flexWrap: "wrap",
          opacity: visible ? 1 : 0, transition: "all 0.6s ease 0.7s",
        }}>
          {[
            { number: "50+", label: "Clients Served" },
            { number: "5★", label: "Average Rating" },
            { number: "100%", label: "Virtual Service" },
          ].map((stat, i) => (
            <div key={i}>
              <div style={{ color: COLORS.lime, fontSize: 28, fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>
                {stat.number}
              </div>
              <div style={{ color: `${COLORS.white}66`, fontSize: 13, letterSpacing: 1 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact bar */}
      <div style={{
        background: COLORS.charcoal, borderTop: `1px solid ${COLORS.darkGray}`,
        padding: "20px 24px",
        display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap",
      }}>
        {[
          { icon: "✉️", text: "kiara@troovine.com" },
          { icon: "📞", text: "229-299-7455" },
          { icon: "🌐", text: "www.troovine.com" },
          { icon: "📍", text: "Virtual · Houston, TX" },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            <span style={{ color: `${COLORS.white}88`, fontSize: 13 }}>{item.text}</span>
          </div>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@400;500;700&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${COLORS.black}; }
      `}</style>
    </div>
  );
}

function ServicesScreen() {
  return (
    <div style={{
      minHeight: "100vh", background: COLORS.black,
      padding: "100px 24px 60px", fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 48, animation: "slideUp 0.5s ease" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div style={{ height: 2, width: 32, background: COLORS.lime }} />
            <span style={{ color: COLORS.lime, fontSize: 13, letterSpacing: 2, fontWeight: 500 }}>WHAT I OFFER</span>
          </div>
          <h2 style={{
            color: COLORS.white, fontSize: "clamp(28px, 5vw, 48px)",
            fontFamily: "'Playfair Display', serif", fontWeight: 700,
          }}>Services</h2>
          <p style={{ color: `${COLORS.white}66`, fontSize: 16, marginTop: 12, maxWidth: 480, lineHeight: 1.7 }}>
            Comprehensive virtual assistance tailored to your business needs.
          </p>
        </div>

        {/* Service cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {services.map((service, i) => (
            <div key={service.id} style={{
              background: COLORS.charcoal,
              border: `1px solid ${COLORS.darkGray}`,
              borderRadius: 20, padding: "24px",
              display: "flex", alignItems: "flex-start", gap: 20,
              animation: `slideUp 0.4s ease ${i * 0.08}s both`,
              transition: "all 0.3s",
              cursor: "pointer",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = COLORS.lime;
                e.currentTarget.style.transform = "translateX(8px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = COLORS.darkGray;
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                background: `${COLORS.lime}15`, border: `1px solid ${COLORS.lime}33`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 24,
              }}>{service.icon}</div>
              <div style={{ flex: 1 }}>
                <h3 style={{ color: COLORS.white, fontSize: 18, fontWeight: 600, marginBottom: 6 }}>
                  {service.title}
                </h3>
                <p style={{ color: `${COLORS.white}66`, fontSize: 14, lineHeight: 1.6, marginBottom: 10 }}>
                  {service.description}
                </p>
                <span style={{
                  color: COLORS.lime, fontSize: 13, fontWeight: 600, letterSpacing: 0.5,
                }}>{service.price}</span>
              </div>
              <div style={{ color: `${COLORS.white}33`, fontSize: 20, alignSelf: "center" }}>→</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@400;500;700&display=swap');
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}

function PricingScreen({ setScreen }: { setScreen: (s: string) => void }) {
  return (
    <div style={{
      minHeight: "100vh", background: COLORS.black,
      padding: "100px 24px 60px", fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 48, textAlign: "center", animation: "slideUp 0.5s ease" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div style={{ height: 2, width: 24, background: COLORS.lime }} />
            <span style={{ color: COLORS.lime, fontSize: 13, letterSpacing: 2, fontWeight: 500 }}>INVESTMENT</span>
            <div style={{ height: 2, width: 24, background: COLORS.lime }} />
          </div>
          <h2 style={{
            color: COLORS.white, fontSize: "clamp(28px, 5vw, 48px)",
            fontFamily: "'Playfair Display', serif", fontWeight: 700,
          }}>Simple Pricing</h2>
          <p style={{ color: `${COLORS.white}66`, fontSize: 16, marginTop: 12, lineHeight: 1.7 }}>
            Transparent packages designed to grow with your business.
          </p>
        </div>

        {/* Packages */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          {packages.map((pkg, i) => (
            <div key={i} style={{
              flex: "1 1 240px", maxWidth: 280,
              background: pkg.highlight ? COLORS.lime : COLORS.charcoal,
              border: `1px solid ${pkg.highlight ? COLORS.lime : COLORS.darkGray}`,
              borderRadius: 24, padding: "28px 24px",
              animation: `slideUp 0.4s ease ${i * 0.1}s both`,
              position: "relative", overflow: "hidden",
            }}>
              {pkg.highlight && (
                <div style={{
                  position: "absolute", top: 16, right: 16,
                  background: COLORS.black, borderRadius: 20,
                  padding: "4px 12px", fontSize: 11, fontWeight: 700,
                  color: COLORS.lime, letterSpacing: 1,
                }}>POPULAR</div>
              )}
              <p style={{
                color: pkg.highlight ? COLORS.black : `${COLORS.white}88`,
                fontSize: 12, letterSpacing: 2, fontWeight: 600, marginBottom: 8,
              }}>{pkg.name.toUpperCase()}</p>
              <div style={{
                color: pkg.highlight ? COLORS.black : COLORS.white,
                fontSize: 40, fontWeight: 700, fontFamily: "'Playfair Display', serif",
                marginBottom: 4,
              }}>{pkg.price}</div>
              <p style={{
                color: pkg.highlight ? `${COLORS.black}88` : `${COLORS.white}55`,
                fontSize: 13, marginBottom: 24,
              }}>{pkg.hours}</p>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {pkg.features.map((f, fi) => (
                  <div key={fi} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
                      background: pkg.highlight ? `${COLORS.black}20` : `${COLORS.lime}20`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 10, color: pkg.highlight ? COLORS.black : COLORS.lime,
                    }}>✓</div>
                    <span style={{
                      color: pkg.highlight ? COLORS.black : `${COLORS.white}88`,
                      fontSize: 13,
                    }}>{f}</span>
                  </div>
                ))}
              </div>

              <button onClick={() => setScreen("contact")} style={{
                width: "100%", padding: "12px",
                background: pkg.highlight ? COLORS.black : COLORS.lime,
                color: pkg.highlight ? COLORS.lime : COLORS.black,
                border: "none", borderRadius: 50, fontSize: 14,
                fontWeight: 700, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}>Get Started →</button>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div style={{ marginTop: 60 }}>
          <h3 style={{
            color: COLORS.white, fontSize: 24,
            fontFamily: "'Playfair Display', serif",
            textAlign: "center", marginBottom: 28,
          }}>What Clients Say</h3>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{
                flex: "1 1 220px", maxWidth: 260,
                background: COLORS.charcoal, border: `1px solid ${COLORS.darkGray}`,
                borderRadius: 20, padding: "20px",
                animation: `slideUp 0.4s ease ${i * 0.1}s both`,
              }}>
                <div style={{ color: COLORS.lime, fontSize: 20, marginBottom: 10 }}>⭐⭐⭐⭐⭐</div>
                <p style={{ color: `${COLORS.white}99`, fontSize: 14, lineHeight: 1.6, marginBottom: 14, fontStyle: "italic" }}>
                  "{t.text}"
                </p>
                <div>
                  <p style={{ color: COLORS.white, fontSize: 14, fontWeight: 600 }}>{t.name}</p>
                  <p style={{ color: `${COLORS.white}55`, fontSize: 12 }}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@400;500;700&display=swap');
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}

function ContactScreen() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.email && form.message) setSubmitted(true);
  };

  if (submitted) return (
    <div style={{
      minHeight: "100vh", background: COLORS.black,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif", padding: 24,
    }}>
      <div style={{ textAlign: "center", animation: "slideUp 0.5s ease" }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: `${COLORS.lime}20`, border: `2px solid ${COLORS.lime}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 36, margin: "0 auto 24px",
        }}>✓</div>
        <h2 style={{ color: COLORS.white, fontSize: 32, fontFamily: "'Playfair Display', serif", marginBottom: 12 }}>
          Message Sent!
        </h2>
        <p style={{ color: `${COLORS.white}66`, fontSize: 16, maxWidth: 340, margin: "0 auto 8px", lineHeight: 1.7 }}>
          Thank you for reaching out. Kiara will respond within 24 hours.
        </p>
        <p style={{ color: COLORS.lime, fontSize: 14 }}>kiara@troovine.com</p>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@400;500;700&display=swap');
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );

  return (
    <div style={{
      minHeight: "100vh", background: COLORS.black,
      padding: "100px 24px 60px", fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40, animation: "slideUp 0.5s ease" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div style={{ height: 2, width: 32, background: COLORS.lime }} />
            <span style={{ color: COLORS.lime, fontSize: 13, letterSpacing: 2, fontWeight: 500 }}>GET IN TOUCH</span>
          </div>
          <h2 style={{
            color: COLORS.white, fontSize: "clamp(28px, 5vw, 48px)",
            fontFamily: "'Playfair Display', serif", fontWeight: 700,
          }}>Let's Work Together</h2>
          <p style={{ color: `${COLORS.white}66`, fontSize: 16, marginTop: 12, lineHeight: 1.7 }}>
            Ready to reclaim your time? Send a message and Kiara will be in touch within 24 hours.
          </p>
        </div>

        {/* Contact Info */}
        <div style={{
          display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 32,
          animation: "slideUp 0.4s ease 0.1s both",
        }}>
          {[
            { icon: "✉️", text: "kiara@troovine.com" },
            { icon: "📞", text: "229-299-7455" },
            { icon: "📍", text: "Virtual · Houston, TX" },
          ].map((item, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 8,
              background: COLORS.charcoal, border: `1px solid ${COLORS.darkGray}`,
              borderRadius: 12, padding: "10px 16px",
            }}>
              <span>{item.icon}</span>
              <span style={{ color: `${COLORS.white}88`, fontSize: 13 }}>{item.text}</span>
            </div>
          ))}
        </div>

        {/* Form */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, animation: "slideUp 0.4s ease 0.2s both" }}>
          {[
            { key: "name", label: "Your Name", placeholder: "Full name", type: "text" },
            { key: "email", label: "Email Address", placeholder: "your@email.com", type: "email" },
          ].map(field => (
            <div key={field.key}>
              <label style={{ color: `${COLORS.white}88`, fontSize: 13, display: "block", marginBottom: 8, letterSpacing: 0.5 }}>
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={form[field.key as keyof typeof form]}
                onChange={e => setForm({ ...form, [field.key as keyof typeof form]: e.target.value })}
                style={{
                  width: "100%", padding: "14px 16px",
                  background: COLORS.charcoal, border: `1px solid ${COLORS.darkGray}`,
                  borderRadius: 14, color: COLORS.white, fontSize: 15,
                  fontFamily: "'DM Sans', sans-serif", outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => e.currentTarget.style.borderColor = COLORS.lime}
                onBlur={e => e.currentTarget.style.borderColor = COLORS.darkGray}
              />
            </div>
          ))}

          <div>
            <label style={{ color: `${COLORS.white}88`, fontSize: 13, display: "block", marginBottom: 8, letterSpacing: 0.5 }}>
              Service Needed
            </label>
            <select
              value={form.service}
              onChange={e => setForm({ ...form, service: e.target.value })}
              style={{
                width: "100%", padding: "14px 16px",
                background: COLORS.charcoal, border: `1px solid ${COLORS.darkGray}`,
                borderRadius: 14, color: form.service ? COLORS.white : `${COLORS.white}44`,
                fontSize: 15, fontFamily: "'DM Sans', sans-serif", outline: "none",
                cursor: "pointer",
              }}
              onFocus={e => e.currentTarget.style.borderColor = COLORS.lime}
              onBlur={e => e.currentTarget.style.borderColor = COLORS.darkGray}
            >
              <option value="">Select a service...</option>
              {services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
            </select>
          </div>

          <div>
            <label style={{ color: `${COLORS.white}88`, fontSize: 13, display: "block", marginBottom: 8, letterSpacing: 0.5 }}>
              Message
            </label>
            <textarea
              placeholder="Tell me about your needs..."
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              rows={5}
              style={{
                width: "100%", padding: "14px 16px",
                background: COLORS.charcoal, border: `1px solid ${COLORS.darkGray}`,
                borderRadius: 14, color: COLORS.white, fontSize: 15,
                fontFamily: "'DM Sans', sans-serif", outline: "none",
                resize: "vertical", transition: "border-color 0.2s",
              }}
              onFocus={e => e.currentTarget.style.borderColor = COLORS.lime}
              onBlur={e => e.currentTarget.style.borderColor = COLORS.darkGray}
            />
          </div>

          <button onClick={handleSubmit} style={{
            width: "100%", padding: "16px",
            background: COLORS.lime, color: COLORS.black,
            border: "none", borderRadius: 50, fontSize: 16,
            fontWeight: 700, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: `0 8px 32px ${COLORS.lime}44`,
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${COLORS.lime}66`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 8px 32px ${COLORS.lime}44`; }}
          >
            Send Message →
          </button>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@400;500;700&display=swap');
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.3); }
        select option { background: #1a1a1a; }
      `}</style>
    </div>
  );
}

// ---- MAIN APP ----
export default function App() {
  const [screen, setScreen] = useState("home");

  const renderScreen = () => {
    switch (screen) {
      case "home": return <HomeScreen setScreen={setScreen} />;
      case "services": return <ServicesScreen />;
      case "pricing": return <PricingScreen setScreen={setScreen} />;
      case "contact": return <ContactScreen />;
      default: return <HomeScreen setScreen={setScreen} />;
    }
  };

  return (
    <div style={{ background: COLORS.black, minHeight: "100vh" }}>
      <NavBar activeScreen={screen} setScreen={setScreen} />
      {renderScreen()}
    </div>
  );
}
