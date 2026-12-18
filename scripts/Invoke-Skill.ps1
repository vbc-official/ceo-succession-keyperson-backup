<#
.SYNOPSIS
PowerShell runner for standalone skill repository ceo-succession-keyperson-backup.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ceo-succession-keyperson-backup'
)

$ErrorActionPreference = 'Stop'
$SkillId = '492'
$SkillSlug = 'ceo-succession-keyperson-backup'
$RepoUrl = 'https://github.com/vbc-official/ceo-succession-keyperson-backup.git'

$RequiredInputs = @(
    @{ Field = 'Danh sách vị trí trọng yếu (Critical Roles)'; Detail = 'Các vị trí nếu trống > 2 tuần sẽ làm gián đoạn doanh thu, sản xuất hoặc pháp lý.' },
    @{ Field = 'Hồ sơ năng lực & Đánh giá hiệu suất'; Detail = 'Kết quả KPI/OKR 12 tháng qua và đánh giá tiềm năng phát triển của đội ngũ quản lý kế cận.' },
    @{ Field = 'Hiện trạng tài liệu hóa quy trình (SOP)'; Detail = 'Những quy trình, mật khẩu hệ thống, mối quan hệ khách hàng nào đang chỉ nằm trong đầu 1 cá nhân.' },
    @{ Field = 'Kế hoạch phát triển công ty 3 năm'; Detail = 'Các vị trí lãnh đạo mới cần bổ sung khi quy mô tăng gấp 2-3 lần.' }
)
$Checklist = @(
    'Bản đồ Rủi ro nhân sự chủ chốt (Key-Person Risk Heatmap) và chỉ số Bus Factor.',
    'Ma trận 9-Box Grid và Sơ đồ ứng viên kế nhiệm cho các vị trí trọng yếu.',
    'Phương án kế nhiệm khẩn cấp (Emergency Succession Plan) cho vị trí CEO & C-level.',
    'Kế hoạch tài liệu hóa SOP, chuyển giao dữ liệu CRM/Hệ thống và lộ trình IDP 12 tháng.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Kế hoạch kế nhiệm và giảm phụ thuộc vào nhân sự chủ chốt (Key-Person Risk)'
            Category = 'Chiến lược CEO, Quản trị & Khởi nghiệp'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
