import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { api, ApiError } from "../lib/apiClient";
import type { Utilisateur, LoginDto, RegisterDto, AuthResponse } from "../types/auth";

interface AuthState {
  user: Utilisateur | null;
  token: string | null;
}

interface AuthContextValue extends AuthState {
  isAuthenticated: boolean;
  login: (dto: LoginDto) => Promise<void>;
  register: (dto: RegisterDto) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadFromStorage(): AuthState {
  try {
    const token = localStorage.getItem("tb_token");
    const raw   = localStorage.getItem("tb_user");
    if (token && raw) {
      return { token, user: JSON.parse(raw) as Utilisateur };
    }
  } catch {
    // corrupted storage — ignore
  }
  return { token: null, user: null };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(loadFromStorage);

  const login = useCallback(async (dto: LoginDto): Promise<void> => {
    const res = await api.post<AuthResponse>("/auth/login", {
      Email: dto.email,
      MotDePasse: dto.motDePasse,
    });
    localStorage.setItem("tb_token", res.token);
    localStorage.setItem("tb_user", JSON.stringify(res.utilisateur));
    setState({ token: res.token, user: res.utilisateur });
  }, []);

  const register = useCallback(async (dto: RegisterDto): Promise<void> => {
    await api.post<unknown>("/auth/register", {
      Nom:          dto.nom,
      Prenom:       dto.prenom,
      Email:        dto.email,
      Telephone:    dto.telephone,
      MotDePasse:   dto.motDePasse,
      Role:         dto.role,
      EntrepriseId: dto.entrepriseId,
    });
  }, []);

  const logout = useCallback((): void => {
    localStorage.removeItem("tb_token");
    localStorage.removeItem("tb_user");
    setState({ token: null, user: null });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        isAuthenticated: !!state.token,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

export { ApiError };
