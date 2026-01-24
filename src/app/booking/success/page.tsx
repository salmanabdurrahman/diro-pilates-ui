"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle,
  Calendar,
  Clock,
  MapPin,
  User,
  ArrowRight,
  Home,
  AlertTriangle,
  Copy,
  Check,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  generateBookingId,
  formatBookingDate,
  copyToClipboard,
} from "@/lib/utils";
import type { Court } from "@/lib/types";

interface BookingData {
  id: number;
  court: Court;
  date: string;
  time: string;
  name: string;
}

export default function BookingSuccessPage() {
  const router = useRouter();
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Get booking data from localStorage
    const savedBooking = localStorage.getItem("lastBooking");
    if (savedBooking) {
      const parsed = JSON.parse(savedBooking);
      React.startTransition(() => {
        setBookingData(parsed);
      });
    } else {
      // Redirect to booking if no data
      router.push("/booking");
    }
  }, [router]);

  const bookingId = bookingData
    ? generateBookingId(bookingData.date, bookingData.id)
    : "";

  const formattedDate = bookingData ? formatBookingDate(bookingData.date) : "";

  const handleCopyBookingId = async () => {
    const success = await copyToClipboard(bookingId);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!bookingData) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className="skeleton"
          style={{ width: 400, height: 500, borderRadius: 24 }}
        />
      </div>
    );
  }

  return (
    <>
      <Header />

      <section
        className="bg-hero"
        style={{
          minHeight: "calc(100vh - 80px)",
          paddingTop: 120,
          paddingBottom: 80,
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container" style={{ maxWidth: 600, margin: "0 auto" }}>
          <Card padding="lg" hover={false}>
            {/* Success Icon */}
            <SuccessIcon />

            {/* Success Message */}
            <SuccessMessage />

            {/* Booking ID */}
            <BookingIdCard
              bookingId={bookingId}
              copied={copied}
              onCopy={handleCopyBookingId}
            />

            {/* Booking Details */}
            <BookingDetailsCard
              court={bookingData.court}
              date={formattedDate}
              time={bookingData.time}
              name={bookingData.name}
            />

            {/* Reminder Note */}
            <ReminderNote />

            {/* Action Buttons */}
            <ActionButtons />
          </Card>
        </div>
      </section>

      <Footer />
    </>
  );
}

// Sub-components

function SuccessIcon() {
  return (
    <div
      className="animate-checkmark"
      style={{
        width: 80,
        height: 80,
        background: "var(--color-accent-success)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 24px",
        boxShadow: "0 10px 30px rgba(16, 185, 129, 0.3)",
      }}
    >
      <CheckCircle size={40} color="white" />
    </div>
  );
}

function SuccessMessage() {
  return (
    <div style={{ textAlign: "center", marginBottom: 32 }}>
      <h1
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: "var(--color-text)",
          marginBottom: 8,
        }}
      >
        Booking Successful!
      </h1>
      <p
        style={{
          fontSize: 16,
          color: "var(--color-text-secondary)",
        }}
      >
        Your reservation has been confirmed. Details have been saved.
      </p>
    </div>
  );
}

function BookingIdCard({
  bookingId,
  copied,
  onCopy,
}: {
  bookingId: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div
      style={{
        padding: 16,
        background: "var(--color-bg-soft)",
        borderRadius: 12,
        marginBottom: 24,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 500,
            color: "var(--color-text-muted)",
            marginBottom: 4,
          }}
        >
          Booking ID
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "var(--color-text)",
            fontFamily: "monospace",
          }}
        >
          {bookingId}
        </div>
      </div>
      <button
        onClick={onCopy}
        style={{
          background: "white",
          border: "1px solid var(--border-color)",
          borderRadius: 8,
          padding: 10,
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
        title="Copy booking ID"
      >
        {copied ? (
          <Check size={18} color="var(--color-accent-success)" />
        ) : (
          <Copy size={18} />
        )}
      </button>
    </div>
  );
}

function BookingDetailsCard({
  court,
  date,
  time,
  name,
}: {
  court: Court;
  date: string;
  time: string;
  name: string;
}) {
  const details = [
    { icon: MapPin, label: "Studio", value: court.name },
    { icon: Calendar, label: "Date", value: date },
    { icon: Clock, label: "Time", value: `${time} WIB` },
    { icon: User, label: "Name", value: name },
  ];

  return (
    <div
      style={{
        background: "white",
        border: "1px solid var(--border-color)",
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {details.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            style={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            <div className="icon-wrapper-sm">
              <Icon size={20} color="var(--color-primary)" />
            </div>
            <div>
              <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                {label}
              </div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--color-text)",
                }}
              >
                {value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReminderNote() {
  return (
    <div
      style={{
        padding: 16,
        background: "#FEF3C7",
        border: "1px solid #F59E0B",
        borderRadius: 12,
        marginBottom: 32,
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <AlertTriangle
        size={20}
        color="#D97706"
        style={{ flexShrink: 0, marginTop: 2 }}
      />
      <div>
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "#92400E",
            marginBottom: 4,
          }}
        >
          Reminder
        </div>
        <div
          style={{
            fontSize: 13,
            color: "#A16207",
            lineHeight: 1.5,
          }}
        >
          Please arrive 15 minutes before your session starts. Bring comfortable
          workout clothes and a water bottle.
        </div>
      </div>
    </div>
  );
}

function ActionButtons() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Link href="/booking" style={{ display: "block" }}>
        <Button style={{ width: "100%" }}>
          Book Another Session
          <ArrowRight size={18} />
        </Button>
      </Link>
      <Link href="/" style={{ display: "block" }}>
        <Button variant="secondary" style={{ width: "100%" }}>
          <Home size={18} />
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
