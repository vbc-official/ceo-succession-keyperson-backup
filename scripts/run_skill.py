#!/usr/bin/env python3
"""Python runner and input validator for ceo-succession-keyperson-backup."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "492",
  "slug": "ceo-succession-keyperson-backup",
  "title": "Kế hoạch kế nhiệm và giảm phụ thuộc vào nhân sự chủ chốt (Key-Person Risk)",
  "description": "Xây dựng bản đồ rủi ro nhân sự chủ chốt (Key-Person Risk), hệ thống hóa tri thức ngầm và thiết kế lộ trình kế nhiệm 9-Box Grid cho các vị trí trọng yếu (kể cả vị trí CEO) để doanh nghiệp vận hành liên tục không bị tê liệt khi có người nghỉ đột ngột.",
  "category": "Chiến lược CEO, Quản trị & Khởi nghiệp",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Danh sách vị trí trọng yếu (Critical Roles)",
      "detail": "Các vị trí nếu trống > 2 tuần sẽ làm gián đoạn doanh thu, sản xuất hoặc pháp lý."
    },
    {
      "field": "Hồ sơ năng lực & Đánh giá hiệu suất",
      "detail": "Kết quả KPI/OKR 12 tháng qua và đánh giá tiềm năng phát triển của đội ngũ quản lý kế cận."
    },
    {
      "field": "Hiện trạng tài liệu hóa quy trình (SOP)",
      "detail": "Những quy trình, mật khẩu hệ thống, mối quan hệ khách hàng nào đang chỉ nằm trong đầu 1 cá nhân."
    },
    {
      "field": "Kế hoạch phát triển công ty 3 năm",
      "detail": "Các vị trí lãnh đạo mới cần bổ sung khi quy mô tăng gấp 2-3 lần."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm toán Rủi ro nhân sự chủ chốt (Key-Person Risk Audit)",
      "actions": [
        "Đánh giá từng vị trí trọng yếu theo 2 tiêu chí: Mức độ tác động nếu họ nghỉ ngày mai (1-5) và Thời gian tìm/đào tạo người thay thế (1-5).",
        "Xác định danh sách Top 5-10 vị trí rủi ro cao nhất (Bus Factor = 1) cần xử lý ngay."
      ]
    },
    {
      "stepTitle": "Giải tỏa tri thức độc quyền và Thiết lập nguyên tắc '2 người biết'",
      "actions": [
        "Yêu cầu tài liệu hóa toàn bộ SOP, danh bạ khách hàng/nhà cung cấp lên CRM/hệ thống chung, và bàn giao quyền quản trị tài khoản gốc (Admin/Root) về công ty.",
        "Áp dụng cơ chế cặp đôi/chéo vai (Cross-training & Shadowing) để mọi quy trình sống còn đều có ít nhất 2 người thực hiện được."
      ]
    },
    {
      "stepTitle": "Đánh giá đội ngũ kế cận bằng Ma trận 9-Box Grid",
      "actions": [
        "Phân loại quản lý cấp trung và nhân sự tiềm năng theo 2 trục: Hiệu suất hiện tại (Thấp/Trung bình/Cao) và Tiềm năng lãnh đạo (Thấp/Trung bình/Cao).",
        "Gắn tên ứng viên kế nhiệm cho từng vị trí trọng yếu theo 3 mức sẵn sàng: Sẵn sàng ngay (Ready Now), Sẵn sàng trong 6-12 tháng, Sẵn sàng trong 12-24 tháng (hoặc Cần tuyển ngoài)."
      ]
    },
    {
      "stepTitle": "Xây dựng Lộ trình phát triển cá nhân (IDP) và Phương án dự phòng khẩn cấp",
      "actions": [
        "Thiết kế kế hoạch kèm cặp, giao dự án thử thách (Stretch Assignments) và luân chuyển công việc cho các ứng viên kế nhiệm.",
        "Lập sẵn 'Phong bì khẩn cấp' (Emergency Succession Plan) cho vị trí CEO và các C-level: ai tạm quyền điều hành trong 48 giờ đầu nếu xảy ra sự cố bất khả kháng."
      ]
    },
    {
      "stepTitle": "Thiết kế cơ chế giữ chân nhân tài và Rà soát định kỳ 6 tháng",
      "actions": [
        "Kết hợp lộ trình kế nhiệm với chính sách giữ chân dài hạn (ESOP, thưởng gắn kết, lộ trình thăng tiến minh bạch) cho nhóm nhân sự HiPo (High Potential).",
        "Cập nhật bản đồ kế nhiệm 6 tháng/lần trong kỳ họp lãnh đạo."
      ]
    }
  ],
  "rules": [
    "Chỉ số Bus Factor >= 2: Không một quy trình tạo doanh thu hoặc vận hành cốt lõi nào chỉ do duy nhất 1 người biết cách thực hiện.",
    "Quy tắc 70-20-10 trong đào tạo kế nhiệm: 70% học qua việc làm thực tế/dự án khó, 20% qua coaching từ sếp/mentor, 10% qua khóa học chính quy.",
    "Tỷ lệ sẵn sàng kế nhiệm (Succession Bench Strength) = Số vị trí trọng yếu đã có ít nhất 01 người kế nhiệm sẵn sàng trong <= 12 tháng / Tổng số vị trí trọng yếu."
  ],
  "pitfalls": [
    "Nhân sự chủ chốt cố tình giữ bí quyết nghề nghiệp làm 'con tin' để đòi tăng lương nhưng CEO ngại đụng chạm vì sợ họ nghỉ.",
    "Nhầm lẫn giữa người làm chuyên môn giỏi nhất (Top Performer) với người có khả năng làm quản lý/lãnh đạo kế nhiệm.",
    "Chỉ lập kế hoạch kế nhiệm trên giấy lúc rảnh rỗi mà không giao việc thật, thử quyền thật cho người kế cận."
  ],
  "checklist": [
    "Bản đồ Rủi ro nhân sự chủ chốt (Key-Person Risk Heatmap) và chỉ số Bus Factor.",
    "Ma trận 9-Box Grid và Sơ đồ ứng viên kế nhiệm cho các vị trí trọng yếu.",
    "Phương án kế nhiệm khẩn cấp (Emergency Succession Plan) cho vị trí CEO & C-level.",
    "Kế hoạch tài liệu hóa SOP, chuyển giao dữ liệu CRM/Hệ thống và lộ trình IDP 12 tháng."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
