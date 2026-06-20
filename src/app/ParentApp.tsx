import React from "react";
import { useState, useRef } from "react";
import { motion } from "motion/react";
import { BarChart, Bar, XAxis, YAxis, Tooltip as RChart, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import {
  ChevronLeft, ChevronRight, Bell, LogOut, Search, Plus, X, Check,
  MapPin, Clock, Phone, RefreshCw, Lock as LockIcon, Unlock,
  ShieldCheck, AlertTriangle, CheckCircle, CircleX,
  TrendingUp, TrendingDown, Download, FileText, Send,
  QrCode, Navigation, PhoneCall, Radio, Globe,
  Users, User, Baby, Settings, ListChecks, Home, Activity,
  Star, ChevronDown, MessageCircle,
} from "lucide-react";
import type { Theme, ParentScreen, ParentTab, Role, Language, NotificationItem, ChatMessage, UserProfile } from "./shared";
import { ROLES, HomeBar, getTranslation } from "./shared";

const CHILD_LIVE = {
  name: "Nguyễn Minh Khoa", age: 9, grade: "Lớp 3", avatar: "🦊",
  device: "iPad Air 5", battery: 78, online: true,
  screenTimeToday: 142, screenTimeLimit: 180,
  location: "Trường Tiểu học Nguyễn Du", locationStatus: "safe" as const,
  level: 7, xp: 650, xpToNext: 700, streak: 7,
  missionsCompleted: 1, missionsTotal: 4, coins: 1250, petMood: "happy",
  lastSeen: "2 phút trước", storage: 48,
};

const SCREEN_TIME_WEEK = [
  { day:"T2", min:165, limit:180 }, { day:"T3", min:142, limit:180 },
  { day:"T4", min:200, limit:180 }, { day:"T5", min:90,  limit:180 },
  { day:"T6", min:178, limit:180 }, { day:"T7", min:220, limit:180 },
  { day:"CN", min:142, limit:180 },
];

const APP_LIST_DATA = [
  { id:"a1", name:"TikTok",           cat:"Mạng xã hội", min:45, icon:"🎵", blocked:false, color:"#FF2D55", limit:30 },
  { id:"a2", name:"YouTube",          cat:"Giải trí",    min:32, icon:"▶️",  blocked:false, color:"#FF3B30", limit:45 },
  { id:"a3", name:"T-GUARD Học tập",  cat:"Giáo dục",    min:28, icon:"📚", blocked:false, color:"#34C759", limit:999},
  { id:"a4", name:"Minecraft",        cat:"Game",        min:20, icon:"⛏️", blocked:false, color:"#AF52DE", limit:30 },
  { id:"a5", name:"Facebook",         cat:"Mạng xã hội", min:0,  icon:"👤", blocked:true,  color:"#007AFF", limit:0  },
  { id:"a6", name:"Roblox",           cat:"Game",        min:0,  icon:"🎮", blocked:false, color:"#FF6B6B", limit:20 },
  { id:"a7", name:"Google Chrome",    cat:"Trình duyệt", min:15, icon:"🌐", blocked:false, color:"#5AC8FA", limit:60 },
  { id:"a8", name:"Zalo",             cat:"Nhắn tin",    min:0,  icon:"💬", blocked:true,  color:"#0068FF", limit:0  },
];

const APP_CAT_DATA = [
  { name:"Mạng xã hội", value:45, color:"#FF2D55" },
  { name:"Giải trí",    value:32, color:"#FF9500" },
  { name:"Giáo dục",    value:28, color:"#34C759" },
  { name:"Game",        value:20, color:"#AF52DE" },
  { name:"Khác",        value:17, color:"#8E8E93" },
];

const NOTIFICATIONS_DATA = [
  { id:"n1", type:"screen-time", title:"Gần đến giới hạn",   desc:"Minh Khoa còn 38 phút màn hình hôm nay",          time:"14:22", sev:"warn",  read:false },
  { id:"n2", type:"location",    title:"Đã đến trường",       desc:"Minh Khoa đến trường lúc 07:15",                  time:"07:16", sev:"info",  read:false },
  { id:"n3", type:"app",         title:"TikTok vượt giới hạn",desc:"Bé đã dùng TikTok 45 phút, vượt 15 phút",        time:"10:30", sev:"warn",  read:true  },
  { id:"n4", type:"reward",      title:"Yêu cầu phần thưởng", desc:"Minh Khoa muốn xem phim hoạt hình 1 giờ",         time:"12:05", sev:"info",  read:false },
  { id:"n5", type:"mission",     title:"Hoàn thành nhiệm vụ", desc:"Bé đã đăng nhập 7 ngày liên tiếp – Chuỗi 🔥",    time:"Hôm qua 21:00", sev:"ok", read:true },
  { id:"n6", type:"location",    title:"Về đến nhà",          desc:"Minh Khoa về nhà lúc 17:28",                      time:"Hôm qua 17:28", sev:"ok", read:true },
];

const REWARDS_DATA = [
  { id:"rw1", title:"Xem phim hoạt hình 1 giờ", child:"Minh Khoa", xp:200, status:"pending", date:"Hôm nay 12:05", icon:"🎬" },
  { id:"rw2", title:"Chơi game thêm 30 phút",   child:"Minh Khoa", xp:150, status:"active",  date:"Hôm qua",       icon:"🎮" },
  { id:"rw3", title:"Ăn kem cuối tuần",          child:"Minh Khoa", xp:100, status:"done",    date:"14/06/2026",    icon:"🍦" },
];

const FAMILY_SCORE_WEEK = [
  { w:"T1", score:3200 }, { w:"T2", score:3800 },
  { w:"T3", score:3500 }, { w:"T4", score:4850 },
];

const AI_SUGGESTIONS = [
  "Làm thế nào để giới hạn TikTok hiệu quả?",
  "Trẻ 9 tuổi nên dùng màn hình bao nhiêu giờ?",
  "Cách khuyến khích con học tập nhiều hơn?",
  "Con tôi đang ở cấp 7 – tiến độ học có tốt không?",
];

const AI_RESPONSES: Record<string, string> = {
  "TikTok": "TikTok có thể gây nghiện với trẻ em do thuật toán nội dung. Tôi khuyên bạn nên giới hạn 20-30 phút/ngày và chỉ cho phép trong khung giờ cố định (ví dụ: 17:00-17:30 sau khi làm bài xong). Bạn có thể thiết lập điều này trong App Control ngay bây giờ.",
  "màn hình": "Theo khuyến nghị của WHO, trẻ 6-12 tuổi nên giới hạn 1-2 giờ màn hình giải trí mỗi ngày. Minh Khoa hôm nay dùng 1h 42m – sắp đến giới hạn 3h bạn đặt. Tôi đề xuất điều chỉnh xuống 2h để phù hợp hơn.",
  "học tập": "Minh Khoa đang tiến bộ rất tốt! Bé đạt cấp 7 với 650 XP và duy trì chuỗi 7 ngày liên tiếp. Tuy nhiên hôm nay chỉ hoàn thành 1/4 nhiệm vụ học tập. Bạn có thể khuyến khích bé bằng cách tạo phần thưởng hấp dẫn trong mục Quản lý phần thưởng.",
  "cấp 7": "Cấp 7 với 650/700 XP cho thấy Minh Khoa đang học đều đặn và nhất quán. So với độ tuổi 9 tuổi, bé đang ở mức xuất sắc! Để lên cấp 8, bé cần thêm 50 XP – tương đương 1 bài quiz hoặc 1 bộ flashcard hoàn chỉnh.",
};

const LOCATION_HISTORY = [
  { time:"14:22", place:"Trường Tiểu học Nguyễn Du", status:"safe",   icon:"🏫" },
  { time:"12:05", place:"Căng tin trường",            status:"safe",   icon:"🍽️"  },
  { time:"11:30", place:"Sân chơi trường",            status:"safe",   icon:"⛳"  },
  { time:"07:15", place:"Trường Tiểu học Nguyễn Du", status:"safe",   icon:"🏫" },
  { time:"07:00", place:"Nhà – 123 Nguyễn Du",        status:"home",   icon:"🏠"  },
];

const ZONES_PARENT = [
  { id:"z1", name:"Nhà",         addr:"123 Nguyễn Du, Q.1",       radius:150, color:"#34C759", emoji:"🏠", active:true  },
  { id:"z2", name:"Trường học",  addr:"89 Lê Lợi, Q.1",           radius:300, color:"#007AFF", emoji:"🏫", active:true  },
  { id:"z3", name:"Công viên",   addr:"Công viên Tao Đàn, Q.3",   radius:200, color:"#FF9500", emoji:"🌳", active:true  },
  { id:"z4", name:"Nhà ông bà",  addr:"456 Hai Bà Trưng, Q.3",   radius:100, color:"#AF52DE", emoji:"👴", active:false },
];

// ─── Shared Components ────────────────────────────────────────────────────────
function ParentTabBar({ tab, onTab }: { tab: ParentTab; onTab: (t: ParentTab) => void }) {
  const tabs: { id: ParentTab; Icon: React.ElementType; label: string }[] = [
    { id: "home",    Icon: Home,       label: "Trang chủ" },
    { id: "monitor", Icon: Activity,   label: "Giám sát"  },
    { id: "manage",  Icon: ListChecks, label: "Quản lý"   },
    { id: "profile", Icon: User,       label: "Hồ sơ"     },
  ];
  return (
    <div style={{ display:"flex", background:"rgba(255,255,255,0.97)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(0,0,0,0.08)", padding:"8px 0 0", flexShrink:0 }}>
      {tabs.map(t => {
        const active = tab === t.id;
        return (
          <button key={t.id} onClick={() => onTab(t.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, background:"none", border:"none", cursor:"pointer", padding:"4px 0 12px", fontFamily:"inherit", transition:"transform 0.15s" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.9)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:42, height:28, borderRadius:14, background:active?"rgba(0,122,255,0.12)":"transparent", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" }}>
              <t.Icon style={{ width:22, height:22, color:active?"#007AFF":"#8E8E93" }}/>
            </div>
            <span style={{ fontSize:10, fontWeight:active?700:400, color:active?"#007AFF":"#8E8E93" }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function SeverityDot({ sev }: { sev: string }) {
  const c = sev==="warn"?"#FF9500":sev==="ok"?"#34C759":sev==="danger"?"#FF3B30":"#007AFF";
  return <div style={{ width:8, height:8, borderRadius:4, background:c, flexShrink:0 }}/>;
}

function StatRow({ label, value, sub, color="#000" }: { label:string; value:string; sub?:string; color?:string }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", paddingBottom:10, marginBottom:10, borderBottom:"1px solid #F2F2F7" }}>
      <div>
        <div style={{ fontSize:13, color:"#6C6C70" }}>{label}</div>
        {sub&&<div style={{ fontSize:11, color:"#8E8E93" }}>{sub}</div>}
      </div>
      <span style={{ fontSize:16, fontWeight:700, color }}>{value}</span>
    </div>
  );
}

// ─── Parent Screens ────────────────────────────────────────────────────────────

function ParentHomeScreen({ navigate, notifications, profiles }: { navigate:(s:ParentScreen,t?:ParentTab)=>void; notifications:NotificationItem[]; profiles:Record<Role, UserProfile> }) {
  const c = CHILD_LIVE;
  const pctTime = Math.round((c.screenTimeToday/c.screenTimeLimit)*100);
  const timeColor = pctTime>90?"#FF3B30":pctTime>75?"#FF9500":"#34C759";
  const unreadCount = notifications.filter(n => n.role === "parent" && !n.read).length;
  const todayAlerts = notifications.filter(n => n.role === "parent").slice(0, 3);

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      {/* Header */}
      <div style={{ background:"linear-gradient(160deg,#0A2540 0%,#007AFF 80%,#5AC8FA 100%)", padding:"56px 20px 24px" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
          <div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.7)" }}>Xin chào,</div>
            <div style={{ fontSize:22, fontWeight:700, color:"#FFF" }}>{profiles.parent.name} 👋</div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={()=>navigate("parent-chat")} style={{ width:40, height:40, borderRadius:20, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <MessageCircle style={{ width:20, height:20, color:"#FFF" }}/>
            </button>
            <button onClick={()=>navigate("notification-center","manage")} style={{ width:40, height:40, borderRadius:20, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
              <Bell style={{ width:20, height:20, color:"#FFF" }}/>
              {unreadCount>0&&<div style={{ position:"absolute", top:6, right:6, width:8, height:8, borderRadius:4, background:"#FF3B30", border:"1.5px solid #007AFF" }}/>}
            </button>
            <button onClick={()=>navigate("emergency-controls","profile")} style={{ height:40, paddingLeft:12, paddingRight:12, borderRadius:20, background:"rgba(255,59,48,0.25)", border:"1.5px solid rgba(255,59,48,0.5)", cursor:"pointer", display:"flex", alignItems:"center", gap:6 }}>
              <AlertTriangle style={{ width:16, height:16, color:"#FF3B30" }}/><span style={{ fontSize:13, fontWeight:700, color:"#FF6B6B" }}>Khẩn cấp</span>
            </button>
          </div>
        </div>

        {/* Child card */}
        <div style={{ background:"rgba(255,255,255,0.12)", backdropFilter:"blur(12px)", borderRadius:20, padding:"16px", border:"1px solid rgba(255,255,255,0.2)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
            <div style={{ width:48, height:48, borderRadius:24, background:"rgba(255,255,255,0.2)", border:"2px solid rgba(255,255,255,0.5)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>{c.avatar}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:16, fontWeight:700, color:"#FFF" }}>{c.name}</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.75)" }}>{c.grade} · {c.device}</div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:5, padding:"4px 10px", borderRadius:12, background:c.online?"rgba(52,199,89,0.25)":"rgba(255,255,255,0.1)", border:`1px solid ${c.online?"rgba(52,199,89,0.5)":"rgba(255,255,255,0.2)"}` }}>
              <div style={{ width:6, height:6, borderRadius:3, background:c.online?"#34C759":"#8E8E93" }}/>
              <span style={{ fontSize:11, fontWeight:600, color:c.online?"#A5FF78":"rgba(255,255,255,0.7)" }}>{c.online?"Trực tuyến":"Ngoại tuyến"}</span>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:12 }}>
            {[{icon:"📍",label:"Vị trí",val:c.location.split(" ").slice(0,2).join(" "),color:"#34C759"},{icon:"🔋",label:"Pin",val:`${c.battery}%`,color:c.battery<20?"#FF3B30":"#FFD700"},{icon:"⏱️",label:"Màn hình",val:`${Math.floor(c.screenTimeToday/60)}h${c.screenTimeToday%60}m`,color:timeColor}].map(s=>(
              <div key={s.label} style={{ background:"rgba(255,255,255,0.12)", borderRadius:12, padding:"10px 8px", textAlign:"center" }}>
                <div style={{ fontSize:16, marginBottom:2 }}>{s.icon}</div>
                <div style={{ fontSize:13, fontWeight:700, color:s.color }}>{s.val}</div>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.65)" }}>{s.label}</div>
              </div>
            ))}
          </div>
          {/* Time progress */}
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.7)" }}>Thời gian màn hình hôm nay</span>
              <span style={{ fontSize:11, fontWeight:700, color:timeColor }}>{pctTime}% / {Math.floor(c.screenTimeLimit/60)}h</span>
            </div>
            <div style={{ height:6, borderRadius:3, background:"rgba(255,255,255,0.2)" }}>
              <div style={{ width:`${pctTime}%`, height:"100%", borderRadius:3, background:timeColor, transition:"width 0.5s" }}/>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Quick actions */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginBottom:16 }}>
          {[
            { label:"GPS",      emoji:"📍", screen:"gps-tracking"    as ParentScreen, tab:"monitor" as ParentTab, color:"#007AFF" },
            { label:"Giờ dùng", emoji:"⏱️", screen:"screen-time"    as ParentScreen, tab:"monitor" as ParentTab, color:"#FF9500" },
            { label:"App",      emoji:"📱", screen:"app-control"     as ParentScreen, tab:"monitor" as ParentTab, color:"#AF52DE" },
            { label:"Thưởng",   emoji:"🎁", screen:"reward-management" as ParentScreen, tab:"manage" as ParentTab, color:"#34C759" },
          ].map(a=>(
            <button key={a.label} onClick={()=>navigate(a.screen,a.tab)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, padding:"12px 6px", background:"#FFF", borderRadius:16, border:"none", cursor:"pointer", boxShadow:"0 1px 8px rgba(0,0,0,0.05)", transition:"transform 0.15s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.93)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <div style={{ width:42, height:42, borderRadius:13, background:`${a.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{a.emoji}</div>
              <span style={{ fontSize:10, fontWeight:600, color:"#000" }}>{a.label}</span>
            </button>
          ))}
        </div>

        {/* Alert feed */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Cảnh báo hôm nay</div>
        {todayAlerts.map(n=>(
          <div key={n.id} style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"12px 14px", background:"#FFF", borderRadius:14, marginBottom:8, boxShadow:"0 1px 6px rgba(0,0,0,0.04)", border:`2px solid ${!n.read?"rgba(0,122,255,0.15)":"transparent"}` }}>
            <SeverityDot sev={n.sev}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#000" }}>{n.title}</div>
              <div style={{ fontSize:12, color:"#8E8E93" }}>{n.desc}</div>
            </div>
            <span style={{ fontSize:11, color:"#C7C7CC", flexShrink:0 }}>{n.time}</span>
          </div>
        ))}
        <button onClick={()=>navigate("notification-center","manage")} style={{ width:"100%", height:40, borderRadius:12, background:"#FFF", border:"1.5px solid #007AFF30", cursor:"pointer", color:"#007AFF", fontSize:13, fontWeight:600, fontFamily:"inherit", marginTop:2 }}>
          Xem tất cả thông báo →
        </button>

        {/* Child gamification summary */}
        <div style={{ background:"linear-gradient(135deg,#1A5C2E,#34C759)", borderRadius:20, padding:"16px", marginTop:14 }}>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginBottom:8 }}>Tiến độ học tập của Minh Khoa</div>
          <div style={{ display:"flex", gap:12 }}>
            <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px", textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>👑 Cấp {c.level}</div><div style={{ fontSize:10, color:"rgba(255,255,255,0.75)" }}>{c.xp}/{c.xpToNext} XP</div>
            </div>
            <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px", textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>🔥 {c.streak} ngày</div><div style={{ fontSize:10, color:"rgba(255,255,255,0.75)" }}>Chuỗi đăng nhập</div>
            </div>
            <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px", textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>🎯 {c.missionsCompleted}/{c.missionsTotal}</div><div style={{ fontSize:10, color:"rgba(255,255,255,0.75)" }}>Nhiệm vụ</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MonitorHubScreen({ navigate }: { navigate:(s:ParentScreen,t?:ParentTab)=>void }) {
  const hubs = [
    { title:"Thiết bị",       desc:"Trạng thái iPad Air 5",        emoji:"📱", screen:"device-monitoring" as ParentScreen, color:"#007AFF" },
    { title:"Thời gian MH",   desc:`${Math.floor(CHILD_LIVE.screenTimeToday/60)}h${CHILD_LIVE.screenTimeToday%60}m hôm nay`, emoji:"⏱️", screen:"screen-time" as ParentScreen, color:"#FF9500" },
    { title:"Kiểm soát App",  desc:"8 ứng dụng đang theo dõi",     emoji:"📲", screen:"app-control"      as ParentScreen, color:"#AF52DE" },
    { title:"Vị trí GPS",     desc:"Đang ở trường – An toàn ✅",   emoji:"📍", screen:"gps-tracking"    as ParentScreen, color:"#34C759" },
    { title:"Safe Zone",      desc:"4 vùng đã thiết lập",           emoji:"🛡️", screen:"parent-safe-zone" as ParentScreen, color:"#5AC8FA" },
    { title:"Giám sát SOS",   desc:"Không có cảnh báo khẩn",       emoji:"🆘", screen:"sos-monitoring"  as ParentScreen, color:"#FF3B30" },
  ];
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#007AFF 0%,#5AC8FA 100%)", padding:"56px 20px 24px" }}>
        <div style={{ fontSize:26, fontWeight:800, color:"#FFF", marginBottom:4 }}>Giám sát 📊</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>Tổng quan thiết bị của Minh Khoa</div>
        <div style={{ display:"flex", gap:10, marginTop:14 }}>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px", textAlign:"center" }}>
            <div style={{ fontSize:20, fontWeight:700, color:CHILD_LIVE.online?"#A5FF78":"rgba(255,255,255,0.5)" }}>{CHILD_LIVE.online?"● Trực tuyến":"○ Ngoại tuyến"}</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.75)" }}>Trạng thái</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px", textAlign:"center" }}>
            <div style={{ fontSize:20, fontWeight:700, color:"#FFD700" }}>🔋 {CHILD_LIVE.battery}%</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.75)" }}>Pin thiết bị</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px", textAlign:"center" }}>
            <div style={{ fontSize:20, fontWeight:700, color:"#FFF" }}>📍 An toàn</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.75)" }}>Vị trí</div>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {hubs.map(h=>(
            <button key={h.title} onClick={()=>navigate(h.screen,"monitor")} style={{ display:"flex", alignItems:"center", gap:14, padding:"16px", background:"#FFF", borderRadius:18, border:"none", cursor:"pointer", textAlign:"left", fontFamily:"inherit", boxShadow:"0 1px 8px rgba(0,0,0,0.05)", transition:"transform 0.12s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.98)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <div style={{ width:48, height:48, borderRadius:14, background:`${h.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{h.emoji}</div>
              <div style={{ flex:1 }}><div style={{ fontSize:15, fontWeight:700, color:"#000" }}>{h.title}</div><div style={{ fontSize:12, color:"#8E8E93", marginTop:2 }}>{h.desc}</div></div>
              <ChevronRight style={{ width:18, height:18, color:"#D1D1D6" }}/>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DeviceMonitoringScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const [locked, setLocked] = useState(false);
  const c = CHILD_LIVE;
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#007AFF 0%,#0A2540 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("monitor-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Giám sát
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:56, height:56, borderRadius:16, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:30 }}>📱</div>
          <div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>{c.device}</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.75)" }}>Của {c.name} · {c.lastSeen}</div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:5, marginTop:5, padding:"3px 10px", borderRadius:12, background:c.online?"rgba(52,199,89,0.25)":"rgba(255,255,255,0.1)" }}>
              <div style={{ width:6, height:6, borderRadius:3, background:c.online?"#34C759":"#8E8E93" }}/>
              <span style={{ fontSize:11, color:c.online?"#A5FF78":"rgba(255,255,255,0.7)" }}>{c.online?"Đang trực tuyến":"Ngoại tuyến"}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:14 }}>
          {[{label:"Pin",val:`${c.battery}%`,icon:"🔋",color:c.battery<20?"#FF3B30":"#34C759"},{label:"Bộ nhớ",val:`${c.storage}%`,icon:"💾",color:"#007AFF"},{label:"Nhiệt độ",val:"37°C",icon:"🌡️",color:"#FF9500"}].map(s=>(
            <div key={s.label} style={{ background:"#FFF", borderRadius:16, padding:"16px 12px", textAlign:"center", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:24, marginBottom:4 }}>{s.icon}</div>
              <div style={{ fontSize:18, fontWeight:700, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:11, color:"#8E8E93" }}>{s.label}</div>
              <div style={{ height:4, borderRadius:2, background:"#F2F2F7", marginTop:8 }}>
                <div style={{ width:s.label==="Pin"?`${c.battery}%`:s.label==="Bộ nhớ"?`${c.storage}%`:"37%", height:"100%", borderRadius:2, background:s.color }}/>
              </div>
            </div>
          ))}
        </div>

        {/* Activity today */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:12 }}>Hoạt động hôm nay</div>
          <StatRow label="Thời gian màn hình" value={`${Math.floor(c.screenTimeToday/60)}h ${c.screenTimeToday%60}m`} sub={`Giới hạn: ${Math.floor(c.screenTimeLimit/60)}h`} color={c.screenTimeToday>c.screenTimeLimit?"#FF3B30":"#007AFF"}/>
          <StatRow label="Ứng dụng đã mở" value="12 app" sub="TikTok, YouTube, T-GUARD..." color="#000"/>
          <StatRow label="Tìm kiếm web" value="8 lần" sub="Chủ đề: khoa học, toán học" color="#000"/>
          <StatRow label="Cuộc gọi / Video" value="0 cuộc" color="#34C759"/>
        </div>

        {/* Remote controls */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Điều khiển từ xa</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10 }}>
          {[
            { label: locked?"Mở khóa thiết bị":"Khóa màn hình", color:locked?"#34C759":"#FF3B30", icon:locked?"🔓":"🔒", action:()=>setLocked(l=>!l) },
            { label:"Đổ chuông",     color:"#AF52DE", icon:"🔔", action:()=>{} },
            { label:"Chụp màn hình", color:"#007AFF", icon:"📸", action:()=>{} },
            { label:"Gửi tin nhắn",  color:"#FF9500", icon:"💬", action:()=>{} },
          ].map(a=>(
            <button key={a.label} onClick={a.action} style={{ padding:"16px", background:"#FFF", borderRadius:16, border:`2px solid ${a.color}20`, cursor:"pointer", textAlign:"center", fontFamily:"inherit", boxShadow:"0 1px 8px rgba(0,0,0,0.05)", transition:"transform 0.12s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.95)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <div style={{ fontSize:26, marginBottom:6 }}>{a.icon}</div>
              <div style={{ fontSize:13, fontWeight:600, color:a.color }}>{a.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScreenTimeScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const [editLimit, setEditLimit] = useState(false);
  const [limitVal, setLimitVal] = useState(3);
  const c = CHILD_LIVE;
  const pct = Math.round((c.screenTimeToday / c.screenTimeLimit)*100);

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#FF9500 0%,#FF6B00 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("monitor-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Giám sát
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:16 }}>Thời gian màn hình ⏱️</div>
        <div style={{ display:"flex", alignItems:"center", gap:20 }}>
          {/* Donut */}
          <div style={{ position:"relative", width:90, height:90, flexShrink:0 }}>
            <svg width="90" height="90" viewBox="0 0 90 90">
              <circle cx="45" cy="45" r="36" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="10"/>
              <circle cx="45" cy="45" r="36" fill="none" stroke={pct>100?"#FF3B30":"#FFF"} strokeWidth="10" strokeDasharray={`${Math.min(pct,100)*2.262} 226.2`} strokeLinecap="round" transform="rotate(-90 45 45)"/>
            </svg>
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontSize:18, fontWeight:800, color:"#FFF" }}>{pct}%</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize:28, fontWeight:800, color:"#FFF" }}>{Math.floor(c.screenTimeToday/60)}h {c.screenTimeToday%60}m</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)" }}>Hôm nay · Giới hạn {limitVal}h</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)" }}>Còn {Math.max(0,c.screenTimeLimit-c.screenTimeToday)} phút</div>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* 7-day bar chart */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>7 ngày qua</div>
            <div style={{ display:"flex", gap:10 }}>
              <div style={{ display:"flex", alignItems:"center", gap:4 }}><div style={{ width:10, height:10, borderRadius:2, background:"#007AFF" }}/><span style={{ fontSize:10, color:"#6C6C70" }}>Bình thường</span></div>
              <div style={{ display:"flex", alignItems:"center", gap:4 }}><div style={{ width:10, height:10, borderRadius:2, background:"#FF3B30" }}/><span style={{ fontSize:10, color:"#6C6C70" }}>Vượt giới hạn</span></div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={130}>
            <BarChart data={SCREEN_TIME_WEEK} margin={{ top:4, right:4, left:-28, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:11, fill:"#8E8E93" }}/>
              <RChart formatter={(v:unknown)=>[`${Math.floor(Number(v)/60)}h${Number(v)%60}m`,"Thời gian"]} contentStyle={{ borderRadius:10, border:"none", boxShadow:"0 4px 14px rgba(0,0,0,0.1)", fontSize:12 }}/>
              <Bar dataKey="min" radius={[6,6,0,0]}>
                {SCREEN_TIME_WEEK.map((e,i)=><Cell key={i} fill={e.min>180?"#FF3B30":"#007AFF"} fillOpacity={0.85}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", gap:6, marginTop:8 }}>
            <div style={{ flex:1, textAlign:"center", padding:"8px", background:"#F2F2F7", borderRadius:10 }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#000" }}>2h 22m</div><div style={{ fontSize:10, color:"#8E8E93" }}>Trung bình/ngày</div>
            </div>
            <div style={{ flex:1, textAlign:"center", padding:"8px", background:"#FFF0EE", borderRadius:10, border:"1px solid #FF3B3020" }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#FF3B30" }}>2 ngày</div><div style={{ fontSize:10, color:"#8E8E93" }}>Vượt giới hạn</div>
            </div>
            <div style={{ flex:1, textAlign:"center", padding:"8px", background:"#EDFAF2", borderRadius:10, border:"1px solid #34C75920" }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#34C759" }}>5 ngày</div><div style={{ fontSize:10, color:"#8E8E93" }}>Trong giới hạn</div>
            </div>
          </div>
        </div>

        {/* App category pie */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:14 }}>Phân loại ứng dụng hôm nay</div>
          <div style={{ display:"flex", alignItems:"center", gap:16 }}>
            <PieChart width={140} height={140}>
              <Pie data={APP_CAT_DATA} cx={70} cy={70} innerRadius={40} outerRadius={64} dataKey="value" paddingAngle={3} startAngle={90} endAngle={-270}>
                {APP_CAT_DATA.map((_,i)=><Cell key={i} fill={APP_CAT_DATA[i].color}/>)}
              </Pie>
            </PieChart>
            <div style={{ flex:1, display:"flex", flexDirection:"column", gap:6 }}>
              {APP_CAT_DATA.map(c=>(
                <div key={c.name} style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:10, height:10, borderRadius:2, background:c.color, flexShrink:0 }}/>
                  <span style={{ fontSize:12, color:"#000", flex:1 }}>{c.name}</span>
                  <span style={{ fontSize:12, fontWeight:600, color:"#6C6C70" }}>{c.value}m</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Limit control */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>Giới hạn thời gian</div>
            <button onClick={()=>setEditLimit(e=>!e)} style={{ background:"none", border:"none", cursor:"pointer", color:"#007AFF", fontSize:13, fontWeight:600, fontFamily:"inherit" }}>{editLimit?"Lưu":"Chỉnh sửa"}</button>
          </div>
          {editLimit ? (
            <div>
              <div style={{ display:"flex", gap:8 }}>
                {[1,2,3,4].map(h=>(
                  <button key={h} onClick={()=>setLimitVal(h)} style={{ flex:1, height:44, borderRadius:12, background:limitVal===h?"#007AFF":"#F2F2F7", border:"none", cursor:"pointer", fontSize:15, fontWeight:700, color:limitVal===h?"#FFF":"#000", fontFamily:"inherit" }}>{h}h</button>
                ))}
              </div>
              <div style={{ fontSize:12, color:"#8E8E93", marginTop:8, textAlign:"center" }}>Có hiệu lực ngay lập tức</div>
            </div>
          ) : (
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontSize:22, fontWeight:800, color:"#000" }}>{limitVal} giờ / ngày</div>
                <div style={{ fontSize:12, color:"#8E8E93" }}>Áp dụng cho ngày trong tuần</div>
              </div>
              <div style={{ fontSize:40 }}>⏰</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AppControlScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const [apps, setApps] = useState(APP_LIST_DATA);
  const [catFilter, setCatFilter] = useState("Tất cả");
  const [search, setSearch] = useState("");
  const cats = ["Tất cả", "Mạng xã hội", "Giáo dục", "Game", "Giải trí", "Trình duyệt", "Nhắn tin"];

  const toggle = (id: string) => setApps(prev => prev.map(a => a.id===id ? {...a, blocked:!a.blocked} : a));
  const filtered = apps.filter(a => (catFilter==="Tất cả" || a.cat===catFilter) && (!search || a.name.toLowerCase().includes(search.toLowerCase())));

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#AF52DE 0%,#007AFF 100%)", padding:"56px 20px 20px" }}>
        <button onClick={()=>navigate("monitor-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Giám sát
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Kiểm soát App 📲</div>
        <div style={{ display:"flex", gap:10 }}>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px", textAlign:"center" }}>
            <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{apps.filter(a=>!a.blocked).length}</div><div style={{ fontSize:10, color:"rgba(255,255,255,0.8)" }}>Được phép</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px", textAlign:"center" }}>
            <div style={{ fontSize:18, fontWeight:700, color:"#FF6B6B" }}>{apps.filter(a=>a.blocked).length}</div><div style={{ fontSize:10, color:"rgba(255,255,255,0.8)" }}>Đã chặn</div>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Search */}
        <div style={{ display:"flex", alignItems:"center", gap:10, background:"#FFF", borderRadius:12, padding:"0 14px", height:44, marginBottom:10, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
          <Search style={{ width:16, height:16, color:"#8E8E93" }}/>
          <input placeholder="Tìm ứng dụng..." value={search} onChange={e=>setSearch(e.target.value)} style={{ flex:1, background:"transparent", border:"none", outline:"none", fontSize:15, color:"#000", fontFamily:"inherit" }}/>
        </div>
        {/* Category filter */}
        <div style={{ display:"flex", gap:6, overflowX:"auto", scrollbarWidth:"none", marginBottom:12, paddingBottom:2 }}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setCatFilter(c)} style={{ padding:"5px 12px", borderRadius:14, background:catFilter===c?"#AF52DE":"#FFF", border:`1.5px solid ${catFilter===c?"#AF52DE":"rgba(0,0,0,0.08)"}`, cursor:"pointer", fontSize:12, fontWeight:catFilter===c?700:400, color:catFilter===c?"#FFF":"#6C6C70", whiteSpace:"nowrap", fontFamily:"inherit" }}>{c}</button>
          ))}
        </div>
        {/* App list */}
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {filtered.map(a=>(
            <div key={a.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", background:"#FFF", borderRadius:14, boxShadow:"0 1px 6px rgba(0,0,0,0.04)", border:`2px solid ${a.blocked?"rgba(255,59,48,0.15)":"transparent"}` }}>
              <div style={{ width:44, height:44, borderRadius:12, background:`${a.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{a.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:1 }}>{a.name}</div>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <span style={{ fontSize:11, color:"#8E8E93" }}>{a.cat}</span>
                  {a.min>0&&<span style={{ fontSize:11, color:"#007AFF" }}>{a.min}m hôm nay</span>}
                  {a.blocked&&<span style={{ fontSize:10, fontWeight:700, color:"#FF3B30", background:"#FFF0EE", padding:"1px 6px", borderRadius:6 }}>Đã chặn</span>}
                </div>
              </div>
              {/* Toggle */}
              <button onClick={()=>toggle(a.id)} style={{ width:50, height:28, borderRadius:14, background:!a.blocked?"#34C759":"#E5E5EA", border:"none", cursor:"pointer", position:"relative", transition:"background 0.25s", flexShrink:0 }}>
                <div style={{ position:"absolute", top:3, left:a.blocked?3:24, width:22, height:22, borderRadius:11, background:"#FFF", transition:"left 0.25s", boxShadow:"0 1px 4px rgba(0,0,0,0.25)" }}/>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GPSTrackingScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const [refresh, setRefresh] = useState(false);
  const c = CHILD_LIVE;
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#34C759 0%,#007AFF 100%)", padding:"56px 20px 20px" }}>
        <button onClick={()=>navigate("monitor-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Giám sát
        </button>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Vị trí GPS 📍</div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.2)", padding:"5px 12px", borderRadius:20 }}>
              <div style={{ width:7, height:7, borderRadius:4, background:"#A5FF78" }}/>
              <span style={{ fontSize:12, fontWeight:600, color:"#FFF" }}>Đang theo dõi – Cập nhật mỗi 30s</span>
            </div>
          </div>
          <button onClick={()=>setRefresh(r=>!r)} style={{ width:40, height:40, borderRadius:20, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <RefreshCw style={{ width:18, height:18, color:"#FFF" }}/>
          </button>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Map */}
        <div style={{ background:"#E8F4E8", borderRadius:20, overflow:"hidden", marginBottom:14, boxShadow:"0 2px 16px rgba(0,0,0,0.08)" }}>
          <div style={{ height:240, position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
            {/* Grid */}
            {[0,1,2,3].map(i=><div key={`h${i}`} style={{ position:"absolute", top:`${25*i}%`, left:0, right:0, height:1, background:"rgba(0,0,0,0.05)" }}/>)}
            {[0,1,2,3,4].map(i=><div key={`v${i}`} style={{ position:"absolute", left:`${20*i}%`, top:0, bottom:0, width:1, background:"rgba(0,0,0,0.05)" }}/>)}
            {/* Zone circles */}
            <div style={{ position:"absolute", left:"35%", top:"25%", width:120, height:120, borderRadius:60, border:"2px dashed #007AFF80", background:"rgba(0,122,255,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontSize:10, color:"#007AFF", fontWeight:600 }}>Trường học</span>
            </div>
            {/* Child marker */}
            <div style={{ position:"absolute", left:"calc(35% + 30px)", top:"calc(25% + 30px)", display:"flex", flexDirection:"column", alignItems:"center" }}>
              <div style={{ width:36, height:36, borderRadius:18, background:"#34C759", border:"3px solid #FFF", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 12px rgba(52,199,89,0.5)", fontSize:18 }}>🧒</div>
              <div style={{ background:"#34C759", color:"#FFF", fontSize:9, fontWeight:700, padding:"2px 6px", borderRadius:6, marginTop:3, whiteSpace:"nowrap" }}>{c.name.split(" ").pop()}</div>
            </div>
            {/* Home zone */}
            <div style={{ position:"absolute", right:"15%", bottom:"20%", width:80, height:80, borderRadius:40, border:"2px dashed #34C75980", background:"rgba(52,199,89,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontSize:10, color:"#34C759", fontWeight:600 }}>Nhà</span>
            </div>
            {/* Compass */}
            <div style={{ position:"absolute", top:10, right:10, width:32, height:32, background:"rgba(255,255,255,0.9)", borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Navigation style={{ width:16, height:16, color:"#FF3B30" }}/>
            </div>
          </div>
          <div style={{ padding:"10px 14px", background:"#FFF", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:8, height:8, borderRadius:4, background:"#34C759" }}/>
            <div style={{ fontSize:13, fontWeight:600, color:"#000", flex:1 }}>{c.location}</div>
            <span style={{ fontSize:11, color:"#8E8E93" }}>{c.lastSeen}</span>
          </div>
        </div>

        {/* Current location card */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)", border:"2px solid rgba(52,199,89,0.2)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
            <div style={{ width:40, height:40, borderRadius:12, background:"#EDFAF2", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <ShieldCheck style={{ width:20, height:20, color:"#34C759" }}/>
            </div>
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>Trong vùng an toàn</div>
              <div style={{ fontSize:12, color:"#34C759", fontWeight:600 }}>● Trường học – Đang giám sát</div>
            </div>
          </div>
          <div style={{ fontSize:12, color:"#6C6C70" }}>Địa chỉ chính xác: 89 Lê Lợi, Quận 1, TP.HCM</div>
          <div style={{ display:"flex", gap:8, marginTop:10 }}>
            <button onClick={()=>{}} style={{ flex:1, height:36, borderRadius:10, background:"#EDFAF2", border:"1px solid #34C75930", cursor:"pointer", color:"#34C759", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>📍 Chia sẻ vị trí</button>
            <button onClick={()=>{}} style={{ flex:1, height:36, borderRadius:10, background:"#EBF5FF", border:"1px solid #007AFF30", cursor:"pointer", color:"#007AFF", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>🗺️ Chỉ đường</button>
          </div>
        </div>

        {/* Location history */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Lịch sử di chuyển hôm nay</div>
        {LOCATION_HISTORY.map((h,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 14px", background:"#FFF", borderRadius:13, marginBottom:8, boxShadow:"0 1px 5px rgba(0,0,0,0.04)" }}>
            <span style={{ fontSize:20 }}>{h.icon}</span>
            <div style={{ flex:1 }}><div style={{ fontSize:13, fontWeight:600, color:"#000" }}>{h.place}</div></div>
            <span style={{ fontSize:11, color:"#8E8E93" }}>{h.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ParentSafeZoneScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const [zones, setZones] = useState(ZONES_PARENT);
  const toggle = (id:string) => setZones(prev=>prev.map(z=>z.id===id?{...z,active:!z.active}:z));
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#5AC8FA 0%,#34C759 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("monitor-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Giám sát
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Safe Zone 🛡️</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>{zones.filter(z=>z.active).length}/{zones.length} vùng đang hoạt động</div>
      </div>
      <div style={{ padding:"16px" }}>
        <button onClick={()=>{}} style={{ width:"100%", height:48, borderRadius:14, background:"linear-gradient(135deg,#007AFF,#5AC8FA)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:14, boxShadow:"0 4px 16px rgba(0,122,255,0.3)" }}>
          <Plus style={{ width:18, height:18, color:"#FFF" }}/><span style={{ fontSize:15, fontWeight:700, color:"#FFF", fontFamily:"inherit" }}>Thêm vùng mới</span>
        </button>
        {zones.map(z=>(
          <div key={z.id} style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:10, border:`2px solid ${z.active?z.color+"30":"transparent"}`, boxShadow:"0 1px 8px rgba(0,0,0,0.05)", opacity:z.active?1:0.65 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:44, height:44, borderRadius:13, background:`${z.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{z.emoji}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:15, fontWeight:700, color:"#000" }}>{z.name}</div>
                <div style={{ fontSize:12, color:"#8E8E93" }}>{z.addr}</div>
                <div style={{ fontSize:11, color:z.color, marginTop:2 }}>Bán kính {z.radius}m</div>
              </div>
              <button onClick={()=>toggle(z.id)} style={{ width:50, height:28, borderRadius:14, background:z.active?z.color:"#E5E5EA", border:"none", cursor:"pointer", position:"relative", transition:"background 0.25s", flexShrink:0 }}>
                <div style={{ position:"absolute", top:3, left:z.active?24:3, width:22, height:22, borderRadius:11, background:"#FFF", transition:"left 0.25s", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }}/>
              </button>
            </div>
            <div style={{ display:"flex", gap:8, marginTop:10 }}>
              <button onClick={()=>{}} style={{ flex:1, height:32, borderRadius:9, background:"#F2F2F7", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, color:"#6C6C70", fontFamily:"inherit" }}>✏️ Chỉnh sửa</button>
              <button onClick={()=>{}} style={{ flex:1, height:32, borderRadius:9, background:"#F2F2F7", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, color:"#6C6C70", fontFamily:"inherit" }}>🔔 Cảnh báo</button>
              <button onClick={()=>setZones(prev=>prev.filter(zn=>zn.id!==z.id))} style={{ height:32, paddingLeft:10, paddingRight:10, borderRadius:9, background:"#FFF0EE", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, color:"#FF3B30", fontFamily:"inherit" }}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SOSMonitoringScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#FF3B30 0%,#C0000A 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("monitor-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Giám sát
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:16 }}>Giám sát SOS 🆘</div>
        <div style={{ background:"rgba(255,255,255,0.15)", borderRadius:16, padding:"14px 16px", display:"flex", alignItems:"center", gap:10 }}>
          <CheckCircle style={{ width:22, height:22, color:"#A5FF78" }}/>
          <div>
            <div style={{ fontSize:14, fontWeight:700, color:"#FFF" }}>Không có cảnh báo khẩn</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.75)" }}>Minh Khoa đang an toàn</div>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ background:"#EDFAF2", borderRadius:18, padding:"16px", marginBottom:14, border:"2px solid #34C75930" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#1A7A3C", marginBottom:4 }}>✅ Không có SOS nào được kích hoạt</div>
          <div style={{ fontSize:13, color:"#34C759" }}>Trong 30 ngày qua không có tín hiệu khẩn cấp nào.</div>
        </div>
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Liên hệ khẩn cấp</div>
        {[{name:"Nguyễn Văn Hùng",role:"Bố",phone:"0912 345 678",emoji:"👨"},{name:"Nguyễn Thị Lan",role:"Mẹ (Bạn)",phone:"0901 234 567",emoji:"👩"},{name:"Trần Văn Nam",role:"Ông nội",phone:"0898 765 432",emoji:"👴"}].map(c=>(
          <div key={c.name} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", background:"#FFF", borderRadius:14, marginBottom:8, boxShadow:"0 1px 6px rgba(0,0,0,0.04)" }}>
            <div style={{ width:42, height:42, borderRadius:21, background:"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{c.emoji}</div>
            <div style={{ flex:1 }}><div style={{ fontSize:14, fontWeight:600, color:"#000" }}>{c.name}</div><div style={{ fontSize:12, color:"#8E8E93" }}>{c.role} · {c.phone}</div></div>
            <button onClick={()=>{}} style={{ width:38, height:38, borderRadius:19, background:"#EDFAF2", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <PhoneCall style={{ width:16, height:16, color:"#34C759" }}/>
            </button>
          </div>
        ))}
        <button onClick={()=>{}} style={{ width:"100%", height:48, borderRadius:14, background:"#FFF0EE", border:"2px solid #FF3B3030", cursor:"pointer", color:"#FF3B30", fontSize:14, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginTop:6 }}>
          <Radio style={{ width:18, height:18 }}/> Gửi tín hiệu SOS thử nghiệm
        </button>
      </div>
    </div>
  );
}

function ManageHubScreen({ navigate }: { navigate:(s:ParentScreen,t?:ParentTab)=>void; }) {
  const hubs = [
    { title:"Phần thưởng",       desc:"1 yêu cầu đang chờ duyệt",   emoji:"🎁", screen:"reward-management" as ParentScreen, color:"#34C759" },
    { title:"Điểm gia đình",     desc:"4,850 điểm tuần này",         emoji:"👨‍👩‍👧", screen:"family-score"      as ParentScreen, color:"#007AFF" },
    { title:"Báo cáo tuần",      desc:"Tuần 24/2026 – Xem ngay",     emoji:"📊", screen:"weekly-report"    as ParentScreen, color:"#AF52DE" },
    { title:"Trợ lý AI",         desc:"Câu hỏi nuôi dạy con",        emoji:"🤖", screen:"ai-assistant"     as ParentScreen, color:"#FF9500" },
    { title:"Thông báo",         desc:`${NOTIFICATIONS_DATA.filter(n=>!n.read).length} chưa đọc`,  emoji:"🔔", screen:"notification-center" as ParentScreen, color:"#FF2D55" },
  ];
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#34C759 0%,#007AFF 100%)", padding:"56px 20px 24px" }}>
        <div style={{ fontSize:26, fontWeight:800, color:"#FFF", marginBottom:4 }}>Quản lý 📋</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>Phần thưởng, báo cáo và hỗ trợ AI</div>
      </div>
      <div style={{ padding:"16px" }}>
        {hubs.map(h=>(
          <button key={h.title} onClick={()=>navigate(h.screen,"manage")} style={{ width:"100%", display:"flex", alignItems:"center", gap:14, padding:"16px", background:"#FFF", borderRadius:18, border:"none", cursor:"pointer", marginBottom:10, textAlign:"left", fontFamily:"inherit", boxShadow:"0 1px 8px rgba(0,0,0,0.05)", transition:"transform 0.12s" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.98)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:48, height:48, borderRadius:14, background:`${h.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{h.emoji}</div>
            <div style={{ flex:1 }}><div style={{ fontSize:15, fontWeight:700, color:"#000" }}>{h.title}</div><div style={{ fontSize:12, color:"#8E8E93", marginTop:2 }}>{h.desc}</div></div>
            <ChevronRight style={{ width:18, height:18, color:"#D1D1D6" }}/>
          </button>
        ))}
      </div>
    </div>
  );
}

function RewardManagementScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const [rewards, setRewards] = useState(REWARDS_DATA);
  const approve = (id:string) => setRewards(prev=>prev.map(r=>r.id===id?{...r,status:"active"}:r));
  const reject  = (id:string) => setRewards(prev=>prev.filter(r=>r.id!==id));
  const pending = rewards.filter(r=>r.status==="pending");
  const active  = rewards.filter(r=>r.status==="active");
  const done    = rewards.filter(r=>r.status==="done");

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#34C759 0%,#1A7A3C 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("manage-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Quản lý
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Phần thưởng 🎁</div>
        <div style={{ display:"flex", gap:10 }}>
          {[{val:pending.length,label:"Chờ duyệt",color:"#FFD700"},{val:active.length,label:"Đang hoạt động",color:"#A5FF78"},{val:done.length,label:"Đã hoàn thành",color:"rgba(255,255,255,0.7)"}].map(s=>(
            <div key={s.label} style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px", textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:700, color:s.color }}>{s.val}</div><div style={{ fontSize:10, color:"rgba(255,255,255,0.8)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Create reward button */}
        <button onClick={()=>{}} style={{ width:"100%", height:48, borderRadius:14, background:"linear-gradient(135deg,#34C759,#007AFF)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:14, boxShadow:"0 4px 16px rgba(52,199,89,0.3)" }}>
          <Plus style={{ width:18, height:18, color:"#FFF" }}/><span style={{ fontSize:15, fontWeight:700, color:"#FFF", fontFamily:"inherit" }}>Tạo phần thưởng mới</span>
        </button>

        {/* Pending */}
        {pending.length>0&&<>
          <div style={{ fontSize:13, fontWeight:700, color:"#FF9500", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>⏳ Đang chờ duyệt</div>
          {pending.map(r=>(
            <div key={r.id} style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:10, border:"2px solid #FF950030", boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                <div style={{ fontSize:28 }}>{r.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:15, fontWeight:700, color:"#000" }}>{r.title}</div>
                  <div style={{ fontSize:12, color:"#8E8E93" }}>{r.child} · Cần {r.xp} XP · {r.date}</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:10 }}>
                <button onClick={()=>reject(r.id)} style={{ flex:1, height:40, borderRadius:12, background:"#FFF0EE", border:"1.5px solid #FF3B3030", cursor:"pointer", color:"#FF3B30", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                  <ThumbsDown style={{ width:14, height:14 }}/> Từ chối
                </button>
                <button onClick={()=>approve(r.id)} style={{ flex:1, height:40, borderRadius:12, background:"linear-gradient(135deg,#34C759,#1A7A3C)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:6, boxShadow:"0 3px 12px rgba(52,199,89,0.35)" }}>
                  <ThumbsUp style={{ width:14, height:14 }}/> Chấp thuận
                </button>
              </div>
            </div>
          ))}
        </>}

        {/* Active */}
        {active.length>0&&<>
          <div style={{ fontSize:13, fontWeight:700, color:"#34C759", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10, marginTop:6 }}>✅ Đang hoạt động</div>
          {active.map(r=>(
            <div key={r.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", background:"#FFF", borderRadius:14, marginBottom:8, border:"2px solid #34C75920" }}>
              <div style={{ fontSize:24 }}>{r.icon}</div>
              <div style={{ flex:1 }}><div style={{ fontSize:14, fontWeight:700, color:"#000" }}>{r.title}</div><div style={{ fontSize:12, color:"#8E8E93" }}>{r.date}</div></div>
              <button onClick={()=>setRewards(p=>p.map(rw=>rw.id===r.id?{...rw,status:"done"}:rw))} style={{ padding:"5px 12px", borderRadius:10, background:"#EDFAF2", border:"none", cursor:"pointer", color:"#34C759", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>Hoàn thành</button>
            </div>
          ))}
        </>}

        {/* History */}
        {done.length>0&&<>
          <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10, marginTop:6 }}>📜 Lịch sử</div>
          {done.map(r=>(
            <div key={r.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", background:"#FFF", borderRadius:13, marginBottom:8, opacity:0.7 }}>
              <div style={{ fontSize:20 }}>{r.icon}</div>
              <div style={{ flex:1 }}><div style={{ fontSize:13, fontWeight:600, color:"#000" }}>{r.title}</div><div style={{ fontSize:11, color:"#8E8E93" }}>{r.date}</div></div>
              <span style={{ fontSize:11, color:"#34C759", fontWeight:600 }}>✓ Xong</span>
            </div>
          ))}
        </>}
      </div>
    </div>
  );
}

function FamilyScoreScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const c = CHILD_LIVE;
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#007AFF 0%,#0A2540 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("manage-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Quản lý
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Điểm gia đình 👨‍👩‍👧</div>
        <div style={{ textAlign:"center", padding:"10px 0" }}>
          <div style={{ fontSize:48, fontWeight:900, color:"#FFD700" }}>4,850</div>
          <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>Điểm gia đình tuần này</div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:4, marginTop:4 }}>
            <TrendingUp style={{ width:14, height:14, color:"#A5FF78" }}/>
            <span style={{ fontSize:12, color:"#A5FF78", fontWeight:600 }}>+350 so với tuần trước</span>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Score chart */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:14 }}>Xu hướng 4 tuần</div>
          <ResponsiveContainer width="100%" height={130}>
            <AreaChart data={FAMILY_SCORE_WEEK} margin={{ top:4, right:4, left:-28, bottom:0 }}>
              <XAxis dataKey="w" axisLine={false} tickLine={false} tick={{ fontSize:11, fill:"#8E8E93" }}/>
              <RChart contentStyle={{ borderRadius:10, border:"none", boxShadow:"0 4px 14px rgba(0,0,0,0.1)", fontSize:12 }}/>
              <Area type="monotone" dataKey="score" stroke="#007AFF" fill="rgba(0,122,255,0.12)" strokeWidth={2.5}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Members */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Thành viên gia đình</div>
        {[
          { name:"Minh Khoa (Con)", avatar:"🦊", role:"Trẻ em", pts:2150, badge:"Cấp 7",  color:"#34C759" },
          { name:"Nguyễn Thị Lan", avatar:"👩", role:"Phụ huynh", pts:1800, badge:"Siêu bố mẹ", color:"#007AFF" },
          { name:"Nguyễn Văn Hùng", avatar:"👨",role:"Phụ huynh", pts:900,  badge:"Đang bổ sung", color:"#8E8E93" },
        ].map(m=>(
          <div key={m.name} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", background:"#FFF", borderRadius:16, marginBottom:9, boxShadow:"0 1px 6px rgba(0,0,0,0.04)" }}>
            <div style={{ width:44, height:44, borderRadius:22, background:"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>{m.avatar}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>{m.name}</div>
              <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                <span style={{ fontSize:11, color:"#8E8E93" }}>{m.role}</span>
                <span style={{ fontSize:10, fontWeight:700, color:m.color, background:`${m.color}15`, padding:"1px 6px", borderRadius:6 }}>{m.badge}</span>
              </div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:16, fontWeight:700, color:"#000" }}>{m.pts.toLocaleString()}</div>
              <div style={{ fontSize:10, color:"#8E8E93" }}>điểm</div>
            </div>
          </div>
        ))}
        {/* Child XP connection */}
        <div style={{ background:"linear-gradient(135deg,#1A5C2E,#34C759)", borderRadius:18, padding:"16px" }}>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginBottom:8 }}>📊 Dữ liệu học tập của {c.name}</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
            {[{val:`${c.xp}/${c.xpToNext}`,label:"XP"},{val:`Cấp ${c.level}`,label:"Cấp độ"},{val:`${c.streak}🔥`,label:"Chuỗi ngày"}].map(s=>(
              <div key={s.label} style={{ background:"rgba(255,255,255,0.15)", borderRadius:10, padding:"8px", textAlign:"center" }}>
                <div style={{ fontSize:14, fontWeight:700, color:"#FFF" }}>{s.val}</div>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.75)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function WeeklyReportScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const c = CHILD_LIVE;
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#AF52DE 0%,#007AFF 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("manage-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Quản lý
        </button>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Báo cáo tuần 📊</div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)" }}>Tuần 24 · 10/06 – 16/06/2026 · {c.name}</div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Summary cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginBottom:14 }}>
          {[
            { label:"Thời gian TB/ngày", val:"2h 22m", change:"-12m", up:false, color:"#007AFF" },
            { label:"Hoàn thành NV",     val:"78%",    change:"+5%",  up:true,  color:"#34C759" },
            { label:"Từ vựng đã học",    val:"42 từ",  change:"+8",   up:true,  color:"#AF52DE" },
            { label:"Điểm hành vi",      val:"88/100", change:"+3",   up:true,  color:"#FF9500" },
          ].map(s=>(
            <div key={s.label} style={{ background:"#FFF", borderRadius:16, padding:"16px 14px", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:12, color:"#8E8E93", marginBottom:6 }}>{s.label}</div>
              <div style={{ fontSize:22, fontWeight:800, color:s.color }}>{s.val}</div>
              <div style={{ display:"flex", alignItems:"center", gap:3, marginTop:3 }}>
                {s.up?<TrendingUp style={{ width:12, height:12, color:"#34C759" }}/>:<TrendingDown style={{ width:12, height:12, color:"#FF3B30" }}/>}
                <span style={{ fontSize:11, fontWeight:600, color:s.up?"#34C759":"#FF3B30" }}>{s.change} vs tuần trước</span>
              </div>
            </div>
          ))}
        </div>

        {/* Screen time chart */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:12 }}>Thời gian màn hình (phút/ngày)</div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={SCREEN_TIME_WEEK} margin={{ top:4, right:4, left:-28, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"#8E8E93" }}/>
              <Bar dataKey="min" radius={[5,5,0,0]}>
                {SCREEN_TIME_WEEK.map((e,i)=><Cell key={i} fill={e.min>180?"#FF3B30":"#AF52DE"} fillOpacity={0.8}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Achievements */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:12 }}>🏆 Thành tích tuần</div>
          {["Duy trì chuỗi 7 ngày liên tiếp 🔥","Học 42 từ vựng mới 📚","Hoàn thành 18/23 nhiệm vụ ✅","Đạt cấp 7 trong T-GUARD 👑"].map(a=>(
            <div key={a} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
              <CheckCircle style={{ width:16, height:16, color:"#34C759", flexShrink:0 }}/><span style={{ fontSize:13, color:"#000" }}>{a}</span>
            </div>
          ))}
        </div>

        {/* AI recommendations */}
        <div style={{ background:"linear-gradient(135deg,#0A2540,#007AFF)", borderRadius:18, padding:"18px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <div style={{ fontSize:20 }}>🤖</div><div style={{ fontSize:14, fontWeight:700, color:"#FFF" }}>Khuyến nghị từ AI</div>
          </div>
          {["Giảm giới hạn TikTok xuống còn 20 phút/ngày","Tăng thời gian đọc sách lên 30 phút/ngày","Khuyến khích con hoàn thành quiz buổi tối"].map(r=>(
            <div key={r} style={{ display:"flex", alignItems:"flex-start", gap:8, marginBottom:7 }}>
              <div style={{ width:6, height:6, borderRadius:3, background:"#5AC8FA", flexShrink:0, marginTop:5 }}/>
              <span style={{ fontSize:12, color:"rgba(255,255,255,0.85)", lineHeight:1.5 }}>{r}</span>
            </div>
          ))}
          <button onClick={()=>{}} style={{ width:"100%", height:38, borderRadius:10, background:"rgba(255,255,255,0.15)", border:"1.5px solid rgba(255,255,255,0.3)", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", marginTop:8, display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
            <Download style={{ width:15, height:15 }}/> Tải báo cáo PDF
          </button>
        </div>
      </div>
    </div>
  );
}

function AIAssistantScreen({ navigate, isOffline, lang }: { navigate:(s:ParentScreen)=>void; isOffline:boolean; lang:Language }) {
  const [messages, setMessages] = useState([
    { role:"ai", text: lang === "vi" ? "Xin chào! Tôi là Trợ lý AI T-GUARD. Tôi có thể giúp bạn theo dõi sự phát triển của con và đưa ra lời khuyên nuôi dạy phù hợp. Bạn muốn hỏi về điều gì?" : "Hello! I am T-GUARD AI Assistant. I can help you monitor your child's development and provide appropriate parenting advice. What would you like to ask?" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const send = () => {
    if (!input.trim() || isOffline) return;
    const q = input.trim();
    setMessages(m=>[...m,{role:"user",text:q}]);
    setInput("");
    setTyping(true);
    setTimeout(()=>{
      const keyword = Object.keys(AI_RESPONSES).find(k=>q.toLowerCase().includes(k.toLowerCase()));
      const reply = keyword ? AI_RESPONSES[keyword] : "Tôi hiểu câu hỏi của bạn. Nuôi dạy trẻ trong thời đại số đòi hỏi sự cân bằng giữa bảo vệ và tự do. Bạn có thể chia sẻ thêm để tôi tư vấn cụ thể hơn không?";
      setMessages(m=>[...m,{role:"ai",text:reply}]);
      setTyping(false);
      setTimeout(()=>endRef.current?.scrollIntoView({behavior:"smooth"}),100);
    }, 1400);
    setTimeout(()=>endRef.current?.scrollIntoView({behavior:"smooth"}),100);
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      <div style={{ background:"linear-gradient(135deg,#FF9500 0%,#FF6B00 100%)", padding:"56px 20px 20px", flexShrink:0 }}>
        <button onClick={()=>navigate("manage-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:12 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Quản lý
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:44, height:44, borderRadius:22, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🤖</div>
          <div>
            <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>Trợ lý AI T-GUARD</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.8)" }}>{isOffline ? (lang === "vi" ? "● Ngoại tuyến" : "● Offline") : (lang === "vi" ? "● Sẵn sàng tư vấn" : "● Ready to help")}</div>
          </div>
        </div>
      </div>

      {isOffline && (
        <div style={{ background:"#FF9500", color:"#FFF", fontSize:12, padding:"8px 12px", textAlign:"center", fontWeight:600, flexShrink:0 }}>
          {lang === "vi" ? "⚠️ Chế độ ngoại tuyến - Trợ lý AI tạm thời ngừng phục vụ trực tuyến" : "⚠️ Offline Mode - AI Assistant is temporarily offline"}
        </div>
      )}

      {/* Messages */}
      <div style={{ flex:1, overflowY:"auto", scrollbarWidth:"none", padding:"14px 16px" }}>
        {/* Suggestions */}
        {messages.length<=1&&(
          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:12, color:"#8E8E93", marginBottom:8 }}>Câu hỏi thường gặp:</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
              {AI_SUGGESTIONS.map(s=>(
                <button key={s} onClick={()=>{setInput(s);setTimeout(send,100);}} style={{ padding:"6px 12px", borderRadius:16, background:"#FFF", border:"1.5px solid #007AFF30", cursor:"pointer", fontSize:12, fontWeight:500, color:"#007AFF", fontFamily:"inherit" }}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m,i)=>(
          <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", marginBottom:12 }}>
            {m.role==="ai"&&<div style={{ width:28, height:28, borderRadius:14, background:"#FF9500", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0, marginRight:8, alignSelf:"flex-end" }}>🤖</div>}
            <div style={{ maxWidth:"78%", padding:"10px 14px", borderRadius:m.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px", background:m.role==="user"?"#007AFF":"#FFF", boxShadow:"0 1px 6px rgba(0,0,0,0.08)" }}>
              <span style={{ fontSize:14, color:m.role==="user"?"#FFF":"#000", lineHeight:1.55 }}>{m.text}</span>
            </div>
          </div>
        ))}
        {typing&&(
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
            <div style={{ width:28, height:28, borderRadius:14, background:"#FF9500", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🤖</div>
            <div style={{ padding:"10px 16px", background:"#FFF", borderRadius:"18px 18px 18px 4px", boxShadow:"0 1px 6px rgba(0,0,0,0.08)" }}>
              <div style={{ display:"flex", gap:4 }}>
                {[0,1,2].map(i=><motion.div key={i} style={{ width:7, height:7, borderRadius:4, background:"#C7C7CC" }} animate={{ y:[0,-5,0] }} transition={{ duration:0.6, repeat:Infinity, delay:i*0.15 }}/>)}
              </div>
            </div>
          </div>
        )}
        <div ref={endRef}/>
      </div>

      {/* Input */}
      <div style={{ padding:"10px 14px 16px", background:"#FFF", borderTop:"1px solid rgba(0,0,0,0.07)", flexShrink:0 }}>
        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Nhập câu hỏi của bạn..." style={{ flex:1, background:"#F2F2F7", border:"none", outline:"none", borderRadius:20, padding:"10px 14px", fontSize:15, color:"#000", fontFamily:"inherit" }}/>
          <button onClick={send} disabled={!input.trim()} style={{ width:40, height:40, borderRadius:20, background:input.trim()?"#007AFF":"#E5E5EA", border:"none", cursor:input.trim()?"pointer":"not-allowed", display:"flex", alignItems:"center", justifyContent:"center", transition:"background 0.2s" }}>
            <Send style={{ width:17, height:17, color:"#FFF" }}/>
          </button>
        </div>
      </div>
    </div>
  );
}

function NotificationCenterScreen({ navigate, notifications, markNotificationRead, markAllNotificationsRead, lang }: { navigate:(s:ParentScreen)=>void; notifications:NotificationItem[]; markNotificationRead:(id:string)=>void; markAllNotificationsRead:(role:Role|"all")=>void; lang:Language }) {
  const markAll = () => markAllNotificationsRead("parent");
  const typeIcon = (t:string)=>({ "screen-time":"⏱️", "location":"📍", "app":"📱", "reward":"🎁", "mission":"🎯", "security":"🛡️", "system":"⚙️" }[t]||"🔔");
  const parentNotes = notifications.filter(n => n.role === "parent" || n.role === "all");
  const today = parentNotes.filter(n=>!n.time.includes("qua"));
  const yest  = parentNotes.filter(n=>n.time.includes("qua"));
  const unreadCount = parentNotes.filter(n=>!n.read).length;
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#FF2D55 0%,#AF52DE 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("manage-hub")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:12 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Quản lý
        </button>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Thông báo 🔔</div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>{unreadCount} chưa đọc</div>
          </div>
          <button onClick={markAll} style={{ background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"7px 14px", borderRadius:16 }}>Đọc hết</button>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {[{label:"Hôm nay", items:today},{label:"Hôm qua", items:yest}].map(g=>(
          g.items.length>0&&<div key={g.label}>
            <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:8 }}>{g.label}</div>
            {g.items.map(n=>(
              <div key={n.id} onClick={()=>markNotificationRead(n.id)} style={{ display:"flex", alignItems:"flex-start", gap:12, padding:"14px", background:"#FFF", borderRadius:16, marginBottom:9, border:`2px solid ${!n.read?"rgba(0,122,255,0.2)":"transparent"}`, boxShadow:"0 1px 6px rgba(0,0,0,0.04)", cursor:"pointer", opacity:n.read?0.75:1, transition:"opacity 0.2s" }}>
                <div style={{ width:42, height:42, borderRadius:13, background:`${n.sev === "warn" ? "#FFF5E6" : n.sev === "ok" ? "#EDFAF2" : n.sev === "danger" ? "#FFF0EE" : "#EBF5FF"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{typeIcon(n.type)}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <span style={{ fontSize:14, fontWeight:700, color:"#000" }}>{n.title}</span>
                    {!n.read&&<div style={{ width:8, height:8, borderRadius:4, background:"#007AFF", flexShrink:0 }}/>}
                  </div>
                  <div style={{ fontSize:12, color:"#6C6C70", marginTop:2, lineHeight:1.4 }}>{n.desc}</div>
                </div>
                <span style={{ fontSize:11, color:"#C7C7CC", flexShrink:0 }}>{n.time}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ParentProfileScreen({ navigate, profiles, onLogout }: { navigate:(s:ParentScreen)=>void; profiles:Record<Role, UserProfile>; onLogout:()=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#0A2540 0%,#007AFF 100%)", padding:"56px 20px 32px", textAlign:"center" }}>
        <div style={{ width:80, height:80, borderRadius:40, background:"rgba(255,255,255,0.2)", border:"3px solid rgba(255,255,255,0.6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:40, margin:"0 auto 12px" }}>{profiles.parent.avatar}</div>
        <div style={{ fontSize:20, fontWeight:700, color:"#FFF" }}>{profiles.parent.name}</div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.75)", marginTop:2 }}>{profiles.parent.email}</div>
        <div style={{ display:"flex", justifyContent:"center", gap:16, marginTop:14 }}>
          {[{val:"1",label:"Con đang theo dõi"},{val:"4",label:"Vùng an toàn"},{val:"7",label:"Ngày hoạt động"}].map(s=>(
            <div key={s.label} style={{ textAlign:"center" }}><div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{s.val}</div><div style={{ fontSize:10, color:"rgba(255,255,255,0.7)" }}>{s.label}</div></div>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {[
          { title:"Phân tích chi tiết",    emoji:"📊", screen:"analytics"        as ParentScreen, sub:"Xu hướng và thống kê"         },
          { title:"Xuất báo cáo",          emoji:"📄", screen:"reports"           as ParentScreen, sub:"PDF, Excel, chia sẻ"          },
          { title:"Điều khiển khẩn cấp",   emoji:"🚨", screen:"emergency-controls"as ParentScreen, sub:"Khóa thiết bị, phát cảnh báo" },
          { title:"Cài đặt tài khoản",     emoji:"⚙️", screen:"parent-settings"  as ParentScreen, sub:"Thông báo, đăng ký, bảo mật"  },
        ].map(item=>(
          <button key={item.title} onClick={()=>navigate(item.screen)} style={{ width:"100%", display:"flex", alignItems:"center", gap:14, padding:"14px 16px", background:"#FFF", borderRadius:16, border:"none", cursor:"pointer", marginBottom:9, textAlign:"left", fontFamily:"inherit", boxShadow:"0 1px 8px rgba(0,0,0,0.05)", transition:"transform 0.12s" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.98)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:44, height:44, borderRadius:13, background:"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{item.emoji}</div>
            <div style={{ flex:1 }}><div style={{ fontSize:15, fontWeight:600, color:"#000" }}>{item.title}</div><div style={{ fontSize:12, color:"#8E8E93", marginTop:1 }}>{item.sub}</div></div>
            <ChevronRight style={{ width:18, height:18, color:"#D1D1D6" }}/>
          </button>
        ))}
        <button onClick={onLogout} style={{ width:"100%", height:48, borderRadius:14, background:"#FFF", border:"2px solid #FF3B3030", cursor:"pointer", color:"#FF3B30", fontSize:15, fontWeight:600, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginTop:6 }}>
          <LogOut style={{ width:18, height:18 }}/> Đăng xuất
        </button>
      </div>
    </div>
  );
}

function AnalyticsScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const c = CHILD_LIVE;
  const insights = [
    { label:"Thời gian màn hình", val:"2h 22m/ngày", change:"-8%", up:false, color:"#007AFF" },
    { label:"Tỷ lệ hoàn thành NV", val:"78%",        change:"+5%", up:true,  color:"#34C759" },
    { label:"Điểm quiz TB",        val:"82/100",      change:"+4", up:true,   color:"#AF52DE" },
    { label:"Chỉ số sức khỏe",     val:"92/100",      change:"+2", up:true,   color:"#FF9500" },
  ];
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#007AFF 0%,#AF52DE 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("parent-profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Phân tích 📊</div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)" }}>So sánh tuần hiện tại vs tuần trước</div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginBottom:14 }}>
          {insights.map(s=>(
            <div key={s.label} style={{ background:"#FFF", borderRadius:16, padding:"14px", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:11, color:"#8E8E93", marginBottom:4 }}>{s.label}</div>
              <div style={{ fontSize:20, fontWeight:800, color:s.color }}>{s.val}</div>
              <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:4 }}>
                {s.up?<TrendingUp style={{ width:13, height:13, color:"#34C759" }}/>:<TrendingDown style={{ width:13, height:13, color:"#FF3B30" }}/>}
                <span style={{ fontSize:11, fontWeight:600, color:s.up?"#34C759":"#FF3B30" }}>{s.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Area chart – screen time trend */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:12 }}>Xu hướng thời gian màn hình (phút)</div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={SCREEN_TIME_WEEK} margin={{ top:4, right:4, left:-28, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"#8E8E93" }}/>
              <RChart contentStyle={{ borderRadius:10, border:"none", boxShadow:"0 4px 14px rgba(0,0,0,0.1)", fontSize:12 }}/>
              <Area type="monotone" dataKey="min" stroke="#007AFF" fill="rgba(0,122,255,0.1)" strokeWidth={2}/>
              <Area type="monotone" dataKey="limit" stroke="#FF3B30" fill="rgba(255,59,48,0.05)" strokeWidth={1.5} strokeDasharray="4 3"/>
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", gap:12, justifyContent:"center", marginTop:6 }}>
            <div style={{ display:"flex", alignItems:"center", gap:4 }}><div style={{ width:16, height:3, background:"#007AFF", borderRadius:2 }}/><span style={{ fontSize:10, color:"#6C6C70" }}>Thực tế</span></div>
            <div style={{ display:"flex", alignItems:"center", gap:4 }}><div style={{ width:16, height:3, background:"#FF3B30", borderRadius:2, opacity:0.6 }}/><span style={{ fontSize:10, color:"#6C6C70" }}>Giới hạn</span></div>
          </div>
        </div>

        {/* Top apps */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:12 }}>Top ứng dụng tuần này</div>
          {APP_LIST_DATA.filter(a=>a.min>0).sort((a,b)=>b.min-a.min).map(a=>(
            <div key={a.id} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
              <div style={{ width:32, height:32, borderRadius:9, background:`${a.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>{a.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                  <span style={{ fontSize:12, fontWeight:600, color:"#000" }}>{a.name}</span>
                  <span style={{ fontSize:11, color:"#6C6C70" }}>{a.min}m</span>
                </div>
                <div style={{ height:5, borderRadius:3, background:"#F2F2F7" }}>
                  <div style={{ width:`${(a.min/45)*100}%`, height:"100%", borderRadius:3, background:a.color }}/>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportsScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const past = [
    { title:"Tuần 23 · 03/06–09/06/2026", score:82, size:"1.2 MB" },
    { title:"Tuần 22 · 27/05–02/06/2026", score:79, size:"1.1 MB" },
    { title:"Tuần 21 · 20/05–26/05/2026", score:75, size:"1.0 MB" },
  ];
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#0A2540 0%,#007AFF 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("parent-profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Báo cáo 📄</div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)" }}>Xuất và chia sẻ báo cáo</div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ background:"linear-gradient(135deg,#007AFF,#5AC8FA)", borderRadius:20, padding:"20px", marginBottom:16 }}>
          <div style={{ fontSize:15, fontWeight:700, color:"#FFF", marginBottom:4 }}>📊 Báo cáo tuần 24</div>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.85)", marginBottom:14 }}>10/06 – 16/06/2026 · Đã sẵn sàng</div>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={()=>{}} style={{ flex:1, height:40, borderRadius:12, background:"rgba(255,255,255,0.2)", border:"1.5px solid rgba(255,255,255,0.4)", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
              <Download style={{ width:15, height:15 }}/> Tải PDF
            </button>
            <button onClick={()=>{}} style={{ flex:1, height:40, borderRadius:12, background:"rgba(255,255,255,0.15)", border:"1.5px solid rgba(255,255,255,0.3)", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>Chia sẻ</button>
          </div>
        </div>
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:12 }}>Loại báo cáo</div>
          {[{label:"Báo cáo tuần",emoji:"📅"},{label:"Báo cáo tháng",emoji:"🗓️"},{label:"Báo cáo tùy chỉnh",emoji:"🔧"},{label:"Báo cáo sức khỏe",emoji:"❤️"}].map(r=>(
            <button key={r.label} onClick={()=>{}} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"12px 0", background:"transparent", border:"none", borderBottom:"1px solid #F2F2F7", cursor:"pointer", fontFamily:"inherit", textAlign:"left" }}>
              <span style={{ fontSize:20 }}>{r.emoji}</span><span style={{ fontSize:14, fontWeight:500, color:"#000", flex:1 }}>{r.label}</span><ChevronRight style={{ width:16, height:16, color:"#D1D1D6" }}/>
            </button>
          ))}
        </div>
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Báo cáo cũ</div>
        {past.map(p=>(
          <div key={p.title} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", background:"#FFF", borderRadius:14, marginBottom:8, boxShadow:"0 1px 5px rgba(0,0,0,0.04)" }}>
            <div style={{ width:40, height:40, borderRadius:12, background:"#EBF5FF", display:"flex", alignItems:"center", justifyContent:"center" }}><FileText style={{ width:20, height:20, color:"#007AFF" }}/></div>
            <div style={{ flex:1 }}><div style={{ fontSize:13, fontWeight:600, color:"#000" }}>{p.title}</div><div style={{ fontSize:11, color:"#8E8E93" }}>Điểm TB: {p.score}/100 · {p.size}</div></div>
            <button onClick={()=>{}} style={{ width:32, height:32, borderRadius:16, background:"#F2F2F7", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}><Download style={{ width:14, height:14, color:"#007AFF" }}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ParentSettingsScreen({
  navigate,
  theme,
  setTheme,
  lang,
  setLang,
  isOffline,
  setIsOffline,
  isFaceIdEnabled,
  setIsFaceIdEnabled,
  profiles,
  updateProfile
}: {
  navigate: (s: ParentScreen) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  lang: Language;
  setLang: (l: Language) => void;
  isOffline: boolean;
  setIsOffline: (o: boolean) => void;
  isFaceIdEnabled: boolean;
  setIsFaceIdEnabled: (e: boolean) => void;
  profiles: Record<Role, UserProfile>;
  updateProfile: (role: Role, updated: Partial<UserProfile>) => void;
}) {
  const [notifs, setNotifs] = useState({ location:true, screenTime:true, sos:true, rewards:true, weekly:true });
  const [editingName, setEditingName] = useState(false);
  const [nameVal, setNameVal] = useState(profiles.parent.name);
  const [editingEmail, setEditingEmail] = useState(false);
  const [emailVal, setEmailVal] = useState(profiles.parent.email);
  const [editingPhone, setEditingPhone] = useState(false);
  const [phoneVal, setPhoneVal] = useState(profiles.parent.phone);

  const saveName = () => { updateProfile("parent", { name: nameVal }); setEditingName(false); };
  const saveEmail = () => { updateProfile("parent", { email: emailVal }); setEditingEmail(false); };
  const savePhone = () => { updateProfile("parent", { phone: phoneVal }); setEditingPhone(false); };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#636366 0%,#1C1C1E 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("parent-profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.1)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Cài đặt ⚙️</div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Account */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:12 }}>Tài khoản</div>
          
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingBottom:12, marginBottom:12, borderBottom:"1px solid #F2F2F7" }}>
            <span style={{ fontSize:14, color:"#6C6C70" }}>Họ và tên</span>
            {editingName ? (
              <div style={{ display: "flex", gap: 6 }}>
                <input value={nameVal} onChange={e=>setNameVal(e.target.value)} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid #E5E5EA", fontSize: 13, color: "#000" }}/>
                <button onClick={saveName} style={{ background: "#34C759", border: "none", color: "#FFF", borderRadius: 6, padding: "4px 8px", fontSize: 12, cursor: "pointer" }}>Lưu</button>
              </div>
            ) : (
              <div onClick={()=>setEditingName(true)} style={{ display:"flex", alignItems:"center", gap:6, cursor: "pointer" }}>
                <span style={{ fontSize:14, fontWeight:500, color:"#000" }}>{profiles.parent.name}</span>
                <ChevronRight style={{ width:14, height:14, color:"#D1D1D6" }}/>
              </div>
            )}
          </div>

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingBottom:12, marginBottom:12, borderBottom:"1px solid #F2F2F7" }}>
            <span style={{ fontSize:14, color:"#6C6C70" }}>Email</span>
            {editingEmail ? (
              <div style={{ display: "flex", gap: 6 }}>
                <input value={emailVal} onChange={e=>setEmailVal(e.target.value)} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid #E5E5EA", fontSize: 13, color: "#000" }}/>
                <button onClick={saveEmail} style={{ background: "#34C759", border: "none", color: "#FFF", borderRadius: 6, padding: "4px 8px", fontSize: 12, cursor: "pointer" }}>Lưu</button>
              </div>
            ) : (
              <div onClick={()=>setEditingEmail(true)} style={{ display:"flex", alignItems:"center", gap:6, cursor: "pointer" }}>
                <span style={{ fontSize:14, fontWeight:500, color:"#000" }}>{profiles.parent.email}</span>
                <ChevronRight style={{ width:14, height:14, color:"#D1D1D6" }}/>
              </div>
            )}
          </div>

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingBottom:12, marginBottom:12, borderBottom:"1px solid #F2F2F7" }}>
            <span style={{ fontSize:14, color:"#6C6C70" }}>Số điện thoại</span>
            {editingPhone ? (
              <div style={{ display: "flex", gap: 6 }}>
                <input value={phoneVal} onChange={e=>setPhoneVal(e.target.value)} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid #E5E5EA", fontSize: 13, color: "#000" }}/>
                <button onClick={savePhone} style={{ background: "#34C759", border: "none", color: "#FFF", borderRadius: 6, padding: "4px 8px", fontSize: 12, cursor: "pointer" }}>Lưu</button>
              </div>
            ) : (
              <div onClick={()=>setEditingPhone(true)} style={{ display:"flex", alignItems:"center", gap:6, cursor: "pointer" }}>
                <span style={{ fontSize:14, fontWeight:500, color:"#000" }}>{profiles.parent.phone}</span>
                <ChevronRight style={{ width:14, height:14, color:"#D1D1D6" }}/>
              </div>
            )}
          </div>
        </div>

        {/* System */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:12 }}>Hệ thống</div>
          
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
            <span style={{ fontSize:14, color:"#000" }}>Chế độ tối (Dark Mode)</span>
            <button onClick={()=>setTheme(theme === "light" ? "dark" : "light")} style={{ width:50, height:28, borderRadius:14, background:theme === "dark"?"#34C759":"#E5E5EA", border:"none", cursor:"pointer", position:"relative", transition:"background 0.25s" }}>
              <div style={{ position:"absolute", top:3, left:theme === "dark"?24:3, width:22, height:22, borderRadius:11, background:"#FFF", transition:"left 0.25s", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }}/>
            </button>
          </div>

          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
            <span style={{ fontSize:14, color:"#000" }}>Ngôn ngữ</span>
            <div style={{ display: "flex", gap:4 }}>
              <button onClick={()=>setLang("vi")} style={{ padding:"4px 8px", borderRadius:6, border:lang==="vi"?"1px solid #007AFF":"1px solid #E5E5EA", background:lang==="vi"?"rgba(0,122,255,0.1)":"#FFF", color:lang==="vi"?"#007AFF":"#6C6C70", fontSize:12, fontWeight:600, cursor:"pointer" }}>VI</button>
              <button onClick={()=>setLang("en")} style={{ padding:"4px 8px", borderRadius:6, border:lang==="en"?"1px solid #007AFF":"1px solid #E5E5EA", background:lang==="en"?"rgba(0,122,255,0.1)":"#FFF", color:lang==="en"?"#007AFF":"#6C6C70", fontSize:12, fontWeight:600, cursor:"pointer" }}>EN</button>
            </div>
          </div>

          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
            <span style={{ fontSize:14, color:"#000" }}>Chế độ ngoại tuyến</span>
            <button onClick={()=>setIsOffline(!isOffline)} style={{ width:50, height:28, borderRadius:14, background:isOffline?"#34C759":"#E5E5EA", border:"none", cursor:"pointer", position:"relative", transition:"background 0.25s" }}>
              <div style={{ position:"absolute", top:3, left:isOffline?24:3, width:22, height:22, borderRadius:11, background:"#FFF", transition:"left 0.25s", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }}/>
            </button>
          </div>

          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <span style={{ fontSize:14, color:"#000" }}>Xác thực Face ID</span>
            <button onClick={()=>setIsFaceIdEnabled(!isFaceIdEnabled)} style={{ width:50, height:28, borderRadius:14, background:isFaceIdEnabled?"#34C759":"#E5E5EA", border:"none", cursor:"pointer", position:"relative", transition:"background 0.25s" }}>
              <div style={{ position:"absolute", top:3, left:isFaceIdEnabled?24:3, width:22, height:22, borderRadius:11, background:"#FFF", transition:"left 0.25s", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }}/>
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div style={{ background:"#FFF", borderRadius:18, padding:"18px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:12 }}>Thông báo đẩy</div>
          {[
            { key:"location" as const,    label:"Cảnh báo vị trí" },
            { key:"screenTime" as const,  label:"Giới hạn màn hình" },
            { key:"sos" as const,         label:"Tín hiệu SOS" },
            { key:"rewards" as const,     label:"Yêu cầu phần thưởng" },
            { key:"weekly" as const,      label:"Báo cáo tuần" },
          ].map(n=>(
            <div key={n.key} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
              <span style={{ fontSize:14, color:"#000" }}>{n.label}</span>
              <button onClick={()=>setNotifs(p=>({...p,[n.key]:!p[n.key]}))} style={{ width:50, height:28, borderRadius:14, background:notifs[n.key]?"#34C759":"#E5E5EA", border:"none", cursor:"pointer", position:"relative", transition:"background 0.25s" }}>
                <div style={{ position:"absolute", top:3, left:notifs[n.key]?24:3, width:22, height:22, borderRadius:11, background:"#FFF", transition:"left 0.25s", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }}/>
              </button>
            </div>
          ))}
        </div>

        {/* Subscription */}
        <div style={{ background:"linear-gradient(135deg,#FF9500,#FF6B00)", borderRadius:18, padding:"18px", marginBottom:14 }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#FFF", marginBottom:4 }}>⭐ T-GUARD Premium</div>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.85)", marginBottom:12 }}>Đang sử dụng · Gia hạn: 15/07/2026</div>
          <div style={{ display:"flex", gap:8 }}>
            {["Quản lý đăng ký","Nâng cấp gói"].map(b=>(
              <button key={b} onClick={()=>{}} style={{ flex:1, height:36, borderRadius:10, background:"rgba(255,255,255,0.2)", border:"1.5px solid rgba(255,255,255,0.4)", cursor:"pointer", color:"#FFF", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>{b}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmergencyControlsScreen({ navigate }: { navigate:(s:ParentScreen)=>void }) {
  const [locked, setLocked] = useState(false);
  const [broadcasting, setBroadcast] = useState(false);
  return (
    <div style={{ background:"#000", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#8B0000 0%,#FF3B30 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("parent-profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <AlertTriangle style={{ width:28, height:28, color:"#FFF" }}/>
          <div>
            <div style={{ fontSize:22, fontWeight:800, color:"#FFF" }}>Điều khiển khẩn cấp</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)" }}>Chỉ sử dụng khi thật sự cần thiết</div>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Device lock */}
        <div style={{ background:"#1C1C1E", borderRadius:20, padding:"20px", marginBottom:12, border:`2px solid ${locked?"#FF3B30":"#3A3A3C"}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
            <div style={{ width:44, height:44, borderRadius:14, background:locked?"rgba(255,59,48,0.2)":"rgba(255,255,255,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              {locked?<LockIcon style={{ width:22, height:22, color:"#FF3B30" }}/>:<Unlock style={{ width:22, height:22, color:"#8E8E93" }}/>}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15, fontWeight:700, color:"#FFF" }}>{locked?"Thiết bị đã bị khóa":"Khóa thiết bị từ xa"}</div>
              <div style={{ fontSize:12, color:"#98989D" }}>{locked?"Minh Khoa không thể sử dụng iPad":"Khóa màn hình ngay lập tức"}</div>
            </div>
          </div>
          <button onClick={()=>setLocked(l=>!l)} style={{ width:"100%", height:48, borderRadius:14, background:locked?"rgba(52,199,89,0.2)":"rgba(255,59,48,0.85)", border:`1.5px solid ${locked?"#34C759":"#FF3B30"}`, cursor:"pointer", color:locked?"#34C759":"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            {locked?<><Unlock style={{ width:18, height:18 }}/> Mở khóa thiết bị</>:<><LockIcon style={{ width:18, height:18 }}/> Khóa ngay</>}
          </button>
        </div>

        {/* Emergency broadcast */}
        <div style={{ background:"#1C1C1E", borderRadius:20, padding:"20px", marginBottom:12 }}>
          <div style={{ fontSize:15, fontWeight:700, color:"#FFF", marginBottom:4 }}>📢 Phát thông báo khẩn cấp</div>
          <div style={{ fontSize:12, color:"#98989D", marginBottom:14 }}>Gửi thông báo đến tất cả người giám hộ trong mạng lưới</div>
          <button onClick={()=>setBroadcast(b=>!b)} style={{ width:"100%", height:48, borderRadius:14, background:broadcasting?"rgba(255,149,0,0.2)":"rgba(255,149,0,0.85)", border:`1.5px solid ${broadcasting?"#FF9500":"transparent"}`, cursor:"pointer", color:"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            <Radio style={{ width:18, height:18 }}/>{broadcasting?"Đang phát sóng...":"Phát cảnh báo khẩn"}
          </button>
        </div>

        {/* Emergency services */}
        <div style={{ background:"#1C1C1E", borderRadius:20, padding:"20px", marginBottom:12 }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#636366", letterSpacing:0.5, textTransform:"uppercase", marginBottom:12 }}>Dịch vụ khẩn cấp</div>
          {[{label:"Cảnh sát 113",emoji:"👮",color:"#007AFF"},{label:"Cứu hỏa 114",emoji:"🚒",color:"#FF3B30"},{label:"Cấp cứu 115",emoji:"🚑",color:"#34C759"}].map(s=>(
            <button key={s.label} onClick={()=>{}} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"14px", background:`${s.color}15`, borderRadius:14, border:`1.5px solid ${s.color}30`, cursor:"pointer", marginBottom:8, fontFamily:"inherit" }}>
              <span style={{ fontSize:22 }}>{s.emoji}</span>
              <span style={{ fontSize:15, fontWeight:700, color:s.color, flex:1 }}>{s.label}</span>
              <PhoneCall style={{ width:18, height:18, color:s.color }}/>
            </button>
          ))}
        </div>

        {/* Share live location */}
        <button onClick={()=>{}} style={{ width:"100%", height:52, borderRadius:16, background:"rgba(52,199,89,0.15)", border:"2px solid rgba(52,199,89,0.3)", cursor:"pointer", color:"#34C759", fontSize:15, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
          <MapPin style={{ width:20, height:20 }}/> Chia sẻ vị trí trực tiếp với cơ quan
        </button>
      </div>
    </div>
  );
}

// ─── Parent Chat Screen ─────────────────────────────────────────────────────────
function ParentChatScreen({
  navigate,
  chats,
  sendMessage,
  profiles,
  lang,
  isOffline
}: {
  navigate: (s: ParentScreen) => void;
  chats: ChatMessage[];
  sendMessage: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles: Record<Role, UserProfile>;
  lang: Language;
  isOffline: boolean;
}) {
  const [activeThread, setActiveThread] = useState<"parent-child" | "parent-nanny" | "parent-teacher" | "parent-psych">("parent-child");
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const threads = [
    { id: "parent-child" as const, role: "child" as Role, label: lang === "vi" ? "Con yêu" : "Child", avatar: profiles.child.avatar, name: profiles.child.name },
    { id: "parent-nanny" as const, role: "nanny" as Role, label: lang === "vi" ? "Bảo mẫu" : "Nanny", avatar: profiles.nanny.avatar, name: profiles.nanny.name },
    { id: "parent-teacher" as const, role: "teacher" as Role, label: lang === "vi" ? "Giáo viên" : "Teacher", avatar: profiles.teacher.avatar, name: profiles.teacher.name },
    { id: "parent-psych" as const, role: "psychologist" as Role, label: lang === "vi" ? "Chuyên gia" : "Psychologist", avatar: profiles.psychologist.avatar, name: profiles.psychologist.name }
  ];

  const currentThreadMessages = chats.filter(m => m.threadId === activeThread);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(activeThread, inputText.trim(), "parent", profiles.parent.name);
    setInputText("");
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeThread, chats]);

  const activeContact = threads.find(t => t.id === activeThread)!;

  return (
    <div style={{ background: "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0A2540 0%, #007AFF 100%)", padding: "56px 20px 16px", flexShrink: 0 }}>
        <button onClick={() => navigate("parent-home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.15)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} /> Trang chủ
        </button>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#FFF" }}>
          {lang === "vi" ? "Hộp thư gia đình 💬" : "Family Inbox 💬"}
        </div>
      </div>

      {isOffline && (
        <div style={{ background: "#FF9500", color: "#FFF", fontSize: 12, padding: "8px 12px", textAlign: "center", fontWeight: 700, zIndex: 10 }}>
          {lang === "vi" ? "⚠️ Ngoại tuyến - Tin nhắn gửi đi sẽ gắn nhãn chờ kết nối" : "⚠️ Offline - Sent messages will be labeled pending"}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", background: "#FFF", borderBottom: "1px solid rgba(0,0,0,0.08)", padding: "10px 8px", gap: 6, overflowX: "auto", scrollbarWidth: "none", flexShrink: 0 }}>
        {threads.map(t => {
          const isSelected = activeThread === t.id;
          return (
            <button key={t.id} onClick={() => setActiveThread(t.id)} style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 14px",
              borderRadius: 20,
              border: isSelected ? "1.5px solid #007AFF" : "1.5px solid #E5E5EA",
              background: isSelected ? "rgba(0,122,255,0.1)" : "#F2F2F7",
              color: isSelected ? "#007AFF" : "#6C6C70",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
              whiteSpace: "nowrap"
            }}>
              <span style={{ fontSize: 18 }}>{t.avatar}</span>
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {currentThreadMessages.length === 0 ? (
          <div style={{ textAlign: "center", color: "#8E8E93", marginTop: 40, fontSize: 13 }}>
            {lang === "vi" ? "Chưa có tin nhắn nào. Bắt đầu cuộc trò chuyện!" : "No messages yet. Start the conversation!"}
          </div>
        ) : (
          currentThreadMessages.map((msg) => {
            const isMe = msg.senderRole === "parent";
            return (
              <div key={msg.id} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}>
                {!isMe && (
                  <div style={{ width: 28, height: 28, borderRadius: 14, background: "#E5E5EA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, marginRight: 8, alignSelf: "flex-end" }}>
                    {activeContact.avatar}
                  </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start", maxWidth: "70%" }}>
                  <div style={{
                    padding: "10px 14px",
                    borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    background: isMe ? "#007AFF" : "#FFF",
                    color: isMe ? "#FFF" : "#000",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                    fontSize: 14,
                    lineHeight: 1.45
                  }}>
                    {msg.text}
                  </div>
                  <span style={{ fontSize: 10, color: "#8E8E93", marginTop: 4 }}>
                    {msg.time}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "10px 14px 16px", background: "#FFF", borderTop: "1px solid rgba(0,0,0,0.08)", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            placeholder={lang === "vi" ? `Nhắn cho ${activeContact.name}...` : `Message ${activeContact.name}...`}
            style={{ flex: 1, background: "#F2F2F7", border: "none", outline: "none", borderRadius: 20, padding: "10px 14px", fontSize: 14, color: "#000", fontFamily: "inherit" }}
          />
          <button onClick={handleSend} disabled={!inputText.trim()} style={{ width: 40, height: 40, borderRadius: 20, background: inputText.trim() ? "#007AFF" : "#E5E5EA", border: "none", cursor: inputText.trim() ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}>
            <Send style={{ width: 17, height: 17, color: "#FFF" }} />
          </button>
        </div>
        {isOffline && (
          <div style={{ fontSize: 11, color: "#FF9500", marginTop: 4, fontWeight: 600, textAlign: "center" }}>
            {lang === "vi" ? "Tin nhắn sẽ hiển thị dưới dạng xếp hàng do không có mạng" : "Messages will be sent in queue due to no internet"}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Parent App ───────────────────────────────────────────────────────────────
export default function ParentApp({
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
  addNotification: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: Role | "all") => void;
  chats: ChatMessage[];
  sendMessage: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles: Record<Role, UserProfile>;
  updateProfile: (role: Role, updated: Partial<UserProfile>) => void;
  isFaceIdEnabled: boolean;
  setIsFaceIdEnabled: (e: boolean) => void;
  triggerFaceId: (callback: () => void) => void;
  onLogout: () => void;
}) {
  const [tab, setTab] = useState<ParentTab>("home");
  const [stack, setStack] = useState<ParentScreen[]>(["parent-home"]);

  const screen = stack[stack.length - 1];
  const navigate = (s: ParentScreen, t?: ParentTab) => {
    if (t) setTab(t);
    setStack(prev => [...prev, s]);
  };
  const handleTab = (t: ParentTab) => {
    setTab(t);
    const map: Record<ParentTab, ParentScreen> = { home:"parent-home", monitor:"monitor-hub", manage:"manage-hub", profile:"parent-profile" };
    setStack([map[t]]);
  };

  const renderScreen = () => {
    switch (screen) {
      case "parent-home":        return <ParentHomeScreen navigate={navigate} notifications={notifications} profiles={profiles}/>;
      case "monitor-hub":        return <MonitorHubScreen navigate={navigate}/>;
      case "device-monitoring":  return <DeviceMonitoringScreen navigate={navigate}/>;
      case "screen-time":        return <ScreenTimeScreen navigate={navigate}/>;
      case "app-control":        return <AppControlScreen navigate={navigate}/>;
      case "gps-tracking":       return <GPSTrackingScreen navigate={navigate}/>;
      case "parent-safe-zone":   return <ParentSafeZoneScreen navigate={navigate}/>;
      case "sos-monitoring":     return <SOSMonitoringScreen navigate={navigate}/>;
      case "manage-hub":         return <ManageHubScreen navigate={navigate}/>;
      case "reward-management":  return <RewardManagementScreen navigate={navigate}/>;
      case "family-score":       return <FamilyScoreScreen navigate={navigate}/>;
      case "weekly-report":      return <WeeklyReportScreen navigate={navigate}/>;
      case "ai-assistant":       return <AIAssistantScreen navigate={navigate} isOffline={isOffline} lang={lang}/>;
      case "notification-center":return <NotificationCenterScreen navigate={navigate} notifications={notifications} markNotificationRead={markNotificationRead} markAllNotificationsRead={markAllNotificationsRead} lang={lang}/>;
      case "parent-profile":     return <ParentProfileScreen navigate={navigate} profiles={profiles} onLogout={onLogout}/>;
      case "analytics":          return <AnalyticsScreen navigate={navigate}/>;
      case "reports":            return <ReportsScreen navigate={navigate}/>;
      case "parent-settings":    return (
        <ParentSettingsScreen
          navigate={navigate}
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          isOffline={isOffline}
          setIsOffline={setIsOffline}
          isFaceIdEnabled={isFaceIdEnabled}
          setIsFaceIdEnabled={setIsFaceIdEnabled}
          profiles={profiles}
          updateProfile={updateProfile}
        />
      );
      case "emergency-controls": return <EmergencyControlsScreen navigate={navigate}/>;
      case "parent-chat":        return <ParentChatScreen navigate={navigate} chats={chats} sendMessage={(t, m, r, n) => sendMessage(t, m + (isOffline ? " (Chờ kết nối ⏳)" : ""), r, n)} profiles={profiles} lang={lang} isOffline={isOffline}/>;
      default:                   return <ParentHomeScreen navigate={navigate} notifications={notifications} profiles={profiles}/>;
    }
  };

  const isAI = screen === "ai-assistant";

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", overflow:"hidden", background: theme === "dark" ? "#0A0F1E" : "#F2F2F7" }}>
      <motion.div key={screen} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.25, ease:[0.25,0.46,0.45,0.94] }} style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
        {renderScreen()}
      </motion.div>
      {!isAI && <ParentTabBar tab={tab} onTab={handleTab}/>}
      {!isAI && <HomeBar theme={theme}/>}
    </div>
  );
}

// ─── Admin Components ─────────────────────────────────────────────────────────
const ADMIN_C = "#FF6B6B"; // admin role color