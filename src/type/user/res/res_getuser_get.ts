export interface ResGetuserGet {
  user: User;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  line_id: string;
  email: string;
  role: string;
}
