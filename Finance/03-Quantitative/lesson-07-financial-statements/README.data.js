// AUTO-GENERATED bởi tools/build-readme-data.go — KHÔNG sửa bằng tay.
// Source: Finance/03-Quantitative/lesson-07-financial-statements/README.md
// Chạy lại: go run tools/build-readme-data.go
window.README_MD = `# Lesson 07 — Đọc báo cáo tài chính doanh nghiệp (Financial Statements)

## Mục tiêu học tập

Sau bài này bạn sẽ:

- Hiểu **3 báo cáo tài chính cốt lõi**: cân đối kế toán, kết quả kinh doanh, lưu chuyển tiền tệ.
- Nắm phương trình kế toán: **Tài sản = Nợ phải trả + Vốn chủ sở hữu**.
- Đọc dòng chảy **doanh thu → chi phí → lợi nhuận** trong báo cáo KQKD.
- Tính các **tỷ số tài chính** quan trọng: biên lợi nhuận, ROE, hệ số nợ, khả năng thanh toán.
- Biết nhìn **sức khỏe doanh nghiệp** qua con số.

## Kiến thức tiền đề

- [Tầng 2 — Cổ phiếu & P/E](../../02-Investing/lesson-02-stock-valuation/): EPS, định giá.

---

## 1. Ba báo cáo tài chính

> 💡 **Trực giác / Hình dung.** Muốn biết một doanh nghiệp khỏe hay yếu, nhìn 3 "bức ảnh" bổ sung nhau:
> - **Cân đối kế toán (balance sheet)** = ảnh chụp **một thời điểm**: công ty **có gì** (tài sản) và **nợ ai** (nợ + vốn chủ).
> - **Kết quả kinh doanh (income statement)** = đoạn phim **một kỳ**: kiếm được bao nhiêu (doanh thu), tốn bao nhiêu (chi phí), còn lại bao nhiêu (lợi nhuận).
> - **Lưu chuyển tiền tệ (cash flow)** = tiền **thực sự** ra vào: vì "lợi nhuận trên giấy" khác "tiền trong két".

---

## 2. Cân đối kế toán — phương trình nền tảng

> 💡 **Trực giác.** Mọi thứ công ty **sở hữu** (tài sản) phải đến từ đâu đó: hoặc **vay** (nợ phải trả), hoặc **vốn của chủ** (vốn chủ sở hữu). Nên hai vế luôn cân bằng — đó là lý do gọi "cân đối".

> 📐 **Phương trình kế toán:**
>
> $$\\text{Tài sản} = \\text{Nợ phải trả} + \\text{Vốn chủ sở hữu}$$

**Walk-through bằng số thật (verify) — công ty có:**
- Tài sản: tiền 200, hàng tồn kho 300, nhà xưởng 500 → **tổng tài sản 1.000**.
- Nợ phải trả: vay ngân hàng 400, nợ nhà cung cấp 100 → **tổng nợ 500**.
- Vốn chủ sở hữu $= 1.000 - 500 = 500$ ✓.

→ Kiểm: $\\text{Tài sản } 1.000 = \\text{Nợ } 500 + \\text{Vốn chủ } 500$ ✓. Vốn chủ sở hữu = "phần thực sự thuộc về cổ đông" sau khi trừ hết nợ — chính là **book value** của công ty.

> ⚠ **Lỗi thường gặp.** Nghĩ "tài sản nhiều = công ty giàu". Nếu phần lớn tài sản đến từ **nợ** (vốn chủ nhỏ), công ty rủi ro cao — đòn bẩy lớn. Phải nhìn cả ba phần.

> 🔁 **Thực hành.** Công ty tài sản 800, nợ phải trả 600. Vốn chủ sở hữu?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: Phương trình kế toán: vốn chủ sở hữu = tài sản − nợ phải trả.
>
> Vốn chủ $= 800 - 600 = 200$. (Phần lớn tài sản từ nợ → đòn bẩy cao.)
> </details>

---

## 3. Kết quả kinh doanh — từ doanh thu tới lợi nhuận

> 💡 **Trực giác / Hình dung.** Như một cái phễu: doanh thu đổ vào miệng phễu, qua từng tầng chi phí "lọc bớt", cuối cùng nhỏ giọt ra **lợi nhuận ròng**. Mỗi tầng cho một loại "lợi nhuận" khác nhau.

**Dòng chảy (verify bằng số) — doanh thu 1.000:**

| Khoản | Số | Còn lại |
|---|---|---|
| Doanh thu | 1.000 | 1.000 |
| − Giá vốn hàng bán (COGS) | 600 | **Lợi nhuận gộp 400** |
| − Chi phí hoạt động (lương, marketing) | 200 | **Lợi nhuận hoạt động (EBIT) 200** |
| − Lãi vay | 40 | 160 |
| − Thuế (20%) | 32 | **Lợi nhuận ròng 128** |

→ Từ 1.000 doanh thu, sau mọi chi phí còn **128 lợi nhuận ròng**. Đây là con số chia cho số cổ phiếu ra **EPS** (Tầng 2 Lesson 02).

> ❓ **Câu hỏi tự nhiên.** *"Lợi nhuận gộp, hoạt động, ròng — cái nào quan trọng?"* — Mỗi cái kể một chuyện: **gộp** đo hiệu quả sản xuất; **hoạt động (EBIT)** đo hiệu quả vận hành cốt lõi (chưa tính vay/thuế); **ròng** là tiền cuối cùng về cổ đông. Nhà phân tích nhìn cả ba để biết "lời/lỗ ở tầng nào".

---

## 4. Lưu chuyển tiền & vì sao "lợi nhuận ≠ tiền"

> 💡 **Trực giác.** Một công ty có thể báo lãi mà vẫn **cạn tiền** — vì bán chịu (ghi doanh thu nhưng chưa thu tiền), hoặc đổ tiền mua máy móc. Báo cáo **lưu chuyển tiền** theo dõi tiền **thực** ra vào, chia 3 nhóm: **hoạt động** (kinh doanh cốt lõi), **đầu tư** (mua/bán tài sản), **tài chính** (vay, trả nợ, cổ tức).

> ⚠ **Lỗi thường gặp.** Chỉ nhìn lợi nhuận, bỏ qua dòng tiền. "Lãi giấy" mà dòng tiền hoạt động **âm** kéo dài là cờ đỏ (có thể đang bán chịu ồ ạt hoặc thổi phồng doanh thu). Tiền mặt khó "làm đẹp" hơn lợi nhuận kế toán.

---

## 5. Các tỷ số tài chính quan trọng

> 💡 **Trực giác.** Con số tuyệt đối khó so sánh giữa công ty to/nhỏ. **Tỷ số** chuẩn hóa để so sánh được.

| Tỷ số | Công thức | Đo gì |
|---|---|---|
| **Biên lợi nhuận ròng** | LN ròng / Doanh thu | mỗi đồng doanh thu giữ lại bao nhiêu lời |
| **ROE** (lợi nhuận trên vốn chủ) | LN ròng / Vốn chủ | dùng vốn cổ đông sinh lời hiệu quả ra sao |
| **Hệ số nợ** | Nợ phải trả / Tổng tài sản | đòn bẩy / rủi ro tài chính |
| **Hệ số thanh toán hiện hành** | Tài sản ngắn hạn / Nợ ngắn hạn | khả năng trả nợ ngắn hạn |

**Walk-through bằng số thật (verify) — dùng số ở mục 2-3 (LN ròng 128, doanh thu 1.000, vốn chủ 500, nợ 500, tài sản 1.000):**

- Biên LN ròng $= 128/1.000 = 12{,}8\\%$.
- ROE $= 128/500 = 25{,}6\\%$.
- Hệ số nợ $= 500/1.000 = 0{,}5$ (50% tài sản từ nợ).

→ ROE 25,6% là khá tốt (mỗi đồng vốn cổ đông sinh 0,256 đồng lời/năm). Hệ số nợ 0,5 là mức đòn bẩy trung bình.

> ❓ **Câu hỏi tự nhiên.**
> - *"ROE cao luôn tốt?"* — Không hẳn — ROE có thể bị thổi cao nhờ **vay nhiều** (đòn bẩy). ROE 30% với hệ số nợ 0,9 rủi ro hơn ROE 20% với nợ 0,3. Luôn nhìn ROE **cùng** hệ số nợ.
> - *"So tỷ số thế nào?"* — So với **công ty cùng ngành** và **lịch sử của chính nó**, không có con số tuyệt đối "tốt".

> 🔁 **Thực hành.** LN ròng 60, doanh thu 500, vốn chủ 300. Tính biên LN ròng và ROE.
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: Biên LN ròng = LN/doanh thu; ROE = LN/vốn chủ sở hữu.
>
> Biên LN $= 60/500 = 12\\%$; ROE $= 60/300 = 20\\%$.
> </details>

> 📝 **Tóm tắt toàn bài.**
> - **3 báo cáo**: cân đối (ảnh: có gì/nợ ai), KQKD (phim: doanh thu→lợi nhuận), lưu chuyển tiền (tiền thực ra vào).
> - **Cân đối**: Tài sản = Nợ + Vốn chủ; vốn chủ = book value của cổ đông.
> - **KQKD**: doanh thu − COGS = gộp; − chi phí HĐ = EBIT; − lãi/thuế = LN ròng → EPS.
> - **Lợi nhuận ≠ tiền**: dòng tiền hoạt động âm dài hạn là cờ đỏ.
> - **Tỷ số**: biên LN, ROE, hệ số nợ, thanh toán hiện hành — so trong cùng ngành; ROE cao phải xét cùng đòn bẩy.

---

## Bài tập

1. **Cân đối.** Tài sản 1.500, nợ phải trả 900. Vốn chủ sở hữu?

2. **Lợi nhuận ròng.** Doanh thu 800, COGS 500, chi phí HĐ 150, lãi vay 30, thuế suất 20%. Tính LN gộp, EBIT, LN ròng.

3. **Biên & ROE.** Dùng bài 2, vốn chủ 400. Tính biên LN ròng và ROE.

4. **Hệ số nợ.** Tài sản 2.000, nợ phải trả 1.400. Tính hệ số nợ. Nhận xét đòn bẩy.

5. **ROE & đòn bẩy.** Công ty A: ROE 18%, hệ số nợ 0,3. Công ty B: ROE 24%, hệ số nợ 0,8. Cái nào hấp dẫn hơn về chất lượng lợi nhuận? Vì sao.

---

## Lời giải chi tiết

### Bài 1 — Cân đối

$$\\text{Vốn chủ} = \\text{Tài sản} - \\text{Nợ} = 1.500 - 900 = 600$$

### Bài 2 — Lợi nhuận ròng

- LN gộp $= 800 - 500 = 300$.
- EBIT $= 300 - 150 = 150$.
- Trước thuế $= 150 - 30 = 120$; thuế $= 120 \\times 20\\% = 24$.
- **LN ròng $= 120 - 24 = 96$.**

### Bài 3 — Biên & ROE

- Biên LN ròng $= 96/800 = 12\\%$.
- ROE $= 96/400 = 24\\%$.

### Bài 4 — Hệ số nợ

$$\\text{Hệ số nợ} = 1.400/2.000 = 0{,}70$$

70% tài sản tài trợ bằng nợ → đòn bẩy **cao**, rủi ro tài chính lớn (lãi vay & nghĩa vụ trả nợ nặng; dễ tổn thương khi doanh thu giảm).

### Bài 5 — ROE & đòn bẩy

- A: ROE 18% với nợ thấp (0,3) → lợi nhuận đến chủ yếu từ vận hành, ít rủi ro tài chính.
- B: ROE 24% nhưng nợ cao (0,8) → ROE bị "thổi" bởi đòn bẩy; rủi ro lớn nếu kinh doanh xấu (lãi vay vẫn phải trả).
- → **A hấp dẫn hơn về chất lượng**: ROE thấp hơn chút nhưng "sạch" và bền vững hơn. ROE cao nhờ vay nhiều không phải dấu hiệu khỏe — phải xét cùng đòn bẩy.

---

## Code & Minh họa

- **Visualization tương tác**: [visualization.html](./visualization.html) — gồm:
  - **Cân đối kế toán**: kéo các khoản tài sản & nợ → thanh cân bằng Tài sản = Nợ + Vốn chủ, tự tính vốn chủ.
  - **Phễu KQKD (waterfall)**: nhập doanh thu & các chi phí → biểu đồ thác từ doanh thu xuống LN ròng, hiện gộp/EBIT/ròng.
  - **Máy tính tỷ số**: nhập số liệu → biên LN, ROE, hệ số nợ, thanh toán hiện hành, kèm cảnh báo đòn bẩy.

---

## Bài tiếp theo

→ [Lesson 08 — Bong bóng & khủng hoảng tài chính](../lesson-08-bubbles-crises/): vì sao bong bóng hình thành, các giai đoạn, những khủng hoảng lịch sử, và bài học (nối Psychology & WorldHistory).

**Tham khảo chéo:** P/E & EPS [\`../../02-Investing/lesson-02-stock-valuation/\`](../../02-Investing/lesson-02-stock-valuation/) · giá vs giá trị [\`../../02-Investing/lesson-02-stock-valuation/\`](../../02-Investing/lesson-02-stock-valuation/).
`;
