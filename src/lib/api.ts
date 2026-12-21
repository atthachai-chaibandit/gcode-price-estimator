export const API_URL = process.env.API_URL ?? "http://localhost:5000";

export const endpoints = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    me: "/auth/me",
    refresh_token: "/auth/refresh",
    logout: "/auth/logout",
  },
  user: "/auth/me",

  pricing: {
    getpricing: "/settings",
    updatepricing: "/settings",
  },
  materials: {
    listmaterials: "/materials",
    getbyid: (id: number) => `/materials/${id}`,
  },
  model3D: {
    uploadModel: "/models",
  },
  printjobs: {
    Createprintjobs: "print-jobs",
  },
  quotes: {
    createquotes: "/quotes",
    Sendquotetoshop: (id: string) => `/quotes/${id}/send`,
  },
  printers: {
    getprinters: (id: number) => `/printers/${id}`,
  },
} as const;
