"use client";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Code2,
  Compass,
  GraduationCap,
  Laptop,
  Lightbulb,
  ListChecks,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { quizzes, type Quiz } from "@/data/quizzes";

const subjects = [
  { name: "Tất cả môn học", icon: Compass, color: "text-slate-500", bg: "bg-slate-100" },
  { name: "Tin học", icon: Laptop, color: "text-blue-600", bg: "bg-blue-50" },
  { name: "Lập trình", icon: Code2, color: "text-orange-600", bg: "bg-orange-50" },
  { name: "Tiếng Anh", icon: BookOpen, color: "text-pink-600", bg: "bg-pink-50" },
  { name: "Lý luận chính trị", icon: Lightbulb, color: "text-emerald-600", bg: "bg-emerald-50" },
  { name: "Kiến thức tổng hợp", icon: Sparkles, color: "text-violet-600", bg: "bg-violet-50" },
  { name: "Lịch sử Đảng Cộng sản Việt Nam", icon: GraduationCap, color: "text-rose-700", bg: "bg-rose-50" },
];

const accentStyles: Record<Quiz["accent"], { icon: string; tag: string; gradient: string }> = {
  violet: { icon: "bg-violet-100 text-violet-700", tag: "bg-violet-50 text-violet-700", gradient: "from-violet-500 to-indigo-500" },
  blue: { icon: "bg-blue-100 text-blue-700", tag: "bg-blue-50 text-blue-700", gradient: "from-blue-500 to-cyan-500" },
  orange: { icon: "bg-orange-100 text-orange-700", tag: "bg-orange-50 text-orange-700", gradient: "from-orange-500 to-amber-400" },
  green: { icon: "bg-emerald-100 text-emerald-700", tag: "bg-emerald-50 text-emerald-700", gradient: "from-emerald-500 to-teal-400" },
  pink: { icon: "bg-pink-100 text-pink-700", tag: "bg-pink-50 text-pink-700", gradient: "from-pink-500 to-rose-400" },
};

const letters = ["A", "B", "C", "D"];

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5" aria-label="LearnQuiz trang chủ">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
        <BookOpen size={19} strokeWidth={2.5} />
      </span>
      <span className="text-[19px] font-extrabold tracking-tight text-slate-900">
        Learn<span className="text-indigo-600">Quiz</span>
      </span>
    </a>
  );
}

function QuizCard({ quiz, onStart }: { quiz: Quiz; onStart: (quiz: Quiz) => void }) {
  const accent = accentStyles[quiz.accent];
  return (
    <article className="quiz-card group flex min-h-[245px] flex-col rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/60">
      <div className="flex items-start justify-between gap-3">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent.icon}`}>
          <BookOpen size={21} />
        </div>
        <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${accent.tag}`}>{quiz.level}</span>
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold text-slate-400">{quiz.subject} <span className="mx-1">·</span> {quiz.topic}</p>
        <h3 className="mt-1.5 text-[17px] font-bold leading-snug text-slate-900">{quiz.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-5 text-slate-500">{quiz.description}</p>
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5"><ListChecks size={15} />{quiz.questions.length} câu</span>
          <span className="inline-flex items-center gap-1.5"><Clock3 size={14} />{quiz.duration} phút</span>
        </div>
        <button
          onClick={() => onStart(quiz)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-indigo-600 transition hover:bg-indigo-50"
        >
          Làm bài <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}

export default function Home() {
  const [subject, setSubject] = useState("Tất cả môn học");
  const [topic, setTopic] = useState("Tất cả chủ đề");
  const [search, setSearch] = useState("");
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [showReview, setShowReview] = useState(true);

  const filteredQuizzes = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("vi");
    return quizzes.filter((quiz) => {
      const matchesSubject = subject === "Tất cả môn học" || quiz.subject === subject;
      const matchesTopic = topic === "Tất cả chủ đề" || quiz.topic === topic;
      const matchesSearch =
        !query ||
        `${quiz.title} ${quiz.subject} ${quiz.topic} ${quiz.description}`.toLocaleLowerCase("vi").includes(query);
      return matchesSubject && matchesTopic && matchesSearch;
    });
  }, [search, subject, topic]);

  const topics = useMemo(() => {
    const scoped = subject === "Tất cả môn học" ? quizzes : quizzes.filter((quiz) => quiz.subject === subject);
    return [...new Set(scoped.map((quiz) => quiz.topic))];
  }, [subject]);

  const question = activeQuiz?.questions[questionIndex];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = (activeQuiz?.questions.length ?? 0) - answeredCount;
  const availableAnswerCount = activeQuiz?.questions.filter((item) => item.answer !== undefined).length ?? 0;
  const progress = activeQuiz ? (answeredCount / activeQuiz.questions.length) * 100 : 0;

  function chooseSubject(value: string) {
    setSubject(value);
    setTopic("Tất cả chủ đề");
  }

  function startQuiz(quiz: Quiz) {
    setActiveQuiz(quiz);
    setAnswers({});
    setQuestionIndex(0);
    setSubmitted(false);
    setShowReview(true);
    setShowSubmitDialog(false);
  }

  function goHome() {
    setActiveQuiz(null);
    setShowSubmitDialog(false);
    setSearch("");
  }

  function updateAnswer(option: number) {
    if (!activeQuiz || submitted || !question) return;
    setAnswers((current) => ({ ...current, [question.id]: option }));
  }

  function submitQuiz() {
    setSubmitted(true);
    setShowSubmitDialog(false);
    setQuestionIndex(0);
  }

  const chosenSubject = subjects.find((item) => item.name === subject);
  const SubjectIcon = chosenSubject?.icon ?? Compass;

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-10">
            <Logo />
            <nav className="hidden items-center gap-7 md:flex">
              <button onClick={goHome} className="text-sm font-semibold text-indigo-600">Khám phá</button>
              <a href="#subjects" className="text-sm font-medium text-slate-500 transition hover:text-slate-900">Môn học</a>
              <a href="#quizzes" className="text-sm font-medium text-slate-500 transition hover:text-slate-900">Bài kiểm tra</a>
            </nav>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 sm:flex">
            <Sparkles size={14} /> Học vui, nhớ lâu
          </div>
          <a href="#quizzes" className="flex items-center gap-1.5 text-sm font-bold text-indigo-600 md:hidden">
            Khám phá <ArrowRight size={15} />
          </a>
        </div>
      </header>

      {!activeQuiz ? (
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-7 sm:px-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10 lg:px-10 lg:py-9">
          <aside className="hidden lg:block">
            <div className="sticky top-[100px]">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">Khám phá</h2>
                <ChevronDown size={15} className="text-slate-400" />
              </div>
              <div className="space-y-1">
                {subjects.map(({ name, icon: Icon, color, bg }) => {
                  const active = subject === name;
                  return (
                    <button
                      key={name}
                      onClick={() => chooseSubject(name)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition ${
                        active ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-white hover:text-slate-900"
                      }`}
                    >
                      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${active ? "bg-white" : bg}`}>
                        <Icon size={16} className={active ? "text-indigo-600" : color} />
                      </span>
                      {name}
                      {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-600" />}
                    </button>
                  );
                })}
              </div>
              <div className="my-6 border-t border-slate-200" />
              <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                  <GraduationCap size={19} />
                </div>
                <p className="text-sm font-bold">Mỗi ngày một chút</p>
                <p className="mt-1 text-xs leading-5 text-indigo-100">Khám phá điều mới và tự tin hơn sau mỗi bài kiểm tra.</p>
                <a href="#quizzes" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-white">
                  Bắt đầu học <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </aside>

          <section className="min-w-0">
            <div className="hero-panel relative overflow-hidden rounded-[26px] bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-6 py-8 text-white sm:px-9 sm:py-10">
              <div className="hero-orb hero-orb-one" />
              <div className="hero-orb hero-orb-two" />
              <div className="relative z-10 max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-indigo-50">
                  <Sparkles size={13} /> KHÔNG GIAN HỌC TẬP CỦA BẠN
                </div>
                <h1 className="max-w-xl text-[30px] font-extrabold leading-tight tracking-tight sm:text-[38px]">
                  Học điều mới,<br className="sm:hidden" /> theo cách của bạn.
                </h1>
                <p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100 sm:text-[15px]">
                  Chọn một chủ đề, thử sức với bài kiểm tra và khám phá mình đã tiến bộ đến đâu.
                </p>
                <a href="#quizzes" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-indigo-700 shadow-lg shadow-indigo-900/10 transition hover:-translate-y-0.5 hover:bg-indigo-50">
                  Khám phá bài tập <ArrowRight size={16} />
                </a>
              </div>
              <div className="hero-art absolute right-[7%] top-1/2 hidden -translate-y-1/2 lg:block">
                <div className="art-card art-card-back">
                  <span className="art-dot" /><span className="art-line" /><span className="art-line short" />
                </div>
                <div className="art-card art-card-front">
                  <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600"><Check size={22} strokeWidth={3} /></span>
                  <span className="art-line wide" /><span className="art-line" /><span className="art-line short" />
                  <div className="mt-5 flex gap-2"><i /><i /><i /></div>
                </div>
                <span className="art-sparkle"><Sparkles size={26} /></span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.13em] text-indigo-600">Bắt đầu khám phá</p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[26px]">Bài kiểm tra nổi bật</h2>
                <p className="mt-1 text-sm text-slate-500">Chọn bài phù hợp và bắt đầu ôn tập ngay.</p>
              </div>
              <label className="relative block w-full sm:max-w-[300px]">
                <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Tìm bài kiểm tra..."
                  aria-label="Tìm bài kiểm tra"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
              </label>
            </div>

            <div id="subjects" className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 w-full text-xs font-bold uppercase tracking-[0.12em] text-slate-400 sm:w-auto sm:normal-case sm:tracking-normal">
                Môn học
              </span>
              {subjects.map(({ name }) => (
                <button
                  key={name}
                  onClick={() => chooseSubject(name)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    subject === name ? "bg-indigo-600 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-700"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 hidden items-center gap-1.5 text-xs font-semibold text-slate-400 sm:inline-flex">
                <SubjectIcon size={14} /> Chủ đề:
              </span>
              <button
                onClick={() => setTopic("Tất cả chủ đề")}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  topic === "Tất cả chủ đề" ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                Tất cả
              </button>
              {topics.map((item) => (
                <button
                  key={item}
                  onClick={() => setTopic(item)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    topic === item ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div id="quizzes" className="mt-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">
                  Tìm thấy <span className="font-extrabold text-slate-900">{filteredQuizzes.length}</span> bài kiểm tra
                </p>
                <button onClick={() => { chooseSubject("Tất cả môn học"); setSearch(""); }} className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">
                  Xóa bộ lọc
                </button>
              </div>
              {filteredQuizzes.length ? (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredQuizzes.map((quiz) => <QuizCard key={quiz.id} quiz={quiz} onStart={startQuiz} />)}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
                  <Search size={26} className="mx-auto text-slate-300" />
                  <p className="mt-3 text-sm font-bold text-slate-700">Chưa tìm thấy bài phù hợp</p>
                  <p className="mt-1 text-xs text-slate-500">Thử từ khóa hoặc chủ đề khác nhé.</p>
                </div>
              )}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: BookOpen, title: "Học theo chủ đề", text: "Nội dung gọn gàng, dễ tìm." },
                { icon: CircleHelp, title: "Tự kiểm tra", text: "Làm bài theo nhịp độ của bạn." },
                { icon: Bookmark, title: "Ôn tập dễ dàng", text: "Xem lại đáp án sau khi nộp." },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon size={17} /></span>
                  <div><p className="text-xs font-bold text-slate-800">{title}</p><p className="mt-0.5 text-[11px] text-slate-500">{text}</p></div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : submitted ? (
        <section className="mx-auto max-w-[1050px] px-5 py-8 sm:px-8 sm:py-10">
          <button onClick={goHome} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600">
            <ArrowLeft size={16} /> Trang chủ
          </button>
          <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
            <div className={`relative overflow-hidden bg-gradient-to-r ${accentStyles[activeQuiz.accent].gradient} px-6 py-8 text-white sm:px-9`}>
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold"><CheckCircle2 size={14} /> Đã nộp bài</span>
                <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Bạn đã hoàn thành bài kiểm tra!</h1>
                <p className="mt-1.5 text-sm text-white/85">{activeQuiz.title} <span className="mx-1">·</span> {activeQuiz.subject}</p>
              </div>
              <CheckCircle2 className="absolute -bottom-9 -right-4 h-40 w-40 text-white/10" strokeWidth={1} />
            </div>
            <div className="grid grid-cols-3 border-b border-slate-100">
              {[
                { label: "Tổng số câu", value: activeQuiz.questions.length, color: "text-slate-900" },
                { label: "Đã trả lời", value: answeredCount, color: "text-indigo-600" },
                { label: "Chưa trả lời", value: unansweredCount, color: unansweredCount ? "text-amber-600" : "text-emerald-600" },
              ].map((item, index) => (
                <div key={item.label} className={`px-3 py-5 text-center sm:py-6 ${index > 0 ? "border-l border-slate-100" : ""}`}>
                  <p className={`text-2xl font-extrabold ${item.color}`}>{item.value}</p>
                  <p className="mt-1 text-[11px] font-semibold text-slate-500 sm:text-xs">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="p-5 sm:p-8">
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">Xem lại câu trả lời</h2>
                  <p className="mt-1 text-xs text-slate-500">Đáp án chính xác chỉ được hiển thị sau khi nộp bài.</p>
                  {availableAnswerCount < activeQuiz.questions.length && (
                    <p className="mt-1 text-xs leading-5 text-amber-700">
                      Tài liệu có đánh dấu đáp án cho {availableAnswerCount} / {activeQuiz.questions.length} câu. Những câu còn lại không có đáp án trong nguồn.
                    </p>
                  )}
                </div>
                <button onClick={() => setShowReview((visible) => !visible)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700">
                  {showReview ? "Thu gọn câu hỏi" : "Xem lại toàn bộ câu hỏi"} <ChevronDown size={15} className={showReview ? "rotate-180 transition" : "transition"} />
                </button>
              </div>
              {showReview && (
                <div className="space-y-5">
                  {activeQuiz.questions.map((item, index) => {
                    const selected = answers[item.id];
                    const hasAnswer = item.answer !== undefined;
                    const isCorrect = hasAnswer && selected === item.answer;
                    const isWrong = hasAnswer && selected !== undefined && !isCorrect;
                    const statusStyle = selected === undefined
                      ? "border-amber-200 bg-amber-50/30"
                      : !hasAnswer
                        ? "border-indigo-200 bg-indigo-50/20"
                        : isCorrect
                          ? "border-emerald-200 bg-emerald-50/20"
                          : "border-rose-200 bg-rose-50/20";
                    return (
                      <article key={item.id} className={`rounded-2xl border p-4 sm:p-5 ${statusStyle}`}>
                        <div className="flex items-start gap-3">
                          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${selected === undefined ? "bg-amber-100 text-amber-700" : !hasAnswer ? "bg-indigo-100 text-indigo-700" : isCorrect ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                            {index + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm font-bold leading-6 text-slate-900">{item.prompt}</h3>
                              {item.sourceNumber !== undefined && <span className="text-[10px] font-medium text-slate-400">Câu {item.sourceNumber} trong tài liệu</span>}
                              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${selected === undefined ? "bg-amber-100 text-amber-700" : !hasAnswer ? "bg-indigo-100 text-indigo-700" : isCorrect ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                                {selected === undefined ? "Chưa trả lời" : !hasAnswer ? "Tài liệu chưa có đáp án" : isCorrect ? "Đã chọn đáp án đúng" : "Đã chọn đáp án sai"}
                              </span>
                            </div>
                            <div className="mt-3 grid gap-2">
                              {item.options.map((option, optionIndex) => {
                                const isAnswer = hasAnswer && optionIndex === item.answer;
                                const isChosen = optionIndex === selected;
                                const style = isAnswer
                                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                                  : isChosen && isWrong
                                    ? "border-rose-300 bg-rose-50 text-rose-900"
                                    : isChosen
                                      ? "border-indigo-300 bg-indigo-50 text-indigo-900"
                                    : "border-slate-200 bg-white text-slate-600";
                                return (
                                  <div key={option} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-xs ${style}`}>
                                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${isAnswer ? "bg-emerald-200 text-emerald-800" : isChosen && isWrong ? "bg-rose-200 text-rose-800" : isChosen ? "bg-indigo-200 text-indigo-800" : "bg-slate-100 text-slate-500"}`}>{letters[optionIndex]}</span>
                                    <span className="flex-1">{option}</span>
                                    {isChosen && <span className="text-[10px] font-bold">Bạn đã chọn</span>}
                                    {isAnswer && <span className="inline-flex items-center gap-1 text-[10px] font-bold"><Check size={13} /> Đáp án chính xác</span>}
                                  </div>
                                );
                              })}
                            </div>
                            {item.explanation && <p className="mt-3 rounded-lg bg-white/80 px-3 py-2.5 text-xs leading-5 text-slate-600"><span className="font-bold text-slate-800">Giải thích: </span>{item.explanation}</p>}
                            {!hasAnswer && <p className="mt-3 rounded-lg bg-indigo-50 px-3 py-2.5 text-xs leading-5 text-indigo-800">Tài liệu nguồn không đánh dấu đáp án chính xác cho câu này.</p>}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
              <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
                <button onClick={goHome} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50">
                  <ArrowLeft size={16} /> Quay về trang chủ
                </button>
                <button onClick={() => startQuiz(activeQuiz)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700">
                  Làm lại bài <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-[1160px] px-5 py-6 sm:px-8 sm:py-9">
          <div className="mb-5 flex items-center justify-between">
            <button onClick={goHome} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600">
              <ArrowLeft size={16} /> <span className="hidden sm:inline">Thoát bài kiểm tra</span><span className="sm:hidden">Thoát</span>
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-500 shadow-sm ring-1 ring-slate-200">
              <Clock3 size={14} /> {activeQuiz.duration} phút
            </span>
          </div>
          <div className="mb-5 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm sm:px-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-indigo-600">{activeQuiz.subject} <span className="mx-1 text-slate-300">/</span> {activeQuiz.topic}</p>
                <h1 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">{activeQuiz.title}</h1>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-semibold text-slate-500">Tiến độ trả lời</p>
                <p className="mt-0.5 text-sm font-extrabold text-slate-900">{answeredCount} <span className="font-medium text-slate-400">/ {activeQuiz.questions.length} câu</span></p>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">Câu {questionIndex + 1} <span className="text-indigo-300">/</span> {activeQuiz.questions.length}</span>
                <span className="text-right text-xs font-semibold text-slate-400">
                  {question?.sourceNumber !== undefined ? `Câu ${question.sourceNumber} trong tài liệu · ` : ""}Chọn một đáp án
                </span>
              </div>
              <h2 className="text-lg font-bold leading-8 text-slate-900 sm:text-xl">{question?.prompt}</h2>
              <div className="mt-6 space-y-3">
                {question?.options.map((option, optionIndex) => {
                  const selected = answers[question.id] === optionIndex;
                  return (
                    <button
                      key={option}
                      onClick={() => updateAnswer(optionIndex)}
                      aria-pressed={selected}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition sm:p-4 ${
                        selected ? "border-indigo-400 bg-indigo-50/70 ring-2 ring-indigo-100" : "border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50/70"
                      }`}
                    >
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                        selected ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"
                      }`}>{letters[optionIndex]}</span>
                      <span className={`flex-1 text-sm leading-6 ${selected ? "font-semibold text-indigo-950" : "text-slate-700"}`}>{option}</span>
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-300"}`}>
                        {selected && <Check size={12} strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                <button
                  onClick={() => setQuestionIndex((index) => Math.max(0, index - 1))}
                  disabled={questionIndex === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
                >
                  <ChevronLeft size={16} /> Câu trước
                </button>
                {questionIndex < activeQuiz.questions.length - 1 ? (
                  <button
                    onClick={() => setQuestionIndex((index) => Math.min(activeQuiz.questions.length - 1, index + 1))}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 sm:text-sm"
                  >
                    Câu tiếp theo <ChevronRight size={16} />
                  </button>
                ) : (
                  <button onClick={() => setShowSubmitDialog(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 sm:text-sm">
                    Nộp bài <CheckCircle2 size={16} />
                  </button>
                )}
              </div>
            </div>

            <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900">Danh sách câu hỏi</h2>
              <p className="mt-1 text-xs leading-5 text-slate-500">Chọn số câu để di chuyển nhanh.</p>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {activeQuiz.questions.map((item, index) => {
                  const answered = answers[item.id] !== undefined;
                  const current = index === questionIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setQuestionIndex(index)}
                      aria-label={`Đi đến câu ${index + 1}${answered ? ", đã trả lời" : ", chưa trả lời"}`}
                      className={`relative flex h-10 items-center justify-center rounded-xl text-xs font-bold transition ${
                        current ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" :
                        answered ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100" :
                        "bg-slate-50 text-slate-500 ring-1 ring-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500"><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Đã trả lời</div>
                <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500"><span className="h-2.5 w-2.5 rounded-full bg-slate-200" /> Chưa trả lời</div>
              </div>
              <button onClick={() => setShowSubmitDialog(true)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800">
                Nộp bài <ArrowRight size={16} />
              </button>
              <p className="mt-2 text-center text-[10px] leading-4 text-slate-400">Bạn có thể thay đổi đáp án trước khi nộp.</p>
            </aside>
          </div>
        </section>
      )}

      {showSubmitDialog && activeQuiz && !submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[2px]" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowSubmitDialog(false); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="submit-title" className="w-full max-w-[420px] rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${unansweredCount ? "bg-amber-50 text-amber-600" : "bg-indigo-50 text-indigo-600"}`}>
                {unansweredCount ? <CircleHelp size={22} /> : <CheckCircle2 size={22} />}
              </span>
              <button onClick={() => setShowSubmitDialog(false)} aria-label="Đóng" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X size={18} /></button>
            </div>
            <h2 id="submit-title" className="mt-4 text-lg font-extrabold text-slate-900">Xác nhận nộp bài?</h2>
            {unansweredCount ? (
              <p className="mt-2 text-sm leading-6 text-slate-500">Bạn còn <strong className="text-amber-700">{unansweredCount} câu chưa trả lời</strong>. Bạn vẫn có thể nộp bài ngay hoặc quay lại hoàn thành.</p>
            ) : (
              <p className="mt-2 text-sm leading-6 text-slate-500">Bạn đã trả lời tất cả câu hỏi. Sau khi nộp, đáp án và giải thích sẽ được hiển thị.</p>
            )}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button onClick={() => setShowSubmitDialog(false)} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50">Làm tiếp</button>
              <button onClick={submitQuiz} className="rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-700">Nộp bài</button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-slate-400 sm:flex-row sm:px-8 lg:px-10">
          <Logo />
          <p>Học tập nhẹ nhàng, tiến bộ mỗi ngày.</p>
          <p>© 2026 LearnQuiz</p>
        </div>
      </footer>
    </main>
  );
}
