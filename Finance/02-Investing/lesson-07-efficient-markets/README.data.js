// AUTO-GENERATED bởi tools/build-readme-data.go — KHÔNG sửa bằng tay.
// Source: Finance/02-Investing/lesson-07-efficient-markets/README.md
// Chạy lại: go run tools/build-readme-data.go
window.README_MD = `# Lesson 07 — Thị trường hiệu quả & Hành vi (Efficient Markets & Behavioral Finance)

## Mục tiêu học tập

Sau bài này bạn sẽ:

- Hiểu **giả thuyết thị trường hiệu quả (EMH)** và 3 dạng (yếu, bán mạnh, mạnh).
- Hiểu vì sao **khó "thắng thị trường"** một cách bền vững.
- Nhận diện các **thiên kiến hành vi (behavioral biases)** khiến nhà đầu tư sai lầm (nối tới Psychology).
- Hiểu căng thẳng giữa "thị trường hiệu quả" và "thị trường có bong bóng".
- Rút ra hệ quả thực tế: vì sao đa số nên đầu tư **thụ động** (preview Lesson 08).

## Kiến thức tiền đề

- [Lesson 02 — giá vs giá trị nội tại](../lesson-02-stock-valuation/).
- Thiên kiến nhận thức: [\`../../../Psychology/index.html\`](../../../Psychology/index.html).

---

## 1. Giả thuyết thị trường hiệu quả (EMH)

> 💡 **Trực giác / Hình dung.** Hàng triệu nhà đầu tư thông minh, có thông tin, đang săn lùng cổ phiếu hời 24/7. Ngay khi xuất hiện tin tốt, họ mua tức thì → giá nhảy lên phản ánh tin đó **trong vài giây**. Đến lúc bạn đọc được tin, giá đã điều chỉnh xong. Vậy "đánh bại" thị trường = phải đúng hơn cả đám đông thông minh đó, một cách **đều đặn** — cực khó. Đó là tinh thần EMH: **giá đã phản ánh mọi thông tin sẵn có**.

**Định nghĩa — EMH (Efficient Market Hypothesis):**

- **(a) Là gì** — giả thuyết rằng giá tài sản luôn phản ánh **mọi thông tin sẵn có**, nên không thể đạt lợi nhuận vượt trội bền vững (sau điều chỉnh rủi ro) chỉ bằng phân tích thông tin đó.
- **(b) Vì sao quan trọng** — nếu đúng, "chọn cổ phiếu" và "căn thời điểm" là vô ích → nên mua cả thị trường (chỉ số) với phí thấp.
- **(c) Ba dạng:**

| Dạng EMH | Giá phản ánh | Hệ quả |
|---|---|---|
| **Yếu (weak)** | mọi dữ liệu giá quá khứ | phân tích kỹ thuật (đồ thị) vô dụng |
| **Bán mạnh (semi-strong)** | + mọi thông tin công khai | phân tích cơ bản (báo cáo) cũng khó thắng |
| **Mạnh (strong)** | + cả thông tin nội bộ | ngay cả nội gián cũng không thắng |

> ❓ **Câu hỏi tự nhiên của người đọc.**
> - *"Vậy Warren Buffett thắng thị trường là sao?"* — Có những ngoại lệ; tranh luận liệu đó là kỹ năng hay may mắn (với hàng triệu người chơi, vài người thắng lâu dài là tất yếu thống kê). EMH nói **đa số** không thắng bền vững, không nói **tuyệt đối không ai**.
> - *"Dạng nào đúng trong thực tế?"* — Đa số bằng chứng ủng hộ dạng **yếu** và phần lớn **bán mạnh**; dạng **mạnh** rõ ràng sai (giao dịch nội gián có lời, nên mới bị cấm). Thị trường **gần** hiệu quả, không hoàn hảo.

> 🔁 **Thực hành.** Nếu dạng yếu đúng, chiến lược "mua khi đồ thị tạo đáy, bán khi tạo đỉnh" (phân tích kỹ thuật) có giá trị không?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: Soi định nghĩa dạng yếu: giá đã phản ánh mọi THÔNG TIN GIÁ QUÁ KHỨ — hỏi phân tích kỹ thuật dùng đúng loại dữ liệu nào.
>
> Không — dạng yếu nói giá đã phản ánh mọi dữ liệu giá quá khứ, nên mẫu hình đồ thị không cho lợi thế bền vững.
> </details>

---

## 2. Vì sao khó thắng thị trường

> 💡 **Trực giác.** Đầu tư chủ động (chọn mã, căn thời điểm) đối mặt hai kẻ thù: (1) **EMH** — khó tìm cổ phiếu định giá sai; (2) **phí & thuế** — mỗi lần giao dịch tốn phí, quỹ chủ động thu phí quản lý cao. Sau phí, đa số quỹ chủ động **thua** chỉ số.

**Walk-through bằng số (vì sao phí giết lợi nhuận) — đầu tư 100 triệu, 30 năm, lợi nhuận gộp 8%/năm:**

- **Quỹ thụ động** phí 0,2%/năm → lợi nhuận ròng 7,8% → $100 \\times 1{,}078^{30} = 952$ triệu.
- **Quỹ chủ động** phí 1,5%/năm → lợi nhuận ròng 6,5% → $100 \\times 1{,}065^{30} = 661$ triệu.

→ Chênh phí 1,3%/năm "ăn mất" **~291 triệu** sau 30 năm — gần 1/3. Và đó là khi quỹ chủ động đạt **cùng** lợi nhuận gộp; thực tế đa số còn thua cả về gộp.

> ⚠ **Lỗi thường gặp.** "Quỹ này năm ngoái lời 40%, chắc giỏi." Hiệu suất quá khứ **không** dự báo tương lai (gần như mọi tài liệu đầu tư đều ghi câu này). Quỹ nóng năm nay thường nguội năm sau (hồi quy về trung bình).

> 🔁 **Thực hành.** Hai quỹ cùng lợi nhuận gộp 9%; A phí 0,1%, B phí 1,2%. Sau nhiều năm cái nào thắng và vì sao?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: Chênh lệch phí tích lũy theo lãi kép: so $(1 + r - \\text{phí})^n$ của hai quỹ qua nhiều năm.
>
> A thắng — phí thấp hơn 1,1%/năm, qua nhiều năm lãi kép, khoản chênh tích lũy thành rất lớn. Phí là thứ bạn kiểm soát được, lợi nhuận thì không.
> </details>

---

## 3. Tài chính hành vi — vì sao con người sai lầm

> 💡 **Trực giác.** EMH giả định nhà đầu tư **lý trí**. Thực tế con người đầy **thiên kiến** — và những thiên kiến này khiến ta tự làm hại danh mục của mình. Tài chính hành vi nghiên cứu chính các sai lầm hệ thống đó.

**Các thiên kiến phổ biến (nối với [Psychology](../../../Psychology/index.html)):**

| Thiên kiến | Là gì | Hậu quả trong đầu tư |
|---|---|---|
| **Sợ thua lỗ (loss aversion)** | đau khi mất gấp ~2 lần vui khi được | ôm cổ phiếu lỗ quá lâu, bán cổ phiếu lời quá sớm |
| **Tâm lý bầy đàn (herding)** | làm theo đám đông | mua đỉnh (FOMO), bán đáy (hoảng loạn) |
| **Quá tự tin (overconfidence)** | đánh giá cao khả năng mình | giao dịch quá nhiều → phí cao, lợi nhuận thấp |
| **Neo (anchoring)** | bám vào con số tham chiếu | "đợi về giá mua mới bán" dù cổ phiếu đã xấu |
| **Thiên kiến gần đây (recency)** | quá coi trọng sự kiện mới | tưởng xu hướng gần đây kéo dài mãi |

> ❓ **Câu hỏi tự nhiên.**
> - *"Biết thiên kiến có tránh được không?"* — Khó tránh hoàn toàn (chúng tự động), nhưng nhận thức được giúp dựng "rào chắn": đầu tư tự động đều đặn (DCA, Tầng 1 Lesson 06), quy tắc viết sẵn, không xem bảng giá hằng ngày.
> - *"Thiên kiến mâu thuẫn với EMH không?"* — Có phần. Hành vi đám đông tạo các sai lệch tạm thời (bong bóng, hoảng loạn) → thị trường không hoàn hảo hiệu quả. Đây là tranh luận lớn của ngành.

> ⚠ **Lỗi thường gặp.** Tin "tôi lý trí, thiên kiến chỉ xảy ra với người khác" — bản thân câu này là thiên kiến quá tự tin. Ai cũng dính.

---

## 4. Hiệu quả vs bong bóng — căng thẳng cốt lõi

> 💡 **Trực giác.** Nếu thị trường hiệu quả, sao có bong bóng dot-com, bong bóng nhà đất 2008? Câu trả lời: thị trường **phần lớn** hiệu quả trong điều kiện bình thường, nhưng **tâm lý đám đông** thỉnh thoảng đẩy giá xa rời giá trị (hưng phấn → bong bóng; hoảng loạn → sụp đổ). Hai góc nhìn không loại trừ nhau hoàn toàn.

→ Bong bóng & khủng hoảng sẽ học sâu ở **Tầng 3, Lesson 08**. Tạm rút ra: thị trường đủ hiệu quả để **khó thắng đều đặn**, nhưng đủ "con người" để **có lúc sai lầm tập thể**.

> 📝 **Tóm tắt toàn bài.**
> - **EMH**: giá phản ánh mọi thông tin sẵn có → khó thắng thị trường bền vững. 3 dạng: yếu / bán mạnh / mạnh.
> - **Khó thắng** vì EMH + **phí** (1% phí/năm ăn mòn khủng khiếp qua lãi kép). Hiệu suất quá khứ không dự báo tương lai.
> - **Thiên kiến hành vi** (sợ lỗ, bầy đàn, quá tự tin, neo, gần đây) khiến nhà đầu tư tự hại — ai cũng dính.
> - Thị trường **gần** hiệu quả nhưng có lúc **bong bóng/hoảng loạn**; hệ quả thực tế: đa số nên đầu tư **thụ động, phí thấp, kỷ luật**.

---

## Bài tập

1. **Dạng EMH.** "Đọc báo cáo tài chính công khai để tìm cổ phiếu hời" — chiến lược này thất bại nếu dạng EMH nào đúng?

2. **Phí ăn lãi kép.** 200 triệu, 25 năm, gộp 8%. So lợi nhuận ròng giữa phí 0,2% và phí 1,5%. (Cho $1{,}078^{25}=6{,}55$; $1{,}065^{25}=4{,}83$.)

3. **Nhận diện thiên kiến.** Phân loại: (a) "Cổ phiếu lỗ 30% rồi nhưng tôi đợi về giá vốn mới bán"; (b) "Ai cũng mua coin này, tôi mua kẻo lỡ"; (c) "Tôi giao dịch mỗi ngày, chắc chắn giỏi hơn trung bình".

4. **Hồi quy trung bình.** Quỹ X năm ngoái top 1% (lời 60%). Có nên đổ tiền vào kỳ vọng lặp lại? Vì sao?

5. **Hệ quả thực tế.** Dựa trên EMH + phí + thiên kiến, nêu 2 nguyên tắc đầu tư hợp lý cho người bình thường.

---

## Lời giải chi tiết

### Bài 1 — Dạng EMH

Thất bại nếu dạng **bán mạnh (semi-strong)** đúng — vì giá đã phản ánh mọi thông tin công khai (gồm báo cáo tài chính), nên phân tích cơ bản không cho lợi thế bền vững.

### Bài 2 — Phí ăn lãi kép

- Phí 0,2% → ròng 7,8%: $200 \\times 6{,}55 = 1310$ triệu.
- Phí 1,5% → ròng 6,5%: $200 \\times 4{,}83 = 966$ triệu.
- Chênh $= 1310 - 966 = 344$ triệu.
- → Chỉ chênh 1,3%/năm phí mà mất 344 triệu sau 25 năm. Phí là kẻ thù thầm lặng của lãi kép.

### Bài 3 — Nhận diện thiên kiến

- (a) **Neo (anchoring)** + sợ thua lỗ — bám giá vốn, không bán cổ phiếu xấu.
- (b) **Bầy đàn (herding)** + FOMO — mua theo đám đông.
- (c) **Quá tự tin (overconfidence)** — giao dịch quá nhiều, tưởng mình giỏi hơn trung bình.

### Bài 4 — Hồi quy trung bình

Không nên dựa vào đó. Hiệu suất quá khứ không dự báo tương lai; quỹ top 1% một năm thường do **may mắn + rủi ro cao**, có xu hướng **hồi quy về trung bình** (hoặc sụp) năm sau. Với hàng nghìn quỹ, luôn có vài quỹ lời 60% thuần túy ngẫu nhiên.

### Bài 5 — Hệ quả thực tế

Hai nguyên tắc hợp lý (trong nhiều cái):
1. **Đầu tư thụ động, phí thấp** (quỹ chỉ số) — vì khó thắng thị trường và phí ăn mòn lãi kép.
2. **Tự động hóa & kỷ luật** (DCA đều đặn, không căn thời điểm, không xem bảng giá hằng ngày) — để vô hiệu hóa thiên kiến hành vi.

---

## Code & Minh họa

- **Visualization tương tác**: [visualization.html](./visualization.html) — gồm:
  - **Chủ động vs thụ động**: kéo phí & số năm → so giá trị cuối kỳ, thấy phí ăn mòn lãi kép.
  - **Bước ngẫu nhiên (random walk)**: mô phỏng giá cổ phiếu như bước ngẫu nhiên → khó "đoán" hướng tiếp theo, minh họa tinh thần EMH.
  - **Nhận diện thiên kiến**: thẻ tình huống → chọn thiên kiến đúng, kèm giải thích (nối Psychology).

---

## Bài tiếp theo

→ [Lesson 08 — Quỹ chỉ số & ETF](../lesson-08-index-funds/): vì sao quỹ chỉ số là hệ quả thực tế của EMH, ETF hoạt động thế nào, chủ động vs thụ động, và cách xây danh mục đơn giản hiệu quả.

**Tham khảo chéo:** thiên kiến nhận thức [\`../../../Psychology/index.html\`](../../../Psychology/index.html) · giá vs giá trị [\`../lesson-02-stock-valuation/\`](../lesson-02-stock-valuation/).
`;
