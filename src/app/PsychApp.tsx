import React from "react";
import { useState } from "react";
import { motion } from "motion/react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip as RChart, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, RadialBarChart, RadialBar,
} from "recharts";
import {
  Home, Users, Calendar, FileText, Brain,
  ChevronLeft, ChevronRight, Check, X, Plus, Star,
  AlertTriangle, CheckCircle, TrendingUp, TrendingDown,
  Phone, MessageCircle, Send, Clock, Bell,
  Activity, Shield, Heart, Smile, Frown, Meh,
} from "lucide-react";
import type { Theme, PsychScreen, PsychTab, Language, NotificationItem, ChatMessage, UserProfile, Role } from "./shared";
import { HomeBar, ROLES, getTranslation } from "./shared";

// ─── Brand ───────────────────────────────────────────────────────────────────
const PC = "#5AC8FA";   // primary teal
const PD = "#0A2540";   // dark navy

// ─── Data ─────────────────────────────────────────────────────────────────────
type RiskLevel = "high"|"medium"|"low";
type PatientStatus = "critical"|"at-risk"|"monitoring"|"stable";

interface Patient {
  id:string; name:string; age:number; avatar:string; grade:string;
  parent:string; parentPhone:string; parentAvatar:string;
  lastSession:string; nextSession:string;
  status:PatientStatus; riskLevel:RiskLevel;
  moodScore:number; anxietyScore:number; depressionScore:number;
  behaviorScore:number; overallScore:number;
  notes:string; sessions:number;
}

const PATIENTS: Patient[] = [
  { id:"p1", name:"Phạm Thị Hương", age:10, avatar:"🦋", grade:"Lớp 4",
    parent:"Phạm Văn Đức",    parentPhone:"0934 567 890", parentAvatar:"👨",
    lastSession:"12/06/2026", nextSession:"26/06/2026",
    status:"critical", riskLevel:"high",
    moodScore:35, anxietyScore:82, depressionScore:70, behaviorScore:45, overallScore:38,
    notes:"Lo âu cao, thu mình, giảm tập trung. Cần theo dõi sát.", sessions:8 },
  { id:"p2", name:"Trần Bảo An", age:7, avatar:"🐼", grade:"Lớp 2",
    parent:"Trần Văn Nam",    parentPhone:"0912 345 678", parentAvatar:"👨",
    lastSession:"08/06/2026", nextSession:"22/06/2026",
    status:"at-risk", riskLevel:"medium",
    moodScore:52, anxietyScore:58, depressionScore:34, behaviorScore:64, overallScore:57,
    notes:"Nhút nhát, khó hòa nhập. Đang cải thiện dần.", sessions:5 },
  { id:"p3", name:"Nguyễn Minh Khoa", age:9, avatar:"🦊", grade:"Lớp 3",
    parent:"Nguyễn Thị Lan",  parentPhone:"0901 234 567", parentAvatar:"👩",
    lastSession:"10/06/2026", nextSession:"24/06/2026",
    status:"monitoring", riskLevel:"low",
    moodScore:78, anxietyScore:22, depressionScore:15, behaviorScore:82, overallScore:79,
    notes:"Phát triển tốt, năng động sáng tạo.", sessions:3 },
  { id:"p4", name:"Lê Minh Tú", age:8, avatar:"🐸", grade:"Lớp 3",
    parent:"Lê Thị Mai",      parentPhone:"0923 456 789", parentAvatar:"👩",
    lastSession:"05/06/2026", nextSession:"19/06/2026",
    status:"stable", riskLevel:"low",
    moodScore:88, anxietyScore:18, depressionScore:10, behaviorScore:90, overallScore:86,
    notes:"Sức khỏe tâm lý tốt, tự tin và vui vẻ.", sessions:2 },
];

const MOOD_HISTORY = [
  { day:"T2", huong:3, an:6, khoa:8, tu:9 },
  { day:"T3", huong:4, an:5, khoa:7, tu:8 },
  { day:"T4", huong:3, an:6, khoa:8, tu:9 },
  { day:"T5", huong:2, an:7, khoa:9, tu:9 },
  { day:"T6", huong:4, an:6, khoa:7, tu:8 },
  { day:"T7", huong:5, an:7, khoa:8, tu:9 },
  { day:"CN", huong:4, an:6, khoa:8, tu:8 },
];

const BEHAVIOR_DATA = [
  { cat:"Học tập",  huong:45, an:62, khoa:85, tu:90 },
  { cat:"Xã hội",   huong:38, an:55, khoa:78, tu:88 },
  { cat:"Cảm xúc",  huong:30, an:60, khoa:75, tu:87 },
  { cat:"Thể chất", huong:55, an:70, khoa:88, tu:92 },
];

const SESSIONS_TODAY = [
  { time:"09:00", patient:"p4", type:"Cá nhân",   duration:45, status:"done"    },
  { time:"10:00", patient:"p3", type:"Cá nhân",   duration:45, status:"done"    },
  { time:"14:00", patient:"p2", type:"Gia đình",   duration:60, status:"upcoming"},
  { time:"15:30", patient:"p1", type:"Cá nhân",   duration:60, status:"upcoming"},
];

const ASSESSMENTS_LIST = [
  { id:"a1", patientId:"p1", type:"Đánh giá lo âu (SCARED)", date:"12/06/2026", score:82, interpretation:"Lo âu cao",  color:"#FF3B30" },
  { id:"a2", patientId:"p2", type:"SDQ – Điểm mạnh & Khó khăn", date:"08/06/2026", score:58, interpretation:"Ranh giới",color:"#FF9500" },
  { id:"a3", patientId:"p3", type:"Đánh giá hành vi tổng quát", date:"10/06/2026", score:22, interpretation:"Bình thường",color:"#34C759" },
  { id:"a4", patientId:"p4", type:"Kiểm tra tâm lý tổng quát",  date:"05/06/2026", score:14, interpretation:"Tốt",       color:"#34C759" },
];

const SDQ_QUESTIONS = [
  { id:"q1", text:"Trẻ hay lo lắng, thường xuyên sợ hãi và căng thẳng",                  category:"emotion" },
  { id:"q2", text:"Trẻ thường xuyên không vui, buồn bã hoặc khóc",                        category:"emotion" },
  { id:"q3", text:"Trẻ dễ mất bình tĩnh, hay tức giận hoặc cáu kỉnh",                     category:"conduct" },
  { id:"q4", text:"Trẻ khó tập trung, hay mất chú ý và mơ màng",                          category:"hyperactivity" },
  { id:"q5", text:"Trẻ ít có bạn bè hoặc chơi một mình nhiều hơn với người khác",          category:"peer" },
  { id:"q6", text:"Trẻ hòa đồng tốt với trẻ em cùng tuổi",                                category:"prosocial" },
  { id:"q7", text:"Trẻ hay tranh giành đồ chơi, hay hiếp đáp hoặc ăn hiếp trẻ khác",     category:"conduct" },
  { id:"q8", text:"Trẻ tử tế với người nhỏ hơn và sẵn lòng chia sẻ",                    category:"prosocial" },
];

const RISK_FACTORS: Record<string, string[]> = {
  p1: ["Lo âu nghiêm trọng (82/100)","Điểm trầm cảm cao (70/100)","Thu mình khỏi bạn bè","Khó ngủ, ác mộng","Giảm hứng thú học tập"],
  p2: ["Lo âu vừa (58/100)","Nhút nhát quá mức","Khó khăn khi xa bố mẹ","Ho nhẹ tái phát (stress liên quan)"],
  p3: ["Theo dõi định kỳ","Năng động nhưng cần cân bằng"],
  p4: ["Không có yếu tố nguy cơ"],
};

const REPORT_HISTORY = [
  { id:"r1", patientId:"p1", title:"Báo cáo tháng 6 – Phạm Thị Hương", type:"monthly", date:"12/06/2026", pages:4 },
  { id:"r2", patientId:"p2", title:"Tiến độ tháng 6 – Trần Bảo An",   type:"progress",date:"08/06/2026", pages:3 },
  { id:"r3", patientId:"p3", title:"Đánh giá định kỳ – Minh Khoa",     type:"periodic", date:"10/06/2026", pages:2 },
];

const MOOD_OPTIONS = [
  { val:9, emoji:"😄", label:"Rất vui" },
  { val:7, emoji:"😊", label:"Vui"      },
  { val:5, emoji:"😐", label:"Bình thường" },
  { val:3, emoji:"😔", label:"Buồn"    },
  { val:1, emoji:"😢", label:"Rất buồn" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function riskColor(r: RiskLevel) {
  return r==="high"?"#FF3B30":r==="medium"?"#FF9500":"#34C759";
}
function riskLabel(r: RiskLevel) {
  return r==="high"?"Nguy cơ cao":r==="medium"?"Nguy cơ trung bình":"Nguy cơ thấp";
}
function statusLabel(s: PatientStatus) {
  return s==="critical"?"Nguy kịch":s==="at-risk"?"Cần chú ý":s==="monitoring"?"Theo dõi":"Ổn định";
}
function scoreColor(n: number) {
  return n>=75?"#34C759":n>=50?"#FF9500":"#FF3B30";
}

function ScoreGauge({ score, color, size=88 }: { score:number; color:string; size?:number }) {
  const r = size/2 - 9;
  const circ = 2*Math.PI*r;
  const dash = (score/100)*circ;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#F2F2F7" strokeWidth="9"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="9"
        strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`} style={{ transition:"stroke-dasharray 0.8s ease" }}/>
      <text x={size/2} y={size/2+7} textAnchor="middle" fontSize="20" fontWeight="800" fill={color}>{score}</text>
    </svg>
  );
}

function RiskBadge({ level }: { level: RiskLevel }) {
  const c = riskColor(level);
  return <span style={{ fontSize:10, fontWeight:700, color:c, background:`${c}15`, padding:"3px 9px", borderRadius:10 }}>{riskLabel(level)}</span>;
}

function StatusBadge({ status }: { status: PatientStatus }) {
  const c = status==="critical"?"#FF3B30":status==="at-risk"?"#FF9500":status==="monitoring"?PC:"#34C759";
  return <span style={{ fontSize:10, fontWeight:700, color:c, background:`${c}15`, padding:"3px 9px", borderRadius:10 }}>{statusLabel(status)}</span>;
}

function PBtn({ label, onClick, color=PC, full=true }: { label:string; onClick:()=>void; color?:string; full?:boolean }) {
  return (
    <button onClick={onClick} style={{ width:full?"100%":"auto", height:50, borderRadius:14, background:`linear-gradient(135deg,${color},${color}CC)`, border:"none", cursor:"pointer", color:"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit", paddingLeft:full?0:24, paddingRight:full?0:24, boxShadow:`0 4px 16px ${color}40`, transition:"transform 0.12s" }}
      onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.97)"}}
      onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
      {label}
    </button>
  );
}

function BackHeader({ title, sub, onBack }: { title:string; sub?:string; onBack:()=>void }) {
  return (
    <div style={{ background:`linear-gradient(145deg,${PD},#1A3A5C)`, padding:"52px 20px 20px" }}>
      <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:5, background:"rgba(255,255,255,0.12)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
        <ChevronLeft style={{ width:15, height:15 }}/> Trở về
      </button>
      <div style={{ fontSize:22, fontWeight:800, color:"#FFF" }}>{title}</div>
      {sub && <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginTop:3 }}>{sub}</div>}
    </div>
  );
}

// ─── Tab Bar ──────────────────────────────────────────────────────────────────
function PsychTabBar({ tab, onTab }: { tab:PsychTab; onTab:(t:PsychTab)=>void }) {
  const tabs: {id:PsychTab; Icon:React.ElementType; label:string}[] = [
    { id:"home",     Icon:Home,     label:"Tổng quan" },
    { id:"patients", Icon:Users,    label:"Bệnh nhân" },
    { id:"schedule", Icon:Calendar, label:"Lịch khám"  },
    { id:"reports",  Icon:FileText, label:"Báo cáo"   },
  ];
  return (
    <div style={{ display:"flex", background:"rgba(255,255,255,0.97)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(0,0,0,0.08)", padding:"8px 0 0", flexShrink:0 }}>
      {tabs.map(t=>{
        const active = tab===t.id;
        return (
          <button key={t.id} onClick={()=>onTab(t.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, background:"none", border:"none", cursor:"pointer", padding:"4px 0 12px", fontFamily:"inherit" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.9)"}}
            onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:42, height:28, borderRadius:14, background:active?`${PC}18`:"transparent", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <t.Icon style={{ width:21, height:21, color:active?PC:"#8E8E93" }}/>
            </div>
            <span style={{ fontSize:10, fontWeight:active?700:400, color:active?PC:"#8E8E93" }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Screens ──────────────────────────────────────────────────────────────────

function PsychHomeScreen({ navigate, profiles, lang, notifications }: { navigate:(s:PsychScreen,t?:PsychTab)=>void; profiles: Record<Role, UserProfile>; lang: Language; notifications: NotificationItem[] }) {
  const highRisk = PATIENTS.filter(p=>p.riskLevel==="high").length;
  const todayDone = SESSIONS_TODAY.filter(s=>s.status==="done").length;
  const todayUpcoming = SESSIONS_TODAY.filter(s=>s.status==="upcoming").length;
  const psychNotes = notifications.filter(n => n.role === "psychologist" || n.role === "all");
  const unreadCount = psychNotes.filter(n => !n.read).length;

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      {/* Header */}
      <div style={{ background:`linear-gradient(145deg,${PD} 0%,#1A3A5C 60%,${PC}80 100%)`, padding:"52px 20px 24px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:18 }}>
          <div>
            <div style={{ fontSize:12, color:`${PC}`, letterSpacing:1, textTransform:"uppercase" }}>{lang === "vi" ? "CHUYÊN GIA TÂM LÝ" : "PSYCHOLOGIST"}</div>
            <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginTop:3 }}>{profiles.psychologist.name}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.65)", marginTop:2 }}>
              {new Date().toLocaleDateString("vi-VN",{weekday:"long",day:"2-digit",month:"2-digit",year:"numeric"})}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => navigate("psych-notifications")} style={{ width:36, height:36, borderRadius:18, background:"rgba(255,255,255,0.15)", border:"2px solid rgba(255,255,255,0.3)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
              <Bell style={{ width:18, height:18, color:"#FFF" }}/>
              {unreadCount > 0 && (
                <div style={{ position:"absolute", top:-2, right:-2, width:14, height:14, borderRadius:7, background:"#FF3B30", border:"2.5px solid #5AC8FA", display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, color:"#FFF", fontWeight:"bold" }}>
                  {unreadCount}
                </div>
              )}
            </button>
            <button onClick={() => navigate("psych-profile")} style={{ width:36, height:36, borderRadius:18, background:"rgba(255,255,255,0.15)", border:"2px solid rgba(255,255,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, cursor:"pointer" }}>{profiles.psychologist.avatar || "🧠"}</button>
          </div>
        </div>
        {/* KPI strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
          {[
            { val:`${highRisk}`, label:"Nguy cơ cao",   icon:"🔴", color:"#FF6B6B" },
            { val:`${todayDone}`, label:"Ca hôm nay",    icon:"✅", color:"#A5FF78" },
            { val:`${PATIENTS.length}`, label:"Bệnh nhân",  icon:"👥", color:"#FFF"   },
          ].map(s=>(
            <div key={s.label} style={{ background:"rgba(255,255,255,0.1)", borderRadius:14, padding:"12px 10px", textAlign:"center", border:`1px solid rgba(255,255,255,0.15)` }}>
              <div style={{ fontSize:22, fontWeight:800, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.7)", marginTop:3 }}>{s.icon} {s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Risk alert */}
        {highRisk > 0 && (
          <div style={{ background:"rgba(255,59,48,0.08)", border:"2px solid rgba(255,59,48,0.25)", borderRadius:16, padding:"14px 16px", marginBottom:14, display:"flex", alignItems:"center", gap:12 }}>
            <AlertTriangle style={{ width:22, height:22, color:"#FF3B30", flexShrink:0 }}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, color:"#FF3B30" }}>{highRisk} bệnh nhân cần chú ý khẩn</div>
              <div style={{ fontSize:12, color:"#6C6C70" }}>Phạm Thị Hương – lo âu nghiêm trọng</div>
            </div>
            <button onClick={()=>navigate("risk-detection","reports")} style={{ height:32, paddingLeft:12, paddingRight:12, borderRadius:10, background:"#FF3B30", border:"none", cursor:"pointer", color:"#FFF", fontSize:11, fontWeight:700, fontFamily:"inherit" }}>Xem →</button>
          </div>
        )}

        {/* Today's sessions */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>Lịch hôm nay</div>
          <button onClick={()=>navigate("scheduling","schedule")} style={{ background:"none", border:"none", cursor:"pointer", color:PC, fontSize:13, fontWeight:600, fontFamily:"inherit" }}>Xem tất cả →</button>
        </div>
        {SESSIONS_TODAY.map((s,i)=>{
          const pt = PATIENTS.find(p=>p.id===s.patient)!;
          return (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", background:"#FFF", borderRadius:14, marginBottom:8, border:`2px solid ${s.status==="upcoming"?`${PC}30`:"rgba(0,0,0,0.04)"}`, boxShadow:"0 1px 8px rgba(0,0,0,0.05)", opacity:s.status==="done"?0.75:1 }}>
              <div style={{ width:40, height:40, borderRadius:20, background:`${PC}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{pt.avatar}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:700, color:"#000" }}>{pt.name}</div>
                <div style={{ fontSize:11, color:"#8E8E93" }}>{s.type} · {s.duration} phút</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:13, fontWeight:700, color:s.status==="done"?"#8E8E93":PC }}>{s.time}</div>
                <div style={{ fontSize:10, color:s.status==="done"?"#8E8E93":"#34C759", fontWeight:600 }}>{s.status==="done"?"Hoàn thành":"Sắp tới"}</div>
              </div>
            </div>
          );
        })}

        {/* Patients overview */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10, marginTop:16 }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>Tổng quan bệnh nhân</div>
          <button onClick={()=>navigate("patients-list","patients")} style={{ background:"none", border:"none", cursor:"pointer", color:PC, fontSize:13, fontWeight:600, fontFamily:"inherit" }}>Xem tất cả →</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10 }}>
          {PATIENTS.slice(0,4).map(p=>(
            <button key={p.id} onClick={()=>navigate("child-profile","patients")} style={{ padding:"14px", background:"#FFF", borderRadius:16, border:`2px solid ${riskColor(p.riskLevel)}22`, cursor:"pointer", textAlign:"left", fontFamily:"inherit", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                <span style={{ fontSize:24 }}>{p.avatar}</span>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:"#000", lineHeight:1.2 }}>{p.name.split(" ").slice(-2).join(" ")}</div>
                  <div style={{ fontSize:10, color:"#8E8E93" }}>{p.age} tuổi · {p.grade}</div>
                </div>
              </div>
              <RiskBadge level={p.riskLevel}/>
              <div style={{ marginTop:8, height:5, borderRadius:3, background:"#F2F2F7" }}>
                <div style={{ width:`${p.overallScore}%`, height:"100%", borderRadius:3, background:scoreColor(p.overallScore), transition:"width 0.5s" }}/>
              </div>
              <div style={{ fontSize:10, color:"#8E8E93", marginTop:3 }}>Sức khỏe TL: {p.overallScore}/100</div>
            </button>
          ))}
        </div>

        {/* Quick actions */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginTop:16 }}>
          {[
            { label:"🔍 Đánh giá mới",    screen:"assessment-new"  as PsychScreen, tab:"schedule" as PsychTab, color:PC },
            { label:"⚠️ Phát hiện rủi ro", screen:"risk-detection"  as PsychScreen, tab:"reports"  as PsychTab, color:"#FF9500" },
            { label:"🤖 Điểm AI",          screen:"ai-scoring"      as PsychScreen, tab:"reports"  as PsychTab, color:"#AF52DE" },
            { label:"📋 Báo cáo PH",       screen:"parent-reports"  as PsychScreen, tab:"reports"  as PsychTab, color:"#34C759" },
          ].map(a=>(
            <button key={a.label} onClick={()=>navigate(a.screen,a.tab)} style={{ height:52, borderRadius:14, background:`${a.color}15`, border:`1.5px solid ${a.color}30`, cursor:"pointer", color:a.color, fontSize:13, fontWeight:700, fontFamily:"inherit", transition:"transform 0.12s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.95)"}}
              onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PatientsListScreen({ navigate, setActive }: { navigate:(s:PsychScreen)=>void; setActive:(id:string)=>void }) {
  const [filter, setFilter] = useState<RiskLevel|"all">("all");
  const filtered = filter==="all" ? PATIENTS : PATIENTS.filter(p=>p.riskLevel===filter);

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,${PD},#1A3A5C)`, padding:"52px 20px 20px" }}>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Bệnh nhân 👥</div>
        <div style={{ display:"flex", gap:10, marginTop:12 }}>
          {[{val:PATIENTS.filter(p=>p.riskLevel==="high").length,label:"Cao",color:"#FF6B6B"},{val:PATIENTS.filter(p=>p.riskLevel==="medium").length,label:"Trung bình",color:"#FFCC00"},{val:PATIENTS.filter(p=>p.riskLevel==="low").length,label:"Thấp",color:"#A5FF78"}].map(s=>(
            <div key={s.label} style={{ flex:1, background:"rgba(255,255,255,0.1)", borderRadius:12, padding:"10px 8px", textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:700, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.7)" }}>Nguy cơ {s.label}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", gap:6, marginTop:12 }}>
          {(["all","high","medium","low"] as const).map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{ padding:"5px 12px", borderRadius:14, background:filter===f?"rgba(255,255,255,0.25)":"rgba(255,255,255,0.1)", border:filter===f?"1px solid rgba(255,255,255,0.5)":"none", cursor:"pointer", fontSize:11, fontWeight:700, color:"#FFF", fontFamily:"inherit" }}>
              {f==="all"?"Tất cả":riskLabel(f)}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {filtered.map(p=>(
          <button key={p.id} onClick={()=>{ setActive(p.id); navigate("child-profile"); }} style={{ width:"100%", display:"flex", alignItems:"center", gap:14, padding:"15px 16px", background:"#FFF", borderRadius:18, border:`2px solid ${riskColor(p.riskLevel)}22`, cursor:"pointer", marginBottom:10, textAlign:"left", fontFamily:"inherit", boxShadow:"0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ position:"relative" }}>
              <div style={{ width:52, height:52, borderRadius:26, background:`${riskColor(p.riskLevel)}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28 }}>{p.avatar}</div>
              <div style={{ position:"absolute", bottom:0, right:0, width:14, height:14, borderRadius:7, background:riskColor(p.riskLevel), border:"2px solid #FFF" }}/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15, fontWeight:700, color:"#000", marginBottom:3 }}>{p.name}</div>
              <div style={{ display:"flex", gap:6, marginBottom:4 }}>
                <StatusBadge status={p.status}/>
                <span style={{ fontSize:11, color:"#8E8E93" }}>{p.age} tuổi · {p.sessions} buổi</span>
              </div>
              <div style={{ height:5, borderRadius:3, background:"#F2F2F7" }}>
                <div style={{ width:`${p.overallScore}%`, height:"100%", borderRadius:3, background:scoreColor(p.overallScore) }}/>
              </div>
              <div style={{ fontSize:10, color:"#8E8E93", marginTop:2 }}>Điểm sức khỏe tâm lý: {p.overallScore}/100</div>
            </div>
            <div style={{ textAlign:"right", flexShrink:0 }}>
              <div style={{ fontSize:12, fontWeight:700, color:PC }}>{p.nextSession}</div>
              <div style={{ fontSize:10, color:"#8E8E93" }}>Buổi tiếp theo</div>
              <ChevronRight style={{ width:16, height:16, color:"#D1D1D6", marginTop:4 }}/>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ChildProfileScreen({ patient, navigate }: { patient:Patient; navigate:(s:PsychScreen)=>void }) {
  const scores = [
    { label:"Tâm trạng",    val:patient.moodScore,       color:"#34C759", icon:"😊" },
    { label:"Lo âu",        val:patient.anxietyScore,    color:"#FF9500", icon:"😰", invert:true },
    { label:"Trầm cảm",     val:patient.depressionScore, color:"#FF3B30", icon:"😔", invert:true },
    { label:"Hành vi",      val:patient.behaviorScore,   color:PC,        icon:"🎯" },
  ];

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,${PD},#1A3A5C)`, padding:"52px 20px 24px" }}>
        <BackHeader title="" sub="" onBack={()=>navigate("patients-list")}/>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:64, height:64, borderRadius:32, background:`${riskColor(patient.riskLevel)}20`, border:`2.5px solid ${riskColor(patient.riskLevel)}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:34 }}>{patient.avatar}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>{patient.name}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)" }}>{patient.grade} · {patient.age} tuổi · {patient.sessions} buổi tư vấn</div>
            <div style={{ display:"flex", gap:6, marginTop:6 }}>
              <StatusBadge status={patient.status}/>
              <RiskBadge level={patient.riskLevel}/>
            </div>
          </div>
          <div style={{ textAlign:"center" }}>
            <ScoreGauge score={patient.overallScore} color={scoreColor(patient.overallScore)} size={72}/>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.6)", marginTop:2 }}>Tổng điểm</div>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Scores */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginBottom:14 }}>
          {scores.map(s=>(
            <div key={s.label} style={{ background:"#FFF", borderRadius:16, padding:"14px", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontSize:13, fontWeight:600, color:"#000" }}>{s.icon} {s.label}</span>
                <span style={{ fontSize:14, fontWeight:800, color:s.color }}>{s.val}</span>
              </div>
              <div style={{ height:7, borderRadius:4, background:"#F2F2F7" }}>
                <div style={{ width:`${s.val}%`, height:"100%", borderRadius:4, background:s.color, transition:"width 0.6s" }}/>
              </div>
              {(s as any).invert && s.val > 60 && (
                <div style={{ fontSize:10, color:"#FF3B30", marginTop:4, fontWeight:600 }}>⚠️ Cần quan tâm</div>
              )}
            </div>
          ))}
        </div>

        {/* Parent contact */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"14px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.05)", display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:42, height:42, borderRadius:21, background:"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{patient.parentAvatar}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>{patient.parent} (Phụ huynh)</div>
            <div style={{ fontSize:12, color:"#8E8E93" }}>{patient.parentPhone}</div>
          </div>
          <div style={{ display:"flex", gap:6 }}>
            <button onClick={()=>{}} style={{ width:36, height:36, borderRadius:18, background:`${PC}15`, border:`1px solid ${PC}30`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Phone style={{ width:16, height:16, color:PC }}/>
            </button>
            <button onClick={() => navigate("psych-chat")} style={{ width:36, height:36, borderRadius:18, background:"rgba(175,82,222,0.1)", border:"1px solid rgba(175,82,222,0.2)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <MessageCircle style={{ width:16, height:16, color:"#AF52DE" }}/>
            </button>
          </div>
        </div>

        {/* Notes */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"14px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:6 }}>📝 Ghi chú lâm sàng</div>
          <div style={{ fontSize:13, color:"#6C6C70", lineHeight:1.6 }}>{patient.notes}</div>
          <div style={{ fontSize:11, color:"#8E8E93", marginTop:6 }}>Phiên gần nhất: {patient.lastSession} · Tiếp theo: {patient.nextSession}</div>
        </div>

        {/* Actions */}
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <PBtn label="🔍 Bắt đầu đánh giá mới" onClick={()=>navigate("assessment-new")}/>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10 }}>
            <button onClick={()=>navigate("mood-tracking")} style={{ height:44, borderRadius:14, background:`${PC}12`, border:`1.5px solid ${PC}30`, cursor:"pointer", color:PC, fontSize:13, fontWeight:700, fontFamily:"inherit" }}>📊 Theo dõi tâm trạng</button>
            <button onClick={()=>navigate("parent-reports")} style={{ height:44, borderRadius:14, background:"rgba(52,199,89,0.1)", border:"1.5px solid rgba(52,199,89,0.3)", cursor:"pointer", color:"#34C759", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>📋 Tạo báo cáo PH</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AssessmentListScreen({ navigate }: { navigate:(s:PsychScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,${PD},#1A3A5C)`, padding:"52px 20px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>Đánh giá 🔍</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginTop:4 }}>{ASSESSMENTS_LIST.length} đánh giá gần đây</div>
          </div>
          <button onClick={()=>navigate("assessment-new")} style={{ height:40, paddingLeft:16, paddingRight:16, borderRadius:20, background:PC, border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", gap:6 }}>
            <Plus style={{ width:15, height:15 }}/> Mới
          </button>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {ASSESSMENTS_LIST.map(a=>{
            const pt = PATIENTS.find(p=>p.id===a.patientId)!;
            return (
              <div key={a.id} style={{ background:"#FFF", borderRadius:16, padding:"15px", boxShadow:"0 1px 8px rgba(0,0,0,0.05)", border:`2px solid ${a.color}18` }}>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:44, height:44, borderRadius:22, background:`${a.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{pt.avatar}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:700, color:"#000" }}>{a.type}</div>
                    <div style={{ fontSize:12, color:"#8E8E93", marginTop:2 }}>{pt.name} · {a.date}</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:22, fontWeight:800, color:a.color }}>{a.score}</div>
                    <span style={{ fontSize:10, fontWeight:700, color:a.color, background:`${a.color}15`, padding:"2px 8px", borderRadius:8 }}>{a.interpretation}</span>
                  </div>
                </div>
                <div style={{ height:5, borderRadius:3, background:"#F2F2F7", marginTop:10 }}>
                  <div style={{ width:`${a.score}%`, height:"100%", borderRadius:3, background:a.color }}/>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AssessmentNewScreen({
  navigate,
  addNotification,
  lang
}: {
  navigate: (s: PsychScreen) => void;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
}) {
  const [step, setStep] = useState<"select-patient"|"questions"|"result">("select-patient");
  const [selectedPt, setSelectedPt] = useState<string|null>(null);
  const [answers, setAnswers] = useState<Record<string,number>>({});
  const totalScore = Object.values(answers).reduce((s,v)=>s+v,0);
  const maxScore = SDQ_QUESTIONS.length * 3;
  const pct = Math.round((totalScore/maxScore)*100);

  const answer = (qId:string, val:number) => setAnswers(p=>({...p,[qId]:val}));
  const canSubmit = SDQ_QUESTIONS.every(q=>answers[q.id]!==undefined);

  if(step==="result") {
    const level = pct>=60?"high":pct>=35?"medium":"low";
    const c = riskColor(level as RiskLevel);
    const pt = PATIENTS.find(p=>p.id===selectedPt)!;
    return (
      <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
        <BackHeader title="Kết quả đánh giá" onBack={()=>navigate("assessment-list")}/>
        <div style={{ padding:"24px 16px" }}>
          <motion.div initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }}>
            <div style={{ background:"#FFF", borderRadius:24, padding:"28px", textAlign:"center", boxShadow:"0 4px 20px rgba(0,0,0,0.08)", marginBottom:16 }}>
              <div style={{ fontSize:32, marginBottom:8 }}>{pt.avatar}</div>
              <div style={{ fontSize:16, fontWeight:700, color:"#000", marginBottom:16 }}>{pt.name}</div>
              <ScoreGauge score={pct} color={c} size={120}/>
              <div style={{ fontSize:18, fontWeight:800, color:c, marginTop:12 }}>{riskLabel(level as RiskLevel)}</div>
              <div style={{ fontSize:13, color:"#6C6C70", marginTop:6 }}>Điểm thô: {totalScore}/{maxScore}</div>
            </div>
            <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:16, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:10 }}>🔬 Khuyến nghị lâm sàng</div>
              {pct>=60 ? (
                <div style={{ fontSize:12, color:"#6C6C70", lineHeight:1.6 }}>⚠️ Điểm cao – cần tư vấn chuyên sâu. Lên lịch phiên ngay trong tuần này. Thông báo khẩn cho phụ huynh. Xem xét can thiệp CBT.</div>
              ) : pct>=35 ? (
                <div style={{ fontSize:12, color:"#6C6C70", lineHeight:1.6 }}>🔶 Điểm ranh giới – tăng tần suất theo dõi lên 2 tuần/lần. Giao bài tập cảm xúc tại nhà. Gửi báo cáo cho phụ huynh.</div>
              ) : (
                <div style={{ fontSize:12, color:"#6C6C70", lineHeight:1.6 }}>✅ Kết quả trong giới hạn bình thường – duy trì lịch định kỳ hàng tháng. Tiếp tục theo dõi.</div>
              )}
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              <PBtn label={lang === "vi" ? "💾 Lưu & Thông báo phụ huynh" : "💾 Save & Notify Parent"} onClick={() => {
                if (addNotification) {
                  if (pct >= 60) {
                    addNotification({
                      role: "parent",
                      type: "security",
                      title: lang === "vi" ? "Cảnh báo sức khỏe tâm lý trẻ" : "Mental Health Risk Warning",
                      desc: lang === "vi"
                        ? `TS. Nam phát hiện mức độ lo âu cao ở trẻ ${pt.name} (${pct}/100)`
                        : `Dr. Nam detected high anxiety level for child ${pt.name} (${pct}/100)`,
                      sev: "danger"
                    });
                    addNotification({
                      role: "admin",
                      type: "security",
                      title: lang === "vi" ? "Cảnh báo đỏ tâm thần học sinh" : "Student Mental Health Risk Alert",
                      desc: lang === "vi"
                        ? `Học sinh ${pt.name} đạt điểm lo âu nguy hiểm ${pct}/100`
                        : `Student ${pt.name} scored dangerous anxiety level of ${pct}/100`,
                      sev: "danger"
                    });
                  } else {
                    addNotification({
                      role: "parent",
                      type: "system",
                      title: lang === "vi" ? "Kết quả đánh giá tâm lý" : "Psychological Assessment Result",
                      desc: lang === "vi"
                        ? `Đánh giá SDQ của ${pt.name} đạt điểm: ${pct}/100 (${riskLabel(level)})`
                        : `SDQ Assessment of ${pt.name} scored: ${pct}/100 (${riskLabel(level)})`,
                      sev: "info"
                    });
                  }
                }
                navigate("parent-reports");
              }}/>
              <button onClick={()=>navigate("scheduling")} style={{ width:"100%", height:48, borderRadius:14, background:"#FFF", border:`1.5px solid ${PC}`, cursor:"pointer", color:PC, fontSize:14, fontWeight:700, fontFamily:"inherit" }}>
                📅 Đặt lịch tái khám
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if(step==="questions") {
    const pt = PATIENTS.find(p=>p.id===selectedPt)!;
    return (
      <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
        <div style={{ background:`linear-gradient(145deg,${PD},#1A3A5C)`, padding:"52px 20px 20px" }}>
          <button onClick={()=>setStep("select-patient")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
            <ChevronLeft style={{ width:15, height:15 }}/> Trở về
          </button>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
            <span style={{ fontSize:24 }}>{pt.avatar}</span>
            <div>
              <div style={{ fontSize:16, fontWeight:700, color:"#FFF" }}>{pt.name}</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)" }}>SDQ – Điểm mạnh & Khó khăn</div>
            </div>
          </div>
          <div style={{ height:5, borderRadius:3, background:"rgba(255,255,255,0.2)" }}>
            <div style={{ width:`${(Object.keys(answers).length/SDQ_QUESTIONS.length)*100}%`, height:"100%", borderRadius:3, background:PC, transition:"width 0.3s" }}/>
          </div>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)", marginTop:4 }}>{Object.keys(answers).length}/{SDQ_QUESTIONS.length} câu</div>
        </div>
        <div style={{ padding:"16px" }}>
          {SDQ_QUESTIONS.map(q=>(
            <div key={q.id} style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:10, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:13, color:"#000", lineHeight:1.5, marginBottom:12 }}>{q.text}</div>
              <div style={{ display:"flex", gap:6 }}>
                {[{val:0,label:"Không đúng"},{val:1,label:"Đôi khi"},{val:2,label:"Thường xuyên"},{val:3,label:"Rất thường xuyên"}].map(o=>(
                  <button key={o.val} onClick={()=>answer(q.id,o.val)} style={{ flex:1, padding:"8px 4px", borderRadius:11, background:answers[q.id]===o.val?PC:"#F2F2F7", border:`1.5px solid ${answers[q.id]===o.val?PC:"transparent"}`, cursor:"pointer", fontSize:9, fontWeight:700, color:answers[q.id]===o.val?"#FFF":"#6C6C70", fontFamily:"inherit", lineHeight:1.3, textAlign:"center" }}>{o.label}</button>
                ))}
              </div>
            </div>
          ))}
          <PBtn label={canSubmit?"✅ Tính điểm & Xem kết quả":"Trả lời tất cả câu hỏi"} onClick={()=>canSubmit&&setStep("result")} color={canSubmit?PC:"#8E8E93"}/>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <BackHeader title="Đánh giá mới 🔍" sub="Chọn bệnh nhân để bắt đầu" onBack={()=>navigate("assessment-list")}/>
      <div style={{ padding:"16px" }}>
        <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:12 }}>Loại đánh giá</div>
          {[{label:"SDQ – Điểm mạnh & Khó khăn",tag:"Tổng quát",color:PC},{label:"SCARED – Lo âu trẻ em",tag:"Lo âu",color:"#FF9500"},{label:"CDI – Trầm cảm trẻ em",tag:"Trầm cảm",color:"#FF3B30"},{label:"Conners – ADHD",tag:"Tăng động",color:"#AF52DE"}].map(t=>(
            <div key={t.label} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 0", borderBottom:"1px solid #F2F2F7" }}>
              <div style={{ width:8, height:8, borderRadius:4, background:t.color, flexShrink:0 }}/>
              <span style={{ fontSize:13, color:"#000", flex:1 }}>{t.label}</span>
              <span style={{ fontSize:10, fontWeight:700, color:t.color, background:`${t.color}15`, padding:"2px 7px", borderRadius:8 }}>{t.tag}</span>
            </div>
          ))}
        </div>
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10 }}>Chọn bệnh nhân</div>
        {PATIENTS.map(p=>(
          <button key={p.id} onClick={()=>setSelectedPt(p.id)} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"13px 14px", background:"#FFF", borderRadius:14, border:`2px solid ${selectedPt===p.id?PC:"rgba(0,0,0,0.05)"}`, cursor:"pointer", marginBottom:8, textAlign:"left", fontFamily:"inherit", boxShadow:selectedPt===p.id?`0 0 0 3px ${PC}20`:"0 1px 6px rgba(0,0,0,0.04)" }}>
            <span style={{ fontSize:22 }}>{p.avatar}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#000" }}>{p.name}</div>
              <div style={{ fontSize:11, color:"#8E8E93" }}>{p.grade} · Buổi cuối: {p.lastSession}</div>
            </div>
            <RiskBadge level={p.riskLevel}/>
            {selectedPt===p.id && <Check style={{ width:18, height:18, color:PC }} strokeWidth={3}/>}
          </button>
        ))}
        <div style={{ marginTop:6 }}>
          <PBtn label={selectedPt?"▶ Bắt đầu đánh giá":"Chọn bệnh nhân trước"} onClick={()=>selectedPt&&setStep("questions")} color={selectedPt?PC:"#8E8E93"}/>
        </div>
      </div>
    </div>
  );
}

function MoodTrackingScreen({ patient, navigate }: { patient:Patient; navigate:(s:PsychScreen)=>void }) {
  const [selected, setSelected] = useState<number|null>(null);
  const [note, setNote] = useState("");
  const [logged, setLogged] = useState(false);
  const ptKey = patient.id==="p1"?"huong":patient.id==="p2"?"an":patient.id==="p3"?"khoa":"tu";

  const save = () => { setLogged(true); setTimeout(()=>setLogged(false),1500); };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,${PD},#1A3A5C)`, padding:"52px 20px 20px" }}>
        <BackHeader title="Theo dõi tâm trạng 📊" sub={patient.name} onBack={()=>navigate("child-profile")}/>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginTop:-10 }}>
          <span style={{ fontSize:28 }}>{patient.avatar}</span>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#FFF" }}>{patient.name}</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)" }}>7 ngày gần nhất</div>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Chart */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:14 }}>Xu hướng tâm trạng</div>
          <ResponsiveContainer width="100%" height={130}>
            <AreaChart data={MOOD_HISTORY} margin={{ top:4, right:4, left:-30, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"#8E8E93" }}/>
              <RChart contentStyle={{ borderRadius:10, border:"none", boxShadow:"0 4px 14px rgba(0,0,0,0.1)", fontSize:12 }}/>
              <Area type="monotone" dataKey={ptKey} stroke={PC} fill={`${PC}20`} strokeWidth={2.5} dot={{ r:4, fill:PC }}/>
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:8 }}>
            {[1,3,5,7,9,10].map(v=>(
              <div key={v} style={{ textAlign:"center" }}>
                <div style={{ fontSize:9, color:"#8E8E93" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Log new mood */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:12 }}>✍️ Ghi nhận hôm nay</div>
          <div style={{ display:"flex", gap:8, justifyContent:"space-between", marginBottom:12 }}>
            {MOOD_OPTIONS.map(m=>(
              <button key={m.val} onClick={()=>setSelected(m.val)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4, padding:"10px 4px", borderRadius:12, background:selected===m.val?`${PC}15`:"#F2F2F7", border:`1.5px solid ${selected===m.val?PC:"transparent"}`, cursor:"pointer", fontFamily:"inherit" }}>
                <span style={{ fontSize:22 }}>{m.emoji}</span>
                <span style={{ fontSize:9, fontWeight:600, color:selected===m.val?PC:"#8E8E93", textAlign:"center", lineHeight:1.2 }}>{m.label}</span>
              </button>
            ))}
          </div>
          <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Ghi chú quan sát lâm sàng..." rows={2} style={{ width:"100%", background:"#F2F2F7", border:"none", outline:"none", borderRadius:10, padding:"8px 12px", fontSize:13, color:"#000", fontFamily:"inherit", resize:"none", boxSizing:"border-box", marginBottom:10 }}/>
          {logged ? (
            <div style={{ background:"rgba(52,199,89,0.1)", borderRadius:12, padding:"10px", textAlign:"center", border:"1px solid rgba(52,199,89,0.25)" }}>
              <span style={{ fontSize:13, fontWeight:700, color:"#34C759" }}>✅ Đã ghi nhận tâm trạng!</span>
            </div>
          ) : (
            <PBtn label={selected?"💾 Lưu ghi nhận":"Chọn tâm trạng trước"} onClick={()=>selected&&save()} color={selected?PC:"#8E8E93"}/>
          )}
        </div>

        {/* Summary */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
          {[{label:"TB 7 ngày",val:"6.0",color:PC},{label:"Cao nhất",val:"9",color:"#34C759"},{label:"Thấp nhất",val:"2",color:"#FF3B30"}].map(s=>(
            <div key={s.label} style={{ background:"#FFF", borderRadius:14, padding:"14px 10px", textAlign:"center", boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:22, fontWeight:800, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:10, color:"#8E8E93", marginTop:3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BehaviorAnalysisScreen({ navigate }: { navigate:(s:PsychScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <BackHeader title="Phân tích hành vi 🎯" sub="So sánh 4 bệnh nhân" onBack={()=>navigate("patients-list")}/>
      <div style={{ padding:"16px" }}>
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:4 }}>Điểm hành vi theo lĩnh vực</div>
          <div style={{ fontSize:11, color:"#8E8E93", marginBottom:14 }}>So sánh tất cả bệnh nhân – thang điểm 100</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={BEHAVIOR_DATA} margin={{ top:4, right:4, left:-25, bottom:0 }}>
              <XAxis dataKey="cat" axisLine={false} tickLine={false} tick={{ fontSize:9, fill:"#8E8E93" }}/>
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize:9, fill:"#8E8E93" }} domain={[0,100]}/>
              <RChart contentStyle={{ borderRadius:10, border:"none", boxShadow:"0 4px 14px rgba(0,0,0,0.1)", fontSize:11 }}/>
              <Bar dataKey="huong" name="Hương"  fill="#FF3B30" radius={[4,4,0,0]} fillOpacity={0.85}/>
              <Bar dataKey="an"    name="Bảo An" fill="#FF9500" radius={[4,4,0,0]} fillOpacity={0.85}/>
              <Bar dataKey="khoa"  name="Khoa"   fill={PC}      radius={[4,4,0,0]} fillOpacity={0.85}/>
              <Bar dataKey="tu"    name="Tú"     fill="#34C759" radius={[4,4,0,0]} fillOpacity={0.85}/>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", flexWrap:"wrap", gap:10, marginTop:10, justifyContent:"center" }}>
            {[{name:"Hương",c:"#FF3B30"},{name:"Bảo An",c:"#FF9500"},{name:"Khoa",c:PC},{name:"Tú",c:"#34C759"}].map(l=>(
              <div key={l.name} style={{ display:"flex", alignItems:"center", gap:4 }}>
                <div style={{ width:10, height:10, borderRadius:2, background:l.c }}/>
                <span style={{ fontSize:10, color:"#6C6C70" }}>{l.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Individual breakdown */}
        {PATIENTS.map(p=>(
          <div key={p.id} style={{ background:"#FFF", borderRadius:16, padding:"14px", marginBottom:10, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
              <span style={{ fontSize:22 }}>{p.avatar}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:700, color:"#000" }}>{p.name}</div>
                <RiskBadge level={p.riskLevel}/>
              </div>
              <div style={{ fontSize:20, fontWeight:800, color:scoreColor(p.behaviorScore) }}>{p.behaviorScore}<span style={{ fontSize:11, color:"#8E8E93", fontWeight:400 }}>/100</span></div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:6 }}>
              {["Học tập","Xã hội","Cảm xúc","Thể chất"].map((cat,i)=>{
                const v = BEHAVIOR_DATA[i][p.id==="p1"?"huong":p.id==="p2"?"an":p.id==="p3"?"khoa":"tu"] as number;
                return (
                  <div key={cat} style={{ textAlign:"center" }}>
                    <div style={{ height:40, borderRadius:"6px 6px 0 0", background:`${scoreColor(v)}18`, display:"flex", alignItems:"flex-end", justifyContent:"center" }}>
                      <div style={{ width:"60%", height:`${v*0.4}px`, background:scoreColor(v), borderRadius:"3px 3px 0 0", maxHeight:36 }}/>
                    </div>
                    <div style={{ fontSize:9, color:"#8E8E93", marginTop:3 }}>{cat}</div>
                    <div style={{ fontSize:11, fontWeight:700, color:scoreColor(v) }}>{v}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SchedulingScreen({ navigate }: { navigate:(s:PsychScreen)=>void }) {
  const [newSession, setNewSession] = useState(false);
  const [selPt, setSelPt] = useState("");
  const [selType, setSelType] = useState("Cá nhân");
  const [selDate, setSelDate] = useState("24/06/2026");
  const [selTime, setSelTime] = useState("09:00");

  const weekDays = ["T2","T3","T4","T5","T6","T7","CN"];
  const dates = [16,17,18,19,20,21,22];
  const today = 18;

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,${PD},#1A3A5C)`, padding:"52px 20px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>Lịch tư vấn 📅</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginTop:3 }}>Tuần 24 · Tháng 6/2026</div>
          </div>
          <button onClick={()=>setNewSession(n=>!n)} style={{ height:38, paddingLeft:14, paddingRight:14, borderRadius:19, background:PC, border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", gap:6 }}>
            <Plus style={{ width:15, height:15 }}/> Thêm lịch
          </button>
        </div>
        {/* Mini calendar */}
        <div style={{ background:"rgba(255,255,255,0.08)", borderRadius:16, padding:"12px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:2, marginBottom:6 }}>
            {weekDays.map(d=><div key={d} style={{ textAlign:"center", fontSize:9, color:"rgba(255,255,255,0.5)", fontWeight:600 }}>{d}</div>)}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4 }}>
            {dates.map(d=>(
              <div key={d} style={{ textAlign:"center" }}>
                <div style={{ width:28, height:28, borderRadius:14, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"center", background:d===today?PC:"transparent", border:d===today?"none":"1px solid transparent" }}>
                  <span style={{ fontSize:12, fontWeight:d===today?800:400, color:d===today?"#FFF":"rgba(255,255,255,0.75)" }}>{d}</span>
                </div>
                {[16,18,20].includes(d) && <div style={{ width:5, height:5, borderRadius:3, background:"#FFD700", margin:"2px auto 0" }}/>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* New session form */}
        {newSession && (
          <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:14, boxShadow:"0 2px 16px rgba(0,122,255,0.12)", border:`2px solid ${PC}30` }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:12 }}>📋 Đặt lịch tư vấn mới</div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:10 }}>
              {["Cá nhân","Gia đình","Nhóm"].map(t=>(
                <button key={t} onClick={()=>setSelType(t)} style={{ padding:"6px 14px", borderRadius:12, background:selType===t?PC:"#F2F2F7", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, color:selType===t?"#FFF":"#6C6C70", fontFamily:"inherit" }}>{t}</button>
              ))}
            </div>
            <div style={{ marginBottom:10 }}>
              <div style={{ fontSize:11, fontWeight:700, color:"#8E8E93", marginBottom:6, textTransform:"uppercase", letterSpacing:0.5 }}>Bệnh nhân</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {PATIENTS.map(p=>(
                  <button key={p.id} onClick={()=>setSelPt(p.id)} style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 10px", borderRadius:12, background:selPt===p.id?`${PC}15`:"#F2F2F7", border:`1.5px solid ${selPt===p.id?PC:"transparent"}`, cursor:"pointer", fontFamily:"inherit" }}>
                    <span style={{ fontSize:14 }}>{p.avatar}</span>
                    <span style={{ fontSize:11, fontWeight:600, color:selPt===p.id?PC:"#6C6C70" }}>{p.name.split(" ").pop()}</span>
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display:"flex", gap:10, marginBottom:12 }}>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#8E8E93", marginBottom:5, textTransform:"uppercase", letterSpacing:0.5 }}>Ngày</div>
                <input value={selDate} onChange={e=>setSelDate(e.target.value)} style={{ width:"100%", background:"#F2F2F7", border:"none", outline:"none", borderRadius:10, padding:"8px 12px", fontSize:13, fontFamily:"inherit", boxSizing:"border-box" }}/>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#8E8E93", marginBottom:5, textTransform:"uppercase", letterSpacing:0.5 }}>Giờ</div>
                <input value={selTime} onChange={e=>setSelTime(e.target.value)} style={{ width:"100%", background:"#F2F2F7", border:"none", outline:"none", borderRadius:10, padding:"8px 12px", fontSize:13, fontFamily:"inherit", boxSizing:"border-box" }}/>
              </div>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <PBtn label="✅ Xác nhận lịch" onClick={()=>setNewSession(false)}/>
              <button onClick={()=>setNewSession(false)} style={{ height:50, paddingLeft:16, paddingRight:16, borderRadius:14, background:"#F2F2F7", border:"none", cursor:"pointer", color:"#6C6C70", fontSize:14, fontWeight:600, fontFamily:"inherit" }}>Hủy</button>
            </div>
          </div>
        )}

        {/* Session list */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10 }}>Hôm nay – 18/06/2026</div>
        {SESSIONS_TODAY.map((s,i)=>{
          const pt = PATIENTS.find(p=>p.id===s.patient)!;
          return (
            <div key={i} style={{ display:"flex", gap:10, marginBottom:12 }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", width:46 }}>
                <span style={{ fontSize:12, fontWeight:600, color:"#6C6C70" }}>{s.time}</span>
                {i<SESSIONS_TODAY.length-1&&<div style={{ width:2, flex:1, background:s.status==="done"?"#34C75940":"#E5E5EA", marginTop:4 }}/>}
              </div>
              <div style={{ flex:1, background:"#FFF", borderRadius:14, padding:"13px 14px", border:`2px solid ${s.status==="upcoming"?`${PC}30`:"rgba(0,0,0,0.04)"}`, boxShadow:"0 1px 6px rgba(0,0,0,0.04)", opacity:s.status==="done"?0.75:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize:22 }}>{pt.avatar}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:700, color:"#000" }}>{pt.name}</div>
                    <div style={{ fontSize:11, color:"#8E8E93" }}>{s.type} · {s.duration} phút</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ padding:"4px 10px", borderRadius:10, background:s.status==="done"?"rgba(52,199,89,0.1)":s.status==="upcoming"?`${PC}15`:"#F2F2F7" }}>
                      <span style={{ fontSize:10, fontWeight:700, color:s.status==="done"?"#34C759":PC }}>{s.status==="done"?"✓ Xong":"Sắp tới"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Upcoming */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10, marginTop:6 }}>Các buổi sắp tới</div>
        {PATIENTS.map(p=>(
          <div key={p.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", background:"#FFF", borderRadius:14, marginBottom:8, boxShadow:"0 1px 6px rgba(0,0,0,0.04)" }}>
            <span style={{ fontSize:22 }}>{p.avatar}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#000" }}>{p.name}</div>
              <div style={{ fontSize:11, color:"#8E8E93" }}>{p.nextSession}</div>
            </div>
            <RiskBadge level={p.riskLevel}/>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIScoringScreen({ navigate }: { navigate:(s:PsychScreen)=>void }) {
  const CATEGORIES = ["Điều tiết cảm xúc","Kỹ năng xã hội","Thích ứng học tập","Quan hệ gia đình"];
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <BackHeader title="Điểm AI Tâm lý 🤖" sub="Mô hình ML · Tin cậy 87%" onBack={()=>navigate("parent-reports")}/>
      <div style={{ padding:"16px" }}>
        {/* Overall AI summary */}
        <div style={{ background:`linear-gradient(135deg,#AF52DE,#5AC8FA)`, borderRadius:20, padding:"20px", marginBottom:14, boxShadow:"0 6px 20px rgba(175,82,222,0.3)" }}>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.85)", marginBottom:8 }}>🤖 AI Mental Health Engine v2.1</div>
          <div style={{ display:"flex", gap:16 }}>
            {[{val:"87%",label:"Độ tin cậy"},{val:"4",label:"Bệnh nhân"},{val:"2",label:"Nguy cơ cao"}].map(s=>(
              <div key={s.label} style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px 8px", textAlign:"center" }}>
                <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{s.val}</div>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.8)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Per-patient AI scores */}
        {PATIENTS.map(p=>{
          const catScores = [p.moodScore, p.overallScore, p.behaviorScore, Math.max(0,100-p.anxietyScore)];
          return (
            <div key={p.id} style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                <span style={{ fontSize:28 }}>{p.avatar}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>{p.name}</div>
                  <div style={{ fontSize:11, color:"#8E8E93" }}>AI cập nhật: {p.lastSession}</div>
                </div>
                <div style={{ textAlign:"center" }}>
                  <ScoreGauge score={p.overallScore} color={scoreColor(p.overallScore)} size={64}/>
                  <div style={{ fontSize:9, color:"#8E8E93", marginTop:2 }}>Tổng điểm AI</div>
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                {CATEGORIES.map((cat,i)=>{
                  const v = catScores[i];
                  return (
                    <div key={cat}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                        <span style={{ fontSize:11, color:"#6C6C70" }}>{cat}</span>
                        <span style={{ fontSize:11, fontWeight:700, color:scoreColor(v) }}>{v}</span>
                      </div>
                      <div style={{ height:5, borderRadius:3, background:"#F2F2F7" }}>
                        <div style={{ width:`${v}%`, height:"100%", borderRadius:3, background:scoreColor(v), transition:"width 0.6s" }}/>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display:"flex", gap:6, marginTop:12 }}>
                <span style={{ fontSize:10, fontWeight:600, color:"#AF52DE", background:"rgba(175,82,222,0.1)", padding:"3px 9px", borderRadius:9 }}>🤖 AI: {p.riskLevel==="high"?"⬆ Tăng giám sát":p.riskLevel==="medium"?"↔ Duy trì":"⬇ Tốt dần"}</span>
                <span style={{ fontSize:10, fontWeight:600, color:"#8E8E93" }}>Buổi: {p.sessions}</span>
              </div>
            </div>
          );
        })}

        {/* Trend chart */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:14 }}>Xu hướng điểm AI 7 ngày</div>
          <ResponsiveContainer width="100%" height={110}>
            <LineChart data={MOOD_HISTORY} margin={{ top:4, right:4, left:-30, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"#8E8E93" }}/>
              <RChart contentStyle={{ borderRadius:10, border:"none", boxShadow:"0 4px 14px rgba(0,0,0,0.1)", fontSize:11 }}/>
              <Line type="monotone" dataKey="huong" stroke="#FF3B30" strokeWidth={2} dot={false} name="Hương"/>
              <Line type="monotone" dataKey="an"    stroke="#FF9500" strokeWidth={2} dot={false} name="Bảo An"/>
              <Line type="monotone" dataKey="khoa"  stroke={PC}      strokeWidth={2} dot={false} name="Khoa"/>
              <Line type="monotone" dataKey="tu"    stroke="#34C759" strokeWidth={2} dot={false} name="Tú"/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function RiskDetectionScreen({ navigate }: { navigate:(s:PsychScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <BackHeader title="Phát hiện sớm rủi ro ⚠️" sub="Dựa trên AI + đánh giá lâm sàng" onBack={()=>navigate("parent-reports")}/>
      <div style={{ padding:"16px" }}>
        {/* Summary */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:14 }}>
          {[
            { count:1, label:"Nguy cơ cao", color:"#FF3B30", bg:"rgba(255,59,48,0.08)" },
            { count:1, label:"Trung bình",  color:"#FF9500", bg:"rgba(255,149,0,0.08)" },
            { count:2, label:"Nguy cơ thấp",color:"#34C759", bg:"rgba(52,199,89,0.08)" },
          ].map(s=>(
            <div key={s.label} style={{ background:s.bg, borderRadius:16, padding:"14px 10px", textAlign:"center", border:`2px solid ${s.color}20` }}>
              <div style={{ fontSize:28, fontWeight:800, color:s.color }}>{s.count}</div>
              <div style={{ fontSize:10, color:"#6C6C70", marginTop:3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Per patient risk */}
        {PATIENTS.map(p=>(
          <div key={p.id} style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:12, border:`2px solid ${riskColor(p.riskLevel)}22`, boxShadow:"0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
              <span style={{ fontSize:28 }}>{p.avatar}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:15, fontWeight:700, color:"#000" }}>{p.name}</div>
                <div style={{ display:"flex", gap:6, marginTop:3 }}>
                  <RiskBadge level={p.riskLevel}/>
                  <span style={{ fontSize:10, color:"#8E8E93" }}>{p.age} tuổi</span>
                </div>
              </div>
              <ScoreGauge score={p.overallScore} color={scoreColor(p.overallScore)} size={60}/>
            </div>
            {/* Risk factors */}
            <div style={{ marginBottom:10 }}>
              <div style={{ fontSize:11, fontWeight:700, color:"#6C6C70", textTransform:"uppercase", letterSpacing:0.4, marginBottom:7 }}>Yếu tố rủi ro</div>
              {RISK_FACTORS[p.id].map((f,i)=>(
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:7, marginBottom:5 }}>
                  <div style={{ width:6, height:6, borderRadius:3, background:riskColor(p.riskLevel), flexShrink:0, marginTop:4 }}/>
                  <span style={{ fontSize:12, color:"#6C6C70", lineHeight:1.4 }}>{f}</span>
                </div>
              ))}
            </div>
            {/* Recommended action */}
            <div style={{ background:`${riskColor(p.riskLevel)}08`, borderRadius:12, padding:"10px 12px", border:`1px solid ${riskColor(p.riskLevel)}20` }}>
              <div style={{ fontSize:11, fontWeight:700, color:riskColor(p.riskLevel), marginBottom:3 }}>💡 Hành động đề xuất</div>
              <div style={{ fontSize:11, color:"#6C6C70" }}>
                {p.riskLevel==="high" ? "Tư vấn khẩn trong 48h. Thông báo phụ huynh ngay. Xem xét can thiệp CBT." : p.riskLevel==="medium" ? "Tăng tần suất theo dõi. Giao bài tập cảm xúc. Gặp phụ huynh trong tuần." : "Duy trì lịch định kỳ. Hỗ trợ phòng ngừa."}
              </div>
            </div>
            {p.riskLevel !== "low" && (
              <button onClick={()=>navigate("parent-reports")} style={{ width:"100%", marginTop:10, height:38, borderRadius:12, background:`linear-gradient(135deg,${riskColor(p.riskLevel)},${riskColor(p.riskLevel)}BB)`, border:"none", cursor:"pointer", color:"#FFF", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>
                📋 Tạo báo cáo khẩn → Phụ huynh
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ParentReportsScreen({
  navigate,
  addNotification,
  lang
}: {
  navigate: (s: PsychScreen) => void;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
}) {
  const [generating, setGenerating] = useState<string|null>(null);
  const [generated, setGenerated] = useState<string[]>([]);
  const generate = (id:string) => { setGenerating(id); setTimeout(()=>{ setGenerating(null); setGenerated(p=>[...p,id]); },1800); };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,${PD},#1A3A5C)`, padding:"52px 20px 20px" }}>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>{lang === "vi" ? "Báo cáo phụ huynh 📋" : "Parent Reports 📋"}</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginBottom:14 }}>{lang === "vi" ? "Gửi kết quả đánh giá đến gia đình" : "Send assessment results to family"}</div>
        <div style={{ display:"flex", gap:8 }}>
          <button onClick={()=>navigate("ai-scoring")} style={{ flex:1, height:40, borderRadius:12, background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.25)", cursor:"pointer", color:"#FFF", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>{lang === "vi" ? "🤖 Điểm AI" : "🤖 AI Score"}</button>
          <button onClick={()=>navigate("risk-detection")} style={{ flex:1, height:40, borderRadius:12, background:"rgba(255,59,48,0.2)", border:"1px solid rgba(255,59,48,0.4)", cursor:"pointer", color:"#FF9999", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>{lang === "vi" ? "⚠️ Rủi ro" : "⚠️ Risks"}</button>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Generate per patient */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10 }}>{lang === "vi" ? "Tạo báo cáo mới" : "Generate new report"}</div>
        {PATIENTS.map(p=>{
          const isGen = generating===p.id;
          const isDone = generated.includes(p.id);
          return (
            <div key={p.id} style={{ background:"#FFF", borderRadius:16, padding:"14px 16px", marginBottom:10, border:`2px solid ${isDone?"rgba(52,199,89,0.2)":"rgba(0,0,0,0.05)"}`, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <span style={{ fontSize:24 }}>{p.avatar}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>{p.name}</div>
                  <div style={{ display:"flex", gap:6, marginTop:2 }}>
                    <RiskBadge level={p.riskLevel}/>
                    <span style={{ fontSize:11, color:"#8E8E93" }}>{p.parentAvatar} {p.parent}</span>
                  </div>
                </div>
                {isDone ? (
                  <div style={{ display:"flex", gap:6 }}>
                    <button onClick={() => {
                      if (addNotification) {
                        addNotification({
                          role: "parent",
                          type: "system",
                          title: lang === "vi" ? "Báo cáo tâm lý mới" : "New Psychological Report",
                          desc: lang === "vi"
                            ? `Báo cáo đánh giá của bé ${p.name} đã được chuyên gia gửi.`
                            : `Assessment report for ${p.name} has been sent by the specialist.`,
                          sev: "info"
                        });
                      }
                      alert(lang === "vi" ? "Đã gửi báo cáo đến phụ huynh!" : "Report sent to parent!");
                    }} style={{ height:32, paddingLeft:10, paddingRight:10, borderRadius:10, background:"rgba(0,122,255,0.1)", border:"1.5px solid rgba(0,122,255,0.2)", cursor:"pointer", color:"#007AFF", fontSize:11, fontWeight:600, fontFamily:"inherit" }}>📤 {lang === "vi" ? "Gửi PH" : "Send Parent"}</button>
                    <div style={{ height:32, paddingLeft:10, paddingRight:10, borderRadius:10, background:"rgba(52,199,89,0.1)", border:"1.5px solid rgba(52,199,89,0.2)", display:"flex", alignItems:"center" }}>
                      <span style={{ fontSize:11, fontWeight:700, color:"#34C759" }}>{lang === "vi" ? "✓ Tạo xong" : "✓ Generated"}</span>
                    </div>
                  </div>
                ) : (
                  <button onClick={()=>generate(p.id)} style={{ height:36, paddingLeft:14, paddingRight:14, borderRadius:12, background:isGen?`${PC}80`:PC, border:"none", cursor:"pointer", color:"#FFF", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>
                    {isGen ? (lang === "vi" ? "⏳ Đang tạo..." : "⏳ Generating...") : (lang === "vi" ? "📝 Tạo báo cáo" : "📝 Generate")}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* History */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10, marginTop:6 }}>{lang === "vi" ? "Báo cáo gần đây" : "Recent Reports"}</div>
        {REPORT_HISTORY.map(r=>{
          const pt = PATIENTS.find(p=>p.id===r.patientId)!;
          const typeLabel = r.type==="monthly"?"Tháng":r.type==="progress"?"Tiến độ":"Định kỳ";
          return (
            <div key={r.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"13px 14px", background:"#FFF", borderRadius:14, marginBottom:8, boxShadow:"0 1px 6px rgba(0,0,0,0.04)" }}>
              <div style={{ width:42, height:42, borderRadius:13, background:`${PC}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>📋</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:700, color:"#000" }}>{r.title}</div>
                <div style={{ fontSize:11, color:"#8E8E93" }}>{r.date} · {r.pages} trang · {typeLabel}</div>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                <button onClick={()=>{}} style={{ width:32, height:32, borderRadius:16, background:`${PC}15`, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Send style={{ width:13, height:13, color:PC }}/>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── PsychChatScreen ──────────────────────────────────────────────────────────
function PsychChatScreen({
  theme,
  lang,
  chats,
  sendMessage,
  profiles,
  onBack
}: {
  theme: Theme;
  lang: Language;
  chats: ChatMessage[];
  sendMessage: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles: Record<Role, UserProfile>;
  onBack: () => void;
}) {
  const isDark = theme === "dark";
  const [text, setText] = useState("");
  const threadId = "parent-psych";
  const threadMsgs = chats.filter(m => m.threadId === threadId);
  const parentProfile = profiles.parent;

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(threadId, text.trim(), "psychologist", profiles.psychologist.name);
    setText("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: isDark ? "#121212" : "#F2F2F7" }}>
      {/* Header */}
      <div style={{ background: isDark ? "#1C1C1E" : `linear-gradient(145deg,${PD},#1A3A5C)`, padding: "52px 20px 14px", borderBottom: isDark ? "1px solid #2C2C2E" : "none" }}>
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.12)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 13, fontWeight: 600, fontFamily: "inherit", padding: "5px 12px", borderRadius: 18, marginBottom: 10 }}>
          <ChevronLeft style={{ width: 15, height: 15 }}/> {lang === "vi" ? "Trở về" : "Back"}
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
            {parentProfile.avatar || "👩"}
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#FFF" }}>{parentProfile.name}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>{lang === "vi" ? "Phụ huynh của Minh Khoa" : "Parent of Minh Khoa"}</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {threadMsgs.map(m => {
          const isMe = m.senderRole === "psychologist";
          return (
            <div key={m.id} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "75%",
                background: isMe ? PC : (isDark ? "#2C2C2E" : "#FFF"),
                color: isMe ? "#FFF" : (isDark ? "#FFF" : "#000"),
                borderRadius: 16,
                padding: "10px 14px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                fontSize: 14,
                lineHeight: 1.4
              }}>
                <div>{m.text}</div>
                <div style={{ fontSize: 10, color: isMe ? "rgba(255,255,255,0.7)" : "#8E8E93", marginTop: 4, textAlign: "right" }}>{m.time}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div style={{ padding: "10px 16px 20px", background: isDark ? "#1C1C1E" : "#FFF", borderTop: isDark ? "1px solid #2C2C2E" : "1px solid #E5E5EA", display: "flex", gap: 10, alignItems: "center" }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder={lang === "vi" ? "Nhập tin nhắn..." : "Type a message..."}
          style={{
            flex: 1,
            background: isDark ? "#2C2C2E" : "#F2F2F7",
            border: "none",
            outline: "none",
            borderRadius: 18,
            padding: "10px 16px",
            fontSize: 14,
            color: isDark ? "#FFF" : "#000",
            fontFamily: "inherit"
          }}
        />
        <button onClick={handleSend} style={{ width: 36, height: 36, borderRadius: 18, background: PC, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Send style={{ width: 16, height: 16, color: "#FFF" }}/>
        </button>
      </div>
    </div>
  );
}

// ─── PsychProfileScreen ────────────────────────────────────────────────────────
function PsychProfileScreen({
  theme,
  lang,
  profiles,
  updateProfile,
  onBack,
  setTheme,
  setLang,
  isOffline,
  setIsOffline,
  isFaceIdEnabled,
  setIsFaceIdEnabled,
  onLogout
}: {
  theme: Theme;
  lang: Language;
  profiles: Record<Role, UserProfile>;
  updateProfile: (role: Role, updated: Partial<UserProfile>) => void;
  onBack: () => void;
  setTheme?: (t: Theme) => void;
  setLang?: (l: Language) => void;
  isOffline?: boolean;
  setIsOffline?: (o: boolean) => void;
  isFaceIdEnabled?: boolean;
  setIsFaceIdEnabled?: (e: boolean) => void;
  onLogout?: () => void;
}) {
  const isDark = theme === "dark";
  const [name, setName] = useState(profiles.psychologist.name);
  const [email, setEmail] = useState(profiles.psychologist.email);
  const [phone, setPhone] = useState(profiles.psychologist.phone);
  const [avatar, setAvatar] = useState(profiles.psychologist.avatar);
  const [saved, setSaved] = useState(false);

  const save = () => {
    updateProfile("psychologist", { name, email, phone, avatar });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: isDark ? "#121212" : "#F2F2F7" }}>
      <BackHeader title={lang === "vi" ? "Hồ sơ chuyên gia" : "Psychologist Profile"} onBack={onBack}/>
      <div style={{ flex: 1, padding: "16px", display: "flex", flexDirection: "column", gap: 14, overflowY: "auto" }}>
        {/* Avatar editing */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ width: 80, height: 80, borderRadius: 40, background: isDark ? "#2C2C2E" : "#FFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, border: `2px solid ${PC}` }}>
            {avatar}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["🧠", "👨‍⚕️", "👩‍⚕️", "🧑‍⚕️"].map(e => (
              <button key={e} onClick={() => setAvatar(e)} style={{ fontSize: 20, background: "none", border: "none", cursor: "pointer", opacity: avatar === e ? 1 : 0.4 }}>{e}</button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div style={{ background: isDark ? "#1C1C1E" : "#FFF", borderRadius: 18, padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#8E8E93", marginBottom: 6 }}>{lang === "vi" ? "HỌ VÀ TÊN" : "FULL NAME"}</div>
            <input value={name} onChange={e => setName(e.target.value)} style={{ width: "100%", background: isDark ? "#2C2C2E" : "#F2F2F7", border: "none", outline: "none", borderRadius: 10, padding: "10px 12px", fontSize: 14, color: isDark ? "#FFF" : "#000", fontFamily: "inherit", boxSizing: "border-box" }}/>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#8E8E93", marginBottom: 6 }}>EMAIL</div>
            <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", background: isDark ? "#2C2C2E" : "#F2F2F7", border: "none", outline: "none", borderRadius: 10, padding: "10px 12px", fontSize: 14, color: isDark ? "#FFF" : "#000", fontFamily: "inherit", boxSizing: "border-box" }}/>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#8E8E93", marginBottom: 6 }}>{lang === "vi" ? "SỐ ĐIỆN THOẠI" : "PHONE"}</div>
            <input value={phone} onChange={e => setPhone(e.target.value)} style={{ width: "100%", background: isDark ? "#2C2C2E" : "#F2F2F7", border: "none", outline: "none", borderRadius: 10, padding: "10px 12px", fontSize: 14, color: isDark ? "#FFF" : "#000", fontFamily: "inherit", boxSizing: "border-box" }}/>
          </div>
        </div>

        {saved && (
          <div style={{ background: "rgba(52,199,89,0.1)", borderRadius: 12, padding: "12px", textAlign: "center", border: "1px solid rgba(52,199,89,0.25)" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#34C759" }}>{lang === "vi" ? "✓ Đã lưu thay đổi!" : "✓ Saved changes!"}</span>
          </div>
        )}

        {!saved && (
          <PBtn label={lang === "vi" ? "💾 Lưu thay đổi" : "Save Changes"} onClick={save} color={PC}/>
        )}

        {/* Settings Card */}
        {setTheme && setLang && (
          <div style={{ background: isDark ? "#1C1C1E" : "#FFF", borderRadius: 18, padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#8E8E93", letterSpacing: 0.5, textTransform: "uppercase" }}>
              {lang === "vi" ? "CÀI ĐẶT & HỆ THỐNG" : "SYSTEM SETTINGS"}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, color: isDark ? "#FFF" : "#000" }}>{lang === "vi" ? "Chế độ tối (Dark Mode)" : "Dark Mode"}</span>
              <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} style={{ width: 50, height: 28, borderRadius: 14, background: theme === "dark" ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.25s" }}>
                <div style={{ position: "absolute", top: 3, left: theme === "dark" ? 24 : 3, width: 22, height: 22, borderRadius: 11, background: "#FFF", transition: "left 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }}/>
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, color: isDark ? "#FFF" : "#000" }}>{lang === "vi" ? "Chế độ ngoại tuyến" : "Offline Mode"}</span>
              <button onClick={() => setIsOffline?.(!isOffline)} style={{ width: 50, height: 28, borderRadius: 14, background: isOffline ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.25s" }}>
                <div style={{ position: "absolute", top: 3, left: isOffline ? 24 : 3, width: 22, height: 22, borderRadius: 11, background: "#FFF", transition: "left 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }}/>
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, color: isDark ? "#FFF" : "#000" }}>{lang === "vi" ? "Xác thực Face ID" : "Face ID Security"}</span>
              <button onClick={() => setIsFaceIdEnabled?.(!isFaceIdEnabled)} style={{ width: 50, height: 28, borderRadius: 14, background: isFaceIdEnabled ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.25s" }}>
                <div style={{ position: "absolute", top: 3, left: isFaceIdEnabled ? 24 : 3, width: 22, height: 22, borderRadius: 11, background: "#FFF", transition: "left 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }}/>
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, color: isDark ? "#FFF" : "#000" }}>{lang === "vi" ? "Ngôn ngữ" : "Language"}</span>
              <div style={{ display: "flex", gap: 4 }}>
                <button onClick={() => setLang("vi")} style={{ padding: "4px 8px", borderRadius: 6, border: lang === "vi" ? `1px solid ${PC}` : "1px solid #E5E5EA", background: lang === "vi" ? `${PC}15` : "#FFF", color: lang === "vi" ? PC : "#6C6C70", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>VI</button>
                <button onClick={() => setLang("en")} style={{ padding: "4px 8px", borderRadius: 6, border: lang === "en" ? `1px solid ${PC}` : "1px solid #E5E5EA", background: lang === "en" ? `${PC}15` : "#FFF", color: lang === "en" ? PC : "#6C6C70", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>EN</button>
              </div>
            </div>
          </div>
        )}

        <button onClick={onLogout} style={{ width: "100%", height: 50, borderRadius: 14, border: "1.5px solid #FF3B30", background: "transparent", color: "#FF3B30", cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 8 }}>
          {lang === "vi" ? "Đăng xuất" : "Log Out"}
        </button>
      </div>
    </div>
  );
}

const CLINICAL_EVALUATOR_SUGGESTIONS_VI = [
  "Triệu chứng lo âu ở trẻ em 😰",
  "Cách làm giảm stress thi cử 📚",
  "Dấu hiệu trầm cảm tuổi học đường 😔",
  "Phương pháp trị liệu hành vi nhận thức CBT 🧠"
];
const CLINICAL_EVALUATOR_SUGGESTIONS_EN = [
  "Anxiety symptoms in children 😰",
  "How to reduce exam stress 📚",
  "Signs of depression in school age 😔",
  "Cognitive behavioral therapy (CBT) methods 🧠"
];
const CLINICAL_EVALUATOR_RESPONSES: Record<string, string> = {
  "lo âu": "Triệu chứng lo âu ở trẻ em bao gồm: Bồn chồn, đổ mồ hôi, khó thở, lo sợ vô cớ, thu mình, kết quả học tập sút kém, đau bụng hoặc nhức đầu không rõ nguyên nhân sinh lý.",
  "anxiety": "Anxiety symptoms in kids: Restlessness, sweating, shortness of breath, irrational fears, withdrawal, drop in academic performance, unexplained headaches or stomach aches.",
  "stress": "Giảm stress thi cử: 1. Lập kế hoạch học tập vừa sức; 2. Đảm bảo ngủ đủ 8 tiếng; 3. Luyện tập hít thở sâu giảm căng thẳng; 4. Tránh so sánh điểm số với bạn bè.",
  "thi cử": "Giảm stress thi cử: 1. Lập kế hoạch học tập vừa sức; 2. Đảm bảo ngủ đủ 8 tiếng; 3. Luyện tập hít thở sâu giảm căng thẳng; 4. Tránh so sánh điểm số với bạn bè.",
  "trầm cảm": "Dấu hiệu trầm cảm học đường: Tâm trạng buồn bã kéo dài trên 2 tuần, mất hứng thú với sở thích cũ, thay đổi thói quen ngủ/ăn, hay khóc hoặc có hành vi chống đối bất ngờ.",
  "depression": "Signs of school-age depression: Persistent sad mood for over 2 weeks, loss of interest in hobbies, changes in sleep/eating habits, frequent crying, or sudden rebellious behavior.",
  "cbt": "CBT (Trị liệu hành vi nhận thức) tập trung vào nhận diện suy nghĩ tiêu cực vô lý, tái cấu trúc nhận thức và thay đổi hành vi tương ứng để giải quyết lo âu, căng thẳng hiệu quả.",
  "cognitive": "CBT (Cognitive Behavioral Therapy) focuses on identifying irrational negative thoughts, cognitive restructuring, and changing behaviors to effectively manage anxiety and stress."
};

function PsychNotificationCenterScreen({
  navigate,
  notifications,
  markNotificationRead,
  markAllNotificationsRead,
  lang
}: {
  navigate: (s: PsychScreen) => void;
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: Role | "all") => void;
  lang: Language;
}) {
  const markAll = () => markAllNotificationsRead("psychologist");
  const typeIcon = (t: string) => ({ "screen-time": "⏱️", "location": "📍", "app": "📱", "reward": "🎁", "mission": "🎯", "security": "🛡️", "system": "⚙️" }[t] || "🔔");
  const psychNotes = notifications.filter(n => n.role === "psychologist" || n.role === "all");
  const unreadCount = psychNotes.filter(n => !n.read).length;
  return (
    <div style={{ background: "#F2F2F7", flex: 1, overflowY: "auto", scrollbarWidth: "none", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "linear-gradient(135deg, #0A2540 0%, #5AC8FA 100%)", padding: "56px 20px 24px", flexShrink: 0 }}>
        <button onClick={() => navigate("psych-home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} /> Trang chủ
        </button>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#FFF" }}>{lang === "vi" ? "Thông báo 🔔" : "Notifications 🔔"}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", marginTop: 4 }}>
              {lang === "vi" ? `Bạn có ${unreadCount} thông báo chưa đọc` : `You have ${unreadCount} unread notifications`}
            </div>
          </div>
          {unreadCount > 0 && (
            <button onClick={markAll} style={{ padding: "6px 12px", borderRadius: 12, background: "rgba(255,255,255,0.25)", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, color: "#FFF", fontFamily: "inherit" }}>
              {lang === "vi" ? "Đọc tất cả" : "Mark all read"}
            </button>
          )}
        </div>
      </div>
      <div style={{ flex: 1, padding: "16px" }}>
        {psychNotes.length === 0 ? (
          <div style={{ padding: "40px 0", textAlign: "center", color: "#8E8E93" }}>
            <div style={{ fontSize: 48, marginBottom: 10 }}>🔔</div>
            <div>{lang === "vi" ? "Không có thông báo nào" : "No notifications"}</div>
          </div>
        ) : (
          psychNotes.map(n => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              style={{
                background: "#FFF",
                borderRadius: 16,
                padding: "14px 16px",
                marginBottom: 10,
                display: "flex",
                gap: 12,
                cursor: "pointer",
                borderLeft: n.read ? "none" : "4px solid #5AC8FA",
                boxShadow: "0 1px 8px rgba(0,0,0,0.05)",
                opacity: n.read ? 0.8 : 1,
                transition: "opacity 0.2s"
              }}
            >
              <div style={{ fontSize: 24, alignSelf: "flex-start", marginTop: 2 }}>{typeIcon(n.type)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: n.read ? 600 : 700, color: "#000" }}>{n.title}</div>
                <div style={{ fontSize: 12, color: "#6C6C70", marginTop: 3, lineHeight: 1.4 }}>{n.desc}</div>
                <div style={{ fontSize: 10, color: "#8E8E93", marginTop: 6 }}>{n.time}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function AIClinicalEvaluatorScreen({
  navigate,
  isOffline,
  lang
}: {
  navigate: (s: PsychScreen) => void;
  isOffline: boolean;
  lang: Language;
}) {
  const [messages, setMessages] = useState([
    { role: "ai", text: lang === "vi" ? "Xin chào! Tôi là Trợ lý Lâm sàng AI T-GUARD. Tôi có thể hỗ trợ bạn chẩn đoán sớm và gợi ý phương án điều trị tâm lý trẻ em. Bạn cần hỗ trợ về vấn đề gì?" : "Hello! I am T-GUARD AI Clinical Evaluator. I can assist you with early assessment and suggest psychological intervention plans. What do you need help with?" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const suggestions = lang === "vi" ? CLINICAL_EVALUATOR_SUGGESTIONS_VI : CLINICAL_EVALUATOR_SUGGESTIONS_EN;
  const send = () => {
    if (!input.trim() || isOffline) return;
    const q = input.trim();
    setMessages(m => [...m, { role: "user", text: q }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const qLower = q.toLowerCase();
      let reply = "";
      const psychKeyword = Object.keys(CLINICAL_EVALUATOR_RESPONSES).find(k => qLower.includes(k));
      if (lang === "vi") {
        reply = psychKeyword ? CLINICAL_EVALUATOR_RESPONSES[psychKeyword] : "Cảm ơn ý kiến chuyên môn của bạn. Theo tiêu chuẩn DSM-5, các hành vi này nên được quan sát đa chiều cả từ phụ huynh và giáo viên. Bạn có muốn phân tích thêm không?";
      } else {
        reply = psychKeyword ? CLINICAL_EVALUATOR_RESPONSES[psychKeyword] : "Thank you for your clinical input. According to DSM-5 guidelines, these behaviors should be cross-observed from both parents and teachers. Would you like to evaluate further?";
      }
      setMessages(m => [...m, { role: "ai", text: reply }]);
      setTyping(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }, 1400);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };
  return (
    <div style={{ background: "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ background: "linear-gradient(135deg, #0A2540 0%, #5AC8FA 100%)", padding: "56px 20px 20px", flexShrink: 0 }}>
        <button onClick={() => navigate("psych-home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} /> Trang chủ
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🧠</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#FFF" }}>{lang === "vi" ? "Trợ lý Lâm sàng AI" : "AI Clinical Evaluator"}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>
              {isOffline ? (lang === "vi" ? "● Ngoại tuyến" : "● Offline") : (lang === "vi" ? "● Sẵn sàng phân tích" : "● Ready to evaluate")}
            </div>
          </div>
        </div>
      </div>
      {isOffline && (
        <div style={{ background: "#FF9500", color: "#FFF", fontSize: 12, padding: "8px 12px", textAlign: "center", fontWeight: 600, flexShrink: 0 }}>
          {lang === "vi" ? "⚠️ Ngoại tuyến - Trợ lý lâm sàng tạm thời không hoạt động trực tuyến" : "⚠️ Offline - Clinical Evaluator is temporarily offline"}
        </div>
      )}
      <div style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none", padding: "14px 16px" }}>
        {messages.length <= 1 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: "#8E8E93", marginBottom: 8 }}>{lang === "vi" ? "Gợi ý phân tích:" : "Suggestions for analysis:"}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {suggestions.map(s => (
                <button key={s} onClick={() => { setInput(s); setTimeout(send, 100); }} style={{ padding: "6px 12px", borderRadius: 16, background: "#FFF", border: "1.5px solid #5AC8FA30", cursor: "pointer", fontSize: 12, fontWeight: 500, color: "#5AC8FA", fontFamily: "inherit" }}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
            {m.role === "ai" && <div style={{ width: 28, height: 28, borderRadius: 14, background: "#5AC8FA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0, marginRight: 8, alignSelf: "flex-end" }}>🧠</div>}
            <div style={{ maxWidth: "78%", padding: "10px 14px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", background: m.role === "user" ? "#5AC8FA" : "#FFF", boxShadow: "0 1px 6px rgba(0,0,0,0.08)", color: m.role === "user" ? "#FFF" : "#000" }}>
              <span style={{ fontSize: 14, lineHeight: 1.55 }}>{m.text}</span>
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#5AC8FA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🧠</div>
            <div style={{ padding: "10px 16px", background: "#FFF", borderRadius: "18px 18px 18px 4px", boxShadow: "0 1px 6px rgba(0,0,0,0.08)" }}>
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2].map(i => <motion.div key={i} style={{ width: 7, height: 7, borderRadius: 4, background: "#C7C7CC" }} animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />)}
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div style={{ padding: "10px 14px 16px", background: "#FFF", borderTop: "1px solid rgba(0,0,0,0.07)", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder={lang === "vi" ? "Hỏi Trợ lý Lâm sàng..." : "Ask Clinical Evaluator..."} style={{ flex: 1, background: "#F2F2F7", border: "none", outline: "none", borderRadius: 20, padding: "10px 14px", fontSize: 15, color: "#000", fontFamily: "inherit" }} />
          <button onClick={send} disabled={!input.trim()} style={{ width: 40, height: 40, borderRadius: 20, background: input.trim() ? "#5AC8FA" : "#E5E5EA", border: "none", cursor: input.trim() ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}>
            <Send style={{ width: 17, height: 17, color: "#FFF" }} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PsychApp ─────────────────────────────────────────────────────────────────
export default function PsychApp({
  theme,
  setTheme,
  lang,
  setLang,
  isOffline,
  setIsOffline,
  notifications,
  addNotification,
  markNotificationRead,
  markAllNotificationsRead,
  chats,
  sendMessage,
  profiles,
  updateProfile,
  isFaceIdEnabled,
  setIsFaceIdEnabled,
  triggerFaceId,
  onLogout
}: {
  theme: Theme;
  setTheme: (t: Theme) => void;
  lang: Language;
  setLang: (l: Language) => void;
  isOffline: boolean;
  setIsOffline: (o: boolean) => void;
  notifications: NotificationItem[];
  addNotification: (n: Omit<NotificationItem, "id" | "time" | "read">) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: Role | "all") => void;
  chats: ChatMessage[];
  sendMessage: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles: Record<Role, UserProfile>;
  updateProfile: (role: Role, updated: Partial<UserProfile>) => void;
  isFaceIdEnabled: boolean;
  setIsFaceIdEnabled: (e: boolean) => void;
  triggerFaceId: (cb: () => void) => void;
  onLogout: () => void;
}) {
  const [tab, setTab] = useState<PsychTab>("home");
  const [stack, setStack] = useState<PsychScreen[]>(["psych-home"]);
  const [activePatient, setActivePatient] = useState<string>(PATIENTS[0].id);
  const screen = stack[stack.length-1];
  const patient = PATIENTS.find(p=>p.id===activePatient) || PATIENTS[0];

  const navigate = (s: PsychScreen, t?: PsychTab) => {
    if (t) setTab(t);
    setStack(prev => [...prev, s]);
  };
  const handleTab = (t: PsychTab) => {
    setTab(t);
    const map: Record<PsychTab,PsychScreen> = { home:"psych-home", patients:"patients-list", schedule:"assessment-list", reports:"parent-reports" };
    setStack([map[t]]);
  };

  const renderScreen = () => {
    switch (screen) {
      case "psych-home":        return <PsychHomeScreen navigate={navigate} profiles={profiles} lang={lang} notifications={notifications}/>;
      case "patients-list":     return <PatientsListScreen navigate={navigate} setActive={setActivePatient}/>;
      case "child-profile":     return <ChildProfileScreen patient={patient} navigate={navigate}/>;
      case "assessment-list":   return <AssessmentListScreen navigate={navigate}/>;
      case "assessment-new":    return <AssessmentNewScreen navigate={navigate} addNotification={addNotification} lang={lang}/>;
      case "mood-tracking":     return <MoodTrackingScreen patient={patient} navigate={navigate}/>;
      case "behavior-analysis": return <BehaviorAnalysisScreen navigate={navigate}/>;
      case "scheduling":        return <SchedulingScreen navigate={navigate}/>;
      case "ai-scoring":        return <AIScoringScreen navigate={navigate}/>;
      case "risk-detection":    return <RiskDetectionScreen navigate={navigate}/>;
      case "parent-reports":    return <ParentReportsScreen navigate={navigate} addNotification={addNotification} lang={lang}/>;
      case "psych-chat":        return <PsychChatScreen theme={theme} lang={lang} chats={chats} sendMessage={(t, m, r, n) => sendMessage(t, m + (isOffline ? " (Chờ kết nối ⏳)" : ""), r, n)} profiles={profiles} onBack={() => setStack(p => p.filter(x => x !== "psych-chat"))}/>;
      case "psych-profile":     return <PsychProfileScreen theme={theme} lang={lang} profiles={profiles} updateProfile={updateProfile} onBack={() => setStack(p => p.filter(x => x !== "psych-profile"))} setTheme={setTheme} setLang={setLang} isOffline={isOffline} setIsOffline={setIsOffline} isFaceIdEnabled={isFaceIdEnabled} setIsFaceIdEnabled={setIsFaceIdEnabled} onLogout={onLogout}/>;
      case "psych-notifications": return <PsychNotificationCenterScreen navigate={navigate} notifications={notifications} markNotificationRead={markNotificationRead} markAllNotificationsRead={markAllNotificationsRead} lang={lang}/>;
      case "ai-clinical-evaluator": return <AIClinicalEvaluatorScreen navigate={navigate} isOffline={isOffline} lang={lang}/>;
      default:                  return <PsychHomeScreen navigate={navigate} profiles={profiles} lang={lang} notifications={notifications}/>;
    }
  };

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", overflow:"hidden", background: theme === "dark" ? "#121212" : "#F2F2F7" }}>
      <motion.div key={screen} initial={{ opacity:0, x:16 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.24, ease:[0.25,0.46,0.45,0.94] }} style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
        {renderScreen()}
      </motion.div>
      <PsychTabBar tab={tab} onTab={handleTab}/>
      <HomeBar theme={theme}/>
    </div>
  );
}
