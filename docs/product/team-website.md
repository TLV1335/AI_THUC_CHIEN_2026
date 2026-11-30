# PRD / SRS: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** draft
**Owner:** Stakeholder / Product Manager
**Source:** [user-story-team-website.md](../../user-story-team-website.md)

---

## Problem
Đối tác, nhà tuyển dụng và khách hàng tiềm năng hiện chưa có một kênh tập trung, trực quan để tìm hiểu tổng quan năng lực của nhóm 4 thành viên (`PM`, `BA`, `FE`, `BE`), xem hồ sơ kỹ năng/dự án từng người và lấy thông tin liên hệ hợp tác nhanh chóng. Nếu gửi CV rời rạc hoặc giới thiệu thủ công, người xem mất thời gian tổng hợp và khó hình dung sự phối hợp của cả team.

*Evidence:* Yêu cầu từ Stakeholder trong `Lab1/user-story-team-website.md` (chưa có dữ liệu đo lường hành vi người dùng trước đó).

## Target user
**Khách truy cập** (đối tác, nhà tuyển dụng, khách hàng tiềm năng) muốn đánh giá nhanh năng lực tổng thể của team cũng như chuyên môn từng thành viên để quyết định liên hệ hợp tác.

## Success metrics
| Metric | Baseline | Target |
|--------|----------|--------|
| Tỷ lệ khách truy cập xem chi tiết ít nhất 1 hồ sơ thành viên | unknown — instrument first | ≥ 40% lượt truy cập |
| Tỷ lệ nhấp vào liên kết liên hệ (Email / LinkedIn / GitHub) hoặc CTA | unknown — instrument first | ≥ 10% lượt truy cập |
| Thời gian tải trang hoàn tất (LCP) trên Desktop & Mobile | unknown — instrument first | ≤ 2.5s (4G / Desktop chuẩn) |

---

## MVP scope — the core journey

**Core Journey:**
Khách truy cập mở website → đọc thông tin tổng quan Team (tên, slogan, định hướng) → nhấn CTA cuộn xuống danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`) → lọc theo vai trò nếu cần (`All`, `PM`, `BA`, `FE`, `BE`) → nhấn **Xem chi tiết** trên thẻ thành viên để xem kinh nghiệm, dự án tiêu biểu và link liên hệ (LinkedIn / GitHub / Email).

### P0 User Stories (MVP)

#### Story 1: Hiển thị tổng quan Team (Hero / About Section)
- **Labels:** `feature-request`, `product`, `size:S`
- **Story:** As a khách truy cập, I want to xem tên team, slogan, mô tả ngắn về định hướng làm việc và nút CTA ngay phần đầu trang so that tôi nắm được giá trị cốt lõi của team và điều hướng nhanh tới danh sách thành viên hoặc khu vực liên hệ.
- **Acceptance criteria:**
  - [ ] Hiển thị tên team, slogan và đoạn mô tả ngắn gọn về định hướng làm việc.
  - [ ] Có nút CTA (Call-to-Action) rõ ràng; khi nhấn sẽ cuộn mượt (scroll) tới khu vực danh sách thành viên hoặc khu vực liên hệ.
  - [ ] Layout hiển thị cân đối trên Desktop và Mobile mà không bị tràn ngang.
- **Priority:** P0 (MVP)

#### Story 2: Backend API quản lý & cung cấp dữ liệu thành viên
- **Labels:** `feature-request`, `product`, `size:M`
- **Story:** As a hệ thống Frontend, I want to lấy danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`) và thông tin chi tiết từng người từ Backend API so that dữ liệu không bị hardcode trên giao diện và dễ dàng cập nhật về sau.
- **Acceptance criteria:**
  - [ ] Endpoint lấy danh sách thành viên trả về JSON hợp lệ gồm tối thiểu: `id`, `name`, `role` (`PM` | `BA` | `FE` | `BE`), `avatarUrl`, `shortBio`, `skills` (mảng tags).
  - [ ] Endpoint (hoặc payload chi tiết) lấy hồ sơ chi tiết thành viên theo `id` trả về thêm: `experience`, `featuredProjects`, `contactLinks` (`email`, `linkedin`, `github`).
  - [ ] Có seed data chuẩn cho đủ 4 vai trò (`PM`, `BA`, `FE`, `BE`).
  - [ ] Trả về mã lỗi HTTP rõ ràng (ví dụ `404` khi không tìm thấy thành viên).
- **Priority:** P0 (MVP)

#### Story 3: Hiển thị danh sách 4 thành viên, trạng thái Loading/Error & Responsive
- **Labels:** `feature-request`, `product`, `size:M`
- **Story:** As a khách truy cập, I want to xem lưới 4 thẻ thành viên lấy dữ liệu động từ API trên cả máy tính và điện thoại so that tôi đọc được thông tin rõ ràng ngay cả khi mạng chậm hoặc API gặp sự cố.
- **Acceptance criteria:**
  - [ ] Hiển thị đủ 4 thẻ thành viên tương ứng với 4 vai trò: `PM`, `BA`, `FE`, `BE`.
  - [ ] Mỗi thẻ hiển thị tối thiểu: Ảnh đại diện, Họ tên, Vai trò (Role), Giới thiệu ngắn (Bio), và danh sách kỹ năng nổi bật (Tags).
  - [ ] Khi API đang tải, hiển thị trạng thái loading (skeleton/spinner) và không làm giật/vỡ layout.
  - [ ] Khi API lỗi hoặc không kết nối được, hiển thị thông báo lỗi thân thiện kèm nút thử lại (hoặc hướng dẫn), không hiển thị trang trắng.
  - [ ] Responsive: hiển thị dạng lưới 2 hoặc 4 cột trên Desktop và 1 cột trên Mobile, dễ cuộn và thao tác.
- **Priority:** P0 (MVP)

#### Story 4: Xem hồ sơ chi tiết thành viên & Liên hệ
- **Labels:** `feature-request`, `product`, `size:S`
- **Story:** As a khách truy cập, I want to nhấn vào một thành viên (hoặc nút "Xem chi tiết") để xem kinh nghiệm, dự án tiêu biểu và link liên hệ so that tôi đánh giá sâu hơn năng lực của người đó và liên hệ trực tiếp.
- **Acceptance criteria:**
  - [ ] Nhấn vào thẻ thành viên hoặc nút **Xem chi tiết** sẽ mở giao diện chi tiết (Modal/Drawer hoặc trang chi tiết) hiển thị đúng dữ liệu của thành viên đó từ API.
  - [ ] Hiển thị đầy đủ: kinh nghiệm làm việc, các dự án tiêu biểu, và các link liên hệ (`LinkedIn`, `GitHub`, `Email`).
  - [ ] Các link liên hệ hoạt động đúng (`mailto:` cho Email, mở tab mới an toàn với `rel="noopener noreferrer"` cho LinkedIn/GitHub).
  - [ ] Có nút đóng (nếu là Modal/Drawer) hoặc quay lại danh sách hoạt động tốt trên cả Desktop và Mobile.
- **Priority:** P0 (MVP)

#### Story 5: Lọc danh sách thành viên theo vai trò (Role Filter)
- **Labels:** `feature-request`, `product`, `size:S`
- **Story:** As a khách truy cập, I want to lọc danh sách thành viên theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`) so that tôi tập trung nhanh vào đúng vị trí mình quan tâm.
- **Acceptance criteria:**
  - [ ] Hiển thị bộ lọc gồm 5 tùy chọn: `All`, `PM`, `BA`, `FE`, `BE` (mặc định chọn `All`).
  - [ ] Khi chọn một vai trò cụ thể, danh sách chỉ hiển thị thành viên có vai trò tương ứng và làm nổi bật nút filter đang chọn.
  - [ ] Khi chọn lại `All`, hiển thị lại đầy đủ cả 4 thành viên.
- **Priority:** P0 (MVP)

---

## Later phases
- **P1 — Form gửi tin nhắn liên hệ trực tiếp:** Cho phép khách để lại lời nhắn trực tiếp trên website thay vì chuyển sang ứng dụng Email/LinkedIn (giảm ma sát chuyển đổi nếu cần thu lead).
- **P1 — Mục Dự án tiêu biểu của Team (Team Portfolio):** Trưng bày các sản phẩm cả team đã phối hợp thực hiện để tăng độ tin cậy khi giới thiệu theo nhóm.
- **P2 — Trang quản trị (Admin Portal):** Giao diện CRUD cho phép team tự chỉnh sửa hồ sơ mà không cần sửa database/seed data.

## Out of scope
- **Hệ thống đăng nhập / tài khoản cho khách truy cập:** Không cần thiết cho website giới thiệu công khai; làm tăng độ phức tạp không mang lại giá trị MVP.
- **Blog / CMS đa ngôn ngữ:** Cắt khỏi MVP để tập trung hoàn thành luồng giới thiệu team và hồ sơ thành viên đầu cuối (make the flow work first).

## Decided
1. **Q1 (Liên hệ trên website MVP):** Hiển thị Gmail chính thức `leluongthang861@gmail.com` (`mailto:leluongthang861@gmail.com`) thay cho form liên hệ trực tiếp (chuyển form sang P1). *(Answered by: Stakeholder / User, 2026-11-30)*
2. **Q2 (Mục Dự án tiêu biểu của Team):** Lấy thông tin **Profile Website giới thiệu Team** làm dự án tiêu biểu gắn với sản phẩm/nhóm. *(Answered by: Stakeholder / User, 2026-11-30)*
3. **Q3 (Dữ liệu thành viên ở MVP):** Dùng **dữ liệu mẫu (seed data)** dựa trên chính dự án Website giới thiệu Team thay vì xây trang Admin ở MVP (Admin giữ ở P2). File dữ liệu mẫu: [team-members.json](../../seed/team-members.json). *(Answered by: Stakeholder / User, 2026-11-30)*

## Open questions & assumptions
1. **Assumption (Dữ liệu & Trường bắt buộc):** Giả định `avatarUrl`, `name`, `role`, `shortBio`, `skills` là bắt buộc; `featuredProjects` và một số link mạng xã hội có thể rỗng (UI cần xử lý ẩn/fallback gọn gàng nếu thiếu).
