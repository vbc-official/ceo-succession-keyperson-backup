import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
