export type UserRole =
  | "SuperAdmin"
  | "Admin"
  | "ChefProjet"
  | "Comptable"
  | "Commercial"
  | "RH"
  | "Technicien"
  | "Lecteur";

export interface Utilisateur {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  role: UserRole;
  estActif: boolean;
  photoUrl?: string;
  entrepriseId?: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  refreshToken: string;
  expiration: string;
  utilisateur: Utilisateur;
}

export interface LoginDto {
  email: string;
  motDePasse: string;
}

export interface RegisterDto {
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  motDePasse: string;
  role: UserRole;
  entrepriseId?: string;
}
