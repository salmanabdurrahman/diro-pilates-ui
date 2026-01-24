import type {
  APIResponse,
  Court,
  AvailabilityResponse,
  Reservation,
  CreateReservationPayload,
} from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

export class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
    this.name = "APIError";
  }
}

export async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<APIResponse<T>> {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      ...options,
    });

    let json;
    try {
      json = await res.json();
    } catch {
      throw new APIError(
        "Invalid response from server",
        res.status,
        "PARSE_ERROR",
      );
    }

    if (!res.ok) {
      throw new APIError(
        json.message || `Request failed with status ${res.status}`,
        res.status,
        json.status === "error" ? "API_ERROR" : undefined,
      );
    }

    return json;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }

    // Network error or other fetch error
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new APIError(
        "Unable to connect to server. Please check your connection.",
        0,
        "NETWORK_ERROR",
      );
    }

    throw new APIError(
      error instanceof Error ? error.message : "Something went wrong",
      0,
      "UNKNOWN_ERROR",
    );
  }
}

// Get all courts/studios
export const getCourts = () => fetchAPI<Court[]>("/courts");

// Check availability for a specific court and date
export const checkAvailability = (date: string, courtId: number) =>
  fetchAPI<AvailabilityResponse>(
    `/reservations/check?date=${encodeURIComponent(date)}&court_id=${encodeURIComponent(courtId.toString())}`,
  );

// Create a new reservation
export const createReservation = (payload: CreateReservationPayload) =>
  fetchAPI<Reservation>("/reservations", {
    method: "POST",
    body: JSON.stringify(payload),
  });

// Generate a unique user ID
export const getUserId = (): string => {
  if (typeof window === "undefined") return "";

  let userId = localStorage.getItem("diro_user_id");
  if (!userId) {
    userId = `user_${crypto.randomUUID()}`;
    localStorage.setItem("diro_user_id", userId);
  }
  return userId;
};

// Format date for API (YYYY-MM-DD)
export const formatDateForAPI = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
