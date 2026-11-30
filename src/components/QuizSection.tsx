import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { LESSONS, TRACKS } from '../data/curriculum';
import { TrackId } from '../types/curriculum';

interface QuizSectionProps {
  onSelectLesson: (lessonId: string) => void;
  onPassLesson: (lessonId: string) => void;
}

const CODE_EXAMPLES: Record<string, string> = {
  'basic-01-setup-vars': `package main\n\nimport "fmt"\n\n// Package-level variable\nvar appName string = "Go Learning"\n\nfunc main() {\n\t// Function-level short declaration\n\tlesson := 1\n\tfmt.Println(appName, lesson)\n}`,
  'basic-02-control-flow': `package main\n\nimport "fmt"\n\nfunc main() {\n\tcount := 0\n\tfor count < 3 {\n\t\tfmt.Println("Count:", count)\n\t\tcount++\n\t}\n}`,
  'basic-03-slices-maps': `package main\n\nimport "fmt"\n\nfunc main() {\n\ts := make([]int, 0, 4)\n\ts = append(s, 10, 20)\n\tfmt.Println("len:", len(s), "cap:", cap(s))\n}`,
  'basic-04-functions-errors': `package main\n\nimport "fmt"\n\nfunc main() {\n\tdefer fmt.Println("1st defer (runs last)")\n\tdefer fmt.Println("2nd defer (runs first - LIFO)")\n\tfmt.Println("Main body")\n}`,
  'basic-05-pointers-structs': `package main\n\nimport "fmt"\n\ntype User struct {\n\tName string\n}\n\nfunc (u *User) Rename(newName string) {\n\tu.Name = newName\n}\n\nfunc main() {\n\tu := User{Name: "Aung"}\n\tu.Rename("Kyaw")\n\tfmt.Println(u.Name) // Kyaw\n}`,
  'basic-06-modules-layout': `// internal/greet/greet.go\npackage greet\n\n// Capital letter = Exported (အခြား package မှ ခေါ်သုံးနိုင်)\nfunc SayHello(name string) string {\n\treturn "Hello, " + name\n}`,
  'adv-01-net-http': `resp, err := http.Get("https://api.example.com/data")\nif err != nil {\n\treturn err\n}\n// Connection leak မဖြစ်စေရန် အမြဲပိတ်ပေးရမည်\ndefer resp.Body.Close()`,
  'adv-02-goroutine-waitgroup': `var wg sync.WaitGroup\nwg.Add(1)\ngo func(w *sync.WaitGroup) {\n\tdefer w.Done()\n\tfmt.Println("Worker running")\n}(&wg)\nwg.Wait()`,
  'adv-03-channels-context': `ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)\ndefer cancel()\n\n// 5s ကျော်လျှင် DB query အလိုအလျောက် cancel ဖြစ်မည်\ndb.WithContext(ctx).Find(&users)`,
  'adv-04-worker-pool-mutex': `// Terminal တွင် Data Race စစ်ဆေးရန်\n$ go run -race ./08.mutex_and_race/main.go`,
  'adv-05-file-upload': `// Layered Architecture:\n// Handler (HTTP) -> Service (Logic) -> Repository (Database)`,
  'gin-01-notes-crud': `var req CreateNoteRequest\nif err := c.ShouldBindJSON(&req); err != nil {\n\tc.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})\n\treturn\n}`,
  'gin-02-jwt-middleware': `if token == "" {\n\tc.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "missing token"})\n\treturn\n}\nc.Next()`,
  'gin-03-postgres': `sqlDB, err := db.DB()\nif err == nil {\n\tsqlDB.SetMaxOpenConns(25)\n\tsqlDB.SetMaxIdleConns(10)\n}`,
  'gin-04-mysql': `// MySQL DSN တွင် parseTime=True မပါလျှင် time.Time scan error တက်နိုင်သည်\ndsn := "user:pass@tcp(127.0.0.1:3306)/db?charset=utf8mb4&parseTime=True&loc=Local"`,
};

export const QuizSection: React.FC<QuizSectionProps> = ({
  onSelectLesson,
  onPassLesson,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<'all' | TrackId>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [openExamples, setOpenExamples] = useState<Record<string, boolean>>({});

  const quizLessons = useMemo(() => {
    if (selectedTrack === 'all') return LESSONS;
    return LESSONS.filter((l) => l.trackId === selectedTrack);
  }, [selectedTrack]);

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const lesson of quizLessons) {
      if (answers[lesson.id] !== undefined) {
        answered++;
        if (answers[lesson.id] === lesson.quiz.correctIndex) {
          correct++;
        }
      }
    }
    return { answered, correct, total: quizLessons.length };
  }, [quizLessons, answers]);

  const handleSelectOption = (lessonId: string, optionIdx: number, correctIdx: number) => {
    setAnswers((prev) => ({ ...prev, [lessonId]: optionIdx }));
    if (optionIdx === correctIdx) {
      onPassLesson(lessonId);
    }
  };

  const handleReset = () => {
    setAnswers({});
  };

  const toggleExample = (lessonId: string) => {
    setOpenExamples((prev) => ({ ...prev, [lessonId]: !prev[lessonId] }));
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#0B0F14]">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-7 space-y-6">
        {/* Quiz Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#21262D] pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00ADD8]">
              <HelpCircle className="w-4 h-4" />
              <span>Quiz & Code Examples Section</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Go နားလည်မှု စစ်ဆေးခြင်း နှင့် ဥပမာ Code များ
            </h1>
            <p className="text-xs sm:text-sm text-[#8B949E] mt-1">
              သင်ခန်းစာတစ်ခုချင်းစီကို လေ့လာပြီးနောက် မေးခွန်းများနှင့် ဥပမာ Code များကို ဤနေရာတွင် စုစည်းဖြေဆိုနိုင်ပါသည်။
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-lg border border-[#21262D] bg-[#0D1117] flex items-center gap-2.5">
              <Award className="w-4 h-4 text-emerald-400" />
              <div className="text-xs">
                <span className="text-[#8B949E]">ရမှတ်: </span>
                <span className="font-mono font-bold text-white">
                  {stats.correct} / {stats.total}
                </span>
              </div>
            </div>

            {stats.answered > 0 && (
              <button
                onClick={handleReset}
                className="px-3 py-2 rounded-lg border border-[#21262D] bg-[#0D1117] hover:bg-[#161B22] text-xs text-[#C9D1D9] flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ပြန်ဖြေမည်</span>
              </button>
            )}
          </div>
        </div>

        {/* Track Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedTrack('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
              selectedTrack === 'all'
                ? 'bg-[#161B22] border-[#00ADD8]/60 text-white'
                : 'bg-[#0D1117] border-[#21262D] text-[#8B949E] hover:text-white'
            }`}
          >
            အားလုံး ({LESSONS.length})
          </button>
          {TRACKS.map((track) => {
            const count = LESSONS.filter((l) => l.trackId === track.id).length;
            const isActive = selectedTrack === track.id;
            return (
              <button
                key={track.id}
                onClick={() => setSelectedTrack(track.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#161B22] border-[#30363D] text-white'
                    : 'bg-[#0D1117] border-[#21262D] text-[#8B949E] hover:text-white'
                }`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: track.accentColor }}
                />
                <span>{track.titleMy.split(' (')[0]}</span>
                <span className="font-mono text-[10px] text-[#6E7681]">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Quiz Cards List */}
        <div className="space-y-5">
          {quizLessons.map((lesson, index) => {
            const selectedIdx = answers[lesson.id];
            const isAnswered = selectedIdx !== undefined;
            const isCorrect = selectedIdx === lesson.quiz.correctIndex;
            const showExample = !!openExamples[lesson.id];
            const exampleCode = CODE_EXAMPLES[lesson.id];

            return (
              <div
                key={lesson.id}
                className="rounded-lg border border-[#21262D] bg-[#0D1117] p-4 sm:p-5 space-y-4"
              >
                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#161B22] border border-[#21262D] font-mono text-[11px] text-[#00ADD8]">
                      Q{index + 1}
                    </span>
                    <span className="text-xs font-medium text-[#8B949E]">
                      {lesson.titleMy}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {exampleCode && (
                      <button
                        onClick={() => toggleExample(lesson.id)}
                        className={`px-2.5 py-1 rounded border text-[11px] flex items-center gap-1 transition-colors ${
                          showExample
                            ? 'border-[#00ADD8]/50 bg-[#00ADD8]/15 text-[#00ADD8]'
                            : 'border-[#21262D] bg-[#161B22] text-[#C9D1D9] hover:text-white'
                        }`}
                      >
                        <Code2 className="w-3 h-3" />
                        <span>{showExample ? 'ဥပမာပိတ်ရန်' : 'ဥပမာ Code ကြည့်ရန်'}</span>
                      </button>
                    )}

                    <button
                      onClick={() => onSelectLesson(lesson.id)}
                      className="px-2.5 py-1 rounded border border-[#21262D] bg-[#161B22] hover:border-[#30363D] text-[11px] text-[#8B949E] hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>သင်ခန်းစာဖတ်ရန်</span>
                    </button>
                  </div>
                </div>

                {/* Question */}
                <p className="text-sm sm:text-base font-medium text-white">
                  {lesson.quiz.questionMy}
                </p>

                {/* Optional Code Example Drawer */}
                {showExample && exampleCode && (
                  <pre className="p-3.5 rounded-md bg-[#0B0F14] border border-[#21262D] font-mono text-xs text-[#A5D6FF] overflow-x-auto leading-relaxed">
                    {exampleCode}
                  </pre>
                )}

                {/* Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {lesson.quiz.optionsMy.map((option, optIdx) => {
                    const isThisSelected = selectedIdx === optIdx;
                    const isThisCorrect = optIdx === lesson.quiz.correctIndex;

                    let btnStyle =
                      'border-[#21262D] bg-[#161B22]/50 text-[#C9D1D9] hover:border-[#30363D] hover:bg-[#161B22]';
                    if (isAnswered) {
                      if (isThisCorrect) {
                        btnStyle =
                          'border-emerald-500/60 bg-emerald-500/10 text-emerald-300';
                      } else if (isThisSelected && !isThisCorrect) {
                        btnStyle =
                          'border-rose-500/60 bg-rose-500/10 text-rose-300';
                      } else {
                        btnStyle =
                          'border-[#21262D] bg-[#0B0F14] text-[#6E7681]';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() =>
                          handleSelectOption(
                            lesson.id,
                            optIdx,
                            lesson.quiz.correctIndex
                          )
                        }
                        className={`text-left px-3.5 py-2.5 rounded-md border text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${btnStyle}`}
                      >
                        <span>{option}</span>
                        {isAnswered && isThisCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        )}
                        {isAnswered && isThisSelected && !isThisCorrect && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Feedback */}
                {isAnswered && (
                  <div
                    className={`p-3 rounded-md border text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                        : 'border-amber-500/30 bg-amber-500/10 text-amber-200'
                    }`}
                  >
                    <span className="font-semibold block mb-0.5">
                      {isCorrect
                        ? 'မှန်ကန်ပါတယ်!'
                        : 'ရှင်းလင်းချက်:'}
                    </span>
                    {lesson.quiz.explanationMy}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
