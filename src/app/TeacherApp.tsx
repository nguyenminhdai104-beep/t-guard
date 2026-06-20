import React from "react";
import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import {
  Home, Users, BookOpen, MessageCircle, Settings,
  ChevronRight, ChevronLeft, Send, Check, CheckCircle,
  Plus, Camera, Bell, Radio, LogOut, Shield,
  Wifi, BatteryFull, Award, HelpCircle, AlertTriangle, User, Mail, Phone
} from "lucide-react";
import type { Theme, TeacherScreen, TeacherTab, Language, NotificationItem, ChatMessage, UserProfile, Role } from "./shared";
import { HomeBar, getTranslation, Btn, Field } from "./shared";

// ─── Mock Databases ───────────────────────────────────────────────────────────
const TEACHER_STUDENTS = [
  { id: "c1", name: "Nguyễn Minh Khoa", age: 9, avatar: "🦊", grade: "Lớp 3A", parentName: "Nguyễn Thị Lan", status: "present" as const, checkIn: "07:15", health: "Tốt", score: 85 },
  { id: "c2", name: "Trần Bảo An", age: 7, avatar: "🐼", grade: "Lớp 3A", parentName: "Trần Văn Nam", status: "present" as const, checkIn: "07:30", health: "Tốt", score: 90 },
  { id: "c3", name: "Lê Minh Tú", age: 8, avatar: "🐸", grade: "Lớp 3A", parentName: "Lê Thị Mai", status: "absent" as const, checkIn: null, health: "Không rõ", score: 75 }
];

const CLASS_ACTIVITIES = [
  { id: "a1", title: "Bài ôn tập Toán Tuần 24", type: "Math", status: "assigned", deadline: "20:00 Hôm nay", submissions: 38 },
  { id: "a2", title: "Trắc nghiệm từ vựng Tiếng Anh", type: "English", status: "graded", deadline: "Đã kết thúc", submissions: 40 },
  { id: "a3", title: "Đọc hiểu tiếng Việt chủ đề Mùa hè", type: "Vietnamese", status: "draft", deadline: "Chưa giao", submissions: 0 }
];

const AI_RESPONSES: Record<string, string> = {
  "bài tập": "Dựa trên tiến độ hiện tại của Lớp 3A, tôi đề xuất tạo 1 bài tập trắc nghiệm Toán gồm 10 câu về phân số và 1 bài đọc hiểu Tiếng Anh ngắn.",
  "thống kê": "Tuần này, tỷ lệ hoàn thành bài tập của cả lớp đạt 92%. Học sinh Nguyễn Minh Khoa đứng đầu với 100 điểm tuyệt đối ở 3/4 bài tập gần nhất.",
  "học tập": "Phương pháp học tập cá nhân hóa thông qua trò chơi (Gamification) đã giúp cải thiện 15% mức độ tương tác của các học sinh thuộc nhóm cần hỗ trợ."
};

const AI_SUGGESTIONS = [
  "Đề xuất bài tập tuần này",
  "Thống kê hiệu suất học tập",
  "Lời khuyên về phương pháp dạy học"
];

// ─── Component styles ────────────────────────────────────────────────────────
const TC = "#AF52DE"; // Purple theme for teacher

function TeacherTabBar({ tab, onTab, unreadCount, isDark }: { tab: TeacherTab; onTab: (t: TeacherTab) => void; unreadCount: number; isDark: boolean }) {
  const tabs: { id: TeacherTab; Icon: React.ElementType; labelVi: string; labelEn: string }[] = [
    { id: "home", Icon: Home, labelVi: "Trang chủ", labelEn: "Home" },
    { id: "students", Icon: Users, labelVi: "Học sinh", labelEn: "Students" },
    { id: "homework", Icon: BookOpen, labelVi: "Bài tập", labelEn: "Homework" },
    { id: "chat", Icon: MessageCircle, labelVi: "Liên hệ", labelEn: "Chat" },
    { id: "profile", Icon: Settings, labelVi: "Cài đặt", labelEn: "Settings" }
  ];

  return (
    <div style={{
      display: "flex",
      background: isDark ? "#1C1C1E" : "rgba(255,255,255,0.97)",
      backdropFilter: "blur(20px)",
      borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
      padding: "8px 0 0",
      flexShrink: 0
    }}>
      {tabs.map(t => {
        const active = tab === t.id;
        return (
          <button key={t.id} onClick={() => onTab(t.id)} style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "4px 0 12px",
            fontFamily: "inherit",
            position: "relative"
          }}
            onPointerDown={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.9)"; }}
            onPointerUp={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}>
            <div style={{
              width: 42,
              height: 28,
              borderRadius: 14,
              background: active ? `${TC}18` : "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <t.Icon style={{ width: 21, height: 21, color: active ? TC : (isDark ? "#8E8E93" : "#8E8E93") }} />
            </div>
            <span style={{
              fontSize: 10,
              fontWeight: active ? 700 : 400,
              color: active ? TC : (isDark ? "#8E8E93" : "#8E8E93")
            }}>
              {t.labelVi}
            </span>
            {t.id === "chat" && unreadCount > 0 && (
              <div style={{
                position: "absolute",
                top: 2,
                right: "24%",
                background: "#FF3B30",
                color: "#FFF",
                fontSize: 9,
                fontWeight: 700,
                borderRadius: 9,
                height: 16,
                minWidth: 16,
                padding: "0 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 1px 4px rgba(0,0,0,0.2)"
              }}>{unreadCount}</div>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ─── Screens ──────────────────────────────────────────────────────────────────

function TeacherHomeScreen({
  navigate,
  unreadNotifs,
  lang,
  isDark
}: {
  navigate: (s: TeacherScreen, t?: TeacherTab) => void;
  unreadNotifs: number;
  lang: Language;
  isDark: boolean;
}) {
  const present = TEACHER_STUDENTS.filter(c => c.status === "present").length;

  return (
    <div style={{ background: isDark ? "#0A0F1E" : "#F2F2F7", flex: 1, overflowY: "auto", scrollbarWidth: "none" }}>
      {/* Header Banner */}
      <div style={{
        background: isDark ? "linear-gradient(135deg,#1A0933 0%,#2F0F5C 100%)" : `linear-gradient(145deg,${TC} 0%,#8933C4 55%,#581694 100%)`,
        padding: "52px 20px 24px",
        borderRadius: "0 0 28px 28px",
        boxShadow: isDark ? "none" : "0 4px 18px rgba(175,82,222,0.15)"
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{lang === "vi" ? "LỚP HỌC TRỰC TUYẾN 🏫" : "ONLINE CLASSROOM 🏫"}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#FFF", marginTop: 2 }}>Trần Minh Đức</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginTop: 2 }}>Lớp 3A · Trường Tiểu học Quốc tế</div>
          </div>
          <button onClick={() => navigate("teacher-notifications")} style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            background: "rgba(255,255,255,0.15)",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            position: "relative"
          }}>
            <Bell style={{ width: 20, height: 20, color: "#FFF" }} />
            {unreadNotifs > 0 && (
              <div style={{
                position: "absolute",
                top: 10,
                right: 10,
                width: 9,
                height: 9,
                borderRadius: 4.5,
                background: "#FF3B30",
                border: "1.5px solid #581694"
              }} />
            )}
          </button>
        </div>

        {/* Stats Strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
          {[
            { val: `${present}/${TEACHER_STUDENTS.length}`, label: lang === "vi" ? "Sĩ số" : "Class Size", emoji: "🧒" },
            { val: "7", label: lang === "vi" ? "Bài tập tuần" : "Weekly HW", emoji: "📝" },
            { val: "94%", label: lang === "vi" ? "Tỉ lệ nộp" : "Submit Rate", emoji: "📈" }
          ].map(s => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.14)", borderRadius: 14, padding: "10px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: "#FFF" }}>{s.val}</div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.75)", marginTop: 2 }}>{s.emoji} {s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px" }}>
        {/* Quick Menu */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {[
            { label: lang === "vi" ? "Điểm danh" : "Attendance", emoji: "📋", screen: "student-list" as TeacherScreen, tab: "students" as TeacherTab },
            { label: lang === "vi" ? "Giao bài tập" : "Create HW", emoji: "✍️", screen: "homework-hub" as TeacherScreen, tab: "homework" as TeacherTab },
            { label: lang === "vi" ? "Trợ lý AI" : "AI Coach", emoji: "🤖", screen: "teacher-notifications" as TeacherScreen, tab: "home" as TeacherTab }
          ].map(btn => (
            <button key={btn.label} onClick={() => navigate(btn.screen, btn.tab)} style={{
              flex: 1,
              padding: "12px 10px",
              background: isDark ? "#1C1C1E" : "#FFF",
              borderRadius: 16,
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"}`,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              fontFamily: "inherit"
            }}>
              <span style={{ fontSize: 24 }}>{btn.emoji}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: isDark ? "#FFF" : "#333" }}>{btn.label}</span>
            </button>
          ))}
        </div>

        {/* Student Highlight */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: isDark ? "#FFF" : "#000" }}>{lang === "vi" ? "Trạng thái học sinh" : "Student Status"}</div>
          <button onClick={() => navigate("student-list", "students")} style={{ background: "none", border: "none", cursor: "pointer", color: TC, fontSize: 13, fontWeight: 600, fontFamily: "inherit" }}>
            {lang === "vi" ? "Xem tất cả →" : "See all →"}
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 20 }}>
          {TEACHER_STUDENTS.map(s => (
            <div key={s.id} onClick={() => navigate("student-list", "students")} style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 14px",
              background: isDark ? "#1C1C1E" : "#FFF",
              borderRadius: 16,
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"}`,
              boxShadow: "0 1px 6px rgba(0,0,0,0.03)",
              cursor: "pointer"
            }}>
              <div style={{ width: 42, height: 42, borderRadius: 21, background: isDark ? "#2C2C2E" : "#F2F2F7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{s.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: isDark ? "#FFF" : "#000" }}>{s.name}</div>
                <div style={{ fontSize: 11, color: isDark ? "#8E8E93" : "#6C6C70", marginTop: 2 }}>{lang === "vi" ? `Phụ huynh: ${s.parentName}` : `Parent: ${s.parentName}`}</div>
              </div>
              <span style={{
                fontSize: 10,
                fontWeight: 700,
                color: s.status === "present" ? "#34C759" : "#8E8E93",
                background: s.status === "present" ? "rgba(52,199,89,0.12)" : "rgba(142,142,147,0.12)",
                padding: "3px 8px",
                borderRadius: 10
              }}>
                {s.status === "present" ? (lang === "vi" ? "Lớp học" : "Class") : (lang === "vi" ? "Vắng mặt" : "Absent")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudentListScreen({ navigate, isDark, lang }: { navigate: (s: TeacherScreen) => void; isDark: boolean; lang: Language }) {
  return (
    <div style={{ background: isDark ? "#0A0F1E" : "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ background: isDark ? "linear-gradient(135deg,#1A0933 0%,#2F0F5C 100%)" : `linear-gradient(135deg,${TC} 0%,#8933C4 100%)`, padding: "56px 20px 20px" }}>
        <button onClick={() => navigate("teacher-home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.15)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} /> {lang === "vi" ? "Trang chủ" : "Home"}
        </button>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#FFF" }}>{lang === "vi" ? "Danh sách lớp 3A 🧒" : "Class 3A Students 🧒"}</div>
      </div>
      <div style={{ padding: "16px", flex: 1, overflowY: "auto" }}>
        {TEACHER_STUDENTS.map(s => (
          <div key={s.id} style={{
            background: isDark ? "#1C1C1E" : "#FFF",
            borderRadius: 18,
            padding: "16px",
            marginBottom: 12,
            border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"}`,
            boxShadow: "0 2px 10px rgba(0,0,0,0.04)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap:14, marginBottom: 12 }}>
              <div style={{ width: 50, height: 50, borderRadius: 25, background: isDark ? "#2C2C2E" : "#F2F2F7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{s.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: isDark ? "#FFF" : "#000" }}>{s.name}</div>
                <div style={{ fontSize: 11, color: isDark ? "#8E8E93" : "#6C6C70", marginTop: 2 }}>{s.grade} · {s.age} {lang === "vi" ? "tuổi" : "years old"}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: TC }}>{s.score}/100</div>
                <div style={{ fontSize: 9, color: "#8E8E93" }}>{lang === "vi" ? "Điểm học tập" : "Study score"}</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "#F2F2F7"}` }}>
              <span style={{ fontSize: 12, color: isDark ? "#8E8E93" : "#6C6C70" }}>
                👩 {s.parentName} (PH)
              </span>
              <button onClick={() => navigate("teacher-chat")} style={{
                height: 32,
                padding: "0 14px",
                borderRadius: 10,
                background: `${TC}15`,
                border: `1.5px solid ${TC}25`,
                color: TC,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit"
              }}>
                💬 {lang === "vi" ? "Nhắn tin" : "Message"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HomeworkHubScreen({ navigate, isDark, lang }: { navigate: (s: TeacherScreen) => void; isDark: boolean; lang: Language }) {
  return (
    <div style={{ background: isDark ? "#0A0F1E" : "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ background: isDark ? "linear-gradient(135deg,#1A0933 0%,#2F0F5C 100%)" : `linear-gradient(135deg,${TC} 0%,#8933C4 100%)`, padding: "56px 20px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#FFF" }}>{lang === "vi" ? "Quản lý bài tập 📝" : "Homework Hub 📝"}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>{lang === "vi" ? "Soạn bài và theo dõi nộp bài" : "Create and manage exercises"}</div>
          </div>
          <button style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            background: "rgba(255,255,255,0.2)",
            border: "none",
            color: "#FFF",
            fontSize: 20,
            cursor: "pointer"
          }}>
            <Plus style={{ width: 18, height: 18, margin: "0 auto" }} />
          </button>
        </div>
      </div>

      <div style={{ padding: "16px", flex: 1, overflowY: "auto" }}>
        {CLASS_ACTIVITIES.map(act => (
          <div key={act.id} style={{
            background: isDark ? "#1C1C1E" : "#FFF",
            borderRadius: 18,
            padding: "16px",
            marginBottom: 12,
            border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"}`,
            boxShadow: "0 2px 10px rgba(0,0,0,0.04)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{
                fontSize: 10,
                fontWeight: 700,
                color: TC,
                background: `${TC}15`,
                padding: "2px 8px",
                borderRadius: 8
              }}>{act.type}</span>
              <span style={{ fontSize: 11, color: "#8E8E93" }}>{act.deadline}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: isDark ? "#FFF" : "#000", marginBottom: 12 }}>{act.title}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "#F2F2F7"}` }}>
              <span style={{ fontSize: 12, color: isDark ? "#8E8E93" : "#6C6C70" }}>
                {lang === "vi" ? `Đã nộp: ${act.submissions}/42` : `Submissions: ${act.submissions}/42`}
              </span>
              <button style={{
                height: 28,
                padding: "0 12px",
                borderRadius: 8,
                background: act.status === "graded" ? "rgba(52,199,89,0.1)" : `${TC}15`,
                border: "none",
                color: act.status === "graded" ? "#34C759" : TC,
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer"
              }}>
                {act.status === "graded" ? (lang === "vi" ? "Đã chấm điểm" : "Graded") : (lang === "vi" ? "Xem bài nộp" : "View submissions")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Teacher Chat Screen ────────────────────────────────────────────────────────
function TeacherChatScreen({
  navigate,
  chats,
  sendMessage,
  profiles,
  lang,
  isDark
}: {
  navigate: (s: TeacherScreen) => void;
  chats: ChatMessage[];
  sendMessage: (threadId: string, text: string, senderRole: Role, senderName: string) => void;
  profiles: Record<Role, UserProfile>;
  lang: Language;
  isDark: boolean;
}) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentThreadMessages = chats.filter(m => m.threadId === "parent-teacher");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentThreadMessages.length]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage("parent-teacher", inputText.trim(), "teacher", profiles.teacher?.name || "Thầy Trần Đức");
    setInputText("");
  };

  return (
    <div style={{ background: isDark ? "#0A0F1E" : "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{
        background: isDark ? "linear-gradient(135deg,#1A0933 0%,#2F0F5C 100%)" : `linear-gradient(135deg,${TC} 0%,#8933C4 100%)`,
        padding: "56px 20px 18px",
        display: "flex",
        alignItems: "center",
        gap: 12
      }}>
        <button onClick={() => navigate("teacher-home")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <ChevronLeft style={{ width: 22, height: 22, color: "#FFF" }} />
        </button>
        <div style={{ width: 38, height: 38, borderRadius: 19, background: "#FFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>👩</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#FFF" }}>{profiles.parent.name}</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.75)" }}>{lang === "vi" ? "Phụ huynh bé Minh Khoa" : "Parent of Minh Khoa"}</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", scrollbarWidth: "none" }}>
        {currentThreadMessages.map(msg => {
          const isMe = msg.senderRole === "teacher";
          return (
            <div key={msg.id} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start", marginBottom: 12 }}>
              <div style={{
                maxWidth: "75%",
                padding: "10px 14px",
                borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                background: isMe ? TC : (isDark ? "#1C1C1E" : "#FFF"),
                color: isMe ? "#FFF" : (isDark ? "#FFF" : "#000"),
                boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
              }}>
                <div style={{ fontSize: 13, lineHeight: 1.5 }}>{msg.text}</div>
                <div style={{ fontSize: 9, opacity: 0.6, marginTop: 4, textAlign: "right" }}>{msg.time}</div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input panel */}
      <div style={{
        padding: "10px 16px 16px",
        background: isDark ? "#1C1C1E" : "#FFF",
        borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "#F2F2F7"}`
      }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            placeholder={lang === "vi" ? "Nhập tin nhắn..." : "Type a message..."}
            style={{
              flex: 1,
              background: isDark ? "#2C2C2E" : "#F2F2F7",
              border: "none",
              outline: "none",
              borderRadius: 20,
              padding: "10px 16px",
              fontSize: 14,
              color: isDark ? "#FFF" : "#000",
              fontFamily: "inherit"
            }}
          />
          <button onClick={handleSend} disabled={!inputText.trim()} style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            background: inputText.trim() ? TC : (isDark ? "#2C2C2E" : "#E5E5EA"),
            border: "none",
            cursor: inputText.trim() ? "pointer" : "not-allowed",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Send style={{ width: 16, height: 16, color: "#FFF" }} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Teacher Profile / Settings Screen ────────────────────────────────────────
function TeacherProfileScreen({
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
  onLogout,
  isDark
}: {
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
  onLogout: () => void;
  isDark: boolean;
}) {
  const [editingName, setEditingName] = useState(false);
  const [nameVal, setNameVal] = useState(profiles.teacher.name);
  const [editingEmail, setEditingEmail] = useState(false);
  const [emailVal, setEmailVal] = useState(profiles.teacher.email);
  const [editingPhone, setEditingPhone] = useState(false);
  const [phoneVal, setPhoneVal] = useState(profiles.teacher.phone);

  const saveName = () => { updateProfile("teacher", { name: nameVal }); setEditingName(false); };
  const saveEmail = () => { updateProfile("teacher", { email: emailVal }); setEditingEmail(false); };
  const savePhone = () => { updateProfile("teacher", { phone: phoneVal }); setEditingPhone(false); };

  return (
    <div style={{ background: isDark ? "#0A0F1E" : "#F2F2F7", flex: 1, overflowY: "auto", scrollbarWidth: "none" }}>
      {/* Profile Header */}
      <div style={{
        background: isDark ? "linear-gradient(135deg,#1A0933 0%,#2F0F5C 100%)" : `linear-gradient(135deg,${TC} 0%,#8933C4 100%)`,
        padding: "56px 20px 24px",
        textAlign: "center"
      }}>
        <div style={{
          width: 72,
          height: 72,
          borderRadius: 36,
          background: "rgba(255,255,255,0.2)",
          border: "2px solid rgba(255,255,255,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 36,
          margin: "0 auto 10px"
        }}>{profiles.teacher.avatar}</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#FFF" }}>{profiles.teacher.name}</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 2 }}>{profiles.teacher.email}</div>
      </div>

      <div style={{ padding: "16px" }}>
        {/* Account Settings */}
        <div style={{
          background: isDark ? "#1C1C1E" : "#FFF",
          borderRadius: 18,
          padding: "16px",
          marginBottom: 12,
          border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"}`
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: isDark ? "#8E8E93" : "#6C6C70", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>
            {lang === "vi" ? "Tài khoản" : "Account"}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, marginBottom: 10, borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "#F2F2F7"}` }}>
            <span style={{ fontSize: 13, color: isDark ? "#8E8E93" : "#6C6C70" }}>{lang === "vi" ? "Họ và tên" : "Full Name"}</span>
            {editingName ? (
              <div style={{ display: "flex", gap: 6 }}>
                <input value={nameVal} onChange={e => setNameVal(e.target.value)} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid #E5E5EA", fontSize: 12, background: isDark ? "#2C2C2E" : "#FFF", color: isDark ? "#FFF" : "#000" }} />
                <button onClick={saveName} style={{ background: TC, border: "none", color: "#FFF", borderRadius: 6, padding: "4px 8px", fontSize: 11, cursor: "pointer" }}>Lưu</button>
              </div>
            ) : (
              <div onClick={() => setEditingName(true)} style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: isDark ? "#FFF" : "#000" }}>{profiles.teacher.name}</span>
                <ChevronRight style={{ width: 14, height: 14, color: "#D1D1D6" }} />
              </div>
            )}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, marginBottom: 10, borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "#F2F2F7"}` }}>
            <span style={{ fontSize: 13, color: isDark ? "#8E8E93" : "#6C6C70" }}>Email</span>
            {editingEmail ? (
              <div style={{ display: "flex", gap: 6 }}>
                <input value={emailVal} onChange={e => setEmailVal(e.target.value)} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid #E5E5EA", fontSize: 12, background: isDark ? "#2C2C2E" : "#FFF", color: isDark ? "#FFF" : "#000" }} />
                <button onClick={saveEmail} style={{ background: TC, border: "none", color: "#FFF", borderRadius: 6, padding: "4px 8px", fontSize: 11, cursor: "pointer" }}>Lưu</button>
              </div>
            ) : (
              <div onClick={() => setEditingEmail(true)} style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: isDark ? "#FFF" : "#000" }}>{profiles.teacher.email}</span>
                <ChevronRight style={{ width: 14, height: 14, color: "#D1D1D6" }} />
              </div>
            )}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, color: isDark ? "#8E8E93" : "#6C6C70" }}>{lang === "vi" ? "Số điện thoại" : "Phone Number"}</span>
            {editingPhone ? (
              <div style={{ display: "flex", gap: 6 }}>
                <input value={phoneVal} onChange={e => setPhoneVal(e.target.value)} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid #E5E5EA", fontSize: 12, background: isDark ? "#2C2C2E" : "#FFF", color: isDark ? "#FFF" : "#000" }} />
                <button onClick={savePhone} style={{ background: TC, border: "none", color: "#FFF", borderRadius: 6, padding: "4px 8px", fontSize: 11, cursor: "pointer" }}>Lưu</button>
              </div>
            ) : (
              <div onClick={() => setEditingPhone(true)} style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: isDark ? "#FFF" : "#000" }}>{profiles.teacher.phone}</span>
                <ChevronRight style={{ width: 14, height: 14, color: "#D1D1D6" }} />
              </div>
            )}
          </div>
        </div>

        {/* System Config */}
        <div style={{
          background: isDark ? "#1C1C1E" : "#FFF",
          borderRadius: 18,
          padding: "16px",
          marginBottom: 12,
          border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"}`
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: isDark ? "#8E8E93" : "#6C6C70", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>
            {lang === "vi" ? "Hệ thống" : "System"}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: isDark ? "#FFF" : "#000" }}>{lang === "vi" ? "Chế độ tối" : "Dark Mode"}</span>
            <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} style={{ width: 46, height: 26, borderRadius: 13, background: theme === "dark" ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
              <div style={{ position: "absolute", top: 2, left: theme === "dark" ? 22 : 2, width: 22, height: 22, borderRadius: 11, background: "#FFF", transition: "left 0.2s" }} />
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: isDark ? "#FFF" : "#000" }}>{lang === "vi" ? "Ngôn ngữ" : "Language"}</span>
            <div style={{ display: "flex", gap: 4 }}>
              <button onClick={() => setLang("vi")} style={{ padding: "4px 8px", borderRadius: 6, border: lang === "vi" ? `1px solid ${TC}` : "1px solid #E5E5EA", background: lang === "vi" ? `${TC}15` : "transparent", color: lang === "vi" ? TC : "#8E8E93", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>VI</button>
              <button onClick={() => setLang("en")} style={{ padding: "4px 8px", borderRadius: 6, border: lang === "en" ? `1px solid ${TC}` : "1px solid #E5E5EA", background: lang === "en" ? `${TC}15` : "transparent", color: lang === "en" ? TC : "#8E8E93", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>EN</button>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: isDark ? "#FFF" : "#000" }}>{lang === "vi" ? "Chế độ ngoại tuyến" : "Offline Mode"}</span>
            <button onClick={() => setIsOffline(!isOffline)} style={{ width: 46, height: 26, borderRadius: 13, background: isOffline ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
              <div style={{ position: "absolute", top: 2, left: isOffline ? 22 : 2, width: 22, height: 22, borderRadius: 11, background: "#FFF", transition: "left 0.2s" }} />
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, color: isDark ? "#FFF" : "#000" }}>{lang === "vi" ? "Xác thực Face ID" : "Face ID Auth"}</span>
            <button onClick={() => setIsFaceIdEnabled(!isFaceIdEnabled)} style={{ width: 46, height: 26, borderRadius: 13, background: isFaceIdEnabled ? "#34C759" : "#E5E5EA", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
              <div style={{ position: "absolute", top: 2, left: isFaceIdEnabled ? 22 : 2, width: 22, height: 22, borderRadius: 11, background: "#FFF", transition: "left 0.2s" }} />
            </button>
          </div>
        </div>

        <button onClick={onLogout} style={{
          width: "100%",
          height: 48,
          borderRadius: 14,
          background: isDark ? "#1C1C1E" : "#FFF",
          border: `1.5px solid ${isDark ? "rgba(255,255,255,0.08)" : "#FF3B3030"}`,
          cursor: "pointer",
          color: "#FF3B30",
          fontSize: 14,
          fontWeight: 700,
          fontFamily: "inherit",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6
        }}>
          <LogOut style={{ width: 16, height: 16 }} /> {lang === "vi" ? "Đăng xuất" : "Log Out"}
        </button>
      </div>
    </div>
  );
}

// ─── Teacher Notification Center ──────────────────────────────────────────────
function TeacherNotificationCenterScreen({
  navigate,
  notifications,
  markNotificationRead,
  markAllNotificationsRead,
  lang,
  isDark
}: {
  navigate: (s: TeacherScreen) => void;
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: Role | "all") => void;
  lang: Language;
  isDark: boolean;
}) {
  const teacherNotes = notifications.filter(n => n.role === "teacher" || n.role === "all");
  const unreadCount = teacherNotes.filter(n => !n.read).length;

  return (
    <div style={{ background: isDark ? "#0A0F1E" : "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{
        background: isDark ? "linear-gradient(135deg,#1A0933 0%,#2F0F5C 100%)" : `linear-gradient(135deg,${TC} 0%,#8933C4 100%)`,
        padding: "56px 20px 20px"
      }}>
        <button onClick={() => navigate("teacher-home")} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.15)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} /> {lang === "vi" ? "Trang chủ" : "Home"}
        </button>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#FFF" }}>{lang === "vi" ? "Thông báo 🔔" : "Notifications 🔔"}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 2 }}>{unreadCount} {lang === "vi" ? "chưa đọc" : "unread"}</div>
          </div>
          <button onClick={() => markAllNotificationsRead("teacher")} style={{
            background: "rgba(255,255,255,0.2)",
            border: "none",
            cursor: "pointer",
            color: "#FFF",
            fontSize: 12,
            fontWeight: 700,
            fontFamily: "inherit",
            padding: "6px 12px",
            borderRadius: 12
          }}>{lang === "vi" ? "Đọc tất cả" : "Mark all read"}</button>
        </div>
      </div>

      <div style={{ padding: "16px", flex: 1, overflowY: "auto" }}>
        {teacherNotes.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px", color: isDark ? "rgba(255,255,255,0.3)" : "#8E8E93" }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>📭</div>
            <div>{lang === "vi" ? "Không có thông báo nào" : "No notifications"}</div>
          </div>
        ) : (
          teacherNotes.map(n => (
            <div key={n.id} onClick={() => markNotificationRead(n.id)} style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
              padding: "14px",
              background: isDark ? "#1C1C1E" : "#FFF",
              borderRadius: 16,
              marginBottom: 10,
              border: `2px solid ${!n.read ? "rgba(175,82,222,0.25)" : "transparent"}`,
              boxShadow: "0 1px 6px rgba(0,0,0,0.03)",
              cursor: "pointer",
              opacity: n.read ? 0.75 : 1
            }}>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: `${TC}15`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                flexShrink: 0
              }}>📢</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: isDark ? "#FFF" : "#000" }}>{n.title}</span>
                  {!n.read && <div style={{ width: 6, height: 6, borderRadius: 3, background: TC }} />}
                </div>
                <div style={{ fontSize: 12, color: isDark ? "#8E8E93" : "#6C6C70", marginTop: 2, lineHeight: 1.4 }}>{n.desc}</div>
              </div>
              <span style={{ fontSize: 10, color: "#8E8E93", flexShrink: 0 }}>{n.time}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ─── AI Pedagogical Assistant ─────────────────────────────────────────────────
function TeacherAIAssistant({
  isOffline,
  lang,
  isDark,
  onBack
}: {
  isOffline: boolean;
  lang: Language;
  isDark: boolean;
  onBack: () => void;
}) {
  const [messages, setMessages] = useState([
    { role: "ai", text: lang === "vi" ? "Xin chào thầy Đức! Tôi là Trợ lý Sư phạm AI T-GUARD. Tôi có thể giúp soạn đề ôn tập lớp 3, lập thống kê tiến độ học tập hoặc tư vấn giải quyết xung đột lớp học. Thầy cần tôi giúp gì hôm nay?" : "Hello Mr. Duc! I am T-GUARD AI Pedagogical Assistant. I can help design grade 3 tests, compile progress analytics, or advise on classroom issues. What do you need today?" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const send = () => {
    if (!input.trim() || isOffline) return;
    const q = input.trim();
    setMessages(m => [...m, { role: "user", text: q }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const keyword = Object.keys(AI_RESPONSES).find(k => q.toLowerCase().includes(k.toLowerCase()));
      const reply = keyword ? AI_RESPONSES[keyword] : (lang === "vi" ? "Tôi đã tiếp nhận yêu cầu. Tôi khuyên thầy nên thiết lập 1 bài tập trắc nghiệm nhanh 10 phút để đánh giá mức độ tiếp thu bài học tuần qua." : "I received your request. I advise establishing a 10-minute quick quiz to evaluate the students' understanding of last week's lessons.");
      setMessages(m => [...m, { role: "ai", text: reply }]);
      setTyping(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }, 1200);

    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  return (
    <div style={{ background: isDark ? "#0A0F1E" : "#F2F2F7", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{
        background: isDark ? "linear-gradient(135deg,#1A0933 0%,#2F0F5C 100%)" : `linear-gradient(145deg,${TC} 0%,#8933C4 100%)`,
        padding: "56px 20px 20px",
        flexShrink: 0
      }}>
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.15)", border: "none", cursor: "pointer", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", padding: "6px 12px", borderRadius: 20, marginBottom: 12 }}>
          <ChevronLeft style={{ width: 16, height: 16 }} /> {lang === "vi" ? "Quản lý" : "Back"}
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 42, height: 42, borderRadius: 21, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🤖</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#FFF" }}>{lang === "vi" ? "Trợ lý Sư phạm AI" : "AI Pedagogy Assistant"}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.8)" }}>{isOffline ? (lang === "vi" ? "● Ngoại tuyến" : "● Offline") : (lang === "vi" ? "● Trực tuyến" : "● Online")}</div>
          </div>
        </div>
      </div>

      {isOffline && (
        <div style={{ background: "#FF9500", color: "#FFF", fontSize: 12, padding: "8px 12px", textAlign: "center", fontWeight: 700 }}>
          {lang === "vi" ? "⚠️ Ngoại tuyến - Trợ lý AI không hoạt động" : "⚠️ Offline - AI Assistant Unavailable"}
        </div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", scrollbarWidth: "none" }}>
        {messages.length <= 1 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: isDark ? "#8E8E93" : "#6C6C70", marginBottom: 8 }}>{lang === "vi" ? "Gợi ý nhanh:" : "Suggested topics:"}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {AI_SUGGESTIONS.map(s => (
                <button key={s} onClick={() => { setInput(s); setTimeout(send, 100); }} style={{
                  padding: "6px 12px",
                  borderRadius: 16,
                  background: isDark ? "#1C1C1E" : "#FFF",
                  border: `1px solid ${TC}30`,
                  cursor: "pointer",
                  fontSize: 12,
                  color: TC,
                  fontWeight: 600,
                  fontFamily: "inherit"
                }}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
            <div style={{
              maxWidth: "75%",
              padding: "10px 14px",
              borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              background: m.role === "user" ? TC : (isDark ? "#1C1C1E" : "#FFF"),
              color: m.role === "user" ? "#FFF" : (isDark ? "#FFF" : "#000"),
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
            }}>
              <span style={{ fontSize: 13, lineHeight: 1.5 }}>{m.text}</span>
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", gap: 4, padding: "10px 16px", background: isDark ? "#1C1C1E" : "#FFF", borderRadius: "18px 18px 18px 4px", width: 40, justifyContent: "center", marginBottom: 12 }}>
            {[0, 1, 2].map(i => <motion.div key={i} style={{ width: 6, height: 6, borderRadius: 3, background: TC }} animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />)}
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Form */}
      <div style={{
        padding: "10px 16px 16px",
        background: isDark ? "#1C1C1E" : "#FFF",
        borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "#F2F2F7"}`
      }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
            placeholder={lang === "vi" ? "Hỏi trợ lý AI sư phạm..." : "Ask pedagogical AI..."}
            style={{
              flex: 1,
              background: isDark ? "#2C2C2E" : "#F2F2F7",
              border: "none",
              outline: "none",
              borderRadius: 20,
              padding: "10px 16px",
              fontSize: 14,
              color: isDark ? "#FFF" : "#000",
              fontFamily: "inherit"
            }}
          />
          <button onClick={send} disabled={!input.trim() || isOffline} style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            background: input.trim() && !isOffline ? TC : (isDark ? "#2C2C2E" : "#E5E5EA"),
            border: "none",
            cursor: input.trim() && !isOffline ? "pointer" : "not-allowed",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Send style={{ width: 16, height: 16, color: "#FFF" }} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export default function TeacherApp({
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
  const [tab, setTab] = useState<TeacherTab>("home");
  const [stack, setStack] = useState<TeacherScreen[]>(["teacher-home"]);
  const [showAI, setShowAI] = useState(false);
  const screen = stack[stack.length - 1];
  const isDark = theme === "dark";

  const navigate = (s: TeacherScreen, t?: TeacherTab) => {
    if (t) setTab(t);
    setStack(prev => [...prev, s]);
  };

  const handleTab = (t: TeacherTab) => {
    setTab(t);
    setShowAI(false);
    const map: Record<TeacherTab, TeacherScreen> = {
      home: "teacher-home",
      students: "student-list",
      homework: "homework-hub",
      chat: "teacher-chat",
      profile: "teacher-profile"
    };
    setStack([map[t]]);
  };

  // Find unread notifications
  const teacherNotes = notifications.filter(n => (n.role === "teacher" || n.role === "all"));
  const unreadNotifsCount = teacherNotes.filter(n => !n.read).length;

  // Unread chat messages counts
  const teacherUnreadChats = chats.filter(c => c.threadId === "parent-teacher" && c.senderRole !== "teacher").length;

  const renderScreen = () => {
    if (showAI) {
      return (
        <TeacherAIAssistant
          isOffline={isOffline}
          lang={lang}
          isDark={isDark}
          onBack={() => setShowAI(false)}
        />
      );
    }

    switch (screen) {
      case "teacher-home":
        return (
          <TeacherHomeScreen
            navigate={(s, t) => {
              if (s === "teacher-notifications") {
                navigate(s);
              } else if (s === "teacher-home" && !t) {
                setShowAI(true);
              } else {
                navigate(s, t);
              }
            }}
            unreadNotifs={unreadNotifsCount}
            lang={lang}
            isDark={isDark}
          />
        );
      case "student-list":
        return <StudentListScreen navigate={navigate} isDark={isDark} lang={lang} />;
      case "homework-hub":
        return <HomeworkHubScreen navigate={navigate} isDark={isDark} lang={lang} />;
      case "teacher-chat":
        return (
          <TeacherChatScreen
            navigate={navigate}
            chats={chats}
            sendMessage={sendMessage}
            profiles={profiles}
            lang={lang}
            isDark={isDark}
          />
        );
      case "teacher-profile":
        return (
          <TeacherProfileScreen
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
            onLogout={onLogout}
            isDark={isDark}
          />
        );
      case "teacher-notifications":
        return (
          <TeacherNotificationCenterScreen
            navigate={navigate}
            notifications={notifications}
            markNotificationRead={markNotificationRead}
            markAllNotificationsRead={markAllNotificationsRead}
            lang={lang}
            isDark={isDark}
          />
        );
      default:
        return (
          <TeacherHomeScreen
            navigate={navigate}
            unreadNotifs={unreadNotifsCount}
            lang={lang}
            isDark={isDark}
          />
        );
    }
  };

  const hideBars = showAI || screen === "teacher-chat" || screen === "teacher-notifications";

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden", background: isDark ? "#0A0F1E" : "#F2F2F7" }}>
      <motion.div key={showAI ? "ai" : screen} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2, ease: "easeOut" }} style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {renderScreen()}
      </motion.div>
      {!hideBars && <TeacherTabBar tab={tab} onTab={handleTab} unreadCount={teacherUnreadChats} isDark={isDark} />}
      {!hideBars && <HomeBar theme={theme} />}
    </div>
  );
}
