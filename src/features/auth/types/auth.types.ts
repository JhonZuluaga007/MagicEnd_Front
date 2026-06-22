export interface User {
  id: string;
  address: string;
  username: string;
  avatarUrl?: string;
}

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (address: string) => Promise<void>;
  logout: () => void;
}
