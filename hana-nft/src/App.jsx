import { useState, useEffect, useRef } from "react";

const HANA = {
  primary: "#008C73",
  primaryLight: "#00B894",
  primaryDark: "#006B5A",
  accent: "#00D2A0",
  mint: "#E8F8F5",
  mintLight: "#F0FDFA",
  dark: "#1A2332",
  darkSoft: "#2D3748",
  gray: "#64748B",
  grayLight: "#94A3B8",
  grayBorder: "#E2E8F0",
  white: "#FFFFFF",
  bg: "#F8FFFE",
  gold: "#F0B90B",
  goldLight: "#FEF9E7",
};

/* ───── Reusable Components ───── */
import hanaLogo from "./assets/hana_logo.png";

const BrandLogo = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <img src={hanaLogo} alt="하나은행" style={{ height: 28, objectFit: "contain" }} />
    <span style={{
      fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
      fontSize: 16, color: HANA.dark,
    }}>
      하나은행
    </span>
  </div>
);

const Nav = ({ step }) => (
  <nav className="nav-bar" style={{
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    background: "rgba(255,255,255,0.55)",
    backdropFilter: "saturate(180%) blur(20px)", WebkitBackdropFilter: "saturate(180%) blur(20px)",
    borderBottom: "1px solid rgba(0,0,0,0.04)",
    padding: "12px 40px", display: "flex", alignItems: "center", justifyContent: "space-between",
  }}>
    <BrandLogo />
    {step > 0 && (
      <div className="nav-steps" style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {["정보입력", "AI분석", "결과확인"].map((label, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 26, height: 26, borderRadius: "50%", fontSize: 12, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Noto Sans KR', sans-serif",
              background: step >= i + 1 ? HANA.primary : "#E8E8ED",
              color: step >= i + 1 ? "#fff" : "#AEAEB2",
              transition: "all 0.4s ease",
            }}>{i + 1}</div>
            <span style={{
              fontSize: 13, fontWeight: step === i + 1 ? 700 : 400,
              color: step >= i + 1 ? HANA.dark : "#AEAEB2",
              fontFamily: "'Noto Sans KR', sans-serif",
              transition: "all 0.3s ease",
            }}>{label}</span>
            {i < 2 && <div style={{ width: 24, height: 1, background: "#E8E8ED" }} />}
          </div>
        ))}
      </div>
    )}
  </nav>
);

const Button = ({ children, onClick, variant = "primary", style = {}, disabled = false }) => {
  const [hovered, setHovered] = useState(false);
  const base = variant === "primary" ? {
    background: hovered && !disabled
      ? `linear-gradient(135deg, ${HANA.primaryDark}, ${HANA.primary})`
      : `linear-gradient(135deg, ${HANA.primary}, ${HANA.accent})`,
    color: "#fff", border: "none",
  } : {
    background: hovered ? HANA.mintLight : "transparent",
    color: HANA.primary,
    border: `1.5px solid ${HANA.primary}`,
  };
  return (
    <button
      onClick={onClick} disabled={disabled}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        ...base, padding: "14px 36px", borderRadius: 12, fontSize: 15, fontWeight: 700,
        fontFamily: "'Noto Sans KR', sans-serif", cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.3s ease", opacity: disabled ? 0.5 : 1,
        boxShadow: variant === "primary" && !disabled ? "0 4px 20px rgba(0,140,115,0.25)" : "none",
        ...style,
      }}
    >{children}</button>
  );
};

/* ───── Scroll-reveal hook ───── */
const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, isVisible];
};

/* ───── Step 0: Landing Page (Apple-style) ───── */
const Landing = ({ onStart }) => {
  const [heroVisible, setHeroVisible] = useState(false);
  const [featRef, featVis] = useScrollReveal(0.12);
  const [flowRef, flowVis] = useScrollReveal(0.12);
  const [esgRef, esgVis] = useScrollReveal(0.15);
  const [hoveredFeature, setHoveredFeature] = useState(-1);
  const [hoveredFlow, setHoveredFlow] = useState(-1);

  useEffect(() => { setTimeout(() => setHeroVisible(true), 200); }, []);

  const features = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect x="4" y="8" width="6" height="18" rx="2" fill={HANA.primary} opacity="0.3"/>
          <rect x="13" y="4" width="6" height="22" rx="2" fill={HANA.primary} opacity="0.6"/>
          <rect x="22" y="10" width="6" height="16" rx="2" fill={HANA.primary}/>
        </svg>
      ),
      title: "AI 역량 분석",
      desc: "학점, 프로젝트, 인턴 경험을\nAI가 다차원으로 분석합니다.",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect x="3" y="3" width="12" height="12" rx="3" stroke={HANA.primary} strokeWidth="2.5"/>
          <rect x="17" y="3" width="12" height="12" rx="3" stroke={HANA.primary} strokeWidth="2.5" opacity="0.6"/>
          <rect x="3" y="17" width="12" height="12" rx="3" stroke={HANA.primary} strokeWidth="2.5" opacity="0.6"/>
          <rect x="17" y="17" width="12" height="12" rx="3" stroke={HANA.primary} strokeWidth="2.5" opacity="0.3"/>
          <path d="M15 9h2M9 15v2M23 15v2M15 23h2" stroke={HANA.primary} strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "NFT 신용 증빙",
      desc: "블록체인 기반 디지털 증빙으로\n위변조 불가능한 신용 기록을 생성합니다.",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="12" stroke={HANA.primary} strokeWidth="2.5"/>
          <path d="M16 10v6l4 4" stroke={HANA.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="16" cy="16" r="3" fill={HANA.primary} opacity="0.3"/>
        </svg>
      ),
      title: "맞춤 금융 상품",
      desc: "Skill Finance Score 기반으로\n최적 대출 한도와 금리를 제안합니다.",
    },
  ];

  const flows = [
    { num: "01", title: "역량 데이터 입력", desc: "학점 · 프로젝트 · 인턴 경험" },
    { num: "02", title: "AI 분석 및 평가", desc: "성장 가능성 · 시장 수요 반영" },
    { num: "03", title: "점수 및 한도 산출", desc: "Skill Finance Score 생성" },
    { num: "04", title: "NFT 발행", desc: "블록체인 기반 증빙 저장" },
  ];

  return (
    <div style={{ background: "#FAFAFA", overflowX: "hidden" }}>
      {/* ── Hero Section ── */}
      <section className="hero-wrapper" style={{
        minHeight: "100svh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", position: "relative",
        overflow: "hidden", background: "#000",
      }}>
        {/* Subtle gradient orbs */}
        <div className="hero-orb" style={{
          position: "absolute", top: "10%", left: "15%", width: 500, height: 500,
          borderRadius: "50%", background: `radial-gradient(circle, ${HANA.primary}18, transparent 70%)`,
          filter: "blur(80px)", pointerEvents: "none",
        }} />
        <div className="hero-orb" style={{
          position: "absolute", bottom: "5%", right: "10%", width: 400, height: 400,
          borderRadius: "50%", background: `radial-gradient(circle, ${HANA.accent}12, transparent 70%)`,
          filter: "blur(60px)", pointerEvents: "none",
        }} />

        <div className="hero-section" style={{
          textAlign: "center", maxWidth: 900, padding: "0 32px", position: "relative", zIndex: 1,
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? "translateY(0)" : "translateY(40px)",
          transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <p className="hero-subtitle" style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontSize: 15, fontWeight: 500,
            color: HANA.accent, letterSpacing: "0.12em", marginBottom: 32,
            textTransform: "uppercase",
          }}>
            Skill-Based Credit Innovation
          </p>

          <h1 className="hero-title" style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 900,
            fontSize: "clamp(32px, 6.5vw, 76px)", lineHeight: 1.15,
            color: "#fff", margin: "0 0 28px", letterSpacing: "-0.02em",
          }}>
            당신의 역량이 곧
            <br />
            <span style={{
              background: `linear-gradient(135deg, ${HANA.accent}, ${HANA.primaryLight})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>신용</span>이 되는 시대
          </h1>

          <p className="hero-sub" style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontSize: "clamp(14px, 2vw, 20px)",
            lineHeight: 1.7, color: "rgba(255,255,255,0.55)", maxWidth: 520,
            margin: "0 auto 52px", fontWeight: 300,
          }}>
            학점, 프로젝트, 인턴 경험 등 역량 데이터를 AI가 분석하여<br />
            NFT 기반 디지털 신용 점수를 발급합니다.
          </p>

          <div className="hero-buttons" style={{ display: "flex", gap: 16, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
            <button
              onClick={onStart}
              style={{
                fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 600,
                fontSize: 17, padding: "18px 44px", borderRadius: 980,
                background: "#fff", color: "#000", border: "none",
                cursor: "pointer", transition: "all 0.3s ease",
                boxShadow: "0 0 0 0 rgba(255,255,255,0)",
              }}
              onMouseEnter={(e) => { e.target.style.transform = "scale(1.04)"; e.target.style.boxShadow = "0 8px 40px rgba(255,255,255,0.15)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 0 0 0 rgba(255,255,255,0)"; }}
            >
              체험하기
            </button>
            <button
              onClick={() => {
                document.getElementById("features-section")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 500,
                fontSize: 17, padding: "18px 44px", borderRadius: 980,
                background: "transparent", color: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.5)"; e.target.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.2)"; e.target.style.color = "rgba(255,255,255,0.8)"; }}
            >
              더 알아보기
            </button>
          </div>
        </div>

      </section>

      {/* ── Features Section ── */}
      <section
        id="features-section"
        ref={featRef}
        className="features-section"
        style={{ padding: "140px 40px 120px", background: "#FAFAFA" }}
      >
        <div style={{
          maxWidth: 1100, margin: "0 auto",
          opacity: featVis ? 1 : 0,
          transform: featVis ? "translateY(0)" : "translateY(50px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <p style={{
            textAlign: "center", fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 14, fontWeight: 600, color: HANA.primary,
            letterSpacing: "0.08em", marginBottom: 16, textTransform: "uppercase",
          }}>Core Features</p>
          <h2 style={{
            textAlign: "center", fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", color: "#1D1D1F",
            marginBottom: 16, letterSpacing: "-0.02em", lineHeight: 1.2,
          }}>능력 중심의 새로운<br />신용평가 패러다임</h2>
          <p style={{
            textAlign: "center", fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 17, color: "#86868B", marginBottom: 72, lineHeight: 1.6,
          }}>자산이 아닌 당신의 역량이 금융의 기준이 됩니다.</p>

          <div className="features-grid" style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20,
          }}>
            {features.map((f, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(-1)}
                className="features-card"
                style={{
                  background: "#fff", borderRadius: 24, padding: "48px 36px",
                  border: "1px solid rgba(0,0,0,0.06)",
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  transform: hoveredFeature === i ? "translateY(-6px)" : "translateY(0)",
                  boxShadow: hoveredFeature === i
                    ? "0 20px 60px rgba(0,0,0,0.08)"
                    : "0 2px 12px rgba(0,0,0,0.03)",
                  cursor: "default",
                  opacity: featVis ? 1 : 0,
                  transitionDelay: `${i * 0.12}s`,
                }}
              >
                <div style={{ marginBottom: 28 }}>{f.icon}</div>
                <h3 style={{
                  fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
                  fontSize: 22, color: "#1D1D1F", margin: "0 0 14px",
                  letterSpacing: "-0.01em",
                }}>{f.title}</h3>
                <p style={{
                  fontFamily: "'Noto Sans KR', sans-serif", fontSize: 15,
                  color: "#86868B", lineHeight: 1.7, margin: 0, whiteSpace: "pre-line",
                }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Flow Section ── */}
      <section
        ref={flowRef}
        className="flow-section"
        style={{
          padding: "120px 40px 140px",
          background: "#fff",
        }}
      >
        <div style={{
          maxWidth: 1000, margin: "0 auto",
          opacity: flowVis ? 1 : 0,
          transform: flowVis ? "translateY(0)" : "translateY(50px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <p style={{
            textAlign: "center", fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 14, fontWeight: 600, color: HANA.primary,
            letterSpacing: "0.08em", marginBottom: 16, textTransform: "uppercase",
          }}>How It Works</p>
          <h2 className="flow-title" style={{
            textAlign: "center", fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", color: "#1D1D1F",
            marginBottom: 80, letterSpacing: "-0.02em", lineHeight: 1.2,
          }}>4단계로 완성되는<br />나만의 신용 증빙</h2>

          <div className="flow-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, position: "relative" }}>
            {/* Connecting line */}
            <div className="flow-line" style={{
              position: "absolute", top: 36, left: "12.5%", right: "12.5%",
              height: 1, background: `linear-gradient(90deg, transparent, ${HANA.primary}30, ${HANA.primary}30, transparent)`,
            }} />

            {flows.map((item, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredFlow(i)}
                onMouseLeave={() => setHoveredFlow(-1)}
                style={{
                  textAlign: "center", position: "relative", padding: "0 16px",
                  opacity: flowVis ? 1 : 0,
                  transform: flowVis ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1)`,
                  transitionDelay: `${i * 0.15}s`,
                }}
              >
                <div style={{
                  width: 72, height: 72, borderRadius: "50%", margin: "0 auto 28px",
                  background: hoveredFlow === i ? HANA.primary : "#F5F5F7",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  position: "relative", zIndex: 1,
                }}>
                  <span style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800,
                    fontSize: 22, color: hoveredFlow === i ? "#fff" : "#1D1D1F",
                    transition: "color 0.3s ease",
                  }}>{item.num}</span>
                </div>
                <h3 style={{
                  fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
                  fontSize: 17, color: "#1D1D1F", margin: "0 0 8px",
                }}>{item.title}</h3>
                <p style={{
                  fontFamily: "'Noto Sans KR', sans-serif", fontSize: 14,
                  color: "#86868B", lineHeight: 1.5,
                }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ESG / CTA Section ── */}
      <section
        ref={esgRef}
        className="esg-section"
        style={{
          padding: "140px 40px 160px",
          background: "#000", position: "relative", overflow: "hidden",
        }}
      >
        {/* Gradient accent */}
        <div className="hero-orb" style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)", width: 600, height: 600,
          borderRadius: "50%", background: `radial-gradient(circle, ${HANA.primary}15, transparent 70%)`,
          filter: "blur(100px)", pointerEvents: "none",
        }} />

        <div style={{
          maxWidth: 680, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1,
          opacity: esgVis ? 1 : 0,
          transform: esgVis ? "translateY(0)" : "translateY(40px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "8px 20px", borderRadius: 980,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            marginBottom: 36,
          }}>
            <span style={{ fontSize: 14 }}>🌱</span>
            <span style={{
              fontFamily: "'Noto Sans KR', sans-serif", fontSize: 13,
              fontWeight: 600, color: HANA.accent, letterSpacing: "0.05em",
            }}>ESG</span>
          </div>

          <h2 style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800,
            fontSize: "clamp(28px, 4vw, 44px)", color: "#fff",
            marginBottom: 20, letterSpacing: "-0.02em", lineHeight: 1.25,
          }}>금융 포용성과<br />투명성의 새 기준</h2>
          <p style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontSize: 17,
            color: "rgba(255,255,255,0.5)", lineHeight: 1.8,
            margin: "0 auto 56px", fontWeight: 300,
          }}>
            금융 소외 청년층의 접근성을 확대하고,<br />
            AI 평가 근거 제공 및 블록체인 기반 검증으로<br />
            평가 투명성을 강화합니다.
          </p>
          <button
            onClick={onStart}
            style={{
              fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 600,
              fontSize: 17, padding: "18px 48px", borderRadius: 980,
              background: "#fff", color: "#000", border: "none",
              cursor: "pointer", transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => { e.target.style.transform = "scale(1.04)"; e.target.style.boxShadow = "0 8px 40px rgba(255,255,255,0.15)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "none"; }}
          >
            지금 체험하기
          </button>
        </div>
      </section>

    </div>
  );
};

/* ───── Step 1: Form ───── */
const FormStep = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: "김하나", university: "한국대학교", major: "컴퓨터공학", gpa: "3.8",
    gpaScale: "4.5", internMonths: "6", projectCount: "4",
    certCount: "3", activities: "공모전 수상 2회, 학생회 활동",
    githubUrl: "https://github.com/kimhana",
    portfolioFile: null, portfolioFileName: "김하나_포트폴리오.pdf",
    githubActive: "활발", portfolio: "있음 (상세)",
  });
  const [visible, setVisible] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const F = "'Noto Sans KR', sans-serif";

  const inputStyle = {
    width: "100%", padding: "14px 16px", borderRadius: 12, fontSize: 16,
    border: `1.5px solid ${HANA.grayBorder}`, fontFamily: F,
    outline: "none", transition: "border-color 0.2s", background: "#fff",
    boxSizing: "border-box", color: "#1D1D1F",
    WebkitAppearance: "none", WebkitTextFillColor: "#1D1D1F", opacity: 1,
  };

  const labelStyle = {
    display: "block", fontSize: 13, fontWeight: 600, color: HANA.dark,
    fontFamily: F, marginBottom: 6,
  };

  const selectStyle = { ...inputStyle, cursor: "pointer", appearance: "none" };

  const sectionHeader = (num, title) => (
    <div style={{
      fontSize: 13, fontWeight: 700, color: HANA.primary,
      fontFamily: F, marginBottom: 18,
      display: "flex", alignItems: "center", gap: 10,
    }}>
      <div style={{
        width: 24, height: 24, borderRadius: 8, background: HANA.mint,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 12, fontWeight: 700, color: HANA.primary,
      }}>{num}</div>
      {title}
    </div>
  );

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0] || e.target?.files?.[0];
    if (file) {
      setForm(prev => ({
        ...prev,
        portfolioFile: file,
        portfolioFileName: file.name,
        portfolio: "있음 (상세)",
      }));
    }
  };

  const removeFile = () => {
    setForm(prev => ({
      ...prev,
      portfolioFile: null,
      portfolioFileName: "",
      portfolio: "없음",
    }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const isValid = form.name && form.university && form.gpa;

  return (
    <div style={{
      minHeight: "100vh", paddingTop: 100, background: "#F5F5F7",
      display: "flex", justifyContent: "center",
    }}>
      <div className="form-container" style={{
        width: "100%", maxWidth: 640, padding: "0 24px 80px",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <h2 style={{
            fontFamily: F, fontWeight: 800,
            fontSize: 28, color: "#1D1D1F", margin: "0 0 10px",
          }}>역량 정보 입력</h2>
          <p style={{
            fontFamily: F, fontSize: 14, color: "#86868B",
          }}>AI 신용보완 점수 산출을 위한 기본 정보를 입력해 주세요.</p>
        </div>

        <div className="form-card" style={{
          background: "#fff", borderRadius: 20, padding: "40px 36px",
          border: "1px solid rgba(0,0,0,0.06)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
        }}>
          {/* ── Section 1: 기본 정보 ── */}
          <div style={{ marginBottom: 36 }}>
            {sectionHeader("1", "기본 정보")}
            <div className="form-grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <label style={labelStyle}>이름 *</label>
                <input style={inputStyle} value={form.name} onChange={set("name")} placeholder="홍길동" />
              </div>
              <div>
                <label style={labelStyle}>대학교 *</label>
                <input style={inputStyle} value={form.university} onChange={set("university")} placeholder="한국대학교" />
              </div>
              <div>
                <label style={labelStyle}>전공</label>
                <input style={inputStyle} value={form.major} onChange={set("major")} placeholder="컴퓨터공학" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 8 }}>
                <div>
                  <label style={labelStyle}>학점 *</label>
                  <input style={inputStyle} value={form.gpa} onChange={set("gpa")} placeholder="3.8" type="number" step="0.1" />
                </div>
                <div>
                  <label style={labelStyle}>만점</label>
                  <select style={selectStyle} value={form.gpaScale} onChange={set("gpaScale")}>
                    <option>4.5</option><option>4.3</option><option>4.0</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* ── Section 2: 역량 경험 ── */}
          <div style={{ marginBottom: 36 }}>
            {sectionHeader("2", "역량 경험")}
            <div className="form-grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <label style={labelStyle}>인턴 경험 (개월)</label>
                <input style={inputStyle} value={form.internMonths} onChange={set("internMonths")} placeholder="6" type="number" />
              </div>
              <div>
                <label style={labelStyle}>프로젝트 수</label>
                <input style={inputStyle} value={form.projectCount} onChange={set("projectCount")} placeholder="3" type="number" />
              </div>
              <div>
                <label style={labelStyle}>자격증 수</label>
                <input style={inputStyle} value={form.certCount} onChange={set("certCount")} placeholder="2" type="number" />
              </div>
              <div>
                <label style={labelStyle}>공모전 / 대외활동</label>
                <input style={inputStyle} value={form.activities} onChange={set("activities")} placeholder="공모전 수상 2회, 학생회" />
              </div>
            </div>
          </div>

          {/* ── Section 3: 증빙자료 ── */}
          <div style={{ marginBottom: 36 }}>
            {sectionHeader("3", "증빙자료")}

            {/* GitHub URL */}
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>GitHub 프로필 링크</label>
              <div style={{ position: "relative" }}>
                <div style={{
                  position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                  display: "flex", alignItems: "center", pointerEvents: "none",
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0112 6.8c.85.004 1.7.114 2.5.34 1.9-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.59.67.5A10.013 10.013 0 0022 12c0-5.523-4.477-10-10-10z"
                      fill="#86868B"/>
                  </svg>
                </div>
                <input
                  style={{ ...inputStyle, paddingLeft: 40 }}
                  value={form.githubUrl}
                  onChange={set("githubUrl")}
                  placeholder="https://github.com/username"
                  type="url"
                />
              </div>
            </div>

            {/* Portfolio File Upload */}
            <div>
              <label style={labelStyle}>포트폴리오</label>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.pptx,.ppt,.doc,.docx,.zip"
                style={{ display: "none" }}
                onChange={handleFileDrop}
              />
              {form.portfolioFileName ? (
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "14px 16px", borderRadius: 12,
                  border: "1.5px solid #E8E8ED", background: "#F9FAFB",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <rect x="3" y="2" width="14" height="16" rx="2" stroke="#86868B" strokeWidth="1.5"/>
                      <path d="M7 7h6M7 10h6M7 13h4" stroke="#86868B" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                    <span style={{ fontFamily: F, fontSize: 14, color: "#1D1D1F", fontWeight: 500 }}>
                      {form.portfolioFileName}
                    </span>
                  </div>
                  <button
                    onClick={removeFile}
                    style={{
                      background: "none", border: "none", cursor: "pointer",
                      padding: 4, display: "flex", alignItems: "center",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M5 5l8 8M13 5l-8 8" stroke="#86868B" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleFileDrop}
                  style={{
                    padding: "28px 20px", borderRadius: 12, textAlign: "center",
                    border: `1.5px dashed ${dragOver ? "#1D1D1F" : "#D1D1D6"}`,
                    background: dragOver ? "#F5F5F7" : "#FAFAFA",
                    cursor: "pointer", transition: "all 0.2s ease",
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style={{ marginBottom: 8, opacity: 0.35 }}>
                    <path d="M14 4v16M8 10l6-6 6 6" stroke="#1D1D1F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M4 20v2a2 2 0 002 2h16a2 2 0 002-2v-2" stroke="#1D1D1F" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <p style={{ fontFamily: F, fontSize: 13, color: "#86868B", margin: 0 }}>
                    클릭하여 파일 선택 또는 드래그 앤 드롭
                  </p>
                  <p style={{ fontFamily: F, fontSize: 11, color: "#AEAEB2", margin: "4px 0 0" }}>
                    PDF, PPTX, DOCX, ZIP (최대 10MB)
                  </p>
                </div>
              )}
            </div>
          </div>

          <div style={{ borderTop: "1px solid #F0F0F0", paddingTop: 28, textAlign: "center" }}>
            <Button onClick={() => onSubmit(form)} disabled={!isValid} style={{ width: "100%", padding: "16px" }}>
              AI 역량 분석 시작하기
            </Button>
            <p style={{
              marginTop: 12, fontSize: 11, color: "#AEAEB2",
              fontFamily: F,
            }}>입력된 정보는 체험 목적으로만 사용되며 별도 저장되지 않습니다.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ───── Step 2: Loading / Analysis ───── */
const AnalysisLoading = ({ formData, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [activeItem, setActiveItem] = useState(-1);
  const [visible, setVisible] = useState(false);

  const items = [
    { label: "학업 성취도 분석", icon: "📚" },
    { label: "프로젝트 경험 평가", icon: "💡" },
    { label: "인턴 및 실무 역량 분석", icon: "💼" },
    { label: "자격증·교육 이력 검증", icon: "📜" },
    { label: "GitHub·포트폴리오 평가", icon: "🔍" },
    { label: "시장 수요 및 취업 가능성 반영", icon: "📈" },
    { label: "Skill Finance Score 산출", icon: "⚡" },
    { label: "NFT 신용 증빙 생성 중", icon: "🔗" },
  ];

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    const totalDuration = 6000;
    const interval = 50;
    let elapsed = 0;
    const timer = setInterval(() => {
      elapsed += interval;
      const p = Math.min(100, (elapsed / totalDuration) * 100);
      setProgress(p);
      const idx = Math.floor((p / 100) * items.length);
      setActiveItem(Math.min(idx, items.length - 1));
      if (elapsed >= totalDuration) {
        clearInterval(timer);
        setTimeout(onComplete, 800);
      }
    }, interval);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", paddingTop: 100, background: HANA.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div className="loading-container" style={{
        maxWidth: 560, width: "100%", padding: "0 24px",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          {/* Apple Breathe-style animation */}
          <div style={{
            width: 120, height: 120, margin: "0 auto 28px",
            position: "relative",
            animation: "breatheRotate 4s cubic-bezier(0.5, 0, 0.5, 1) infinite alternate",
          }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{
                position: "absolute", top: "50%", left: "50%",
                width: 0, height: 0,
                transform: `rotate(${i * 60}deg)`,
              }}>
                <div style={{
                  width: 56, height: 56,
                  marginTop: -28, marginLeft: -28,
                  borderRadius: "50%",
                  background: [
                    "rgba(90, 200, 250, 0.55)",
                    "rgba(60, 160, 240, 0.50)",
                    "rgba(100, 180, 255, 0.48)",
                    "rgba(70, 170, 245, 0.52)",
                    "rgba(80, 190, 250, 0.46)",
                    "rgba(110, 200, 255, 0.50)",
                  ][i],
                  animation: "breathePetal 4s cubic-bezier(0.5, 0, 0.5, 1) infinite alternate",
                }} />
              </div>
            ))}
            {/* Center glow */}
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              width: 20, height: 20, marginTop: -10, marginLeft: -10,
              borderRadius: "50%",
              background: "rgba(90, 190, 255, 0.6)",
              filter: "blur(6px)",
              animation: "breatheCore 4s cubic-bezier(0.5, 0, 0.5, 1) infinite alternate",
            }} />
          </div>
          <h2 style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800,
            fontSize: 26, color: HANA.dark, margin: "0 0 10px",
          }}>AI가 역량을 분석하고 있습니다</h2>
          <p style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontSize: 14, color: HANA.gray,
          }}>{formData.name}님의 데이터를 바탕으로 Skill Finance Score를 산출합니다.</p>
        </div>

        {/* Progress Bar */}
        <div className="loading-card" style={{
          background: "#fff", borderRadius: 20, padding: "32px 28px",
          border: `1px solid ${HANA.grayBorder}`,
          boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
        }}>
          <div style={{
            display: "flex", justifyContent: "space-between", marginBottom: 12,
          }}>
            <span style={{
              fontFamily: "'Noto Sans KR', sans-serif", fontSize: 13,
              fontWeight: 600, color: HANA.dark,
            }}>분석 진행률</span>
            <span style={{
              fontFamily: "'Noto Sans KR', sans-serif", fontSize: 13,
              fontWeight: 700, color: HANA.primary,
            }}>{Math.round(progress)}%</span>
          </div>
          <div style={{
            height: 8, borderRadius: 100, background: HANA.mint, overflow: "hidden", marginBottom: 32,
          }}>
            <div style={{
              height: "100%", borderRadius: 100,
              background: `linear-gradient(90deg, ${HANA.primary}, ${HANA.accent})`,
              width: `${progress}%`, transition: "width 0.1s linear",
            }} />
          </div>

          {/* Analysis Items */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {items.map((item, i) => {
              const done = i < activeItem;
              const active = i === activeItem;
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 14, padding: "10px 14px",
                  borderRadius: 12,
                  background: active ? HANA.mintLight : done ? "#fff" : "#FAFAFA",
                  border: active ? `1.5px solid ${HANA.primary}30` : "1.5px solid transparent",
                  opacity: i <= activeItem ? 1 : 0.35,
                  transform: i <= activeItem ? "translateX(0)" : "translateX(10px)",
                  transition: "all 0.4s ease",
                }}>
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  <span style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontSize: 14,
                    fontWeight: active ? 600 : 400,
                    color: active ? HANA.dark : done ? HANA.gray : HANA.grayLight,
                  }}>{item.label}</span>
                  <span style={{ marginLeft: "auto", fontSize: 14 }}>
                    {done ? "✅" : active ? (
                      <span style={{
                        display: "inline-block", width: 16, height: 16, borderRadius: "50%",
                        border: `2.5px solid ${HANA.primary}`, borderTopColor: "transparent",
                        animation: "spin 0.8s linear infinite",
                      }} />
                    ) : ""}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes breatheRotate {
          0% { transform: rotate(0deg) scale(0.4); }
          100% { transform: rotate(180deg) scale(1); }
        }
        @keyframes breathePetal {
          0% { transform: translateX(0px); opacity: 0.7; }
          100% { transform: translateX(22px); opacity: 1; }
        }
        @keyframes breatheCore {
          0% { transform: scale(0.6); opacity: 0.4; }
          100% { transform: scale(1.4); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

/* ───── Step 3: Result — Premium Financial Certificate ───── */
const Result = ({ formData, onReset }) => {
  const [visible, setVisible] = useState(false);
  const [scoreAnim, setScoreAnim] = useState(0);
  const [barAnim, setBarAnim] = useState(false);

  // Score calculation
  const gpa = parseFloat(formData.gpa) || 3.0;
  const scaleVal = parseFloat(formData.gpaScale) || 4.5;
  const gpaScore = (gpa / scaleVal) * 30;
  const internScore = Math.min((parseInt(formData.internMonths) || 0) * 2.5, 20);
  const projectScore = Math.min((parseInt(formData.projectCount) || 0) * 4, 20);
  const certScore = Math.min((parseInt(formData.certCount) || 0) * 3, 12);
  const githubMap = { "매우 활발": 10, "활발": 8, "보통": 5, "적음": 2, "없음": 0 };
  const githubScore = githubMap[formData.githubActive] || 5;
  const portfolioMap = { "있음 (상세)": 8, "있음 (간단)": 4, "없음": 0 };
  const portfolioScore = portfolioMap[formData.portfolio] || 0;

  const rawScore = gpaScore + internScore + projectScore + certScore + githubScore + portfolioScore;
  const finalScore = Math.min(Math.round(rawScore + 15), 100);
  const grade = finalScore >= 85 ? "S" : finalScore >= 70 ? "A" : finalScore >= 55 ? "B" : finalScore >= 40 ? "C" : "D";
  const gradeLabel = { S: "최우수", A: "우수", B: "양호", C: "보통", D: "개선 필요" };
  const maxLoan = finalScore >= 85 ? 3000 : finalScore >= 70 ? 2000 : finalScore >= 55 ? 1000 : finalScore >= 40 ? 500 : 300;
  const interestRate = finalScore >= 85 ? "3.2" : finalScore >= 70 ? "4.1" : finalScore >= 55 ? "5.5" : finalScore >= 40 ? "6.8" : "8.0";

  const certId = `HB-${Date.now().toString(36).toUpperCase().slice(-6)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const hashVal = `0x${Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`;
  const issueDate = new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });

  // AI 평가 요약 생성
  const summaryParts = [];
  if (gpa / scaleVal >= 0.85) summaryParts.push("우수한 학업 성취도");
  else if (gpa / scaleVal >= 0.7) summaryParts.push("양호한 학업 성취도");
  if ((parseInt(formData.internMonths) || 0) >= 6) summaryParts.push("충분한 실무 경험");
  if ((parseInt(formData.projectCount) || 0) >= 3) summaryParts.push("다수의 프로젝트 수행 이력");
  if (formData.githubActive === "활발" || formData.githubActive === "매우 활발") summaryParts.push("활발한 개발 활동");
  if (formData.portfolio === "있음 (상세)") summaryParts.push("체계적인 포트폴리오");
  const aiSummary = summaryParts.length > 0
    ? `${formData.name}님은 ${summaryParts.join(", ")}을 보유하고 있어 높은 성장 가능성이 예측됩니다.`
    : `${formData.name}님의 역량 데이터를 종합 분석한 결과, 향후 성장 가능성이 기대됩니다.`;

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    setTimeout(() => setBarAnim(true), 600);
    let s = 0;
    const timer = setInterval(() => {
      s += 1;
      if (s >= finalScore) { s = finalScore; clearInterval(timer); }
      setScoreAnim(s);
    }, 15);
    return () => clearInterval(timer);
  }, []);

  const breakdowns = [
    { label: "학업 성취도", score: Math.round(gpaScore), max: 30 },
    { label: "인턴 경험", score: Math.round(internScore), max: 20 },
    { label: "프로젝트", score: Math.round(projectScore), max: 20 },
    { label: "자격증", score: Math.round(certScore), max: 12 },
    { label: "GitHub 활동", score: Math.round(githubScore), max: 10 },
    { label: "포트폴리오", score: Math.round(portfolioScore), max: 8 },
  ];

  const F = "'Noto Sans KR', sans-serif";

  return (
    <div style={{
      minHeight: "100vh", paddingTop: 100, paddingBottom: 100,
      background: "#F5F5F7",
    }}>
      <div className="cert-outer" style={{
        maxWidth: 680, margin: "0 auto", padding: "0 24px",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>

        {/* ── Certificate Header ── */}
        <div className="cert-header" style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{
            fontFamily: F, fontSize: 14, fontWeight: 600, color: HANA.primary,
            letterSpacing: "0.08em", marginBottom: 12, textTransform: "uppercase",
          }}>Skill Finance Certificate</p>
          <h1 className="cert-header-title" style={{
            fontFamily: F, fontWeight: 800, fontSize: 32, color: "#1D1D1F",
            margin: "0 0 8px", letterSpacing: "-0.02em",
          }}>역량 기반 신용평가 증서</h1>
          <p style={{
            fontFamily: F, fontSize: 15, color: "#86868B",
          }}>{formData.name}님의 AI 역량 분석 결과</p>
        </div>

        {/* ── Main Certificate Card ── */}
        <div className="cert-card" style={{
          background: "#fff", borderRadius: 24, padding: "52px 48px 44px",
          border: "1px solid rgba(0,0,0,0.06)",
          boxShadow: "0 4px 32px rgba(0,0,0,0.04)",
          marginBottom: 20,
        }}>
          {/* Issuer line */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginBottom: 40, paddingBottom: 24,
            borderBottom: "1px solid #F0F0F0",
          }}>
            <span style={{ fontFamily: F, fontWeight: 900, fontSize: 16, color: "#1D1D1F", letterSpacing: "-0.03em" }}>
              SKILL
              <span style={{ fontWeight: 300, opacity: 0.3, margin: "0 5px" }}>|</span>
              <span style={{ fontWeight: 500, fontSize: 12, color: HANA.primary }}>우리는 하나</span>
            </span>
            <span style={{ fontFamily: F, fontSize: 13, color: "#86868B" }}>{issueDate} 발행</span>
          </div>

          {/* Holder info */}
          <div style={{ marginBottom: 44 }}>
            <div className="cert-holder-info" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", textAlign: "center" }}>
              {[
                { label: "성명", value: formData.name },
                { label: "소속", value: formData.university },
                { label: "전공", value: formData.major || "—" },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ fontFamily: F, fontSize: 12, color: HANA.primary, marginBottom: 4, fontWeight: 600 }}>{item.label}</div>
                  <div style={{ fontFamily: F, fontSize: 15, color: "#1D1D1F", fontWeight: 600 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Score Display ── */}
          <div style={{
            textAlign: "center", padding: "44px 0",
            borderTop: "1px solid #F0F0F0", borderBottom: "1px solid #F0F0F0",
            marginBottom: 40,
          }}>
            <div style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: "#86868B", letterSpacing: "0.1em", marginBottom: 16, textTransform: "uppercase" }}>
              Skill Finance Score
            </div>
            <div className="cert-score" style={{
              fontFamily: F, fontWeight: 900, fontSize: "clamp(48px, 12vw, 84px)", color: "#1D1D1F",
              lineHeight: 1, letterSpacing: "-0.04em", marginBottom: 12,
            }}>
              {scoreAnim}
            </div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 16px", borderRadius: 980,
              background: finalScore >= 70 ? "#F0FAF7" : finalScore >= 40 ? "#FFFBF0" : "#FFF5F5",
            }}>
              <span style={{
                fontFamily: F, fontWeight: 700, fontSize: 15,
                color: finalScore >= 70 ? HANA.primary : finalScore >= 40 ? "#E67E22" : "#E74C3C",
              }}>
                등급 {grade}
              </span>
              <span style={{ fontFamily: F, fontSize: 13, color: "#86868B" }}>
                · {gradeLabel[grade]}
              </span>
            </div>
          </div>

          {/* ── Financial Summary ── */}
          <div className="cert-financial" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0,
            marginBottom: 40,
          }}>
            <div style={{ padding: "20px 0", borderRight: "1px solid #F0F0F0", textAlign: "center" }}>
              <div style={{ fontFamily: F, fontSize: 12, color: "#86868B", marginBottom: 8, fontWeight: 500 }}>예상 대출 한도</div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 28, color: "#1D1D1F", letterSpacing: "-0.02em" }}>
                {maxLoan}<span style={{ fontSize: 16, fontWeight: 500, color: "#86868B" }}>만원</span>
              </div>
            </div>
            <div style={{ padding: "20px 0", textAlign: "center" }}>
              <div style={{ fontFamily: F, fontSize: 12, color: "#86868B", marginBottom: 8, fontWeight: 500 }}>예상 금리</div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 28, color: "#1D1D1F", letterSpacing: "-0.02em" }}>
                {interestRate}<span style={{ fontSize: 16, fontWeight: 500, color: "#86868B" }}>%</span>
              </div>
            </div>
          </div>

          {/* ── AI Summary ── */}
          <div style={{
            padding: "24px 28px", borderRadius: 16, background: "#F9FAFB",
            marginBottom: 40,
          }}>
            <div style={{
              fontFamily: F, fontSize: 12, fontWeight: 600, color: HANA.primary,
              marginBottom: 10, letterSpacing: "0.04em",
            }}>AI 종합 평가</div>
            <p style={{
              fontFamily: F, fontSize: 15, color: "#3D3D3D", lineHeight: 1.7,
              margin: 0,
            }}>{aiSummary}</p>
          </div>

          {/* ── Score Breakdown ── */}
          <div style={{ marginBottom: 40 }}>
            <div style={{
              fontFamily: F, fontSize: 13, fontWeight: 600, color: "#1D1D1F",
              marginBottom: 20,
            }}>역량 평가 상세</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {breakdowns.map((b, i) => (
                <div key={i}>
                  <div style={{
                    display: "flex", justifyContent: "space-between", marginBottom: 8,
                  }}>
                    <span style={{ fontFamily: F, fontSize: 14, color: "#3D3D3D", fontWeight: 500 }}>{b.label}</span>
                    <span style={{ fontFamily: F, fontSize: 13, color: "#86868B", fontWeight: 600 }}>
                      {b.score}<span style={{ fontWeight: 400 }}> / {b.max}</span>
                    </span>
                  </div>
                  <div style={{
                    height: 4, borderRadius: 2, background: "#F0F0F0", overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%", borderRadius: 2,
                      background: HANA.primary,
                      width: barAnim ? `${(b.score / b.max) * 100}%` : "0%",
                      transition: `width 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s`,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Verification Layer ── */}
          <div style={{
            padding: "20px 0 0", borderTop: "1px solid #F0F0F0",
          }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8, marginBottom: 14,
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1L10 5.5L15 6.2L11.5 9.5L12.4 14.5L8 12.1L3.6 14.5L4.5 9.5L1 6.2L6 5.5L8 1Z" fill={HANA.primary} opacity="0.15"/>
                <path d="M8 1L10 5.5L15 6.2L11.5 9.5L12.4 14.5L8 12.1L3.6 14.5L4.5 9.5L1 6.2L6 5.5L8 1Z" stroke={HANA.primary} strokeWidth="1.2" strokeLinejoin="round"/>
              </svg>
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: "#86868B" }}>
                블록체인 인증 정보
              </span>
            </div>
            <div className="cert-verify-grid" style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 24px",
              fontFamily: F, fontSize: 12, color: "#AEAEB2",
            }}>
              <div>
                <span style={{ color: "#C7C7CC" }}>증서 번호 </span>
                <span style={{ color: "#86868B", fontWeight: 500 }}>{certId}</span>
              </div>
              <div>
                <span style={{ color: "#C7C7CC" }}>발행일 </span>
                <span style={{ color: "#86868B", fontWeight: 500 }}>{issueDate}</span>
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <span style={{ color: "#C7C7CC" }}>검증 해시 </span>
                <span style={{ color: "#86868B", fontWeight: 500, fontFamily: "monospace", fontSize: 11 }}>{hashVal}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Recommended Products ── */}
        <div className="cert-products" style={{
          background: "#fff", borderRadius: 24, padding: "40px 48px",
          border: "1px solid rgba(0,0,0,0.06)",
          boxShadow: "0 4px 32px rgba(0,0,0,0.04)",
          marginBottom: 20,
        }}>
          <div style={{
            fontFamily: F, fontSize: 13, fontWeight: 600, color: "#1D1D1F",
            marginBottom: 24,
          }}>맞춤 금융 상품</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              {
                name: "청년도약 신용대출",
                desc: `최대 ${maxLoan}만원 · 연 ${interestRate}%`,
                badge: "Best",
              },
              {
                name: "취업준비 생활자금",
                desc: `최대 ${Math.round(maxLoan * 0.5)}만원 · 연 ${(parseFloat(interestRate) + 0.5).toFixed(1)}%`,
                badge: null,
              },
              {
                name: "교육비 특화 대출",
                desc: `최대 ${Math.round(maxLoan * 0.7)}만원 · 연 ${(parseFloat(interestRate) - 0.3).toFixed(1)}%`,
                badge: null,
              },
            ].map((p, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "18px 22px", borderRadius: 14,
                background: i === 0 ? "#F9FAFB" : "transparent",
                border: i === 0 ? "1px solid #EFEFEF" : "1px solid transparent",
                transition: "background 0.2s ease",
              }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 3 }}>
                    <span style={{ fontFamily: F, fontWeight: 600, fontSize: 15, color: "#1D1D1F" }}>{p.name}</span>
                    {p.badge && (
                      <span style={{
                        fontFamily: F, fontSize: 10, fontWeight: 700, color: HANA.primary,
                        padding: "2px 8px", borderRadius: 4, background: "#F0FAF7",
                        letterSpacing: "0.03em",
                      }}>{p.badge}</span>
                    )}
                  </div>
                  <span style={{ fontFamily: F, fontSize: 13, color: "#86868B" }}>{p.desc}</span>
                </div>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7 5L12 10L7 15" stroke="#C7C7CC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* ── Actions ── */}
        <div className="cert-actions" style={{ display: "flex", gap: 12, justifyContent: "center", paddingTop: 20 }}>
          <button
            onClick={onReset}
            style={{
              fontFamily: F, fontWeight: 600, fontSize: 15, padding: "14px 32px",
              borderRadius: 980, background: "transparent", color: "#86868B",
              border: "1px solid #D1D1D6", cursor: "pointer", transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => { e.target.style.borderColor = "#86868B"; e.target.style.color = "#1D1D1F"; }}
            onMouseLeave={(e) => { e.target.style.borderColor = "#D1D1D6"; e.target.style.color = "#86868B"; }}
          >
            처음부터 다시하기
          </button>
          <button
            onClick={() => alert("신용 증서가 저장되었습니다. (프로토타입)")}
            style={{
              fontFamily: F, fontWeight: 600, fontSize: 15, padding: "14px 32px",
              borderRadius: 980, background: "#1D1D1F", color: "#fff",
              border: "none", cursor: "pointer", transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => { e.target.style.background = "#333"; }}
            onMouseLeave={(e) => { e.target.style.background = "#1D1D1F"; }}
          >
            증서 저장하기
          </button>
        </div>
      </div>
    </div>
  );
};

/* ───── Main App ───── */
export default function App() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(null);

  return (
    <div style={{ fontFamily: "'Noto Sans KR', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { overflow-x: hidden; width: 100%; }
        input, select, textarea { color: #1D1D1F !important; -webkit-text-fill-color: #1D1D1F !important; opacity: 1 !important; font-size: 16px !important; }
        input:focus, select:focus { border-color: ${HANA.primary} !important; box-shadow: 0 0 0 3px ${HANA.primary}15; }
        ::selection { background: ${HANA.primary}30; }

        /* ── Mobile Responsive ── */
        @media (max-width: 768px) {
          /* Nav */
          .nav-bar { padding: 10px 16px !important; }
          .nav-steps { display: none !important; }

          /* Landing Hero */
          .hero-wrapper {
            min-height: 100svh !important;
            justify-content: flex-start !important;
            padding-top: 0 !important;
          }
          .hero-section {
            padding: 0 24px !important;
            margin-top: auto !important;
            margin-bottom: auto !important;
            padding-top: 60px !important;
            padding-bottom: 80px !important;
          }
          .hero-subtitle { font-size: 12px !important; letter-spacing: 0.15em !important; margin-bottom: 20px !important; }
          .hero-title { font-size: 34px !important; line-height: 1.25 !important; margin-bottom: 20px !important; }
          .hero-sub { font-size: 14px !important; margin-bottom: 32px !important; line-height: 1.6 !important; }
          .hero-buttons { flex-direction: column !important; gap: 10px !important; padding: 0 12px !important; }
          .hero-buttons button { width: 100% !important; padding: 15px 32px !important; font-size: 15px !important; border-radius: 14px !important; }
          .hero-scroll-indicator { display: none !important; }
          .hero-orb { display: none !important; }

          /* Features */
          .features-section { padding: 60px 16px 50px !important; }
          .features-grid { grid-template-columns: 1fr !important; gap: 12px !important; }
          .features-card { padding: 24px 20px !important; border-radius: 16px !important; }

          /* Process Flow */
          .flow-section { padding: 60px 16px 60px !important; }
          .flow-grid { grid-template-columns: 1fr 1fr !important; gap: 16px !important; }
          .flow-line { display: none !important; }
          .flow-title { margin-bottom: 40px !important; }

          /* ESG */
          .esg-section { padding: 60px 16px 80px !important; }

          /* ── Form: 가로폭 꽉 차게 ── */
          .form-container {
            padding: 0 0 60px !important;
            max-width: 100% !important;
          }
          .form-card {
            padding: 28px 20px !important;
            border-radius: 0 !important;
            border-left: none !important;
            border-right: none !important;
            box-shadow: none !important;
          }
          .form-grid-2col { grid-template-columns: 1fr !important; }

          /* ── Loading: 가로폭 꽉 차게 ── */
          .loading-container {
            padding: 0 20px !important;
            max-width: 100% !important;
          }
          .loading-card {
            padding: 24px 20px !important;
            border-radius: 16px !important;
          }

          /* ── Result: 가로폭 꽉 차게 ── */
          .cert-outer {
            max-width: 100% !important;
            padding: 0 !important;
          }
          .cert-header-title { font-size: 24px !important; }
          .cert-header { padding: 0 20px !important; }
          .cert-card {
            padding: 28px 20px 24px !important;
            border-radius: 0 !important;
            border-left: none !important;
            border-right: none !important;
            box-shadow: none !important;
            margin-bottom: 8px !important;
          }
          .cert-score { font-size: 64px !important; }
          .cert-financial { grid-template-columns: 1fr 1fr !important; }
          .cert-holder-info { gap: 20px !important; }
          .cert-products {
            padding: 28px 20px !important;
            border-radius: 0 !important;
            border-left: none !important;
            border-right: none !important;
            box-shadow: none !important;
            margin-bottom: 8px !important;
          }
          .cert-actions {
            flex-direction: column !important;
            padding: 0 20px !important;
          }
          .cert-actions button { width: 100% !important; border-radius: 14px !important; }
          .cert-verify-grid { grid-template-columns: 1fr !important; }
        }

        @media (max-width: 480px) {
          .hero-title { font-size: 28px !important; }
          .hero-sub { font-size: 13px !important; }
          .flow-grid { grid-template-columns: 1fr !important; }
          .cert-score { font-size: 52px !important; }
          .cert-financial { grid-template-columns: 1fr !important; border: none !important; }
          .cert-financial > div { border-right: none !important; border-bottom: 1px solid #F0F0F0 !important; padding: 16px 0 !important; }
        }
      `}</style>

      {step > 0 && <Nav step={step} />}

      {step === 0 && (
        <Landing onStart={() => { setStep(1); window.scrollTo(0, 0); }} />
      )}
      {step === 1 && (
        <FormStep onSubmit={(data) => { setFormData(data); setStep(2); window.scrollTo(0, 0); }} />
      )}
      {step === 2 && (
        <AnalysisLoading formData={formData} onComplete={() => { setStep(3); window.scrollTo(0, 0); }} />
      )}
      {step === 3 && (
        <Result formData={formData} onReset={() => { setStep(0); setFormData(null); window.scrollTo(0, 0); }} />
      )}
    </div>
  );
}
