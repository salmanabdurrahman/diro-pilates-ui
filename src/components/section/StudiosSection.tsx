"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  Dumbbell,
  Clock,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { getCourts } from "@/lib/api";
import type { Court } from "@/lib/types";

export function StudiosSection() {
  const [courts, setCourts] = useState<Court[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCourts() {
      try {
        const response = await getCourts();
        if (response.data) {
          setCourts(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch courts:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCourts();
  }, []);

  return (
    <section
      id="studios"
      className="section"
      style={{ background: "var(--color-bg-soft)" }}
    >
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 700,
              color: "var(--color-text)",
              marginBottom: 12,
            }}
          >
            Our Studios
          </h2>
          <p
            style={{
              fontSize: 18,
              color: "var(--color-text-secondary)",
            }}
          >
            Choose the studio that fits your needs
          </p>
        </div>

        {loading ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {[1, 2].map((i) => (
              <div
                key={i}
                className="skeleton"
                style={{ height: 320, borderRadius: 16 }}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {courts.map((court) => {
              const isPrivate = court.description.includes("Private");
              const StudioIcon = isPrivate ? Dumbbell : Users;

              return (
                <Card key={court.id} padding="lg">
                  {/* Studio Image Placeholder with Icon */}
                  <div
                    style={{
                      height: 160,
                      background: "var(--color-primary)",
                      borderRadius: 12,
                      marginBottom: 20,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <StudioIcon size={48} color="white" />
                  </div>

                  {/* Badge */}
                  <div style={{ marginBottom: 12 }}>
                    <Badge>
                      {isPrivate ? (
                        <>
                          <Dumbbell size={12} style={{ marginRight: 4 }} />
                          Private Room
                        </>
                      ) : (
                        <>
                          <Users size={12} style={{ marginRight: 4 }} />
                          Group Class
                        </>
                      )}
                    </Badge>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: 22,
                      fontWeight: 600,
                      color: "var(--color-text)",
                      marginBottom: 8,
                    }}
                  >
                    {court.name}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: 15,
                      color: "var(--color-text-secondary)",
                      marginBottom: 16,
                    }}
                  >
                    {court.description}
                  </p>

                  {/* Slot Info */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      marginBottom: 20,
                      color: "var(--color-text-secondary)",
                      fontSize: 14,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <Clock size={16} />
                      {court.slots && court.slots.length > 0 && (
                        <span>
                          {court.slots[0].start_time} -{" "}
                          {court.slots[court.slots.length - 1].end_time}
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <CalendarCheck size={16} />
                      <span>{court.slots?.length || 0} slots available</span>
                    </div>
                  </div>

                  {/* Book Button */}
                  <Link href={`/booking?court=${court.id}`}>
                    <Button variant="secondary" style={{ width: "100%" }}>
                      Book Now
                      <ArrowRight size={18} />
                    </Button>
                  </Link>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
