import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, ChevronUp, ChevronDown, Users, X, Save } from 'lucide-react';
import { getSupabaseClient } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

interface StaffMember {
  id: string;
  title: string;
  name: string;
  rank: string;
  sort_order: number;
}

export const StaffPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<StaffMember | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [name, setName] = useState('');
  const [rank, setRank] = useState('');
  const [saving, setSaving] = useState(false);

  const loadStaff = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) { setError('The database connection is unavailable.'); setLoading(false); return; }
    const { data, error: loadError } = await supabase.from('staff_directory').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
    if (loadError) setError(loadError.message);
    else { setStaff((data || []) as StaffMember[]); setError(''); }
    setLoading(false);
  };

  useEffect(() => { void loadStaff(); }, []);

  const openNew = () => { setEditing(null); setTitle(''); setName(''); setRank(''); setError(''); setFormOpen(true); };
  const openEdit = (person: StaffMember) => { setEditing(person); setTitle(person.title); setName(person.name); setRank(person.rank); setError(''); setFormOpen(true); };
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isAdmin || !title.trim() || !name.trim() || !rank.trim()) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setSaving(true); setError('');
    const payload = { title: title.trim(), name: name.trim(), rank: rank.trim() };
    const result = editing
      ? await supabase.from('staff_directory').update(payload).eq('id', editing.id)
      : await supabase.from('staff_directory').insert({ ...payload, sort_order: staff.length ? Math.max(...staff.map(p => p.sort_order)) + 1 : 0 });
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    setEditing(null); setTitle(''); setName(''); setRank(''); setFormOpen(false);
    await loadStaff();
  };

  const remove = async (person: StaffMember) => {
    if (!isAdmin || !window.confirm(`Remove ${person.rank} ${person.name} from the staff page?`)) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error: removeError } = await supabase.from('staff_directory').delete().eq('id', person.id);
    if (removeError) setError(removeError.message); else await loadStaff();
  };

  const move = async (person: StaffMember, direction: -1 | 1) => {
    if (!isAdmin) return;
    const index = staff.findIndex(item => item.id === person.id);
    const other = staff[index + direction];
    if (!other) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const firstOrder = other.sort_order, secondOrder = person.sort_order;
    const first = await supabase.from('staff_directory').update({ sort_order: secondOrder }).eq('id', other.id);
    if (first.error) { setError(first.error.message); return; }
    const second = await supabase.from('staff_directory').update({ sort_order: firstOrder }).eq('id', person.id);
    if (second.error) { setError(second.error.message); return; }
    await loadStaff();
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2"><Users className="w-5 h-5 text-sky-600" /><h2 className="text-lg font-bold text-slate-900">Staff Directory</h2></div>
          <p className="text-xs text-slate-500 mt-1">Squadron staff, leadership, and appointments.</p>
        </div>
        {isAdmin && <button type="button" onClick={openNew} className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"><Plus className="w-4 h-4" /> Add Staff Member</button>}
      </div>

      {error && <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">{error}</div>}

      {isAdmin && formOpen && (
        <form onSubmit={save} className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between"><h3 className="text-sm font-bold text-slate-900">{editing ? 'Edit Staff Entry' : 'Add Staff Entry'}</h3><button type="button" onClick={() => { setEditing(null); setTitle(''); setName(''); setRank(''); setFormOpen(false); }} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"><X className="w-4 h-4" /></button></div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="text-xs font-semibold text-slate-600">Title<input required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Commanding Officer" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900" /></label>
            <label className="text-xs font-semibold text-slate-600">Name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900" /></label>
            <label className="text-xs font-semibold text-slate-600">Rank<input required value={rank} onChange={e => setRank(e.target.value)} placeholder="e.g. Capt" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900" /></label>
          </div>
          <div className="flex justify-end"><button disabled={saving} type="submit" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold disabled:opacity-50"><Save className="w-4 h-4" />{saving ? 'Saving…' : editing ? 'Save Changes' : 'Add to Staff Page'}</button></div>
        </form>
      )}

      {loading ? <div className="py-12 text-center text-sm text-slate-500">Loading staff directory…</div> : staff.length === 0 ? <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-slate-300 text-sm text-slate-500">No staff entries have been added yet.</div> : (
        <div className="space-y-3">
          {staff.map((person, index) => (
            <article key={person.id} className="flex items-center gap-3 sm:gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <div className="w-9 h-9 shrink-0 rounded-xl bg-sky-50 border border-sky-100 text-sky-700 flex items-center justify-center font-mono text-xs font-bold">{String(index + 1).padStart(2, '0')}</div>
              <div className="min-w-0 flex-1"><p className="text-[10px] uppercase tracking-wider font-bold text-sky-700">{person.title}</p><h3 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">{person.rank} {person.name}</h3></div>
              {isAdmin && <div className="flex items-center gap-1"><div className="flex flex-col"><button type="button" disabled={index === 0} onClick={() => move(person, -1)} aria-label="Move up" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-25"><ChevronUp className="w-4 h-4" /></button><button type="button" disabled={index === staff.length - 1} onClick={() => move(person, 1)} aria-label="Move down" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-25"><ChevronDown className="w-4 h-4" /></button></div><button type="button" onClick={() => openEdit(person)} aria-label="Edit staff member" className="p-2 rounded-lg text-sky-700 hover:bg-sky-50"><Pencil className="w-4 h-4" /></button><button type="button" onClick={() => remove(person)} aria-label="Delete staff member" className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"><Trash2 className="w-4 h-4" /></button></div>}
            </article>
          ))}
        </div>
      )}
      {!isAdmin && <p className="text-[11px] text-slate-400 text-center">Staff directory · View only</p>}
    </section>
  );
};
