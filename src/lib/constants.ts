/** Auth: stored after login (value can be any truthy string for static UI). */
export const AUTH_STORAGE_KEY = "vastu-auth";

/** Role after login: "customer" | "expert". Used for redirect and guards. */
export const USER_TYPE_KEY = "vastu-user-type";

export type UserType = "customer" | "expert";

export const SPECIALIZATIONS = [
  "Birth Chart",
  "Match Making",
  "Career",
  "Finance",
  "Health",
  "Prashna Kundali",
  "Muhurat",
  "Numerology",
  "Vastu",
  "Tarot",
  "Palmistry",
] as const;

export const LANGUAGES = ["Hindi", "Gujarati", "English", "Sanskrit", "Marathi"] as const;

export const SERVICE_TYPES = [
  { value: "video", label: "Video Call" },
  { value: "voice", label: "Voice Call" },
  { value: "chat", label: "Chat" },
  { value: "in_person", label: "In Person" },
  { value: "report", label: "Written Report" },
] as const;
