import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import { fadeUp } from "../../lib/motion";

const INFOS = [
  { icon: MapPin, label: "Adresse", value: "Plateau, Dakar — Sénégal", sub: "Immeuble Fahd, 4e étage" },
  { icon: Phone,  label: "Téléphone", value: "+221 33 000 00 00", sub: "Lun–Ven, 8h–18h" },
  { icon: Mail,   label: "Email", value: "contact@terangabuild.sn", sub: "Réponse sous 24h" },
  { icon: Clock,  label: "Horaires", value: "Lun–Ven : 8h00–18h00", sub: "Sam : 9h00–13h00" },
];

const RAISONS = [
  "Demande de démo personnalisée",
  "Question sur les tarifs",
  "Support technique",
  "Partenariat",
  "Autre",
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ nom: "", email: "", tel: "", raison: RAISONS[0], message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
    toast.success("Message envoyé ! Nous vous répondrons sous 24h.");
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-brand-25 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 {...fadeUp()} className="text-4xl sm:text-5xl font-extrabold text-brand-500 mb-4">
            Parlons de votre projet.
          </motion.h1>
          <motion.p {...fadeUp(0.1)} className="text-xl text-gray-500 max-w-xl mx-auto">
            Notre équipe est disponible pour répondre à toutes vos questions et vous guider dans votre démarrage.
          </motion.p>
        </div>
      </section>

      {/* Contenu */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Infos de contact */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div {...fadeUp()}>
                <h2 className="text-xl font-bold text-brand-500 mb-6">Nos coordonnées</h2>
                <div className="space-y-4">
                  {INFOS.map((info) => {
                    const Icon = info.icon;
                    return (
                      <div key={info.label} className="flex items-start gap-4">
                        <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                          <Icon size={18} className="text-brand-500" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-0.5">{info.label}</p>
                          <p className="text-sm font-semibold text-gray-800">{info.value}</p>
                          <p className="text-xs text-gray-500">{info.sub}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Map placeholder */}
              <motion.div {...fadeUp(0.1)} className="rounded-2xl bg-brand-50 border border-brand-100 h-52 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={32} className="text-brand-300 mx-auto mb-2" />
                  <p className="text-sm font-medium text-brand-400">Plateau, Dakar</p>
                  <p className="text-xs text-brand-300">Sénégal</p>
                </div>
              </motion.div>
            </div>

            {/* Formulaire */}
            <motion.div {...fadeUp(0.1)} className="lg:col-span-3">
              {sent ? (
                <div className="rounded-2xl border border-success-200 bg-success-50 p-10 text-center h-full flex flex-col items-center justify-center">
                  <div className="h-16 w-16 rounded-full bg-success-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-success-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Message envoyé !</h3>
                  <p className="text-sm text-gray-500 max-w-xs">
                    Notre équipe vous contactera dans les 24 heures ouvrées. Merci de votre confiance.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm space-y-5">
                  <h2 className="text-xl font-bold text-brand-500 mb-6">Envoyez-nous un message</h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Nom complet *</label>
                      <input
                        required
                        value={form.nom}
                        onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                        placeholder="Ibrahima Diallo"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                        placeholder="ibrahima@idconstruction.sn"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Téléphone (WhatsApp de préférence)</label>
                    <input
                      type="tel"
                      value={form.tel}
                      onChange={(e) => setForm((f) => ({ ...f, tel: e.target.value }))}
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                      placeholder="+221 77 000 00 00"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Raison du contact</label>
                    <select
                      value={form.raison}
                      onChange={(e) => setForm((f) => ({ ...f, raison: e.target.value }))}
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                    >
                      {RAISONS.map((r) => <option key={r}>{r}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Votre message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 resize-none"
                      placeholder="Décrivez votre besoin, la taille de votre équipe, le nombre de chantiers…"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent-500 py-3.5 text-sm font-bold text-white hover:bg-accent-600 transition-colors disabled:opacity-70"
                  >
                    {loading ? (
                      <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    ) : (
                      <Send size={16} />
                    )}
                    {loading ? "Envoi en cours…" : "Envoyer le message"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
