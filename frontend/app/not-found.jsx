import Link from "../src/components/NavigationProgress";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "../src/components/ui/button";
export default function NotFound() {
  return (
    <main id="main-content" className="inner-page page-container">
      <div className="not-found">
        <Compass size={45} />
        <span className="eyebrow">404 · MÌNH ĐI HƠI XA RỒI</span>
        <h1>
          Chốn này chưa có
          <br />
          trên bản đồ.
        </h1>
        <p>
          Trang bạn tìm có thể đã đổi địa chỉ. Thử khám phá một căn nhà khác
          nhé.
        </p>
        <Button asChild>
          <Link href="/phong">
            <ArrowLeft size={17} /> Về danh sách phòng
          </Link>
        </Button>
      </div>
    </main>
  );
}
