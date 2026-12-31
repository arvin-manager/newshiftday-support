const REPO_URL = "https://github.com/arvin-manager/newshiftday-support";
const ISSUES_URL = REPO_URL + "/issues";

const HOME_PATHS = {
  "zh-TW": "./",
  "zh-HK": "zh-hk.html",
  "ja": "ja.html",
  "ko": "ko.html",
  "en": "en.html"
};

const CALC_PATHS = {
  "zh-TW": "overtime-calculator-tw.html",
  "zh-HK": "overtime-calculator-hk.html",
  "ja": "overtime-calculator-ja.html",
  "ko": "overtime-calculator-ko.html",
  "en": "overtime-calculator-en.html"
};

const data = {
  "zh-TW": {
    name: "打卡算薪",
    home: "功能介紹",
    calc: "加班費計算機",
    help: "使用支援",
    privacy: "隱私權政策",
    helpTitle: "使用幫助與常見問題",
    steps: [
      ["快速開始與工作模式", "首次開啟依引導設定工作地區（台灣／香港／日本／韓國）、排班模式（固定班／輪班／彈性）、計薪方式與發薪週期即可開始使用。選擇「固定班」後，系統會自動依您設定的每週工作日帶出班次與當日進度。"],
      ["上班下班打卡、計薪單位與修改下班時間", "前往「打卡」頁即可記錄上班、休息與下班打卡，並保留實際打卡時間。下班打卡時可選擇以「標準班次時長」、「實際打卡時長」或「自訂時數」計薪；您也可在工作設定中調整計薪單位（實際分鐘／15 分／30 分／1 小時），下班後亦支援「更新下班打卡」隨時修正。"],
      ["月曆多選、批次排班與循環輪班", "進入「月曆」可左右滑動切換月份；長按日期或點選「批次排班」即可多選日期並套用預設班次或循環輪班（例如做二休二、早晚休），同時顯示四地法定節假日，也可將班表匯出為 .ics 檔案匯入系統行事曆。"],
      ["薪資明細、單班覆寫與免責說明", "點開任一班次即可查看正常工時、加班倍率、津貼與扣款的完整算式；若與公司實際計法不同，可直接編輯覆寫該班薪資。所有試算僅供個人核對參考，不構成法律或稅務建議，實際金額請以雇主薪資單與當地法規為準。"],
      ["小工具、彈性提醒、金額隱私與照片備註", "支援 iOS 桌面小工具與即時動態顯示當日班次進度；可在首頁與薪資卡片一鍵切換金額隱私遮罩。於「設定 → 提醒」可自訂每週工作日、每天或每月特定日提醒與節假日自動跳過；附加的備註照片僅儲存在您的本機裝置內。"],
      ["匯出報表與 JSON 本機備份", "支援將工時、薪資明細與收支匯出為 PDF 或 Excel；更換裝置或移除 App 前，請務必到「設定 → 資料備份與還原」匯出 JSON 備份檔案並妥善保存。"]
    ],
    contact: "前往 GitHub 回報問題",
    contactNote: "GitHub 議題頁為公開空間，請勿張貼薪資單原圖、個人身分資訊或其他隱私內容。",
    policy: "隱私權政策",
    date: "生效日期：2026 年 12 月 14 日",
    badge: "打卡算薪採本機優先設計：不設帳號登入、不內建廣告、不進行跨 App 追蹤，您的工時、薪資與收支資料僅保存在您的裝置上。",
    sections: [
      ["營運者與適用範圍", "打卡算薪（PunchPay）由獨立開發者 arvin-manager 發布。本政策適用於打卡算薪 iOS 應用程式與本官方支援網站。"],
      ["完全儲存在本機裝置的資料", "您的工作設定、班表、工時打卡紀錄、薪資費率與入帳紀錄、個人收支明細、提醒設定及備註附加照片，均僅儲存在您本機的裝置儲存空間（包含系統使用者偏好設定、App Group 小工具資料與 App 沙盒目錄），不會上傳至我們的伺服器。"],
      ["系統權限使用說明", "相簿權限僅在您主動為工時備註選擇照片時請求，所選照片僅複製保存於本機 App 空間；通知權限僅在您主動開啟本地打卡或記工時提醒時請求，所有提醒均於裝置本地排程，不經過遠端推播伺服器。"],
      ["公開節假日資料同步", "為提供台灣、香港、日本、韓國最新法定節假日與補假資訊，App 可能透過 HTTPS 唯讀讀取公開節假日快取服務（Google Cloud Firestore 公開文件，依據 Nager.Date／Calendarific 整理）。請求僅包含您選擇的地區代碼與年份，絕不傳送任何班表、工時、薪資或個人識別資料。網路服務提供者可能依常規接收連線 IP 與基本網路中繼資料。"],
      ["匯出、分享與本機備份", "當您主動使用 PDF、Excel、.ics 行事曆匯出或 JSON 備份與分享功能時，檔案於本機產生並由您自行決定儲存或分享對象；檔案離開本 App 後，將受接收方及所選應用程式各自的隱私政策規範。"],
      ["分析與廣告", "本 App 不整合任何第三方廣告 SDK、分析追蹤 SDK 或跨 App 追蹤機制（NSPrivacyTracking = false），亦不收集或販售個人資料。"],
      ["資料保存與刪除", "本機資料會保留至您手動刪除、覆蓋還原或解除安裝 App 為止（裝置系統備份另依您的 Apple iCloud／本機備份設定）。"],
      ["本支援網站", "本網站託管於 GitHub Pages，不使用廣告腳本、分析追蹤腳本或追蹤 Cookie；線上計算機完全於您的瀏覽器本地運作。GitHub 可能依其隱私聲明保留伺服器存取日誌與您於公開議題提交的內容。"],
      ["兒童隱私與政策更新", "本 App 為個人工時與薪資紀錄工具，並非針對兒童設計，我們不會刻意收集兒童資料。若未來功能調整導致資料處理方式變更，我們會更新本頁內容與生效日期。"]
    ]
  },
  "zh-HK": {
    name: "打卡計糧",
    home: "功能介紹",
    calc: "OT 計糧計算機",
    help: "使用支援",
    privacy: "私隱政策",
    helpTitle: "使用幫助及常見問題",
    steps: [
      ["快速開始及工作模式", "首次開啟跟隨引導設定工作地區、排更模式（固定更／輪更／彈性）、計薪方式及糧期即可開始使用。選擇「固定更」後，系統會自動按你設定嘅工作日帶出當更時段與進度。"],
      ["打卡、計薪單位及修改收工時間", "前往「打卡」頁即可開工、休息及收工打卡，同時保留實際打卡時間。收工時可揀按標準更次、實際打卡或自訂時數計薪，亦可設定 1 分／15 分／30 分／1 小時工時單位，收工後隨時可更新收工時間。"],
      ["日曆多選、批次排更與循環輪更", "進入「日曆」可左右滑動切換月份；長按日期或按「批次排更」可多選日期套用預設更次或循環輪更表，內置四地公眾及法定假期，亦支援匯出 .ics 行事曆檔案。"],
      ["薪金明細、單更覆寫及免責聲明", "點開任一更次即可睇清正常工時、OT 倍率、津貼及扣款嘅算式；如公司計法不同可直接修改該更薪金。試算僅供個人參考，不構成法律或稅務建議，實際金額請以僱主糧單為準。"],
      ["小工具、靈活提醒、金額私隱及相片備註", "支援 iOS 桌面小工具與即時動態，首頁及薪金頁可一鍵隱藏金額。喺「設定 → 提醒」可自訂每週工作日、每日或每月指定日期及假期跳過；相片備註只儲存在你嘅裝置本機。"],
      ["匯出報表及資料備份", "支援匯出 PDF 或 Excel 報表；更換手機或移除 App 前，請先到「設定 → 資料備份及還原」匯出 JSON 備份。"]
    ],
    contact: "前往 GitHub 回報問題",
    contactNote: "GitHub 議題頁屬公開空間，請勿張貼糧單原圖、個人身分資料或其他私隱內容。",
    policy: "私隱政策",
    date: "生效日期：2026 年 12 月 14 日",
    badge: "打卡計糧採本機優先設計：無須帳號登入、無廣告、無跨 App 追蹤，你的工時、薪金及收支資料只儲存在你的裝置內。",
    sections: [
      ["營運者及適用範圍", "打卡計糧（PunchPay）由獨立開發者 arvin-manager 發布。本政策適用於打卡計糧 iOS 應用程式及本官方支援網站。"],
      ["本機裝置儲存的資料", "你的工作設定、更表、工時打卡紀錄、薪金費率及收糧紀錄、個人收支明細、提醒設定及備註相片，全部只儲存在你的本機裝置上，不會上傳至我們的伺服器。"],
      ["系統權限用途", "相簿權限只會於你主動附加備註相片時請求，相片只保存於本機 App 空間；通知權限只會於你主動開啟本地提醒時請求，所有提醒均於本機排程，不經遠端推播伺服器。"],
      ["公開假期資料更新", "為提供香港、台灣、日本及韓國最新的公眾假期及法定假日，App 會透過 HTTPS 唯讀讀取公開假期快取服務（Google Cloud Firestore 公開文件）。請求只包含所選地區代碼及年份，絕不傳送個人更表、工時或薪金資料。"],
      ["匯出、分享及備份", "使用 PDF、Excel、.ics 匯出或 JSON 備份及分享時，檔案於本機建立並由你自行決定儲存或分享對象；分享後的檔案受你所選 App 的私隱政策約束。"],
      ["分析及廣告", "本 App 不包含任何第三方廣告 SDK、分析追蹤 SDK 或跨 App 追蹤（NSPrivacyTracking = false），亦不收集或出售個人資料。"],
      ["保存及刪除", "本機資料保留至你手動刪除、覆蓋還原或移除 App 為止（裝置系統備份另按你的 iCloud／裝置設定處理）。"],
      ["支援網站", "本網站由 GitHub Pages 託管，不含廣告、分析腳本或追蹤 Cookie；線上計算機完全喺瀏覽器本機運算。GitHub 按其私隱聲明處理伺服器存取紀錄及公開議題內容。"],
      ["兒童私隱及政策更新", "本 App 屬個人工時及薪金紀錄工具，並非為兒童設計。如日後功能改動影響資料處理方式，本頁內容及生效日期會同步更新。"]
    ]
  },
  "ja": {
    name: "バイト打刻",
    home: "アプリ紹介",
    calc: "残業代計算機",
    help: "サポート",
    privacy: "プライバシーポリシー",
    helpTitle: "使い方・よくある質問",
    steps: [
      ["はじめに・勤務パターン設定", "初回設定で勤務地域、勤務パターン（固定・シフト・フレックス）、給与体系と締め日を設定するとすぐ始められます。「固定シフト」では平日の勤務予定が自動で表示されます。"],
      ["打刻・計上単位・退勤時刻の修正", "「打刻」画面で出勤・休憩・退勤を記録でき、実際の打刻時刻もそのまま保持します。退勤時に標準シフト・実打刻・手動調整から計上時間を選べ、1分／15分／30分／60分の丸め単位設定や退勤後の時刻更新にも対応しています。"],
      ["カレンダー一括登録・ローテーション", "カレンダーは左右スワイプで月を切り替えられます。複数日選択・定番シフト一括登録や循環シフト登録に対応し、祝日表示や .ics カレンダー書き出しも行えます。"],
      ["給与明細・単発金額の上書き・免責事項", "各勤務の詳細画面では基本給・残業・深夜割増・手当・控除の計算式を確認でき、必要に応じて金額を直接上書きできます。試算は参考値であり法的・税務上の助言ではありません。実際の支給額は給与明細をご確認ください。"],
      ["ウィジェット・柔軟なリマインダー・金額非表示", "ホーム画面ウィジェットとライブアクティビティで当日シフトを確認可能。金額のワンタップ非表示、祝日スキップ付きリマインダー、端末内完結の写真メモを備えています。"],
      ["書き出しとバックアップ", "勤務記録・給与明細・収支を PDF または Excel で書き出せます。機種変更やアプリ削除の前に「設定 → データのバックアップと復元」から JSON 控えを保存してください。"]
    ],
    contact: "GitHub で問題を報告",
    contactNote: "GitHub の Issue は公開されます。給与明細の原本、個人情報、パスワードなどは投稿しないでください。",
    policy: "プライバシーポリシー",
    date: "施行日：2026年12月14日",
    badge: "バイト打刻はオフライン優先設計です。アカウント登録・広告・トラッキングはなく、勤務・給与・収支データはすべて端末内にのみ保存されます。",
    sections: [
      ["運営者と適用範囲", "バイト打刻（PunchPay）は独立開発者 arvin-manager が提供します。本ポリシーはバイト打刻 iOS アプリおよび本公式サイトに適用されます。"],
      ["端末内に保存されるデータ", "仕事設定、シフト、打刻・勤務記録、給与設定、受取記録、収支、リマインダー設定、メモに添付した写真はすべて端末内（UserDefaults、App Group およびアプリ専用ストレージ）にのみ保存され、当社サーバーには送信されません。"],
      ["端末権限の利用目的", "写真ライブラリはメモへの写真添付操作時のみ使用します。通知権限はリマインダーを有効にした場合のみ使用し、すべて端末内ローカル通知として処理されます。"],
      ["祝日データの取得", "日本・台湾・香港・韓国の祝日情報を最新に保つため、HTTPS 経由で公開祝日キャッシュ（Google Cloud Firestore 公開ドキュメント）を読み取ります。送信するのは選択した地域コードと年のみで、勤務・給与・個人識別情報は一切送信しません。"],
      ["書き出し・共有・バックアップ", "PDF・Excel・.ics 書き出しおよび JSON バックアップは端末内で生成され、保存先や共有先はユーザーご自身の操作で決まります。共有先での取り扱いは各サービス・アプリのポリシーに従います。"],
      ["解析・広告について", "本アプリは第三者の広告 SDK、解析 SDK、アプリ間トラッキング（NSPrivacyTracking = false）を一切含まず、個人データの収集・販売を行いません。"],
      ["保持と削除", "データはユーザーが削除・上書き復元・アプリ削除を行うまで端末内に保持されます（OS の端末バックアップは Apple の設定に従います）。"],
      ["本サイトについて", "本サイトは GitHub Pages でホストされており、広告・解析スクリプトやトラッキング Cookie は使用していません。残業代計算機もすべてブラウザ内で完結します。"],
      ["子ども・ポリシーの変更", "本アプリは個人の勤怠管理ツールであり、子どもを対象としていません。機能変更に伴い本ポリシーを改訂した場合は施行日を更新します。"]
    ]
  },
  "ko": {
    name: "출퇴근 급여",
    home: "앱 소개",
    calc: "수당·주휴수당 계산기",
    help: "지원",
    privacy: "개인정보 처리방침",
    helpTitle: "사용 도움말 및 자주 묻는 질문",
    steps: [
      ["처음 시작하기 및 근무 형태", "첫 실행 안내에서 근무 지역, 근무 형태(고정·교대·유연), 급여 방식과 정산 주기를 설정하면 바로 시작할 수 있어요. '고정근무'를 선택하면 설정한 근무 요일에 맞춰 일정이 자동 표시돼요."],
      ["출퇴근 기록, 시간 단위 및 퇴근 시각 수정", "'출퇴근' 탭에서 출근·휴게·퇴근을 기록하고 실제 출퇴근 시각을 그대로 보존해요. 퇴근 시 표준 근무·실제 기록·직접 입력 중 선택할 수 있으며 1분/15분/30분/1시간 단위 설정과 퇴근 후 시각 수정도 지원해요."],
      ["달력 다중 선택, 일괄 등록 및 순환 교대", "달력을 좌우로 밀어 월을 이동하고, 여러 날짜를 선택해 프리셋 일괄 적용이나 순환 교대 패턴을 배정할 수 있어요. 공휴일 표시와 .ics 캘린더 파일 내보내기도 가능해요."],
      ["급여 산출식, 직접 금액 수정 및 면책 안내", "근무 상세에서 기본급·연장·야간·휴일·수당·공제 계산식을 확인할 수 있고, 회사 규정과 다르면 해당 근무 급여를 직접 수정할 수 있어요. 예상 금액은 참고치이며 실제 지급액은 급여명세서를 확인해 주세요."],
      ["위젯, 유연한 리마인더, 금액 가리기 및 사진 메모", "홈 화면 위젯과 실시간 현황으로 오늘 근무를 확인하고 버튼 하나로 금액을 숨길 수 있어요. 요일별·매일·매월 리마인더와 공휴일 건너뛰기를 지원하며 첨부 사진은 기기 안에만 저장돼요."],
      ["내보내기 및 백업", "근무·급여 명세·수입·지출을 PDF나 Excel로 내보낼 수 있어요. 기기 변경이나 앱 삭제 전에는 '설정 → 데이터 백업 및 복원'에서 JSON 백업을 저장해 두세요."]
    ],
    contact: "GitHub에서 문의하기",
    contactNote: "GitHub 이슈는 공개 공간이에요. 급여명세서 원본, 개인 식별 정보, 비밀번호 등은 올리지 마세요.",
    policy: "개인정보 처리방침",
    date: "시행일: 2026년 12월 14일",
    badge: "출퇴근 급여는 오프라인 우선 앱이에요. 회원가입, 광고, 추적이 없으며 모든 근무·급여·수입·지출 기록은 사용자 기기 안에만 저장돼요.",
    sections: [
      ["운영자 및 적용 범위", "출퇴근 급여(PunchPay)는 독립 개발자 arvin-manager가 배포해요. 본 방침은 출퇴근 급여 iOS 앱과 이 공식 지원 웹사이트에 적용돼요."],
      ["기기에만 저장되는 데이터", "근무지 설정, 근무 일정 및 출퇴근 기록, 급여 조건과 입금 내역, 수입·지출 기록, 알림 설정 및 메모 첨부 사진은 모두 사용자 기기 내부에만 저장되며 개발자 서버로 전송되지 않아요."],
      ["권한 사용 목적", "사진 보관함 권한은 메모에 사진을 첨부할 때만 요청하며 선택한 사진은 기기 내부에만 저장돼요. 알림 권한은 리마인더를 켰을 때만 요청하며 모든 알림은 기기 내부 로컬 알림으로 동작해요."],
      ["공휴일 데이터 동기화", "한국·대만·홍콩·일본의 최신 공휴일을 표시하기 위해 HTTPS로 공개 공휴일 캐시(Google Cloud Firestore 공개 문서)를 읽기 전용으로 조회해요. 선택한 지역 코드와 연도만 전달하며 근무·급여·개인정보는 전송하지 않아요."],
      ["내보내기·공유·백업", "PDF·Excel·.ics 내보내기와 JSON 백업 파일은 기기에서 생성되며 사용자가 직접 저장·공유 대상을 선택해요. 공유된 파일에는 선택한 앱과 수신자의 정책이 적용돼요."],
      ["분석 및 광고", "제3자 광고 SDK, 분석 SDK, 앱 간 추적(NSPrivacyTracking = false)을 포함하지 않으며 개인정보를 수집하거나 판매하지 않아요."],
      ["보관 및 삭제", "기록은 사용자가 직접 삭제하거나 덮어쓰기 복원 또는 앱을 삭제할 때까지 기기에 보관돼요(기기 백업은 Apple iOS 설정을 따릅니다)."],
      ["지원 웹사이트", "이 웹사이트는 GitHub Pages에서 호스팅되며 광고·분석 스크립트나 추적 쿠키를 사용하지 않아요. 온라인 수당 계산기도 브라우저 내부에서만 동작해요."],
      ["아동 및 방침 변경", "본 앱은 개인 근무 기록 도구이며 아동용으로 설계되지 않았어요. 기능 변경으로 처리 방식이 바뀌면 본 페이지와 시행일을 갱신해요."]
    ]
  },
  "en": {
    name: "PunchPay",
    home: "Overview",
    calc: "Overtime Calculator",
    help: "Support",
    privacy: "Privacy",
    helpTitle: "Help & FAQ",
    steps: [
      ["Getting started & schedule modes", "Choose your work region (TW/HK/JP/KR), schedule mode (fixed, shift or flexible), pay type and pay period during onboarding. Fixed schedules automatically populate upcoming workdays and show your live shift progress."],
      ["Clocking out, rounding units & updating punch-out", "Use the Clock tab to record start, break and finish times while preserving your actual punch timestamps. Confirm payable hours using standard shift length, actual punch span or a custom value, choose 1/15/30/60-minute payroll units, and update your clock-out time anytime."],
      ["Calendar multi-select, batch scheduling & cyclic rotations", "Swipe left or right in Calendar to change months. Long-press any day or tap Batch Schedule to apply shift presets or repeating cyclic rotations, view regional public holidays, and export schedules to .ics files."],
      ["Pay formula breakdown, direct override & disclaimer", "Open any shift to inspect the exact calculation for regular hours, overtime tiers, allowances and deductions — or directly override the shift pay if needed. Estimates are for personal reference only and do not constitute legal or tax advice; always verify against your official payslip."],
      ["Widgets, flexible reminders, privacy mode & photo notes", "Track today's shift with Home Screen Widgets and Live Activities, and toggle one-tap amount privacy masking on Home and Pay cards. Customize weekday, daily or monthly reminders with automatic holiday skip in Settings → Reminders; note photos stay strictly on-device."],
      ["Exporting & JSON backup", "Export hours, pay breakdowns or ledger records as PDF or Excel. Before switching devices or uninstalling the app, export a JSON backup in Settings → Backup & Restore."]
    ],
    contact: "Report an issue on GitHub",
    contactNote: "GitHub Issues are public. Do not post payslips, personal identifiers or private financial records.",
    policy: "Privacy Policy",
    date: "Effective date: December 14, 2026",
    badge: "PunchPay is offline-first: no account sign-in, no ads and no cross-app tracking. Your work hours, pay and spending records stay on your device.",
    sections: [
      ["Operator and scope", "PunchPay is published by independent developer arvin-manager. This policy applies to the PunchPay iOS app and this official support website."],
      ["Data stored on your device", "Your job settings, schedules, clock punches, work hours, pay rates, payment records, personal expenses, reminder settings and note photos are stored locally on your device (UserDefaults, App Group widget storage and app sandbox storage) and are never uploaded to our servers."],
      ["Device permissions", "Photo Library access is requested only when you choose to attach a photo to a shift note, and copies remain on-device. Notification permission is requested only when you enable local reminders, which are scheduled entirely on your device."],
      ["Public holiday calendar updates", "To keep Taiwan, Hong Kong, Japan and South Korea public holiday calendars up to date, the app makes read-only HTTPS requests to a public holiday cache (public Cloud Firestore documents derived from Nager.Date/Calendarific). Only the selected region code and year are requested — never your shifts, pay or personal identifiers."],
      ["Export, sharing and backup", "PDF, Excel, .ics exports and JSON backups are generated locally at your request. Once you share or save a file elsewhere, it is governed by the policies of the apps or recipients you choose."],
      ["Analytics and advertising", "PunchPay contains no third-party ad SDKs, no analytics SDKs and no cross-app tracking (NSPrivacyTracking = false). We do not collect or sell personal data."],
      ["Retention and deletion", "Local records remain on your device until you delete them, overwrite them via restore, or uninstall the app (device backups follow your Apple iOS settings)."],
      ["This website", "Hosted on GitHub Pages with no ad scripts, analytics scripts or tracking cookies. Online overtime calculators run exclusively in your browser. GitHub may retain standard server logs under its own privacy statement."],
      ["Children and updates", "PunchPay is a personal work-recording utility not directed at children. If functionality changes in the future, this policy and its effective date will be updated here."]
    ]
  }
};

function resolveLang() {
  const params = new URLSearchParams(location.search);
  const supported = Object.keys(data);
  const query = params.get("lang");
  if (supported.includes(query)) return query;
  return "zh-TW";
}

function el(tag, text, parent, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  if (parent) parent.appendChild(node);
  return node;
}

(function init() {
  const page = document.body.dataset.page;
  if (page !== "help" && page !== "privacy") return;

  const lang = resolveLang();
  const d = data[lang];
  const params = new URLSearchParams(location.search);

  const select = document.querySelector("#language");
  if (select) {
    select.value = lang;
    select.onchange = (e) => {
      params.set("lang", e.target.value);
      location.search = params.toString();
    };
  }

  // Keep static pre-rendered zh-TW DOM untouched for instant paint & SEO parity
  if (lang === "zh-TW") return;

  document.documentElement.lang = lang;
  document.title = d.name + " · " + (page === "help" ? d.help : d.privacy);

  const brand = document.querySelector("#brand");
  if (brand) brand.textContent = d.name;
  const brandLink = document.querySelector("#brandLink");
  if (brandLink) brandLink.href = HOME_PATHS[lang];
  const footerBrand = document.querySelector("#footerBrand");
  if (footerBrand) footerBrand.textContent = "© 2026 arvin-manager · " + d.name;

  const homeLink = document.querySelector("#homeLink");
  if (homeLink) {
    homeLink.textContent = d.home;
    homeLink.href = HOME_PATHS[lang];
  }
  const calcLink = document.querySelector("#calcLink");
  if (calcLink) {
    calcLink.textContent = d.calc;
    calcLink.href = CALC_PATHS[lang];
  }
  const helpLink = document.querySelector("#helpLink");
  if (helpLink) {
    helpLink.textContent = d.help;
    helpLink.href = "support.html?lang=" + encodeURIComponent(lang);
  }
  const privacyLink = document.querySelector("#privacyLink");
  if (privacyLink) {
    privacyLink.textContent = d.privacy;
    privacyLink.href = "privacy.html?lang=" + encodeURIComponent(lang);
  }

  const main = document.querySelector("#content");
  if (!main) return;
  main.innerHTML = "";

  if (page === "help") {
    el("h1", d.helpTitle, main);
    const list = el("div", null, main, "card-list");
    for (const [title, body] of d.steps) {
      const card = el("section", null, list, "card");
      el("h2", title, card);
      el("p", body, card);
    }
  } else {
    el("h1", d.policy, main);
    el("p", d.date, main, "note");
    el("div", d.badge, main, "badge");
    const list = el("div", null, main, "card-list");
    for (const [title, body] of d.sections) {
      const card = el("section", null, list, "card");
      el("h2", title, card);
      el("p", body, card);
    }
    const providers = el("p", null, main, "providers");
    for (const [label, href] of [
      ["Google Privacy", "https://policies.google.com/privacy"],
      ["Apple Privacy", "https://www.apple.com/legal/privacy/"],
      ["GitHub Privacy", "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"]
    ]) {
      const a = el("a", label, providers);
      a.href = href;
      a.rel = "noopener noreferrer";
    }
  }

  const contact = el("section", null, main, "contact");
  el("h2", d.help, contact);
  el("p", d.contactNote, contact, "note");
  const btn = el("a", d.contact, contact, "button");
  btn.href = ISSUES_URL;
  btn.rel = "noopener noreferrer";
})();
