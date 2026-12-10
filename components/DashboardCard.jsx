import { motion } from 'framer-motion';

export default function DashboardCard({ title, value, subtitle, icon: Icon, accent = 'violet' }) {
  const accentStyles = {
    violet: 'from-violet-500/20 to-purple-500/5 text-violet-300 border-violet-500/25',
    blue: 'from-sky-500/20 to-cyan-500/5 text-sky-300 border-sky-500/25',
    lavender: 'from-purple-500/20 to-pink-500/5 text-lavender border-purple-500/25',
    emerald: 'from-emerald-500/20 to-teal-500/5 text-emerald-300 border-emerald-500/25',
  };

  const badge = accentStyles[accent] || accentStyles.violet;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card glass-card-hover p-5 flex items-center justify-between gap-4"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>
        <p className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-white">{value}</p>
        {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
      </div>
      {Icon && (
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-br border flex items-center justify-center shrink-0 ${badge}`}
        >
          <Icon className="w-6 h-6" />
        </div>
      )}
    </motion.div>
  );
}
