export interface ResLoginPost {
  user: User;
  token_type: string;
  access_token: string;
  access_expires_at: Date;
  refresh_token: string;
  refresh_expires_at: Date;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  line_id: string;
  email: string;
  role: string;
}
