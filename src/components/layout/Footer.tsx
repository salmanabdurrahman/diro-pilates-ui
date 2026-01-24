import React from "react";
import Link from "next/link";
import {
  Instagram,
  Facebook,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Sparkles,
} from "lucide-react";

const footerLinks = {
  product: [
    { label: "Studios", href: "/#studios" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Book Now", href: "/booking" },
  ],
  company: [
    { label: "About Us", href: "/#about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
  ],
};

const contactInfo = [
  { icon: MapPin, text: "Jl. Pilates No. 1, Jakarta" },
  { icon: Phone, text: "(021) 1234-5678" },
  { icon: Mail, text: "hello@diropilates.com" },
];

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      style={{
        padding: "64px 24px 32px",
        background: "white",
        borderTop: "1px solid var(--border-color)",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        {/* Top Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 48,
            marginBottom: 48,
          }}
        >
          {/* Logo & Description */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "var(--color-text)",
                  letterSpacing: "-0.5px",
                }}
              >
                DIRO PILATES
              </span>
            </div>
            <p
              style={{
                color: "var(--color-text-secondary)",
                fontSize: 14,
                lineHeight: 1.6,
                maxWidth: 280,
              }}
            >
              Transform your body and elevate your mind with premium pilates
              sessions.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "var(--color-text)",
                marginBottom: 16,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Product
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {footerLinks.product.map((link) => (
                <li key={link.href} style={{ marginBottom: 12 }}>
                  <Link
                    href={link.href}
                    style={{
                      color: "var(--color-text-secondary)",
                      textDecoration: "none",
                      fontSize: 14,
                      transition: "color 0.2s",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.color = "var(--color-primary)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.color =
                        "var(--color-text-secondary)")
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "var(--color-text)",
                marginBottom: 16,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Company
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {footerLinks.company.map((link) => (
                <li key={link.href} style={{ marginBottom: 12 }}>
                  <Link
                    href={link.href}
                    style={{
                      color: "var(--color-text-secondary)",
                      textDecoration: "none",
                      fontSize: 14,
                      transition: "color 0.2s",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.color = "var(--color-primary)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.color =
                        "var(--color-text-secondary)")
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "var(--color-text)",
                marginBottom: 16,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Contact
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {contactInfo.map((info, index) => (
                <li
                  key={index}
                  style={{
                    marginBottom: 12,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    color: "var(--color-text-secondary)",
                    fontSize: 14,
                  }}
                >
                  <info.icon size={16} />
                  <span>{info.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: "var(--border-color)",
            marginBottom: 24,
          }}
        />

        {/* Bottom Section */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <p
            style={{
              color: "var(--color-text-muted)",
              fontSize: 14,
            }}
          >
            © 2026 Diro Pilates. All rights reserved.
          </p>

          {/* Social Links */}
          <div style={{ display: "flex", gap: 16 }}>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--color-text-muted)",
                  transition: "color 0.2s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.color = "var(--color-primary)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.color = "var(--color-text-muted)")
                }
                aria-label={social.label}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
