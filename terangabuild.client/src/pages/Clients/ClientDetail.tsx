import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Edit3, Mail, Phone, MapPin, Building2, FileText, Loader2, AlertCircle } from "lucide-react";
import { api, ApiError } from "../../lib/apiClient";
import { getTypeClientConfig, type ClientDetail as ClientDetailType } from "../../types/client";

const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));

export default function ClientDetail() {
  const { id } = useParams<{ id: string }>();
  const [client, setClient] = useState<ClientDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.get<ClientDetailType>(`/client/${id}`)
      .then(setClient)
      .catch((e) => setError(e instanceof ApiError ? e.message : "Impossible de charger le client"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-20 text-gray-400">
        <Loader2 size={22} className="animate-spin text-brand-500" />
        <span className="text-sm">Chargement…</span>
      </div>
    );
  }

  if (error || !client) {
    return (
      <div className="space-y-5 max-w-3xl">
        <div className="flex items-center gap-3">
          <Link
            to="/clients"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft size={16} />
          </Link>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">Détail client</h1>
        </div>
        <div className="flex items-start gap-3 rounded-xl border border-error-200 bg-error-50 p-4 dark:border-error-500/20 dark:bg-error-500/10">
          <AlertCircle size={18} className="mt-0.5 flex-shrink-0 text-error-500" />
          <p className="text-sm font-medium text-error-700 dark:text-error-400">{error ?? "Client introuvable"}</p>
        </div>
      </div>
    );
  }

  const cfg = getTypeClientConfig(client.typeClient);
  const initiales = client.raisonSociale
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0] ?? "")
    .join("")
    .toUpperCase();

  return (
    <div className="space-y-6 max-w-3xl">
      {/* En-tête */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/clients"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft size={16} />
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-100 text-sm font-bold text-brand-600 dark:bg-brand-500/20 dark:text-brand-400">
              {initiales}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-800 dark:text-white/90">{client.raisonSociale}</h1>
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                  {cfg.label}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Code : {client.code}</p>
            </div>
          </div>
        </div>
        <Link
          to={`/clients/${id}/modifier`}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
        >
          <Edit3 size={14} />
          Modifier
        </Link>
      </div>

      {/* Informations principales */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Contact */}
        <InfoCard title="Contact">
          {client.email && (
            <InfoRow icon={<Mail size={14} />} label="Email" value={client.email} />
          )}
          {client.telephone && (
            <InfoRow icon={<Phone size={14} />} label="Téléphone" value={client.telephone} />
          )}
          {(client.adresse || client.ville) && (
            <InfoRow
              icon={<MapPin size={14} />}
              label="Adresse"
              value={[client.adresse, client.ville].filter(Boolean).join(", ")}
            />
          )}
          {!client.email && !client.telephone && !client.adresse && !client.ville && (
            <p className="text-sm text-gray-400 dark:text-gray-500">Aucune information de contact</p>
          )}
        </InfoCard>

        {/* Chantiers & stats */}
        <InfoCard title="Activité">
          <InfoRow
            icon={<Building2 size={14} />}
            label="Chantiers"
            value={`${client.nombreChantiers} chantier${client.nombreChantiers !== 1 ? "s" : ""}`}
          />
          <InfoRow
            icon={<FileText size={14} />}
            label="Client depuis"
            value={client.creeLe ? fmtDate(client.creeLe) : "—"}
          />
        </InfoCard>
      </div>

      {/* Responsable (si renseigné) */}
      {(client.contactNom || client.contactPrenom) && (
        <InfoCard title="Responsable">
          <InfoRow
            icon={<span className="text-xs font-bold">RS</span>}
            label="Nom"
            value={[client.contactPrenom, client.contactNom].filter(Boolean).join(" ")}
          />
          {client.contactFonction && (
            <InfoRow icon={<span className="text-xs">Fn</span>} label="Fonction" value={client.contactFonction} />
          )}
        </InfoCard>
      )}

      {/* Informations légales */}
      {client.ninea && (
        <InfoCard title="Informations légales">
          <InfoRow icon={<span className="text-xs font-bold">NI</span>} label="NINEA" value={client.ninea} />
        </InfoCard>
      )}

      {/* Notes */}
      {client.notes && (
        <InfoCard title="Notes internes">
          <p className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap">{client.notes}</p>
        </InfoCard>
      )}
    </div>
  );
}

// ── Sous-composants ───────────────────────────────────────────────────────────

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
        {title}
      </h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 flex-shrink-0 text-gray-400 dark:text-gray-500">{icon}</span>
      <div className="min-w-0">
        <span className="text-xs text-gray-400 dark:text-gray-500">{label} — </span>
        <span className="text-sm text-gray-700 dark:text-gray-300 break-words">{value}</span>
      </div>
    </div>
  );
}
