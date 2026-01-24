"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  Building,
  Calendar,
  Clock,
  User,
} from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BookingPageHeader } from "@/components/section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import {
  StepIndicator,
  StudioCard,
  DatePicker,
  TimeSlotGrid,
  BookingSummary,
  StepContent,
  SkeletonList,
  EmptyState,
} from "@/components/booking";
import {
  getCourts,
  checkAvailability,
  createReservation,
  getUserId,
  formatDateForAPI,
} from "@/lib/api";
import { validateBookingForm } from "@/lib/utils";
import type { Court, SlotStatus, BookingFormData } from "@/lib/types";

type Step = 1 | 2 | 3 | 4;

function BookingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedCourt = searchParams.get("court");

  // Step state
  const [step, setStep] = useState<Step>(1);

  // Data states
  const [courts, setCourts] = useState<Court[]>([]);
  const [availableSlots, setAvailableSlots] = useState<SlotStatus[]>([]);

  // Selection states
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Partial<BookingFormData>>({});

  // Loading states
  const [loadingCourts, setLoadingCourts] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Fetch courts on mount
  useEffect(() => {
    async function fetchCourts() {
      try {
        const response = await getCourts();
        if (response.data) {
          setCourts(response.data);
          if (preselectedCourt) {
            const court = response.data.find(
              (c) => c.id === parseInt(preselectedCourt),
            );
            if (court) {
              setSelectedCourt(court);
              setStep(2);
            }
          }
        }
      } catch (error) {
        toast.error("Failed to load studios. Please check your connection.");
        console.error(error);
      } finally {
        setLoadingCourts(false);
      }
    }
    fetchCourts();
  }, [preselectedCourt]);

  // Fetch availability function
  const fetchAvailability = useCallback(async () => {
    if (!selectedCourt || !selectedDate) return;

    setLoadingSlots(true);
    setAvailableSlots([]);
    setSelectedTime(null);

    try {
      const response = await checkAvailability(
        formatDateForAPI(selectedDate),
        selectedCourt.id,
      );
      if (response.data?.slots) {
        setAvailableSlots(response.data.slots);
      }
    } catch (error) {
      toast.error("Failed to check availability. Please try again.");
      console.error(error);
    } finally {
      setLoadingSlots(false);
    }
  }, [selectedCourt, selectedDate]);

  // Fetch availability when entering step 3
  useEffect(() => {
    if (step === 3 && selectedCourt && selectedDate) {
      fetchAvailability();
    }
  }, [step, selectedCourt, selectedDate, fetchAvailability]);

  // Form validation
  const validateForm = (): boolean => {
    const newErrors = validateBookingForm(formData);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle booking submission
  const handleSubmit = async () => {
    if (!validateForm()) return;
    if (!selectedCourt || !selectedDate || !selectedTime) {
      toast.error("Please complete all steps before submitting");
      return;
    }

    setSubmitting(true);

    try {
      const response = await createReservation({
        date: formatDateForAPI(selectedDate),
        timeslot: selectedTime,
        user_id: getUserId(),
        court_id: selectedCourt.id,
      });

      if (response.status === "success" && response.data) {
        localStorage.setItem(
          "lastBooking",
          JSON.stringify({
            id: response.data.id,
            court: selectedCourt,
            date: formatDateForAPI(selectedDate),
            time: selectedTime,
            name: formData.name,
          }),
        );

        toast.success("Booking successful!");
        router.push("/booking/success");
      }
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to create booking";
      toast.error(errorMessage);

      if (
        errorMessage.includes("already") ||
        errorMessage.includes("fully booked")
      ) {
        fetchAvailability();
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Navigation
  const nextStep = () => step < 4 && setStep((step + 1) as Step);
  const prevStep = () => step > 1 && setStep((step - 1) as Step);

  const canProceed = () => {
    switch (step) {
      case 1:
        return selectedCourt !== null;
      case 2:
        return selectedDate !== null;
      case 3:
        return selectedTime !== null;
      case 4:
        return (
          formData.name.trim() && formData.email.trim() && formData.phone.trim()
        );
      default:
        return false;
    }
  };

  // Step content renderer
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <StepContent icon={Building} title="Step 1: Select Studio">
            {loadingCourts ? (
              <SkeletonList count={2} height={100} />
            ) : courts.length === 0 ? (
              <EmptyState message="No studios available. Please try again later." />
            ) : (
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                {courts.map((court) => (
                  <StudioCard
                    key={court.id}
                    court={court}
                    selected={selectedCourt?.id === court.id}
                    onClick={() => setSelectedCourt(court)}
                  />
                ))}
              </div>
            )}
          </StepContent>
        );

      case 2:
        return (
          <StepContent icon={Calendar} title="Step 2: Select Date">
            <DatePicker
              selectedDate={selectedDate}
              onSelect={setSelectedDate}
            />
          </StepContent>
        );

      case 3:
        return (
          <StepContent icon={Clock} title="Step 3: Select Time">
            <TimeSlotGrid
              slots={availableSlots}
              selectedTime={selectedTime}
              onSelect={setSelectedTime}
              loading={loadingSlots}
            />
          </StepContent>
        );

      case 4:
        return (
          <StepContent icon={User} title="Step 4: Your Details">
            <div style={{ maxWidth: "100%" }}>
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                error={errors.name}
              />
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                error={errors.email}
              />
              <Input
                label="Phone Number"
                type="tel"
                placeholder="e.g. 081234567890"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                error={errors.phone}
              />
            </div>
          </StepContent>
        );
    }
  };

  return (
    <>
      <Header />

      <BookingPageHeader
        title="Book Your Session"
        subtitle="Select your studio, date, and time"
      />

      {/* Main Content */}
      <section
        style={{ padding: "40px 0 80px", background: "var(--color-bg-soft)" }}
      >
        <div className="container">
          <div
            className="booking-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 2fr) minmax(280px, 1fr)",
              gap: 32,
            }}
          >
            {/* Form Card */}
            <Card padding="lg" hover={false}>
              <StepIndicator currentStep={step} />
              {renderStepContent()}

              {/* Navigation */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 32,
                  paddingTop: 24,
                  borderTop: "1px solid var(--border-color)",
                }}
              >
                {step > 1 ? (
                  <Button variant="secondary" onClick={prevStep}>
                    <ArrowLeft size={18} />
                    Back
                  </Button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <Button onClick={nextStep} disabled={!canProceed()}>
                    Next
                    <ArrowRight size={18} />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!canProceed() || submitting}
                    isLoading={submitting}
                  >
                    Confirm Booking
                    <ArrowRight size={18} />
                  </Button>
                )}
              </div>
            </Card>

            {/* Summary Sidebar */}
            <div className="summary-sticky">
              <BookingSummary
                court={selectedCourt}
                date={selectedDate}
                time={selectedTime}
                formData={formData}
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx global>{`
        @media (max-width: 900px) {
          .booking-grid {
            grid-template-columns: 1fr !important;
          }
          .summary-sticky {
            order: -1;
          }
        }
        .summary-sticky {
          position: sticky;
          top: 100px;
          height: fit-content;
        }
      `}</style>
    </>
  );
}

// Main export with Suspense
export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Loader2
            size={40}
            className="animate-spin"
            style={{ color: "var(--color-primary)" }}
          />
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
