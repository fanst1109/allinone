// AUTO-GENERATED bởi tools/build-readme-data.go — KHÔNG sửa bằng tay.
// Source: Astronomy/03-Cosmology/lesson-04-nucleosynthesis/README.md
// Chạy lại: go run tools/build-readme-data.go
window.README_MD = `# Lesson 04 — Tổng hợp hạt nhân: nguyên tố sinh ra ở đâu (Nucleosynthesis)

## Mục tiêu học tập

Sau bài này bạn sẽ:

- Hiểu **tổng hợp hạt nhân Big Bang (Big Bang Nucleosynthesis, BBN)** trong 3 phút đầu: vì sao tạo ra ~**75% Hydro** và ~**25% Heli** (theo khối lượng), kèm vết Deuteri và Liti.
- Giải thích vì sao BBN **không** tạo được nguyên tố nặng hơn Liti.
- Hiểu **tổng hợp hạt nhân trong sao (stellar nucleosynthesis)**: nhiệt hạch nung nguyên tố tới tận **Sắt (Fe)**.
- Biết các nguyên tố **nặng hơn Sắt** sinh ra trong **siêu tân tinh (supernova, r-process)** và va chạm sao neutron.
- Trả lời câu hỏi "nguyên tử trong cơ thể bạn đến từ đâu" theo từng nhóm nguyên tố.

## Kiến thức tiền đề

- [Lesson 02 — Big Bang & CMB](../lesson-02-big-bang-cmb/): dòng thời gian vũ trụ, mốc "tổng hợp hạt nhân" lúc ~1 giây → 3 phút; tỉ lệ nguyên tố là bằng chứng thứ 3 của Big Bang.
- Cấu tạo hạt nhân (proton, neutron) & phản ứng hạt nhân: [\`../../../Physics/03-Modern/\`](../../../Physics/03-Modern/) (nếu có) và hóa học nguyên tố: [\`../../../Chemistry/\`](../../../Chemistry/).
- Sự chết của sao (siêu tân tinh): [\`../../02-StarsGalaxies/lesson-05-star-death/\`](../../02-StarsGalaxies/lesson-05-star-death/).

---

## 1. Tổng hợp hạt nhân Big Bang (BBN) — 3 phút đầu

> 💡 **Trực giác / Hình dung.** Lúc ~1 giây sau Big Bang, vũ trụ là một "nồi súp" proton + neutron + electron + photon ở $\\sim 10^{10} \\ \\text{K}$. Quá nóng để hạt nhân dính lại (vừa dính là bị photon đập tan). Khi nguội xuống $\\sim 10^{9} \\ \\text{K}$ (khoảng 3 phút), proton và neutron mới **kết được** thành hạt nhân nhẹ. Nhưng "cửa sổ nấu" chỉ mở vài phút — vũ trụ giãn nguội quá nhanh, nồi súp tắt bếp trước khi nấu nổi gì nặng hơn Liti.

**Định nghĩa BBN (3 phần):**

- **(a) Là gì** — Quá trình tạo các hạt nhân nhẹ (Hydro, Heli, vết Deuteri & Liti) từ proton/neutron trong vài phút đầu của vũ trụ.
- **(b) Vì sao quan trọng** — Tỉ lệ ~75% H / 25% He tiên đoán bởi BBN khớp **chính xác** quan sát ⇒ đây là **bằng chứng thứ 3** của Big Bang (cùng giãn nở Hubble và CMB, Lesson 02).
- **(c) Ví dụ số** — Lấy 16 hạt nhân: ~12 là Hydro (¹H) và ~1 là Heli (⁴He). Vì ⁴He nặng gấp 4 lần ¹H: khối lượng He $= 1 \\times 4 = 4$, khối lượng H $= 12 \\times 1 = 12$, tổng $16$. Tỉ lệ khối lượng He $= 4/16 = 25\\%$, H $= 12/16 = 75\\%$ ✓.

### 1.1 Vì sao đúng 75% / 25%? — walk-through bằng số

> 💡 **Trực giác.** Tỉ lệ này không ngẫu nhiên — nó quyết định bởi tỉ số **neutron/proton** đóng băng lúc vũ trụ nguội.

**Bước 1 — tỉ số n/p đóng băng.** Khi nồi súp đủ nguội, tỉ số neutron:proton "đóng băng" ở khoảng **1 neutron : 7 proton** (neutron nặng hơn chút nên ít hơn).

**Bước 2 — gần như mọi neutron đi vào ⁴He.** Mỗi hạt nhân ⁴He cần **2 neutron + 2 proton**. Có 1 neutron cho mỗi 7 proton, tức trong 16 hạt (2 n + 14 p):

$$\\begin{aligned}
2 \\text{ neutron} &\\to 2 \\text{ proton để tạo 1 hạt } {}^{4}\\text{He (dùng } 2n + 2p) \\\\
\\text{Còn lại } 12 \\text{ proton} &\\to 12 \\text{ hạt } {}^{1}\\text{H (Hydro)}
\\end{aligned}$$

**Bước 3 — tính tỉ lệ khối lượng:**

$$\\begin{aligned}
\\text{Khối lượng } {}^{4}\\text{He} &= 1 \\text{ hạt} \\times 4 \\ \\text{u} = 4 \\ \\text{u} \\\\
\\text{Khối lượng } {}^{1}\\text{H} &= 12 \\text{ hạt} \\times 1 \\ \\text{u} = 12 \\ \\text{u} \\\\
\\text{Tổng} &= 16 \\ \\text{u} \\\\
\\text{He: } \\frac{4}{16} &= 25\\% \\quad ; \\quad \\text{H: } \\frac{12}{16} = 75\\% \\quad ✓
\\end{aligned}$$

→ Đúng tỉ lệ **75% H / 25% He** theo khối lượng. (Theo **số hạt** thì He chỉ ~8%, nhưng theo **khối lượng** là 25% — chú ý phân biệt.)

**4 ví dụ số (cùng cách tính, n:p khác nhau giả định):**

| n : p | #He = n/2 | #H còn lại | KL He | KL H | % He (KL) |
|---|---|---|---|---|---|
| 2 : 14 | 1 | 12 | 4 | 12 | 25% |
| 1 : 7 (×2) | 1 | 12 | 4 | 12 | 25% |
| 4 : 12 | 2 | 8 | 8 | 8 | 50% (giả định) |
| 0 : 16 | 0 | 16 | 0 | 16 | 0% (không có neutron → không He) |

> ⚠ **Lỗi thường gặp.** Nhầm "25% He" theo **số nguyên tử** với theo **khối lượng**. Vũ trụ ~25% He **theo khối lượng**, nhưng vì mỗi He nặng gấp 4 lần H, **theo số nguyên tử** He chỉ ~8%. Luôn ghi rõ "theo khối lượng" hay "theo số hạt".

> 🔁 **Thực hành.** Nếu có 24 hạt nhân với tỉ lệ 2 neutron : 22 proton, tính số hạt ⁴He, số ¹H, và % Heli theo khối lượng.
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: gom hết neutron trước: mỗi ⁴He ngốn 2n + 2p; proton thừa thành ¹H; %He = khối lượng He / tổng.
>
> 2 neutron → 1 hạt ⁴He (dùng 2n + 2p). Còn 20 proton → 20 ¹H. KL He $= 4$, KL H $= 20$, tổng $24$. %He $= 4/24 = 16{,}7\\%$ theo khối lượng.
> </details>

### 1.2 Vì sao BBN không tạo nguyên tố nặng

> 💡 **Trực giác.** Có hai "rào chắn" và một "đồng hồ đếm ngược".

- **Khoảng trống khối lượng 5 và 8 (mass gap):** Không có hạt nhân bền ở khối lượng 5 hoặc 8. Muốn xây nặng hơn He (khối lượng 4) phải nhảy qua các bước không bền → phản ứng "tắc đường". (Trong sao, vấn đề này được vượt qua bằng phản ứng 3 hạt He cùng lúc — *triple-alpha* — nhưng cần mật độ cao kéo dài, không có ở BBN.)
- **Đồng hồ đếm ngược:** Vũ trụ giãn và nguội quá nhanh. Sau ~20 phút, mật độ và nhiệt độ tụt dưới ngưỡng phản ứng hạt nhân ⇒ "tắt bếp". Không đủ thời gian nấu cacbon, oxy, sắt.

→ Kết quả: BBN dừng ở Hydro, Heli, một chút Deuteri (²H), Heli-3, và **vết Liti-7**. Mọi nguyên tố từ Cacbon trở lên **sinh ra muộn hơn nhiều, trong các ngôi sao**.

> ❓ **Câu hỏi tự nhiên của người đọc.**
> - *"Cacbon, oxy trong cơ thể tôi không có từ Big Bang à?"* — **Không.** Big Bang chỉ cho bạn Hydro (và một ít He). Cacbon, oxy, nitơ... được "nấu" trong các thế hệ sao trước rồi rải ra khi sao chết. Bạn là "tro sao" theo nghĩa đen.
> - *"Sao biết tỉ lệ BBN đúng?"* — Vì đo được lượng Heli, Deuteri, Liti trong các vùng khí cổ (chưa bị sao chế biến) khớp tiên đoán BBN tới vài phần trăm.

> 🔁 **Thực hành.** Nêu hai lý do BBN không tạo được cacbon.
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: nhớ 2 rào cản: khoảng trống khối lượng 5 và 8 (không hạt nhân bền bắc cầu) + đồng hồ ~20 phút của BBN.
>
> (1) Khoảng trống khối lượng 5 và 8: không có hạt nhân bền để bắc cầu lên các nguyên tố nặng hơn He. (2) Đồng hồ: vũ trụ giãn nguội quá nhanh (~20 phút), hết điều kiện phản ứng trước khi nấu xong nguyên tố nặng.
> </details>

---

## 2. Tổng hợp hạt nhân trong sao — tới Sắt

> 💡 **Trực giác.** Một ngôi sao là một "lò nung hạt nhân" giữ ở nhiệt độ-áp suất cao **hàng triệu tới tỉ năm** — đủ lâu và đủ nóng để vượt rào BBN. Lõi sao nung dần các nguyên tố nặng hơn theo lớp, như củ hành: H → He → C → O → ... → Si → **Fe**.

Khi sao đốt nhiên liệu hạt nhân, nó dung hợp (fusion) các hạt nhân nhẹ thành nặng hơn, giải phóng năng lượng:

| Giai đoạn | Phản ứng (đơn giản) | Sản phẩm |
|---|---|---|
| Cháy Hydro | 4 ¹H → ⁴He | Heli |
| Cháy Heli (triple-alpha) | 3 ⁴He → ¹²C | Cacbon |
| Cháy Cacbon, Oxy... | → Ne, Mg, Si | Tới Silic |
| Cháy Silic | → ... → ⁵⁶Fe | **Sắt** (điểm dừng) |

> 💡 **Vì sao dừng ở Sắt?** Sắt (⁵⁶Fe) có **năng lượng liên kết trên mỗi nucleon cao nhất** — nó là "đáy thung lũng" bền nhất. Dung hợp nhẹ-hơn-Fe **tỏa** năng lượng (nuôi sao), nhưng dung hợp **Fe trở lên lại THU** năng lượng (làm sao nguội đi). Lõi sắt không sinh năng lượng được nữa ⇒ sao mất chống đỡ ⇒ sụp đổ.

**Định nghĩa năng lượng liên kết/nucleon (3 phần):**

- **(a) Là gì** — Năng lượng trung bình giữ mỗi proton/neutron trong hạt nhân. Càng cao, hạt nhân càng bền.
- **(b) Vì sao quan trọng** — Nó quyết định phản ứng nào **tỏa** hay **thu** năng lượng. Dung hợp đi *về phía* Fe (đỉnh bền) thì tỏa; đi *qua* Fe thì thu.
- **(c) Ví dụ số** — He: $\\sim 7{,}07 \\ \\text{MeV/nucleon}$; ⁵⁶Fe: $\\sim 8{,}79 \\ \\text{MeV/nucleon}$ (đỉnh); Uranium-238: $\\sim 7{,}57 \\ \\text{MeV/nucleon}$. Fe cao nhất ⇒ bền nhất ⇒ điểm dừng của dung hợp tỏa năng lượng.

> ⚠ **Lỗi thường gặp.** "Sao có thể dung hợp mãi tới vàng, uranium để sinh năng lượng." **Sai.** Quá Fe thì dung hợp **thu** năng lượng, không nuôi sao. Vàng, uranium **không** sinh ra bằng dung hợp tỏa năng lượng bình thường — chúng cần điều kiện đặc biệt (Mục 3).

> 🔁 **Thực hành.** Vì sao lõi sắt khiến sao lớn sụp đổ thành siêu tân tinh?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: sắt là điểm fusion đổi dấu: đốt Fe THU năng lượng — lõi mất nguồn áp suất chống hấp dẫn thì chuyện gì xảy ra?
>
> Vì dung hợp sắt trở lên **thu** năng lượng thay vì tỏa. Lõi sắt không còn sinh năng lượng để chống lại hấp dẫn ⇒ áp suất chống đỡ biến mất ⇒ lõi sụp đổ trong tích tắc ⇒ kích nổ siêu tân tinh.
> </details>

---

## 3. Nguyên tố nặng hơn Sắt — siêu tân tinh & r-process

> 💡 **Trực giác.** Vàng trong nhẫn cưới, uranium trong lò phản ứng — chúng nặng hơn Fe nên **không** sinh ra bằng dung hợp tỏa năng lượng. Chúng cần một môi trường **ngập neutron** và **năng lượng khổng lồ**: vụ nổ siêu tân tinh và va chạm sao neutron.

- **r-process (rapid neutron capture):** Trong vụ nổ siêu tân tinh (và va chạm hai sao neutron), mật độ neutron cực cao. Hạt nhân **bắt neutron rất nhanh** (rapid) rồi phân rã beta, leo lên bảng tuần hoàn tới tận vàng (Au), bạch kim, uranium. Vụ nổ cung cấp năng lượng để chạy các phản ứng **thu** năng lượng này.
- **Va chạm sao neutron:** Quan sát năm 2017 (sóng hấp dẫn + ánh sáng kilonova) xác nhận trực tiếp các va chạm này nấu ra lượng lớn nguyên tố nặng, kể cả vàng.

> ❓ **Câu hỏi tự nhiên.** *"Vậy chính xác từng nhóm nguyên tố đến từ đâu?"*

| Nguyên tố | Nguồn gốc chính |
|---|---|
| Hydro (H), phần lớn Heli (He) | **Big Bang** (BBN, 3 phút đầu) |
| Cacbon, Oxy, Nitơ, tới ~Sắt | **Dung hợp trong sao** (sao sống & cháy) |
| Vàng, Bạch kim, Uranium, nặng > Fe | **Siêu tân tinh / va chạm sao neutron** (r-process) |

> ⚠ **Lỗi thường gặp.** "Tất cả nguyên tố trong vũ trụ sinh ra từ Big Bang." Sai — Big Bang chỉ cho H và He (+ vết Li). Mọi thứ nặng hơn là sản phẩm của **các thế hệ sao** sau này.

> 🔁 **Thực hành.** Vàng trong nhẫn cưới của bạn được nấu ở đâu?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: vàng nặng hơn sắt → cần r-process (bắt neutron nhanh) — môi trường nào đủ neutron và năng lượng?
>
> Trong vụ nổ siêu tân tinh hoặc va chạm sao neutron (r-process), không phải Big Bang và không phải dung hợp sao bình thường — vì vàng nặng hơn sắt, cần bắt neutron nhanh trong môi trường năng lượng khổng lồ.
> </details>

> 📝 **Tóm tắt toàn bài.**
> - **BBN (3 phút đầu)**: tạo ~75% H, ~25% He (theo khối lượng) + vết D, Li. Tỉ lệ này là bằng chứng thứ 3 của Big Bang.
> - **BBN dừng ở Li**: khoảng trống khối lượng 5 & 8 + vũ trụ giãn nguội quá nhanh.
> - **Sao**: dung hợp nung nguyên tố tới **Sắt** (đỉnh năng lượng liên kết/nucleon). Quá Fe thì thu năng lượng.
> - **Nặng > Fe (vàng, uranium)**: r-process trong siêu tân tinh & va chạm sao neutron.
> - "Bạn là tro sao": H từ Big Bang, C/O/Fe từ sao, Au từ siêu tân tinh.

---

## Bài tập

1. **Tỉ lệ khối lượng.** Cho 28 hạt nhân với tỉ số 2 neutron : 26 proton. Tính số hạt ⁴He, số ¹H, và phần trăm Heli theo khối lượng. So với 25% chuẩn, cao hay thấp hơn?

2. **Số hạt vs khối lượng.** Trong một mẫu khí nguyên thủy, 25% khối lượng là He, 75% là H. Tính tỉ lệ **theo số nguyên tử** của He (nhớ He nặng gấp 4 lần H).

3. **Điểm dừng của sao.** Sắp xếp theo độ bền (năng lượng liên kết/nucleon từ cao xuống thấp): ⁴He (7.07), ⁵⁶Fe (8.79), ²³⁸U (7.57). Nguyên tố nào là "đỉnh" và vì sao dung hợp dừng ở đó?

4. **Nguồn gốc nguyên tố.** Với mỗi nguyên tố sau, ghi nguồn gốc chính (Big Bang / sao / siêu tân tinh): Hydro, Cacbon, Sắt, Vàng, Heli.

5. **Vì sao BBN tắt bếp.** Giải thích bằng lời (3–4 câu) vì sao tổng hợp hạt nhân Big Bang chỉ kéo dài vài phút trong khi sao dung hợp được hàng tỉ năm.

---

## Lời giải chi tiết

### Bài 1 — Tỉ lệ khối lượng

2 neutron → 1 hạt ⁴He (cần 2n + 2p). Dùng hết 2 proton, còn $26 - 2 = 24$ proton → 24 ¹H.

$$\\begin{aligned}
\\text{KL He} &= 1 \\times 4 = 4 \\ \\text{u} \\\\
\\text{KL H} &= 24 \\times 1 = 24 \\ \\text{u} \\\\
\\text{Tổng} &= 28 \\ \\text{u} \\\\
\\%\\text{He (khối lượng)} &= \\frac{4}{28} = 14{,}3\\%
\\end{aligned}$$

→ **14.3%**, **thấp hơn** 25% chuẩn. Lý do: tỉ số neutron quá ít (2:26 thay vì ~2:14), ít neutron ⇒ ít He.

### Bài 2 — Số hạt vs khối lượng

Lấy 100 g khí: 25 g He, 75 g H. Số nguyên tử $\\propto$ khối lượng / khối lượng mỗi nguyên tử:

$$\\begin{aligned}
\\text{Số He} &\\propto \\frac{25}{4} = 6{,}25 \\\\
\\text{Số H} &\\propto \\frac{75}{1} = 75 \\\\
\\text{Tỉ lệ He theo số nguyên tử} &= \\frac{6{,}25}{6{,}25 + 75} = \\frac{6{,}25}{81{,}25} = 7{,}7\\%
\\end{aligned}$$

→ **~7.7%** theo số nguyên tử (≈ 8%). Khớp ghi chú: 25% khối lượng ↔ ~8% số nguyên tử.

### Bài 3 — Điểm dừng của sao

Sắp xếp độ bền (cao → thấp): **⁵⁶Fe (8.79) > ²³⁸U (7.57) > ⁴He (7.07)**.

→ **Sắt (⁵⁶Fe)** là đỉnh năng lượng liên kết/nucleon ⇒ bền nhất. Dung hợp các hạt nhân *nhẹ hơn* Fe đi *về phía* Fe sẽ **tỏa** năng lượng (nuôi sao). Tới Fe là chạm đỉnh; dung hợp tiếp (qua Fe) sẽ **thu** năng lượng, không sinh năng lượng nữa ⇒ dung hợp tỏa năng lượng **dừng ở Sắt**.

### Bài 4 — Nguồn gốc nguyên tố

| Nguyên tố | Nguồn gốc chính |
|---|---|
| Hydro | Big Bang (BBN) |
| Heli | Big Bang (phần lớn) — một ít thêm trong sao |
| Cacbon | Dung hợp trong sao (triple-alpha) |
| Sắt | Dung hợp trong sao (điểm dừng) |
| Vàng | Siêu tân tinh / va chạm sao neutron (r-process) |

### Bài 5 — Vì sao BBN tắt bếp

BBN xảy ra khi cả vũ trụ là một "nồi súp" nóng đặc, nhưng vũ trụ **giãn nở** nên nhiệt độ và mật độ **tụt rất nhanh**. Chỉ sau vài phút, điều kiện đã dưới ngưỡng phản ứng hạt nhân ⇒ "tắt bếp". Ngược lại, một ngôi sao là một quả cầu khí **tự co bởi hấp dẫn**, giữ lõi nóng đặc **ổn định hàng triệu–tỉ năm** ⇒ có đủ thời gian nung nguyên tố nặng từng bước tới Sắt. Khác biệt then chốt: BBN có "đồng hồ đếm ngược" do giãn nở, còn sao duy trì lò nung lâu dài nhờ hấp dẫn.

---

## Code & Minh họa

- **Visualization tương tác**: [visualization.html](./visualization.html) — gồm:
  - **Máy tính tỉ lệ BBN**: kéo tỉ số neutron:proton → tính số hạt ⁴He, ¹H và % Heli theo khối lượng (thanh H/He), minh họa vì sao ra 75/25.
  - **Bảng tuần hoàn nguồn gốc**: lưới nguyên tố tô màu theo "nơi sinh ra" (Big Bang / sao / siêu tân tinh); bấm ô để xem chi tiết nguyên tố và nguồn gốc.

---

## Kết thúc tầng cốt lõi Cosmology

Bốn bài đầu đã dựng nền: vũ trụ **giãn nở** (L01), khởi nguyên **Big Bang & CMB** (L02), thành phần **tối** chi phối (L03), và **nguồn gốc nguyên tố** (L04).

→ Tiếp theo: [Lesson 05 — Cấu trúc lớn của vũ trụ](../lesson-05-large-scale-structure/): các gợn tí xíu trong CMB lớn lên thành mạng lưới thiên hà (cosmic web) thế nào.

**Tham khảo chéo:** bảng tuần hoàn & nguyên tố [\`../../../Chemistry/\`](../../../Chemistry/); năng lượng liên kết hạt nhân [\`../../../Physics/03-Modern/\`](../../../Physics/03-Modern/); cái chết của sao & siêu tân tinh [\`../../02-StarsGalaxies/lesson-05-star-death/\`](../../02-StarsGalaxies/lesson-05-star-death/).
`;
