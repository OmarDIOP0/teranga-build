import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import { useAuth, ApiError } from "../../contexts/AuthContext";

const schema = z.object({
  email:      z.string().email("Adresse e-mail invalide"),
  motDePasse: z.string().min(1, "Mot de passe requis"),
});

type FormData = z.infer<typeof schema>;

export default function SignInForm() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [showPwd, setShowPwd]     = useState(false);
  const [apiError, setApiError]   = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData): Promise<void> => {
    setApiError(null);
    try {
      await login({ email: data.email, motDePasse: data.motDePasse });
      navigate("/tableau-de-bord", { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        setApiError(err.message);
      } else {
        setApiError("Impossible de se connecter. Vérifiez votre connexion.");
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
    <div className="flex flex-col flex-1">
      <div className="w-full max-w-md pt-10 mx-auto">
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
            Connexion
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Entrez vos identifiants pour accéder à TerangaBuild
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {apiError && (
            <div className="rounded-lg bg-error-50 border border-error-200 px-4 py-3 text-sm text-error-700 dark:bg-error-500/10 dark:border-error-500/30 dark:text-error-400">
              {apiError}
            </div>
          )}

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
            {errors.email && (
              <p className="mt-1 text-xs text-error-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Mot de passe <span className="text-error-500">*</span>
            </label>
            <div className="relative">
              <input
                {...register("motDePasse")}
                type={showPwd ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                className={inputCls(!!errors.motDePasse)}
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                tabIndex={-1}
              >
                {showPwd ? (
                  <EyeIcon className="size-5 fill-current" />
                ) : (
                  <EyeCloseIcon className="size-5 fill-current" />
                )}
              </button>
            </div>
            {errors.motDePasse && (
              <p className="mt-1 text-xs text-error-500">{errors.motDePasse.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-brand-500 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? "Connexion en cours…" : "Se connecter"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Pas encore de compte ?{" "}
          <Link to="/inscription" className="text-brand-500 hover:text-brand-600 font-medium dark:text-brand-400">
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}
