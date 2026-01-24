// API Response types
export interface APIResponse<T> {
  status: "success" | "error";
  message: string;
  data?: T;
}

// Court & Slot types
export interface CourtSlot {
  id: number;
  start_time: string;
  end_time: string;
  court_id: number;
  created_at: string;
  updated_at: string;
}

export interface Court {
  id: number;
  name: string;
  description: string;
  slots?: CourtSlot[];
  created_at: string;
  updated_at: string;
}

// Availability check types
export interface SlotStatus {
  time: string;
  is_booked: boolean;
}

export interface AvailabilityResponse {
  court_id: string;
  date: string;
  slots: SlotStatus[];
}

// Reservation types
export interface Reservation {
  id: number;
  date: string;
  timeslot: string;
  user_id: string;
  court_id: number;
  created_at: string;
  updated_at: string;
}

export interface CreateReservationPayload {
  date: string;
  timeslot: string;
  user_id: string;
  court_id: number;
}

// Booking form data
export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
}

// Booking state
export interface BookingState {
  selectedCourt: Court | null;
  selectedDate: string | null;
  selectedTime: string | null;
  formData: BookingFormData;
}
