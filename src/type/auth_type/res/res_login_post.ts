export interface ResLoginPost {
  user: User;
  first_login: boolean;
  token_type: string;
  access_token: string;
  access_expires_at: string;
  refresh_token: string;
  refresh_expires_at: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  line_id: string;
  email: string;
  role: string;
}
