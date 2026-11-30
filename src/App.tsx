import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Check,
  FileCode2,
  Menu,
  Pencil,
  Play,
  RotateCcw,
  Search,
  Terminal,
  X,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import { LESSONS, TRACKS } from './data/curriculum';
import { TrackId } from './types/curriculum';
import { fetchRepoFile } from './utils/github';
import { CodeViewer } from './components/CodeViewer';
import { QuizSection } from './components/QuizSection';
import { DatabaseCompareCard } from './components/DatabaseCompareCard';

const STORAGE_KEY = 'go_deep_myanmar_completed_v1';

export function App() {
  const [activeSection, setActiveSection] = useState<'learn' | 'quiz'>('learn');
  const [activeTrack, setActiveTrack] = useState<TrackId>('basic');
  const [activeLessonId, setActiveLessonId] = useState<string>(LESSONS[0].id);
  const [activeFile, setActiveFile] = useState<string>(LESSONS[0].entryFile);
  const [codeContent, setCodeContent] = useState<string>('');
  const [editableCode, setEditableCode] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [codeLoading, setCodeLoading] = useState<boolean>(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [runLoading, setRunLoading] = useState<boolean>(false);
  const [runResult, setRunResult] = useState<{
    stdout: string;
    stderr: string;
    compileError: string;
    note?: string;
  } | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [mobileTab, setMobileTab] = useState<'lesson' | 'code'>('lesson');

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  const activeLesson = useMemo(
    () => LESSONS.find((l) => l.id === activeLessonId) ?? LESSONS[0],
    [activeLessonId]
  );

  const currentTrackObj = useMemo(
    () => TRACKS.find((t) => t.id === activeTrack) ?? TRACKS[0],
    [activeTrack]
  );

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LESSONS.filter((lesson) => {
      if (q) {
        return (
          lesson.titleMy.toLowerCase().includes(q) ||
          lesson.subtitleEn.toLowerCase().includes(q) ||
          lesson.summaryMy.toLowerCase().includes(q)
        );
      }
      return lesson.trackId === activeTrack;
    });
  }, [activeTrack, searchQuery]);

  // Sync activeFile when lesson changes
  useEffect(() => {
    setActiveFile(activeLesson.entryFile);
  }, [activeLesson]);

  // Fetch live Go file from GitHub
  useEffect(() => {
    let cancelled = false;
    setCodeLoading(true);
    setCodeError(null);
    setIsEditing(false);
    setRunResult(null);

    fetchRepoFile(activeFile)
      .then((text) => {
        if (!cancelled) {
          setCodeContent(text);
          setEditableCode(text);
          setCodeLoading(false);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) {
          setCodeError(err.message);
          setCodeLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeFile]);

  const selectLesson = (lessonId: string) => {
    const found = LESSONS.find((l) => l.id === lessonId);
    if (!found) return;
    setActiveTrack(found.trackId);
    setActiveLessonId(found.id);
    setMobileMenuOpen(false);
  };

  const toggleCompleted = (lessonId: string) => {
    setCompletedIds((prev) =>
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const markCompleted = (lessonId: string) => {
    setCompletedIds((prev) =>
      prev.includes(lessonId) ? prev : [...prev, lessonId]
    );
  };

  const handleCopyCode = async () => {
    const text = isEditing ? editableCode : codeContent;
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleRunCode = async () => {
    const source = isEditing ? editableCode : codeContent;
    if (!source) return;
    setRunLoading(true);
    setRunResult(null);

    try {
      const res = await fetch('/api/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: source }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      setRunResult({
        stdout: data.stdout || '',
        stderr: data.stderr || '',
        compileError: data.compileError || '',
      });
    } catch {
      setRunResult({
        stdout: '',
        stderr: '',
        compileError: '',
        note: 'Live Go Runner (/api/run) သည် Vercel Deployment (သို့) `vercel dev` တွင် အလုပ်လုပ်ပါသည်။',
      });
    } finally {
      setRunLoading(false);
    }
  };

  const currentIdx = LESSONS.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = currentIdx > 0 ? LESSONS[currentIdx - 1] : null;
  const nextLesson =
    currentIdx < LESSONS.length - 1 ? LESSONS[currentIdx + 1] : null;

  const totalProgressPct = Math.round(
    (completedIds.length / LESSONS.length) * 100
  );

  const runCommandHint = useMemo(() => {
    if (activeLesson.trackId === 'basic' && activeFile.endsWith('main.go')) {
      const rel = activeFile.replace(/^1\.Go-deep-type-learning\//, './');
      return `cd 1.Go-deep-type-learning && go run ${rel}`;
    }
    if (activeLesson.repoFolder === '9.go-concurrency') {
      const rel = activeFile.replace(/^9\.go-concurrency\//, './');
      return `cd 9.go-concurrency && go run ${rel}`;
    }
    if (
      activeLesson.repoFolder === '4.Golang_notes_CRUD' ||
      activeLesson.repoFolder === '5.golang_auth' ||
      activeLesson.repoFolder === '7.golang_auth_postgres' ||
      activeLesson.repoFolder === '8.golang_auth_mysql' ||
      activeLesson.repoFolder === '10.go_upload'
    ) {
      return `cd ${activeLesson.repoFolder} && go run ./cmd/api/main.go`;
    }
    return `cd ${activeLesson.repoFolder} && go run .`;
  }, [activeLesson, activeFile]);

  const activeFileGuide = activeLesson.fileGuides?.[activeFile];

  return (
    <div className="h-dvh flex flex-col bg-[#0B0F14] text-[#E6EDF3] overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="h-14 shrink-0 border-b border-[#21262D] bg-[#0D1117]/95 backdrop-blur px-4 flex items-center justify-between gap-4 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-1.5 rounded border border-[#21262D] text-[#8B949E] hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-[#00ADD8]/15 border border-[#00ADD8]/40 flex items-center justify-center font-mono text-xs font-bold text-[#00ADD8]">
              Go
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight text-white leading-none">
                Go Deep Learning
              </div>
              <div className="text-[11px] text-[#8B949E] leading-tight mt-0.5">
                မြန်မာဘာသာ Go သင်ယူမှု Platform
              </div>
            </div>
          </div>
        </div>

        {/* Track & Quiz Switcher (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 bg-[#0B0F14] p-1 rounded-md border border-[#21262D]">
          {TRACKS.map((track) => {
            const trackLessons = LESSONS.filter((l) => l.trackId === track.id);
            const trackDone = trackLessons.filter((l) =>
              completedIds.includes(l.id)
            ).length;
            const isActive =
              activeSection === 'learn' &&
              activeTrack === track.id &&
              !searchQuery;

            return (
              <button
                key={track.id}
                onClick={() => {
                  setActiveSection('learn');
                  setSearchQuery('');
                  setActiveTrack(track.id);
                  const first = LESSONS.find((l) => l.trackId === track.id);
                  if (first) setActiveLessonId(first.id);
                }}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#161B22] text-white border border-[#30363D]'
                    : 'text-[#8B949E] hover:text-[#E6EDF3] border border-transparent'
                }`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: track.accentColor }}
                />
                <span>{track.titleMy.split(' (')[0]}</span>
                <span className="font-mono text-[10px] text-[#6E7681]">
                  {trackDone}/{trackLessons.length}
                </span>
              </button>
            );
          })}

          <button
            onClick={() => setActiveSection('quiz')}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-1.5 ${
              activeSection === 'quiz'
                ? 'bg-[#00ADD8]/15 text-[#00ADD8] border border-[#00ADD8]/40'
                : 'text-[#8B949E] hover:text-[#E6EDF3] border border-transparent'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Quiz & ဥပမာများ</span>
          </button>
        </nav>

        {/* Progress Bar & Mobile Quiz Button */}
        <div className="flex items-center gap-2 text-xs text-[#8B949E]">
          <button
            onClick={() =>
              setActiveSection((s) => (s === 'quiz' ? 'learn' : 'quiz'))
            }
            className={`md:hidden px-2.5 py-1 rounded border text-[11px] font-medium flex items-center gap-1 ${
              activeSection === 'quiz'
                ? 'bg-[#00ADD8]/15 border-[#00ADD8]/40 text-[#00ADD8]'
                : 'bg-[#161B22] border-[#21262D] text-[#C9D1D9]'
            }`}
          >
            <HelpCircle className="w-3 h-3" />
            <span>{activeSection === 'quiz' ? 'သင်ခန်းစာ' : 'Quiz'}</span>
          </button>

          <span className="hidden sm:inline">ပြီးစီးမှု</span>
          <div className="w-16 sm:w-24 h-1.5 bg-[#21262D] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#00ADD8] transition-all duration-300"
              style={{ width: `${totalProgressPct}%` }}
            />
          </div>
          <span className="font-mono text-[11px] text-[#E6EDF3]">
            {totalProgressPct}%
          </span>
        </div>
      </header>

      {/* Main Content: Either Separate Quiz Section OR 3-Pane Learning Workspace */}
      {activeSection === 'quiz' ? (
        <QuizSection
          onSelectLesson={(id) => {
            selectLesson(id);
            setActiveSection('learn');
          }}
          onPassLesson={markCompleted}
        />
      ) : (
        <>
          {/* Mobile View Switcher (Lesson vs Code) */}
          <div className="lg:hidden flex border-b border-[#21262D] bg-[#0D1117]">
            <button
              onClick={() => setMobileTab('lesson')}
              className={`flex-1 py-2.5 text-xs font-medium flex items-center justify-center gap-1.5 border-b-2 ${
                mobileTab === 'lesson'
                  ? 'border-[#00ADD8] text-white'
                  : 'border-transparent text-[#8B949E]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>သင်ခန်းစာ (မြန်မာ)</span>
            </button>
            <button
              onClick={() => setMobileTab('code')}
              className={`flex-1 py-2.5 text-xs font-medium flex items-center justify-center gap-1.5 border-b-2 ${
                mobileTab === 'code'
                  ? 'border-[#00ADD8] text-white'
                  : 'border-transparent text-[#8B949E]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Go Source Code</span>
            </button>
          </div>

          {/* Main 3-Pane Workspace */}
          <div className="flex-1 flex overflow-hidden relative">
        {/* Mobile Drawer Backdrop */}
        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 top-14 bg-black/60 z-10 lg:hidden"
          />
        )}

        {/* LEFT SIDEBAR: Curriculum Navigation */}
        <aside
          className={`${
            mobileMenuOpen ? 'fixed inset-y-14 left-0 z-20 flex w-72 shadow-2xl' : 'hidden'
          } lg:flex lg:static lg:w-72 shrink-0 flex-col border-r border-[#21262D] bg-[#0D1117]`}
        >
          {/* Search Input */}
          <div className="p-3 border-b border-[#21262D]">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#6E7681] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="သင်ခန်းစာ ရှာရန်..."
                className="w-full pl-8 pr-3 py-1.5 rounded bg-[#0B0F14] border border-[#21262D] focus:border-[#00ADD8] focus:outline-none text-xs text-[#E6EDF3] placeholder-[#6E7681]"
              />
            </div>

            {/* Mobile Track Selector */}
            <div className="flex md:hidden gap-1 mt-2">
              {TRACKS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setSearchQuery('');
                    setActiveTrack(t.id);
                  }}
                  className={`flex-1 py-1 rounded text-[11px] border ${
                    activeTrack === t.id
                      ? 'bg-[#161B22] border-[#30363D] text-white'
                      : 'border-[#21262D] text-[#8B949E]'
                  }`}
                >
                  {t.id === 'basic'
                    ? 'Basic'
                    : t.id === 'advance'
                    ? 'Advance'
                    : 'Gin+DB'}
                </button>
              ))}
            </div>
          </div>

          {/* Track Summary Banner */}
          {!searchQuery && (
            <div className="px-4 py-3 border-b border-[#21262D] bg-[#161B22]/40">
              <div
                className="text-[10px] font-mono uppercase tracking-wider font-semibold"
                style={{ color: currentTrackObj.accentColor }}
              >
                {currentTrackObj.badgeMy}
              </div>
              <div className="text-xs font-semibold text-white mt-0.5">
                {currentTrackObj.titleMy}
              </div>
              <p className="text-[11px] text-[#8B949E] mt-1 leading-relaxed">
                {currentTrackObj.descriptionMy}
              </p>
            </div>
          )}

          {/* Lessons List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredLessons.map((lesson) => {
              const isSelected = lesson.id === activeLesson.id;
              const isDone = completedIds.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => selectLesson(lesson.id)}
                  className={`w-full text-left p-2.5 rounded-md border transition-colors flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-[#161B22] border-[#30363D] text-white'
                      : 'bg-transparent border-transparent text-[#8B949E] hover:bg-[#161B22]/50 hover:text-[#E6EDF3]'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] font-mono ${
                          isSelected
                            ? 'border-[#00ADD8] text-[#00ADD8]'
                            : 'border-[#30363D] text-[#6E7681]'
                        }`}
                      >
                        {lesson.order}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium leading-snug">
                      {lesson.titleMy}
                    </div>
                    <div className="text-[11px] font-mono text-[#6E7681] truncate mt-0.5">
                      {lesson.subtitleEn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* CENTER PANE: Myanmar Lesson Content */}
        <main
          className={`${
            mobileTab === 'lesson' ? 'flex' : 'hidden'
          } lg:flex flex-1 flex-col overflow-y-auto border-r border-[#21262D] bg-[#0B0F14]`}
        >
          <div className="max-w-3xl w-full mx-auto px-5 sm:px-8 py-7">
            {/* Lesson Meta Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="px-2 py-0.5 rounded bg-[#161B22] border border-[#21262D] text-[#00ADD8]">
                  သင်ခန်းစာ {activeLesson.order} / {LESSONS.length}
                </span>
                <span className="text-[#8B949E]">
                  • {activeLesson.durationMin} မိနစ်
                </span>
              </div>

              <button
                onClick={() => toggleCompleted(activeLesson.id)}
                className={`px-3 py-1 rounded text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                  completedIds.includes(activeLesson.id)
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-[#161B22] border-[#21262D] text-[#8B949E] hover:text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {completedIds.includes(activeLesson.id)
                    ? 'ပြီးဆုံးပြီး'
                    : 'ပြီးဆုံးကြောင်း မှတ်သားရန်'}
                </span>
              </button>
            </div>

            {/* Lesson Title */}
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {activeLesson.titleMy}
            </h1>

            {/* Mobile File Switcher (so learners on phone can switch 01, 02, 04... right here) */}
            {activeLesson.relatedFiles.length > 1 && (
              <div className="lg:hidden mt-4 flex items-center gap-1.5 overflow-x-auto pb-1">
                {activeLesson.relatedFiles.map((filePath) => {
                  const shortName = filePath.split('/').slice(-2).join('/');
                  const isSelected = filePath === activeFile;
                  return (
                    <button
                      key={filePath}
                      onClick={() => setActiveFile(filePath)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono whitespace-nowrap border transition-colors ${
                        isSelected
                          ? 'bg-[#161B22] border-[#00ADD8]/60 text-[#00ADD8]'
                          : 'bg-[#0D1117] border-[#21262D] text-[#8B949E]'
                      }`}
                    >
                      {shortName}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Per-File Dynamic Explanation Card (updates when clicking any file tab) */}
            {activeFileGuide ? (
              <div className="mt-5 p-4 sm:p-5 rounded-lg border border-[#00ADD8]/40 bg-[#00ADD8]/5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#00ADD8]/15 text-[#00ADD8] border border-[#00ADD8]/30">
                    {activeFile.split('/').slice(-2).join('/')}
                  </span>
                  <span className="text-[11px] text-[#8B949E]">
                    လက်ရှိဖိုင် ရှင်းလင်းချက်
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-semibold text-white">
                  {activeFileGuide.titleMy}
                </h2>
                <p className="text-sm text-[#C9D1D9] leading-relaxed">
                  {activeFileGuide.summaryMy}
                </p>
                <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-[#E6EDF3]">
                  {activeFileGuide.pointsMy.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#00ADD8] mt-1">▸</span>
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Install Commands Panel */}
                {activeFileGuide.installCmds && activeFileGuide.installCmds.length > 0 && (
                  <div className="pt-4 mt-4 border-t border-[#21262D] space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>VS Code / Terminal တွင် ပထမဆုံး Run ရမည့် Install Commands</span>
                    </div>
                    <div className="space-y-2">
                      {activeFileGuide.installCmds.map((ic, idx) => (
                        <div key={idx} className="rounded border border-amber-500/20 bg-[#0B0F14] p-3">
                          <div className="text-[11px] text-amber-300 font-semibold mb-1">{ic.label}</div>
                          <pre className="text-xs font-mono text-emerald-300 bg-[#0D1117] px-2.5 py-1.5 rounded border border-[#21262D] overflow-x-auto">$ {ic.cmd}</pre>
                          {ic.note && <div className="text-[11px] text-[#8B949E] mt-1.5 leading-relaxed">{ic.note}</div>}
                        </div>
                      ))}
                      <div className="text-[11px] text-[#6E7681] leading-relaxed pt-1">
                        💡 VS Code မှာ Terminal → New Terminal ကနေ project folder ထဲ <code className="font-mono text-[#8B949E] bg-[#161B22] px-1 rounded">cd</code> လုပ်ပြီး အပေါ်က command တွေကို တစ်ကြောင်းချင်း Run ပါ
                      </div>
                    </div>
                  </div>
                )}

                {/* Deep Code Explanation (Allowed vs Not Allowed) */}
                {activeFileGuide.deepExplain &&
                  activeFileGuide.deepExplain.length > 0 && (
                    <div className="pt-4 mt-4 border-t border-[#21262D] space-y-3">
                      <div className="text-xs font-mono uppercase tracking-wider text-[#00ADD8]">
                        အသေးစိတ် Code ရှင်းလင်းချက် (Deep Explain)
                      </div>
                      <div className="space-y-3">
                        {activeFileGuide.deepExplain.map((item, idx) => (
                          <div
                            key={idx}
                            className="rounded-md border border-[#21262D] bg-[#0B0F14] p-3.5 space-y-2.5"
                          >
                            <pre className="text-xs font-mono text-[#79C0FF] bg-[#161B22] px-2.5 py-1.5 rounded border border-[#21262D] overflow-x-auto">
                              {item.code}
                            </pre>
                            <p className="text-xs sm:text-sm text-[#C9D1D9] leading-relaxed">
                              {item.meaningMy}
                            </p>
                            {(item.allowed || item.notAllowed) && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                {item.allowed && (
                                  <div className="rounded border border-emerald-500/30 bg-emerald-500/10 p-2">
                                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 mb-1">
                                      ✓ ခွင့်ပြုသည် (Allowed)
                                    </div>
                                    <pre className="text-[11px] font-mono text-emerald-200 whitespace-pre-wrap">
                                      {item.allowed}
                                    </pre>
                                  </div>
                                )}
                                {item.notAllowed && (
                                  <div className="rounded border border-rose-500/30 bg-rose-500/10 p-2">
                                    <div className="text-[10px] font-mono uppercase tracking-wider text-rose-400 mb-1">
                                      ✕ မရပါ (Not Allowed)
                                    </div>
                                    <pre className="text-[11px] font-mono text-rose-200 whitespace-pre-wrap">
                                      {item.notAllowed}
                                    </pre>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            ) : (
              <div className="mt-5 p-4 rounded-lg border border-[#00ADD8]/30 bg-[#00ADD8]/5 text-sm text-[#C9D1D9] leading-relaxed">
                {activeLesson.summaryMy}
              </div>
            )}

            {/* Architecture Flow Diagram (if present) */}
            {activeLesson.architectureFlow && (
              <div className="mt-6 p-4 rounded-lg border border-[#21262D] bg-[#0D1117]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#8B949E] mb-3">
                  Architecture Flow (အလုပ်လုပ်ပုံ အဆင့်ဆင့်)
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeLesson.architectureFlow.map((step, i) => {
                    const borderClass =
                      step.accent === 'emerald'
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : step.accent === 'amber'
                        ? 'border-amber-500/40 bg-amber-500/10'
                        : 'border-[#00ADD8]/40 bg-[#00ADD8]/10';
                    return (
                      <React.Fragment key={i}>
                        <div
                          className={`px-3 py-2 rounded border ${borderClass} min-w-[130px]`}
                        >
                          <div className="text-xs font-mono font-semibold text-white">
                            {step.label}
                          </div>
                          <div className="text-[11px] text-[#C9D1D9] mt-0.5">
                            {step.sublabelMy}
                          </div>
                        </div>
                        {i < activeLesson.architectureFlow!.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-[#6E7681] shrink-0" />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Lesson Sections in Myanmar (shown only when no per-file guide is active) */}
            {!activeFileGuide && (
              <div className="mt-7 space-y-6">
                {activeLesson.sectionsMy.map((sec, idx) => (
                  <section key={idx} className="space-y-2">
                    <h2 className="text-base font-semibold text-white">
                      {sec.heading}
                    </h2>
                    <p className="text-sm text-[#C9D1D9] leading-relaxed">
                      {sec.body}
                    </p>
                  </section>
                ))}
              </div>
            )}

            {/* Database Compare Interactive Card for Postgres/MySQL lessons */}
            {(activeLesson.id === 'gin-03-postgres' ||
              activeLesson.id === 'gin-04-mysql') && <DatabaseCompareCard />}

            {/* Key Takeaways (shown only when no per-file guide is active) */}
            {!activeFileGuide && (
              <div className="mt-7 p-4 rounded-lg border border-[#21262D] bg-[#0D1117]">
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2.5">
                  အဓိက မှတ်သားရန်များ (Key Takeaways)
                </h3>
                <ul className="space-y-1.5 text-sm text-[#C9D1D9]">
                  {activeLesson.keyTakeawaysMy.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Previous / Next Footer */}
            <div className="mt-10 pt-6 border-t border-[#21262D] flex items-center justify-between gap-4">
              {prevLesson ? (
                <button
                  onClick={() => selectLesson(prevLesson.id)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded border border-[#21262D] bg-[#0D1117] hover:border-[#30363D] text-xs text-[#C9D1D9] hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <div className="text-left">
                    <div className="text-[10px] text-[#6E7681]">ရှေ့သင်ခန်းစာ</div>
                    <div className="font-medium truncate max-w-[160px] sm:max-w-[220px]">
                      {prevLesson.titleMy}
                    </div>
                  </div>
                </button>
              ) : (
                <div />
              )}

              {nextLesson && (
                <button
                  onClick={() => selectLesson(nextLesson.id)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded border border-[#00ADD8]/40 bg-[#00ADD8]/10 hover:bg-[#00ADD8]/20 text-xs text-white transition-colors ml-auto"
                >
                  <div className="text-right">
                    <div className="text-[10px] text-[#00ADD8]">နောက်သင်ခန်းစာ</div>
                    <div className="font-medium truncate max-w-[160px] sm:max-w-[220px]">
                      {nextLesson.titleMy}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#00ADD8]" />
                </button>
              )}
            </div>
          </div>
        </main>

        {/* RIGHT PANE: Live GitHub Source Code Explorer */}
        <section
          className={`${
            mobileTab === 'code' ? 'flex' : 'hidden'
          } lg:flex w-full lg:w-[44%] xl:w-[46%] shrink-0 flex-col bg-[#0D1117] overflow-hidden`}
        >
          {/* File Explorer Header */}
          <div className="px-4 py-2.5 border-b border-[#21262D] bg-[#161B22] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#E6EDF3] truncate">
              <FileCode2 className="w-4 h-4 text-[#00ADD8] shrink-0" />
              <span className="truncate">{activeFile}</span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {activeLesson.runnable && activeFile.endsWith('.go') && (
                <>
                  <button
                    onClick={() => setIsEditing((v) => !v)}
                    className={`flex items-center gap-1 px-2 py-1 rounded border text-[11px] transition-colors ${
                      isEditing
                        ? 'border-[#00ADD8]/60 bg-[#00ADD8]/15 text-[#00ADD8]'
                        : 'border-[#30363D] bg-[#0D1117] hover:bg-[#21262D] text-[#C9D1D9]'
                    }`}
                    title="Code ကို ပြင်ဆင်ရေးသားရန်"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>{isEditing ? 'View' : 'Edit'}</span>
                  </button>

                  {isEditing && editableCode !== codeContent && (
                    <button
                      onClick={() => setEditableCode(codeContent)}
                      className="flex items-center gap-1 px-2 py-1 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#21262D] text-[11px] text-[#8B949E] hover:text-white"
                      title="မူရင်း Code သို့ ပြန်ထားရန်"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  )}

                  <button
                    onClick={handleRunCode}
                    disabled={runLoading || codeLoading}
                    className="flex items-center gap-1 px-2.5 py-1 rounded border border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-[11px] font-medium text-emerald-300 disabled:opacity-50 transition-colors"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{runLoading ? 'Running...' : 'Run Code'}</span>
                  </button>
                </>
              )}

              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1 px-2 py-1 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#21262D] text-[11px] text-[#C9D1D9]"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">ကူးပြီး</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Multi-File Tabs */}
          <div className="px-3 py-2 border-b border-[#21262D] bg-[#0B0F14] flex items-center gap-1.5 overflow-x-auto">
            {activeLesson.relatedFiles.map((filePath) => {
              const shortName = filePath.split('/').slice(-2).join('/');
              const isSelected = filePath === activeFile;
              return (
                <button
                  key={filePath}
                  onClick={() => setActiveFile(filePath)}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono whitespace-nowrap border transition-colors ${
                    isSelected
                      ? 'bg-[#161B22] border-[#00ADD8]/50 text-[#00ADD8]'
                      : 'bg-transparent border-[#21262D] text-[#8B949E] hover:text-[#E6EDF3]'
                  }`}
                >
                  {shortName}
                </button>
              );
            })}
          </div>

          {/* Code Display or Editor */}
          <div className="flex-1 overflow-y-auto bg-[#0D1117]">
            {isEditing ? (
              <textarea
                value={editableCode}
                onChange={(e) => setEditableCode(e.target.value)}
                spellCheck={false}
                className="code-editor w-full h-full min-h-[260px] p-4 bg-[#0D1117] text-[#E6EDF3] text-[13px] leading-[1.65] focus:outline-none resize-none"
              />
            ) : (
              <CodeViewer
                code={codeContent}
                fileName={activeFile}
                loading={codeLoading}
                error={codeError}
              />
            )}
          </div>

          {/* Interactive Output Console */}
          <div className="border-t border-[#21262D] bg-[#0B0F14] flex flex-col max-h-[38%]">
            <div className="px-3 py-2 border-b border-[#21262D] flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#8B949E]">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  {activeLesson.runnable
                    ? 'Output Console (VS Code မလိုဘဲ တိုက်ရိုက် Run နိုင်သည်)'
                    : 'Sample Output (နမူနာ Terminal & API Response)'}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#6E7681] truncate max-w-[200px]">
                $ {runCommandHint}
              </span>
            </div>

            <div className="p-3 overflow-y-auto font-mono text-xs leading-relaxed">
              {activeLesson.runnable ? (
                runLoading ? (
                  <div className="text-[#00ADD8] animate-pulse">
                    Go Playground Compiler ဖြင့် Run နေပါသည်...
                  </div>
                ) : runResult ? (
                  <div className="space-y-1.5">
                    {runResult.compileError && (
                      <pre className="text-rose-400 whitespace-pre-wrap">
                        {runResult.compileError}
                      </pre>
                    )}
                    {runResult.stderr && (
                      <pre className="text-amber-300 whitespace-pre-wrap">
                        {runResult.stderr}
                      </pre>
                    )}
                    {runResult.stdout && (
                      <pre className="text-emerald-300 whitespace-pre-wrap">
                        {runResult.stdout}
                      </pre>
                    )}
                    {!runResult.compileError &&
                      !runResult.stderr &&
                      !runResult.stdout &&
                      !runResult.note && (
                        <div className="text-[#8B949E]">
                          (Program exited with no output)
                        </div>
                      )}
                    {runResult.note && (
                      <div className="text-amber-300/90 text-[11px]">
                        {runResult.note}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-[#6E7681]">
                    အပေါ်က <span className="text-emerald-400">Run Code</span> ခလုတ်ကို နှိပ်ပြီး Output ကို ဤနေရာတွင် တိုက်ရိုက်ကြည့်ရှုနိုင်ပါသည်။
                  </div>
                )
              ) : (
                <pre className="text-emerald-300 whitespace-pre-wrap">
                  {activeLesson.sampleOutput ||
                    `$ ${runCommandHint}\nServer ready.`}
                </pre>
              )}
            </div>
          </div>
        </section>
      </div>
        </>
      )}
    </div>
  );
}

export default App;
