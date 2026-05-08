# TDTU Survey Auto-Bot

Extension Chrome tự động đánh giá khảo sát giảng viên TDTU — quét tất cả môn chưa đánh giá, đặt mức 1–6 cho từng câu (hoặc đặt cùng mức cho tất cả), rồi submit lần lượt.

> Mục đích: tiết kiệm thời gian cuối kỳ khi phải đánh giá hàng chục môn với cấu trúc 16 câu lặp lại. Anh/chị vẫn nên đọc kỹ câu hỏi và chấm trung thực với những giảng viên anh/chị đánh giá cao.

## Tính năng

- **Quét** danh sách các môn còn `Chưa đánh giá` từ trang khảo sát TDTU.
- **Đặt tất cả** một mức (1–6) cho cả 16 câu — đánh giá hàng loạt nhanh.
- **Tùy chỉnh từng hạng mục** cho từng môn — chấm điểm chi tiết theo từng câu.
- **Mở rộng câu hỏi** — click chevron để xem nội dung từng câu (VIE/ENG).
- **Bilingual UI** — Tiếng Việt / English.
- **Theme** — Dark / Light.
- **Live state** — Popup hiển thị ĐANG ĐÁNH GIÁ (loading) khi bot chạy, HOÀN TẤT khi xong.

## Cài đặt

### Từ source

1. Clone repo hoặc tải ZIP và giải nén:
   ```bash
   git clone https://github.com/Terrykozte/tdtu-survey-bot.git
   ```
2. Mở Chrome → vào `chrome://extensions`.
3. Bật **Developer mode** (góc trên bên phải).
4. Click **Load unpacked** → chọn thư mục `tdtu-survey-bot`.

### Từ Chrome Web Store

*(Đang chờ duyệt — sẽ cập nhật link sau)*

## Cách dùng

1. Đăng nhập trang khảo sát: <https://teaching-quality-survey.tdtu.edu.vn>
2. Mở danh sách môn cần đánh giá.
3. Click icon extension (góc trên Chrome).
4. **QUÉT DỮ LIỆU** → bot đọc danh sách môn `Chưa đánh giá`.
5. Chọn cách đánh giá:
   - **Đánh giá hàng loạt**: chọn mức 1–6 ở dưới cùng → click **ĐÁNH GIÁ** (tất cả môn cùng mức).
   - **Đánh giá riêng từng môn**: click vào card môn → chỉnh `Đặt tất cả` hoặc `Tùy chỉnh từng hạng mục` → **LƯU** (lưu tạm) hoặc **ĐÁNH GIÁ MÔN NÀY** (gửi luôn).
6. Bot tự động click qua từng môn, fill form, submit.
7. Khi xong, mở lại popup → hiện **HOÀN TẤT** → click để reset.

## Flow trạng thái

```
[Mở popup]
  │
  ├─ chưa quét ──────► LIST-EMPTY (200px)
  │                     [QUÉT DỮ LIỆU]
  │
  ├─ đã quét, có môn ► LIST-READY (380px)
  │                     [danh sách card] + [Đánh giá toàn bộ 1-6] + [QUÉT][ĐÁNH GIÁ]
  │
  ├─ click card ─────► DETAIL-MINI (270px)
  │                     [Đặt tất cả 1-6] + [Tùy chỉnh từng hạng mục ⌄]
  │                     [LƯU] [ĐÁNH GIÁ MÔN NÀY]
  │
  ├─ click tùy chỉnh ► DETAIL-EXPANDED (560px)
  │                     [Đặt tất cả] + [↑ ẩn] + [16 câu] + [LƯU][ĐÁNH GIÁ]
  │                     mỗi câu có nút ⌄ → xổ ra text VIE/ENG
  │
  ├─ click cài đặt ──► SETTINGS (380px)
  │                     [Về ứng dụng] + [Theme] + [Language]
  │
  ├─ bấm đánh giá ───► RUNNING (280px)
  │                     [spinner] + "Bot đang xử lý ở tab khảo sát…"
  │                     [DỪNG TIẾN TRÌNH]
  │
  └─ bot xong ───────► COMPLETED (280px)
                        [✓] + "Đã đánh giá X/Y môn"
                        [HOÀN TẤT]
                        click HOÀN TẤT → reset → LIST-EMPTY
```

## Cấu trúc code

```
tdtu-survey-bot/
├── manifest.json   # Chrome extension manifest v3
├── popup.html      # UI shell + CSS
├── popup.js        # State machine, render, i18n
├── content.js      # Inject vào trang TDTU, scan + fill + submit
├── README.md
├── LICENSE
└── .gitignore
```

### Storage keys

| Key | Mục đích |
|---|---|
| `theme` | `dark` / `light` |
| `lang` | `vi` / `en` |
| `is_running` | bot đang chạy |
| `is_completed` | bot vừa hoàn tất, đợi user xác nhận |
| `completed_count` / `total_count` | hiển thị X/Y môn đã đánh giá |
| `survey_queue` | hàng đợi môn cần xử lý |
| `current_ratings` | mảng 16 mức (1–6) cho môn hiện tại |

## Cấu trúc khảo sát (16 câu / 5 mục)

- I. Năng lực giảng viên — 3 câu
- II. Thái độ và sự nhiệt tình — 3 câu
- III. Cách tổ chức và hiệu quả giảng dạy — 4 câu
- IV. Mở rộng, gắn kết nội dung — 5 câu
- VI. Mức độ hài lòng chung — 1 câu

> Lưu ý: Nếu trang khảo sát TDTU thay đổi cấu trúc, cập nhật `SURVEY_DATA` trong [`popup.js`](popup.js) và `FALLBACK_QUESTIONS` trong [`content.js`](content.js).

## Roadmap

- [ ] Lưu lịch sử đánh giá vào storage để xem lại
- [ ] Export ratings ra JSON/CSV
- [ ] Phím tắt cho rate (1–6 phím số)
- [ ] Publish lên Chrome Web Store

## Đóng góp

PR và issue welcome. Chú ý: dự án chỉ phục vụ mục đích cá nhân, không khuyến khích lạm dụng để spam khảo sát.

## License

MIT — xem [LICENSE](LICENSE).
