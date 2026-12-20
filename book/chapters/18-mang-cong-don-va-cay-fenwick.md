# Chương 18. Mảng cộng dồn và cây Fenwick

Rất nhiều câu hỏi trên mảng có dạng "tổng (hoặc số lượng) của đoạn từ `i` đến `j` là bao nhiêu?". Cộng lại từng phần tử mỗi lần hỏi tốn O(n). Chương này trình bày hai công cụ để trả lời nhanh hơn: **mảng cộng dồn** (prefix sum) khi dữ liệu không đổi, và **cây Fenwick** (Binary Indexed Tree) khi dữ liệu vừa bị hỏi vừa bị sửa.

Ý tưởng chung: **tính trước một ít thông tin trung gian** để mỗi câu hỏi chỉ cần ghép vài con số. Mảng cộng dồn ghép đúng hai số. Cây Fenwick ghép O(log n) số, đổi lại cho phép sửa một phần tử cũng trong O(log n).

## Kiến thức nền

- **Mảng cộng dồn:** `P[0] = 0`, `P[i+1] = P[i] + a[i]`. Tổng đoạn `[i, j]` bằng `P[j+1] - P[i]`. Dùng thêm một phần tử đầu bằng 0 giúp không phải xét riêng trường hợp `i = 0` ([303. Range Sum Query - Immutable](#p0303)).
- **Cộng dồn hai chiều và bao hàm loại trừ:** tổng hình chữ nhật = toàn khối trừ hai dải rồi cộng lại góc bị trừ hai lần ([304. Range Sum Query 2D - Immutable](#p0304)).
- **Bit thấp nhất `i & -i`:** cây Fenwick dùng nó để biết mỗi ô phụ trách bao nhiêu phần tử, nhảy lên khi cập nhật và nhảy xuống khi tính tổng.
- **Nén giá trị:** khi giá trị lớn hoặc âm, sắp xếp các giá trị khác nhau rồi thay mỗi giá trị bằng thứ hạng của nó, để dùng làm chỉ số trong cây Fenwick ([315. Count of Smaller Numbers After Self](#p0315)).
- **Trộn trong merge sort để đếm cặp:** khi hai nửa đã có thứ tự, có thể đếm các cặp (một bên trái, một bên phải) thỏa điều kiện bằng hai con trỏ ([327. Count of Range Sum](#p0327)).

## Các mẫu tư duy thường gặp

1. **Biến tổng đoạn thành hiệu hai tiền tố:** mọi câu hỏi về đoạn quy về câu hỏi về hai điểm ([303. Range Sum Query - Immutable](#p0303), [304. Range Sum Query 2D - Immutable](#p0304)).
2. **Có sửa thì dùng Fenwick:** cập nhật một điểm và hỏi tổng tiền tố, cả hai O(log n) ([307. Range Sum Query - Mutable](#p0307)).
3. **Đếm "bao nhiêu phần tử đứng sau và nhỏ hơn":** duyệt từ phải sang trái, hỏi cây Fenwick số giá trị nhỏ hơn đã thấy, rồi thêm phần tử hiện tại vào cây ([315. Count of Smaller Numbers After Self](#p0315)).
4. **Đếm đoạn có tổng trong khoảng:** đổi sang tiền tố, rồi đếm các cặp `P[j] - P[i]` nằm trong `[lower, upper]` bằng merge sort hoặc Fenwick ([327. Count of Range Sum](#p0327)).
5. **Tiền tố kết hợp bảng băm:** đếm đoạn có tổng đúng bằng k bằng cách ghi số lần mỗi tổng tiền tố đã xuất hiện ([560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)).

```mermaid
flowchart TD
  A{"Câu hỏi về tổng hoặc<br/>số lượng trên một đoạn"} --> B{"Mảng có bị sửa<br/>giữa các câu hỏi?"}
  B -- "Không" --> C["Mảng cộng dồn,<br/>mỗi câu hỏi O(1)"]
  B -- "Có, sửa từng điểm" --> D["Cây Fenwick,<br/>sửa và hỏi O(log n)"]
  A --> E{"Cần đếm cặp i < j<br/>thỏa điều kiện?"}
  E -- "So sánh giá trị" --> F["Nén giá trị + Fenwick,<br/>duyệt một chiều"]
  E -- "So sánh tổng tiền tố" --> G["Merge sort trên mảng tiền tố,<br/>đếm khi trộn"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 303 | [Range Sum Query - Immutable](#p0303) | Dễ | Prefix sums; a range is a difference of two prefixes |
| 304 | [Range Sum Query 2D - Immutable](#p0304) | Trung bình | 2D prefix sums with inclusion-exclusion |
| 307 | [Range Sum Query - Mutable](#p0307) | Trung bình | Fenwick tree (binary indexed tree) for point update and prefix sum |
| 315 | [Count of Smaller Numbers After Self](#p0315) | Khó | Right-to-left scan with a Fenwick tree over compressed values |
| 327 | [Count of Range Sum](#p0327) | Khó | Merge sort on prefix sums, counting across halves |

---

## <a id="p0303"></a>303. Range Sum Query - Immutable

**Độ khó:** Dễ · **Tag:** Array, Design, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/range-sum-query-immutable/) · [Lời giải 4 ngôn ngữ](../../easy/0303-range-sum-query-immutable/)

### Bài toán hỏi gì

Thiết kế một lớp bọc quanh một mảng **không đổi**, trả lời thật nhanh rất nhiều câu hỏi dạng: tổng các phần tử từ vị trí `left` đến `right` (tính cả hai đầu) là bao nhiêu?

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn cộng lại từ `left` đến `right`, mất O(n). Với rất nhiều truy vấn, tổng chi phí là O(n · q).
- **Câu hỏi mở khóa:** mảng không bao giờ đổi, vậy *có phần việc nào làm một lần mà dùng lại cho mọi truy vấn không?*
- Có: tổng một đoạn = (tổng từ đầu đến `right`) − (tổng từ đầu đến trước `left`). Nếu lưu sẵn mọi "tổng từ đầu", mỗi truy vấn chỉ còn một phép trừ.
- Đây là **tổng tiền tố** (prefix sum), một trong những kỹ thuật được dùng nhiều nhất trên LeetCode.
- Mẹo nhỏ nhưng quan trọng: cho mảng `prefix` dài `n + 1` với `prefix[0] = 0`. Khi đó công thức `prefix[right + 1] - prefix[left]` đúng cả khi `left = 0`, không cần xét riêng.

### Kiến thức cần có trước

- Mảng và vòng lặp tích lũy.
- Thiết kế lớp: khởi tạo một lần, gọi phương thức nhiều lần (như [155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155)).

### Ý tưởng và sơ đồ

Với `nums = [-2, 0, 3, -5, 2, -1]`, mảng tiền tố là `[0, -2, -2, 1, -4, -2, -3]`. Truy vấn `(2, 5)`:

```mermaid
flowchart LR
    P6["prefix[6] = -3<br/>tổng 6 phần tử đầu"] --> M["-3 - (-2) = -1"]
    P2["prefix[2] = -2<br/>tổng 2 phần tử đầu"] --> M
    M --> R(["sumRange(2, 5) = -1"])
```

Ý nghĩa: đoạn `[2..5]` chính là "6 phần tử đầu" bỏ đi "2 phần tử đầu".

### Các bước giải

1. Trong hàm khởi tạo, tạo `prefix` độ dài `n + 1`, `prefix[0] = 0`.
2. Với mỗi `i`: `prefix[i + 1] = prefix[i] + nums[i]`.
3. `sumRange(left, right)` trả về `prefix[right + 1] - prefix[left]`.

### Độ phức tạp

- **Thời gian:** O(n) để dựng, O(1) mỗi truy vấn.
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- **Tiền xử lý một lần, trả lời nhiều lần**: dấu hiệu là đề có "nhiều truy vấn" trên dữ liệu không đổi.
- Thêm phần tử 0 ở đầu mảng tiền tố để tránh lỗi lệch một (off-by-one) và trường hợp đặc biệt.
- Tổng tiền tố biến "tổng một đoạn" thành "hiệu hai điểm", ý tưởng này còn mở ra mẫu "tiền tố + bảng băm" để đếm đoạn con.
- Nếu mảng **có thể thay đổi**, tiền tố mất tác dụng (một lần sửa làm hỏng O(n) giá trị): cần cây Fenwick hoặc cây phân đoạn.

### Bài nâng cao gợi ý

- [304. Range Sum Query 2D - Immutable](#p0304): đưa tiền tố lên hai chiều với bao hàm loại trừ.
- [307. Range Sum Query - Mutable](#p0307): mảng được cập nhật, cần cây Fenwick.
- [560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/): đếm đoạn con có tổng k bằng tiền tố và bảng băm.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): cùng tư duy tích lũy tiền tố và hậu tố, nhưng với phép nhân.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Design, Prefix Sum)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [284. Peeking Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0284) (Array, Design)
- [307. Range Sum Query - Mutable](#p0307) (Array, Design)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)

---

## <a id="p0304"></a>304. Range Sum Query 2D - Immutable

**Độ khó:** Trung bình · **Tag:** Array, Design, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/range-sum-query-2d-immutable/) · [Lời giải 4 ngôn ngữ](../../medium/0304-range-sum-query-2d-immutable/)

### Bài toán hỏi gì

Thiết kế một lớp bọc quanh một ma trận số nguyên **không đổi**, trả lời nhanh nhiều truy vấn: tổng các ô trong hình chữ nhật có góc trên trái `(row1, col1)` và góc dưới phải `(row2, col2)`.

### Cách nghĩ

- **Ngây thơ:** cộng từng ô của hình chữ nhật, O(rows · cols) mỗi truy vấn.
- **Bước tiến đầu tiên:** dùng tiền tố một chiều cho từng hàng ([303. Range Sum Query - Immutable](#p0303)), mỗi truy vấn còn O(rows). Tốt hơn, nhưng vẫn chưa phải O(1).
- **Câu hỏi mở khóa:** *có thể mô tả mọi hình chữ nhật bằng vài hình chữ nhật "neo ở góc trên trái" không?*
- Gọi `pre[r][c]` là tổng của hình chữ nhật gồm `r` hàng đầu và `c` cột đầu. Hình cần tính = hình lớn neo đến góc dưới phải, trừ dải phía trên, trừ dải bên trái, và **cộng lại** góc trên trái vì nó bị trừ hai lần. Đó là nguyên lý **bao hàm loại trừ**.
- Chính công thức đó, đọc ngược, cho cách dựng bảng trong một lượt: `pre[r+1][c+1] = ô hiện tại + pre[r][c+1] + pre[r+1][c] - pre[r][c]`.
- Thêm một hàng 0 và một cột 0 ở đầu bảng để mọi công thức không phải xét biên.

### Kiến thức cần có trước

- Tổng tiền tố một chiều ([303. Range Sum Query - Immutable](#p0303)).
- Duyệt ma trận hai chiều và chỉ số hàng/cột.
- Nguyên lý bao hàm loại trừ cho hai tập.

### Ý tưởng và sơ đồ

Bốn hình chữ nhật neo ở góc trên trái ghép thành hình cần tính:

```mermaid
flowchart LR
    A["pre[r2+1][c2+1]<br/>hình lớn đến góc dưới phải"] -- "trừ" --> B["pre[r1][c2+1]<br/>dải phía trên"]
    B -- "trừ" --> C["pre[r2+1][c1]<br/>dải bên trái"]
    C -- "cộng lại" --> D["pre[r1][c1]<br/>góc bị trừ hai lần"]
    D --> R(["Tổng hình chữ nhật cần tìm"])
```

Khi dựng bảng, mỗi ô chỉ phụ thuộc ba ô đã tính: trên, trái và chéo trên trái.

```mermaid
flowchart TD
    U["pre[r][c+1] (ô trên)"] --> X["pre[r+1][c+1]"]
    L["pre[r+1][c] (ô trái)"] --> X
    D["pre[r][c] (ô chéo), bị trừ"] --> X
    M["matrix[r][c]"] --> X
```

Với ma trận mẫu, truy vấn `(2, 1, 4, 3)` cho 8: bảng cho phép lấy kết quả chỉ bằng 4 lần tra.

### Các bước giải

1. Tạo `pre` kích thước `(rows + 1) x (cols + 1)`, toàn số 0.
2. Duyệt mọi ô `(r, c)`: `pre[r+1][c+1] = matrix[r][c] + pre[r][c+1] + pre[r+1][c] - pre[r][c]`.
3. `sumRegion(r1, c1, r2, c2) = pre[r2+1][c2+1] - pre[r1][c2+1] - pre[r2+1][c1] + pre[r1][c1]`.

### Độ phức tạp

- **Thời gian:** O(rows · cols) để dựng, O(1) mỗi truy vấn.
- **Bộ nhớ:** O(rows · cols) cho bảng tiền tố.

### Sau bài này bạn nên biết

- Tiền tố mở rộng tự nhiên lên nhiều chiều; ở chiều d, mỗi truy vấn cần 2^d lần tra theo bao hàm loại trừ.
- Hàng và cột đệm bằng 0 giúp tránh hàng loạt điều kiện biên.
- Lỗi hay gặp: nhầm `row` với `col`, hoặc quên `+1` khi đổi từ chỉ số ô sang chỉ số bảng tiền tố.
- Bảng tiền tố 2D còn dùng để tính nhanh tổng của mọi khối k × k, hoặc kiểm tra một vùng có toàn số 0 hay không.

### Bài nâng cao gợi ý

- [1314. Matrix Block Sum](https://leetcode.com/problems/matrix-block-sum/): áp dụng trực tiếp bảng tiền tố 2D cho mọi ô.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): DP trên ma trận với cùng kiểu phụ thuộc trên, trái, chéo.
- [307. Range Sum Query - Mutable](#p0307): khi dữ liệu thay đổi, chuyển sang cây Fenwick (và có thể mở rộng lên 2D).
- [85. Maximal Rectangle](07-ngan-xep.md#p0085): hình chữ nhật lớn nhất toàn số 1, kết hợp tích lũy theo hàng với ngăn xếp.

### Bài liên quan (cùng tag)

- [303. Range Sum Query - Immutable](#p0303) (Array, Design, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Matrix, Prefix Sum)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Matrix)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Matrix)

---

## <a id="p0307"></a>307. Range Sum Query - Mutable

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Design, Binary Indexed Tree, Segment Tree, Sqrt Decomposition · [Đề bài trên LeetCode](https://leetcode.com/problems/range-sum-query-mutable/) · [Lời giải 4 ngôn ngữ](../../medium/0307-range-sum-query-mutable/)

### Bài toán hỏi gì

Thiết kế lớp bọc quanh một mảng số nguyên hỗ trợ hai thao tác xen kẽ nhau: **gán lại** một phần tử, và tính **tổng một đoạn** `[left, right]`. Cả hai đều phải nhanh.

### Cách nghĩ

- **Hai thái cực:**
  - giữ nguyên mảng: cập nhật O(1) nhưng truy vấn O(n);
  - giữ tổng tiền tố như [303. Range Sum Query - Immutable](#p0303): truy vấn O(1) nhưng mỗi lần cập nhật phải sửa O(n) tiền tố.
  Khi số cập nhật và truy vấn đều lớn, cả hai đều là O(n) mỗi thao tác.
- **Câu hỏi mở khóa:** *có cách chia mảng thành các khối sao cho mỗi tiền tố ghép từ ít khối, và mỗi phần tử chỉ nằm trong ít khối không?* Nếu cả hai con số đều là O(log n), cả hai thao tác đều là O(log n).
- **Cây Fenwick** (Binary Indexed Tree) làm đúng điều đó bằng biểu diễn nhị phân của chỉ số (đánh số từ 1): ô `i` lưu tổng của `i & -i` phần tử kết thúc tại `i` (`i & -i` là bit 1 thấp nhất của `i`).
  - **Tính tiền tố đến `i`:** cộng `tree[i]`, rồi bỏ bit thấp nhất `i -= i & -i`; mỗi bước xóa một bit 1, nên tối đa log n bước.
  - **Cập nhật vị trí `i`:** cộng vào `tree[i]`, rồi `i += i & -i` để đi lên các ô có khối chứa `i`.
- Đề yêu cầu **gán** giá trị, còn Fenwick hỗ trợ **cộng thêm**; nên giữ một bản sao mảng để tính `delta = val - cũ`.
- Cây phân đoạn (segment tree) cũng giải được với cùng độ phức tạp; Fenwick ngắn gọn hơn khi chỉ cần tổng.

### Kiến thức cần có trước

- Tổng tiền tố và công thức "tổng đoạn = hiệu hai tiền tố" ([303. Range Sum Query - Immutable](#p0303)).
- Biểu diễn nhị phân và mẹo `i & -i` lấy bit thấp nhất (xem chương Toán và bit, ví dụ [191. Number of 1 Bits](05-toan-va-bit.md#p0191)).

### Ý tưởng và sơ đồ

Với n = 8, mỗi ô Fenwick phụ trách một khối (đánh số từ 1). Truy vấn tiền tố đến 7 đi xuống: `7 → 6 → 4 → 0`, cộng ba khối `[7]`, `[5..6]`, `[1..4]`:

```mermaid
flowchart LR
    Q7["tree[7]<br/>khối [7..7]"] -- "7 - 1 = 6" --> Q6["tree[6]<br/>khối [5..6]"]
    Q6 -- "6 - 2 = 4" --> Q4["tree[4]<br/>khối [1..4]"]
    Q4 -- "4 - 4 = 0" --> D(["Tiền tố 7 = tổng ba khối"])
```

Cập nhật vị trí 3 đi lên: `3 → 4 → 8`, vì chỉ các khối `[3..3]`, `[1..4]`, `[1..8]` chứa vị trí 3:

```mermaid
flowchart LR
    U3["tree[3] += delta"] -- "3 + 1 = 4" --> U4["tree[4] += delta"]
    U4 -- "4 + 4 = 8" --> U8["tree[8] += delta"]
    U8 -- "16 > n" --> S(["Dừng"])
```

### Các bước giải

1. Sao chép `nums`; tạo `tree` dài `n + 1` toàn 0.
2. Dựng trong O(n): với mỗi `j` từ 1 đến n, `tree[j] += nums[j-1]`, rồi cộng `tree[j]` vào ô cha `j + (j & -j)` nếu ô cha còn trong mảng.
3. `prefix(i)`: cộng `tree[i]` rồi `i -= i & -i` cho đến khi `i = 0`.
4. `update(index, val)`: `delta = val - nums[index]`, lưu `val`; từ `i = index + 1`, cộng `delta` vào `tree[i]` rồi `i += i & -i` khi `i <= n`.
5. `sumRange(left, right) = prefix(right + 1) - prefix(left)`.

### Độ phức tạp

- **Thời gian:** O(n) để dựng, O(log n) cho mỗi cập nhật và mỗi truy vấn.
- **Bộ nhớ:** O(n) cho cây và bản sao mảng.

### Sau bài này bạn nên biết

- Cây Fenwick: "cập nhật điểm, truy vấn tiền tố" trong O(log n) với chưa đến 15 dòng code.
- Fenwick dùng chỉ số **từ 1**; quên đổi chỉ số là lỗi kinh điển (với `i = 0`, vòng lặp cập nhật chạy mãi vì `0 & -0 = 0`).
- Fenwick cộng dồn; muốn "gán" thì giữ mảng gốc để tính phần chênh lệch.
- Nhận diện bài: dữ liệu **thay đổi** xen kẽ **truy vấn đoạn** → nghĩ tới Fenwick hoặc cây phân đoạn.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](#p0315): dùng Fenwick để **đếm** thay vì cộng tổng, kèm nén tọa độ.
- [327. Count of Range Sum](#p0327): đếm đoạn con có tổng trong khoảng, Fenwick hoặc merge sort trên tổng tiền tố.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp nghịch thế có điều kiện, cùng họ với bài 315.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [406. Queue Reconstruction by Height](11-tham-lam.md#p0406) (Array, Binary Indexed Tree, Segment Tree)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Divide and Conquer)

---

## <a id="p0315"></a>315. Count of Smaller Numbers After Self

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap · [Đề bài trên LeetCode](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) · [Lời giải 4 ngôn ngữ](../../hard/0315-count-of-smaller-numbers-after-self/)

### Bài toán hỏi gì

Với mỗi vị trí trong một mảng số nguyên, đếm xem có bao nhiêu phần tử **ở bên phải** nó mà **nhỏ hơn hẳn** nó. Trả về mảng các số đếm.

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, quét hết bên phải, O(n²). Với n đến 10⁵, quá chậm.
- **Đổi góc nhìn:** đi từ **phải sang trái**. Khi đứng ở `i`, những phần tử đã đi qua chính xác là các phần tử bên phải `i`. Câu hỏi trở thành: *trong tập các giá trị đã thấy, có bao nhiêu giá trị nhỏ hơn `x`?* rồi *thêm `x` vào tập*.
- Hai thao tác "đếm số phần tử nhỏ hơn" và "thêm một phần tử" chính là **truy vấn tiền tố** và **cập nhật điểm** nếu ta đánh chỉ số theo **giá trị**: ô `v` đếm số lần đã thấy giá trị `v`. **Cây Fenwick** làm cả hai trong O(log n).
- Giá trị có thể âm và trải rộng, nên **nén tọa độ**: sắp xếp các giá trị khác nhau, gán hạng 1..m. Chỉ thứ tự là quan trọng, độ lớn thật không quan trọng.
- Đếm **nhỏ hơn hẳn** nên truy vấn đến hạng `rank(x) - 1`, bỏ qua các phần tử bằng `x`.
- Cách khác cùng O(n log n): **merge sort đếm nghịch thế**. Khi trộn, mỗi phần tử bên trái đếm bao nhiêu phần tử bên phải đã "chen lên" trước nó.

### Kiến thức cần có trước

- Cây Fenwick: cập nhật điểm, truy vấn tiền tố ([307. Range Sum Query - Mutable](#p0307)).
- Nén tọa độ bằng sắp xếp và bảng băm.
- Merge sort ([148. Sort List](06-danh-sach-lien-ket.md#p0148)) cho lời giải thay thế.

### Ý tưởng và sơ đồ

Mỗi bước khi đi từ phải sang trái gồm hai thao tác trên Fenwick:

```mermaid
flowchart LR
    X["Phần tử x tại i<br/>(đi từ phải sang)"] --> Q["Đếm số giá trị đã thấy<br/>có hạng < rank(x)"]
    Q --> W["result[i] = số đếm"]
    W --> A["Thêm 1 tại rank(x)"]
    A --> N["Sang i - 1"]
```

Với `nums = [5, 2, 6, 1]` (hạng: 1→1, 2→2, 5→3, 6→4):

```mermaid
flowchart TD
    S3["i = 3, x = 1<br/>đã thấy: rỗng<br/>đếm = 0"] --> S2["i = 2, x = 6<br/>đã thấy: 1<br/>đếm = 1"]
    S2 --> S1["i = 1, x = 2<br/>đã thấy: 1, 6<br/>đếm = 1"]
    S1 --> S0["i = 0, x = 5<br/>đã thấy: 1, 6, 2<br/>đếm = 2"]
    S0 --> R(["Kết quả [2, 1, 1, 0]"])
```

### Các bước giải

1. Sắp xếp các giá trị khác nhau, gán hạng 1..m.
2. Tạo cây Fenwick độ dài `m + 1` toàn 0.
3. Với `i` từ `n - 1` về 0: `result[i]` = tổng tiền tố đến `rank(nums[i]) - 1`; rồi cộng 1 tại `rank(nums[i])`.
4. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và n thao tác Fenwick.
- **Bộ nhớ:** O(n) cho bảng hạng, cây và kết quả.

### Sau bài này bạn nên biết

- **Duyệt theo thứ tự khéo léo** biến "đếm trên phần còn lại" thành "đếm trên những gì đã thấy".
- **Fenwick theo giá trị + nén tọa độ** là bộ đôi chuẩn cho các bài đếm cặp có thứ tự.
- Phân biệt "nhỏ hơn hẳn" (`rank - 1`) và "nhỏ hơn hoặc bằng" (`rank`); phần tử trùng là chỗ hay sai.
- Merge sort đếm nghịch thế là lựa chọn thay thế không cần cấu trúc dữ liệu riêng.

### Bài nâng cao gợi ý

- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp `i < j` với `nums[i] > 2 * nums[j]`, cùng kỹ thuật merge sort hoặc Fenwick.
- [327. Count of Range Sum](#p0327): Fenwick hoặc merge sort trên tổng tiền tố.
- [1649. Create Sorted Array through Instructions](https://leetcode.com/problems/create-sorted-array-through-instructions/): đếm phần tử nhỏ hơn và lớn hơn khi chèn, Fenwick trực tiếp.

### Bài liên quan (cùng tag)

- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Binary Search, Divide and Conquer)
- [240. Search a 2D Matrix II](08-tim-kiem-nhi-phan.md#p0240) (Array, Binary Search, Divide and Conquer)

---

## <a id="p0327"></a>327. Count of Range Sum

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap · [Đề bài trên LeetCode](https://leetcode.com/problems/count-of-range-sum/) · [Lời giải 4 ngôn ngữ](../../hard/0327-count-of-range-sum/)

### Bài toán hỏi gì

Đếm số mảng con liên tiếp có tổng nằm trong đoạn đóng `[lower, upper]`.

### Cách nghĩ

- **Vét cạn:** duyệt mọi cặp đầu cuối, O(n²) mảng con (kể cả khi dùng tổng tiền tố để tính tổng trong O(1)). Quá chậm với n cỡ 10⁵.
- **Đổi bài toán:** đặt `P[0] = 0`, `P[j]` là tổng `j` phần tử đầu. Tổng của đoạn `nums[i..j-1]` là `P[j] - P[i]`. Bài toán trở thành: **đếm số cặp `i < j` sao cho `lower <= P[j] - P[i] <= upper`**. Không còn chữ "mảng con" nào nữa, chỉ còn đếm cặp trên một mảng số.
- **Câu hỏi mở khóa:** *"Đếm cặp `i < j` thỏa một điều kiện về giá trị, như bài đếm nghịch thế, thì làm thế nào?"* Dùng **merge sort**. Chia mảng `P` làm đôi. Các cặp nằm gọn trong một nửa được đếm đệ quy. Các cặp **vắt ngang** luôn có `i` ở nửa trái, `j` ở nửa phải, nên điều kiện `i < j` tự động thỏa, và ta được tự do **sắp xếp** từng nửa.
- Khi hai nửa đã sắp xếp: với mỗi `P[i]` bên trái theo thứ tự tăng, các `P[j]` bên phải thỏa điều kiện tạo thành **một cửa sổ liên tiếp** `[a, b)`, và cả `a` lẫn `b` chỉ tiến về phía trước khi `P[i]` tăng. Đếm cặp vắt ngang chỉ mất thời gian tuyến tính.
- Các cách khác: cây chỉ số nhị phân (Fenwick) hoặc cây phân đoạn trên tổng tiền tố đã nén tọa độ, cũng O(n log n).

### Kiến thức cần có trước

- Tổng tiền tố.
- Merge sort và bước trộn hai mảng đã sắp xếp ([88. Merge Sorted Array](02-hai-con-tro.md#p0088), [148. Sort List](06-danh-sach-lien-ket.md#p0148)).
- Hai con trỏ trên mảng đã sắp xếp.

### Ý tưởng và sơ đồ

Sơ đồ chia để trị:

```mermaid
flowchart TD
    A["sortCount(P[lo..hi))"] --> L["Đệ quy nửa trái<br/>đếm cặp bên trong, sắp xếp"]
    A --> R["Đệ quy nửa phải<br/>đếm cặp bên trong, sắp xếp"]
    L --> X["Đếm cặp vắt ngang<br/>cửa sổ trượt [a, b) bên phải"]
    R --> X
    X --> M["Trộn hai nửa"]
    M --> O(["Trả về tổng số cặp"])
```

Ví dụ `nums = [-2, 5, -1]`, đoạn `[-2, 2]`: `P = [0, -2, 3, 2]`. Ở tầng trên cùng, nửa trái đã sắp xếp là `[-2, 0]`, nửa phải là `[2, 3]`:

```mermaid
flowchart LR
    I1["P[i] = -2<br/>cần P[j] trong [-4, 0]"] --> W1["cửa sổ rỗng: 0 cặp"]
    I2["P[i] = 0<br/>cần P[j] trong [-2, 2]"] --> W2["chỉ có 2: 1 cặp"]
    W1 --> S(["Vắt ngang: 1 cặp<br/>cộng 2 cặp bên trong = 3"])
    W2 --> S
```

Hai cặp bên trong là `(0, -2)` ở nửa trái (đoạn `[-2]`) và `(3, 2)` ở nửa phải (đoạn `[-1]`).

### Các bước giải

1. Tính mảng tổng tiền tố độ dài `n + 1` (dùng số 64 bit nếu ngôn ngữ cần).
2. Hàm `sortCount(lo, hi)`: nếu đoạn có không quá một phần tử thì trả về 0.
3. Đệ quy hai nửa và cộng kết quả.
4. Với `a = b = mid`, duyệt `i` ở nửa trái: đẩy `a` qua các giá trị nhỏ hơn `P[i] + lower`, đẩy `b` qua các giá trị không vượt `P[i] + upper`, cộng `b - a`.
5. Trộn hai nửa đã sắp xếp, trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n): log n tầng, mỗi tầng tuyến tính.
- **Bộ nhớ:** O(n) cho tổng tiền tố và mảng tạm khi trộn.

### Sau bài này bạn nên biết

- **Tổng mảng con = hiệu hai tổng tiền tố**: biến bài "mảng con" thành bài "cặp chỉ số".
- Mẫu **merge sort đếm cặp**: khi điều kiện là `i < j` cộng một điều kiện giá trị, phần vắt ngang có thể đếm sau khi sắp xếp từng nửa.
- Tổng tiền tố có thể **tràn 32 bit**: dùng `long` trong C#; trong JS số vẫn chính xác vì nhỏ hơn 2⁵³.
- Điều kiện hai đầu đoạn: `a` dừng ở giá trị đầu tiên `>= P[i] + lower`, `b` dừng ở giá trị đầu tiên `> P[i] + upper`.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](#p0315): cùng kỹ thuật merge sort đếm cặp, kết quả theo từng phần tử.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp với điều kiện `nums[i] > 2 · nums[j]`, khuôn mẫu gần như y hệt.
- [560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/): phiên bản "bằng đúng k", chỉ cần bảng băm trên tổng tiền tố.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Binary Search, Divide and Conquer)
- [240. Search a 2D Matrix II](08-tim-kiem-nhi-phan.md#p0240) (Array, Binary Search, Divide and Conquer)
