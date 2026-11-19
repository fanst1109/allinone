// AUTO-GENERATED bởi tools/build-readme-data.go — KHÔNG sửa bằng tay.
// Source: Astronomy/01-SolarSystem/lesson-07-history-models/README.md
// Chạy lại: go run tools/build-readme-data.go
window.README_MD = `# Lesson 07 — Lịch sử mô hình vũ trụ: Từ địa tâm tới Newton (History of Cosmological Models)

## Mục tiêu học tập

Sau bài này bạn sẽ:

- Hiểu mô hình **địa tâm (geocentric)** của Ptolemy và bộ máy hình học của nó: **ngoại luân (epicycle)**, **hoãn luân (deferent)** — vì sao nó "chạy" được nhưng phức tạp.
- Hiểu cú lật của Copernicus: mô hình **nhật tâm (heliocentric)** đặt Mặt Trời ở tâm.
- Nắm chuỗi đóng góp: **dữ liệu chính xác của Tycho Brahe** → **ba định luật elip của Kepler** → **quan sát kính của Galileo** → **tổng hợp của Newton**.
- **Trọng tâm:** giải thích vì sao **chuyển động nghịch hành (retrograde motion)** của Sao Hỏa được giải thích **tự nhiên** bằng nhật tâm, còn địa tâm phải "vá" bằng ngoại luân.
- Đặt các mốc lịch sử vào timeline và liên hệ với các định luật đã học.

## Kiến thức tiền đề

- Ba định luật Kepler & quỹ đạo elip: [\`../lesson-04-kepler-laws/\`](../lesson-04-kepler-laws/).
- Hấp dẫn Newton & quỹ đạo: [\`../lesson-05-gravity-orbits/\`](../lesson-05-gravity-orbits/).
- Chuyển động biểu kiến trên thiên cầu: [\`../lesson-01-celestial-sphere/\`](../lesson-01-celestial-sphere/).

---

## 1. Vấn đề cần giải thích: bầu trời thực sự làm gì?

> 💡 **Trực giác / Hình dung.** Người xưa nhìn trời mỗi đêm và thấy: sao "cố định" quay đều quanh thiên cực; nhưng vài "ngôi sao" lạ (các hành tinh — tiếng Hy Lạp *planetes* = "kẻ lang thang") trôi chậm giữa các sao, và **đôi khi dừng lại, đi lùi, rồi đi tiếp**. Cái "đi lùi" đó là **chuyển động nghịch hành** — bài toán hóc búa suốt gần 2000 năm.

Mọi mô hình vũ trụ phải trả lời được 2 câu:

1. Vì sao hành tinh trôi giữa các sao theo hướng thường (thuận hành, *prograde*)?
2. Vì sao thỉnh thoảng nó **đi lùi (nghịch hành)** rồi lại tiến?

> ⚠ **Lỗi thường gặp.** "Người xưa ngu nên tin Trái Đất là tâm." Không phải. Địa tâm là kết luận **hợp lý** với dữ liệu thời đó: ta không cảm thấy Trái Đất chuyển động, và nếu Trái Đất quay quanh Mặt Trời thì lẽ ra phải thấy sao "lệch" theo mùa (thị sai — parallax). Họ không đo được thị sai (vì sao quá xa) → kết luận Trái Đất đứng yên. Sai, nhưng có lý.

> 📝 **Tóm tắt mục 1.** Câu hỏi trung tâm của 2000 năm thiên văn: giải thích chuyển động nghịch hành của các hành tinh. Mỗi mô hình được đánh giá bằng việc nó giải thích retrograde "tự nhiên" hay phải "vá".

---

## 2. Mô hình địa tâm Ptolemy: Ngoại luân & Hoãn luân

> 💡 **Trực giác.** Hãy tưởng tượng hành tinh không chạy thẳng trên một vòng tròn lớn, mà chạy trên một **vòng tròn nhỏ**, và tâm vòng nhỏ đó lại chạy trên một **vòng tròn lớn** quanh Trái Đất. Như một đứa trẻ ngồi trên con ngựa gỗ (vòng nhỏ) gắn trên cái đu quay (vòng lớn): nhìn từ xa, đôi lúc đứa trẻ có vẻ "đi lùi".

**Định nghĩa (3 phần) — Ngoại luân & Hoãn luân:**

- **(a) Là gì** — **Hoãn luân (deferent)** là vòng tròn lớn, tâm gần Trái Đất. **Ngoại luân (epicycle)** là vòng tròn nhỏ mà hành tinh chạy trên đó; tâm ngoại luân lại chạy trên hoãn luân.
- **(b) Vì sao cần** — Vòng tròn đơn quanh Trái Đất KHÔNG tạo được chuyển động nghịch hành. Ptolemy thêm ngoại luân để khi hành tinh chạy ngược trên vòng nhỏ, **tổng hợp** chuyển động làm nó "thắt nút" và đi lùi nhìn từ Trái Đất.
- **(c) Ví dụ số** — Để khớp dữ liệu, mô hình Ptolemy (thế kỷ 2) cần tới **~40 vòng** (epicycle + deferent + thêm "equant"). Càng đo chính xác, càng phải thêm vòng → ngày càng cồng kềnh.

> ❓ **Câu hỏi tự nhiên của người đọc.**
> - *"Địa tâm có dự đoán đúng không?"* — **Có**, ở mức độ đáng nể: nó dự đoán vị trí hành tinh đủ tốt cho lịch và hàng hải suốt ~1400 năm. Vấn đề không phải "sai bét" mà là "đúng nhưng phức tạp khủng khiếp và không giải thích *vì sao*".
> - *"Vậy sao lại bỏ nó?"* — Vì nó là bộ máy hình học chắp vá, không có nguyên lý vật lý; và phiên bản nhật tâm + elip đơn giản hơn nhiều mà chính xác hơn.

> 🔁 **Thực hành.** Trong mô hình Ptolemy, cái gì tạo ra chuyển động nghịch hành?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: trong mô hình Ptolemy, bộ phận nào là vòng tròn NHỎ gắn trên hoãn luân — và nó sinh chuyển động lùi khi nào?
>
> **Ngoại luân (epicycle)** — vòng tròn nhỏ. Khi hành tinh chạy về phía sau trên ngoại luân nhanh hơn tâm ngoại luân tiến trên hoãn luân, tổng hợp lại nhìn từ Trái Đất thành đi lùi.
> </details>

> 📝 **Tóm tắt mục 2.** Địa tâm dùng hoãn luân (vòng lớn) + ngoại luân (vòng nhỏ) để "vá" chuyển động nghịch hành. Chạy được nhưng cần ~40 vòng, không có nguyên lý vật lý.

---

## 3. Cú lật Copernicus: Nhật tâm (1543)

> 💡 **Trực giác.** Copernicus hỏi: nếu đặt **Mặt Trời ở tâm**, các hành tinh (gồm cả Trái Đất) quay quanh nó, thì nghịch hành có cần ngoại luân không? Câu trả lời đẹp: **không**. Nghịch hành chỉ là **ảo giác do ta nhìn từ một Trái Đất đang chuyển động** — như khi xe bạn vượt một xe chậm hơn, xe kia "có vẻ đi lùi" so với cảnh nền.

**Định nghĩa (3 phần) — Mô hình nhật tâm:**

- **(a) Là gì** — Mặt Trời ở tâm; các hành tinh quay quanh theo thứ tự khoảng cách; Trái Đất là một hành tinh chứ không phải tâm vũ trụ.
- **(b) Vì sao quan trọng** — Nó giải thích nghịch hành **không cần ngoại luân**: hành tinh ngoài (như Sao Hỏa) đi chậm hơn Trái Đất, nên khi Trái Đất "vượt" nó, Sao Hỏa có vẻ lùi lại trên nền sao. Đơn giản hóa cực mạnh.
- **(c) Ví dụ số** — Copernicus công bố *De revolutionibus* năm **1543**. Mô hình của ông vẫn dùng vòng tròn (nên còn dư ngoại luân nhỏ để khớp số liệu) — phải đợi Kepler thay tròn bằng elip mới thật gọn.

### 3.1 Vì sao nghịch hành Sao Hỏa được giải thích tự nhiên

> 💡 **Trực giác bằng đời sống.** Bạn (Trái Đất, đường trong, đi nhanh) chạy vượt một người chạy bộ (Sao Hỏa, đường ngoài, đi chậm) trên đường đua. Khi bạn tiến tới và vượt qua họ, so với hàng cây xa phía sau (các sao nền), người kia có vẻ **chậm lại, dừng, rồi lùi**, sau đó lại tiến khi bạn đã vượt xa. Đó **chính xác** là nghịch hành Sao Hỏa.

**Cơ chế bằng số (chu kỳ thật):**

- Trái Đất: chu kỳ quanh Mặt Trời = **1 năm** (vận tốc góc nhanh).
- Sao Hỏa: chu kỳ = **1,88 năm** (chậm hơn).
- Trái Đất "vượt" Sao Hỏa mỗi **chu kỳ giao hội (synodic period)**:

$$\\begin{aligned}
\\frac{1}{T_{syn}} &= \\frac{1}{T_{\\text{Đất}}} - \\frac{1}{T_{\\text{Hỏa}}} = \\frac{1}{1} - \\frac{1}{1{,}88} = 1 - 0{,}532 = 0{,}468 \\\\
T_{syn} &= \\frac{1}{0{,}468} \\approx 2{,}14 \\ \\text{năm} \\quad (\\approx 780 \\ \\text{ngày})
\\end{aligned}$$

→ Cứ ~26 tháng (≈ 2,14 năm) Sao Hỏa lại nghịch hành một lần, kéo dài khoảng **2–2,5 tháng**. Con số này khớp với quan sát thực tế.

> ⚠ **Lỗi thường gặp.** "Sao Hỏa thật sự đi lùi trên quỹ đạo." **Sai.** Sao Hỏa luôn tiến đều quanh Mặt Trời. Cái "lùi" chỉ là **biểu kiến** (apparent), do thay đổi góc nhìn từ Trái Đất đang chuyển động nhanh hơn.

> ❓ **Câu hỏi tự nhiên.**
> - *"Vì sao địa tâm cần ngoại luân mà nhật tâm thì không?"* — Vì nghịch hành trong nhật tâm là hệ quả **tự động** của hai hành tinh chuyển động với tốc độ khác nhau. Địa tâm đặt Trái Đất đứng yên, mất đi nguồn gốc tự nhiên này, nên phải bịa thêm vòng (ngoại luân) để tạo hiệu ứng.
> - *"Sao Kim (hành tinh trong) có nghịch hành không?"* — Có, nhưng cơ chế ngược: Sao Kim đi **nhanh hơn** Trái Đất và vượt Trái Đất, nên nó nghịch hành khi ở giữa Trái Đất và Mặt Trời.

> 🔁 **Thực hành.** Tính chu kỳ giao hội của Sao Mộc ($T = 11{,}86$ năm) — sau bao lâu Trái Đất lại "vượt" Sao Mộc một lần?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: công thức chu kỳ giao hội: $\\frac{1}{T_{syn}} = \\frac{1}{T_{trong}} - \\frac{1}{T_{ngoài}}$ với Trái Đất $T = 1$ năm.
>
> $\\dfrac{1}{T_{syn}} = \\dfrac{1}{1} - \\dfrac{1}{11{,}86} = 1 - 0{,}0843 = 0{,}9157$ → $T_{syn} \\approx 1{,}09 \\ \\text{năm}$ (≈ 399 ngày). Vì Sao Mộc đi rất chậm, Trái Đất gần như vượt nó mỗi năm một lần.
> </details>

> 📝 **Tóm tắt mục 3.** Nhật tâm (Copernicus, 1543) đặt Mặt Trời ở tâm. Nghịch hành = ảo giác do Trái Đất vượt hành tinh ngoài, không cần ngoại luân. Chu kỳ giao hội Sao Hỏa ~2,14 năm.

---

## 4. Tycho, Kepler, Galileo: Số liệu, Elip & Bằng chứng

### 4.1 Tycho Brahe — số liệu chính xác chưa từng có

> 💡 **Trực giác.** Trước kính thiên văn, Tycho Brahe (1546–1601) đo vị trí hành tinh bằng dụng cụ ngắm khổng lồ, chính xác tới ~**1–2 phút cung (arcminute)** — gấp ~10 lần thời đó. Dữ liệu vàng này là nền móng cho mọi thứ sau.

- **Đóng góp:** ~20 năm quan sát Sao Hỏa cực kỹ. Bản thân Tycho theo mô hình lai (Trái Đất tâm, các hành tinh quanh Mặt Trời), nhưng **dữ liệu của ông** mới là kho báu.
- **Ví dụ số:** độ chính xác ~1–2′ (so với ~10′ trước đó). Chính sai số nhỏ này khiến Kepler không thể "ép" Sao Hỏa vào vòng tròn — buộc phải nghĩ tới elip.

### 4.2 Kepler — thay vòng tròn bằng elip

Học trò của Tycho, **Johannes Kepler** (1571–1630), dùng dữ liệu Sao Hỏa và phát hiện quỹ đạo là **elip**, không phải tròn. Ba định luật (đã học ở [Lesson 04](../lesson-04-kepler-laws/)):

1. Quỹ đạo elip, Mặt Trời ở một tiêu điểm.
2. Đường nối hành tinh–Mặt Trời quét diện tích bằng nhau trong thời gian bằng nhau.
3. $T^2 = a^3$ (T năm, a AU).

**Walk-through số (verify Kepler 3, 4 hành tinh):**

| Hành tinh | a (AU) | $a^3$ | T (năm) thực | $\\sqrt{a^3}$ |
|---|---|---|---|---|
| Trái Đất | 1,00 | 1,00 | 1,00 | 1,00 ✓ |
| Sao Hỏa | 1,524 | 3,54 | 1,88 | 1,88 ✓ |
| Sao Mộc | 5,20 | 140,6 | 11,86 | 11,86 ✓ |
| Sao Thổ | 9,54 | 868,3 | 29,46 | 29,47 ✓ |

→ Mỗi dòng $\\sqrt{a^3} \\approx T$ thực — định luật 3 khớp dữ liệu thật.

### 4.3 Galileo — bằng chứng quan sát qua kính (1609–1610)

> 💡 **Trực giác.** Copernicus có ý tưởng đẹp nhưng thiếu bằng chứng "nhìn thấy". Galileo lần đầu chĩa kính lên trời và tìm được những thứ **không thể giải thích bằng địa tâm thuần túy**.

Hai quan sát then chốt:

- **4 vệ tinh Sao Mộc (1610):** Galileo thấy **4** đốm sáng quay quanh Sao Mộc (Io, Europa, Ganymede, Callisto). → Bằng chứng rằng **không phải mọi thứ đều quay quanh Trái Đất**. Đây là một "hệ Mặt Trời thu nhỏ".
- **Pha của Sao Kim:** Galileo thấy Sao Kim có **đủ các pha** (như Mặt Trăng), kể cả pha "tròn đầy" khi nhỏ (ở xa, bên kia Mặt Trời). Mô hình địa tâm Ptolemy **không tạo được** pha tròn đầy này; chỉ nhật tâm giải thích được → bằng chứng mạnh cho Sao Kim quay quanh Mặt Trời.

**4 ví dụ số (mốc & con số Galileo):**

| Quan sát | Năm | Con số |
|---|---|---|
| 4 vệ tinh Sao Mộc | 1610 | 4 vệ tinh (nay biết Sao Mộc có 90+) |
| Pha Sao Kim | 1610 | đủ chu kỳ pha, khớp chu kỳ giao hội ~584 ngày |
| Núi & hố trên Mặt Trăng | 1609 | trời không "hoàn hảo" như Aristotle nói |
| Vết đen Mặt Trời | 1611 | Mặt Trời tự quay ~27 ngày |

> ⚠ **Lỗi thường gặp.** "Galileo phát minh kính thiên văn." Không — kính ra đời ở Hà Lan (~1608); Galileo cải tiến và là người đầu tiên dùng nó **một cách hệ thống cho thiên văn**.

> 🔁 **Thực hành.** Vì sao việc Sao Kim có pha "tròn đầy" lại bác bỏ địa tâm Ptolemy?
>
> <details><summary>Đáp án</summary>
>
> **Hướng dẫn**: trong mô hình Ptolemy, Sao Kim bị giữ GIỮA Trái Đất và Mặt Trời — từ vị trí đó ta thấy được tối đa pha nào?
>
> Trong mô hình Ptolemy, Sao Kim luôn nằm giữa Trái Đất và Mặt Trời (trên ngoại luân ở phía Mặt Trời), nên ta chỉ thấy được pha lưỡi liềm — không bao giờ thấy pha tròn đầy. Quan sát thấy pha tròn đầy ⇒ Sao Kim phải đi quanh Mặt Trời (qua cả phía bên kia), tức nhật tâm.
> </details>

### 4.4 Newton — tổng hợp tất cả (1687)

**Isaac Newton** (*Principia*, 1687) chỉ ra: cả ba định luật Kepler là **hệ quả** của một nguyên lý duy nhất — **định luật vạn vật hấp dẫn** $F = \\dfrac{G \\cdot m_1 \\cdot m_2}{r^2}$ (xem [Lesson 05](../lesson-05-gravity-orbits/)). Cùng một lực kéo quả táo rơi cũng giữ Mặt Trăng trên quỹ đạo. Đây là lần đầu vật lý mặt đất và vật lý bầu trời **thống nhất**.

> 📝 **Tóm tắt mục 4.** Tycho (số liệu ~1′) → Kepler (elip, 3 định luật) → Galileo (vệ tinh Mộc, pha Sao Kim — bằng chứng quan sát) → Newton (hấp dẫn giải thích vì sao Kepler đúng). Chuỗi này biến nhật tâm từ "ý tưởng đẹp" thành "khoa học có nền tảng".

---

## 5. Timeline tổng hợp

| Năm | Người | Đóng góp |
|---|---|---|
| ~150 | Ptolemy | Địa tâm + ngoại luân (Almagest) |
| 1543 | Copernicus | Nhật tâm (De revolutionibus) |
| 1546–1601 | Tycho Brahe | Số liệu chính xác ~1–2′ |
| 1609 | Kepler | Định luật 1 & 2 (elip, diện tích) |
| 1609–1610 | Galileo | Kính: 4 vệ tinh Mộc, pha Sao Kim |
| 1619 | Kepler | Định luật 3 ($T^2 = a^3$) |
| 1687 | Newton | Hấp dẫn thống nhất tất cả |

> 📝 **Tóm tắt toàn bài.**
> - Câu hỏi 2000 năm: giải thích **nghịch hành**.
> - Địa tâm "vá" bằng **ngoại luân** (~40 vòng); nhật tâm giải thích **tự nhiên** (Trái Đất vượt hành tinh ngoài).
> - Chuỗi: Tycho (số liệu) → Kepler (elip) → Galileo (bằng chứng) → Newton (hấp dẫn).

---

## Bài tập

1. **Chu kỳ giao hội Sao Hỏa.** Trái Đất $T = 1$ năm, Sao Hỏa $T = 1{,}88$ năm. Tính chu kỳ giao hội (bao lâu Sao Hỏa nghịch hành một lần). Đổi ra ngày.

2. **Hành tinh trong.** Sao Kim có $T = 0{,}615$ năm. Tính chu kỳ giao hội với Trái Đất. (Lưu ý: với hành tinh trong, công thức là $\\dfrac{1}{T_{syn}} = \\dfrac{1}{T_{\\text{trong}}} - \\dfrac{1}{T_{\\text{Đất}}}$.)

3. **Kepler 3 ngược.** Một tiểu hành tinh có chu kỳ $T = 4$ năm. Tính bán trục lớn $a$. Nó nằm trong vành đai chính (2,2–3,3 AU) không?

4. **Đếm vòng địa tâm vs nhật tâm.** Giải thích định tính: vì sao khi đo càng chính xác, mô hình địa tâm càng phải thêm ngoại luân, còn nhật tâm + elip thì không? (≤ 5 câu.)

5. **Bằng chứng Galileo.** Liệt kê 2 quan sát của Galileo và giải thích mỗi cái bác bỏ điều gì của địa tâm.

---

## Lời giải chi tiết

### Bài 1 — Chu kỳ giao hội Sao Hỏa

**Cách tiếp cận:** với hành tinh ngoài, $\\dfrac{1}{T_{syn}} = \\dfrac{1}{T_{\\text{Đất}}} - \\dfrac{1}{T_{\\text{ngoài}}}$.

$$\\begin{aligned}
\\frac{1}{T_{syn}} &= \\frac{1}{1} - \\frac{1}{1{,}88} = 1 - 0{,}5319 = 0{,}4681 \\\\
T_{syn} &= \\frac{1}{0{,}4681} \\approx 2{,}136 \\ \\text{năm}
\\end{aligned}$$

Đổi ra ngày: $2{,}136 \\times 365{,}25 \\approx 780 \\ \\text{ngày}$. → Sao Hỏa nghịch hành khoảng mỗi **780 ngày (≈ 26 tháng)**, khớp quan sát.

### Bài 2 — Chu kỳ giao hội Sao Kim

**Hành tinh trong** → $\\dfrac{1}{T_{syn}} = \\dfrac{1}{T_{\\text{trong}}} - \\dfrac{1}{T_{\\text{Đất}}}$.

$$\\begin{aligned}
\\frac{1}{T_{syn}} &= \\frac{1}{0{,}615} - \\frac{1}{1} = 1{,}626 - 1 = 0{,}626 \\\\
T_{syn} &= \\frac{1}{0{,}626} \\approx 1{,}598 \\ \\text{năm}
\\end{aligned}$$

Đổi ra ngày: $1{,}598 \\times 365{,}25 \\approx 584 \\ \\text{ngày}$. → Khớp với chu kỳ giao hội thực của Sao Kim ~584 ngày ✓ (đúng con số trong bảng pha Galileo).

### Bài 3 — Kepler 3 ngược

$T^2 = a^3$ ⇒ $a = T^{2/3}$.

$$a = 4^{2/3} = (4^2)^{1/3} = 16^{1/3} \\approx 2{,}52 \\ \\text{AU}$$

$a \\approx 2{,}52 \\ \\text{AU}$ nằm trong khoảng 2,2–3,3 AU → **đúng là vành đai chính**.

### Bài 4 — Vì sao địa tâm phải thêm vòng

Mô hình địa tâm tạo nghịch hành bằng cách **chồng các vòng tròn** (ngoại luân). Mỗi vòng chỉ là một xấp xỉ hình học cho chuyển động thật. Khi số liệu chính xác hơn (Tycho ~1′), sai lệch giữa vòng tròn và thực tế lộ ra, nên phải **thêm vòng mới để vá** — số vòng tăng vô hạn về nguyên tắc. Nhật tâm + elip thì khác: nó dùng đúng **hình học thật** của quỹ đạo (elip), nên không cần thêm gì khi đo chính xác hơn — sai số chỉ là sai số đo, không phải khuyết tật mô hình.

### Bài 5 — Bằng chứng Galileo

- **4 vệ tinh Sao Mộc:** chứng minh có thiên thể quay quanh một vật **không phải Trái Đất** → bác bỏ tiên đề "mọi thứ quay quanh Trái Đất" của địa tâm.
- **Pha tròn đầy của Sao Kim:** địa tâm Ptolemy (Sao Kim luôn giữa Trái Đất–Mặt Trời) chỉ cho pha lưỡi liềm; quan sát pha tròn đầy ⇒ Sao Kim đi quanh Mặt Trời (qua cả phía bên kia) → ủng hộ nhật tâm.

---

## Code & Minh họa

- **Visualization tương tác**: [visualization.html](./visualization.html) — gồm:
  - **Mô phỏng nghịch hành Sao Hỏa**: chạy đồng thời Trái Đất + Sao Hỏa quanh Mặt Trời (nhật tâm) và vẽ **đường biểu kiến của Sao Hỏa trên nền sao** — thấy rõ "nút thắt" nghịch hành xuất hiện tự nhiên khi Trái Đất vượt Sao Hỏa.
  - **So sánh địa tâm (epicycle) vs nhật tâm**: hai panel cạnh nhau cho cùng một chuyển động.
  - **Timeline tương tác**: click từng mốc (Ptolemy → Newton) để xem đóng góp.

---

## Bài tiếp theo

→ [Lesson 08 — Kính thiên văn & ánh sáng](../lesson-08-telescopes/): công cụ biến quan sát của Galileo thành khoa học hiện đại — khẩu độ, độ phân giải, phổ điện từ, kính không gian. Ta sẽ hiểu vì sao kính lớn "thấy" được nhiều hơn.

**Tham khảo chéo:** định luật Kepler → [\`../lesson-04-kepler-laws/\`](../lesson-04-kepler-laws/); hấp dẫn Newton → [\`../lesson-05-gravity-orbits/\`](../lesson-05-gravity-orbits/).
`;
