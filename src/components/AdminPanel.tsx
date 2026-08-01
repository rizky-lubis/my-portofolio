import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, Save, RefreshCw, Loader2, CheckCircle, XCircle, Plus, Trash2, Database, Languages, Wrench, FolderOpen, Briefcase, Award, Lock, LogOut } from 'lucide-react';

type Bilingual = { en: string; id: string };
type Level = 'Advanced' | 'Intermediate' | 'Basic';
type CertType = 'hki' | 'network' | 'course';

interface ProjectItem {
  id: string;
  title: string;
  role: Bilingual;
  tech: string[];
  problem: Bilingual;
  solution: Bilingual;
  contribution: { en: string[]; id: string[] };
  outcome: Bilingual;
  metrics?: Bilingual;
}
interface ExperienceItem {
  id: string;
  role: Bilingual;
  company: string;
  period: string;
  contributions: { en: string[]; id: string[] };
}
interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  type: CertType;
  idNumber?: string;
  credentialUrl?: string;
}
interface SkillCategoryItem {
  id: string;
  name: Bilingual;
  skills: { name: string; level: Level }[];
}
interface ContentData {
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  certifications: CertificationItem[];
  skills: SkillCategoryItem[];
  translations: { en: Record<string, string>; id: Record<string, string> };
}

const newProject = (): ProjectItem => ({
  id: 'new-project',
  title: '',
  role: { en: '', id: '' },
  tech: [],
  problem: { en: '', id: '' },
  solution: { en: '', id: '' },
  contribution: { en: [], id: [] },
  outcome: { en: '', id: '' },
  metrics: { en: '', id: '' },
});
const newExperience = (): ExperienceItem => ({
  id: 'new-experience',
  role: { en: '', id: '' },
  company: '',
  period: '',
  contributions: { en: [], id: [] },
});
const newCert = (): CertificationItem => ({
  id: 'new-cert',
  title: '',
  issuer: '',
  year: '',
  type: 'course',
  idNumber: '',
  credentialUrl: '',
});
const newSkillCategory = (): SkillCategoryItem => ({
  id: 'new-category',
  name: { en: '', id: '' },
  skills: [{ name: '', level: 'Basic' }],
});

const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#5A5A40] mb-1">{label}</label>
      {children}
    </div>
  );
}

const inputCls =
  'w-full bg-white border-2 border-[#1A1A1A] text-xs p-2.5 focus:outline-none focus:border-[#5A5A40] font-sans font-semibold';

function TextField({ value, onChange, label }: { value: string; onChange: (v: string) => void; label?: string }) {
  return (
    <Field label={label || ''}>
      <input className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

function BilingualFields({ value, onChange }: { value: Bilingual; onChange: (v: Bilingual) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Field label="EN">
        <textarea
          className={`${inputCls} resize-none`}
          rows={3}
          value={value.en}
          onChange={(e) => onChange({ ...value, en: e.target.value })}
        />
      </Field>
      <Field label="ID">
        <textarea
          className={`${inputCls} resize-none`}
          rows={3}
          value={value.id}
          onChange={(e) => onChange({ ...value, id: e.target.value })}
        />
      </Field>
    </div>
  );
}

function ListField({ value, onChange, label }: { value: string[]; onChange: (v: string[]) => void; label?: string }) {
  return (
    <Field label={label || ''}>
      <textarea
        className={`${inputCls} resize-none font-mono`}
        rows={Math.max(2, value.length + 1)}
        value={value.join('\n')}
        onChange={(e) => onChange(e.target.value.split('\n').filter((l) => l.trim() !== ''))}
      />
      <p className="text-[9px] text-[#5A5A40] mt-1 uppercase tracking-widest font-bold">Satu item per baris</p>
    </Field>
  );
}

function BilingualListField({
  value,
  onChange,
  label,
}: {
  value: { en: string[]; id: string[] };
  onChange: (v: { en: string[]; id: string[] }) => void;
  label?: string;
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#5A5A40] mb-1">{label}</label>
      <div className="grid grid-cols-2 gap-3">
        <textarea
          className={`${inputCls} resize-none font-mono`}
          rows={Math.max(2, value.en.length + 1)}
          value={value.en.join('\n')}
          onChange={(e) => onChange({ ...value, en: e.target.value.split('\n').filter((l) => l.trim() !== '') })}
        />
        <textarea
          className={`${inputCls} resize-none font-mono`}
          rows={Math.max(2, value.id.length + 1)}
          value={value.id.join('\n')}
          onChange={(e) => onChange({ ...value, id: e.target.value.split('\n').filter((l) => l.trim() !== '') })}
        />
      </div>
      <p className="text-[9px] text-[#5A5A40] mt-1 uppercase tracking-widest font-bold">EN kiri, ID kanan — satu item per baris</p>
    </div>
  );
}

function ItemCard({
  title,
  onDelete,
  children,
  collapsed,
  onToggle,
  key,
}: {
  key?: string;
  title: string;
  onDelete: () => void;
  children: ReactNode;
  collapsed: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-[#F2F0EB] border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A]">
      <div className="flex items-center justify-between px-4 py-2.5 border-b-2 border-[#1A1A1A] cursor-pointer" onClick={onToggle}>
        <span className="text-xs font-black uppercase tracking-wider text-[#1A1A1A]">{title || '(untitled)'}</span>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-bold text-[#5A5A40] uppercase tracking-widest">{collapsed ? 'expand' : 'collapse'}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1 border-2 border-[#1A1A1A] bg-white hover:bg-red-100 cursor-pointer"
            title="Delete"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-600" />
          </button>
        </div>
      </div>
      {!collapsed && <div className="p-4 space-y-4">{children}</div>}
    </div>
  );
}

export default function AdminPanel({ onExit }: { onExit: () => void }) {
  const [authState, setAuthState] = useState<'loading' | 'guest' | 'authed'>('loading');
  const [authConfigured, setAuthConfigured] = useState(true);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);
  const [content, setContent] = useState<ContentData>(() => ({
    projects: [],
    experiences: [],
    certifications: [],
    skills: [],
    translations: { en: {}, id: {} },
  }));
  const [tab, setTab] = useState<'texts' | 'skills' | 'projects' | 'experience' | 'certs'>('texts');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [loadingRemote, setLoadingRemote] = useState(true);
  const [remoteSource, setRemoteSource] = useState<'github' | 'local'>('local');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    fetch('/api/auth')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        setAuthConfigured(data.configured);
        setAuthState(data.authed ? 'authed' : 'guest');
      })
      .catch(() => {
        setAuthConfigured(false);
        setAuthState('guest');
      });
  }, []);

  useEffect(() => {
    fetch('/api/content')
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (data.content) {
          setContent(data.content);
          setRemoteSource('github');
        }
      })
      .catch(() => setRemoteSource('local'))
      .finally(() => setLoadingRemote(false));
  }, []);

  const tabs = useMemo(
    () => [
      { id: 'texts', label: 'Teks (ID/EN)', icon: Languages },
      { id: 'skills', label: 'Skills', icon: Wrench },
      { id: 'projects', label: 'Projects', icon: FolderOpen },
      { id: 'experience', label: 'Experience', icon: Briefcase },
      { id: 'certs', label: 'Certifications', icon: Award },
    ] as const,
    [],
  );

  const setTranslations = (lang: 'en' | 'id', key: string, value: string) =>
    setContent((c) => ({
      ...c,
      translations: { ...c.translations, [lang]: { ...c.translations[lang], [key]: value } },
    }));

  const save = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setStatus({
        kind: 'ok',
        msg: data.unchanged
          ? 'Tidak ada perubahan — konten sudah sama.'
          : `Berhasil publish (commit ${(data.commit || '').slice(0, 7)}). Auto-deploy berjalan, akan live dalam beberapa menit.`,
      });
    } catch (e) {
      setStatus({ kind: 'err', msg: e instanceof Error ? e.message : 'Gagal menyimpan' });
    } finally {
      setSaving(false);
    }
  };

  const toggle = (key: string) => setCollapsed((m) => ({ ...m, [key]: !m[key] }));

  const login = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Login gagal');
      setPassword('');
      setAuthState('authed');
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login gagal');
    } finally {
      setLoggingIn(false);
    }
  };

  const logout = async () => {
    await fetch('/api/auth', { method: 'DELETE' });
    setAuthState('guest');
  };

  if (authState !== 'authed') {
    return (
      <div className="bg-[#F2F0EB] text-[#1A1A1A] min-h-screen font-sans flex items-center justify-center px-4 selection:bg-[#5A5A40]/30">
        <div className="w-full max-w-md">
          <div className="bg-white border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A] p-8 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#1A1A1A] text-[#F2F0EB] flex items-center justify-center font-serif font-black text-xl shadow-[3px_3px_0px_#5A5A40]">
                MR
              </div>
              <div>
                <h1 className="font-serif font-black text-2xl tracking-tight">Admin Access</h1>
                <p className="text-[10px] uppercase tracking-widest font-extrabold text-[#5A5A40]">Mhd Rizky Portfolio</p>
              </div>
            </div>

            {!authConfigured ? (
              <div className="border-2 border-[#1A1A1A] bg-[#F2F0EB] p-4 space-y-3">
                <p className="text-xs font-bold text-[#1A1A1A]">
                  Password admin belum dikonfigurasi di server. Set env var <code className="bg-white px-1.5 py-0.5 border border-[#1A1A1A]">ADMIN_PASSWORD</code> di Vercel, lalu redeploy.
                </p>
                <button
                  onClick={onExit}
                  className="w-full bg-[#1A1A1A] text-white font-black text-xs uppercase tracking-widest py-3 border-2 border-[#1A1A1A] cursor-pointer hover:bg-[#333333]"
                >
                  Kembali ke Site
                </button>
              </div>
            ) : (
              <form onSubmit={login} className="space-y-4">
                {loginError && (
                  <div className="border-2 border-red-500 bg-red-50 p-3 text-xs font-bold text-red-700 flex items-center gap-2">
                    <XCircle className="w-4 h-4 shrink-0" />
                    {loginError}
                  </div>
                )}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-extrabold text-[#5A5A40] mb-1.5">
                    Password Admin
                  </label>
                  <input
                    type="password"
                    required
                    autoFocus
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    className="w-full bg-white border-2 border-[#1A1A1A] text-sm p-3.5 focus:outline-none focus:border-[#5A5A40] font-sans font-semibold shadow-[2px_2px_0px_#1A1A1A]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full bg-[#5A5A40] hover:bg-[#454530] disabled:opacity-50 text-white font-black text-xs uppercase tracking-widest py-3.5 border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] active:translate-y-[1px] active:shadow-[1px_1px_0px_#1A1A1A] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                  {loggingIn ? 'Memeriksa...' : 'Masuk'}
                </button>
                <button
                  type="button"
                  onClick={onExit}
                  className="w-full bg-white border-2 border-[#1A1A1A] font-black text-xs uppercase tracking-widest py-3 cursor-pointer hover:bg-[#F2F0EB]"
                >
                  Kembali ke Site
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F2F0EB] text-[#1A1A1A] min-h-screen font-sans selection:bg-[#5A5A40]/30">
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#1A1A1A] pb-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-[#1A1A1A] text-[#F2F0EB] flex items-center justify-center font-serif font-black text-xl shadow-[3px_3px_0px_#5A5A40]">
              MR
            </div>
            <div>
              <h1 className="font-serif font-black text-2xl tracking-tight">Admin Panel</h1>
              <p className="text-[10px] uppercase tracking-widest font-extrabold text-[#5A5A40]">
                {loadingRemote ? 'Memuat konten...' : `Sumber: ${remoteSource === 'github' ? 'GitHub (live)' : 'bawaan (lokal)'}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => fetch('/api/content').then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => {
                if (d.content) {
                  setContent(d.content);
                  setRemoteSource('github');
                  setStatus({ kind: 'ok', msg: 'Konten dimuat ulang dari GitHub.' });
                }
              }).catch(() => setStatus({ kind: 'err', msg: 'Gagal memuat dari GitHub — token server bermasalah?' }))}
              className="bg-white border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] text-xs font-bold uppercase tracking-wider px-4 py-2.5 flex items-center gap-2 cursor-pointer hover:bg-[#F2F0EB]"
            >
              <RefreshCw className="w-4 h-4" />
              Reload
            </button>
            <button
              onClick={logout}
              className="bg-white border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] text-xs font-bold uppercase tracking-wider px-4 py-2.5 flex items-center gap-2 cursor-pointer hover:bg-[#F2F0EB]"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
            <button
              onClick={onExit}
              className="bg-white border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] text-xs font-bold uppercase tracking-wider px-4 py-2.5 flex items-center gap-2 cursor-pointer hover:bg-[#F2F0EB]"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Site
            </button>
          </div>
        </header>

        <div className="flex flex-wrap gap-2 border-b-2 border-[#1A1A1A] pb-4">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`text-[10px] uppercase tracking-widest font-black px-4 py-2 border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] flex items-center gap-1.5 cursor-pointer transition-all ${
                  tab === t.id ? 'bg-[#1A1A1A] text-white' : 'bg-white text-[#1A1A1A] hover:bg-[#F2F0EB]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === 'texts' && (
          <div className="space-y-6">
            {Object.keys(content.translations.en).map((key) => (
              <div key={key} className="bg-white border-2 border-[#1A1A1A] p-4 shadow-[3px_3px_0px_#1A1A1A]">
                <p className="text-[10px] font-mono font-black text-[#5A5A40] uppercase tracking-wider mb-2">{key}</p>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    className={inputCls}
                    value={content.translations.en[key]}
                    onChange={(e) => setTranslations('en', key, e.target.value)}
                  />
                  <input
                    className={inputCls}
                    value={content.translations.id[key]}
                    onChange={(e) => setTranslations('id', key, e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'skills' && (
          <div className="space-y-5">
            {content.skills.map((cat, ci) => {
              const key = `skill-${cat.id}-${ci}`;
              return (
                <ItemCard
                  key={key}
                  collapsed={!!collapsed[key]}
                  onToggle={() => toggle(key)}
                  title={cat.name.en || cat.name.id || cat.id}
                  onDelete={() => setContent((c) => ({ ...c, skills: c.skills.filter((_, i) => i !== ci) }))}
                >
                  <div className="grid grid-cols-3 gap-3">
                    <TextField label="ID" value={cat.id} onChange={(v) => setContent((c) => ({ ...c, skills: c.skills.map((s, i) => (i === ci ? { ...s, id: v } : s)) }))} />
                    <TextField label="Nama (EN)" value={cat.name.en} onChange={(v) => setContent((c) => ({ ...c, skills: c.skills.map((s, i) => (i === ci ? { ...s, name: { ...s.name, en: v } } : s)) }))} />
                    <TextField label="Nama (ID)" value={cat.name.id} onChange={(v) => setContent((c) => ({ ...c, skills: c.skills.map((s, i) => (i === ci ? { ...s, name: { ...s.name, id: v } } : s)) }))} />
                  </div>
                  <div className="space-y-2">
                    {cat.skills.map((skill, si) => (
                      <div key={si} className="flex items-center gap-2">
                        <input
                          className={inputCls}
                          value={skill.name}
                          onChange={(e) =>
                            setContent((c) => ({
                              ...c,
                              skills: c.skills.map((s, i) =>
                                i === ci ? { ...s, skills: s.skills.map((k, j) => (j === si ? { ...k, name: e.target.value } : k)) } : s,
                              ),
                            }))
                          }
                        />
                        <select
                          className={`${inputCls} w-40`}
                          value={skill.level}
                          onChange={(e) =>
                            setContent((c) => ({
                              ...c,
                              skills: c.skills.map((s, i) =>
                                i === ci ? { ...s, skills: s.skills.map((k, j) => (j === si ? { ...k, level: e.target.value as Level } : k)) } : s,
                              ),
                            }))
                          }
                        >
                          <option>Basic</option>
                          <option>Intermediate</option>
                          <option>Advanced</option>
                        </select>
                        <button
                          onClick={() =>
                            setContent((c) => ({
                              ...c,
                              skills: c.skills.map((s, i) =>
                                i === ci ? { ...s, skills: s.skills.filter((_, j) => j !== si) } : s,
                              ),
                            }))
                          }
                          className="p-2 border-2 border-[#1A1A1A] bg-white cursor-pointer hover:bg-red-100"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-red-600" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() =>
                        setContent((c) => ({
                          ...c,
                          skills: c.skills.map((s, i) => (i === ci ? { ...s, skills: [...s.skills, { name: '', level: 'Basic' as Level }] } : s)),
                        }))
                      }
                      className="text-[10px] uppercase tracking-widest font-black border-2 border-[#1A1A1A] bg-white px-3 py-2 flex items-center gap-1.5 cursor-pointer hover:bg-[#F2F0EB]"
                    >
                      <Plus className="w-3 h-3" /> Tambah Skill
                    </button>
                  </div>
                </ItemCard>
              );
            })}
            <button
              onClick={() => setContent((c) => ({ ...c, skills: [...c.skills, newSkillCategory()] }))}
              className="w-full border-2 border-dashed border-[#1A1A1A] text-xs uppercase tracking-widest font-black py-3.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-white"
            >
              <Plus className="w-4 h-4" /> Tambah Kategori Skill
            </button>
          </div>
        )}

        {tab === 'projects' && (
          <div className="space-y-5">
            {content.projects.map((p, pi) => {
              const key = `project-${p.id}-${pi}`;
              return (
                <ItemCard
                  key={key}
                  collapsed={!!collapsed[key]}
                  onToggle={() => toggle(key)}
                  title={p.title || p.id}
                  onDelete={() => setContent((c) => ({ ...c, projects: c.projects.filter((_, i) => i !== pi) }))}
                >
                  <div className="grid grid-cols-3 gap-3">
                    <TextField label="ID" value={p.id} onChange={(v) => setContent((c) => ({ ...c, projects: c.projects.map((x, i) => (i === pi ? { ...x, id: v } : x)) }))} />
                    <TextField label="Title" value={p.title} onChange={(v) => setContent((c) => ({ ...c, projects: c.projects.map((x, i) => (i === pi ? { ...x, title: v } : x)) }))} />
                  </div>
                  <BilingualFields value={p.role} onChange={(v) => setContent((c) => ({ ...c, projects: c.projects.map((x, i) => (i === pi ? { ...x, role: v } : x)) }))} />
                  <ListField
                    label="Tech (koma / baris terpisah)"
                    value={p.tech}
                    onChange={(v) => setContent((c) => ({ ...c, projects: c.projects.map((x, i) => (i === pi ? { ...x, tech: v } : x)) }))}
                  />
                  <Field label="Problem">
                    <BilingualFields value={p.problem} onChange={(v) => setContent((c) => ({ ...c, projects: c.projects.map((x, i) => (i === pi ? { ...x, problem: v } : x)) }))} />
                  </Field>
                  <Field label="Solution">
                    <BilingualFields value={p.solution} onChange={(v) => setContent((c) => ({ ...c, projects: c.projects.map((x, i) => (i === pi ? { ...x, solution: v } : x)) }))} />
                  </Field>
                  <BilingualListField
                    label="Contributions"
                    value={p.contribution}
                    onChange={(v) => setContent((c) => ({ ...c, projects: c.projects.map((x, i) => (i === pi ? { ...x, contribution: v } : x)) }))}
                  />
                  <Field label="Outcome">
                    <BilingualFields value={p.outcome} onChange={(v) => setContent((c) => ({ ...c, projects: c.projects.map((x, i) => (i === pi ? { ...x, outcome: v } : x)) }))} />
                  </Field>
                  <Field label="Metrics (opsional)">
                    <BilingualFields
                      value={p.metrics || { en: '', id: '' }}
                      onChange={(v) => setContent((c) => ({ ...c, projects: c.projects.map((x, i) => (i === pi ? { ...x, metrics: v } : x)) }))}
                    />
                  </Field>
                </ItemCard>
              );
            })}
            <button
              onClick={() => setContent((c) => ({ ...c, projects: [...c.projects, { ...newProject(), id: uid('project') }] }))}
              className="w-full border-2 border-dashed border-[#1A1A1A] text-xs uppercase tracking-widest font-black py-3.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-white"
            >
              <Plus className="w-4 h-4" /> Tambah Project
            </button>
          </div>
        )}

        {tab === 'experience' && (
          <div className="space-y-5">
            {content.experiences.map((e, ei) => {
              const key = `exp-${e.id}-${ei}`;
              return (
                <ItemCard
                  key={key}
                  collapsed={!!collapsed[key]}
                  onToggle={() => toggle(key)}
                  title={e.role.en || e.role.id || e.id}
                  onDelete={() => setContent((c) => ({ ...c, experiences: c.experiences.filter((_, i) => i !== ei) }))}
                >
                  <div className="grid grid-cols-3 gap-3">
                    <TextField label="ID" value={e.id} onChange={(v) => setContent((c) => ({ ...c, experiences: c.experiences.map((x, i) => (i === ei ? { ...x, id: v } : x)) }))} />
                    <TextField label="Company" value={e.company} onChange={(v) => setContent((c) => ({ ...c, experiences: c.experiences.map((x, i) => (i === ei ? { ...x, company: v } : x)) }))} />
                    <TextField label="Period" value={e.period} onChange={(v) => setContent((c) => ({ ...c, experiences: c.experiences.map((x, i) => (i === ei ? { ...x, period: v } : x)) }))} />
                  </div>
                  <BilingualFields value={e.role} onChange={(v) => setContent((c) => ({ ...c, experiences: c.experiences.map((x, i) => (i === ei ? { ...x, role: v } : x)) }))} />
                  <BilingualListField
                    label="Contributions"
                    value={e.contributions}
                    onChange={(v) => setContent((c) => ({ ...c, experiences: c.experiences.map((x, i) => (i === ei ? { ...x, contributions: v } : x)) }))}
                  />
                </ItemCard>
              );
            })}
            <button
              onClick={() => setContent((c) => ({ ...c, experiences: [...c.experiences, { ...newExperience(), id: uid('exp') }] }))}
              className="w-full border-2 border-dashed border-[#1A1A1A] text-xs uppercase tracking-widest font-black py-3.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-white"
            >
              <Plus className="w-4 h-4" /> Tambah Pengalaman
            </button>
          </div>
        )}

        {tab === 'certs' && (
          <div className="space-y-5">
            {content.certifications.map((c, ci) => {
              const key = `cert-${c.id}-${ci}`;
              return (
                <ItemCard
                  key={key}
                  collapsed={!!collapsed[key]}
                  onToggle={() => toggle(key)}
                  title={c.title || c.id}
                  onDelete={() => setContent((co) => ({ ...co, certifications: co.certifications.filter((_, i) => i !== ci) }))}
                >
                  <div className="grid grid-cols-3 gap-3">
                    <TextField label="ID" value={c.id} onChange={(v) => setContent((co) => ({ ...co, certifications: co.certifications.map((x, i) => (i === ci ? { ...x, id: v } : x)) }))} />
                    <TextField label="Title" value={c.title} onChange={(v) => setContent((co) => ({ ...co, certifications: co.certifications.map((x, i) => (i === ci ? { ...x, title: v } : x)) }))} />
                    <TextField label="Issuer" value={c.issuer} onChange={(v) => setContent((co) => ({ ...co, certifications: co.certifications.map((x, i) => (i === ci ? { ...x, issuer: v } : x)) }))} />
                    <TextField label="Year" value={c.year} onChange={(v) => setContent((co) => ({ ...co, certifications: co.certifications.map((x, i) => (i === ci ? { ...x, year: v } : x)) }))} />
                    <Field label="Type">
                      <select
                        className={inputCls}
                        value={c.type}
                        onChange={(e) => setContent((co) => ({ ...co, certifications: co.certifications.map((x, i) => (i === ci ? { ...x, type: e.target.value as CertType } : x)) }))}
                      >
                        <option value="hki">hki</option>
                        <option value="network">network</option>
                        <option value="course">course</option>
                      </select>
                    </Field>
                    <TextField label="ID Number" value={c.idNumber || ''} onChange={(v) => setContent((co) => ({ ...co, certifications: co.certifications.map((x, i) => (i === ci ? { ...x, idNumber: v } : x)) }))} />
                  </div>
                  <TextField label="Credential URL (opsional)" value={c.credentialUrl || ''} onChange={(v) => setContent((co) => ({ ...co, certifications: co.certifications.map((x, i) => (i === ci ? { ...x, credentialUrl: v } : x)) }))} />
                </ItemCard>
              );
            })}
            <button
              onClick={() => setContent((c) => ({ ...c, certifications: [...c.certifications, { ...newCert(), id: uid('cert') }] }))}
              className="w-full border-2 border-dashed border-[#1A1A1A] text-xs uppercase tracking-widest font-black py-3.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-white"
            >
              <Plus className="w-4 h-4" /> Tambah Sertifikasi
            </button>
          </div>
        )}

        <div className="sticky bottom-4 flex flex-wrap items-center justify-between gap-3 bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] shadow-[6px_6px_0px_#5A5A40] p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <Database className="w-4 h-4 text-[#5A5A40]" />
            Perubahan disimpan ke GitHub lalu auto-deploy Vercel
          </div>
          <div className="flex items-center gap-3">
            {status && (
              <div className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 max-w-md ${status.kind === 'ok' ? 'text-green-300' : 'text-red-300'}`}>
                {status.kind === 'ok' ? <CheckCircle className="w-3.5 h-3.5 shrink-0" /> : <XCircle className="w-3.5 h-3.5 shrink-0" />}
                <span>{status.msg}</span>
              </div>
            )}
            <button
              onClick={save}
              disabled={saving || loadingRemote || remoteSource !== 'github'}
              title={
                remoteSource !== 'github'
                  ? 'Muat konten dari GitHub dulu (klik Reload) sebelum publish'
                  : ''
              }
              className="bg-[#5A5A40] hover:bg-[#454530] disabled:opacity-40 disabled:cursor-not-allowed border-2 border-white text-white font-black text-xs uppercase tracking-widest px-6 py-3 flex items-center gap-2 cursor-pointer transition-all"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {saving
                ? 'Menyimpan...'
                : remoteSource !== 'github'
                ? 'Reload dulu untuk Publish'
                : 'Publish Perubahan'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
