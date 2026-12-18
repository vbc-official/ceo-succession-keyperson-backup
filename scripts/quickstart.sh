#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="492"
SKILL_SLUG="ceo-succession-keyperson-backup"
REPO_URL="https://github.com/vbc-official/ceo-succession-keyperson-backup.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Danh sách vị trí trọng yếu (Critical Roles)" "Các vị trí nếu trống > 2 tuần sẽ làm gián đoạn doanh thu, sản xuất hoặc pháp lý."
  printf '  - %s: %s\n' "Hồ sơ năng lực & Đánh giá hiệu suất" "Kết quả KPI/OKR 12 tháng qua và đánh giá tiềm năng phát triển của đội ngũ quản lý kế cận."
  printf '  - %s: %s\n' "Hiện trạng tài liệu hóa quy trình (SOP)" "Những quy trình, mật khẩu hệ thống, mối quan hệ khách hàng nào đang chỉ nằm trong đầu 1 cá nhân."
  printf '  - %s: %s\n' "Kế hoạch phát triển công ty 3 năm" "Các vị trí lãnh đạo mới cần bổ sung khi quy mô tăng gấp 2-3 lần."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bản đồ Rủi ro nhân sự chủ chốt (Key-Person Risk Heatmap) và chỉ số Bus Factor."
  printf '%s\n' "2. [ ] Ma trận 9-Box Grid và Sơ đồ ứng viên kế nhiệm cho các vị trí trọng yếu."
  printf '%s\n' "3. [ ] Phương án kế nhiệm khẩn cấp (Emergency Succession Plan) cho vị trí CEO & C-level."
  printf '%s\n' "4. [ ] Kế hoạch tài liệu hóa SOP, chuyển giao dữ liệu CRM/Hệ thống và lộ trình IDP 12 tháng."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
