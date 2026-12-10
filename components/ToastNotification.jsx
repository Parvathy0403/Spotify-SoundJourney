import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const STYLES = {
  success: {
    border: 'border-emerald-400/40 bg-[#0E181A]/95',
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
  },
  error: {
    border: 'border-rose-400/40 bg-[#1A0E14]/95',
    icon: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
  },
  info: {
    border: 'border-violet-400/40 bg-[#121629]/95',
    icon: <Info className="w-5 h-5 text-violet-400 shrink-0" />,
  },
};

export default function ToastNotification({ toasts, onClose }) {
  return (
    <div className="fixed top-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          const style = STYLES[toast.type] || STYLES.info;
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              className={`pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-2xl border backdrop-blur-xl shadow-2xl ${style.border}`}
            >
              {style.icon}
              <p className="text-sm text-slate-100 font-medium flex-1 leading-snug">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => onClose(toast.id)}
                className="text-slate-400 hover:text-white transition-colors p-0.5"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
