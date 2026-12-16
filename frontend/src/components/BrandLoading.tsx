export default function BrandLoading({ title = "Đang mở một chốn mới…" }) {
  return (
    <div
      className="brand-loading"
      role="status"
      aria-live="polite"
      aria-label={title}
    >
      <div className="brand-loading-content">
        <div className="brand-loading-logo" aria-hidden="true">
          MyStay<span>®</span>
        </div>
        <div className="brand-loading-track" aria-hidden="true">
          <span />
        </div>
        <p>{title}</p>
      </div>
    </div>
  );
}
