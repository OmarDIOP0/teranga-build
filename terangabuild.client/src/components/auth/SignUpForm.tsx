import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import { useAuth, ApiError } from "../../contexts/AuthContext";
import type { UserRole } from "../../types/auth";

const ROLES: { value: UserRole; label: string }[] = [
  { value: "Admin",       label: "Administrateur" },
  { value: "ChefProjet",  label: "Chef de projet" },
  { value: "Comptable",   label: "Comptable" },
  { value: "Commercial",  label: "Commercial" },
  { value: "RH",          label: "Ressources humaines" },
  { value: "Technicien",  label: "Technicien" },
  { value: "Lecteur",     label: "Lecteur" },
];

const schema = z
  .object({
    nom:        z.string().min(2, "Nom requis (min 2 caractères)"),
    prenom:     z.string().min(2, "Prénom requis (min 2 caractères)"),
    email:      z.string().email("Adresse e-mail invalide"),
    telephone:  z.string().optional(),
    motDePasse: z.string().min(8, "Minimum 8 caractères"),
    confirmation: z.string(),
    role:       z.string().min(1, "Rôle requis") as z.ZodType<UserRole>,
  })
  .refine((d) => d.motDePasse === d.confirmation, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmation"],
  });

type FormData = z.infer<typeof schema>;

export default function SignUpForm() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPwd,  setShowPwd]  = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: "Technicien" },
  });

  const onSubmit = async (data: FormData): Promise<void> => {
    setApiError(null);
    try {
      await registerUser({
        nom:        data.nom,
        prenom:     data.prenom,
        email:      data.email,
        telephone:  data.telephone || undefined,
        motDePasse: data.motDePasse,
        role:       data.role,
      });
      toast.success("Compte créé avec succès ! Vous pouvez vous connecter.");
      navigate("/connexion");
    } catch (err) {
      if (err instanceof ApiError) {
        setApiError(err.message);
      } else {
        setApiError("Une erreur est survenue. Veuillez réessayer.");
      }
    }
  };

  const inputCls = (hasErr: boolean) =>
    [
      "w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-800 bg-white",
      "placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors",
      "dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500",
      hasErr
        ? "border-error-300 focus:border-error-400 focus:ring-error-500/10"
        : "border-gray-200 focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-700",
    ].join(" ");

  return (
    <div className="flex flex-col flex-1 w-full overflow-y-auto lg:w-1/2 no-scrollbar">
      <div className="w-full max-w-md mx-auto mb-5 sm:pt-10">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          ← Retour à l'accueil
        </Link>
      </div>

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div className="mb-8">
          <h1 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
            Créer un compte
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Rejoignez TerangaBuild et gérez vos chantiers efficacement
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {apiError && (
            <div className="rounded-lg bg-error-50 border border-error-200 px-4 py-3 text-sm text-error-700 dark:bg-error-500/10 dark:border-error-500/30 dark:text-error-400">
              {apiError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Nom <span className="text-error-500">*</span>
              </label>
              <input
                {...register("nom")}
                placeholder="Diallo"
                className={inputCls(!!errors.nom)}
              />
              {errors.nom && <p className="mt-1 text-xs text-error-500">{errors.nom.message}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Prénom <span className="text-error-500">*</span>
              </label>
              <input
                {...register("prenom")}
                placeholder="Moussa"
                className={inputCls(!!errors.prenom)}
              />
              {errors.prenom && <p className="mt-1 text-xs text-error-500">{errors.prenom.message}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Adresse e-mail <span className="text-error-500">*</span>
            </label>
            <input
              {...register("email")}
              type="email"
              placeholder="prenom.nom@exemple.com"
              autoComplete="email"
              className={inputCls(!!errors.email)}
            />
            {errors.email && <p className="mt-1 text-xs text-error-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Téléphone
            </label>
            <input
              {...register("telephone")}
              type="tel"
              placeholder="+221 77 000 00 00"
              className={inputCls(false)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Rôle <span className="text-error-500">*</span>
            </label>
            <select {...register("role")} className={inputCls(!!errors.role)}>
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
            {errors.role && <p className="mt-1 text-xs text-error-500">{errors.role.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Mot de passe <span className="text-error-500">*</span>
            </label>
            <div className="relative">
              <input
                {...register("motDePasse")}
                type={showPwd ? "text" : "password"}
                placeholder="Min. 8 caractères"
                autoComplete="new-password"
                className={inputCls(!!errors.motDePasse)}
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                tabIndex={-1}
              >
                {showPwd ? <EyeIcon className="size-5 fill-current" /> : <EyeCloseIcon className="size-5 fill-current" />}
              </button>
            </div>
            {errors.motDePasse && <p className="mt-1 text-xs text-error-500">{errors.motDePasse.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Confirmer le mot de passe <span className="text-error-500">*</span>
            </label>
            <div className="relative">
              <input
                {...register("confirmation")}
                type={showConf ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="new-password"
                className={inputCls(!!errors.confirmation)}
              />
              <button
                type="button"
                onClick={() => setShowConf((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                tabIndex={-1}
              >
                {showConf ? <EyeIcon className="size-5 fill-current" /> : <EyeCloseIcon className="size-5 fill-current" />}
              </button>
            </div>
            {errors.confirmation && <p className="mt-1 text-xs text-error-500">{errors.confirmation.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-brand-500 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? "Création en cours…" : "Créer mon compte"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Déjà un compte ?{" "}
          <Link to="/connexion" className="text-brand-500 hover:text-brand-600 font-medium dark:text-brand-400">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
