export const API_URL = process.env.API_URL ?? "http://localhost:5000";

export const endpoints = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    me: "/auth/me",
    refresh_token: "/auth/refresh",
    logout: "/auth/logout",
    password: "/auth/password",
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
    listmodels: "/models",
    uploadModel: "/models",
    getmodel: (id: string) => `/models/${id}`,
    sharelink: (id: string) => `/models/${id}/share-link`,
  },
  estimatejobs: {
    listestimatejobs: "/estimate-jobs",
    Createestimatejobs: "/estimate-jobs",
    getestimejop: (id: string) => `/estimate-jobs/${id}`,
  },
  contactrequests: "/contact-requests",
  quotes: {
    listquotes: "/quotes",
    createquotes: "/quotes",
    Sendquotetoshop: (id: string) => `/quotes/${id}/send`,
  },
  printers: {
    listprinters: "/printers",
    getprinters: (id: number) => `/printers/${id}`,
  },
  shopcontact: {
    shop: "/shop",
  },
} as const;
