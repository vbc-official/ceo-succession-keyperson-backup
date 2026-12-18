# Kế hoạch kế nhiệm và giảm phụ thuộc vào nhân sự chủ chốt (Key-Person Risk)

> **Nhóm chuyên môn:** Chiến lược CEO, Quản trị & Khởi nghiệp | **Kho độc lập:** `vbc-official/ceo-succession-keyperson-backup` | **Giấy phép:** MIT

Xây dựng bản đồ rủi ro nhân sự chủ chốt (Key-Person Risk), hệ thống hóa tri thức ngầm và thiết kế lộ trình kế nhiệm 9-Box Grid cho các vị trí trọng yếu (kể cả vị trí CEO) để doanh nghiệp vận hành liên tục không bị tê liệt khi có người nghỉ đột ngột.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Kế hoạch kế nhiệm và giảm phụ thuộc vào nhân sự chủ chốt (Key-Person Risk)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp có những vị trí 'bất khả xâm phạm' (Sales top đầu nắm toàn bộ khách hàng, Kỹ sư trưởng nắm toàn bộ mã nguồn, Kế toán trưởng nắm toàn bộ dữ liệu) mà nếu họ nghỉ việc công ty sẽ lao đao.
- CEO muốn chuẩn bị người kế nhiệm để rút dần khỏi điều hành sự vụ hàng ngày hoặc chuẩn bị chuyển giao thế hệ.
- Nhà đầu tư/Ngân hàng đặt câu hỏi về rủi ro phụ thuộc cá nhân (Key-Man Risk) khi thẩm định doanh nghiệp.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ceo-succession-keyperson-backup` để thực hiện: Kế hoạch kế nhiệm và giảm phụ thuộc vào nhân sự chủ chốt (Key-Person Risk)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Kế hoạch kế nhiệm và giảm phụ thuộc vào nhân sự chủ chốt (Key-Person Risk)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Kế hoạch kế nhiệm và giảm phụ thuộc vào nhân sự chủ chốt (Key-Person Risk)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Khung đánh giá nhân tài và kế nhiệm 9-Box Grid (Performance vs Potential).
- Nguyên tắc quản trị tri thức (Knowledge Management) và nguyên tắc 'Xe buýt' (Bus Factor >= 2 cho mọi chức năng trọng yếu).
- Quy định về bảo mật thông tin, sở hữu trí tuệ trong lao động và bảo hiểm nhân sự chủ chốt (Key-Person Insurance).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Danh sách vị trí trọng yếu (Critical Roles)** | Các vị trí nếu trống > 2 tuần sẽ làm gián đoạn doanh thu, sản xuất hoặc pháp lý. |
| **Hồ sơ năng lực & Đánh giá hiệu suất** | Kết quả KPI/OKR 12 tháng qua và đánh giá tiềm năng phát triển của đội ngũ quản lý kế cận. |
| **Hiện trạng tài liệu hóa quy trình (SOP)** | Những quy trình, mật khẩu hệ thống, mối quan hệ khách hàng nào đang chỉ nằm trong đầu 1 cá nhân. |
| **Kế hoạch phát triển công ty 3 năm** | Các vị trí lãnh đạo mới cần bổ sung khi quy mô tăng gấp 2-3 lần. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Danh sách vị trí trọng yếu (Critical Roles)": "<Các vị trí nếu trống > 2 tuần sẽ làm gián đoạn d>",
  "Hồ sơ năng lực & Đánh giá hiệu suất": "<Kết quả KPI/OKR 12 tháng qua và đánh giá tiềm nă>",
  "Hiện trạng tài liệu hóa quy trình (SOP)": "<Những quy trình, mật khẩu hệ thống, mối quan hệ >",
  "Kế hoạch phát triển công ty 3 năm": "<Các vị trí lãnh đạo mới cần bổ sung khi quy mô t>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm toán Rủi ro nhân sự chủ chốt (Key-Person Risk Audit)
  - Đánh giá từng vị trí trọng yếu theo 2 tiêu chí: Mức độ tác động nếu họ nghỉ ngày mai (1-5) và Thời gian tìm/đào tạo người thay thế (1-5).
  - Xác định danh sách Top 5-10 vị trí rủi ro cao nhất (Bus Factor = 1) cần xử lý ngay.

### Bước 2: Giải tỏa tri thức độc quyền và Thiết lập nguyên tắc '2 người biết'
  - Yêu cầu tài liệu hóa toàn bộ SOP, danh bạ khách hàng/nhà cung cấp lên CRM/hệ thống chung, và bàn giao quyền quản trị tài khoản gốc (Admin/Root) về công ty.
  - Áp dụng cơ chế cặp đôi/chéo vai (Cross-training & Shadowing) để mọi quy trình sống còn đều có ít nhất 2 người thực hiện được.

### Bước 3: Đánh giá đội ngũ kế cận bằng Ma trận 9-Box Grid
  - Phân loại quản lý cấp trung và nhân sự tiềm năng theo 2 trục: Hiệu suất hiện tại (Thấp/Trung bình/Cao) và Tiềm năng lãnh đạo (Thấp/Trung bình/Cao).
  - Gắn tên ứng viên kế nhiệm cho từng vị trí trọng yếu theo 3 mức sẵn sàng: Sẵn sàng ngay (Ready Now), Sẵn sàng trong 6-12 tháng, Sẵn sàng trong 12-24 tháng (hoặc Cần tuyển ngoài).

### Bước 4: Xây dựng Lộ trình phát triển cá nhân (IDP) và Phương án dự phòng khẩn cấp
  - Thiết kế kế hoạch kèm cặp, giao dự án thử thách (Stretch Assignments) và luân chuyển công việc cho các ứng viên kế nhiệm.
  - Lập sẵn 'Phong bì khẩn cấp' (Emergency Succession Plan) cho vị trí CEO và các C-level: ai tạm quyền điều hành trong 48 giờ đầu nếu xảy ra sự cố bất khả kháng.

### Bước 5: Thiết kế cơ chế giữ chân nhân tài và Rà soát định kỳ 6 tháng
  - Kết hợp lộ trình kế nhiệm với chính sách giữ chân dài hạn (ESOP, thưởng gắn kết, lộ trình thăng tiến minh bạch) cho nhóm nhân sự HiPo (High Potential).
  - Cập nhật bản đồ kế nhiệm 6 tháng/lần trong kỳ họp lãnh đạo.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Chỉ số Bus Factor >= 2: Không một quy trình tạo doanh thu hoặc vận hành cốt lõi nào chỉ do duy nhất 1 người biết cách thực hiện.
- Quy tắc 70-20-10 trong đào tạo kế nhiệm: 70% học qua việc làm thực tế/dự án khó, 20% qua coaching từ sếp/mentor, 10% qua khóa học chính quy.
- Tỷ lệ sẵn sàng kế nhiệm (Succession Bench Strength) = Số vị trí trọng yếu đã có ít nhất 01 người kế nhiệm sẵn sàng trong <= 12 tháng / Tổng số vị trí trọng yếu.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Nhân sự chủ chốt cố tình giữ bí quyết nghề nghiệp làm 'con tin' để đòi tăng lương nhưng CEO ngại đụng chạm vì sợ họ nghỉ.
- [!] Nhầm lẫn giữa người làm chuyên môn giỏi nhất (Top Performer) với người có khả năng làm quản lý/lãnh đạo kế nhiệm.
- [!] Chỉ lập kế hoạch kế nhiệm trên giấy lúc rảnh rỗi mà không giao việc thật, thử quyền thật cho người kế cận.

### Checklist đầu ra bắt buộc
- [ ] Bản đồ Rủi ro nhân sự chủ chốt (Key-Person Risk Heatmap) và chỉ số Bus Factor.
- [ ] Ma trận 9-Box Grid và Sơ đồ ứng viên kế nhiệm cho các vị trí trọng yếu.
- [ ] Phương án kế nhiệm khẩn cấp (Emergency Succession Plan) cho vị trí CEO & C-level.
- [ ] Kế hoạch tài liệu hóa SOP, chuyển giao dữ liệu CRM/Hệ thống và lộ trình IDP 12 tháng.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ceo-succession-keyperson-backup.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ceo-succession-keyperson-backup` (Windows) hoặc `~/.gemini/config/plugins/ceo-succession-keyperson-backup` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ceo-succession-keyperson-backup/` vào `.agents/skills/ceo-succession-keyperson-backup` hoặc `.claude/skills/ceo-succession-keyperson-backup`.

### Cấu trúc tệp trong Repository
```text
ceo-succession-keyperson-backup/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ceo-succession-keyperson-backup/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
