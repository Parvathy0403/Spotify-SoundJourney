export const JOURNEY_CATEGORIES = [
  'Road Trip',
  'Study',
  'Workout',
  'Relaxation',
  'Celebration',
  'Memories',
  'Travel',
  'Custom',
];

export const CATEGORY_BADGE_STYLES = {
  'Road Trip': 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  Study: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
  Workout: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30',
  Relaxation: 'bg-teal-500/15 text-teal-300 border-teal-400/30',
  Celebration: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  Memories: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  Travel: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
  Custom: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
};

export const COVER_PRESETS = [
  {
    label: 'Coastal Sunset',
    url: '/art/coastal.svg',
  },
  {
    label: 'Campus Dusk',
    url: '/art/campus.svg',
  },
  {
    label: 'Rainy Sanctuary',
    url: '/art/rain.svg',
  },
  {
    label: 'Neon Workout',
    url: '/art/workout.svg',
  },
  {
    label: 'Vinyl Studio',
    url: '/art/vinyl.svg',
  },
  {
    label: 'Soundwave Pulse',
    url: '/art/wave.svg',
  },
];

export const formatDuration = (totalSeconds = 0) => {
  const sec = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const rem = sec % 60;
  if (hrs > 0) {
    return `${hrs}h ${String(mins).padStart(2, '0')}m`;
  }
  return `${mins}:${String(rem).padStart(2, '0')}`;
};

export const formatDurationHuman = (totalSeconds = 0) => {
  const sec = Math.max(0, Math.round(Number(totalSeconds) || 0));
  if (sec === 0) return '0 min';
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const rem = sec % 60;
  if (hrs > 0) return `${hrs} hr ${mins} min`;
  if (mins > 0) return `${mins} min ${rem > 0 ? `${rem}s` : ''}`.trim();
  return `${rem} sec`;
};

export const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const parseTimeToSeconds = (input) => {
  if (typeof input === 'number' && Number.isFinite(input) && input > 0) return Math.round(input);
  const str = String(input || '').trim();
  if (/^\d+$/.test(str)) return Number(str);
  const match = str.match(/^(\d+):([0-5]?\d)$/);
  if (match) {
    return Number(match[1]) * 60 + Number(match[2]);
  }
  return 0;
};
