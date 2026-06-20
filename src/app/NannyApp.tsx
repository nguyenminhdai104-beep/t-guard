import React from "react";
import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import {
  Home, Users, BookOpen, Bell, Camera, MessageCircle, AlertTriangle,
  Clock, Check, CheckCircle, Plus, X, ChevronRight, ChevronLeft,
  Phone, Send, Image, Upload, Pencil, Trash2,
  Heart, Shield, Activity, MapPin, Calendar,
  Smile, Frown, Meh, Star, Sun,
} from "lucide-react";
import type { Theme, NannyScreen, NannyTab, Language, NotificationItem, ChatMessage, UserProfile, Role } from "./shared";
import { HomeBar } from "./shared";

// ─── Data ─────────────────────────────────────────────────────────────────────
const NANNY_CHILDREN = [
  { id:"c1", name:"Nguyễn Minh Khoa", age:9, avatar:"🦊", grade:"Lớp 3",
    parent:"Nguyễn Thị Lan", parentPhone:"0901 234 567", parentAvatar:"👩",
    status:"present" as const, checkIn:"07:15", checkOut:null as string|null,
    health:"Tốt", allergies:"Không có", notes:"Thích ăn cơm, năng động", color:"#34C759",
    mood:"happy" as const, weight:"28kg", height:"130cm" },
  { id:"c2", name:"Trần Bảo An", age:7, avatar:"🐼", grade:"Lớp 2",
    parent:"Trần Văn Nam", parentPhone:"0912 345 678", parentAvatar:"👨",
    status:"present" as const, checkIn:"07:30", checkOut:null as string|null,
    health:"Ho nhẹ", allergies:"Dị ứng đậu phộng", notes:"Rất ngoan, nhút nhát", color:"#007AFF",
    mood:"sad" as const, weight:"24kg", height:"122cm" },
  { id:"c3", name:"Lê Minh Tú", age:8, avatar:"🐸", grade:"Lớp 3",
    parent:"Lê Thị Mai", parentPhone:"0923 456 789", parentAvatar:"👩",
    status:"absent" as const, checkIn:null as string|null, checkOut:null as string|null,
    health:"Tốt", allergies:"Không có", notes:"Hay nghịch ngợm", color:"#AF52DE",
    mood:"happy" as const, weight:"26kg", height:"126cm" },
];

const DIARY_ENTRIES = [
  { id:"d1", childId:"c1", childName:"Minh Khoa", childAvatar:"🦊", type:"meal",
    title:"Bữa sáng",     desc:"Ăn hết 1 bát cơm và 1 quả trứng luộc. Rất ngon miệng!", time:"07:45", emoji:"🍳", mood:"happy",  alert:false },
  { id:"d2", childId:"c2", childName:"Bảo An",    childAvatar:"🐼", type:"activity",
    title:"Vẽ tranh",     desc:"Vẽ bức tranh gia đình rất đẹp, sáng tạo tốt.",           time:"09:15", emoji:"🎨", mood:"excited",alert:false },
  { id:"d3", childId:"c1", childName:"Minh Khoa", childAvatar:"🦊", type:"sleep",
    title:"Ngủ trưa",     desc:"Ngủ ngon trong 1.5 giờ, dậy vui vẻ.",                    time:"12:00", emoji:"😴", mood:"happy",  alert:false },
  { id:"d4", childId:"c2", childName:"Bảo An",    childAvatar:"🐼", type:"health",
    title:"Sức khỏe",     desc:"Bảo An ho nhẹ, đã cho uống thuốc ho theo đơn bác sĩ.",   time:"14:00", emoji:"💊", mood:"sick",   alert:true  },
  { id:"d5", childId:"c1", childName:"Minh Khoa", childAvatar:"🦊", type:"meal",
    title:"Bữa trưa",     desc:"Ăn hết cơm, uống sữa đầy đủ. Xin thêm cơm!",            time:"11:30", emoji:"🍚", mood:"happy",  alert:false },
];

const ACTIVITIES_DATA = [
  { id:"a1", time:"07:00", title:"Đón trẻ",          emoji:"👋", done:true,  children:["c1","c2"] },
  { id:"a2", time:"07:30", title:"Bữa sáng",          emoji:"🍳", done:true,  children:["c1","c2"] },
  { id:"a3", time:"09:00", title:"Hoạt động sáng",    emoji:"🎨", done:true,  children:["c1","c2"] },
  { id:"a4", time:"10:30", title:"Ăn nhẹ",            emoji:"🍎", done:true,  children:["c1","c2"] },
  { id:"a5", time:"11:30", title:"Bữa trưa",          emoji:"🍚", done:true,  children:["c1","c2"] },
  { id:"a6", time:"12:00", title:"Ngủ trưa",          emoji:"😴", done:true,  children:["c1","c2"] },
  { id:"a7", time:"14:00", title:"Thức giấc & vệ sinh",emoji:"⏰",done:true,  children:["c1","c2"] },
  { id:"a8", time:"15:00", title:"Hoạt động chiều",   emoji:"🎮", done:false, children:["c1","c2"] },
  { id:"a9", time:"16:30", title:"Ăn nhẹ chiều",      emoji:"🍪", done:false, children:["c1","c2"] },
  { id:"a10",time:"17:30", title:"Trả trẻ",           emoji:"👪", done:false, children:["c1","c2"] },
];

const NANNY_CONVOS = [
  { id:"cv1", childName:"Minh Khoa", childAvatar:"🦊",
    parentName:"Nguyễn Thị Lan", parentAvatar:"👩",
    lastMsg:"Con ăn hôm nay có ngoan không ạ?", time:"14:30", unread:2,
    messages:[
      { from:"parent", text:"Cô ơi, hôm nay bé Khoa có ăn ngoan không ạ?",    time:"14:30" },
      { from:"nanny",  text:"Bé ăn rất ngoan ạ! Ăn hết 2 bát cơm cả ngày 😊", time:"14:32" },
      { from:"parent", text:"Cảm ơn cô nhiều ạ! Cô có nhớ không cho bé ăn đồ chua nhé.", time:"14:33" },
    ]},
  { id:"cv2", childName:"Bảo An",    childAvatar:"🐼",
    parentName:"Trần Văn Nam",   parentAvatar:"👨",
    lastMsg:"Cảm ơn cô đã thông báo về bé ạ!",  time:"14:05", unread:0,
    messages:[
      { from:"nanny",  text:"Anh ơi, Bảo An hôm nay ho nhẹ. Em đã cho uống thuốc theo đơn rồi ạ.", time:"14:00" },
      { from:"parent", text:"Ôi, cảm ơn cô đã thông báo! Vậy tôi ghé đón sớm hơn một chút nhé.", time:"14:05" },
    ]},
];

const MEDIA_PHOTOS = [
  { id:"p1", emoji:"🖼️", caption:"Bé Khoa vẽ tranh buổi sáng",    child:"Minh Khoa", time:"09:20", shared:true  },
  { id:"p2", emoji:"📸", caption:"Bé An đang ăn trưa ngoan ngoãn", child:"Bảo An",    time:"11:35", shared:true  },
  { id:"p3", emoji:"🖼️", caption:"Các bé ngủ trưa",                child:"Tất cả",    time:"12:10", shared:false },
  { id:"p4", emoji:"📸", caption:"Hoạt động vẽ nhóm",              child:"Tất cả",    time:"09:30", shared:false },
];

const EMERGENCY_TYPES = [
  { id:"medical",      label:"Y tế khẩn",    emoji:"🏥", color:"#FF3B30", desc:"Bé bị thương, bệnh cấp tính" },
  { id:"safety",       label:"An toàn",      emoji:"🛡️", color:"#FF9500", desc:"Bé không tìm thấy, sự cố" },
  { id:"behavioral",   label:"Hành vi",      emoji:"⚠️", color:"#FFCC00", desc:"Hành vi bất thường nghiêm trọng" },
  { id:"fire",         label:"Cháy/Hỏa hoạn",emoji:"🔥", color:"#FF6B6B", desc:"Khói, lửa, cần sơ tán" },
];

const DIARY_TYPES = [
  { id:"meal",     label:"Bữa ăn",    emoji:"🍽️", color:"#FF9500" },
  { id:"sleep",    label:"Giấc ngủ",  emoji:"😴", color:"#AF52DE" },
  { id:"activity", label:"Hoạt động", emoji:"🎨", color:"#34C759" },
  { id:"health",   label:"Sức khỏe",  emoji:"💊", color:"#FF3B30" },
  { id:"note",     label:"Ghi chú",   emoji:"📝", color:"#007AFF" },
];

// ─── Components ───────────────────────────────────────────────────────────────
const NANNY_C = "#FF9500";

function NannyTabBar({ tab, onTab }: { tab: NannyTab; onTab: (t: NannyTab) => void }) {
  const tabs: { id: NannyTab; Icon: React.ElementType; label: string }[] = [
    { id:"home",     Icon:Home,           label:"Trang chủ" },
    { id:"children", Icon:Users,          label:"Trẻ em"    },
    { id:"diary",    Icon:BookOpen,       label:"Nhật ký"   },
    { id:"comm",     Icon:MessageCircle,  label:"Liên hệ"   },
    { id:"profile",  Icon:Heart,          label:"Hồ sơ"     },
  ];
  return (
    <div style={{ display:"flex", background:"rgba(255,255,255,0.97)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(0,0,0,0.08)", padding:"8px 0 0", flexShrink:0 }}>
      {tabs.map(t => {
        const active = tab === t.id;
        return (
          <button key={t.id} onClick={() => onTab(t.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, background:"none", border:"none", cursor:"pointer", padding:"4px 0 12px", fontFamily:"inherit" }}
            onPointerDown={e => { (e.currentTarget as HTMLButtonElement).style.transform="scale(0.9)"; }}
            onPointerUp={e => { (e.currentTarget as HTMLButtonElement).style.transform="scale(1)"; }}>
            <div style={{ width:42, height:28, borderRadius:14, background:active?`${NANNY_C}18`:"transparent", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <t.Icon style={{ width:21, height:21, color:active?NANNY_C:"#8E8E93" }}/>
            </div>
            <span style={{ fontSize:10, fontWeight:active?700:400, color:active?NANNY_C:"#8E8E93" }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function StatusBadge({ status }: { status:"present"|"absent"|"checked-out" }) {
  const cfg = {
    present:     { bg:"rgba(52,199,89,0.12)",  color:"#34C759", label:"Có mặt"   },
    absent:      { bg:"rgba(142,142,147,0.12)",color:"#8E8E93", label:"Vắng mặt" },
    "checked-out":{ bg:"rgba(90,200,250,0.12)",color:"#5AC8FA", label:"Đã về"    },
  };
  const c = cfg[status];
  return <span style={{ fontSize:10, fontWeight:700, color:c.color, background:c.bg, padding:"3px 9px", borderRadius:10 }}>{c.label}</span>;
}

function MoodEmoji({ mood }: { mood:string }) {
  return <span style={{ fontSize:16 }}>{mood==="happy"?"😊":mood==="sad"?"😔":mood==="excited"?"🤩":mood==="sick"?"🤒":"😐"}</span>;
}

function NannyHdrBtn({ label, emoji, onClick, color="#FFF" }: { label:string; emoji:string; onClick:()=>void; color?:string }) {
  return (
    <button onClick={onClick} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5, padding:"10px 12px", background:"rgba(255,255,255,0.18)", borderRadius:16, border:"1.5px solid rgba(255,255,255,0.3)", cursor:"pointer", backdropFilter:"blur(8px)", minWidth:70, fontFamily:"inherit" }}
      onPointerDown={e => { (e.currentTarget as HTMLButtonElement).style.transform="scale(0.93)"; }}
      onPointerUp={e => { (e.currentTarget as HTMLButtonElement).style.transform="scale(1)"; }}>
      <span style={{ fontSize:22 }}>{emoji}</span>
      <span style={{ fontSize:10, fontWeight:600, color, whiteSpace:"nowrap" }}>{label}</span>
    </button>
  );
}

// ─── Screens ──────────────────────────────────────────────────────────────────

function NannyHomeScreen({ navigate, notifications, profiles }: { navigate: (s: NannyScreen, t?: NannyTab) => void; notifications: NotificationItem[]; profiles: Record<Role, UserProfile> }) {
  const present = NANNY_CHILDREN.filter(c => c.status === "present");
  const done = ACTIVITIES_DATA.filter(a => a.done).length;
  const next = ACTIVITIES_DATA.find(a => !a.done);
  const now = new Date();
  const greeting = now.getHours() < 12 ? "Buổi sáng tốt lành" : now.getHours() < 18 ? "Buổi chiều vui vẻ" : "Buổi tối bình an";
  const nannyNotes = notifications.filter(n => n.role === "nanny" || n.role === "all");
  const unreadCount = nannyNotes.filter(n => !n.read).length;

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      {/* Header */}
      <div style={{ background:`linear-gradient(145deg,#FF6B00 0%,${NANNY_C} 55%,#FFCC00 100%)`, padding:"52px 20px 24px", borderRadius:"0 0 28px 28px" }}>
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:18 }}>
          <div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.75)", letterSpacing:0.5 }}>{greeting} ☀️</div>
            <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginTop:2 }}>{profiles?.nanny?.name || "Pham Thi Lan"}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.8)", marginTop:2 }}>
              {now.toLocaleDateString("vi-VN",{weekday:"long",day:"2-digit",month:"2-digit",year:"numeric"})}
            </div>
          </div>
          <div style={{ display:"flex", gap:8, alignItems: "center" }}>
            <button onClick={() => navigate("emergency-alerts","comm")} style={{ height:36, paddingLeft:12, paddingRight:12, borderRadius:18, background:"rgba(255,59,48,0.25)", border:"1.5px solid rgba(255,255,255,0.4)", cursor:"pointer", display:"flex", alignItems:"center", gap:5 }}>
              <AlertTriangle style={{ width:15, height:15, color:"#FFF" }}/>
              <span style={{ fontSize:12, fontWeight:700, color:"#FFF" }}>Khẩn cấp</span>
            </button>
            <button onClick={() => navigate("nanny-notifications")} style={{ width:36, height:36, borderRadius:18, background:"rgba(255,255,255,0.18)", border:"1.5px solid rgba(255,255,255,0.3)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
              <Bell style={{ width:18, height:18, color:"#FFF" }}/>
              {unreadCount > 0 && (
                <div style={{ position:"absolute", top:-2, right:-2, width:14, height:14, borderRadius:7, background:"#FF3B30", border:"2.5px solid #FF9500", display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, color:"#FFF", fontWeight:"bold" }}>
                  {unreadCount}
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:18 }}>
          {[
            { val:`${present.length}/${NANNY_CHILDREN.length}`, label:"Trẻ có mặt", emoji:"👶" },
            { val:`${done}/${ACTIVITIES_DATA.length}`, label:"Hoạt động", emoji:"✅" },
            { val:"0", label:"Cảnh báo", emoji:"🛡️" },
          ].map(s => (
            <div key={s.label} style={{ background:"rgba(255,255,255,0.18)", borderRadius:14, padding:"10px 8px", textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:800, color:"#FFF" }}>{s.val}</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.8)", marginTop:2 }}>{s.emoji} {s.label}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div style={{ display:"flex", gap:8 }}>
          <NannyHdrBtn label="Check-in" emoji="📋" onClick={() => navigate("check-in","children")}/>
          <NannyHdrBtn label="Nhật ký" emoji="📖" onClick={() => navigate("diary-new","diary")}/>
          <NannyHdrBtn label="Ảnh/Video" emoji="📷" onClick={() => navigate("media-upload","comm")}/>
          <NannyHdrBtn label="Nhắn tin" emoji="💬" onClick={() => navigate("parent-comm","comm")}/>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Children overview */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>Trẻ hôm nay</div>
          <button onClick={() => navigate("child-tracking","children")} style={{ background:"none", border:"none", cursor:"pointer", color:NANNY_C, fontSize:13, fontWeight:600, fontFamily:"inherit" }}>Xem tất cả →</button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:9, marginBottom:16 }}>
          {NANNY_CHILDREN.map(c => (
            <button key={c.id} onClick={() => navigate("child-detail","children")} style={{ display:"flex", alignItems:"center", gap:12, padding:"13px 14px", background:"#FFF", borderRadius:16, border:`2px solid ${c.status==="present"?c.color+"30":"rgba(0,0,0,0.05)"}`, cursor:"pointer", textAlign:"left", fontFamily:"inherit", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ width:46, height:46, borderRadius:23, background:`${c.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{c.avatar}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:3 }}>
                  <span style={{ fontSize:14, fontWeight:700, color:"#000" }}>{c.name}</span>
                  <StatusBadge status={c.status==="present"?"present":"absent"}/>
                </div>
                <div style={{ fontSize:11, color:"#8E8E93" }}>
                  {c.status==="present" ? `Điểm danh ${c.checkIn} · ${c.health}` : "Chưa đến hôm nay"}
                </div>
              </div>
              <MoodEmoji mood={c.mood}/>
              <ChevronRight style={{ width:16, height:16, color:"#D1D1D6" }}/>
            </button>
          ))}
        </div>

        {/* Next activity */}
        {next && (
          <div style={{ background:`linear-gradient(135deg,${NANNY_C},#FF6B00)`, borderRadius:20, padding:"16px 18px", marginBottom:16, boxShadow:`0 4px 20px ${NANNY_C}30` }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.8)", marginBottom:4 }}>TIẾP THEO</div>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <span style={{ fontSize:32 }}>{next.emoji}</span>
              <div>
                <div style={{ fontSize:16, fontWeight:700, color:"#FFF" }}>{next.title}</div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,0.85)" }}>🕐 {next.time}</div>
              </div>
              <button onClick={() => navigate("daily-activities","diary")} style={{ marginLeft:"auto", height:34, paddingLeft:14, paddingRight:14, borderRadius:17, background:"rgba(255,255,255,0.25)", border:"1.5px solid rgba(255,255,255,0.5)", cursor:"pointer", color:"#FFF", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>Xem lịch</button>
            </div>
          </div>
        )}

        {/* Recent diary */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>Nhật ký gần đây</div>
          <button onClick={() => navigate("care-diary","diary")} style={{ background:"none", border:"none", cursor:"pointer", color:NANNY_C, fontSize:13, fontWeight:600, fontFamily:"inherit" }}>Xem tất cả →</button>
        </div>
        {DIARY_ENTRIES.slice(0,3).map(e => (
          <div key={e.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 14px", background:"#FFF", borderRadius:14, marginBottom:8, border:`1.5px solid ${e.alert?"rgba(255,59,48,0.25)":"rgba(0,0,0,0.05)"}`, boxShadow:"0 1px 6px rgba(0,0,0,0.04)" }}>
            <span style={{ fontSize:22 }}>{e.emoji}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#000" }}>{e.title} – {e.childName}</div>
              <div style={{ fontSize:11, color:"#8E8E93", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:200 }}>{e.desc}</div>
            </div>
            <span style={{ fontSize:11, color:"#C7C7CC" }}>{e.time}</span>
            {e.alert && <div style={{ width:8, height:8, borderRadius:4, background:"#FF3B30" }}/>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ChildTrackingScreen({ navigate }: { navigate: (s: NannyScreen) => void }) {
  const present = NANNY_CHILDREN.filter(c => c.status==="present").length;
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#FF6B00,${NANNY_C})`, padding:"52px 20px 24px" }}>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Trẻ hôm nay 👶</div>
        <div style={{ display:"flex", gap:10 }}>
          {[{val:`${present}`,label:"Có mặt",color:"#A5FF78"},{val:`${NANNY_CHILDREN.filter(c=>c.status==="absent").length}`,label:"Vắng mặt",color:"rgba(255,255,255,0.6)"},{val:`${NANNY_CHILDREN.length}`,label:"Tổng",color:"#FFF"}].map(s=>(
            <div key={s.label} style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px 8px", textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:700, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.8)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ display:"flex", gap:8, marginBottom:12 }}>
          <button onClick={() => navigate("check-in")} style={{ flex:1, height:44, borderRadius:14, background:`linear-gradient(135deg,${NANNY_C},#FF6B00)`, border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8, boxShadow:`0 4px 14px ${NANNY_C}40` }}>
            <CheckCircle style={{ width:17, height:17 }}/> Điểm danh vào
          </button>
          <button onClick={() => navigate("check-out")} style={{ flex:1, height:44, borderRadius:14, background:"#FFF", border:`1.5px solid ${NANNY_C}`, cursor:"pointer", color:NANNY_C, fontSize:14, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            <Check style={{ width:17, height:17 }}/> Điểm danh ra
          </button>
        </div>
        {NANNY_CHILDREN.map(c => (
          <button key={c.id} onClick={() => navigate("child-detail")} style={{ width:"100%", display:"flex", alignItems:"center", gap:14, padding:"15px 16px", background:"#FFF", borderRadius:18, border:`2px solid ${c.status==="present"?c.color+"30":"rgba(0,0,0,0.05)"}`, cursor:"pointer", marginBottom:10, textAlign:"left", fontFamily:"inherit", boxShadow:"0 2px 10px rgba(0,0,0,0.05)" }}>
            <div style={{ position:"relative" }}>
              <div style={{ width:52, height:52, borderRadius:26, background:`${c.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, flexShrink:0 }}>{c.avatar}</div>
              <div style={{ position:"absolute", bottom:0, right:0, width:16, height:16, borderRadius:8, background:c.status==="present"?"#34C759":"#8E8E93", border:"2px solid #FFF" }}/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15, fontWeight:700, color:"#000", marginBottom:3 }}>{c.name}</div>
              <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:3 }}>
                <StatusBadge status={c.status==="present"?"present":"absent"}/>
                <span style={{ fontSize:11, color:"#8E8E93" }}>{c.grade} · {c.age} tuổi</span>
              </div>
              <div style={{ fontSize:11, color:"#8E8E93" }}>
                {c.status==="present" ? `⏰ Vào ${c.checkIn} · ${c.parentAvatar} ${c.parent}` : `${c.parentAvatar} ${c.parent} · ${c.parentPhone}`}
              </div>
              {c.allergies !== "Không có" && (
                <div style={{ fontSize:10, fontWeight:600, color:"#FF3B30", background:"rgba(255,59,48,0.1)", padding:"2px 7px", borderRadius:7, display:"inline-block", marginTop:3 }}>⚠️ {c.allergies}</div>
              )}
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:5 }}>
              <MoodEmoji mood={c.mood}/>
              <ChevronRight style={{ width:16, height:16, color:"#D1D1D6" }}/>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ChildDetailScreen({ navigate }: { navigate: (s: NannyScreen) => void }) {
  const c = NANNY_CHILDREN[0];
  const childDiary = DIARY_ENTRIES.filter(e => e.childId === c.id);
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#FF6B00,${NANNY_C})`, padding:"52px 20px 24px" }}>
        <button onClick={() => navigate("child-tracking")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.18)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
          <ChevronLeft style={{ width:15, height:15 }}/> Trẻ em
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:64, height:64, borderRadius:32, background:"rgba(255,255,255,0.22)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, border:"2.5px solid rgba(255,255,255,0.5)" }}>{c.avatar}</div>
          <div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>{c.name}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.85)" }}>{c.grade} · {c.age} tuổi · {c.weight} · {c.height}</div>
            <div style={{ display:"flex", gap:6, marginTop:6 }}>
              <StatusBadge status={c.status==="present"?"present":"absent"}/>
              <span style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.9)", background:"rgba(255,255,255,0.18)", padding:"2px 8px", borderRadius:8 }}>Vào {c.checkIn}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Health info */}
        {c.allergies !== "Không có" && (
          <div style={{ background:"rgba(255,59,48,0.08)", borderRadius:16, padding:"12px 14px", marginBottom:12, border:"1.5px solid rgba(255,59,48,0.2)", display:"flex", alignItems:"center", gap:10 }}>
            <AlertTriangle style={{ width:18, height:18, color:"#FF3B30", flexShrink:0 }}/>
            <div><div style={{ fontSize:13, fontWeight:700, color:"#FF3B30" }}>Dị ứng</div><div style={{ fontSize:12, color:"#6C6C70" }}>{c.allergies}</div></div>
          </div>
        )}

        {/* Contact parent */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"14px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.05)", display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:42, height:42, borderRadius:21, background:"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{c.parentAvatar}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>{c.parent} (Phụ huynh)</div>
            <div style={{ fontSize:12, color:"#8E8E93" }}>{c.parentPhone}</div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={() => {}} style={{ width:38, height:38, borderRadius:19, background:`${NANNY_C}15`, border:`1px solid ${NANNY_C}30`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Phone style={{ width:17, height:17, color:NANNY_C }}/>
            </button>
            <button onClick={() => navigate("chat-thread")} style={{ width:38, height:38, borderRadius:19, background:"rgba(0,122,255,0.1)", border:"1px solid rgba(0,122,255,0.2)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <MessageCircle style={{ width:17, height:17, color:"#007AFF" }}/>
            </button>
          </div>
        </div>

        {/* Today's timeline */}
        <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:10 }}>Hôm nay – {c.name}</div>
        {childDiary.map((e, i) => (
          <div key={e.id} style={{ display:"flex", gap:10, marginBottom:12 }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
              <div style={{ width:36, height:36, borderRadius:18, background:DIARY_TYPES.find(t=>t.id===e.type)?.color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{e.emoji}</div>
              {i < childDiary.length-1 && <div style={{ width:2, flex:1, background:"#E5E5EA", marginTop:4, marginBottom:-4 }}/>}
            </div>
            <div style={{ flex:1, background:"#FFF", borderRadius:14, padding:"11px 13px", border:`1.5px solid ${e.alert?"rgba(255,59,48,0.25)":"rgba(0,0,0,0.05)"}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                <span style={{ fontSize:13, fontWeight:700, color:"#000" }}>{e.title}</span>
                <span style={{ fontSize:11, color:"#8E8E93" }}>{e.time}</span>
              </div>
              <div style={{ fontSize:12, color:"#6C6C70", lineHeight:1.4 }}>{e.desc}</div>
              {e.alert && <div style={{ fontSize:10, fontWeight:700, color:"#FF3B30", marginTop:5 }}>⚠️ Đã thông báo phụ huynh</div>}
            </div>
          </div>
        ))}

        <button onClick={() => navigate("diary-new")} style={{ width:"100%", height:48, borderRadius:14, background:`linear-gradient(135deg,${NANNY_C},#FF6B00)`, border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8, boxShadow:`0 4px 14px ${NANNY_C}35`, marginTop:4 }}>
          <Plus style={{ width:18, height:18 }}/> Thêm vào nhật ký
        </button>
      </div>
    </div>
  );
}

function CareDiaryScreen({ navigate }: { navigate: (s: NannyScreen) => void }) {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? DIARY_ENTRIES : DIARY_ENTRIES.filter(e => e.type === filter);
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#FF6B00,${NANNY_C})`, padding:"52px 20px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Nhật ký chăm sóc 📖</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.8)" }}>{new Date().toLocaleDateString("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"})}</div>
          </div>
          <button onClick={() => navigate("diary-new")} style={{ width:40, height:40, borderRadius:20, background:"rgba(255,255,255,0.22)", border:"1.5px solid rgba(255,255,255,0.4)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Plus style={{ width:20, height:20, color:"#FFF" }}/>
          </button>
        </div>
        {/* Type filter */}
        <div style={{ display:"flex", gap:6, marginTop:14, overflowX:"auto", scrollbarWidth:"none" }}>
          {[{id:"all",label:"Tất cả",emoji:"📋"}, ...DIARY_TYPES].map(t => (
            <button key={t.id} onClick={() => setFilter(t.id)} style={{ padding:"5px 12px", borderRadius:14, background:filter===t.id?"rgba(255,255,255,0.9)":"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", fontSize:11, fontWeight:700, color:filter===t.id?NANNY_C:"rgba(255,255,255,0.9)", whiteSpace:"nowrap", fontFamily:"inherit", flexShrink:0 }}>
              {(t as any).emoji} {t.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {filtered.length === 0 && (
          <div style={{ textAlign:"center", padding:"40px 20px", color:"#8E8E93" }}>
            <div style={{ fontSize:40, marginBottom:8 }}>📭</div>
            <div>Chưa có mục nhật ký nào</div>
          </div>
        )}
        {filtered.map(e => {
          const tc = DIARY_TYPES.find(t => t.id===e.type)!;
          return (
            <div key={e.id} style={{ background:"#FFF", borderRadius:18, padding:"14px 16px", marginBottom:10, border:`2px solid ${e.alert?"rgba(255,59,48,0.2)":"rgba(0,0,0,0.05)"}`, boxShadow:"0 2px 10px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
                <div style={{ width:42, height:42, borderRadius:13, background:`${tc.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{e.emoji}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                    <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                      <span style={{ fontSize:14, fontWeight:700, color:"#000" }}>{e.title}</span>
                      <span style={{ fontSize:10, fontWeight:700, color:tc.color, background:`${tc.color}15`, padding:"1px 7px", borderRadius:8 }}>{tc.label}</span>
                      {e.alert && <span style={{ fontSize:10, fontWeight:700, color:"#FF3B30", background:"rgba(255,59,48,0.1)", padding:"1px 7px", borderRadius:8 }}>⚠️ Cảnh báo</span>}
                    </div>
                    <span style={{ fontSize:11, color:"#8E8E93" }}>{e.time}</span>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:5 }}>
                    <span style={{ fontSize:20 }}>{e.childAvatar}</span>
                    <span style={{ fontSize:12, color:NANNY_C, fontWeight:600 }}>{e.childName}</span>
                  </div>
                  <div style={{ fontSize:12, color:"#6C6C70", lineHeight:1.45 }}>{e.desc}</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:8, marginTop:10 }}>
                <button onClick={() => {}} style={{ flex:1, height:32, borderRadius:9, background:"#F2F2F7", border:"none", cursor:"pointer", fontSize:11, fontWeight:600, color:"#6C6C70", fontFamily:"inherit" }}>✏️ Chỉnh sửa</button>
                <button onClick={() => navigate("parent-comm")} style={{ flex:1, height:32, borderRadius:9, background:`${NANNY_C}15`, border:`1px solid ${NANNY_C}25`, cursor:"pointer", fontSize:11, fontWeight:600, color:NANNY_C, fontFamily:"inherit" }}>💬 Gửi PH</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DiaryNewScreen({
  navigate,
  addNotification,
  lang
}: {
  navigate: (s: NannyScreen) => void;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
}) {
  const [child, setChild] = useState("c1");
  const [type, setType] = useState("meal");
  const [notes, setNotes] = useState("");
  const [mood, setMood] = useState("happy");
  const [notify, setNotify] = useState(true);
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    if (notify && addNotification) {
      const targetChild = NANNY_CHILDREN.find(c => c.id === child);
      const childName = targetChild ? targetChild.name : "Con";
      const diaryTypeLabel = DIARY_TYPES.find(d => d.id === type)?.label || "Hoạt động";
      addNotification({
        role: "parent",
        type: "mission",
        title: lang === "vi" ? `Nhật ký mới: ${diaryTypeLabel}` : `New diary entry: ${diaryTypeLabel}`,
        desc: `${childName} - ${notes.slice(0, 50)}${notes.length > 50 ? "..." : ""}`,
        sev: type === "health" ? "warn" : "info"
      });
    }
    setTimeout(() => navigate("care-diary"), 1200);
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#FF6B00,${NANNY_C})`, padding:"52px 20px 20px" }}>
        <button onClick={() => navigate("care-diary")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.18)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
          <ChevronLeft style={{ width:15, height:15 }}/> Nhật ký
        </button>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF" }}>Thêm mục nhật ký ✍️</div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Select child */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#8E8E93", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Chọn trẻ</div>
          <div style={{ display:"flex", gap:8 }}>
            {NANNY_CHILDREN.filter(c => c.status==="present").map(c => (
              <button key={c.id} onClick={() => setChild(c.id)} style={{ flex:1, padding:"10px 8px", borderRadius:14, background:child===c.id?`${c.color}15`:"#F2F2F7", border:`2px solid ${child===c.id?c.color:"transparent"}`, cursor:"pointer", textAlign:"center", fontFamily:"inherit" }}>
                <div style={{ fontSize:24, marginBottom:3 }}>{c.avatar}</div>
                <div style={{ fontSize:10, fontWeight:700, color:child===c.id?c.color:"#6C6C70" }}>{c.name.split(" ").pop()}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Type */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#8E8E93", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Loại ghi chép</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:6 }}>
            {DIARY_TYPES.map(t => (
              <button key={t.id} onClick={() => setType(t.id)} style={{ padding:"10px 4px", borderRadius:12, background:type===t.id?`${t.color}18`:"#F2F2F7", border:`1.5px solid ${type===t.id?t.color:"transparent"}`, cursor:"pointer", textAlign:"center", fontFamily:"inherit" }}>
                <div style={{ fontSize:20, marginBottom:3 }}>{t.emoji}</div>
                <div style={{ fontSize:9, fontWeight:700, color:type===t.id?t.color:"#8E8E93" }}>{t.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Mood */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#8E8E93", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Tâm trạng của bé</div>
          <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
            {[{id:"happy",emoji:"😊",label:"Vui"},{id:"sad",emoji:"😔",label:"Buồn"},{id:"excited",emoji:"🤩",label:"Hứng thú"},{id:"sick",emoji:"🤒",label:"Không khỏe"}].map(m => (
              <button key={m.id} onClick={() => setMood(m.id)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"8px 12px", borderRadius:12, background:mood===m.id?`${NANNY_C}15`:"#F2F2F7", border:`1.5px solid ${mood===m.id?NANNY_C:"transparent"}`, cursor:"pointer", fontFamily:"inherit" }}>
                <span style={{ fontSize:24 }}>{m.emoji}</span>
                <span style={{ fontSize:10, fontWeight:700, color:mood===m.id?NANNY_C:"#8E8E93" }}>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:12, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#8E8E93", letterSpacing:0.5, textTransform:"uppercase", marginBottom:8 }}>Ghi chú chi tiết</div>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Mô tả chi tiết về hoạt động, bữa ăn, sức khỏe của bé..." rows={4} style={{ width:"100%", background:"#F2F2F7", border:"none", outline:"none", borderRadius:12, padding:"10px 12px", fontSize:14, color:"#000", fontFamily:"inherit", resize:"none", boxSizing:"border-box" }}/>
          <div style={{ display:"flex", gap:8, marginTop:8 }}>
            <button onClick={() => {}} style={{ height:34, paddingLeft:12, paddingRight:12, borderRadius:10, background:"#F2F2F7", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, color:"#6C6C70", fontFamily:"inherit", display:"flex", alignItems:"center", gap:5 }}>
              <Camera style={{ width:14, height:14 }}/> Thêm ảnh
            </button>
          </div>
        </div>

        {/* Notify parent */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"14px 16px", marginBottom:16, boxShadow:"0 1px 8px rgba(0,0,0,0.05)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontSize:14, fontWeight:600, color:"#000" }}>Thông báo phụ huynh</div>
            <div style={{ fontSize:11, color:"#8E8E93" }}>Gửi mục này đến ứng dụng phụ huynh</div>
          </div>
          <button onClick={() => setNotify(n => !n)} style={{ width:50, height:28, borderRadius:14, background:notify?NANNY_C:"#E5E5EA", border:"none", cursor:"pointer", position:"relative", transition:"background 0.2s" }}>
            <div style={{ position:"absolute", top:3, left:notify?24:3, width:22, height:22, borderRadius:11, background:"#FFF", transition:"left 0.2s", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }}/>
          </button>
        </div>

        {saved ? (
          <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} style={{ background:"linear-gradient(135deg,#34C759,#1A7A3C)", borderRadius:16, padding:"16px", textAlign:"center" }}>
            <div style={{ fontSize:32, marginBottom:4 }}>✅</div>
            <div style={{ fontSize:15, fontWeight:700, color:"#FFF" }}>Đã lưu nhật ký!</div>
          </motion.div>
        ) : (
          <button onClick={save} style={{ width:"100%", height:52, borderRadius:16, background:`linear-gradient(135deg,${NANNY_C},#FF6B00)`, border:"none", cursor:"pointer", color:"#FFF", fontSize:16, fontWeight:700, fontFamily:"inherit", boxShadow:`0 6px 20px ${NANNY_C}40` }}>
            💾 Lưu nhật ký
          </button>
        )}
      </div>
    </div>
  );
}

function DailyActivitiesScreen({ navigate }: { navigate: (s: NannyScreen) => void }) {
  const [activities, setActivities] = useState(ACTIVITIES_DATA);
  const done = activities.filter(a => a.done).length;
  const pct = Math.round((done / activities.length) * 100);
  const toggle = (id: string) => setActivities(p => p.map(a => a.id===id ? {...a, done:!a.done} : a));

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#FF6B00,${NANNY_C})`, padding:"52px 20px 24px" }}>
        <button onClick={() => navigate("nanny-home")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.18)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
          <ChevronLeft style={{ width:15, height:15 }}/> Trang chủ
        </button>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Lịch hoạt động 📅</div>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
          <div style={{ flex:1, height:8, borderRadius:4, background:"rgba(255,255,255,0.25)" }}>
            <div style={{ width:`${pct}%`, height:"100%", borderRadius:4, background:"#FFF", transition:"width 0.5s" }}/>
          </div>
          <span style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>{pct}%</span>
        </div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.85)" }}>{done}/{activities.length} hoạt động đã hoàn thành</div>
      </div>
      <div style={{ padding:"16px" }}>
        <button onClick={() => {}} style={{ width:"100%", height:44, borderRadius:14, background:"#FFF", border:`1.5px dashed ${NANNY_C}50`, cursor:"pointer", color:NANNY_C, fontSize:14, fontWeight:600, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:14 }}>
          <Plus style={{ width:18, height:18 }}/> Thêm hoạt động mới
        </button>
        {activities.map((a, i) => (
          <div key={a.id} style={{ display:"flex", gap:10, marginBottom:12 }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", width:50 }}>
              <span style={{ fontSize:11, fontWeight:600, color:"#6C6C70", textAlign:"center" }}>{a.time}</span>
              {i < activities.length-1 && <div style={{ width:2, flex:1, background:a.done?"#34C759":"#E5E5EA", marginTop:6 }}/>}
            </div>
            <div style={{ flex:1, background:"#FFF", borderRadius:14, padding:"13px 14px", border:`2px solid ${a.done?"rgba(52,199,89,0.25)":"rgba(0,0,0,0.05)"}`, display:"flex", alignItems:"center", gap:12, boxShadow:"0 1px 6px rgba(0,0,0,0.04)" }}>
              <span style={{ fontSize:24, opacity:a.done?1:0.5 }}>{a.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:600, color:a.done?"#8E8E93":"#000", textDecoration:a.done?"line-through":"none" }}>{a.title}</div>
                <div style={{ fontSize:11, color:"#C7C7CC" }}>{a.children.length} trẻ tham gia</div>
              </div>
              <button onClick={() => toggle(a.id)} style={{ width:32, height:32, borderRadius:16, background:a.done?"#34C759":"#F2F2F7", border:`2px solid ${a.done?"#34C759":"#D1D1D6"}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" }}>
                {a.done && <Check style={{ width:16, height:16, color:"#FFF" }} strokeWidth={3}/>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CheckInScreen({
  navigate,
  addNotification,
  lang
}: {
  navigate: (s: NannyScreen) => void;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
}) {
  const [checkedIn, setCheckedIn] = useState<string[]>(NANNY_CHILDREN.filter(c=>c.status==="present").map(c=>c.id));
  const [notifyAll, setNotifyAll] = useState(true);
  const [confirmed, setConfirmed] = useState(false);
  const now = new Date().toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit",hour12:false});

  const toggle = (id: string) => setCheckedIn(p => p.includes(id) ? p.filter(i=>i!==id) : [...p, id]);
  const confirm = () => {
    setConfirmed(true);
    if (notifyAll && addNotification) {
      if (checkedIn.includes("c1")) {
        addNotification({
          role: "parent",
          type: "location",
          title: lang === "vi" ? "Bé đã đến lớp" : "Child arrived class",
          desc: lang === "vi" 
            ? `Bảo mẫu Phạm Thị Lan đã đón Minh Khoa lúc ${now}` 
            : `Nanny Phạm Thị Lan checked in Minh Khoa at ${now}`,
          sev: "ok"
        });
      }
    }
    setTimeout(() => navigate("child-tracking"), 1500);
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#1A7A3C,#34C759)`, padding:"52px 20px 24px" }}>
        <button onClick={() => navigate("child-tracking")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.18)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
          <ChevronLeft style={{ width:15, height:15 }}/> Trẻ em
        </button>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Điểm danh vào 📋</div>
        <div style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.18)", borderRadius:12, padding:"8px 14px" }}>
          <Clock style={{ width:16, height:16, color:"#FFF" }}/>
          <span style={{ fontSize:14, fontWeight:700, color:"#FFF" }}>{now} – {new Date().toLocaleDateString("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"})}</span>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {confirmed ? (
          <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} style={{ background:"linear-gradient(135deg,#34C759,#1A7A3C)", borderRadius:20, padding:"40px 24px", textAlign:"center" }}>
            <div style={{ fontSize:56, marginBottom:12 }}>✅</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>Điểm danh thành công!</div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.85)", marginTop:8 }}>{checkedIn.length} trẻ đã được điểm danh · {now}</div>
            {notifyAll && <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginTop:6 }}>📱 Đã thông báo đến tất cả phụ huynh</div>}
          </motion.div>
        ) : (
          <>
            {NANNY_CHILDREN.map(c => {
              const checked = checkedIn.includes(c.id);
              return (
                <div key={c.id} style={{ background:"#FFF", borderRadius:18, padding:"14px 16px", marginBottom:10, border:`2px solid ${checked?"rgba(52,199,89,0.3)":"rgba(0,0,0,0.05)"}`, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:checked?10:0 }}>
                    <div style={{ width:48, height:48, borderRadius:24, background:`${c.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>{c.avatar}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:15, fontWeight:700, color:"#000" }}>{c.name}</div>
                      <div style={{ fontSize:11, color:"#8E8E93" }}>{c.grade} · {c.parentAvatar} {c.parent}</div>
                    </div>
                    <button onClick={() => toggle(c.id)} style={{ width:44, height:44, borderRadius:22, background:checked?"#34C759":"#F2F2F7", border:`2.5px solid ${checked?"#34C759":"#D1D1D6"}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s", flexShrink:0 }}>
                      {checked && <Check style={{ width:20, height:20, color:"#FFF" }} strokeWidth={3}/>}
                    </button>
                  </div>
                  {checked && (
                    <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 10px", background:"rgba(52,199,89,0.08)", borderRadius:10 }}>
                      <CheckCircle style={{ width:14, height:14, color:"#34C759" }}/>
                      <span style={{ fontSize:12, fontWeight:600, color:"#34C759" }}>Điểm danh lúc {now}</span>
                    </div>
                  )}
                  {c.allergies !== "Không có" && (
                    <div style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 10px", background:"rgba(255,59,48,0.08)", borderRadius:9, marginTop:checked?6:0 }}>
                      <AlertTriangle style={{ width:12, height:12, color:"#FF3B30" }}/><span style={{ fontSize:11, color:"#FF3B30", fontWeight:600 }}>⚠️ {c.allergies}</span>
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{ background:"#FFF", borderRadius:16, padding:"14px 16px", marginBottom:16, boxShadow:"0 1px 8px rgba(0,0,0,0.05)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <div>
                <div style={{ fontSize:14, fontWeight:600, color:"#000" }}>Thông báo phụ huynh</div>
                <div style={{ fontSize:11, color:"#8E8E93" }}>Tự động gửi xác nhận điểm danh</div>
              </div>
              <button onClick={() => setNotifyAll(n=>!n)} style={{ width:50, height:28, borderRadius:14, background:notifyAll?"#34C759":"#E5E5EA", border:"none", cursor:"pointer", position:"relative", transition:"background 0.2s" }}>
                <div style={{ position:"absolute", top:3, left:notifyAll?24:3, width:22, height:22, borderRadius:11, background:"#FFF", transition:"left 0.2s", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }}/>
              </button>
            </div>
            <button onClick={confirm} disabled={checkedIn.length===0} style={{ width:"100%", height:52, borderRadius:16, background:checkedIn.length>0?"linear-gradient(135deg,#34C759,#1A7A3C)":"#E5E5EA", border:"none", cursor:checkedIn.length>0?"pointer":"not-allowed", color:"#FFF", fontSize:16, fontWeight:700, fontFamily:"inherit", boxShadow:checkedIn.length>0?"0 6px 20px rgba(52,199,89,0.4)":"none" }}>
              ✅ Xác nhận điểm danh ({checkedIn.length} trẻ)
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function CheckOutScreen({
  navigate,
  addNotification,
  lang
}: {
  navigate: (s: NannyScreen) => void;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
}) {
  const [pickupPerson, setPickupPerson] = useState<Record<string,string>>({});
  const [checkedOut, setCheckedOut] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState(false);
  const now = new Date().toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit",hour12:false});
  const present = NANNY_CHILDREN.filter(c=>c.status==="present");

  const checkOut = (id: string) => {
    if (!pickupPerson[id]?.trim()) return;
    setCheckedOut(p => [...p, id]);
  };
  const confirmAll = () => {
    setConfirmed(true);
    if (addNotification) {
      if (checkedOut.includes("c1")) {
        const who = pickupPerson["c1"] || "Người thân";
        addNotification({
          role: "parent",
          type: "location",
          title: lang === "vi" ? "Bé đã được đón về" : "Child checked out",
          desc: lang === "vi" 
            ? `Bảo mẫu Phạm Thị Lan đã giao Minh Khoa cho ${who} lúc ${now}` 
            : `Nanny Phạm Thị Lan handed over Minh Khoa to ${who} at ${now}`,
          sev: "ok"
        });
      }
    }
    setTimeout(() => navigate("child-tracking"), 1500);
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#007AFF,#5AC8FA)`, padding:"52px 20px 24px" }}>
        <button onClick={() => navigate("child-tracking")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.18)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
          <ChevronLeft style={{ width:15, height:15 }}/> Trẻ em
        </button>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Trả trẻ 👪</div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.85)" }}>Xác nhận người đón trẻ · {now}</div>
      </div>
      <div style={{ padding:"16px" }}>
        {confirmed ? (
          <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} style={{ background:"linear-gradient(135deg,#007AFF,#5AC8FA)", borderRadius:20, padding:"40px 24px", textAlign:"center" }}>
            <div style={{ fontSize:56, marginBottom:12 }}>👋</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>Đã trả trẻ thành công!</div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.9)", marginTop:8 }}>{checkedOut.length} trẻ đã được đón về · {now}</div>
          </motion.div>
        ) : (
          <>
            {present.map(c => {
              const isOut = checkedOut.includes(c.id);
              return (
                <div key={c.id} style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:10, border:`2px solid ${isOut?"rgba(0,122,255,0.25)":"rgba(0,0,0,0.05)"}`, boxShadow:"0 1px 8px rgba(0,0,0,0.05)", opacity:isOut?0.7:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                    <div style={{ width:46, height:46, borderRadius:23, background:`${c.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>{c.avatar}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:15, fontWeight:700, color:"#000" }}>{c.name}</div>
                      <div style={{ fontSize:11, color:"#8E8E93" }}>Phụ huynh: {c.parentAvatar} {c.parent}</div>
                    </div>
                    {isOut && <div style={{ padding:"4px 12px", borderRadius:12, background:"rgba(0,122,255,0.1)", border:"1px solid rgba(0,122,255,0.2)" }}><span style={{ fontSize:11, fontWeight:700, color:"#007AFF" }}>✓ Đã đón</span></div>}
                  </div>
                  {!isOut && (
                    <>
                      <div style={{ marginBottom:8 }}>
                        <div style={{ fontSize:11, fontWeight:700, color:"#8E8E93", marginBottom:6, textTransform:"uppercase", letterSpacing:0.5 }}>Người đón</div>
                        <input value={pickupPerson[c.id]||""} onChange={e => setPickupPerson(p=>({...p,[c.id]:e.target.value}))} placeholder="Nhập tên người đón (bố/mẹ/ông/bà...)" style={{ width:"100%", background:"#F2F2F7", border:"1.5px solid rgba(0,0,0,0.08)", borderRadius:12, padding:"10px 12px", fontSize:14, color:"#000", fontFamily:"inherit", outline:"none", boxSizing:"border-box" }}/>
                      </div>
                      <button onClick={() => checkOut(c.id)} disabled={!pickupPerson[c.id]?.trim()} style={{ width:"100%", height:40, borderRadius:12, background:pickupPerson[c.id]?.trim()?"linear-gradient(135deg,#007AFF,#5AC8FA)":"#E5E5EA", border:"none", cursor:pickupPerson[c.id]?.trim()?"pointer":"not-allowed", color:"#FFF", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
                        Xác nhận trả trẻ
                      </button>
                    </>
                  )}
                </div>
              );
            })}
            {checkedOut.length > 0 && (
              <button onClick={confirmAll} style={{ width:"100%", height:52, borderRadius:16, background:"linear-gradient(135deg,#007AFF,#5AC8FA)", border:"none", cursor:"pointer", color:"#FFF", fontSize:16, fontWeight:700, fontFamily:"inherit", marginTop:4, boxShadow:"0 6px 20px rgba(0,122,255,0.35)" }}>
                ✅ Hoàn tất – Đã trả {checkedOut.length}/{present.length} trẻ
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function MediaUploadScreen({ navigate }: { navigate: (s: NannyScreen) => void }) {
  const [photos, setPhotos] = useState(MEDIA_PHOTOS);
  const [caption, setCaption] = useState("");
  const [selectedChild, setSelectedChild] = useState("Tất cả");
  const toggleShare = (id: string) => setPhotos(p => p.map(ph => ph.id===id ? {...ph, shared:!ph.shared} : ph));

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#AF52DE,#FF2D55)`, padding:"52px 20px 20px" }}>
        <button onClick={() => navigate("nanny-home")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.18)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
          <ChevronLeft style={{ width:15, height:15 }}/> Trang chủ
        </button>
        <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Ảnh / Video 📷</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.85)" }}>{photos.filter(p=>p.shared).length} ảnh đã chia sẻ với phụ huynh</div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Upload new */}
        <button onClick={() => {}} style={{ width:"100%", height:80, borderRadius:18, background:"#FFF", border:`2px dashed ${NANNY_C}60`, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:6, marginBottom:16, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <Upload style={{ width:24, height:24, color:NANNY_C }}/>
          <span style={{ fontSize:14, fontWeight:600, color:NANNY_C }}>Tải ảnh/video lên</span>
          <span style={{ fontSize:11, color:"#8E8E93" }}>Nhấn để chọn từ thư viện</span>
        </button>

        {/* Quick photo for child */}
        <div style={{ background:"#FFF", borderRadius:16, padding:"14px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#8E8E93", marginBottom:8, textTransform:"uppercase", letterSpacing:0.5 }}>Chụp ảnh nhanh cho bé</div>
          <div style={{ display:"flex", gap:8 }}>
            {["Tất cả", ...NANNY_CHILDREN.map(c=>c.name.split(" ").pop()!)].map(n => (
              <button key={n} onClick={() => setSelectedChild(n)} style={{ padding:"5px 10px", borderRadius:12, background:selectedChild===n?`${NANNY_C}15`:"#F2F2F7", border:`1.5px solid ${selectedChild===n?NANNY_C:"transparent"}`, cursor:"pointer", fontSize:11, fontWeight:700, color:selectedChild===n?NANNY_C:"#6C6C70", fontFamily:"inherit" }}>{n}</button>
            ))}
          </div>
          <div style={{ display:"flex", gap:8, marginTop:10 }}>
            <input value={caption} onChange={e => setCaption(e.target.value)} placeholder="Chú thích ảnh..." style={{ flex:1, background:"#F2F2F7", border:"none", outline:"none", borderRadius:10, padding:"8px 12px", fontSize:13, color:"#000", fontFamily:"inherit" }}/>
            <button onClick={() => {}} style={{ height:36, paddingLeft:14, paddingRight:14, borderRadius:10, background:`linear-gradient(135deg,#AF52DE,#FF2D55)`, border:"none", cursor:"pointer", color:"#FFF", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>📸 Chụp</button>
          </div>
        </div>

        {/* Photo grid */}
        <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:10 }}>Ảnh hôm nay ({photos.length})</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10 }}>
          {photos.map(p => (
            <div key={p.id} style={{ background:"#FFF", borderRadius:16, overflow:"hidden", boxShadow:"0 2px 10px rgba(0,0,0,0.07)", border:`2px solid ${p.shared?"rgba(175,82,222,0.25)":"transparent"}` }}>
              <div style={{ height:110, background:`linear-gradient(135deg,${NANNY_C}20,#AF52DE20)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:48 }}>{p.emoji}</div>
              <div style={{ padding:"10px 10px 12px" }}>
                <div style={{ fontSize:11, fontWeight:600, color:"#000", marginBottom:2, lineHeight:1.3 }}>{p.caption}</div>
                <div style={{ fontSize:10, color:"#8E8E93", marginBottom:8 }}>{p.child} · {p.time}</div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ fontSize:10, fontWeight:700, color:p.shared?"#AF52DE":"#8E8E93" }}>{p.shared?"✓ Đã chia sẻ":"Chưa chia sẻ"}</span>
                  <button onClick={() => toggleShare(p.id)} style={{ height:26, paddingLeft:8, paddingRight:8, borderRadius:8, background:p.shared?"rgba(175,82,222,0.1)":"#F2F2F7", border:`1px solid ${p.shared?"rgba(175,82,222,0.3)":"transparent"}`, cursor:"pointer", fontSize:10, fontWeight:700, color:p.shared?"#AF52DE":"#6C6C70", fontFamily:"inherit" }}>
                    {p.shared?"Hủy chia sẻ":"Chia sẻ PH"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => {}} style={{ width:"100%", height:48, borderRadius:14, background:"linear-gradient(135deg,#AF52DE,#FF2D55)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:700, fontFamily:"inherit", marginTop:14, boxShadow:"0 4px 16px rgba(175,82,222,0.35)" }}>
          📤 Chia sẻ tất cả ảnh với phụ huynh
        </button>
      </div>
    </div>
  );
}

function ParentCommScreen({
  navigate,
  chats,
  profiles,
  lang
}: {
  navigate: (s: NannyScreen) => void;
  chats: ChatMessage[];
  profiles: Record<Role, UserProfile>;
  lang: Language;
}) {
  const parentNannyChats = chats.filter(c => c.threadId === "parent-nanny");
  const lastGlobalMsg = parentNannyChats.length > 0 ? parentNannyChats[parentNannyChats.length - 1] : null;

  const convos = [
    {
      id: "cv1",
      childName: "Minh Khoa",
      childAvatar: "🦊",
      parentName: profiles.parent.name,
      parentAvatar: profiles.parent.avatar,
      lastMsg: lastGlobalMsg ? lastGlobalMsg.text : (lang === "vi" ? "Chưa có tin nhắn" : "No messages"),
      time: lastGlobalMsg ? lastGlobalMsg.time : "14:30",
      unread: 0
    },
    {
      id: "cv2",
      childName: "Bảo An",
      childAvatar: "🐼",
      parentName: "Trần Văn Nam",
      parentAvatar: "👨",
      lastMsg: lang === "vi" ? "Cảm ơn cô đã thông báo về bé ạ!" : "Thanks for notifying about the child!",
      time: "14:05",
      unread: 0
    }
  ];

  const total = convos.reduce((s, c) => s + c.unread, 0);

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(145deg,#007AFF,#5AC8FA)`, padding:"52px 20px 20px" }}>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>
          {lang === "vi" ? "Nhắn tin phụ huynh 💬" : "Message Parents 💬"}
        </div>
        {total > 0 && <div style={{ fontSize:13, color:"rgba(255,255,255,0.9)" }}>{total} {lang === "vi" ? "tin nhắn chưa đọc" : "unread messages"}</div>}
      </div>
      <div style={{ padding:"16px" }}>
        {/* Quick broadcast */}
        <button onClick={() => {}} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"14px 16px", background:"linear-gradient(135deg,#007AFF,#5AC8FA)", borderRadius:16, border:"none", cursor:"pointer", marginBottom:14, boxShadow:"0 4px 14px rgba(0,122,255,0.3)" }}>
          <Bell style={{ width:22, height:22, color:"#FFF" }}/>
          <div style={{ textAlign:"left" }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#FFF" }}>{lang === "vi" ? "Thông báo tới tất cả phụ huynh" : "Broadcast to all parents"}</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.8)" }}>{lang === "vi" ? `Gửi thông báo nhóm cho ${NANNY_CHILDREN.length} gia đình` : `Send group alerts to ${NANNY_CHILDREN.length} families`}</div>
          </div>
          <ChevronRight style={{ width:18, height:18, color:"rgba(255,255,255,0.7)", marginLeft:"auto" }}/>
        </button>

        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", textTransform:"uppercase", letterSpacing:0.5, marginBottom:10 }}>
          {lang === "vi" ? "Cuộc trò chuyện" : "Conversations"}
        </div>
        {convos.map(cv => (
          <button key={cv.id} onClick={() => navigate("chat-thread")} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"14px 16px", background:"#FFF", borderRadius:16, border:`2px solid ${cv.unread>0?"rgba(0,122,255,0.2)":"rgba(0,0,0,0.05)"}`, cursor:"pointer", marginBottom:10, textAlign:"left", fontFamily:"inherit", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ position:"relative" }}>
              <div style={{ width:50, height:50, borderRadius:25, background:"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>{cv.parentAvatar}</div>
              <div style={{ position:"absolute", bottom:0, right:0, width:20, height:20, borderRadius:10, background:"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11 }}>{cv.childAvatar}</div>
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                <span style={{ fontSize:14, fontWeight:cv.unread>0?700:600, color:"#000" }}>{cv.parentName}</span>
                <span style={{ fontSize:11, color:"#C7C7CC" }}>{cv.time}</span>
              </div>
              <div style={{ fontSize:12, color:"#8E8E93", marginBottom:3 }}>{lang === "vi" ? `Bé ${cv.childName}` : `Child ${cv.childName}`}</div>
              <div style={{ fontSize:12, color:cv.unread>0?"#000":"#8E8E93", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", fontWeight:cv.unread>0?600:400 }}>{cv.lastMsg}</div>
            </div>
            {cv.unread > 0 && (
              <div style={{ width:22, height:22, borderRadius:11, background:"#007AFF", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span style={{ fontSize:11, fontWeight:700, color:"#FFF" }}>{cv.unread}</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function ChatThreadScreen({
  navigate,
  chats,
  sendMessage,
  profiles,
  lang
}: {
  navigate: (s: NannyScreen) => void;
  chats: ChatMessage[];
  sendMessage: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles: Record<Role, UserProfile>;
  lang: Language;
}) {
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const QUICK_REPLIES = ["Bé ăn ngoan ạ!", "Bé đang ngủ trưa ạ.", "Mời anh/chị xem ảnh mới ạ!", "Bé khỏe, không vấn đề gì ạ."];

  const send = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    sendMessage("parent-nanny", msg, "nanny", profiles.nanny.name);
    setInput("");
    setTimeout(() => endRef.current?.scrollIntoView({ behavior:"smooth" }), 100);
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [chats]);

  const currentThreadMessages = chats.filter(m => m.threadId === "parent-nanny");

  return (
    <div style={{ background:"#F2F2F7", flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      {/* Header */}
      <div style={{ background:`linear-gradient(145deg,#007AFF,#5AC8FA)`, padding:"52px 16px 14px", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <button onClick={() => navigate("parent-comm")} style={{ background:"rgba(255,255,255,0.18)", border:"none", cursor:"pointer", borderRadius:18, padding:"5px 10px", display:"flex", alignItems:"center" }}>
            <ChevronLeft style={{ width:18, height:18, color:"#FFF" }}/>
          </button>
          <div style={{ width:38, height:38, borderRadius:19, background:"rgba(255,255,255,0.22)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{profiles.parent.avatar}</div>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#FFF" }}>{profiles.parent.name}</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.8)" }}>{lang === "vi" ? "Phụ huynh của bé Minh Khoa" : "Parent of Minh Khoa"} 🦊</div>
          </div>
          <button onClick={() => {}} style={{ marginLeft:"auto", width:36, height:36, borderRadius:18, background:"rgba(255,255,255,0.18)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Phone style={{ width:16, height:16, color:"#FFF" }}/>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:"auto", scrollbarWidth:"none", padding:"14px 14px 0" }}>
        {currentThreadMessages.map((m) => {
          const isMe = m.senderRole === "nanny";
          return (
            <div key={m.id} style={{ display:"flex", justifyContent:isMe?"flex-end":"flex-start", marginBottom:10 }}>
              {!isMe && <div style={{ width:28, height:28, borderRadius:14, background:"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, marginRight:8, alignSelf:"flex-end" }}>{profiles.parent.avatar}</div>}
              <div style={{ maxWidth:"78%", padding:"10px 14px", borderRadius:isMe?"18px 18px 4px 18px":"18px 18px 18px 4px", background:isMe?NANNY_C:"#FFF", boxShadow:"0 1px 6px rgba(0,0,0,0.08)" }}>
                <div style={{ fontSize:14, color:isMe?"#FFF":"#000", lineHeight:1.5 }}>{m.text}</div>
                <div style={{ fontSize:10, color:isMe?"rgba(255,255,255,0.7)":"#C7C7CC", marginTop:3 }}>{m.time}</div>
              </div>
            </div>
          );
        })}
        <div ref={endRef}/>
      </div>

      {/* Quick replies */}
      <div style={{ padding:"8px 14px 0", display:"flex", gap:6, overflowX:"auto", scrollbarWidth:"none", flexShrink:0 }}>
        {QUICK_REPLIES.map(r => (
          <button key={r} onClick={() => send(r)} style={{ padding:"5px 10px", borderRadius:14, background:"#FFF", border:`1.5px solid ${NANNY_C}30`, cursor:"pointer", fontSize:11, fontWeight:500, color:NANNY_C, whiteSpace:"nowrap", fontFamily:"inherit", flexShrink:0 }}>{r}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding:"10px 14px 14px", background:"#FFF", borderTop:"1px solid rgba(0,0,0,0.07)", flexShrink:0 }}>
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          <button onClick={() => navigate("media-upload")} style={{ width:38, height:38, borderRadius:19, background:"#F2F2F7", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Image style={{ width:17, height:17, color:"#8E8E93" }}/>
          </button>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key==="Enter"&&send()} placeholder="Nhắn tin..." style={{ flex:1, background:"#F2F2F7", border:"none", outline:"none", borderRadius:20, padding:"10px 14px", fontSize:15, color:"#000", fontFamily:"inherit" }}/>
          <button onClick={() => send()} disabled={!input.trim()} style={{ width:38, height:38, borderRadius:19, background:input.trim()?NANNY_C:"#E5E5EA", border:"none", cursor:input.trim()?"pointer":"not-allowed", display:"flex", alignItems:"center", justifyContent:"center", transition:"background 0.2s" }}>
            <Send style={{ width:17, height:17, color:"#FFF" }}/>
          </button>
        </div>
      </div>
    </div>
  );
}

function EmergencyAlertsScreen({
  navigate,
  addNotification,
  lang
}: {
  navigate: (s: NannyScreen) => void;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
}) {
  const [alertType, setAlertType] = useState<string|null>(null);
  const [child, setChild] = useState("c1");
  const [desc, setDesc] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const sendAlert = () => {
    if (!alertType || !desc.trim()) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      if (addNotification) {
        const targetChild = NANNY_CHILDREN.find(c => c.id === child);
        const childName = targetChild ? targetChild.name : "Con";
        const alertLabel = EMERGENCY_TYPES.find(e => e.id === alertType)?.label || "Khẩn cấp";
        addNotification({
          role: "parent",
          type: "security",
          title: lang === "vi" ? `🚨 CẢNH BÁO KHẨN CẤP: ${alertLabel}` : `🚨 EMERGENCY ALERT: ${alertLabel}`,
          desc: `${childName} - ${desc}`,
          sev: "danger"
        });
        addNotification({
          role: "admin",
          type: "security",
          title: `🚨 CARE ALERT: ${alertLabel}`,
          desc: `Nanny Phạm Thị Lan reported for ${childName}: "${desc}"`,
          sev: "danger"
        });
      }
    }, 1500);
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(145deg,#8B0000,#FF3B30)", padding:"52px 20px 24px" }}>
        <button onClick={() => navigate("nanny-home")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", color:"#FFF", fontSize:13, fontWeight:600, fontFamily:"inherit", padding:"5px 12px", borderRadius:18, marginBottom:14 }}>
          <ChevronLeft style={{ width:15, height:15 }}/> Trang chủ
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
          <AlertTriangle style={{ width:28, height:28, color:"#FFF" }}/>
          <div style={{ fontSize:22, fontWeight:800, color:"#FFF" }}>Cảnh báo khẩn cấp</div>
        </div>
        {/* Status */}
        <div style={{ background:"rgba(52,199,89,0.2)", borderRadius:14, padding:"10px 14px", border:"1px solid rgba(52,199,89,0.4)", display:"flex", alignItems:"center", gap:8 }}>
          <CheckCircle style={{ width:18, height:18, color:"#A5FF78" }}/>
          <span style={{ fontSize:13, fontWeight:700, color:"#A5FF78" }}>Hiện tại: Tất cả trẻ AN TOÀN</span>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {sent ? (
          <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} style={{ background:"linear-gradient(135deg,#FF3B30,#8B0000)", borderRadius:20, padding:"32px 24px", textAlign:"center" }}>
            <div style={{ fontSize:56, marginBottom:12 }}>🚨</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#FFF" }}>Cảnh báo đã gửi!</div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.9)", marginTop:8, lineHeight:1.6 }}>
              Đã thông báo đến phụ huynh, quản lý và cơ quan liên quan.
            </div>
            <button onClick={() => { setSent(false); setAlertType(null); setDesc(""); }} style={{ marginTop:20, height:44, paddingLeft:24, paddingRight:24, borderRadius:22, background:"rgba(255,255,255,0.2)", border:"1.5px solid rgba(255,255,255,0.4)", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:700, fontFamily:"inherit" }}>
              Tạo cảnh báo mới
            </button>
          </motion.div>
        ) : (
          <>
            {/* Emergency contacts */}
            <div style={{ background:"#FFF", borderRadius:16, padding:"14px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:10 }}>📞 Liên hệ khẩn cấp</div>
              {[{label:"Cấp cứu 115",color:"#34C759",emoji:"🚑"},{label:"Cảnh sát 113",color:"#007AFF",emoji:"👮"},{label:"Quản lý trung tâm",color:NANNY_C,emoji:"👤"}].map(c => (
                <button key={c.label} onClick={() => {}} style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"10px 12px", background:`${c.color}10`, borderRadius:12, border:`1px solid ${c.color}25`, cursor:"pointer", marginBottom:6, fontFamily:"inherit" }}>
                  <span style={{ fontSize:18 }}>{c.emoji}</span>
                  <span style={{ fontSize:13, fontWeight:700, color:c.color, flex:1 }}>{c.label}</span>
                  <Phone style={{ width:16, height:16, color:c.color }}/>
                </button>
              ))}
            </div>

            {/* Create alert */}
            <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginBottom:14, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#000", marginBottom:12 }}>🚨 Tạo cảnh báo nhanh</div>

              {/* Alert type */}
              <div style={{ marginBottom:12 }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#8E8E93", textTransform:"uppercase", letterSpacing:0.5, marginBottom:8 }}>Loại cảnh báo</div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:8 }}>
                  {EMERGENCY_TYPES.map(t => (
                    <button key={t.id} onClick={() => setAlertType(t.id)} style={{ padding:"12px 10px", borderRadius:14, background:alertType===t.id?`${t.color}15`:"#F2F2F7", border:`2px solid ${alertType===t.id?t.color:"transparent"}`, cursor:"pointer", textAlign:"left", fontFamily:"inherit" }}>
                      <div style={{ fontSize:22, marginBottom:4 }}>{t.emoji}</div>
                      <div style={{ fontSize:13, fontWeight:700, color:alertType===t.id?t.color:"#000" }}>{t.label}</div>
                      <div style={{ fontSize:10, color:"#8E8E93", marginTop:2 }}>{t.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Select child */}
              <div style={{ marginBottom:12 }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#8E8E93", textTransform:"uppercase", letterSpacing:0.5, marginBottom:8 }}>Trẻ liên quan</div>
                <div style={{ display:"flex", gap:6 }}>
                  {NANNY_CHILDREN.filter(c=>c.status==="present").map(c => (
                    <button key={c.id} onClick={() => setChild(c.id)} style={{ flex:1, padding:"8px", borderRadius:12, background:child===c.id?`${c.color}15`:"#F2F2F7", border:`1.5px solid ${child===c.id?c.color:"transparent"}`, cursor:"pointer", textAlign:"center", fontFamily:"inherit" }}>
                      <div style={{ fontSize:20 }}>{c.avatar}</div>
                      <div style={{ fontSize:10, fontWeight:700, color:child===c.id?c.color:"#6C6C70" }}>{c.name.split(" ").pop()}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div style={{ marginBottom:14 }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#8E8E93", textTransform:"uppercase", letterSpacing:0.5, marginBottom:6 }}>Mô tả tình huống</div>
                <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Mô tả rõ tình huống khẩn cấp, vị trí, tình trạng của bé..." rows={3} style={{ width:"100%", background:"#F2F2F7", border:"1.5px solid rgba(0,0,0,0.08)", borderRadius:12, padding:"10px 12px", fontSize:14, color:"#000", fontFamily:"inherit", outline:"none", resize:"none", boxSizing:"border-box" }}/>
              </div>

              <button onClick={sendAlert} disabled={!alertType||!desc.trim()||sending} style={{ width:"100%", height:52, borderRadius:16, background:alertType&&desc.trim()?"linear-gradient(135deg,#FF3B30,#8B0000)":"#E5E5EA", border:"none", cursor:alertType&&desc.trim()?"pointer":"not-allowed", color:"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8, boxShadow:alertType&&desc.trim()?"0 6px 20px rgba(255,59,48,0.4)":"none" }}>
                {sending ? "🚨 Đang gửi..." : <><AlertTriangle style={{ width:18, height:18 }}/> Gửi cảnh báo khẩn cấp</>}
              </button>
            </div>

            {/* Alert history */}
            <div style={{ background:"#EDFAF2", borderRadius:16, padding:"14px", border:"1px solid rgba(52,199,89,0.2)" }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#1A7A3C", marginBottom:4 }}>✅ Không có cảnh báo nào trong 30 ngày qua</div>
              <div style={{ fontSize:12, color:"#34C759" }}>Tất cả trẻ em đều an toàn và khỏe mạnh.</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const CARING_ASSISTANT_SUGGESTIONS_VI = [
  "Thực đơn dinh dưỡng cho trẻ 9 tuổi 🥦",
  "Cách xử lý khi bé ho nhẹ 💊",
  "Trò chơi giúp trẻ tự tin 🎨",
  "Lịch ngủ trưa khoa học 😴"
];
const CARING_ASSISTANT_SUGGESTIONS_EN = [
  "Nutrition menu for 9-year-olds 🥦",
  "How to handle child mild cough 💊",
  "Games to boost child confidence 🎨",
  "Scientific nap schedule 😴"
];
const CARING_ASSISTANT_RESPONSES: Record<string, string> = {
  "thực đơn": "Thực đơn giàu dinh dưỡng cho trẻ 9 tuổi cần cân bằng tinh bột, đạm, béo, vitamin. Bữa sáng: Cháo yến mạch hoặc bánh mì trứng. Bữa trưa: Cơm, cá kho/thịt nạc, rau luộc. Bữa phụ: Sữa chua hoặc trái cây tươi.",
  "menu": "Nutrition menu for a 9-year-old: Balanced carbs, protein, fat, vitamins. Breakfast: Oatmeal or egg sandwich. Lunch: Rice, braised fish/lean pork, boiled vegetables. Snack: Yogurt or fresh fruits.",
  "ho": "Khi bé ho nhẹ: 1. Giữ ấm cổ họng; 2. Cho bé uống nhiều nước ấm; 3. Sử dụng siro ho thảo dược theo chỉ định phụ huynh; 4. Theo dõi sát sao nhiệt độ và hơi thở của bé.",
  "cough": "If the child has a mild cough: 1. Keep their throat warm; 2. Give them plenty of warm water; 3. Use herbal cough syrup as directed by parents; 4. Closely monitor their temperature and breathing.",
  "trò chơi": "Các trò chơi giúp trẻ tự tin hơn: 1. Nhập vai xử lý tình huống; 2. Vẽ tranh và thuyết trình về bức tranh; 3. Trò chơi vượt chướng ngại vật nhỏ kích thích sự dũng cảm; 4. Khen ngợi nỗ lực của bé.",
  "games": "Confidence-boosting games: 1. Roleplay scenario solving; 2. Drawing and presenting their artwork; 3. Minor obstacle courses to boost courage; 4. Praise the child's effort.",
  "ngủ": "Lịch ngủ trưa khoa học cho trẻ em nên kéo dài từ 1 đến 1.5 giờ, bắt đầu khoảng 12:00 hoặc 12:30. Không nên ngủ quá muộn sau 15:00 để tránh ảnh hưởng đến giấc ngủ tối.",
  "nap": "Scientific nap schedule for children should last 1 to 1.5 hours, starting around 12:00 or 12:30. Avoid sleeping after 15:00 to prevent affecting bedtime sleep."
};

function NannyNotificationCenterScreen({
  navigate,
  notifications,
  markNotificationRead,
  markAllNotificationsRead,
  lang
}: {
  navigate: (s: NannyScreen) => void;
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: Role | "all") => void;
  lang: Language;
}) {
  const markAll = () => markAllNotificationsRead("nanny");
  const typeIcon = (t: string) => ({ "screen-time": "⏱️", "location": "📍", "app": "📱", "reward": "🎁", "mission": "🎯", "security": "🛡️", "system": "⚙️" }[t] || "🔔");
  const nannyNotes = notifications.filter(n => n.role === "nanny" || n.role === "all");
  const unreadCount = nannyNotes.filter(n => !n.read).length;
  return (
    <div style={{ background: "#F2F2F7", flex: 1, overflowY: "auto", scrollbarWidth: "none", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "linear-gradient(135deg, #FF9500 0%, #FF6B00 100%)", padding: "56px 20px 24px", flexShrink: 0 }}>
        <button onClick={() => navigate("nanny-home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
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
        {nannyNotes.length === 0 ? (
          <div style={{ padding: "40px 0", textAlign: "center", color: "#8E8E93" }}>
            <div style={{ fontSize: 48, marginBottom: 10 }}>🔔</div>
            <div>{lang === "vi" ? "Không có thông báo nào" : "No notifications"}</div>
          </div>
        ) : (
          nannyNotes.map(n => (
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
                borderLeft: n.read ? "none" : "4px solid #FF9500",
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

function AICaringAssistantScreen({
  navigate,
  isOffline,
  lang
}: {
  navigate: (s: NannyScreen) => void;
  isOffline: boolean;
  lang: Language;
}) {
  const [messages, setMessages] = useState([
    { role: "ai", text: lang === "vi" ? "Xin chào! Mình là Trợ lý Chăm sóc AI T-GUARD. Mình có thể giúp bạn giải đáp các thắc mắc về dinh dưỡng, lịch sinh hoạt hay sức khỏe của bé. Bạn muốn hỏi điều gì?" : "Hello! I am T-GUARD AI Caring Assistant. I can help you with questions about nutrition, schedule, or health of the kids. What would you like to ask?" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const suggestions = lang === "vi" ? CARING_ASSISTANT_SUGGESTIONS_VI : CARING_ASSISTANT_SUGGESTIONS_EN;
  const send = () => {
    if (!input.trim() || isOffline) return;
    const q = input.trim();
    setMessages(m => [...m, { role: "user", text: q }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const qLower = q.toLowerCase();
      let reply = "";
      const keyword = Object.keys(CARING_ASSISTANT_RESPONSES).find(k => qLower.includes(k));
      if (lang === "vi") {
        reply = keyword ? CARING_ASSISTANT_RESPONSES[keyword] : "Cảm ơn câu hỏi của bạn. Chăm sóc trẻ đòi hỏi tính cẩn trọng cao. Bạn nên đảm bảo bé uống đủ nước và duy trì hoạt động thể chất lành mạnh. Bạn có muốn hỏi thêm gì không?";
      } else {
        reply = keyword ? CARING_ASSISTANT_RESPONSES[keyword] : "Thank you for your question. Child care requires high vigilance. Please ensure the child drinks enough water and maintains healthy physical activities. Would you like to ask anything else?";
      }
      setMessages(m => [...m, { role: "ai", text: reply }]);
      setTyping(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }, 1400);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };
  return (
    <div style={{ background: "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ background: "linear-gradient(135deg, #FF6B00 0%, #FF9500 100%)", padding: "56px 20px 20px", flexShrink: 0 }}>
        <button onClick={() => navigate("nanny-home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} /> Trang chủ
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🤖</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#FFF" }}>{lang === "vi" ? "Trợ lý Chăm sóc AI" : "AI Caring Assistant"}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>
              {isOffline ? (lang === "vi" ? "● Ngoại tuyến" : "● Offline") : (lang === "vi" ? "● Sẵn sàng hỗ trợ" : "● Ready to care")}
            </div>
          </div>
        </div>
      </div>
      {isOffline && (
        <div style={{ background: "#FF9500", color: "#FFF", fontSize: 12, padding: "8px 12px", textAlign: "center", fontWeight: 600, flexShrink: 0 }}>
          {lang === "vi" ? "⚠️ Ngoại tuyến - Trợ lý chăm sóc tạm thời không hoạt động trực tuyến" : "⚠️ Offline - Caring Assistant is temporarily offline"}
        </div>
      )}
      <div style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none", padding: "14px 16px" }}>
        {messages.length <= 1 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: "#8E8E93", marginBottom: 8 }}>{lang === "vi" ? "Gợi ý hỏi AI:" : "Suggestions for AI:"}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {suggestions.map(s => (
                <button key={s} onClick={() => { setInput(s); setTimeout(send, 100); }} style={{ padding: "6px 12px", borderRadius: 16, background: "#FFF", border: "1.5px solid #FF950030", cursor: "pointer", fontSize: 12, fontWeight: 500, color: "#FF9500", fontFamily: "inherit" }}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
            {m.role === "ai" && <div style={{ width: 28, height: 28, borderRadius: 14, background: "#FF9500", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0, marginRight: 8, alignSelf: "flex-end" }}>🤖</div>}
            <div style={{ maxWidth: "78%", padding: "10px 14px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", background: m.role === "user" ? "#FF9500" : "#FFF", boxShadow: "0 1px 6px rgba(0,0,0,0.08)", color: m.role === "user" ? "#FFF" : "#000" }}>
              <span style={{ fontSize: 14, lineHeight: 1.55 }}>{m.text}</span>
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#FF9500", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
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
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder={lang === "vi" ? "Hỏi Trợ lý Chăm sóc..." : "Ask Caring Assistant..."} style={{ flex: 1, background: "#F2F2F7", border: "none", outline: "none", borderRadius: 20, padding: "10px 14px", fontSize: 15, color: "#000", fontFamily: "inherit" }} />
          <button onClick={send} disabled={!input.trim()} style={{ width: 40, height: 40, borderRadius: 20, background: input.trim() ? "#FF9500" : "#E5E5EA", border: "none", cursor: input.trim() ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}>
            <Send style={{ width: 17, height: 17, color: "#FFF" }} />
          </button>
        </div>
      </div>
    </div>
  );
}

function NannyProfileScreen({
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
  updateProfile,
  onLogout
}: {
  navigate: (s: NannyScreen) => void;
  theme?: Theme;
  setTheme?: (t: Theme) => void;
  lang?: Language;
  setLang?: (l: Language) => void;
  isOffline?: boolean;
  setIsOffline?: (o: boolean) => void;
  isFaceIdEnabled?: boolean;
  setIsFaceIdEnabled?: (e: boolean) => void;
  profiles?: Record<Role, UserProfile>;
  updateProfile?: (role: Role, updated: Partial<UserProfile>) => void;
  onLogout?: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profiles?.nanny?.name || "Pham Thi Lan");
  const [email, setEmail] = useState(profiles?.nanny?.email || "lan.nanny@tguard.com");
  const [phone, setPhone] = useState(profiles?.nanny?.phone || "0987 654 321");
  const save = () => {
    if (updateProfile) {
      updateProfile("nanny", { name, email, phone });
    }
    setEditing(false);
  };
  return (
    <div style={{ background: "#F2F2F7", flex: 1, overflowY: "auto", scrollbarWidth: "none" }}>
      <div style={{ background: "linear-gradient(135deg, #FF6B00 0%, #FF9500 100%)", padding: "56px 20px 24px", textAlign: "center" }}>
        <div style={{ width: 80, height: 80, borderRadius: 40, background: "rgba(255,255,255,0.2)", border: "2.5px solid rgba(255,255,255,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 12px" }}>
          🙋‍♀️
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#FFF" }}>{profiles?.nanny?.name || "Pham Thi Lan"}</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", marginTop: 4 }}>{lang === "vi" ? "Người chăm sóc trẻ chuyên nghiệp" : "Professional Caregiver"}</div>
      </div>
      <div style={{ padding: "16px" }}>
        <div style={{ background: "#FFF", borderRadius: 16, padding: "16px", marginBottom: 14, boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#000" }}>{lang === "vi" ? "Thông tin cá nhân" : "Personal Information"}</span>
            <button onClick={() => { if(editing) save(); else setEditing(true); }} style={{ background: "none", border: "none", cursor: "pointer", color: NANNY_C, fontSize: 13, fontWeight: 600 }}>
              {editing ? (lang === "vi" ? "Lưu" : "Save") : (lang === "vi" ? "Chỉnh sửa" : "Edit")}
            </button>
          </div>
          {editing ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label style={{ fontSize: 11, color: "#8E8E93" }}>{lang === "vi" ? "Họ & Tên" : "Full Name"}</label>
                <input value={name} onChange={e => setName(e.target.value)} style={{ width: "100%", border: "1px solid #E5E5EA", borderRadius: 8, padding: "8px", marginTop: 4, outline: "none", fontSize: 14 }} />
              </div>
              <div>
                <label style={{ fontSize: 11, color: "#8E8E93" }}>Email</label>
                <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", border: "1px solid #E5E5EA", borderRadius: 8, padding: "8px", marginTop: 4, outline: "none", fontSize: 14 }} />
              </div>
              <div>
                <label style={{ fontSize: 11, color: "#8E8E93" }}>{lang === "vi" ? "Số điện thoại" : "Phone"}</label>
                <input value={phone} onChange={e => setPhone(e.target.value)} style={{ width: "100%", border: "1px solid #E5E5EA", borderRadius: 8, padding: "8px", marginTop: 4, outline: "none", fontSize: 14 }} />
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, color: "#8E8E93" }}>{lang === "vi" ? "Họ & Tên" : "Full Name"}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#000", marginTop: 2 }}>{profiles?.nanny?.name || "Pham Thi Lan"}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#8E8E93" }}>Email</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#000", marginTop: 2 }}>{profiles?.nanny?.email || "lan.nanny@tguard.com"}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#8E8E93" }}>{lang === "vi" ? "Số điện thoại" : "Phone"}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#000", marginTop: 2 }}>{profiles?.nanny?.phone || "0987 654 321"}</div>
              </div>
            </div>
          )}
        </div>
        <button onClick={() => navigate("ai-caring-assistant")} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "#FFF", borderRadius: 16, border: "none", cursor: "pointer", marginBottom: 14, textAlign: "left", boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: "rgba(255,149,0,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#000" }}>{lang === "vi" ? "Trợ lý Chăm sóc AI" : "AI Caring Assistant"}</div>
            <div style={{ fontSize: 12, color: "#8E8E93" }}>{lang === "vi" ? "Tư vấn dinh dưỡng và chăm sóc bé" : "Consult nutrition & child care"}</div>
          </div>
          <ChevronRight style={{ width: 16, height: 16, color: "#D1D1D6" }} />
        </button>
        <div style={{ background: "#FFF", borderRadius: 16, padding: "16px", marginBottom: 14, boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#6C6C70", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 12 }}>
            {lang === "vi" ? "Cài đặt hệ thống" : "System Settings"}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 14, color: "#000" }}>{lang === "vi" ? "Chế độ tối (Dark Mode)" : "Dark Mode"}</span>
            <button onClick={() => setTheme?.(theme === "light" ? "dark" : "light")} style={{ width: 50, height: 28, borderRadius: 14, background: theme === "dark" ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.25s" }}>
              <div style={{ position: "absolute", top: 3, left: theme === "dark" ? 24 : 3, width: 22, height: 22, borderRadius: 11, background: "#FFF", transition: "left 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }}/>
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 14, color: "#000" }}>{lang === "vi" ? "Chế độ ngoại tuyến" : "Offline Mode"}</span>
            <button onClick={() => setIsOffline?.(!isOffline)} style={{ width: 50, height: 28, borderRadius: 14, background: isOffline ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.25s" }}>
              <div style={{ position: "absolute", top: 3, left: isOffline ? 24 : 3, width: 22, height: 22, borderRadius: 11, background: "#FFF", transition: "left 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }}/>
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 14, color: "#000" }}>{lang === "vi" ? "Xác thực Face ID" : "Face ID Security"}</span>
            <button onClick={() => setIsFaceIdEnabled?.(!isFaceIdEnabled)} style={{ width: 50, height: 28, borderRadius: 14, background: isFaceIdEnabled ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.25s" }}>
              <div style={{ position: "absolute", top: 3, left: isFaceIdEnabled ? 24 : 3, width: 22, height: 22, borderRadius: 11, background: "#FFF", transition: "left 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }}/>
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 14, color: "#000" }}>{lang === "vi" ? "Ngôn ngữ" : "Language"}</span>
            <div style={{ display: "flex", gap: 4 }}>
              <button onClick={() => setLang?.("vi")} style={{ padding: "4px 8px", borderRadius: 6, border: lang === "vi" ? `1px solid ${NANNY_C}` : "1px solid #E5E5EA", background: lang === "vi" ? `${NANNY_C}15` : "#FFF", color: lang === "vi" ? NANNY_C : "#6C6C70", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>VI</button>
              <button onClick={() => setLang?.("en")} style={{ padding: "4px 8px", borderRadius: 6, border: lang === "en" ? `1px solid ${NANNY_C}` : "1px solid #E5E5EA", background: lang === "en" ? `${NANNY_C}15` : "#FFF", color: lang === "en" ? NANNY_C : "#6C6C70", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>EN</button>
            </div>
          </div>
        </div>
        <button onClick={onLogout} style={{ width: "100%", height: 50, borderRadius: 14, border: "1.5px solid #FF3B30", background: "transparent", color: "#FF3B30", cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          {lang === "vi" ? "Đăng xuất" : "Log Out"}
        </button>
      </div>
    </div>
  );
}

// ─── NannyApp ─────────────────────────────────────────────────────────────────
export default function NannyApp({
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
  const [tab, setTab] = useState<NannyTab>("home");
  const [stack, setStack] = useState<NannyScreen[]>(["nanny-home"]);
  const screen = stack[stack.length - 1];

  const navigate = (s: NannyScreen, t?: NannyTab) => {
    if (t) setTab(t);
    setStack(prev => [...prev, s]);
  };
  const handleTab = (t: NannyTab) => {
    setTab(t);
    const map: Record<NannyTab, NannyScreen> = { home:"nanny-home", children:"child-tracking", diary:"care-diary", comm:"parent-comm", profile:"nanny-profile" };
    setStack([map[t]]);
  };

  const renderScreen = () => {
    switch (screen) {
      case "nanny-home":       return <NannyHomeScreen navigate={navigate} notifications={notifications} profiles={profiles}/>;
      case "child-tracking":   return <ChildTrackingScreen navigate={navigate}/>;
      case "child-detail":     return <ChildDetailScreen navigate={navigate}/>;
      case "care-diary":       return <CareDiaryScreen navigate={navigate}/>;
      case "diary-new":        return <DiaryNewScreen navigate={navigate} addNotification={addNotification} lang={lang}/>;
      case "daily-activities": return <DailyActivitiesScreen navigate={navigate}/>;
      case "check-in":         return <CheckInScreen navigate={navigate} addNotification={addNotification} lang={lang}/>;
      case "check-out":        return <CheckOutScreen navigate={navigate} addNotification={addNotification} lang={lang}/>;
      case "media-upload":     return <MediaUploadScreen navigate={navigate}/>;
      case "parent-comm":      return <ParentCommScreen navigate={navigate} chats={chats} profiles={profiles} lang={lang}/>;
      case "chat-thread":      return <ChatThreadScreen navigate={navigate} chats={chats} sendMessage={(t, m, r, n) => sendMessage(t, m + (isOffline ? " (Chờ kết nối ⏳)" : ""), r, n)} profiles={profiles} lang={lang}/>;
      case "emergency-alerts": return <EmergencyAlertsScreen navigate={navigate} addNotification={addNotification} lang={lang}/>;
      case "nanny-notifications": return <NannyNotificationCenterScreen navigate={navigate} notifications={notifications} markNotificationRead={markNotificationRead} markAllNotificationsRead={markAllNotificationsRead} lang={lang}/>;
      case "ai-caring-assistant": return <AICaringAssistantScreen navigate={navigate} isOffline={isOffline} lang={lang}/>;
      case "nanny-profile": return <NannyProfileScreen navigate={navigate} theme={theme} setTheme={setTheme} lang={lang} setLang={setLang} isOffline={isOffline} setIsOffline={setIsOffline} isFaceIdEnabled={isFaceIdEnabled} setIsFaceIdEnabled={setIsFaceIdEnabled} profiles={profiles} updateProfile={updateProfile} onLogout={onLogout}/>;
      default:                 return <NannyHomeScreen navigate={navigate} notifications={notifications} profiles={profiles}/>;
    }
  };

  const isChat = screen === "chat-thread";

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", overflow:"hidden", background:"#F2F2F7" }}>
      <motion.div key={screen} initial={{ opacity:0, x:18 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.24, ease:[0.25,0.46,0.45,0.94] }} style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
        {renderScreen()}
      </motion.div>
      {!isChat && <NannyTabBar tab={tab} onTab={handleTab}/>}
      {!isChat && <HomeBar theme={theme}/>}
    </div>
  );
}
