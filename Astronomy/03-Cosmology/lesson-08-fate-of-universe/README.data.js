// AUTO-GENERATED bởi tools/build-readme-data.go — KHÔNG sửa bằng tay.
// Source: Astronomy/03-Cosmology/lesson-08-fate-of-universe/README.md
// Chạy lại: go run tools/build-readme-data.go
window.README_MD = `# Lesson 08 — Số phận vũ trụ (Fate of the Universe)

## Mục tiêu học tập

Sau bài này bạn sẽ:

- Hiểu số phận vũ trụ phụ thuộc cuộc **giằng co giữa hấp dẫn (kéo co lại) và năng lượng tối (đẩy giãn ra)**.
- Định nghĩa **mật độ tới hạn (critical density)** và **tham số mật độ Ω (Omega)** — con số quyết định hình học và số phận.
- Phân biệt 3 kịch bản: **Big Freeze / chết nhiệt (Big Freeze / Heat Death)**, **Big Rip**, **Big Crunch** — và vì sao Big Freeze hiện được ưu ái.
- Đọc **dòng thời gian tương lai** của vũ trụ: ngừng tạo sao, sao chết, lỗ đen bay hơi (bức xạ Hawking).
- Có cái nhìn mở về **đa vũ trụ (multiverse)** và các câu hỏi còn bỏ ngỏ.

## Kiến thức tiền đề

- **Giãn nở & định luật Hubble**: [\`../lesson-01-expanding-universe/\`](../lesson-01-expanding-universe/).
- **Vật chất tối & năng lượng tối** (động cơ đẩy giãn nở tăng tốc): [\`../lesson-03-dark-matter-energy/\`](../lesson-03-dark-matter-energy/).
- **Cấu trúc lớn** (số phận của mạng vũ trụ khi giãn nở tiếp): [\`../lesson-05-large-scale-structure/\`](../lesson-05-large-scale-structure/).

---

## 1. Cuộc giằng co quyết định số phận

> 💡 **Trực giác / Hình dung.** Ném một quả bóng thẳng lên trời. Ba khả năng: (1) ném đủ mạnh và không có lực cản → bóng bay mãi không quay lại; (2) ném yếu → trọng lực kéo bóng rơi về; (3) trường hợp đặc biệt vừa khít. Vũ trụ giãn nở cũng vậy: **giãn nở** đẩy mọi thứ ra xa (như cú ném), **hấp dẫn** của toàn bộ vật chất kéo lại (như trọng lực). Ai thắng → quyết định số phận. Nhưng vũ trụ có thêm một nhân vật bất ngờ: **năng lượng tối**, như một "động cơ phản lực" gắn vào quả bóng càng lên cao càng đẩy mạnh.

**Hai lực giằng co:**
- **Hấp dẫn**: tổng vật chất (thường + tối) hút mọi thứ lại → *làm chậm* giãn nở.
- **Năng lượng tối**: áp suất âm bí ẩn → *đẩy nhanh* giãn nở; càng giãn nó càng thống trị (vì mật độ vật chất loãng dần, còn mật độ năng lượng tối gần như không đổi).

Quan sát siêu tân tinh loại Ia (1998) cho thấy giãn nở **đang tăng tốc** → năng lượng tối hiện đang thắng.

> ❓ **Câu hỏi tự nhiên.** *"Vì sao năng lượng tối ngày càng thắng?"* — Khi vũ trụ giãn gấp đôi, thể tích tăng 8 lần → mật độ vật chất giảm 8 lần (loãng ra). Nhưng năng lượng tối (nếu là hằng số vũ trụ Λ) có mật độ **không đổi** dù thể tích tăng. Nên theo thời gian, năng lượng tối tất thắng — trừ khi bản chất nó khác.

---

## 2. Mật độ tới hạn & tham số Ω

> 💡 **Trực giác.** Có một "mật độ ranh giới" thần kỳ: nếu vũ trụ đặc đúng bằng mật độ đó, hấp dẫn vừa đủ để giãn nở chậm dần về 0 nhưng không bao giờ co lại — như ném bóng đúng *vận tốc thoát*. Đó là **mật độ tới hạn**.

**Định nghĩa — mật độ tới hạn ρ_c (3 phần):**

- **(a) Là gì** — Mật độ trung bình mà ở đó vũ trụ (chỉ tính vật chất) đúng "phẳng" hình học: $\\rho_c = \\dfrac{3H_0^2}{8\\pi G}$. Với $H_0 \\approx 70 \\ \\text{km/s/Mpc}$, $\\rho_c \\approx 9 \\times 10^{-27} \\ \\text{kg/m}^3$ — chỉ ~**5–6 nguyên tử hydro mỗi mét khối**, loãng đến không tưởng.
- **(b) Vì sao cần** — Là *thước chuẩn* để so: vũ trụ đặc hơn hay loãng hơn ngưỡng này quyết định hình học và (theo mô hình cổ điển không có năng lượng tối) số phận.
- **(c) Ví dụ trực giác bằng số** — Nếu thực tế $\\rho = 9 \\times 10^{-27} \\ \\text{kg/m}^3$ → $\\Omega = 1$ (phẳng). Nếu $\\rho$ gấp đôi → $\\Omega = 2$ (đóng). Nếu $\\rho$ một nửa → $\\Omega = 0{,}5$ (mở).

**Định nghĩa — tham số mật độ $\\Omega$:**

$\\Omega = \\dfrac{\\rho}{\\rho_c}$ (mật độ thực chia mật độ tới hạn). Tổng $\\Omega = \\Omega_m + \\Omega_\\Lambda + \\dots$ (vật chất + năng lượng tối + ...).

**4 ví dụ số — $\\Omega$ và ý nghĩa (mô hình chỉ vật chất, chưa tính năng lượng tối):**

| $\\Omega$ | $\\rho$ so với $\\rho_c$ | Hình học | Số phận (cổ điển) |
|---|---|---|---|
| $\\Omega > 1$ | đặc hơn | Đóng (cầu) | Big Crunch — co lại |
| $\\Omega = 1$ | đúng bằng | Phẳng | Giãn mãi, chậm dần → 0 |
| $\\Omega < 1$ | loãng hơn | Mở (yên ngựa) | Giãn mãi (Big Freeze) |
| $\\Omega = 0{,}3$ (chỉ vật chất) | $\\sim 1/3 \\ \\rho_c$ | Mở | — nhưng thực tế còn năng lượng tối! |

**Giá trị đo được (mô hình ΛCDM):** $\\Omega_m \\approx 0{,}31$ (gồm ~0.05 baryon + ~0.26 tối) và $\\Omega_\\Lambda \\approx 0{,}69$. **Tổng $\\Omega \\approx 1{,}0$** → vũ trụ **phẳng**. Nhưng vì 0.69 là năng lượng tối *đẩy*, số phận không phải "giãn chậm dần về 0" mà là **giãn tăng tốc** → Big Freeze.

> ⚠ **Lỗi thường gặp.** Dùng quy tắc "$\\Omega > 1$ → Big Crunch" cho vũ trụ thật. Quy tắc đó chỉ đúng khi vũ trụ **chỉ có vật chất**. Vũ trụ thật có năng lượng tối: dù tổng $\\Omega = 1$ (phẳng), nó vẫn giãn tăng tốc, không co lại. Hình học (phẳng/cong) và số phận **tách rời nhau** khi có năng lượng tối.

> 🔁 **Thực hành.** Vũ trụ có $\\Omega = 1$ (phẳng). Theo mô hình *chỉ vật chất*, nó co hay giãn? Theo mô hình *có năng lượng tối* (thực tế), nó làm gì?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: cùng $\\Omega = 1$ nhưng xét THÀNH PHẦN: chỉ vật chất → giãn chậm dần về 0; có năng lượng tối → gia tốc đi đâu?
>
> Chỉ vật chất: giãn mãi nhưng chậm dần tới 0 (ranh giới). Thực tế có năng lượng tối: giãn **tăng tốc** mãi → Big Freeze. Cùng $\\Omega = 1$ nhưng số phận khác hẳn vì thành phần khác.
> </details>

---

## 3. Ba kịch bản số phận

### 3.1 Big Freeze / Chết nhiệt (Heat Death) — hiện được ưu ái

> 💡 **Trực giác.** Một căn phòng có lò sưởi: lúc đầu nóng-lạnh chênh lệch, nhưng theo thời gian nhiệt lan đều, không còn chênh lệch → không thể "chạy máy" nào nữa. Vũ trụ giãn nở mãi: sao tắt dần, vật chất loãng ra, nhiệt độ tiến về 0, **không còn chênh lệch năng lượng để làm bất cứ việc gì** — "chết nhiệt".

- Giãn nở **tăng tốc** mãi (năng lượng tối thắng).
- Sao cạn nhiên liệu, ngừng hình thành sao mới; thiên hà mờ dần, trôi xa khỏi tầm nhìn nhau.
- Cuối cùng: lỗ đen bay hơi (Hawking), vũ trụ loãng, lạnh, tối, **entropy cực đại**.
- **Đây là kịch bản phù hợp nhất với quan sát hiện nay.**

### 3.2 Big Rip — nếu năng lượng tối "phantom"

> 💡 **Trực giác.** Nếu lực đẩy của năng lượng tối không chỉ giữ nguyên mà **mạnh dần vô hạn** theo thời gian (gọi là "năng lượng tối phantom"), thì nó sẽ xé toạc mọi thứ — đầu tiên các đám thiên hà, rồi thiên hà, hệ sao, hành tinh, cuối cùng cả nguyên tử — trong một thời điểm "Big Rip".

- Xảy ra nếu **mật độ năng lượng tối tăng theo thời gian** (tham số trạng thái $w < -1$).
- Tốc độ giãn nở → vô hạn trong thời gian hữu hạn → cấu trúc bị xé từ lớn tới nhỏ.
- Hiện chưa có bằng chứng năng lượng tối là phantom; đây là khả năng *nếu* bản chất năng lượng tối khác hằng số vũ trụ.

### 3.3 Big Crunch — nếu hấp dẫn thắng

> 💡 **Trực giác.** Quả bóng ném lên không đủ mạnh → rơi xuống. Nếu hấp dẫn cuối cùng thắng giãn nở (đòi hỏi vật chất đủ đặc hoặc năng lượng tối *yếu dần / đảo chiều hút*), giãn nở dừng rồi đảo thành **co lại**, mọi thứ dồn về điểm nóng đặc — "Big Crunch", như Big Bang chạy ngược.

- Cần Ω vật chất đủ lớn HOẶC năng lượng tối suy yếu/đổi dấu.
- Với quan sát hiện tại (giãn nở tăng tốc), **ít được ủng hộ**.

**Bảng so sánh:**

| Kịch bản | Điều kiện | Kết cục | Mức ủng hộ hiện nay |
|---|---|---|---|
| Big Freeze / chết nhiệt | Năng lượng tối ≈ hằng số (Λ), giãn tăng tốc | Loãng, lạnh, tối, entropy cực đại | **Cao nhất** |
| Big Rip | Năng lượng tối phantom ($w < -1$) | Mọi cấu trúc bị xé, kể cả nguyên tử | Có thể, chưa bằng chứng |
| Big Crunch | Hấp dẫn thắng (vật chất đặc / Λ đảo) | Co sụp về điểm nóng đặc | Thấp |

> ❓ **Câu hỏi tự nhiên.**
> - *"Sao biết chắc là Big Freeze?"* — **Không chắc tuyệt đối.** Dựa trên giả định năng lượng tối là hằng số vũ trụ (phù hợp dữ liệu hiện tại). Nếu bản chất năng lượng tối thay đổi theo thời gian, kịch bản có thể đổi. Đây là *tiền tuyến nghiên cứu*.
> - *"Big Crunch có thể nảy thành Big Bang mới không?"* — Ý tưởng "vũ trụ tuần hoàn" (cyclic) là giả thuyết, không có bằng chứng. Đừng coi là kết luận.

> ⚠ **Lỗi thường gặp.** Nghĩ ba kịch bản phụ thuộc *chỉ* mật độ vật chất Ω. Sau khám phá năng lượng tối (1998), **bản chất năng lượng tối** mới là yếu tố quyết định nhất: hằng số → Freeze; mạnh dần → Rip; suy yếu/đảo → có thể Crunch.

> 🔁 **Thực hành.** Phân biệt nhanh: kịch bản nào "xé toạc cả nguyên tử"? Kịch bản nào "co về điểm nóng đặc"? Kịch bản nào "loãng, lạnh dần tới 0 K"?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: khớp từ khóa: 'xé' → Rip, 'co về điểm' → Crunch, 'loãng lạnh' → Freeze.
>
> Xé nguyên tử → **Big Rip**. Co về điểm nóng đặc → **Big Crunch**. Loãng lạnh dần → **Big Freeze / chết nhiệt**.
> </details>

---

## 4. Dòng thời gian tương lai

> 💡 **Trực giác.** Lịch sử tương lai của vũ trụ (theo kịch bản Big Freeze) trải dài tới những con số khổng lồ không tưởng — đơn vị "năm" với hàng chục, trăm số 0. Hãy xem nó như một cuốn lịch mà mỗi "trang" cách nhau hàng tỉ tỉ lần tuổi vũ trụ hiện tại.

| Thời điểm (kể từ Big Bang) | Sự kiện |
|---|---|
| 13.8 tỉ năm (NAY) | Sao đang sinh, thiên hà sáng, ta đang sống |
| ~100 tỉ năm | Giãn nở đẩy hầu hết thiên hà ngoài Nhóm Địa phương ra ngoài tầm nhìn |
| $\\sim 10^{14}$ năm | Ngừng hình thành sao (hết khí); sao cuối tắt → "Kỷ thoái hóa" |
| $\\sim 10^{15}$–$10^{40}$ năm | Chỉ còn tàn dư: sao lùn trắng nguội, sao neutron, lỗ đen |
| $\\sim 10^{40}$ năm | (Nếu proton phân rã) vật chất thường tan rã thành hạt cơ bản |
| $\\sim 10^{64}$–$10^{100}$ năm | **Lỗ đen bay hơi** hết qua bức xạ Hawking |
| $\\to \\infty$ | Chỉ còn photon, neutrino, hạt loãng; nhiệt độ → 0 K; entropy cực đại — chết nhiệt |

**Định nghĩa — bức xạ Hawking (3 phần):**

- **(a) Là gì** — Lỗ đen không hoàn toàn "đen": do hiệu ứng lượng tử ở chân trời sự kiện, nó phát ra bức xạ rất yếu → **bay hơi cực chậm** và cuối cùng biến mất.
- **(b) Vì sao quan trọng** — Nghĩa là lỗ đen *không vĩnh cửu*. Chúng là "thành trì" cuối cùng của vật chất, nhưng rốt cuộc cũng tan → không gì tồn tại mãi.
- **(c) Ví dụ trực giác bằng số** — Lỗ đen khối lượng Mặt Trời cần ~**$10^{67}$ năm** để bay hơi; lỗ đen siêu khối ở tâm thiên hà cần tới ~**$10^{100}$ năm** — lâu hơn tuổi vũ trụ hiện tại hàng $10^{90}$ lần.

> ❓ **Câu hỏi tự nhiên.** *"$10^{100}$ năm thì có ý nghĩa gì với con người?"* — Về thực tiễn thì không; nhưng nó cho biết vật lý hiện tại *cho phép* suy diễn xa tới đâu, và rằng không có gì — kể cả lỗ đen — là vĩnh cửu. Đó là một kết luận sâu sắc từ vài định luật vật lý.

---

## 5. Mở: đa vũ trụ & câu hỏi còn bỏ ngỏ

> 💡 **Trực giác.** Nếu vũ trụ ta thấy chỉ là một "bong bóng" trong một biển bong bóng lớn hơn thì sao? **Đa vũ trụ (multiverse)** là họ các giả thuyết cho rằng vũ trụ của ta không phải tất cả — có thể có vô số vùng/vũ trụ khác với hằng số vật lý khác.

Các dạng ý tưởng (đều là *giả thuyết*, chưa kiểm chứng được):
- **Lạm phát hỗn loạn (eternal inflation)**: lạm phát sinh ra vô số "bong bóng" vũ trụ con.
- **Đa thế giới lượng tử**: mỗi phép đo lượng tử "tách nhánh" thực tại.

**Câu hỏi còn bỏ ngỏ — tiền tuyến vật lý:**
- Năng lượng tối *bản chất* là gì? Hằng số hay thay đổi?
- Vật chất tối làm từ hạt gì?
- Trước Big Bang có gì? (Câu hỏi có thể vô nghĩa nếu thời gian sinh ra cùng Big Bang.)
- Đa vũ trụ có thật và có kiểm chứng được không?

> ⚠ **Lỗi thường gặp.** Coi đa vũ trụ là "khoa học đã xác lập". Hiện nó là *suy đoán lý thuyết*; điều quan trọng là phân biệt cái đã kiểm chứng (giãn nở, CMB, BBN, lensing, sóng hấp dẫn) với cái còn là giả thuyết (đa vũ trụ, năng lượng tối phantom, vũ trụ tuần hoàn).

> 📝 **Tóm tắt toàn bài.**
> - Số phận = giằng co **hấp dẫn (hút)** vs **năng lượng tối (đẩy)**; quan sát: giãn nở đang tăng tốc.
> - $\\rho_c = \\dfrac{3H_0^2}{8\\pi G}$ (~5–6 H/m³); $\\Omega = \\dfrac{\\rho}{\\rho_c}$. Đo được $\\Omega_m \\approx 0{,}31$, $\\Omega_\\Lambda \\approx 0{,}69$, tổng ≈ 1 (phẳng).
> - 3 kịch bản: **Big Freeze** (Λ hằng số — ưu ái nhất), **Big Rip** (Λ phantom), **Big Crunch** (hấp dẫn thắng — ít ủng hộ).
> - Tương lai: ngừng tạo sao ($\\sim 10^{14}$ năm) → tàn dư → **lỗ đen bay hơi Hawking** ($10^{67}$–$10^{100}$ năm) → chết nhiệt.
> - Đa vũ trụ và bản chất năng lượng/vật chất tối: **câu hỏi mở**.

---

## Bài tập

1. **Mật độ tới hạn.** Dùng $\\rho_c = \\dfrac{3H_0^2}{8\\pi G}$ với $H_0 = 70 \\ \\text{km/s/Mpc} = 2{,}27 \\times 10^{-18} \\ \\text{s}^{-1}$, $G = 6{,}674 \\times 10^{-11}$. Tính $\\rho_c$ (kg/m³) và đổi ra "số nguyên tử hydro mỗi m³" (khối lượng H $\\approx 1{,}67 \\times 10^{-27} \\ \\text{kg}$).

2. **Tham số $\\Omega$.** Một vũ trụ giả định chỉ có vật chất với $\\rho = 1{,}5 \\, \\rho_c$. Tính $\\Omega$. Theo mô hình *chỉ vật chất*, số phận của nó là gì?

3. **Hình học vs số phận.** Vũ trụ thật có $\\Omega_m \\approx 0{,}31$, $\\Omega_\\Lambda \\approx 0{,}69$. Tính tổng $\\Omega$. Vũ trụ phẳng, đóng hay mở? Số phận là gì và vì sao KHÔNG suy ra số phận chỉ từ hình học?

4. **Bức xạ Hawking.** Lỗ đen khối lượng Mặt Trời bay hơi sau ~$10^{67}$ năm; lỗ đen siêu khối sau ~$10^{100}$ năm. Cái sau lâu hơn cái trước gấp bao nhiêu lần? So với tuổi vũ trụ hiện tại (~$1{,}4 \\times 10^{10}$ năm), $10^{100}$ năm lớn gấp bao nhiêu?

5. **Phân biệt kịch bản.** Cho 3 mô tả, gán đúng kịch bản: (a) "năng lượng tối mạnh dần vô hạn, xé cả nguyên tử"; (b) "hấp dẫn thắng, vũ trụ co về điểm nóng đặc"; (c) "giãn tăng tốc mãi, sao tắt, lỗ đen bay hơi, lạnh dần tới 0 K". Kịch bản nào được ủng hộ nhất hiện nay?

---

## Lời giải chi tiết

### Bài 1 — Mật độ tới hạn

$$\\begin{aligned}
\\rho_c &= \\frac{3H_0^2}{8\\pi G} \\\\
H_0^2 &= (2{,}27 \\times 10^{-18})^2 = 5{,}15 \\times 10^{-36} \\ \\text{s}^{-2} \\\\
\\text{tử số} &= 3 \\times 5{,}15 \\times 10^{-36} = 1{,}546 \\times 10^{-35} \\\\
\\text{mẫu số} &= 8 \\times \\pi \\times 6{,}674 \\times 10^{-11} = 1{,}677 \\times 10^{-9} \\\\
\\rho_c &= \\frac{1{,}546 \\times 10^{-35}}{1{,}677 \\times 10^{-9}} \\approx 9{,}2 \\times 10^{-27} \\ \\text{kg/m}^3
\\end{aligned}$$

**Đổi ra số nguyên tử H/m³:**

$$\\frac{9{,}2 \\times 10^{-27}}{1{,}67 \\times 10^{-27}} \\approx 5{,}5 \\ \\text{nguyên tử/m}^3$$

→ Chỉ ~**5–6 nguyên tử hydro mỗi mét khối** — vũ trụ ở mật độ tới hạn loãng hơn bất kỳ "chân không" nào tạo được trong phòng thí nghiệm.

### Bài 2 — Tham số $\\Omega$

$$\\Omega = \\frac{\\rho}{\\rho_c} = \\frac{1{,}5 \\, \\rho_c}{\\rho_c} = 1{,}5$$

$\\Omega = $ **1.5 > 1**. Theo mô hình *chỉ vật chất*: hấp dẫn thắng → giãn nở dừng rồi đảo chiều → **Big Crunch**, vũ trụ đóng (hình cầu).

### Bài 3 — Hình học vs số phận

$$\\Omega_{\\text{tổng}} = 0{,}31 + 0{,}69 = 1{,}00$$

$\\Omega = 1$ → vũ trụ **phẳng** (flat).

**Số phận:** **Big Freeze / chết nhiệt** — giãn nở *tăng tốc* mãi.

**Vì sao không suy số phận từ hình học:** Quy tắc cũ ("$\\Omega = 1$ → giãn chậm dần về 0") chỉ đúng nếu toàn bộ $\\Omega$ là *vật chất*. Ở đây 0.69 là **năng lượng tối đẩy**. Dù tổng $\\Omega = 1$ (phẳng), thành phần đẩy này khiến vũ trụ giãn tăng tốc, không dừng. → Hình học (phẳng/cong) và số phận (giãn/co) **tách rời** khi có năng lượng tối. Đây chính là callout ⚠ ở mục 2.

### Bài 4 — Bức xạ Hawking

**Lỗ đen siêu khối lâu hơn lỗ đen sao:**

$$\\frac{10^{100}}{10^{67}} = 10^{33} \\text{ lần}$$

**So với tuổi vũ trụ hiện tại:**

$$\\frac{10^{100}}{1{,}4 \\times 10^{10}} \\approx 0{,}71 \\times 10^{90} \\approx 7 \\times 10^{89} \\text{ lần}$$

→ Thời gian để lỗ đen siêu khối bay hơi lớn gấp ~**7×10⁸⁹ lần** tuổi vũ trụ hiện nay. Lỗ đen là vật "sống lâu" nhất, nhưng vẫn không vĩnh cửu.

### Bài 5 — Phân biệt kịch bản

- (a) "năng lượng tối mạnh dần vô hạn, xé cả nguyên tử" → **Big Rip**.
- (b) "hấp dẫn thắng, co về điểm nóng đặc" → **Big Crunch**.
- (c) "giãn tăng tốc mãi, sao tắt, lỗ đen bay hơi, lạnh dần tới 0 K" → **Big Freeze / chết nhiệt**.

**Được ủng hộ nhất:** (c) **Big Freeze** — phù hợp nhất với quan sát giãn nở đang tăng tốc và mô hình năng lượng tối là hằng số vũ trụ Λ.

---

## Code & Minh họa

- **Visualization tương tác**: [visualization.html](./visualization.html) — gồm:
  - **Mô phỏng số phận $a(t)$**: slider $\\Omega_m$ và mức năng lượng tối → vẽ quỹ đạo hệ số giãn nở $a(t)$ theo thời gian, hiện rõ 3 hình dạng: co lại (Crunch), giãn tăng tốc (Freeze), bùng vô hạn (Rip).
  - **Calculator $\\Omega$ & mật độ tới hạn**: nhập $H_0$ và $\\rho$ → tính $\\rho_c$, $\\Omega$, hình học và số phận tương ứng.
  - **Dòng thời gian tương lai**: bấm qua các mốc từ nay tới chết nhiệt (ngừng tạo sao, lỗ đen bay hơi).

---

## Kết thúc lộ trình

Đây là **bài cuối** của lộ trình Thiên văn học. Cùng nhìn lại 3 tầng:

- **Tầng 1 — Hệ Mặt Trời (\`01-SolarSystem\`)**: từ thiên cầu, tọa độ, mùa, quỹ đạo Kepler, tới các thiên thể trong hệ Mặt Trời. Ta học *nhìn* và *định vị* bầu trời.
- **Tầng 2 — Sao & Thiên hà (\`02-StarsGalaxies\`)**: sao sinh-sống-chết, biểu đồ HR, tàn dư sao, Ngân Hà và các thiên hà. Ta học *vật chất phát sáng* hình thành và tiến hóa thế nào.
- **Tầng 3 — Vũ trụ học (\`03-Cosmology\`)**: vũ trụ giãn nở, Big Bang & CMB, vật chất/năng lượng tối, tổng hợp hạt nhân, cấu trúc lớn, ngoại hành tinh, tương đối & không-thời gian, và số phận vũ trụ. Ta học *toàn bộ vũ trụ* khởi đầu, vận hành và kết thúc ra sao.

Một mạch xuyên suốt: từ việc chỉ tay vào một ngôi sao trên bầu trời (Lesson 01 đầu tiên), tới việc suy diễn số phận của toàn vũ trụ tới năm $10^{100}$ (bài này). Cùng những công cụ — hấp dẫn, ánh sáng, redshift, $E = mc^2$ — lặp lại ở mọi thang.

**Gợi ý đi tiếp:**
- Muốn hiểu *vì sao* các công thức đúng (giải tích cho a(t), tích phân quỹ đạo): [\`../../../Math/\`](../../../Math/).
- Muốn nền vật lý sâu hơn (cơ học, nhiệt động, tương đối, lượng tử): [\`../../../Physics/\`](../../../Physics/), đặc biệt [\`../../../Physics/03-Optics-ModernPhysics/\`](../../../Physics/03-Optics-ModernPhysics/) cho $E = mc^2$ và vật lý hiện đại.
- Muốn định lượng độ bất định (Drake, lensing thống kê, sai số đo): [\`../../../Vectors/05-Probability/\`](../../../Vectors/05-Probability/).

Cảm ơn bạn đã đi hết lộ trình. Bầu trời, từ nay, đọc được.
`;
