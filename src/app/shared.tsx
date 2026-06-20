import React from "react";
import { useState, useEffect } from "react";
import {
  Settings, Users, Baby, BookOpen, Heart, Brain, Megaphone,
  Wifi, BatteryFull, ChevronLeft,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
export type Screen =
  | "splash" | "onboarding" | "login" | "register"
  | "forgot-password" | "otp" | "role-selection" | "account-linking"
  | "design-system" | "dashboard";

export type Role = "admin" | "parent" | "child" | "teacher" | "nanny" | "psychologist" | "ad-partner";
export type OTPCtx = "register" | "forgot-password";
export type Theme = "light" | "dark";

export type Language = "vi" | "en";

export interface NotificationItem {
  id: string;
  type: "screen-time" | "location" | "app" | "reward" | "mission" | "security" | "system";
  title: string;
  desc: string;
  time: string;
  sev: "info" | "warn" | "danger" | "ok";
  read: boolean;
  role: Role | "all";
}

export interface ChatMessage {
  id: string;
  threadId: string; // e.g. "parent-child", "parent-nanny", "parent-teacher", "parent-psych", "admin-parent", etc.
  senderRole: Role;
  senderName: string;
  text: string;
  time: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
}

export interface AppState { screen: Screen; role: Role | null; otpCtx: OTPCtx; theme: Theme; }

// ─── Translations Dictionary ──────────────────────────────────────────────────
export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  vi: {
    // General / Roles
    "admin": "Quản trị viên",
    "parent": "Phụ huynh",
    "child": "Trẻ em",
    "teacher": "Giáo viên",
    "nanny": "Bảo mẫu",
    "psychologist": "Chuyên gia tâm lý",
    "ad-partner": "Đối tác QC",
    "system": "Hệ thống",

    // Menus & Titles
    "Tổng quan gia đình": "Tổng quan gia đình",
    "Giám sát": "Giám sát",
    "Quản lý": "Quản lý",
    "Hồ sơ": "Hồ sơ",
    "Bảng điều khiển": "Bảng điều khiển",
    "Người dùng": "Người dùng",
    "Bảo mật": "Bảo mật",
    "Hệ thống": "Hệ thống",
    "Trang chủ": "Trang chủ",
    "Học tập": "Học tập",
    "Nhiệm vụ": "Nhiệm vụ",
    "An toàn": "An toàn",
    "Bệnh nhân": "Bệnh nhân",
    "Lịch khám": "Lịch khám",
    "Báo cáo": "Báo cáo",
    "Liên hệ": "Liên hệ",
    "Nhật ký": "Nhật ký",
    "Trẻ em": "Trẻ em",
    "Tổng quan": "Tổng quan",
    "Hoạt động": "Hoạt động",
    "Cài đặt": "Cài đặt",
    "Chiến dịch": "Chiến dịch",
    "Phân tích": "Phân tích",
    "Tài chính": "Tài chính",

    // Actions & Status
    "Đăng xuất": "Đăng xuất",
    "Khẩn cấp": "Khẩn cấp",
    "Trực tuyến": "Trực tuyến",
    "Ngoại tuyến": "Ngoại tuyến",
    "Tìm kiếm": "Tìm kiếm",
    "Thêm": "Thêm",
    "Xóa": "Xóa",
    "Lưu": "Lưu",
    "Tạm khóa": "Tạm khóa",
    "Cho phép": "Cho phép",
    "Chặn": "Chặn",
    "Check-in": "Check-in",
    "Check-out": "Check-out",
    "Check-in vào": "Check-in vào",
    "Check-out ra": "Check-out ra",
    "Đang trực tuyến": "Đang trực tuyến",
    "Vao trường": "Vào trường",
    "Về nhà": "Về nhà",
    "Cập nhật": "Cập nhật",
    "Xem chi tiết": "Xem chi tiết",

    // Features
    "Thời gian màn hình": "Thời gian màn hình",
    "Kiểm soát App": "Kiểm soát App",
    "Vị trí GPS": "Vị trí GPS",
    "Vùng an toàn": "Vùng an toàn",
    "Trợ lý AI": "Trợ lý AI",
    "Thông báo": "Thông báo",
    "Thú cưng": "Thú cưng",
    "Quay may mắn": "Quay may mắn",
    "Hòm kho báu": "Hòm kho báu",
    "Từ vựng": "Từ vựng",
    "Học & Thưởng": "Học & Thưởng",
    "Bảo vệ mắt": "Bảo vệ mắt",
    "Chống gỡ cài đặt": "Chống gỡ cài đặt",
    "Nhật ký chăm sóc": "Nhật ký chăm sóc",
    "Đánh giá mới": "Đánh giá mới",
    "Phát hiện rủi ro": "Phát hiện rủi ro",
    "Nạp tiền": "Nạp tiền",
    "Tạo chiến dịch": "Tạo chiến dịch",
    "Face ID": "Xác thực Face ID",
    "Chế độ tối": "Chế độ tối",
    "Chế độ ngoại tuyến": "Chế độ ngoại tuyến",
    "Ngôn ngữ": "Ngôn ngữ",
    "Face ID thành công": "Face ID thành công",
    "Thiết bị": "Thiết bị",
    "Khóa thiết bị": "Khóa thiết bị",
    "Báo cáo tuần": "Báo cáo tuần",
    "Điểm gia đình": "Điểm gia đình",

    // Details & Labels
    "Họ và tên": "Họ và tên",
    "Email hoặc số điện thoại": "Email hoặc số điện thoại",
    "Mật khẩu": "Mật khẩu",
    "Đổi mật khẩu": "Đổi mật khẩu",
    "Tài khoản": "Tài khoản",
    "Ngân sách": "Ngân sách",
    "Đã chi": "Đã chi",
    "Số dư khả dụng": "Số dư khả dụng",
    "Tâm trạng": "Tâm trạng",
    "Hơi lo âu": "Hơi lo âu",
    "Vui vẻ": "Vui vẻ",
    "Nhỏ hơn 8 tuổi": "Nhỏ hơn 8 tuổi",
    "Chưa kết nối": "Chưa kết nối",
    "Đã kết nối": "Đã kết nối",
  },
  en: {
    // General / Roles
    "admin": "Admin",
    "parent": "Parent",
    "child": "Child",
    "teacher": "Teacher",
    "nanny": "Nanny/Caregiver",
    "psychologist": "Psychologist",
    "ad-partner": "Ad Partner",
    "system": "System",

    // Menus & Titles
    "Tổng quan gia đình": "Family Overview",
    "Giám sát": "Monitor",
    "Quản lý": "Manage",
    "Hồ sơ": "Profile",
    "Bảng điều khiển": "Dashboard",
    "Người dùng": "Users",
    "Bảo mật": "Security",
    "Hệ thống": "System",
    "Trang chủ": "Home",
    "Học tập": "Learn",
    "Nhiệm vụ": "Missions",
    "An toàn": "Safety",
    "Bệnh nhân": "Patients",
    "Lịch khám": "Schedule",
    "Báo cáo": "Reports",
    "Liên hệ": "Contact",
    "Nhật ký": "Diary",
    "Trẻ em": "Children",
    "Tổng quan": "Overview",
    "Hoạt động": "Activities",
    "Cài đặt": "Settings",
    "Chiến dịch": "Campaigns",
    "Phân tích": "Analytics",
    "Tài chính": "Finance",

    // Actions & Status
    "Đăng xuất": "Log Out",
    "Khẩn cấp": "Emergency",
    "Trực tuyến": "Online",
    "Ngoại tuyến": "Offline",
    "Tìm kiếm": "Search",
    "Thêm": "Add",
    "Xóa": "Delete",
    "Lưu": "Save",
    "Tạm khóa": "Suspend",
    "Cho phép": "Allow",
    "Chặn": "Block",
    "Check-in": "Check-in",
    "Check-out": "Check-out",
    "Check-in vào": "Check-in",
    "Check-out ra": "Check-out",
    "Đang trực tuyến": "Online",
    "Vao trường": "Arrived School",
    "Về nhà": "Arrived Home",
    "Cập nhật": "Update",
    "Xem chi tiết": "Details",

    // Features
    "Thời gian màn hình": "Screen Time",
    "Kiểm soát App": "App Control",
    "Vị trí GPS": "GPS Location",
    "Vùng an toàn": "Safe Zone",
    "Trợ lý AI": "AI Assistant",
    "Thông báo": "Notifications",
    "Thú cưng": "Virtual Pet",
    "Quay may mắn": "Lucky Spin",
    "Hòm kho báu": "Treasure Box",
    "Từ vựng": "Vocabulary",
    "Học & Thưởng": "Learn & Earn",
    "Bảo vệ mắt": "Eye Protection",
    "Chống gỡ cài đặt": "Anti-Uninstall",
    "Nhật ký chăm sóc": "Care Diary",
    "Đánh giá mới": "New Assessment",
    "Phát hiện rủi ro": "Risk Detection",
    "Nạp tiền": "Deposit",
    "Tạo chiến dịch": "Create Campaign",
    "Face ID": "Face ID Auth",
    "Chế độ tối": "Dark Mode",
    "Chế độ ngoại tuyến": "Offline Mode",
    "Ngôn ngữ": "Language",
    "Face ID thành công": "Face ID Success",
    "Thiết bị": "Device",
    "Khóa thiết bị": "Lock Device",
    "Báo cáo tuần": "Weekly Report",
    "Điểm gia đình": "Family Score",

    // Details & Labels
    "Họ và tên": "Full Name",
    "Email hoặc số điện thoại": "Email or Phone",
    "Mật khẩu": "Password",
    "Đổi mật khẩu": "Change Password",
    "Tài khoản": "Account",
    "Ngân sách": "Budget",
    "Đã chi": "Spent",
    "Số dư khả dụng": "Available Balance",
    "Tâm trạng": "Mood",
    "Hơi lo âu": "Slight Anxiety",
    "Vui vẻ": "Happy",
    "Nhỏ hơn 8 tuổi": "Under 8 Years",
    "Chưa kết nối": "Not Linked",
    "Đã kết nối": "Linked",
  }
};

export function getTranslation(key: string, lang: Language): string {
  const dict = TRANSLATIONS[lang];
  return (dict && dict[key]) || key;
}


export type AdminScreen =
  | "admin-home" | "user-management" | "user-detail"
  | "role-management" | "content-moderation"
  | "website-blacklist" | "keyword-blacklist"
  | "security-hub" | "security-analytics" | "risk-detection"
  | "global-notifications" | "feedback-management" | "admin-reports" | "admin-chat"
  | "admin-notifications" | "ai-system-admin" | "admin-profile";
export type AdminTab = "dashboard" | "users" | "security" | "system" | "profile";

export type ParentScreen =
  | "parent-home" | "monitor-hub" | "device-monitoring" | "screen-time"
  | "app-control" | "gps-tracking" | "parent-safe-zone" | "sos-monitoring"
  | "manage-hub" | "reward-management" | "family-score" | "weekly-report"
  | "ai-assistant" | "notification-center" | "parent-chat"
  | "parent-profile" | "analytics" | "reports" | "parent-settings" | "emergency-controls";
export type ParentTab = "home" | "monitor" | "manage" | "profile";

export type ChildScreen =
  | "home" | "vocab-topics" | "vocab-flashcard" | "vocab-quiz" | "vocab-result"
  | "learn-earn" | "missions" | "mission-complete"
  | "sos" | "safe-zone" | "eye-protection" | "anti-uninstall"
  | "profile" | "avatar" | "virtual-pet" | "achievements"
  | "treasure-box" | "lucky-spin" | "sticker-collection"
  | "theme-unlock" | "seasonal-event" | "level-up" | "child-chat"
  | "child-notifications" | "ai-study-buddy";
export type ChildTab = "home" | "learn" | "missions" | "safety" | "profile";

export type AdPartnerScreen =
  | "ad-home" | "campaign-list" | "campaign-detail" | "campaign-new"
  | "analytics" | "budget" | "payment" | "payment-history"
  | "ai-recommendation" | "content-submit" | "content-review" | "violation-reports"
  | "adpartner-notifications" | "ai-campaign-optimizer" | "adpartner-profile" | "adpartner-chat";
export type AdPartnerTab = "home" | "campaigns" | "analytics" | "finance" | "profile";

export type PsychScreen =
  | "psych-home" | "patients-list" | "child-profile"
  | "assessment-list" | "assessment-new" | "assessment-result"
  | "mood-tracking" | "behavior-analysis"
  | "scheduling" | "ai-scoring" | "risk-detection"
  | "parent-reports" | "report-detail" | "psych-chat" | "psych-profile"
  | "psych-notifications" | "ai-clinical-evaluator";
export type PsychTab = "home" | "patients" | "schedule" | "reports";

export type NannyScreen =
  | "nanny-home" | "child-tracking" | "child-detail"
  | "care-diary" | "diary-new" | "diary-view"
  | "daily-activities" | "check-in" | "check-out"
  | "media-upload" | "parent-comm" | "chat-thread"
  | "emergency-alerts" | "nanny-notifications" | "ai-caring-assistant" | "nanny-profile";
export type NannyTab = "home" | "children" | "diary" | "comm" | "profile";

export type TeacherScreen =
  | "teacher-home" | "student-list" | "student-detail"
  | "homework-hub" | "homework-detail"
  | "teacher-chat" | "teacher-notifications" | "teacher-settings" | "teacher-profile";
export type TeacherTab = "home" | "students" | "homework" | "chat" | "profile";


export interface ChildGameState {
  xp: number; level: number; xpToNext: number;
  streak: number; coins: number;
  petMood: "happy" | "sad" | "sleepy" | "excited";
  petHunger: number; petHappiness: number;
  spinUsedToday: boolean; treasureOpened: boolean;
  activeAvatar: string; activeTheme: string;
}

// ─── ROLES Data ───────────────────────────────────────────────────────────────
export const ROLES: Array<{
  id: Role; label: string; desc: string;
  Icon: React.ElementType; color: string; bg: string; bgDark: string;
}> = [
  { id:"admin",        label:"Quản trị viên",    desc:"Quản lý toàn bộ hệ thống",      Icon:Settings,  color:"#FF6B6B", bg:"#FFF0F0", bgDark:"#3A1A1A" },
  { id:"parent",       label:"Phụ huynh",         desc:"Giám sát và bảo vệ con em",      Icon:Users,     color:"#007AFF", bg:"#EBF5FF", bgDark:"#0D2137" },
  { id:"child",        label:"Trẻ em",            desc:"Trải nghiệm an toàn, lành mạnh", Icon:Baby,      color:"#34C759", bg:"#EDFAF2", bgDark:"#0D2A1A" },
  { id:"teacher",      label:"Giáo viên",         desc:"Hỗ trợ học sinh trực tuyến",     Icon:BookOpen,  color:"#AF52DE", bg:"#F5ECFF", bgDark:"#250D3A" },
  { id:"nanny",        label:"Bảo mẫu",           desc:"Chăm sóc và theo dõi trẻ",       Icon:Heart,     color:"#FF9500", bg:"#FFF5E6", bgDark:"#3A2000" },
  { id:"psychologist", label:"Chuyên gia tâm lý", desc:"Tư vấn sức khỏe tâm thần",       Icon:Brain,     color:"#5AC8FA", bg:"#EAF8FF", bgDark:"#0A2635" },
  { id:"ad-partner",   label:"Đối tác quảng cáo",desc:"Quản lý chiến dịch quảng cáo",   Icon:Megaphone, color:"#FF2D55", bg:"#FFECF0", bgDark:"#350A15" },
];

// ─── Shared UI Components ─────────────────────────────────────────────────────
export function StatusBar({ theme }: { theme: Theme }) {
  const isDark = theme === "dark";
  const c = isDark ? "#FFF" : "#000";
  const [time, setTime] = useState(() => new Date().toLocaleTimeString("vi-VN", { hour:"2-digit", minute:"2-digit", hour12:false }));
  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString("vi-VN", { hour:"2-digit", minute:"2-digit", hour12:false })), 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"52px 24px 4px", flexShrink:0 }}>
      <span style={{ fontSize:15, fontWeight:600, color:c }}>{time || "09:41"}</span>
      <div style={{ display:"flex", alignItems:"center", gap:5 }}>
        <div style={{ display:"flex", alignItems:"flex-end", gap:2 }}>
          {[5,8,11].map((h,i)=><div key={i} style={{ width:3, height:h, borderRadius:1.5, background:c, opacity:i<2?0.45:1 }}/>)}
        </div>
        <Wifi style={{ width:15, height:15, color:c }}/>
        <BatteryFull style={{ width:20, height:20, color:c }}/>
      </div>
    </div>
  );
}

export function HomeBar({ theme }: { theme: Theme }) {
  return (
    <div style={{ display:"flex", justifyContent:"center", paddingBottom:10, paddingTop:8, flexShrink:0 }}>
      <div style={{ width:134, height:5, borderRadius:3, background:theme==="dark"?"rgba(255,255,255,0.25)":"rgba(0,0,0,0.2)" }}/>
    </div>
  );
}

export function Btn({ label, onClick, variant="primary", disabled, size="lg", full=true }: {
  label:string; onClick:()=>void; variant?:"primary"|"secondary"|"ghost"|"danger";
  disabled?:boolean; size?:"sm"|"md"|"lg"; full?:boolean;
}) {
  const h = {sm:38,md:48,lg:56}[size]; const fs = {sm:13,md:15,lg:17}[size];
  const styles: Record<string,React.CSSProperties> = {
    primary:   { background:"linear-gradient(135deg,#007AFF 0%,#0056E0 100%)", color:"#FFF", border:"none" },
    secondary: { background:"transparent", color:"#007AFF", border:"1.5px solid #007AFF" },
    ghost:     { background:"transparent", color:"#007AFF", border:"none" },
    danger:    { background:"linear-gradient(135deg,#FF3B30 0%,#D70015 100%)", color:"#FFF", border:"none" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width:full?"100%":"auto", height:h, borderRadius:14,
      fontSize:fs, fontWeight:600, cursor:disabled?"not-allowed":"pointer", opacity:disabled?0.45:1,
      display:"flex", alignItems:"center", justifyContent:"center",
      paddingLeft:full?0:20, paddingRight:full?0:20, fontFamily:"inherit",
      boxShadow:variant==="primary"?"0 4px 20px rgba(0,122,255,0.35)":"none",
      transition:"transform 0.12s", ...styles[variant],
    }}
      onPointerDown={e=>{ if(!disabled)(e.currentTarget as HTMLButtonElement).style.transform="scale(0.97)"; }}
      onPointerUp={e=>{ (e.currentTarget as HTMLButtonElement).style.transform="scale(1)"; }}
      onPointerLeave={e=>{ (e.currentTarget as HTMLButtonElement).style.transform="scale(1)"; }}
    >{label}</button>
  );
}

export function Field({ label, placeholder, value, onChange, type="text", Icon, theme, suffix }:{
  label:string; placeholder:string; value:string; onChange:(v:string)=>void;
  type?:string; Icon?:React.ElementType; theme:Theme; suffix?:React.ReactNode;
}) {
  const isDark = theme==="dark";
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <div style={{ fontSize:12, fontWeight:600, color:isDark?"#98989D":"#6C6C70", letterSpacing:0.5, marginBottom:6, textTransform:"uppercase" }}>{label}</div>
      <div style={{
        display:"flex", alignItems:"center", gap:10,
        background:isDark?"#2C2C2E":"#FFF", borderRadius:13, height:52, padding:"0 14px",
        border:`1.5px solid ${focused?"#007AFF":(isDark?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.07)")}`,
        boxShadow:focused?"0 0 0 3px rgba(0,122,255,0.15)":"none", transition:"border-color 0.2s, box-shadow 0.2s",
      }}>
        {Icon && <Icon style={{ width:17, height:17, color:isDark?"#636366":"#8E8E93", flexShrink:0 }}/>}
        <input type={type} placeholder={placeholder} value={value} onChange={e=>onChange(e.target.value)}
          onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
          style={{ flex:1, background:"transparent", border:"none", outline:"none", fontSize:16, color:isDark?"#FFF":"#000", fontFamily:"inherit" }}/>
        {suffix}
      </div>
    </div>
  );
}

export function BackBtn({ onBack, theme }: { onBack:()=>void; theme:Theme }) {
  return (
    <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:4, background:"none", border:"none", cursor:"pointer", color:"#007AFF", fontSize:16, fontWeight:500, fontFamily:"inherit", padding:"8px 0", marginBottom:12 }}>
      <ChevronLeft style={{ width:20, height:20 }}/> Trở về
    </button>
  );
}
