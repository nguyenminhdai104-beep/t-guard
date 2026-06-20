import React, { useState } from "react";
import { motion } from "motion/react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip as RChart, ResponsiveContainer,
  AreaChart, Area, LineChart, Line, PieChart, Pie, Cell,
} from "recharts";
import {
  Home, Megaphone, BarChart2, Wallet,
  ChevronRight, ChevronLeft, Plus, Check, X, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle, Upload, FileText, Sparkles,
  Target, CreditCard, Clock, Download, Send, Bell, Eye, Settings, User, Brain, Wifi,
} from "lucide-react";
import type { Theme, AdPartnerScreen, AdPartnerTab, Language, NotificationItem, ChatMessage, UserProfile, Role } from "./shared";
import { HomeBar, getTranslation, HomeBar as SharedHomeBar } from "./shared";

// ─── Brand ───────────────────────────────────────────────────────────────────
const AC = "#FF2D55";    // ad-partner rose-red
const AD = "#1A0A12";   // deep dark

// ─── Utilities ───────────────────────────────────────────────────────────────
const fmt = (n: number) =>
  n >= 1_000_000_000 ? `${(n / 1_000_000_000).toFixed(1)}B`
  : n >= 1_000_000   ? `${(n / 1_000_000).toFixed(1)}M`
  : n >= 1_000       ? `${(n / 1_000).toFixed(0)}K`
  : `${n}`;
const fmtVND = (n: number) => fmt(Math.abs(n)) + " đ";
const pct = (a: number, b: number) => b === 0 ? 0 : Math.round((a / b) * 100);

// ─── Data ─────────────────────────────────────────────────────────────────────
interface Campaign {
  id:string; name:string; category:string; targetAge:string; color:string;
  status:"active"|"pending"|"completed"|"paused";
  budget:number; spent:number; impressions:number; clicks:number;
  startDate:string; endDate:string; ctr:number; reach:number;
}

const CAMPAIGNS: Campaign[] = [
  { id:"c1", name:"Tết 2026 – Vinamilk Kids",       category:"FMCG",       targetAge:"6-12", color:"#FF2D55",
    status:"active",    budget:50_000_000, spent:32_500_000, impressions:125_000, clicks:3_750, ctr:3.0, reach:98_000,
    startDate:"01/01/2026", endDate:"15/01/2026" },
  { id:"c2", name:"Back to School – SmartPen",       category:"Giáo dục",   targetAge:"8-15", color:"#007AFF",
    status:"active",    budget:30_000_000, spent:18_000_000, impressions:89_000,  clicks:2_670, ctr:3.0, reach:72_000,
    startDate:"15/08/2025", endDate:"30/08/2025" },
  { id:"c3", name:"Thiết bị học tập iLearn Pro",     category:"Công nghệ",  targetAge:"8-15", color:"#AF52DE",
    status:"pending",   budget:25_000_000, spent:0,          impressions:0,       clicks:0,     ctr:0,   reach:0,
    startDate:"20/06/2026", endDate:"20/07/2026" },
  { id:"c4", name:"ABC Games – Toán vui",            category:"Giải trí",   targetAge:"5-10", color:"#34C759",
    status:"completed", budget:20_000_000, spent:19_800_000, impressions:95_000,  clicks:3_800, ctr:4.0, reach:80_000,
    startDate:"01/03/2026", endDate:"31/03/2026" },
];

const WEEKLY = [
  { day:"T2", imp:18_500, clk:520,  spend:4_200_000 },
  { day:"T3", imp:21_000, clk:630,  spend:4_800_000 },
  { day:"T4", imp:24_500, clk:735,  spend:5_500_000 },
  { day:"T5", imp:19_200, clk:576,  spend:4_300_000 },
  { day:"T6", imp:22_800, clk:684,  spend:5_100_000 },
  { day:"T7", imp:28_000, clk:840,  spend:6_200_000 },
  { day:"CN", imp:15_000, clk:450,  spend:3_400_000 },
];

const AGE_CTR = [
  { age:"5-6",  ctr:2.1, color:"#FF9500"  },
  { age:"7-8",  ctr:3.4, color:"#FF2D55"  },
  { age:"9-10", ctr:4.2, color:"#AF52DE"  },
  { age:"11-12",ctr:3.8, color:"#007AFF"  },
  { age:"13-15",ctr:2.9, color:"#5AC8FA"  },
];

const BUDGET_DIST = [
  { name:"Tết 2026",    value:50, color:"#FF2D55" },
  { name:"Back to School",value:30, color:"#007AFF" },
  { name:"iLearn Pro",  value:25, color:"#AF52DE" },
  { name:"ABC Games",   value:20, color:"#34C759"  },
];

const PAYMENTS = [
  { id:"tx1", type:"deposit",  amount: 100_000_000, date:"01/06/2026", status:"completed", method:"Chuyển khoản", ref:"TXN-20260601" },
  { id:"tx2", type:"spend",    amount:- 32_500_000, date:"18/06/2026", status:"completed", method:"Số dư",        ref:"CAM-C1" },
  { id:"tx3", type:"spend",    amount:- 18_000_000, date:"15/06/2026", status:"completed", method:"Số dư",        ref:"CAM-C2" },
  { id:"tx4", type:"deposit",  amount:  50_000_000, date:"15/05/2026", status:"completed", method:"Thẻ tín dụng", ref:"TXN-20260515" },
  { id:"tx5", type:"refund",   amount:     200_000, date:"02/06/2026", status:"completed", method:"Hoàn tiền",    ref:"REF-C4" },
];

const AI_RECS = [
  { id:"r1", title:"Tăng ngân sách chiến dịch Tết",     desc:"CTR 3.0% rất tốt. Tăng ngân sách thêm 30% dự kiến +45% impressions.", impact:"high",   roi:"+45%", emoji:"📈", action:"Tăng ngân sách" },
  { id:"r2", title:"Nhắm tuổi 9-10 cho Back to School", desc:"Nhóm 9-10 tuổi có CTR cao hơn 24% so với các nhóm khác trong category này.", impact:"high",   roi:"+24%", emoji:"🎯", action:"Chỉnh target" },
  { id:"r3", title:"Lên lịch đăng vào cuối tuần",        desc:"T7-CN có lượt hiển thị cao hơn 35%. Tập trung ngân sách vào cuối tuần.", impact:"medium", roi:"+35%", emoji:"📅", action:"Tối ưu lịch" },
  { id:"r4", title:"Thêm định dạng video 15s",           desc:"Video ngắn có tỷ lệ hoàn thành 78% vs banner 32%. ROI dự kiến tăng mạnh.", impact:"medium", roi:"+52%", emoji:"🎬", action:"Tạo nội dung" },
];

const SUBMISSIONS = [
  { id:"s1", title:"Banner Tết 2026 – 320×50",   type:"Banner", campaign:"c1", status:"approved",  date:"28/12/2025", reason:"" },
  { id:"s2", title:"Video Back to School 30s",    type:"Video",  campaign:"c2", status:"approved",  date:"10/08/2025", reason:"" },
  { id:"s3", title:"Banner iLearn Pro – 728×90",  type:"Banner", campaign:"c3", status:"pending",   date:"15/06/2026", reason:"" },
  { id:"s4", title:"Native Ad – ABC Games v1",    type:"Native", campaign:"c4", status:"rejected",  date:"05/06/2026", reason:"Nội dung có nhân vật đấu tranh không phù hợp trẻ dưới 8 tuổi." },
];

const VIOLATIONS = [
  { id:"v1", campaign:"c4", title:"Nội dung không phù hợp tuổi",
    desc:"Quảng cáo có hình ảnh chiến đấu không phù hợp với trẻ dưới 8 tuổi theo tiêu chuẩn T-GUARD.",
    severity:"medium", status:"resolved", date:"05/06/2026",
    action:"Nội dung đã được điều chỉnh và tái nộp thành công." },
];

const BALANCE = 49_700_000;

// ─── Helpers ──────────────────────────────────────────────────────────────────
const STATUS_CFG: Record<string,{bg:string;color:string;label:string}> = {
  active:    { bg:"rgba(52,199,89,0.13)",  color:"#34C759", label:"Đang chạy"  },
  pending:   { bg:"rgba(255,149,0,0.13)",  color:"#FF9500", label:"Chờ duyệt"  },
  completed: { bg:"rgba(90,200,250,0.13)", color:"#5AC8FA", label:"Hoàn thành" },
  paused:    { bg:"rgba(142,142,147,0.13)",color:"#8E8E93", label:"Tạm dừng"   },
  approved:  { bg:"rgba(52,199,89,0.13)",  color:"#34C759", label:"Đã duyệt"   },
  rejected:  { bg:"rgba(255,59,48,0.13)",  color:"#FF3B30", label:"Từ chối"    },
  resolved:  { bg:"rgba(90,200,250,0.13)", color:"#5AC8FA", label:"Đã xử lý"  },
  medium:    { bg:"rgba(255,149,0,0.13)",  color:"#FF9500", label:"Trung bình"  },
  high:      { bg:"rgba(255,59,48,0.13)",  color:"#FF3B30", label:"Cao"         },
  low:       { bg:"rgba(52,199,89,0.13)",  color:"#34C759", label:"Thấp"        },
};
function Pill({ status }: { status:string }) {
  const c = STATUS_CFG[status] || STATUS_CFG.pending;
  return <span style={{ fontSize:10, fontWeight:700, color:c.color, background:c.bg, padding:"3px 9px", borderRadius:10, whiteSpace:"nowrap" }}>{c.label}</span>;
}

function MetricCard({ label, value, sub, color=AC, trend }: { label:string; value:string; sub?:string; color?:string; trend?:"up"|"down" }) {
  return (
    <div style={{ background:"#FFF", borderRadius:16, padding:"14px", boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
      <div style={{ fontSize:11, color:"#8E8E93", marginBottom:6 }}>{label}</div>
      <div style={{ fontSize:22, fontWeight:800, color, lineHeight:1 }}>{value}</div>
      {sub && (
        <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:5 }}>
          {trend==="up" && <TrendingUp style={{ width:12, height:12, color:"#34C759" }}/>}
          {trend==="down" && <TrendingDown style={{ width:12, height:12, color:"#FF3B30" }}/>}
          <span style={{ fontSize:10, color:trend==="up"?"#34C759":trend==="down"?"#FF3B30":"#8E8E93" }}>{sub}</span>
        </div>
      )}
    </div>
  );
}

function AdHeader({ title, sub, onBack }: { title:string; sub?:string; onBack?:()=>void }) {
  return (
    <div style={{ background:`linear-gradient(145deg,#1A0510 0%,#3D0A1E 50%,${AC} 100%)`, padding:"52px 20px 20px" }}>
      {onBack && (
        <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.12)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
          <ChevronLeft style={{ width:15, height:15 }}/> Trở về
        </button>
      )}
      <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>{title}</div>
      {sub && <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginTop:3 }}>{sub}</div>}
    </div>
  );
}

// ─── Tab Bar ─────────────────────────────────────────────────────────────────
function AdTabBar({ tab, onTab }: { tab:AdPartnerTab; onTab:(t:AdPartnerTab)=>void }) {
  const tabs: { id:AdPartnerTab; Icon:React.ElementType; label:string }[] = [
    { id:"home",      Icon:Home,     label:"Tổng quan"  },
    { id:"campaigns", Icon:Megaphone,label:"Chiến dịch" },
    { id:"analytics", Icon:BarChart2,label:"Phân tích"  },
    { id:"finance",   Icon:Wallet,   label:"Tài chính"  },
    { id:"profile",   Icon:User,     label:"Hồ sơ"      },
  ];
  return (
    <div style={{ display:"flex", background:"rgba(255,255,255,0.97)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(0,0,0,0.08)", padding:"8px 0 0", flexShrink:0 }}>
      {tabs.map(t=>{
        const active = tab===t.id;
        return (
          <button key={t.id} onClick={()=>onTab(t.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, background:"none", border:"none", cursor:"pointer", padding:"4px 0 12px", fontFamily:"inherit" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.9)"}}
            onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:42, height:28, borderRadius:14, background:active?`${AC}18`:"transparent", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <t.Icon style={{ width:21, height:21, color:active?AC:"#8E8E93" }}/>
            </div>
            <span style={{ fontSize:10, fontWeight:active?700:400, color:active?AC:"#8E8E93" }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Screens ─────────────────────────────────────────────────────────────────

function AdHomeScreen({
  navigate,
  theme,
  lang,
  isOffline,
  notifications
}: {
  navigate: (s: AdPartnerScreen, t?: AdPartnerTab) => void;
  theme: Theme;
  lang: Language;
  isOffline?: boolean;
  notifications: NotificationItem[];
}) {
  const totalImpressions = CAMPAIGNS.reduce((s,c)=>s+c.impressions,0);
  const totalClicks      = CAMPAIGNS.reduce((s,c)=>s+c.clicks,0);
  const totalSpent       = CAMPAIGNS.reduce((s,c)=>s+c.spent,0);
  const avgCTR           = totalImpressions>0 ? (totalClicks/totalImpressions*100).toFixed(2) : "0.00";
  const active           = CAMPAIGNS.filter(c=>c.status==="active").length;

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      {/* Offline Banner */}
      {isOffline && (
        <div style={{ background: "linear-gradient(90deg, #FFE082, #FFB300)", color: "#5D4037", padding: "8px 16px", display: "flex", alignItems: "center", gap:8, fontSize: 13, fontWeight: 700, justifyContent: "center", zIndex: 99 }}>
          <Wifi style={{ width: 16, height: 16 }} />
          <span>{lang === "vi" ? "Chế độ ngoại tuyến đang kích hoạt" : "Offline mode active"}</span>
        </div>
      )}

      {/* Header */}
      <div style={{ background:`linear-gradient(145deg,#1A0510 0%,#3D0A1E 55%,${AC} 100%)`, padding:"52px 20px 24px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:18 }}>
          <div>
            <div style={{ fontSize:11, color:`${AC}`, letterSpacing:1.2, textTransform:"uppercase", marginBottom:4 }}>ĐỐI TÁC QUẢNG CÁO</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>FMCG Corp Vietnam</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.65)", marginTop:2 }}>ID: ADV-2024-00847</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end" }}>
            {/* Bell & Chat Button */}
            <div style={{ display:"flex", gap:8, marginBottom:8 }}>
              <button onClick={() => navigate("adpartner-chat")} style={{ width:32, height:32, borderRadius:16, background:"rgba(255,255,255,0.12)", border:"none", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"#FFF" }}>
                <Send style={{ width:14, height:14 }} />
              </button>
              <button onClick={() => navigate("adpartner-notifications")} style={{ position:"relative", width:32, height:32, borderRadius:16, background:"rgba(255,255,255,0.12)", border:"none", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"#FFF" }}>
                <Bell style={{ width:14, height:14 }} />
                {notifications.filter(n => !n.read && (n.role === "ad-partner" || n.role === "all")).length > 0 && (
                  <div style={{ position:"absolute", top:0, right:0, width:10, height:10, borderRadius:5, background:"#FF3B30" }} />
                )}
              </button>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)" }}>Số dư khả dụng</div>
              <div style={{ fontSize:20, fontWeight:800, color:"#FFF", marginTop:2 }}>{fmtVND(BALANCE)}</div>
              <button onClick={()=>navigate("payment","finance")} style={{ marginTop:6, height:28, paddingLeft:10, paddingRight:10, borderRadius:14, background:"rgba(255,255,255,0.18)", border:"1px solid rgba(255,255,255,0.3)", cursor:"pointer", color:"#FFF", fontSize:10, fontWeight:700, fontFamily:"inherit" }}>+ Nạp tiền</button>
            </div>
          </div>
        </div>

        {/* KPI strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8 }}>
          {[
            { val:fmt(totalImpressions), label:"Impressions",  color:"#FFF"     },
            { val:fmt(totalClicks),      label:"Clicks",        color:"#A5FF78"  },
            { val:`${avgCTR}%`,          label:"CTR TB",        color:"#FFD700"  },
            { val:`${active}`,           label:"Đang chạy",     color:AC         },
          ].map(k=>(
            <div key={k.label} style={{ background:"rgba(255,255,255,0.1)", borderRadius:12, padding:"10px 8px", textAlign:"center" }}>
              <div style={{ fontSize:16, fontWeight:800, color:k.color }}>{k.val}</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.7)", marginTop:2 }}>{k.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Spend area chart */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>Chi tiêu 7 ngày</div>
            <span style={{ fontSize:11, color:AC, fontWeight:600 }}>{fmtVND(WEEKLY.reduce((s,d)=>s+d.spend,0))}</span>
          </div>
          <ResponsiveContainer width="100%" height={110}>
            <AreaChart data={WEEKLY} margin={{ top:4, right:4, left:-28, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"#8E8E93" }}/>
              <RChart contentStyle={{ borderRadius:10, border:"none", boxShadow:"0 4px 14px rgba(0,0,0,0.1)", fontSize:11 }} formatter={(v:number)=>[fmtVND(v),"Chi tiêu"]}/>
              <Area type="monotone" dataKey="spend" stroke={AC} fill={`${AC}20`} strokeWidth={2.5}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Active campaigns */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>Chiến dịch đang chạy</div>
          <button onClick={()=>navigate("campaign-list","campaigns")} style={{ background:"none", border:"none", cursor:"pointer", color:AC, fontSize:13, fontWeight:600, fontFamily:"inherit" }}>Xem tất cả →</button>
        </div>
        {CAMPAIGNS.filter(c=>c.status==="active").map(c=>(
          <button key={c.id} onClick={()=>navigate("campaign-detail","campaigns")} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"13px 14px", background:"#FFF", borderRadius:16, border:`2px solid ${c.color}22`, cursor:"pointer", marginBottom:8, textAlign:"left", fontFamily:"inherit", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ width:42, height:42, borderRadius:13, background:`${c.color}18`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <Megaphone style={{ width:20, height:20, color:c.color }}/>
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#000", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.name}</div>
              <div style={{ fontSize:11, color:"#8E8E93", marginBottom:5 }}>CTR {c.ctr}% · {fmt(c.impressions)} impressions</div>
              <div style={{ height:4, borderRadius:2, background:"#F2F2F7" }}>
                <div style={{ width:`${pct(c.spent,c.budget)}%`, height:"100%", borderRadius:2, background:c.color }}/>
              </div>
            </div>
            <div style={{ textAlign:"right", flexShrink:0 }}>
              <div style={{ fontSize:12, fontWeight:700, color:c.color }}>{pct(c.spent,c.budget)}%</div>
              <div style={{ fontSize:9, color:"#8E8E93" }}>ngân sách</div>
            </div>
          </button>
        ))}

        {/* Quick actions */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginTop:4 }}>
          {[
            { label:"🚀 Tạo chiến dịch mới", screen:"campaign-new"    as AdPartnerScreen, tab:"campaigns" as AdPartnerTab, color:AC },
            { label:"🤖 Trợ lý tối ưu AI",    screen:"ai-campaign-optimizer" as AdPartnerScreen, tab:"analytics" as AdPartnerTab, color:"#AF52DE" },
            { label:"📄 Nộp nội dung",         screen:"content-submit" as AdPartnerScreen, tab:"campaigns" as AdPartnerTab, color:"#007AFF" },
            { label:"💬 Chat với Admin",       screen:"adpartner-chat" as AdPartnerScreen, tab:"profile" as AdPartnerTab, color:"#34C759" },
          ].map(a=>(
            <button key={a.label} onClick={()=>navigate(a.screen,a.tab)} style={{ height:50, borderRadius:14, background:`${a.color}12`, border:`1.5px solid ${a.color}28`, cursor:"pointer", color:a.color, fontSize:12, fontWeight:700, fontFamily:"inherit" }}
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

function CampaignListScreen({ navigate }: { navigate:(s:AdPartnerScreen)=>void }) {
  const [filter, setFilter] = useState<"all"|"active"|"pending"|"completed">("all");
  const filtered = filter==="all" ? CAMPAIGNS : CAMPAIGNS.filter(c=>c.status===filter);

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#1A0510,#3D0A1E)`, padding:"52px 20px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>Chiến dịch 📢</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginTop:3 }}>{CAMPAIGNS.length} chiến dịch tổng cộng</div>
          </div>
          <button onClick={()=>navigate("campaign-new")} style={{ height:38, paddingLeft:14, paddingRight:14, borderRadius:19, background:AC, border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", gap:6 }}>
            <Plus style={{ width:14, height:14 }}/> Tạo mới
          </button>
        </div>
        <div style={{ display:"flex", gap:6 }}>
          {(["all","active","pending","completed"] as const).map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{ padding:"5px 12px", borderRadius:14, background:filter===f?"rgba(255,255,255,0.25)":"rgba(255,255,255,0.1)", border:filter===f?"1px solid rgba(255,255,255,0.5)":"none", cursor:"pointer", fontSize:11, fontWeight:700, color:"#FFF", fontFamily:"inherit", whiteSpace:"nowrap" }}>
              {f==="all"?"Tất cả":STATUS_CFG[f]?.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {filtered.map(c=>(
          <button key={c.id} onClick={()=>navigate("campaign-detail")} style={{ width:"100%", background:"#FFF", borderRadius:18, padding:"16px", marginBottom:10, border:`2px solid ${c.color}18`, cursor:"pointer", textAlign:"left", fontFamily:"inherit", boxShadow:"0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:12, marginBottom:12 }}>
              <div style={{ width:44, height:44, borderRadius:13, background:`${c.color}15`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Megaphone style={{ width:22, height:22, color:c.color }}/>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:3, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.name}</div>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                  <Pill status={c.status}/>
                  <span style={{ fontSize:10, color:"#8E8E93" }}>{c.category}</span>
                  <span style={{ fontSize:10, color:"#8E8E93" }}>👶 {c.targetAge}t</span>
                </div>
              </div>
              <ChevronRight style={{ width:16, height:16, color:"#D1D1D6", flexShrink:0 }}/>
            </div>

            {/* Metrics grid */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:10 }}>
              {[
                { label:"Impressions", val:fmt(c.impressions), color:"#000" },
                { label:"Clicks",      val:fmt(c.clicks),      color:"#34C759" },
                { label:"CTR",         val:`${c.ctr}%`,        color:c.ctr>=3?c.color:"#FF9500" },
              ].map(m=>(
                <div key={m.label} style={{ background:"#F2F2F7", borderRadius:10, padding:"8px", textAlign:"center" }}>
                  <div style={{ fontSize:14, fontWeight:700, color:m.color }}>{m.val}</div>
                  <div style={{ fontSize:9, color:"#8E8E93" }}>{m.label}</div>
                </div>
              ))}
            </div>

            {/* Budget bar */}
            <div style={{ marginBottom:4 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                <span style={{ fontSize:11, color:"#8E8E93" }}>Ngân sách: {fmtVND(c.budget)}</span>
                <span style={{ fontSize:11, fontWeight:600, color:c.color }}>{fmtVND(c.spent)} đã dùng</span>
              </div>
              <div style={{ height:6, borderRadius:3, background:"#F2F2F7" }}>
                <div style={{ width:`${pct(c.spent,c.budget)}%`, height:"100%", borderRadius:3, background:c.color, transition:"width 0.5s" }}/>
              </div>
            </div>
            <div style={{ fontSize:10, color:"#8E8E93" }}>{c.startDate} – {c.endDate}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function CampaignDetailScreen({ navigate }: { navigate:(s:AdPartnerScreen)=>void }) {
  const c = CAMPAIGNS[0];
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#1A0510,${c.color})`, padding:"52px 20px 24px" }}>
        <AdHeader title="" onBack={()=>navigate("campaign-list")}/>
        <div style={{ marginTop:-10 }}>
          <div style={{ fontSize:18, fontWeight:800, color:"#FFF", marginBottom:4 }}>{c.name}</div>
          <div style={{ display:"flex", gap:8 }}>
            <Pill status={c.status}/>
            <span style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>{c.category} · 👶 {c.targetAge} tuổi</span>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* KPIs */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginBottom:14 }}>
          <MetricCard label="Impressions" value={fmt(c.impressions)} sub="+12% vs tuần trước" color="#000" trend="up"/>
          <MetricCard label="Clicks"      value={fmt(c.clicks)}      sub="+8% vs tuần trước"  color="#34C759" trend="up"/>
          <MetricCard label="CTR"         value={`${c.ctr}%`}        sub="Trung bình ngành: 2.1%" color={c.color} trend="up"/>
          <MetricCard label="Reach"       value={fmt(c.reach)}       sub="Người dùng độc lập" color="#AF52DE"/>
        </div>

        {/* Daily impressions chart */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:12 }}>Hiển thị theo ngày</div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={WEEKLY} margin={{ top:4, right:4, left:-28, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"#8E8E93" }}/>
              <RChart contentStyle={{ borderRadius:10, border:"none", boxShadow:"0 4px 14px rgba(0,0,0,0.1)", fontSize:11 }} formatter={(v:number)=>[fmt(v),"Impressions"]}/>
              <Bar dataKey="imp" radius={[5,5,0,0]} fill={c.color} fillOpacity={0.85}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Budget */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:10 }}>💰 Ngân sách</div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
            <span style={{ fontSize:12, color:"#6C6C70" }}>Đã chi: <strong style={{ color:"#000" }}>{fmtVND(c.spent)}</strong></span>
            <span style={{ fontSize:12, color:"#6C6C70" }}>Tổng: <strong style={{ color:"#000" }}>{fmtVND(c.budget)}</strong></span>
          </div>
          <div style={{ height:10, borderRadius:5, background:"#F2F2F7", marginBottom:6 }}>
            <div style={{ width:`${pct(c.spent,c.budget)}%`, height:"100%", borderRadius:5, background:c.color }}/>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between" }}>
            <span style={{ fontSize:11, color:c.color, fontWeight:600 }}>{pct(c.spent,c.budget)}% đã sử dụng</span>
            <span style={{ fontSize:11, color:"#8E8E93" }}>Còn lại: {fmtVND(c.budget-c.spent)}</span>
          </div>
        </div>

        {/* Content status */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:10 }}>🖼️ Nội dung quảng cáo</div>
          {SUBMISSIONS.filter(s=>s.campaign===c.id).map(s=>(
            <div key={s.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:"1px solid #F2F2F7" }}>
              <div style={{ width:36, height:36, borderRadius:10, background:"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>
                {s.type==="Banner"?"🖼️":s.type==="Video"?"🎬":"📰"}
              </div>
              <div style={{ flex:1 }}><div style={{ fontSize:12, fontWeight:600, color:"#000" }}>{s.title}</div><div style={{ fontSize:10, color:"#8E8E93" }}>{s.type} · {s.date}</div></div>
              <Pill status={s.status}/>
            </div>
          ))}
        </div>

        <div style={{ display:"flex", gap:10 }}>
          <button onClick={()=>navigate("content-submit")} style={{ flex:1, height:48, borderRadius:14, background:c.color, border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit", boxShadow:`0 4px 14px ${c.color}40` }}>📤 Nộp nội dung</button>
          <button onClick={()=>navigate("analytics")} style={{ flex:1, height:48, borderRadius:14, background:"#F2F2F7", border:"none", cursor:"pointer", color:"#000", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>📊 Phân tích</button>
        </div>
      </div>
    </div>
  );
}

function CampaignNewScreen({
  navigate,
  addNotification,
  lang
}: {
  navigate: (s: AdPartnerScreen) => void;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("FMCG");
  const [targetAge, setTargetAge] = useState("6-10");
  const [budget, setBudget] = useState("20000000");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    if (name && agreed) {
      setSubmitted(true);
      if (addNotification) {
        addNotification({
          role: "admin",
          type: "system",
          title: lang === "vi" ? "Chiến dịch quảng cáo mới chờ duyệt" : "New Campaign Awaiting Approval",
          desc: lang === "vi"
            ? `Chiến dịch "${name}" (${category}) vừa được nộp từ đối tác FMCG Corp.`
            : `Campaign "${name}" (${category}) was submitted by FMCG Corp.`,
          sev: "info"
        });
      }
      setTimeout(()=>navigate("campaign-list"),1500);
    }
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <AdHeader title="Tạo chiến dịch mới 🚀" sub="Điền thông tin để bắt đầu" onBack={()=>navigate("campaign-list")}/>
      <div style={{ padding:"16px" }}>
        {submitted ? (
          <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} style={{ background:`linear-gradient(135deg,${AC},#AF52DE)`, borderRadius:20, padding:"40px 24px", textAlign:"center" }}>
            <div style={{ fontSize:56, marginBottom:12 }}>🎉</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>Đã nộp chiến dịch!</div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.85)", marginTop:8 }}>Đội ngũ T-GUARD sẽ xem xét trong 1-2 ngày làm việc.</div>
          </motion.div>
        ) : (
          <>
            {/* Form */}
            {[
              { label:"TÊN CHIẾN DỊCH", el:<input value={name} onChange={e=>setName(e.target.value)} placeholder="VD: Summer Sale 2026..." style={{ width:"100%", background:"#F2F2F7", border:"none", outline:"none", borderRadius:10, padding:"10px 12px", fontSize:14, fontFamily:"inherit", boxSizing:"border-box" as const }}/> },
            ].map(f=>(
              <div key={f.label} style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:10, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
                <div style={{ fontSize:10, fontWeight:700, color:"#8E8E93", letterSpacing:0.8, marginBottom:8, textTransform:"uppercase" }}>{f.label}</div>
                {f.el}
              </div>
            ))}

            {/* Category */}
            <div style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:10, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#8E8E93", letterSpacing:0.8, marginBottom:10, textTransform:"uppercase" }}>DANH MỤC</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {["FMCG","Giáo dục","Công nghệ","Giải trí","Thực phẩm","Thể thao"].map(cat=>(
                  <button key={cat} onClick={()=>setCategory(cat)} style={{ padding:"6px 14px", borderRadius:12, background:category===cat?`${AC}15`:"#F2F2F7", border:`1.5px solid ${category===cat?AC:"transparent"}`, cursor:"pointer", fontSize:12, fontWeight:600, color:category===cat?AC:"#6C6C70", fontFamily:"inherit" }}>{cat}</button>
                ))}
              </div>
            </div>

            {/* Target age */}
            <div style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:10, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#8E8E93", letterSpacing:0.8, marginBottom:10, textTransform:"uppercase" }}>ĐỐI TƯỢNG TUỔI</div>
              <div style={{ display:"flex", gap:6 }}>
                {["5-7","6-10","8-12","10-15","All"].map(ag=>(
                  <button key={ag} onClick={()=>setTargetAge(ag)} style={{ flex:1, height:38, borderRadius:10, background:targetAge===ag?`${AC}15`:"#F2F2F7", border:`1.5px solid ${targetAge===ag?AC:"transparent"}`, cursor:"pointer", fontSize:12, fontWeight:700, color:targetAge===ag?AC:"#6C6C70", fontFamily:"inherit" }}>{ag}</button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:10, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#8E8E93", letterSpacing:0.8, marginBottom:8, textTransform:"uppercase" }}>NGÂN SÁCH (VNĐ)</div>
              <div style={{ display:"flex", gap:6, marginBottom:8 }}>
                {["10000000","20000000","50000000","100000000"].map(b=>(
                  <button key={b} onClick={()=>setBudget(b)} style={{ flex:1, height:34, borderRadius:10, background:budget===b?`${AC}15`:"#F2F2F7", border:`1.5px solid ${budget===b?AC:"transparent"}`, cursor:"pointer", fontSize:10, fontWeight:700, color:budget===b?AC:"#6C6C70", fontFamily:"inherit" }}>{fmtVND(parseInt(b))}</button>
                ))}
              </div>
              <input value={budget} onChange={e=>setBudget(e.target.value)} type="number" placeholder="Hoặc nhập tùy chỉnh..." style={{ width:"100%", background:"#F2F2F7", border:"none", outline:"none", borderRadius:10, padding:"8px 12px", fontSize:13, fontFamily:"inherit", boxSizing:"border-box" as const }}/>
            </div>

            {/* T&C */}
            <div style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:14, boxShadow:"0 1px 6px rgba(0,0,0,0.05)", display:"flex", gap:12, alignItems:"flex-start" }}>
              <button onClick={()=>setAgreed(a=>!a)} style={{ width:24, height:24, borderRadius:7, background:agreed?AC:"#F2F2F7", border:`2px solid ${agreed?AC:"#D1D1D6"}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>
                {agreed && <Check style={{ width:13, height:13, color:"#FFF" }} strokeWidth={3}/>}
              </button>
              <div style={{ fontSize:12, color:"#6C6C70", lineHeight:1.5 }}>
                Tôi xác nhận nội dung quảng cáo tuân thủ <span style={{ color:AC }}>Tiêu chuẩn quảng cáo T-GUARD</span> và phù hợp với trẻ em theo độ tuổi được chọn.
              </div>
            </div>

            <button onClick={submit} disabled={!name||!agreed} style={{ width:"100%", height:52, borderRadius:16, background:name&&agreed?`linear-gradient(135deg,${AC},#AF52DE)`:"#E5E5EA", border:"none", cursor:name&&agreed?"pointer":"not-allowed", color:"#FFF", fontSize:16, fontWeight:700, fontFamily:"inherit", boxShadow:name&&agreed?`0 6px 20px ${AC}40`:"none" }}>
              🚀 Nộp chiến dịch
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function AnalyticsScreen({ navigate }: { navigate:(s:AdPartnerScreen)=>void }) {
  const [period, setPeriod] = useState("7d");
  const totalImp = WEEKLY.reduce((s,d)=>s+d.imp,0);
  const totalClk = WEEKLY.reduce((s,d)=>s+d.clk,0);
  const totalSpend = WEEKLY.reduce((s,d)=>s+d.spend,0);
  const avgCTR = (totalClk/totalImp*100).toFixed(2);

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#1A0510,#3D0A1E)`, padding:"52px 20px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>Phân tích 📊</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginTop:3 }}>Hiệu suất quảng cáo tổng hợp</div>
          </div>
          <button onClick={()=>navigate("ai-recommendation")} style={{ height:36, paddingLeft:12, paddingRight:12, borderRadius:18, background:"rgba(175,82,222,0.25)", border:"1px solid rgba(175,82,222,0.5)", cursor:"pointer", color:"#CF9FFF", fontSize:12, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", gap:5 }}>
            <Sparkles style={{ width:13, height:13 }}/> AI
          </button>
        </div>
        {/* Period tabs */}
        <div style={{ display:"flex", gap:6 }}>
          {["7d","30d","90d"].map(p=>(
            <button key={p} onClick={()=>setPeriod(p)} style={{ padding:"5px 14px", borderRadius:14, background:period===p?"rgba(255,255,255,0.25)":"rgba(255,255,255,0.1)", border:period===p?"1px solid rgba(255,255,255,0.5)":"none", cursor:"pointer", fontSize:11, fontWeight:700, color:"#FFF", fontFamily:"inherit" }}>{p==="7d"?"7 ngày":p==="30d"?"30 ngày":"90 ngày"}</button>
          ))}
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Summary KPIs */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginBottom:14 }}>
          <MetricCard label="Tổng impressions" value={fmt(totalImp)} sub="+18% vs kỳ trước" color="#000" trend="up"/>
          <MetricCard label="Tổng clicks"      value={fmt(totalClk)} sub="+14% vs kỳ trước" color="#34C759" trend="up"/>
          <MetricCard label="CTR trung bình"   value={`${avgCTR}%`}  sub="Ngành TB: 2.1%"    color={AC} trend="up"/>
          <MetricCard label="Tổng chi tiêu"    value={fmtVND(totalSpend)} sub="-5% vs kỳ trước" color="#FF9500" trend="down"/>
        </div>

        {/* Impressions line chart */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:14 }}>Impressions & Clicks</div>
          <ResponsiveContainer width="100%" height={130}>
            <LineChart data={WEEKLY} margin={{ top:4, right:4, left:-28, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"#8E8E93" }}/>
              <RChart contentStyle={{ borderRadius:10, border:"none", boxShadow:"0 4px 14px rgba(0,0,0,0.1)", fontSize:11 }}/>
              <Line type="monotone" dataKey="imp" stroke={AC}       strokeWidth={2.5} dot={{ r:3, fill:AC }} name="Impressions"/>
              <Line type="monotone" dataKey="clk" stroke="#34C759"  strokeWidth={2}   dot={{ r:3, fill:"#34C759" }} name="Clicks"/>
            </LineChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", gap:16, justifyContent:"center", marginTop:8 }}>
            {[{c:AC,n:"Impressions"},{c:"#34C759",n:"Clicks"}].map(l=>(
              <div key={l.n} style={{ display:"flex", alignItems:"center", gap:4 }}>
                <div style={{ width:14, height:3, background:l.c, borderRadius:2 }}/>
                <span style={{ fontSize:10, color:"#6C6C70" }}>{l.n}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTR by age group */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:14 }}>CTR theo nhóm tuổi</div>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <PieChart width={130} height={130}>
              <Pie data={AGE_CTR} cx={65} cy={65} innerRadius={38} outerRadius={60} dataKey="ctr" paddingAngle={3} startAngle={90} endAngle={-270}>
                {AGE_CTR.map((_,i)=><Cell key={i} fill={AGE_CTR[i].color}/>)}
              </Pie>
            </PieChart>
            <div style={{ flex:1 }}>
              {AGE_CTR.map(a=>(
                <div key={a.age} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:a.color, flexShrink:0 }}/>
                  <span style={{ fontSize:11, color:"#000", flex:1 }}>{a.age} tuổi</span>
                  <span style={{ fontSize:11, fontWeight:700, color:a.color }}>{a.ctr}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Campaign comparison */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:14 }}>So sánh chiến dịch</div>
          {CAMPAIGNS.filter(c=>c.impressions>0).map(c=>(
            <div key={c.id} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
              <div style={{ width:8, height:8, borderRadius:2, background:c.color, flexShrink:0 }}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                  <span style={{ fontSize:11, fontWeight:600, color:"#000", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:"65%" }}>{c.name.split("–")[0].trim()}</span>
                  <span style={{ fontSize:11, color:c.color, fontWeight:700 }}>CTR {c.ctr}%</span>
                </div>
                <div style={{ height:5, borderRadius:3, background:"#F2F2F7" }}>
                  <div style={{ width:`${c.ctr/5*100}%`, height:"100%", borderRadius:3, background:c.color }}/>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BudgetScreen({ navigate }: { navigate:(s:AdPartnerScreen)=>void }) {
  const totalBudget = CAMPAIGNS.reduce((s,c)=>s+c.budget,0);
  const totalSpent  = CAMPAIGNS.reduce((s,c)=>s+c.spent,0);

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#1A0510,#3D0A1E)`, padding:"52px 20px 24px" }}>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Ngân sách 💰</div>
        <div style={{ background:"rgba(255,255,255,0.1)", borderRadius:16, padding:"16px" }}>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.65)" }}>Số dư khả dụng</div>
          <div style={{ fontSize:32, fontWeight:900, color:"#FFF", marginTop:4 }}>{fmtVND(BALANCE)}</div>
          <div style={{ height:6, borderRadius:3, background:"rgba(255,255,255,0.2)", marginTop:12 }}>
            <div style={{ width:`${pct(totalSpent,totalBudget)}%`, height:"100%", borderRadius:3, background:AC }}/>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:6 }}>
            <span style={{ fontSize:11, color:"rgba(255,255,255,0.65)" }}>Đã chi: {fmtVND(totalSpent)}</span>
            <span style={{ fontSize:11, color:"rgba(255,255,255,0.65)" }}>Tổng ngân sách: {fmtVND(totalBudget)}</span>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        <button onClick={()=>navigate("payment")} style={{ width:"100%", height:52, borderRadius:16, background:`linear-gradient(135deg,${AC},#AF52DE)`, border:"none", cursor:"pointer", color:"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit", marginBottom:14, boxShadow:`0 6px 20px ${AC}40`, display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
          <CreditCard style={{ width:19, height:19 }}/> Nạp tiền ngay
        </button>

        {/* Budget by campaign */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:4 }}>Phân bổ ngân sách</div>
          <div style={{ fontSize:11, color:"#8E8E93", marginBottom:14 }}>Theo chiến dịch</div>
          <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
            <PieChart width={120} height={120}>
              <Pie data={BUDGET_DIST} cx={60} cy={60} innerRadius={35} outerRadius={55} dataKey="value" paddingAngle={3}>
                {BUDGET_DIST.map((_,i)=><Cell key={i} fill={BUDGET_DIST[i].color}/>)}
              </Pie>
            </PieChart>
            <div style={{ flex:1 }}>
              {BUDGET_DIST.map(b=>(
                <div key={b.name} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:b.color, flexShrink:0 }}/>
                  <span style={{ fontSize:10, color:"#000", flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{b.name}</span>
                  <span style={{ fontSize:10, fontWeight:600, color:"#6C6C70" }}>{fmtVND(b.value*1_000_000)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Per-campaign budgets */}
        {CAMPAIGNS.map(c=>(
          <div key={c.id} style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:9, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ fontSize:13, fontWeight:700, color:"#000" }}>{c.name.split("–")[0].trim()}</span>
              <Pill status={c.status}/>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
              <span style={{ fontSize:11, color:"#6C6C70" }}>Chi: <b style={{ color:"#000" }}>{fmtVND(c.spent)}</b></span>
              <span style={{ fontSize:11, color:"#6C6C70" }}>Tổng: {fmtVND(c.budget)}</span>
            </div>
            <div style={{ height:6, borderRadius:3, background:"#F2F2F7" }}>
              <div style={{ width:`${pct(c.spent,c.budget)}%`, height:"100%", borderRadius:3, background:c.color }}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PaymentScreen({ navigate }: { navigate:(s:AdPartnerScreen)=>void }) {
  const [amount, setAmount] = useState<number|null>(null);
  const [method, setMethod] = useState("bank");
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const AMOUNTS = [500_000, 1_000_000, 5_000_000, 10_000_000, 50_000_000];

  const pay = () => {
    if (!amount) return;
    setProcessing(true);
    setTimeout(()=>{ setProcessing(false); setDone(true); },2000);
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#1A0510,#3D0A1E)`, padding:"52px 20px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>Thanh toán 💳</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginTop:3 }}>Số dư: <strong style={{ color:"#FFF" }}>{fmtVND(BALANCE)}</strong></div>
          </div>
          <button onClick={()=>navigate("payment-history")} style={{ height:34, paddingLeft:12, paddingRight:12, borderRadius:17, background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.2)", cursor:"pointer", color:"#FFF", fontSize:11, fontWeight:600, fontFamily:"inherit", display:"flex", alignItems:"center", gap:5 }}>
            <Clock style={{ width:12, height:12 }}/> Lịch sử
          </button>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {done ? (
          <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} style={{ background:`linear-gradient(135deg,#34C759,#1A7A3C)`, borderRadius:20, padding:"40px 24px", textAlign:"center" }}>
            <div style={{ fontSize:56, marginBottom:12 }}>✅</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>Nạp tiền thành công!</div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.9)", marginTop:8 }}>{fmtVND(amount!)} đã được cộng vào tài khoản</div>
            <button onClick={()=>{setDone(false);setAmount(null);}} style={{ marginTop:20, height:44, paddingLeft:24, paddingRight:24, borderRadius:22, background:"rgba(255,255,255,0.2)", border:"1.5px solid rgba(255,255,255,0.4)", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:700, fontFamily:"inherit" }}>Nạp thêm</button>
          </motion.div>
        ) : (
          <>
            {/* Quick amounts */}
            <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize:12, fontWeight:700, color:"#8E8E93", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10 }}>Chọn số tiền</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:7, marginBottom:10 }}>
                {AMOUNTS.map(a=>(
                  <button key={a} onClick={()=>setAmount(a)} style={{ height:40, borderRadius:11, background:amount===a?`${AC}15`:"#F2F2F7", border:`1.5px solid ${amount===a?AC:"transparent"}`, cursor:"pointer", fontSize:11, fontWeight:700, color:amount===a?AC:"#6C6C70", fontFamily:"inherit" }}>{fmtVND(a)}</button>
                ))}
              </div>
              <input type="number" placeholder="Hoặc nhập số tiền khác..." onChange={e=>setAmount(parseInt(e.target.value)||null)} style={{ width:"100%", background:"#F2F2F7", border:"none", outline:"none", borderRadius:10, padding:"9px 12px", fontSize:13, fontFamily:"inherit", boxSizing:"border-box" as const }}/>
            </div>

            {/* Payment method */}
            <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize:12, fontWeight:700, color:"#8E8E93", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10 }}>Phương thức</div>
              {[{id:"bank",label:"Chuyển khoản ngân hàng",emoji:"🏦"},{id:"card",label:"Thẻ tín dụng/ghi nợ",emoji:"💳"},{id:"wallet",label:"Ví điện tử (MoMo/ZaloPay)",emoji:"📱"}].map(m=>(
                <button key={m.id} onClick={()=>setMethod(m.id)} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"11px 12px", background:method===m.id?`${AC}08`:"transparent", borderRadius:12, border:`1.5px solid ${method===m.id?AC:"rgba(0,0,0,0.06)"}`, cursor:"pointer", marginBottom:7, fontFamily:"inherit", textAlign:"left" }}>
                  <span style={{ fontSize:20 }}>{m.emoji}</span>
                  <span style={{ fontSize:13, fontWeight:600, color:method===m.id?AC:"#000", flex:1 }}>{m.label}</span>
                  {method===m.id && <Check style={{ width:16, height:16, color:AC }} strokeWidth={3}/>}
                </button>
              ))}
            </div>

            <button onClick={pay} disabled={!amount||processing} style={{ width:"100%", height:52, borderRadius:16, background:amount?`linear-gradient(135deg,${AC},#AF52DE)`:"#E5E5EA", border:"none", cursor:amount?"pointer":"not-allowed", color:"#FFF", fontSize:16, fontWeight:700, fontFamily:"inherit", boxShadow:amount?`0 6px 20px ${AC}40`:"none" }}>
              {processing?"⏳ Đang xử lý...":amount?`💳 Nạp ${fmtVND(amount)}`:"Chọn số tiền"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function PaymentHistoryScreen({ navigate }: { navigate:(s:AdPartnerScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <AdHeader title="Lịch sử giao dịch 📋" sub={`Số dư: ${fmtVND(BALANCE)}`} onBack={()=>navigate("payment")}/>
      <div style={{ padding:"16px" }}>
        {PAYMENTS.map(tx=>{
          const isIn = tx.amount > 0;
          return (
            <div key={tx.id} style={{ background:"#FFF", borderRadius:16, padding:"14px 16px", marginBottom:9, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:42, height:42, borderRadius:13, background:isIn?"rgba(52,199,89,0.12)":"rgba(255,45,85,0.10)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>
                  {tx.type==="deposit"?"💰":tx.type==="refund"?"↩️":"📤"}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:"#000" }}>{tx.type==="deposit"?"Nạp tiền":tx.type==="refund"?"Hoàn tiền":"Chi tiêu chiến dịch"}</div>
                  <div style={{ fontSize:11, color:"#8E8E93" }}>{tx.method} · {tx.date}</div>
                  <div style={{ fontSize:10, color:"#C7C7CC", fontFamily:"monospace" }}>{tx.ref}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:15, fontWeight:800, color:isIn?"#34C759":"#FF3B30" }}>{isIn?"+":""}{fmtVND(tx.amount)}</div>
                  <Pill status={tx.status}/>
                </div>
              </div>
            </div>
          );
        })}
        <div style={{ background:"#FFF", borderRadius:14, padding:"14px", boxShadow:"0 1px 6px rgba(0,0,0,0.05)", display:"flex", justifyContent:"space-between" }}>
          <span style={{ fontSize:13, fontWeight:700, color:"#000" }}>Tổng nạp vào</span>
          <span style={{ fontSize:14, fontWeight:800, color:"#34C759" }}>{fmtVND(PAYMENTS.filter(t=>t.amount>0).reduce((s,t)=>s+t.amount,0))}</span>
        </div>
      </div>
    </div>
  );
}

function AIRecommendationScreen({ navigate }: { navigate:(s:AdPartnerScreen)=>void }) {
  const [applied, setApplied] = useState<string[]>([]);
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#1A0A2E,#3A1060,#AF52DE)`, padding:"52px 20px 24px" }}>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Gợi ý AI 🤖</div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginBottom:14 }}>Dựa trên dữ liệu 4 chiến dịch và hành vi người dùng T-GUARD</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
          {[{val:"87%",label:"Độ chính xác AI"},{val:`+${AI_RECS.length}`,label:"Gợi ý mới"},{val:"↑42%",label:"ROI dự kiến"}].map(s=>(
            <div key={s.label} style={{ background:"rgba(255,255,255,0.12)", borderRadius:12, padding:"10px 8px", textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{s.val}</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.75)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {AI_RECS.map(r=>{
          const isApplied = applied.includes(r.id);
          const impactColor = r.impact==="high"?"#FF3B30":"#FF9500";
          return (
            <div key={r.id} style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:10, border:`2px solid ${impactColor}18`, boxShadow:"0 2px 10px rgba(0,0,0,0.06)", opacity:isApplied?0.7:1 }}>
              <div style={{ display:"flex", alignItems:"flex-start", gap:12, marginBottom:12 }}>
                <div style={{ width:44, height:44, borderRadius:13, background:`${impactColor}12`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{r.emoji}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:3 }}>{r.title}</div>
                  <div style={{ display:"flex", gap:6 }}>
                    <span style={{ fontSize:10, fontWeight:700, color:impactColor, background:`${impactColor}12`, padding:"2px 8px", borderRadius:8 }}>Tác động {r.impact==="high"?"cao":"trung bình"}</span>
                    <span style={{ fontSize:10, fontWeight:700, color:"#34C759", background:"rgba(52,199,89,0.1)", padding:"2px 8px", borderRadius:8 }}>ROI {r.roi}</span>
                  </div>
                </div>
              </div>
              <div style={{ fontSize:12, color:"#6C6C70", lineHeight:1.55, marginBottom:12 }}>{r.desc}</div>
              <button onClick={()=>setApplied(p=>isApplied?p.filter(i=>i!==r.id):[...p,r.id])} style={{ width:"100%", height:40, borderRadius:12, background:isApplied?"rgba(52,199,89,0.1)":`linear-gradient(135deg,${AC},#AF52DE)`, border:isApplied?"1.5px solid rgba(52,199,89,0.3)":"none", cursor:"pointer", color:isApplied?"#34C759":"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:7 }}>
                {isApplied?<><Check style={{ width:14, height:14 }} strokeWidth={3}/> Đã áp dụng</>:<><Target style={{ width:14, height:14 }}/> {r.action}</>}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ContentSubmitScreen({
  navigate,
  addNotification,
  lang
}: {
  navigate: (s: AdPartnerScreen) => void;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
}) {
  const [campaign, setCampaign] = useState("c1");
  const [type, setType] = useState("Banner");
  const [title, setTitle] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    if (title && agreed) {
      setSubmitted(true);
      if (addNotification) {
        addNotification({
          role: "admin",
          type: "system",
          title: lang === "vi" ? "Yêu cầu duyệt nội dung mới" : "New Ad Creative Awaiting Approval",
          desc: lang === "vi"
            ? `Nội dung "${title}" (${type}) từ đối tác FMCG Corp đang chờ duyệt.`
            : `Creative "${title}" (${type}) from FMCG Corp was submitted for approval.`,
          sev: "info"
        });
      }
      setTimeout(() => navigate("content-review"), 1500);
    }
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <AdHeader title="Nộp nội dung 📤" sub="Tải lên quảng cáo để xét duyệt" onBack={()=>navigate("content-review")}/>
      <div style={{ padding:"16px" }}>
        {submitted ? (
          <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} style={{ background:`linear-gradient(135deg,${AC},#AF52DE)`, borderRadius:20, padding:"40px 24px", textAlign:"center" }}>
            <div style={{ fontSize:56, marginBottom:12 }}>📨</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>Đã nộp thành công!</div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.9)", marginTop:8 }}>T-GUARD sẽ xét duyệt trong 24 giờ làm việc.</div>
          </motion.div>
        ) : (
          <>
            {/* Campaign */}
            <div style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:10, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#8E8E93", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10 }}>Chiến dịch</div>
              {CAMPAIGNS.map(c=>(
                <button key={c.id} onClick={()=>setCampaign(c.id)} style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"9px 10px", background:campaign===c.id?`${AC}08`:"transparent", borderRadius:10, border:`1.5px solid ${campaign===c.id?AC:"rgba(0,0,0,0.06)"}`, cursor:"pointer", marginBottom:5, fontFamily:"inherit" }}>
                  <div style={{ width:8, height:8, borderRadius:4, background:c.color, flexShrink:0 }}/>
                  <span style={{ fontSize:12, fontWeight:600, color:campaign===c.id?AC:"#000", flex:1, textAlign:"left" }}>{c.name}</span>
                  <Pill status={c.status}/>
                  {campaign===c.id && <Check style={{ width:14, height:14, color:AC }} strokeWidth={3}/>}
                </button>
              ))}
            </div>

            {/* Content type */}
            <div style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:10, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#8E8E93", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10 }}>Loại nội dung</div>
              <div style={{ display:"flex", gap:7 }}>
                {[{t:"Banner",e:"🖼️"},{t:"Video",e:"🎬"},{t:"Native",e:"📰"},{t:"Audio",e:"🎵"}].map(({t,e})=>(
                  <button key={t} onClick={()=>setType(t)} style={{ flex:1, padding:"10px 4px", borderRadius:12, background:type===t?`${AC}12`:"#F2F2F7", border:`1.5px solid ${type===t?AC:"transparent"}`, cursor:"pointer", textAlign:"center", fontFamily:"inherit" }}>
                    <div style={{ fontSize:22 }}>{e}</div>
                    <div style={{ fontSize:10, fontWeight:700, color:type===t?AC:"#6C6C70", marginTop:3 }}>{t}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:10, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#8E8E93", textTransform:"uppercase", letterSpacing:0.5, marginBottom:8 }}>Tên nội dung</div>
              <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="VD: Banner Tết 2026 – 320×50..." style={{ width:"100%", background:"#F2F2F7", border:"none", outline:"none", borderRadius:10, padding:"9px 12px", fontSize:14, fontFamily:"inherit", boxSizing:"border-box" as const }}/>
            </div>

            {/* Upload area */}
            <div style={{ background:"#FFF", borderRadius:14, padding:"20px", marginBottom:10, boxShadow:"0 1px 6px rgba(0,0,0,0.05)", border:`2px dashed ${AC}40`, textAlign:"center", cursor:"pointer" }}>
              <Upload style={{ width:32, height:32, color:AC, margin:"0 auto 8px" }}/>
              <div style={{ fontSize:14, fontWeight:600, color:AC }}>Tải tệp lên</div>
              <div style={{ fontSize:11, color:"#8E8E93", marginTop:3 }}>PNG, JPG, MP4, GIF · Tối đa 50MB</div>
              <div style={{ fontSize:10, color:"#C7C7CC", marginTop:6 }}>Kích thước khuyến nghị: 320×50, 728×90, 300×250</div>
            </div>

            {/* T&C */}
            <div style={{ background:"#FFF", borderRadius:14, padding:"14px", marginBottom:14, boxShadow:"0 1px 6px rgba(0,0,0,0.05)", display:"flex", gap:12, alignItems:"flex-start" }}>
              <button onClick={()=>setAgreed(a=>!a)} style={{ width:24, height:24, borderRadius:7, background:agreed?AC:"#F2F2F7", border:`2px solid ${agreed?AC:"#D1D1D6"}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                {agreed && <Check style={{ width:13, height:13, color:"#FFF" }} strokeWidth={3}/>}
              </button>
              <div style={{ fontSize:11, color:"#6C6C70", lineHeight:1.5 }}>
                Nội dung không chứa yếu tố bạo lực, khiêu dâm hoặc không phù hợp với độ tuổi mục tiêu. Tuân thủ <span style={{ color:AC }}>Quy định quảng cáo T-GUARD</span>.
              </div>
            </div>

            <button onClick={submit} disabled={!title||!agreed} style={{ width:"100%", height:52, borderRadius:16, background:title&&agreed?`linear-gradient(135deg,${AC},#AF52DE)`:"#E5E5EA", border:"none", cursor:title&&agreed?"pointer":"not-allowed", color:"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit", boxShadow:title&&agreed?`0 6px 20px ${AC}40`:"none" }}>
              📤 Nộp để xét duyệt
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function ContentReviewScreen({ navigate }: { navigate:(s:AdPartnerScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#1A0510,#3D0A1E)`, padding:"52px 20px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>Nội dung 🖼️</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginTop:3 }}>{SUBMISSIONS.length} tệp đã nộp</div>
          </div>
          <button onClick={()=>navigate("content-submit")} style={{ height:36, paddingLeft:14, paddingRight:14, borderRadius:18, background:AC, border:"none", cursor:"pointer", color:"#FFF", fontSize:12, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", gap:5 }}>
            <Plus style={{ width:13, height:13 }}/> Nộp mới
          </button>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {SUBMISSIONS.map(s=>{
          const c = CAMPAIGNS.find(c=>c.id===s.campaign)!;
          return (
            <div key={s.id} style={{ background:"#FFF", borderRadius:16, padding:"14px 16px", marginBottom:10, border:`2px solid ${s.status==="rejected"?"rgba(255,59,48,0.2)":"rgba(0,0,0,0.05)"}`, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:48, height:48, borderRadius:14, background:`${c.color}12`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>
                  {s.type==="Banner"?"🖼️":s.type==="Video"?"🎬":"📰"}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:3 }}>{s.title}</div>
                  <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                    <Pill status={s.status}/>
                    <span style={{ fontSize:10, color:"#8E8E93" }}>{s.type} · {s.date}</span>
                  </div>
                </div>
                <Eye style={{ width:18, height:18, color:"#D1D1D6" }}/>
              </div>
              {s.status==="rejected" && s.reason && (
                <div style={{ marginTop:10, background:"rgba(255,59,48,0.07)", borderRadius:10, padding:"9px 11px", border:"1px solid rgba(255,59,48,0.18)" }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"#FF3B30", marginBottom:2 }}>⚠️ Lý do từ chối</div>
                  <div style={{ fontSize:11, color:"#6C6C70" }}>{s.reason}</div>
                  <button onClick={()=>navigate("content-submit")} style={{ marginTop:8, height:30, paddingLeft:12, paddingRight:12, borderRadius:9, background:AC, border:"none", cursor:"pointer", color:"#FFF", fontSize:11, fontWeight:700, fontFamily:"inherit" }}>Chỉnh sửa & Nộp lại</button>
                </div>
              )}
              <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:8, padding:"0 2px" }}>
                <div style={{ width:8, height:8, borderRadius:4, background:c.color }}/>
                <span style={{ fontSize:10, color:"#8E8E93" }}>Chiến dịch: {c.name.split("–")[0].trim()}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ViolationReportsScreen({ navigate }: { navigate:(s:AdPartnerScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#1A0510,#3D0A1E)`, padding:"52px 20px 20px" }}>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Báo cáo vi phạm ⚠️</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)" }}>Vi phạm tiêu chuẩn quảng cáo T-GUARD</div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Summary */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:14 }}>
          {[{val:"1",label:"Tổng vi phạm",color:"#FF9500"},{val:"1",label:"Đã xử lý",color:"#34C759"},{val:"0",label:"Đang xử lý",color:"#8E8E93"}].map(s=>(
            <div key={s.label} style={{ background:"#FFF", borderRadius:14, padding:"14px 10px", textAlign:"center", boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:24, fontWeight:800, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:10, color:"#8E8E93", marginTop:3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Good standing */}
        {VIOLATIONS.every(v=>v.status==="resolved") && (
          <div style={{ background:"rgba(52,199,89,0.08)", border:"2px solid rgba(52,199,89,0.25)", borderRadius:16, padding:"14px 16px", marginBottom:14, display:"flex", gap:12, alignItems:"center" }}>
            <CheckCircle style={{ width:22, height:22, color:"#34C759", flexShrink:0 }}/>
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:"#34C759" }}>Tài khoản đang tuân thủ tốt</div>
              <div style={{ fontSize:12, color:"#6C6C70" }}>Tất cả vi phạm đã được giải quyết.</div>
            </div>
          </div>
        )}

        {/* Violation cards */}
        {VIOLATIONS.map(v=>{
          const c = CAMPAIGNS.find(c=>c.id===v.campaign)!;
          return (
            <div key={v.id} style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:10, border:"2px solid rgba(255,149,0,0.18)", boxShadow:"0 2px 10px rgba(0,0,0,0.06)" }}>
              <div style={{ display:"flex", gap:10, marginBottom:10 }}>
                <div style={{ width:42, height:42, borderRadius:13, background:"rgba(255,149,0,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>⚠️</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:3 }}>{v.title}</div>
                  <div style={{ display:"flex", gap:6 }}>
                    <Pill status={v.status}/>
                    <span style={{ fontSize:10, fontWeight:700, color:STATUS_CFG[v.severity]?.color||"#FF9500", background:STATUS_CFG[v.severity]?.bg||"rgba(255,149,0,0.1)", padding:"2px 7px", borderRadius:8 }}>Mức độ: {STATUS_CFG[v.severity]?.label||v.severity}</span>
                  </div>
                </div>
              </div>
              <div style={{ fontSize:12, color:"#6C6C70", lineHeight:1.5, marginBottom:10 }}>{v.desc}</div>
              {v.action && (
                <div style={{ background:"rgba(52,199,89,0.07)", borderRadius:10, padding:"9px 11px", border:"1px solid rgba(52,199,89,0.2)" }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"#34C759", marginBottom:2 }}>✅ Hành động đã thực hiện</div>
                  <div style={{ fontSize:11, color:"#6C6C70" }}>{v.action}</div>
                </div>
              )}
              <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:10 }}>
                <div style={{ width:8, height:8, borderRadius:4, background:c.color }}/>
                <span style={{ fontSize:10, color:"#8E8E93" }}>Chiến dịch: {c.name.split("–")[0].trim()} · {v.date}</span>
              </div>
            </div>
          );
        })}

        {/* Guidelines */}
        <div style={{ background:"linear-gradient(135deg,#1A0510,#3D0A1E)", borderRadius:18, padding:"16px" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:10 }}>📋 Tiêu chuẩn quảng cáo T-GUARD</div>
          {["Không có nội dung bạo lực, khiêu dâm hoặc đáng sợ","Không quảng cáo sản phẩm không phù hợp tuổi (rượu, thuốc lá, cờ bạc)","Thông tin sản phẩm phải trung thực, không gây hiểu lầm","Phải phù hợp với nhóm tuổi mục tiêu đã đăng ký","Không thu thập dữ liệu cá nhân trẻ em trái phép"].map((g,i)=>(
            <div key={i} style={{ display:"flex", gap:8, marginBottom:7 }}>
              <div style={{ width:6, height:6, borderRadius:3, background:AC, flexShrink:0, marginTop:4 }}/>
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.75)", lineHeight:1.45 }}>{g}</span>
            </div>
          ))}
          <button onClick={()=>{}} style={{ width:"100%", height:40, borderRadius:12, background:"rgba(255,255,255,0.12)", border:"1.5px solid rgba(255,255,255,0.25)", cursor:"pointer", color:"#FFF", fontSize:12, fontWeight:700, fontFamily:"inherit", marginTop:8 }}>
            📄 Xem toàn bộ chính sách
          </button>
        </div>
      </div>
    </div>
  );
}

function AdPartnerChatScreen({
  lang,
  chats = [],
  sendMessage,
  profiles,
  isOffline,
  onBack
}: {
  lang: Language;
  chats?: ChatMessage[];
  sendMessage?: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles?: Record<Role, UserProfile>;
  isOffline?: boolean;
  onBack: () => void;
}) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const messages = chats.filter(m => m.threadId === "admin-adpartner");

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const send = () => {
    if (!input.trim() || !sendMessage) return;
    let textToSend = input.trim();
    if (isOffline) {
      textToSend += " (Chờ kết nối ⏳)";
    }
    const senderName = profiles?.["ad-partner"]?.name || "Đối tác FMCG";
    sendMessage("admin-adpartner", textToSend, "ad-partner", senderName);
    setInput("");

    if (!isOffline) {
      setTimeout(() => {
        sendMessage("admin-adpartner", lang === "vi" 
          ? "Chào FMCG Corp. Yêu cầu xét duyệt chiến dịch của bạn đang được xử lý." 
          : "Hello FMCG Corp. Your campaign review request is being processed.", 
          "admin", "Admin T-GUARD");
      }, 1500);
    }
  };

  return (
    <div style={{ background: "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(145deg,#1A0510,${AC})`, padding: "52px 20px 14px", flexShrink: 0 }}>
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.15)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 13, fontWeight: 600, fontFamily: "inherit", padding: "5px 12px", borderRadius: 18, marginBottom: 10 }}>
          <ChevronLeft style={{ width: 15, height: 15 }} /> {lang === "vi" ? "Trở về" : "Back"}
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>👑</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#FFF" }}>T-GUARD Admin</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>{lang === "vi" ? "Hỗ trợ vận hành" : "Operations Support"}</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8, scrollbarWidth: "none" }}>
        {messages.map(m => {
          const isMe = m.senderRole === "ad-partner";
          return (
            <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "78%", padding: "10px 14px", borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                background: isMe ? `linear-gradient(135deg,${AC},#D70015)` : "#FFF",
                color: isMe ? "#FFF" : "#000", fontSize: 13, lineHeight: 1.45,
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
              }}>{m.text}</div>
              <div style={{ fontSize: 9, color: "#8E8E93", marginTop: 3, paddingRight: isMe ? 4 : 0, paddingLeft: isMe ? 0 : 4 }}>{m.time}</div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "10px 14px 14px", background: "#FFF", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", gap: 10, alignItems: "center", flexShrink: 0 }}>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder={lang === "vi" ? "Nhập nội dung tin nhắn..." : "Type a message..."}
          style={{ flex: 1, background: "#F2F2F7", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 22, padding: "10px 16px", color: "#000", fontSize: 13, fontFamily: "inherit", outline: "none" }}
        />
        <button onClick={send} style={{ width: 40, height: 40, borderRadius: 20, background: AC, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Send style={{ width: 17, height: 17, color: "#FFF" }} />
        </button>
      </div>
    </div>
  );
}

function AdPartnerNotificationCenterScreen({
  notifications = [],
  markNotificationRead,
  markAllNotificationsRead,
  navigate,
  lang
}: {
  notifications?: NotificationItem[];
  markNotificationRead?: (id: string) => void;
  markAllNotificationsRead?: (role: Role | "all") => void;
  navigate: (s: AdPartnerScreen) => void;
  lang: Language;
}) {
  const partnerNotifs = notifications.filter(n => n.role === "ad-partner" || n.role === "all");
  return (
    <div style={{ background:"#F2F2F7", flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      <div style={{ background:`linear-gradient(145deg,#1A0510,${AC})`, padding:"52px 20px 18px", flexShrink:0 }}>
        <AdHeader title="" onBack={() => navigate("ad-home")} />
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:-10 }}>
          <div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>{lang === "vi" ? "Thông báo Đối tác" : "Partner Notifications"}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.75)" }}>{partnerNotifs.length} thông báo</div>
          </div>
          {partnerNotifs.some(n => !n.read) && markAllNotificationsRead && (
            <button onClick={() => markAllNotificationsRead("ad-partner")} style={{ background:"rgba(255,255,255,0.18)", border:"none", color:"#FFF", fontSize:11, fontWeight:700, padding:"4px 10px", borderRadius:12, cursor:"pointer" }}>
              {lang === "vi" ? "Đọc tất cả" : "Read All"}
            </button>
          )}
        </div>
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:16, scrollbarWidth:"none" }}>
        {partnerNotifs.length === 0 ? (
          <div style={{ textAlign:"center", padding:"40px 20px", color:"#8E8E93" }}>
            <CheckCircle style={{ width:40, height:40, margin:"0 auto 12px", color:"#34C759" }} />
            <div>{lang === "vi" ? "Không có thông báo mới" : "No new notifications"}</div>
          </div>
        ) : (
          partnerNotifs.map(n => (
            <div key={n.id} onClick={() => markNotificationRead?.(n.id)} style={{
              background:"#FFF", borderRadius:14, padding:14, marginBottom:10,
              border:`1px solid ${n.read ? "rgba(0,0,0,0.04)" : `${AC}40`}`,
              opacity: n.read ? 0.7 : 1, transition:"all 0.2s",
              boxShadow:"0 1px 6px rgba(0,0,0,0.04)"
            }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                <span style={{ fontSize:13, fontWeight:700, color:"#000" }}>{n.title}</span>
                <span style={{ fontSize:10, color:"#8E8E93" }}>{n.time}</span>
              </div>
              <div style={{ fontSize:12, color:"#6C6C70", lineHeight:1.4 }}>{n.desc}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function AICampaignOptimizerScreen({
  navigate,
  lang,
  isOffline
}: {
  navigate: (s: AdPartnerScreen) => void;
  lang: Language;
  isOffline?: boolean;
}) {
  const [messages, setMessages] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "ai", text: lang === "vi" ? "Chào FMCG Corp. Tôi là Trợ lý Tối ưu Chiến dịch AI. Tôi đã phân tích dữ liệu hiệu suất của bạn. Bạn cần tối ưu hóa chỉ số nào hôm nay?" : "Hello FMCG Corp. I am your AI Campaign Optimizer Assistant. I have analyzed your performance metrics. Which campaign KPI would you like to optimize today?" }
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setMessages(prev => [...prev, { sender: "user", text: userText }]);
    setInput("");

    setTimeout(() => {
      if (isOffline) {
        setMessages(prev => [...prev, { sender: "ai", text: lang === "vi" ? "⚠️ Không có kết nối mạng. Trợ lý AI ngoại tuyến." : "⚠️ Offline. AI Assistant is currently unavailable." }]);
        return;
      }

      let aiText = "";
      const lower = userText.toLowerCase();
      if (lower.includes("ngân sách") || lower.includes("budget") || lower.includes("tiền")) {
        aiText = lang === "vi"
          ? "Chiến dịch Tết 2026 đang có CTR 3.0% vượt trội. Khuyên bạn nên chuyển 10,000,000đ từ chiến dịch ABC Games (CTR 1.8% thấp hơn) sang Tết 2026 để tối đa hóa impressions."
          : "Campaign Tết 2026 has an outstanding 3.0% CTR. Recommended to shift 10,000,000 VND from ABC Games (lower 1.8% CTR) to Tết 2026 to maximize impressions.";
      } else if (lower.includes("ctr") || lower.includes("click") || lower.includes("hiệu quả")) {
        aiText = lang === "vi"
          ? "Nhóm tuổi 9-10 tuổi phản hồi tốt nhất với quảng cáo iLearn Pro (CTR 4.2%). Đối với chiến dịch Tết 2026, chuyển hướng target cụ thể vào nhóm 7-8 tuổi sẽ tăng 20% số clicks."
          : "Age group 9-10 responds best to iLearn Pro ads (4.2% CTR). For Tết 2026, focusing target specifically on 7-8 years old group will boost clicks by 20%.";
      } else if (lower.includes("định dạng") || lower.includes("video") || lower.includes("banner")) {
        aiText = lang === "vi"
          ? "Định dạng Video 15 giây ngắn đang có tỷ lệ tương tác cao gấp 2.4 lần so với banner tĩnh 320x50. Hãy bổ sung video sáng tạo mới."
          : "Short 15-second Video format is driving 2.4x higher engagement rate than static 320x50 banners. Consider adding new video assets.";
      } else {
        aiText = lang === "vi"
          ? "Các chiến dịch hiện tại hoạt động tốt. Tôi khuyến nghị tăng ngân sách vào khung giờ 19h-21h hàng ngày vì lượng hiển thị đạt đỉnh."
          : "Current campaigns are healthy. I recommend boosting budget during 7 PM - 9 PM daily as impressions hit peak levels.";
      }
      setMessages(prev => [...prev, { sender: "ai", text: aiText }]);
    }, 800);
  };

  return (
    <div style={{ background: "#F2F2F7", flex: 1, display: "flex", flexDirection:"column", overflow: "hidden" }}>
      <div style={{ background: `linear-gradient(145deg,#1A0510,${AC})`, padding: "52px 20px 18px", flexShrink: 0 }}>
        <AdHeader title="" onBack={() => navigate("ad-home")} />
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop:-10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Brain style={{ width: 20, height: 20, color: "#FFF" }} />
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#FFF" }}>AI Campaign Optimizer</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>{lang === "vi" ? "Trợ lý tối ưu quảng cáo" : "Advertising Optimization Assistant"}</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10, scrollbarWidth:"none" }}>
        {messages.map((m, i) => {
          const isUser = m.sender === "user";
          return (
            <div key={i} style={{ display:"flex", justifyContent: isUser ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "80%", padding: "10px 14px", borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: isUser ? AC : "#FFF",
                color: isUser ? "#FFF" : "#000", fontSize: 13, lineHeight: 1.45,
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
              }}>{m.text}</div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div style={{ padding: "10px 14px 14px", background: "#FFF", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", gap: 10, alignItems: "center" }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()}
          placeholder={lang === "vi" ? "Hỏi Trợ lý AI..." : "Ask AI Assistant..."}
          style={{ flex: 1, background: "#F2F2F7", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 22, padding: "10px 16px", color: "#000", fontSize: 13, fontFamily: "inherit", outline: "none" }} />
        <button onClick={send} style={{ width: 40, height: 40, borderRadius: 20, background: AC, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <Send style={{ width: 17, height: 17, color: "#FFF" }} />
        </button>
      </div>
    </div>
  );
}

function AdPartnerProfileScreen({
  profiles,
  updateProfile,
  theme,
  setTheme,
  lang,
  setLang,
  isOffline,
  setIsOffline,
  isFaceIdEnabled,
  setIsFaceIdEnabled,
  onLogout
}: {
  profiles?: Record<Role, UserProfile>;
  updateProfile?: (role: Role, updated: Partial<UserProfile>) => void;
  theme: Theme;
  setTheme?: (t: Theme) => void;
  lang: Language;
  setLang?: (l: Language) => void;
  isOffline?: boolean;
  setIsOffline?: (o: boolean) => void;
  isFaceIdEnabled: boolean;
  setIsFaceIdEnabled: (e: boolean) => void;
  onLogout: () => void;
}) {
  const prof = profiles?.["ad-partner"] || { name: "Vinamilk Kids Editor", email: "ads@vinamilk.com.vn", phone: "0912345678", avatar: "📢" };
  const [name, setName] = useState(prof.name);
  const [email, setEmail] = useState(prof.email);
  const [phone, setPhone] = useState(prof.phone);

  const save = () => {
    updateProfile?.("ad-partner", { name, email, phone });
  };

  return (
    <div style={{ background: "#F2F2F7", flex: 1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background: `linear-gradient(145deg,#1A0510,${AC})`, padding: "52px 20px 24px", textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: 36, background: "rgba(255,255,255,0.2)", border: "2px solid #FFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 12px" }}>📢</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#FFF" }}>{prof.name}</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>{lang === "vi" ? "Hồ sơ đối tác quảng cáo" : "Advertising Partner Profile"}</div>
      </div>

      <div style={{ padding: 16 }}>
        {/* Profile Form */}
        <div style={{ background: "#FFF", borderRadius: 18, padding: 16, marginBottom: 14, boxShadow: "0 1px 8px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#8E8E93", textTransform: "uppercase" }}>{lang === "vi" ? "Thông tin đối tác" : "Partner Information"}</div>
          <div>
            <div style={{ fontSize: 11, color: "#8E8E93", marginBottom: 4 }}>{lang === "vi" ? "Họ và tên người đại diện" : "Representative Name"}</div>
            <input value={name} onChange={e => setName(e.target.value)} style={{ width: "100%", background: "#F2F2F7", border: "1px solid rgba(0,0,0,0.05)", borderRadius: 10, padding: "10px 12px", color: "#000", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box" }} />
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#8E8E93", marginBottom: 4 }}>Email liên hệ</div>
            <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", background: "#F2F2F7", border: "1px solid rgba(0,0,0,0.05)", borderRadius: 10, padding: "10px 12px", color: "#000", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box" }} />
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#8E8E93", marginBottom: 4 }}>{lang === "vi" ? "Số điện thoại" : "Phone Number"}</div>
            <input value={phone} onChange={e => setPhone(e.target.value)} style={{ width: "100%", background: "#F2F2F7", border: "1px solid rgba(0,0,0,0.05)", borderRadius: 10, padding: "10px 12px", color: "#000", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box" }} />
          </div>
          <button onClick={save} style={{ height: 44, background: AC, border: "none", borderRadius: 10, color: "#FFF", fontWeight: 700, cursor: "pointer", fontSize: 13, boxShadow: `0 4px 12px ${AC}30` }}>
            {lang === "vi" ? "Lưu thông tin" : "Save Changes"}
          </button>
        </div>

        {/* Settings Group */}
        <div style={{ background: "#FFF", borderRadius: 18, padding: 16, marginBottom: 14, boxShadow: "0 1px 8px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#8E8E93", textTransform: "uppercase" }}>{lang === "vi" ? "Cấu hình chung" : "General Settings"}</div>

          {/* Dark Mode */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#000" }}>{lang === "vi" ? "Chế độ tối" : "Dark Mode"}</div>
              <div style={{ fontSize: 10, color: "#8E8E93", marginTop: 2 }}>{lang === "vi" ? "Giao diện tối toàn hệ thống" : "System-wide dark mode"}</div>
            </div>
            <button onClick={() => setTheme?.(theme === "dark" ? "light" : "dark")} style={{ width: 44, height: 24, borderRadius: 12, background: theme === "dark" ? AC : "#E5E5EA", border: "none", cursor: "pointer", position: "relative" }}>
              <div style={{ position: "absolute", top: 2, left: theme === "dark" ? 22 : 2, width: 20, height: 20, borderRadius: 10, background: "#FFF", transition: "left 0.2s" }} />
            </button>
          </div>

          {/* Offline Mode */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#000" }}>{lang === "vi" ? "Chế độ ngoại tuyến" : "Offline Mode"}</div>
              <div style={{ fontSize: 10, color: "#8E8E93", marginTop: 2 }}>{lang === "vi" ? "Mô phỏng ngắt mạng internet" : "Simulate internet disconnection"}</div>
            </div>
            <button onClick={() => setIsOffline?.(!isOffline)} style={{ width: 44, height: 24, borderRadius: 12, background: isOffline ? AC : "#E5E5EA", border: "none", cursor: "pointer", position: "relative" }}>
              <div style={{ position: "absolute", top: 2, left: isOffline ? 22 : 2, width: 20, height: 20, borderRadius: 10, background: "#FFF", transition: "left 0.2s" }} />
            </button>
          </div>

          {/* Face ID */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#000" }}>{lang === "vi" ? "Xác thực Face ID" : "Face ID Auth"}</div>
              <div style={{ fontSize: 10, color: "#8E8E93", marginTop: 2 }}>{lang === "vi" ? "Xác thực sinh trắc học khi đăng nhập" : "Biometric validation on login"}</div>
            </div>
            <button onClick={() => setIsFaceIdEnabled?.(!isFaceIdEnabled)} style={{ width: 44, height: 24, borderRadius: 12, background: isFaceIdEnabled ? AC : "#E5E5EA", border: "none", cursor: "pointer", position: "relative" }}>
              <div style={{ position: "absolute", top: 2, left: isFaceIdEnabled ? 22 : 2, width: 20, height: 20, borderRadius: 10, background: "#FFF", transition: "left 0.2s" }} />
            </button>
          </div>

          {/* Language */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#000" }}>{lang === "vi" ? "Ngôn ngữ" : "Language"}</div>
              <div style={{ fontSize: 10, color: "#8E8E93", marginTop: 2 }}>{lang === "vi" ? "Chọn ngôn ngữ hiển thị" : "Display language"}</div>
            </div>
            <button onClick={() => setLang?.(lang === "vi" ? "en" : "vi")} style={{ padding: "4px 10px", borderRadius: 8, background: "#F2F2F7", border: "1px solid rgba(0,0,0,0.08)", color: "#000", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
              {lang === "vi" ? "🇻🇳 Tiếng Việt" : "🌐 English"}
            </button>
          </div>
        </div>

        {/* Logout */}
        <button onClick={onLogout} style={{ width: "100%", height: 48, borderRadius: 14, background: "rgba(255,59,48,0.1)", border: "1.5px solid rgba(255,59,48,0.25)", cursor: "pointer", color: "#FF3B30", fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {lang === "vi" ? "Đăng xuất" : "Log Out"}
        </button>
      </div>
    </div>
  );
}

// ─── AdPartnerApp ─────────────────────────────────────────────────────────────
export default function AdPartnerApp({
  theme,
  setTheme,
  lang = "vi",
  setLang,
  isOffline,
  setIsOffline,
  notifications = [],
  addNotification,
  markNotificationRead,
  markAllNotificationsRead,
  chats = [],
  sendMessage,
  profiles = {} as Record<Role, UserProfile>,
  updateProfile,
  isFaceIdEnabled = false,
  setIsFaceIdEnabled,
  triggerFaceId,
  onLogout
}: {
  theme: Theme;
  setTheme?: (t: Theme) => void;
  lang?: Language;
  setLang?: (l: Language) => void;
  isOffline?: boolean;
  setIsOffline?: (o: boolean) => void;
  notifications?: NotificationItem[];
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  markNotificationRead?: (id: string) => void;
  markAllNotificationsRead?: (role: Role | "all") => void;
  chats?: ChatMessage[];
  sendMessage?: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles?: Record<Role, UserProfile>;
  updateProfile?: (role: Role, updated: Partial<UserProfile>) => void;
  isFaceIdEnabled?: boolean;
  setIsFaceIdEnabled?: (e: boolean) => void;
  triggerFaceId?: (callback: () => void) => void;
  onLogout: () => void;
}) {
  const [tab, setTab] = useState<AdPartnerTab>("home");
  const [stack, setStack] = useState<AdPartnerScreen[]>(["ad-home"]);
  const screen = stack[stack.length - 1];

  const navigate = (s: AdPartnerScreen, t?: AdPartnerTab) => {
    if (t) setTab(t);
    setStack(prev => [...prev, s]);
  };
  const handleTab = (t: AdPartnerTab) => {
    setTab(t);
    const map: Record<AdPartnerTab, AdPartnerScreen> = {
      home:"ad-home", campaigns:"campaign-list", analytics:"analytics", finance:"budget", profile:"adpartner-profile",
    };
    setStack([map[t]]);
  };

  const notify = addNotification || (() => {});

  const renderScreen = () => {
    switch (screen) {
      case "ad-home":           return <AdHomeScreen navigate={navigate} theme={theme} lang={lang} isOffline={isOffline} notifications={notifications}/>;
      case "campaign-list":     return <CampaignListScreen navigate={navigate}/>;
      case "campaign-detail":   return <CampaignDetailScreen navigate={navigate}/>;
      case "campaign-new":      return <CampaignNewScreen navigate={navigate} addNotification={notify} lang={lang}/>;
      case "analytics":         return <AnalyticsScreen navigate={navigate}/>;
      case "budget":            return <BudgetScreen navigate={navigate}/>;
      case "payment":           return <PaymentScreen navigate={navigate}/>;
      case "payment-history":   return <PaymentHistoryScreen navigate={navigate}/>;
      case "ai-recommendation": return <AIRecommendationScreen navigate={navigate}/>;
      case "content-submit":    return <ContentSubmitScreen navigate={navigate} addNotification={notify} lang={lang}/>;
      case "content-review":    return <ContentReviewScreen navigate={navigate}/>;
      case "violation-reports": return <ViolationReportsScreen navigate={navigate}/>;
      case "adpartner-notifications": return (
        <AdPartnerNotificationCenterScreen
          notifications={notifications}
          markNotificationRead={markNotificationRead}
          markAllNotificationsRead={markAllNotificationsRead}
          navigate={navigate}
          lang={lang}
        />
      );
      case "ai-campaign-optimizer": return <AICampaignOptimizerScreen navigate={navigate} lang={lang} isOffline={isOffline}/>;
      case "adpartner-profile": return (
        <AdPartnerProfileScreen
          profiles={profiles}
          updateProfile={updateProfile}
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          isOffline={isOffline}
          setIsOffline={setIsOffline}
          isFaceIdEnabled={isFaceIdEnabled}
          setIsFaceIdEnabled={setIsFaceIdEnabled}
          onLogout={onLogout}
        />
      );
      case "adpartner-chat": return (
        <AdPartnerChatScreen
          lang={lang}
          chats={chats}
          sendMessage={sendMessage}
          profiles={profiles}
          isOffline={isOffline}
          onBack={() => setStack(p => p.filter(x => x !== "adpartner-chat"))}
        />
      );
      default:                  return <AdHomeScreen navigate={navigate} theme={theme} lang={lang} isOffline={isOffline} notifications={notifications}/>;
    }
  };

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", overflow:"hidden", background:"#F2F2F7" }}>
      <motion.div key={screen} initial={{ opacity:0, x:16 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.24, ease:[0.25,0.46,0.45,0.94] }} style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
        {renderScreen()}
      </motion.div>
      <AdTabBar tab={tab} onTab={handleTab}/>
      <SharedHomeBar theme={theme}/>
    </div>
  );
}
