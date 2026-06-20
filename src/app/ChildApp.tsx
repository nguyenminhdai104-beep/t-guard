import React from "react";
import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  Crown, Gem, Flame, Sparkles,
  Home, Target, ShieldCheck, Trophy, Gift,
  Timer, AlertTriangle, RotateCw, Package,
  Play, CheckCircle, CircleX,
  Lock as LockIcon, Plus, Check, X,
  MapPin, Clock, Phone,
  ChevronLeft, ChevronRight,
  Star, BookOpen, Type, MessageCircle, Send, Bell,
} from "lucide-react";
import type { Theme, ChildScreen, ChildTab, Role, Language, NotificationItem, ChatMessage, UserProfile } from "./shared";
import { HomeBar, Btn } from "./shared";

const VOCAB_TOPICS = [
  { id: "animals", label: "Động vật",   emoji: "🐾", color: "#FF9500", count: 20 },
  { id: "food",    label: "Thức ăn",    emoji: "🍎", color: "#FF2D55", count: 24 },
  { id: "colors",  label: "Màu sắc",    emoji: "🎨", color: "#AF52DE", count: 12 },
  { id: "numbers", label: "Số đếm",     emoji: "🔢", color: "#007AFF", count: 15 },
  { id: "family",  label: "Gia đình",   emoji: "👨‍👩‍👧", color: "#34C759", count: 18 },
  { id: "school",  label: "Trường học", emoji: "🏫", color: "#5AC8FA", count: 22 },
];

const VOCAB_WORDS: Record<string, { vi: string; en: string; emoji: string; phonetic: string }[]> = {
  animals: [
    { vi: "Con mèo",  en: "Cat",      emoji: "🐱", phonetic: "/kæt/" },
    { vi: "Con chó",  en: "Dog",      emoji: "🐶", phonetic: "/dɒɡ/" },
    { vi: "Con voi",  en: "Elephant", emoji: "🐘", phonetic: "/ˈɛlɪfənt/" },
    { vi: "Con gà",   en: "Chicken",  emoji: "🐔", phonetic: "/ˈtʃɪkɪn/" },
    { vi: "Con thỏ",  en: "Rabbit",   emoji: "🐰", phonetic: "/ˈræbɪt/" },
    { vi: "Con cá",   en: "Fish",     emoji: "🐟", phonetic: "/fɪʃ/" },
  ],
  food: [
    { vi: "Quả táo",   en: "Apple",  emoji: "🍎", phonetic: "/ˈæpəl/" },
    { vi: "Quả chuối", en: "Banana", emoji: "🍌", phonetic: "/bəˈnɑːnə/" },
    { vi: "Cơm",       en: "Rice",   emoji: "🍚", phonetic: "/raɪs/" },
    { vi: "Sữa",       en: "Milk",   emoji: "🥛", phonetic: "/mɪlk/" },
    { vi: "Bánh mì",   en: "Bread",  emoji: "🍞", phonetic: "/brɛd/" },
    { vi: "Trứng",     en: "Egg",    emoji: "🥚", phonetic: "/ɛɡ/" },
  ],
  colors: [
    { vi: "Màu đỏ",      en: "Red",    emoji: "🔴", phonetic: "/rɛd/" },
    { vi: "Màu xanh lam",en: "Blue",   emoji: "🔵", phonetic: "/bluː/" },
    { vi: "Màu vàng",    en: "Yellow", emoji: "🟡", phonetic: "/ˈjɛloʊ/" },
    { vi: "Màu xanh lá", en: "Green",  emoji: "🟢", phonetic: "/ɡriːn/" },
    { vi: "Màu hồng",    en: "Pink",   emoji: "🩷", phonetic: "/pɪŋk/" },
    { vi: "Màu tím",     en: "Purple", emoji: "🟣", phonetic: "/ˈpɜːrpəl/" },
  ],
  numbers: [
    { vi: "Một",  en: "One",   emoji: "1️⃣", phonetic: "/wʌn/" },
    { vi: "Hai",  en: "Two",   emoji: "2️⃣", phonetic: "/tuː/" },
    { vi: "Ba",   en: "Three", emoji: "3️⃣", phonetic: "/θriː/" },
    { vi: "Bốn",  en: "Four",  emoji: "4️⃣", phonetic: "/fɔːr/" },
    { vi: "Năm",  en: "Five",  emoji: "5️⃣", phonetic: "/faɪv/" },
    { vi: "Sáu",  en: "Six",   emoji: "6️⃣", phonetic: "/sɪks/" },
  ],
  family: [
    { vi: "Bố",      en: "Father",  emoji: "👨", phonetic: "/ˈfɑːðər/" },
    { vi: "Mẹ",      en: "Mother",  emoji: "👩", phonetic: "/ˈmʌðər/" },
    { vi: "Anh",     en: "Brother", emoji: "👦", phonetic: "/ˈbrʌðər/" },
    { vi: "Chị",     en: "Sister",  emoji: "👧", phonetic: "/ˈsɪstər/" },
    { vi: "Ông",     en: "Grandpa", emoji: "👴", phonetic: "/ˈɡrænpɑː/" },
    { vi: "Bà",      en: "Grandma", emoji: "👵", phonetic: "/ˈɡrænmɑː/" },
  ],
  school: [
    { vi: "Sách",     en: "Book",    emoji: "📚", phonetic: "/bʊk/" },
    { vi: "Bút chì",  en: "Pencil",  emoji: "✏️", phonetic: "/ˈpɛnsəl/" },
    { vi: "Thước",    en: "Ruler",   emoji: "📏", phonetic: "/ˈruːlər/" },
    { vi: "Bảng",     en: "Board",   emoji: "🖼️", phonetic: "/bɔːrd/" },
    { vi: "Ghế",      en: "Chair",   emoji: "🪑", phonetic: "/tʃɛr/" },
    { vi: "Bàn",      en: "Desk",    emoji: "🪵", phonetic: "/dɛsk/" },
  ],
};

const DAILY_MISSIONS = [
  { id: "m1", title: "Học 5 từ vựng",    desc: "Hoàn thành 1 bộ flashcard",  xp: 50,  coins: 20, emoji: "📚", progress: 3, total: 5,  done: false },
  { id: "m2", title: "Làm 1 bài quiz",   desc: "Đạt ít nhất 80% điểm",       xp: 80,  coins: 30, emoji: "✏️", progress: 0, total: 1,  done: false },
  { id: "m3", title: "Đăng nhập hôm nay",desc: "Duy trì chuỗi ngày",          xp: 20,  coins: 10, emoji: "🔥", progress: 1, total: 1,  done: true  },
  { id: "m4", title: "Cho thú cưng ăn",  desc: "Chăm sóc Mochi một lần",      xp: 30,  coins: 15, emoji: "🐾", progress: 0, total: 1,  done: false },
];

const WEEKLY_CHALLENGE = { title: "Học siêu sao", desc: "Hoàn thành 20 bài quiz trong tuần", xp: 500, coins: 200, emoji: "⭐", progress: 8, total: 20 };

const ACHIEVEMENTS = [
  { id: "a1",  title: "Người mới bắt đầu",   desc: "Hoàn thành bộ từ vựng đầu tiên",   emoji: "🌱", unlocked: true,  xp: 100, date: "01/06/2026" },
  { id: "a2",  title: "Chuỗi 7 ngày",        desc: "Đăng nhập 7 ngày liên tiếp",        emoji: "🔥", unlocked: true,  xp: 200, date: "10/06/2026" },
  { id: "a3",  title: "Ngôi sao từ vựng",    desc: "Học 100 từ vựng",                   emoji: "⭐", unlocked: false, xp: 300, progress: 47, total: 100 },
  { id: "a4",  title: "Thần đồng quiz",      desc: "Đạt 100% trong 5 bài quiz liên tiếp",emoji: "🧠", unlocked: false, xp: 500, progress: 2, total: 5 },
  { id: "a5",  title: "Người chăm chỉ",      desc: "Học 30 ngày liên tiếp",             emoji: "💪", unlocked: false, xp: 1000, progress: 7, total: 30 },
  { id: "a6",  title: "Thám tử từ vựng",     desc: "Học tất cả 6 chủ đề",               emoji: "🔍", unlocked: true,  xp: 400, date: "15/06/2026" },
  { id: "a7",  title: "Nhà vô địch",         desc: "Đạt cấp độ 10",                     emoji: "🏆", unlocked: false, xp: 800, progress: 7, total: 10 },
  { id: "a8",  title: "Bạn tốt của thú cưng",desc: "Chăm sóc Mochi 14 ngày",            emoji: "🐾", unlocked: false, xp: 350, progress: 5, total: 14 },
];

const STICKERS = [
  { id:"s1",  emoji:"⭐", name:"Ngôi sao",    collected:true  },
  { id:"s2",  emoji:"🏆", name:"Chiến thắng", collected:true  },
  { id:"s3",  emoji:"🦁", name:"Sư tử",       collected:false },
  { id:"s4",  emoji:"🌈", name:"Cầu vồng",    collected:true  },
  { id:"s5",  emoji:"🎯", name:"Mục tiêu",    collected:true  },
  { id:"s6",  emoji:"🚀", name:"Tên lửa",     collected:false },
  { id:"s7",  emoji:"💎", name:"Kim cương",   collected:false },
  { id:"s8",  emoji:"🎭", name:"Nghệ sĩ",     collected:true  },
  { id:"s9",  emoji:"🦋", name:"Bướm",        collected:false },
  { id:"s10", emoji:"🌺", name:"Hoa",         collected:true  },
  { id:"s11", emoji:"🐉", name:"Rồng",        collected:false },
  { id:"s12", emoji:"🎸", name:"Guitar",      collected:false },
];

const THEMES_DATA = [
  { id: "forest",  name: "Rừng xanh",    colors: ["#34C759","#007AFF"], unlocked: true,  cost: 0   },
  { id: "sunset",  name: "Hoàng hôn",    colors: ["#FF9500","#FF2D55"], unlocked: false, cost: 500 },
  { id: "ocean",   name: "Đại dương",    colors: ["#5AC8FA","#007AFF"], unlocked: true,  cost: 300 },
  { id: "galaxy",  name: "Thiên hà",     colors: ["#AF52DE","#FF2D55"], unlocked: false, cost: 800 },
  { id: "candy",   name: "Kẹo ngọt",     colors: ["#FF2D55","#FFCC00"], unlocked: false, cost: 600 },
  { id: "jungle",  name: "Rừng nhiệt đới",colors:["#34C759","#FF9500"], unlocked: false, cost: 700 },
];

const SPIN_PRIZES = [
  { label: "50 XP",   emoji: "⭐", color: "#FFB800" },
  { label: "100 Xu",  emoji: "💰", color: "#FF9500" },
  { label: "Nhân đôi",emoji: "✨", color: "#AF52DE" },
  { label: "Sticker", emoji: "🎭", color: "#FF2D55" },
  { label: "20 XP",   emoji: "⚡", color: "#34C759" },
  { label: "Hòm kho", emoji: "📦", color: "#007AFF" },
  { label: "30 XP",   emoji: "⭐", color: "#FF6B6B" },
  { label: "200 Xu",  emoji: "💎", color: "#5AC8FA" },
];

const LEARN_EARN_LESSONS = [
  { id:"l1", title:"Toán vui lớp 2",      subject:"Toán học",   emoji:"🔢", xp:100, coins:40, duration:"15 phút", difficulty:"Dễ",    done:true  },
  { id:"l2", title:"Tiếng Việt – Chính tả",subject:"Tiếng Việt",emoji:"📝", xp:80,  coins:30, duration:"10 phút", difficulty:"Dễ",    done:false },
  { id:"l3", title:"Khoa học tự nhiên",   subject:"Khoa học",   emoji:"🔬", xp:120, coins:50, duration:"20 phút", difficulty:"Trung", done:false },
  { id:"l4", title:"Lịch sử Việt Nam",    subject:"Lịch sử",    emoji:"🏛️", xp:150, coins:60, duration:"25 phút", difficulty:"Khó",   done:false },
  { id:"l5", title:"Anh văn cơ bản",      subject:"Tiếng Anh",  emoji:"🗣️", xp:100, coins:40, duration:"15 phút", difficulty:"Dễ",    done:true  },
];

const SEASONAL_MISSIONS = [
  { title: "Thu thập 5 vỏ sò",    emoji: "🐚", xp: 80,  done: true  },
  { title: "Học 10 từ mùa hè",    emoji: "☀️", xp: 100, done: false },
  { title: "Quiz chủ đề biển",    emoji: "🌊", xp: 150, done: false },
  { title: "Chăm thú cưng 3 ngày",emoji: "🐾", xp: 120, done: true  },
];

const AVATARS_DATA = [
  { id:"av1",  emoji:"🦊", name:"Cáo cam",    unlocked:true  },
  { id:"av2",  emoji:"🐼", name:"Gấu trúc",   unlocked:true  },
  { id:"av3",  emoji:"🦁", name:"Sư tử",      unlocked:false },
  { id:"av4",  emoji:"🐸", name:"Ếch xanh",   unlocked:true  },
  { id:"av5",  emoji:"🐧", name:"Chim cánh cụt",unlocked:false},
  { id:"av6",  emoji:"🦄", name:"Kỳ lân",     unlocked:false },
  { id:"av7",  emoji:"🐯", name:"Hổ vằn",     unlocked:false },
  { id:"av8",  emoji:"🐙", name:"Bạch tuộc",  unlocked:true  },
];


const INITIAL_GAME: ChildGameState = {
  xp:650, level:7, xpToNext:700, streak:7, coins:1250,
  petMood:"happy", petHunger:60, petHappiness:80,
  spinUsedToday:false, treasureOpened:false,
  activeAvatar:"av1", activeTheme:"forest",
};

function PetSVG({ mood="happy", size=120 }: { mood?:"happy"|"sad"|"sleepy"|"excited"; size?:number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="112" rx="28" ry="5" fill="rgba(0,0,0,0.08)"/>
      <ellipse cx="60" cy="78" rx="30" ry="24" fill="#FF9500"/>
      <ellipse cx="60" cy="82" rx="17" ry="13" fill="#FFCC80"/>
      <circle cx="60" cy="47" r="29" fill="#FF9500"/>
      <ellipse cx="37" cy="23" rx="10" ry="13" fill="#FF9500"/>
      <ellipse cx="83" cy="23" rx="10" ry="13" fill="#FF9500"/>
      <ellipse cx="37" cy="23" rx="6" ry="8" fill="#FFCC80"/>
      <ellipse cx="83" cy="23" rx="6" ry="8" fill="#FFCC80"/>
      {mood==="sleepy" ? (
        <>
          <path d="M43 45 Q50 42 57 45" stroke="#1A0A00" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
          <path d="M63 45 Q70 42 77 45" stroke="#1A0A00" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
        </>
      ) : (
        <>
          <circle cx="50" cy="46" r="7" fill="#1A0A00"/>
          <circle cx="70" cy="46" r="7" fill="#1A0A00"/>
          <circle cx="52" cy="44" r="2.5" fill="white"/>
          <circle cx="72" cy="44" r="2.5" fill="white"/>
          {mood==="excited" && <>
            <path d="M47 40 L50 37 L53 40" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
            <path d="M67 40 L70 37 L73 40" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          </>}
        </>
      )}
      <ellipse cx="60" cy="53" rx="5" ry="3.5" fill="#CC4400"/>
      {mood==="happy"   && <path d="M53 59 Q60 66 67 59" stroke="#CC4400" strokeWidth="2.5" fill="none" strokeLinecap="round"/>}
      {mood==="sad"     && <path d="M53 63 Q60 57 67 63" stroke="#CC4400" strokeWidth="2.5" fill="none" strokeLinecap="round"/>}
      {mood==="sleepy"  && <path d="M55 61 Q60 64 65 61" stroke="#CC4400" strokeWidth="2" fill="none" strokeLinecap="round"/>}
      {mood==="excited" && <path d="M52 58 Q60 67 68 58" stroke="#CC4400" strokeWidth="2.5" fill="none" strokeLinecap="round"/>}
      <ellipse cx="40" cy="55" rx="7" ry="4" fill="rgba(255,100,60,0.3)"/>
      <ellipse cx="80" cy="55" rx="7" ry="4" fill="rgba(255,100,60,0.3)"/>
      <ellipse cx="36" cy="96" rx="10" ry="6" fill="#FFCC80"/>
      <ellipse cx="84" cy="96" rx="10" ry="6" fill="#FFCC80"/>
    </svg>
  );
}
function XPBar({ xp, xpToNext, level, coins }: { xp:number; xpToNext:number; level:number; coins:number }) {
  const pct = (xp/xpToNext)*100;
  return (
    <div style={{ padding:"10px 18px", background:"rgba(0,0,0,0.2)", borderRadius:14, display:"flex", alignItems:"center", gap:12 }}>
      <div style={{ width:36, height:36, borderRadius:18, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <Crown style={{ width:18, height:18, color:"#FFD700" }}/>
      </div>
      <div style={{ flex:1 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
          <span style={{ fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.9)" }}>Cấp {level}</span>
          <span style={{ fontSize:11, color:"rgba(255,255,255,0.65)" }}>{xp}/{xpToNext} XP</span>
        </div>
        <div style={{ height:6, borderRadius:3, background:"rgba(255,255,255,0.2)", overflow:"hidden" }}>
          <div style={{ width:`${pct}%`, height:"100%", borderRadius:3, background:"linear-gradient(90deg,#FFD700,#FF9500)", transition:"width 0.5s" }}/>
        </div>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:4, padding:"4px 10px", borderRadius:10, background:"rgba(255,255,255,0.15)" }}>
        <Gem style={{ width:13, height:13, color:"#5AC8FA" }}/><span style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>{coins.toLocaleString()}</span>
      </div>
    </div>
  );
}

function ChildTabBar({ tab, onTab }: { tab:ChildTab; onTab:(t:ChildTab)=>void }) {
  const tabs: { id:ChildTab; Icon:React.ElementType; label:string }[] = [
    { id:"home",     Icon:Home,       label:"Trang chủ" },
    { id:"learn",    Icon:BookOpen,   label:"Học tập"   },
    { id:"missions", Icon:Target,     label:"Nhiệm vụ"  },
    { id:"safety",   Icon:ShieldCheck,label:"An toàn"   },
    { id:"profile",  Icon:Star,       label:"Hồ sơ"     },
  ];
  return (
    <div style={{ display:"flex", background:"rgba(255,255,255,0.95)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(0,0,0,0.08)", padding:"8px 0 0", flexShrink:0 }}>
      {tabs.map(t=>{
        const active = tab===t.id;
        return (
          <button key={t.id} onClick={()=>onTab(t.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, background:"none", border:"none", cursor:"pointer", padding:"4px 0 12px", fontFamily:"inherit", transition:"transform 0.15s" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.9)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:42, height:28, borderRadius:14, background:active?"rgba(52,199,89,0.15)":"transparent", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" }}>
              <t.Icon style={{ width:22, height:22, color:active?"#34C759":"#8E8E93" }}/>
            </div>
            <span style={{ fontSize:10, fontWeight:active?700:400, color:active?"#34C759":"#8E8E93", letterSpacing:0.2 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Child Screens ─────────────────────────────────────────────────────────────

function ChildHomeScreen({ game, setGame, navigate, notifications, profiles }: { game:ChildGameState; setGame:React.Dispatch<React.SetStateAction<ChildGameState>>; navigate:(s:ChildScreen,t?:ChildTab)=>void; notifications:NotificationItem[]; profiles:Record<Role, UserProfile> }) {
  const modules = [
    { id:"vocab-topics",  label:"Từ vựng",   emoji:"📚", color:"#007AFF", bg:"#EBF5FF" },
    { id:"missions",      label:"Nhiệm vụ",  emoji:"🎯", color:"#AF52DE", bg:"#F5ECFF" },
    { id:"ai-study-buddy",label:"Bạn học AI",emoji:"🎓", color:"#34C759", bg:"#EDFAF2" },
    { id:"sos",           label:"SOS",        emoji:"🆘", color:"#FF3B30", bg:"#FFF0EE" },
    { id:"safe-zone",     label:"Safe Zone",  emoji:"📍", color:"#34C759", bg:"#EDFAF2" },
    { id:"eye-protection",label:"Bảo vệ mắt",emoji:"👁️", color:"#5AC8FA", bg:"#EAF8FF" },
    { id:"anti-uninstall",label:"Bảo vệ",    emoji:"🔒", color:"#FF9500", bg:"#FFF5E6" },
    { id:"learn-earn",    label:"Học & Thưởng",emoji:"🎁", color:"#FF2D55", bg:"#FFECF0" },
  ];
  const av = AVATARS_DATA.find(a=>a.id===game.activeAvatar) || AVATARS_DATA[0];
  const childNotes = notifications.filter(n => n.role === "child" || n.role === "all");
  const unreadCount = childNotes.filter(n => !n.read).length;
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      {/* Header gradient */}
      <div style={{ background:"linear-gradient(160deg,#1A5C2E 0%,#34C759 70%,#5AC8FA 100%)", padding:"56px 20px 24px", borderRadius:"0 0 28px 28px" }}>
        {/* Top row */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:46, height:46, borderRadius:23, background:"rgba(255,255,255,0.2)", border:"2px solid rgba(255,255,255,0.5)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>{av.emoji}</div>
            <div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,0.75)" }}>Xin chào,</div>
              <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{profiles?.child?.name || "Minh Khoa"}! 👋</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={()=>navigate("child-chat")} style={{ width:36, height:36, borderRadius:18, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <MessageCircle style={{ width:18, height:18, color:"#FFF" }}/>
            </button>
            <button onClick={()=>navigate("child-notifications")} style={{ width:36, height:36, borderRadius:18, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
              <Bell style={{ width:18, height:18, color:"#FFF" }}/>
              {unreadCount > 0 && (
                <div style={{ position:"absolute", top:-2, right:-2, width:14, height:14, borderRadius:7, background:"#FF3B30", border:"2.5px solid #34C759", display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, color:"#FFF", fontWeight:"bold" }}>
                  {unreadCount}
                </div>
              )}
            </button>
            <button onClick={()=>navigate("seasonal-event")} style={{ width:36, height:36, borderRadius:18, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Sparkles style={{ width:18, height:18, color:"#FFD700" }}/>
            </button>
          </div>
        </div>
        <XPBar xp={game.xp} xpToNext={game.xpToNext} level={game.level} coins={game.coins}/>
      </div>

      <div style={{ padding:"16px 16px 0" }}>
        {/* Pet card */}
        <div style={{ background:"#FFF", borderRadius:20, padding:"16px 20px", marginBottom:14, boxShadow:"0 2px 16px rgba(0,0,0,0.06)", display:"flex", alignItems:"center", gap:16 }}>
          <button onClick={()=>navigate("virtual-pet")} style={{ background:"none", border:"none", cursor:"pointer", padding:0, display:"flex", flexDirection:"column", alignItems:"center" }}>
            <PetSVG mood={game.petMood} size={80}/>
            <span style={{ fontSize:11, fontWeight:600, color:"#34C759", marginTop:2 }}>Mochi</span>
          </button>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:10 }}>Thú cưng của tôi</div>
            {[
              { label:"Đói bụng", val:game.petHunger, color:"#FF9500", icon:"🍖" },
              { label:"Hạnh phúc", val:game.petHappiness, color:"#FF2D55", icon:"❤️" },
            ].map(s=>(
              <div key={s.label} style={{ marginBottom:6 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                  <span style={{ fontSize:11, color:"#6C6C70" }}>{s.icon} {s.label}</span>
                  <span style={{ fontSize:11, fontWeight:600, color:s.color }}>{s.val}%</span>
                </div>
                <div style={{ height:5, borderRadius:3, background:"#F2F2F7", overflow:"hidden" }}>
                  <div style={{ width:`${s.val}%`, height:"100%", background:s.color, borderRadius:3, transition:"width 0.4s" }}/>
                </div>
              </div>
            ))}
            <div style={{ display:"flex", gap:8, marginTop:10 }}>
              {["🍖 Cho ăn","🎮 Chơi"].map((a,i)=>(
                <button key={i} onClick={()=>setGame(g=>({ ...g, petHunger:Math.min(100,g.petHunger+(i===0?20:0)), petHappiness:Math.min(100,g.petHappiness+(i===1?15:5)), petMood:i===1?"excited":"happy" }))} style={{ flex:1, height:30, borderRadius:8, background:"#F2F2F7", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, color:"#000", fontFamily:"inherit" }}>{a}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Module grid */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Tất cả tính năng</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:14 }}>
          {modules.map(m=>(
            <button key={m.id} onClick={()=>navigate(m.id as ChildScreen, m.id==="vocab-topics"||m.id==="learn-earn"?"learn":m.id==="missions"?"missions":m.id==="sos"||m.id==="safe-zone"||m.id==="eye-protection"||m.id==="anti-uninstall"?"safety":"home")} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, padding:"12px 6px", background:"#FFF", borderRadius:16, border:"none", cursor:"pointer", boxShadow:"0 1px 8px rgba(0,0,0,0.05)", transition:"transform 0.15s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.93)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <div style={{ width:44, height:44, borderRadius:14, background:m.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{m.emoji}</div>
              <span style={{ fontSize:10, fontWeight:600, color:"#000", textAlign:"center", lineHeight:1.3 }}>{m.label}</span>
            </button>
          ))}
        </div>

        {/* Quick rewards */}
        <div style={{ display:"flex", gap:10, marginBottom:16 }}>
          <button onClick={()=>navigate("lucky-spin","profile")} style={{ flex:1, padding:"12px 14px", background:"linear-gradient(135deg,#AF52DE 0%,#FF2D55 100%)", borderRadius:16, border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:10 }}>
            <RotateCw style={{ width:22, height:22, color:"#FFF" }}/>
            <div style={{ textAlign:"left" }}><div style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>Quay may mắn</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>{game.spinUsedToday?"Đã dùng hôm nay":"Còn 1 lượt hôm nay"}</div></div>
          </button>
          <button onClick={()=>navigate("treasure-box","profile")} style={{ flex:1, padding:"12px 14px", background:"linear-gradient(135deg,#FF9500 0%,#FF6B00 100%)", borderRadius:16, border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:10 }}>
            <Package style={{ width:22, height:22, color:"#FFF" }}/>
            <div style={{ textAlign:"left" }}><div style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>Hòm kho báu</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>{game.treasureOpened?"Đã mở":"Sẵn sàng mở!"}</div></div>
          </button>
        </div>
      </div>
    </div>
  );
}

function VocabTopicsScreen({ navigate }: { navigate:(s:ChildScreen,topic?:string)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#007AFF 0%,#5AC8FA 100%)", padding:"56px 20px 28px" }}>
        <div style={{ fontSize:26, fontWeight:800, color:"#FFF", marginBottom:4 }}>Học từ vựng 📚</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>Chọn chủ đề để bắt đầu học</div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
          {VOCAB_TOPICS.map(t=>(
            <button key={t.id} onClick={()=>navigate("vocab-flashcard",t.id)} style={{ padding:"20px 16px", background:"#FFF", borderRadius:20, border:"none", cursor:"pointer", textAlign:"left", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", display:"flex", flexDirection:"column", gap:8, transition:"transform 0.15s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.96)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <div style={{ width:52, height:52, borderRadius:16, background:`${t.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28 }}>{t.emoji}</div>
              <div style={{ fontSize:16, fontWeight:700, color:"#000" }}>{t.label}</div>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <span style={{ fontSize:12, color:"#8E8E93" }}>{t.count} từ</span>
                <div style={{ padding:"3px 10px", borderRadius:12, background:`${t.color}15` }}><span style={{ fontSize:11, fontWeight:600, color:t.color }}>Học ngay</span></div>
              </div>
              <div style={{ height:4, borderRadius:2, background:"#F2F2F7", overflow:"hidden" }}>
                <div style={{ width:"45%", height:"100%", background:t.color, borderRadius:2 }}/>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function VocabFlashcardScreen({ topic, navigate, setGame }: { topic:string; navigate:(s:ChildScreen,topic?:string)=>void; setGame:React.Dispatch<React.SetStateAction<ChildGameState>> }) {
  const words = VOCAB_WORDS[topic] || VOCAB_WORDS.animals;
  const tc = VOCAB_TOPICS.find(t=>t.id===topic) || VOCAB_TOPICS[0];
  const [idx,setIdx] = useState(0);
  const [flipped,setFlipped] = useState(false);
  const [known,setKnown] = useState<boolean[]>([]);

  const current = words[idx];
  const isLast = idx === words.length-1;

  const handleAnswer = (knew:boolean) => {
    const next = [...known, knew];
    setKnown(next);
    setFlipped(false);
    if (isLast) {
      navigate("vocab-quiz", topic);
    } else {
      setTimeout(()=>setIdx(i=>i+1), 200);
    }
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(135deg,${tc.color} 0%,${tc.color}AA 100%)`, padding:"56px 20px 20px" }}>
        <button onClick={()=>navigate("vocab-topics")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:12 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> {tc.label}
        </button>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:14, color:"rgba(255,255,255,0.85)", fontWeight:600 }}>{idx+1} / {words.length}</span>
          <div style={{ display:"flex", gap:3 }}>
            {words.map((_,i)=><div key={i} style={{ width:i<=idx?20:8, height:5, borderRadius:3, background:i<idx?"rgba(255,255,255,0.9)":(i===idx?"rgba(255,255,255,0.6)":"rgba(255,255,255,0.3)"), transition:"all 0.3s" }}/>)}
          </div>
        </div>
      </div>

      <div style={{ padding:"20px 16px" }}>
        {/* Flashcard */}
        <div onClick={()=>setFlipped(f=>!f)} style={{ width:"100%", minHeight:220, borderRadius:24, cursor:"pointer", perspective:1000, marginBottom:20 }}>
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.4 }}
            style={{ width:"100%", minHeight:220, position:"relative", transformStyle:"preserve-3d" }}
          >
            {/* Front */}
            <div style={{ position:"absolute", width:"100%", minHeight:220, backfaceVisibility:"hidden", background:"#FFF", borderRadius:24, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:12, boxShadow:"0 8px 32px rgba(0,0,0,0.1)", padding:"24px 20px" }}>
              <div style={{ fontSize:64 }}>{current.emoji}</div>
              <div style={{ fontSize:28, fontWeight:800, color:"#000" }}>{current.vi}</div>
              <div style={{ fontSize:13, color:"#8E8E93" }}>Nhấn để xem đáp án</div>
            </div>
            {/* Back */}
            <div style={{ position:"absolute", width:"100%", minHeight:220, backfaceVisibility:"hidden", transform:"rotateY(180deg)", background:`linear-gradient(135deg,${tc.color}15 0%,${tc.color}30 100%)`, borderRadius:24, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:10, border:`2px solid ${tc.color}40`, padding:"24px 20px" }}>
              <div style={{ fontSize:48 }}>{current.emoji}</div>
              <div style={{ fontSize:32, fontWeight:800, color:tc.color }}>{current.en}</div>
              <div style={{ fontSize:14, color:"#6C6C70", fontStyle:"italic" }}>{current.phonetic}</div>
              <div style={{ fontSize:13, color:"#8E8E93" }}>"{current.vi}"</div>
            </div>
          </motion.div>
        </div>

        {flipped && (
          <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} style={{ display:"flex", gap:12 }}>
            <button onClick={()=>handleAnswer(false)} style={{ flex:1, height:54, borderRadius:16, background:"#FFF", border:"2px solid #FF3B30", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, fontFamily:"inherit", fontSize:15, fontWeight:700, color:"#FF3B30", transition:"transform 0.12s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.96)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <CircleX style={{ width:20, height:20 }}/> Chưa biết
            </button>
            <button onClick={()=>handleAnswer(true)} style={{ flex:1, height:54, borderRadius:16, background:tc.color, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, fontFamily:"inherit", fontSize:15, fontWeight:700, color:"#FFF", boxShadow:`0 4px 16px ${tc.color}50`, transition:"transform 0.12s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.96)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <CheckCircle style={{ width:20, height:20 }}/> Đã biết!
            </button>
          </motion.div>
        )}
        {!flipped && (
          <div style={{ textAlign:"center", color:"#8E8E93", fontSize:13 }}>Nhấn vào thẻ để xem từ tiếng Anh</div>
        )}
      </div>
    </div>
  );
}

function VocabQuizScreen({
  topic,
  navigate,
  setGame,
  addNotification,
  lang,
  profiles
}: {
  topic: string;
  navigate: (s: ChildScreen, topic?: string) => void;
  setGame: React.Dispatch<React.SetStateAction<ChildGameState>>;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
  profiles?: Record<Role, UserProfile>;
}) {
  const words = VOCAB_WORDS[topic] || VOCAB_WORDS.animals;
  const tc = VOCAB_TOPICS.find(t=>t.id===topic) || VOCAB_TOPICS[0];
  const [qIdx,setQIdx] = useState(0);
  const [selected,setSelected] = useState<number|null>(null);
  const [score,setScore] = useState(0);
  const [answered,setAnswered] = useState(false);

  const current = words[qIdx];
  const wrongOpts = words.filter((_,i)=>i!==qIdx).sort(()=>Math.random()-0.5).slice(0,3);
  const [options] = useState(()=>{
    const opts = [...wrongOpts, current].sort(()=>Math.random()-0.5);
    return opts;
  });
  const correctIdx = options.findIndex(o=>o.en===current.en);

  const handleSelect = (i:number) => {
    if(answered) return;
    setSelected(i);
    setAnswered(true);
    const isCorrect = i === correctIdx;
    const finalScore = isCorrect ? score + 1 : score;
    if(isCorrect) setScore(s=>s+1);
    setTimeout(()=>{
      if(qIdx<words.length-1){ setQIdx(q=>q+1); setSelected(null); setAnswered(false); }
      else {
        const earnedXP = Math.round(finalScore/words.length*100);
        setGame(g=>({ ...g, xp:Math.min(g.xpToNext, g.xp+earnedXP) }));
        if (addNotification) {
          addNotification({
            role: "parent",
            type: "mission",
            title: lang === "vi" ? "Con hoàn thành bài học" : "Child completed vocabulary lesson",
            desc: lang === "vi" 
              ? `${profiles?.child?.name || "Minh Khoa"} đạt ${Math.round(finalScore/words.length*100)}% chủ đề ${tc.label} và nhận +${earnedXP} XP!` 
              : `${profiles?.child?.name || "Minh Khoa"} scored ${Math.round(finalScore/words.length*100)}% on topic ${tc.label} and earned +${earnedXP} XP!`,
            sev: finalScore/words.length >= 0.8 ? "ok" : "info"
          });
        }
        navigate("vocab-result",`${finalScore}:${words.length}:${earnedXP}`);
      }
    },900);
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:`linear-gradient(135deg,${tc.color} 0%,${tc.color}AA 100%)`, padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("vocab-topics")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:16 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Bài quiz
        </button>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
          <span style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>Câu {qIdx+1}/{words.length}</span>
          <div style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.2)", padding:"5px 12px", borderRadius:16 }}>
            <Star style={{ width:14, height:14, color:"#FFD700" }}/><span style={{ fontSize:14, fontWeight:700, color:"#FFF" }}>{score}</span>
          </div>
        </div>
        <div style={{ height:6, borderRadius:3, background:"rgba(255,255,255,0.25)" }}>
          <div style={{ width:`${((qIdx+1)/words.length)*100}%`, height:"100%", borderRadius:3, background:"#FFF", transition:"width 0.4s" }}/>
        </div>
      </div>

      <div style={{ padding:"20px 16px" }}>
        <div style={{ background:"#FFF", borderRadius:24, padding:"32px 24px", textAlign:"center", boxShadow:"0 4px 20px rgba(0,0,0,0.08)", marginBottom:20 }}>
          <div style={{ fontSize:72, marginBottom:12 }}>{current.emoji}</div>
          <div style={{ fontSize:14, color:"#8E8E93", marginBottom:4 }}>Từ này nghĩa là gì?</div>
          <div style={{ fontSize:22, fontWeight:700, color:"#000" }}>{current.vi}</div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {options.map((opt,i)=>{
            let bg = "#FFF"; let border = "rgba(0,0,0,0.08)"; let color = "#000";
            if(answered && i===correctIdx){ bg="#EDFAF2"; border="#34C759"; color="#1A7A3C"; }
            else if(answered && i===selected && i!==correctIdx){ bg="#FFF0EE"; border="#FF3B30"; color="#FF3B30"; }
            return (
              <button key={i} onClick={()=>handleSelect(i)} style={{ padding:"16px 18px", background:bg, borderRadius:16, border:`2px solid ${border}`, cursor:answered?"default":"pointer", textAlign:"left", fontFamily:"inherit", fontSize:16, fontWeight:600, color, display:"flex", alignItems:"center", gap:12, transition:"all 0.2s" }}>
                <div style={{ width:28, height:28, borderRadius:14, background:answered&&i===correctIdx?"#34C759":answered&&i===selected&&i!==correctIdx?"#FF3B30":"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  {answered&&i===correctIdx?<Check style={{ width:14, height:14, color:"#FFF" }} strokeWidth={3}/>:answered&&i===selected&&i!==correctIdx?<X style={{ width:14, height:14, color:"#FFF" }}/>:<span style={{ fontSize:12, fontWeight:700, color:"#8E8E93" }}>{["A","B","C","D"][i]}</span>}
                </div>
                {opt.en}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function VocabResultScreen({ result, navigate }: { result:string; navigate:(s:ChildScreen,t?:string)=>void }) {
  const [sc, total, xpStr] = result.split(":");
  const score=parseInt(sc||"0"); const tot=parseInt(total||"6"); const xp=parseInt(xpStr||"50");
  const pct = Math.round((score/tot)*100);
  const grade = pct>=90?"🏆 Xuất sắc!":pct>=70?"⭐ Tốt!":pct>=50?"👍 Khá!":"📚 Cần ôn lại";
  const gradeColor = pct>=90?"#FF9500":pct>=70?"#34C759":pct>=50?"#007AFF":"#AF52DE";
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px" }}>
      <motion.div initial={{ scale:0.7, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ type:"spring", stiffness:200 }} style={{ textAlign:"center", marginBottom:24 }}>
        <div style={{ fontSize:72, marginBottom:8 }}>{pct>=70?"🎉":"💪"}</div>
        <div style={{ fontSize:28, fontWeight:800, color:gradeColor, marginBottom:4 }}>{grade}</div>
        <div style={{ fontSize:16, color:"#6C6C70" }}>Bạn đúng {score}/{tot} câu</div>
      </motion.div>
      <div style={{ width:"100%", background:"#FFF", borderRadius:24, padding:"24px", marginBottom:20, boxShadow:"0 4px 20px rgba(0,0,0,0.08)" }}>
        <div style={{ display:"flex", justifyContent:"center", marginBottom:16 }}>
          <div style={{ width:100, height:100, borderRadius:50, background:`${gradeColor}15`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
            <svg width="100" height="100" style={{ position:"absolute", top:0, left:0 }}>
              <circle cx="50" cy="50" r="44" fill="none" stroke="#F2F2F7" strokeWidth="8"/>
              <circle cx="50" cy="50" r="44" fill="none" stroke={gradeColor} strokeWidth="8" strokeDasharray={`${pct*2.76} 276`} strokeLinecap="round" transform="rotate(-90 50 50)" style={{ transition:"stroke-dasharray 1s" }}/>
            </svg>
            <span style={{ fontSize:26, fontWeight:800, color:gradeColor }}>{pct}%</span>
          </div>
        </div>
        <div style={{ display:"flex", gap:16 }}>
          <div style={{ flex:1, textAlign:"center", padding:"12px", background:"#EDFAF2", borderRadius:14 }}>
            <div style={{ fontSize:20, fontWeight:700, color:"#34C759" }}>+{xp}</div>
            <div style={{ fontSize:11, color:"#6C6C70" }}>XP kiếm được</div>
          </div>
          <div style={{ flex:1, textAlign:"center", padding:"12px", background:"#FFF5E6", borderRadius:14 }}>
            <div style={{ fontSize:20, fontWeight:700, color:"#FF9500" }}>+{Math.round(xp*0.5)}</div>
            <div style={{ fontSize:11, color:"#6C6C70" }}>Xu nhận được</div>
          </div>
          <div style={{ flex:1, textAlign:"center", padding:"12px", background:"#EBF5FF", borderRadius:14 }}>
            <div style={{ fontSize:20, fontWeight:700, color:"#007AFF" }}>{score}/{tot}</div>
            <div style={{ fontSize:11, color:"#6C6C70" }}>Câu đúng</div>
          </div>
        </div>
      </div>
      <div style={{ width:"100%", display:"flex", flexDirection:"column", gap:10 }}>
        <Btn label="Học lại chủ đề" onClick={()=>navigate("vocab-topics")}/>
        <Btn label="Về trang chủ" onClick={()=>navigate("home")} variant="secondary"/>
      </div>
    </div>
  );
}

function LearnEarnScreen({ navigate, setGame }: { navigate:(s:ChildScreen,t?:string)=>void; setGame:React.Dispatch<React.SetStateAction<ChildGameState>> }) {
  const diffColor = { "Dễ":"#34C759", "Trung":"#FF9500", "Khó":"#FF3B30" };
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#FF2D55 0%,#FF6B00 100%)", padding:"56px 20px 24px" }}>
        <div style={{ fontSize:26, fontWeight:800, color:"#FFF", marginBottom:4 }}>Học là có thưởng 🎁</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>Hoàn thành bài học để nhận XP và Xu</div>
        <div style={{ display:"flex", gap:12, marginTop:16 }}>
          {[{label:"Đã học",val:"2",icon:"✅"},{label:"Cần học",val:"3",icon:"📚"},{label:"Tổng XP",val:"200",icon:"⚡"}].map(s=>(
            <div key={s.label} style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px 8px", textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{s.icon} {s.val}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.8)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {LEARN_EARN_LESSONS.map(l=>(
          <button key={l.id} onClick={()=>{ if(!l.done){ setGame(g=>({...g, xp:Math.min(g.xpToNext,g.xp+l.xp), coins:g.coins+l.coins})); } navigate("home"); }} style={{ width:"100%", display:"flex", alignItems:"center", gap:14, padding:"16px", background:"#FFF", borderRadius:18, border:`2px solid ${l.done?"#34C759":"rgba(0,0,0,0.05)"}`, cursor:"pointer", marginBottom:10, textAlign:"left", fontFamily:"inherit", boxShadow:"0 2px 10px rgba(0,0,0,0.05)", transition:"transform 0.12s" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.98)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:52, height:52, borderRadius:14, background:l.done?"#EDFAF2":"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0, border:l.done?"2px solid #34C759":"none" }}>{l.done?"✅":l.emoji}</div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3 }}>
                <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>{l.title}</div>
                <span style={{ fontSize:10, fontWeight:700, color:diffColor[l.difficulty as keyof typeof diffColor], background:`${diffColor[l.difficulty as keyof typeof diffColor]}15`, padding:"2px 7px", borderRadius:8 }}>{l.difficulty}</span>
              </div>
              <div style={{ fontSize:12, color:"#8E8E93", marginBottom:6 }}>{l.subject} • {l.duration}</div>
              <div style={{ display:"flex", gap:10 }}>
                <span style={{ fontSize:12, fontWeight:600, color:"#FF9500" }}>⚡ +{l.xp} XP</span>
                <span style={{ fontSize:12, fontWeight:600, color:"#5AC8FA" }}>💎 +{l.coins} Xu</span>
              </div>
            </div>
            <ChevronRight style={{ width:18, height:18, color:"#D1D1D6", flexShrink:0 }}/>
          </button>
        ))}
      </div>
    </div>
  );
}

function MissionsScreen({
  navigate,
  setGame,
  game,
  addNotification,
  lang,
  profiles
}: {
  navigate: (s: ChildScreen) => void;
  setGame: React.Dispatch<React.SetStateAction<ChildGameState>>;
  game: ChildGameState;
  addNotification?: (item: Omit<NotificationItem, "id" | "time" | "read">) => void;
  lang?: Language;
  profiles?: Record<Role, UserProfile>;
}) {
  const [missions, setMissions] = useState(DAILY_MISSIONS);

  const complete = (id:string) => {
    const m = missions.find(m=>m.id===id); if(!m||m.done) return;
    setMissions(prev=>prev.map(m=>m.id===id?{...m,done:true}:m));
    setGame(g=>({...g, xp:Math.min(g.xpToNext,g.xp+m.xp), coins:g.coins+m.coins}));
    if (addNotification) {
      addNotification({
        role: "parent",
        type: "mission",
        title: lang === "vi" ? "Con hoàn thành nhiệm vụ" : "Child completed mission",
        desc: lang === "vi" 
          ? `${profiles?.child?.name || "Minh Khoa"} đã hoàn thành: "${m.title}"` 
          : `${profiles?.child?.name || "Minh Khoa"} has completed: "${m.title}"`,
        sev: "ok"
      });
    }
    navigate("mission-complete");
  };

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#AF52DE 0%,#007AFF 100%)", padding:"56px 20px 24px" }}>
        <div style={{ fontSize:26, fontWeight:800, color:"#FFF", marginBottom:4 }}>Nhiệm vụ 🎯</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>Hoàn thành để nhận phần thưởng</div>
        <div style={{ display:"flex", gap:8, marginTop:16 }}>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px" }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>Đã hoàn thành</div>
            <div style={{ fontSize:20, fontWeight:700, color:"#FFF" }}>{missions.filter(m=>m.done).length}/{missions.length}</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px" }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>XP nhận được</div>
            <div style={{ fontSize:20, fontWeight:700, color:"#FFD700" }}>{missions.filter(m=>m.done).reduce((s,m)=>s+m.xp,0)} XP</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px" }}>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>Chuỗi ngày</div>
            <div style={{ fontSize:20, fontWeight:700, color:"#FFF" }}>🔥 {game.streak}</div>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Nhiệm vụ hằng ngày</div>
        {missions.map(m=>(
          <div key={m.id} style={{ background:"#FFF", borderRadius:18, padding:"16px", marginBottom:10, boxShadow:"0 2px 10px rgba(0,0,0,0.05)", border:`2px solid ${m.done?"#34C759":"transparent"}`, opacity:m.done?0.85:1 }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
              <div style={{ width:44, height:44, borderRadius:14, background:m.done?"#EDFAF2":"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{m.done?"✅":m.emoji}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:15, fontWeight:700, color:"#000", marginBottom:2 }}>{m.title}</div>
                <div style={{ fontSize:12, color:"#8E8E93", marginBottom:8 }}>{m.desc}</div>
                <div style={{ height:6, borderRadius:3, background:"#F2F2F7", overflow:"hidden", marginBottom:6 }}>
                  <div style={{ width:`${(m.progress/m.total)*100}%`, height:"100%", background:m.done?"#34C759":"#AF52DE", borderRadius:3, transition:"width 0.5s" }}/>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:11, color:"#8E8E93" }}>{m.done?m.total:m.progress}/{m.total}</span>
                  <div style={{ display:"flex", gap:8 }}>
                    <span style={{ fontSize:12, fontWeight:600, color:"#FF9500" }}>⚡ +{m.xp} XP</span>
                    <span style={{ fontSize:12, fontWeight:600, color:"#5AC8FA" }}>💎 +{m.coins}</span>
                  </div>
                </div>
              </div>
            </div>
            {!m.done && m.progress===m.total && (
              <button onClick={()=>complete(m.id)} style={{ width:"100%", marginTop:12, height:40, borderRadius:12, background:"linear-gradient(135deg,#AF52DE,#007AFF)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:700, fontFamily:"inherit" }}>
                Nhận thưởng!
              </button>
            )}
            {!m.done && m.progress<m.total && (
              <button onClick={()=>setMissions(prev=>prev.map(ms=>ms.id===m.id?{...ms,progress:Math.min(ms.total,ms.progress+1)}:ms))} style={{ width:"100%", marginTop:12, height:40, borderRadius:12, background:"#F2F2F7", border:"none", cursor:"pointer", color:"#000", fontSize:14, fontWeight:600, fontFamily:"inherit" }}>
                Tiếp tục làm →
              </button>
            )}
          </div>
        ))}

        {/* Weekly challenge */}
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10, marginTop:6 }}>Thử thách tuần</div>
        <div style={{ background:"linear-gradient(135deg,#FF9500 0%,#FF6B00 100%)", borderRadius:20, padding:"20px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
            <div style={{ fontSize:32 }}>{WEEKLY_CHALLENGE.emoji}</div>
            <div>
              <div style={{ fontSize:16, fontWeight:700, color:"#FFF" }}>{WEEKLY_CHALLENGE.title}</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.8)" }}>{WEEKLY_CHALLENGE.desc}</div>
            </div>
          </div>
          <div style={{ height:8, borderRadius:4, background:"rgba(255,255,255,0.25)", marginBottom:8 }}>
            <div style={{ width:`${(WEEKLY_CHALLENGE.progress/WEEKLY_CHALLENGE.total)*100}%`, height:"100%", borderRadius:4, background:"#FFF" }}/>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between" }}>
            <span style={{ fontSize:12, color:"rgba(255,255,255,0.85)" }}>{WEEKLY_CHALLENGE.progress}/{WEEKLY_CHALLENGE.total} bài quiz</span>
            <span style={{ fontSize:12, fontWeight:700, color:"#FFF" }}>+{WEEKLY_CHALLENGE.xp} XP + {WEEKLY_CHALLENGE.coins} Xu</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MissionCompleteScreen({ navigate }: { navigate:(s:ChildScreen)=>void }) {
  return (
    <div style={{ background:"linear-gradient(160deg,#1A5C2E 0%,#34C759 100%)", minHeight:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px" }}>
      <motion.div initial={{ scale:0, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ type:"spring", stiffness:150, delay:0.1 }} style={{ textAlign:"center" }}>
        <div style={{ fontSize:80, marginBottom:16 }}>🎉</div>
        <div style={{ fontSize:32, fontWeight:800, color:"#FFF", marginBottom:8 }}>Hoàn thành!</div>
        <div style={{ fontSize:16, color:"rgba(255,255,255,0.85)", marginBottom:32 }}>Bạn đã hoàn thành nhiệm vụ hôm nay</div>
        <div style={{ display:"flex", gap:16, justifyContent:"center", marginBottom:32 }}>
          {[{val:"+50",label:"XP",bg:"rgba(255,215,0,0.25)",color:"#FFD700"},{val:"+20",label:"Xu",bg:"rgba(90,200,250,0.25)",color:"#5AC8FA"},{val:"🔥 7",label:"Chuỗi ngày",bg:"rgba(255,255,255,0.15)",color:"#FFF"}].map(s=>(
            <div key={s.label} style={{ textAlign:"center", padding:"16px 20px", background:s.bg, borderRadius:18 }}>
              <div style={{ fontSize:24, fontWeight:800, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.8)", marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>
        <button onClick={()=>navigate("missions")} style={{ width:200, height:52, borderRadius:26, background:"#FFF", border:"none", cursor:"pointer", fontSize:16, fontWeight:700, color:"#34C759", fontFamily:"inherit", boxShadow:"0 8px 24px rgba(0,0,0,0.2)" }}>
          Tiếp tục!
        </button>
      </motion.div>
    </div>
  );
}

function SOSScreen({ navigate }: { navigate:(s:ChildScreen)=>void }) {
  const [pressed, setPressed] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (!pressed || sent) return;
    if (countdown <= 0) { setSent(true); return; }
    const id = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(id);
  }, [pressed, countdown, sent]);

  return (
    <div style={{ background:"#000", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <div style={{ background:"#1C1C1E", padding:"56px 20px 20px", borderRadius:"0 0 24px 24px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <AlertTriangle style={{ width:24, height:24, color:"#FF3B30" }}/>
          <div style={{ fontSize:20, fontWeight:700, color:"#FFF" }}>Khẩn cấp SOS</div>
        </div>
        <div style={{ fontSize:13, color:"#98989D", marginTop:4 }}>Nhấn và giữ nút đỏ để gửi tín hiệu cứu trợ</div>
      </div>

      <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"32px 24px" }}>
        {sent ? (
          <motion.div initial={{ scale:0 }} animate={{ scale:1 }} transition={{ type:"spring" }} style={{ textAlign:"center" }}>
            <div style={{ fontSize:72, marginBottom:16 }}>✅</div>
            <div style={{ fontSize:24, fontWeight:700, color:"#34C759", marginBottom:8 }}>Đã gửi tín hiệu!</div>
            <div style={{ fontSize:15, color:"#98989D", lineHeight:1.6 }}>Bố/Mẹ và đơn vị cứu hộ đã nhận được vị trí của bạn.</div>
            <button onClick={()=>{setPressed(false);setCountdown(3);setSent(false);}} style={{ marginTop:24, height:44, paddingLeft:24, paddingRight:24, borderRadius:22, background:"#1C1C1E", border:"2px solid #3A3A3C", cursor:"pointer", color:"#98989D", fontSize:14, fontWeight:600, fontFamily:"inherit" }}>Hủy tín hiệu</button>
          </motion.div>
        ) : (
          <>
            {/* SOS button */}
            <div style={{ position:"relative", marginBottom:32 }}>
              {pressed && [1,2,3].map(i=>(
                <motion.div key={i} initial={{ scale:1, opacity:0.6 }} animate={{ scale:1+i*0.3, opacity:0 }} transition={{ duration:1.5, repeat:Infinity, delay:i*0.3 }} style={{ position:"absolute", inset:0, borderRadius:"50%", border:"2px solid #FF3B30" }}/>
              ))}
              <button
                onPointerDown={()=>setPressed(true)}
                onPointerUp={()=>{ if(!sent){setPressed(false);setCountdown(3);} }}
                onPointerLeave={()=>{ if(!sent){setPressed(false);setCountdown(3);} }}
                style={{ width:180, height:180, borderRadius:90, background:pressed?"#C0000A":"#FF3B30", border:"8px solid rgba(255,59,48,0.3)", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:8, boxShadow:"0 0 60px rgba(255,59,48,0.5)", transition:"background 0.2s, transform 0.1s", transform:pressed?"scale(0.95)":"scale(1)" }}>
                <div style={{ fontSize:42, fontWeight:900, color:"#FFF" }}>SOS</div>
                <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", fontWeight:600 }}>{pressed?`Gửi sau ${countdown}s`:"Nhấn & giữ"}</div>
              </button>
            </div>

            <div style={{ width:"100%", marginBottom:20 }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#636366", marginBottom:10, textTransform:"uppercase", letterSpacing:0.5 }}>Liên hệ khẩn cấp</div>
              {[{name:"Mẹ – Nguyễn Thị Lan",phone:"0901 234 567",emoji:"👩"},{name:"Bố – Nguyễn Văn Hùng",phone:"0912 345 678",emoji:"👨"}].map(c=>(
                <div key={c.name} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px", background:"#1C1C1E", borderRadius:14, marginBottom:8 }}>
                  <div style={{ width:40, height:40, borderRadius:20, background:"#2C2C2E", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{c.emoji}</div>
                  <div style={{ flex:1 }}><div style={{ fontSize:14, fontWeight:600, color:"#FFF" }}>{c.name}</div><div style={{ fontSize:12, color:"#636366" }}>{c.phone}</div></div>
                  <button onClick={()=>{}} style={{ width:40, height:40, borderRadius:20, background:"#34C759", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Phone style={{ width:18, height:18, color:"#FFF" }}/>
                  </button>
                </div>
              ))}
            </div>

            <div style={{ background:"#1C1C1E", borderRadius:16, padding:"14px 16px", width:"100%" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                <MapPin style={{ width:16, height:16, color:"#34C759" }}/>
                <span style={{ fontSize:13, fontWeight:600, color:"#FFF" }}>Vị trí hiện tại</span>
              </div>
              <div style={{ fontSize:12, color:"#636366" }}>123 Nguyễn Du, Quận 1, TP.HCM</div>
              <div style={{ fontSize:11, color:"#34C759", marginTop:4 }}>● Đang chia sẻ vị trí thời gian thực</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SafeZoneScreen({ navigate }: { navigate:(s:ChildScreen)=>void }) {
  const [activeZone, setActiveZone] = useState("home");
  const zones = [
    { id:"home",   label:"Nhà",         radius:200, color:"#34C759", emoji:"🏠" },
    { id:"school", label:"Trường học",  radius:300, color:"#007AFF", emoji:"🏫" },
    { id:"park",   label:"Công viên",   radius:150, color:"#FF9500", emoji:"🌳" },
  ];
  const current = zones.find(z=>z.id===activeZone)!;
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#34C759 0%,#007AFF 100%)", padding:"56px 20px 24px" }}>
        <div style={{ fontSize:26, fontWeight:800, color:"#FFF", marginBottom:4 }}>Safe Zone 📍</div>
        <div style={{ background:"rgba(255,255,255,0.2)", borderRadius:14, padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
          <CheckCircle style={{ width:20, height:20, color:"#FFF" }}/>
          <div>
            <div style={{ fontSize:14, fontWeight:700, color:"#FFF" }}>Bạn đang trong vùng an toàn</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.8)" }}>Nhà – 123 Nguyễn Du, Q.1</div>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        {/* Map area */}
        <div style={{ background:"#FFF", borderRadius:20, overflow:"hidden", marginBottom:14, boxShadow:"0 2px 16px rgba(0,0,0,0.08)" }}>
          <div style={{ height:220, background:"#E8F4E8", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
            {/* Grid lines */}
            {[0,1,2,3].map(i=><div key={`h${i}`} style={{ position:"absolute", top:`${25*i}%`, left:0, right:0, height:1, background:"rgba(0,0,0,0.06)" }}/>)}
            {[0,1,2,3].map(i=><div key={`v${i}`} style={{ position:"absolute", left:`${25*i}%`, top:0, bottom:0, width:1, background:"rgba(0,0,0,0.06)" }}/>)}
            {/* Zone circle */}
            <div style={{ position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ width:160, height:160, borderRadius:80, border:`3px dashed ${current.color}60`, background:`${current.color}10`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <div style={{ width:90, height:90, borderRadius:45, background:`${current.color}25`, border:`2px solid ${current.color}50`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {/* Child position */}
                  <div style={{ width:28, height:28, borderRadius:14, background:current.color, border:"3px solid #FFF", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 4px 12px ${current.color}50` }}>
                    <span style={{ fontSize:14 }}>🧒</span>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ position:"absolute", bottom:10, right:10, background:"rgba(255,255,255,0.9)", borderRadius:10, padding:"4px 10px" }}>
              <span style={{ fontSize:10, fontWeight:600, color:"#6C6C70" }}>Bán kính {current.radius}m</span>
            </div>
          </div>
          <div style={{ padding:"12px 16px", display:"flex", gap:8 }}>
            {zones.map(z=>(
              <button key={z.id} onClick={()=>setActiveZone(z.id)} style={{ flex:1, height:36, borderRadius:10, background:activeZone===z.id?z.color:"#F2F2F7", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, color:activeZone===z.id?"#FFF":"#6C6C70", fontFamily:"inherit", transition:"all 0.2s" }}>
                {z.emoji} {z.label}
              </button>
            ))}
          </div>
        </div>

        {/* Zone status cards */}
        {zones.map(z=>(
          <div key={z.id} style={{ background:"#FFF", borderRadius:16, padding:"14px 16px", marginBottom:10, border:`2px solid ${activeZone===z.id?z.color:"transparent"}`, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:42, height:42, borderRadius:12, background:`${z.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{z.emoji}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>{z.label}</div>
                <div style={{ fontSize:12, color:"#8E8E93" }}>Bán kính {z.radius}m • Đang hoạt động</div>
              </div>
              <div style={{ padding:"4px 12px", borderRadius:20, background:`${z.color}15` }}><span style={{ fontSize:12, fontWeight:600, color:z.color }}>● Trong vùng</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EyeProtectionScreen({ navigate }: { navigate:(s:ChildScreen)=>void }) {
  const [sessionSecs, setSessionSecs] = useState(0);
  const [running, setRunning] = useState(true);
  const [showBreak, setShowBreak] = useState(false);
  const BREAK_INTERVAL = 20 * 60;

  useEffect(()=>{
    if(!running) return;
    const id = setInterval(()=>{
      setSessionSecs(s=>{ if((s+1)%BREAK_INTERVAL===0) setShowBreak(true); return s+1; });
    },1000);
    return()=>clearInterval(id);
  },[running]);

  const fmt=(s:number)=>`${String(Math.floor(s/3600)).padStart(2,"0")}:${String(Math.floor((s%3600)/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  const todayMin = 142; const limit = 180;
  const pct = Math.min(100,(todayMin/limit)*100);

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      {showBreak && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center", padding:"24px" }}>
          <div style={{ background:"#FFF", borderRadius:24, padding:"32px 24px", textAlign:"center", maxWidth:320 }}>
            <div style={{ fontSize:56, marginBottom:12 }}>👁️</div>
            <div style={{ fontSize:22, fontWeight:700, color:"#000", marginBottom:8 }}>Nghỉ ngơi đôi mắt!</div>
            <div style={{ fontSize:14, color:"#6C6C70", lineHeight:1.6, marginBottom:20 }}>Bạn đã dùng màn hình 20 phút. Hãy nhìn xa 20 feet (6m) trong 20 giây để nghỉ mắt.</div>
            <div style={{ fontSize:40, fontWeight:800, color:"#007AFF", marginBottom:20 }}>20 giây</div>
            <Btn label="Đã nghỉ xong!" onClick={()=>setShowBreak(false)}/>
          </div>
        </div>
      )}
      <div style={{ background:"linear-gradient(135deg,#5AC8FA 0%,#007AFF 100%)", padding:"56px 20px 28px" }}>
        <div style={{ fontSize:26, fontWeight:800, color:"#FFF", marginBottom:4 }}>Bảo vệ mắt 👁️</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)", marginBottom:20 }}>Theo dõi thời gian sử dụng màn hình</div>
        <div style={{ textAlign:"center", marginBottom:20 }}>
          <div style={{ fontSize:48, fontWeight:800, color:"#FFF", fontVariantNumeric:"tabular-nums" }}>{fmt(sessionSecs)}</div>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.75)" }}>Phiên hiện tại</div>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button onClick={()=>setRunning(r=>!r)} style={{ flex:1, height:44, borderRadius:14, background:"rgba(255,255,255,0.2)", border:"2px solid rgba(255,255,255,0.4)", cursor:"pointer", color:"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            {running?<><Timer style={{ width:18, height:18 }}/> Tạm dừng</>:<><Play style={{ width:18, height:18 }}/> Tiếp tục</>}
          </button>
          <button onClick={()=>setSessionSecs(0)} style={{ flex:1, height:44, borderRadius:14, background:"rgba(255,255,255,0.15)", border:"2px solid rgba(255,255,255,0.3)", cursor:"pointer", color:"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit" }}>Đặt lại</button>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        <div style={{ background:"#FFF", borderRadius:20, padding:"20px", marginBottom:14, boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:12 }}>Hôm nay – {todayMin} phút / {limit} phút</div>
          <div style={{ height:12, borderRadius:6, background:"#F2F2F7", overflow:"hidden", marginBottom:8 }}>
            <div style={{ width:`${pct}%`, height:"100%", borderRadius:6, background:pct>90?"#FF3B30":pct>70?"#FF9500":"#34C759", transition:"width 0.5s" }}/>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between" }}>
            <span style={{ fontSize:12, color:"#8E8E93" }}>0 phút</span>
            <span style={{ fontSize:12, fontWeight:600, color:pct>90?"#FF3B30":"#34C759" }}>{limit-todayMin} phút còn lại</span>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:14 }}>
          {[{label:"Quy tắc 20-20-20",desc:"20 phút → nghỉ 20 giây → nhìn xa 20 feet",color:"#007AFF",emoji:"📐"},{label:"Giới hạn màn hình",desc:"Tối đa 3 giờ mỗi ngày",color:"#34C759",emoji:"⏰"},{label:"Nghỉ tiếp theo",desc:`${Math.floor((BREAK_INTERVAL-sessionSecs%BREAK_INTERVAL)/60)} phút nữa`,color:"#FF9500",emoji:"😴"}].map(c=>(
            <div key={c.label} style={{ background:"#FFF", borderRadius:16, padding:"14px 12px", boxShadow:"0 1px 8px rgba(0,0,0,0.05)", textAlign:"center" }}>
              <div style={{ fontSize:22, marginBottom:6 }}>{c.emoji}</div>
              <div style={{ fontSize:10, fontWeight:700, color:c.color, marginBottom:4 }}>{c.label}</div>
              <div style={{ fontSize:10, color:"#8E8E93", lineHeight:1.4 }}>{c.desc}</div>
            </div>
          ))}
        </div>

        <button onClick={()=>setShowBreak(true)} style={{ width:"100%", height:48, borderRadius:14, background:"linear-gradient(135deg,#5AC8FA 0%,#007AFF 100%)", border:"none", cursor:"pointer", color:"#FFF", fontSize:15, fontWeight:700, fontFamily:"inherit", boxShadow:"0 4px 16px rgba(0,122,255,0.3)" }}>
          😌 Bắt đầu nghỉ mắt ngay
        </button>
      </div>
    </div>
  );
}

function AntiUninstallScreen({ navigate }: { navigate:(s:ChildScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#FF9500 0%,#FF6B00 100%)", padding:"56px 20px 28px", textAlign:"center" }}>
        <div style={{ width:80, height:80, borderRadius:24, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
          <LockIcon style={{ width:42, height:42, color:"#FFF" }} strokeWidth={1.5}/>
        </div>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:6 }}>Chống gỡ cài đặt</div>
        <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.2)", padding:"6px 16px", borderRadius:20 }}>
          <div style={{ width:8, height:8, borderRadius:4, background:"#A5FF78" }}/>
          <span style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>Đang được bảo vệ</span>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        <div style={{ background:"#FFF", borderRadius:20, padding:"20px", marginBottom:14, boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:15, fontWeight:700, color:"#000", marginBottom:14 }}>Các tính năng đang bảo vệ</div>
          {[
            { title:"Không thể xóa ứng dụng",    desc:"T-GUARD được khóa bởi phụ huynh",       on:true  },
            { title:"Khóa cài đặt hệ thống",      desc:"Không thể thay đổi cấu hình thiết bị", on:true  },
            { title:"Theo dõi vị trí",             desc:"Vị trí chia sẻ với gia đình",           on:true  },
            { title:"Giám sát ứng dụng",           desc:"Danh sách app được phụ huynh quản lý",  on:true  },
            { title:"Lọc nội dung web",            desc:"Chặn trang web không phù hợp",          on:true  },
          ].map(f=>(
            <div key={f.title} style={{ display:"flex", alignItems:"center", gap:12, paddingBottom:12, marginBottom:12, borderBottom:"1px solid #F2F2F7" }}>
              <div style={{ width:36, height:36, borderRadius:10, background:"#EDFAF2", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <ShieldCheck style={{ width:18, height:18, color:"#34C759" }}/>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:600, color:"#000" }}>{f.title}</div>
                <div style={{ fontSize:11, color:"#8E8E93", marginTop:1 }}>{f.desc}</div>
              </div>
              <div style={{ width:44, height:26, borderRadius:13, background:f.on?"#34C759":"#E5E5EA", position:"relative", flexShrink:0 }}>
                <div style={{ position:"absolute", top:3, left:f.on?20:3, width:20, height:20, borderRadius:10, background:"#FFF", transition:"left 0.2s", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }}/>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background:"#FFF3CD", borderRadius:16, padding:"16px", border:"1px solid #FFD60A30" }}>
          <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
            <div style={{ fontSize:20 }}>ℹ️</div>
            <div>
              <div style={{ fontSize:13, fontWeight:700, color:"#7A5C00", marginBottom:4 }}>Chỉ phụ huynh có thể thay đổi</div>
              <div style={{ fontSize:12, color:"#8E6A00", lineHeight:1.5 }}>Các cài đặt bảo vệ được kiểm soát bởi tài khoản phụ huynh. Nếu cần thay đổi, hãy nhờ bố/mẹ hỗ trợ.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileScreen({
  game,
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
  game: ChildGameState;
  navigate: (s: ChildScreen) => void;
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
}) {
  const av = AVATARS_DATA.find(a=>a.id===game.activeAvatar)||AVATARS_DATA[0];
  const unlockedAch = ACHIEVEMENTS.filter(a=>a.unlocked).length;
  const collectedStk = STICKERS.filter(s=>s.collected).length;
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profiles?.child?.name || "Minh Khoa");
  const saveName = () => {
    if (updateProfile && nameInput.trim()) {
      updateProfile("child", { name: nameInput.trim() });
    }
    setEditing(false);
  };
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#0A2540 0%,#34C759 100%)", padding:"56px 20px 32px", textAlign:"center" }}>
        <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"center", gap:8 }}>
          <button onClick={()=>navigate("avatar")} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
            <div style={{ width:82, height:82, borderRadius:41, background:"rgba(255,255,255,0.2)", border:"3px solid rgba(255,255,255,0.6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:44 }}>{av.emoji}</div>
          </button>
          {editing ? (
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
              <input 
                value={nameInput} 
                onChange={e => setNameInput(e.target.value)} 
                style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", borderRadius: 8, padding: "4px 8px", color: "#FFF", fontSize: 16, outline: "none", fontWeight: 700, textAlign: "center", width: 140 }}
              />
              <button onClick={saveName} style={{ background: "#34C759", border: "none", borderRadius: 8, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#FFF" }}>
                <Check style={{ width: 16, height: 16 }} />
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
              <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{profiles?.child?.name || "Minh Khoa"}</div>
              <button onClick={() => setEditing(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.6)", padding: 0 }}>
                ✏️
              </button>
            </div>
          )}
          <button onClick={()=>navigate("avatar")} style={{ background: "none", border: "none", cursor: "pointer", marginTop: 4 }}>
            <div style={{ padding:"4px 14px", borderRadius:14, background:"rgba(255,255,255,0.2)" }}>
              <span style={{ fontSize:12, fontWeight:600, color:"rgba(255,255,255,0.9)" }}>{lang === "vi" ? "✏️ Đổi avatar" : "✏️ Change avatar"}</span>
            </div>
          </button>
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:20, marginTop:20 }}>
          {[{val:`Cấp ${game.level}`,label:"Cấp độ",emoji:"👑"},{val:`${game.streak} ngày`,label:"Chuỗi ngày",emoji:"🔥"},{val:game.coins.toLocaleString(),label:"Xu",emoji:"💎"}].map(s=>(
            <div key={s.label} style={{ textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{s.emoji} {s.val}</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {[
          { title:"Thú cưng Mochi",         emoji:"🐾", sub:"Đang vui vẻ",            screen:"virtual-pet"    as ChildScreen, bg:"#FFF5E6", color:"#FF9500" },
          { title:"Bộ sưu tập huy hiệu",    emoji:"🏆", sub:`${unlockedAch}/${ACHIEVEMENTS.length} đã mở`,  screen:"achievements"   as ChildScreen, bg:"#FFF5E6", color:"#FF9500" },
          { title:"Album nhãn dán",          emoji:"🎭", sub:`${collectedStk}/${STICKERS.length} nhãn dán`, screen:"sticker-collection" as ChildScreen, bg:"#EAF8FF", color:"#5AC8FA" },
          { title:"Hòm kho báu",             emoji:"📦", sub:game.treasureOpened?"Đã mở hôm nay":"Sẵn sàng mở!",  screen:"treasure-box"   as ChildScreen, bg:"#FFF5E6", color:"#FF9500" },
          { title:"Quay may mắn",            emoji:"🎡", sub:game.spinUsedToday?"Đã dùng hôm nay":"1 lượt miễn phí",  screen:"lucky-spin"     as ChildScreen, bg:"#F5ECFF", color:"#AF52DE" },
          { title:"Bộ chủ đề",              emoji:"🎨", sub:"2/6 đã mở khóa",        screen:"theme-unlock"   as ChildScreen, bg:"#EBF5FF", color:"#007AFF" },
          { title:"Sự kiện mùa hè 2026",    emoji:"☀️", sub:"3 ngày còn lại!",       screen:"seasonal-event" as ChildScreen, bg:"#FFF0EE", color:"#FF3B30" },
        ].map(item=>(
          <button key={item.title} onClick={()=>navigate(item.screen)} style={{ width:"100%", display:"flex", alignItems:"center", gap:14, padding:"14px 16px", background:"#FFF", borderRadius:16, border:"none", cursor:"pointer", marginBottom:9, textAlign:"left", fontFamily:"inherit", boxShadow:"0 1px 8px rgba(0,0,0,0.05)", transition:"transform 0.12s" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.98)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            <div style={{ width:44, height:44, borderRadius:13, background:item.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{item.emoji}</div>
            <div style={{ flex:1 }}><div style={{ fontSize:15, fontWeight:600, color:"#000" }}>{item.title}</div><div style={{ fontSize:12, color:"#8E8E93", marginTop:1 }}>{item.sub}</div></div>
            <ChevronRight style={{ width:18, height:18, color:"#D1D1D6", flexShrink:0 }}/>
          </button>
        ))}
        {/* Settings inside ProfileScreen */}
        {setTheme && setLang && theme && lang && (
          <div style={{ background: "#FFF", borderRadius: 18, padding: "18px", marginTop: 14, boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#6C6C70", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 12 }}>
              {lang === "vi" ? "Cài đặt & Giao diện" : "Settings & Interface"}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 14, color: "#000" }}>{lang === "vi" ? "Chế độ tối (Dark Mode)" : "Dark Mode"}</span>
              <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} style={{ width: 50, height: 28, borderRadius: 14, background: theme === "dark" ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.25s" }}>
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
                <button onClick={() => setLang("vi")} style={{ padding: "4px 8px", borderRadius: 6, border: lang === "vi" ? "1px solid #34C759" : "1px solid #E5E5EA", background: lang === "vi" ? "rgba(52,199,89,0.1)" : "#FFF", color: lang === "vi" ? "#34C759" : "#6C6C70", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>VI</button>
                <button onClick={() => setLang("en")} style={{ padding: "4px 8px", borderRadius: 6, border: lang === "en" ? "1px solid #34C759" : "1px solid #E5E5EA", background: lang === "en" ? "rgba(52,199,89,0.1)" : "#FFF", color: lang === "en" ? "#34C759" : "#6C6C70", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>EN</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AvatarScreen({ game, setGame, navigate }: { game:ChildGameState; setGame:React.Dispatch<React.SetStateAction<ChildGameState>>; navigate:(s:ChildScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#AF52DE 0%,#FF2D55 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Chọn Avatar 🎭</div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)" }}>Cá nhân hóa nhân vật của bạn</div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Current */}
        <div style={{ background:"#FFF", borderRadius:20, padding:"20px", textAlign:"center", marginBottom:14, boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize:72, marginBottom:8 }}>{AVATARS_DATA.find(a=>a.id===game.activeAvatar)?.emoji}</div>
          <div style={{ fontSize:16, fontWeight:700, color:"#000" }}>{AVATARS_DATA.find(a=>a.id===game.activeAvatar)?.name}</div>
          <div style={{ fontSize:12, color:"#8E8E93" }}>Avatar hiện tại</div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
          {AVATARS_DATA.map(av=>{
            const active = game.activeAvatar===av.id;
            return (
              <button key={av.id} onClick={()=>av.unlocked&&setGame(g=>({...g,activeAvatar:av.id}))} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, padding:"14px 8px", background:"#FFF", borderRadius:18, border:`2px solid ${active?"#AF52DE":av.unlocked?"rgba(0,0,0,0.05)":"rgba(0,0,0,0.04)"}`, cursor:av.unlocked?"pointer":"not-allowed", opacity:av.unlocked?1:0.55, boxShadow:active?"0 4px 16px rgba(175,82,222,0.3)":"0 1px 6px rgba(0,0,0,0.04)", transition:"all 0.2s" }}>
                <div style={{ fontSize:36 }}>{av.unlocked?av.emoji:"🔒"}</div>
                <span style={{ fontSize:10, fontWeight:600, color:active?"#AF52DE":"#6C6C70", textAlign:"center", lineHeight:1.3 }}>{av.name}</span>
                {active && <div style={{ width:18, height:18, borderRadius:9, background:"#AF52DE", display:"flex", alignItems:"center", justifyContent:"center" }}><Check style={{ width:10, height:10, color:"#FFF" }} strokeWidth={3}/></div>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function VirtualPetScreen({ game, setGame, navigate }: { game:ChildGameState; setGame:React.Dispatch<React.SetStateAction<ChildGameState>>; navigate:(s:ChildScreen)=>void }) {
  const actions = [
    { label:"🍖 Cho ăn",    action:()=>setGame(g=>({...g,petHunger:Math.min(100,g.petHunger+30),petMood:"happy"  as const, coins:g.coins-5  })), cost:5,  xp:10, disabled:(g:ChildGameState)=>g.petHunger>=90||g.coins<5   },
    { label:"🎮 Cùng chơi", action:()=>setGame(g=>({...g,petHappiness:Math.min(100,g.petHappiness+25),petMood:"excited" as const,xp:Math.min(g.xpToNext,g.xp+15)})), cost:0,  xp:15, disabled:(_:ChildGameState)=>false },
    { label:"🛁 Tắm rửa",   action:()=>setGame(g=>({...g,petHappiness:Math.min(100,g.petHappiness+15),petMood:"happy" as const})), cost:0,  xp:8,  disabled:(_:ChildGameState)=>false },
    { label:"💊 Thuốc",     action:()=>setGame(g=>({...g,petHunger:Math.min(100,g.petHunger+10),petHappiness:Math.min(100,g.petHappiness+10),coins:g.coins-20})), cost:20, xp:20, disabled:(g:ChildGameState)=>g.coins<20 },
  ];
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#FF9500 0%,#FF6B00 100%)", padding:"56px 20px 28px" }}>
        <button onClick={()=>navigate("home")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:16 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Trang chủ
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <PetSVG mood={game.petMood} size={110}/>
          <div>
            <div style={{ fontSize:22, fontWeight:800, color:"#FFF", marginBottom:4 }}>Mochi 🐾</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.85)", marginBottom:8 }}>
              {game.petMood==="happy"?"Đang vui vẻ 😊":game.petMood==="excited"?"Đang hứng thú 🤩":game.petMood==="sad"?"Đang buồn 😢":"Đang buồn ngủ 😴"}
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <div style={{ padding:"4px 10px", borderRadius:10, background:"rgba(255,255,255,0.2)" }}><span style={{ fontSize:12, fontWeight:600, color:"#FFF" }}>Cấp 3</span></div>
              <div style={{ padding:"4px 10px", borderRadius:10, background:"rgba(255,255,255,0.15)" }}><span style={{ fontSize:12, fontWeight:600, color:"#FFF" }}>🏆 Bình thường</span></div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        <div style={{ background:"#FFF", borderRadius:20, padding:"20px", marginBottom:14, boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
          {[{label:"🍖 Đói bụng",val:game.petHunger,color:"#FF9500"},{label:"❤️ Hạnh phúc",val:game.petHappiness,color:"#FF2D55"},{label:"⚡ Năng lượng",val:75,color:"#34C759"}].map(s=>(
            <div key={s.label} style={{ marginBottom:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                <span style={{ fontSize:13, fontWeight:600, color:"#000" }}>{s.label}</span>
                <span style={{ fontSize:13, fontWeight:700, color:s.color }}>{s.val}%</span>
              </div>
              <div style={{ height:10, borderRadius:5, background:"#F2F2F7", overflow:"hidden" }}>
                <div style={{ width:`${s.val}%`, height:"100%", borderRadius:5, background:s.color, transition:"width 0.5s" }}/>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginBottom:14 }}>
          {actions.map((a,i)=>(
            <button key={i} onClick={()=>{if(!a.disabled(game))a.action();}} disabled={a.disabled(game)} style={{ padding:"14px", background:a.disabled(game)?"#F2F2F7":"#FFF", borderRadius:16, border:`1.5px solid ${a.disabled(game)?"transparent":"rgba(0,0,0,0.06)"}`, cursor:a.disabled(game)?"not-allowed":"pointer", opacity:a.disabled(game)?0.5:1, textAlign:"center", fontFamily:"inherit", boxShadow:a.disabled(game)?"none":"0 1px 8px rgba(0,0,0,0.05)", transition:"transform 0.12s" }}
              onPointerDown={e=>{if(!a.disabled(game))(e.currentTarget as HTMLButtonElement).style.transform="scale(0.95)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <div style={{ fontSize:22, marginBottom:4 }}>{a.label.split(" ")[0]}</div>
              <div style={{ fontSize:13, fontWeight:700, color:"#000" }}>{a.label.split(" ").slice(1).join(" ")}</div>
              <div style={{ display:"flex", gap:6, justifyContent:"center", marginTop:4 }}>
                {a.cost>0&&<span style={{ fontSize:11, color:"#5AC8FA" }}>💎 {a.cost}</span>}
                <span style={{ fontSize:11, color:"#FF9500" }}>+{a.xp} XP</span>
              </div>
            </button>
          ))}
        </div>

        <div style={{ background:"#FFF", borderRadius:16, padding:"16px" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:10 }}>Lịch sử chăm sóc hôm nay</div>
          {[{time:"08:30",action:"Cho ăn sáng 🍖"},{time:"12:00",action:"Cùng chơi 🎮"},{time:"14:30",action:"Tắm rửa 🛁"}].map(h=>(
            <div key={h.time} style={{ display:"flex", alignItems:"center", gap:10, paddingBottom:8, marginBottom:8, borderBottom:"1px solid #F2F2F7" }}>
              <span style={{ fontSize:12, color:"#8E8E93", width:40 }}>{h.time}</span>
              <span style={{ fontSize:13, color:"#000" }}>{h.action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AchievementsScreen({ navigate }: { navigate:(s:ChildScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#FF9500 0%,#FF6B00 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Bộ sưu tập huy hiệu 🏆</div>
        <div style={{ display:"flex", gap:14, marginTop:12 }}>
          <div style={{ textAlign:"center" }}><div style={{ fontSize:22, fontWeight:700, color:"#FFF" }}>{ACHIEVEMENTS.filter(a=>a.unlocked).length}</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.8)" }}>Đã mở</div></div>
          <div style={{ textAlign:"center" }}><div style={{ fontSize:22, fontWeight:700, color:"#FFF" }}>{ACHIEVEMENTS.filter(a=>!a.unlocked).length}</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.8)" }}>Còn lại</div></div>
          <div style={{ textAlign:"center" }}><div style={{ fontSize:22, fontWeight:700, color:"#FFF" }}>{ACHIEVEMENTS.filter(a=>a.unlocked).reduce((s,a)=>s+a.xp,0)}</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.8)" }}>XP tổng</div></div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {ACHIEVEMENTS.map(a=>(
          <div key={a.id} style={{ display:"flex", alignItems:"center", gap:14, padding:"16px", background:"#FFF", borderRadius:18, marginBottom:10, border:`2px solid ${a.unlocked?"#FFD70040":"transparent"}`, opacity:a.unlocked?1:0.7, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ width:56, height:56, borderRadius:18, background:a.unlocked?"#FFF5E6":"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, flexShrink:0, border:a.unlocked?"2px solid #FFD70040":"none" }}>
              {a.unlocked?a.emoji:"🔒"}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
                <span style={{ fontSize:14, fontWeight:700, color:"#000" }}>{a.title}</span>
                {a.unlocked&&<span style={{ fontSize:10, fontWeight:700, color:"#FF9500", background:"#FFF5E6", padding:"2px 7px", borderRadius:8 }}>+{a.xp} XP</span>}
              </div>
              <div style={{ fontSize:12, color:"#8E8E93", marginBottom:a.unlocked||!a.progress?0:6 }}>{a.desc}</div>
              {!a.unlocked&&a.progress!==undefined&&(
                <>
                  <div style={{ height:5, borderRadius:3, background:"#F2F2F7", overflow:"hidden", marginTop:4 }}>
                    <div style={{ width:`${(a.progress/a.total!)*100}%`, height:"100%", background:"#FF9500", borderRadius:3 }}/>
                  </div>
                  <span style={{ fontSize:10, color:"#8E8E93" }}>{a.progress}/{a.total}</span>
                </>
              )}
              {a.unlocked&&a.date&&<span style={{ fontSize:10, color:"#34C759" }}>✅ Hoàn thành {a.date}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TreasureBoxScreen({ game, setGame, navigate }: { game:ChildGameState; setGame:React.Dispatch<React.SetStateAction<ChildGameState>>; navigate:(s:ChildScreen)=>void }) {
  const [opened, setOpened] = useState(game.treasureOpened);
  const [reward, setReward] = useState<{emoji:string;label:string;val:string}|null>(null);
  const rewards = [{emoji:"⭐",label:"XP",val:"+100 XP"},{emoji:"💎",label:"Xu",val:"+200 Xu"},{emoji:"🎭",label:"Nhãn dán hiếm",val:"Sticker mới"},{emoji:"🎨",label:"Chủ đề",val:"Chủ đề Đại dương"},{emoji:"⚡",label:"XP bonus",val:"+150 XP"}];
  const open = () => {
    const r = rewards[Math.floor(Math.random()*rewards.length)];
    setReward(r); setOpened(true);
    setGame(g=>({...g,treasureOpened:true,coins:g.coins+(r.label==="Xu"?200:0),xp:Math.min(g.xpToNext,g.xp+(r.label==="XP"||r.label==="XP bonus"?parseInt(r.val)|100:0))}));
  };
  return (
    <div style={{ background:"#F2F2F7", flex:1, display:"flex", flexDirection:"column", alignItems:"center", overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ width:"100%", background:"linear-gradient(135deg,#FF9500 0%,#FF6B00 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:12 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>Hòm kho báu 📦</div>
      </div>
      <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"32px 24px" }}>
        <motion.div animate={{ rotate: opened?0:[-2,2,-2], scale: opened?1:[1,1.02,1] }} transition={{ repeat:opened?0:Infinity, duration:2 }} style={{ fontSize:120, marginBottom:24, cursor:opened?"default":"pointer", filter:opened?"brightness(1)":"drop-shadow(0 8px 24px rgba(255,149,0,0.5))" }} onClick={()=>!opened&&open()}>
          {opened?"📭":"📦"}
        </motion.div>
        {!opened ? (
          <>
            <div style={{ fontSize:22, fontWeight:700, color:"#000", marginBottom:8, textAlign:"center" }}>Hòm kho báu đang chờ!</div>
            <div style={{ fontSize:14, color:"#6C6C70", marginBottom:32, textAlign:"center" }}>Nhấn vào hòm để nhận phần thưởng ngẫu nhiên</div>
            <button onClick={open} style={{ height:56, paddingLeft:36, paddingRight:36, borderRadius:28, background:"linear-gradient(135deg,#FF9500,#FF6B00)", border:"none", cursor:"pointer", color:"#FFF", fontSize:17, fontWeight:700, fontFamily:"inherit", boxShadow:"0 8px 24px rgba(255,149,0,0.4)", display:"flex", alignItems:"center", gap:10 }}>
              <Gift style={{ width:22, height:22 }}/> Mở hòm kho báu!
            </button>
          </>
        ) : reward ? (
          <motion.div initial={{ scale:0, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ type:"spring", stiffness:200 }} style={{ textAlign:"center" }}>
            <div style={{ fontSize:72, marginBottom:12 }}>{reward.emoji}</div>
            <div style={{ fontSize:26, fontWeight:800, color:"#FF9500", marginBottom:4 }}>{reward.val}</div>
            <div style={{ fontSize:16, color:"#6C6C70", marginBottom:32 }}>Bạn nhận được {reward.label}!</div>
            <Btn label="Tuyệt vời!" onClick={()=>navigate("home")}/>
          </motion.div>
        ) : (
          <div style={{ textAlign:"center", color:"#6C6C70" }}>Hòm đã mở hôm nay. Quay lại ngày mai!</div>
        )}
      </div>
    </div>
  );
}

function LuckySpinScreen({ game, setGame, navigate }: { game:ChildGameState; setGame:React.Dispatch<React.SetStateAction<ChildGameState>>; navigate:(s:ChildScreen)=>void }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [prize, setPrize] = useState<typeof SPIN_PRIZES[0]|null>(null);
  const [used, setUsed] = useState(game.spinUsedToday);

  const spin = () => {
    if(spinning||used) return;
    const prizeIdx = Math.floor(Math.random()*SPIN_PRIZES.length);
    const segAngle = 360/SPIN_PRIZES.length;
    const targetAngle = 360*8 + (360 - prizeIdx*segAngle - segAngle/2);
    setRotation(r=>r+targetAngle);
    setSpinning(true);
    setTimeout(()=>{ setSpinning(false); setPrize(SPIN_PRIZES[prizeIdx]); setUsed(true); setGame(g=>({...g,spinUsedToday:true,coins:g.coins+(SPIN_PRIZES[prizeIdx].label.includes("Xu")?parseInt(SPIN_PRIZES[prizeIdx].label)|100:0),xp:Math.min(g.xpToNext,g.xp+(SPIN_PRIZES[prizeIdx].label.includes("XP")?parseInt(SPIN_PRIZES[prizeIdx].label)|50:0))})); }, 4200);
  };

  const segAngle = 360/SPIN_PRIZES.length;

  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#AF52DE 0%,#FF2D55 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:12 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF" }}>Vòng quay may mắn 🎡</div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginTop:4 }}>{used?"Đã dùng lượt hôm nay":"1 lượt miễn phí mỗi ngày"}</div>
      </div>

      <div style={{ padding:"20px 16px", display:"flex", flexDirection:"column", alignItems:"center" }}>
        {prize&&(
          <motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} style={{ background:"#FFF", borderRadius:20, padding:"16px 24px", marginBottom:16, textAlign:"center", boxShadow:"0 4px 20px rgba(0,0,0,0.1)", border:"2px solid #AF52DE30" }}>
            <div style={{ fontSize:36, marginBottom:4 }}>{prize.emoji}</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#AF52DE" }}>Bạn nhận được {prize.label}!</div>
          </motion.div>
        )}

        {/* Pointer */}
        <div style={{ width:0, height:0, borderLeft:"12px solid transparent", borderRight:"12px solid transparent", borderBottom:"24px solid #AF52DE", marginBottom:-4, zIndex:10, filter:"drop-shadow(0 2px 6px rgba(175,82,222,0.5))" }}/>

        {/* Wheel */}
        <div style={{ position:"relative", marginBottom:24 }}>
          <svg width="280" height="280" viewBox="-140 -140 280 280"
            style={{ transform:`rotate(${rotation}deg)`, transition:spinning?"transform 4.2s cubic-bezier(0.17,0.67,0.12,0.99)":"none" }}>
            {SPIN_PRIZES.map((p,i)=>{
              const startA = (i*segAngle-90)*Math.PI/180;
              const endA = ((i+1)*segAngle-90)*Math.PI/180;
              const x1=Math.cos(startA)*128, y1=Math.sin(startA)*128;
              const x2=Math.cos(endA)*128, y2=Math.sin(endA)*128;
              const mx=Math.cos((i+0.5)*segAngle*Math.PI/180-Math.PI/2)*80;
              const my=Math.sin((i+0.5)*segAngle*Math.PI/180-Math.PI/2)*80;
              return (
                <g key={i}>
                  <path d={`M 0 0 L ${x1} ${y1} A 128 128 0 0 1 ${x2} ${y2} Z`} fill={p.color} stroke="white" strokeWidth={2}/>
                  <text x={mx} y={my} textAnchor="middle" dominantBaseline="middle" style={{ fontSize:20, userSelect:"none" }}>{p.emoji}</text>
                  <text x={mx*0.55} y={my*0.55} textAnchor="middle" dominantBaseline="middle" fill="white" style={{ fontSize:7, fontWeight:"700", userSelect:"none" }}>{p.label}</text>
                </g>
              );
            })}
            <circle cx={0} cy={0} r={20} fill="white" stroke="#AF52DE" strokeWidth={3}/>
            <circle cx={0} cy={0} r={10} fill="#AF52DE"/>
          </svg>
          {/* Outer ring */}
          <div style={{ position:"absolute", inset:-8, borderRadius:"50%", border:"4px solid #AF52DE20", pointerEvents:"none" }}/>
        </div>

        <button onClick={spin} disabled={spinning||used} style={{ height:56, paddingLeft:40, paddingRight:40, borderRadius:28, background:used?"#E5E5EA":spinning?"#C084E8":"linear-gradient(135deg,#AF52DE,#FF2D55)", border:"none", cursor:used||spinning?"not-allowed":"pointer", color:"#FFF", fontSize:17, fontWeight:700, fontFamily:"inherit", opacity:used?0.7:1, boxShadow:used?"none":"0 6px 22px rgba(175,82,222,0.42)", display:"flex", alignItems:"center", gap:10, transition:"all 0.2s" }}>
          <RotateCw style={{ width:20, height:20 }}/>
          {spinning?"Đang quay...":used?"Đã dùng hôm nay":"Quay ngay!"}
        </button>
        {used&&<button onClick={()=>{}} style={{ marginTop:12, background:"none", border:"none", cursor:"pointer", color:"#AF52DE", fontSize:14, fontWeight:600, fontFamily:"inherit" }}>💎 Dùng 50 Xu để quay thêm</button>}
      </div>
    </div>
  );
}

function StickerScreen({ navigate }: { navigate:(s:ChildScreen)=>void }) {
  const collected = STICKERS.filter(s=>s.collected).length;
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#5AC8FA 0%,#AF52DE 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:12 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Album nhãn dán 🎭</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>{collected}/{STICKERS.length} nhãn dán đã sưu tầm</div>
        <div style={{ height:6, borderRadius:3, background:"rgba(255,255,255,0.25)", marginTop:12 }}>
          <div style={{ width:`${(collected/STICKERS.length)*100}%`, height:"100%", borderRadius:3, background:"#FFF" }}/>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
          {STICKERS.map(s=>(
            <div key={s.id} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, padding:"16px 8px", background:"#FFF", borderRadius:18, border:`2px solid ${s.collected?"#5AC8FA30":"transparent"}`, opacity:s.collected?1:0.45, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:34 }}>{s.collected?s.emoji:"❓"}</div>
              <span style={{ fontSize:10, fontWeight:600, color:s.collected?"#5AC8FA":"#8E8E93", textAlign:"center", lineHeight:1.3 }}>{s.collected?s.name:"???"}</span>
            </div>
          ))}
        </div>
        <div style={{ background:"#FFF", borderRadius:16, padding:"16px", marginTop:14, textAlign:"center", boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:6 }}>Nhận thêm nhãn dán</div>
          <div style={{ fontSize:13, color:"#6C6C70", marginBottom:14 }}>Hoàn thành nhiệm vụ và quiz để mở khóa nhãn dán mới</div>
          <Btn label="Đến Nhiệm vụ →" onClick={()=>navigate("missions")} size="md"/>
        </div>
      </div>
    </div>
  );
}

function ThemeUnlockScreen({ game, setGame, navigate }: { game:ChildGameState; setGame:React.Dispatch<React.SetStateAction<ChildGameState>>; navigate:(s:ChildScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#007AFF 0%,#AF52DE 100%)", padding:"56px 20px 24px" }}>
        <button onClick={()=>navigate("profile")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:12 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Hồ sơ
        </button>
        <div style={{ fontSize:24, fontWeight:800, color:"#FFF", marginBottom:4 }}>Bộ chủ đề 🎨</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)" }}>Cá nhân hóa giao diện T-GUARD</div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
          {THEMES_DATA.map(t=>{
            const active = game.activeTheme===t.id;
            const canBuy = !t.unlocked && game.coins>=t.cost;
            return (
              <button key={t.id} onClick={()=>{ if(t.unlocked) setGame(g=>({...g,activeTheme:t.id})); else if(canBuy) setGame(g=>({...g,coins:g.coins-t.cost,activeTheme:t.id})); }} style={{ padding:"20px 16px", background:"#FFF", borderRadius:20, border:`2px solid ${active?"#007AFF":"transparent"}`, cursor:(t.unlocked||canBuy)?"pointer":"not-allowed", opacity:(!t.unlocked&&!canBuy)?0.6:1, textAlign:"left", fontFamily:"inherit", boxShadow:active?"0 4px 20px rgba(0,122,255,0.25)":"0 1px 8px rgba(0,0,0,0.05)", transition:"all 0.2s" }}>
                <div style={{ height:52, borderRadius:14, background:`linear-gradient(135deg,${t.colors[0]},${t.colors[1]})`, marginBottom:10, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {active&&<Check style={{ width:24, height:24, color:"#FFF" }} strokeWidth={3}/>}
                </div>
                <div style={{ fontSize:14, fontWeight:700, color:"#000", marginBottom:3 }}>{t.name}</div>
                {t.unlocked ? <span style={{ fontSize:12, color:"#34C759", fontWeight:600 }}>{active?"✅ Đang dùng":"✅ Đã mở khóa"}</span>
                : <div style={{ display:"flex", alignItems:"center", gap:4 }}><Gem style={{ width:12, height:12, color:"#5AC8FA" }}/><span style={{ fontSize:12, fontWeight:600, color:canBuy?"#007AFF":"#8E8E93" }}>{t.cost} Xu{canBuy?" – Mua ngay":""}</span></div>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SeasonalEventScreen({ navigate }: { navigate:(s:ChildScreen)=>void }) {
  return (
    <div style={{ background:"#F2F2F7", flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      <div style={{ background:"linear-gradient(135deg,#FF9500 0%,#FFD700 50%,#FF6B00 100%)", padding:"56px 20px 28px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-40, right:-40, fontSize:120, opacity:0.15 }}>☀️</div>
        <button onClick={()=>navigate("home")} style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", color:"#FFF", fontSize:14, fontWeight:600, fontFamily:"inherit", padding:"6px 12px", borderRadius:20, marginBottom:14 }}>
          <ChevronLeft style={{ width:16, height:16 }}/> Trang chủ
        </button>
        <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
          <div style={{ fontSize:56 }}>☀️</div>
          <div>
            <div style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.85)", letterSpacing:1, textTransform:"uppercase" }}>Sự kiện đặc biệt</div>
            <div style={{ fontSize:24, fontWeight:800, color:"#FFF", lineHeight:1.2 }}>Mùa hè rực rỡ 2026</div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:6, marginTop:6, background:"rgba(255,255,255,0.2)", padding:"5px 12px", borderRadius:20 }}>
              <Clock style={{ width:13, height:13, color:"#FFF" }}/>
              <span style={{ fontSize:12, fontWeight:600, color:"#FFF" }}>Còn 3 ngày</span>
            </div>
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginTop:16 }}>
          {[{val:"4/4",label:"NV hoàn thành",icon:"🎯"},{val:"540",label:"XP sự kiện",icon:"⭐"},{val:"800",label:"Xu đặc biệt",icon:"💰"}].map(s=>(
            <div key={s.label} style={{ background:"rgba(255,255,255,0.2)", borderRadius:12, padding:"10px 8px", textAlign:"center" }}>
              <div style={{ fontSize:18, fontWeight:700, color:"#FFF" }}>{s.icon} {s.val}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.85)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"16px" }}>
        <div style={{ fontSize:13, fontWeight:700, color:"#6C6C70", letterSpacing:0.5, textTransform:"uppercase", marginBottom:10 }}>Nhiệm vụ sự kiện</div>
        {SEASONAL_MISSIONS.map((m,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", background:"#FFF", borderRadius:16, marginBottom:9, border:`2px solid ${m.done?"#34C759":"transparent"}`, boxShadow:"0 1px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ width:44, height:44, borderRadius:13, background:m.done?"#EDFAF2":"#FFF5E6", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{m.done?"✅":m.emoji}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, color:"#000" }}>{m.title}</div>
              <div style={{ fontSize:12, color:m.done?"#34C759":"#FF9500", fontWeight:600 }}>{m.done?"Hoàn thành! ✅":`+${m.xp} XP`}</div>
            </div>
            {!m.done&&<div style={{ padding:"6px 14px", borderRadius:14, background:"#FF9500", cursor:"pointer" }}><span style={{ fontSize:12, fontWeight:700, color:"#FFF" }}>Làm ngay</span></div>}
          </div>
        ))}

        <div style={{ background:"linear-gradient(135deg,#FF9500,#FF6B00)", borderRadius:20, padding:"20px", marginTop:6 }}>
          <div style={{ fontSize:16, fontWeight:700, color:"#FFF", marginBottom:8 }}>🎁 Phần thưởng sự kiện</div>
          {[{val:"1,000 XP",label:"Hoàn thành toàn bộ nhiệm vụ"},{val:"Avatar Sư tử",label:"Thu thập 15 vỏ sò"},{val:"Chủ đề Hoàng hôn",label:"Đạt 500 XP sự kiện"}].map(r=>(
            <div key={r.val} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10, padding:"10px 12px", background:"rgba(255,255,255,0.15)", borderRadius:12 }}>
              <Trophy style={{ width:18, height:18, color:"#FFD700", flexShrink:0 }}/>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:"#FFF" }}>{r.val}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.8)" }}>{r.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Child Chat Screen ─────────────────────────────────────────────────────────
function ChildChatScreen({
  navigate,
  chats,
  sendMessage,
  profiles,
  lang
}: {
  navigate: (s: ChildScreen) => void;
  chats: ChatMessage[];
  sendMessage: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles: Record<Role, UserProfile>;
  lang: Language;
}) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentThreadMessages = chats.filter(m => m.threadId === "parent-child");

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage("parent-child", inputText.trim(), "child", profiles.child.name);
    setInputText("");
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats]);

  return (
    <div style={{ background: "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1A5C2E 0%, #34C759 100%)", padding: "56px 20px 16px", flexShrink: 0 }}>
        <button onClick={() => navigate("home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} /> Trang chủ
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>👩</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#FFF" }}>{profiles.parent.name}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.75)" }}>{lang === "vi" ? "Bố mẹ đang trực tuyến" : "Parent is Online"}</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {currentThreadMessages.map((msg) => {
          const isMe = msg.senderRole === "child";
          return (
            <div key={msg.id} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}>
              {!isMe && (
                <div style={{ width: 28, height: 28, borderRadius: 14, background: "#E5E5EA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, marginRight: 8, alignSelf: "flex-end" }}>
                  👩
                </div>
              )}
              <div style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start", maxWidth: "70%" }}>
                <div style={{
                  padding: "10px 14px",
                  borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: isMe ? "#34C759" : "#FFF",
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
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "10px 14px 16px", background: "#FFF", borderTop: "1px solid rgba(0,0,0,0.08)", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            placeholder={lang === "vi" ? "Nhắn cho bố mẹ..." : "Message parent..."}
            style={{ flex: 1, background: "#F2F2F7", border: "none", outline: "none", borderRadius: 20, padding: "10px 14px", fontSize: 14, color: "#000", fontFamily: "inherit" }}
          />
          <button onClick={handleSend} disabled={!inputText.trim()} style={{ width: 40, height: 40, borderRadius: 20, background: inputText.trim() ? "#34C759" : "#E5E5EA", border: "none", cursor: inputText.trim() ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}>
            <Send style={{ width: 17, height: 17, color: "#FFF" }} />
          </button>
        </div>
      </div>
    </div>
  );
}

const STUDY_BUDDY_SUGGESTIONS_VI = [
  "Giải thích từ 'Elephant' 🐘",
  "Kể chuyện cổ tích ngắn 📖",
  "Cách nhớ từ vựng lâu 🧠",
  "Đố vui toán lớp 2 🔢"
];
const STUDY_BUDDY_SUGGESTIONS_EN = [
  "Explain 'Elephant' 🐘",
  "Tell a short fairy tale 📖",
  "How to memorize vocabulary 🧠",
  "Fun math quiz grade 2 🔢"
];
const STUDY_BUDDY_RESPONSES: Record<string, string> = {
  "elephant": "Từ 'Elephant' trong tiếng Anh nghĩa là con voi! Đây là loài động vật trên cạn lớn nhất thế giới, có cái vòi dài rất đặc biệt. Phát âm là /ˈɛlɪfənt/.",
  "voi": "Từ 'Elephant' trong tiếng Anh nghĩa là con voi! Đây là loài động vật trên cạn lớn nhất thế giới, có cái vòi dài rất đặc biệt. Phát âm là /ˈɛlɪfənt/.",
  "chuyện": "Ngày xửa ngày xưa, ở một ngôi làng nhỏ, có một chú thỏ tên là Mochi thích học tiếng Anh. Một hôm, Mochi gặp một chú rùa thông thái. Rùa bảo: 'Muốn học giỏi, mỗi ngày cháu hãy học 5 từ vựng nhé!'. Thỏ Mochi nghe lời và cuối cùng đã trở thành thám tử từ vựng tài ba của khu rừng!",
  "tale": "Once upon a time, in a small forest, there was a little rabbit named Mochi who loved English. One day, Mochi met a wise turtle. The turtle said: 'If you want to be smart, learn 5 words every day!'. Mochi did so and became the vocabulary champion of the forest!",
  "từ vựng": "Để nhớ từ vựng lâu, em hãy: 1. Liên tưởng tới hình ảnh hoặc emoji của từ đó; 2. Phát âm thật to; 3. Sử dụng Flashcard hàng ngày; 4. Luyện tập qua các bài Quiz thú vị như trên T-GUARD nhé!",
  "memorize": "To remember vocabulary longer: 1. Associate words with pictures/emojis; 2. Say them out loud; 3. Use flashcards daily; 4. Play fun quizzes like those on T-GUARD!",
  "toán": "Câu đố cho em đây: 'Trong vườn có 5 con thỏ và 3 con gà. Hỏi vườn đó có tổng cộng bao nhiêu cái chân?'. Em hãy suy nghĩ xem nào!",
  "math": "Here is a quiz for you: 'There are 5 rabbits and 3 chickens in the garden. How many legs are there in total?'. Think about it!",
};

function ChildNotificationCenterScreen({
  navigate,
  notifications,
  markNotificationRead,
  markAllNotificationsRead,
  lang
}: {
  navigate: (s: ChildScreen) => void;
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: Role | "all") => void;
  lang: Language;
}) {
  const markAll = () => markAllNotificationsRead("child");
  const typeIcon = (t: string) => ({ "screen-time": "⏱️", "location": "📍", "app": "📱", "reward": "🎁", "mission": "🎯", "security": "🛡️", "system": "⚙️" }[t] || "🔔");
  const childNotes = notifications.filter(n => n.role === "child" || n.role === "all");
  const unreadCount = childNotes.filter(n => !n.read).length;
  return (
    <div style={{ background: "#F2F2F7", flex: 1, overflowY: "auto", scrollbarWidth: "none", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "linear-gradient(135deg, #34C759 0%, #007AFF 100%)", padding: "56px 20px 24px", flexShrink: 0 }}>
        <button onClick={() => navigate("home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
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
        {childNotes.length === 0 ? (
          <div style={{ padding: "40px 0", textAlign: "center", color: "#8E8E93" }}>
            <div style={{ fontSize: 48, marginBottom: 10 }}>🔔</div>
            <div>{lang === "vi" ? "Không có thông báo nào" : "No notifications"}</div>
          </div>
        ) : (
          childNotes.map(n => (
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
                borderLeft: n.read ? "none" : "4px solid #34C759",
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

function AIStudyBuddyScreen({
  navigate,
  isOffline,
  lang
}: {
  navigate: (s: ChildScreen) => void;
  isOffline: boolean;
  lang: Language;
}) {
  const [messages, setMessages] = useState([
    { role: "ai", text: lang === "vi" ? "Chào bạn! Mình là Bạn học AI Mochi đây. Hôm nay bạn muốn cùng mình học gì nào? Cứ hỏi mình nhé!" : "Hello! I am Mochi, your AI Study Buddy. What would you like to study with me today? Feel free to ask!" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const suggestions = lang === "vi" ? STUDY_BUDDY_SUGGESTIONS_VI : STUDY_BUDDY_SUGGESTIONS_EN;
  const send = () => {
    if (!input.trim() || isOffline) return;
    const q = input.trim();
    setMessages(m => [...m, { role: "user", text: q }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const qLower = q.toLowerCase();
      let reply = "";
      if (lang === "vi") {
        const keyword = Object.keys(STUDY_BUDDY_RESPONSES).find(k => qLower.includes(k));
        reply = keyword ? STUDY_BUDDY_RESPONSES[keyword] : "Câu hỏi thú vị quá! Bạn học AI Mochi khuyên em nên ôn luyện từ vựng mỗi ngày để học giỏi hơn nhé. Có gì khó cứ hỏi Mochi!";
      } else {
        const keyword = Object.keys(STUDY_BUDDY_RESPONSES).find(k => qLower.includes(k));
        reply = keyword ? STUDY_BUDDY_RESPONSES[keyword] : "That's a very interesting question! Mochi suggests you practice vocabulary every day to get better. Let me know if you need help!";
      }
      setMessages(m => [...m, { role: "ai", text: reply }]);
      setTyping(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }, 1400);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };
  return (
    <div style={{ background: "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ background: "linear-gradient(135deg, #34C759 0%, #AF52DE 100%)", padding: "56px 20px 20px", flexShrink: 0 }}>
        <button onClick={() => navigate("home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} /> Trang chủ
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🎓</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#FFF" }}>{lang === "vi" ? "Bạn học AI Mochi" : "Mochi AI Study Buddy"}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>
              {isOffline ? (lang === "vi" ? "● Ngoại tuyến" : "● Offline") : (lang === "vi" ? "● Sẵn sàng hỗ trợ" : "● Ready to learn")}
            </div>
          </div>
        </div>
      </div>
      {isOffline && (
        <div style={{ background: "#FF9500", color: "#FFF", fontSize: 12, padding: "8px 12px", textAlign: "center", fontWeight: 600, flexShrink: 0 }}>
          {lang === "vi" ? "⚠️ Ngoại tuyến - Bạn học AI tạm thời không hoạt động trực tuyến" : "⚠️ Offline - AI Study Buddy is temporarily offline"}
        </div>
      )}
      <div style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none", padding: "14px 16px" }}>
        {messages.length <= 1 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: "#8E8E93", marginBottom: 8 }}>{lang === "vi" ? "Gợi ý hỏi Mochi:" : "Suggestions for Mochi:"}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {suggestions.map(s => (
                <button key={s} onClick={() => { setInput(s); setTimeout(send, 100); }} style={{ padding: "6px 12px", borderRadius: 16, background: "#FFF", border: "1.5px solid #34C75930", cursor: "pointer", fontSize: 12, fontWeight: 500, color: "#34C759", fontFamily: "inherit" }}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
            {m.role === "ai" && <div style={{ width: 28, height: 28, borderRadius: 14, background: "#34C759", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0, marginRight: 8, alignSelf: "flex-end" }}>🎓</div>}
            <div style={{ maxWidth: "78%", padding: "10px 14px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", background: m.role === "user" ? "#34C759" : "#FFF", boxShadow: "0 1px 6px rgba(0,0,0,0.08)", color: m.role === "user" ? "#FFF" : "#000" }}>
              <span style={{ fontSize: 14, lineHeight: 1.55 }}>{m.text}</span>
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#34C759", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🎓</div>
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
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder={lang === "vi" ? "Hỏi Mochi điều gì..." : "Ask Mochi anything..."} style={{ flex: 1, background: "#F2F2F7", border: "none", outline: "none", borderRadius: 20, padding: "10px 14px", fontSize: 15, color: "#000", fontFamily: "inherit" }} />
          <button onClick={send} disabled={!input.trim()} style={{ width: 40, height: 40, borderRadius: 20, background: input.trim() ? "#34C759" : "#E5E5EA", border: "none", cursor: input.trim() ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}>
            <Send style={{ width: 17, height: 17, color: "#FFF" }} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Child App Orchestrator ───────────────────────────────────────────────────
export default function ChildApp({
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
  const [tab, setTab] = useState<ChildTab>("home");
  const [stack, setStack] = useState<{screen:ChildScreen; topic?:string}[]>([{screen:"home"}]);
  const [game, setGame] = useState<ChildGameState>(INITIAL_GAME);

  const current = stack[stack.length-1];
  const screen = current.screen;
  const topic = current.topic || "animals";

  const navigate = (s: ChildScreen, topicOrTab?: string) => {
    const isTab = topicOrTab && ["home","learn","missions","safety","profile"].includes(topicOrTab);
    if(isTab) setTab(topicOrTab as ChildTab);
    setStack(prev=>[...prev,{screen:s,topic:isTab?undefined:topicOrTab}]);
  };

  const goBack = () => setStack(prev=>prev.length>1?prev.slice(0,-1):prev);

  const handleTabChange = (t: ChildTab) => {
    setTab(t);
    const map: Record<ChildTab,ChildScreen> = { home:"home", learn:"vocab-topics", missions:"missions", safety:"sos", profile:"profile" };
    setStack([{screen:map[t]}]);
  };

  const renderScreen = () => {
    switch(screen) {
      case "home":           return <ChildHomeScreen game={game} setGame={setGame} navigate={navigate} notifications={notifications} profiles={profiles}/>;
      case "vocab-topics":   return <VocabTopicsScreen navigate={navigate}/>;
      case "vocab-flashcard":return <VocabFlashcardScreen topic={topic} navigate={navigate} setGame={setGame}/>;
      case "vocab-quiz":     return <VocabQuizScreen topic={topic} navigate={navigate} setGame={setGame} addNotification={addNotification} lang={lang} profiles={profiles}/>;
      case "vocab-result":   return <VocabResultScreen result={topic} navigate={navigate}/>;
      case "learn-earn":     return <LearnEarnScreen navigate={navigate} setGame={setGame}/>;
      case "missions":       return <MissionsScreen navigate={navigate} setGame={setGame} game={game} addNotification={addNotification} lang={lang} profiles={profiles}/>;
      case "mission-complete":return <MissionCompleteScreen navigate={navigate}/>;
      case "sos":            return <SOSScreen navigate={navigate}/>;
      case "safe-zone":      return <SafeZoneScreen navigate={navigate}/>;
      case "eye-protection": return <EyeProtectionScreen navigate={navigate}/>;
      case "anti-uninstall": return <AntiUninstallScreen navigate={navigate}/>;
      case "profile":        return (
        <ProfileScreen
          game={game}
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
      case "avatar":         return <AvatarScreen game={game} setGame={setGame} navigate={navigate}/>;
      case "virtual-pet":    return <VirtualPetScreen game={game} setGame={setGame} navigate={navigate}/>;
      case "achievements":   return <AchievementsScreen navigate={navigate}/>;
      case "treasure-box":   return <TreasureBoxScreen game={game} setGame={setGame} navigate={navigate}/>;
      case "lucky-spin":     return <LuckySpinScreen game={game} setGame={setGame} navigate={navigate}/>;
      case "sticker-collection":return <StickerScreen navigate={navigate}/>;
      case "theme-unlock":   return <ThemeUnlockScreen game={game} setGame={setGame} navigate={navigate}/>;
      case "seasonal-event": return <SeasonalEventScreen navigate={navigate}/>;
      case "child-chat":     return <ChildChatScreen navigate={navigate} chats={chats} sendMessage={(t, m, r, n) => sendMessage(t, m + (isOffline ? " (Chờ kết nối ⏳)" : ""), r, n)} profiles={profiles} lang={lang}/>;
      case "child-notifications": return <ChildNotificationCenterScreen navigate={navigate} notifications={notifications} markNotificationRead={markNotificationRead} markAllNotificationsRead={markAllNotificationsRead} lang={lang}/>;
      case "ai-study-buddy": return <AIStudyBuddyScreen navigate={navigate} isOffline={isOffline} lang={lang}/>;
      default:               return <ChildHomeScreen game={game} setGame={setGame} navigate={navigate} notifications={notifications} profiles={profiles}/>;
    }
  };

  const noTab = ["mission-complete","level-up","sos","child-chat"].includes(screen);

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", overflow:"hidden", background:"#F2F2F7" }}>
      <motion.div key={screen} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.25, ease:[0.25,0.46,0.45,0.94] }} style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
        {renderScreen()}
      </motion.div>
      {!noTab && <ChildTabBar tab={tab} onTab={handleTabChange}/>}
      {!noTab && <HomeBar theme={theme}/>}
    </div>
  );
}
