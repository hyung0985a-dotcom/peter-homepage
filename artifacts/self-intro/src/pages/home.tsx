import { FadeIn } from "@/components/fade-in";
import { Section } from "@/components/layout/section";
import {
  BookOpen,
  Compass,
  Target,
  Instagram,
  Globe,
  Feather,
  Pencil,
  Link,
  Flower2,
} from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState } from "react";

function Editable({
  as: Tag = "span",
  className = "",
  children,
  id,
}: {
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  children: React.ReactNode;
  id: string;
}) {
  const isDevMode = import.meta.env.DEV;

  function toText(c: React.ReactNode): string {
    if (typeof c === "string") return c;
    if (typeof c === "number") return String(c);
    if (Array.isArray(c)) return c.map(toText).join("");
    return "";
  }
  const defaultText = toText(children).replace(/\s+/g, " ").trim();
  const [initHtml] = useState(() =>
    isDevMode
      ? (localStorage.getItem(`edit_${id}`) ?? defaultText)
      : defaultText,
  );

  const save = (e: React.SyntheticEvent<HTMLElement>) => {
    if (isDevMode) {
      localStorage.setItem(
        `edit_${id}`,
        (e.currentTarget as HTMLElement).innerText,
      );
    }
  };

  const AnyTag = Tag as React.ElementType;
  return (
    <AnyTag
      contentEditable={isDevMode}
      suppressContentEditableWarning
      spellCheck={false}
      onInput={isDevMode ? save : undefined}
      onBlur={isDevMode ? save : undefined}
      className={`outline-none ${isDevMode ? "cursor-text" : "cursor-default"} rounded transition-all duration-150
        ${isDevMode ? "hover:bg-primary/5 focus:bg-primary/8 focus:ring-1 focus:ring-primary/20 px-1 -mx-1" : ""}
        ${className}`}
      dangerouslySetInnerHTML={{ __html: initHtml }}
    />
  );
}

function Card3D({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-4, 4]);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 28 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 28 });
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    x.set(nx - 0.5);
    y.set(ny - 0.5);
    setGlow({ x: nx * 100, y: ny * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setGlow((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      className={`card-3d relative ${className}`}
    >
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none z-10 transition-opacity duration-400"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(195,155,60,0.12) 0%, transparent 65%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

function OrnamentDivider({ symbol = "✦" }: { symbol?: string }) {
  return (
    <div className="ornament-line text-xs text-primary/40 font-light tracking-[0.3em] select-none w-full max-w-xs mx-auto">
      {symbol}
    </div>
  );
}

function FlowerImageSlot({ id }: { id: string }) {
  const storageKey = `flower-img-${id}`;
  const imgSrc = localStorage.getItem(storageKey) ?? "";

  if (!imgSrc) return <div className="flex-1 max-w-[220px]" />;

  return (
    <div className="flex-1 flex flex-col items-center gap-3 max-w-[220px]">
      <div
        className="w-full aspect-square rounded-3xl overflow-hidden"
        style={{
          border: "1px solid rgba(251,182,206,0.45)",
          boxShadow:
            "0 0 30px rgba(244,114,182,0.08), 0 8px 24px rgba(236,72,153,0.06), inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -1px 0 rgba(251,182,206,0.15)",
        }}
      >
        <img
          src={imgSrc}
          alt="flower slot"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

function FooterSection() {
  const webUrl = localStorage.getItem("link_webpage") ?? "";

  const links = [
    {
      href: "https://www.instagram.com/jesus_agapaehouse?igsh=dnZzZnV5NnZqdHkx&utm_source=qr",
      icon: <Instagram className="w-12 h-12" strokeWidth={1.1} />,
      label: "agapehouse",
      iconColor: "text-orange-400",
      labelColor: "text-orange-400/80",
      glassBg: "rgba(255,247,237,0.45)",
      glassBorder: "rgba(254,215,170,0.50)",
      glassGlow: "rgba(251,146,60,0.10)",
      hoverGlow: "rgba(251,146,60,0.18)",
    },
    {
      href: "https://www.instagram.com/black_vegetable_company?igsh=eWw2MDdxdXZ0ZGU1&utm_source=qr",
      icon: <Instagram className="w-12 h-12" strokeWidth={1.1} />,
      label: "black vegetable",
      iconColor: "text-stone-700",
      labelColor: "text-stone-500/80",
      glassBg: "rgba(245,245,244,0.45)",
      glassBorder: "rgba(214,211,209,0.50)",
      glassGlow: "rgba(68,64,60,0.08)",
      hoverGlow: "rgba(68,64,60,0.14)",
    },
    {
      href: "https://blog.naver.com/hyung0985",
      icon: <Link className="w-12 h-12" strokeWidth={1.1} />,
      label: "comming soon",
      iconColor: "text-violet-400",
      labelColor: "text-violet-400/80",
      glassBg: "rgba(245,243,255,0.45)",
      glassBorder: "rgba(221,214,254,0.50)",
      glassGlow: "rgba(139,92,246,0.09)",
      hoverGlow: "rgba(139,92,246,0.17)",
    },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center w-full py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-amber-50/30 -z-10" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-amber-100/25 blur-3xl -z-10 animate-[glowPulse_10s_ease-in-out_infinite]" />

      <FadeIn className="flex flex-col items-center justify-center flex-1 w-full max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-3">
          <p className="text-xs tracking-[0.35em] uppercase text-primary/60 font-light">
            Connect
          </p>
          <OrnamentDivider symbol="✦" />
        </div>

        <div className="flex items-center justify-center w-full gap-2 md:gap-6 mb-16 flex-wrap">
          {links.map(
            ({
              href,
              icon,
              label,
              iconColor,
              labelColor,
              glassBg,
              glassBorder,
              glassGlow,
              hoverGlow,
            }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex flex-col items-center gap-2 md:gap-5 flex-shrink-0"
                >
                  <div
                    className={`w-20 h-20 md:w-32 md:h-32 lg:w-44 lg:h-44 flex items-center justify-center rounded-3xl ${iconColor} transition-all duration-400 group-hover:scale-105`}
                    style={{
                      background: glassBg,
                      border: `1px solid ${glassBorder}`,
                      backdropFilter: "blur(16px)",
                      WebkitBackdropFilter: "blur(16px)",
                      boxShadow: `0 8px 32px ${glassGlow}, inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -1px 0 rgba(255,255,255,0.15)`,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.boxShadow =
                        `0 12px 40px ${hoverGlow}, inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -1px 0 rgba(255,255,255,0.20)`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.boxShadow =
                        `0 8px 32px ${glassGlow}, inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -1px 0 rgba(255,255,255,0.15)`;
                    }}
                  >
                    {icon}
                  </div>
                  <span
                    className={`text-xs font-medium tracking-[0.2em] uppercase ${labelColor} transition-colors duration-200`}
                  >
                    {label}
                  </span>
                </a>
              ) : (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 md:gap-5 flex-shrink-0 opacity-20"
                >
                  <div
                    className={`w-20 h-20 md:w-32 md:h-32 lg:w-44 lg:h-44 flex items-center justify-center rounded-3xl ${iconColor}`}
                    style={{
                      background: glassBg,
                      border: `1px solid ${glassBorder}`,
                      backdropFilter: "blur(16px)",
                      WebkitBackdropFilter: "blur(16px)",
                    }}
                  >
                    {icon}
                  </div>
                  <span
                    className={`text-xs font-medium tracking-[0.2em] uppercase ${labelColor}`}
                  >
                    {label}
                  </span>
                </div>
              ),
          )}
        </div>

        <div className="w-full text-center pt-10 border-t border-amber-200/40">
          <p className="text-xs text-muted-foreground/50 tracking-[0.2em]">
            © {new Date().getFullYear()}{" "}
            <Editable id="footer-name" as="span">
              HONG GIL DONG
            </Editable>{" "}
            · ALL RIGHTS RESERVED.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}

export default function Home() {
  const blogUrl = "https://blog.naver.com/hyung0985";
  const instaUrl =
    "https://www.instagram.com/hyeongjun_be?igsh=MWViMHFidmg3endqOQ%3D%3D&utm_source=qr";

  return (
    <div className="flex flex-col min-h-screen">
      {/* 편집 안내 (개발 환경에서만 표시) */}
      {import.meta.env.DEV && (
        <div className="fixed top-3 right-4 z-50 text-xs text-muted-foreground/50 bg-background/85 backdrop-blur-md border border-amber-200/40 rounded-full px-3 py-1.5 shadow-sm select-none">
          ✏️ 텍스트를 클릭하면 직접 수정할 수 있어요 · 자동 저장됩니다
        </div>
      )}

      {/* 1. HERO SECTION */}
      <Section className="min-h-[90vh] pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-secondary/30 -z-10" />
        {/* Ambient orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary/5 blur-3xl -z-10 animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 rounded-full bg-amber-200/20 blur-3xl -z-10 animate-[pulse_11s_ease-in-out_infinite_1s]" />
        <div className="absolute top-1/2 right-1/3 w-40 h-40 rounded-full bg-stone-200/30 blur-2xl -z-10 animate-[pulse_9s_ease-in-out_infinite_2s]" />

        <FadeIn
          delay={0.1}
          direction="up"
          className="flex flex-col items-center text-center space-y-8"
        >
          <div className="inline-flex items-center rounded-full px-4 py-1.5 bg-secondary/80 text-muted-foreground text-sm font-medium border border-border/50 shadow-sm mb-4">
            <Editable id="hero-badge">
              기독교인으로 세상을 살아내는 이야기
            </Editable>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-foreground leading-[1.15] tracking-tight">
            <Editable id="hero-tagline">"기독교인 세상에서 살아남기"</Editable>
          </h1>

          <div className="h-12 w-[1px] bg-border my-6"></div>

          <div className="flex items-center gap-5 text-left">
            <img
              src="/profile.jpg"
              alt="프로필"
              className="w-24 h-24 rounded-xl object-cover border-2 border-border shadow-sm shrink-0"
            />
            <div className="space-y-1 flex-1">
              <h2 className="text-2xl font-serif font-medium text-foreground">
                <Editable id="hero-name">임형준</Editable>
              </h2>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                <Editable id="hero-bio">
                  세상 속에서 하나님 나라의 가치로 살아가고 싶은 평범한 기독교인
                  직장인입니다.
                </Editable>
              </p>
            </div>
            {/* Social icon buttons */}
            <div className="flex flex-col gap-2 shrink-0 self-center">
              {/* Gold cross — Main */}
              <div className="flex flex-col items-center gap-1">
                <a
                  href="https://bible-quiz-battle--hyung0985.replit.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Main"
                  className="w-11 h-11 flex items-center justify-center rounded-2xl transition-all duration-400 hover:scale-110"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,248,220,0.60) 0%, rgba(255,215,0,0.20) 50%, rgba(255,248,220,0.50) 100%)",
                    border: "1px solid rgba(255,215,0,0.50)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    boxShadow:
                      "0 0 18px rgba(255,200,0,0.25), 0 4px 14px rgba(180,140,0,0.10), inset 0 1px 0 rgba(255,255,255,0.75), inset 0 -1px 0 rgba(255,200,0,0.20)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 0 28px rgba(255,200,0,0.42), 0 6px 20px rgba(180,140,0,0.16), inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -1px 0 rgba(255,200,0,0.30)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 0 18px rgba(255,200,0,0.25), 0 4px 14px rgba(180,140,0,0.10), inset 0 1px 0 rgba(255,255,255,0.75), inset 0 -1px 0 rgba(255,200,0,0.20)";
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 36 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id="crossGoldHero"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#FFE566" />
                        <stop offset="40%" stopColor="#FFD700" />
                        <stop offset="70%" stopColor="#C8960C" />
                        <stop offset="100%" stopColor="#FFE566" />
                      </linearGradient>
                      <filter id="crossGlowHero">
                        <feGaussianBlur stdDeviation="1.2" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <rect
                      x="14"
                      y="3"
                      width="8"
                      height="30"
                      rx="2.5"
                      fill="url(#crossGoldHero)"
                      filter="url(#crossGlowHero)"
                    />
                    <rect
                      x="3"
                      y="11"
                      width="30"
                      height="8"
                      rx="2.5"
                      fill="url(#crossGoldHero)"
                      filter="url(#crossGlowHero)"
                    />
                  </svg>
                </a>
                <span
                  className="text-[8px] font-light tracking-[0.25em] uppercase leading-none"
                  style={{
                    background:
                      "linear-gradient(90deg, #C8960C, #FFD700, #C8960C)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Main
                </span>
              </div>
              {blogUrl ? (
                <a
                  href={blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Blog"
                  className="group w-11 h-11 flex items-center justify-center rounded-2xl text-emerald-400 transition-all duration-300 hover:scale-110"
                  style={{
                    background: "rgba(236,253,245,0.50)",
                    border: "1px solid rgba(167,243,208,0.50)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    boxShadow:
                      "0 4px 16px rgba(16,185,129,0.10), inset 0 1px 0 rgba(255,255,255,0.55)",
                  }}
                >
                  <BookOpen className="w-5 h-5" strokeWidth={1.3} />
                </a>
              ) : (
                <div
                  className="w-11 h-11 flex items-center justify-center rounded-2xl text-emerald-400 opacity-20"
                  style={{
                    background: "rgba(236,253,245,0.50)",
                    border: "1px solid rgba(167,243,208,0.50)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                  }}
                >
                  <BookOpen className="w-5 h-5" strokeWidth={1.3} />
                </div>
              )}
              {instaUrl ? (
                <a
                  href={instaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="group w-11 h-11 flex items-center justify-center rounded-2xl text-pink-400 transition-all duration-300 hover:scale-110"
                  style={{
                    background: "rgba(253,242,248,0.50)",
                    border: "1px solid rgba(251,207,232,0.55)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    boxShadow:
                      "0 4px 16px rgba(236,72,153,0.09), inset 0 1px 0 rgba(255,255,255,0.55)",
                  }}
                >
                  <Instagram className="w-5 h-5" strokeWidth={1.3} />
                </a>
              ) : (
                <div
                  className="w-11 h-11 flex items-center justify-center rounded-2xl text-pink-400 opacity-20"
                  style={{
                    background: "rgba(253,242,248,0.50)",
                    border: "1px solid rgba(251,207,232,0.55)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                  }}
                >
                  <Instagram className="w-5 h-5" strokeWidth={1.3} />
                </div>
              )}
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* 2. SCRIPTURE SECTION */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50/40 to-sky-50/30 -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-100/20 blur-[100px] -z-10 animate-[glowPulse_14s_ease-in-out_infinite]" />

        <FadeIn
          delay={0.2}
          className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-10"
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-amber-300/50 to-transparent" />

          <blockquote className="space-y-7">
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed tracking-tight">
              <Editable id="scripture-verse">
                "사랑은 허다한 죄를 덮느니라"
              </Editable>
            </p>
            <footer>
              <span className="inline-block text-xs font-light tracking-[0.35em] text-primary/70 uppercase border border-primary/20 rounded-full px-4 py-1.5 bg-amber-50/60">
                <Editable id="scripture-ref">베드로전서 4:8</Editable>
              </span>
            </footer>
          </blockquote>

          <OrnamentDivider symbol="·" />

          <p className="text-muted-foreground leading-[2] text-base font-light max-w-lg">
            <Editable id="scripture-reflection">
              하나님께 받은 사랑을 일상 속에서 표현해내는 삶을 살아가고
              싶습니다.
            </Editable>
          </p>

          <div className="w-px h-12 bg-gradient-to-b from-amber-300/40 to-transparent" />
        </FadeIn>
      </Section>

      {/* 3. VALUES / MISSION / PROJECTS */}
      <Section>
        <FadeIn className="text-center mb-16 space-y-4">
          <p className="text-xs tracking-[0.35em] uppercase text-primary/60 font-light">
            Walking the Path
          </p>
          <h2 className="text-3xl font-serif text-foreground">
            가치관 · 사명 · 프로젝트
          </h2>
          <p className="text-muted-foreground text-sm font-light">
            <Editable id="values-subtitle">
              제가 지향하고 실천하고자 하는 삶의 방향입니다.
            </Editable>
          </p>
        </FadeIn>

        {/* 가치관 · 사명 — 2열 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto w-full mb-6">
          <FadeIn delay={0.1}>
            <Card3D className="h-full">
              <div className="bg-card p-8 rounded-2xl border border-amber-200/50 shadow-card hover:shadow-card-hover transition-all duration-500 h-full flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />
                <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center mb-6 glow-gold-sm">
                  <Compass className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-serif text-foreground mb-3">
                  가치관
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">
                  <strong className="text-foreground/80 block mb-2 font-medium text-sm">
                    <Editable id="values-title">
                      사랑은 사람을 살아가게끔 한다.
                    </Editable>
                  </strong>
                  <Editable id="values-desc">
                    하나님의 신실한 사랑, 예수 그리스도의 십자가 사랑을 세상에
                    전하면서 살아가겠습니다.
                  </Editable>
                </p>
              </div>
            </Card3D>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Card3D className="h-full">
              <div className="bg-card p-8 rounded-2xl border border-amber-200/50 shadow-card hover:shadow-card-hover transition-all duration-500 h-full flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />
                <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center mb-6 glow-gold-sm">
                  <Target className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-serif text-foreground mb-3">
                  삶의 사명
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">
                  <strong className="text-foreground/80 block mb-2 font-medium text-sm">
                    <Editable id="mission-title">위로하는 삶</Editable>
                  </strong>
                  <Editable id="mission-desc">
                    제가 가진 표정, 행동, 말투, 실력 등을 동원해 평범한 일상
                    속에서 타인에게 위로를 전하고 싶습니다.
                  </Editable>
                </p>
              </div>
            </Card3D>
          </FadeIn>
        </div>

        {/* 구분선 */}
        <div className="ornament-line text-xs text-muted-foreground/40 tracking-[0.3em] select-none max-w-2xl mx-auto w-full my-8">
          Projects
        </div>

        {/* 프로젝트 — 2열 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto w-full">
          <FadeIn delay={0.1}>
            <Card3D className="h-full">
              <div className="bg-card p-8 rounded-2xl border border-sky-200/40 shadow-card hover:shadow-card-hover transition-all duration-500 h-full flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-300/50 to-transparent" />
                <div className="w-12 h-12 bg-sky-50/80 rounded-full flex items-center justify-center mb-6">
                  <BookOpen
                    className="w-5 h-5 text-sky-500"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg font-serif text-foreground mb-3">
                  프로젝트 1
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">
                  <strong className="text-foreground/80 block mb-2 font-medium text-sm">
                    <Editable id="project-title">
                      새가족 복음 굿즈 제작
                    </Editable>
                  </strong>
                  <Editable id="project-desc">
                    새가족들이 교회 안에서 따뜻하게 환영받고 예수님을 알아갈 수
                    있도록 새가족용 굿즈 컨텐츠를 준비하고 있습니다.
                  </Editable>
                </p>
              </div>
            </Card3D>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Card3D className="h-full">
              <div className="bg-card p-8 rounded-2xl border border-sky-200/40 shadow-card hover:shadow-card-hover transition-all duration-500 h-full flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-300/50 to-transparent" />
                <div className="w-12 h-12 bg-sky-50/80 rounded-full flex items-center justify-center mb-6">
                  <Pencil className="w-5 h-5 text-sky-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-serif text-foreground mb-3">
                  프로젝트 2
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">
                  <strong className="text-foreground/80 block mb-2 font-medium text-sm">
                    <Editable id="project2-title">기독교 서비스</Editable>
                  </strong>
                  <Editable id="project2-desc">
                    기독교인들을 위한 개성있는 웹서비스를 제작하고 싶습니다.
                  </Editable>
                </p>
              </div>
            </Card3D>
          </FadeIn>
        </div>
      </Section>

      {/* 4. CURRENT LIFE */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50/30 to-background -z-10" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <FadeIn direction="right">
            <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden border border-amber-200/40 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/10 to-transparent z-10 pointer-events-none" />
              <img
                src="/photo.jpg"
                alt="일상의 기록"
                className="w-full h-full object-cover opacity-92 hover:opacity-100 transition-opacity duration-700 sepia-[8%]"
              />
            </div>
          </FadeIn>

          <FadeIn direction="left" className="space-y-7">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.3em] uppercase text-primary/55 font-light">
                Daily Life
              </p>
              <h2 className="text-3xl font-serif text-foreground">
                <Editable id="life-title">
                  새가족들에게 복음을 어떻게 전할 수 있을지 고민합니다.
                </Editable>
              </h2>
            </div>

            <div className="w-8 h-[1px] bg-gradient-to-r from-amber-400/50 to-transparent" />

            <div className="space-y-5 text-muted-foreground leading-[1.95] font-light text-sm md:text-base">
              <p>
                <Editable id="life-p1">
                  교회 청년부에서 5년간 새가족팀을 섬기면서 상처입은 이들,
                  교회를 떠난 이들, 정착하지 못하는 이들 등등 다양한
                  새가족(+가나안 성도)들을 만났습니다.
                </Editable>
              </p>
              <p>
                <Editable id="life-p2">
                  이 시간동안 제가 한 가지 깨달은 것은 새가족들에게 교회의
                  문턱이 꽤나 높다는 것입니다. 우리가 생각하는 것보다
                  교회(우리)는 새가족들에게 친절하지 않을지도 모릅니다.
                </Editable>
              </p>
              <p>
                <Editable id="life-p3">
                  저는 평범한 일반 성도에 불과하지만, 제 마음 속 깊은 곳에
                  기도제목이 있습니다. 한국 교회들이 새가족들의 영혼을 진심으로
                  환영해주기를, 새가족들이 예수님을 인격적으로 모셔드릴 수
                  있도록 성도들이 그들을 따뜻하게 안내해주기를 기도합니다. 이와
                  관련된 문제를 진단하고, 솔루션을 찾아가는 것이 제 인생의
                  숙제입니다.
                </Editable>
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* 4-2. CURRENT LIFE 2 */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-sky-50/25 to-background -z-10" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <FadeIn direction="right" className="space-y-7">
            <div className="space-y-2">
              <h2 className="text-3xl font-serif text-foreground">
                <Editable id="life2-title">
                  직장에서 그리스도인답게 살아가고 싶습니다.
                </Editable>
              </h2>
            </div>

            <div className="w-8 h-[1px] bg-gradient-to-r from-sky-400/40 to-transparent" />

            <div className="space-y-5 text-muted-foreground leading-[1.95] font-light text-sm md:text-base">
              <p>
                <Editable id="life2-p1">
                  "직장 영적 전쟁터이다."라는 말을 사회에 나와보니 뼈저리게
                  실감하게 됩니다.
                </Editable>
              </p>
              <p>
                <Editable id="life2-p2">
                  교회에서 수없이 리더역할을 맡아왔고, 대학생 시절
                  선교단체(JOY)에서 말씀 안에서 성장해왔다고 생각했지만,
                  직장에서 그리스도인으로 살아가는 일은 여전히 어렵기만 합니다.
                </Editable>
              </p>
              <p>
                <Editable id="life2-p3">
                  영적 침체, 게으름, 무관심 etc. 나도 모르는 사이에 영적
                  민감성은 둔해지고, 하나님 나라의 가치관이 종종 세상의 가치에
                  잡아먹히기도 합니다. 그럼에도 불구하고 매일 다시 일어나
                  예수님을 붙잡고 그리스도인답게 살아내가는 것이 일상의
                  소원입니다.
                </Editable>
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden border border-sky-200/30 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-t from-sky-900/8 to-transparent z-10 pointer-events-none" />
              <img
                src="/photo2.jpg"
                alt="두 번째 사진"
                className="w-full h-full object-cover opacity-92 hover:opacity-100 transition-opacity duration-700 sepia-[5%]"
              />
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* 5. LINKS & FOOTER */}
      <FooterSection />

      {/* 6. COMING SOON */}
      <Section className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center">
        {/* Soft pink background */}
        <div className="absolute inset-0 bg-gradient-to-b from-rose-50/60 via-pink-50/40 to-fuchsia-50/30 -z-10" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-pink-200/25 blur-[100px] -z-10 animate-[glowPulse_12s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-rose-200/20 blur-[80px] -z-10 animate-[glowPulse_9s_ease-in-out_infinite_2s]" />

        <FadeIn className="flex flex-col items-center text-center space-y-12 w-full max-w-xl mx-auto px-6">
          {/* Coming Soon header */}
          <div className="space-y-3">
            <p className="text-xs tracking-[0.5em] uppercase text-pink-400/70 font-light">
              — Coming Soon —
            </p>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-pink-300/40" />
              <span className="text-pink-300/50 text-sm">✦</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-pink-300/40" />
            </div>
          </div>

          {/* Three-column layout: image | flower | image */}
          <div className="flex items-center justify-center gap-6 w-full">
            {/* Left image slot */}
            <FlowerImageSlot id="left" />

            {/* Flower icon card */}
            <div className="flex flex-col items-center gap-5 shrink-0">
              <div
                className="w-44 h-44 md:w-56 md:h-56 flex items-center justify-center rounded-3xl text-pink-400 transition-all duration-500 hover:scale-105"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,240,246,0.65) 0%, rgba(252,231,243,0.45) 50%, rgba(255,240,246,0.60) 100%)",
                  border: "1px solid rgba(251,182,206,0.55)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  boxShadow:
                    "0 0 40px rgba(244,114,182,0.12), 0 8px 32px rgba(236,72,153,0.08), inset 0 1px 0 rgba(255,255,255,0.70), inset 0 -1px 0 rgba(251,182,206,0.20)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 0 60px rgba(244,114,182,0.22), 0 12px 40px rgba(236,72,153,0.14), inset 0 1px 0 rgba(255,255,255,0.80), inset 0 -1px 0 rgba(251,182,206,0.30)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 0 40px rgba(244,114,182,0.12), 0 8px 32px rgba(236,72,153,0.08), inset 0 1px 0 rgba(255,255,255,0.70), inset 0 -1px 0 rgba(251,182,206,0.20)";
                }}
              >
                <Flower2
                  className="w-20 h-20 md:w-24 md:h-24"
                  strokeWidth={1.0}
                />
              </div>
              <span className="text-xs font-medium tracking-[0.3em] uppercase text-pink-400/80">
                Flower
              </span>
            </div>

            {/* Right image slot */}
            <FlowerImageSlot id="right" />
          </div>
        </FadeIn>
      </Section>
    </div>
  );
}
