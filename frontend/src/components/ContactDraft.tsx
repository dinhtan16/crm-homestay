"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { Input, Textarea } from "./ui/input";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
export default function ContactDraft() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    if (sending) return;
    if (!endpoint) {
      setStatus("MyStay chưa thể nhận lời nhắn qua biểu mẫu này.");
      return;
    }
    setSending(true);
    setStatus("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error();
      form.reset();
      setStatus("Đã gửi lời nhắn đến MyStay.");
    } catch {
      setStatus("Chưa gửi được lời nhắn. Bạn thử lại nhé.");
    } finally {
      setSending(false);
    }
  }
  return (
    <Card className="contact-card">
      <h3>Bạn muốn nhắn điều gì?</h3>
      <form onSubmit={send}>
        <label className="field-stack">
          Tên của bạn
          <Input
            required
            maxLength={80}
            autoComplete="name"
            name="name"
            readOnly={sending}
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
            name="email"
            readOnly={sending}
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
            name="message"
            readOnly={sending}
            placeholder="Kể MyStay nghe về thời gian lưu trú bạn đang nghĩ đến…"
          />
        </label>
        <Button type="submit" disabled={sending}>
          <Send size={17} /> {sending ? "Đang gửi…" : "Gửi"}
        </Button>
        <p hidden={!status} role="status" className="status-note">
          {status}
        </p>
      </form>
    </Card>
  );
}
