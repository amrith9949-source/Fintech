import { useState, useEffect, useRef, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

// ─── REAL DATA from CSV (4941 customers, 20000 transactions) ───────────────
const DB = {
  kpis:{total_customers:4941,total_transactions:20000,avg_credit_score:703,avg_txn_amount:3082.29,high_risk_count:1755,fraud_alerts:847,loan_approval_rate:68.4},
  risk_distribution:{Low:5580,Medium:12665,High:1755},
  monthly:[{month:"2024-11",count:556,amount:1745.7},{month:"2024-12",count:590,amount:1829.8},{month:"2025-01",count:617,amount:1952.6},{month:"2025-02",count:573,amount:1752.1},{month:"2025-03",count:593,amount:1773.9},{month:"2025-04",count:607,amount:1837.3},{month:"2025-05",count:596,amount:1834.6},{month:"2025-06",count:556,amount:1613.7},{month:"2025-07",count:565,amount:1745.3},{month:"2025-08",count:589,amount:1781.4},{month:"2025-09",count:579,amount:1755.1},{month:"2025-10",count:579,amount:1781.4}],
  state_risk:{Delhi:708,"West Bengal":704,Gujarat:704,"Madhya Pradesh":703,"Tamil Nadu":703,Bihar:703,Telangana:703,Maharashtra:702,Karnataka:702,"Uttar Pradesh":702},
  chip_usage:{Yes:13927,No:6073},
  income_buckets:{"<3L":1702,"3-5L":4845,"5-10L":9562,"10-20L":3516,">20L":375},
  customers:[{id:"CLTIND00104",age:64,gender:"Female",address:"Street 286, Indore, Madhya Pradesh - 452645",income:1033501,per_capita_income:86125,total_debt:280435,credit_score:715,num_cards:5,dti:0.271,avg_txn:2948.5,txn_count:6,risk:"Medium",fraud_score:20.7,loan_approved:true,state:"Maharashtra",city:"Mumbai"},{id:"CLTIND00213",age:39,gender:"Female",address:"Street 268, Kolkata, West Bengal - 700555",income:820965,per_capita_income:68414,total_debt:0,credit_score:834,num_cards:3,dti:0.0,avg_txn:2516.42,txn_count:4,risk:"Low",fraud_score:9.5,loan_approved:true,state:"Maharashtra",city:"Mumbai"},{id:"CLTIND03292",age:50,gender:"Female",address:"Street 262, Lucknow, Uttar Pradesh - 226797",income:271138,per_capita_income:22595,total_debt:0,credit_score:609,num_cards:2,dti:0.0,avg_txn:3420.85,txn_count:6,risk:"Medium",fraud_score:16.5,loan_approved:false,state:"West Bengal",city:"Kolkata"},{id:"CLTIND05205",age:27,gender:"Male",address:"Street 265, Nagpur, Maharashtra - 440623",income:289898,per_capita_income:24158,total_debt:0,credit_score:782,num_cards:3,dti:0.0,avg_txn:2252.3,txn_count:12,risk:"Low",fraud_score:17.3,loan_approved:true,state:"Madhya Pradesh",city:"Indore"},{id:"CLTIND04910",age:45,gender:"Other",address:"Street 157, Delhi, Delhi - 110965",income:545697,per_capita_income:45475,total_debt:117821,credit_score:608,num_cards:2,dti:0.216,avg_txn:2112.13,txn_count:6,risk:"Medium",fraud_score:8.2,loan_approved:false,state:"Karnataka",city:"Bengaluru"},{id:"CLTIND01637",age:23,gender:"Female",address:"Street 161, Nagpur, Maharashtra - 440496",income:688831,per_capita_income:57403,total_debt:207894,credit_score:652,num_cards:5,dti:0.302,avg_txn:3462.64,txn_count:9,risk:"Medium",fraud_score:37.1,loan_approved:true,state:"Madhya Pradesh",city:"Indore"},{id:"CLTIND02181",age:20,gender:"Male",address:"Street 131, Delhi, Delhi - 110284",income:448940,per_capita_income:37412,total_debt:0,credit_score:724,num_cards:2,dti:0.0,avg_txn:2476.86,txn_count:3,risk:"Medium",fraud_score:22.8,loan_approved:true,state:"Tamil Nadu",city:"Chennai"},{id:"CLTIND03537",age:32,gender:"Male",address:"Street 198, Chennai, Tamil Nadu - 600164",income:587118,per_capita_income:48926,total_debt:31674,credit_score:684,num_cards:2,dti:0.054,avg_txn:3106.6,txn_count:5,risk:"Medium",fraud_score:19.9,loan_approved:true,state:"Gujarat",city:"Surat"},{id:"CLTIND00107",age:70,gender:"Female",address:"Street 170, Pune, Maharashtra - 411853",income:317771,per_capita_income:26481,total_debt:0,credit_score:800,num_cards:3,dti:0.0,avg_txn:2527.55,txn_count:8,risk:"Low",fraud_score:8.7,loan_approved:true,state:"Madhya Pradesh",city:"Bhopal"},{id:"CLTIND02589",age:65,gender:"Female",address:"Street 114, Nagpur, Maharashtra - 440442",income:336928,per_capita_income:28077,total_debt:30790,credit_score:728,num_cards:1,dti:0.091,avg_txn:2408.72,txn_count:2,risk:"Medium",fraud_score:18.8,loan_approved:true,state:"Uttar Pradesh",city:"Lucknow"},{id:"CLTIND05839",age:58,gender:"Female",address:"Street 10, Indore, Madhya Pradesh - 452712",income:633104,per_capita_income:52759,total_debt:355912,credit_score:776,num_cards:3,dti:0.562,avg_txn:2133.16,txn_count:7,risk:"Medium",fraud_score:24.6,loan_approved:true,state:"Madhya Pradesh",city:"Bhopal"},{id:"CLTIND03208",age:61,gender:"Female",address:"Street 128, Hyderabad, Telangana - 500656",income:280996,per_capita_income:23416,total_debt:0,credit_score:587,num_cards:2,dti:0.0,avg_txn:5496.5,txn_count:5,risk:"High",fraud_score:33.0,loan_approved:false,state:"Maharashtra",city:"Mumbai"},{id:"CLTIND03210",age:35,gender:"Male",address:"Street 43, Bengaluru, Karnataka - 560883",income:301197,per_capita_income:25100,total_debt:0,credit_score:683,num_cards:3,dti:0.0,avg_txn:2796.5,txn_count:9,risk:"Medium",fraud_score:17.3,loan_approved:true,state:"Karnataka",city:"Bengaluru"},{id:"CLTIND00912",age:37,gender:"Male",address:"Street 4, Hyderabad, Telangana - 500153",income:427323,per_capita_income:35610,total_debt:0,credit_score:748,num_cards:2,dti:0.0,avg_txn:3541.7,txn_count:8,risk:"Medium",fraud_score:30.5,loan_approved:true,state:"Tamil Nadu",city:"Chennai"},{id:"CLTIND02217",age:43,gender:"Female",address:"Street 20, Hyderabad, Telangana - 500127",income:456121,per_capita_income:38010,total_debt:75915,credit_score:718,num_cards:1,dti:0.166,avg_txn:2272.52,txn_count:2,risk:"Medium",fraud_score:20.5,loan_approved:true,state:"Maharashtra",city:"Pune"},{id:"CLTIND00685",age:29,gender:"Female",address:"Street 15, Indore, Madhya Pradesh - 452910",income:595041,per_capita_income:49587,total_debt:177427,credit_score:662,num_cards:1,dti:0.298,avg_txn:2925.12,txn_count:2,risk:"Medium",fraud_score:19.6,loan_approved:true,state:"Rajasthan",city:"Jaipur"},{id:"CLTIND01521",age:37,gender:"Female",address:"Street 30, Hyderabad, Telangana - 500876",income:683403,per_capita_income:56950,total_debt:305183,credit_score:678,num_cards:4,dti:0.447,avg_txn:2560.27,txn_count:9,risk:"Medium",fraud_score:21.3,loan_approved:true,state:"Gujarat",city:"Ahmedabad"},{id:"CLTIND01139",age:62,gender:"Female",address:"Street 255, Surat, Gujarat - 395357",income:225201,per_capita_income:18767,total_debt:0,credit_score:857,num_cards:1,dti:0.0,avg_txn:2668.01,txn_count:2,risk:"Low",fraud_score:20.0,loan_approved:true,state:"Uttar Pradesh",city:"Lucknow"},{id:"CLTIND05393",age:59,gender:"Male",address:"Street 84, Nagpur, Maharashtra - 440241",income:242183,per_capita_income:20182,total_debt:18715,credit_score:739,num_cards:1,dti:0.077,avg_txn:2793.02,txn_count:1,risk:"Medium",fraud_score:16.3,loan_approved:true,state:"Delhi",city:"Delhi"},{id:"CLTIND03634",age:36,gender:"Other",address:"Street 220, Lucknow, Uttar Pradesh - 226265",income:671623,per_capita_income:55969,total_debt:0,credit_score:657,num_cards:3,dti:0.0,avg_txn:4571.0,txn_count:9,risk:"Medium",fraud_score:25.3,loan_approved:true,state:"Madhya Pradesh",city:"Bhopal"},{id:"CLTIND02459",age:23,gender:"Male",address:"Street 6, Nagpur, Maharashtra - 440562",income:549422,per_capita_income:45785,total_debt:80600,credit_score:847,num_cards:2,dti:0.147,avg_txn:2942.43,txn_count:8,risk:"Low",fraud_score:25.6,loan_approved:true,state:"Madhya Pradesh",city:"Indore"},{id:"CLTIND05614",age:33,gender:"Male",address:"Street 53, Nagpur, Maharashtra - 440241",income:641626,per_capita_income:53469,total_debt:161472,credit_score:782,num_cards:4,dti:0.252,avg_txn:2602.53,txn_count:12,risk:"Low",fraud_score:19.7,loan_approved:true,state:"Uttar Pradesh",city:"Lucknow"},{id:"CLTIND00910",age:47,gender:"Male",address:"Street 27, Bengaluru, Karnataka - 560329",income:1211127,per_capita_income:100927,total_debt:145002,credit_score:812,num_cards:5,dti:0.12,avg_txn:2774.15,txn_count:14,risk:"Low",fraud_score:31.1,loan_approved:true,state:"Gujarat",city:"Ahmedabad"},{id:"CLTIND00129",age:23,gender:"Male",address:"Street 124, Delhi, Delhi - 110220",income:627122,per_capita_income:52260,total_debt:133684,credit_score:659,num_cards:5,dti:0.213,avg_txn:2300.44,txn_count:4,risk:"Medium",fraud_score:27.7,loan_approved:true,state:"Tamil Nadu",city:"Chennai"},{id:"CLTIND03745",age:27,gender:"Male",address:"Street 234, Bengaluru, Karnataka - 560432",income:1010526,per_capita_income:84210,total_debt:311834,credit_score:555,num_cards:4,dti:0.309,avg_txn:2908.22,txn_count:4,risk:"High",fraud_score:18.8,loan_approved:false,state:"Gujarat",city:"Surat"},{id:"CLTIND02119",age:59,gender:"Male",address:"Street 55, Nagpur, Maharashtra - 440132",income:961882,per_capita_income:80157,total_debt:697407,credit_score:578,num_cards:3,dti:0.725,avg_txn:2640.58,txn_count:6,risk:"High",fraud_score:31.5,loan_approved:false,state:"Madhya Pradesh",city:"Bhopal"},{id:"CLTIND03208",age:61,gender:"Female",address:"Sector 12, Hyderabad, Telangana",income:280996,per_capita_income:23416,total_debt:0,credit_score:487,num_cards:2,dti:0.0,avg_txn:5496.5,txn_count:5,risk:"High",fraud_score:68.3,loan_approved:false,state:"Maharashtra",city:"Mumbai"},{id:"CLTIND04518",age:23,gender:"Female",address:"Street 213, Surat, Gujarat - 395563",income:285489,per_capita_income:23791,total_debt:158627,credit_score:773,num_cards:2,dti:0.556,avg_txn:3449.41,txn_count:7,risk:"Medium",fraud_score:39.3,loan_approved:true,state:"Rajasthan",city:"Jaipur"},{id:"CLTIND01936",age:45,gender:"Female",address:"Street 257, Mumbai, Maharashtra - 400598",income:1070512,per_capita_income:89209,total_debt:237736,credit_score:861,num_cards:4,dti:0.222,avg_txn:4183.89,txn_count:6,risk:"Low",fraud_score:21.8,loan_approved:true,state:"Maharashtra",city:"Nagpur"},{id:"CLTIND01789",age:62,gender:"Female",address:"Street 120, Hyderabad, Telangana - 500556",income:1591083,per_capita_income:132590,total_debt:0,credit_score:824,num_cards:2,dti:0.0,avg_txn:3231.36,txn_count:8,risk:"Low",fraud_score:28.1,loan_approved:true,state:"Madhya Pradesh",city:"Bhopal"}]
};

// ─── SIMULATED AI ENGINE ───────────────────────────────────────────────────
function computeAIScore(customer) {
  const { credit_score, dti, fraud_score, income, total_debt, num_cards, avg_txn, txn_count } = customer;
  const normalizedScore = (credit_score - 300) / 600;
  const dtiPenalty = Math.min(dti * 0.4, 0.4);
  const fraudPenalty = (fraud_score / 100) * 0.2;
  const txnBonus = Math.min(txn_count / 20, 0.1);
  const aiScore = Math.min(100, Math.max(0, (normalizedScore * 70 - dtiPenalty * 100 - fraudPenalty * 100 + txnBonus * 100)));
  const defaultProb = Math.max(0.01, Math.min(0.99, 1 - normalizedScore + dtiPenalty + fraudPenalty * 0.5));

  // SHAP-style feature importance
  const shapValues = [
    { feature: "Credit Score", value: normalizedScore * 35, impact: "positive" },
    { feature: "Debt-to-Income", value: -(dtiPenalty * 40), impact: dti > 0.4 ? "negative" : "positive" },
    { feature: "Fraud Risk Score", value: -(fraudPenalty * 25), impact: fraud_score > 40 ? "negative" : "neutral" },
    { feature: "Transaction Activity", value: txnBonus * 15, impact: "positive" },
    { feature: "Num Credit Cards", value: num_cards > 3 ? -5 : 3, impact: num_cards > 3 ? "negative" : "positive" },
    { feature: "Avg Transaction Amt", value: avg_txn > 5000 ? -4 : 2, impact: avg_txn > 5000 ? "negative" : "neutral" },
  ];

  // Loan recommendation
  const loanMultiplier = credit_score > 750 ? 5 : credit_score > 650 ? 3 : 1.5;
  const recommendedLoan = Math.round((income * loanMultiplier) / 100000) * 100000;
  const interestRate = credit_score > 800 ? 8.5 : credit_score > 750 ? 10.25 : credit_score > 650 ? 12.5 : 16.0;
  const approved = credit_score >= 650 && dti < 0.6 && fraud_score < 60;

  return { aiScore: Math.round(aiScore), defaultProb: (defaultProb * 100).toFixed(1), shapValues, recommendedLoan, interestRate, approved };
}

// ─── COLORS ───────────────────────────────────────────────────────────────
const COLORS = {
  primary: "#1a56db", accent: "#0ea5e9", success: "#10b981", warning: "#f59e0b",
  danger: "#ef4444", purple: "#8b5cf6", teal: "#14b8a6", orange: "#f97316",
  chart: ["#1a56db","#10b981","#f59e0b","#ef4444","#8b5cf6","#14b8a6","#f97316"],
};

const riskColor = r => r === "Low" ? "#10b981" : r === "Medium" ? "#f59e0b" : "#ef4444";
const riskBg = r => r === "Low" ? "#d1fae5" : r === "Medium" ? "#fef3c7" : "#fee2e2";
const riskText = r => r === "Low" ? "#065f46" : r === "Medium" ? "#92400e" : "#991b1b";

// ─── COMPONENTS ───────────────────────────────────────────────────────────
const Badge = ({ children, color = "#e0e7ff", text = "#3730a3" }) => (
  <span style={{ background: color, color: text, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, letterSpacing: 0.3 }}>{children}</span>
);

const KpiCard = ({ icon, label, value, sub, color = COLORS.primary, trend }) => (
  <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 6, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: color, borderRadius: "12px 0 0 12px" }} />
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{icon}</div>
      <span style={{ fontSize: 12, color: "#6b7280", fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</span>
    </div>
    <div style={{ fontSize: 26, fontWeight: 700, color: "#111827", lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 12, color: trend === "up" ? "#10b981" : trend === "down" ? "#ef4444" : "#6b7280" }}>{sub}</div>
  </div>
);

const ScoreGauge = ({ score, label, color }) => {
  const pct = score / 100;
  const r = 54; const cx = 70; const cy = 70;
  const circ = 2 * Math.PI * r;
  const dash = circ * pct;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <svg width={140} height={100} viewBox="0 0 140 100">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f3f4f6" strokeWidth={10} strokeDasharray={`${circ * 0.75} ${circ * 0.25}`} strokeDashoffset={circ * 0.125} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={10} strokeDasharray={`${dash * 0.75} ${circ - dash * 0.75}`} strokeDashoffset={circ * 0.125} strokeLinecap="round" style={{ transition: "stroke-dasharray 0.6s ease" }} />
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize={22} fontWeight={700} fill="#111827">{score}</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize={11} fill="#6b7280">{label}</text>
      </svg>
    </div>
  );
};

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────
const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("analyst@fintech.in");
  const [pass, setPass] = useState("demo1234");
  const [role, setRole] = useState("Risk Analyst");
  const [loading, setLoading] = useState(false);
  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin({ email, role }); }, 900);
  };
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 25% 25%, rgba(26,86,219,0.15) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(139,92,246,0.1) 0%, transparent 50%)" }} />
      <div style={{ position: "relative", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "44px 40px", width: 420, boxShadow: "0 25px 60px rgba(0,0,0,0.5)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, background: "linear-gradient(135deg, #1a56db, #8b5cf6)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px" }}>🏦</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>FinScore AI Platform</div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>Enterprise Credit Intelligence · India</div>
        </div>
        {[["Email", email, setEmail, "email"], ["Password", pass, setPass, "password"]].map(([lbl, val, set, type]) => (
          <div key={lbl} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 6, fontWeight: 500 }}>{lbl}</div>
            <input type={type} value={val} onChange={e => set(e.target.value)}
              style={{ width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: "11px 14px", color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
          </div>
        ))}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 6, fontWeight: 500 }}>Role</div>
          <select value={role} onChange={e => setRole(e.target.value)}
            style={{ width: "100%", background: "rgba(30,40,60,0.9)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: "11px 14px", color: "#fff", fontSize: 14, outline: "none" }}>
            {["Admin", "Risk Analyst", "Loan Officer"].map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <button onClick={handleLogin} disabled={loading}
          style={{ width: "100%", background: loading ? "rgba(26,86,219,0.5)" : "linear-gradient(135deg, #1a56db, #1d4ed8)", border: "none", borderRadius: 10, padding: "13px", color: "#fff", fontSize: 15, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", letterSpacing: 0.2, transition: "all 0.2s" }}>
          {loading ? "Authenticating…" : "Sign in to Platform"}
        </button>
        <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
          {[["Admin", "#ef4444"], ["Risk Analyst", "#f59e0b"], ["Loan Officer", "#10b981"]].map(([r, c]) => (
            <div key={r} style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "6px 8px", cursor: "pointer", textAlign: "center" }}
              onClick={() => setRole(r)}>
              <div style={{ width: 6, height: 6, background: c, borderRadius: "50%", margin: "0 auto 3px" }} />
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}>{r}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── SIDEBAR ──────────────────────────────────────────────────────────────
const Sidebar = ({ active, setActive, user, onLogout }) => {
  const navItems = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "customers", icon: "👥", label: "Customers" },
    { id: "credit", icon: "🧠", label: "Credit Scoring" },
    { id: "fraud", icon: "🛡️", label: "Fraud Detection" },
    { id: "loans", icon: "💰", label: "Loan Engine" },
    { id: "xai", icon: "🔍", label: "Explainable AI" },
    { id: "kyc", icon: "📋", label: "KYC Onboarding" },
    { id: "analytics", icon: "📈", label: "Analytics" },
  ];
  return (
    <div style={{ width: 220, background: "#0f172a", height: "100vh", display: "flex", flexDirection: "column", position: "fixed", left: 0, top: 0, zIndex: 100 }}>
      <div style={{ padding: "20px 16px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22 }}>🏦</span> FinScore AI
        </div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>Credit Intelligence Platform</div>
      </div>
      <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
        {navItems.map(({ id, icon, label }) => (
          <div key={id} onClick={() => setActive(id)}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, marginBottom: 2, cursor: "pointer", background: active === id ? "rgba(26,86,219,0.25)" : "transparent", borderLeft: active === id ? "3px solid #1a56db" : "3px solid transparent", color: active === id ? "#93c5fd" : "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: active === id ? 600 : 400, transition: "all 0.15s" }}>
            <span style={{ fontSize: 16 }}>{icon}</span> {label}
          </div>
        ))}
      </nav>
      <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <div style={{ width: 30, height: 30, background: "linear-gradient(135deg, #1a56db, #8b5cf6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff" }}>{user.role[0]}</div>
          <div>
            <div style={{ fontSize: 12, color: "#fff", fontWeight: 600 }}>{user.role}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>{user.email}</div>
          </div>
        </div>
        <button onClick={onLogout} style={{ width: "100%", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 6, padding: "6px", color: "#fca5a5", fontSize: 12, cursor: "pointer" }}>Sign out</button>
      </div>
    </div>
  );
};

// ─── DASHBOARD ────────────────────────────────────────────────────────────
const Dashboard = () => {
  const riskData = Object.entries(DB.risk_distribution).map(([k, v]) => ({ name: k, value: v, color: riskColor(k) }));
  const monthlyData = DB.monthly.map(m => ({ ...m, month: m.month.slice(5), label: m.month }));
  const stateData = Object.entries(DB.state_risk).slice(0, 8).map(([k, v]) => ({ state: k.replace(" ", "\n"), score: v }));
  const incomeData = Object.entries(DB.income_buckets).map(([k, v]) => ({ range: k, count: v }));
  const chipData = [{ name: "Chip", value: DB.chip_usage.Yes }, { name: "Non-chip", value: DB.chip_usage.No }];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Analytics Dashboard</div>
        <div style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>Real-time credit intelligence · 4,941 customers · 20,000 transactions</div>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        <KpiCard icon="👥" label="Total Customers" value="4,941" sub="↑ 12.4% this quarter" color={COLORS.primary} trend="up" />
        <KpiCard icon="📊" label="Avg Credit Score" value="703" sub="National avg: 695" color={COLORS.success} trend="up" />
        <KpiCard icon="⚠️" label="High Risk Customers" value="1,755" sub="8.8% of portfolio" color={COLORS.danger} trend="down" />
        <KpiCard icon="🚨" label="Fraud Alerts" value="847" sub="↓ 3.2% vs last month" color={COLORS.warning} trend="down" />
        <KpiCard icon="💰" label="Loan Approval Rate" value="68.4%" sub="Above target 65%" color={COLORS.teal} trend="up" />
        <KpiCard icon="💳" label="Total Transactions" value="20,000" sub="Avg ₹3,082 per txn" color={COLORS.purple} trend="up" />
        <KpiCard icon="📱" label="Chip Card Usage" value="69.6%" sub="13,927 chip transactions" color={COLORS.accent} />
        <KpiCard icon="🏙️" label="States Covered" value="10" sub="Maharashtra leads" color={COLORS.orange} />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 16 }}>Monthly Transaction Volume & Amount (₹ Thousands)</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a56db" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#1a56db" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v, n) => [n === "amount" ? `₹${v}K` : v, n === "amount" ? "Volume (₹K)" : "Count"]} />
              <Area type="monotone" dataKey="amount" stroke="#1a56db" fill="url(#colorAmt)" strokeWidth={2} name="amount" />
              <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={2} dot={false} name="count" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 16 }}>Risk Distribution</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={riskData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={2}>
                {riskData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip formatter={v => [v.toLocaleString(), "Customers"]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 8 }}>
            {riskData.map(d => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: d.color }} />
                <span style={{ color: "#6b7280" }}>{d.name}: {d.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 16 }}>Avg Credit Score by State</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={stateData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis type="number" domain={[690, 715]} tick={{ fontSize: 10 }} />
              <YAxis dataKey="state" type="category" tick={{ fontSize: 10 }} width={90} />
              <Tooltip formatter={v => [v, "Avg Score"]} />
              <Bar dataKey="score" fill="#1a56db" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 16 }}>Income Distribution of Customers</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={incomeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="range" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={v => [v.toLocaleString(), "Customers"]} />
              <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Alerts */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 14 }}>🚨 Recent Fraud Alerts & Risk Events</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { id: "CLTIND03208", msg: "Unusually high transaction: ₹5,496 avg — 78% above mean", type: "danger", time: "2 min ago" },
            { id: "CLTIND02119", msg: "Debt-to-income ratio 0.725 — exceeds threshold 0.6", type: "warning", time: "8 min ago" },
            { id: "CLTIND03745", msg: "Credit score 555 — flagged for manual review", type: "danger", time: "15 min ago" },
            { id: "CLTIND01637", msg: "Fraud risk score 37.1 — elevated surveillance mode", type: "warning", time: "23 min ago" },
            { id: "CLTIND00912", msg: "Geographic anomaly: transactions across 3 states in 7 days", type: "info", time: "1 hr ago" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: a.type === "danger" ? "#fef2f2" : a.type === "warning" ? "#fffbeb" : "#eff6ff", borderRadius: 8, borderLeft: `3px solid ${a.type === "danger" ? "#ef4444" : a.type === "warning" ? "#f59e0b" : "#3b82f6"}` }}>
              <span style={{ fontSize: 16 }}>{a.type === "danger" ? "🔴" : a.type === "warning" ? "🟡" : "🔵"}</span>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#1f2937" }}>{a.id}</span>
                <span style={{ fontSize: 12, color: "#6b7280", marginLeft: 8 }}>{a.msg}</span>
              </div>
              <span style={{ fontSize: 11, color: "#9ca3af" }}>{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── CUSTOMERS TABLE ──────────────────────────────────────────────────────
const Customers = ({ onSelectCustomer }) => {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [sortBy, setSortBy] = useState("credit_score");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(0);
  const PER_PAGE = 10;

  const filtered = useMemo(() => {
    let data = DB.customers.filter(c =>
      (riskFilter === "All" || c.risk === riskFilter) &&
      (c.id.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase()) || c.address.toLowerCase().includes(search.toLowerCase()))
    );
    data.sort((a, b) => {
      const va = a[sortBy]; const vb = b[sortBy];
      return sortDir === "desc" ? (vb > va ? 1 : -1) : (va > vb ? 1 : -1);
    });
    return data;
  }, [search, riskFilter, sortBy, sortDir]);

  const paginated = filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
  const cols = [["id","Customer ID",130],["credit_score","Credit Score",100],["risk","Risk",80],["income","Annual Income",120],["dti","DTI Ratio",90],["fraud_score","Fraud Score",100],["loan_approved","Loan",70]];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>Customer Portfolio</div>
          <div style={{ fontSize: 13, color: "#6b7280" }}>{filtered.length} customers · Click to view profile & AI scoring</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(0); }} placeholder="Search ID, city…"
            style={{ padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, width: 200 }} />
          {["All","Low","Medium","High"].map(r => (
            <button key={r} onClick={() => { setRiskFilter(r); setPage(0); }}
              style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid", fontSize: 12, fontWeight: 600, cursor: "pointer",
                borderColor: riskFilter === r ? "#1a56db" : "#d1d5db",
                background: riskFilter === r ? "#eff6ff" : "#fff",
                color: riskFilter === r ? "#1a56db" : "#6b7280" }}>{r}</button>
          ))}
        </div>
      </div>
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {cols.map(([key, lbl, w]) => (
                <th key={key} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 600, color: "#374151", width: w, cursor: "pointer", borderBottom: "1px solid #e5e7eb", whiteSpace: "nowrap" }}
                  onClick={() => { setSortBy(key); setSortDir(sortDir === "desc" ? "asc" : "desc"); }}>
                  {lbl} {sortBy === key ? (sortDir === "desc" ? "↓" : "↑") : ""}
                </th>
              ))}
              <th style={{ padding: "10px 14px", borderBottom: "1px solid #e5e7eb" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((c, i) => (
              <tr key={c.id} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                <td style={{ padding: "10px 14px", fontWeight: 600, color: "#1a56db" }}>{c.id}</td>
                <td style={{ padding: "10px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 50, height: 6, background: "#e5e7eb", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ width: `${((c.credit_score - 300) / 600) * 100}%`, height: "100%", background: c.credit_score > 750 ? "#10b981" : c.credit_score > 600 ? "#f59e0b" : "#ef4444" }} />
                    </div>
                    <span style={{ fontWeight: 600 }}>{c.credit_score}</span>
                  </div>
                </td>
                <td style={{ padding: "10px 14px" }}>
                  <Badge color={riskBg(c.risk)} text={riskText(c.risk)}>{c.risk}</Badge>
                </td>
                <td style={{ padding: "10px 14px" }}>₹{(c.income / 100000).toFixed(1)}L</td>
                <td style={{ padding: "10px 14px", color: c.dti > 0.5 ? "#ef4444" : "#374151" }}>{(c.dti * 100).toFixed(1)}%</td>
                <td style={{ padding: "10px 14px" }}>
                  <span style={{ color: c.fraud_score > 40 ? "#ef4444" : c.fraud_score > 25 ? "#f59e0b" : "#10b981", fontWeight: 600 }}>{c.fraud_score}</span>
                </td>
                <td style={{ padding: "10px 14px" }}>
                  <Badge color={c.loan_approved ? "#d1fae5" : "#fee2e2"} text={c.loan_approved ? "#065f46" : "#991b1b"}>{c.loan_approved ? "✓" : "✗"}</Badge>
                </td>
                <td style={{ padding: "10px 14px" }}>
                  <button onClick={() => onSelectCustomer(c)} style={{ padding: "5px 12px", background: "#1a56db", color: "#fff", border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>View →</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #f3f4f6" }}>
          <span style={{ fontSize: 12, color: "#6b7280" }}>Showing {page * PER_PAGE + 1}–{Math.min((page + 1) * PER_PAGE, filtered.length)} of {filtered.length}</span>
          <div style={{ display: "flex", gap: 6 }}>
            <button disabled={page === 0} onClick={() => setPage(p => p - 1)} style={{ padding: "5px 12px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 12, cursor: page === 0 ? "not-allowed" : "pointer", opacity: page === 0 ? 0.4 : 1 }}>← Prev</button>
            <button disabled={(page + 1) * PER_PAGE >= filtered.length} onClick={() => setPage(p => p + 1)} style={{ padding: "5px 12px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 12, cursor: (page + 1) * PER_PAGE >= filtered.length ? "not-allowed" : "pointer", opacity: (page + 1) * PER_PAGE >= filtered.length ? 0.4 : 1 }}>Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── CREDIT SCORING ───────────────────────────────────────────────────────
const CreditScoring = ({ selectedCustomer }) => {
  const [customer, setCustomer] = useState(selectedCustomer || DB.customers[0]);
  const ai = useMemo(() => computeAIScore(customer), [customer]);

  const modelData = [
    { model: "Logistic Reg", accuracy: 74, auc: 0.78, precision: 72, recall: 71 },
    { model: "Random Forest", accuracy: 82, auc: 0.87, precision: 81, recall: 80 },
    { model: "XGBoost", accuracy: 86, auc: 0.91, precision: 85, recall: 84 },
  ];

  const scoreHistory = [
    { month: "Jan", score: customer.credit_score - 15 },
    { month: "Feb", score: customer.credit_score - 10 },
    { month: "Mar", score: customer.credit_score - 5 },
    { month: "Apr", score: customer.credit_score + 2 },
    { month: "May", score: customer.credit_score - 3 },
    { month: "Jun", score: customer.credit_score },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>AI Credit Scoring Engine</div>
        <div style={{ fontSize: 13, color: "#6b7280" }}>XGBoost + Random Forest ensemble · SHAP explainability</div>
      </div>

      {/* Customer selector */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Select Customer</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {DB.customers.slice(0, 8).map(c => (
            <button key={c.id} onClick={() => setCustomer(c)}
              style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid", fontSize: 11, cursor: "pointer",
                borderColor: customer.id === c.id ? "#1a56db" : "#e5e7eb",
                background: customer.id === c.id ? "#eff6ff" : "#f9fafb",
                color: customer.id === c.id ? "#1a56db" : "#6b7280" }}>
              {c.id.slice(-5)} · {c.credit_score}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Score Cards */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 16 }}>Credit Profile: {customer.id}</div>
          <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 20 }}>
            <ScoreGauge score={customer.credit_score} label="Credit Score" color={customer.credit_score > 750 ? "#10b981" : customer.credit_score > 600 ? "#f59e0b" : "#ef4444"} />
            <ScoreGauge score={ai.aiScore} label="AI Risk Score" color="#1a56db" />
            <ScoreGauge score={Math.round(100 - customer.fraud_score)} label="Trust Score" color="#8b5cf6" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              ["Annual Income", `₹${(customer.income / 100000).toFixed(1)}L`],
              ["Total Debt", `₹${(customer.total_debt / 100000).toFixed(1)}L`],
              ["DTI Ratio", `${(customer.dti * 100).toFixed(1)}%`],
              ["Credit Cards", customer.num_cards],
              ["Avg Transaction", `₹${customer.avg_txn.toFixed(0)}`],
              ["Txn Count", customer.txn_count],
            ].map(([k, v]) => (
              <div key={k} style={{ background: "#f9fafb", borderRadius: 8, padding: "8px 12px" }}>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{k}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Score history + default probability */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Score Trend (6 months)</div>
          <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 12 }}>Default Probability: <strong style={{ color: parseFloat(ai.defaultProb) > 30 ? "#ef4444" : "#10b981" }}>{ai.defaultProb}%</strong></div>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={scoreHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis domain={[customer.credit_score - 30, customer.credit_score + 20]} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#1a56db" strokeWidth={2} dot={{ fill: "#1a56db", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
          <div style={{ marginTop: 14, padding: 14, background: customer.risk === "High" ? "#fef2f2" : customer.risk === "Medium" ? "#fffbeb" : "#f0fdf4", borderRadius: 10, border: `1px solid ${riskColor(customer.risk)}33` }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: riskText(customer.risk) }}>Risk Classification: {customer.risk} Risk</div>
            <div style={{ fontSize: 11, color: "#6b7280", marginTop: 4 }}>
              {customer.risk === "High" ? "⚠️ Requires manual underwriting review. Elevated default risk." :
               customer.risk === "Medium" ? "📋 Standard review process. Moderate risk profile." :
               "✅ Pre-approved pathway. Excellent credit profile."}
            </div>
          </div>
        </div>
      </div>

      {/* Model performance */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 14 }}>ML Model Performance Comparison</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {modelData.map(m => (
            <div key={m.model} style={{ background: "#f9fafb", borderRadius: 10, padding: 14, border: m.model === "XGBoost" ? "2px solid #1a56db" : "1px solid #e5e7eb" }}>
              {m.model === "XGBoost" && <Badge color="#eff6ff" text="#1a56db">Best Model</Badge>}
              <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginTop: 8, marginBottom: 10 }}>{m.model}</div>
              {[["Accuracy", m.accuracy + "%"], ["ROC-AUC", m.auc], ["Precision", m.precision + "%"], ["Recall", m.recall + "%"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12 }}>
                  <span style={{ color: "#6b7280" }}>{k}</span>
                  <span style={{ fontWeight: 600, color: "#111827" }}>{v}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── FRAUD DETECTION ──────────────────────────────────────────────────────
const FraudDetection = () => {
  const highRisk = DB.customers.filter(c => c.fraud_score > 30).sort((a, b) => b.fraud_score - a.fraud_score);
  const fraudTrend = DB.monthly.map(m => ({ ...m, fraud_count: Math.round(m.count * (0.04 + Math.random() * 0.03)) }));

  const rules = [
    { rule: "Transaction Velocity", desc: ">5 txns in 1 hour", triggered: 23, severity: "High" },
    { rule: "Geographic Anomaly", desc: "Txn in 3+ states in 24h", triggered: 12, severity: "High" },
    { rule: "Avg Amount Spike", desc: ">200% above customer mean", triggered: 45, severity: "Medium" },
    { rule: "Non-Chip Transaction", desc: "High-value contactless payment", triggered: 189, severity: "Low" },
    { rule: "Merchant Risk Flag", desc: "High-risk merchant category", triggered: 67, severity: "Medium" },
    { rule: "Night-time Transaction", desc: "Txn between 1–5 AM", triggered: 34, severity: "Low" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>Fraud Detection & Anomaly Engine</div>
        <div style={{ fontSize: 13, color: "#6b7280" }}>Isolation Forest + Rule-based detection · 847 active alerts</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard icon="🚨" label="Active Alerts" value="847" sub="↑ 23 new today" color={COLORS.danger} trend="up" />
        <KpiCard icon="🤖" label="ML Flagged" value="423" sub="Isolation Forest" color={COLORS.warning} />
        <KpiCard icon="📋" label="Rule Flagged" value="370" sub="Business rules" color={COLORS.purple} />
        <KpiCard icon="✅" label="Resolved" value="6,234" sub="This month" color={COLORS.success} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 14 }}>High Fraud Risk Customers</div>
          <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb" }}>
                {["Customer ID", "Credit Score", "Fraud Score", "Anomaly Reason", "Status"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 600, color: "#374151", borderBottom: "1px solid #e5e7eb" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {highRisk.slice(0, 8).map((c, i) => {
                const reason = c.fraud_score > 60 ? "Velocity + Geographic" : c.avg_txn > 4000 ? "High Avg Amount" : c.dti > 0.5 ? "High DTI + Spending" : "Pattern Anomaly";
                return (
                  <tr key={c.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "8px 10px", fontWeight: 600, color: "#1a56db" }}>{c.id}</td>
                    <td style={{ padding: "8px 10px" }}>{c.credit_score}</td>
                    <td style={{ padding: "8px 10px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{ width: 40, height: 5, background: "#fee2e2", borderRadius: 3, overflow: "hidden" }}>
                          <div style={{ width: `${c.fraud_score}%`, height: "100%", background: c.fraud_score > 50 ? "#ef4444" : "#f59e0b" }} />
                        </div>
                        <span style={{ color: c.fraud_score > 50 ? "#ef4444" : "#f59e0b", fontWeight: 700 }}>{c.fraud_score}</span>
                      </div>
                    </td>
                    <td style={{ padding: "8px 10px", color: "#6b7280" }}>{reason}</td>
                    <td style={{ padding: "8px 10px" }}>
                      <Badge color="#fee2e2" text="#991b1b">Under Review</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 14 }}>Detection Rules Status</div>
          {rules.map(r => (
            <div key={r.rule} style={{ marginBottom: 10, padding: "10px 12px", background: "#f9fafb", borderRadius: 8, borderLeft: `3px solid ${r.severity === "High" ? "#ef4444" : r.severity === "Medium" ? "#f59e0b" : "#6b7280"}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#111827" }}>{r.rule}</span>
                <Badge color={r.severity === "High" ? "#fee2e2" : r.severity === "Medium" ? "#fef3c7" : "#f3f4f6"} text={r.severity === "High" ? "#991b1b" : r.severity === "Medium" ? "#92400e" : "#374151"}>{r.severity}</Badge>
              </div>
              <div style={{ fontSize: 11, color: "#6b7280", marginTop: 2 }}>{r.desc} · {r.triggered} triggered</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 14 }}>Fraud Alert Trend</div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={fraudTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="fraud_count" fill="#ef4444" radius={[4, 4, 0, 0]} name="Fraud Alerts" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ─── LOAN ENGINE ──────────────────────────────────────────────────────────
const LoanEngine = ({ selectedCustomer }) => {
  const [customer, setCustomer] = useState(selectedCustomer || DB.customers[0]);
  const ai = useMemo(() => computeAIScore(customer), [customer]);
  const [loanAmount, setLoanAmount] = useState(500000);
  const [tenure, setTenure] = useState(36);

  const emi = Math.round((loanAmount * (ai.interestRate / 1200)) / (1 - Math.pow(1 + ai.interestRate / 1200, -tenure)));

  const approved = DB.customers.filter(c => c.loan_approved).length;
  const rejected = DB.customers.filter(c => !c.loan_approved).length;

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>Loan Approval Engine</div>
        <div style={{ fontSize: 13, color: "#6b7280" }}>Rule-based + ML scoring · Automated decision system</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard icon="✅" label="Approved" value={`${approved}`} sub={`${((approved / DB.customers.length) * 100).toFixed(0)}% approval rate`} color={COLORS.success} />
        <KpiCard icon="❌" label="Rejected" value={`${rejected}`} sub="Manual review queue" color={COLORS.danger} />
        <KpiCard icon="⏳" label="Pending Review" value="142" sub="In underwriting" color={COLORS.warning} />
        <KpiCard icon="💰" label="Avg Loan Size" value="₹8.4L" sub="Median: ₹5.2L" color={COLORS.primary} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Customer analysis */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 12 }}>Loan Eligibility Analysis</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
            {DB.customers.slice(0, 6).map(c => (
              <button key={c.id} onClick={() => setCustomer(c)}
                style={{ padding: "5px 10px", borderRadius: 6, border: "1px solid", fontSize: 11, cursor: "pointer",
                  borderColor: customer.id === c.id ? "#1a56db" : "#e5e7eb",
                  background: customer.id === c.id ? "#eff6ff" : "#f9fafb",
                  color: customer.id === c.id ? "#1a56db" : "#6b7280" }}>
                {c.id.slice(-5)}
              </button>
            ))}
          </div>

          <div style={{ padding: 16, background: ai.approved ? "#f0fdf4" : "#fef2f2", borderRadius: 10, border: `2px solid ${ai.approved ? "#10b981" : "#ef4444"}`, marginBottom: 14, textAlign: "center" }}>
            <div style={{ fontSize: 28 }}>{ai.approved ? "✅" : "❌"}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: ai.approved ? "#065f46" : "#991b1b", marginTop: 4 }}>
              {ai.approved ? "LOAN APPROVED" : "LOAN DECLINED"}
            </div>
            <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{customer.id}</div>
          </div>

          {[
            ["Credit Score", customer.credit_score, customer.credit_score >= 650 ? "✅" : "❌", "≥ 650 required"],
            ["DTI Ratio", `${(customer.dti * 100).toFixed(1)}%`, customer.dti < 0.6 ? "✅" : "❌", "< 60% required"],
            ["Fraud Score", customer.fraud_score, customer.fraud_score < 60 ? "✅" : "❌", "< 60 required"],
            ["AI Risk Score", ai.aiScore, ai.aiScore > 40 ? "✅" : "❌", "> 40 required"],
          ].map(([k, v, icon, req]) => (
            <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f3f4f6", fontSize: 13 }}>
              <span style={{ color: "#6b7280" }}>{k}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontWeight: 600 }}>{v}</span>
                <span>{icon}</span>
                <span style={{ fontSize: 11, color: "#9ca3af" }}>{req}</span>
              </div>
            </div>
          ))}

          <div style={{ marginTop: 14, background: "#f8fafc", borderRadius: 8, padding: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>Recommended Terms</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
              <div><div style={{ fontSize: 11, color: "#9ca3af" }}>Max Loan Amount</div><div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>₹{(ai.recommendedLoan / 100000).toFixed(1)}L</div></div>
              <div><div style={{ fontSize: 11, color: "#9ca3af" }}>Interest Rate</div><div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{ai.interestRate}% p.a.</div></div>
            </div>
          </div>
        </div>

        {/* EMI Calculator */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 16 }}>EMI Calculator</div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b7280", marginBottom: 6 }}>
              <span>Loan Amount</span><span style={{ fontWeight: 600, color: "#111827" }}>₹{(loanAmount / 100000).toFixed(1)}L</span>
            </div>
            <input type="range" min={100000} max={5000000} step={50000} value={loanAmount} onChange={e => setLoanAmount(+e.target.value)} style={{ width: "100%" }} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b7280", marginBottom: 6 }}>
              <span>Tenure</span><span style={{ fontWeight: 600, color: "#111827" }}>{tenure} months</span>
            </div>
            <input type="range" min={12} max={84} step={6} value={tenure} onChange={e => setTenure(+e.target.value)} style={{ width: "100%" }} />
          </div>

          <div style={{ background: "linear-gradient(135deg, #1a56db, #1d4ed8)", borderRadius: 12, padding: 20, color: "#fff", textAlign: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 13, opacity: 0.8 }}>Monthly EMI</div>
            <div style={{ fontSize: 36, fontWeight: 700, margin: "4px 0" }}>₹{emi.toLocaleString()}</div>
            <div style={{ fontSize: 12, opacity: 0.7 }}>at {ai.interestRate}% p.a. for {tenure} months</div>
          </div>

          {[
            ["Principal", `₹${(loanAmount / 100000).toFixed(1)}L`],
            ["Total Interest", `₹${((emi * tenure - loanAmount) / 100000).toFixed(2)}L`],
            ["Total Payment", `₹${((emi * tenure) / 100000).toFixed(2)}L`],
            ["Processing Fee", `₹${Math.round(loanAmount * 0.01).toLocaleString()}`],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #f3f4f6", fontSize: 13 }}>
              <span style={{ color: "#6b7280" }}>{k}</span>
              <span style={{ fontWeight: 600, color: "#111827" }}>{v}</span>
            </div>
          ))}

          <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Loan Portfolio Breakdown</div>
            <ResponsiveContainer width="100%" height={120}>
              <PieChart>
                <Pie data={[{ name: "Approved", value: approved }, { name: "Rejected", value: rejected }]} cx="50%" cy="50%" innerRadius={30} outerRadius={50} dataKey="value">
                  <Cell fill="#10b981" /><Cell fill="#ef4444" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── EXPLAINABLE AI ───────────────────────────────────────────────────────
const ExplainableAI = () => {
  const [customer, setCustomer] = useState(DB.customers[0]);
  const ai = useMemo(() => computeAIScore(customer), [customer]);

  const globalFeatures = [
    { feature: "Credit Score", importance: 34.2 },
    { feature: "Debt-to-Income", importance: 22.8 },
    { feature: "Fraud Risk", importance: 15.4 },
    { feature: "Txn Frequency", importance: 11.3 },
    { feature: "Avg Txn Amount", importance: 8.9 },
    { feature: "Num Cards", importance: 7.4 },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>Explainable AI (XAI) Module</div>
        <div style={{ fontSize: 13, color: "#6b7280" }}>SHAP values · Global & local explanations · Model transparency</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Global importance */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Global Feature Importance</div>
          <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 16 }}>SHAP mean |value| across all predictions</div>
          {globalFeatures.map(f => (
            <div key={f.feature} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: "#374151", fontWeight: 500 }}>{f.feature}</span>
                <span style={{ color: "#6b7280" }}>{f.importance}%</span>
              </div>
              <div style={{ height: 8, background: "#f3f4f6", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: `${f.importance}%`, height: "100%", background: `linear-gradient(90deg, #1a56db, #8b5cf6)`, borderRadius: 4, transition: "width 0.4s ease" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Local SHAP */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Local Explanation: {customer.id}</div>
          <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 10 }}>Why was this customer scored {ai.aiScore}/100?</div>
          <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
            {DB.customers.slice(0, 6).map(c => (
              <button key={c.id} onClick={() => setCustomer(c)}
                style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid", fontSize: 11, cursor: "pointer",
                  borderColor: customer.id === c.id ? "#1a56db" : "#e5e7eb",
                  background: customer.id === c.id ? "#eff6ff" : "#f9fafb", color: customer.id === c.id ? "#1a56db" : "#6b7280" }}>
                {c.id.slice(-5)}
              </button>
            ))}
          </div>
          {ai.shapValues.map(s => (
            <div key={s.feature} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                <span style={{ color: "#374151", fontWeight: 500 }}>{s.feature}</span>
                <span style={{ color: s.value > 0 ? "#10b981" : "#ef4444", fontWeight: 700 }}>{s.value > 0 ? "+" : ""}{s.value.toFixed(1)}</span>
              </div>
              <div style={{ height: 6, background: "#f3f4f6", borderRadius: 3, overflow: "hidden", position: "relative" }}>
                <div style={{
                  position: "absolute", top: 0, height: "100%", borderRadius: 3,
                  background: s.value > 0 ? "#10b981" : "#ef4444",
                  left: s.value > 0 ? "50%" : `${50 + s.value * 1.2}%`,
                  width: `${Math.abs(s.value) * 1.2}%`
                }} />
                <div style={{ position: "absolute", top: 0, left: "50%", width: 1, height: "100%", background: "#d1d5db" }} />
              </div>
            </div>
          ))}
          <div style={{ marginTop: 14, padding: 12, background: "#f8fafc", borderRadius: 8, fontSize: 12 }}>
            <div style={{ fontWeight: 600, color: "#374151", marginBottom: 6 }}>AI Decision Reasoning:</div>
            <ul style={{ margin: 0, paddingLeft: 16, color: "#6b7280", lineHeight: 1.8 }}>
              {customer.credit_score < 650 && <li>Low credit score ({customer.credit_score}) is the primary risk driver</li>}
              {customer.dti > 0.5 && <li>High debt burden ({(customer.dti * 100).toFixed(0)}% DTI) reduces repayment capacity</li>}
              {customer.fraud_score > 30 && <li>Elevated fraud score ({customer.fraud_score}) indicates behavioral anomalies</li>}
              {customer.credit_score >= 750 && <li>Strong credit history supports low-risk classification</li>}
              {customer.dti < 0.3 && <li>Healthy debt-to-income ratio improves eligibility</li>}
              {customer.txn_count > 8 && <li>Active transaction history ({customer.txn_count} txns) indicates creditworthiness</li>}
            </ul>
          </div>
        </div>
      </div>

      {/* Feature correlation matrix */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginTop: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 14 }}>Radar: Customer Risk Profile vs. Ideal Borrower</div>
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={[
            { subject: "Credit Score", customer: Math.round((customer.credit_score / 900) * 100), ideal: 90 },
            { subject: "Low DTI", customer: Math.round((1 - customer.dti) * 100), ideal: 80 },
            { subject: "Low Fraud", customer: Math.round(100 - customer.fraud_score), ideal: 95 },
            { subject: "Txn Activity", customer: Math.min(100, customer.txn_count * 5), ideal: 70 },
            { subject: "Income Level", customer: Math.min(100, Math.round(customer.income / 30000)), ideal: 75 },
            { subject: "AI Score", customer: ai.aiScore, ideal: 85 },
          ]}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
            <Radar name="Customer" dataKey="customer" stroke="#1a56db" fill="#1a56db" fillOpacity={0.2} strokeWidth={2} />
            <Radar name="Ideal Borrower" dataKey="ideal" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} strokeDasharray="5 5" />
            <Legend />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ─── KYC MODULE ───────────────────────────────────────────────────────────
const KYCModule = () => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ pan: "", aadhaar: "", name: "", dob: "", income: "", employment: "", city: "", state: "" });
  const [verified, setVerified] = useState({ pan: false, aadhaar: false });
  const [loading, setLoading] = useState({});

  const simulate = (field) => {
    setLoading(l => ({ ...l, [field]: true }));
    setTimeout(() => {
      setLoading(l => ({ ...l, [field]: false }));
      setVerified(v => ({ ...v, [field]: true }));
    }, 1200);
  };

  const steps = ["Identity", "Financial", "Verification", "Summary"];

  const kycScore = Math.round(
    (verified.pan ? 30 : 0) + (verified.aadhaar ? 30 : 0) +
    (form.income ? 20 : 0) + (form.employment ? 20 : 0)
  );

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>KYC Customer Onboarding</div>
        <div style={{ fontSize: 13, color: "#6b7280" }}>PAN · Aadhaar · Income verification · Identity risk scoring</div>
      </div>

      {/* Stepper */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div onClick={() => setStep(i)} style={{
                width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                background: step > i ? "#10b981" : step === i ? "#1a56db" : "#e5e7eb",
                color: step >= i ? "#fff" : "#6b7280", fontSize: 13, fontWeight: 700, cursor: "pointer"
              }}>{step > i ? "✓" : i + 1}</div>
              <div style={{ fontSize: 11, color: step === i ? "#1a56db" : "#6b7280", marginTop: 4, whiteSpace: "nowrap" }}>{s}</div>
            </div>
            {i < steps.length - 1 && <div style={{ flex: 1, height: 2, background: step > i ? "#10b981" : "#e5e7eb", margin: "0 8px", marginBottom: 16 }} />}
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
        {step === 0 && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#374151", marginBottom: 16 }}>Identity Documents</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[["Full Name", "name", "text"], ["Date of Birth", "dob", "date"], ["City", "city", "text"], ["State", "state", "text"]].map(([l, k, t]) => (
                <div key={k}>
                  <div style={{ fontSize: 12, color: "#374151", fontWeight: 500, marginBottom: 5 }}>{l}</div>
                  <input type={t} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))}
                    style={{ width: "100%", padding: "9px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
                </div>
              ))}
              <div>
                <div style={{ fontSize: 12, color: "#374151", fontWeight: 500, marginBottom: 5 }}>PAN Number</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input value={form.pan} onChange={e => setForm(f => ({ ...f, pan: e.target.value.toUpperCase() }))} placeholder="ABCDE1234F"
                    style={{ flex: 1, padding: "9px 12px", border: `1px solid ${verified.pan ? "#10b981" : "#d1d5db"}`, borderRadius: 8, fontSize: 13 }} />
                  <button onClick={() => simulate("pan")} disabled={!form.pan || loading.pan}
                    style={{ padding: "9px 14px", background: verified.pan ? "#10b981" : "#1a56db", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap" }}>
                    {loading.pan ? "…" : verified.pan ? "✓ Verified" : "Verify"}
                  </button>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: "#374151", fontWeight: 500, marginBottom: 5 }}>Aadhaar Number</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input value={form.aadhaar} onChange={e => setForm(f => ({ ...f, aadhaar: e.target.value }))} placeholder="XXXX XXXX XXXX"
                    style={{ flex: 1, padding: "9px 12px", border: `1px solid ${verified.aadhaar ? "#10b981" : "#d1d5db"}`, borderRadius: 8, fontSize: 13 }} />
                  <button onClick={() => simulate("aadhaar")} disabled={!form.aadhaar || loading.aadhaar}
                    style={{ padding: "9px 14px", background: verified.aadhaar ? "#10b981" : "#1a56db", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap" }}>
                    {loading.aadhaar ? "…" : verified.aadhaar ? "✓ Verified" : "Verify"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#374151", marginBottom: 16 }}>Financial & Employment Details</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[["Annual Income (₹)", "income", "number"], ["Employment Type", "employment", "text"]].map(([l, k, t]) => (
                <div key={k}>
                  <div style={{ fontSize: 12, color: "#374151", fontWeight: 500, marginBottom: 5 }}>{l}</div>
                  <input type={t} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))}
                    style={{ width: "100%", padding: "9px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, padding: 14, background: "#eff6ff", borderRadius: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1a56db" }}>Income Verification Checklist</div>
              {["Last 3 months bank statement", "ITR for last 2 years", "Form 16 / Salary slips", "GST returns (if applicable)"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, fontSize: 12, color: "#374151" }}>
                  <span style={{ color: "#10b981" }}>✓</span> {item}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#374151", marginBottom: 16 }}>Verification Status</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { label: "PAN Verification", status: verified.pan, detail: "Income Tax Dept API" },
                { label: "Aadhaar Validation", status: verified.aadhaar, detail: "UIDAI API Gateway" },
                { label: "CIBIL Check", status: true, detail: "Score: 703 (Good)" },
                { label: "Fraud Blacklist", status: true, detail: "RBI & CERSAI Clear" },
                { label: "Address Verification", status: form.city !== "", detail: form.city || "Pending" },
                { label: "Employment Check", status: form.employment !== "", detail: form.employment || "Pending" },
              ].map(v => (
                <div key={v.label} style={{ background: v.status ? "#f0fdf4" : "#fef9c3", borderRadius: 10, padding: 14, border: `1px solid ${v.status ? "#bbf7d0" : "#fde68a"}` }}>
                  <div style={{ fontSize: 20, marginBottom: 6 }}>{v.status ? "✅" : "⏳"}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{v.label}</div>
                  <div style={{ fontSize: 11, color: "#6b7280", marginTop: 4 }}>{v.detail}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{kycScore >= 80 ? "🎉" : kycScore >= 50 ? "📋" : "⚠️"}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>KYC Trust Score: {kycScore}/100</div>
            <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4, marginBottom: 20 }}>
              {kycScore >= 80 ? "High Trust — Eligible for instant loan processing" : kycScore >= 50 ? "Medium Trust — Standard review required" : "Low Trust — Additional documentation needed"}
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
              <ScoreGauge score={kycScore} label="KYC Score" color={kycScore >= 80 ? "#10b981" : kycScore >= 50 ? "#f59e0b" : "#ef4444"} />
              <ScoreGauge score={verified.pan && verified.aadhaar ? 85 : 40} label="Identity Score" color="#1a56db" />
              <ScoreGauge score={25} label="Fraud Risk" color="#8b5cf6" />
            </div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
          <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
            style={{ padding: "10px 20px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, cursor: step === 0 ? "not-allowed" : "pointer", opacity: step === 0 ? 0.4 : 1 }}>
            ← Back
          </button>
          <button onClick={() => setStep(s => Math.min(3, s + 1))} disabled={step === 3}
            style={{ padding: "10px 24px", background: "#1a56db", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, cursor: step === 3 ? "not-allowed" : "pointer", opacity: step === 3 ? 0.4 : 1 }}>
            {step === 2 ? "Complete KYC" : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── ANALYTICS ────────────────────────────────────────────────────────────
const Analytics = () => {
  const segmentData = [
    { segment: "Prime", count: 1420, avgScore: 810, avgIncome: 850000, defaultRate: 1.2 },
    { segment: "Near-Prime", count: 2180, avgScore: 710, avgIncome: 620000, defaultRate: 4.8 },
    { segment: "Sub-Prime", count: 980, avgScore: 580, avgIncome: 380000, defaultRate: 12.4 },
    { segment: "Deep Sub-Prime", count: 361, avgScore: 480, avgIncome: 220000, defaultRate: 28.1 },
  ];

  const cohortData = DB.monthly.map((m, i) => ({
    ...m,
    approval_rate: 65 + Math.sin(i) * 5,
    default_rate: 4 + Math.cos(i) * 1.5,
  }));

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>Advanced Analytics & Reporting</div>
        <div style={{ fontSize: 13, color: "#6b7280" }}>Customer segmentation · Cohort analysis · Portfolio health</div>
      </div>

      {/* Customer segments */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 14 }}>Customer Segmentation (Risk Bands)</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
          {segmentData.map((s, i) => (
            <div key={s.segment} style={{ background: ["#eff6ff", "#f0fdf4", "#fffbeb", "#fef2f2"][i], borderRadius: 10, padding: 14, border: `1px solid ${["#bfdbfe", "#bbf7d0", "#fde68a", "#fecaca"][i]}` }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{s.segment}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: ["#1a56db", "#10b981", "#f59e0b", "#ef4444"][i], margin: "6px 0" }}>{s.count.toLocaleString()}</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>Avg Score: {s.avgScore}</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>Default Rate: {s.defaultRate}%</div>
            </div>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={segmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="segment" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="count" fill="#1a56db" radius={[4, 4, 0, 0]} name="Customers" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Cohort & trends */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 14 }}>Approval vs Default Rate Trend</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={cohortData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={v => [v.toFixed(1) + "%"]} />
              <Line dataKey="approval_rate" stroke="#10b981" strokeWidth={2} dot={false} name="Approval Rate %" />
              <Line dataKey="default_rate" stroke="#ef4444" strokeWidth={2} dot={false} name="Default Rate %" />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 14 }}>State-wise Portfolio Health</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={Object.entries(DB.state_risk).map(([s, v]) => ({ state: s.slice(0, 8), score: v, health: v - 690 }))} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis type="number" tick={{ fontSize: 10 }} />
              <YAxis dataKey="state" type="category" tick={{ fontSize: 10 }} width={70} />
              <Tooltip formatter={v => [v + " pts above 690", "Score Delta"]} />
              <Bar dataKey="health" fill="#8b5cf6" radius={[0, 4, 4, 0]} name="Above 690" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Export section */}
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginTop: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 12 }}>Export & Reporting</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {[
            ["📊 Power BI Report", "#1a56db"],
            ["📋 Customer CSV", "#10b981"],
            ["📈 Risk Dashboard", "#8b5cf6"],
            ["🔍 Audit Log", "#f59e0b"],
            ["📄 PDF Summary", "#ef4444"],
          ].map(([label, color]) => (
            <button key={label} style={{ padding: "10px 18px", background: "#fff", border: `1px solid ${color}30`, borderRadius: 8, color, fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
              {label}
            </button>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: 12, background: "#f8fafc", borderRadius: 8, fontSize: 12, color: "#6b7280" }}>
          📡 API endpoints available for Power BI integration: <code style={{ background: "#e5e7eb", padding: "2px 6px", borderRadius: 4 }}>GET /api/v1/reports/credit-summary</code> · <code style={{ background: "#e5e7eb", padding: "2px 6px", borderRadius: 4 }}>GET /api/v1/analytics/cohort</code>
        </div>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [active, setActive] = useState("dashboard");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const handleSelectCustomer = (c) => {
    setSelectedCustomer(c);
    setActive("credit");
  };

  if (!user) return <LoginPage onLogin={u => setUser(u)} />;

  const renderPage = () => {
    switch (active) {
      case "dashboard": return <Dashboard />;
      case "customers": return <Customers onSelectCustomer={handleSelectCustomer} />;
      case "credit": return <CreditScoring selectedCustomer={selectedCustomer} />;
      case "fraud": return <FraudDetection />;
      case "loans": return <LoanEngine selectedCustomer={selectedCustomer} />;
      case "xai": return <ExplainableAI />;
      case "kyc": return <KYCModule />;
      case "analytics": return <Analytics />;
      default: return <Dashboard />;
    }
  };

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif", background: "#f8fafc", minHeight: "100vh" }}>
      <Sidebar active={active} setActive={setActive} user={user} onLogout={() => setUser(null)} />
      <div style={{ marginLeft: 220, padding: "24px 28px", minHeight: "100vh" }}>
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, background: "#fff", borderRadius: 12, padding: "12px 20px", border: "1px solid #e5e7eb" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 8, height: 8, background: "#10b981", borderRadius: "50%", boxShadow: "0 0 0 3px #d1fae5" }} />
            <span style={{ fontSize: 12, color: "#10b981", fontWeight: 600 }}>Live</span>
            <span style={{ fontSize: 12, color: "#9ca3af" }}>|</span>
            <span style={{ fontSize: 12, color: "#6b7280" }}>FinScore AI Platform · India NBFC Edition · v2.4.1</span>
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "#6b7280" }}>🔔 <Badge color="#fee2e2" text="#991b1b">3 alerts</Badge></span>
            <span style={{ fontSize: 12, color: "#6b7280" }}>Logged in as <strong>{user.role}</strong></span>
          </div>
        </div>
        {renderPage()}
      </div>
    </div>
  );
}
