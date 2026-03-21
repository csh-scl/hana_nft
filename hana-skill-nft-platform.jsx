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
const HanaLogo = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div style={{
      width: 36, height: 36, borderRadius: "50%",
      background: `linear-gradient(135deg, ${HANA.primary}, ${HANA.accent})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff", fontWeight: 800, fontSize: 16, fontFamily: "'Noto Sans KR', sans-serif",
    }}>H</div>
    <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700, fontSize: 18, color: HANA.dark }}>
      하나은행 <span style={{ fontWeight: 400, color: HANA.gray, fontSize: 14 }}>| Skill Finance</span>
    </span>
  </div>
);

const Nav = ({ step }) => (
  <nav style={{
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    background: "rgba(255,255,255,0.92)", backdropFilter: "blur(20px)",
    borderBottom: `1px solid ${HANA.grayBorder}`,
    padding: "14px 40px", display: "flex", alignItems: "center", justifyContent: "space-between",
  }}>
    <HanaLogo />
    {step > 0 && (
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {["정보입력", "AI분석", "결과확인"].map((label, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%", fontSize: 12, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Noto Sans KR', sans-serif",
              background: step >= i + 1 ? HANA.primary : HANA.grayBorder,
              color: step >= i + 1 ? "#fff" : HANA.grayLight,
              transition: "all 0.4s ease",
            }}>{i + 1}</div>
            <span style={{
              fontSize: 13, fontWeight: step === i + 1 ? 700 : 400,
              color: step >= i + 1 ? HANA.dark : HANA.grayLight,
              fontFamily: "'Noto Sans KR', sans-serif",
              transition: "all 0.3s ease",
            }}>{label}</span>
            {i < 2 && <div style={{ width: 24, height: 1, background: HANA.grayBorder }} />}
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

/* ───── Step 0: Landing Page ───── */
const Landing = ({ onStart }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const features = [
    { icon: "📊", title: "AI 역량 분석", desc: "학점, 프로젝트, 인턴 경험 등 역량 데이터를 AI가 정밀 분석합니다." },
    { icon: "🔗", title: "NFT 신용 증빙", desc: "블록체인 기반 디지털 신용 증빙으로 위변조 불가능한 기록을 생성합니다." },
    { icon: "💳", title: "맞춤 금융 상품", desc: "역량 기반 Skill Finance Score로 맞춤 대출 한도를 제안합니다." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: HANA.bg }}>
      {/* Hero */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
      }}>
        {/* Background Pattern */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: `radial-gradient(${HANA.primary} 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }} />
        <div style={{
          position: "absolute", top: -200, right: -200, width: 600, height: 600,
          borderRadius: "50%", background: `radial-gradient(circle, ${HANA.accent}15, transparent 70%)`,
        }} />
        <div style={{
          position: "absolute", bottom: -150, left: -150, width: 500, height: 500,
          borderRadius: "50%", background: `radial-gradient(circle, ${HANA.primary}10, transparent 70%)`,
        }} />

        <div style={{
          textAlign: "center", maxWidth: 800, padding: "120px 40px 80px",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <div style={{
            display: "inline-block", padding: "8px 20px", borderRadius: 100,
            background: HANA.mint, color: HANA.primary,
            fontSize: 13, fontWeight: 600, fontFamily: "'Noto Sans KR', sans-serif",
            marginBottom: 28, border: `1px solid ${HANA.primary}20`,
          }}>
            하나은행 × AI 신용평가 혁신
          </div>

          <h1 style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 900,
            fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.25,
            color: HANA.dark, margin: "0 0 20px",
          }}>
            당신의 <span style={{
              background: `linear-gradient(135deg, ${HANA.primary}, ${HANA.accent})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>역량</span>이 곧<br />
            <span style={{
              background: `linear-gradient(135deg, ${HANA.primary}, ${HANA.accent})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>신용</span>이 되는 시대
          </h1>

          <p style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontSize: 18, lineHeight: 1.7,
            color: HANA.gray, maxWidth: 560, margin: "0 auto 44px",
          }}>
            학점, 프로젝트, 인턴 경험 등 역량 데이터를 AI가 분석하여<br />
            NFT 기반 디지털 신용 점수를 발급합니다.
          </p>

          <Button onClick={onStart} style={{ padding: "18px 48px", fontSize: 17, borderRadius: 14 }}>
            NFT 신용평가 체험하기 →
          </Button>

          <p style={{
            marginTop: 16, fontSize: 12, color: HANA.grayLight,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}>
            * 본 서비스는 프로토타입 체험 버전입니다
          </p>
        </div>
      </section>

      {/* Features */}
      <section style={{
        padding: "80px 40px 100px", maxWidth: 1000, margin: "0 auto",
      }}>
        <h2 style={{
          textAlign: "center", fontFamily: "'Noto Sans KR', sans-serif",
          fontWeight: 800, fontSize: 32, color: HANA.dark, marginBottom: 12,
        }}>서비스 핵심 기능</h2>
        <p style={{
          textAlign: "center", fontFamily: "'Noto Sans KR', sans-serif",
          fontSize: 15, color: HANA.gray, marginBottom: 56,
        }}>자산이 아닌 능력 중심의 새로운 신용평가 패러다임</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: "#fff", borderRadius: 20, padding: "36px 28px",
              border: `1px solid ${HANA.grayBorder}`,
              transition: "all 0.3s ease",
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 16, background: HANA.mint,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 26, marginBottom: 20,
              }}>{f.icon}</div>
              <h3 style={{
                fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
                fontSize: 19, color: HANA.dark, margin: "0 0 10px",
              }}>{f.title}</h3>
              <p style={{
                fontFamily: "'Noto Sans KR', sans-serif", fontSize: 14,
                color: HANA.gray, lineHeight: 1.7, margin: 0,
              }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process Flow */}
      <section style={{
        padding: "80px 40px 100px", background: "#fff",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 style={{
            textAlign: "center", fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 800, fontSize: 32, color: HANA.dark, marginBottom: 56,
          }}>서비스 이용 흐름</h2>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            {[
              { step: "01", title: "역량 데이터 입력", desc: "학점·프로젝트·인턴 등" },
              { step: "02", title: "AI 분석 및 평가", desc: "성장 가능성·시장 수요 반영" },
              { step: "03", title: "점수 및 한도 산출", desc: "Skill Finance Score 생성" },
              { step: "04", title: "NFT 발행", desc: "블록체인 기반 증빙 저장" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{
                  width: 180, padding: "28px 20px", borderRadius: 16,
                  background: HANA.mintLight, border: `1px solid ${HANA.primary}15`,
                  textAlign: "center",
                }}>
                  <div style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800,
                    fontSize: 28, color: HANA.primary, marginBottom: 8,
                  }}>{item.step}</div>
                  <div style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
                    fontSize: 15, color: HANA.dark, marginBottom: 4,
                  }}>{item.title}</div>
                  <div style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontSize: 12, color: HANA.gray,
                  }}>{item.desc}</div>
                </div>
                {i < 3 && <div style={{
                  color: HANA.primary, fontSize: 20, fontWeight: 300,
                }}>→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESG */}
      <section style={{ padding: "80px 40px 120px", maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <div style={{
          display: "inline-block", padding: "6px 16px", borderRadius: 100,
          background: HANA.mint, color: HANA.primary,
          fontSize: 12, fontWeight: 700, fontFamily: "'Noto Sans KR', sans-serif",
          marginBottom: 20,
        }}>ESG</div>
        <h2 style={{
          fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800,
          fontSize: 28, color: HANA.dark, marginBottom: 16,
        }}>금융 포용성과 투명성의 새 기준</h2>
        <p style={{
          fontFamily: "'Noto Sans KR', sans-serif", fontSize: 15,
          color: HANA.gray, lineHeight: 1.8, maxWidth: 600, margin: "0 auto 40px",
        }}>
          금융 소외 청년층의 접근성을 확대하고, AI 평가 근거 제공 및 블록체인 기반
          검증으로 평가 투명성을 강화합니다.
        </p>
        <Button onClick={onStart} style={{ padding: "16px 44px", fontSize: 16 }}>
          지금 체험하기 →
        </Button>
      </section>
    </div>
  );
};

/* ───── Step 1: Form ───── */
const FormStep = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: "", university: "", major: "", gpa: "",
    gpaScale: "4.5", internMonths: "", projectCount: "",
    certCount: "", githubActive: "보통", portfolio: "없음",
    activities: "",
  });
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const inputStyle = {
    width: "100%", padding: "14px 16px", borderRadius: 12, fontSize: 14,
    border: `1.5px solid ${HANA.grayBorder}`, fontFamily: "'Noto Sans KR', sans-serif",
    outline: "none", transition: "border-color 0.2s", background: "#fff",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block", fontSize: 13, fontWeight: 600, color: HANA.dark,
    fontFamily: "'Noto Sans KR', sans-serif", marginBottom: 6,
  };

  const selectStyle = { ...inputStyle, cursor: "pointer", appearance: "none" };

  const isValid = form.name && form.university && form.gpa;

  return (
    <div style={{
      minHeight: "100vh", paddingTop: 100, background: HANA.bg,
      display: "flex", justifyContent: "center",
    }}>
      <div style={{
        width: "100%", maxWidth: 640, padding: "0 24px 80px",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <h2 style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800,
            fontSize: 28, color: HANA.dark, margin: "0 0 10px",
          }}>역량 정보 입력</h2>
          <p style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontSize: 14,
            color: HANA.gray,
          }}>AI 신용보완 점수 산출을 위한 기본 정보를 입력해 주세요.</p>
        </div>

        <div style={{
          background: "#fff", borderRadius: 24, padding: "40px 36px",
          border: `1px solid ${HANA.grayBorder}`,
          boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
        }}>
          {/* Basic Info */}
          <div style={{ marginBottom: 32 }}>
            <div style={{
              fontSize: 13, fontWeight: 700, color: HANA.primary,
              fontFamily: "'Noto Sans KR', sans-serif", marginBottom: 18,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <div style={{
                width: 24, height: 24, borderRadius: 8, background: HANA.mint,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12,
              }}>1</div>
              기본 정보
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <label style={labelStyle}>이름 *</label>
                <input style={inputStyle} value={form.name} onChange={set("name")} placeholder="홍길동" />
              </div>
              <div>
                <label style={labelStyle}>대학교 *</label>
                <input style={inputStyle} value={form.university} onChange={set("university")} placeholder="하나대학교" />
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

          {/* Experience */}
          <div style={{ marginBottom: 32 }}>
            <div style={{
              fontSize: 13, fontWeight: 700, color: HANA.primary,
              fontFamily: "'Noto Sans KR', sans-serif", marginBottom: 18,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <div style={{
                width: 24, height: 24, borderRadius: 8, background: HANA.mint,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12,
              }}>2</div>
              역량 경험
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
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
                <label style={labelStyle}>GitHub 활동</label>
                <select style={selectStyle} value={form.githubActive} onChange={set("githubActive")}>
                  <option>매우 활발</option><option>활발</option><option>보통</option><option>적음</option><option>없음</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>포트폴리오</label>
                <select style={selectStyle} value={form.portfolio} onChange={set("portfolio")}>
                  <option>있음 (상세)</option><option>있음 (간단)</option><option>없음</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>공모전/대외활동</label>
                <input style={inputStyle} value={form.activities} onChange={set("activities")} placeholder="수상 2회" />
              </div>
            </div>
          </div>

          <div style={{ borderTop: `1px solid ${HANA.grayBorder}`, paddingTop: 28, textAlign: "center" }}>
            <Button onClick={() => onSubmit(form)} disabled={!isValid} style={{ width: "100%", padding: "16px" }}>
              AI 역량 분석 시작하기
            </Button>
            <p style={{
              marginTop: 12, fontSize: 11, color: HANA.grayLight,
              fontFamily: "'Noto Sans KR', sans-serif",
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
      <div style={{
        maxWidth: 560, width: "100%", padding: "0 24px",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <div style={{
            width: 72, height: 72, borderRadius: "50%", margin: "0 auto 24px",
            background: `linear-gradient(135deg, ${HANA.primary}, ${HANA.accent})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            animation: "pulse 2s ease-in-out infinite",
          }}>
            <span style={{ fontSize: 32 }}>🧠</span>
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
        <div style={{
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
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
      `}</style>
    </div>
  );
};

/* ───── Step 3: Result ───── */
const Result = ({ formData, onReset }) => {
  const [visible, setVisible] = useState(false);
  const [scoreAnim, setScoreAnim] = useState(0);

  // Generate deterministic "score" from form data
  const gpaRatio = parseFloat(form => {
    const gpa = parseFloat(formData.gpa) || 3.0;
    const scale = parseFloat(formData.gpaScale) || 4.5;
    return gpa / scale;
  })(0);
  const gpa = parseFloat(formData.gpa) || 3.0;
  const scale = parseFloat(formData.gpaScale) || 4.5;
  const gpaScore = (gpa / scale) * 30;
  const internScore = Math.min((parseInt(formData.internMonths) || 0) * 2.5, 20);
  const projectScore = Math.min((parseInt(formData.projectCount) || 0) * 4, 20);
  const certScore = Math.min((parseInt(formData.certCount) || 0) * 3, 12);
  const githubMap = { "매우 활발": 10, "활발": 8, "보통": 5, "적음": 2, "없음": 0 };
  const githubScore = githubMap[formData.githubActive] || 5;
  const portfolioMap = { "있음 (상세)": 8, "있음 (간단)": 4, "없음": 0 };
  const portfolioScore = portfolioMap[formData.portfolio] || 0;

  const rawScore = gpaScore + internScore + projectScore + certScore + githubScore + portfolioScore;
  const finalScore = Math.min(Math.round(rawScore + 15), 100); // base offset
  const grade = finalScore >= 85 ? "S" : finalScore >= 70 ? "A" : finalScore >= 55 ? "B" : finalScore >= 40 ? "C" : "D";
  const gradeColor = { S: "#00B894", A: "#00D2A0", B: "#F0B90B", C: "#E17055", D: "#D63031" };
  const maxLoan = finalScore >= 85 ? 3000 : finalScore >= 70 ? 2000 : finalScore >= 55 ? 1000 : finalScore >= 40 ? 500 : 300;
  const interestRate = finalScore >= 85 ? "3.2" : finalScore >= 70 ? "4.1" : finalScore >= 55 ? "5.5" : finalScore >= 40 ? "6.8" : "8.0";

  const nftId = `HB-${Date.now().toString(36).toUpperCase().slice(-6)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const hashVal = `0x${Array.from({ length: 12 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}...`;

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    let s = 0;
    const timer = setInterval(() => {
      s += 2;
      if (s >= finalScore) { s = finalScore; clearInterval(timer); }
      setScoreAnim(s);
    }, 20);
    return () => clearInterval(timer);
  }, []);

  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (scoreAnim / 100) * circumference;

  const breakdowns = [
    { label: "학업 성취도", score: Math.round(gpaScore), max: 30, icon: "📚" },
    { label: "인턴 경험", score: Math.round(internScore), max: 20, icon: "💼" },
    { label: "프로젝트", score: Math.round(projectScore), max: 20, icon: "💡" },
    { label: "자격증", score: Math.round(certScore), max: 12, icon: "📜" },
    { label: "GitHub", score: Math.round(githubScore), max: 10, icon: "🔍" },
    { label: "포트폴리오", score: Math.round(portfolioScore), max: 8, icon: "📁" },
  ];

  return (
    <div style={{
      minHeight: "100vh", paddingTop: 100, paddingBottom: 80, background: HANA.bg,
    }}>
      <div style={{
        maxWidth: 720, margin: "0 auto", padding: "0 24px",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        {/* NFT Card */}
        <div style={{
          background: `linear-gradient(160deg, ${HANA.dark} 0%, #1E3A4F 50%, ${HANA.primaryDark} 100%)`,
          borderRadius: 28, padding: "40px 36px", color: "#fff", marginBottom: 24,
          position: "relative", overflow: "hidden",
        }}>
          {/* Background decoration */}
          <div style={{
            position: "absolute", top: -60, right: -60, width: 200, height: 200,
            borderRadius: "50%", background: `${HANA.accent}15`,
          }} />
          <div style={{
            position: "absolute", bottom: -40, left: -40, width: 150, height: 150,
            borderRadius: "50%", background: `${HANA.primary}10`,
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 32 }}>
              <div>
                <div style={{
                  display: "inline-block", padding: "4px 12px", borderRadius: 6,
                  background: `${HANA.accent}30`, fontSize: 11, fontWeight: 700,
                  fontFamily: "'Noto Sans KR', sans-serif", marginBottom: 12,
                  border: `1px solid ${HANA.accent}40`,
                }}>NFT 디지털 신용 증빙</div>
                <h2 style={{
                  fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800,
                  fontSize: 24, margin: 0,
                }}>{formData.name}님의 Skill Finance</h2>
                <p style={{
                  fontFamily: "'Noto Sans KR', sans-serif", fontSize: 13,
                  color: "rgba(255,255,255,0.6)", margin: "6px 0 0",
                }}>{formData.university} {formData.major && `| ${formData.major}`}</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <svg width="120" height="120" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                  <circle cx="100" cy="100" r="90" fill="none" stroke={HANA.accent} strokeWidth="10"
                    strokeDasharray={circumference} strokeDashoffset={offset}
                    strokeLinecap="round" transform="rotate(-90 100 100)"
                    style={{ transition: "stroke-dashoffset 0.05s linear" }} />
                  <text x="100" y="90" textAnchor="middle" fill="#fff"
                    style={{ fontSize: 42, fontWeight: 900, fontFamily: "'Noto Sans KR', sans-serif" }}>
                    {scoreAnim}
                  </text>
                  <text x="100" y="118" textAnchor="middle" fill="rgba(255,255,255,0.5)"
                    style={{ fontSize: 12, fontFamily: "'Noto Sans KR', sans-serif" }}>
                    SKILL SCORE
                  </text>
                </svg>
              </div>
            </div>

            {/* Grade & Loan Info */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 28,
            }}>
              {[
                { label: "신용 등급", value: grade, color: gradeColor[grade] },
                { label: "예상 대출 한도", value: `${maxLoan}만원` },
                { label: "예상 금리", value: `${interestRate}%` },
              ].map((item, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.08)", borderRadius: 14, padding: "18px 16px",
                  textAlign: "center", border: "1px solid rgba(255,255,255,0.1)",
                }}>
                  <div style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontSize: 11,
                    color: "rgba(255,255,255,0.5)", marginBottom: 6,
                  }}>{item.label}</div>
                  <div style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800,
                    fontSize: i === 0 ? 28 : 20,
                    color: item.color || HANA.accent,
                  }}>{item.value}</div>
                </div>
              ))}
            </div>

            {/* NFT Info */}
            <div style={{
              display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8,
              padding: "16px 0", borderTop: "1px solid rgba(255,255,255,0.1)",
              fontSize: 11, color: "rgba(255,255,255,0.4)",
              fontFamily: "'Noto Sans KR', sans-serif",
            }}>
              <span>NFT ID: {nftId}</span>
              <span>발행일: {new Date().toLocaleDateString("ko-KR")}</span>
              <span>Hash: {hashVal}</span>
            </div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div style={{
          background: "#fff", borderRadius: 24, padding: "36px 32px",
          border: `1px solid ${HANA.grayBorder}`, marginBottom: 24,
        }}>
          <h3 style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
            fontSize: 18, color: HANA.dark, margin: "0 0 24px",
          }}>📊 역량 평가 상세</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {breakdowns.map((b, i) => (
              <div key={i}>
                <div style={{
                  display: "flex", justifyContent: "space-between", marginBottom: 6,
                }}>
                  <span style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontSize: 14,
                    color: HANA.dark, fontWeight: 500,
                  }}>{b.icon} {b.label}</span>
                  <span style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontSize: 13,
                    color: HANA.primary, fontWeight: 700,
                  }}>{b.score} / {b.max}</span>
                </div>
                <div style={{
                  height: 8, borderRadius: 100, background: HANA.mint, overflow: "hidden",
                }}>
                  <div style={{
                    height: "100%", borderRadius: 100,
                    background: `linear-gradient(90deg, ${HANA.primary}, ${HANA.accent})`,
                    width: `${(b.score / b.max) * 100}%`,
                    transition: "width 1s ease",
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Products */}
        <div style={{
          background: "#fff", borderRadius: 24, padding: "36px 32px",
          border: `1px solid ${HANA.grayBorder}`, marginBottom: 24,
        }}>
          <h3 style={{
            fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
            fontSize: 18, color: HANA.dark, margin: "0 0 24px",
          }}>💳 추천 금융 상품</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              {
                name: "하나 청년도약 신용대출",
                desc: `최대 ${maxLoan}만원 · 연 ${interestRate}%`,
                tag: "추천",
                tagColor: HANA.primary,
              },
              {
                name: "하나 취업준비 생활자금",
                desc: `최대 ${Math.round(maxLoan * 0.5)}만원 · 연 ${(parseFloat(interestRate) + 0.5).toFixed(1)}%`,
                tag: "생활비",
                tagColor: "#3498DB",
              },
              {
                name: "하나 교육비 특화 대출",
                desc: `최대 ${Math.round(maxLoan * 0.7)}만원 · 연 ${(parseFloat(interestRate) - 0.3).toFixed(1)}%`,
                tag: "교육",
                tagColor: "#9B59B6",
              },
            ].map((p, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "18px 20px", borderRadius: 16, border: `1px solid ${HANA.grayBorder}`,
                background: i === 0 ? HANA.mintLight : "#FAFAFA",
              }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{
                      fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
                      fontSize: 15, color: HANA.dark,
                    }}>{p.name}</span>
                    <span style={{
                      padding: "2px 8px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                      background: `${p.tagColor}15`, color: p.tagColor,
                      fontFamily: "'Noto Sans KR', sans-serif",
                    }}>{p.tag}</span>
                  </div>
                  <span style={{
                    fontFamily: "'Noto Sans KR', sans-serif", fontSize: 13, color: HANA.gray,
                  }}>{p.desc}</span>
                </div>
                <span style={{ color: HANA.primary, fontSize: 20 }}>→</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <Button variant="outline" onClick={onReset}>처음부터 다시하기</Button>
          <Button onClick={() => {
            alert("NFT 신용 증빙이 저장되었습니다! (프로토타입)");
          }}>NFT 증빙 저장하기</Button>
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
        input:focus, select:focus { border-color: ${HANA.primary} !important; box-shadow: 0 0 0 3px ${HANA.primary}15; }
        ::selection { background: ${HANA.primary}30; }
        html { scroll-behavior: smooth; }
      `}</style>

      <Nav step={step} />

      {step === 0 && (
        <Landing onStart={() => { setStep(1); window.scrollTo(0, 0); }} />
      )}
      {step === 1 && (
        <FormStep onSubmit={(data) => { setFormData(data); setStep(2); window.scrollTo(0, 0); }} />
      )}
      {step === 2 && (
        <AnalysisLoading formData={formData} onComplete={() => setStep(3)} />
      )}
      {step === 3 && (
        <Result formData={formData} onReset={() => { setStep(0); setFormData(null); window.scrollTo(0, 0); }} />
      )}
    </div>
  );
}
