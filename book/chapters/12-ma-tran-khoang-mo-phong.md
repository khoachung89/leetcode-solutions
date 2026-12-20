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
| 352 | [Data Stream as Disjoint Intervals](#p0352) | Khó | Sorted list of disjoint intervals, binary search and merge with neighbours |
| 363 | [Max Sum of Rectangle No Larger Than K](#p0363) | Khó | Row band compression + sorted prefix sums with binary search |
| 391 | [Perfect Rectangle](#p0391) | Khó | Area sum plus odd-corner set |
| 412 | [Fizz Buzz](#p0412) | Dễ | Simulation by concatenating labels |
| 419 | [Battleships in a Board](#p0419) | Trung bình | Count ship heads in one pass |
| 495 | [Teemo Attacking](#p0495) | Dễ | Add the non-overlapping part of each interval |
| 498 | [Diagonal Traverse](#p0498) | Trung bình | Walk diagonals by r + c, alternating direction |
| 529 | [Minesweeper](#p0529) | Trung bình | BFS flood fill that stops at numbered squares |
| 566 | [Reshape the Matrix](#p0566) | Dễ | Row-major index mapping |
| 661 | [Image Smoother](#p0661) | Dễ | Clamp the 3x3 neighbourhood to the grid and average it |
| 674 | [Longest Continuous Increasing Subsequence](#p0674) | Dễ | One pass tracking the length of the current rising run |
| 715 | [Range Module](#p0715) | Khó | Sorted disjoint intervals, merge on add and split on remove |
| 729 | [My Calendar I](#p0729) | Trung bình | Sorted disjoint intervals, binary search for the neighbours |
| 731 | [My Calendar II](#p0731) | Trung bình | Keep bookings and their pairwise overlaps; reject anything touching an overlap |
| 733 | [Flood Fill](#p0733) | Dễ | Iterative DFS on the grid |
| 766 | [Toeplitz Matrix](#p0766) | Dễ | Compare each cell with its upper-left neighbour |
| 794 | [Valid Tic-Tac-Toe State](#p0794) | Trung bình | Check move counts against who has a winning line |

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

- [782. Transform to Chessboard](05-toan-va-bit.md#p0782) (Array, Math, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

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
- [498. Diagonal Traverse](#p0498): một kiểu đường đi đặc biệt khác trên ma trận, đổi hướng ở biên.

### Bài liên quan (cùng tag)

- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)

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
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): xóa ít khoảng nhất để không còn chồng lấn; tham lam sắp theo điểm cuối.
- [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452): cùng họ bài khoảng, sắp theo điểm cuối.
- [986. Interval List Intersections](https://leetcode.com/problems/interval-list-intersections/): giao hai danh sách khoảng đã sắp bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [75. Sort Colors](02-hai-con-tro.md#p0075) (Array, Quicksort, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Quicksort, Sorting)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)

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
- [352. Data Stream as Disjoint Intervals](#p0352): chèn liên tục nhiều điểm, cần cấu trúc có thứ tự (cây cân bằng) để mỗi lần chèn nhanh.
- [715. Range Module](#p0715): thêm, xóa, truy vấn khoảng liên tục; mở rộng trực tiếp của ý tưởng ba khối.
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
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)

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
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)

---

## <a id="p0352"></a>352. Data Stream as Disjoint Intervals

**Độ khó:** Khó · **Tag:** Hash Table, Binary Search, Union-Find, Design, Data Stream, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/data-stream-as-disjoint-intervals/) · [Lời giải 4 ngôn ngữ](../../hard/0352-data-stream-as-disjoint-intervals/)

### Bài toán hỏi gì

Thiết kế lớp `SummaryRanges` nhận dần các số nguyên không âm (`addNum`) và, khi được hỏi (`getIntervals`), mô tả mọi số đã nhận dưới dạng danh sách các đoạn `[đầu, cuối]` gồm số liên tiếp, rời nhau và sắp tăng dần.

### Cách nghĩ

- **Ngây thơ:** lưu tập các số; mỗi lần hỏi thì sắp xếp rồi gom số liên tiếp. Thêm O(1) nhưng hỏi O(n log n) (hoặc O(miền giá trị) nếu dùng mảng đánh dấu). Tệ khi hỏi nhiều.
- **Đổi góc nhìn:** thay vì tính lại đáp án mỗi lần hỏi, hãy **giữ chính đáp án luôn đúng**: một danh sách đoạn sắp theo đầu, không chồng nhau và **không chạm nhau** (hai đoạn chạm nhau đã được gộp).
- **Câu hỏi mở khóa:** *"Một số mới `v` có thể ảnh hưởng tới những đoạn nào?"* Chỉ hai đoạn: đoạn cuối cùng bắt đầu `<= v` (gọi là L) và đoạn đầu tiên bắt đầu `> v` (gọi là R). Mọi đoạn khác cách `v` ít nhất 2. Tìm R bằng **tìm nhị phân**, L nằm ngay trước.
- Còn lại là phân tích đủ năm trường hợp: đã nằm trong L; nối được cả L và R (gộp làm một); chỉ nối L; chỉ nối R; đứng riêng (chèn `[v, v]`).
- Câu hỏi mở rộng của đề: nhiều lần gộp, ít đoạn phân biệt. Khi đó danh sách đoạn rất ngắn nên cách này rất nhanh. Dùng cây cân bằng (ordered map) sẽ làm thao tác chèn/xóa cũng O(log k); repo dùng mảng để bốn ngôn ngữ cùng một thuật toán.

### Kiến thức cần có trước

- Tìm nhị phân cận trên / cận dưới: [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Bài toán đoạn: [56. Merge Intervals](#p0056), [57. Insert Interval](#p0057), [228. Summary Ranges](01-mang-va-bang-bam.md#p0228).
- Thiết kế cấu trúc dữ liệu duy trì bất biến (xem [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146)).

### Ý tưởng và sơ đồ

Năm trường hợp khi thêm `v`:

```mermaid
flowchart TD
    A["Tìm i: đoạn đầu tiên có đầu > v<br/>L = i - 1, R = i"] --> B{"L tồn tại và cuối L >= v ?"}
    B -- "Có" --> X(["Đã có, không đổi"])
    B -- "Không" --> C{"cuối L = v - 1<br/>và đầu R = v + 1 ?"}
    C -- "Có" --> M["Gộp: cuối L = cuối R<br/>xóa R"]
    C -- "Không" --> D{"cuối L = v - 1 ?"}
    D -- "Có" --> EL["Kéo dài L đến v"]
    D -- "Không" --> E{"đầu R = v + 1 ?"}
    E -- "Có" --> ER["Kéo đầu R về v"]
    E -- "Không" --> N["Chèn [v, v] tại i"]
```

Chạy với chuỗi thêm `1, 3, 7, 2, 6`:

```mermaid
flowchart LR
    A["+1: [1,1]"] --> B["+3: [1,1] [3,3]"]
    B --> C["+7: [1,1] [3,3] [7,7]"]
    C --> D["+2: nối cả hai bên<br/>[1,3] [7,7]"]
    D --> E["+6: nối R<br/>[1,3] [6,7]"]
```

### Các bước giải

1. Giữ danh sách đoạn sắp theo đầu.
2. `addNum(v)`: tìm nhị phân `i` là đoạn đầu tiên có đầu `> v`, `left = i - 1`.
3. Nếu `left` tồn tại và cuối của nó `>= v`: kết thúc.
4. Tính `joinLeft` (cuối `left` = `v - 1`) và `joinRight` (đầu `i` = `v + 1`), áp dụng trường hợp tương ứng: gộp, kéo dài trái, kéo dài phải, hoặc chèn mới.
5. `getIntervals()`: trả về bản sao danh sách.

### Độ phức tạp

- **Thời gian:** `addNum` O(log k) để tìm và O(k) trong trường hợp xấu để chèn/xóa trong mảng; `getIntervals` O(k), với k là số đoạn.
- **Bộ nhớ:** O(k).

### Sau bài này bạn nên biết

- Bài thiết kế thường xoay quanh câu hỏi: **giữ bất biến gì** để thao tác truy vấn trở nên rẻ?
- Với tập đoạn rời nhau đã sắp, một phần tử mới chỉ tương tác với **hai hàng xóm**: tìm nhị phân rồi xét cục bộ.
- Khi liệt kê trường hợp, kiểm tra "đã nằm trong đoạn" **trước tiên**, nếu không số lặp lại sẽ tạo đoạn trùng.
- Trả về **bản sao** để người gọi không làm hỏng trạng thái bên trong.

### Bài nâng cao gợi ý

- [57. Insert Interval](#p0057): chèn một đoạn vào danh sách đoạn đã sắp, cùng tư duy hàng xóm.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): tìm dãy số liên tiếp dài nhất, có thể giải bằng set hoặc union-find.
- [715. Range Module](#p0715): thêm/xóa/truy vấn các đoạn tùy ý, cần ordered map.
- [2276. Count Integers in Intervals](https://leetcode.com/problems/count-integers-in-intervals/): thêm đoạn và đếm số nguyên được phủ.

### Bài liên quan (cùng tag)

- [729. My Calendar I](#p0729) (Binary Search, Design, Ordered Set)
- [731. My Calendar II](#p0731) (Binary Search, Design, Ordered Set)
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732) (Binary Search, Design, Ordered Set)
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128) (Hash Table, Union-Find)
- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146) (Design, Hash Table)
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208) (Design, Hash Table)

---

## <a id="p0363"></a>363. Max Sum of Rectangle No Larger Than K

**Độ khó:** Khó · **Tag:** Array, Binary Search, Matrix, Prefix Sum, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/) · [Lời giải 4 ngôn ngữ](../../hard/0363-max-sum-of-rectangle-no-larger-than-k/)

### Bài toán hỏi gì

Cho một lưới số nguyên (có thể âm) và một ngưỡng `k`. Trong mọi hình chữ nhật con có cạnh song song với lưới, tìm tổng lớn nhất mà **không vượt quá** `k`. Đề đảm bảo luôn có ít nhất một hình chữ nhật thỏa mãn.

### Cách nghĩ

- **Vét cạn:** chọn hai hàng và hai cột là O(m²n²) hình chữ nhật; nếu tính tổng bằng mảng tổng tiền tố 2D thì mỗi hình chữ nhật O(1), tổng cộng O(m²n²). Với lưới 100 × 100 đó là 10⁸, chạy được nhưng sát nút, và không cho ta bài học gì mới.
- **Giảm chiều:** cố định **hàng trên** và **hàng dưới**. Cộng dồn từng cột trong dải hàng đó, ta được một mảng một chiều `sums`. Mọi hình chữ nhật nằm trong dải chính là một **đoạn con liên tiếp** của `sums`. Bài 2D biến thành bài 1D: *"đoạn con có tổng lớn nhất nhưng không vượt quá k"*.
- **Vì sao không dùng Kadane?** Kadane ([53. Maximum Subarray](10-quy-hoach-dong.md#p0053)) chọn tham lam "bỏ phần tiền tố âm". Khi có thêm điều kiện `<= k`, một đoạn có tổng lớn hơn có thể bị loại, nên lựa chọn tham lam không còn đúng.
- **Câu hỏi mở khóa:** tổng đoạn `(i, j]` là `P[j] - P[i]` với `P` là tổng tiền tố. Ta muốn `P[j] - P[i] <= k`, tức là `P[i] >= P[j] - k`, và muốn hiệu càng lớn càng tốt, tức `P[i]` **càng nhỏ càng tốt**. Vậy tại mỗi `j`, câu hỏi là: *"trong các tiền tố đã gặp, giá trị nhỏ nhất mà vẫn `>= P[j] - k` là bao nhiêu?"*. Đó là truy vấn **cận dưới (lower bound)** trên một tập **có thứ tự**.
- **Chọn chiều nào để cố định?** Số dải là bình phương của chiều được cố định, nên cố định chiều **ngắn hơn** và quét chiều dài hơn (chuyển vị lưới nếu cần). Đây chính là câu hỏi follow-up của đề khi số hàng lớn hơn nhiều số cột.

### Kiến thức cần có trước

- Tổng tiền tố một chiều và cách tính tổng đoạn bằng hiệu hai tiền tố ([53. Maximum Subarray](10-quy-hoach-dong.md#p0053), [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560)).
- Tìm nhị phân cận dưới trên mảng đã sắp xếp ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)).
- Tập có thứ tự (ordered set): `SortedList` trong Python, `SortedSet` trong C#, hoặc tự duy trì mảng đã sắp xếp.

### Ý tưởng và sơ đồ

Toàn bộ thuật toán là hai lớp: lớp ngoài nén dải hàng thành mảng, lớp trong giải bài 1D có ràng buộc.

```mermaid
flowchart TD
    A["Chọn hàng trên top"] --> B["Chọn hàng dưới bottom >= top"]
    B --> C["sums[c] += matrix[bottom][c]<br/>(dải top..bottom thành mảng 1D)"]
    C --> D["Bài 1D: đoạn con có tổng lớn nhất <= k"]
    D --> E{"best == k?"}
    E -- "Có" --> R(["Trả về k ngay"])
    E -- "Không" --> B
```

Bài 1D với `sums = [2, 2, -1]`, `k = 3`. Tập `seen` giữ các tiền tố đã gặp, luôn được sắp xếp:

```mermaid
flowchart LR
    S["seen = {0}<br/>prefix = 0"] --> X1["x = 2, prefix = 2<br/>cần >= -1: lấy 0<br/>ứng viên 2"]
    X1 --> X2["seen = {0, 2}<br/>x = 2, prefix = 4<br/>cần >= 1: lấy 2<br/>ứng viên 2"]
    X2 --> X3["seen = {0, 2, 4}<br/>x = -1, prefix = 3<br/>cần >= 0: lấy 0<br/>ứng viên 3"]
    X3 --> R(["best = 3"])
```

Ở bước cuối, đoạn tốt nhất là cả mảng `[2, 2, -1]` với tổng 3; Kadane sẽ chọn `[2, 2]` (tổng 4) và rồi không biết phải lùi lại thế nào.

### Các bước giải

1. Nếu số hàng lớn hơn số cột, chuyển vị lưới để dải chạy trên chiều ngắn.
2. Với mỗi `top`, tạo mảng `sums` toàn 0; với mỗi `bottom` từ `top` trở xuống, cộng hàng `bottom` vào `sums`.
3. Với mảng `sums` hiện tại: khởi tạo `seen = [0]`, `prefix = 0`. Với mỗi phần tử `x`: `prefix += x`; tìm nhị phân phần tử đầu tiên `>= prefix - k` trong `seen`; nếu có thì `prefix - giá_trị_đó` là một ứng viên.
4. Chèn `prefix` vào `seen` đúng vị trí để giữ thứ tự.
5. Cập nhật `best`; nếu `best == k` thì dừng sớm vì không thể tốt hơn.

### Độ phức tạp

- **Thời gian:** O(m² · n log n) với tập có thứ tự cân bằng (m là chiều ngắn, n là chiều dài). Lời giải trong repo dùng mảng sắp xếp, chèn tốn O(n), nên trường hợp xấu là O(m² · n²); với lưới 100 × 100 phép chèn là dịch bộ nhớ liền khối nên vẫn rất nhanh.
- **Bộ nhớ:** O(n) cho `sums` và `seen`.

### Sau bài này bạn nên biết

- Mẫu **"cố định hai hàng, nén thành mảng 1D"** biến nhiều bài hình chữ nhật con thành bài đoạn con quen thuộc.
- Khi bài đoạn con có ràng buộc dạng `tổng <= k`, hãy viết tổng đoạn thành **hiệu hai tiền tố** rồi hỏi: *"tiền tố nào trước đây thỏa mãn và tốt nhất?"*. Câu trả lời thường là bảng băm (ràng buộc bằng) hoặc tập có thứ tự (ràng buộc bất đẳng thức).
- Nhớ đưa tiền tố `0` vào tập từ đầu, nếu không sẽ bỏ sót các đoạn bắt đầu từ vị trí đầu tiên.
- Chọn chiều ngắn để bình phương là mẹo tối ưu đơn giản nhưng hay bị quên.

### Bài nâng cao gợi ý

- [85. Maximal Rectangle](07-ngan-xep.md#p0085): hình chữ nhật toàn số 1 lớn nhất, cũng dùng mẹo cố định hàng rồi đưa về bài một chiều (histogram).
- [1074. Number of Submatrices That Sum to Target](https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/): cùng khung "nén dải hàng", nhưng ràng buộc là **bằng** nên dùng bảng băm thay cho tập có thứ tự.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố 2D, nền tảng cho lời giải vét cạn có kiểm soát.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): bài 1D gốc của mẫu "hiệu hai tiền tố".

### Bài liên quan (cùng tag)

- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Ordered Set, Prefix Sum)
- [731. My Calendar II](#p0731) (Array, Binary Search, Ordered Set, Prefix Sum)
- [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074) (Array, Binary Search, Matrix)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [240. Search a 2D Matrix II](08-tim-kiem-nhi-phan.md#p0240) (Array, Binary Search, Matrix)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Matrix, Prefix Sum)

---

## <a id="p0391"></a>391. Perfect Rectangle

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Geometry, Sweep Line · [Đề bài trên LeetCode](https://leetcode.com/problems/perfect-rectangle/) · [Lời giải 4 ngôn ngữ](../../hard/0391-perfect-rectangle/)

### Bài toán hỏi gì

Cho một danh sách hình chữ nhật có cạnh song song với trục tọa độ. Hỏi chúng có ghép lại **khít** thành đúng một hình chữ nhật lớn hay không: không có khe hở, không có chỗ chồng lên nhau.

### Cách nghĩ

- **Ngây thơ:** tô từng ô đơn vị lên lưới rồi kiểm tra mỗi ô được phủ đúng một lần. Tọa độ tới 10⁵ nên lưới có thể có 10¹⁰ ô, không khả thi.
- **Kiểm tra diện tích:** tổng diện tích các hình nhỏ phải bằng diện tích hình bao (bounding box). Điều kiện **cần** nhưng chưa **đủ**: một chỗ chồng nhau có thể "bù" đúng bằng một khe hở.
- **Câu hỏi mở khóa:** *"Trong một phép lát khít, các đỉnh (góc) của hình nhỏ trông như thế nào?"*
  - Một điểm nằm bên trong hình lớn mà là góc của hình nhỏ thì phải được **2 hoặc 4** hình nhỏ chia sẻ (hai hình nằm cạnh nhau, hoặc bốn hình gặp nhau ở một điểm). Nghĩa là nó xuất hiện **số chẵn** lần.
  - Chỉ **bốn góc của hình bao** xuất hiện đúng **một** lần.
- Vậy ta "bật tắt" (toggle) mỗi góc trong một tập hợp: gặp lần lẻ thì thêm, lần chẵn thì bỏ. Cuối cùng tập phải đúng bằng bốn góc của hình bao.
- **Vì sao hai điều kiện là đủ:** nếu có chồng lấn mà diện tích vẫn khớp thì phải có khe hở cùng diện tích; biên của vùng chồng lấn hoặc khe hở luôn tạo ra ít nhất một góc xuất hiện số lẻ lần ngoài bốn góc bao. Kiểm tra góc bắt được trường hợp mà kiểm tra diện tích bỏ sót, và ngược lại (ví dụ hai hình trùng khít nhau có tập góc đúng nhưng diện tích gấp đôi).

### Kiến thức cần có trước

- Diện tích hình chữ nhật, hình bao nhỏ nhất (min/max của tọa độ).
- Tập hợp băm với khóa là cặp tọa độ (tuple, chuỗi `"x,y"`).
- Ý tưởng "chẵn lẻ triệt tiêu" giống XOR ở [136. Single Number](05-toan-va-bit.md#p0136).

### Ý tưởng và sơ đồ

Ví dụ lát khít: hình 2×2 ghép từ hai hình 1×2 trái và phải. Góc giữa cạnh chung xuất hiện hai lần và bị triệt tiêu:

```mermaid
flowchart LR
    A["Hình A: (0,0)-(1,2)<br/>góc: (0,0) (0,2) (1,0) (1,2)"] --> T["Toggle tất cả góc"]
    B["Hình B: (1,0)-(2,2)<br/>góc: (1,0) (1,2) (2,0) (2,2)"] --> T
    T --> S["(1,0) và (1,2) gặp 2 lần → bị bỏ<br/>còn: (0,0) (0,2) (2,0) (2,2)"]
    S --> R(["Đúng bốn góc bao, diện tích 4 = 4 → true"])
```

Quy trình quyết định:

```mermaid
flowchart TD
    S["Duyệt mọi hình: cộng diện tích,<br/>cập nhật hình bao, toggle 4 góc"] --> Q1{"Tổng diện tích = diện tích hình bao?"}
    Q1 -- "Không" --> F(["false"])
    Q1 -- "Có" --> Q2{"Tập góc đúng bằng 4 góc hình bao?"}
    Q2 -- "Không" --> F
    Q2 -- "Có" --> T(["true"])
```

### Các bước giải

1. Duyệt các hình, cập nhật `minX, minY, maxX, maxY`.
2. Cộng diện tích từng hình vào `area` (dùng số nguyên 64 bit).
3. Với mỗi góc trong 4 góc: nếu đã có trong tập thì xóa, chưa có thì thêm.
4. Nếu `area` khác `(maxX - minX) · (maxY - minY)` thì trả về false.
5. Trả về true khi và chỉ khi tập có đúng 4 phần tử và đó là 4 góc của hình bao.

### Độ phức tạp

- **Thời gian:** O(n), mỗi hình xử lý hằng số thao tác trên tập băm.
- **Bộ nhớ:** O(n) cho tập góc.

### Sau bài này bạn nên biết

- Biến một bài hình học "phủ khít" thành hai **bất biến đếm**: tổng diện tích và tính chẵn lẻ của các đỉnh.
- Mẫu **toggle trong tập hợp** là phiên bản "có khóa" của XOR: thứ gì xuất hiện chẵn lần sẽ biến mất.
- Bẫy tràn số: diện tích có thể tới cỡ 4·10¹⁰, phải dùng `long` trong C#.
- Một hướng khác là **quét đường thẳng** (sweep line) với cây khoảng để phát hiện chồng lấn, mạnh hơn nhưng phức tạp hơn nhiều.

### Bài nâng cao gợi ý

- [223. Rectangle Area](05-toan-va-bit.md#p0223): diện tích hợp của hai hình chữ nhật, luyện tính phần giao.
- [836. Rectangle Overlap](https://leetcode.com/problems/rectangle-overlap/): kiểm tra hai hình chữ nhật có chồng lên nhau hay không.
- [850. Rectangle Area II](https://leetcode.com/problems/rectangle-area-ii/): diện tích hợp của nhiều hình, cần nén tọa độ hoặc quét đường thẳng.
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218): quét đường thẳng kết hợp hàng đợi ưu tiên trên các hình chữ nhật.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Geometry, Hash Table, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math)
- [335. Self Crossing](05-toan-va-bit.md#p0335) (Array, Geometry, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Hash Table, Math)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Array, Hash Table, Math)
- [447. Number of Boomerangs](01-mang-va-bang-bam.md#p0447) (Array, Hash Table, Math)

---

## <a id="p0412"></a>412. Fizz Buzz

**Độ khó:** Dễ · **Tag:** Math, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/fizz-buzz/) · [Lời giải 4 ngôn ngữ](../../easy/0412-fizz-buzz/)

### Bài toán hỏi gì

Với mỗi số từ 1 đến `n`, ghi "Fizz" nếu chia hết cho 3, "Buzz" nếu chia hết cho 5, "FizzBuzz" nếu chia hết cho cả hai, còn lại ghi chính số đó dưới dạng chuỗi.

### Cách nghĩ

- **Cách viết thường gặp:** chuỗi `if / else if` với bốn nhánh. Bẫy kinh điển: nếu kiểm tra "chia hết cho 3" **trước** "chia hết cho 15", số 15 sẽ bị gán "Fizz" và không bao giờ tới nhánh "FizzBuzz". Thứ tự các nhánh trở thành chỗ dễ sai.
- **Quan sát:** "FizzBuzz" chính là "Fizz" nối với "Buzz". Các điều kiện **độc lập** với nhau, vậy hãy xây nhãn bằng cách **nối**: chia hết cho 3 thì thêm "Fizz", chia hết cho 5 thì thêm "Buzz". Bội của 15 tự nhiên có cả hai, không cần nhánh riêng.
- Nhãn rỗng nghĩa là không có quy tắc nào khớp, khi đó in số.
- Cách nối còn dễ mở rộng: thêm quy tắc "7 → Bazz" chỉ là thêm một dòng, không phải viết lại tổ hợp các nhánh.

### Kiến thức cần có trước

- Phép chia lấy dư `%`.
- Nối chuỗi, chuyển số thành chuỗi.

### Ý tưởng và sơ đồ

Xây nhãn cho mỗi số:

```mermaid
flowchart TD
    I["Số i"] --> W["word = ''"]
    W --> Q3{"i % 3 == 0?"}
    Q3 -- "Có" --> F["word += 'Fizz'"]
    Q3 -- "Không" --> Q5
    F --> Q5{"i % 5 == 0?"}
    Q5 -- "Có" --> B["word += 'Buzz'"]
    Q5 -- "Không" --> E
    B --> E{"word rỗng?"}
    E -- "Có" --> N(["Ghi str(i)"])
    E -- "Không" --> O(["Ghi word"])
```

Một vài giá trị:

```mermaid
flowchart LR
    A["3 → Fizz"] --> B["5 → Buzz"] --> C["7 → 7"] --> D["15 → Fizz + Buzz = FizzBuzz"]
```

### Các bước giải

1. Với `i` từ 1 đến `n`: tạo `word` rỗng.
2. Nếu `i % 3 == 0` thêm "Fizz"; nếu `i % 5 == 0` thêm "Buzz".
3. Thêm `word` vào kết quả nếu khác rỗng, ngược lại thêm chuỗi của `i`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Khi các điều kiện độc lập và kết quả là **tổ hợp** của chúng, hãy xây kết quả từng phần thay vì liệt kê mọi tổ hợp bằng `if / else`.
- Trong chuỗi `if / else if`, điều kiện **cụ thể hơn** phải đứng trước điều kiện tổng quát hơn.
- Bài dễ nhưng hay dùng để xem bạn viết mã có dễ mở rộng và không lặp lại hay không.

### Bài nâng cao gợi ý

- [1195. Fizz Buzz Multithreaded](https://leetcode.com/problems/fizz-buzz-multithreaded/): cùng quy tắc nhưng in bằng bốn luồng, luyện đồng bộ hóa.
- [728. Self Dividing Numbers](05-toan-va-bit.md#p0728): duyệt một khoảng số và kiểm tra điều kiện chia hết theo từng chữ số.
- [258. Add Digits](05-toan-va-bit.md#p0258): bài số học nhỏ, có lời giải O(1) bằng quan sát phép chia dư.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation, String)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation, String)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation, String)
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592) (Math, Simulation, String)
- [640. Solve the Equation](04-xu-ly-chuoi.md#p0640) (Math, Simulation, String)

---

## <a id="p0419"></a>419. Battleships in a Board

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/battleships-in-a-board/) · [Lời giải 4 ngôn ngữ](../../medium/0419-battleships-in-a-board/)

### Bài toán hỏi gì

Trên một bàn cờ gồm ô tàu `'X'` và ô nước `'.'`, mỗi chiến hạm là một đoạn thẳng ngang hoặc dọc các ô `'X'`, và hai chiến hạm không bao giờ nằm kề nhau theo cạnh. Đếm số chiến hạm.

### Cách nghĩ

- **Hướng quen thuộc:** đây giống bài đếm đảo [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): gặp ô `'X'` chưa thăm thì tăng đếm và loang DFS đánh dấu cả con tàu. O(mn) thời gian, nhưng cần mảng đánh dấu (hoặc sửa bàn cờ) và ngăn xếp.
- **Đề cho thêm hai đảm bảo mạnh:** tàu là **đoạn thẳng**, và các tàu **không chạm nhau**. Hãy tận dụng chúng.
- **Quan sát then chốt:** mỗi con tàu có đúng một ô "đầu": ô trên cùng bên trái của nó. Ô đầu là ô `'X'` mà ô **phía trên** và ô **bên trái** đều không phải `'X'`. Mọi ô khác của tàu đều có "bạn đồng hành" ngay phía trên (tàu dọc) hoặc ngay bên trái (tàu ngang). Và vì các tàu không chạm nhau, một ô `'X'` ở phía trên hay bên trái chắc chắn thuộc cùng con tàu.
- Vậy **đếm tàu = đếm đầu tàu**: một lượt duyệt, bộ nhớ O(1), không sửa bàn cờ. Đây chính là phần "follow-up" của đề.

### Kiến thức cần có trước

- Duyệt ma trận hai chiều, xử lý biên (hàng 0, cột 0).
- Bài đếm thành phần liên thông trên lưới ([200. Number of Islands](14-do-thi-bfs-dfs.md#p0200)) để so sánh.

### Ý tưởng và sơ đồ

Kiểm tra cho mỗi ô:

```mermaid
flowchart TD
    C["Ô (r, c)"] --> Q1{"Là 'X'?"}
    Q1 -- "Không" --> N["Bỏ qua"]
    Q1 -- "Có" --> Q2{"Ô phía trên là 'X'?"}
    Q2 -- "Có" --> N2["Thân tàu dọc, bỏ qua"]
    Q2 -- "Không" --> Q3{"Ô bên trái là 'X'?"}
    Q3 -- "Có" --> N3["Thân tàu ngang, bỏ qua"]
    Q3 -- "Không" --> H(["Đầu tàu: count++"])
```

Với bàn cờ 3 × 4: hàng 0 là `X . . X`, hàng 1 và 2 là `. . . X`:

```mermaid
flowchart LR
    A["(0,0) X: trên, trái trống<br/>đầu tàu 1"] --> B["(0,3) X: trên, trái trống<br/>đầu tàu 2"]
    B --> C["(1,3) X: phía trên là X<br/>thân tàu"]
    C --> D["(2,3) X: phía trên là X<br/>thân tàu"]
    D --> R(["Kết quả 2"])
```

### Các bước giải

1. `count = 0`.
2. Duyệt mọi ô `(r, c)`. Nếu ô là `'X'`, ô trên (nếu có) không phải `'X'` và ô trái (nếu có) không phải `'X'`, tăng `count`.
3. Trả `count`.

### Độ phức tạp

- **Thời gian:** O(mn), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm đối tượng bằng **một đại diện duy nhất** (ô đầu, phần tử nhỏ nhất...) thay vì loang toàn bộ đối tượng.
- Đọc kỹ các đảm bảo của đề: chúng thường mở ra lời giải đơn giản hơn lời giải tổng quát.
- Nếu tàu có thể chạm nhau hoặc có hình dạng bất kỳ, mẹo này sai; khi đó quay về DFS/BFS hoặc Union-Find.

### Bài nâng cao gợi ý

- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): đếm thành phần liên thông tổng quát bằng loang.
- [695. Max Area of Island](14-do-thi-bfs-dfs.md#p0695): loang để đo diện tích từng thành phần.
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463): một lượt duyệt, đếm cạnh dựa vào ô trên và ô trái, cùng tinh thần với bài này.

### Bài liên quan (cùng tag)

- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search, Matrix)
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Depth-First Search, Matrix)
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200) (Array, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](14-do-thi-bfs-dfs.md#p0417) (Array, Depth-First Search, Matrix)
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463) (Array, Depth-First Search, Matrix)

---

## <a id="p0495"></a>495. Teemo Attacking

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/teemo-attacking/) · [Lời giải 4 ngôn ngữ](../../easy/0495-teemo-attacking/)

### Bài toán hỏi gì

Mỗi đòn tấn công tại thời điểm `t` (các thời điểm tăng dần) làm mục tiêu trúng độc trong `duration` giây, và một đòn mới **đặt lại** đồng hồ độc. Tính tổng số giây mục tiêu bị trúng độc.

### Cách nghĩ

- **Ngây thơ:** đánh dấu từng giây bị trúng độc vào một tập hợp rồi đếm. Thời gian và `duration` có thể tới 10⁷, nên tốn bộ nhớ và thời gian vô ích.
- **Nhìn theo khoảng:** đòn thứ `i` tạo khoảng `[t[i], t[i] + duration)`. Đáp án là độ dài **hợp** của các khoảng này. Vì các khoảng đã sắp theo điểm đầu và có cùng độ dài, ta không cần thuật toán gộp khoảng tổng quát.
- **Câu hỏi mở khóa:** *đòn `i` đóng góp thêm bao nhiêu giây mà không đòn nào khác đã tính?* Chỉ đòn kế tiếp mới có thể cắt ngang nó. Nếu đòn kế tiếp đến sau ít nhất `duration` giây, đòn `i` được tính trọn; nếu đến sớm hơn, chỉ phần trước đòn kế tiếp là mới. Vậy đóng góp là `min(duration, t[i+1] - t[i])`, và đòn cuối luôn được tính trọn `duration`.

### Kiến thức cần có trước

- Khoảng nửa mở và độ dài hợp các khoảng.
- Duyệt cặp phần tử liền kề trong mảng.

### Ý tưởng và sơ đồ

Với `timeSeries = [1, 2, 3, 10]`, `duration = 3`:

```mermaid
flowchart LR
    A["t=1: đòn kế ở t=2<br/>góp min(3, 1) = 1"] --> B["t=2: đòn kế ở t=3<br/>góp min(3, 1) = 1"]
    B --> C["t=3: đòn kế ở t=10<br/>góp min(3, 7) = 3"]
    C --> D["t=10: đòn cuối<br/>góp 3"]
    D --> R(["Tổng = 1 + 1 + 3 + 3 = 8"])
```

Các giây trúng độc là 1, 2, 3, 4, 5 (từ ba đòn đầu chồng lên nhau) và 10, 11, 12: đúng 8 giây.

### Các bước giải

1. Nếu không có đòn nào, trả về 0.
2. Với mỗi cặp đòn liền kề, cộng `min(duration, t[i+1] - t[i])`.
3. Cộng thêm `duration` cho đòn cuối và trả về.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tính độ dài hợp các khoảng đã sắp xếp: mỗi khoảng chỉ góp **phần không bị khoảng sau che**.
- Đừng mô phỏng từng đơn vị thời gian khi có thể tính theo khoảng.
- Cẩn thận ranh giới: khoảng `[t, t + duration)` có đúng `duration` giây, nên hai đòn cách nhau đúng `duration` không chồng nhau.

### Bài nâng cao gợi ý

- [56. Merge Intervals](#p0056): gộp các khoảng chồng nhau trong trường hợp tổng quát.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): bỏ ít khoảng nhất để không còn chồng lấn, tham lam theo điểm cuối.
- [57. Insert Interval](#p0057): chèn một khoảng mới vào danh sách đã sắp và gộp lại.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Simulation)

---

## <a id="p0498"></a>498. Diagonal Traverse

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/diagonal-traverse/) · [Lời giải 4 ngôn ngữ](../../medium/0498-diagonal-traverse/)

### Bài toán hỏi gì

Đọc mọi ô của ma trận `m × n` theo các **đường chéo phụ** (từ dưới trái lên trên phải), xen kẽ chiều: đường chéo đầu đi lên, đường chéo sau đi xuống, rồi lại đi lên... và trả về một danh sách phẳng.

### Cách nghĩ

- **Mô phỏng trực tiếp:** đi từng bước theo hướng lên phải hoặc xuống trái, khi chạm biên thì "bật" sang đường chéo kế tiếp. Làm được, nhưng các luật bật ở 4 cạnh và 4 góc rất dễ sai (chạm góc trên phải thì đi xuống hay sang phải?).
- **Câu hỏi mở khóa:** *các ô trên cùng một đường chéo phụ có chung điều gì?* Chúng có cùng **tổng `r + c = d`**. Có đúng `m + n - 1` đường chéo, `d` từ 0 tới `m + n - 2`.
- Thứ tự đọc chỉ phụ thuộc tính chẵn lẻ của `d`: `d` chẵn đọc **lên** (hàng giảm), `d` lẻ đọc **xuống** (hàng tăng).
- Việc còn lại là tìm **khoảng hàng hợp lệ** trên đường chéo `d`: hàng `r` phải thỏa `0 ≤ r < m` và cột `d - r` phải thỏa `0 ≤ d - r < n`. Đi lên thì bắt đầu ở `r = min(d, m - 1)`; đi xuống thì làm đối xứng với cột. Không còn luật bật biên nào.

### Kiến thức cần có trước

- Chỉ số hàng/cột trong ma trận và các bất biến của đường chéo (`r + c` không đổi trên đường chéo phụ, `r - c` không đổi trên đường chéo chính).
- Duyệt ma trận theo thứ tự đặc biệt (xem [54. Spiral Matrix](#p0054)).

### Ý tưởng và sơ đồ

Ma trận 3 × 3 với giá trị 1..9, nhóm theo `d = r + c`:

```mermaid
flowchart LR
    D0["d=0 (lên)<br/>1"] --> D1["d=1 (xuống)<br/>2, 4"]
    D1 --> D2["d=2 (lên)<br/>7, 5, 3"]
    D2 --> D3["d=3 (xuống)<br/>6, 8"]
    D3 --> D4["d=4 (lên)<br/>9"]
    D4 --> R(["1,2,4,7,5,3,6,8,9"])
```

Cách xác định điểm bắt đầu và điểm dừng trên một đường chéo:

```mermaid
flowchart TD
    S["Đường chéo d"] --> Q{"d chẵn?"}
    Q -- "Có: đi lên" --> U["r = min(d, m - 1)<br/>lặp khi r ≥ 0 và d - r < n<br/>lấy mat[r][d - r], r -= 1"]
    Q -- "Không: đi xuống" --> W["c = min(d, n - 1)<br/>lặp khi c ≥ 0 và d - c < m<br/>lấy mat[d - c][c], c -= 1"]
```

### Các bước giải

1. Với `d` từ 0 tới `m + n - 2`:
   1. Nếu `d` chẵn: `r` chạy từ `min(d, m - 1)` giảm dần, khi `r ≥ 0` và `d - r < n`; thêm `mat[r][d - r]`.
   2. Nếu `d` lẻ: `c` chạy từ `min(d, n - 1)` giảm dần, khi `c ≥ 0` và `d - c < m`; thêm `mat[d - c][c]`.
2. Trả về danh sách.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được đọc đúng một lần.
- **Bộ nhớ:** O(1) ngoài kết quả.

### Sau bài này bạn nên biết

- Đường chéo phụ được nhận diện bằng `r + c`, đường chéo chính bằng `r - c`: biến "đi theo đường chéo" thành "duyệt theo nhóm".
- Thay vì mô phỏng va chạm biên, hãy **tính trực tiếp khoảng hợp lệ** của mỗi nhóm.
- Thử với ma trận một hàng, một cột để bắt lỗi chỉ số.

### Bài nâng cao gợi ý

- [54. Spiral Matrix](#p0054): duyệt xoắn ốc, một kiểu thứ tự đặc biệt khác trên ma trận.
- [1424. Diagonal Traverse II](https://leetcode.com/problems/diagonal-traverse-ii/): các hàng dài khác nhau, gom theo `r + c` bằng bảng băm hoặc BFS.
- [48. Rotate Image](#p0048): xoay ma trận bằng các phép đối xứng theo đường chéo.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)

---

## <a id="p0529"></a>529. Minesweeper

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minesweeper/) · [Lời giải 4 ngôn ngữ](../../medium/0529-minesweeper/)

### Bài toán hỏi gì

Cho bàn cờ dò mìn đang chơi dở (`M` là mìn chưa lộ, `E` là ô trống chưa mở, `B` là ô trống đã mở không có mìn xung quanh, chữ số là ô đã mở kèm số mìn kề, `X` là mìn đã lộ) và vị trí một cú nhấp. Trả về bàn cờ sau cú nhấp đó theo luật chơi quen thuộc.

### Cách nghĩ

- **Hai trường hợp ở ô được nhấp:**
  - Ô là mìn: đổi thành `X`, xong.
  - Ô trống chưa mở: phải "mở lan" theo luật.
- **Luật mở lan:** một ô được mở sẽ đếm số mìn trong 8 ô xung quanh.
  - Nếu có mìn: ghi chữ số, và **dừng lan** tại đây.
  - Nếu không có: ghi `B` và mở tiếp mọi ô `E` xung quanh.
- Câu hỏi mở khóa: *"Đây là bài toán gì trên lưới?"* Đó là **loang** (flood fill) với 8 hướng, giống tìm thành phần liên thông ở [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200), chỉ khác ở chỗ các ô có số là **biên** chặn đường loang.
- BFS hay DFS đều được. BFS bằng hàng đợi tránh tràn ngăn xếp đệ quy trên bàn cờ lớn.
- **Tránh thăm lại:** đánh dấu ô là `B` **ngay khi đưa vào hàng đợi**. Khi lấy ra, nếu nó có mìn kề thì ghi đè bằng chữ số. Việc đếm mìn chỉ nhìn ô `M`, nên dấu `B` tạm thời không làm sai kết quả.

### Kiến thức cần có trước

- Duyệt lưới với các hướng lân cận và kiểm tra biên.
- BFS bằng hàng đợi, loang trên lưới: [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130), [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200).

### Ý tưởng và sơ đồ

Xử lý một ô lấy ra từ hàng đợi:

```mermaid
flowchart TD
    C["Nhấp vào (r, c)"] --> M{"Là mìn 'M'?"}
    M -- "Có" --> X(["Đổi thành 'X', trả về"])
    M -- "Không" --> Q["Đánh dấu 'B', đưa vào hàng đợi"]
    Q --> P["Lấy ô (i, j) ra"]
    P --> K{"Đếm mìn trong 8 ô kề"}
    K -- "> 0" --> D["Ghi chữ số, không lan tiếp"]
    K -- "= 0" --> N["Mỗi ô kề còn 'E':<br/>đánh dấu 'B', đưa vào hàng đợi"]
    D --> P
    N --> P
```

Ví dụ nhỏ: nhấp vào góc trái dưới của bàn 4 × 5 có một mìn ở hàng 1, cột 2. Vùng trống lan ra, dừng ở vòng các ô số bao quanh mìn:

```mermaid
flowchart LR
    A["Ô nhấp (3, 0)<br/>0 mìn kề → 'B'"] --> B["Lan ra các ô kề<br/>xa mìn → 'B'"]
    B --> C["Các ô sát mìn<br/>1 mìn kề → '1', dừng"]
    C --> D(["Mìn và ô (0, 2) phía sau<br/>vẫn chưa mở"])
```

### Các bước giải

1. Nếu ô nhấp là `M`, đổi thành `X` và trả về bàn cờ.
2. Ngược lại, đánh dấu ô đó `B` và đưa vào hàng đợi.
3. Lặp khi hàng đợi chưa rỗng: lấy ô ra, đếm `M` trong các ô kề nằm trong bàn cờ.
4. Có mìn: ghi chữ số. Không có mìn: mọi ô kề đang là `E` được đổi thành `B` và đưa vào hàng đợi.
5. Trả về bàn cờ.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô vào hàng đợi tối đa một lần và xét 8 ô kề.
- **Bộ nhớ:** O(m · n) cho hàng đợi trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- **Loang có điều kiện dừng:** mẫu flood fill có thể có "ô biên" vẫn được thăm nhưng không lan tiếp.
- **Đánh dấu khi đưa vào hàng đợi**, không phải khi lấy ra, để mỗi ô vào hàng đợi đúng một lần.
- Duyệt 8 hướng bằng hai vòng lặp `di, dj` trong `[-1, 1]`, bỏ trường hợp `(0, 0)`.
- Đọc kỹ luật: ô số **không** lan, còn ô mìn chưa lộ không bao giờ bị mở bởi việc lan.

### Bài nâng cao gợi ý

- [733. Flood Fill](#p0733): phiên bản loang cơ bản nhất, 4 hướng.
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): đếm thành phần liên thông bằng loang.
- [419. Battleships in a Board](#p0419): một bài khác về đọc và phân tích bàn cờ ký tự.
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130): loang từ biên để quyết định vùng nào bị lật.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](14-do-thi-bfs-dfs.md#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [695. Max Area of Island](14-do-thi-bfs-dfs.md#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0566"></a>566. Reshape the Matrix

**Độ khó:** Dễ · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/reshape-the-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/0566-reshape-the-matrix/)

### Bài toán hỏi gì

Cho ma trận `m x n` và kích thước mới `r x c`. Xếp lại các phần tử theo đúng thứ tự đọc từng hàng vào ma trận mới. Nếu số phần tử không khớp (`m·n ≠ r·c`) thì trả về ma trận cũ.

### Cách nghĩ

- **Cách trực quan:** trải phẳng ma trận thành một mảng một chiều, rồi cắt mảng đó thành `r` hàng, mỗi hàng `c` phần tử. Đúng, nhưng tốn thêm một mảng trung gian.
- **Câu hỏi then chốt:** mảng một chiều đó có thật sự cần tồn tại không? Không. Ta chỉ cần biết phần tử **thứ `k`** (đếm theo thứ tự đọc hàng) nằm ở đâu:
  - trong ma trận cũ: hàng `k / n`, cột `k % n`;
  - trong ma trận mới: hàng `k / c`, cột `k % c`.
- Một vòng lặp theo `k` là chép xong. Chỉ số `k` đóng vai trò "mảng phẳng ảo".
- Đây là cùng một phép ánh xạ chỉ số dùng khi tìm nhị phân trên ma trận đã sắp xếp ([74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074)).

### Kiến thức cần có trước

- Ma trận lưu theo hàng (row-major order).
- Phép chia nguyên và chia lấy dư.

### Ý tưởng và sơ đồ

Đổi `[[1, 2, 3, 4, 5, 6]]` (1 x 6) thành 3 x 2:

```mermaid
flowchart LR
    K0["k = 0: (0,0) → (0,0)"] --> K1["k = 1: (0,1) → (0,1)"]
    K1 --> K2["k = 2: (0,2) → (1,0)"]
    K2 --> K3["k = 3: (0,3) → (1,1)"]
    K3 --> K4["k = 4: (0,4) → (2,0)"]
    K4 --> K5["k = 5: (0,5) → (2,1)"]
    K5 --> R(["[[1,2],[3,4],[5,6]]"])
```

Mỗi ô ghi "vị trí cũ → vị trí mới": vị trí cũ tính với `n = 6`, vị trí mới tính với `c = 2`.

### Các bước giải

1. Nếu `m·n ≠ r·c`, trả về `mat`.
2. Tạo ma trận kết quả `r x c`.
3. Với `k` từ 0 đến `m·n - 1`: `result[k / c][k % c] = mat[k / n][k % n]` (chia nguyên).
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi phần tử chép một lần.
- **Bộ nhớ:** O(m·n) cho ma trận kết quả (không tính thêm mảng trung gian nào).

### Sau bài này bạn nên biết

- Ánh xạ **chỉ số phẳng ↔ (hàng, cột)**: `k → (k / số cột, k % số cột)`. Rất hay dùng với ma trận và lưới.
- Kiểm tra điều kiện "không thể" trước tiên để thoát sớm.
- Trong JavaScript phải dùng `Math.floor` cho phép chia nguyên.

### Bài nâng cao gợi ý

- [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074): tìm nhị phân trên ma trận bằng đúng phép ánh xạ chỉ số này.
- [48. Rotate Image](#p0048): xoay ma trận tại chỗ, luyện tư duy về tọa độ trước và sau biến đổi.
- [54. Spiral Matrix](#p0054): duyệt ma trận theo xoắn ốc, một kiểu thứ tự đọc khác.
- [867. Transpose Matrix](https://leetcode.com/problems/transpose-matrix/): chuyển vị, phép biến đổi hình dạng ma trận đơn giản nhất.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)

---

## <a id="p0661"></a>661. Image Smoother

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/image-smoother/) · [Lời giải 4 ngôn ngữ](../../easy/0661-image-smoother/)

### Bài toán hỏi gì

Làm mịn một ảnh xám: mỗi ô được thay bằng trung bình (làm tròn xuống) của chính nó và các ô kề xung quanh (tối đa 8 ô) còn nằm trong ảnh.

### Cách nghĩ

- **Trực tiếp:** với mỗi ô, cộng khối 3 × 3 quanh nó. Mỗi ô tốn tối đa 9 phép cộng, tổng O(m · n), đã là tối ưu về bậc. Khó khăn thật sự nằm ở **biên** và ở **cách cập nhật**.
- **Biên:** thay vì viết `if` cho 8 hướng, hãy **kẹp** (clamp) khoảng hàng thành `[max(0, i-1), min(m-1, i+1)]` và khoảng cột tương tự. Số ô trong khối tự động đúng: 4 ở góc, 6 ở cạnh, 9 ở giữa (ít hơn nếu ảnh chỉ có một hàng hoặc một cột).
- **Cập nhật:** nếu ghi đè trực tiếp lên ảnh gốc, các ô sau sẽ dùng giá trị đã làm mịn của ô trước, sai. Ghi vào **lưới mới** (hoặc mã hoá cả giá trị cũ và mới trong một số nếu muốn O(1) bộ nhớ, vì giá trị chỉ tới 255).
- Khi ảnh lớn và khối lớn (k × k thay vì 3 × 3), nên dùng **tổng tiền tố 2 chiều** để mỗi ô O(1); ở đây khối nhỏ nên không cần.

### Kiến thức cần có trước

- Duyệt mảng hai chiều, chỉ số hàng/cột.
- Chia nguyên làm tròn xuống với số không âm.
- Tuỳ chọn: tổng tiền tố hai chiều ([304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304)).

### Ý tưởng và sơ đồ

Số ô được tính trung bình phụ thuộc vị trí:

```mermaid
flowchart TD
    C["Ô (i, j)"] --> R["Hàng: từ max(0, i-1) đến min(m-1, i+1)"]
    C --> K["Cột: từ max(0, j-1) đến min(n-1, j+1)"]
    R --> S["Cộng các ô trong khối, đếm số ô"]
    K --> S
    S --> O(["out[i][j] = tổng / số ô"])
```

Ví dụ ảnh `[[100, 200, 100], [200, 50, 200], [100, 200, 100]]`:

```mermaid
flowchart LR
    A["Góc (0,0): 4 ô<br/>100+200+200+50 = 550<br/>550 / 4 = 137"] --> B["Cạnh (0,1): 6 ô<br/>850 / 6 = 141"]
    B --> D["Giữa (1,1): 9 ô<br/>1250 / 9 = 138"]
```

### Các bước giải

1. Tạo lưới kết quả cùng kích thước.
2. Với mỗi ô `(i, j)`, duyệt các hàng và cột đã kẹp biên, cộng giá trị và đếm số ô.
3. Ghi `tổng / số ô` (chia nguyên) vào lưới kết quả.
4. Trả về lưới kết quả.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô xét tối đa 9 ô.
- **Bộ nhớ:** O(m · n) cho lưới kết quả, O(1) phụ trợ.

### Sau bài này bạn nên biết

- **Kẹp biên** bằng `max`/`min` gọn và ít lỗi hơn liệt kê từng hướng.
- Bài cập nhật đồng thời cả lưới thì không được ghi đè dữ liệu còn cần đọc: dùng lưới phụ hoặc mã hoá hai trạng thái trong một ô.
- Khi khối lân cận to ra, chuyển sang tổng tiền tố 2 chiều.

### Bài nâng cao gợi ý

- [289. Game of Life](#p0289): cập nhật đồng thời dựa trên 8 ô kề, luyện kỹ thuật mã hoá trạng thái tại chỗ.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố 2 chiều, trả lời tổng một hình chữ nhật trong O(1).
- [1314. Matrix Block Sum](https://leetcode.com/problems/matrix-block-sum/): tổng khối k × k quanh mỗi ô, đúng chỗ dùng tổng tiền tố.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p0674"></a>674. Longest Continuous Increasing Subsequence

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-continuous-increasing-subsequence/) · [Lời giải 4 ngôn ngữ](../../easy/0674-longest-continuous-increasing-subsequence/)

### Bài toán hỏi gì

Tìm độ dài của đoạn **liên tiếp** dài nhất trong mảng mà các phần tử tăng ngặt từ trái sang phải.

### Cách nghĩ

- **Ngây thơ:** với mỗi điểm bắt đầu, đi sang phải cho tới khi dãy hết tăng. Trường hợp xấu (mảng tăng dần) mất O(n²).
- **Quan sát:** một đoạn tăng ngặt chỉ bị **gãy** tại vị trí mà phần tử không lớn hơn phần tử ngay trước nó. Mọi đoạn tăng tối đại nằm giữa hai điểm gãy liên tiếp, và chúng không chồng lên nhau.
- Vậy đi một lượt, giữ `run` = độ dài đoạn tăng **kết thúc tại vị trí hiện tại**: nếu bước đi lên thì `run + 1`, còn không thì bắt đầu lại từ 1. Đây là một DP một chiều rất nhỏ, chỉ cần nhớ giá trị trước.
- Khác với [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): ở đây là **đoạn con liên tiếp**, không phải dãy con được bỏ phần tử, nên không cần xét mọi `j < i`.

### Kiến thức cần có trước

- Duyệt mảng một lượt và so sánh phần tử kề nhau.
- Phân biệt "đoạn con" (subarray, liên tiếp) và "dãy con" (subsequence, có thể bỏ phần tử).

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 5, 4, 7]`:

```mermaid
flowchart LR
    A["1<br/>run = 1"] --> B["3 > 1<br/>run = 2"]
    B --> C["5 > 3<br/>run = 3, best = 3"]
    C --> D["4 ≤ 5: gãy<br/>run = 1"]
    D --> E["7 > 4<br/>run = 2"]
    E --> R(["best = 3"])
```

Quy tắc tại mỗi bước:

```mermaid
flowchart TD
    X["Phần tử nums[i]"] --> Q{"i > 0 và nums[i-1] < nums[i]?"}
    Q -- "Có" --> I["run = run + 1"]
    Q -- "Không" --> S["run = 1"]
    I --> B["best = max(best, run)"]
    S --> B
```

### Các bước giải

1. Đặt `best = 0`, `run = 0`.
2. Duyệt từng phần tử: nếu lớn hơn phần tử trước thì `run += 1`, ngược lại `run = 1`.
3. Cập nhật `best = max(best, run)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"độ dài đoạn kết thúc tại i"**: chỉ phụ thuộc vào vị trí `i - 1`, nên DP rút gọn còn một biến.
- "Tăng ngặt" nghĩa là hai phần tử bằng nhau làm gãy đoạn.
- Đọc kỹ đề để phân biệt đoạn liên tiếp và dãy con; hai bài trông giống nhau nhưng lời giải khác hẳn.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): phiên bản dãy con, cần DP O(n²) hoặc O(n log n).
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673): đếm số dãy con tăng dài nhất.
- [978. Longest Turbulent Subarray](https://leetcode.com/problems/longest-turbulent-subarray/): đoạn liên tiếp với điều kiện xen kẽ lên xuống, cùng mẫu "đoạn kết thúc tại i".
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): một bài khác dùng mẫu "kết thúc tại i" (thuật toán Kadane).

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0715"></a>715. Range Module

**Độ khó:** Khó · **Tag:** Design, Segment Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/range-module/) · [Lời giải 4 ngôn ngữ](../../hard/0715-range-module/)

### Bài toán hỏi gì

Thiết kế một cấu trúc theo dõi một tập số thực thông qua các khoảng nửa mở `[l, r)`: `addRange` bắt đầu theo dõi cả khoảng, `removeRange` thôi theo dõi cả khoảng, còn `queryRange` hỏi xem **mọi** số trong `[l, r)` có đang được theo dõi hay không.

### Cách nghĩ

- **Ngây thơ:** đánh dấu từng số nguyên trong một mảng hay tập hợp. Toạ độ tới `10^9` và mỗi khoảng có thể dài cả tỉ: không khả thi.
- **Đổi góc nhìn:** tập được theo dõi luôn là **hợp của một số khoảng**. Câu hỏi là: lưu hợp ấy ở dạng nào để ba thao tác đều dễ? Câu trả lời là **dạng chuẩn**: danh sách các khoảng **rời nhau, không chạm nhau**, sắp theo đầu trái. Hai khoảng chạm nhau như `[1, 5)` và `[5, 10)` phải gộp thành `[1, 10)`.
- **Vì sao dạng chuẩn giúp truy vấn:** nếu các khoảng đã gộp hết, thì `[l, r)` được phủ kín **khi và chỉ khi một khoảng duy nhất** phủ nó. Ứng viên duy nhất là khoảng cuối cùng bắt đầu ở `≤ l`. Một lần tìm kiếm nhị phân là đủ.
- **Vì sao dạng chuẩn giúp thêm và xóa:** các khoảng bị `[l, r)` "đụng tới" luôn nằm **liền nhau** trong danh sách đã sắp. Vì các khoảng rời nhau nên cả đầu trái lẫn đầu phải đều tăng dần, và hai lần tìm kiếm nhị phân cho ra biên `i … j-1` của khối đó. Thêm thì thay cả khối bằng một khoảng gộp; xóa thì thay cả khối bằng tối đa hai mẩu thừa ở hai đầu.
- **Chỗ tinh tế:** điều kiện "đụng tới" khác nhau giữa thêm và xóa. Khi thêm, khoảng **chạm** cũng phải gộp (`end >= l`, `start <= r`). Khi xóa, chỉ khoảng **giao thật sự** mới bị cắt (`end > l`, `start < r`).
- Cây phân đoạn động (segment tree) cũng giải được bài này với mọi thao tác O(log C); danh sách khoảng đã sắp đơn giản hơn nhiều và đủ nhanh.

### Kiến thức cần có trước

- Gộp khoảng: [56. Merge Intervals](#p0056) và chèn khoảng: [57. Insert Interval](#p0057).
- Tìm kiếm nhị phân "vị trí đầu tiên thỏa điều kiện" ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)), phân biệt `bisect_left` và `bisect_right`.
- Quy ước khoảng nửa mở `[l, r)`.

### Ý tưởng và sơ đồ

Một chuỗi thao tác và trạng thái danh sách khoảng sau mỗi bước:

```mermaid
flowchart TD
    A["addRange(10, 20)<br/>[10, 20)"] --> B["removeRange(14, 16)<br/>[10, 14) [16, 20)"]
    B --> C["queryRange(10, 14) → true<br/>khoảng [10, 14) phủ kín"]
    C --> D["queryRange(13, 15) → false<br/>số 14 không được theo dõi"]
    D --> E["addRange(12, 17)<br/>gộp cả khối → [10, 20)"]
```

Ba thao tác đều bắt đầu bằng việc tìm một khối liền nhau, chỉ khác điều kiện biên:

```mermaid
flowchart LR
    OP{"Thao tác?"} -- "add [l, r)" --> AD["khối: end >= l và start <= r<br/>thay bằng một khoảng<br/>[min(l, đầu khối), max(r, cuối khối))"]
    OP -- "remove [l, r)" --> RM["khối: end > l và start < r<br/>giữ lại mẩu trái [đầu khối, l)<br/>và mẩu phải [r, cuối khối) nếu có"]
    OP -- "query [l, r)" --> QR["i = khoảng cuối có start <= l<br/>trả ends[i] >= r"]
```

Lời giải giữ hai danh sách song song `starts` và `ends` để tìm kiếm nhị phân trên từng danh sách một cách trực tiếp.

### Các bước giải

1. Giữ `starts`, `ends` đã sắp, mô tả các khoảng rời nhau và không chạm nhau.
2. `addRange(l, r)`: `i` = chỉ số đầu tiên có `end >= l`, `j` = chỉ số đầu tiên có `start > r`. Nếu `i < j`, mở rộng `l = min(l, starts[i])`, `r = max(r, ends[j-1])`. Thay khối `i … j-1` bằng `[l, r)`.
3. `removeRange(l, r)`: `i` = đầu tiên có `end > l`, `j` = đầu tiên có `start >= r`. Nếu khối rỗng thì thôi. Thay khối bằng `[starts[i], l)` (nếu `starts[i] < l`) và `[r, ends[j-1])` (nếu `ends[j-1] > r`).
4. `queryRange(l, r)`: `i` = chỉ số cuối có `start <= l`; trả `i >= 0 và ends[i] >= r`.

### Độ phức tạp

- **Thời gian:** tìm kiếm O(log n); thay một khối trong mảng tốn O(n) trường hợp xấu nhất. Dùng cây cân bằng (ordered map) thì mỗi khoảng bị xóa tốn O(log n), tính khấu hao O(log n) mỗi thao tác, vì mỗi khoảng chỉ được tạo và xóa một lần.
- **Bộ nhớ:** O(n) cho các khoảng.

### Sau bài này bạn nên biết

- **Giữ dữ liệu ở dạng chuẩn** (rời nhau, đã gộp, đã sắp) làm mọi truy vấn đơn giản đi: "phủ kín" trở thành "một khoảng phủ".
- Với tập khoảng rời nhau đã sắp, các khoảng giao với một đoạn cho trước luôn là **một khối liền nhau**, tìm bằng hai lần tìm kiếm nhị phân.
- Phân biệt "chạm" và "giao" với khoảng nửa mở: thêm thì gộp cả khi chạm, xóa thì chỉ cắt khi giao.
- Khi xóa, nhớ giữ lại hai mẩu thừa; quên mẩu bên phải là lỗi hay gặp.

### Bài nâng cao gợi ý

- [352. Data Stream as Disjoint Intervals](#p0352): cũng duy trì tập khoảng rời nhau, thêm từng số một.
- [729. My Calendar I](#p0729): tập khoảng rời nhau, chỉ cần kiểm tra hai hàng xóm khi thêm.
- [699. Falling Squares](18-mang-cong-don-va-cay-fenwick.md#p0699): cập nhật và truy vấn trên các khoảng, hợp với cây phân đoạn có nén toạ độ.
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732): đếm độ chồng lấn lớn nhất, quét đường hoặc cây phân đoạn động.

### Bài liên quan (cùng tag)

- [729. My Calendar I](#p0729) (Design, Ordered Set, Segment Tree)
- [731. My Calendar II](#p0731) (Design, Ordered Set, Segment Tree)
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732) (Design, Ordered Set, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Ordered Set, Segment Tree)
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307) (Design, Segment Tree)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Ordered Set, Segment Tree)

---

## <a id="p0729"></a>729. My Calendar I

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Design, Segment Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/my-calendar-i/) · [Lời giải 4 ngôn ngữ](../../medium/0729-my-calendar-i/)

### Bài toán hỏi gì

Thiết kế một lịch nhận lần lượt các lượt đặt chỗ dạng nửa mở `[start, end)`. Một lượt chỉ được nhận nếu nó không trùng bất kỳ thời điểm nào với các lượt đã nhận trước đó; `book` trả về có nhận hay không.

### Cách nghĩ

- **Ngây thơ:** so lượt mới với **mọi** lượt đã nhận. Hai khoảng `[a, b)` và `[s, e)` giao nhau khi `a < e` và `s < b`. Mỗi lần O(n), tổng O(n²); với 1000 lượt gọi thì vẫn chạy được, và đây là một lời giải hợp lệ.
- **Câu hỏi giúp làm tốt hơn:** các lượt đã nhận **không bao giờ chồng nhau**. Vậy nếu sắp chúng theo đầu trái thì đầu phải cũng tăng dần. Lượt mới có thể đụng tới ai? Chỉ có **hai hàng xóm**: lượt cuối cùng bắt đầu không muộn hơn `start`, và lượt đầu tiên bắt đầu sau `start`. Mọi lượt xa hơn bên trái còn kết thúc sớm hơn hàng xóm trái; mọi lượt xa hơn bên phải còn bắt đầu muộn hơn hàng xóm phải.
- Vậy chỉ cần **tìm kiếm nhị phân** vị trí chèn rồi so hai lần. Đây là phiên bản thủ công của một "tập có thứ tự" (ordered set / `TreeMap` với `floorKey` và `ceilingKey`).
- **Khoảng nửa mở** làm hai lượt "chạm nhau" như `[10, 20)` và `[20, 30)` là hợp lệ, nên phải dùng so sánh chặt.

### Kiến thức cần có trước

- Điều kiện giao nhau của hai khoảng nửa mở.
- Tìm kiếm nhị phân vị trí chèn ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)), khác biệt giữa `bisect_left` và `bisect_right`.
- Gộp/chèn khoảng: [56. Merge Intervals](#p0056), [57. Insert Interval](#p0057).

### Ý tưởng và sơ đồ

Các lượt đã nhận `[5, 10)`, `[20, 30)`. Lượt mới `[12, 22)`:

```mermaid
flowchart LR
    P["hàng xóm trái<br/>[5, 10)"] --> N["lượt mới<br/>[12, 22)"] --> Q["hàng xóm phải<br/>[20, 30)"]
    P -. "10 <= 12: không giao" .-> N
    Q -. "20 < 22: giao!" .-> N
```

Quy trình quyết định cho một lượt:

```mermaid
flowchart TD
    S["book(s, e)"] --> I["i = số lượt có start <= s<br/>(tìm kiếm nhị phân)"]
    I --> L{"i > 0 và ends[i-1] > s?"}
    L -- "Có" --> F(["false: hàng xóm trái tràn sang"])
    L -- "Không" --> R{"i < n và starts[i] < e?"}
    R -- "Có" --> F2(["false: hàng xóm phải bắt đầu quá sớm"])
    R -- "Không" --> OK(["chèn vào vị trí i, true"])
```

### Các bước giải

1. Giữ hai danh sách song song `starts`, `ends`, sắp theo đầu trái.
2. `book(s, e)`: tìm `i` = số lượt có `start <= s`.
3. Nếu lượt `i - 1` kết thúc sau `s`, hoặc lượt `i` bắt đầu trước `e`, trả `false`.
4. Ngược lại chèn `(s, e)` vào vị trí `i`, trả `true`.

### Độ phức tạp

- **Thời gian:** O(log n) để tìm; chèn vào mảng tốn O(n). Với cây cân bằng (ordered set) thì cả hai đều O(log n).
- **Bộ nhớ:** O(n) cho các lượt đã nhận.

### Sau bài này bạn nên biết

- Với tập khoảng **rời nhau**, thứ tự theo đầu trái cũng là thứ tự theo đầu phải, nên chỉ cần kiểm tra **hai hàng xóm**.
- Điều kiện giao `a < e và s < b` cho khoảng nửa mở; viết nhầm thành `<=` sẽ từ chối các lượt chỉ chạm nhau.
- Nhận ra một bài "thiết kế" thực chất là bài **tập có thứ tự**: các ngôn ngữ có sẵn `TreeMap` (Java), `SortedList` (Python, thư viện ngoài); khi không có, tìm kiếm nhị phân trên mảng đã sắp là đủ dùng.

### Bài nâng cao gợi ý

- [731. My Calendar II](#p0731): cho phép trùng tối đa hai lớp, cần nhớ thêm các đoạn đã bị đặt hai lần.
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732): đếm độ chồng lấn lớn nhất, kỹ thuật quét đường.
- [715. Range Module](#p0715): thêm, xóa và truy vấn trên tập khoảng rời nhau.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): chọn nhiều khoảng rời nhau nhất, tham lam theo đầu phải.

### Bài liên quan (cùng tag)

- [731. My Calendar II](#p0731) (Array, Binary Search, Design, Ordered Set, Segment Tree)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Search, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Ordered Set, Segment Tree)
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732) (Binary Search, Design, Ordered Set, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Ordered Set, Segment Tree)

---

## <a id="p0731"></a>731. My Calendar II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Design, Segment Tree, Prefix Sum, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/my-calendar-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0731-my-calendar-ii/)

### Bài toán hỏi gì

Giống My Calendar I, nhưng một thời điểm được phép bị đặt **hai** lần. Lượt đặt `[start, end)` chỉ bị từ chối nếu nhận nó sẽ làm một thời điểm nào đó bị đặt ba lần. `book` trả về có nhận hay không.

### Cách nghĩ

- **Ngây thơ:** với mỗi lượt mới, tính độ chồng lấn lớn nhất trong `[start, end)` bằng cách xét mọi lượt cũ, chẳng hạn đếm số lượt phủ tại từng đầu mút. Đúng nhưng tốn O(n²) mỗi lần.
- **Câu hỏi then chốt:** khi nào một thời điểm thành "ba lớp"? Đúng khi lượt mới phủ lên một thời điểm **đã hai lớp**. Vậy không cần đếm độ sâu, chỉ cần biết **những đoạn đang hai lớp** ở đâu.
- **Duy trì hai danh sách:** mọi lượt đã nhận, và các đoạn đã bị đặt hai lần. Lượt mới:
  - giao với một đoạn hai lớp nào đó → từ chối;
  - ngược lại → nhận, và phần giao của nó với **từng** lượt cũ trở thành đoạn hai lớp mới.
- **Vì sao các đoạn hai lớp không bao giờ chồng nhau:** nếu một thời điểm nằm trong hai đoạn hai lớp khác nhau, nó phải được phủ bởi ít nhất ba lượt khác nhau, điều mà bước kiểm tra đã ngăn. Nhờ đó danh sách này luôn có ít hơn 2n đoạn.
- Cách tổng quát hơn là **quét đường** (sweep line) với bản đồ `+1/-1` như ở [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732), hoặc cây phân đoạn có "max + cộng đoạn lười". Với giới hạn 1000 lượt gọi, hai danh sách là gọn nhất.

### Kiến thức cần có trước

- Giao của hai khoảng nửa mở: `[max(a, s), min(b, e))`, khác rỗng khi đầu trái nhỏ hơn đầu phải.
- [729. My Calendar I](#p0729): phiên bản một lớp.

### Ý tưởng và sơ đồ

Mẫu của đề: các lượt `[10, 20)`, `[50, 60)`, `[10, 40)`, `[5, 15)`, `[5, 10)`, `[25, 55)`:

```mermaid
flowchart TD
    A["[10, 20) nhận<br/>hai lớp: (trống)"] --> B["[50, 60) nhận<br/>hai lớp: (trống)"]
    B --> C["[10, 40) nhận<br/>hai lớp: [10, 20)"]
    C --> D["[5, 15) giao [10, 20) hai lớp<br/>từ chối"]
    D --> E["[5, 10) nhận<br/>giao [10, 20) rỗng (chỉ chạm)"]
    E --> F["[25, 55) nhận<br/>hai lớp thêm: [25, 40), [50, 55)"]
```

Quy trình cho một lượt:

```mermaid
flowchart LR
    S["book(s, e)"] --> Q{"giao đoạn<br/>hai lớp nào?"}
    Q -- "Có" --> NO(["false"])
    Q -- "Không" --> ADD["với mỗi lượt cũ [a, b):<br/>thêm [max(a, s), min(b, e))<br/>vào danh sách hai lớp nếu khác rỗng"]
    ADD --> YES(["lưu [s, e), true"])
```

### Các bước giải

1. Giữ `booked` (mọi lượt đã nhận) và `overlaps` (các đoạn hai lớp).
2. `book(s, e)`: nếu có `[a, b)` trong `overlaps` với `a < e` và `s < b`, trả `false`.
3. Với mỗi `[a, b)` trong `booked`, nếu `max(a, s) < min(b, e)` thì thêm đoạn đó vào `overlaps`.
4. Thêm `[s, e)` vào `booked`, trả `true`.

### Độ phức tạp

- **Thời gian:** O(n) mỗi lần gọi, O(n²) tổng cộng.
- **Bộ nhớ:** O(n): `booked` có n lượt, `overlaps` có ít hơn 2n đoạn vì chúng rời nhau.

### Sau bài này bạn nên biết

- Đổi câu hỏi "độ sâu tối đa là bao nhiêu?" thành "có chạm vào vùng đã đủ sâu chưa?": chỉ cần lưu **vùng nguy hiểm**, không cần đếm lại.
- Phải kiểm tra trước, cập nhật sau: nếu thêm phần giao vào `overlaps` trước rồi mới từ chối, dữ liệu sẽ bị bẩn.
- Mẫu này mở rộng kém khi giới hạn là k lớp; khi đó dùng quét đường hoặc cây phân đoạn.

### Bài nâng cao gợi ý

- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732): trả về độ chồng lấn lớn nhất sau mỗi lượt, mọi lượt đều được nhận.
- [1094. Car Pooling](https://leetcode.com/problems/car-pooling/): kiểm tra sức chứa bằng mảng hiệu (difference array), cùng tinh thần quét đường.
- [715. Range Module](#p0715): thao tác thêm/xóa/truy vấn trên tập khoảng rời nhau.
- [699. Falling Squares](18-mang-cong-don-va-cay-fenwick.md#p0699): cập nhật lấy max trên đoạn, hợp với cây phân đoạn.

### Bài liên quan (cùng tag)

- [729. My Calendar I](#p0729) (Array, Binary Search, Design, Ordered Set, Segment Tree)
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732) (Binary Search, Design, Ordered Set, Prefix Sum, Segment Tree)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Search, Ordered Set, Segment Tree)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Binary Search, Ordered Set, Prefix Sum)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Ordered Set, Segment Tree)

---

## <a id="p0733"></a>733. Flood Fill

**Độ khó:** Dễ · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/flood-fill/) · [Lời giải 4 ngôn ngữ](../../easy/0733-flood-fill/)

### Bài toán hỏi gì

Cho một ảnh dạng lưới số, một ô bắt đầu và một màu mới. Tô màu mới cho ô bắt đầu và mọi ô nối với nó qua các ô kề trên/dưới/trái/phải có cùng màu ban đầu, giống công cụ "đổ màu" trong phần mềm vẽ.

### Cách nghĩ

- Đây là bài **duyệt thành phần liên thông trên lưới**: các ô là đỉnh, hai ô kề nhau cùng màu ban đầu thì có cạnh. Cần đi qua đúng thành phần chứa ô bắt đầu.
- DFS hoặc BFS đều được. Điểm tinh tế là **đánh dấu đã thăm**: ta không cần mảng `visited` riêng, vì một ô đã tô màu mới sẽ không còn mang màu ban đầu nữa, nên điều kiện `image[r][c] == start` tự loại nó.
- **Bẫy:** nếu màu mới **bằng** màu ban đầu, việc tô không làm thay đổi gì, và cách "dùng màu làm dấu đã thăm" sẽ quay vòng mãi. Phải trả về ngay trong trường hợp này.
- Nên **tô ngay khi đẩy vào ngăn xếp** (không đợi lúc lấy ra) để một ô không bị đẩy nhiều lần.
- Dùng ngăn xếp tường minh thay cho đệ quy để tránh tràn ngăn xếp gọi hàm trên lưới lớn.

### Kiến thức cần có trước

- Mảng hai chiều, kiểm tra biên.
- DFS/BFS cơ bản ([200. Number of Islands](14-do-thi-bfs-dfs.md#p0200)).

### Ý tưởng và sơ đồ

Lưới 3×3, bắt đầu ở giữa, màu ban đầu 1, màu mới 2:

```mermaid
flowchart TD
    C["(1,1) tô 2"] --> U["(0,1) tô 2"]
    C --> L["(1,0) tô 2"]
    U --> UL["(0,0) tô 2"]
    U --> UR["(0,2) tô 2"]
    L --> D["(2,0) tô 2"]
    C -.-> X["(1,2) = 0: dừng"]
    C -.-> Y["(2,1) = 0: dừng"]
```

Ô (2,2) cũng có màu 1 nhưng bị ngăn cách bởi các ô 0, nên không được tô.

Vòng lặp xử lý:

```mermaid
flowchart TD
    S{"màu ban đầu == màu mới?"} -- "Có" --> R0(["Trả về ảnh"])
    S -- "Không" --> P["Tô ô đầu, đẩy vào ngăn xếp"]
    P --> Q{"Ngăn xếp rỗng?"}
    Q -- "Có" --> R(["Trả về ảnh"])
    Q -- "Không" --> T["Lấy ô (r, c)"]
    T --> N["Với 4 ô kề trong lưới<br/>có màu ban đầu: tô rồi đẩy vào"] --> Q
```

### Các bước giải

1. Lưu `start = image[sr][sc]`; nếu bằng màu mới thì trả về ảnh.
2. Tô ô đầu và đẩy vào ngăn xếp.
3. Lặp: lấy một ô, xét 4 ô kề; ô nào trong lưới và có màu `start` thì tô và đẩy vào.
4. Trả về ảnh khi ngăn xếp rỗng.

### Độ phức tạp

- **Thời gian:** O(rows · cols), mỗi ô được tô và xét tối đa một lần.
- **Bộ nhớ:** O(rows · cols) cho ngăn xếp trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Khung "duyệt lưới 4 hướng" là nền tảng của rất nhiều bài: đảo, vùng bao, đường đi ngắn nhất trên lưới.
- **Sửa dữ liệu tại chỗ làm dấu đã thăm** tiết kiệm bộ nhớ, nhưng phải chắc dấu đó không trùng trạng thái ban đầu.
- Đánh dấu lúc đẩy vào, không phải lúc lấy ra, để tránh trùng lặp.

### Bài nâng cao gợi ý

- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): lặp flood fill từ mọi ô chưa thăm để đếm thành phần.
- [695. Max Area of Island](14-do-thi-bfs-dfs.md#p0695): flood fill có đếm kích thước thành phần.
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130): flood fill từ biên để tìm vùng không bị bao.
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463): duyệt lưới đếm cạnh tiếp giáp với nước.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](14-do-thi-bfs-dfs.md#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0766"></a>766. Toeplitz Matrix

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/toeplitz-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/0766-toeplitz-matrix/)

### Bài toán hỏi gì

Kiểm tra xem một ma trận có hằng số trên mọi đường chéo chạy từ trên-trái xuống dưới-phải hay không (ma trận Toeplitz).

### Cách nghĩ

- **Cách trực tiếp:** liệt kê từng đường chéo (bắt đầu từ mỗi ô của hàng đầu và cột đầu), đi dọc theo nó và so sánh mọi phần tử với phần tử đầu tiên. Đúng, nhưng phải viết hai vòng khởi đầu và tính toán điểm dừng.
- **Đổi câu hỏi:** "mọi phần tử trên một đường chéo bằng nhau" tương đương với "mỗi phần tử bằng **phần tử liền trước** trên đường chéo của nó". Phần tử liền trước của `(r, c)` chính là ô trên-trái `(r - 1, c - 1)`.
- Vậy chỉ cần một vòng lặp đôi qua mọi ô không nằm ở hàng đầu hoặc cột đầu, so sánh với ô trên-trái. Tính bắc cầu của phép bằng lo phần còn lại.
- **Câu hỏi mở rộng thường gặp:** nếu ma trận quá lớn, mỗi lần chỉ đọc được một hàng thì sao? Phép so sánh chỉ cần hàng ngay trước, nên giữ hai hàng trong bộ nhớ là đủ.

### Kiến thức cần có trước

- Duyệt mảng hai chiều bằng chỉ số hàng và cột.
- Đặc điểm đường chéo chính: các ô trên cùng một đường chéo có cùng hiệu `r - c`.

### Ý tưởng và sơ đồ

Với ma trận
`[[1, 2, 3, 4], [5, 1, 2, 3], [9, 5, 1, 2]]`, mỗi ô ở hàng 2 trở đi chỉ cần nhìn lên trên-trái:

```mermaid
flowchart LR
    A["(0,0) = 1"] --> B["(1,1) = 1"] --> C["(2,2) = 1"]
    D["(0,1) = 2"] --> E["(1,2) = 2"] --> F["(2,3) = 2"]
    G["(1,0) = 5"] --> H["(2,1) = 5"]
```

Mỗi mũi tên là một phép so sánh; mọi phép đều bằng nên ma trận là Toeplitz. Logic kiểm tra:

```mermaid
flowchart TD
    S["Ô (r, c) với r ≥ 1, c ≥ 1"] --> Q{"Bằng ô (r-1, c-1)?"}
    Q -- "Không" --> F(["Trả về false"])
    Q -- "Có" --> N["Sang ô tiếp theo"]
    N --> S
    N -- "Hết ô" --> T(["Trả về true"])
```

### Các bước giải

1. Duyệt `r` từ 1 tới số hàng − 1, `c` từ 1 tới số cột − 1.
2. Nếu `matrix[r][c] != matrix[r - 1][c - 1]` thì trả về sai.
3. Duyệt xong mà không có sai khác thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được so sánh một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Thuộc tính "toàn bộ nhóm bằng nhau" thường kiểm tra được bằng "mỗi phần tử bằng phần tử liền kề" nhờ tính bắc cầu.
- Các ô trên cùng đường chéo chính có cùng `r - c`; các ô trên cùng đường chéo phụ có cùng `r + c`. Đây là khóa tiện lợi khi cần gom nhóm theo đường chéo.
- Ma trận một hàng hoặc một cột luôn thỏa mãn: vòng lặp không chạy lần nào và trả về đúng.

### Bài nâng cao gợi ý

- [498. Diagonal Traverse](#p0498): duyệt ma trận theo đường chéo, dùng khóa `r + c`.
- [1329. Sort the Matrix Diagonally](https://leetcode.com/problems/sort-the-matrix-diagonally/): gom các ô theo khóa `r - c` rồi sắp từng đường chéo.
- [48. Rotate Image](#p0048): xoay ma trận tại chỗ, luyện thao tác chỉ số hai chiều.
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): kiểm tra ràng buộc trên hàng, cột và khối của một lưới.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p0794"></a>794. Valid Tic-Tac-Toe State

**Độ khó:** Trung bình · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-tic-tac-toe-state/) · [Lời giải 4 ngôn ngữ](../../medium/0794-valid-tic-tac-toe-state/)

### Bài toán hỏi gì

Cho một bàn cờ caro 3 x 3 gồm `X`, `O` và ô trống. Hỏi thế cờ này có thể xuất hiện trong một ván thật hay không, biết X đi trước, hai bên đi luân phiên, và ván dừng ngay khi có người tạo được một hàng ba.

### Cách nghĩ

- **Ngây thơ:** sinh mọi ván cờ có thể (chỉ khoảng vài nghìn thế cờ) rồi tra xem bàn cờ có trong đó không. Chạy được vì bàn nhỏ, nhưng không dạy ta điều gì và không mở rộng được.
- **Đổi câu hỏi:** thay vì "có chuỗi nước đi nào dẫn tới đây không?", hãy hỏi "một thế cờ hợp lệ **bắt buộc** phải thỏa những gì?". Đó là tư duy **bất biến**.
- **Bất biến 1, số quân:** X đi trước và luân phiên nên `x = o` (vừa tới lượt X) hoặc `x = o + 1` (vừa tới lượt O).
- **Bất biến 2, X thắng:** nếu X có hàng ba thì nước cuối là của X, nên `x = o + 1`.
- **Bất biến 3, O thắng:** nếu O có hàng ba thì nước cuối là của O, nên `x = o`.
- **Vì sao đủ?** Bất biến 2 và 3 không thể cùng đúng, nên không bao giờ cả hai cùng thắng. Khi chỉ một bên có hàng (có thể hai hàng), các hàng đó luôn chung một ô (hai hàng rời nhau cần 6 quân cùng loại, nhiều hơn số quân một bên có trong ván 3 x 3), nên ô chung có thể là nước đi cuối và trước đó chưa ai thắng. Kiểm tra vét cạn mọi bàn cờ cũng cho kết quả khớp với ba quy tắc.

### Kiến thức cần có trước

- Duyệt mảng hai chiều, kiểm tra 8 đường thắng (3 hàng, 3 cột, 2 đường chéo).
- Tư duy bất biến: tìm điều kiện cần, rồi kiểm tra chúng có đủ không.

### Ý tưởng và sơ đồ

Cây quyết định:

```mermaid
flowchart TD
    S["Đếm x, o"] --> Q1{"o ≤ x ≤ o + 1?"}
    Q1 -- "Không" --> F1(["Sai: số quân vô lý"])
    Q1 -- "Có" --> Q2{"X có hàng ba và x ≠ o + 1?"}
    Q2 -- "Có" --> F2(["Sai: X thắng nhưng<br/>O vẫn đi tiếp"])
    Q2 -- "Không" --> Q3{"O có hàng ba và x ≠ o?"}
    Q3 -- "Có" --> F3(["Sai: O thắng nhưng<br/>X vẫn đi tiếp"])
    Q3 -- "Không" --> T(["Hợp lệ"])
```

Vài ví dụ:

```mermaid
flowchart LR
    A["'O  ' / '   ' / '   '<br/>x = 0, o = 1<br/>O đi trước: sai"] --> B["'XOX' / ' X ' / '   '<br/>x = 3, o = 1<br/>X đi hai lần liền: sai"]
    B --> C["'XXX' / '   ' / 'OOO'<br/>cả hai thắng: sai"]
    C --> D["'XOX' / 'O O' / 'XOX'<br/>x = 4, o = 4, không ai thắng: hợp lệ"]
```

### Các bước giải

1. Đếm số `X` và `O`; nếu không thỏa `o ≤ x ≤ o + 1` thì trả về sai.
2. Kiểm tra 8 đường để biết X có thắng, O có thắng.
3. Nếu X thắng mà `x ≠ o + 1`, hoặc O thắng mà `x ≠ o`, trả về sai; còn lại trả về đúng.

### Độ phức tạp

- **Thời gian:** O(1), bàn cờ cố định 3 x 3.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "trạng thái này có đạt được không?" thường giải bằng **điều kiện cần** dựa trên quy tắc chơi, sau đó lập luận (hoặc kiểm tra vét cạn) rằng chúng đủ.
- Cẩn thận các ca biên: hai đường thắng cùng lúc của một bên (hợp lệ nếu chung một ô), cả hai bên cùng thắng (luôn sai).
- Khi không gian trạng thái nhỏ, vét cạn là cách tốt để **kiểm chứng** lời giải bằng bất biến.

### Bài nâng cao gợi ý

- [1275. Find Winner on a Tic Tac Toe Game](https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/): cho chuỗi nước đi, xác định người thắng hoặc hòa.
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): kiểm tra tính hợp lệ của bảng Sudoku bằng các ràng buộc hàng, cột, khối.
- [37. Sudoku Solver](09-quay-lui.md#p0037): từ kiểm tra hợp lệ sang tìm lời giải bằng quay lui.
- [909. Snakes and Ladders](https://leetcode.com/problems/snakes-and-ladders/): mô phỏng luật chơi trên bàn cờ, kết hợp BFS.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)
