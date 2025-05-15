export const ROUTES = {
  LOGIN: "/(auths)/login",
  SIGNUP: "/(auths)/signup",
  HOME: "/(tabs)",
  WELCOME: "/welcome",
  REMINDER: "/reminder",
  PLAYLIST: (id: string) => `/playlist/${id}` as const,
  MUSIC: (id: string) => `/music/${id}` as const,
} as const;
