"use client";
import { useState } from "react";
import { Share2, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
export default function ShareArticle() {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");
  return (
    <div className="article-share">
      <Button
        variant="outline"
        onClick={async () => {
          const link = location.origin + location.pathname;
          try {
            await navigator.clipboard.writeText(link);
            setCopied(true);
          } catch {
            setUrl(link);
          }
        }}
      >
        {copied ? <Check size={17} /> : <Share2 size={17} />}{" "}
        {copied ? "Đã sao chép liên kết" : "Chia sẻ bài viết"}
      </Button>
      {url && (
        <Input
          aria-label="Liên kết bài viết, chọn và sao chép"
          value={url}
          readOnly
          onFocus={(e) => e.target.select()}
        />
      )}
      <span role="status" className="sr-only">
        {copied ? "Đã sao chép liên kết bài viết." : ""}
      </span>
    </div>
  );
}
