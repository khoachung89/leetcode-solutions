# Chương 13. Cây nhị phân

Cây nhị phân là cấu trúc trong đó mỗi nút có tối đa hai con: con trái và con phải. Cây là cấu trúc **đệ quy tự nhiên**: một cây là "rỗng" hoặc "một nút gốc cùng hai cây con". Vì vậy hầu hết bài về cây đều giải bằng cách hỏi: *nếu đã biết đáp án cho cây con trái và cây con phải, ghép lại thế nào cho cả cây?*

**Cây nhị phân tìm kiếm (BST)** thêm một ràng buộc: mọi giá trị trong cây con trái nhỏ hơn gốc, mọi giá trị trong cây con phải lớn hơn gốc, và điều này đúng tại **mọi** nút. Hệ quả quan trọng nhất: duyệt trung thứ tự (in-order) một BST cho ra dãy **tăng dần**.

## Kiến thức nền

- **Thuật ngữ:** gốc, lá, cha, con, độ sâu (khoảng cách tới gốc), chiều cao `h` (độ sâu lớn nhất). Cây cân bằng có `h ≈ log n`; cây suy biến thành chuỗi có `h = n`.
- **Ba thứ tự duyệt theo chiều sâu (DFS):**
  - Tiền thứ tự (pre-order): gốc, trái, phải.
  - Trung thứ tự (in-order): trái, gốc, phải.
  - Hậu thứ tự (post-order): trái, phải, gốc.
- **Duyệt theo chiều rộng (BFS):** từng tầng một, dùng hàng đợi.
- **Đệ quy và ngăn xếp:** mọi lời giải đệ quy trên cây đều có thể viết lại bằng ngăn xếp tường minh. Làm vậy khi cây có thể rất sâu (chuỗi 10⁴ nút) để tránh tràn ngăn xếp lời gọi.
- **Bộ nhớ:** đệ quy hay ngăn xếp đều tốn O(h). Duyệt Morris đạt O(1) bằng cách tạm "nối chỉ" trong cây rồi gỡ ra.
- Trong kho, nút cây là lớp `TreeNode` với `val`, `left`, `right`.

## Các mẫu tư duy thường gặp

1. **Đệ quy "hỏi hai con rồi ghép":** đáp án của nút tính từ đáp án hai cây con. Ví dụ so sánh hai cây ([100. Same Tree](#p0100)).
2. **Truyền ràng buộc từ trên xuống:** mỗi nút nhận thông tin từ tổ tiên (ví dụ khoảng giá trị hợp lệ). Ví dụ kiểm tra BST ([98. Validate Binary Search Tree](#p0098)).
3. **Khai thác in-order của BST:** biến câu hỏi về cây thành câu hỏi về một dãy tăng dần. Ví dụ [98. Validate Binary Search Tree](#p0098), sửa BST bị đổi chỗ ([99. Recover Binary Search Tree](#p0099)).
4. **Duyệt bằng ngăn xếp tường minh / Morris:** khi cần kiểm soát bộ nhớ hoặc tránh đệ quy. Ví dụ [94. Binary Tree Inorder Traversal](#p0094), [99. Recover Binary Search Tree](#p0099).
5. **Chọn gốc rồi dựng hai phía:** sinh hoặc đếm cây bằng cách thử mọi giá trị làm gốc. Ví dụ [95. Unique Binary Search Trees II](#p0095), [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (chương Quy hoạch động).

```mermaid
flowchart TD
    P["Bài toán trên cây nhị phân"] --> Q1{"Đáp án của nút chỉ cần<br/>đáp án của hai cây con?"}
    Q1 -- "Có" --> R1["Đệ quy hậu thứ tự:<br/>hỏi hai con rồi ghép"]
    Q1 -- "Không" --> Q2{"Nút cần thông tin<br/>từ tổ tiên?"}
    Q2 -- "Có" --> R2["Truyền tham số xuống:<br/>(nút, ràng buộc)"]
    Q2 -- "Không" --> Q3{"Là BST và câu hỏi<br/>liên quan thứ tự giá trị?"}
    Q3 -- "Có" --> R3["Duyệt in-order:<br/>coi như dãy tăng dần"]
    Q3 -- "Không" --> Q4{"Cần dựng / đếm<br/>mọi cây?"}
    Q4 -- "Có" --> R4["Chọn gốc, đệ quy hai phía<br/>(có ghi nhớ)"]
    Q4 -- "Không" --> R5["Duyệt theo tầng (BFS)<br/>hoặc kết hợp các mẫu trên"]
    R1 --> M{"Cây có thể rất sâu<br/>hoặc cần O(1) bộ nhớ?"}
    R3 --> M
    M -- "Có" --> S["Ngăn xếp tường minh<br/>hoặc duyệt Morris"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 94 | [Binary Tree Inorder Traversal](#p0094) | Dễ | Iterative in-order walk with an explicit stack of left spines |
| 95 | [Unique Binary Search Trees II](#p0095) | Trung bình | Pick each root, combine all left and right subtrees of each value range (memoized) |
| 98 | [Validate Binary Search Tree](#p0098) | Trung bình | DFS passing down the open (low, high) interval each node must fit in |
| 99 | [Recover Binary Search Tree](#p0099) | Trung bình | Morris in-order walk finds the two inversions, then swap the values |
| 100 | [Same Tree](#p0100) | Dễ | Walk both trees in lockstep, comparing paired nodes |

---

## <a id="p0094"></a>94. Binary Tree Inorder Traversal

**Độ khó:** Dễ · **Tag:** Stack, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-inorder-traversal/) · [Lời giải 4 ngôn ngữ](../../easy/0094-binary-tree-inorder-traversal/)

### Bài toán hỏi gì

Trả về các giá trị của một cây nhị phân theo **trung thứ tự** (in-order): với mỗi nút, liệt kê toàn bộ cây con trái, rồi chính nút đó, rồi toàn bộ cây con phải. Câu hỏi mở rộng yêu cầu làm **không dùng đệ quy**.

### Cách nghĩ

- **Đệ quy:** ba dòng: duyệt trái, ghi nút, duyệt phải. Đúng ngay, nhưng với cây suy biến thành chuỗi 10⁴ nút có thể tràn ngăn xếp lời gọi ở một số ngôn ngữ, và đề muốn ta hiểu điều gì đang xảy ra bên dưới.
- **Câu hỏi then chốt:** khi đệ quy chạy, ngăn xếp lời gọi đang giữ gì? Nó giữ **các nút đang chờ**: những nút đã đi vào cây con trái của chúng nhưng chưa được ghi. Ta tự quản lý ngăn xếp đó.
- **Quan sát:** từ một nút bất kỳ, giá trị đầu tiên được ghi nằm ở **cuối chuỗi con trái** của nó. Vậy đẩy cả chuỗi trái vào ngăn xếp. Khi lấy một nút ra, cây con trái của nó đã xong: ghi nó, rồi chuyển sang con phải, nơi bắt đầu một chuỗi trái mới.
- Mỗi nút được đẩy và lấy ra đúng một lần, nên O(n).

### Kiến thức cần có trước

- Cấu trúc nút cây nhị phân, đệ quy trên cây.
- Ngăn xếp (LIFO): đẩy, lấy ra.
- Định nghĩa ba thứ tự duyệt (xem phần mở đầu chương).

### Ý tưởng và sơ đồ

Cây mẫu:

```mermaid
flowchart TD
    N4["4"] --> N2["2"]
    N4 --> N6["6"]
    N2 --> N1["1"]
    N2 --> N3["3"]
    N6 --> N5["5"]
    N6 --> N7["7"]
```

Diễn biến ngăn xếp (đáy bên trái):

```mermaid
flowchart TD
    S1["Đẩy chuỗi trái: [4, 2, 1]"] --> S2["Lấy 1, ghi 1; con phải rỗng"]
    S2 --> S3["Lấy 2, ghi 2; sang con phải 3<br/>đẩy chuỗi trái: [4, 3]"]
    S3 --> S4["Lấy 3, ghi 3"]
    S4 --> S5["Lấy 4, ghi 4; sang 6<br/>đẩy chuỗi trái: [6, 5]"]
    S5 --> S6["Lấy 5, ghi 5; lấy 6, ghi 6<br/>sang 7, đẩy [7]"]
    S6 --> S7(["Lấy 7, ghi 7<br/>Kết quả: 1 2 3 4 5 6 7"])
```

Kết quả tăng dần vì cây mẫu là BST: đây là tính chất in-order của BST dùng lại ở [98. Validate Binary Search Tree](#p0098) và [99. Recover Binary Search Tree](#p0099).

### Các bước giải

1. `node = root`, ngăn xếp rỗng.
2. Trong khi `node` khác rỗng hoặc ngăn xếp còn phần tử:
   - Trong khi `node` khác rỗng: đẩy `node`, đi sang `node.left`.
   - Lấy một nút ra, ghi giá trị của nó.
   - Đặt `node` thành con phải của nút đó.
3. Trả về danh sách đã ghi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy và lấy ra một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, `h` là chiều cao cây (O(n) với chuỗi, O(log n) khi cân bằng).

### Sau bài này bạn nên biết

- Mọi đệ quy đều có thể chuyển thành vòng lặp với ngăn xếp tường minh; hãy hỏi "ngăn xếp lời gọi đang lưu gì?".
- Mẫu **"đẩy cả chuỗi trái"** là xương sống của duyệt in-order lặp và của bộ duyệt BST (iterator).
- In-order của BST là dãy tăng dần: một công cụ cực mạnh cho các bài BST.
- Muốn O(1) bộ nhớ: **duyệt Morris**, tạm nối nút tiền nhiệm in-order về nút hiện tại (xem [99. Recover Binary Search Tree](#p0099)).

### Bài nâng cao gợi ý

- [144. Binary Tree Preorder Traversal](https://leetcode.com/problems/binary-tree-preorder-traversal/): duyệt tiền thứ tự bằng ngăn xếp, dễ hơn in-order.
- [145. Binary Tree Postorder Traversal](https://leetcode.com/problems/binary-tree-postorder-traversal/): duyệt hậu thứ tự lặp, khó hơn vì phải biết đã xong cây con phải chưa.
- [173. Binary Search Tree Iterator](https://leetcode.com/problems/binary-search-tree-iterator/): biến vòng lặp của bài này thành bộ duyệt `next()` từng bước.
- [230. Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/): dừng in-order ở phần tử thứ k.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Tree, Tree)
- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack)

---

## <a id="p0095"></a>95. Unique Binary Search Trees II

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Backtracking, Tree, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-binary-search-trees-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0095-unique-binary-search-trees-ii/)

### Bài toán hỏi gì

Dựng **tất cả** các cây nhị phân tìm kiếm có hình dạng khác nhau chứa đúng các giá trị `1..n`, mỗi giá trị một lần, và trả về danh sách gốc của chúng theo thứ tự bất kỳ.

### Cách nghĩ

- **Liên hệ với [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096):** bài 96 chỉ đếm, bài này phải dựng ra từng cây. Ý tưởng cốt lõi giống nhau: **chọn gốc**.
- **Câu hỏi then chốt:** khi gốc của một BST chứa `lo..hi` là `r`, phần còn lại có tự do không? Không: cây con trái **bắt buộc** chứa đúng `lo..r-1`, cây con phải chứa đúng `r+1..hi`. Hai phần độc lập, mỗi phần lại là cùng bài toán trên đoạn ngắn hơn.
- Vậy `trees(lo, hi)` = với mỗi gốc `r`, với mỗi cây trái `L` trong `trees(lo, r-1)` và mỗi cây phải `R` trong `trees(r+1, hi)`, tạo nút `r` với hai con `L`, `R`. Đây là **tích Descartes** của hai danh sách.
- **Biên:** khi `lo > hi`, trả về danh sách chứa **một cây rỗng** (`[null]`), không phải danh sách rỗng. "Có đúng một cách để dựng không gì cả"; nếu trả về `[]`, tích Descartes sẽ ra rỗng và mất hết các cây có một phía trống.
- **Không trùng, không sót:** gốc khác nhau cho cây khác nhau; cùng gốc nhưng khác cây con cũng khác nhau. Mọi BST đều có một gốc, nên đều được sinh ra đúng một lần.
- **Ghi nhớ:** cùng một đoạn `(lo, hi)` được hỏi nhiều lần, nên lưu kết quả. Các cây con được **dùng chung** giữa nhiều cây kết quả; chấp nhận được vì không ai sửa chúng sau khi dựng (nếu bên gọi muốn sửa thì phải sao chép).

### Kiến thức cần có trước

- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096): đếm số BST bằng cách chọn gốc (số Catalan).
- Đệ quy và ghi nhớ (memoization) theo tham số.
- Quay lui / sinh tổ hợp: duyệt mọi cặp từ hai danh sách.

### Ý tưởng và sơ đồ

Cây đệ quy cho `n = 3` (mỗi nút ghi đoạn và số cây trả về):

```mermaid
flowchart TD
    A["trees(1,3): 5 cây"] --> R1["gốc 1"]
    A --> R2["gốc 2"]
    A --> R3["gốc 3"]
    R1 --> L1["trái trees(1,0) = [rỗng]"]
    R1 --> G1["phải trees(2,3): 2 cây"]
    R2 --> L2["trái trees(1,1): 1 cây"]
    R2 --> G2["phải trees(3,3): 1 cây"]
    R3 --> L3["trái trees(1,2): 2 cây"]
    R3 --> G3["phải trees(4,3) = [rỗng]"]
```

Gốc 1 cho 1·2 = 2 cây, gốc 2 cho 1·1 = 1 cây, gốc 3 cho 2·1 = 2 cây: tổng 5, khớp `count[3]` của [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096).

Dùng chung cây con nhờ ghi nhớ:

```mermaid
flowchart LR
    M["Bộ nhớ đệm (lo, hi)"] --> X["trees(2,3)"]
    X -- "dùng bởi gốc 1<br/>của trees(1,3)" --> U1["cây kết quả A, B"]
    X -- "dùng bởi gốc 4<br/>của trees(2,4) khi n lớn hơn" --> U2["cây kết quả khác"]
```

### Các bước giải

1. Nếu `n == 0`, trả về danh sách rỗng.
2. Hàm `build(lo, hi)` có ghi nhớ:
   - Nếu `lo > hi`, trả về `[null]`.
   - Với mỗi gốc `r` trong `lo..hi`, mỗi `L` trong `build(lo, r-1)`, mỗi `R` trong `build(r+1, hi)`: thêm nút mới `r` với con `L`, `R`.
3. Trả về `build(1, n)`.

### Độ phức tạp

- **Thời gian:** tỉ lệ với kích thước đầu ra: số cây là số Catalan `C(n)` (xấp xỉ `4ⁿ / n^1,5`), cộng các danh sách con đã lưu.
- **Bộ nhớ:** cùng bậc với đầu ra; nhờ dùng chung nút, ít hơn nhiều so với `n · C(n)`.

### Sau bài này bạn nên biết

- Mẫu **"chọn gốc, ghép mọi tổ hợp hai phía"** cho bài sinh cấu trúc đệ quy.
- Trường hợp biên `[null]` (một phần tử rỗng) khác hẳn `[]` (không có phần tử nào): đây là "phần tử đơn vị" của phép tích Descartes.
- Khi đầu ra có kích thước mũ, không thể nhanh hơn kích thước đầu ra; tối ưu là tránh làm lại phần đã làm.
- Dùng chung cấu trúc con tiết kiệm bộ nhớ, nhưng phải chắc không ai sửa chúng.

### Bài nâng cao gợi ý

- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096): chỉ đếm, giải bằng DP O(n²).
- [894. All Possible Full Binary Trees](https://leetcode.com/problems/all-possible-full-binary-trees/): cùng khung, chọn kích thước cây trái/phải thay vì giá trị gốc.
- [241. Different Ways to Add Parentheses](https://leetcode.com/problems/different-ways-to-add-parentheses/): chọn phép toán làm "gốc", ghép mọi kết quả hai phía.
- [22. Generate Parentheses](09-quay-lui.md#p0022): sinh mọi dãy ngoặc hợp lệ, một họ cấu trúc khác cũng đếm bằng số Catalan.

### Bài liên quan (cùng tag)

- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Tree)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Backtracking, Dynamic Programming)
- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Tree)

---

## <a id="p0098"></a>98. Validate Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/validate-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0098-validate-binary-search-tree/)

### Bài toán hỏi gì

Kiểm tra một cây nhị phân có phải cây nhị phân tìm kiếm hợp lệ không: tại mọi nút, mọi giá trị trong cây con trái **nhỏ hơn hẳn** giá trị nút, mọi giá trị trong cây con phải **lớn hơn hẳn**. Không cho phép giá trị bằng nhau.

### Cách nghĩ

- **Ý tưởng sai phổ biến:** chỉ so mỗi nút với **con trực tiếp** của nó (`left.val < node.val < right.val`). Phản ví dụ: cây `[5, 4, 6, null, null, 3, 7]`. Mọi cặp cha-con đều ổn, nhưng `3` nằm trong cây con **phải** của `5` mà lại nhỏ hơn `5`.
- **Câu hỏi then chốt:** ràng buộc của một nút đến từ đâu? Không chỉ từ cha, mà từ **mọi tổ tiên**. Gộp lại, mỗi nút phải nằm trong một **khoảng mở `(lo, hi)`**:
  - gốc: `(-∞, +∞)`;
  - đi sang trái từ nút giá trị `v`: khoảng thu hẹp thành `(lo, v)`;
  - đi sang phải: thành `(v, hi)`.
- Cây hợp lệ khi và chỉ khi mọi nút nằm hẳn bên trong khoảng của mình. Đây là mẫu **truyền ràng buộc từ trên xuống**.
- **Cách tương đương:** dãy in-order của một BST tăng ngặt ([94. Binary Tree Inorder Traversal](#p0094)). Duyệt in-order và kiểm tra mỗi giá trị lớn hơn giá trị trước.
- **Cạm bẫy tràn số:** giá trị nút có thể bằng đúng giới hạn của số nguyên 32 bit. Nếu dùng `int.MinValue` / `int.MaxValue` làm "vô cực", nút có giá trị đó bị loại oan. Dùng vô cực thật (Python, JavaScript) hoặc kiểu `long` (C#).

### Kiến thức cần có trước

- Định nghĩa BST (phần mở đầu chương).
- Duyệt cây bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)).
- Khoảng mở và so sánh ngặt.

### Ý tưởng và sơ đồ

Khoảng hợp lệ của từng nút trong phản ví dụ `[5, 4, 6, null, null, 3, 7]`:

```mermaid
flowchart TD
    N5["5<br/>(-∞, +∞) ✓"] --> N4["4<br/>(-∞, 5) ✓"]
    N5 --> N6["6<br/>(5, +∞) ✓"]
    N6 --> N3["3<br/>(5, 6) ✗"]
    N6 --> N7["7<br/>(6, +∞) ✓"]
```

Nút `3` phải lớn hơn `5` (do nằm bên phải `5`) và nhỏ hơn `6`, nên vi phạm. Kiểm tra cha-con đơn thuần sẽ bỏ sót, vì `3 < 6` là đúng.

Xử lý mỗi phần tử trên ngăn xếp:

```mermaid
flowchart TD
    P["Lấy (node, lo, hi)"] --> Q0{"node rỗng?"}
    Q0 -- "Có" --> SK["Bỏ qua"]
    Q0 -- "Không" --> Q1{"lo < node.val < hi?"}
    Q1 -- "Không" --> F(["Sai"])
    Q1 -- "Có" --> PU["Đẩy (left, lo, node.val)<br/>và (right, node.val, hi)"]
```

### Các bước giải

1. Đẩy `(root, -∞, +∞)`.
2. Lấy `(node, lo, hi)`; bỏ qua nếu nút rỗng.
3. Nếu `node.val ≤ lo` hoặc `node.val ≥ hi`, trả về sai.
4. Đẩy `(node.left, lo, node.val)` và `(node.right, node.val, hi)`.
5. Ngăn xếp rỗng thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút kiểm tra một lần.
- **Bộ nhớ:** O(n) trong trường hợp xấu nhất cho ngăn xếp.

### Sau bài này bạn nên biết

- Một tính chất "toàn cục" (mọi nút trong cây con) thường kiểm tra được cục bộ nếu ta **mang theo ràng buộc** từ tổ tiên.
- Luôn tìm phản ví dụ cho cách kiểm tra "chỉ nhìn hàng xóm" trước khi tin nó.
- Chọn giá trị canh (sentinel) nằm **ngoài** miền dữ liệu, nếu không sẽ có lỗi biên khó thấy.
- Hai góc nhìn về BST: "khoảng giá trị" (từ trên xuống) và "in-order tăng dần" (tuần tự); bài khác nhau hợp với góc nhìn khác nhau.

### Bài nâng cao gợi ý

- [99. Recover Binary Search Tree](#p0099): BST bị đổi chỗ hai giá trị; dùng góc nhìn in-order để tìm và sửa.
- [230. Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/): dùng in-order tăng dần để lấy phần tử thứ k.
- [530. Minimum Absolute Difference in BST](https://leetcode.com/problems/minimum-absolute-difference-in-bst/): hiệu nhỏ nhất chỉ xuất hiện giữa hai giá trị liền nhau trong in-order.
- [450. Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/): sửa cây mà vẫn giữ tính chất BST.

### Bài liên quan (cùng tag)

- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Search Tree, Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [79. Word Search](09-quay-lui.md#p0079) (Depth-First Search)

---

## <a id="p0099"></a>99. Recover Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/recover-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0099-recover-binary-search-tree/)

### Bài toán hỏi gì

Một cây nhị phân tìm kiếm bị sai vì giá trị của **đúng hai nút** đã bị đổi chỗ cho nhau. Hãy sửa lại cây ngay tại chỗ, không thay đổi hình dạng cây. Câu hỏi mở rộng yêu cầu bộ nhớ phụ O(1) thay vì O(n).

### Cách nghĩ

- **Ngây thơ:** duyệt in-order lấy dãy giá trị, sắp xếp lại, rồi ghi ngược vào cây theo in-order. Đúng, nhưng O(n log n) thời gian và O(n) bộ nhớ.
- **Câu hỏi then chốt:** đổi chỗ hai phần tử làm **dãy tăng dần** (in-order của BST, [94. Binary Tree Inorder Traversal](#p0094)) hỏng như thế nào? Nó tạo ra các **chỗ tụt**, tức vị trí mà giá trị lớn hơn giá trị ngay sau nó:
  - Hai phần tử bị đổi **đứng cạnh nhau** trong in-order: **một** chỗ tụt. Ví dụ `1 3 2 4`: tụt ở `3 > 2`.
  - Không cạnh nhau: **hai** chỗ tụt. Ví dụ `1 5 3 4 2 6`: tụt ở `5 > 3` và `4 > 2`. Hai giá trị sai chỗ là phần tử **lớn** của chỗ tụt đầu (`5`) và phần tử **nhỏ** của chỗ tụt cuối (`2`).
- Một quy tắc phủ cả hai trường hợp: ở chỗ tụt **đầu tiên**, ghi `first = prev`; ở **mọi** chỗ tụt, ghi `second = current`. Cuối cùng đổi giá trị của `first` và `second`. Không cần lưu cả dãy, chỉ cần `prev`.
- **Để đạt O(1) bộ nhớ:** duyệt in-order bằng ngăn xếp vẫn tốn O(h). **Duyệt Morris** thay ngăn xếp bằng các "sợi chỉ" tạm thời: nút tiền nhiệm in-order của `cur` (nút phải nhất của cây con trái) có con phải rỗng, ta mượn con trỏ đó trỏ ngược về `cur`. Khi quay lại `cur` qua sợi chỉ, nghĩa là cây con trái đã xong: gỡ sợi chỉ, ghé thăm `cur`, đi sang phải.

### Kiến thức cần có trước

- [94. Binary Tree Inorder Traversal](#p0094): duyệt in-order, và tính chất in-order của BST tăng dần.
- [98. Validate Binary Search Tree](#p0098): định nghĩa BST hợp lệ.
- Khái niệm nút tiền nhiệm (predecessor) trong in-order.

### Ý tưởng và sơ đồ

Phát hiện hai nút sai trên dãy in-order `1 5 3 4 2 6`:

```mermaid
flowchart LR
    A["1"] --> B["5"]
    B -- "tụt lần 1:<br/>first = 5, second = 3" --> C["3"]
    C --> D["4"]
    D -- "tụt lần 2:<br/>second = 2" --> E["2"]
    E --> F["6"]
    F --> R(["Đổi 5 và 2:<br/>1 2 3 4 5 6"])
```

Một bước của duyệt Morris:

```mermaid
flowchart TD
    C{"cur.left rỗng?"} -- "Có" --> V["Ghé thăm cur<br/>cur = cur.right"]
    C -- "Không" --> P["pred = nút phải nhất<br/>của cây con trái"]
    P --> Q{"pred.right rỗng?"}
    Q -- "Có (lần đầu tới)" --> T["pred.right = cur (nối chỉ)<br/>cur = cur.left"]
    Q -- "Không, đang trỏ về cur" --> U["pred.right = rỗng (gỡ chỉ)<br/>Ghé thăm cur<br/>cur = cur.right"]
```

"Ghé thăm" ở đây là: nếu `prev.val > cur.val` thì cập nhật `first`, `second`; rồi `prev = cur`. Phải chạy Morris **tới hết** dù đã tìm ra hai nút, vì nếu dừng sớm, các sợi chỉ chưa gỡ sẽ làm hỏng hình dạng cây.

### Các bước giải

1. `first = second = prev = rỗng`, `cur = root`.
2. Trong khi `cur` khác rỗng: thực hiện một bước Morris như sơ đồ; mỗi lần ghé thăm thì kiểm tra chỗ tụt so với `prev`.
3. Đổi `first.val` và `second.val`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi cạnh được đi qua một số lần không đổi.
- **Bộ nhớ:** O(1) với Morris (O(h) nếu dùng ngăn xếp như [94. Binary Tree Inorder Traversal](#p0094), cùng logic tìm chỗ tụt).

### Sau bài này bạn nên biết

- Biến bài trên BST thành bài trên **dãy tăng dần** bằng in-order, rồi suy luận trên dãy.
- Mẫu **"tìm hai phần tử bị đổi chỗ trong dãy gần như đã sắp"**: lớn của chỗ tụt đầu, nhỏ của chỗ tụt cuối. Áp dụng được cho mảng thường.
- **Duyệt Morris**: O(1) bộ nhớ bằng cách tạm sửa cây rồi khôi phục; không được dừng giữa chừng.
- Chỉ đổi **giá trị**, không đổi nút, vì đề yêu cầu giữ nguyên hình dạng.

### Bài nâng cao gợi ý

- [98. Validate Binary Search Tree](#p0098): kiểm tra BST, cùng nền tảng in-order.
- [173. Binary Search Tree Iterator](https://leetcode.com/problems/binary-search-tree-iterator/): đóng gói duyệt in-order thành bộ duyệt từng bước.
- [501. Find Mode in Binary Search Tree](https://leetcode.com/problems/find-mode-in-binary-search-tree/): câu hỏi mở rộng cũng yêu cầu O(1) bộ nhớ, hợp với Morris.
- [230. Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/): in-order dừng sớm, có thể viết bằng Morris.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Search Tree, Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [79. Word Search](09-quay-lui.md#p0079) (Depth-First Search)

---

## <a id="p0100"></a>100. Same Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/same-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0100-same-tree/)

### Bài toán hỏi gì

Cho gốc của hai cây nhị phân, kiểm tra hai cây có giống hệt nhau không: cùng hình dạng, và giá trị bằng nhau ở mọi vị trí tương ứng.

### Cách nghĩ

- **Ý tưởng sai thường gặp:** so sánh danh sách duyệt in-order (hoặc pre-order) của hai cây. Hai cây khác hình dạng vẫn có thể cho cùng một dãy, ví dụ cây "1 có con trái 2" và cây "1 có con phải 2" cho cùng dãy pre-order `1, 2`. Một thứ tự duyệt đơn lẻ không mô tả đủ hình dạng.
- **Định nghĩa đệ quy:** hai cây giống nhau khi và chỉ khi
  - cả hai cùng rỗng, hoặc
  - cả hai khác rỗng, giá trị gốc bằng nhau, hai cây con trái giống nhau **và** hai cây con phải giống nhau.
- Định nghĩa này chính là thuật toán: đi **song song** trên hai cây, luôn xét một **cặp nút ở cùng vị trí**. Cặp đầu tiên lệch nhau (một bên thiếu, hoặc giá trị khác) là đủ để kết luận khác.
- Lời giải trong kho dùng ngăn xếp các cặp nút thay cho đệ quy, an toàn với cây sâu; dùng hàng đợi cũng đúng (duyệt theo tầng).

### Kiến thức cần có trước

- Đệ quy trên cây (phần mở đầu chương).
- Ngăn xếp hoặc hàng đợi chứa cặp giá trị.

### Ý tưởng và sơ đồ

Quyết định với mỗi cặp `(a, b)`:

```mermaid
flowchart TD
    P["Lấy cặp (a, b)"] --> Q1{"Cả hai rỗng?"}
    Q1 -- "Có" --> C["Bỏ qua, xét cặp tiếp"]
    Q1 -- "Không" --> Q2{"Một bên rỗng<br/>hoặc a.val ≠ b.val?"}
    Q2 -- "Có" --> F(["Trả về sai"])
    Q2 -- "Không" --> PU["Đẩy (a.left, b.left)<br/>và (a.right, b.right)"]
```

Đi song song trên hai cây `[1, 2, 3]` và `[1, 2, 3]`:

```mermaid
flowchart LR
    subgraph T1["Cây p"]
        A1["1"] --> A2["2"]
        A1 --> A3["3"]
    end
    subgraph T2["Cây q"]
        B1["1"] --> B2["2"]
        B1 --> B3["3"]
    end
    A1 -. "cặp" .- B1
    A2 -. "cặp" .- B2
    A3 -. "cặp" .- B3
```

### Các bước giải

1. Đẩy cặp `(p, q)` vào ngăn xếp.
2. Lấy một cặp `(a, b)` và xử lý như sơ đồ.
3. Nếu ngăn xếp rỗng mà chưa thấy chỗ lệch, trả về đúng.

### Độ phức tạp

- **Thời gian:** O(min(n, m)), dừng ngay ở chỗ khác đầu tiên.
- **Bộ nhớ:** O(min(n, m)) trong trường hợp xấu nhất cho ngăn xếp (O(h) nếu dùng đệ quy).

### Sau bài này bạn nên biết

- Mẫu **duyệt song song hai cây**: xét từng cặp nút ở cùng vị trí. Dùng lại cho kiểm tra đối xứng, gộp hai cây, so cây con.
- Khi biến định nghĩa đệ quy thành code, hãy xử lý trường hợp "rỗng" **trước** khi truy cập `val`.
- Một dãy duyệt đơn lẻ không xác định duy nhất một cây; cần ít nhất hai thứ tự (ví dụ pre-order + in-order, xem [105. Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)) hoặc đánh dấu cả nút rỗng.

### Bài nâng cao gợi ý

- [101. Symmetric Tree](https://leetcode.com/problems/symmetric-tree/): kiểm tra cây đối xứng: duyệt song song nhưng ghép trái với phải.
- [572. Subtree of Another Tree](https://leetcode.com/problems/subtree-of-another-tree/): gọi bài này tại mỗi nút của cây lớn.
- [951. Flip Equivalent Binary Trees](https://leetcode.com/problems/flip-equivalent-binary-trees/): được phép đổi chỗ hai con, mỗi cặp thử cả hai cách ghép.
- [617. Merge Two Binary Trees](https://leetcode.com/problems/merge-two-binary-trees/): duyệt song song để dựng cây mới.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Tree, Tree)
- [79. Word Search](09-quay-lui.md#p0079) (Depth-First Search)
