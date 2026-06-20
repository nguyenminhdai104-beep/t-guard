import React from "react";
import { useState, useRef } from "react";
import { motion } from "motion/react";
import { BarChart, Bar, XAxis, YAxis, Tooltip as RChart, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import {
  ChevronLeft, ChevronRight, Check, X, Plus, Search,
  Settings, Users, Baby, BookOpen, Heart, Brain, Megaphone,
  ShieldCheck, ShieldAlert, AlertTriangle, CheckCircle,
  TrendingUp, TrendingDown, Download, FileText, Send,
  Globe, Ban, Trash2, UserX, Key, Pencil, Database, Server, Hash,
  Flag, LayoutGrid, Crown, Gem, Bell,
} from "lucide-react";
import type { Theme, AdminScreen, AdminTab, Role, Language, NotificationItem, ChatMessage, UserProfile } from "./shared";
import { ROLES, Btn, BackBtn, getTranslation } from "./shared";

// BackBtn is re-exported from shared – AdminApp uses its own AdminBackBtn variant below

const ADMIN_STATS = { totalUsers:12847, activeToday:3241, newWeek:156, pendingReports:24, securityAlerts:3, contentFlags:8, serverLoad:42, uptime:99.98 };

const USER_GROWTH = [
  {day:"T2",users:42},{day:"T3",users:38},{day:"T4",users:65},
  {day:"T5",users:51},{day:"T6",users:48},{day:"T7",users:72},{day:"CN",users:29},
];

const ROLE_DIST = [
  {name:"Phụ huynh",value:5840,color:"#007AFF"},
  {name:"Trẻ em",   value:4620,color:"#34C759"},
  {name:"Giáo viên",value:1240,color:"#AF52DE"},
  {name:"Bảo mẫu",  value:640, color:"#FF9500"},
  {name:"Tâm lý",   value:320, color:"#5AC8FA"},
  {name:"QC",        value:187, color:"#FF2D55"},
];

const USERS_LIST: Array<{id:string;name:string;email:string;role:Role;status:"active"|"suspended"|"pending";joined:string;country:string}> = [
  {id:"u1",name:"Nguyễn Thị Lan",    email:"lan@email.com",     role:"parent",       status:"active",    joined:"01/06/2026",country:"VN"},
  {id:"u2",name:"Nguyễn Minh Khoa",  email:"khoa@email.com",    role:"child",        status:"active",    joined:"01/06/2026",country:"VN"},
  {id:"u3",name:"Trần Minh Đức",     email:"duc@teacher.edu.vn",role:"teacher",      status:"active",    joined:"15/05/2026",country:"VN"},
  {id:"u4",name:"Lê Thị Hoa",        email:"hoa@email.com",     role:"nanny",        status:"suspended", joined:"10/04/2026",country:"VN"},
  {id:"u5",name:"Nguyễn Văn Nam",    email:"nam@psych.com",     role:"psychologist", status:"active",    joined:"20/03/2026",country:"VN"},
  {id:"u6",name:"FMCG Corp",         email:"ads@fmcg.com",      role:"ad-partner",   status:"pending",   joined:"16/06/2026",country:"VN"},
  {id:"u7",name:"Pham Thi Mai",      email:"mai@email.com",     role:"parent",       status:"active",    joined:"05/06/2026",country:"VN"},
  {id:"u8",name:"Hoang Van Binh",    email:"binh@teacher.com",  role:"teacher",      status:"active",    joined:"12/05/2026",country:"VN"},
];

const FLAGGED_CONTENT = [
  {id:"f1",type:"tin nhắn",content:"Nội dung có ngôn ngữ không phù hợp với trẻ em...",user:"user_4821",reason:"Ngôn ngữ không phù hợp",time:"14:32",sev:"high"  },
  {id:"f2",type:"liên kết",content:"http://malware-site.ru/payload",                   user:"user_0293",reason:"Website độc hại",         time:"13:15",sev:"critical"},
  {id:"f3",type:"hình ảnh",content:"Ảnh bị phát hiện bởi AI Vision",                  user:"ai-detect",reason:"Nội dung người lớn",       time:"11:02",sev:"medium" },
  {id:"f4",type:"từ khóa", content:"Từ ngữ bạo lực trong cuộc trò chuyện",            user:"user_1847",reason:"Từ khóa nguy hiểm",        time:"09:44",sev:"high"  },
];

const WEBSITES_BLOCKED_DATA = [
  {id:"w1",domain:"gambling-site.com",      cat:"Cờ bạc",    by:"admin", date:"05/06",active:true },
  {id:"w2",domain:"violence-content.net",   cat:"Bạo lực",   by:"AI",    date:"03/06",active:true },
  {id:"w3",domain:"adult-content.com",      cat:"Người lớn", by:"admin", date:"01/06",active:true },
  {id:"w4",domain:"phishing-attempt.xyz",   cat:"Lừa đảo",   by:"AI",    date:"15/05",active:true },
  {id:"w5",domain:"fake-news-portal.info",  cat:"Tin giả",   by:"admin", date:"10/05",active:false},
];

const KEYWORDS_DATA = [
  {id:"k1",word:"cờ bạc",   cat:"Cờ bạc",    lang:"VI",risk:"high",    count:42, active:true },
  {id:"k2",word:"ma túy",   cat:"Chất cấm",  lang:"VI",risk:"critical", count:7,  active:true },
  {id:"k3",word:"bạo lực",  cat:"Bạo lực",   lang:"VI",risk:"high",    count:31, active:true },
  {id:"k4",word:"gambling",  cat:"Cờ bạc",    lang:"EN",risk:"high",    count:18, active:true },
  {id:"k5",word:"drugs",     cat:"Chất cấm",  lang:"EN",risk:"critical", count:5,  active:true },
  {id:"k6",word:"violence",  cat:"Bạo lực",   lang:"EN",risk:"medium",  count:24, active:false},
];

const SECURITY_EVENTS = [
  {day:"T2",events:12,blocked:9 },{day:"T3",events:8, blocked:7 },
  {day:"T4",events:24,blocked:22},{day:"T5",events:6, blocked:6 },
  {day:"T6",events:15,blocked:13},{day:"T7",events:4, blocked:4 },
  {day:"CN",events:9, blocked:8 },
];

const AI_RISKS_DATA = [
  {id:"r1",title:"Đăng nhập đáng ngờ",     desc:"3 tài khoản đăng nhập từ nhiều địa điểm khác nhau trong 1 giờ",     level:"medium",  time:"15 phút trước",users:3, autoBlocked:false},
  {id:"r2",title:"Truy cập nội dung cấm",  desc:"12 lần thử truy cập website cờ bạc từ 5 thiết bị khác nhau",        level:"high",    time:"1 giờ trước",  users:5, autoBlocked:true },
  {id:"r3",title:"Từ khóa cực kỳ nguy hiểm",desc:"Phát hiện từ khóa cấp CRITICAL trong luồng tin nhắn của trẻ",      level:"critical",time:"2 giờ trước",  users:1, autoBlocked:true },
];

const FEEDBACKS_DATA = [
  {id:"fb1",user:"Nguyễn Thị Lan",type:"bug",     title:"Không nhận được OTP",          desc:"Tôi không nhận được mã OTP khi đăng ký lần đầu",           time:"Hôm nay 13:20",status:"new",       priority:"high"  },
  {id:"fb2",user:"Trần Minh Đức", type:"feature",  title:"Thêm chế độ tối cho phụ huynh",desc:"Giao diện tối sẽ dễ nhìn hơn vào buổi tối",               time:"Hôm nay 11:05",status:"in-progress",priority:"medium"},
  {id:"fb3",user:"Lê Văn Hải",    type:"complaint",title:"Ứng dụng chạy chậm",           desc:"Ứng dụng phản hồi rất chậm khi tải danh sách ứng dụng",   time:"Hôm qua 18:45",status:"resolved",  priority:"low"  },
  {id:"fb4",user:"Phạm Thị Mai",  type:"praise",   title:"Rất hài lòng với tính năng GPS",desc:"Theo dõi vị trí của con rất chính xác và nhanh",          time:"Hôm qua 14:22",status:"resolved",  priority:"low"  },
];

const SEC_EVENT_CATS = [
  {cat:"Truy cập cấm",count:42,color:"#FF3B30"},
  {cat:"Từ khóa nguy hiểm",count:28,color:"#FF9500"},
  {cat:"Đăng nhập bất thường",count:15,color:"#AF52DE"},
  {cat:"Tấn công DDoS",count:3,color:"#FF2D55"},
];

const ADMIN_REPORTS_DATA = [
  {title:"Báo cáo tuần 24",      type:"weekly",   date:"16/06/2026",size:"2.4 MB",score:94},
  {title:"Báo cáo bảo mật T6",   type:"security", date:"01/06/2026",size:"1.8 MB",score:87},
  {title:"Báo cáo sử dụng T5",   type:"usage",    date:"01/05/2026",size:"3.1 MB",score:91},
  {title:"Báo cáo tăng trưởng",  type:"growth",   date:"01/04/2026",size:"2.2 MB",score:89},
];

const PERMISSIONS_MATRIX: Record<string,Record<string,boolean>> = {
  "admin":        {read:true, write:true,  delete:true,  manage:true,  system:true },
  "parent":       {read:true, write:true,  delete:false, manage:false, system:false},
  "child":        {read:true, write:false, delete:false, manage:false, system:false},
  "teacher":      {read:true, write:true,  delete:false, manage:false, system:false},
  "nanny":        {read:true, write:false, delete:false, manage:false, system:false},
  "psychologist": {read:true, write:true,  delete:false, manage:false, system:false},
  "ad-partner":   {read:true, write:true,  delete:false, manage:false, system:false},
};

const NOTIF_TEMPLATES = [
  "Cập nhật hệ thống phiên bản 2.1.1 sẽ được triển khai lúc 02:00 ngày 20/06/2026",
  "Bảo trì định kỳ sẽ diễn ra vào 01:00 – 03:00 ngày 18/06/2026",
  "Tính năng mới: Theo dõi sức khỏe mắt được cải thiện",
];

const ADMIN_C = "#FF6B6B"; // admin role color

function AdminTabBar({ tab, onTab }: { tab:AdminTab; onTab:(t:AdminTab)=>void }) {
  const tabs: {id:AdminTab; Icon:React.ElementType; label:string}[] = [
    {id:"dashboard", Icon:LayoutGrid,  label:"Dashboard"},
    {id:"users",     Icon:Users,       label:"Người dùng"},
    {id:"security",  Icon:ShieldAlert, label:"Bảo mật"},
    {id:"system",    Icon:Settings,    label:"Hệ thống"},
    {id:"profile",   Icon:Crown,       label:"Hồ sơ"},
  ];
  return (
    <div style={{ display:"flex", background:"#0A0F1E", borderTop:"1px solid rgba(255,255,255,0.08)", padding:"8px 0 0", flexShrink:0 }}>
      {tabs.map(t=>{
        const active = tab===t.id;
        return (
          <button key={t.id} onClick={()=>onTab(t.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, background:"none", border:"none", cursor:"pointer", padding:"4px 0 12px", fontFamily:"inherit" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.9)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:42, height:28, borderRadius:14, background:active?"rgba(255,107,107,0.15)":"transparent", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" }}>
              <t.Icon style={{ width:20, height:20, color:active?ADMIN_C:"#636366" }}/>
            </div>
            <span style={{ fontSize:10, fontWeight:active?700:400, color:active?ADMIN_C:"#636366" }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function StatusPill({ status }: { status:"active"|"suspended"|"pending" }) {
  const cfg = {active:{bg:"rgba(52,199,89,0.15)",color:"#34C759",label:"Hoạt động"},suspended:{bg:"rgba(255,59,48,0.15)",color:"#FF3B30",label:"Tạm khóa"},pending:{bg:"rgba(255,149,0,0.15)",color:"#FF9500",label:"Chờ duyệt"}};
  const c = cfg[status];
  return <span style={{ fontSize:10, fontWeight:700, color:c.color, background:c.bg, padding:"3px 8px", borderRadius:8 }}>{c.label}</span>;
}

function RiskPill({ level }: { level:string }) {
  const cfg: Record<string,{bg:string;color:string}> = {critical:{bg:"rgba(255,59,48,0.15)",color:"#FF3B30"},high:{bg:"rgba(255,107,107,0.15)",color:"#FF6B6B"},medium:{bg:"rgba(255,149,0,0.15)",color:"#FF9500"},low:{bg:"rgba(52,199,89,0.15)",color:"#34C759"}};
  const c = cfg[level]||cfg.low;
  return <span style={{ fontSize:10, fontWeight:700, color:c.color, background:c.bg, padding:"3px 8px", borderRadius:8, textTransform:"capitalize" }}>{level}</span>;
}

function AdminBackBtn({ label, onBack }: { label:string; onBack:()=>void }) {
  return (
    <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.1)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
      <ChevronLeft style={{ width:15, height:15 }}/> {label}
    </button>
  );
}

// ─── Admin Screens ─────────────────────────────────────────────────────────────

function AdminHomeScreen({
  navigate,
  theme,
  lang,
  isOffline,
  notifications
}: {
  navigate: (s: AdminScreen, t?: AdminTab) => void;
  theme: Theme;
  lang: Language;
  isOffline?: boolean;
  notifications: NotificationItem[];
}) {
  const s = ADMIN_STATS;
  const unreadCount = notifications.filter(n => !n.read && (n.role === "admin" || n.role === "all")).length;
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      {/* Offline banner */}
      {isOffline && (
        <div style={{ background: "linear-gradient(90deg, #FFE082, #FFB300)", color: "#5D4037", padding: "8px 16px", display: "flex", alignItems: "center", gap:8, fontSize: 13, fontWeight: 700, justifyContent: "center", zIndex: 99 }}>
          <Wifi style={{ width: 16, height: 16 }} />
          <span>{lang === "vi" ? "Chế độ ngoại tuyến đang kích hoạt" : "Offline mode active"}</span>
        </div>
      )}

      {/* Header */}
      <div style={{ background:"linear-gradient(145deg,#0A2540 0%,#1A1A3E 60%,#0D1B2A 100%)", padding:"54px 18px 20px", borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
          <div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:3 }}>T-GUARD ADMIN</div>
            <div style={{ fontSize:22, fontWeight:800, color:"#FFF" }}>System Dashboard</div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            {/* Bell Notification Icon */}
            <button onClick={() => navigate("admin-notifications")} style={{ position:"relative", width:40, height:40, borderRadius:20, background:"rgba(255,255,255,0.08)", border:"none", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"#FFF" }}>
              <Bell style={{ width:20, height:20 }} />
              {unreadCount > 0 && (
                <div style={{ position:"absolute", top:2, right:2, minWidth:16, height:16, borderRadius:8, background:"#FF3B30", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, padding:"0 4px" }}>
                  {unreadCount}
                </div>
              )}
            </button>
            <div style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 12px", borderRadius:12, background:"rgba(52,199,89,0.15)", border:"1px solid rgba(52,199,89,0.3)" }}>
              <div style={{ width:6, height:6, borderRadius:3, background:"#34C759" }}/>
              <span style={{ fontSize:11, fontWeight:700, color:"#34C759" }}>ALL SYSTEMS GO</span>
            </div>
          </div>
        </div>
        {/* System health strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
          {[{Icon:Server,label:"Server",val:`${s.serverLoad}%`,color:s.serverLoad>80?"#FF3B30":"#34C759"},{Icon:Database,label:"Uptime",val:`${s.uptime}%`,color:"#34C759"},{Icon:Users,label:"Online",val:s.activeToday.toLocaleString(),color:"#5AC8FA"}].map(m=>(
            <div key={m.label} style={{ background:"rgba(255,255,255,0.05)", borderRadius:12, padding:"10px 12px", display:"flex", alignItems:"center", gap:8 }}>
              <m.Icon style={{ width:16, height:16, color:m.color }}/>
              <div>
                <div style={{ fontSize:14, fontWeight:700, color:m.color }}>{m.val}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.5)" }}>{m.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* KPI cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginBottom:16 }}>
          {[
            {label:"Tổng người dùng", val:s.totalUsers.toLocaleString(), change:"+156", up:true,  color:"#007AFF", icon:"👥"},
            {label:"Hoạt động hôm nay",val:s.activeToday.toLocaleString(),change:"+8%",  up:true,  color:"#34C759", icon:"🟢"},
            {label:"Cảnh báo bảo mật",  val:s.securityAlerts.toString(),  change:"–1",   up:true,  color:s.securityAlerts>0?"#FF9500":"#34C759", icon:"🛡️"},
            {label:"Nội dung cần duyệt",val:s.contentFlags.toString(),    change:"+3",   up:false, color:s.contentFlags>5?"#FF3B30":"#FF9500", icon:"🚩"},
          ].map(k=>(
            <div key={k.label} style={{ background:"#131825", borderRadius:16, padding:"14px", border:"1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", marginBottom:6 }}>{k.label}</div>
                  <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>{k.val}</div>
                </div>
                <div style={{ fontSize:22 }}>{k.icon}</div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:8 }}>
                {k.up?<TrendingUp style={{ width:12, height:12, color:"#34C759" }}/>:<TrendingDown style={{ width:12, height:12, color:"#FF3B30" }}/>}
                <span style={{ fontSize:11, color:k.up?"#34C759":"#FF3B30", fontWeight:600 }}>{k.change} hôm nay</span>
              </div>
            </div>
          ))}
        </div>

        {/* User growth chart */}
        <div style={{ background:"#131825", borderRadius:18, padding:"16px", marginBottom:12, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <div style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>Người dùng mới / ngày</div>
            <div style={{ fontSize:11, color:ADMIN_C, fontWeight:600 }}>7 ngày qua</div>
          </div>
          <ResponsiveContainer width="100%" height={100}>
            <BarChart data={USER_GROWTH} margin={{ top:4, right:4, left:-30, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"#636366" }}/>
              <RChart contentStyle={{ background:"#1C2333", border:"none", borderRadius:10, fontSize:12, color:"#FFF" }} cursor={{ fill:"rgba(255,255,255,0.05)" }}/>
              <Bar dataKey="users" radius={[5,5,0,0]} fill={ADMIN_C} fillOpacity={0.85}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Role distribution */}
        <div style={{ background:"#131825", borderRadius:18, padding:"16px", marginBottom:12, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:14 }}>Phân bổ vai trò</div>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <PieChart width={120} height={120}>
              <Pie data={ROLE_DIST} cx={60} cy={60} innerRadius={35} outerRadius={55} dataKey="value" paddingAngle={2} startAngle={90} endAngle={-270}>
                {ROLE_DIST.map((_,i)=><Cell key={i} fill={ROLE_DIST[i].color}/>)}
              </Pie>
            </PieChart>
            <div style={{ flex:1, display:"flex", flexDirection:"column", gap:5 }}>
              {ROLE_DIST.map(r=>(
                <div key={r.name} style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:r.color, flexShrink:0 }}/>
                  <span style={{ fontSize:11, color:"rgba(255,255,255,0.75)", flex:1 }}>{r.name}</span>
                  <span style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.6)" }}>{r.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent security alerts */}
        <div style={{ background:"#131825", borderRadius:18, padding:"16px", border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
            <div style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>Cảnh báo gần đây</div>
            <button onClick={()=>navigate("security-analytics","security")} style={{ background:"none", border:"none", cursor:"pointer", color:ADMIN_C, fontSize:12, fontWeight:600, fontFamily:"inherit" }}>Xem tất cả</button>
          </div>
          {AI_RISKS_DATA.map(r=>(
            <div key={r.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ width:8, height:8, borderRadius:4, background:r.level==="critical"?"#FF3B30":r.level==="high"?ADMIN_C:"#FF9500", flexShrink:0 }}/>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, fontWeight:600, color:"#FFF" }}>{r.title}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>{r.time}</div>
              </div>
              <RiskPill level={r.level}/>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginTop:12 }}>
          {[
            {label:"Người dùng",emoji:"👥",screen:"user-management" as AdminScreen,tab:"users" as AdminTab},
            {label:"Kiểm duyệt",emoji:"🚩",screen:"content-moderation" as AdminScreen,tab:"security" as AdminTab},
            {label:"Admin Chat",  emoji:"💬",screen:"admin-chat" as AdminScreen,tab:"system" as AdminTab},
            {label:"Trợ lý AI",  emoji:"🤖",screen:"ai-system-admin" as AdminScreen,tab:"system" as AdminTab},
          ].map(a=>(
            <button key={a.label} onClick={()=>navigate(a.screen,a.tab)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, padding:"12px 6px", background:"#131825", borderRadius:14, border:"1px solid rgba(255,255,255,0.07)", cursor:"pointer", fontFamily:"inherit", transition:"transform 0.12s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.93)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <span style={{ fontSize:22 }}>{a.emoji}</span>
              <span style={{ fontSize:9, fontWeight:600, color:"rgba(255,255,255,0.6)", textAlign:"center" }}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function UserManagementScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const [users, setUsers] = useState(USERS_LIST);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selected, setSelected] = useState<string[]>([]);

  const suspend = (id:string) => setUsers(p=>p.map(u=>u.id===id?{...u,status:u.status==="suspended"?"active":"suspended" as "active"|"suspended"}:u));
  const remove  = (id:string) => setUsers(p=>p.filter(u=>u.id!==id));
  const toggleSel = (id:string) => setSelected(p=>p.includes(id)?p.filter(i=>i!==id):[...p,id]);

  const filtered = users.filter(u=>(roleFilter==="all"||u.role===roleFilter)&&(!search||u.name.toLowerCase().includes(search.toLowerCase())||u.email.toLowerCase().includes(search.toLowerCase())));
  const rolesBtn = ["all","parent","child","teacher","nanny","psychologist","ad-partner"];

  return (
    <div style={{ background:"#0A0F1E", flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px", flexShrink:0 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
          <div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", letterSpacing:1.2, textTransform:"uppercase" }}>Quản lý</div>
            <div style={{ fontSize:22, fontWeight:800, color:"#FFF" }}>Người dùng</div>
          </div>
          <button onClick={()=>{}} style={{ height:36, paddingLeft:14, paddingRight:14, borderRadius:18, background:ADMIN_C, border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", gap:6 }}>
            <Plus style={{ width:15, height:15 }}/> Thêm
          </button>
        </div>
        {/* Search */}
        <div style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.07)", borderRadius:12, padding:"0 12px", height:40, marginBottom:10 }}>
          <Search style={{ width:15, height:15, color:"rgba(255,255,255,0.4)" }}/>
          <input placeholder="Tìm tên, email..." value={search} onChange={e=>setSearch(e.target.value)} style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"#FFF", fontSize:14, fontFamily:"inherit" }}/>
        </div>
        {/* Role filter */}
        <div style={{ display:"flex", gap:6, overflowX:"auto", scrollbarWidth:"none" }}>
          {rolesBtn.map(r=>{
            const label = r==="all"?"Tất cả":ROLES.find(x=>x.id===r)?.label||r;
            return <button key={r} onClick={()=>setRoleFilter(r)} style={{ padding:"4px 10px", borderRadius:12, background:roleFilter===r?ADMIN_C:"rgba(255,255,255,0.07)", border:"none", cursor:"pointer", fontSize:10, fontWeight:700, color:roleFilter===r?"#FFF":"rgba(255,255,255,0.5)", whiteSpace:"nowrap", fontFamily:"inherit", flexShrink:0 }}>{label}</button>;
          })}
        </div>
      </div>

      {selected.length>0&&(
        <div style={{ background:"rgba(255,107,107,0.15)", borderBottom:"1px solid rgba(255,107,107,0.3)", padding:"8px 16px", display:"flex", alignItems:"center", gap:12, flexShrink:0 }}>
          <span style={{ fontSize:12, color:ADMIN_C, fontWeight:600 }}>{selected.length} đã chọn</span>
          <button onClick={()=>{selected.forEach(id=>suspend(id));setSelected([]);}} style={{ background:"rgba(255,149,0,0.2)", border:"none", cursor:"pointer", color:"#FF9500", fontSize:11, fontWeight:700, fontFamily:"inherit", padding:"3px 10px", borderRadius:8 }}>Tạm khóa</button>
          <button onClick={()=>{selected.forEach(id=>remove(id));setSelected([]);}} style={{ background:"rgba(255,59,48,0.2)", border:"none", cursor:"pointer", color:"#FF3B30", fontSize:11, fontWeight:700, fontFamily:"inherit", padding:"3px 10px", borderRadius:8 }}>Xóa</button>
          <button onClick={()=>setSelected([])} style={{ background:"none", border:"none", cursor:"pointer", color:"rgba(255,255,255,0.4)", fontFamily:"inherit" }}><X style={{ width:14, height:14 }}/></button>
        </div>
      )}

      <div style={{ flex:1, overflowY:"auto", scrollbarWidth:"none", padding:"0 16px 16px" }}>
        <div style={{ paddingTop:12 }}>
          {filtered.map(u=>{
            const rc = ROLES.find(r=>r.id===u.role);
            const isSel = selected.includes(u.id);
            return (
              <div key={u.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"11px 12px", background:isSel?"rgba(255,107,107,0.1)":"#131825", borderRadius:14, marginBottom:7, border:`1px solid ${isSel?"rgba(255,107,107,0.3)":"rgba(255,255,255,0.05)"}`, transition:"all 0.15s" }}>
                <button onClick={()=>toggleSel(u.id)} style={{ width:20, height:20, borderRadius:6, background:isSel?ADMIN_C:"rgba(255,255,255,0.08)", border:`1.5px solid ${isSel?ADMIN_C:"rgba(255,255,255,0.15)"}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  {isSel&&<Check style={{ width:11, height:11, color:"#FFF" }} strokeWidth={3}/>}
                </button>
                <div style={{ width:36, height:36, borderRadius:18, background:rc?`${rc.color}20`:"rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>
                  {u.role==="parent"?"👩":u.role==="child"?"🦊":u.role==="teacher"?"👨‍🏫":u.role==="nanny"?"👩‍🍼":u.role==="psychologist"?"🧠":u.role==="ad-partner"?"📢":"⚙️"}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:2 }}>{u.name}</div>
                  <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{u.email}</div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4, flexShrink:0 }}>
                  <StatusPill status={u.status}/>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,0.3)" }}>{u.joined}</div>
                </div>
                <button onClick={()=>navigate("user-detail")} style={{ width:28, height:28, borderRadius:14, background:"rgba(255,255,255,0.05)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <ChevronRight style={{ width:14, height:14, color:"rgba(255,255,255,0.4)" }}/>
                </button>
              </div>
            );
          })}
        </div>
        <div style={{ textAlign:"center", paddingTop:6 }}>
          <span style={{ fontSize:11, color:"rgba(255,255,255,0.3)" }}>Hiển thị {filtered.length}/{users.length} người dùng</span>
        </div>
      </div>
    </div>
  );
}

function UserDetailScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const u = USERS_LIST[0];
  const rc = ROLES.find(r=>r.id===u.role)!;
  const [status, setStatus] = useState<"active"|"suspended">("active");
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 24px" }}>
        <AdminBackBtn label="Người dùng" onBack={()=>navigate("user-management")}/>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:60, height:60, borderRadius:30, background:`${rc.color}20`, border:`2px solid ${rc.color}50`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:30 }}>👩</div>
          <div>
            <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{u.name}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.6)" }}>{u.email}</div>
            <div style={{ display:"flex", gap:6, marginTop:5 }}>
              <span style={{ fontSize:10, fontWeight:700, color:rc.color, background:`${rc.color}15`, padding:"2px 8px", borderRadius:8 }}>{rc.label}</span>
              <StatusPill status={status}/>
            </div>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:14 }}>
          {[{label:"Ngày tham gia",val:"01/06/2026"},{label:"Lần đăng nhập",val:"Hôm nay 14:22"},{label:"Báo cáo vi phạm",val:"0"}].map(s=>(
            <div key={s.label} style={{ background:"#131825", borderRadius:14, padding:"12px", textAlign:"center", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize:12, fontWeight:700, color:"#FFF" }}>{s.val}</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", marginTop:3 }}>{s.label}</div>
            </div>
          ))}
        </div>
        {/* Account info */}
        <div style={{ background:"#131825", borderRadius:16, padding:"16px", marginBottom:12, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.4)", letterSpacing:0.8, textTransform:"uppercase", marginBottom:12 }}>Thông tin tài khoản</div>
          {[{label:"ID tài khoản",val:"usr_"+u.id},{label:"Quốc gia",val:"🇻🇳 Việt Nam"},{label:"Thiết bị",val:"iPhone 17 Pro Max"},{label:"Phiên bản app",val:"T-GUARD v2.1.0"}].map(f=>(
            <div key={f.label} style={{ display:"flex", justifyContent:"space-between", paddingBottom:10, marginBottom:10, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize:12, color:"rgba(255,255,255,0.5)" }}>{f.label}</span>
              <span style={{ fontSize:12, fontWeight:600, color:"#FFF" }}>{f.val}</span>
            </div>
          ))}
        </div>
        {/* Actions */}
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <button onClick={()=>setStatus(s=>s==="active"?"suspended":"active")} style={{ width:"100%", height:48, borderRadius:14, background:status==="active"?"rgba(255,149,0,0.15)":"rgba(52,199,89,0.15)", border:`1.5px solid ${status==="active"?"rgba(255,149,0,0.4)":"rgba(52,199,89,0.4)"}`, cursor:"pointer", color:status==="active"?"#FF9500":"#34C759", fontSize:14, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            {status==="active"?<><UserX style={{ width:16, height:16 }}/> Tạm khóa tài khoản</>:<><User style={{ width:16, height:16 }}/> Mở khóa tài khoản</>}
          </button>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10 }}>
            <button onClick={()=>{}} style={{ height:44, borderRadius:14, background:"rgba(0,122,255,0.15)", border:"1.5px solid rgba(0,122,255,0.3)", cursor:"pointer", color:"#007AFF", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
              <Key style={{ width:14, height:14 }}/> Đặt lại MK
            </button>
            <button onClick={()=>{}} style={{ height:44, borderRadius:14, background:"rgba(175,82,222,0.15)", border:"1.5px solid rgba(175,82,222,0.3)", cursor:"pointer", color:"#AF52DE", fontSize:13, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
              <Pencil style={{ width:14, height:14 }}/> Đổi vai trò
            </button>
          </div>
          <button onClick={()=>navigate("user-management")} style={{ width:"100%", height:48, borderRadius:14, background:"rgba(255,59,48,0.1)", border:"1.5px solid rgba(255,59,48,0.3)", cursor:"pointer", color:"#FF3B30", fontSize:14, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            <Trash2 style={{ width:16, height:16 }}/> Xóa tài khoản vĩnh viễn
          </button>
        </div>
      </div>
    </div>
  );
}

function RoleManagementScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const [perms, setPerms] = useState(PERMISSIONS_MATRIX);
  const permKeys = ["read","write","delete","manage","system"];
  const permLabels: Record<string,string> = {read:"Xem",write:"Viết",delete:"Xóa",manage:"Quản lý",system:"Hệ thống"};
  const toggle = (role:string, perm:string) => {
    if(role==="admin") return;
    setPerms(p=>({...p,[role]:{...p[role],[perm]:!p[role][perm]}}));
  };
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px" }}>
        <AdminBackBtn label="Người dùng" onBack={()=>navigate("user-management")}/>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Phân quyền vai trò</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)" }}>Cấu hình quyền truy cập cho từng vai trò</div>
      </div>
      <div style={{ padding:"16px" }}>
        {Object.entries(perms).map(([roleId, rolePerms])=>{
          const rc = ROLES.find(r=>r.id===roleId);
          if(!rc) return null;
          const isAdmin = roleId==="admin";
          return (
            <div key={roleId} style={{ background:"#131825", borderRadius:16, padding:"14px", marginBottom:10, border:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                <div style={{ width:32, height:32, borderRadius:10, background:`${rc.color}20`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <rc.Icon style={{ width:16, height:16, color:rc.color }}/>
                </div>
                <span style={{ fontSize:14, fontWeight:700, color:"#FFF" }}>{rc.label}</span>
                {isAdmin&&<span style={{ fontSize:10, fontWeight:700, color:"#FFD700", background:"rgba(255,215,0,0.15)", padding:"2px 8px", borderRadius:8 }}>FULL ACCESS</span>}
              </div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                {permKeys.map(pk=>(
                  <button key={pk} onClick={()=>toggle(roleId,pk)} style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 10px", borderRadius:10, background:rolePerms[pk]?`${rc.color}20`:"rgba(255,255,255,0.05)", border:`1.5px solid ${rolePerms[pk]?rc.color+"50":"rgba(255,255,255,0.08)"}`, cursor:isAdmin?"default":"pointer", fontFamily:"inherit" }}>
                    {rolePerms[pk]?<Check style={{ width:10, height:10, color:rc.color }} strokeWidth={3}/>:<X style={{ width:10, height:10, color:"rgba(255,255,255,0.3)" }}/>}
                    <span style={{ fontSize:11, fontWeight:600, color:rolePerms[pk]?rc.color:"rgba(255,255,255,0.3)" }}>{permLabels[pk]}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ContentModerationScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const [items, setItems] = useState(FLAGGED_CONTENT);
  const sevColor = (s:string) => s==="critical"?"#FF3B30":s==="high"?ADMIN_C:s==="medium"?"#FF9500":"#34C759";
  const approve = (id:string) => setItems(p=>p.filter(i=>i.id!==id));
  const block   = (id:string) => setItems(p=>p.filter(i=>i.id!==id));
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px" }}>
        <AdminBackBtn label="Bảo mật" onBack={()=>navigate("security-hub")}/>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Kiểm duyệt nội dung 🚩</div>
        <div style={{ display:"flex", gap:8 }}>
          {[{val:items.filter(i=>i.sev==="critical").length,label:"Critical",color:"#FF3B30"},{val:items.filter(i=>i.sev==="high").length,label:"High",color:ADMIN_C},{val:items.length,label:"Tổng cộng",color:"rgba(255,255,255,0.6)"}].map(s=>(
            <div key={s.label} style={{ flex:1, background:"rgba(255,255,255,0.06)", borderRadius:10, padding:"8px", textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:700, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {items.length===0&&<div style={{ textAlign:"center", padding:"40px 20px", color:"rgba(255,255,255,0.4)" }}>
          <CheckCircle style={{ width:40, height:40, margin:"0 auto 12px" }}/><div style={{ fontSize:15 }}>Tất cả nội dung đã được xử lý</div>
        </div>}
        {items.map(item=>(
          <div key={item.id} style={{ background:"#131825", borderRadius:16, padding:"14px", marginBottom:10, border:`1px solid ${sevColor(item.sev)}25` }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:10 }}>
              <div style={{ width:8, height:8, borderRadius:4, background:sevColor(item.sev), flexShrink:0, marginTop:5 }}/>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", gap:8, marginBottom:4 }}>
                  <span style={{ fontSize:10, fontWeight:700, color:sevColor(item.sev), background:`${sevColor(item.sev)}15`, padding:"2px 8px", borderRadius:8 }}>{item.sev.toUpperCase()}</span>
                  <span style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,0.5)", background:"rgba(255,255,255,0.06)", padding:"2px 8px", borderRadius:8 }}>{item.type}</span>
                </div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,0.8)", lineHeight:1.4, marginBottom:4 }}>{item.content}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>
                  👤 {item.user} · 🕐 {item.time} · ⚠️ {item.reason}
                </div>
              </div>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={()=>approve(item.id)} style={{ flex:1, height:34, borderRadius:10, background:"rgba(52,199,89,0.1)", border:"1.5px solid rgba(52,199,89,0.3)", cursor:"pointer", color:"#34C759", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>✓ Cho phép</button>
              <button onClick={()=>block(item.id)} style={{ flex:1, height:34, borderRadius:10, background:"rgba(255,59,48,0.1)", border:"1.5px solid rgba(255,59,48,0.3)", cursor:"pointer", color:"#FF3B30", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>✕ Chặn</button>
              <button onClick={()=>{}} style={{ flex:1, height:34, borderRadius:10, background:"rgba(255,149,0,0.1)", border:"1.5px solid rgba(255,149,0,0.3)", cursor:"pointer", color:"#FF9500", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>↑ Leo thang</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WebsiteBlacklistScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const [sites, setSites] = useState(WEBSITES_BLOCKED_DATA);
  const [newDomain, setNewDomain] = useState("");
  const [catFilter, setCatFilter] = useState("Tất cả");
  const cats = ["Tất cả","Cờ bạc","Bạo lực","Người lớn","Lừa đảo","Tin giả"];
  const catColor: Record<string,string> = {"Cờ bạc":"#AF52DE","Bạo lực":"#FF3B30","Người lớn":"#FF2D55","Lừa đảo":"#FF9500","Tin giả":"#5AC8FA"};
  const addSite = () => { if(!newDomain.trim()) return; setSites(p=>[{id:`w${Date.now()}`,domain:newDomain.trim(),cat:"Khác",by:"admin",date:"Hôm nay",active:true},...p]); setNewDomain(""); };
  const toggle = (id:string) => setSites(p=>p.map(s=>s.id===id?{...s,active:!s.active}:s));
  const remove = (id:string) => setSites(p=>p.filter(s=>s.id!==id));
  const filtered = sites.filter(s=>catFilter==="Tất cả"||s.cat===catFilter);
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px" }}>
        <AdminBackBtn label="Bảo mật" onBack={()=>navigate("security-hub")}/>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Website Blacklist 🌐</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)", marginBottom:14 }}>{sites.filter(s=>s.active).length} domain đang bị chặn</div>
        {/* Add domain */}
        <div style={{ display:"flex", gap:8 }}>
          <div style={{ flex:1, display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.07)", borderRadius:12, padding:"0 12px", height:40 }}>
            <Globe style={{ width:14, height:14, color:"rgba(255,255,255,0.4)" }}/>
            <input placeholder="example.com" value={newDomain} onChange={e=>setNewDomain(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addSite()} style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"#FFF", fontSize:13, fontFamily:"inherit" }}/>
          </div>
          <button onClick={addSite} style={{ height:40, paddingLeft:16, paddingRight:16, borderRadius:12, background:ADMIN_C, border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
            <Ban style={{ width:16, height:16 }}/>
          </button>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ display:"flex", gap:6, overflowX:"auto", scrollbarWidth:"none", marginBottom:12 }}>
          {cats.map(c=><button key={c} onClick={()=>setCatFilter(c)} style={{ padding:"4px 10px", borderRadius:12, background:catFilter===c?ADMIN_C:"rgba(255,255,255,0.07)", border:"none", cursor:"pointer", fontSize:10, fontWeight:700, color:catFilter===c?"#FFF":"rgba(255,255,255,0.5)", whiteSpace:"nowrap", fontFamily:"inherit", flexShrink:0 }}>{c}</button>)}
        </div>
        {filtered.map(s=>(
          <div key={s.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 14px", background:"#131825", borderRadius:14, marginBottom:8, border:`1px solid ${s.active?"rgba(255,59,48,0.15)":"rgba(255,255,255,0.04)"}`, opacity:s.active?1:0.5 }}>
            <Globe style={{ width:16, height:16, color:s.active?"#FF3B30":"rgba(255,255,255,0.3)", flexShrink:0 }}/>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#FFF", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{s.domain}</div>
              <div style={{ display:"flex", gap:6, marginTop:2 }}>
                <span style={{ fontSize:9, fontWeight:700, color:catColor[s.cat]||"rgba(255,255,255,0.4)", background:`${catColor[s.cat]||"rgba(255,255,255,0.1)"}20`, padding:"1px 6px", borderRadius:6 }}>{s.cat}</span>
                <span style={{ fontSize:9, color:"rgba(255,255,255,0.3)" }}>by {s.by} · {s.date}</span>
              </div>
            </div>
            <button onClick={()=>toggle(s.id)} style={{ width:42, height:24, borderRadius:12, background:s.active?"#FF3B30":"rgba(255,255,255,0.1)", border:"none", cursor:"pointer", position:"relative", transition:"background 0.2s", flexShrink:0 }}>
              <div style={{ position:"absolute", top:2, left:s.active?20:2, width:20, height:20, borderRadius:10, background:"#FFF", transition:"left 0.2s", boxShadow:"0 1px 4px rgba(0,0,0,0.3)" }}/>
            </button>
            <button onClick={()=>remove(s.id)} style={{ width:28, height:28, borderRadius:14, background:"rgba(255,59,48,0.1)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <Trash2 style={{ width:13, height:13, color:"#FF3B30" }}/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function KeywordBlacklistScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const [keywords, setKeywords] = useState(KEYWORDS_DATA);
  const [newWord, setNewWord] = useState("");
  const [langFilter, setLangFilter] = useState("ALL");
  const riskColor = (r:string) => r==="critical"?"#FF3B30":r==="high"?ADMIN_C:r==="medium"?"#FF9500":"#34C759";
  const addKw = () => { if(!newWord.trim()) return; setKeywords(p=>[{id:`k${Date.now()}`,word:newWord.trim(),cat:"Chưa phân loại",lang:"VI",risk:"medium",count:0,active:true},...p]); setNewWord(""); };
  const toggle = (id:string) => setKeywords(p=>p.map(k=>k.id===id?{...k,active:!k.active}:k));
  const remove = (id:string) => setKeywords(p=>p.filter(k=>k.id!==id));
  const filtered = keywords.filter(k=>langFilter==="ALL"||k.lang===langFilter);
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px" }}>
        <AdminBackBtn label="Bảo mật" onBack={()=>navigate("security-hub")}/>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Từ khóa Blacklist #️⃣</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)", marginBottom:14 }}>{keywords.filter(k=>k.active).length} từ khóa đang được giám sát</div>
        <div style={{ display:"flex", gap:8 }}>
          <div style={{ flex:1, display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.07)", borderRadius:12, padding:"0 12px", height:40 }}>
            <Hash style={{ width:14, height:14, color:"rgba(255,255,255,0.4)" }}/>
            <input placeholder="Thêm từ khóa mới..." value={newWord} onChange={e=>setNewWord(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addKw()} style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"#FFF", fontSize:13, fontFamily:"inherit" }}/>
          </div>
          <button onClick={addKw} style={{ height:40, paddingLeft:16, paddingRight:16, borderRadius:12, background:ADMIN_C, border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>Thêm</button>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ display:"flex", gap:6, marginBottom:12 }}>
          {["ALL","VI","EN"].map(l=><button key={l} onClick={()=>setLangFilter(l)} style={{ padding:"4px 14px", borderRadius:12, background:langFilter===l?ADMIN_C:"rgba(255,255,255,0.07)", border:"none", cursor:"pointer", fontSize:11, fontWeight:700, color:langFilter===l?"#FFF":"rgba(255,255,255,0.5)", fontFamily:"inherit" }}>{l==="ALL"?"Tất cả":l==="VI"?"🇻🇳 VI":"🌐 EN"}</button>)}
        </div>
        {filtered.map(k=>(
          <div key={k.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"11px 14px", background:"#131825", borderRadius:14, marginBottom:8, border:`1px solid ${riskColor(k.risk)}18`, opacity:k.active?1:0.5 }}>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3 }}>
                <span style={{ fontSize:14, fontWeight:700, color:"#FFF", fontFamily:"monospace" }}>&quot;{k.word}&quot;</span>
                <RiskPill level={k.risk}/>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>{k.cat}</span>
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.35)" }}>·</span>
                <span style={{ fontSize:10, color:riskColor(k.risk) }}>{k.count} lần phát hiện</span>
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.35)" }}>·</span>
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>{k.lang}</span>
              </div>
            </div>
            <button onClick={()=>toggle(k.id)} style={{ width:42, height:24, borderRadius:12, background:k.active?"#FF3B30":"rgba(255,255,255,0.1)", border:"none", cursor:"pointer", position:"relative", transition:"background 0.2s", flexShrink:0 }}>
              <div style={{ position:"absolute", top:2, left:k.active?20:2, width:20, height:20, borderRadius:10, background:"#FFF", transition:"left 0.2s" }}/>
            </button>
            <button onClick={()=>remove(k.id)} style={{ width:28, height:28, borderRadius:14, background:"rgba(255,59,48,0.1)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Trash2 style={{ width:13, height:13, color:"#FF3B30" }}/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecurityHubScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const score = 94;
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 24px" }}>
        <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", letterSpacing:1.2, textTransform:"uppercase", marginBottom:4 }}>Quản lý</div>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:16 }}>Bảo mật</div>
        {/* Security score gauge */}
        <div style={{ display:"flex", alignItems:"center", gap:16, background:"rgba(255,255,255,0.06)", borderRadius:16, padding:"14px 16px" }}>
          <div style={{ position:"relative", width:70, height:70, flexShrink:0 }}>
            <svg width="70" height="70" viewBox="0 0 70 70">
              <circle cx="35" cy="35" r="28" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8"/>
              <circle cx="35" cy="35" r="28" fill="none" stroke="#34C759" strokeWidth="8" strokeDasharray={`${score*1.759} 175.9`} strokeLinecap="round" transform="rotate(-90 35 35)"/>
            </svg>
            <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontSize:18, fontWeight:800, color:"#34C759" }}>{score}</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:"#FFF" }}>Security Score</div>
            <div style={{ fontSize:12, color:"#34C759" }}>● Excellent – {score}/100</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginTop:2 }}>3 cảnh báo active · Cập nhật 5p trước</div>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {[
          {title:"Kiểm duyệt nội dung",  desc:`${FLAGGED_CONTENT.length} nội dung cần xử lý`,          emoji:"🚩", screen:"content-moderation" as AdminScreen,  color:"#FF9500"},
          {title:"Website Blacklist",     desc:`${WEBSITES_BLOCKED_DATA.filter(s=>s.active).length} domain đang chặn`, emoji:"🌐", screen:"website-blacklist" as AdminScreen,  color:"#FF3B30"},
          {title:"Từ khóa Blacklist",     desc:`${KEYWORDS_DATA.filter(k=>k.active).length} từ khóa đang giám sát`,   emoji:"#️⃣",screen:"keyword-blacklist"  as AdminScreen,  color:"#AF52DE"},
          {title:"Phân tích bảo mật",     desc:"Charts & Security metrics",                              emoji:"📊", screen:"security-analytics" as AdminScreen, color:"#007AFF"},
          {title:"AI Phát hiện rủi ro",   desc:`${AI_RISKS_DATA.length} cảnh báo AI active`,             emoji:"🤖", screen:"risk-detection"      as AdminScreen, color:"#5AC8FA"},
        ].map(h=>(
          <button key={h.title} onClick={()=>navigate(h.screen)} style={{ width:"100%", display:"flex", alignItems:"center", gap:14, padding:"14px", background:"#131825", borderRadius:16, border:"1px solid rgba(255,255,255,0.06)", cursor:"pointer", marginBottom:9, textAlign:"left", fontFamily:"inherit", transition:"transform 0.12s" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.98)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:44, height:44, borderRadius:13, background:`${h.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{h.emoji}</div>
            <div style={{ flex:1 }}><div style={{ fontSize:14, fontWeight:700, color:"#FFF" }}>{h.title}</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{h.desc}</div></div>
            <ChevronRight style={{ width:16, height:16, color:"rgba(255,255,255,0.25)" }}/>
          </button>
        ))}
      </div>
    </div>
  );
}

function SecurityAnalyticsScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px" }}>
        <AdminBackBtn label="Bảo mật" onBack={()=>navigate("security-hub")}/>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Phân tích bảo mật 📊</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)" }}>7 ngày qua · Tự động cập nhật</div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Events area chart */}
        <div style={{ background:"#131825", borderRadius:18, padding:"16px", marginBottom:12, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:14 }}>Sự kiện bảo mật 7 ngày</div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={SECURITY_EVENTS} margin={{ top:4, right:4, left:-30, bottom:0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize:10, fill:"#636366" }}/>
              <RChart contentStyle={{ background:"#1C2333", border:"none", borderRadius:10, fontSize:12, color:"#FFF" }}/>
              <Area type="monotone" dataKey="events" stroke={ADMIN_C} fill={`${ADMIN_C}25`} strokeWidth={2}/>
              <Area type="monotone" dataKey="blocked" stroke="#34C759" fill="rgba(52,199,89,0.1)" strokeWidth={1.5} strokeDasharray="3 2"/>
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", gap:12, justifyContent:"center", marginTop:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:4 }}><div style={{ width:16, height:3, background:ADMIN_C, borderRadius:2 }}/><span style={{ fontSize:10, color:"rgba(255,255,255,0.5)" }}>Tổng sự kiện</span></div>
            <div style={{ display:"flex", alignItems:"center", gap:4 }}><div style={{ width:16, height:3, background:"#34C759", borderRadius:2 }}/><span style={{ fontSize:10, color:"rgba(255,255,255,0.5)" }}>Đã chặn</span></div>
          </div>
        </div>

        {/* Event categories */}
        <div style={{ background:"#131825", borderRadius:18, padding:"16px", marginBottom:12, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:14 }}>Phân loại sự kiện</div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={SEC_EVENT_CATS} layout="vertical" margin={{ top:0, right:4, left:60, bottom:0 }}>
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize:9, fill:"#636366" }}/>
              <YAxis type="category" dataKey="cat" axisLine={false} tickLine={false} tick={{ fontSize:9, fill:"rgba(255,255,255,0.5)", width:56 }}/>
              <RChart contentStyle={{ background:"#1C2333", border:"none", borderRadius:10, fontSize:12, color:"#FFF" }}/>
              <Bar dataKey="count" radius={[0,5,5,0]}>
                {SEC_EVENT_CATS.map((e,i)=><Cell key={i} fill={e.color}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Metrics grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginBottom:12 }}>
          {[{label:"Tỷ lệ chặn thành công",val:"96.2%",color:"#34C759"},{label:"Thời gian phản hồi TB",val:"0.3ms",color:"#5AC8FA"},{label:"False positives",val:"1.8%",color:"#FF9500"},{label:"Sự kiện hôm qua",val:"28",color:ADMIN_C}].map(m=>(
            <div key={m.label} style={{ background:"#131825", borderRadius:14, padding:"14px", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize:22, fontWeight:800, color:m.color }}>{m.val}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:4 }}>{m.label}</div>
            </div>
          ))}
        </div>

        {/* Recent incidents */}
        <div style={{ background:"#131825", borderRadius:16, padding:"16px", border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:12 }}>Sự cố gần đây</div>
          {AI_RISKS_DATA.map(r=>(
            <div key={r.id} style={{ display:"flex", alignItems:"flex-start", gap:10, paddingBottom:10, marginBottom:10, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ width:6, height:6, borderRadius:3, background:r.level==="critical"?"#FF3B30":r.level==="high"?ADMIN_C:"#FF9500", flexShrink:0, marginTop:4 }}/>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, fontWeight:600, color:"#FFF" }}>{r.title}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{r.time} · {r.users} người dùng bị ảnh hưởng</div>
              </div>
              <RiskPill level={r.level}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RiskDetectionScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const [autoBlock, setAutoBlock] = useState({critical:true, high:true, medium:false});
  const [risks, setRisks] = useState(AI_RISKS_DATA);
  const dismiss = (id:string) => setRisks(p=>p.filter(r=>r.id!==id));
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px" }}>
        <AdminBackBtn label="Bảo mật" onBack={()=>navigate("security-hub")}/>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>AI Risk Detection 🤖</div>
        {/* Overall risk */}
        <div style={{ background:"rgba(52,199,89,0.1)", borderRadius:14, padding:"12px 16px", border:"1px solid rgba(52,199,89,0.25)", display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:36, height:36, borderRadius:18, background:"rgba(52,199,89,0.2)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <ShieldCheck style={{ width:18, height:18, color:"#34C759" }}/>
          </div>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:"#34C759" }}>Mức rủi ro tổng thể: THẤP</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)" }}>AI Confidence: 94% · {risks.length} cảnh báo cần xử lý</div>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Auto-action settings */}
        <div style={{ background:"#131825", borderRadius:16, padding:"16px", marginBottom:14, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:12 }}>⚙️ Phản hồi tự động</div>
          {[{key:"critical" as const,label:"Critical → Chặn ngay lập tức",color:"#FF3B30"},{key:"high" as const,label:"High → Tạm khóa tài khoản",color:ADMIN_C},{key:"medium" as const,label:"Medium → Gửi cảnh báo",color:"#FF9500"}].map(a=>(
            <div key={a.key} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:"#FFF" }}>{a.label}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>Tự động xử lý theo AI</div>
              </div>
              <button onClick={()=>setAutoBlock(p=>({...p,[a.key]:!p[a.key]}))} style={{ width:44, height:24, borderRadius:12, background:autoBlock[a.key]?a.color:"rgba(255,255,255,0.1)", border:"none", cursor:"pointer", position:"relative", transition:"background 0.2s" }}>
                <div style={{ position:"absolute", top:2, left:autoBlock[a.key]?22:2, width:20, height:20, borderRadius:10, background:"#FFF", transition:"left 0.2s" }}/>
              </button>
            </div>
          ))}
        </div>

        {/* Risk alerts */}
        <div style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.4)", letterSpacing:0.8, textTransform:"uppercase", marginBottom:10 }}>Cảnh báo AI Active</div>
        {risks.length===0&&(
          <div style={{ textAlign:"center", padding:"32px", color:"rgba(255,255,255,0.4)" }}>
            <CheckCircle style={{ width:36, height:36, margin:"0 auto 10px" }}/><div>Không có rủi ro nào được phát hiện</div>
          </div>
        )}
        {risks.map(r=>(
          <div key={r.id} style={{ background:"#131825", borderRadius:16, padding:"14px", marginBottom:10, border:`1px solid ${r.level==="critical"?"rgba(255,59,48,0.25)":r.level==="high"?"rgba(255,107,107,0.2)":"rgba(255,149,0,0.15)"}` }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:10 }}>
              <div style={{ width:34, height:34, borderRadius:10, background:r.level==="critical"?"rgba(255,59,48,0.15)":r.level==="high"?"rgba(255,107,107,0.1)":"rgba(255,149,0,0.1)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <AlertTriangle style={{ width:16, height:16, color:r.level==="critical"?"#FF3B30":r.level==="high"?ADMIN_C:"#FF9500" }}/>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3 }}>
                  <span style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>{r.title}</span>
                  <RiskPill level={r.level}/>
                </div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", lineHeight:1.4 }}>{r.desc}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)", marginTop:4 }}>
                  👥 {r.users} người dùng · 🕐 {r.time} · {r.autoBlocked?"🤖 Đã tự động chặn":"⏳ Chờ xử lý"}
                </div>
              </div>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={()=>dismiss(r.id)} style={{ flex:1, height:32, borderRadius:9, background:"rgba(52,199,89,0.1)", border:"1.5px solid rgba(52,199,89,0.25)", cursor:"pointer", color:"#34C759", fontSize:11, fontWeight:700, fontFamily:"inherit" }}>✓ Xử lý xong</button>
              <button onClick={()=>{}} style={{ flex:1, height:32, borderRadius:9, background:"rgba(255,59,48,0.1)", border:"1.5px solid rgba(255,59,48,0.25)", cursor:"pointer", color:"#FF3B30", fontSize:11, fontWeight:700, fontFamily:"inherit" }}>⛔ Chặn ngay</button>
              <button onClick={()=>dismiss(r.id)} style={{ flex:1, height:32, borderRadius:9, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", cursor:"pointer", color:"rgba(255,255,255,0.5)", fontSize:11, fontFamily:"inherit" }}>Bỏ qua</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GlobalNotificationsScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [target, setTarget] = useState<"all"|"parent"|"child"|"teacher">("all");
  const [sent, setSent] = useState<{title:string;body:string;target:string;time:string}[]>([
    {title:"Bảo trì hệ thống T6/06/2026",body:"Hệ thống sẽ bảo trì từ 01:00–03:00.",target:"Tất cả",time:"Hôm qua 20:00"},
    {title:"Cập nhật tính năng Eye Protection",body:"Quy tắc 20-20-20 đã được cải thiện.",target:"Phụ huynh",time:"12/06/2026"},
  ]);
  const sendNotif = () => {
    if(!title.trim()||!body.trim()) return;
    const targetLabel = target==="all"?"Tất cả người dùng":ROLES.find(r=>r.id===target)?.label||target;
    setSent(p=>[{title,body,target:targetLabel,time:"Vừa xong"},...p]);
    setTitle(""); setBody("");
  };
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px" }}>
        <AdminBackBtn label="Hệ thống" onBack={()=>navigate("admin-home")}/>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Thông báo toàn cầu 📢</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)" }}>Gửi thông báo hệ thống đến người dùng</div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ background:"#131825", borderRadius:18, padding:"16px", marginBottom:14, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:14 }}>✍️ Soạn thông báo</div>
          {/* Target selector */}
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginBottom:6, textTransform:"uppercase", letterSpacing:0.8 }}>Đối tượng</div>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
              {(["all","parent","child","teacher"] as const).map(t=>{
                const label = t==="all"?"👥 Tất cả":t==="parent"?"🧑‍🤝‍🧑 Phụ huynh":t==="child"?"👶 Trẻ em":"👨‍🏫 Giáo viên";
                return <button key={t} onClick={()=>setTarget(t)} style={{ padding:"5px 12px", borderRadius:12, background:target===t?ADMIN_C:"rgba(255,255,255,0.07)", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, color:target===t?"#FFF":"rgba(255,255,255,0.5)", fontFamily:"inherit" }}>{label}</button>;
              })}
            </div>
          </div>
          {/* Templates */}
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginBottom:6, textTransform:"uppercase", letterSpacing:0.8 }}>Mẫu nhanh</div>
            <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
              {NOTIF_TEMPLATES.map((t,i)=>(
                <button key={i} onClick={()=>{setTitle(t.split(" ").slice(0,4).join(" ")+"...");setBody(t);}} style={{ padding:"8px 10px", background:"rgba(255,255,255,0.04)", borderRadius:10, border:"1px solid rgba(255,255,255,0.06)", cursor:"pointer", textAlign:"left", fontFamily:"inherit" }}>
                  <div style={{ fontSize:11, color:"rgba(255,255,255,0.6)", lineHeight:1.4 }}>{t}</div>
                </button>
              ))}
            </div>
          </div>
          {/* Title */}
          <div style={{ marginBottom:10 }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginBottom:5, textTransform:"uppercase", letterSpacing:0.8 }}>Tiêu đề</div>
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Tiêu đề thông báo..." style={{ width:"100%", background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 12px", color:"#FFF", fontSize:14, fontFamily:"inherit", outline:"none", boxSizing:"border-box" }}/>
          </div>
          {/* Body */}
          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginBottom:5, textTransform:"uppercase", letterSpacing:0.8 }}>Nội dung</div>
            <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Nội dung thông báo chi tiết..." rows={3} style={{ width:"100%", background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 12px", color:"#FFF", fontSize:14, fontFamily:"inherit", outline:"none", resize:"none", boxSizing:"border-box" }}/>
          </div>
          <button onClick={sendNotif} disabled={!title.trim()||!body.trim()} style={{ width:"100%", height:48, borderRadius:14, background:title.trim()&&body.trim()?ADMIN_C:"rgba(255,255,255,0.1)", border:"none", cursor:title.trim()&&body.trim()?"pointer":"not-allowed", color:"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8, opacity:title.trim()&&body.trim()?1:0.5 }}>
            <Send style={{ width:17, height:17 }}/> Gửi thông báo
          </button>
        </div>
        {/* History */}
        <div style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.4)", letterSpacing:0.8, textTransform:"uppercase", marginBottom:10 }}>Đã gửi</div>
        {sent.map((n,i)=>(
          <div key={i} style={{ background:"#131825", borderRadius:14, padding:"13px 14px", marginBottom:8, border:"1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:3 }}>{n.title}</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", marginBottom:5 }}>{n.body}</div>
            <div style={{ display:"flex", gap:8 }}>
              <span style={{ fontSize:10, fontWeight:700, color:ADMIN_C, background:`${ADMIN_C}15`, padding:"1px 7px", borderRadius:7 }}>→ {n.target}</span>
              <span style={{ fontSize:10, color:"rgba(255,255,255,0.35)" }}>{n.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeedbackManagementScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const [feedbacks, setFeedbacks] = useState(FEEDBACKS_DATA);
  const [filter, setFilter] = useState("all");
  const [replying, setReplying] = useState<string|null>(null);
  const [reply, setReply] = useState("");
  const typeColor: Record<string,string> = {bug:"#FF3B30",feature:"#007AFF",complaint:"#FF9500",praise:"#34C759"};
  const typeEmoji: Record<string,string> = {bug:"🐛",feature:"✨",complaint:"😤",praise:"🙏"};
  const statusColor: Record<string,string> = {new:ADMIN_C,"in-progress":"#FF9500",resolved:"#34C759"};
  const statusLabel: Record<string,string> = {new:"Mới","in-progress":"Đang xử lý",resolved:"Đã giải quyết"};
  const updateStatus = (id:string, s:"new"|"in-progress"|"resolved") => setFeedbacks(p=>p.map(f=>f.id===id?{...f,status:s}:f));
  const tabs = ["all","new","in-progress","resolved"];
  const filtered = feedbacks.filter(f=>filter==="all"||f.status===filter);
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px" }}>
        <AdminBackBtn label="Hệ thống" onBack={()=>navigate("admin-home")}/>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Phản hồi người dùng 💬</div>
        <div style={{ display:"flex", gap:8, marginBottom:12 }}>
          {tabs.map(t=>{
            const label = t==="all"?"Tất cả":statusLabel[t]||t;
            const cnt = t==="all"?feedbacks.length:feedbacks.filter(f=>f.status===t).length;
            return <button key={t} onClick={()=>setFilter(t)} style={{ padding:"5px 12px", borderRadius:12, background:filter===t?ADMIN_C:"rgba(255,255,255,0.07)", border:"none", cursor:"pointer", fontSize:11, fontWeight:700, color:filter===t?"#FFF":"rgba(255,255,255,0.5)", fontFamily:"inherit", display:"flex", alignItems:"center", gap:4 }}>{label} <span style={{ opacity:0.7 }}>({cnt})</span></button>;
          })}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {filtered.map(f=>(
          <div key={f.id} style={{ background:"#131825", borderRadius:16, padding:"14px", marginBottom:10, border:"1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:10 }}>
              <div style={{ width:36, height:36, borderRadius:10, background:`${typeColor[f.type]}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{typeEmoji[f.type]}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3 }}>
                  <span style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>{f.title}</span>
                </div>
                <div style={{ display:"flex", gap:6, marginBottom:4 }}>
                  <span style={{ fontSize:9, fontWeight:700, color:typeColor[f.type], background:`${typeColor[f.type]}15`, padding:"1px 6px", borderRadius:6 }}>{f.type}</span>
                  <span style={{ fontSize:9, fontWeight:700, color:statusColor[f.status], background:`${statusColor[f.status]}15`, padding:"1px 6px", borderRadius:6 }}>{statusLabel[f.status]}</span>
                  <span style={{ fontSize:9, color:"rgba(255,255,255,0.35)" }}>{f.priority.toUpperCase()}</span>
                </div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.55)", lineHeight:1.4 }}>{f.desc}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.3)", marginTop:4 }}>👤 {f.user} · {f.time}</div>
              </div>
            </div>
            {/* Actions */}
            <div style={{ display:"flex", gap:7 }}>
              {f.status!=="resolved"&&<button onClick={()=>updateStatus(f.id,"resolved")} style={{ height:30, paddingLeft:10, paddingRight:10, borderRadius:9, background:"rgba(52,199,89,0.1)", border:"1.5px solid rgba(52,199,89,0.25)", cursor:"pointer", color:"#34C759", fontSize:11, fontWeight:700, fontFamily:"inherit" }}>✓ Giải quyết</button>}
              {f.status==="new"&&<button onClick={()=>updateStatus(f.id,"in-progress")} style={{ height:30, paddingLeft:10, paddingRight:10, borderRadius:9, background:"rgba(255,149,0,0.1)", border:"1.5px solid rgba(255,149,0,0.25)", cursor:"pointer", color:"#FF9500", fontSize:11, fontWeight:700, fontFamily:"inherit" }}>Đang xử lý</button>}
              <button onClick={()=>setReplying(replying===f.id?null:f.id)} style={{ height:30, paddingLeft:10, paddingRight:10, borderRadius:9, background:"rgba(0,122,255,0.1)", border:"1.5px solid rgba(0,122,255,0.25)", cursor:"pointer", color:"#007AFF", fontSize:11, fontWeight:700, fontFamily:"inherit" }}>💬 Trả lời</button>
            </div>
            {replying===f.id&&(
              <div style={{ marginTop:10, display:"flex", gap:8 }}>
                <input value={reply} onChange={e=>setReply(e.target.value)} placeholder="Nhập nội dung trả lời..." style={{ flex:1, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"8px 12px", color:"#FFF", fontSize:13, fontFamily:"inherit", outline:"none" }}/>
                <button onClick={()=>{setReplying(null);setReply("");}} style={{ height:36, paddingLeft:14, paddingRight:14, borderRadius:10, background:ADMIN_C, border:"none", cursor:"pointer", color:"#FFF", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>Gửi</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminReportsScreen({ navigate }: { navigate:(s:AdminScreen)=>void }) {
  const [generating, setGenerating] = useState<string|null>(null);
  const gen = (type:string) => { setGenerating(type); setTimeout(()=>setGenerating(null),1800); };
  const typeIcon: Record<string,string> = {weekly:"📅",security:"🛡️",usage:"📊",growth:"📈"};
  const typeName: Record<string,string> = {weekly:"Báo cáo tuần",security:"Báo cáo bảo mật",usage:"Báo cáo sử dụng",growth:"Báo cáo tăng trưởng"};
  const scoreColor = (s:number) => s>=90?"#34C759":s>=75?"#FF9500":"#FF3B30";
  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px" }}>
        <AdminBackBtn label="Hệ thống" onBack={()=>navigate("admin-home")}/>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Báo cáo hệ thống 📑</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)" }}>Tạo và xuất báo cáo tự động</div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Generate */}
        <div style={{ background:"#131825", borderRadius:18, padding:"16px", marginBottom:14, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#FFF", marginBottom:12 }}>🔄 Tạo báo cáo mới</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10 }}>
            {["weekly","security","usage","growth"].map(type=>(
              <button key={type} onClick={()=>gen(type)} style={{ padding:"14px 12px", background:generating===type?"rgba(255,107,107,0.15)":"rgba(255,255,255,0.05)", borderRadius:14, border:`1.5px solid ${generating===type?ADMIN_C:"rgba(255,255,255,0.08)"}`, cursor:"pointer", textAlign:"left", fontFamily:"inherit", transition:"all 0.2s" }}>
                <div style={{ fontSize:22, marginBottom:6 }}>{typeIcon[type]}</div>
                <div style={{ fontSize:12, fontWeight:700, color:"#FFF" }}>{typeName[type]}</div>
                <div style={{ fontSize:10, color:generating===type?ADMIN_C:"rgba(255,255,255,0.4)", marginTop:3 }}>{generating===type?"⏳ Đang tạo...":"Nhấn để tạo"}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Past reports */}
        <div style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.4)", letterSpacing:0.8, textTransform:"uppercase", marginBottom:10 }}>Báo cáo trước đây</div>
        {ADMIN_REPORTS_DATA.map((r,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"13px 14px", background:"#131825", borderRadius:14, marginBottom:8, border:"1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ width:40, height:40, borderRadius:12, background:"rgba(255,107,107,0.12)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{typeIcon[r.type]}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#FFF" }}>{r.title}</div>
              <div style={{ display:"flex", gap:8, marginTop:2 }}>
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>{r.date} · {r.size}</span>
                <span style={{ fontSize:10, fontWeight:700, color:scoreColor(r.score) }}>Score: {r.score}/100</span>
              </div>
            </div>
            <div style={{ display:"flex", gap:6 }}>
              <button onClick={()=>{}} style={{ width:32, height:32, borderRadius:16, background:"rgba(0,122,255,0.12)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Download style={{ width:14, height:14, color:"#007AFF" }}/>
              </button>
              <button onClick={()=>{}} style={{ width:32, height:32, borderRadius:16, background:"rgba(255,255,255,0.06)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Send style={{ width:13, height:13, color:"rgba(255,255,255,0.5)" }}/>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Admin Chat Screen ─────────────────────────────────────────────────────────
const CHAT_CONTACTS: { threadId: string; name: string; role: Role; avatar: string; color: string }[] = [
  { threadId: "admin-parent",    name: "Nguyễn Thị Lan (Phụ huynh)",      role: "parent",       avatar: "👩",  color: "#007AFF" },
  { threadId: "admin-child",     name: "Nguyễn Minh Khoa (Học sinh)",     role: "child",        avatar: "🦊",  color: "#34C759" },
  { threadId: "admin-teacher",   name: "Trần Minh Đức (Giáo viên)",      role: "teacher",      avatar: "👨‍🏫", color: "#AF52DE" },
  { threadId: "admin-nanny",     name: "Lê Thị Hoa (Bảo mẫu)",           role: "nanny",        avatar: "👱‍♀️", color: "#FF9500" },
  { threadId: "admin-psych",     name: "Nguyễn Văn Nam (Chuyên gia)",    role: "psychologist", avatar: "🧠",  color: "#5AC8FA" },
  { threadId: "admin-adpartner", name: "FMCG Corp (Đối tác QC)",          role: "ad-partner",   avatar: "📢",  color: "#FF2D55" },
];

function AdminChatScreen({
  lang, chats, sendMessage, profiles, onBack
}: {
  lang: Language;
  chats: ChatMessage[];
  sendMessage: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles: Record<Role, UserProfile>;
  onBack: () => void;
}) {
  const [selectedThread, setSelectedThread] = React.useState<string | null>(null);
  const [input, setInput] = React.useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const contact = CHAT_CONTACTS.find(c => c.threadId === selectedThread);
  const messages = chats.filter(m => m.threadId === selectedThread);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, selectedThread]);

  const send = () => {
    if (!input.trim() || !selectedThread) return;
    sendMessage(selectedThread, input.trim(), "admin", profiles.admin?.name || "Admin T-GUARD");
    setInput("");
  };

  if (!selectedThread) {
    return (
      <div style={{ background: "#0A0F1E", flex: 1, display: "flex", flexDirection: "column", overflowY: "auto", scrollbarWidth: "none" }}>
        <div style={{ background: "linear-gradient(145deg,#0A2540,#1A1A3E)", padding: "54px 18px 20px" }}>
          <AdminBackBtn label={lang === "vi" ? "Hệ thống" : "System"} onBack={onBack} />
          <div style={{ fontSize: 22, fontWeight: 800, color: "#FFF", marginBottom: 4 }}>💬 Admin Chat</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{lang === "vi" ? "Nhắn tin với người dùng bất kỳ vai trò" : "Message users across all roles"}</div>
        </div>
        <div style={{ padding: "16px", flex: 1 }}>
          {CHAT_CONTACTS.map(c => {
            const lastMsg = chats.filter(m => m.threadId === c.threadId).slice(-1)[0];
            return (
              <button key={c.threadId} onClick={() => setSelectedThread(c.threadId)}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px", background: "#131825", borderRadius: 16, border: "1px solid rgba(255,255,255,0.07)", cursor: "pointer", marginBottom: 10, textAlign: "left", fontFamily: "inherit" }}
                onPointerDown={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)"; }}
                onPointerUp={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}>
                <div style={{ width: 48, height: 48, borderRadius: 24, background: `${c.color}20`, border: `2px solid ${c.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{c.avatar}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#FFF" }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: c.color, fontWeight: 600, marginBottom: 2 }}>{getTranslation(c.role, lang)}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {lastMsg ? `${lastMsg.senderName}: ${lastMsg.text}` : (lang === "vi" ? "Chưa có tin nhắn" : "No messages yet")}
                  </div>
                </div>
                <ChevronRight style={{ width: 16, height: 16, color: "rgba(255,255,255,0.25)", flexShrink: 0 }} />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "#0A0F1E", flex: 1, display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      {/* Chat Header */}
      <div style={{ background: "linear-gradient(145deg,#0A2540,#1A1A3E)", padding: "54px 18px 14px", flexShrink: 0 }}>
        <button onClick={() => setSelectedThread(null)} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 13, fontWeight: 600, fontFamily: "inherit", padding: "5px 12px", borderRadius: 18, marginBottom: 10 }}>
          <ChevronLeft style={{ width: 15, height: 15 }} /> {lang === "vi" ? "Danh bạ" : "Contacts"}
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: `${contact?.color}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{contact?.avatar}</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#FFF" }}>{contact?.name}</div>
            <div style={{ fontSize: 11, color: contact?.color, fontWeight: 600 }}>{getTranslation(contact?.role || "parent", lang)}</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8, scrollbarWidth: "none" }}>
        {messages.length === 0 && (
          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: 13, marginTop: 40 }}>
            {lang === "vi" ? "Bắt đầu cuộc trò chuyện..." : "Start the conversation..."}
          </div>
        )}
        {messages.map(m => {
          const isAdmin = m.senderRole === "admin";
          return (
            <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: isAdmin ? "flex-end" : "flex-start" }}>
              {!isAdmin && <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginBottom: 3, paddingLeft: 4 }}>{m.senderName}</div>}
              <div style={{
                maxWidth: "78%", padding: "10px 14px", borderRadius: isAdmin ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                background: isAdmin ? "linear-gradient(135deg,#FF6B6B,#CC3333)" : "#1C2333",
                color: "#FFF", fontSize: 13, lineHeight: 1.45
              }}>{m.text}</div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", marginTop: 3, paddingRight: isAdmin ? 4 : 0, paddingLeft: isAdmin ? 0 : 4 }}>{m.time}</div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "10px 14px 14px", background: "#131825", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 10, alignItems: "center", flexShrink: 0 }}>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder={lang === "vi" ? "Nhập tin nhắn Admin..." : "Type admin message..."}
          style={{ flex: 1, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 22, padding: "10px 16px", color: "#FFF", fontSize: 13, fontFamily: "inherit", outline: "none" }}
        />
        <button onClick={send} style={{ width: 40, height: 40, borderRadius: 20, background: "linear-gradient(135deg,#FF6B6B,#CC3333)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Send style={{ width: 17, height: 17, color: "#FFF" }} />
        </button>
      </div>
    </div>
  );
}

function AdminNotificationCenterScreen({
  notifications,
  markNotificationRead,
  markAllNotificationsRead,
  navigate,
  lang
}: {
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: Role | "all") => void;
  navigate: (s: AdminScreen) => void;
  lang: Language;
}) {
  const adminNotifs = notifications.filter(n => n.role === "admin" || n.role === "all");
  return (
    <div style={{ background:"#0A0F1E", flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px", flexShrink:0 }}>
        <AdminBackBtn label={lang === "vi" ? "Trang chủ" : "Home"} onBack={() => navigate("admin-home")} />
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontSize:22, fontWeight:800, color:"#FFF" }}>{lang === "vi" ? "Thông báo hệ thống" : "System Notifications"}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)", marginTop:4 }}>{adminNotifs.length} thông báo</div>
          </div>
          {adminNotifs.some(n => !n.read) && (
            <button onClick={() => markAllNotificationsRead("admin")} style={{ background:"none", border:"none", color:"#FF6B6B", fontSize:12, fontWeight:600, cursor:"pointer" }}>
              {lang === "vi" ? "Đọc tất cả" : "Read All"}
            </button>
          )}
        </div>
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:16, scrollbarWidth:"none" }}>
        {adminNotifs.length === 0 ? (
          <div style={{ textAlign:"center", padding:"40px 20px", color:"rgba(255,255,255,0.4)" }}>
            <CheckCircle style={{ width:40, height:40, margin:"0 auto 12px", color:"#34C759" }} />
            <div>{lang === "vi" ? "Không có thông báo mới" : "No new notifications"}</div>
          </div>
        ) : (
          adminNotifs.map(n => (
            <div key={n.id} onClick={() => markNotificationRead(n.id)} style={{
              background:"#131825", borderRadius:14, padding:14, marginBottom:10,
              border:`1px solid ${n.read ? "rgba(255,255,255,0.05)" : "rgba(255,107,107,0.3)"}`,
              opacity: n.read ? 0.7 : 1, transition:"all 0.2s"
            }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                <span style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>{n.title}</span>
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>{n.time}</span>
              </div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", lineHeight:1.4 }}>{n.desc}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function AISystemAdminScreen({
  navigate,
  lang,
  isOffline
}: {
  navigate: (s: AdminScreen) => void;
  lang: Language;
  isOffline?: boolean;
}) {
  const [messages, setMessages] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "ai", text: lang === "vi" ? "Xin chào Admin. Tôi là Trợ lý Quản trị AI. Tôi có thể hỗ trợ gì cho việc vận hành hệ thống hôm nay?" : "Hello Admin. I am your AI System Administrator Assistant. How can I help you operate the system today?" }
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setMessages(prev => [...prev, { sender: "user", text: userText }]);
    setInput("");

    setTimeout(() => {
      if (isOffline) {
        setMessages(prev => [...prev, { sender: "ai", text: lang === "vi" ? "⚠️ Xin lỗi, tôi không thể phản hồi vì hệ thống đang ngoại tuyến. Vui lòng kết nối Internet." : "⚠️ Sorry, I cannot respond because the system is offline. Please connect to the Internet." }]);
        return;
      }

      let aiText = "";
      const lower = userText.toLowerCase();
      if (lower.includes("bảo mật") || lower.includes("security")) {
        aiText = lang === "vi" 
          ? "Mức độ bảo mật của hệ thống hiện tại đạt 94/100. Đã tự động chặn 32 sự cố trong 24 giờ qua. Không phát hiện xâm nhập nghiêm trọng."
          : "The current system security score is 94/100. Blocked 32 security events automatically in the last 24 hours. No critical intrusion detected.";
      } else if (lower.includes("tải") || lower.includes("load") || lower.includes("cpu")) {
        aiText = lang === "vi"
          ? "Tải trọng CPU máy chủ hiện tại là 42%. Lưu lượng băng thông ổn định. Bộ nhớ RAM còn trống 58%."
          : "Current server CPU load is 42%. Bandwidth is stable. Free RAM is 58%.";
      } else if (lower.includes("kiểm duyệt") || lower.includes("flag") || lower.includes("report")) {
        aiText = lang === "vi"
          ? "Hiện tại có 8 nội dung bị AI gắn cờ cần phê duyệt và 24 phản hồi người dùng đang chờ xử lý."
          : "There are currently 8 content items flagged by AI awaiting review and 24 user feedback items pending.";
      } else {
        aiText = lang === "vi"
          ? "Hệ thống T-GUARD đang hoạt động ổn định ở chế độ tối ưu. Uptime đạt 99.98%. Bạn có muốn tôi xuất báo cáo vận hành tuần này?"
          : "T-GUARD system is operating stably in optimal mode. Uptime is 99.98%. Would you like me to export this week's operational report?";
      }
      setMessages(prev => [...prev, { sender: "ai", text: aiText }]);
    }, 800);
  };

  return (
    <div style={{ background:"#0A0F1E", flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 18px", flexShrink:0 }}>
        <AdminBackBtn label={lang === "vi" ? "Trang chủ" : "Home"} onBack={() => navigate("admin-home")} />
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:40, height:40, borderRadius:20, background:"rgba(255,107,107,0.15)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Brain style={{ width:20, height:20, color:"#FF6B6B" }} />
          </div>
          <div>
            <div style={{ fontSize:18, fontWeight:800, color:"#FFF" }}>{lang === "vi" ? "Trợ lý Quản trị AI" : "AI System Admin"}</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)" }}>{lang === "vi" ? "Trợ lý vận hành tự động" : "Automated Operations Assistant"}</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:"auto", padding:16, display:"flex", flexDirection:"column", gap:10, scrollbarWidth:"none" }}>
        {messages.map((m, i) => {
          const isUser = m.sender === "user";
          return (
            <div key={i} style={{ display:"flex", justifyContent: isUser ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth:"80%", padding:"10px 14px", borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: isUser ? "linear-gradient(135deg,#FF6B6B,#CC3333)" : "#131825",
                border: isUser ? "none" : "1px solid rgba(255,255,255,0.05)",
                color:"#FFF", fontSize:13, lineHeight:1.45
              }}>{m.text}</div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div style={{ padding:"10px 14px 14px", background:"#131825", borderTop:"1px solid rgba(255,255,255,0.08)", display:"flex", gap:10, alignItems:"center" }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()}
          placeholder={lang === "vi" ? "Hỏi Trợ lý AI..." : "Ask AI Assistant..."}
          style={{ flex:1, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:22, padding:"10px 16px", color:"#FFF", fontSize:13, fontFamily:"inherit", outline:"none" }} />
        <button onClick={send} style={{ width:40, height:40, borderRadius:20, background:"linear-gradient(135deg,#FF6B6B,#CC3333)", border:"none", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <Send style={{ width:17, height:17, color:"#FFF" }} />
        </button>
      </div>
    </div>
  );
}

function AdminProfileScreen({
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
  profiles: Record<Role, UserProfile>;
  updateProfile: (role: Role, updated: Partial<UserProfile>) => void;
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
  const prof = profiles.admin || { name: "Admin T-GUARD", email: "admin@tguard.com", phone: "0900000000", avatar: "👑" };
  const [name, setName] = useState(prof.name);
  const [email, setEmail] = useState(prof.email);
  const [phone, setPhone] = useState(prof.phone);

  const save = () => {
    updateProfile("admin", { name, email, phone });
  };

  return (
    <div style={{ background:"#0A0F1E", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#0A2540,#1A1A3E)", padding:"54px 18px 24px", textAlign:"center", borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ width:70, height:70, borderRadius:35, background:"rgba(255,107,107,0.15)", border:"2px solid #FF6B6B", display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, margin:"0 auto 12px" }}>👑</div>
        <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{prof.name}</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)", marginTop:4 }}>{lang === "vi" ? "Tài khoản Quản trị tối cao" : "Super Administrator Account"}</div>
      </div>

      <div style={{ padding:16 }}>
        {/* Info form */}
        <div style={{ background:"#131825", borderRadius:16, padding:16, marginBottom:16, border:"1px solid rgba(255,255,255,0.06)", display:"flex", flexDirection:"column", gap:12 }}>
          <div style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.4)", textTransform:"uppercase" }}>{lang === "vi" ? "Thông tin cá nhân" : "Personal Information"}</div>
          <div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", marginBottom:4 }}>{lang === "vi" ? "Họ và tên" : "Full Name"}</div>
            <input value={name} onChange={e => setName(e.target.value)} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 12px", color:"#FFF", fontSize:14, fontFamily:"inherit" }} />
          </div>
          <div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", marginBottom:4 }}>Email</div>
            <input value={email} onChange={e => setEmail(e.target.value)} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 12px", color:"#FFF", fontSize:14, fontFamily:"inherit" }} />
          </div>
          <div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", marginBottom:4 }}>{lang === "vi" ? "Số điện thoại" : "Phone"}</div>
            <input value={phone} onChange={e => setPhone(e.target.value)} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 12px", color:"#FFF", fontSize:14, fontFamily:"inherit" }} />
          </div>
          <button onClick={save} style={{ height:40, background:"#FF6B6B", border:"none", borderRadius:10, color:"#FFF", fontWeight:600, cursor:"pointer", fontSize:13 }}>
            {lang === "vi" ? "Lưu thay đổi" : "Save Changes"}
          </button>
        </div>

        {/* Shared Settings */}
        <div style={{ background:"#131825", borderRadius:16, padding:16, marginBottom:16, border:"1px solid rgba(255,255,255,0.06)", display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.4)", textTransform:"uppercase" }}>{lang === "vi" ? "Cấu hình hệ thống" : "System Settings"}</div>

          {/* Dark Mode */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:13, fontWeight:600, color:"#FFF" }}>{lang === "vi" ? "Chế độ tối" : "Dark Mode"}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{lang === "vi" ? "Bật giao diện tối toàn hệ thống" : "Enable system-wide dark UI"}</div>
            </div>
            <button onClick={() => setTheme?.(theme === "dark" ? "light" : "dark")} style={{ width:44, height:24, borderRadius:12, background: theme === "dark" ? "#FF6B6B" : "rgba(255,255,255,0.1)", border:"none", cursor:"pointer", position:"relative" }}>
              <div style={{ position:"absolute", top:2, left: theme === "dark" ? 22 : 2, width:20, height:20, borderRadius:10, background:"#FFF", transition:"left 0.2s" }} />
            </button>
          </div>

          {/* Offline Mode */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:13, fontWeight:600, color:"#FFF" }}>{lang === "vi" ? "Chế độ ngoại tuyến" : "Offline Mode"}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{lang === "vi" ? "Mô phỏng ngắt kết nối internet" : "Simulate internet disconnection"}</div>
            </div>
            <button onClick={() => setIsOffline?.(!isOffline)} style={{ width:44, height:24, borderRadius:12, background: isOffline ? "#FF6B6B" : "rgba(255,255,255,0.1)", border:"none", cursor:"pointer", position:"relative" }}>
              <div style={{ position:"absolute", top:2, left: isOffline ? 22 : 2, width:20, height:20, borderRadius:10, background:"#FFF", transition:"left 0.2s" }} />
            </button>
          </div>

          {/* Face ID */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:13, fontWeight:600, color:"#FFF" }}>{lang === "vi" ? "Xác thực Face ID" : "Face ID Authentication"}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{lang === "vi" ? "Yêu cầu Face ID khi đổi vai trò" : "Require Face ID when switching roles"}</div>
            </div>
            <button onClick={() => setIsFaceIdEnabled(isFaceIdEnabled)} style={{ width:44, height:24, borderRadius:12, background: isFaceIdEnabled ? "#FF6B6B" : "rgba(255,255,255,0.1)", border:"none", cursor:"pointer", position:"relative" }}>
              <div style={{ position:"absolute", top:2, left: isFaceIdEnabled ? 22 : 2, width:20, height:20, borderRadius:10, background:"#FFF", transition:"left 0.2s" }} />
            </button>
          </div>

          {/* Language */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:13, fontWeight:600, color:"#FFF" }}>{lang === "vi" ? "Ngôn ngữ" : "Language"}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{lang === "vi" ? "Chọn ngôn ngữ hiển thị" : "Select display language"}</div>
            </div>
            <button onClick={() => setLang?.(lang === "vi" ? "en" : "vi")} style={{ padding:"4px 10px", borderRadius:8, background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.2)", color:"#FFF", fontSize:11, fontWeight:700, cursor:"pointer" }}>
              {lang === "vi" ? "🇻🇳 Tiếng Việt" : "🌐 English"}
            </button>
          </div>
        </div>

        {/* Logout */}
        <button onClick={onLogout} style={{ width:"100%", height:48, borderRadius:12, background:"rgba(255,59,48,0.15)", border:"1.5px solid rgba(255,59,48,0.3)", cursor:"pointer", color:"#FF3B30", fontSize:14, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>
          {lang === "vi" ? "Đăng xuất" : "Log Out"}
        </button>
      </div>
    </div>
  );
}

// ─── Admin App ─────────────────────────────────────────────────────────────────
export default function AdminApp({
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
  setTheme?: (t: Theme) => void;
  lang: Language;
  setLang?: (l: Language) => void;
  isOffline?: boolean;
  setIsOffline?: (o: boolean) => void;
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
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [stack, setStack] = useState<AdminScreen[]>(["admin-home"]);
  const screen = stack[stack.length - 1];

  const navigate = (s: AdminScreen, t?: AdminTab) => {
    if (t) setTab(t);
    setStack(prev => [...prev, s]);
  };
  const handleTab = (t: AdminTab) => {
    setTab(t);
    const map: Record<AdminTab, AdminScreen> = { dashboard:"admin-home", users:"user-management", security:"security-hub", system:"global-notifications", profile:"admin-profile" };
    setStack([map[t]]);
  };

  const renderScreen = () => {
    switch(screen) {
      case "admin-home":           return <AdminHomeScreen navigate={navigate} theme={theme} lang={lang} isOffline={isOffline} notifications={notifications}/>;
      case "user-management":      return <UserManagementScreen navigate={navigate}/>;
      case "user-detail":          return <UserDetailScreen navigate={navigate}/>;
      case "role-management":      return <RoleManagementScreen navigate={navigate}/>;
      case "content-moderation":   return <ContentModerationScreen navigate={navigate}/>;
      case "website-blacklist":    return <WebsiteBlacklistScreen navigate={navigate}/>;
      case "keyword-blacklist":    return <KeywordBlacklistScreen navigate={navigate}/>;
      case "security-hub":         return <SecurityHubScreen navigate={navigate}/>;
      case "security-analytics":   return <SecurityAnalyticsScreen navigate={navigate}/>;
      case "risk-detection":       return <RiskDetectionScreen navigate={navigate}/>;
      case "global-notifications": return <GlobalNotificationsScreen navigate={navigate}/>;
      case "feedback-management":  return <FeedbackManagementScreen navigate={navigate}/>;
      case "admin-reports":        return <AdminReportsScreen navigate={navigate}/>;
      case "admin-chat":           return <AdminChatScreen lang={lang} chats={chats} sendMessage={sendMessage} profiles={profiles} onBack={() => setStack(p => p.filter(x => x !== "admin-chat"))}/>;
      case "admin-notifications":  return <AdminNotificationCenterScreen notifications={notifications} markNotificationRead={markNotificationRead} markAllNotificationsRead={markAllNotificationsRead} navigate={navigate} lang={lang}/>;
      case "ai-system-admin":      return <AISystemAdminScreen navigate={navigate} lang={lang} isOffline={isOffline}/>;
      case "admin-profile":        return (
        <AdminProfileScreen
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
      default:                     return <AdminHomeScreen navigate={navigate} theme={theme} lang={lang} isOffline={isOffline} notifications={notifications}/>;
    }
  };

  const isChat = screen === "admin-chat";

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", overflow:"hidden", background:"#0A0F1E" }}>
      <motion.div key={screen} initial={{ opacity:0, x:16 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.22, ease:[0.25,0.46,0.45,0.94] }} style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
        {renderScreen()}
      </motion.div>
      {!isChat && <AdminTabBar tab={tab} onTab={handleTab}/>}
    </div>
  );
}
