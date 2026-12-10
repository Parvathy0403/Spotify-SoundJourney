import { useState } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { Check, Clock, Edit3, Music2, Plus, Trash2, X } from 'lucide-react';
import SongCard from './SongCard';
import { formatDurationHuman } from '../utils/formatters';

export default function StageCard({
  stage,
  stageIndex,
  onRenameStage,
  onDeleteStage,
  onAddSongClick,
  onEditSong,
  onRemoveSong,
  onOpenNote,
  onPlaySong,
}) {
  const [editing, setEditing] = useState(false);
  const [stageName, setStageName] = useState(stage.stageName);
  const [stageDescription, setStageDescription] = useState(stage.stageDescription || '');

  const stageColors = [
    'from-violet-600/20 to-purple-500/5 border-violet-500/30',
    'from-sky-500/20 to-indigo-500/5 border-sky-500/30',
    'from-fuchsia-500/20 to-violet-500/5 border-fuchsia-500/30',
  ];
  const headerAccent = stageColors[stageIndex % stageColors.length];

  const handleSaveStage = async () => {
    if (!stageName.trim()) return;
    await onRenameStage(stage._id, {
      stageName: stageName.trim(),
      stageDescription: stageDescription.trim(),
    });
    setEditing(false);
  };

  return (
    <div className="glass-card flex flex-col overflow-hidden border border-white/12">
      {/* Stage Header */}
      <div className={`p-4 bg-gradient-to-br border-b border-white/10 ${headerAccent}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 flex-1 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-xs font-display font-bold text-white shrink-0 mt-0.5">
              {stageIndex + 1}
            </span>

            {editing ? (
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={stageName}
                  onChange={(e) => setStageName(e.target.value)}
                  className="input-dark py-1.5 px-3 text-sm font-semibold"
                  placeholder="Stage name"
                />
                <input
                  type="text"
                  value={stageDescription}
                  onChange={(e) => setStageDescription(e.target.value)}
                  className="input-dark py-1.5 px-3 text-xs"
                  placeholder="Stage description (optional)"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveStage}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-500"
                  >
                    <Check className="w-3.5 h-3.5" /> Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStageName(stage.stageName);
                      setStageDescription(stage.stageDescription || '');
                      setEditing(false);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 text-slate-300 text-xs hover:bg-white/15"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="min-w-0 flex-1">
                <h3 className="font-display font-bold text-base text-white truncate">
                  {stage.stageName}
                </h3>
                {stage.stageDescription && (
                  <p className="text-xs text-slate-300/80 mt-0.5 line-clamp-2">
                    {stage.stageDescription}
                  </p>
                )}
              </div>
            )}
          </div>

          {!editing && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setStageName(stage.stageName);
                  setStageDescription(stage.stageDescription || '');
                  setEditing(true);
                }}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title="Edit stage name"
                aria-label="Edit stage"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDeleteStage(stage)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                title="Delete stage"
                aria-label="Delete stage"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Music2 className="w-3.5 h-3.5 text-sky-400" />
              {stage.songs?.length || 0} tracks
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-lavender" />
              {formatDurationHuman(stage.stageDuration || 0)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAddSongClick(stage)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-600/80 hover:bg-violet-500 text-white font-semibold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Song
          </button>
        </div>
      </div>

      {/* Droppable Song List */}
      <Droppable droppableId={String(stage._id)}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`p-3.5 flex-1 min-h-[180px] space-y-2.5 transition-colors ${
              snapshot.isDraggingOver ? 'bg-violet-500/10' : 'bg-transparent'
            }`}
          >
            {(stage.songs || []).length === 0 ? (
              <div className="h-full min-h-[140px] rounded-xl border border-dashed border-white/15 flex flex-col items-center justify-center text-center p-4">
                <Music2 className="w-6 h-6 text-slate-500 mb-2" />
                <p className="text-xs text-slate-400">
                  Drag songs here or click <span className="text-lavender font-semibold">Add Song</span>
                </p>
              </div>
            ) : (
              stage.songs.map((song, idx) => (
                <SongCard
                  key={song._id}
                  song={song}
                  index={idx}
                  onEditSong={(sg) => onEditSong(stage, sg)}
                  onRemoveSong={(sg) => onRemoveSong(stage, sg)}
                  onOpenNote={(sg) => onOpenNote(sg)}
                  onPlaySong={onPlaySong}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
