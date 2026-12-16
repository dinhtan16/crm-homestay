"use client";
import { useEffect, useState } from "react";
import { Save, Trash2 } from "lucide-react";
import { Input, Textarea } from "./ui/input";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
export default function ContactDraft() {
  const [draft, setDraft] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  useEffect(() => {
    try {
      const d = JSON.parse(
        localStorage.getItem("mystay-contact-draft") || "null",
      );
      if (
        d &&
        ["name", "email", "message"].every((k) => typeof d[k] === "string")
      )
        setDraft(d);
    } catch {}
  }, []);
  const update = (key, value) => setDraft({ ...draft, [key]: value });
  return (
    <Card className="contact-card">
      <h3>Bạn muốn nhắn điều gì?</h3>
      <p>Ghi lại câu hỏi hoặc ý tưởng cho chuyến đi của bạn.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          try {
            localStorage.setItem("mystay-contact-draft", JSON.stringify(draft));
            setStatus("Đã lưu bản nháp trên thiết bị. Tin nhắn chưa được gửi.");
          } catch {
            setStatus("Trình duyệt chưa cho phép lưu dữ liệu.");
          }
        }}
      >
        <label className="field-stack">
          Tên của bạn
          <Input
            required
            maxLength={80}
            autoComplete="name"
            value={draft.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Bạn tên là…"
          />
        </label>
        <label className="field-stack">
          Email
          <Input
            required
            type="email"
            maxLength={150}
            autoComplete="email"
            value={draft.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="ban@example.com"
          />
        </label>
        <label className="field-stack">
          Lời nhắn
          <Textarea
            required
            minLength={10}
            maxLength={2000}
            rows={5}
            value={draft.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Kể MyStay nghe về chuyến đi bạn đang nghĩ đến…"
          />
        </label>
        <div className="inline-fields">
          <Button type="submit">
            <Save size={17} /> Lưu bản nháp
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              try {
                localStorage.removeItem("mystay-contact-draft");
                setDraft({ name: "", email: "", message: "" });
                setStatus("Đã xóa bản nháp.");
              } catch {
                setStatus("Không thể xóa dữ liệu trong trình duyệt.");
              }
            }}
          >
            <Trash2 size={16} /> Xóa
          </Button>
        </div>
        <p className="muted">
          Form trải nghiệm, chỉ lưu trên trình duyệt. Chưa kết nối email hoặc hệ
          thống hỗ trợ; không gửi dữ liệu đến bên khác.
        </p>
        <p role="status" className="status-note">
          {status}
        </p>
      </form>
    </Card>
  );
}
