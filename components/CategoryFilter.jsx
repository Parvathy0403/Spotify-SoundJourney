import { JOURNEY_CATEGORIES } from '../utils/formatters';

export default function CategoryFilter({ selected, onSelect }) {
  const options = ['All', ...JOURNEY_CATEGORIES];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {options.map((cat) => {
        const active = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border ${
              active
                ? 'bg-gradient-to-r from-violet-600 to-sky-500 text-white border-transparent shadow-glow'
                : 'bg-white/5 text-slate-300 border-white/10 hover:border-violet-400/40 hover:text-white'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
