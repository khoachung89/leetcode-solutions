# Chương 12. Ma trận, khoảng và mô phỏng

Chương này gom ba nhóm bài có chung một tinh thần: **không cần cấu trúc dữ liệu cao siêu, nhưng cần quản lý chỉ số thật cẩn thận**.

- **Ma trận:** xoay, lật, đọc theo đường xoắn ốc. Mấu chốt là tìm công thức biến đổi tọa độ `(i, j)` hoặc tìm biên của vùng đang xử lý.
- **Khoảng (interval):** gộp, chèn, giao các đoạn `[start, end]`. Mấu chốt gần như luôn là **sắp xếp theo điểm đầu**, sau đó một lượt quét là đủ.
- **Mô phỏng:** làm đúng những gì đề mô tả, từng bước một, nhưng tổ chức trạng thái (biên, hướng đi, con trỏ) sao cho ít trường hợp đặc biệt nhất.

## Kiến thức nền

- **Ma trận `m x n`:** ô `(i, j)` là hàng `i`, cột `j`; `matrix[i][j]`. Duyệt theo hàng (row-major) là thứ tự tự nhiên.
- **Biến đổi tọa độ cơ bản trên ma trận vuông `n x n`:**
  - Chuyển vị (lật qua đường chéo chính): `(i, j) → (j, i)`.
  - Lật ngang (đảo mỗi hàng): `(i, j) → (i, n-1-j)`.
  - Lật dọc (đảo thứ tự hàng): `(i, j) → (n-1-i, j)`.
  - Xoay 90° theo chiều kim đồng hồ: `(i, j) → (j, n-1-i)` = chuyển vị rồi lật ngang.
- **Bốn biên co dần:** `top`, `bottom`, `left`, `right` đóng khung phần chưa xử lý; mỗi vòng xử lý viền ngoài rồi co cả bốn biên vào một bước.
- **Khoảng đóng `[a, b]` và `[c, d]` giao nhau** khi và chỉ khi `a ≤ d` và `c ≤ b`. Nếu đã sắp theo điểm đầu (`a ≤ c`), chỉ cần kiểm tra `c ≤ b`.
- **Sắp xếp** tốn O(n log n) và thường là bước đắt nhất của bài khoảng.

## Các mẫu tư duy thường gặp

1. **Phân rã phép biến đổi:** một phép biến đổi khó làm tại chỗ (xoay) có thể viết thành hợp của các phép dễ (chuyển vị + lật), mỗi phép chỉ là hoán đổi từng cặp ô. Ví dụ [48. Rotate Image](#p0048).
2. **Bốn biên co dần:** đọc hoặc ghi ma trận theo vòng xoắn ốc, chú ý vòng cuối chỉ còn một hàng hoặc một cột. Ví dụ [54. Spiral Matrix](#p0054), [59. Spiral Matrix II](#p0059).
3. **Sắp xếp rồi quét:** với tập khoảng lộn xộn, sắp theo điểm đầu để mọi khoảng có thể gộp với khoảng hiện tại đều đứng liền nhau. Ví dụ [56. Merge Intervals](#p0056).
4. **Quét ba pha trên dãy đã sắp:** trước / chồng lấn / sau. Khi dữ liệu đã có thứ tự, đừng sắp lại. Ví dụ [57. Insert Interval](#p0057).
5. **Đánh dấu tại chỗ:** dùng chính ma trận (hàng đầu, cột đầu) làm bộ nhớ phụ. Ví dụ [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073) ở chương 1.

```mermaid
flowchart TD
    P["Bài toán"] --> Q1{"Dữ liệu là ma trận<br/>hay danh sách khoảng?"}
    Q1 -- "Ma trận" --> Q2{"Biến đổi toàn bộ<br/>(xoay, lật)?"}
    Q2 -- "Có" --> T["Viết công thức (i, j) → (i', j')<br/>phân rã thành chuyển vị / lật"]
    Q2 -- "Không" --> Q3{"Đi theo đường đặc biệt<br/>(xoắn ốc, chéo)?"}
    Q3 -- "Có" --> B["Bốn biên co dần<br/>hoặc mảng hướng đi"]
    Q3 -- "Không" --> MK["Mô phỏng / đánh dấu tại chỗ"]
    Q1 -- "Khoảng" --> Q4{"Danh sách đã sắp<br/>và không chồng lấn?"}
    Q4 -- "Có" --> TP["Quét ba pha: trước / chồng lấn / sau<br/>O(n)"]
    Q4 -- "Không" --> SS["Sắp theo điểm đầu,<br/>rồi quét gộp O(n log n)"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 48 | [Rotate Image](#p0048) | Trung bình | Transpose, then reverse each row (in place) |
| 54 | [Spiral Matrix](#p0054) | Trung bình | Walk the outer ring with four shrinking boundaries |
| 56 | [Merge Intervals](#p0056) | Trung bình | Sort by start, then extend or open a new interval in one sweep |
| 57 | [Insert Interval](#p0057) | Trung bình | Three-phase linear scan: copy before, absorb overlaps, copy after |
| 59 | [Spiral Matrix II](#p0059) | Trung bình | Fill ring by ring with four shrinking boundaries |
| 289 | [Game of Life](#p0289) | Trung bình | In-place simulation storing the next state in a second bit |

---

## <a id="p0048"></a>48. Rotate Image

**Độ khó:** Trung bình · **Tag:** Array, Math, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/rotate-image/) · [Lời giải 4 ngôn ngữ](../../medium/0048-rotate-image/)

### Bài toán hỏi gì

Xoay một ma trận vuông `n x n` một góc 90° theo chiều kim đồng hồ, và phải thay đổi **ngay trên ma trận đã cho**, không được tạo ma trận thứ hai.

### Cách nghĩ

- **Ngây thơ:** tạo ma trận mới `res[j][n-1-i] = matrix[i][j]` rồi chép lại. Dễ, nhưng tốn O(n²) bộ nhớ phụ, vi phạm yêu cầu.
- **Bước đầu tiên luôn là viết công thức tọa độ.** Xoay theo chiều kim đồng hồ đưa ô `(i, j)` tới `(j, n-1-i)`: hàng đầu thành cột cuối, cột đầu thành hàng đầu.
- **Câu hỏi then chốt:** làm sao thực hiện phép này tại chỗ? Ghi trực tiếp `(i, j) → (j, n-1-i)` sẽ đè mất giá trị đang ở đích. Nhưng nếu phép biến đổi là **hợp của các phép "hoán đổi từng cặp"**, ta làm được tại chỗ, vì hoán đổi hai ô không làm mất gì.
- Hai phép như vậy:
  1. **Chuyển vị:** `(i, j) → (j, i)` (hoán đổi đối xứng qua đường chéo chính).
  2. **Lật ngang:** `(j, i) → (j, n-1-i)` (đảo ngược từng hàng).
  Ghép lại: `(i, j) → (j, i) → (j, n-1-i)`, đúng phép xoay.
- **Cách khác:** xoay từng nhóm 4 ô theo vòng, từ lớp ngoài vào trong. Cùng số lần di chuyển nhưng chỉ số rối hơn, dễ sai.

### Kiến thức cần có trước

- Mảng hai chiều, hoán đổi hai phần tử.
- Đảo ngược mảng tại chỗ.
- Khái niệm đường chéo chính và phép chuyển vị.

### Ý tưởng và sơ đồ

Với ma trận 3 x 3:

```mermaid
flowchart LR
    A["Ban đầu<br/>1 2 3<br/>4 5 6<br/>7 8 9"] -- "chuyển vị<br/>(i,j) ↔ (j,i)" --> B["1 4 7<br/>2 5 8<br/>3 6 9"]
    B -- "đảo từng hàng" --> C(["7 4 1<br/>8 5 2<br/>9 6 3"])
```

Bảng chọn tổ hợp cho các phép xoay khác:

```mermaid
flowchart TD
    Q{"Muốn xoay thế nào?"} -- "90° thuận chiều kim đồng hồ" --> R1["Chuyển vị, rồi đảo từng hàng"]
    Q -- "90° ngược chiều kim đồng hồ" --> R2["Chuyển vị, rồi đảo thứ tự các hàng"]
    Q -- "180°" --> R3["Đảo thứ tự các hàng,<br/>rồi đảo từng hàng"]
```

Khi chuyển vị, chỉ duyệt các ô **phía trên đường chéo** (`j > i`): nếu duyệt cả ma trận, mỗi cặp bị hoán đổi hai lần và trở về như cũ.

### Các bước giải

1. Với mọi `i` và mọi `j > i`: hoán đổi `matrix[i][j]` với `matrix[j][i]`.
2. Đảo ngược từng hàng tại chỗ.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô di chuyển một số lần không đổi.
- **Bộ nhớ:** O(1) phụ.

### Sau bài này bạn nên biết

- Mẫu **phân rã phép biến đổi**: một phép khó làm tại chỗ có thể là hợp của các phép đối xứng dễ làm tại chỗ.
- Luôn viết công thức tọa độ `(i, j) → (i', j')` trước khi code; kiểm tra bằng ô góc.
- Cạm bẫy: chuyển vị trên toàn ma trận (đổi hai lần thành không đổi), và nhầm thứ tự hai bước khiến xoay sai chiều.
- Cách này chỉ áp dụng cho ma trận vuông; ma trận chữ nhật xoay sẽ đổi kích thước nên không thể tại chỗ.

### Bài nâng cao gợi ý

- [867. Transpose Matrix](https://leetcode.com/problems/transpose-matrix/): bước chuyển vị riêng lẻ, cho cả ma trận chữ nhật (cần ma trận mới).
- [1886. Determine Whether Matrix Can Be Obtained By Rotation](https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/): áp dụng phép xoay nhiều lần rồi so sánh.
- [54. Spiral Matrix](#p0054): cũng xử lý ma trận theo từng lớp (vòng) từ ngoài vào trong.
- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): một bài "tại chỗ" khác trên ma trận, dùng hàng và cột đầu làm bộ nhớ đánh dấu.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)
- [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064) (Array, Matrix)

---

## <a id="p0054"></a>54. Spiral Matrix

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/spiral-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/0054-spiral-matrix/)

### Bài toán hỏi gì

Đọc mọi phần tử của ma trận `m x n` theo thứ tự xoắn ốc thuận chiều kim đồng hồ: dọc hàng trên cùng, xuống cạnh phải, ngược lại hàng dưới cùng, lên cạnh trái, rồi lặp lại với vòng bên trong.

### Cách nghĩ

- **Cách 1, mô phỏng với hướng đi:** đứng ở một ô, đi theo hướng hiện tại; khi ra khỏi ma trận hoặc gặp ô đã thăm thì rẽ phải. Cần một mảng đánh dấu O(m·n), và điều kiện "đã thăm" làm code dài.
- **Câu hỏi then chốt:** phần chưa đọc có hình dạng gì? Luôn là **một hình chữ nhật** nằm giữa ma trận. Vậy chỉ cần bốn số `top`, `bottom`, `left`, `right` để mô tả nó, không cần đánh dấu từng ô.
- Mỗi vòng đọc **viền** của hình chữ nhật đó bằng bốn đường thẳng, rồi co cả bốn biên vào một bước.
- **Cạm bẫy duy nhất:** vòng cuối có thể chỉ là **một hàng** hoặc **một cột**. Khi đó hai lượt đầu (hàng trên, cột phải) đã đọc hết; hai lượt còn lại (hàng dưới, cột trái) sẽ đọc lại chính các ô đó theo chiều ngược. Nên chỉ chạy hai lượt sau khi khung cao ít nhất 2 hàng **và** rộng ít nhất 2 cột.

### Kiến thức cần có trước

- Duyệt mảng hai chiều với chỉ số hàng, cột.
- Vòng lặp `for` với khoảng tăng và giảm.

### Ý tưởng và sơ đồ

Một vòng trên ma trận 3 x 4:

```
     1   2   3   4
     5   6   7   8
     9  10  11  12
```

```mermaid
flowchart LR
    P1["Lượt 1: hàng top<br/>1 2 3 4"] --> P2["Lượt 2: cột right<br/>8 12"]
    P2 --> P3["Lượt 3: hàng bottom<br/>11 10 9"]
    P3 --> P4["Lượt 4: cột left<br/>5"]
    P4 --> SH["Co biên:<br/>top=1, bottom=1<br/>left=1, right=2"]
    SH --> P5(["Vòng trong chỉ một hàng:<br/>chỉ chạy lượt 1: 6 7"])
```

Kết quả: `1 2 3 4 8 12 11 10 9 5 6 7`. Vòng trong chỉ còn một hàng (`6 7`), nên chỉ lượt "hàng trên" chạy.

Logic một vòng:

```mermaid
flowchart TD
    L{"top ≤ bottom và left ≤ right?"} -- "Không" --> D(["Xong"])
    L -- "Có" --> T["Đọc hàng top: left → right"]
    T --> R["Đọc cột right: top+1 → bottom"]
    R --> Q{"top < bottom và left < right?"}
    Q -- "Có" --> B["Đọc hàng bottom: right-1 → left"]
    B --> LF["Đọc cột left: bottom-1 → top+1"]
    LF --> S["Co cả bốn biên vào 1"]
    Q -- "Không (chỉ một hàng/cột)" --> S
    S --> L
```

### Các bước giải

1. `top = 0`, `bottom = m - 1`, `left = 0`, `right = n - 1`.
2. Trong khi `top ≤ bottom` và `left ≤ right`: đọc bốn lượt như sơ đồ, hai lượt sau có điều kiện; rồi co biên.
3. Trả về danh sách đã đọc.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô đọc đúng một lần.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Mẫu **bốn biên co dần**: mô tả "phần chưa xử lý" bằng vài con số thay vì đánh dấu từng ô.
- Quy ước khoảng cho mỗi lượt đọc phải rõ ràng (ở đây: lượt hàng trên lấy cả hai góc, các lượt sau bỏ góc đã đọc) để không đọc trùng.
- Luôn thử: ma trận một hàng, một cột, `m ≠ n`, và ma trận có vòng cuối là một hàng hoặc một cột.

### Bài nâng cao gợi ý

- [59. Spiral Matrix II](#p0059): cùng đường xoắn ốc nhưng ghi số vào thay vì đọc ra.
- [885. Spiral Matrix III](https://leetcode.com/problems/spiral-matrix-iii/): xoắn ốc mở rộng ra ngoài, có thể đi ra khỏi lưới; dùng mảng hướng và độ dài bước tăng dần.
- [2326. Spiral Matrix IV](https://leetcode.com/problems/spiral-matrix-iv/): điền ma trận xoắn ốc từ danh sách liên kết.
- [498. Diagonal Traverse](https://leetcode.com/problems/diagonal-traverse/): một kiểu đường đi đặc biệt khác trên ma trận, đổi hướng ở biên.

### Bài liên quan (cùng tag)

- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p0056"></a>56. Merge Intervals

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Quicksort · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-intervals/) · [Lời giải 4 ngôn ngữ](../../medium/0056-merge-intervals/)

### Bài toán hỏi gì

Cho một danh sách khoảng đóng `[start, end]` theo thứ tự bất kỳ. Gộp mọi nhóm khoảng chồng lấn nhau (chạm nhau ở một đầu mút cũng tính là chồng lấn) và trả về các khoảng rời nhau sau khi gộp.

### Cách nghĩ

- **Ngây thơ:** so mọi cặp khoảng, gộp khi chồng lấn, lặp lại tới khi không còn gì để gộp. O(n²) hoặc tệ hơn, và dễ sót vì gộp hai khoảng có thể tạo ra khoảng mới chồng với khoảng thứ ba.
- **Câu hỏi then chốt:** nếu danh sách **đã sắp xếp theo điểm đầu**, một khoảng mới có thể chồng lấn với những khoảng nào trong kết quả đang dựng? Chỉ với **khoảng cuối cùng**. Lý do: mọi nhóm trước đó đều kết thúc trước khi nhóm cuối bắt đầu, mà điểm bắt đầu của nhóm cuối không lớn hơn điểm bắt đầu của khoảng hiện tại.
- Vậy sau khi sắp xếp, một lượt quét là đủ: mỗi khoảng hoặc **nối dài** khoảng cuối, hoặc **mở nhóm mới**.
- Sắp xếp biến bài toán "so mọi cặp" thành "chỉ so với người đứng ngay trước": đây là ý tưởng cốt lõi của hầu hết bài về khoảng.

### Kiến thức cần có trước

- Sắp xếp với khóa tùy chỉnh (theo phần tử đầu).
- Điều kiện hai khoảng đóng giao nhau.
- Thao tác với phần tử cuối của danh sách kết quả.

### Ý tưởng và sơ đồ

Với `[[1, 3], [8, 10], [2, 6], [15, 18]]`, sau khi sắp: `[1,3] [2,6] [8,10] [15,18]`.

```mermaid
flowchart LR
    A["[1,3]<br/>kết quả rỗng: thêm<br/>→ [1,3]"] --> B["[2,6]<br/>2 ≤ 3: nối dài<br/>→ [1,6]"]
    B --> C["[8,10]<br/>8 > 6: nhóm mới<br/>→ [1,6] [8,10]"]
    C --> D(["[15,18]<br/>15 > 10: nhóm mới<br/>→ [1,6] [8,10] [15,18]"])
```

Quyết định tại mỗi khoảng:

```mermaid
flowchart TD
    I["Khoảng [s, e] (đã sắp theo s)"] --> Q{"Kết quả khác rỗng<br/>và s ≤ last.end?"}
    Q -- "Có: chồng lấn" --> X["last.end = max(last.end, e)"]
    Q -- "Không" --> N["Thêm [s, e] làm nhóm mới"]
```

Dùng `max` vì một khoảng có thể nằm **trọn trong** khoảng trước: `[1, 10]` rồi `[2, 3]` phải giữ nguyên `[1, 10]`, không được thu về `[1, 3]`.

### Các bước giải

1. Sắp các khoảng theo điểm đầu.
2. Với mỗi `[start, end]`: nếu chồng lấn khoảng cuối của kết quả thì kéo dài điểm cuối bằng `max`; ngược lại thêm khoảng mới.
3. Trả về kết quả (đã được sắp theo điểm đầu).

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; lượt quét O(n).
- **Bộ nhớ:** O(n) cho kết quả (cộng bộ nhớ của thuật toán sắp xếp).

### Sau bài này bạn nên biết

- Mẫu **sắp xếp rồi quét**: sau khi sắp, mỗi phần tử chỉ cần so với "trạng thái cuối" thay vì với mọi phần tử khác.
- Hai lỗi kinh điển: quên `max` (khoảng lồng nhau) và nhầm `<` với `≤` (khoảng chạm nhau ở đầu mút có tính là chồng lấn hay không, đọc kỹ đề).
- Sắp theo điểm đầu để **gộp**; nhiều bài khác (chọn nhiều khoảng rời nhau nhất) lại sắp theo **điểm cuối**. Hãy hỏi mình cần thứ tự nào.

### Bài nâng cao gợi ý

- [57. Insert Interval](#p0057): danh sách đã sắp sẵn, chỉ chèn một khoảng; làm được trong O(n) không cần sắp.
- [435. Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/): xóa ít khoảng nhất để không còn chồng lấn; tham lam sắp theo điểm cuối.
- [452. Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/): cùng họ bài khoảng, sắp theo điểm cuối.
- [986. Interval List Intersections](https://leetcode.com/problems/interval-list-intersections/): giao hai danh sách khoảng đã sắp bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [75. Sort Colors](02-hai-con-tro.md#p0075) (Array, Quicksort, Sorting)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)

---

## <a id="p0057"></a>57. Insert Interval

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/insert-interval/) · [Lời giải 4 ngôn ngữ](../../medium/0057-insert-interval/)

### Bài toán hỏi gì

Cho một danh sách khoảng **đã sắp theo điểm đầu và không chồng lấn**, cùng một khoảng mới. Chèn khoảng mới vào và gộp khi cần, sao cho danh sách vẫn được sắp và không còn chồng lấn.

### Cách nghĩ

- **Ngây thơ:** thêm khoảng mới vào cuối rồi chạy lại lời giải [56. Merge Intervals](#p0056) (sắp xếp + quét). Đúng, nhưng O(n log n) và lãng phí thông tin "đã sắp sẵn".
- **Câu hỏi then chốt:** so với khoảng mới `[start, end]`, các khoảng cũ phân bố thế nào? Vì danh sách đã sắp và rời nhau, chúng chia thành **ba khối liên tiếp**:
  1. Các khoảng **kết thúc trước `start`**: không bị ảnh hưởng, đứng đầu.
  2. Các khoảng **chồng lấn** với `[start, end]` (chạm cũng tính): tất cả tan vào một khoảng duy nhất có điểm đầu nhỏ nhất và điểm cuối lớn nhất của nhóm.
  3. Các khoảng **bắt đầu sau `end`**: không bị ảnh hưởng, đứng cuối.
- Không thể có khoảng của khối 3 nằm xen giữa khối 1, vì danh sách đã sắp. Nên một lượt đi qua, chuyển pha đúng lúc, là dựng xong kết quả trong O(n).
- Đây là trường hợp "chỉ một khoảng lạ" của bài 56; tận dụng thứ tự có sẵn thay vì sắp lại.

### Kiến thức cần có trước

- [56. Merge Intervals](#p0056): điều kiện chồng lấn và cách gộp hai khoảng.
- Duyệt mảng với một con trỏ dùng chung qua nhiều vòng `while`.

### Ý tưởng và sơ đồ

Với `[[1,2], [3,5], [6,7], [8,10], [12,16]]` và khoảng mới `[4, 8]`:

```mermaid
flowchart LR
    subgraph P1["Pha 1: trước"]
        A["[1,2]<br/>2 < 4: chép"]
    end
    subgraph P2["Pha 2: chồng lấn"]
        B["[3,5] → [3,8]"] --> C["[6,7] → [3,8]"] --> D["[8,10] → [3,10]"]
    end
    subgraph P3["Pha 3: sau"]
        E["[12,16]<br/>12 > 10: chép"]
    end
    A --> B
    D --> M["thêm [3,10]"] --> E
```

Kết quả: `[[1,2], [3,10], [12,16]]`.

```mermaid
stateDiagram-v2
    Truoc: Pha 1 - chép (cur.end < start)
    ChongLan: Pha 2 - gộp (cur.start ≤ end)
    Sau: Pha 3 - chép phần còn lại
    [*] --> Truoc
    Truoc --> Truoc: cur.end < start
    Truoc --> ChongLan: ngược lại
    ChongLan --> ChongLan: cur.start ≤ end, mở rộng [start, end]
    ChongLan --> Sau: thêm [start, end]
    Sau --> [*]
```

Điều kiện ở pha 2 chỉ cần `cur.start ≤ end` vì mọi khoảng tới được pha này đều đã thỏa `cur.end ≥ start`; hai điều kiện cùng nhau đúng là điều kiện chồng lấn.

### Các bước giải

1. Chép các khoảng có `end < start` vào kết quả.
2. Trong khi khoảng hiện tại có `start ≤ end` (của khoảng mới): mở rộng `start = min(...)`, `end = max(...)`.
3. Thêm `[start, end]`.
4. Chép mọi khoảng còn lại.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(n) cho kết quả.

### Sau bài này bạn nên biết

- Khi dữ liệu **đã có thứ tự**, hãy khai thác nó; đừng sắp lại theo phản xạ.
- Mẫu **quét nhiều pha** với một con trỏ chung: mỗi vòng `while` xử lý một khối liên tiếp.
- Các trường hợp góc: danh sách rỗng, khoảng mới nằm trước tất cả, sau tất cả, hoặc nuốt trọn tất cả.
- Nếu cần nhanh hơn để tìm vị trí, có thể dùng tìm kiếm nhị phân cho pha 1, nhưng tổng vẫn O(n) vì phải dựng mảng kết quả.

### Bài nâng cao gợi ý

- [56. Merge Intervals](#p0056): phiên bản tổng quát, dữ liệu chưa sắp.
- [352. Data Stream as Disjoint Intervals](https://leetcode.com/problems/data-stream-as-disjoint-intervals/): chèn liên tục nhiều điểm, cần cấu trúc có thứ tự (cây cân bằng) để mỗi lần chèn nhanh.
- [715. Range Module](https://leetcode.com/problems/range-module/): thêm, xóa, truy vấn khoảng liên tục; mở rộng trực tiếp của ý tưởng ba khối.
- [986. Interval List Intersections](https://leetcode.com/problems/interval-list-intersections/): quét song song hai danh sách khoảng đã sắp.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0059"></a>59. Spiral Matrix II

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/spiral-matrix-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0059-spiral-matrix-ii/)

### Bài toán hỏi gì

Dựng một ma trận `n x n` chứa các số từ `1` tới `n²`, đặt theo thứ tự xoắn ốc thuận chiều kim đồng hồ bắt đầu từ góc trên trái.

### Cách nghĩ

- **Nhận ra bài cũ:** đây chính là [54. Spiral Matrix](#p0054) chạy ngược. Bài 54 đi theo đường xoắn ốc và **đọc** giá trị; bài này đi theo cùng đường đó và **ghi** một bộ đếm tăng dần. Thứ tự đi không đổi, chỉ đổi việc làm tại mỗi ô.
- Vậy dùng lại nguyên khung **bốn biên co dần**: `top`, `bottom`, `left`, `right` đóng khung phần chưa điền; mỗi vòng điền viền ngoài bằng bốn lượt thẳng rồi co biên.
- **Đơn giản hơn bài 54 một chút:** vì ma trận vuông, khung luôn vuông, nên điều kiện vòng lặp chỉ cần `top ≤ bottom`. Trường hợp đặc biệt duy nhất là **ô trung tâm** khi `n` lẻ: khung chỉ còn một ô, lượt đầu đã điền nó, phải bỏ qua lượt hàng dưới và cột trái (`top < bottom` sai).
- Cách mô phỏng bằng hướng đi cũng tự nhiên ở bài này: ô "đã thăm" chính là ô khác 0, không cần mảng đánh dấu riêng. Nhưng cách bốn biên vẫn ít điều kiện hơn.

### Kiến thức cần có trước

- [54. Spiral Matrix](#p0054): duyệt xoắn ốc bằng bốn biên.
- Tạo ma trận hai chiều (chú ý trong Python không dùng `[[0] * n] * n` vì các hàng sẽ là cùng một đối tượng).

### Ý tưởng và sơ đồ

Kết quả với `n = 3`; các số đi theo đúng đường xoắn ốc:

```
    1  2  3
    8  9  4
    7  6  5
```

```mermaid
flowchart LR
    V1["Vòng 1, lượt hàng top<br/>ghi 1 2 3"] --> V2["lượt cột right<br/>ghi 4 5"]
    V2 --> V3["lượt hàng bottom<br/>ghi 6 7"]
    V3 --> V4["lượt cột left<br/>ghi 8"]
    V4 --> V5["Co biên: khung 1 x 1 ở giữa"]
    V5 --> V6(["Vòng 2: chỉ lượt hàng top<br/>ghi 9, bỏ hai lượt sau"])
```

Với `n` chẵn, vòng cuối là khung 2 x 2, đủ bốn lượt và không có ô trung tâm riêng.

### Các bước giải

1. Tạo ma trận `n x n` toàn 0; `top = left = 0`, `bottom = right = n - 1`, `value = 1`.
2. Trong khi `top ≤ bottom`:
   - Điền hàng `top` từ `left` tới `right`.
   - Điền cột `right` từ `top + 1` tới `bottom`.
   - Nếu `top < bottom`: điền hàng `bottom` từ `right - 1` về `left`, rồi cột `left` từ `bottom - 1` lên `top + 1`.
   - Co cả bốn biên.
   Mỗi lần ghi dùng `value` rồi tăng nó.
3. Trả về ma trận.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô ghi một lần.
- **Bộ nhớ:** O(1) ngoài ma trận kết quả.

### Sau bài này bạn nên biết

- Nhận ra **"bài ngược"** của một bài đã biết (đọc ↔ ghi, mã hóa ↔ giải mã) giúp tái dùng nguyên khung lời giải.
- Ma trận vuông làm điều kiện biên đơn giản hơn ma trận chữ nhật; vẫn phải xử lý ô trung tâm khi `n` lẻ.
- Kiểm tra nhanh: ô cuối cùng được ghi phải là `n²`; nếu bộ đếm vượt quá, bạn đang ghi trùng.

### Bài nâng cao gợi ý

- [54. Spiral Matrix](#p0054): đọc ma trận chữ nhật theo xoắn ốc, có thêm trường hợp một hàng hoặc một cột.
- [885. Spiral Matrix III](https://leetcode.com/problems/spiral-matrix-iii/): xoắn ốc mở rộng từ một điểm bất kỳ, độ dài mỗi cạnh tăng dần.
- [2326. Spiral Matrix IV](https://leetcode.com/problems/spiral-matrix-iv/): điền xoắn ốc từ danh sách liên kết, ô thừa điền -1.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p0289"></a>289. Game of Life

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/game-of-life/) · [Lời giải 4 ngôn ngữ](../../medium/0289-game-of-life/)

### Bài toán hỏi gì

Cho một lưới 0/1 (0 là ô chết, 1 là ô sống), tính trạng thái của **thế hệ kế tiếp** trong trò chơi Game of Life của Conway và ghi đè lên chính lưới đó. Trạng thái mới của mỗi ô phụ thuộc vào trạng thái hiện tại của nó và số ô sống trong tám ô lân cận.

### Cách nghĩ

- **Cách thẳng thắn:** sao chép lưới, đọc từ bản sao, ghi vào lưới gốc. Đúng, O(mn) bộ nhớ phụ.
- **Vì sao không ghi đè trực tiếp được?** Mọi ô phải cập nhật **đồng thời**. Nếu ghi trạng thái mới cho ô `(0, 0)` ngay, thì khi tính ô `(0, 1)` ta sẽ đếm nhầm trạng thái mới của hàng xóm.
- **Câu hỏi mở khóa:** *"Có thể cất cả trạng thái cũ lẫn mới trong cùng một ô không?"* Ô chỉ cần 1 bit nhưng là cả một số nguyên. Dùng **bit 0** cho trạng thái hiện tại, **bit 1** cho trạng thái kế tiếp. Khi đếm hàng xóm chỉ đọc `cell & 1`, nên phần ta đã ghi vào bit 1 không gây nhiễu.
- Cuối cùng một lượt dịch phải `cell >>= 1` biến trạng thái mới thành trạng thái hiện tại.
- **Rút gọn luật:** thay vì bốn luật rời rạc, chỉ cần một điều kiện: ô sống ở thế hệ sau **khi và chỉ khi** có đúng 3 hàng xóm sống, hoặc đang sống và có đúng 2 hàng xóm sống.
- Đây cùng tinh thần với [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): muốn làm tại chỗ thì tìm "chỗ trống" trong chính dữ liệu để cất thông tin phụ.

### Kiến thức cần có trước

- Duyệt ma trận và tám hướng lân cận, cắt theo biên lưới.
- Phép toán bit cơ bản: `&`, `|`, `>>`.
- Ý tưởng mã hóa thông tin phụ ngay trong ma trận: [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073).

### Ý tưởng và sơ đồ

Hai bit trong mỗi ô cho bốn trạng thái trung gian:

```mermaid
flowchart LR
    A["0 = 00<br/>chết → chết"] --- B["1 = 01<br/>sống → chết"]
    B --- C["2 = 10<br/>chết → sống"]
    C --- D["3 = 11<br/>sống → sống"]
```

Quy trình cho một ô trong lượt 1:

```mermaid
flowchart TD
    S["Ô (i, j)"] --> C["live = tổng (board[r][c] & 1)<br/>của tối đa 8 hàng xóm"]
    C --> Q1{"live == 3?"}
    Q1 -- "Có" --> SET["board[i][j] |= 2"]
    Q1 -- "Không" --> Q2{"live == 2 và<br/>board[i][j] & 1 == 1?"}
    Q2 -- "Có" --> SET
    Q2 -- "Không" --> KEEP["Giữ nguyên (bit 1 = 0: chết ở thế hệ sau)"]
    SET --> N(["Sang ô tiếp theo"])
    KEEP --> N
```

Ví dụ hàng `[1, 1, 1]` (lưới 1×3): hai ô ở mép chỉ có 1 hàng xóm sống nên chết; ô giữa có 2 hàng xóm và đang sống nên sống tiếp. Kết quả `[0, 1, 0]`.

### Các bước giải

1. Với mỗi ô `(i, j)`, đếm `live` bằng cách cộng `board[r][c] & 1` trên các ô trong khung 3×3 quanh nó (trừ chính nó, trong biên lưới).
2. Nếu `live == 3`, hoặc `live == 2` và ô đang sống, đặt bit 1: `board[i][j] |= 2`.
3. Sau khi xong toàn lưới, duyệt lại và gán `board[i][j] >>= 1`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô xem tối đa 8 hàng xóm.
- **Bộ nhớ:** O(1) bộ nhớ phụ.

### Sau bài này bạn nên biết

- Mô phỏng "cập nhật đồng thời" cần tách **đọc trạng thái cũ** và **ghi trạng thái mới**; nếu không có bản sao thì mã hóa cả hai vào cùng một ô.
- Kỹ thuật **trạng thái trung gian** (dùng bit, số âm, hay giá trị đặc biệt như 2, 3) áp dụng được cho nhiều bài ma trận tại chỗ.
- Cẩn thận biên: dùng `max(0, i - 1)` và `min(m, i + 2)` gọn hơn tám câu `if`.
- Nhớ loại trừ chính ô đang xét khi đếm hàng xóm, lỗi rất hay gặp.
- Nếu lưới vô hạn hoặc rất thưa, nên lưu tập các ô sống thay vì cả ma trận.

### Bài nâng cao gợi ý

- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): dùng hàng và cột đầu làm vùng đánh dấu để làm tại chỗ.
- [48. Rotate Image](#p0048): một phép biến đổi ma trận tại chỗ khác, xoay bằng chuyển vị rồi lật.
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): duyệt lân cận trên lưới, nhưng lan truyền bằng DFS/BFS.
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130): đánh dấu tạm các ô bằng một giá trị đặc biệt rồi khôi phục, cùng tinh thần trạng thái trung gian.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)
