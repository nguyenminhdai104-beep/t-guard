import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi, userApi, notificationApi, chatApi } from "./api";
import {
  Shield, Eye, EyeOff, ChevronLeft, ChevronRight,
  Mail, Lock, User, Phone, Check, RefreshCw, X,
  QrCode, Search, Sun, Moon, Bell, LogOut, Plus,
  Smartphone, Clock, MapPin, Settings,
  Baby, Users, Heart, Scan, // v2
} from "lucide-react";
import type { Screen, Role, Theme, OTPCtx, AppState, Language, NotificationItem, ChatMessage, UserProfile } from "./shared";
import { ROLES, StatusBar, HomeBar, Btn, Field, BackBtn, getTranslation } from "./shared";
import ChildApp from "./ChildApp";
import ParentApp from "./ParentApp";
import AdminApp from "./AdminApp";
import NannyApp from "./NannyApp";
import PsychApp from "./PsychApp";
import AdPartnerApp from "./AdPartnerApp";
import TeacherApp from "./TeacherApp";


const SLIDES = [
  { title: "Kiểm soát\nthời gian màn hình", desc: "Đặt giới hạn thông minh để bảo vệ sức khỏe mắt và tâm lý của trẻ.", gradient: ["#007AFF", "#5AC8FA"] as [string,string], Icon: Clock },
  { title: "Theo dõi vị trí\nan toàn",        desc: "Biết chính xác vị trí của con em theo thời gian thực.",             gradient: ["#34C759", "#007AFF"] as [string,string], Icon: MapPin },
  { title: "Kết nối\ngia đình",               desc: "Xây dựng mạng lưới chăm sóc toàn diện giữa gia đình và nhà trường.", gradient: ["#AF52DE", "#FF2D55"] as [string,string], Icon: Users },
];

const DASHBOARD_DATA: Record<Role, { title: string; subtitle: string; stats: { label:string; value:string }[]; activities: string[] }> = {
  admin:        { title: "Bảng điều khiển", subtitle: "Quản trị hệ thống T-GUARD", stats:[{label:"Người dùng",value:"12,847"},{label:"Hoạt động",value:"99.8%"},{label:"Cảnh báo",value:"3"},{label:"Báo cáo",value:"24"}], activities:["156 người dùng mới đăng ký","Cập nhật hệ thống v2.1.0","Báo cáo tuần tự động tạo","3 cảnh báo bảo mật đã xử lý"] },
  parent:       { title: "Tổng quan gia đình", subtitle: "Bảo vệ con em của bạn", stats:[{label:"Thiết bị",value:"3"},{label:"Thời gian MH",value:"4.2h"},{label:"Ứng dụng",value:"28"},{label:"An toàn",value:"100%"}], activities:["Minh Khoa dùng TikTok 45 phút","Bảo An về nhà lúc 17:30 ✅","Thiết bị iPad đã bị khóa","Báo cáo tuần sẵn sàng"] },
  child:        { title: "Không gian của tôi", subtitle: "Xin chào!", stats:[{label:"Điểm XP",value:"650"},{label:"Cấp độ",value:"7"},{label:"Huân chương",value:"12"},{label:"Chuỗi ngày",value:"7"}], activities:[] },
  teacher:      { title: "Lớp học của tôi", subtitle: "Quản lý học sinh trực tuyến", stats:[{label:"Học sinh",value:"42"},{label:"Trực tuyến",value:"38"},{label:"Bài tập",value:"7"},{label:"Báo cáo",value:"5"}], activities:["Nguyễn Văn A nộp bài Toán","Buổi học online 14:00 hôm nay","3 học sinh vắng không lý do","Bài kiểm tra tuần tới"] },
  nanny:        { title: "Trẻ đang trông", subtitle: "Chăm sóc và bảo vệ", stats:[{label:"Trẻ trông",value:"2"},{label:"Giờ hôm nay",value:"6h"},{label:"Hoạt động",value:"4"},{label:"Báo cáo",value:"1"}], activities:["Bữa trưa 11:30 hoàn thành ✅","Giờ ngủ 12:00–14:00","Bé Khoa ăn đủ bữa","Phụ huynh xem livestream"] },
  psychologist: { title: "Phòng tư vấn", subtitle: "Hỗ trợ sức khỏe tâm thần", stats:[{label:"Trẻ theo dõi",value:"18"},{label:"Buổi hôm nay",value:"4"},{label:"Cần chú ý",value:"2"},{label:"Báo cáo",value:"6"}], activities:["Tư vấn 10:00 – Bé An Nhiên","Báo cáo tháng 6 hoàn thành","2 trẻ cần theo dõi đặc biệt 🔴","Khuyến nghị gửi phụ huynh"] },
  "ad-partner": { title: "Chiến dịch QC", subtitle: "Quản lý và phân tích", stats:[{label:"Chiến dịch",value:"8"},{label:"Lượt xem",value:"125K"},{label:"CTR",value:"3.2%"},{label:"ROI",value:"+42%"}], activities:["Chiến dịch Hè 2026 đã duyệt","Báo cáo tháng 6 sẵn sàng","Ngân sách còn: 45M đ","3 quảng cáo chờ duyệt"] },
};

// ─── Auth Screens ─────────────────────────────────────────────────────────────
function SplashScreen({ onDone }: { onDone: ()=>void }) {
  useEffect(() => { const t = setTimeout(onDone, 2800); return ()=>clearTimeout(t); }, [onDone]);
  return (
    <div style={{ minHeight:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", background:"linear-gradient(155deg,#0A2540 0%,#0056D0 55%,#5AC8FA 100%)", position:"relative", overflow:"hidden" }}>
      {[340,240,160].map((s,i)=>(<div key={i} style={{ position:"absolute", width:s, height:s, borderRadius:"50%", border:`1px solid rgba(255,255,255,${0.05+i*0.04})`, top:"50%", left:"50%", transform:"translate(-50%,-50%)" }}/>))}
      <motion.div initial={{ scale:0.55, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:0.75, ease:[0.34,1.56,0.64,1] }} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:22, zIndex:1 }}>
        <div style={{ width:100, height:100, borderRadius:30, background:"rgba(255,255,255,0.13)", border:"1.5px solid rgba(255,255,255,0.3)", backdropFilter:"blur(16px)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 24px 64px rgba(0,0,0,0.35)" }}>
          <Shield style={{ width:54, height:54, color:"#FFF" }} strokeWidth={1.5}/>
        </div>
        <div style={{ textAlign:"center" }}>
          <div style={{ fontSize:42, fontWeight:800, color:"#FFF", letterSpacing:-1.5, lineHeight:1 }}>T-GUARD</div>
          <div style={{ fontSize:14, color:"rgba(255,255,255,0.65)", marginTop:8, letterSpacing:0.5 }}>Bảo vệ trẻ em trong thế giới số</div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.6, duration:0.8 }} style={{ position:"absolute", bottom:56, display:"flex", alignItems:"center", gap:10 }}>
        <div style={{ width:24, height:2, background:"rgba(255,255,255,0.4)", borderRadius:1 }}/>
        <span style={{ fontSize:11, color:"rgba(255,255,255,0.5)", letterSpacing:2.5, textTransform:"uppercase" }}>Version 1.0.0</span>
        <div style={{ width:24, height:2, background:"rgba(255,255,255,0.4)", borderRadius:1 }}/>
      </motion.div>
    </div>
  );
}

function OnboardingScreen({ onDone, theme }: { onDone:()=>void; theme:Theme }) {
  const [slide, setSlide] = useState(0);
  const isDark = theme==="dark"; const cur = SLIDES[slide]; const isLast = slide===SLIDES.length-1;
  return (
    <div style={{ minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <motion.div key={slide} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.4 }} style={{ height:340, flexShrink:0, background:`linear-gradient(140deg,${cur.gradient[0]} 0%,${cur.gradient[1]} 100%)`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", width:320, height:320, borderRadius:"50%", border:"1px solid rgba(255,255,255,0.12)", top:-80, right:-80 }}/>
        <div style={{ width:116, height:116, borderRadius:36, background:"rgba(255,255,255,0.16)", backdropFilter:"blur(12px)", border:"1.5px solid rgba(255,255,255,0.28)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 20px 60px rgba(0,0,0,0.22)" }}>
          <cur.Icon style={{ width:58, height:58, color:"#FFF" }} strokeWidth={1.4}/>
        </div>
      </motion.div>
      <div style={{ flex:1, background:isDark?"#1C1C1E":"#FFF", borderRadius:"30px 30px 0 0", marginTop:-22, padding:"28px 28px 0", display:"flex", flexDirection:"column" }}>
        <div style={{ display:"flex", gap:6, marginBottom:24 }}>
          {SLIDES.map((_,i)=>(<div key={i} style={{ height:4, borderRadius:2, width:i===slide?28:8, background:i===slide?"#007AFF":(isDark?"#3A3A3C":"#E5E5EA"), transition:"all 0.35s ease" }}/>))}
        </div>
        <motion.div key={slide} initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.35 }}>
          <h2 style={{ fontSize:29, fontWeight:700, lineHeight:1.22, color:isDark?"#FFF":"#000", marginBottom:12, whiteSpace:"pre-line" }}>{cur.title}</h2>
          <p style={{ fontSize:16, color:isDark?"#98989D":"#6C6C70", lineHeight:1.65 }}>{cur.desc}</p>
        </motion.div>
        <div style={{ flex:1 }}/>
        <div style={{ display:"flex", alignItems:"center", paddingBottom:28 }}>
          {!isLast && <button onClick={onDone} style={{ background:"none", border:"none", cursor:"pointer", color:isDark?"#636366":"#8E8E93", fontSize:16, fontWeight:500, fontFamily:"inherit" }}>Bỏ qua</button>}
          <div style={{ flex:1 }}/>
          <button onClick={()=>isLast?onDone():setSlide(s=>s+1)} style={{ width:54, height:54, borderRadius:27, background:"linear-gradient(135deg,#007AFF 0%,#0056D0 100%)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 6px 22px rgba(0,122,255,0.42)", transition:"transform 0.12s" }}
            onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.93)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
            {isLast ? <Check style={{ width:22, height:22, color:"#FFF" }}/> : <ChevronRight style={{ width:22, height:22, color:"#FFF" }}/>}
          </button>
        </div>
      </div>
    </div>
  );
}

function LoginScreen({ onLogin, onRegister, onForgot, theme }: { onLogin:(email:string, pwd:string)=>void; onRegister:()=>void; onForgot:()=>void; theme:Theme }) {
  const [email, setEmail] = useState(""); const [pwd, setPwd] = useState(""); const [showPwd, setShowPwd] = useState(false);
  const isDark = theme==="dark"; const bg = isDark?"#000":"#F2F2F7"; const card = isDark?"#1C1C1E":"#FFF";
  return (
    <div style={{ background:bg, minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <StatusBar theme={theme}/>
      <div style={{ flex:1, padding:"20px 24px 0", display:"flex", flexDirection:"column" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:30 }}>
          <div style={{ width:44, height:44, borderRadius:13, background:"linear-gradient(135deg,#0A2540 0%,#007AFF 100%)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 14px rgba(0,122,255,0.3)" }}>
            <Shield style={{ width:24, height:24, color:"#FFF" }} strokeWidth={1.5}/>
          </div>
          <div>
            <div style={{ fontSize:17, fontWeight:700, color:isDark?"#FFF":"#000" }}>T-GUARD</div>
            <div style={{ fontSize:11, color:isDark?"#636366":"#8E8E93" }}>Hệ sinh thái bảo vệ trẻ em</div>
          </div>
        </div>
        <h1 style={{ fontSize:33, fontWeight:700, color:isDark?"#FFF":"#000", lineHeight:1.2, marginBottom:6 }}>Chào mừng<br/>trở lại 👋</h1>
        <p style={{ fontSize:15, color:isDark?"#98989D":"#6C6C70", marginBottom:26 }}>Đăng nhập để tiếp tục bảo vệ gia đình</p>
        <div style={{ background:card, borderRadius:20, padding:20, display:"flex", flexDirection:"column", gap:14, boxShadow:isDark?"none":"0 2px 18px rgba(0,0,0,0.06)" }}>
          <Field label="Email hoặc số điện thoại" placeholder="example@email.com" value={email} onChange={setEmail} Icon={Mail} theme={theme}/>
          <Field label="Mật khẩu" placeholder="••••••••" value={pwd} onChange={setPwd} type={showPwd?"text":"password"} Icon={Lock} theme={theme}
            suffix={<button onClick={()=>setShowPwd(s=>!s)} style={{ background:"none", border:"none", cursor:"pointer", padding:0, display:"flex" }}>{showPwd?<EyeOff style={{ width:18, height:18, color:isDark?"#636366":"#8E8E93" }}/>:<Eye style={{ width:18, height:18, color:isDark?"#636366":"#8E8E93" }}/>}</button>}/>
          <div style={{ textAlign:"right", marginTop:-4 }}><button onClick={onForgot} style={{ background:"none", border:"none", cursor:"pointer", color:"#007AFF", fontSize:14, fontWeight:500, fontFamily:"inherit" }}>Quên mật khẩu?</button></div>
          <Btn label="Đăng nhập" onClick={() => onLogin(email, pwd)}/>
        </div>
        <div style={{ margin:"18px 0", display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ flex:1, height:1, background:isDark?"#2C2C2E":"#E5E5EA" }}/><span style={{ fontSize:13, color:isDark?"#636366":"#8E8E93" }}>hoặc tiếp tục với</span><div style={{ flex:1, height:1, background:isDark?"#2C2C2E":"#E5E5EA" }}/>
        </div>
        <div style={{ display:"flex", gap:12, marginBottom:24 }}>
          {[{emoji:"🍎",label:"Apple"},{emoji:"🌐",label:"Google"}].map(p=>(
            <button key={p.label} onClick={() => onLogin(email, pwd)} style={{ flex:1, height:52, borderRadius:14, background:card, border:`1.5px solid ${isDark?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.08)"}`, display:"flex", alignItems:"center", justifyContent:"center", gap:8, cursor:"pointer", fontFamily:"inherit", fontWeight:600, color:isDark?"#FFF":"#000", fontSize:15, transition:"transform 0.12s" }}
              onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.96)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
              <span style={{ fontSize:18 }}>{p.emoji}</span> {p.label}
            </button>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <div style={{ textAlign:"center", paddingBottom:4 }}>
          <span style={{ fontSize:15, color:isDark?"#98989D":"#6C6C70" }}>Chưa có tài khoản? </span>
          <button onClick={onRegister} style={{ background:"none", border:"none", cursor:"pointer", color:"#007AFF", fontSize:15, fontWeight:600, fontFamily:"inherit" }}>Đăng ký ngay</button>
        </div>
      </div>
      <HomeBar theme={theme}/>
    </div>
  );
}

function RegisterScreen({ onSuccess, onLogin, theme }: { onSuccess:(name:string, email:string, phone:string, pwd:string)=>void; onLogin:()=>void; theme:Theme }) {
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [phone,setPhone]=useState("");
  const [pwd,setPwd]=useState(""); const [confirm,setConfirm]=useState(""); const [showPwd,setShowPwd]=useState(false);
  const isDark=theme==="dark"; const bg=isDark?"#000":"#F2F2F7"; const card=isDark?"#1C1C1E":"#FFF";
  return (
    <div style={{ background:bg, minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <StatusBar theme={theme}/>
      <div style={{ flex:1, padding:"16px 24px 0", display:"flex", flexDirection:"column" }}>
        <h1 style={{ fontSize:29, fontWeight:700, color:isDark?"#FFF":"#000", marginBottom:4 }}>Tạo tài khoản</h1>
        <p style={{ fontSize:15, color:isDark?"#98989D":"#6C6C70", marginBottom:22 }}>Tham gia T-GUARD để bảo vệ gia đình</p>
        <div style={{ background:card, borderRadius:20, padding:20, display:"flex", flexDirection:"column", gap:13, boxShadow:isDark?"none":"0 2px 18px rgba(0,0,0,0.06)" }}>
          <Field label="Họ và tên" placeholder="Nguyễn Văn A" value={name} onChange={setName} Icon={User} theme={theme}/>
          <Field label="Email" placeholder="example@email.com" value={email} onChange={setEmail} Icon={Mail} theme={theme}/>
          <Field label="Số điện thoại" placeholder="0901 234 567" value={phone} onChange={setPhone} Icon={Phone} theme={theme}/>
          <Field label="Mật khẩu" placeholder="Ít nhất 8 ký tự" value={pwd} onChange={setPwd} type={showPwd?"text":"password"} Icon={Lock} theme={theme}
            suffix={<button onClick={()=>setShowPwd(s=>!s)} style={{ background:"none", border:"none", cursor:"pointer", padding:0, display:"flex" }}>{showPwd?<EyeOff style={{ width:18, height:18, color:isDark?"#636366":"#8E8E93" }}/>:<Eye style={{ width:18, height:18, color:isDark?"#636366":"#8E8E93" }}/>}</button>}/>
          <Field label="Xác nhận mật khẩu" placeholder="Nhập lại mật khẩu" value={confirm} onChange={setConfirm} type="password" Icon={Lock} theme={theme}/>
          <p style={{ fontSize:12, color:isDark?"#636366":"#8E8E93", lineHeight:1.55 }}>Bằng cách đăng ký, bạn đồng ý với <span style={{ color:"#007AFF" }}>Điều khoản dịch vụ</span> và <span style={{ color:"#007AFF" }}>Chính sách bảo mật</span>.</p>
          <Btn label="Tạo tài khoản" onClick={() => {
            if (!name || !email || !pwd) {
              alert("Vui lòng điền đầy đủ thông tin bắt buộc!");
              return;
            }
            if (pwd !== confirm) {
              alert("Mật khẩu xác nhận không khớp!");
              return;
            }
            onSuccess(name, email, phone, pwd);
          }}/>
        </div>
        <div style={{ flex:1 }}/>
        <div style={{ textAlign:"center", padding:"16px 0 4px" }}>
          <span style={{ fontSize:15, color:isDark?"#98989D":"#6C6C70" }}>Đã có tài khoản? </span>
          <button onClick={onLogin} style={{ background:"none", border:"none", cursor:"pointer", color:"#007AFF", fontSize:15, fontWeight:600, fontFamily:"inherit" }}>Đăng nhập</button>
        </div>
      </div>
      <HomeBar theme={theme}/>
    </div>
  );
}

function ForgotPasswordScreen({ onSend, onBack, theme }: { onSend:()=>void; onBack:()=>void; theme:Theme }) {
  const [email,setEmail]=useState(""); const isDark=theme==="dark"; const bg=isDark?"#000":"#F2F2F7"; const card=isDark?"#1C1C1E":"#FFF";
  return (
    <div style={{ background:bg, minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <StatusBar theme={theme}/>
      <div style={{ flex:1, padding:"16px 24px 0", display:"flex", flexDirection:"column" }}>
        <BackBtn onBack={onBack} theme={theme}/>
        <div style={{ width:72, height:72, borderRadius:22, background:"linear-gradient(135deg,#007AFF 0%,#5AC8FA 100%)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20, boxShadow:"0 8px 28px rgba(0,122,255,0.32)" }}><Lock style={{ width:36, height:36, color:"#FFF" }} strokeWidth={1.5}/></div>
        <h1 style={{ fontSize:29, fontWeight:700, color:isDark?"#FFF":"#000", marginBottom:10 }}>Quên mật khẩu?</h1>
        <p style={{ fontSize:15, color:isDark?"#98989D":"#6C6C70", marginBottom:28, lineHeight:1.65 }}>Nhập email hoặc số điện thoại để nhận mã OTP đặt lại mật khẩu.</p>
        <div style={{ background:card, borderRadius:20, padding:20, display:"flex", flexDirection:"column", gap:14, boxShadow:isDark?"none":"0 2px 18px rgba(0,0,0,0.06)" }}>
          <Field label="Email hoặc số điện thoại" placeholder="example@email.com" value={email} onChange={setEmail} Icon={Mail} theme={theme}/>
          <Btn label="Gửi mã OTP" onClick={onSend}/>
        </div>
      </div>
      <HomeBar theme={theme}/>
    </div>
  );
}

function OTPScreen({ onVerify, onBack, context, theme }: { onVerify:()=>void; onBack:()=>void; context:OTPCtx; theme:Theme }) {
  const [otp,setOtp]=useState(["","","","","",""]);
  const [timer,setTimer]=useState(60); const [canResend,setCanResend]=useState(false);
  const refs = useRef<(HTMLInputElement|null)[]>(Array(6).fill(null));
  const isDark=theme==="dark"; const bg=isDark?"#000":"#F2F2F7";
  useEffect(()=>{ if(timer<=0){setCanResend(true);return;} const id=setInterval(()=>setTimer(t=>t-1),1000); return()=>clearInterval(id); },[timer]);
  const handleChange=(i:number,v:string)=>{ if(!/^\d*$/.test(v))return; const n=[...otp]; n[i]=v.slice(-1); setOtp(n); if(v&&i<5)refs.current[i+1]?.focus(); };
  const handleKeyDown=(i:number,e:React.KeyboardEvent)=>{ if(e.key==="Backspace"&&!otp[i]&&i>0)refs.current[i-1]?.focus(); };
  const isComplete=otp.every(d=>d!=="");
  return (
    <div style={{ background:bg, minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <StatusBar theme={theme}/>
      <div style={{ flex:1, padding:"16px 24px 0", display:"flex", flexDirection:"column" }}>
        <BackBtn onBack={onBack} theme={theme}/>
        <div style={{ width:72, height:72, borderRadius:22, background:"linear-gradient(135deg,#34C759 0%,#007AFF 100%)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20, boxShadow:"0 8px 28px rgba(52,199,89,0.32)" }}><Smartphone style={{ width:36, height:36, color:"#FFF" }} strokeWidth={1.5}/></div>
        <h1 style={{ fontSize:29, fontWeight:700, color:isDark?"#FFF":"#000", marginBottom:10 }}>Xác minh OTP</h1>
        <p style={{ fontSize:15, color:isDark?"#98989D":"#6C6C70", marginBottom:32, lineHeight:1.65 }}>{context==="register"?"Nhập mã 6 chữ số đã gửi đến số điện thoại của bạn.":"Nhập mã 6 chữ số để đặt lại mật khẩu."}</p>
        <div style={{ display:"flex", gap:9, marginBottom:28 }}>
          {otp.map((digit,i)=>(
            <input key={i} ref={el=>{refs.current[i]=el;}} type="text" inputMode="numeric" maxLength={1} value={digit}
              onChange={e=>handleChange(i,e.target.value)} onKeyDown={e=>handleKeyDown(i,e)}
              style={{ flex:1, height:58, borderRadius:14, textAlign:"center", fontSize:26, fontWeight:700, border:"none", outline:"none", fontFamily:"inherit", background:digit?(isDark?"#1C1C1E":"#EBF5FF"):(isDark?"#2C2C2E":"#FFF"), color:digit?"#007AFF":(isDark?"#FFF":"#000"), boxShadow:digit?"0 0 0 2px rgba(0,122,255,0.5)":`0 0 0 1.5px ${isDark?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.07)"}`, transition:"all 0.18s" }}/>
          ))}
        </div>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          {canResend?<button onClick={()=>{setTimer(60);setCanResend(false);setOtp(["","","","","",""]);}} style={{ background:"none", border:"none", cursor:"pointer", color:"#007AFF", fontSize:15, fontWeight:600, fontFamily:"inherit", display:"inline-flex", alignItems:"center", gap:6 }}><RefreshCw style={{ width:15, height:15 }}/> Gửi lại mã OTP</button>
          :<span style={{ fontSize:15, color:isDark?"#636366":"#8E8E93" }}>Gửi lại sau <span style={{ color:"#007AFF", fontWeight:600 }}>{timer}s</span></span>}
        </div>
        <Btn label="Xác minh" onClick={isComplete?onVerify:()=>{}} disabled={!isComplete}/>
      </div>
      <HomeBar theme={theme}/>
    </div>
  );
}

function RoleSelectionScreen({ onSelect, theme }: { onSelect:(r:Role)=>void; theme:Theme }) {
  const [selected,setSelected]=useState<Role|null>(null);
  const isDark=theme==="dark"; const bg=isDark?"#000":"#F2F2F7";
  return (
    <div style={{ background:bg, minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <StatusBar theme={theme}/>
      <div style={{ flex:1, padding:"16px 20px 0", display:"flex", flexDirection:"column" }}>
        <h1 style={{ fontSize:29, fontWeight:700, color:isDark?"#FFF":"#000", marginBottom:5 }}>Chọn vai trò</h1>
        <p style={{ fontSize:15, color:isDark?"#98989D":"#6C6C70", marginBottom:18 }}>Vai trò xác định quyền truy cập của bạn</p>
        <div style={{ display:"flex", flexDirection:"column", gap:9, flex:1 }}>
          {ROLES.map(role=>{ const sel=selected===role.id; return (
            <button key={role.id} onClick={()=>setSelected(role.id)} style={{ display:"flex", alignItems:"center", gap:13, padding:"13px 14px", background:sel?(isDark?role.bgDark:role.bg):(isDark?"#1C1C1E":"#FFF"), borderRadius:16, border:`1.5px solid ${sel?role.color:(isDark?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)")}`, cursor:"pointer", textAlign:"left", fontFamily:"inherit", boxShadow:sel?`0 4px 18px ${role.color}28`:(isDark?"none":"0 1px 5px rgba(0,0,0,0.04)"), transform:sel?"scale(1.015)":"scale(1)", transition:"all 0.2s" }}>
              <div style={{ width:42, height:42, borderRadius:12, background:role.bg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, border:`1px solid ${role.color}25` }}><role.Icon style={{ width:21, height:21, color:role.color }}/></div>
              <div style={{ flex:1 }}><div style={{ fontSize:15, fontWeight:600, color:isDark?"#FFF":"#000" }}>{role.label}</div><div style={{ fontSize:12, color:isDark?"#636366":"#8E8E93", marginTop:1 }}>{role.desc}</div></div>
              <div style={{ width:22, height:22, borderRadius:11, border:`2px solid ${sel?role.color:(isDark?"#3A3A3C":"#D1D1D6")}`, background:sel?role.color:"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all 0.2s" }}>{sel&&<Check style={{ width:12, height:12, color:"#FFF" }} strokeWidth={3}/>}</div>
            </button>
          );})}
        </div>
        <div style={{ padding:"16px 0 4px" }}><Btn label="Tiếp tục" onClick={()=>selected&&onSelect(selected)} disabled={!selected}/></div>
      </div>
      <HomeBar theme={theme}/>
    </div>
  );
}

function AccountLinkingScreen({ onDone, theme }: { onDone:()=>void; theme:Theme }) {
  const [query,setQuery]=useState(""); const [linked,setLinked]=useState<string[]>([]);
  const isDark=theme==="dark"; const bg=isDark?"#000":"#F2F2F7"; const card=isDark?"#1C1C1E":"#FFF";
  const people=[{id:"1",name:"Nguyễn Minh Khoa",role:"Trẻ em",emoji:"👦"},{id:"2",name:"Trần Thị Bảo An",role:"Trẻ em",emoji:"👧"},{id:"3",name:"Lê Văn Hùng",role:"Phụ huynh",emoji:"👨"}].filter(p=>!query||p.name.toLowerCase().includes(query.toLowerCase()));
  const toggle=(id:string)=>setLinked(prev=>prev.includes(id)?prev.filter(i=>i!==id):[...prev,id]);
  return (
    <div style={{ background:bg, minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <StatusBar theme={theme}/>
      <div style={{ flex:1, padding:"16px 20px 0", display:"flex", flexDirection:"column" }}>
        <h1 style={{ fontSize:29, fontWeight:700, color:isDark?"#FFF":"#000", marginBottom:5 }}>Liên kết tài khoản</h1>
        <p style={{ fontSize:15, color:isDark?"#98989D":"#6C6C70", marginBottom:18 }}>Kết nối với các thành viên trong mạng lưới</p>
        <button onClick={()=>{}} style={{ display:"flex", alignItems:"center", gap:14, padding:"15px 18px", background:"linear-gradient(135deg,#0A2540 0%,#007AFF 100%)", borderRadius:16, border:"none", cursor:"pointer", marginBottom:14, boxShadow:"0 6px 22px rgba(0,122,255,0.32)", transition:"transform 0.12s" }} onPointerDown={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(0.97)"}} onPointerUp={e=>{(e.currentTarget as HTMLButtonElement).style.transform="scale(1)"}}>
          <QrCode style={{ width:28, height:28, color:"#FFF" }}/><div style={{ textAlign:"left", flex:1 }}><div style={{ fontSize:15, fontWeight:600, color:"#FFF" }}>Quét mã QR</div><div style={{ fontSize:12, color:"rgba(255,255,255,0.65)" }}>Kết nối nhanh bằng mã QR</div></div><ChevronRight style={{ width:18, height:18, color:"rgba(255,255,255,0.6)" }}/>
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:10, background:card, borderRadius:12, padding:"0 14px", height:46, marginBottom:14, border:`1.5px solid ${isDark?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)"}` }}>
          <Search style={{ width:17, height:17, color:isDark?"#636366":"#8E8E93" }}/><input placeholder="Tìm kiếm theo tên, email..." value={query} onChange={e=>setQuery(e.target.value)} style={{ flex:1, background:"transparent", border:"none", outline:"none", fontSize:15, color:isDark?"#FFF":"#000", fontFamily:"inherit" }}/>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:9, flex:1 }}>
          {people.map(p=>{ const isLinked=linked.includes(p.id); return (
            <div key={p.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", background:card, borderRadius:14, border:`1.5px solid ${isLinked?"#007AFF":(isDark?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)")}`, transition:"all 0.2s" }}>
              <div style={{ width:42, height:42, borderRadius:21, background:isDark?"#2C2C2E":"#F2F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{p.emoji}</div>
              <div style={{ flex:1 }}><div style={{ fontSize:14, fontWeight:600, color:isDark?"#FFF":"#000" }}>{p.name}</div><div style={{ fontSize:12, color:isDark?"#636366":"#8E8E93" }}>{p.role}</div></div>
              <button onClick={()=>toggle(p.id)} style={{ height:32, paddingLeft:12, paddingRight:12, borderRadius:10, background:isLinked?"rgba(0,122,255,0.12)":"transparent", border:`1.5px solid ${isLinked?"#007AFF":(isDark?"#3A3A3C":"#D1D1D6")}`, color:isLinked?"#007AFF":(isDark?"#98989D":"#8E8E93"), fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", gap:4, transition:"all 0.18s" }}>
                {isLinked?<><Check style={{ width:12, height:12 }}/> Đã kết nối</>:<><Plus style={{ width:12, height:12 }}/> Kết nối</>}
              </button>
            </div>
          );})}
        </div>
        <div style={{ padding:"16px 0 0", display:"flex", flexDirection:"column", gap:10 }}>
          <Btn label={linked.length>0?`Hoàn tất (${linked.length} kết nối)`:"Hoàn tất"} onClick={onDone}/>
          <button onClick={onDone} style={{ background:"none", border:"none", cursor:"pointer", color:isDark?"#636366":"#8E8E93", fontSize:15, fontFamily:"inherit", padding:"6px" }}>Bỏ qua bước này</button>
        </div>
      </div>
      <HomeBar theme={theme}/>
    </div>
  );
}

function GenericDashboard({ role, theme, onLogout }: { role:Role; theme:Theme; onLogout:()=>void }) {
  const isDark=theme==="dark"; const bg=isDark?"#000":"#F2F2F7"; const card=isDark?"#1C1C1E":"#FFF"; const text=isDark?"#FFF":"#000"; const sub=isDark?"#98989D":"#6C6C70";
  const [tab,setTab]=useState(0); const rc=ROLES.find(r=>r.id===role)!; const data=DASHBOARD_DATA[role];
  return (
    <div style={{ background:bg, minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <StatusBar theme={theme}/>
      <div style={{ padding:"10px 20px 14px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:11 }}>
          <div style={{ width:44, height:44, borderRadius:22, background:rc.bg, display:"flex", alignItems:"center", justifyContent:"center", border:`2.5px solid ${rc.color}` }}><rc.Icon style={{ width:21, height:21, color:rc.color }}/></div>
          <div><div style={{ fontSize:12, color:sub }}>Xin chào,</div><div style={{ fontSize:16, fontWeight:700, color:text }}>Nguyễn Văn A</div></div>
        </div>
        <div style={{ display:"flex", gap:9 }}>
          <button onClick={()=>{}} style={{ width:40, height:40, borderRadius:20, background:card, border:"none", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}><Bell style={{ width:19, height:19, color:text }}/></button>
          <button onClick={onLogout} style={{ width:40, height:40, borderRadius:20, background:card, border:"none", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}><LogOut style={{ width:17, height:17, color:"#FF3B30" }}/></button>
        </div>
      </div>
      <div style={{ padding:"0 20px 16px" }}>
        <div style={{ background:`linear-gradient(135deg,${rc.color} 0%,${rc.color}99 100%)`, borderRadius:22, padding:"18px 18px 20px", boxShadow:`0 10px 34px ${rc.color}35` }}>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginBottom:3 }}>{data.subtitle}</div>
          <div style={{ fontSize:20, fontWeight:700, color:"#FFF", marginBottom:16 }}>{data.title}</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
            {data.stats.map(s=>(<div key={s.label} style={{ background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"9px 6px", textAlign:"center" }}><div style={{ fontSize:17, fontWeight:700, color:"#FFF" }}>{s.value}</div><div style={{ fontSize:9, color:"rgba(255,255,255,0.75)", marginTop:2, lineHeight:1.3 }}>{s.label}</div></div>))}
          </div>
        </div>
      </div>
      <div style={{ padding:"0 20px 14px" }}>
        <div style={{ display:"flex", background:isDark?"#1C1C1E":"#E5E5EA", borderRadius:12, padding:3 }}>
          {["Tổng quan","Hoạt động","Cài đặt"].map((t,i)=>(<button key={t} onClick={()=>setTab(i)} style={{ flex:1, height:34, borderRadius:9, border:"none", cursor:"pointer", fontFamily:"inherit", background:tab===i?(isDark?"#2C2C2E":"#FFF"):"transparent", color:tab===i?text:sub, fontSize:13, fontWeight:tab===i?600:400, transition:"all 0.2s" }}>{t}</button>))}
        </div>
      </div>
      <div style={{ flex:1, padding:"0 20px" }}>
        {tab===0&&<div style={{ display:"flex", flexDirection:"column", gap:8 }}>{data.activities.map((a,i)=>(<div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"13px 14px", background:card, borderRadius:13, border:`1px solid ${isDark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.04)"}` }}><div style={{ width:8, height:8, borderRadius:4, background:rc.color, flexShrink:0 }}/><span style={{ fontSize:14, color:text }}>{a}</span></div>))}</div>}
        {tab!==0&&<div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:160, color:sub, fontSize:14 }}>Tính năng đang phát triển...</div>}
      </div>
      <HomeBar theme={theme}/>
    </div>
  );
}

// ─── Child App Components ─────────────────────────────────────────────────────

interface ChildGameState {
  xp: number; level: number; xpToNext: number;
  streak: number; coins: number;
  petMood: "happy"|"sad"|"sleepy"|"excited";
  petHunger: number; petHappiness: number;
  spinUsedToday: boolean; treasureOpened: boolean;
  activeAvatar: string; activeTheme: string;
}

const INITIAL_GAME: ChildGameState = {
  xp:650, level:7, xpToNext:700, streak:7, coins:1250,
  petMood:"happy", petHunger:60, petHappiness:80,
  spinUsedToday:false, treasureOpened:false,
  activeAvatar:"av1", activeTheme:"forest",
};


function PhoneFrame({ children, isDark }: { children:React.ReactNode; isDark:boolean }) {
  return (
    <div style={{ width:393, height:852, position:"relative", flexShrink:0 }}>
      <div style={{ position:"absolute", inset:0, borderRadius:54, background:isDark?"#1E1E1E":"#2A2A2A", boxShadow:"0 0 0 1px rgba(255,255,255,0.09) inset, 0 0 0 2.5px #3C3C3C, 0 48px 130px rgba(0,0,0,0.65)" }}>
        <div style={{ position:"absolute", right:-2.5, top:168, width:3, height:74, background:"#3A3A3A", borderRadius:"0 3px 3px 0" }}/>
        <div style={{ position:"absolute", left:-2.5, top:128, width:3, height:38, background:"#3A3A3A", borderRadius:"3px 0 0 3px" }}/>
        <div style={{ position:"absolute", left:-2.5, top:178, width:3, height:64, background:"#3A3A3A", borderRadius:"3px 0 0 3px" }}/>
        <div style={{ position:"absolute", left:-2.5, top:252, width:3, height:64, background:"#3A3A3A", borderRadius:"3px 0 0 3px" }}/>
      </div>
      <div style={{ position:"absolute", top:7, left:7, right:7, bottom:7, borderRadius:47, overflow:"hidden", background:isDark?"#000":"#F2F2F7" }}>
        <div style={{ position:"absolute", top:12, left:"50%", transform:"translateX(-50%)", width:128, height:36, background:"#000", borderRadius:20, zIndex:100 }}/>
        <div style={{ position:"absolute", inset:0, overflowY:"auto", overflowX:"hidden", scrollbarWidth:"none" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── Shared Mock Databases ──────────────────────────────────────────────────
const INITIAL_PROFILES: Record<Role, UserProfile> = {
  admin: { name: "Nguyễn Văn Quyết", email: "quyet@tguard.gov.vn", phone: "0999 111 222", avatar: "⚙️" },
  parent: { name: "Nguyễn Thị Lan", email: "lan@email.com", phone: "0901 234 567", avatar: "👩" },
  child: { name: "Nguyễn Minh Khoa", email: "khoa@email.com", phone: "0901 234 567", avatar: "🦊" },
  teacher: { name: "Trần Minh Đức", email: "duc@teacher.edu.vn", phone: "0912 345 678", avatar: "👨‍🏫" },
  nanny: { name: "Phạm Thị Lan", email: "lan.nanny@email.com", phone: "0908 777 888", avatar: "👩‍🍼" },
  psychologist: { name: "TS. Nguyễn Văn Nam", email: "nam@psych.com", phone: "0934 567 890", avatar: "🧠" },
  "ad-partner": { name: "FMCG Corp Vietnam", email: "ads@fmcg.com", phone: "0922 444 666", avatar: "📢" }
};

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: "n1", type: "screen-time", title: "Gần đến giới hạn", desc: "Minh Khoa còn 38 phút màn hình hôm nay", time: "14:22", sev: "warn", read: false, role: "parent" },
  { id: "n2", type: "location", title: "Đã đến trường", desc: "Minh Khoa đến trường lúc 07:15", time: "07:16", sev: "ok", read: false, role: "parent" },
  { id: "n3", type: "app", title: "TikTok vượt giới hạn", desc: "Bé đã dùng TikTok 45 phút, vượt 15 phút", time: "10:30", sev: "warn", read: true, role: "parent" },
  { id: "n4", type: "reward", title: "Yêu cầu phần thưởng", desc: "Minh Khoa muốn xem phim hoạt hình 1 giờ", time: "12:05", sev: "info", read: false, role: "parent" },
  { id: "n5", type: "mission", title: "Hoàn thành nhiệm vụ", desc: "Bé đã đăng nhập 7 ngày liên tiếp – Chuỗi 🔥", time: "Hôm qua 21:00", sev: "ok", read: true, role: "parent" },
  { id: "n6", type: "location", title: "Về đến nhà", desc: "Minh Khoa về nhà lúc 17:28", time: "Hôm qua 17:28", sev: "ok", read: true, role: "parent" },
  { id: "nc1", type: "system", title: "Bảo vệ mắt", desc: "Hãy nghỉ mắt 20 giây sau mỗi 20 phút sử dụng thiết bị nhé!", time: "10:00", sev: "info", read: false, role: "child" },
  { id: "nn1", type: "system", title: "Lịch hoạt động", desc: "Bé Minh Khoa sắp đến giờ ăn trưa lúc 11:30", time: "11:00", sev: "info", read: false, role: "nanny" }
];

const INITIAL_CHATS: ChatMessage[] = [
  // Parent-Child Thread ("parent-child")
  { id: "msg1", threadId: "parent-child", senderRole: "child", senderName: "Minh Khoa", text: "Mẹ ơi con được 100 điểm toán nè!", time: "14:00" },
  { id: "msg2", threadId: "parent-child", senderRole: "parent", senderName: "Nguyễn Thị Lan", text: "Giỏi quá con yêu! Mẹ sẽ duyệt phần thưởng cho con nhé.", time: "14:02" },

  // Parent-Nanny/Caregiver Thread ("parent-nanny")
  { id: "msg3", threadId: "parent-nanny", senderRole: "nanny", senderName: "Phạm Thị Lan", text: "Bé Khoa ăn trưa ngoan lắm ạ. Ăn hết sạch bát cơm.", time: "11:45" },
  { id: "msg4", threadId: "parent-nanny", senderRole: "parent", senderName: "Nguyễn Thị Lan", text: "Cảm ơn cô Lan nhiều nhé!", time: "11:50" },

  // Parent-Teacher Thread ("parent-teacher")
  { id: "msg5", threadId: "parent-teacher", senderRole: "teacher", senderName: "Trần Minh Đức", text: "Chào chị Lan, hôm nay bé Khoa hăng hái phát biểu trong lớp lắm.", time: "16:00" },
  { id: "msg6", threadId: "parent-teacher", senderRole: "parent", senderName: "Nguyễn Thị Lan", text: "Dạ vâng, cảm ơn thầy Đức đã hỗ trợ cháu.", time: "16:05" },

  // Parent-Psychologist Thread ("parent-psych")
  { id: "msg7", threadId: "parent-psych", senderRole: "psychologist", senderName: "TS. Nguyễn Văn Nam", text: "Chị Lan ơi, kết quả đánh giá SDQ của bé Khoa rất tốt, tâm lý ổn định.", time: "10:15" },
  { id: "msg8", threadId: "parent-psych", senderRole: "parent", senderName: "Nguyễn Thị Lan", text: "Nghe vậy tôi mừng quá bác sĩ ạ.", time: "10:20" },

  // Admin-Parent Thread ("admin-parent")
  { id: "msg9", threadId: "admin-parent", senderRole: "admin", senderName: "Nguyễn Văn Quyết", text: "Hệ thống T-GUARD phát hiện thiết bị iPad của bé Khoa hoạt động bất thường. Vui lòng kiểm tra.", time: "09:00" },
  { id: "msg10", threadId: "admin-parent", senderRole: "parent", senderName: "Nguyễn Thị Lan", text: "Dạ vâng, tôi đang kiểm tra lại ạ.", time: "09:05" },
];

// ─── Face ID Simulator Component ──────────────────────────────────────────────
function FaceIdOverlay({ theme, lang, onSuccess }: { theme: Theme; lang: Language; onSuccess: () => void }) {
  const isDark = theme === "dark";
  const [faceIdState, setFaceIdState] = useState<"scanning" | "success">("scanning");

  useEffect(() => {
    const tScan = setTimeout(() => {
      setFaceIdState("success");
    }, 1100);

    const tDone = setTimeout(() => {
      onSuccess();
    }, 1600);

    return () => {
      clearTimeout(tScan);
      clearTimeout(tDone);
    };
  }, [onSuccess]);

  return (
    <div style={{
      position: "absolute",
      inset: 0,
      background: isDark ? "rgba(0,0,0,0.92)" : "rgba(255,255,255,0.92)",
      backdropFilter: "blur(20px)",
      zIndex: 9999,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 24,
      color: isDark ? "#FFF" : "#000"
    }}>
      <div style={{ position: "relative", width: 140, height: 140, display: "flex", alignItems: "center", justifyValue: "center" }}>
        {/* Scanning Circular Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: `3px dashed ${faceIdState === "success" ? "#34C759" : "#007AFF"}`,
            boxShadow: `0 0 15px ${faceIdState === "success" ? "rgba(52,199,89,0.3)" : "rgba(0,122,255,0.3)"}`,
            transition: "border-color 0.3s"
          }}
        />
        {/* Center Face ID Icon */}
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Scan style={{
            width: 64,
            height: 64,
            color: faceIdState === "success" ? "#34C759" : "#007AFF",
            transition: "all 0.3s transform",
            transform: faceIdState === "success" ? "scale(1.15)" : "scale(1)"
          }} />
        </div>
      </div>
      <div style={{ textAlign: "center", padding: "0 24px" }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>
          {faceIdState === "scanning" 
            ? getTranslation("Face ID", lang) 
            : getTranslation("Face ID thành công", lang)}
        </h2>
        <p style={{ fontSize: 13, color: isDark ? "#98989D" : "#6C6C70", marginTop: 8 }}>
          {faceIdState === "scanning" 
            ? (lang === "vi" ? "Đang nhận diện khuôn mặt..." : "Scanning Face ID...") 
            : (lang === "vi" ? "Xác minh sinh trắc học hoàn tất" : "Biometric validation completed")}
        </p>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
const NAV_SCREENS: {id:Screen; label:string}[] = [
  {id:"splash",label:"Splash"},{id:"onboarding",label:"Onboarding"},{id:"login",label:"Login"},
  {id:"register",label:"Đăng ký"},{id:"forgot-password",label:"Quên MK"},{id:"otp",label:"OTP"},
  {id:"role-selection",label:"Vai trò"},{id:"account-linking",label:"Liên kết"},{id:"dashboard",label:"Dashboard"},
];

export default function App() {
  const [state, setState] = useState<AppState>({ screen:"splash", role:"child", otpCtx:"register", theme:"light" });
  const [theme, setTheme] = useState<Theme>("light");
  const [lang, setLang] = useState<Language>("vi");
  const [isOffline, setIsOffline] = useState(false);
  const [isFaceIdEnabled, setIsFaceIdEnabled] = useState(true);
  const [isFaceIdActive, setIsFaceIdActive] = useState(false);
  const [faceIdCallback, setFaceIdCallback] = useState<(() => void) | null>(null);

  const [accessToken, setAccessToken] = useState<string | null>(() => localStorage.getItem("tguard_access_token"));
  const queryClient = useQueryClient();

  // Helper role mappers
  const getRoleKey = (roleStr: string): Role => {
    const r = roleStr.toLowerCase();
    if (r === 'ad_partner' || r === 'ad-partner') return 'ad-partner';
    return r as Role;
  };

  const mapFrontendRoleToBackend = (role: Role): string => {
    if (role === 'ad-partner') return 'AD_PARTNER';
    return role.toUpperCase();
  };

  // Queries
  const { data: profileData } = useQuery({
    queryKey: ["profile", accessToken],
    queryFn: userApi.getProfile,
    enabled: !!accessToken,
    retry: false,
  });

  const { data: dbNotifications = [] } = useQuery({
    queryKey: ["notifications", accessToken],
    queryFn: notificationApi.getNotifications,
    enabled: !!accessToken,
    refetchInterval: 5000,
  });

  const { data: dbChats = [] } = useQuery({
    queryKey: ["chats", accessToken],
    queryFn: chatApi.getAllMessages,
    enabled: !!accessToken,
    refetchInterval: 3000,
  });

  // Mapped client objects
  const profiles: Record<Role, UserProfile> = {
    ...INITIAL_PROFILES,
    ...(profileData ? {
      [getRoleKey(profileData.role)]: {
        name: profileData.name || "",
        email: profileData.email || "",
        phone: profileData.phone || "",
        avatar: profileData.avatar || "🦊",
      }
    } : {})
  };

  const mappedNotifications: NotificationItem[] = dbNotifications.map((n: any) => {
    let type: NotificationItem["type"] = "system";
    const t = n.type.toLowerCase();
    if (t === "screen-time" || t === "screentime") type = "screen-time";
    else if (t === "location") type = "location";
    else if (t === "app") type = "app";
    else if (t === "reward") type = "reward";
    else if (t === "mission") type = "mission";
    else if (t === "security") type = "security";

    let sev: NotificationItem["sev"] = "info";
    const s = n.severity.toLowerCase();
    if (s === "warn" || s === "warning") sev = "warn";
    else if (s === "danger" || s === "critical") sev = "danger";
    else if (s === "ok" || s === "success") sev = "ok";

    return {
      id: n.id,
      type,
      title: n.title,
      desc: n.description,
      time: new Date(n.timestamp).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
      sev,
      read: n.isRead,
      role: profileData ? getRoleKey(profileData.role) : "all"
    };
  });

  const notifications = accessToken ? mappedNotifications : INITIAL_NOTIFICATIONS;

  const mappedChats: ChatMessage[] = dbChats.map((m: any) => ({
    id: m.id,
    threadId: m.threadId,
    senderRole: getRoleKey(m.senderRole),
    senderName: m.senderName,
    text: m.text,
    time: new Date(m.timestamp).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
  }));

  const chats = accessToken ? mappedChats : INITIAL_CHATS;

  // Intercept Navigation to enforce RBAC when logged in
  const nav = (screen: Screen, extra?: Partial<AppState>) => {
    if (extra && extra.role && accessToken && profileData) {
      const targetRole = extra.role;
      const backendUserRole = getRoleKey(profileData.role);
      if (targetRole !== backendUserRole) {
        alert(`Bạn không có quyền truy cập vai trò "${getTranslation(targetRole, lang)}". Quyền hạn thực tế của tài khoản: "${getTranslation(backendUserRole, lang)}".`);
        setState(s => ({ ...s, screen: "dashboard", role: backendUserRole }));
        return;
      }
    }
    setState(s => ({ ...s, screen, ...extra }));
  };
  
  // Sync core visual states
  const isDark = theme === "dark";
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);


  const triggerFaceId = (callback: () => void) => {
    if (isFaceIdEnabled) {
      setIsFaceIdActive(true);
      setFaceIdCallback(() => callback);
    } else {
      callback();
    }
  };

  const handleFaceIdSuccess = () => {
    setIsFaceIdActive(false);
    if (faceIdCallback) {
      faceIdCallback();
      setFaceIdCallback(null);
    }
  };

  // Mutations
  const createNotificationMutation = useMutation({
    mutationFn: notificationApi.createNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    }
  });

  const markReadMutation = useMutation({
    mutationFn: notificationApi.markRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    }
  });

  const markAllReadMutation = useMutation({
    mutationFn: notificationApi.markAllRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    }
  });

  const sendMessageMutation = useMutation({
    mutationFn: ({ threadId, text, senderRole, senderName }: { threadId: string; text: string; senderRole: Role; senderName: string }) =>
      chatApi.sendMessage(threadId, text, senderRole, senderName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chats"] });
    }
  });

  const updateProfileMutation = useMutation({
    mutationFn: userApi.updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    }
  });

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      localStorage.setItem("tguard_access_token", data.accessToken);
      setAccessToken(data.accessToken);
      const mappedRole = getRoleKey(data.user.role);
      nav("role-selection", { role: mappedRole });
    },
    onError: (err: any) => {
      alert("Đăng nhập thất bại: " + (err.response?.data?.message || err.message));
    }
  });

  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: () => {
      alert("Đăng ký tài khoản thành công! Vui lòng đăng nhập.");
      nav("login");
    },
    onError: (err: any) => {
      alert("Đăng ký thất bại: " + (err.response?.data?.message || err.message));
    }
  });

  // State Callbacks passed down
  const addNotification = (item: Omit<NotificationItem, "id" | "time" | "read">) => {
    if (accessToken && profileData) {
      createNotificationMutation.mutate({
        userId: profileData.id,
        type: item.type,
        title: item.title,
        description: item.desc,
        severity: item.sev.toUpperCase(),
      });
    }
  };

  const markNotificationRead = (id: string) => {
    if (accessToken) {
      markReadMutation.mutate(id);
    }
  };

  const markAllNotificationsRead = (role: Role | "all") => {
    if (accessToken) {
      markAllReadMutation.mutate();
    }
  };

  const sendMessage = (threadId: string, text: string, senderRole: Role, senderName: string) => {
    if (accessToken) {
      sendMessageMutation.mutate({ threadId, text, senderRole, senderName });

      // Cross-role auto notifications and responses
      if (threadId === "parent-child" && senderRole === "child") {
        addNotification({
          type: "mission",
          title: lang === "vi" ? "Tin nhắn mới từ con" : "New message from child",
          desc: `${senderName}: "${text.slice(0, 30)}${text.length > 30 ? "..." : ""}"`,
          role: "parent",
          sev: "info"
        });
        setTimeout(() => {
          sendMessageMutation.mutate({
            threadId: "parent-child",
            text: lang === "vi" ? "Mẹ nhận được rồi con yêu. Học ngoan nhé!" : "I received it dear. Study well!",
            senderRole: "parent",
            senderName: profiles.parent.name
          });
        }, 2500);
      }

      if (threadId === "parent-nanny" && senderRole === "nanny") {
        addNotification({
          type: "app",
          title: lang === "vi" ? "Bảo mẫu gửi tin nhắn" : "Message from Nanny",
          desc: `${senderName}: "${text.slice(0, 30)}"`,
          role: "parent",
          sev: "info"
        });
      }

      if (threadId === "parent-psych" && senderRole === "psychologist") {
        addNotification({
          type: "security",
          title: lang === "vi" ? "Chuyên gia tâm lý nhắn tin" : "Message from Psychologist",
          desc: `${senderName}: "${text.slice(0, 30)}"`,
          role: "parent",
          sev: "info"
        });
      }
    }
  };

  const updateProfile = (role: Role, updated: Partial<UserProfile>) => {
    if (accessToken) {
      updateProfileMutation.mutate({
        name: updated.name,
        phone: updated.phone,
        avatar: updated.avatar,
      });
    }
  };

  const handleLogin = (email: string, pwd: string) => {
    loginMutation.mutate({ email, password: pwd });
  };

  const handleRegister = (name: string, email: string, phone: string, pwd: string) => {
    const selectedRole = state.role ? mapFrontendRoleToBackend(state.role) : "PARENT";
    registerMutation.mutate({
      name,
      email,
      phone,
      password: pwd,
      role: selectedRole
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("tguard_access_token");
    setAccessToken(null);
    nav("login", { role: null });
  };

  const renderScreen = () => {
    if(state.screen==="dashboard" && state.role==="child") {
      return (
        <ChildApp 
          theme={theme} 
          setTheme={setTheme}
          lang={lang} 
          setLang={setLang}
          isOffline={isOffline} 
          setIsOffline={setIsOffline}
          notifications={notifications} 
          addNotification={addNotification}
          markNotificationRead={markNotificationRead}
          markAllNotificationsRead={markAllNotificationsRead}
          chats={chats} 
          sendMessage={sendMessage}
          profiles={profiles} 
          updateProfile={updateProfile}
          isFaceIdEnabled={isFaceIdEnabled}
          setIsFaceIdEnabled={setIsFaceIdEnabled}
          triggerFaceId={triggerFaceId}
          onLogout={handleLogout}
        />
      );
    }
    if(state.screen==="dashboard" && state.role==="parent") {
      return (
        <ParentApp 
          theme={theme} 
          setTheme={setTheme}
          lang={lang} 
          setLang={setLang}
          isOffline={isOffline} 
          setIsOffline={setIsOffline}
          notifications={notifications} 
          addNotification={addNotification}
          markNotificationRead={markNotificationRead}
          markAllNotificationsRead={markAllNotificationsRead}
          chats={chats} 
          sendMessage={sendMessage}
          profiles={profiles} 
          updateProfile={updateProfile}
          isFaceIdEnabled={isFaceIdEnabled}
          setIsFaceIdEnabled={setIsFaceIdEnabled}
          triggerFaceId={triggerFaceId}
          onLogout={handleLogout}
        />
      );
    }
    if(state.screen==="dashboard" && state.role==="admin") {
      return (
        <AdminApp 
          theme={theme} 
          setTheme={setTheme}
          lang={lang} 
          setLang={setLang}
          isOffline={isOffline} 
          setIsOffline={setIsOffline}
          notifications={notifications} 
          addNotification={addNotification}
          markNotificationRead={markNotificationRead}
          markAllNotificationsRead={markAllNotificationsRead}
          chats={chats} 
          sendMessage={sendMessage}
          profiles={profiles} 
          updateProfile={updateProfile}
          isFaceIdEnabled={isFaceIdEnabled}
          setIsFaceIdEnabled={setIsFaceIdEnabled}
          triggerFaceId={triggerFaceId}
          onLogout={handleLogout}
        />
      );
    }
    if(state.screen==="dashboard" && state.role==="nanny") {
      return (
        <NannyApp 
          theme={theme} 
          setTheme={setTheme}
          lang={lang} 
          setLang={setLang}
          isOffline={isOffline} 
          setIsOffline={setIsOffline}
          notifications={notifications} 
          addNotification={addNotification}
          markNotificationRead={markNotificationRead}
          markAllNotificationsRead={markAllNotificationsRead}
          chats={chats} 
          sendMessage={sendMessage}
          profiles={profiles} 
          updateProfile={updateProfile}
          isFaceIdEnabled={isFaceIdEnabled}
          setIsFaceIdEnabled={setIsFaceIdEnabled}
          triggerFaceId={triggerFaceId}
          onLogout={handleLogout}
        />
      );
    }
    if(state.screen==="dashboard" && state.role==="psychologist") {
      return (
        <PsychApp 
          theme={theme} 
          setTheme={setTheme}
          lang={lang} 
          setLang={setLang}
          isOffline={isOffline} 
          setIsOffline={setIsOffline}
          notifications={notifications} 
          addNotification={addNotification}
          markNotificationRead={markNotificationRead}
          markAllNotificationsRead={markAllNotificationsRead}
          chats={chats} 
          sendMessage={sendMessage}
          profiles={profiles} 
          updateProfile={updateProfile}
          isFaceIdEnabled={isFaceIdEnabled}
          setIsFaceIdEnabled={setIsFaceIdEnabled}
          triggerFaceId={triggerFaceId}
          onLogout={handleLogout}
        />
      );
    }
    if(state.screen==="dashboard" && state.role==="ad-partner") {
      return (
        <AdPartnerApp 
          theme={theme} 
          setTheme={setTheme}
          lang={lang} 
          setLang={setLang}
          isOffline={isOffline} 
          setIsOffline={setIsOffline}
          notifications={notifications} 
          addNotification={addNotification}
          markNotificationRead={markNotificationRead}
          markAllNotificationsRead={markAllNotificationsRead}
          chats={chats} 
          sendMessage={sendMessage}
          profiles={profiles} 
          updateProfile={updateProfile}
          isFaceIdEnabled={isFaceIdEnabled}
          setIsFaceIdEnabled={setIsFaceIdEnabled}
          triggerFaceId={triggerFaceId}
          onLogout={handleLogout}
        />
      );
    }
    if(state.screen==="dashboard" && state.role==="teacher") {
      return (
        <TeacherApp 
          theme={theme} 
          setTheme={setTheme}
          lang={lang} 
          setLang={setLang}
          isOffline={isOffline} 
          setIsOffline={setIsOffline}
          notifications={notifications} 
          addNotification={addNotification}
          markNotificationRead={markNotificationRead}
          markAllNotificationsRead={markAllNotificationsRead}
          chats={chats} 
          sendMessage={sendMessage}
          profiles={profiles} 
          updateProfile={updateProfile}
          isFaceIdEnabled={isFaceIdEnabled}
          setIsFaceIdEnabled={setIsFaceIdEnabled}
          triggerFaceId={triggerFaceId}
          onLogout={handleLogout}
        />
      );
    }

    switch(state.screen) {
      case "splash":          return <SplashScreen onDone={()=>nav("onboarding")}/>;
      case "onboarding":      return <OnboardingScreen onDone={()=>nav("login")} theme={theme}/>;
      case "login":           return <LoginScreen onLogin={handleLogin} onRegister={()=>nav("register")} onForgot={()=>nav("forgot-password",{otpCtx:"forgot-password"})} theme={theme}/>;
      case "register":        return <RegisterScreen onSuccess={handleRegister} onLogin={()=>nav("login")} theme={theme}/>;
      case "forgot-password": return <ForgotPasswordScreen onSend={()=>nav("otp")} onBack={()=>nav("login")} theme={theme}/>;
      case "otp":             return <OTPScreen onVerify={()=>nav(state.otpCtx==="register"?"role-selection":"login")} onBack={()=>nav(state.otpCtx==="register"?"register":"forgot-password")} context={state.otpCtx} theme={theme}/>;
      case "role-selection":  return <RoleSelectionScreen onSelect={role=>nav("account-linking",{role})} theme={theme}/>;
      case "account-linking": return <AccountLinkingScreen onDone={()=>nav("dashboard")} theme={theme}/>;
      case "dashboard":       return <GenericDashboard role={state.role||"parent"} theme={theme} onLogout={handleLogout}/>;
      default:                return null;
    }
  };

  const isChildDash  = state.screen==="dashboard" && state.role==="child";
  const isParentDash = state.screen==="dashboard" && state.role==="parent";
  const isAdminDash  = state.screen==="dashboard" && state.role==="admin";
  const isNannyDash  = state.screen==="dashboard" && state.role==="nanny";
  const isPsychDash  = state.screen==="dashboard" && state.role==="psychologist";
  const isAdPartnerDash = state.screen==="dashboard" && state.role==="ad-partner";
  const isTeacherDash = state.screen==="dashboard" && state.role==="teacher";

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:isDark?"linear-gradient(135deg,#080810 0%,#0F1B2D 100%)":"linear-gradient(135deg,#DCE8F5 0%,#C8D9EC 100%)", padding:"28px 16px", fontFamily:"-apple-system,BlinkMacSystemFont,'SF Pro Display','Plus Jakarta Sans',sans-serif", flexDirection:"column", gap:20 }}>
      {/* Controls */}
      <div style={{ position:"fixed", top:18, right:18, display:"flex", gap:10, zIndex:200 }}>
        <button onClick={()=>setTheme(t => t === "light" ? "dark" : "light")} style={{ width:44, height:44, borderRadius:22, background:isDark?"rgba(44,44,46,0.9)":"rgba(255,255,255,0.9)", border:`1px solid ${isDark?"rgba(255,255,255,0.1)":"rgba(0,0,0,0.1)"}`, backdropFilter:"blur(12px)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 2px 14px rgba(0,0,0,0.18)" }}>
          {isDark?<Sun style={{ width:18, height:18, color:"#FF9500" }}/>:<Moon style={{ width:18, height:18, color:"#007AFF" }}/>}
        </button>
        <button onClick={()=>triggerFaceId(()=>nav("dashboard",{role:"child"}))} style={{ height:44, paddingLeft:14, paddingRight:14, borderRadius:22, background:isDark?"rgba(44,44,46,0.9)":"rgba(255,255,255,0.9)", border:`1px solid ${isDark?"rgba(255,255,255,0.1)":"rgba(0,0,0,0.1)"}`, backdropFilter:"blur(12px)", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:13, fontWeight:600, color:isDark?"#FFF":"#000", boxShadow:"0 2px 14px rgba(0,0,0,0.18)", fontFamily:"inherit" }}>
          <Baby style={{ width:14, height:14, color:"#34C759" }}/> {getTranslation("child", lang)}
        </button>
        <button onClick={()=>triggerFaceId(()=>nav("dashboard",{role:"parent"}))} style={{ height:44, paddingLeft:14, paddingRight:14, borderRadius:22, background:isDark?"rgba(44,44,46,0.9)":"rgba(255,255,255,0.9)", border:`1px solid ${isDark?"rgba(255,255,255,0.1)":"rgba(0,0,0,0.1)"}`, backdropFilter:"blur(12px)", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:13, fontWeight:600, color:isDark?"#FFF":"#000", boxShadow:"0 2px 14px rgba(0,0,0,0.18)", fontFamily:"inherit" }}>
          <Users style={{ width:14, height:14, color:"#007AFF" }}/> {getTranslation("parent", lang)}
        </button>
        <button onClick={()=>triggerFaceId(()=>nav("dashboard",{role:"teacher"}))} style={{ height:44, paddingLeft:14, paddingRight:14, borderRadius:22, background:isDark?"rgba(44,44,46,0.9)":"rgba(255,255,255,0.9)", border:"1px solid rgba(175,82,222,0.4)", backdropFilter:"blur(12px)", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:13, fontWeight:600, color:"#AF52DE", boxShadow:"0 2px 14px rgba(0,0,0,0.18)", fontFamily:"inherit" }}>
          📚 {getTranslation("teacher", lang)}
        </button>
        <button onClick={()=>triggerFaceId(()=>nav("dashboard",{role:"admin"}))} style={{ height:44, paddingLeft:14, paddingRight:14, borderRadius:22, background:"rgba(20,10,30,0.92)", border:"1px solid rgba(255,107,107,0.35)", backdropFilter:"blur(12px)", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:13, fontWeight:600, color:"#FF6B6B", boxShadow:"0 2px 14px rgba(0,0,0,0.18)", fontFamily:"inherit" }}>
          <Settings style={{ width:14, height:14, color:"#FF6B6B" }}/> {getTranslation("admin", lang)}
        </button>
        <button onClick={()=>triggerFaceId(()=>nav("dashboard",{role:"nanny"}))} style={{ height:44, paddingLeft:14, paddingRight:14, borderRadius:22, background:isDark?"rgba(44,44,46,0.9)":"rgba(255,255,255,0.9)", border:"1px solid rgba(255,149,0,0.4)", backdropFilter:"blur(12px)", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:13, fontWeight:600, color:"#FF9500", boxShadow:"0 2px 14px rgba(0,0,0,0.18)", fontFamily:"inherit" }}>
          <Heart style={{ width:14, height:14, color:"#FF9500" }}/> {getTranslation("nanny", lang)}
        </button>
        <button onClick={()=>triggerFaceId(()=>nav("dashboard",{role:"psychologist"}))} style={{ height:44, paddingLeft:14, paddingRight:14, borderRadius:22, background:isDark?"rgba(44,44,46,0.9)":"rgba(255,255,255,0.9)", border:"1px solid rgba(90,200,250,0.4)", backdropFilter:"blur(12px)", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:13, fontWeight:600, color:"#5AC8FA", boxShadow:"0 2px 14px rgba(0,0,0,0.18)", fontFamily:"inherit" }}>
          🧠 {getTranslation("psychologist", lang)}
        </button>
        <button onClick={()=>triggerFaceId(()=>nav("dashboard",{role:"ad-partner"}))} style={{ height:44, paddingLeft:14, paddingRight:14, borderRadius:22, background:isDark?"rgba(44,44,46,0.9)":"rgba(255,255,255,0.9)", border:"1px solid rgba(255,45,85,0.4)", backdropFilter:"blur(12px)", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:13, fontWeight:600, color:"#FF2D55", boxShadow:"0 2px 14px rgba(0,0,0,0.18)", fontFamily:"inherit" }}>
          📢 {getTranslation("ad-partner", lang)}
        </button>
      </div>

      <div style={{ padding:"5px 14px", borderRadius:20, background:isDark?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.07)", backdropFilter:"blur(8px)" }}>
        <span style={{ fontSize:11, fontWeight:700, letterSpacing:1.2, textTransform:"uppercase", color:isDark?"rgba(255,255,255,0.6)":"rgba(0,0,0,0.45)" }}>
          {state.screen.replace(/-/g," ")}{isChildDash?" · " + getTranslation("child", lang):isParentDash?" · " + getTranslation("parent", lang):isAdminDash?" · " + getTranslation("admin", lang):isNannyDash?" · " + getTranslation("nanny", lang):isPsychDash?" · " + getTranslation("psychologist", lang):isAdPartnerDash?" · " + getTranslation("ad-partner", lang):isTeacherDash?" · " + getTranslation("teacher", lang):""}
        </span>
      </div>


      <PhoneFrame isDark={isDark}>
        {/* Face ID Overlay Scanner */}
        {isFaceIdActive && <FaceIdOverlay theme={theme} lang={lang} onSuccess={handleFaceIdSuccess} />}

        {/* Offline Warning Alert Header */}
        {isOffline && (
          <div style={{
            background: "#FF9500",
            color: "#FFF",
            fontSize: 12,
            fontWeight: 700,
            textAlign: "center",
            padding: "6px 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            zIndex: 999,
            position: "relative",
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
          }}>
            <span>⚠️</span>
            <span>{lang === "vi" ? "Chế độ ngoại tuyến - Kết nối cục bộ" : "Offline Mode - Cached Local Data"}</span>
          </div>
        )}

        <motion.div key={`${state.screen}-${state.role}-${isFaceIdActive}`} initial={{ opacity:0, y:(isChildDash||isParentDash||isAdminDash||isNannyDash||isPsychDash||isAdPartnerDash||isTeacherDash)?0:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.3, ease:[0.25,0.46,0.45,0.94] }} style={{ minHeight:"100%", display:"flex", flexDirection:"column", height:(isChildDash||isParentDash||isAdminDash||isNannyDash||isPsychDash||isAdPartnerDash||isTeacherDash)?"100%":"auto" }}>
          {renderScreen()}
        </motion.div>

      </PhoneFrame>

      {/* Nav dots */}
      <div style={{ display:"flex", gap:6, alignItems:"center", flexWrap:"wrap", justifyContent:"center", maxWidth:440 }}>
        {NAV_SCREENS.map(s=>{
          const active=state.screen===s.id;
          return (
            <button key={s.id} onClick={()=>nav(s.id)} title={s.label} style={{ height:28, borderRadius:14, paddingLeft:active?12:0, paddingRight:active?12:0, width:active?"auto":8, background:active?"#34C759":(isDark?"rgba(255,255,255,0.18)":"rgba(0,0,0,0.14)"), border:"none", cursor:"pointer", fontSize:11, fontWeight:600, color:"#FFF", fontFamily:"inherit", transition:"all 0.3s ease", whiteSpace:"nowrap", overflow:"hidden" }}>
              {active?s.label:""}
            </button>
          );
        })}
      </div>

      <span style={{ fontSize:10, color:isDark?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.22)", letterSpacing:0.5 }}>
        T-GUARD · iPhone 17 Pro Max · Trẻ em · Phụ huynh · Admin (13 screens)
      </span>
    </div>
  );
}
