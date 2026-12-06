"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  ArrowRight,
  Github,
  MessageSquare,
  Sparkles,
  Layers,
  Code2,
  Users,
  Shield,
  HelpCircle,
  Clock,
  Bot,
  Gamepad2,
} from "lucide-react";

export default function KcsPortal() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const projects = [
    {
      id: "sora",
      title: "Sora (소라)",
      category: "bot",
      categoryName: "디스코드 봇",
      role: "올인원 서버 매니지먼트",
      tagline: "Discord Components V2 기반 보안 인증 · 로그 · 커뮤니티 통합 봇",
      description:
        "Sendwich SMS 휴대폰 인증, Resend 6자리 이메일 인증, 18종 개별 이벤트 로그, 실시간 GIF 미니게임, 위키 엔진과 웹 대시보드를 통합 제공하는 플래그십 디스코드 봇입니다.",
      logo: "/assets/logo-sora.png",
      link: "https://sora.koharu.live",
      status: "라이브 운영 중",
      inDevelopment: false,
      tags: ["Discord V2", "SMS 인증", "18종 로그", "실시간 GIF", "위키"],
    },
    {
      id: "nextups",
      title: "NextUps",
      category: "gaming",
      categoryName: "게이밍",
      role: "게임 패치노트 플랫폼",
      tagline: "Windows, PS, Switch, iOS, Android 게임 버전 통합 허브",
      description:
        "전 세계 게이머를 위한 실시간 패치 데이터베이스. 플랫폼별 릴리즈와 공식 업데이트 노트를 직관적으로 비교하고 검색합니다.",
      logo: "/assets/logo-nextups.png",
      link: "https://www.nextups.xyz",
      status: "라이브 운영 중",
      inDevelopment: false,
      tags: ["게임 패치", "멀티플랫폼", "버전 트래커", "실시간"],
    },
    {
      id: "snapbot",
      title: "SnapBot",
      category: "dev",
      categoryName: "개발 도구",
      role: "비주얼 블록 코딩 IDE",
      tagline: "스크래치/엔트리 스타일 드래그 앤 드롭 디스코드 봇 제작 도구",
      description:
        "순수 TypeScript 엔진으로 구현된 노코드/로우코드 디스코드 봇 시각화 엔진. 블록을 조립하여 손쉽게 나만의 디스코드 봇을 빌드합니다.",
      logo: "/assets/logo-snapbot.ico",
      link: "https://snapbot.koharu.live",
      status: "라이브 운영 중",
      inDevelopment: false,
      tags: ["블록 코딩", "노코드", "TypeScript", "디스코드"],
    },
    {
      id: "aura-ai",
      title: "Aura AI",
      category: "ai",
      categoryName: "AI 연구",
      role: "멀티모달 AI 채팅 & 비전",
      tagline: "대화형 AI 채팅 어시스턴트 & 고성능 OCR·문서 추론 파이프라인",
      description:
        "자연스러운 한국어·다국어 AI 채팅 대화, 코드/문서 문맥 추론, 이미지 OCR 복원을 하나의 멀티모달 인터페이스에서 제공하는 차세대 AI 채팅 플랫폼입니다.",
      logo: "/assets/logo-aura.png",
      link: "",
      status: "개발 중",
      inDevelopment: true,
      tags: ["AI 채팅", "대화형 어시스턴트", "OCR 복원", "멀티모달"],
    },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0c10] text-[#dbdee1] selection:bg-indigo-600 selection:text-white">
      {/* Top Header (GitHub link top-only, zero neon, real KCS logo) */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0b0c10]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 overflow-hidden rounded-xl border border-white/[0.08] bg-[#14161f] p-1 flex items-center justify-center">
              <img src="/assets/logo-kcs.png" alt="KCS Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="text-sm font-bold text-white tracking-tight">KCS</div>
              <div className="text-[11px] text-neutral-400">Koharu Coding Server</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-neutral-400">
            <a href="#projects" className="hover:text-white transition">프로젝트</a>
            <a href="#ecosystem" className="hover:text-white transition">에코시스템</a>
            <Link href="/policy" className="hover:text-white transition">약관 및 정책</Link>
            <Link href="/support-server/kcs" className="hover:text-white transition">공식 디스코드</Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/KCS-Koharu-Coding-Server"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#14161f] px-3.5 py-2 text-xs font-semibold text-neutral-200 hover:bg-[#1b1e2b] transition"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <Link
              href="/support-server/kcs"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5865F2] px-4 py-2 text-xs font-bold text-white hover:bg-[#4752c4] transition"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              서포트 서버
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero with Official KCS Banner */}
        <section className="mx-auto max-w-7xl px-6 pt-12 pb-16">
          <div className="rounded-3xl border border-white/[0.08] bg-[#11131b] overflow-hidden">
            <div className="relative w-full aspect-[21/7] min-h-[200px] bg-[#14161f] border-b border-white/[0.06]">
              <img
                src="/assets/on-kcs-beaner.png"
                alt="KCS - Koharu Coding Server Banner"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#161924] px-3 py-1 text-xs font-semibold text-neutral-300">
                  <Code2 className="h-3.5 w-3.5 text-indigo-400" />
                  KCS - Koharu Coding Server Official Portal
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  코드와 서비스가 하나로 연결되는 개발자 스튜디오
                </h1>
                <p className="text-sm text-neutral-400 leading-relaxed max-w-2xl">
                  디스코드 자동화 봇 Sora, 비주얼 블록 코딩 SnapBot, 멀티플랫폼 패치 허브 NextUps, 그리고 차세대 대화형 AI 채팅 어시스턴트 Aura AI까지 KCS의 모든 프로젝트를 만나보세요.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5865F2] px-5 py-3 text-sm font-bold text-white hover:bg-[#4752c4] transition"
                >
                  프로젝트 둘러보기
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/support-server/kcs"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#161924] px-5 py-3 text-sm font-semibold text-neutral-200 hover:bg-[#1e2230] transition"
                >
                  <Users className="h-4 w-4 text-neutral-400" />
                  디스코드 커뮤니티 합류
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Showcase */}
        <section id="projects" className="mx-auto max-w-7xl px-6 py-12 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono text-indigo-400 mb-1">PROJECTS</div>
              <h2 className="text-2xl font-bold text-white">KCS 공식 프로젝트</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "전체", icon: Layers },
                { id: "bot", label: "디스코드 봇", icon: Bot },
                { id: "dev", label: "개발 도구", icon: Code2 },
                { id: "gaming", label: "게이밍", icon: Gamepad2 },
                { id: "ai", label: "AI 채팅/연구", icon: Sparkles },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition border ${
                    activeCategory === cat.id
                      ? "bg-[#5865F2] text-white border-[#5865F2]"
                      : "bg-[#14161f] text-neutral-400 border-white/[0.06] hover:text-white"
                  }`}
                >
                  <cat.icon className="h-3.5 w-3.5" />
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11131b] p-6 hover:border-white/[0.16] transition"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="h-12 w-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#181b26] p-1.5 flex items-center justify-center shrink-0">
                        <img src={project.logo} alt={project.title} className="h-full w-full object-contain" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-white">{project.title}</h3>
                          <span className="rounded-md border border-white/[0.08] bg-[#181b26] px-2 py-0.5 text-[10px] font-semibold text-neutral-400">
                            {project.categoryName}
                          </span>
                        </div>
                        <div className="text-xs text-neutral-400">{project.role}</div>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${
                        project.inDevelopment
                          ? "border-amber-500/20 bg-amber-500/10 text-amber-300"
                          : "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                      }`}
                    >
                      {project.inDevelopment ? <Clock className="h-3 w-3" /> : <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                      {project.status}
                    </span>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-neutral-200 mb-1.5">{project.tagline}</div>
                    <p className="text-xs text-neutral-400 leading-relaxed">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/[0.06] bg-[#161924] px-2.5 py-1 text-[11px] text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  {project.inDevelopment ? (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-white/[0.06] bg-[#161924] px-4 py-2 text-xs font-semibold text-neutral-500 cursor-not-allowed">
                      <Clock className="h-3.5 w-3.5" />
                      개발 진행 중 (오픈 준비)
                    </span>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#5865F2] px-4 py-2 text-xs font-bold text-white hover:bg-[#4752c4] transition"
                    >
                      사이트 방문
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ecosystem & Compliance */}
        <section id="ecosystem" className="mx-auto max-w-7xl px-6 py-12 border-t border-white/[0.06]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-white/[0.06] bg-[#11131b] p-6 space-y-2">
              <Shield className="h-5 w-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white">한국 법령 준수 개인정보 보호</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                휴대폰 본인인증과 이메일 인증에 독립된 약관 동의 체계를 적용하여 안전하게 데이터를 관리합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.06] bg-[#11131b] p-6 space-y-2">
              <Users className="h-5 w-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white">글로벌 멀티 서버 아키텍처</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                KCS 공식 서버뿐 아니라 전 세계 모든 디스코드 서버에서 독립 DB로 즉시 구동됩니다.
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.06] bg-[#11131b] p-6 space-y-2">
              <HelpCircle className="h-5 w-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white">공식 고객지원 채널</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                버그 제보, 제휴 및 기술 문의는 KCS 공식 디스코드 서포트 서버에서 빠르게 지원합니다.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] bg-[#090a0e] py-8">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6 text-xs text-neutral-500">
          <div>© 2026 KCS - Koharu Coding Server. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <Link href="/policy" className="hover:text-neutral-300 transition">이용약관 및 개인정보처리방침</Link>
            <Link href="/support-server/kcs" className="hover:text-neutral-300 transition">공식 서포트 서버</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
