import { FadeIn } from "@/components/fade-in";
import { Section } from "@/components/layout/section";
import { BookOpen, Compass, Target, Instagram, Link2, Feather, Pencil } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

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
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (ref.current) {
      const saved = localStorage.getItem(`edit_${id}`);
      if (saved !== null) {
        ref.current.innerText = saved;
      }
    }
  }, [id]);

  const handleInput = () => {
    if (ref.current) {
      localStorage.setItem(`edit_${id}`, ref.current.innerText);
    }
  };

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement & HTMLHeadingElement & HTMLParagraphElement>}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onInput={handleInput}
      className={`outline-none cursor-text rounded transition-all duration-150
        hover:bg-primary/5 focus:bg-primary/8 focus:ring-1 focus:ring-primary/20 px-1 -mx-1
        ${className}`}
    >
      {children}
    </Tag>
  );
}

function Card3D({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-5, 5]);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 25 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 25 });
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
    setGlow(g => ({ ...g, opacity: 0 }));
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      className={`card-3d relative ${className}`}
    >
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none z-10 transition-opacity duration-300"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(180,130,80,0.10) 0%, transparent 65%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

function LinkInput({
  id,
  icon,
  label,
  placeholder,
  value,
  onChange,
}: {
  id: string;
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
        {icon}
        {label}
      </label>
      <input
        id={id}
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full text-sm px-3 py-2 rounded-lg border border-border bg-background text-foreground
          placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/30
          focus:border-primary/40 transition-all duration-150"
      />
    </div>
  );
}

function FooterSection() {
  const [instaUrl, setInstaUrl] = useState(() => localStorage.getItem("link_instagram") ?? "");
  const [webUrl, setWebUrl] = useState(() => localStorage.getItem("link_webpage") ?? "");
  const [blogUrl, setBlogUrl] = useState(() => localStorage.getItem("link_blog") ?? "");

  const save = (key: string, val: string) => localStorage.setItem(key, val);

  return (
    <Section className="pb-12 pt-24">
      <FadeIn className="space-y-10">
        <h2 className="text-2xl font-serif text-foreground text-center">Link</h2>

        <div className="max-w-sm mx-auto w-full bg-secondary/40 rounded-2xl border border-border/60 p-6 space-y-4">
          <p className="text-xs text-muted-foreground/70 font-medium tracking-wide uppercase mb-2">링크 설정</p>
          <LinkInput
            id="blog-input"
            icon={<BookOpen className="w-3.5 h-3.5" />}
            label="블로그 주소"
            placeholder="https://blog.naver.com/yourname"
            value={blogUrl}
            onChange={(v) => { setBlogUrl(v); save("link_blog", v); }}
          />
          <LinkInput
            id="insta-input"
            icon={<Instagram className="w-3.5 h-3.5" />}
            label="인스타그램 주소"
            placeholder="https://instagram.com/yourname"
            value={instaUrl}
            onChange={(v) => { setInstaUrl(v); save("link_instagram", v); }}
          />
          <LinkInput
            id="web-input"
            icon={<Link2 className="w-3.5 h-3.5" />}
            label="웹페이지 주소"
            placeholder="https://notion.so/yourpage"
            value={webUrl}
            onChange={(v) => { setWebUrl(v); save("link_webpage", v); }}
          />
        </div>

        <div className="pt-10 text-center border-t border-border/40">
          <p className="text-xs text-muted-foreground/60 tracking-wider">
            © {new Date().getFullYear()} <Editable id="footer-name" as="span">HONG GIL DONG</Editable>. ALL RIGHTS RESERVED.
          </p>
        </div>
      </FadeIn>
    </Section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 편집 안내 */}
      <div className="fixed top-3 right-4 z-50 text-xs text-muted-foreground/60 bg-background/80 backdrop-blur-sm border border-border/40 rounded-full px-3 py-1.5 shadow-sm select-none">
        ✏️ 텍스트를 클릭하면 직접 수정할 수 있어요 · 자동 저장됩니다
      </div>

      {/* 1. HERO SECTION */}
      <Section className="min-h-[90vh] pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-secondary/30 -z-10" />
        {/* Ambient orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary/5 blur-3xl -z-10 animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 rounded-full bg-amber-200/20 blur-3xl -z-10 animate-[pulse_11s_ease-in-out_infinite_1s]" />
        <div className="absolute top-1/2 right-1/3 w-40 h-40 rounded-full bg-stone-200/30 blur-2xl -z-10 animate-[pulse_9s_ease-in-out_infinite_2s]" />

        <FadeIn delay={0.1} direction="up" className="flex flex-col items-center text-center space-y-8">
          <div className="inline-flex items-center rounded-full px-4 py-1.5 bg-secondary/80 text-muted-foreground text-sm font-medium border border-border/50 shadow-sm mb-4">
            <Editable id="hero-badge">기독교인이자 직장인으로 살아가는 사람</Editable>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-foreground leading-[1.15] tracking-tight">
            <Editable id="hero-tagline">"믿음으로 살고, 일상으로 증명하는 사람"</Editable>
          </h1>

          <div className="h-12 w-[1px] bg-border my-6"></div>

          <div className="flex items-center gap-4 text-left w-full max-w-lg">
            <img
              src="/photo.jpg"
              alt="프로필"
              className="w-14 h-14 rounded-full object-cover border-2 border-border shadow-sm shrink-0"
            />
            <div className="space-y-1">
              <h2 className="text-2xl font-serif font-medium text-foreground">
                <Editable id="hero-name">홍길동</Editable>
              </h2>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                <Editable id="hero-bio">
                  하루하루를 성실하게 살아가며, 신앙과 일상을 연결하려는 평범한 직장인입니다.
                  요란하지 않게, 그러나 분명한 방향을 가지고 걸어갑니다.
                </Editable>
              </p>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* 2. SCRIPTURE SECTION */}
      <Section className="bg-secondary/40 border-y border-border/30">
        <FadeIn delay={0.2} className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-10">
          <Feather className="w-8 h-8 text-primary/40" strokeWidth={1} />

          <blockquote className="space-y-6">
            <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed text-balance">
              <Editable id="scripture-verse">"여호와는 나의 목자시니 내게 부족함이 없으리로다"</Editable>
            </p>
            <footer className="text-sm font-medium tracking-widest text-primary uppercase">
              <Editable id="scripture-ref">시편 23:1</Editable>
            </footer>
          </blockquote>

          <div className="w-16 h-[1px] bg-border mx-auto"></div>

          <p className="text-muted-foreground leading-loose">
            <Editable id="scripture-reflection">
              바쁜 일상과 치열한 경쟁 속에서도 이 말씀 하나가 저를 붙들어줍니다.
              모든 것이 그분의 손 안에 있다는 고요한 확신.
              그 믿음이 저의 하루를 더 단단하게 만들어줍니다.
            </Editable>
          </p>
        </FadeIn>
      </Section>

      {/* 3. VALUES / MISSION / PROJECTS */}
      <Section>
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl font-serif text-foreground mb-4">가치관 · 사명 · 프로젝트</h2>
          <p className="text-muted-foreground">
            <Editable id="values-subtitle">제가 지향하고 실천하고자 하는 삶의 방향입니다.</Editable>
          </p>
        </FadeIn>

        {/* 가치관 · 사명 — 2열 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto w-full mb-8">
          <FadeIn delay={0.1}>
            <Card3D className="h-full">
              <div className="bg-card p-8 rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-shadow duration-500 h-full flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-6 transition-all duration-300 hover:scale-110 hover:bg-primary/10">
                  <Compass className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif text-foreground mb-3">가치관</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  <strong className="text-foreground block mb-2 font-medium">
                    <Editable id="values-title">성실함, 진정성, 깊이 있는 관계</Editable>
                  </strong>
                  <Editable id="values-desc">
                    보이지 않는 곳에서도 책임을 다하고, 겉치레보다는 마음의 진심을 담아 사람을 대합니다.
                  </Editable>
                </p>
              </div>
            </Card3D>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Card3D className="h-full">
              <div className="bg-card p-8 rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-shadow duration-500 h-full flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-6 transition-all duration-300 hover:scale-110 hover:bg-primary/10">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif text-foreground mb-3">삶의 사명</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  <strong className="text-foreground block mb-2 font-medium">
                    <Editable id="mission-title">속한 자리에서 빛과 소금으로</Editable>
                  </strong>
                  <Editable id="mission-desc">
                    대단한 업적보다는 제가 머무는 가정, 직장, 공동체 안에서 선한 영향력을 흘려보내는 것입니다.
                  </Editable>
                </p>
              </div>
            </Card3D>
          </FadeIn>
        </div>

        {/* 구분선 */}
        <div className="flex items-center gap-4 my-4 max-w-2xl mx-auto w-full">
          <div className="flex-1 h-[1px] bg-border/50" />
          <span className="text-xs text-muted-foreground/50 tracking-widest uppercase">Projects</span>
          <div className="flex-1 h-[1px] bg-border/50" />
        </div>

        {/* 프로젝트 — 2열 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 max-w-2xl mx-auto w-full">
          <FadeIn delay={0.1}>
            <Card3D className="h-full">
              <div className="bg-card p-8 rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-shadow duration-500 h-full flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-6 transition-all duration-300 hover:scale-110 hover:bg-primary/10">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif text-foreground mb-3">프로젝트 1</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  <strong className="text-foreground block mb-2 font-medium">
                    <Editable id="project-title">신앙과 일상의 기록</Editable>
                  </strong>
                  <Editable id="project-desc">
                    직장 생활 속에서 경험하는 신앙적 고민과 깨달음을 글로 엮어내는 작업을 이어가고 있습니다.
                  </Editable>
                </p>
              </div>
            </Card3D>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Card3D className="h-full">
              <div className="bg-card p-8 rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-shadow duration-500 h-full flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-6 transition-all duration-300 hover:scale-110 hover:bg-primary/10">
                  <Pencil className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif text-foreground mb-3">프로젝트 2</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  <strong className="text-foreground block mb-2 font-medium">
                    <Editable id="project2-title">프로젝트 제목을 입력하세요</Editable>
                  </strong>
                  <Editable id="project2-desc">
                    이 프로젝트에 대한 간단한 설명을 적어주세요. 어떤 동기로 시작했는지, 무엇을 만들고 싶은지 담아보세요.
                  </Editable>
                </p>
              </div>
            </Card3D>
          </FadeIn>

        </div>
      </Section>

      {/* 4. CURRENT LIFE */}
      <Section className="bg-secondary/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <FadeIn direction="right">
            <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden shadow-lg border border-border bg-white">
              <img
                src="/photo.jpg"
                alt="일상의 기록"
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 grayscale-[20%] sepia-[10%]"
              />
            </div>
          </FadeIn>

          <FadeIn direction="left" className="space-y-6">
            <h2 className="text-3xl font-serif text-foreground">
              <Editable id="life-title">지금, 여기에서의 삶</Editable>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p><Editable id="life-p1">
                평일에는 평범한 직장인으로 제게 맡겨진 업무에 최선을 다합니다.
                치열한 회의와 끝없는 메일 속에서도 마음의 여유와 친절함을 잃지 않으려 노력합니다.
              </Editable></p>
              <p><Editable id="life-p2">
                주말이면 교회 공동체의 일원으로 돌아가 예배하고 교제하며 영적인 재충전의 시간을 갖습니다.
                서로의 삶을 나누는 시간이 제게는 가장 큰 기쁨입니다.
              </Editable></p>
              <p><Editable id="life-p3">
                퇴근 후의 고요한 저녁 시간. 따뜻한 차 한 잔을 곁에 두고 책을 읽거나 일기를 씁니다.
                세상의 속도에 휩쓸리지 않고, 나만의 보폭으로 걷기 위한 아주 작은 의식입니다.
              </Editable></p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* 4-2. CURRENT LIFE 2 */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <FadeIn direction="right" className="space-y-6">
            <h2 className="text-3xl font-serif text-foreground">
              <Editable id="life2-title">제목을 입력하세요</Editable>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p><Editable id="life2-p1">
                첫 번째 단락을 입력하세요.
              </Editable></p>
              <p><Editable id="life2-p2">
                두 번째 단락을 입력하세요.
              </Editable></p>
              <p><Editable id="life2-p3">
                세 번째 단락을 입력하세요.
              </Editable></p>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden shadow-lg border border-border bg-white">
              <img
                src="/photo2.jpg"
                alt="두 번째 사진"
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 grayscale-[20%] sepia-[10%]"
              />
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* 5. LINKS & FOOTER */}
      <FooterSection />
    </div>
  );
}
