# Chương 14. Đồ thị, BFS và DFS

Đồ thị là tập các **đỉnh** nối với nhau bằng các **cạnh**. Rất nhiều bài toán không nói chữ "đồ thị" nhưng thực chất là đồ thị: các ô trong một bảng (mỗi ô nối với bốn ô kề), các từ chỉ khác nhau một chữ cái, các trạng thái của một trò chơi. Kỹ năng quan trọng nhất của chương này là **nhìn ra đồ thị ẩn**: đỉnh là gì, hai đỉnh khi nào có cạnh, rồi chọn cách duyệt phù hợp.

Hai cách duyệt nền tảng là **BFS** (theo chiều rộng, lan từng lớp như gợn sóng) và **DFS** (theo chiều sâu, đi đến cùng một nhánh rồi quay lui). Cả hai đều thăm mỗi đỉnh và mỗi cạnh một lần, nên tốn O(V + E).

## Kiến thức nền

- **Biểu diễn đồ thị:** danh sách kề (mỗi đỉnh giữ danh sách hàng xóm) là lựa chọn mặc định. Với lưới, không cần dựng đồ thị: hàng xóm của ô `(r, c)` là bốn ô `(r±1, c)` và `(r, c±1)` còn nằm trong bảng.
- **Tập "đã thăm":** đồ thị có thể có chu trình, nên phải đánh dấu đỉnh đã thăm để không lặp vô hạn. Đánh dấu **lúc đưa vào hàng đợi**, không phải lúc lấy ra, để một đỉnh không bị thêm nhiều lần.
- **BFS và đường đi ngắn nhất:** trên đồ thị không trọng số, BFS thăm các đỉnh theo đúng thứ tự khoảng cách tăng dần. Lần đầu chạm tới đích cũng là lúc có đường ngắn nhất.
- **DFS bằng ngăn xếp:** đệ quy là cách viết tự nhiên, nhưng lưới 200×200 có thể tạo chuỗi gọi sâu 40.000 tầng. Khi đó nên dùng ngăn xếp tường minh.
- **Bảng băm ánh xạ đỉnh cũ sang đỉnh mới:** công cụ chính khi cần sao chép một đồ thị có chu trình.
- Nút đồ thị trong kho là lớp `GraphNode` với `val` và `neighbors` (LeetCode gọi là `Node`).

## Các mẫu tư duy thường gặp

1. **BFS tìm đường ngắn nhất trên đồ thị ẩn:** đỉnh là trạng thái, cạnh là một bước biến đổi. Ví dụ biến đổi từ này sang từ kia mỗi lần một chữ ([127. Word Ladder](#p0127)).
2. **BFS hai đầu:** lan đồng thời từ điểm đầu và điểm cuối, luôn mở rộng phía nhỏ hơn. Số đỉnh phải thăm giảm mạnh khi mỗi đỉnh có nhiều hàng xóm ([127. Word Ladder](#p0127)).
3. **BFS theo tầng rồi lần ngược để liệt kê mọi đường ngắn nhất:** ghi lại cha của mỗi đỉnh trong cùng tầng, sau đó đi ngược từ đích ([126. Word Ladder II](#p0126)).
4. **Loang từ biên (đảo ngược câu hỏi):** thay vì hỏi "vùng nào bị bao vây", hãy tìm mọi ô **chạm được tới biên** rồi lấy phần còn lại ([130. Surrounded Regions](#p0130)).
5. **Sao chép đồ thị bằng bảng ánh xạ:** duyệt đồ thị gốc, mỗi đỉnh tạo một bản sao và ghi vào bảng; gặp lại đỉnh cũ thì dùng bản sao đã có ([133. Clone Graph](#p0133)).
6. **Nhận ra đồ thị ẩn trong bài về cây và danh sách:** cây là đồ thị không chu trình, danh sách liên kết có chu trình là đồ thị mà mỗi đỉnh có đúng một cạnh ra ([141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141), [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142)).

```mermaid
flowchart TD
  A{"Bài toán hỏi gì?"} -- "Số bước ít nhất,<br/>đồ thị không trọng số" --> B["BFS từ điểm đầu"]
  B --> B2{"Cả hai đầu đều biết<br/>và mỗi đỉnh nhiều hàng xóm?"}
  B2 -- "Có" --> B3["BFS hai đầu"]
  B2 -- "Không" --> B4["BFS một đầu"]
  A -- "Liệt kê mọi đường ngắn nhất" --> C["BFS theo tầng, ghi cha,<br/>rồi lần ngược từ đích"]
  A -- "Vùng liên thông, loang màu" --> D["DFS hoặc BFS<br/>với tập đã thăm"]
  D --> D2{"Điều kiện dễ kiểm<br/>từ phía ngược lại?"}
  D2 -- "Có" --> D3["Loang từ biên,<br/>lấy phần bù"]
  A -- "Sao chép cấu trúc có chu trình" --> E["Duyệt + bảng<br/>đỉnh cũ → đỉnh mới"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 126 | [Word Ladder II](#p0126) | Khó | Level BFS recording parents, then backtrack from the end word |
| 127 | [Word Ladder](#p0127) | Khó | Bidirectional BFS over one-letter changes |
| 130 | [Surrounded Regions](#p0130) | Trung bình | Flood fill from the border, then flip what was not reached |
| 133 | [Clone Graph](#p0133) | Trung bình | BFS with an original-to-copy hash map |
| 200 | [Number of Islands](#p0200) | Trung bình | Flood fill (iterative DFS) that sinks each island when first found |
| 207 | [Course Schedule](#p0207) | Trung bình | Kahn's topological sort (BFS on in-degrees) |
| 210 | [Course Schedule II](#p0210) | Trung bình | Kahn's topological sort (BFS on in-degrees) |
| 310 | [Minimum Height Trees](#p0310) | Trung bình | Trim leaves layer by layer (topological peeling) to reach the centre |
| 329 | [Longest Increasing Path in a Matrix](#p0329) | Khó | Topological sort by layers on the cell DAG |
| 332 | [Reconstruct Itinerary](#p0332) | Khó | Hierholzer's Eulerian path with sorted adjacency |
| 399 | [Evaluate Division](#p0399) | Trung bình | Weighted union-find (ratio to root) |
| 407 | [Trapping Rain Water II](#p0407) | Khó | Min-heap flood fill from the border inward |
| 417 | [Pacific Atlantic Water Flow](#p0417) | Trung bình | Reverse DFS uphill from each ocean, then intersect |
| 433 | [Minimum Genetic Mutation](#p0433) | Trung bình | Level-by-level BFS over one-letter changes |
| 463 | [Island Perimeter](#p0463) | Dễ | Count land cells and shared edges |
| 488 | [Zuma Game](#p0488) | Khó | BFS over board states with pruned insertions |
| 542 | [01 Matrix](#p0542) | Trung bình | Multi-source BFS starting from every 0 |
| 547 | [Number of Provinces](#p0547) | Trung bình | Union-Find; count successful unions |
| 675 | [Cut Off Trees for Golf Event](#p0675) | Khó | Sort trees by height, then BFS for the shortest walk between consecutive targets |
| 684 | [Redundant Connection](#p0684) | Trung bình | Union-Find: the first edge joining two already connected nodes |
| 685 | [Redundant Connection II](#p0685) | Khó | Two-parent candidates plus union-find cycle check |
| 690 | [Employee Importance](#p0690) | Trung bình | Hash map by id + DFS over subordinates |
| 695 | [Max Area of Island](#p0695) | Trung bình | Flood fill with an explicit stack |

---

## <a id="p0126"></a>126. Word Ladder II

**Độ khó:** Khó · **Tag:** Hash Table, String, Backtracking, Breadth-First Search, Bidirectional Search · [Đề bài trên LeetCode](https://leetcode.com/problems/word-ladder-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0126-word-ladder-ii/)

### Bài toán hỏi gì

Hai từ là "kề nhau" nếu khác nhau đúng một chữ cái. Đi từ từ bắt đầu, mỗi bước sang một từ kề có trong từ điển, hãy liệt kê **tất cả** các chuỗi biến đổi **ngắn nhất** đến từ đích (thứ tự tùy ý). Nếu không đến được thì trả về danh sách rỗng.

### Cách nghĩ

- **Mô hình hóa:** mỗi từ là một đỉnh, hai từ kề nhau có một cạnh. Đường ngắn nhất trên đồ thị **không trọng số** là việc của **BFS**.
- **Ngây thơ 1:** DFS/quay lui liệt kê mọi đường rồi lọc đường ngắn nhất. Số đường có thể bùng nổ theo cấp số mũ, rất nhiều đường dài vô ích.
- **Ngây thơ 2:** BFS nhưng đưa **cả đường đi** vào hàng đợi. Đúng, nhưng mỗi phần tử hàng đợi mang một bản sao đường đi, tốn bộ nhớ khủng khiếp và vẫn khám phá nhiều nhánh cụt.
- **Câu hỏi then chốt:** để tái tạo mọi đường ngắn nhất, ta cần nhớ gì? Chỉ cần với mỗi từ, biết **mọi từ ở tầng trước** dẫn được đến nó (danh sách cha). Đồ thị cha đó là một DAG chứa chính xác mọi đường ngắn nhất.
- **Chi tiết tinh tế:** một từ có thể có nhiều cha cùng tầng. Vì thế chỉ xóa các từ khỏi tập "chưa thăm" **sau khi xử lý xong cả tầng**, không xóa ngay khi gặp lần đầu như BFS thường.
- **Quay lui từ đích về nguồn:** mọi cha nằm đúng một tầng gần nguồn hơn, nên đi ngược từ đích theo danh sách cha **không bao giờ gặp ngõ cụt**; mỗi lần chạm từ bắt đầu là một đáp án. Đi xuôi từ nguồn thì có thể lạc vào các nhánh không dẫn tới đích.
- **Sinh hàng xóm:** thay từng vị trí bằng 26 chữ cái rồi tra tập băm, O(26·L) mỗi từ, thay vì so với cả từ điển.

### Kiến thức cần có trước

- BFS theo tầng trên đồ thị không trọng số ([102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102) cho ý tưởng duyệt theo tầng).
- Bài một đáp án: chỉ cần độ dài ngắn nhất ([127. Word Ladder](#p0127)).
- Quay lui sinh mọi đường đi ([46. Permutations](09-quay-lui.md#p0046), [79. Word Search](09-quay-lui.md#p0079)).
- Tập băm để tra cứu O(1).

### Ý tưởng và sơ đồ

Với `hit → cog`, từ điển `[hot, dot, dog, lot, log, cog]`, BFS theo tầng và ghi cha:

```mermaid
flowchart LR
    H["hit<br/>tầng 0"] --> HO["hot<br/>tầng 1"]
    HO --> DO["dot<br/>tầng 2"]
    HO --> LO["lot<br/>tầng 2"]
    DO --> DG["dog<br/>tầng 3"]
    LO --> LG["log<br/>tầng 3"]
    DG --> C["cog<br/>tầng 4<br/>cha: dog, log"]
    LG --> C
```

`cog` có **hai cha** ở tầng 3. Quay lui từ `cog`:

```mermaid
flowchart TD
    C["cog"] --> DG["dog"]
    C --> LG["log"]
    DG --> DO["dot"] --> HO1["hot"] --> H1(["hit: đáp án 1"])
    LG --> LO["lot"] --> HO2["hot"] --> H2(["hit: đáp án 2"])
```

Đảo ngược mỗi đường tìm được: `[hit, hot, dot, dog, cog]` và `[hit, hot, lot, log, cog]`.

### Các bước giải

1. Nếu từ đích không có trong từ điển, trả về `[]`. Tạo tập `unseen` từ từ điển và bỏ từ bắt đầu ra.
2. BFS theo tầng, bắt đầu với `[beginWord]`. Ở mỗi tầng:
   - với mỗi từ và mỗi biến đổi một chữ cái nằm trong `unseen`, thêm từ hiện tại vào danh sách cha của biến đổi đó;
   - sau khi xong tầng, xóa mọi từ mới khỏi `unseen` và lấy chúng làm tầng kế.
3. Dừng sau tầng chứa từ đích (hoặc khi tầng rỗng: trả về `[]`).
4. Quay lui từ đích theo danh sách cha; khi chạm từ bắt đầu, đảo ngược đường hiện tại và thêm vào kết quả.

### Độ phức tạp

- **Thời gian:** O(N·L·26) cho BFS (N từ, độ dài L), cộng kích thước đầu ra cho bước quay lui.
- **Bộ nhớ:** O(N·L) cho các tập và danh sách cha, cộng kích thước đầu ra.

### Sau bài này bạn nên biết

- Mẫu **"BFS ghi cha + quay lui"** để liệt kê mọi đường ngắn nhất; dùng được cho mọi đồ thị không trọng số.
- Khi cần **nhiều cha**, hãy đánh dấu đã thăm theo **tầng**, không theo từng đỉnh.
- Quay lui từ đích về nguồn trên DAG cha giúp tránh nhánh cụt.
- Đừng lưu cả đường đi trong hàng đợi BFS trừ khi đồ thị rất nhỏ.
- Có thể tăng tốc thêm bằng BFS hai chiều, nhưng phải cẩn thận giữ đúng chiều của quan hệ cha-con.

### Bài nâng cao gợi ý

- [127. Word Ladder](#p0127): phiên bản chỉ hỏi độ dài, giải gọn bằng BFS hai chiều.
- [433. Minimum Genetic Mutation](#p0433): cùng mô hình biến đổi từng ký tự với bảng chữ cái 4 ký tự.
- [752. Open the Lock](https://leetcode.com/problems/open-the-lock/): BFS trên không gian trạng thái được sinh ngầm, có các trạng thái bị cấm.

### Bài liên quan (cùng tag)

- [127. Word Ladder](#p0127) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Hash Table, String)
- [301. Remove Invalid Parentheses](09-quay-lui.md#p0301) (Backtracking, Breadth-First Search, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Hash Table, String)

---

## <a id="p0127"></a>127. Word Ladder

**Độ khó:** Khó · **Tag:** Hash Table, String, Breadth-First Search, Bidirectional Search · [Đề bài trên LeetCode](https://leetcode.com/problems/word-ladder/) · [Lời giải 4 ngôn ngữ](../../hard/0127-word-ladder/)

### Bài toán hỏi gì

Hai từ là "kề nhau" nếu khác nhau đúng một chữ cái. Chỉ đi qua các từ trong từ điển, tìm số từ (tính cả hai đầu) của chuỗi biến đổi ngắn nhất từ từ bắt đầu đến từ đích; trả về 0 nếu không có chuỗi nào.

### Cách nghĩ

- **Mô hình hóa:** từ là đỉnh, cặp từ kề nhau là cạnh, mọi cạnh "dài" như nhau. Đường ngắn nhất trên đồ thị không trọng số → **BFS**.
- **Xây đồ thị trước?** So mọi cặp từ tốn O(N²·L), quá chậm với N lớn. Thay vào đó **sinh hàng xóm ngầm**: với một từ, thay từng vị trí bằng 26 chữ cái và tra tập băm. Chi phí O(26·L) mỗi từ, không phụ thuộc N.
- **BFS một chiều** đã đủ đúng. Nhưng số đỉnh ở mỗi tầng có thể tăng rất nhanh. Nếu mỗi đỉnh có khoảng b hàng xóm và khoảng cách là d, BFS một chiều thăm cỡ b^d đỉnh.
- **Câu hỏi then chốt:** ta biết **cả hai đầu**. Tại sao không tìm từ cả hai phía? **BFS hai chiều** cho mỗi phía đi khoảng d/2 bước, tổng cộng cỡ 2·b^(d/2) đỉnh, nhỏ hơn rất nhiều.
- Mẹo đi kèm: **luôn mở rộng phía có biên nhỏ hơn**, để giữ hai biên cân bằng. Hai phía chạm nhau khi một từ vừa sinh ra nằm trong biên bên kia.

### Kiến thức cần có trước

- BFS theo tầng ([102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102)).
- Tập băm (`set`, `Set`, `HashSet`) để tra cứu và đánh dấu đã thăm.
- Biểu diễn đồ thị ngầm: không lưu cạnh, sinh hàng xóm khi cần.

### Ý tưởng và sơ đồ

Với `hit → cog`, từ điển `[hot, dot, dog, lot, log, cog]`: hai biên lớn dần từ hai phía và gặp nhau ở giữa.

```mermaid
flowchart LR
    subgraph F["Biên từ đầu"]
        H["hit"] --> HO["hot"]
        HO --> DO["dot"]
        HO --> LO["lot"]
    end
    subgraph B["Biên từ cuối"]
        C["cog"] --> DG["dog"]
        C --> LG["log"]
    end
    DO -. "chạm nhau" .-> DG
```

Vòng lặp chính:

```mermaid
flowchart TD
    S["front = {begin}, back = {end}, length = 1"] --> Q{"Cả hai biên khác rỗng?"}
    Q -- "Không" --> Z(["Trả về 0"])
    Q -- "Có" --> SW["Đổi để front là biên nhỏ hơn"]
    SW --> G["Sinh mọi từ kề của front"]
    G --> M{"Có từ nằm trong back?"}
    M -- "Có" --> R(["Trả về length + 1"])
    M -- "Không" --> N["Từ chưa thăm → biên mới<br/>length += 1"] --> Q
```

`length` là số từ của chuỗi giữa hai biên hiện tại; mỗi lần mở rộng thêm một từ, và lúc hai biên chạm nhau thì thêm mắt nối cuối cùng.

### Các bước giải

1. Nếu từ đích không có trong từ điển, trả về 0. Bỏ cả hai đầu khỏi tập `unseen`.
2. `front = {begin}`, `back = {end}`, `length = 1`.
3. Khi cả hai biên khác rỗng:
   - đổi chỗ để `front` là biên nhỏ hơn;
   - với mỗi biến đổi một chữ cái của mỗi từ trong `front`: nếu thuộc `back` thì trả về `length + 1`; nếu thuộc `unseen` thì xóa khỏi `unseen` và đưa vào biên mới;
   - `front` = biên mới, `length += 1`.
4. Trả về 0.

### Độ phức tạp

- **Thời gian:** O(N·L·26), mỗi từ vào biên tối đa một lần (thực tế BFS hai chiều thăm ít hơn nhiều).
- **Bộ nhớ:** O(N·L) cho các tập.

### Sau bài này bạn nên biết

- **Đồ thị ngầm:** khi số đỉnh lớn nhưng hàng xóm sinh được nhanh, đừng xây danh sách kề.
- **BFS hai chiều** chỉ áp dụng khi biết trước trạng thái đích và cạnh đi được cả hai chiều; luôn mở rộng biên nhỏ hơn.
- Đánh dấu đã thăm **ngay khi đưa vào biên**, không đợi lúc lấy ra, để tránh trùng lặp.
- Cẩn thận đếm "số từ" chứ không phải "số bước": đáp án = số cạnh + 1.

### Bài nâng cao gợi ý

- [126. Word Ladder II](#p0126): liệt kê mọi chuỗi ngắn nhất; cần ghi cha theo tầng rồi quay lui.
- [433. Minimum Genetic Mutation](#p0433): cùng bài với bảng chữ cái gồm 4 ký tự.
- [752. Open the Lock](https://leetcode.com/problems/open-the-lock/): BFS (có thể hai chiều) trên các trạng thái khóa số, có trạng thái cấm.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)

---

## <a id="p0130"></a>130. Surrounded Regions

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/surrounded-regions/) · [Lời giải 4 ngôn ngữ](../../medium/0130-surrounded-regions/)

### Bài toán hỏi gì

Một lưới gồm các ô `'X'` và `'O'`. Mọi vùng ô `'O'` liên thông (theo bốn hướng) mà **không chạm tới mép lưới** đều bị `'X'` bao kín và phải đổi thành `'X'`. Sửa trực tiếp trên lưới.

### Cách nghĩ

- **Ngây thơ:** với mỗi vùng `'O'`, loang (flood fill) để thu thập cả vùng và kiểm tra có ô nào nằm ở mép không; nếu không thì đổi cả vùng. Làm được, nhưng phải giữ danh sách ô của từng vùng và quản lý hai trạng thái "đang xét" / "đã quyết định", khá rối.
- **Câu hỏi then chốt:** thay vì hỏi "vùng này có bị bao kín không?", hãy hỏi điều ngược lại, dễ hơn nhiều: **"ô `'O'` nào thoát được ra mép?"** Đó chính xác là các ô liên thông với một ô `'O'` **nằm trên mép**.
- Vậy chỉ cần loang **một lần**, bắt đầu từ mọi ô `'O'` trên mép, đánh dấu tạm các ô đến được bằng `'#'`. Mọi `'O'` còn lại chắc chắn bị bao kín.
- Đây là mẫu **"nghĩ ngược / bắt đầu từ biên"**: khi điều kiện khó kiểm tra cho từng vùng, hãy tìm phần bù của nó từ một nguồn chung.
- Dùng ngăn xếp tường minh thay cho đệ quy: lưới 200 × 200 toàn `'O'` có thể đệ quy sâu 40.000 tầng.

### Kiến thức cần có trước

- Duyệt lưới theo bốn hướng, kiểm tra biên.
- Flood fill bằng DFS/BFS (bài đếm đảo [200. Number of Islands](#p0200) là bài luyện cơ bản).
- Đánh dấu trực tiếp trên dữ liệu đầu vào thay cho mảng `visited` ([79. Word Search](09-quay-lui.md#p0079)).

### Ý tưởng và sơ đồ

Ví dụ lưới 4 × 4, mỗi dòng của sơ đồ là một hàng của lưới:

```mermaid
flowchart LR
    subgraph G1["Ban đầu"]
        R0["X X X X"]
        R1["X O O X"]
        R2["X X O X"]
        R3["X O X X"]
    end
    subgraph G2["Sau loang từ mép"]
        S0["X X X X"]
        S1["X O O X"]
        S2["X X O X"]
        S3["X # X X"]
    end
    subgraph G3["Sau khi quét"]
        T0["X X X X"]
        T1["X X X X"]
        T2["X X X X"]
        T3["X O X X"]
    end
    G1 --> G2 --> G3
```

Chỉ ô `'O'` ở hàng cuối chạm mép nên được đánh dấu `'#'`; ba ô `'O'` ở giữa không được loang tới nên bị đổi thành `'X'`.

Toàn bộ quy trình:

```mermaid
flowchart TD
    A["Đẩy mọi ô trên mép vào ngăn xếp"] --> B{"Ngăn xếp còn?"}
    B -- "Có" --> C{"Ô trong lưới và là 'O'?"}
    C -- "Có" --> D["Đổi thành '#'<br/>đẩy 4 ô kề"] --> B
    C -- "Không" --> B
    B -- "Không" --> E["Quét lưới:<br/>'O' thành 'X', '#' thành 'O'"]
```

### Các bước giải

1. Đẩy mọi ô trên bốn cạnh của lưới vào ngăn xếp.
2. Lấy từng ô; nếu nằm trong lưới và đang là `'O'` thì đổi thành `'#'` và đẩy bốn ô kề.
3. Quét toàn lưới: `'O'` → `'X'` (bị bao kín), `'#'` → `'O'` (khôi phục).

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô được đánh dấu tối đa một lần và quét một lần.
- **Bộ nhớ:** O(m·n) trong trường hợp xấu nhất cho ngăn xếp.

### Sau bài này bạn nên biết

- **Nghĩ ngược:** tìm những gì "thoát được" thay vì những gì "bị bao vây".
- **Đa nguồn:** loang từ nhiều điểm xuất phát cùng lúc bằng cách đẩy tất cả vào ngăn xếp/hàng đợi ngay từ đầu.
- Dùng ký hiệu tạm (`'#'`) để đánh dấu trên chính lưới, rồi khôi phục ở bước cuối.
- Kiểm tra biên khi lấy ra (thay vì khi đẩy vào) giúp code ngắn gọn, đổi lại ngăn xếp có thể chứa ô ngoài lưới.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): flood fill cơ bản, đếm số vùng.
- [1020. Number of Enclaves](https://leetcode.com/problems/number-of-enclaves/): gần như cùng bài, đếm số ô đất không thoát ra mép được.
- [417. Pacific Atlantic Water Flow](#p0417): loang ngược từ hai biên khác nhau rồi lấy giao.

### Bài liên quan (cùng tag)

- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0133"></a>133. Clone Graph

**Độ khó:** Trung bình · **Tag:** Hash Table, Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/clone-graph/) · [Lời giải 4 ngôn ngữ](../../medium/0133-clone-graph/)

### Bài toán hỏi gì

Cho một nút của một đồ thị vô hướng liên thông, hãy tạo **bản sao sâu** của toàn bộ đồ thị: các nút mới hoàn toàn, cùng giá trị và cùng danh sách hàng xóm, không dùng chung nút nào với đồ thị gốc. Trả về bản sao của nút được cho.

### Cách nghĩ

- **Thử sao chép đệ quy ngây thơ:** sao nút hiện tại, rồi gọi đệ quy sao từng hàng xóm. Với cây thì ổn, nhưng đồ thị có **chu trình**: nút 1 gọi nút 2, nút 2 lại gọi nút 1... lặp vô hạn. Ngay cả khi không có chu trình, một nút tới được bằng hai đường sẽ bị sao **hai lần**, phá vỡ cấu trúc.
- **Câu hỏi then chốt:** khi gặp lại một nút gốc, làm sao biết nó đã được sao chưa, và nếu rồi thì bản sao ở đâu?
- Một **bảng băm từ nút gốc sang bản sao** trả lời cả hai câu: có khóa nghĩa là đã thăm (khỏi đi lại), giá trị chính là bản sao cần nối vào. Bảng này vừa là tập "đã thăm" của BFS/DFS, vừa là bảng tra để dựng cạnh.
- Thứ tự thao tác quan trọng: **tạo bản sao ngay khi phát hiện** nút (trước khi đưa vào hàng đợi), để mọi cạnh tới nút đó về sau đều nối được ngay.
- Chú ý: khóa phải là **chính đối tượng nút** (so theo danh tính), không phải giá trị, để bài vẫn đúng nếu giá trị trùng nhau.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- Duyệt BFS hoặc DFS với tập "đã thăm".
- Bảng băm với khóa là đối tượng ([1. Two Sum](01-mang-va-bang-bam.md#p0001) cho ý tưởng tra cứu O(1)).

### Ý tưởng và sơ đồ

Đồ thị vuông `1 - 2 - 3 - 4 - 1` (danh sách kề `[[2,4],[1,3],[2,4],[1,3]]`). Quá trình BFS:

```mermaid
flowchart TD
    S["map = {1: 1'}<br/>queue = [1]"] --> A["Lấy 1: gặp 2, 4 lần đầu<br/>tạo 2', 4', đưa vào queue<br/>1'.neighbors = [2', 4']"]
    A --> B["Lấy 2: 1 đã có, gặp 3 lần đầu<br/>tạo 3'<br/>2'.neighbors = [1', 3']"]
    B --> C["Lấy 4: 1, 3 đã có<br/>4'.neighbors = [1', 3']"]
    C --> D["Lấy 3: 2, 4 đã có<br/>3'.neighbors = [2', 4']"]
    D --> R(["Trả về 1'"])
```

Xử lý một cạnh `cur → nb`:

```mermaid
flowchart LR
    E["Cạnh cur → nb"] --> Q{"nb có trong map?"}
    Q -- "Chưa" --> N["map[nb] = bản sao mới<br/>đưa nb vào queue"]
    Q -- "Rồi" --> L
    N --> L["map[cur].neighbors<br/>thêm map[nb]"]
```

Mỗi cạnh vô hướng xuất hiện hai lần (từ hai đầu), và mỗi lần thêm vào danh sách của đúng một bản sao, nên thứ tự hàng xóm được giữ nguyên.

### Các bước giải

1. Nếu nút rỗng, trả về rỗng.
2. `map[node] = bản sao của node`, đưa `node` vào hàng đợi.
3. Lấy `cur` ra. Với mỗi hàng xóm `nb`: nếu chưa có trong `map`, tạo bản sao và đưa `nb` vào hàng đợi; sau đó thêm `map[nb]` vào hàng xóm của `map[cur]`.
4. Hàng đợi rỗng thì trả về `map[node]`.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi nút vào hàng đợi một lần, mỗi cạnh xét hai lần.
- **Bộ nhớ:** O(V) cho bảng băm và hàng đợi (chưa tính đồ thị kết quả).

### Sau bài này bạn nên biết

- Sao chép cấu trúc có chia sẻ hoặc chu trình luôn cần **bảng "gốc → bản sao"**; đây là mẫu chung cho mọi bài "deep copy".
- Tạo bản sao **lúc phát hiện**, không phải lúc lấy ra khỏi hàng đợi, để tránh tạo trùng.
- BFS hay DFS đều được; khác biệt chỉ là thứ tự thăm. DFS đệ quy gọn hơn nhưng có thể tràn ngăn xếp với đồ thị sâu.
- Kiểm tra bản sao thật sự "sâu": không nút nào của kết quả được là nút gốc. Bộ kiểm thử trong repo cố ý bắt lỗi này.

### Bài nâng cao gợi ý

- [138. Copy List with Random Pointer](06-danh-sach-lien-ket.md#p0138): sao chép danh sách có con trỏ ngẫu nhiên; cùng bảng "gốc → bản sao", và còn có mẹo bỏ được bảng.
- [200. Number of Islands](#p0200): BFS/DFS với tập đã thăm trên lưới, luyện phần duyệt.
- [207. Course Schedule](#p0207): duyệt đồ thị có hướng và phát hiện chu trình.
- [785. Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/): BFS kèm một bảng gán nhãn cho từng nút, giống cách bảng băm ở đây gắn bản sao cho từng nút.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0200"></a>200. Number of Islands

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-islands/) · [Lời giải 4 ngôn ngữ](../../medium/0200-number-of-islands/)

### Bài toán hỏi gì

Một lưới gồm `'1'` (đất) và `'0'` (nước). Các ô đất kề nhau theo bốn hướng (trên, dưới, trái, phải) thuộc cùng một hòn đảo. Đếm số hòn đảo.

### Cách nghĩ

- **Nhìn lưới như một đồ thị:** mỗi ô đất là một đỉnh, nối cạnh với các ô đất kề nó. Một hòn đảo chính là một **thành phần liên thông**. Vậy câu hỏi trở thành "đồ thị này có bao nhiêu thành phần liên thông?".
- **Câu hỏi then chốt:** làm sao đếm mỗi thành phần đúng một lần? Quét lưới theo thứ tự; lần đầu gặp một ô đất **chưa được thăm**, đó chắc chắn là một hòn đảo mới. Ngay lập tức "loang" (flood fill) từ ô đó để đánh dấu toàn bộ hòn đảo, nhờ vậy các ô còn lại của đảo sẽ không bị đếm lại.
- Đánh dấu ở đâu? Có thể dùng mảng `visited`, nhưng gọn hơn là **"đánh chìm"** ô đất: đổi `'1'` thành `'0'` ngay trên lưới. Ô đã chìm thì tự nhiên bị bỏ qua.
- Loang bằng DFS đệ quy là ngắn nhất, nhưng lưới 300 × 300 toàn đất có thể đệ quy sâu 90.000 tầng và tràn ngăn xếp. Dùng **ngăn xếp tường minh** (hoặc hàng đợi BFS) an toàn hơn.
- Một hướng khác là **Union-Find**: hợp nhất mỗi ô đất với các ô đất kề, đếm số tập. Hữu ích khi đất được thêm dần theo thời gian.

### Kiến thức cần có trước

- Duyệt lưới bốn hướng và kiểm tra biên.
- DFS/BFS trên đồ thị; đánh dấu trực tiếp trên dữ liệu đầu vào ([79. Word Search](09-quay-lui.md#p0079)).
- Bài loang từ biên [130. Surrounded Regions](#p0130) dùng đúng kỹ thuật flood fill này.

### Ý tưởng và sơ đồ

Lưới ví dụ (mỗi dòng của sơ đồ là một hàng). Có ba thành phần liên thông, được tô bằng ba nhóm:

```mermaid
flowchart LR
    subgraph D1["Đảo 1"]
        A00["(0,0)"] --- A01["(0,1)"]
        A00 --- A10["(1,0)"]
        A01 --- A11["(1,1)"]
        A10 --- A11
    end
    subgraph D2["Đảo 2"]
        B22["(2,2)"]
    end
    subgraph D3["Đảo 3"]
        C33["(3,3)"] --- C34["(3,4)"]
    end
```

(Lưới: `11000 / 11000 / 00100 / 00011`.)

Quy trình quét và đánh chìm:

```mermaid
flowchart TD
    S["Duyệt ô (r, c) theo hàng"] --> Q{"grid[r][c] == '1'?"}
    Q -- "Không" --> S
    Q -- "Có" --> C["islands += 1<br/>đổi ô thành '0', đẩy vào ngăn xếp"]
    C --> L{"Ngăn xếp còn?"}
    L -- "Có" --> P["Lấy một ô; mỗi ô kề là '1'<br/>thì đổi thành '0' và đẩy vào"] --> L
    L -- "Không" --> S
```

### Các bước giải

1. `islands = 0`.
2. Với mỗi ô `(r, c)` đang là `'1'`:
   - tăng `islands`;
   - đổi ô đó thành `'0'`, đẩy vào ngăn xếp;
   - khi ngăn xếp còn phần tử: lấy ra một ô, mỗi ô kề trong lưới còn là `'1'` thì đổi thành `'0'` và đẩy vào.
3. Trả về `islands`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô bị đánh chìm tối đa một lần và chỉ được xét một số hằng lần.
- **Bộ nhớ:** O(m·n) trong trường hợp xấu nhất cho ngăn xếp.

### Sau bài này bạn nên biết

- **Lưới = đồ thị ngầm**: không cần xây danh sách kề, các cạnh được suy ra từ bốn hướng.
- Mẫu **"đếm thành phần liên thông"**: quét, gặp đỉnh chưa thăm thì tăng bộ đếm và loang hết thành phần đó.
- Đánh dấu khi **đẩy vào** ngăn xếp (không phải khi lấy ra) giúp mỗi ô không bị đẩy nhiều lần.
- Nếu không được sửa đầu vào, hãy dùng mảng `visited` riêng (hoặc khôi phục lưới sau khi đếm).
- Ba công cụ tương đương cho bài này: DFS, BFS, Union-Find; chọn Union-Find khi đồ thị thay đổi dần.

### Bài nâng cao gợi ý

- [695. Max Area of Island](#p0695): cùng khung loang, nhưng đếm diện tích từng đảo và lấy lớn nhất.
- [130. Surrounded Regions](#p0130): loang từ biên để tìm vùng bị bao kín.
- [547. Number of Provinces](#p0547): đếm thành phần liên thông trên ma trận kề, hợp với DFS hoặc Union-Find.
- [994. Rotting Oranges](https://leetcode.com/problems/rotting-oranges/): BFS nhiều nguồn trên lưới, đếm số bước lan.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0207"></a>207. Course Schedule

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/course-schedule/) · [Lời giải 4 ngôn ngữ](../../medium/0207-course-schedule/)

### Bài toán hỏi gì

Có `n` môn học đánh số `0..n-1` và một danh sách cặp `[a, b]` nghĩa là phải học xong `b` rồi mới được học `a`. Hỏi có cách nào học hết tất cả các môn hay không.

### Cách nghĩ

- **Mô hình hóa trước đã:** mỗi môn là một đỉnh, mỗi điều kiện `[a, b]` là một cạnh có hướng `b → a` ("b mở khóa a"). Câu hỏi "học hết được không" trở thành câu hỏi thuần đồ thị: *đồ thị có hướng này có chu trình không?* Nếu có vòng `A → B → C → A`, mỗi môn trong vòng đều chờ môn trước nó, không môn nào bắt đầu được.
- **Ngây thơ:** với mỗi môn, DFS xem có quay lại chính nó không. Mỗi lần DFS mất O(V + E), làm cho mọi đỉnh thành O(V·(V + E)). Thừa, vì các lần DFS đi lại cùng một vùng đồ thị.
- **Câu hỏi mở khóa:** *môn nào có thể học ngay bây giờ?* Đó là môn không còn điều kiện nào chưa xong, tức **bậc vào bằng 0**. Học môn đó xong thì "gỡ" các cạnh đi ra từ nó, làm giảm bậc vào của các môn phụ thuộc; môn nào về 0 thì đến lượt nó. Đây chính là **thuật toán Kahn** (sắp xếp tô-pô bằng BFS).
- **Vì sao nó phát hiện chu trình:** các đỉnh trên một chu trình luôn giữ bậc vào ít nhất 1 (cạnh từ đỉnh đứng trước trong vòng không bao giờ được gỡ), nên chúng không bao giờ vào hàng đợi. Vậy chỉ cần đếm: số môn được "học" bằng `n` thì không có chu trình.
- Cách khác tương đương là DFS ba màu (trắng / đang thăm / xong): gặp lại đỉnh "đang thăm" là có cạnh ngược, tức có chu trình. Kahn được chọn vì không đệ quy (không lo tràn ngăn xếp) và dùng lại được nguyên văn cho [210. Course Schedule II](#p0210).

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề; khái niệm bậc vào của đỉnh trong đồ thị có hướng.
- BFS với hàng đợi (xem [102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102) để quen với việc duyệt theo lớp).
- Khái niệm chu trình và đồ thị có hướng không chu trình (DAG).

### Ý tưởng và sơ đồ

Ví dụ 4 môn với điều kiện `[1,0], [2,0], [3,1], [3,2]` (đồ thị bên trái), so với một đồ thị có vòng (bên phải):

```mermaid
flowchart LR
    subgraph DAG["Không chu trình: học được hết"]
        C0["Môn 0"] --> C1["Môn 1"]
        C0 --> C2["Môn 2"]
        C1 --> C3["Môn 3"]
        C2 --> C3
    end
    subgraph CYC["Có chu trình: kẹt"]
        D0["Môn 0"] --> D1["Môn 1"]
        D1 --> D2["Môn 2"]
        D2 --> D0
    end
```

Thuật toán Kahn chạy trên đồ thị bên trái, theo dõi bậc vào `indeg` sau mỗi bước:

```mermaid
flowchart TD
    S["indeg = [0,1,1,2]<br/>hàng đợi: 0"] --> A["Học 0, taken = 1<br/>giảm 1 và 2<br/>indeg = [0,0,0,2], đợi: 1, 2"]
    A --> B["Học 1, taken = 2<br/>giảm 3: indeg[3] = 1"]
    B --> C["Học 2, taken = 3<br/>giảm 3: indeg[3] = 0, đợi: 3"]
    C --> D["Học 3, taken = 4"]
    D --> R(["taken = n = 4: trả về true"])
```

Với đồ thị bên phải, ban đầu không môn nào có bậc vào 0, hàng đợi rỗng ngay từ đầu, `taken = 0 < 3`, trả về `false`.

### Các bước giải

1. Dựng danh sách kề `graph[b]` chứa các môn `a` cần `b`, đồng thời đếm `indegree[a]`.
2. Đưa mọi môn có `indegree = 0` vào hàng đợi.
3. Lấy một môn ra, tăng `taken`; với mỗi môn phụ thuộc, giảm bậc vào, nếu về 0 thì đưa vào hàng đợi.
4. Khi hàng đợi rỗng, trả về `taken == n`.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi đỉnh vào hàng đợi đúng một lần và mỗi cạnh được gỡ đúng một lần.
- **Bộ nhớ:** O(V + E) cho danh sách kề, mảng bậc vào và hàng đợi.

### Sau bài này bạn nên biết

- Bài "có làm hết được không khi có ràng buộc trước–sau" gần như luôn là **phát hiện chu trình trên đồ thị có hướng**.
- Hai công cụ chuẩn: **Kahn (BFS theo bậc vào)** và **DFS ba màu**. Kahn cho luôn thứ tự tô-pô, DFS cho thứ tự hậu tố đảo ngược.
- Chú ý chiều cạnh: `[a, b]` nghĩa là `b → a`. Đảo chiều cạnh vẫn cho đúng câu trả lời có/không ở bài này, nhưng sẽ cho thứ tự ngược ở bài 210.
- Cạnh lặp (cùng một cặp xuất hiện hai lần) vẫn ổn với Kahn vì bậc vào được đếm và gỡ cùng số lần; khuyên tự vòng `[0, 0]` là một chu trình độ dài 1.

### Bài nâng cao gợi ý

- [210. Course Schedule II](#p0210): cùng thuật toán, nhưng phải trả về chính thứ tự học.
- [802. Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/): tìm các đỉnh không thể đi vào chu trình, làm Kahn trên đồ thị đảo chiều.
- [1462. Course Schedule IV](https://leetcode.com/problems/course-schedule-iv/): trả lời nhiều truy vấn "môn này có phải điều kiện (gián tiếp) của môn kia", kết hợp tô-pô với lan truyền tập hợp.
- [630. Course Schedule III](11-tham-lam.md#p0630): tên giống nhưng là bài tham lam với hàng đợi ưu tiên, hữu ích để thấy cùng bối cảnh có thể dẫn tới kỹ thuật khác hẳn.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0210"></a>210. Course Schedule II

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/course-schedule-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0210-course-schedule-ii/)

### Bài toán hỏi gì

Cùng bối cảnh với [207. Course Schedule](#p0207): `n` môn học và các cặp `[a, b]` nghĩa là `b` phải học trước `a`. Lần này phải trả về **một** thứ tự học hợp lệ cho tất cả các môn, hoặc mảng rỗng nếu không tồn tại.

### Cách nghĩ

- Một thứ tự thỏa mọi ràng buộc "b trước a" chính là **thứ tự tô-pô** của đồ thị có hướng với cạnh `b → a`. Nó tồn tại khi và chỉ khi đồ thị không có chu trình.
- **Ngây thơ:** thử mọi hoán vị rồi kiểm tra, O(n!·E). Vô vọng. Câu hỏi đúng là: *môn nào được phép đứng đầu?* Chỉ những môn chưa có điều kiện nào, tức bậc vào 0. Đặt một môn như vậy lên đầu, xóa nó khỏi đồ thị, và bài toán thu nhỏ thành chính nó với `n - 1` môn.
- Lặp lại ý đó một cách hiệu quả chính là **thuật toán Kahn**: hàng đợi chứa các môn đang "sẵn sàng", lấy ra theo thứ tự nào cũng được. Thứ tự lấy ra khỏi hàng đợi là đáp án, vì một môn chỉ vào hàng đợi khi **mọi** môn điều kiện của nó đã được lấy ra trước.
- Nếu có chu trình, các môn trên chu trình không bao giờ sẵn sàng; danh sách thu được ngắn hơn `n`, và ta trả về `[]`. Như vậy bài 207 và 210 là cùng một vòng lặp, chỉ khác ở chỗ ta ghi lại thứ tự thay vì chỉ đếm.
- **Nhiều đáp án:** khi hàng đợi có nhiều môn cùng lúc, chọn môn nào trước cũng đúng. Vì thế các test trong kho liệt kê mọi thứ tự hợp lệ cho đầu vào nhỏ.

### Kiến thức cần có trước

- [207. Course Schedule](#p0207): mô hình đồ thị và thuật toán Kahn để phát hiện chu trình.
- BFS bằng hàng đợi; danh sách kề và bậc vào.

### Ý tưởng và sơ đồ

Với `n = 4`, điều kiện `[1,0], [2,0], [3,1], [3,2]`, các "lớp" sẵn sàng hiện ra lần lượt. Trong một lớp, thứ tự là tùy ý:

```mermaid
flowchart LR
    L0["Lớp 1<br/>môn 0"] --> L1["Lớp 2<br/>môn 1, môn 2<br/>(thứ tự tùy ý)"]
    L1 --> L2["Lớp 3<br/>môn 3"]
    L2 --> OUT(["[0,1,2,3] hoặc [0,2,1,3]"])
```

Mảng `order` vừa là kết quả vừa là hàng đợi (con trỏ `head` chạy phía sau):

```mermaid
flowchart TD
    I["order = [0], head = 0"] --> A["Lấy 0: giảm 1, 2 về 0<br/>order = [0,1,2]"]
    A --> B["Lấy 1: indeg[3] = 1"]
    B --> C["Lấy 2: indeg[3] = 0<br/>order = [0,1,2,3]"]
    C --> D["Lấy 3: không còn ai"]
    D --> Q{"len(order) == n?"}
    Q -- "Có" --> OK(["Trả về order"])
    Q -- "Không" --> NO(["Có chu trình: trả về []"])
```

### Các bước giải

1. Dựng danh sách kề `b → a` và đếm bậc vào của mỗi môn.
2. Đưa mọi môn có bậc vào 0 vào `order` (dùng làm hàng đợi).
3. Lần lượt xử lý `order[head]`: giảm bậc vào các môn phụ thuộc, môn nào về 0 thì nối vào cuối `order`.
4. Nếu `order` đủ `n` môn thì trả về nó, ngược lại trả về mảng rỗng.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi đỉnh và mỗi cạnh được xử lý một lần.
- **Bộ nhớ:** O(V + E) cho đồ thị, mảng bậc vào và thứ tự.

### Sau bài này bạn nên biết

- **Sắp xếp tô-pô = "lấy liên tục những gì không còn phụ thuộc"**. Mẫu này xuất hiện trong lập lịch build, cài gói phần mềm, thứ tự tính ô bảng tính.
- Dùng chính mảng kết quả làm hàng đợi là mẹo gọn, tránh cấp phát thêm.
- Muốn thứ tự **nhỏ nhất theo từ điển** thì thay hàng đợi bằng hàng đợi ưu tiên (min-heap).
- Cách DFS: thêm đỉnh vào danh sách khi đã duyệt xong mọi con (hậu tố), rồi đảo ngược. Phải dùng ba màu để còn phát hiện chu trình.
- Khi kiểm thử, nhớ rằng đáp án không duy nhất: so khớp với tập đáp án hợp lệ hoặc kiểm tra tính hợp lệ, đừng so với một thứ tự cố định.

### Bài nâng cao gợi ý

- [1203. Sort Items by Groups Respecting Dependencies](https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/): sắp xếp tô-pô hai tầng (giữa các nhóm và bên trong nhóm).
- [2115. Find All Possible Recipes from Given Supplies](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/): Kahn trên đồ thị nguyên liệu → món ăn, với đỉnh là chuỗi.
- [329. Longest Increasing Path in a Matrix](#p0329): lưới ngầm là một DAG; có thể giải bằng Kahn theo lớp hoặc DFS có ghi nhớ.
- [310. Minimum Height Trees](#p0310): cùng ý "bóc lớp theo bậc" nhưng trên cây vô hướng, bóc dần từ lá vào tâm.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0310"></a>310. Minimum Height Trees

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-height-trees/) · [Lời giải 4 ngôn ngữ](../../medium/0310-minimum-height-trees/)

### Bài toán hỏi gì

Cho một cây vô hướng `n` đỉnh. Có thể chọn bất kỳ đỉnh nào làm gốc; hãy trả về **mọi** đỉnh mà khi làm gốc thì chiều cao cây là nhỏ nhất (thứ tự tùy ý).

### Cách nghĩ

- **Ngây thơ:** BFS từ mỗi đỉnh để đo chiều cao, O(n²). Với n đến 2·10⁴, quá chậm.
- **Quan sát then chốt:** chiều cao khi chọn gốc `r` là khoảng cách từ `r` đến lá xa nhất. Lá xa nhất luôn nằm ở một đầu của **đường đi dài nhất** (đường kính) của cây. Đặt gốc ở **giữa** đường kính thì hai đầu cách đều nhất, nên chiều cao nhỏ nhất.
- Do đó đáp án là **tâm** của cây: một đỉnh nếu đường kính có số đỉnh lẻ, hai đỉnh kề nhau nếu chẵn. Không bao giờ có quá hai đáp án.
- **Tìm tâm thế nào cho gọn?** Bóc lá: xóa cùng lúc mọi lá hiện tại, vài đỉnh kề với chúng trở thành lá mới; lặp lại. Mỗi vòng, mọi đường dài nhất ngắn đi một đỉnh ở mỗi đầu, nên khi còn ≤ 2 đỉnh thì đó chính là tâm.
- Đây là **sắp xếp topo theo bậc** (thuật toán Kahn) áp dụng cho đồ thị vô hướng: "lá" là đỉnh bậc 1, thay cho "đỉnh bậc vào 0".

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề, bậc của đỉnh.
- BFS theo tầng ([102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102)).
- Sắp xếp topo kiểu Kahn ([207. Course Schedule](#p0207)).

### Ý tưởng và sơ đồ

Ví dụ `n = 6`, cạnh `3-0, 3-1, 3-2, 3-4, 5-4`:

```mermaid
flowchart LR
    N0(("0")) --- N3(("3"))
    N1(("1")) --- N3
    N2(("2")) --- N3
    N3 --- N4(("4"))
    N4 --- N5(("5"))
```

Các vòng bóc lá:

```mermaid
flowchart TD
    A["Vòng 1: lá = 0, 1, 2, 5<br/>còn lại 6 - 4 = 2 đỉnh"] --> B["Bậc của 3 giảm từ 4 xuống 1<br/>bậc của 4 giảm từ 2 xuống 1"]
    B --> C["Lá mới: 3, 4"]
    C --> R(["Còn 2 đỉnh: đáp án [3, 4]"])
```

Đường kính ở đây là `0 - 3 - 4 - 5` (4 đỉnh, chẵn), nên tâm gồm hai đỉnh giữa là 3 và 4.

### Các bước giải

1. Nếu `n <= 2`, trả về mọi đỉnh.
2. Dựng danh sách kề và mảng bậc; tầng lá đầu tiên là mọi đỉnh bậc 1.
3. Khi số đỉnh còn lại lớn hơn 2: trừ số lá khỏi số đỉnh còn lại; với mỗi lá, giảm bậc các đỉnh kề; đỉnh nào giảm về 1 vào tầng lá kế tiếp.
4. Tầng lá cuối cùng (1 hoặc 2 đỉnh) là đáp án.

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh và mỗi cạnh bị xóa đúng một lần.
- **Bộ nhớ:** O(n) cho danh sách kề và các tầng lá.

### Sau bài này bạn nên biết

- **Tâm của cây** nằm giữa đường kính, và có tối đa hai tâm.
- Kỹ thuật **bóc lá theo tầng** là sắp xếp topo cho đồ thị vô hướng; dùng được khi cần "đi từ ngoài vào trong".
- Trường hợp biên: `n = 1` (không có cạnh) và `n = 2` phải xử lý riêng, vì không có đỉnh bậc 1 hoặc mọi đỉnh đều là lá.
- Cách khác: BFS hai lần để tìm đường kính, rồi lấy đỉnh giữa của đường đi đó.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): sắp xếp topo Kahn trên đồ thị có hướng, cùng cơ chế đếm bậc.
- [834. Sum of Distances in Tree](https://leetcode.com/problems/sum-of-distances-in-tree/): tính đại lượng theo mọi gốc bằng kỹ thuật đổi gốc (rerooting).
- [543. Diameter of Binary Tree](13-cay-nhi-phan.md#p0543): tính đường kính cây bằng DFS, nền tảng cho quan sát của bài này.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0329"></a>329. Longest Increasing Path in a Matrix

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Memoization, Matrix, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) · [Lời giải 4 ngôn ngữ](../../hard/0329-longest-increasing-path-in-a-matrix/)

### Bài toán hỏi gì

Trong một lưới số nguyên, tìm độ dài đường đi dài nhất, mỗi bước đi lên, xuống, trái hoặc phải, sao cho giá trị tăng ngặt sau mỗi bước.

### Cách nghĩ

- **Vét cạn:** từ mỗi ô, DFS thử mọi đường tăng. Số đường có thể tăng theo cấp số mũ.
- **Nhận xét then chốt:** vẽ một cạnh từ mỗi ô sang hàng xóm **lớn hơn ngặt**. Vì giá trị tăng ngặt dọc theo cạnh, đồ thị này **không thể có chu trình**: nó là một DAG. Không cần mảng `visited` như các bài DFS lưới thông thường, và bài toán trở thành **đường đi dài nhất trên DAG**.
- **Cách 1, DFS ghi nhớ:** `best(ô) = 1 + max(best(hàng xóm lớn hơn))`. Đường dài nhất bắt đầu từ một ô không phụ thuộc vào cách ta đến ô đó, nên mỗi ô chỉ cần tính một lần. Gọn, nhưng đệ quy có thể sâu tới số ô (40.000 với lưới 200×200), dễ tràn ngăn xếp ở Python.
- **Cách 2, sắp xếp tô pô theo tầng (dùng ở đây):** đếm cho mỗi ô số hàng xóm **nhỏ hơn** nó (bậc vào). Các ô bậc vào 0 là các "đáy", tầng đầu tiên. Bóc từng tầng như thuật toán Kahn: bỏ một tầng đi, giảm bậc vào của các hàng xóm lớn hơn; ô nào về 0 thuộc tầng kế tiếp. **Số tầng chính là độ dài đường dài nhất**, vì mỗi ô ở tầng t có một đường dài đúng t đi tới nó.
- Cách 2 chạy hoàn toàn bằng vòng lặp, không lo độ sâu đệ quy.

### Kiến thức cần có trước

- Duyệt lưới bốn hướng (như [200. Number of Islands](#p0200)).
- Sắp xếp tô pô bằng thuật toán Kahn ([207. Course Schedule](#p0207)).
- Quy hoạch động / ghi nhớ trên đồ thị không chu trình.

### Ý tưởng và sơ đồ

Lưới `[[9, 9, 4], [6, 6, 8], [2, 1, 1]]`, đường dài nhất là `1 → 2 → 6 → 9`:

```mermaid
flowchart LR
    T1["Tầng 1 (đáy):<br/>4, 1, 1"] --> T2["Tầng 2:<br/>6 ở giữa, 2"]
    T2 --> T3["Tầng 3:<br/>9 ở giữa trên, 8, 6 bên trái"]
    T3 --> T4["Tầng 4:<br/>9 ở góc trên trái"]
    T4 --> R(["4 tầng → đáp án 4"])
```

Hai số 1 ở hàng dưới và số 4 ở góc trên phải không có hàng xóm nhỏ hơn nên bắt đầu ở tầng 1. Số 8 có ba hàng xóm nhỏ hơn (4, 1 và số 6 ở giữa), nên phải chờ cả số 6 ở tầng 2 được bóc mới vào tầng 3: tầng của một ô bằng độ dài đường tăng dài nhất **kết thúc** tại ô đó.

Vòng lặp xử lý một tầng:

```mermaid
flowchart TD
    A["Tính bậc vào = số hàng xóm nhỏ hơn"] --> B["layer = các ô bậc vào 0"]
    B --> Q{"layer rỗng?"}
    Q -- "Không" --> C["length += 1"]
    C --> D["Với mỗi ô và mỗi hàng xóm lớn hơn:<br/>giảm bậc vào; về 0 thì vào tầng sau"]
    D --> Q
    Q -- "Có" --> R(["Trả về length"])
```

### Các bước giải

1. Với mỗi ô, đếm số hàng xóm có giá trị nhỏ hơn: đó là bậc vào.
2. Đưa mọi ô bậc vào 0 vào `layer`; `length = 0`.
3. Khi `layer` khác rỗng: tăng `length`; với mỗi ô trong tầng, mỗi hàng xóm lớn hơn bị giảm bậc vào, về 0 thì thêm vào tầng sau.
4. Trả về `length`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô và mỗi cạnh (tối đa 4 cạnh mỗi ô) được xử lý hằng số lần.
- **Bộ nhớ:** O(m · n) cho bậc vào và các tầng.

### Sau bài này bạn nên biết

- **Điều kiện "tăng ngặt" biến lưới thành DAG**: khi thấy điều đó, hãy nghĩ ngay tới ghi nhớ hoặc sắp xếp tô pô, và bỏ mảng `visited`.
- Đường dài nhất trên DAG = **số tầng** khi bóc theo Kahn, một mẹo đẹp tránh đệ quy sâu.
- Với các giá trị **bằng nhau**, không có cạnh nào giữa chúng; nhớ dùng so sánh ngặt ở cả lúc đếm bậc vào lẫn lúc giảm.
- Nếu dùng DFS đệ quy trong Python, cần tăng giới hạn đệ quy hoặc chuyển sang vòng lặp.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): phiên bản một chiều của "dãy tăng dài nhất".
- [210. Course Schedule II](#p0210): thuật toán Kahn trả về thứ tự tô pô đầy đủ.
- [2328. Number of Increasing Paths in a Grid](https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/): cùng DAG trên lưới, nhưng đếm số đường thay vì tìm đường dài nhất.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0332"></a>332. Reconstruct Itinerary

**Độ khó:** Khó · **Tag:** Array, String, Depth-First Search, Graph Theory, Sorting, Heap (Priority Queue), Eulerian Circuit, Eulerian Path, Semi-Eulerian Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/reconstruct-itinerary/) · [Lời giải 4 ngôn ngữ](../../hard/0332-reconstruct-itinerary/)

### Bài toán hỏi gì

Cho danh sách vé máy bay dạng `[đi, đến]`. Hãy dựng một hành trình xuất phát từ `"JFK"` dùng **mỗi vé đúng một lần**. Nếu có nhiều hành trình, chọn hành trình nhỏ nhất theo thứ tự từ điển khi đọc như một danh sách sân bay.

### Cách nghĩ

- **Mô hình hóa:** sân bay là đỉnh, mỗi vé là một cạnh có hướng. Hành trình đi qua mọi cạnh đúng một lần là **đường đi Euler**. Đề đảm bảo đường như vậy tồn tại.
- **Tham lam ngây thơ:** luôn bay tới sân bay nhỏ nhất. Sai: có thể bay vào một "ngõ cụt" khi còn vé chưa dùng. Ví dụ từ JFK có vé đi `KUL` và `NRT`, chỉ `NRT` có vé quay về JFK. Tham lam đi `KUL` trước và kẹt lại.
- **Quay lui:** thử, nếu kẹt thì lùi lại. Đúng nhưng có thể rất chậm.
- **Câu hỏi mở khóa:** *"Khi ta kẹt ở một sân bay, sân bay đó nằm ở đâu trong hành trình?"* Kẹt nghĩa là không còn vé đi ra, nên nó **phải là điểm cuối** của phần hành trình còn lại. Thay vì lùi lại, ta **ghi nó vào cuối kết quả** và quay về sân bay trước đó để đi tiếp các vé còn lại. Đây là **thuật toán Hierholzer**.
- Các sân bay bị "chốt" theo thứ tự ngược với hành trình, nên cuối cùng đảo ngược danh sách. Nhánh ngõ cụt bị chốt trước, vì thế nó tự động rơi vào **cuối** hành trình, sau vòng đi rồi quay lại. Và vì luôn thử điểm đến nhỏ nhất trước, kết quả là hành trình nhỏ nhất theo từ điển.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề, DFS bằng ngăn xếp.
- Khái niệm đường đi Euler: mỗi cạnh dùng đúng một lần (khác với đường Hamilton, mỗi đỉnh một lần).
- Sắp xếp chuỗi theo thứ tự từ điển.

### Ý tưởng và sơ đồ

Ví dụ vé: `JFK→KUL`, `JFK→NRT`, `NRT→JFK`:

```mermaid
flowchart TD
    A["stack: JFK"] --> B["Đi vé nhỏ nhất JFK→KUL<br/>stack: JFK, KUL"]
    B --> C["KUL hết vé: chốt KUL<br/>route: KUL"]
    C --> D["JFK còn vé →NRT<br/>stack: JFK, NRT"]
    D --> E["NRT→JFK<br/>stack: JFK, NRT, JFK"]
    E --> F["JFK hết vé: chốt<br/>route: KUL, JFK"]
    F --> G["Chốt NRT, rồi JFK<br/>route: KUL, JFK, NRT, JFK"]
    G --> R(["Đảo ngược: JFK, NRT, JFK, KUL"])
```

Quy tắc ở mỗi bước:

```mermaid
flowchart LR
    T["Xem sân bay trên đỉnh ngăn xếp"] --> Q{"Còn vé đi ra?"}
    Q -- "Còn" --> P["Lấy vé tới sân bay nhỏ nhất,<br/>đẩy sân bay đó vào ngăn xếp"]
    Q -- "Hết" --> O["Lấy ra khỏi ngăn xếp,<br/>thêm vào route"]
```

Sắp xếp danh sách kề **giảm dần** để lấy phần tử nhỏ nhất bằng thao tác bỏ phần tử cuối, O(1).

### Các bước giải

1. Dựng danh sách kề, sắp xếp mỗi danh sách giảm dần.
2. `stack = ["JFK"]`, `route = []`.
3. Khi ngăn xếp chưa rỗng: nếu sân bay trên đỉnh còn vé thì lấy điểm đến cuối danh sách (nhỏ nhất) đẩy vào; ngược lại lấy sân bay ra và thêm vào `route`.
4. Trả về `route` đảo ngược.

### Độ phức tạp

- **Thời gian:** O(E log E) cho việc sắp xếp; phần duyệt chỉ O(E).
- **Bộ nhớ:** O(E) cho đồ thị, ngăn xếp và kết quả.

### Sau bài này bạn nên biết

- **"Dùng mọi cạnh đúng một lần"** là tín hiệu của đường đi Euler và thuật toán Hierholzer.
- Hierholzer thêm đỉnh vào kết quả **khi rời khỏi** nó (hậu thứ tự), rồi đảo ngược: đây là chìa khóa xử lý ngõ cụt mà không cần quay lui.
- Vé có thể **trùng nhau** (cùng cặp đi, đến), nên dùng danh sách chứ không dùng tập hợp.
- Viết bằng ngăn xếp tường minh để tránh đệ quy sâu.

### Bài nâng cao gợi ý

- [753. Cracking the Safe](https://leetcode.com/problems/cracking-the-safe/): dựng chuỗi de Bruijn, thực chất là một chu trình Euler.
- [2097. Valid Arrangement of Pairs](https://leetcode.com/problems/valid-arrangement-of-pairs/): đường Euler tổng quát, phải tự tìm đỉnh xuất phát theo bậc vào, bậc ra.
- [207. Course Schedule](#p0207): một bài đồ thị có hướng khác, để phân biệt "mỗi cạnh một lần" với "thứ tự tô pô".

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Array, Depth-First Search, Graph Theory, String)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Depth-First Search, Sorting, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Heap (Priority Queue), Sorting, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Sorting, String)

---

## <a id="p0399"></a>399. Evaluate Division

**Độ khó:** Trung bình · **Tag:** Array, String, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Shortest Path, Bellman–Ford Algorithm, Floyd–Warshall Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/evaluate-division/) · [Lời giải 4 ngôn ngữ](../../medium/0399-evaluate-division/)

### Bài toán hỏi gì

Ta biết một số tỉ số dạng `a / b = v` giữa các biến được đặt tên. Với mỗi truy vấn `c / d`, hãy tính giá trị nếu có thể suy ra từ các tỉ số đã biết, ngược lại trả về `-1.0` (kể cả khi biến chưa từng xuất hiện).

### Cách nghĩ

- **Mô hình hóa thành đồ thị:** mỗi biến là một đỉnh; `a / b = v` cho cạnh `a → b` trọng số `v` và cạnh `b → a` trọng số `1/v`. Truy vấn `c / d` là **tích các trọng số trên một đường đi** từ `c` tới `d`. Không có đường đi thì trả về -1.
- **Cách 1, DFS/BFS cho mỗi truy vấn:** O(V + E) mỗi truy vấn. Với dữ liệu nhỏ của đề, cách này hoàn toàn ổn và là cách nghĩ đầu tiên nên có.
- **Câu hỏi mở khóa:** *"Có thể biểu diễn mọi biến trong cùng một nhóm theo **một biến đại diện** không?"* Có: nếu các biến liên thông thì mỗi biến bằng một hằng số nhân với đại diện của nhóm. Khi đó `c / d = (c / gốc) / (d / gốc)`.
- Đây đúng là **union-find có trọng số**: ngoài `parent[x]`, lưu thêm `weight[x] = x / parent[x]`. Hàm `find` vừa tìm gốc vừa **nén đường đi** và nhân dồn trọng số để `weight[x]` trở thành `x / gốc`.
- **Hợp nhất `a / b = v`:** biết `a = wa · ra` và `b = wb · rb`. Gắn `ra` dưới `rb` thì cần `ra / rb`. Từ `a = v · b` suy ra `wa · ra = v · wb · rb`, nên `ra / rb = v · wb / wa`.
- Hai biến khác gốc nghĩa là không liên thông, đáp án -1. Biến lạ cũng -1, kể cả truy vấn `x / x` với `x` lạ.

### Kiến thức cần có trước

- Duyệt đồ thị DFS/BFS (xem [200. Number of Islands](#p0200)).
- Union-find cơ bản với nén đường đi (xem [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128) cho một ứng dụng).
- Tính chất bắc cầu của tỉ số: `a/b · b/c = a/c`.

### Ý tưởng và sơ đồ

Đồ thị của ví dụ `a / b = 2`, `b / c = 3`:

```mermaid
flowchart LR
    A(("a")) -- "2" --> B(("b"))
    B -- "1/2" --> A
    B -- "3" --> C(("c"))
    C -- "1/3" --> B
```

Truy vấn `a / c` là tích trên đường `a → b → c`: `2 · 3 = 6`.

Cùng ví dụ bằng union-find có trọng số (`weight[x] = x / parent[x]`):

```mermaid
flowchart TD
    S["Ban đầu: mỗi biến là gốc, weight = 1"] --> U1["a/b = 2: gắn a dưới b<br/>weight[a] = 2·1/1 = 2"]
    U1 --> U2["b/c = 3: gắn b dưới c<br/>weight[b] = 3·1/1 = 3"]
    U2 --> F["find(a): a → b → c<br/>nén: weight[a] = 2·3 = 6"]
    F --> Q["a/c = weight[a] / weight[c] = 6 / 1 = 6"]
    Q --> R(["b/a = 3 / 6 = 0.5"])
```

### Các bước giải

1. Với mỗi phương trình `a / b = v`: thêm biến mới làm gốc với trọng số 1.
2. Tìm `ra = find(a)`, `rb = find(b)`. Nếu khác nhau: `parent[ra] = rb`, `weight[ra] = v · weight[b] / weight[a]`.
3. Với mỗi truy vấn `c / d`: nếu một trong hai biến chưa biết, hoặc `find(c) != find(d)`, trả về `-1.0`; ngược lại trả về `weight[c] / weight[d]`.

### Độ phức tạp

- **Thời gian:** O((E + Q) · α(V)), gần tuyến tính, với E phương trình, Q truy vấn và V biến.
- **Bộ nhớ:** O(V) cho hai bảng `parent` và `weight`.

### Sau bài này bạn nên biết

- **Union-find có trọng số** trả lời câu hỏi "quan hệ giữa hai phần tử" chứ không chỉ "có cùng nhóm không". Mẫu này dùng cho tỉ số, hiệu số, chẵn lẻ...
- Luôn nhớ thứ tự: gọi `find` để cập nhật trọng số **trước khi** đọc `weight[x]`.
- Bẫy: biến chưa xuất hiện trả về -1 ngay cả với `x / x`; còn biến đã biết thì `x / x = 1`.
- Kết quả là số thực, so sánh với sai số nhỏ thay vì so bằng tuyệt đối.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): union-find hoặc DFS cơ bản để đếm thành phần liên thông.
- [990. Satisfiability of Equality Equations](https://leetcode.com/problems/satisfiability-of-equality-equations/): union-find trên các ràng buộc bằng và khác giữa biến.
- [684. Redundant Connection](#p0684): union-find phát hiện cạnh tạo chu trình.
- [721. Accounts Merge](https://leetcode.com/problems/accounts-merge/): gộp nhóm theo khóa chuỗi, luyện union-find với bảng băm.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [332. Reconstruct Itinerary](#p0332) (Array, Depth-First Search, Graph Theory, String)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p0407"></a>407. Trapping Rain Water II

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/trapping-rain-water-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0407-trapping-rain-water-ii/)

### Bài toán hỏi gì

Cho một lưới độ cao của địa hình. Sau khi mưa, nước đọng lại trong các vùng trũng; tính tổng thể tích nước bị giữ lại.

### Cách nghĩ

- **Thử mở rộng bài 1 chiều [42. Trapping Rain Water](02-hai-con-tro.md#p0042):** ở đó mực nước tại một cột là `min(cao nhất bên trái, cao nhất bên phải)`. Sang 2 chiều, áp dụng `min` của bốn hướng là **sai**: nước có thể thoát theo đường quanh co, không theo đường thẳng.
- **Đổi câu hỏi:** mực nước trên một ô bị giới hạn bởi điều gì? Bởi **chỗ thấp nhất của bức tường** bao quanh nó, tức điểm thấp nhất mà nước phải vượt qua để thoát ra ngoài. Nói cách khác: trên mọi đường từ ô ra biên, lấy độ cao lớn nhất dọc đường; mực nước là giá trị nhỏ nhất của các giá trị đó.
- **Ý tưởng "nước dâng từ ngoài vào":** bức tường ban đầu là toàn bộ biên (biên không giữ nước). Luôn lấy ô **thấp nhất** của tường ra (dùng min-heap). Không có cách nào để nước thoát qua chỗ khác thấp hơn, nên mọi ô hàng xóm chưa thăm có mực nước chính là độ cao này. Nếu hàng xóm thấp hơn, nó chứa `level - h` nước; sau khi được lấp, nó trở thành một phần tường mới với độ cao `max(level, h)`.
- Đây chính là **Dijkstra** với "khoảng cách" là độ cao lớn nhất trên đường đi (bài toán đường đi minimax), hàng đợi ưu tiên đảm bảo mỗi ô được chốt với giá trị nhỏ nhất.

### Kiến thức cần có trước

- Hàng đợi ưu tiên (min-heap).
- BFS trên lưới, đánh dấu ô đã thăm ([200. Number of Islands](#p0200)).
- Bài 1 chiều [42. Trapping Rain Water](02-hai-con-tro.md#p0042) và ý tưởng "mực nước bị chặn bởi bờ thấp hơn".
- Dijkstra ở mức ý tưởng: luôn mở rộng đỉnh có giá trị nhỏ nhất.

### Ý tưởng và sơ đồ

Vòng lặp chính:

```mermaid
flowchart TD
    A["Đưa mọi ô biên vào min-heap<br/>đánh dấu đã thăm"] --> B["Lấy ô thấp nhất (level, r, c)"]
    B --> C{"Hàng xóm chưa thăm<br/>độ cao h"}
    C -- "h < level" --> W["Cộng level - h nước<br/>đẩy (level, hàng xóm)"]
    C -- "h >= level" --> P["Không có nước<br/>đẩy (h, hàng xóm)"]
    W --> Q{"Heap rỗng?"}
    P --> Q
    Q -- "Chưa" --> B
    Q -- "Rồi" --> R(["Trả tổng nước"])
```

Ví dụ nhỏ: lưới 3 × 3 tường cao 5, giữa sâu 0, nhưng một ô tường bên phải chỉ cao 1:

```mermaid
flowchart LR
    W1["Tường: 5 5 5 / 5 . 1 / 5 5 5"] --> L["Ô thấp nhất của tường<br/>là ô cao 1"]
    L --> M["Ô giữa (cao 0) được mở<br/>từ ô cao 1"]
    M --> R(["Chứa 1 - 0 = 1 đơn vị<br/>nước tràn qua chỗ thấp"])
```

Ở ví dụ này, công thức lấy `min` theo bốn hướng thẳng tình cờ vẫn cho 1. Nhưng khi đường thoát quanh co (như một rãnh hình chữ L dẫn ra biên), công thức thẳng hướng cho kết quả quá lớn, còn heap thì luôn đúng.

### Các bước giải

1. Nếu lưới có ít hơn 3 hàng hoặc 3 cột, trả 0.
2. Đẩy mọi ô biên vào min-heap theo độ cao, đánh dấu đã thăm.
3. Lặp: lấy ô `(level, r, c)` thấp nhất; với mỗi hàng xóm chưa thăm độ cao `h`, đánh dấu, cộng `max(0, level - h)`, đẩy vào heap với độ cao `max(level, h)`.
4. Trả tổng.

### Độ phức tạp

- **Thời gian:** O(mn log(mn)), mỗi ô vào và ra heap một lần.
- **Bộ nhớ:** O(mn) cho heap và mảng đánh dấu.

### Sau bài này bạn nên biết

- Mở rộng bài 1 chiều sang 2 chiều thường đòi hỏi một ý tưởng mới; "hai phía" trở thành "bức tường bao quanh".
- **Đường đi minimax** (tối thiểu hóa giá trị lớn nhất trên đường) giải bằng Dijkstra với phép `max` thay cho phép cộng.
- Mẫu **BFS nhiều nguồn từ biên** vào trong xuất hiện ở nhiều bài lưới.
- JS/TS không có heap sẵn: hãy tự viết heap nhị phân gọn gàng.

### Bài nâng cao gợi ý

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): phiên bản 1 chiều, giải bằng hai con trỏ.
- [778. Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/): đường đi minimax trên lưới, cùng mẫu heap.
- [1631. Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/): Dijkstra với chi phí là chênh lệch lớn nhất trên đường.
- [417. Pacific Atlantic Water Flow](#p0417): cũng đi từ biên vào trong để xét nước chảy.

### Bài liên quan (cùng tag)

- [675. Cut Off Trees for Golf Event](#p0675) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)

---

## <a id="p0417"></a>417. Pacific Atlantic Water Flow

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/pacific-atlantic-water-flow/) · [Lời giải 4 ngôn ngữ](../../medium/0417-pacific-atlantic-water-flow/)

### Bài toán hỏi gì

Cho lưới độ cao. Nước chảy từ một ô sang ô kề có độ cao bằng hoặc thấp hơn. Thái Bình Dương chạm cạnh trên và cạnh trái, Đại Tây Dương chạm cạnh dưới và cạnh phải. Liệt kê mọi ô mà nước từ đó chảy được ra **cả hai** đại dương.

### Cách nghĩ

- **Ngây thơ:** từ mỗi ô chạy một DFS xuống dốc, xem có chạm được cạnh của từng đại dương không. Mỗi lần tìm kiếm O(mn), tổng O((mn)²), và lặp lại rất nhiều công việc.
- **Câu hỏi then chốt: đi theo chiều nào?** Có mn ô xuất phát nhưng chỉ có **hai đích**. Khi nhiều nguồn cùng hỏi về ít đích, hãy **đảo chiều**: xuất phát từ đích và đi ngược lại.
- Ngược chiều của "chảy xuống" là **"leo lên"**: từ các ô ven biển, đi sang ô kề có độ cao **lớn hơn hoặc bằng**. Mọi ô leo tới được đều có một đường chảy xuống ngược lại ra biển đó.
- Làm hai lượt tìm kiếm nhiều nguồn: một lượt từ toàn bộ bờ Thái Bình Dương, một lượt từ bờ Đại Tây Dương. Đáp án là **giao** của hai tập ô đến được. Mỗi lượt thăm mỗi ô tối đa một lần, nên tổng chỉ O(mn).

### Kiến thức cần có trước

- DFS/BFS trên lưới và đánh dấu đã thăm ([200. Number of Islands](#p0200)).
- Tìm kiếm nhiều nguồn: đưa mọi điểm xuất phát vào ngăn xếp/hàng đợi cùng lúc.
- Mẫu "loang từ biên" của [130. Surrounded Regions](#p0130).

### Ý tưởng và sơ đồ

Toàn cảnh lời giải:

```mermaid
flowchart TD
    P["Nguồn: hàng trên + cột trái"] --> PD["Leo lên: sang ô kề cao ≥ ô hiện tại<br/>đánh dấu pacific"]
    A["Nguồn: hàng dưới + cột phải"] --> AD["Leo lên tương tự<br/>đánh dấu atlantic"]
    PD --> I["Giao: ô có cả hai dấu"]
    AD --> I
    I --> R(["Danh sách [r, c]"])
```

Vì sao đảo chiều là đúng, trên một đường đi nhỏ:

```mermaid
flowchart LR
    S["Bờ biển (cao 1)"] -- "leo: 3 ≥ 1" --> M["Ô cao 3"]
    M -- "leo: 5 ≥ 3" --> T["Ô cao 5"]
    T -. "nước chảy ngược lại<br/>5 → 3 → 1 ra biển" .-> S
```

Ví dụ: ô ở giữa một "lòng chảo" (thấp hơn mọi hàng xóm) không leo tới được từ biên nào, nên nước ở đó không chảy ra đâu cả và không thuộc đáp án.

### Các bước giải

1. Tạo hai mảng đánh dấu `pacific`, `atlantic`.
2. DFS nhiều nguồn từ hàng 0 và cột 0, chỉ đi sang ô kề có độ cao `>=` ô hiện tại, đánh dấu `pacific`.
3. Làm tương tự từ hàng cuối và cột cuối cho `atlantic`.
4. Duyệt lưới, thu mọi `[r, c]` có cả hai dấu.

### Độ phức tạp

- **Thời gian:** O(mn), mỗi lượt tìm kiếm thăm mỗi ô tối đa một lần.
- **Bộ nhớ:** O(mn) cho hai mảng đánh dấu và ngăn xếp.

### Sau bài này bạn nên biết

- **Nhiều nguồn, ít đích → đảo chiều** và tìm kiếm từ đích; quan hệ cạnh cũng đảo theo (xuống dốc thành lên dốc).
- Điều kiện `>=` (không phải `>`): nước chảy được trên mặt phẳng bằng nhau.
- Kết hợp nhiều lượt tìm kiếm rồi lấy **giao/hợp** là kỹ thuật gọn cho các câu hỏi "thỏa cả hai điều kiện".
- DFS đệ quy trên lưới lớn có thể tràn ngăn xếp; dùng ngăn xếp tường minh hoặc BFS.

### Bài nâng cao gợi ý

- [130. Surrounded Regions](#p0130): loang từ biên để tìm vùng không bị bao kín.
- [542. 01 Matrix](#p0542): BFS nhiều nguồn từ mọi ô 0 để tính khoảng cách.
- [994. Rotting Oranges](https://leetcode.com/problems/rotting-oranges/): BFS nhiều nguồn theo thời gian.
- [407. Trapping Rain Water II](#p0407): cũng đi từ biên vào trong, nhưng cần heap để xét mực nước.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](12-ma-tran-khoang-mo-phong.md#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0433"></a>433. Minimum Genetic Mutation

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Breadth-First Search, Bidirectional Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-genetic-mutation/) · [Lời giải 4 ngôn ngữ](../../medium/0433-minimum-genetic-mutation/)

### Bài toán hỏi gì

Một gen là chuỗi 8 ký tự gồm A, C, G, T. Mỗi lần đột biến đổi đúng một ký tự, và mọi gen trung gian cũng như gen đích phải nằm trong một "ngân hàng" cho trước. Tìm số lần đột biến ít nhất để đi từ gen đầu tới gen đích, hoặc −1 nếu không thể.

### Cách nghĩ

- **Nhận diện mô hình:** coi mỗi gen là một đỉnh, nối hai gen khác nhau đúng một ký tự. "Số bước ít nhất" trên một đồ thị **không trọng số** là tín hiệu kinh điển của **BFS**.
- **Không cần dựng đồ thị:** từ một gen, chỉ có 8 vị trí × 3 ký tự thay thế = 24 hàng xóm tiềm năng. Sinh từng hàng xóm rồi tra trong tập hợp băm của ngân hàng là đủ. Cách này rẻ hơn so sánh từng cặp gen trong ngân hàng.
- **Đánh dấu đã thăm:** xóa gen khỏi tập ngay khi đưa vào hàng đợi. Vừa đánh dấu, vừa không cần thêm tập `visited`.
- **Vì sao không dùng DFS?** DFS tìm được một đường đi, nhưng không đảm bảo ngắn nhất nếu không duyệt hết. BFS đi theo từng lớp khoảng cách, lần đầu gặp đích chính là khoảng cách nhỏ nhất.
- Với tập dữ liệu lớn hơn có thể dùng **BFS hai chiều** (thẻ Bidirectional Search), nhưng ở đây ngân hàng nhỏ nên BFS một chiều là đủ.

### Kiến thức cần có trước

- BFS theo từng lớp với hàng đợi.
- Tập hợp băm để tra cứu O(1).
- Bài cùng khuôn mẫu nhưng lớn hơn: [127. Word Ladder](#p0127).

### Ý tưởng và sơ đồ

Ví dụ: đầu `AACCGGTT`, đích `AAACGGTA`, ngân hàng `{AACCGGTA, AACCGCTA, AAACGGTA}`:

```mermaid
flowchart LR
    S["AACCGGTT<br/>lớp 0"] -- "T→A ở vị trí 7" --> A["AACCGGTA<br/>lớp 1"]
    A -- "G→C ở vị trí 5" --> B["AACCGCTA<br/>lớp 2"]
    A -- "C→A ở vị trí 2" --> E(["AAACGGTA<br/>lớp 2: đích"])
```

Vòng lặp BFS theo lớp:

```mermaid
flowchart TD
    I["Hàng đợi = [đầu], steps = 0"] --> L{"Hàng đợi còn phần tử?"}
    L -- "Không" --> F(["Trả về −1"])
    L -- "Có" --> P["steps += 1<br/>xử lý cả lớp hiện tại"]
    P --> G["Sinh 24 biến thể của mỗi gen"]
    G --> Q{"Biến thể trong ngân hàng<br/>chưa thăm?"}
    Q -- "Là đích" --> R(["Trả về steps"])
    Q -- "Có, không phải đích" --> A["Xóa khỏi tập, cho vào hàng đợi"]
    A --> L
    Q -- "Không" --> L
```

### Các bước giải

1. Nếu đầu bằng đích, trả về 0. Nếu đích không có trong ngân hàng, trả về −1.
2. Đưa ngân hàng vào tập `unseen`; hàng đợi chứa gen đầu; `steps = 0`.
3. Mỗi vòng: tăng `steps`, xử lý hết các gen trong lớp hiện tại.
4. Với mỗi gen, thử đổi từng vị trí sang 3 ký tự còn lại; nếu biến thể có trong `unseen`: là đích thì trả `steps`, không thì xóa khỏi `unseen` và đưa vào hàng đợi.
5. Hàng đợi cạn mà chưa gặp đích: trả về −1.

### Độ phức tạp

- **Thời gian:** O(B · L · 4 · L) với B là kích thước ngân hàng, L = 8: mỗi gen được mở rộng một lần, mỗi biến thể tốn O(L) để tạo chuỗi.
- **Bộ nhớ:** O(B · L) cho tập hợp và hàng đợi.

### Sau bài này bạn nên biết

- "Biến đổi từng bước, ít bước nhất" → dựng **đồ thị ngầm** và chạy BFS.
- Sinh hàng xóm bằng cách thay từng ký tự thường rẻ hơn so sánh mọi cặp khi bảng chữ cái nhỏ.
- Bẫy: gen đầu **không** cần nằm trong ngân hàng, còn gen đích thì bắt buộc phải có.

### Bài nâng cao gợi ý

- [127. Word Ladder](#p0127): cùng ý tưởng với bảng chữ cái 26 ký tự và dữ liệu lớn hơn; nên thử BFS hai chiều.
- [752. Open the Lock](https://leetcode.com/problems/open-the-lock/): BFS trên trạng thái 4 chữ số với các trạng thái cấm.
- [126. Word Ladder II](#p0126): không chỉ đếm bước mà phải liệt kê mọi đường ngắn nhất.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [127. Word Ladder](#p0127) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)

---

## <a id="p0463"></a>463. Island Perimeter

**Độ khó:** Dễ · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/island-perimeter/) · [Lời giải 4 ngôn ngữ](../../easy/0463-island-perimeter/)

### Bài toán hỏi gì

Cho một lưới gồm ô nước (0) và ô đất (1), trong đó đất tạo thành đúng một hòn đảo liền nhau theo cạnh. Tính độ dài đường viền của hòn đảo.

### Cách nghĩ

- **Ngây thơ:** duyệt DFS/BFS từ một ô đất, với mỗi ô đếm xem có bao nhiêu cạnh giáp nước hoặc giáp mép lưới. Cách này đúng, nhưng thật ra không cần "đi" theo hòn đảo.
- **Câu hỏi đúng:** chu vi gồm những cạnh nào? Mỗi ô đất có 4 cạnh. Một cạnh **không** thuộc chu vi khi và chỉ khi hai bên của nó đều là đất.
- Vậy chu vi = `4 × (số ô đất) − 2 × (số cặp ô đất kề nhau)`. Mỗi cặp kề nhau "giấu" mất một cạnh của mỗi ô, nên trừ 2.
- Để không đếm một cặp hai lần, chỉ nhìn ô **phía trên** và ô **bên trái** của mỗi ô đất. Chỉ cần một lượt quét, không đệ quy, không mảng đánh dấu.
- Đề bảo đảm đảo không có "hồ" bên trong. Nếu có, công thức vẫn đếm cả các cạnh quanh hồ, vì đó cũng là cạnh giữa đất và nước.

### Kiến thức cần có trước

- Duyệt ma trận hai chiều theo hàng và cột.
- Khái niệm ô kề cạnh (4 hướng) trong lưới, như ở bài [200. Number of Islands](#p0200).

### Ý tưởng và sơ đồ

Quyết định tại mỗi ô:

```mermaid
flowchart TD
    C["Xét ô (r, c)"] --> L{"Là đất?"}
    L -- "Không" --> N["Bỏ qua"]
    L -- "Có" --> P["chu vi += 4"]
    P --> U{"Ô phía trên là đất?"}
    U -- "Có" --> U2["chu vi -= 2"]
    U -- "Không" --> LE{"Ô bên trái là đất?"}
    U2 --> LE
    LE -- "Có" --> L2["chu vi -= 2"]
    LE -- "Không" --> NX["Sang ô tiếp theo"]
    L2 --> NX
```

Ví dụ một hàng đất dài 4 ô `[1, 1, 1, 1]`:

```mermaid
flowchart LR
    A["4 ô đất<br/>4 × 4 = 16"] --> B["3 cặp kề nhau<br/>3 × 2 = 6"]
    B --> C(["Chu vi = 16 − 6 = 10"])
```

Kiểm tra bằng mắt: hình chữ nhật 1 × 4 có chu vi `2 × (1 + 4) = 10`.

### Các bước giải

1. `perimeter = 0`.
2. Duyệt từng ô `(r, c)`. Nếu là đất, cộng 4.
3. Nếu `r > 0` và ô `(r − 1, c)` là đất, trừ 2.
4. Nếu `c > 0` và ô `(r, c − 1)` là đất, trừ 2.
5. Trả về `perimeter`.

### Độ phức tạp

- **Thời gian:** O(R × C), mỗi ô xem đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đếm theo đóng góp:** thay vì mô phỏng, hãy hỏi mỗi phần tử (ô, cạnh) đóng góp bao nhiêu vào kết quả rồi cộng lại.
- Kỹ thuật **chỉ nhìn về một phía** (trên và trái) để đếm mỗi cặp đúng một lần, tránh đếm đôi.
- Khi duyệt hàng xóm trong lưới, luôn kiểm tra biên (`r > 0`, `c > 0`) trước khi truy cập.
- DFS/BFS vẫn hữu ích khi có nhiều đảo hoặc cần biết đảo nào; ở đây đề bảo đảm chỉ có một đảo nên không cần.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): đếm số đảo, lúc này thật sự cần DFS/BFS hoặc union-find.
- [695. Max Area of Island](#p0695): tìm đảo có diện tích lớn nhất, cùng khung duyệt lưới.
- [827. Making A Large Island](https://leetcode.com/problems/making-a-large-island/): được đổi một ô nước thành đất; kết hợp gán nhãn đảo và tính đóng góp.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](12-ma-tran-khoang-mo-phong.md#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0488"></a>488. Zuma Game

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Stack, Breadth-First Search, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/zuma-game/) · [Lời giải 4 ngôn ngữ](../../hard/0488-zuma-game/)

### Bài toán hỏi gì

Có một hàng bi màu (tối đa 16 viên) và một nắm bi trên tay (tối đa 5 viên). Mỗi lượt chèn một viên từ tay vào bất kỳ vị trí nào của hàng; nhóm từ 3 viên cùng màu liền nhau trở lên sẽ biến mất, và việc biến mất có thể gây phản ứng dây chuyền. Tìm số lượt chèn ít nhất để xóa sạch hàng, hoặc -1 nếu không thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi viên trên tay ở mọi vị trí, đệ quy tiếp. Mỗi tầng có tới 17 × 5 nhánh, sâu 5 tầng: hàng tỷ trường hợp, và còn lặp lại cùng một trạng thái nhiều lần.
- **Mô hình hóa:** mỗi tình huống là một **trạng thái** `(hàng bi, các viên trên tay)`. Hỏi "ít lượt nhất" trên đồ thị trạng thái mà mỗi cạnh có giá 1: đó chính là **BFS**. Viên trên tay chỉ là một đa tập, nên **sắp xếp** chuỗi tay để hai cách cầm giống nhau cho cùng một khóa trong tập đã thăm.
- **Câu hỏi mở khóa:** *nước chèn nào thực sự khác nhau và có ích?* Ba luật cắt tỉa:
  1. Hai viên cùng màu trên tay cho cùng kết quả: chỉ thử một.
  2. Chèn viên màu X **ngay sau** một viên X giống hệt chèn **ngay trước** nó: chỉ xét vị trí đầu của một dãy cùng màu.
  3. Chỉ chèn khi viên đó **cùng màu với viên bên phải** (làm dài nhóm), hoặc chèn **vào giữa hai viên cùng màu khác màu nó** (tách cặp).
- Luật "tách cặp" nghe vô lý nhưng bắt buộc. Ví dụ `RRWWRRBBRR` với tay `WB`: phải tách một cặp `RR` để sau đó các mảnh rơi đúng thứ tự, đáp án là 2. Bỏ luật này thì thuật toán trả về -1 sai.
- **Xóa dây chuyền:** dùng ngăn xếp các cặp `(màu, số lượng)`. Khi màu mới khác đỉnh mà đỉnh có ≥ 3 viên, bỏ đỉnh đi (có thể lặp), rồi gộp hoặc đẩy màu mới.

### Kiến thức cần có trước

- BFS tìm đường ngắn nhất trên đồ thị không trọng số (xem [127. Word Ladder](#p0127)).
- Biểu diễn trạng thái bằng chuỗi để đưa vào tập băm.
- Ngăn xếp để xử lý các nhóm liền kề (xem [20. Valid Parentheses](07-ngan-xep.md#p0020)).

### Ý tưởng và sơ đồ

Lời giải 2 lượt cho hàng `WWRRBBWW` với tay `WRBRW`, lượt thứ hai gây phản ứng dây chuyền:

```mermaid
flowchart LR
    A["WWRRBBWW"] -- "chèn R cạnh RR" --> B["WW RRR BBWW"]
    B -- "RRR biến mất" --> C["WWBBWW"]
    C -- "chèn B cạnh BB" --> D["WW BBB WW"]
    D -- "BBB biến mất" --> E["WWWW"]
    E -- "dây chuyền: WWWW biến mất" --> F(["hàng rỗng sau 2 lượt"])
```

Quyết định cho một nước chèn viên `ball` vào vị trí `i`:

```mermaid
flowchart TD
    S["ball ở vị trí i"] --> Q1{"cùng màu viên tay trước đó?"}
    Q1 -- "Có" --> SKIP["Bỏ qua"]
    Q1 -- "Không" --> Q2{"viên bên trái cùng màu ball?"}
    Q2 -- "Có" --> SKIP
    Q2 -- "Không" --> Q3{"viên bên phải cùng màu ball?"}
    Q3 -- "Có" --> TRY["Chèn, xóa dây chuyền,<br/>đưa trạng thái mới vào hàng đợi"]
    Q3 -- "Không" --> Q4{"hai viên kề bên cùng màu<br/>và khác màu ball?"}
    Q4 -- "Có" --> TRY
    Q4 -- "Không" --> SKIP
```

### Các bước giải

1. Sắp xếp chuỗi tay; đưa `(hàng, tay, 0)` vào hàng đợi và tập đã thăm.
2. Lấy một trạng thái ra. Với mỗi vị trí `i` và mỗi viên trên tay qua được ba luật cắt tỉa: tạo hàng mới, xóa dây chuyền, bỏ viên đó khỏi tay.
3. Nếu hàng mới rỗng, trả về `bước + 1`.
4. Nếu `(hàng mới, tay mới)` chưa thăm, đánh dấu và đưa vào hàng đợi với `bước + 1`.
5. Hàng đợi cạn: trả về -1.

### Độ phức tạp

- **Thời gian:** tỉ lệ với số trạng thái đạt được (hàng tối đa 21 viên, tay tối đa 5 viên), mỗi trạng thái mở rộng trong O((|hàng| + 1) · |tay| · |hàng|). Nhờ cắt tỉa, con số thực tế nhỏ.
- **Bộ nhớ:** tỉ lệ với số trạng thái đã thăm.

### Sau bài này bạn nên biết

- Bài "ít bước nhất" với không gian trạng thái nhỏ: **BFS + tập đã thăm** trên biểu diễn chuẩn hóa (ở đây là tay đã sắp xếp).
- Cắt tỉa phải **giữ đúng đáp án**: một luật cắt quá tay (bỏ nước "tách cặp") khiến lời giải sai trên các ca khó. Hãy kiểm tra luật cắt bằng cách so với vét cạn trên dữ liệu nhỏ.
- Ngăn xếp `(giá trị, số lượng)` là công cụ chuẩn cho các bài xóa nhóm liền kề có dây chuyền.

### Bài nâng cao gợi ý

- [1209. Remove All Adjacent Duplicates in String II](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/): ngăn xếp `(ký tự, số lượng)` để xóa nhóm `k` ký tự liền nhau.
- [773. Sliding Puzzle](https://leetcode.com/problems/sliding-puzzle/): BFS trên trạng thái bàn cờ mã hóa thành chuỗi.
- [546. Remove Boxes](10-quy-hoach-dong.md#p0546): bài xóa nhóm cùng màu khó hơn, giải bằng DP trên đoạn có thêm chiều.

### Bài liên quan (cùng tag)

- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, Stack, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Dynamic Programming, Memoization, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Dynamic Programming, Memoization, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Memoization, String)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Dynamic Programming, Memoization)
- [514. Freedom Trail](10-quy-hoach-dong.md#p0514) (Breadth-First Search, Dynamic Programming, String)

---

## <a id="p0542"></a>542. 01 Matrix

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/01-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/0542-01-matrix/)

### Bài toán hỏi gì

Cho một lưới gồm các ô 0 và 1 (có ít nhất một ô 0). Trả về lưới cùng kích thước, trong đó mỗi ô ghi số bước đi lên/xuống/trái/phải ít nhất để đến ô 0 gần nhất.

### Cách nghĩ

- **Ngây thơ:** từ mỗi ô 1 chạy một BFS riêng để tìm ô 0 gần nhất. Mỗi BFS có thể duyệt cả lưới, tổng cộng O((m·n)²), quá chậm với lưới 10^4 ô.
- **Đảo chiều câu hỏi:** thay vì mỗi ô 1 đi **tìm** ô 0, hãy để **mọi ô 0 cùng lan ra một lúc**, như nhiều viên đá ném xuống mặt nước cùng lúc. Gợn sóng nào chạm một ô trước thì gợn đó đến từ ô 0 gần nhất.
- Đó là **BFS nhiều nguồn (multi-source BFS)**: cho tất cả ô 0 vào hàng đợi với khoảng cách 0 rồi chạy một BFS duy nhất. BFS xử lý các ô theo thứ tự khoảng cách tăng dần, nên lần **đầu tiên** một ô được chạm tới, khoảng cách của nó đã là nhỏ nhất và không bao giờ phải sửa.
- Tương đương về mặt lý thuyết: thêm một "siêu nguồn" ảo nối với mọi ô 0, rồi BFS từ siêu nguồn đó.
- Cách khác là DP hai lượt quét (trên-trái rồi dưới-phải), cũng O(m·n); BFS dễ hình dung hơn.

### Kiến thức cần có trước

- BFS trên lưới và lý do BFS cho đường đi ngắn nhất khi mọi cạnh có trọng số 1.
- Duyệt bốn hướng lân cận và kiểm tra biên lưới.
- Đánh dấu ô đã thăm (ở đây dùng `-1` nghĩa là chưa có khoảng cách).

### Ý tưởng và sơ đồ

Lưới `[[0,0,0],[0,1,0],[1,1,1]]`. Các ô 0 là nguồn ở "lớp 0"; sóng lan ra theo từng lớp:

```mermaid
flowchart LR
    L0["Lớp 0<br/>năm ô 0"] --> L1["Lớp 1<br/>(1,1), (2,0), (2,2)<br/>đều kề một ô 0"]
    L1 --> L2["Lớp 2<br/>(2,1)<br/>chỉ kề các ô lớp 1"]
    L2 --> R(["Kết quả<br/>0 0 0 / 0 1 0 / 1 2 1"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    I["Mọi ô 0 vào hàng đợi, dist = 0<br/>ô 1: dist = -1"] --> Q{"Hàng đợi rỗng?"}
    Q -- "Không" --> P["Lấy ô (r, c)"]
    P --> N["Với mỗi ô kề trong lưới"]
    N --> V{"dist = -1?"}
    V -- "Có" --> S["dist = dist(r, c) + 1<br/>đưa vào hàng đợi"]
    V -- "Không" --> N
    S --> Q
    Q -- "Có" --> R(["Trả về dist"])
```

### Các bước giải

1. Tạo `dist`: ô 0 nhận 0 và vào hàng đợi; ô 1 nhận `-1`.
2. Lấy từng ô ra khỏi hàng đợi; với mỗi ô kề nằm trong lưới và có `dist = -1`, gán `dist = dist hiện tại + 1` rồi đưa vào hàng đợi.
3. Khi hàng đợi rỗng, trả về `dist`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô vào hàng đợi và được mở rộng đúng một lần.
- **Bộ nhớ:** O(m·n) cho lưới kết quả và hàng đợi.

### Sau bài này bạn nên biết

- "Khoảng cách đến nguồn gần nhất trong nhiều nguồn" → **BFS nhiều nguồn**, khởi tạo hàng đợi bằng tất cả nguồn.
- Đảo chiều câu hỏi (từ đích lan ra thay vì từ từng điểm đi tìm) thường biến O(N²) thành O(N).
- Trong BFS với cạnh trọng số 1, lần chạm đầu tiên là khoảng cách cuối cùng: đánh dấu ngay khi **đưa vào** hàng đợi, không đợi lúc lấy ra.
- Dùng chính mảng kết quả để đánh dấu đã thăm, đỡ tốn một mảng riêng.

### Bài nâng cao gợi ý

- [994. Rotting Oranges](https://leetcode.com/problems/rotting-oranges/): BFS nhiều nguồn, đếm số lớp cần để lan hết lưới.
- [1162. As Far from Land as Possible](https://leetcode.com/problems/as-far-from-land-as-possible/): cùng kỹ thuật, nhưng tìm ô xa đất liền nhất.
- [934. Shortest Bridge](https://leetcode.com/problems/shortest-bridge/): tìm một hòn đảo bằng DFS rồi BFS nhiều nguồn từ cả hòn đảo đó.
- [200. Number of Islands](#p0200): luyện duyệt lưới bốn hướng ở dạng cơ bản.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [174. Dungeon Game](10-quy-hoach-dong.md#p0174) (Array, Dynamic Programming, Matrix)

---

## <a id="p0547"></a>547. Number of Provinces

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-provinces/) · [Lời giải 4 ngôn ngữ](../../medium/0547-number-of-provinces/)

### Bài toán hỏi gì

Có `n` thành phố, cho bằng một ma trận kề đối xứng (ô `[i][j] = 1` nghĩa là hai thành phố nối trực tiếp). Các thành phố nối với nhau trực tiếp hoặc qua thành phố khác tạo thành một tỉnh. Đếm số tỉnh, tức số **thành phần liên thông** của đồ thị.

### Cách nghĩ

- Bài này không cần "mẹo": chỉ cần **nhận ra** nó là bài đếm thành phần liên thông, được ngụy trang bằng ngôn ngữ thành phố và tỉnh. Nhận dạng đúng mô hình là kỹ năng chính.
- Có hai công cụ chuẩn:
  - **DFS/BFS:** với mỗi thành phố chưa thăm, mở một lượt tìm kiếm và đánh dấu cả vùng; số lượt bắt đầu chính là số tỉnh.
  - **Union-Find (tập hợp rời nhau):** ban đầu mỗi thành phố là một nhóm, có `n` nhóm. Mỗi cạnh `(i, j)` gộp nhóm của `i` và `j`; lần gộp nào thực sự nối hai nhóm khác nhau thì số nhóm giảm 1. Cạnh nằm trong cùng nhóm không đổi gì.
- Lời giải dùng Union-Find vì nó tách biệt gọn "đọc cạnh" và "theo dõi nhóm", và là nền cho các bài cạnh đến dần (online).
- Ma trận đối xứng và đường chéo luôn bằng 1, nên chỉ đọc nửa trên (`j > i`).

### Kiến thức cần có trước

- Đồ thị, ma trận kề, thành phần liên thông.
- DFS/BFS trên đồ thị ([200. Number of Islands](#p0200) cho dạng lưới).
- Union-Find với `find` có nén đường đi (path compression / path halving).

### Ý tưởng và sơ đồ

Ma trận `[[1,1,0],[1,1,0],[0,0,1]]`: chỉ có một cạnh `0–1`, thành phố 2 đứng riêng.

```mermaid
flowchart LR
    S["3 nhóm<br/>{0} {1} {2}"] -- "cạnh 0–1: gộp" --> A["2 nhóm<br/>{0,1} {2}"]
    A -- "hết cạnh" --> R(["Đáp án: 2"])
```

Xử lý mỗi cạnh trong Union-Find:

```mermaid
flowchart TD
    E["Cạnh (i, j) với j > i"] --> F["a = find(i), b = find(j)"]
    F --> Q{"a ≠ b?"}
    Q -- "Có: hai nhóm khác nhau" --> U["parent[a] = b<br/>số tỉnh giảm 1"]
    Q -- "Không: đã cùng nhóm" --> K["Bỏ qua"]
```

`find` đi theo con trỏ `parent` lên gốc; path halving cho mỗi nút trỏ thẳng lên ông của nó trên đường đi, giúp cây luôn nông.

### Các bước giải

1. `parent[i] = i` cho mọi thành phố; `provinces = n`.
2. Với mỗi cặp `i < j` có `isConnected[i][j] = 1`: tìm gốc hai bên; nếu khác nhau thì nối và giảm `provinces`.
3. Trả về `provinces`.

### Độ phức tạp

- **Thời gian:** O(n² · α(n)), đọc nửa ma trận, mỗi `find` gần như hằng số.
- **Bộ nhớ:** O(n) cho mảng `parent`.

### Sau bài này bạn nên biết

- "Nhóm", "vùng", "liên minh", "tỉnh"... thường là cách nói khác của **thành phần liên thông**.
- Mẹo đếm của Union-Find: bắt đầu từ `n` và trừ 1 mỗi lần gộp thành công.
- Ma trận kề có O(n²) ô nên đọc nó đã tốn O(n²); không có cách nào nhanh hơn với dạng đầu vào này.
- DFS đệ quy trên đồ thị lớn có thể tràn ngăn xếp; Union-Find không gặp vấn đề đó.

### Bài nâng cao gợi ý

- [684. Redundant Connection](#p0684): Union-Find phát hiện cạnh đầu tiên tạo chu trình.
- [721. Accounts Merge](https://leetcode.com/problems/accounts-merge/): gộp tài khoản qua email chung, Union-Find trên chuỗi.
- [1319. Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/): đếm thành phần rồi suy ra số dây cần nối lại.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): Union-Find (hoặc bảng băm) để gom các số liên tiếp.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [130. Surrounded Regions](#p0130) (Breadth-First Search, Depth-First Search, Union-Find)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [200. Number of Islands](#p0200) (Breadth-First Search, Depth-First Search, Union-Find)

---

## <a id="p0675"></a>675. Cut Off Trees for Golf Event

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/cut-off-trees-for-golf-event/) · [Lời giải 4 ngôn ngữ](../../hard/0675-cut-off-trees-for-golf-event/)

### Bài toán hỏi gì

Một khu rừng dạng lưới: ô `0` không đi được, ô `1` là đất trống, ô lớn hơn 1 là cây với chiều cao tương ứng. Xuất phát ở góc trên trái, đi theo 4 hướng, phải chặt các cây theo thứ tự chiều cao **tăng dần**. Hỏi tổng số bước đi ít nhất, hoặc `-1` nếu có cây không tới được.

### Cách nghĩ

- **Cảm giác ban đầu:** bài nghe giống "đi qua nhiều điểm với chi phí nhỏ nhất", một bài toán tổ hợp khó. Nhưng hãy đọc lại: **thứ tự chặt đã bị ép buộc** (cây thấp trước, cây cao sau). Không còn gì để chọn về thứ tự cả.
- Vậy hành trình tách thành các chặng: góc xuất phát → cây thấp nhất → cây thấp thứ hai → ... Tổng bước ít nhất bằng **tổng đường đi ngắn nhất của từng chặng**.
- Các chặng có độc lập với nhau không? Có: chặt cây chỉ biến ô cây thành ô `1`, mà ô cây vốn đã đi qua được. Lưới "đi được hay không" **không đổi** suốt hành trình, nên đường ngắn nhất của chặng này không bị chặng trước ảnh hưởng.
- Đường đi ngắn nhất trên lưới không trọng số là việc của **BFS**. Một chặng mà BFS không tới đích thì cả bài vô nghiệm.
- Nhãn "Heap" trong đề chỉ là một cách lấy cây theo thứ tự chiều cao; sắp xếp một lần là đủ.

### Kiến thức cần có trước

- BFS trên lưới để tìm số bước ít nhất ([200. Number of Islands](#p0200) cho cách duyệt lưới, [542. 01 Matrix](#p0542) cho BFS khoảng cách).
- Sắp xếp các bộ `(chiều cao, hàng, cột)`.
- Nhận ra khi nào bài toán "nhiều điểm" thật ra chỉ là chuỗi bài "hai điểm".

### Ý tưởng và sơ đồ

Với lưới `[[1,2,3],[0,0,4],[7,6,5]]`, thứ tự cây là 2, 3, 4, 5, 6, 7:

```mermaid
flowchart LR
    S["(0,0) xuất phát"] -- "1 bước" --> T2["cây 2 tại (0,1)"]
    T2 -- "1" --> T3["cây 3 tại (0,2)"]
    T3 -- "1" --> T4["cây 4 tại (1,2)"]
    T4 -- "1" --> T5["cây 5 tại (2,2)"]
    T5 -- "1" --> T6["cây 6 tại (2,1)"]
    T6 -- "1" --> T7["cây 7 tại (2,0)"]
    T7 --> R(["Tổng 6 bước"])
```

Khung tổng quát của lời giải:

```mermaid
flowchart TD
    A["Gom các ô có chiều cao > 1<br/>sắp xếp tăng dần"] --> B["Vị trí hiện tại = (0,0)"]
    B --> C["Lấy cây kế tiếp"]
    C --> D["BFS từ vị trí hiện tại tới cây<br/>tránh ô 0"]
    D --> Q{"Tới được?"}
    Q -- "Không" --> F(["Trả về -1"])
    Q -- "Có, d bước" --> G["total += d<br/>vị trí hiện tại = cây đó"]
    G --> H{"Còn cây?"}
    H -- "Còn" --> C
    H -- "Hết" --> OK(["Trả về total"])
```

### Các bước giải

1. Gom mọi ô có giá trị lớn hơn 1 thành bộ `(chiều cao, hàng, cột)` và sắp xếp.
2. Đặt vị trí hiện tại là `(0, 0)`, `total = 0`.
3. Với mỗi cây theo thứ tự: chạy BFS từ vị trí hiện tại tới cây, không đi vào ô `0`. Nếu trùng vị trí thì khoảng cách là 0.
4. Nếu BFS thất bại, trả về `-1`; ngược lại cộng khoảng cách và chuyển vị trí hiện tại sang cây đó.
5. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(T · R · C) với T cây trên lưới R × C: mỗi cây một lần BFS. Với lưới 50 × 50 là vài triệu thao tác.
- **Bộ nhớ:** O(R · C) cho hàng đợi và mảng đánh dấu của BFS.

### Sau bài này bạn nên biết

- Trước khi nghĩ tới tổ hợp, hãy kiểm tra xem **thứ tự có bị ép buộc không**. Nếu có, bài toán nhiều điểm tách thành nhiều bài hai điểm độc lập.
- Kiểm tra tính độc lập giữa các chặng: nếu hành động ở chặng trước làm thay đổi bản đồ theo cách ảnh hưởng chặng sau, cách tách này sai.
- BFS trên lưới: đánh dấu đã thăm **khi đưa vào hàng đợi**, không phải khi lấy ra, để tránh thêm trùng.
- Đừng quên trường hợp ô xuất phát đã là cây thấp nhất (khoảng cách 0) và lưới không có cây nào (đáp án 0).

### Bài nâng cao gợi ý

- [542. 01 Matrix](#p0542): BFS nhiều nguồn trên lưới, nền tảng về khoảng cách trên ô vuông.
- [1293. Shortest Path in a Grid with Obstacles Elimination](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/): BFS với trạng thái mở rộng (vị trí, số lần phá chướng ngại).
- [864. Shortest Path to Get All Keys](https://leetcode.com/problems/shortest-path-to-get-all-keys/): phải thu nhiều đích nhưng thứ tự **không** bị ép, nên cần BFS trên (vị trí, tập chìa khóa).
- [127. Word Ladder](#p0127): BFS tìm đường ngắn nhất trên đồ thị ẩn.

### Bài liên quan (cùng tag)

- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)

---

## <a id="p0684"></a>684. Redundant Connection

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/redundant-connection/) · [Lời giải 4 ngôn ngữ](../../medium/0684-redundant-connection/)

### Bài toán hỏi gì

Một cây có `n` đỉnh đánh số `1..n` bị thêm vào **một** cạnh thừa, nên đồ thị vô hướng (cho dưới dạng danh sách cạnh) có đúng một chu trình. Tìm một cạnh mà khi bỏ đi đồ thị trở lại thành cây; nếu có nhiều đáp án, chọn cạnh xuất hiện **sau cùng** trong danh sách.

### Cách nghĩ

- **Ngây thơ:** thử bỏ từng cạnh từ cuối danh sách lên, mỗi lần kiểm tra phần còn lại có liên thông và không chu trình (DFS O(n)). Tổng O(n²).
- **Đổi góc nhìn:** thêm các cạnh **lần lượt theo thứ tự** vào một đồ thị rỗng. Một cạnh `(u, v)` tạo chu trình đúng khi `u` và `v` **đã liên thông** trước khi thêm nó.
- Câu hỏi "hai đỉnh đã cùng thành phần liên thông chưa?" trong khi các thành phần chỉ có gộp lại, chính là sở trường của **Union-Find (DSU)**: gần như O(1) mỗi thao tác.
- Vì sao cạnh **đầu tiên** đóng chu trình lại là cạnh xuất hiện **sau cùng** trong số các cạnh của chu trình? Đồ thị chỉ có một chu trình. Khi thêm các cạnh theo thứ tự, chu trình chỉ khép lại lúc cạnh cuối cùng của nó được thêm. Mọi cạnh chu trình khác đứng trước, và bỏ cạnh này thì phần còn lại (n - 1 cạnh, không chu trình) là một cây. Đó đúng là đáp án đề yêu cầu.

### Kiến thức cần có trước

- Cây có `n` đỉnh thì có `n - 1` cạnh, liên thông và không chu trình.
- Union-Find: `find` với nén đường (hoặc chia đôi đường), `union` gộp hai gốc.
- Bài đếm thành phần liên thông ([547. Number of Provinces](#p0547)) để làm quen DSU.

### Ý tưởng và sơ đồ

Với cạnh `[[1,2], [2,3], [3,4], [1,4], [1,5]]`:

```mermaid
flowchart LR
    A["[1,2]: khác gốc<br/>gộp {1,2}"] --> B["[2,3]: khác gốc<br/>gộp {1,2,3}"]
    B --> C["[3,4]: khác gốc<br/>gộp {1,2,3,4}"]
    C --> D["[1,4]: cùng gốc!<br/>đóng chu trình"]
    D --> R(["Trả về [1, 4]"])
```

Đồ thị tương ứng, cạnh thừa là cạnh nối 1 và 4:

```mermaid
flowchart LR
    N1(("1")) --- N2(("2"))
    N2 --- N3(("3"))
    N3 --- N4(("4"))
    N1 -. "cạnh thừa" .- N4
    N1 --- N5(("5"))
```

### Các bước giải

1. Khởi tạo `parent[x] = x` cho `x` từ 0 tới n.
2. Duyệt các cạnh `(u, v)` theo thứ tự; tìm gốc `ru = find(u)`, `rv = find(v)`.
3. Nếu `ru == rv`, trả về `[u, v]`.
4. Ngược lại gộp: `parent[ru] = rv`.

### Độ phức tạp

- **Thời gian:** O(n · α(n)), gần như tuyến tính (α là hàm Ackermann ngược). Chỉ dùng nén đường cũng đủ nhanh trong thực tế.
- **Bộ nhớ:** O(n) cho mảng `parent`.

### Sau bài này bạn nên biết

- **Phát hiện chu trình trong đồ thị vô hướng** khi thêm cạnh dần: cạnh nối hai đỉnh đã cùng thành phần là cạnh tạo chu trình. Đây cũng là cốt lõi của thuật toán Kruskal.
- Thứ tự duyệt có thể tự động thỏa yêu cầu "chọn đáp án xuất hiện sau cùng"; hãy lập luận xem vì sao.
- Union-Find chỉ hợp với đồ thị **vô hướng** và thao tác **gộp**; với đồ thị có hướng (bài 685) cần xét thêm bậc vào.
- Đỉnh đánh số từ 1, nên mảng `parent` cần kích thước `n + 1`.

### Bài nâng cao gợi ý

- [685. Redundant Connection II](#p0685): phiên bản đồ thị có hướng, phải xử lý đỉnh có hai cha.
- [547. Number of Provinces](#p0547): đếm thành phần liên thông bằng DSU hoặc DFS.
- [721. Accounts Merge](https://leetcode.com/problems/accounts-merge/): gộp tài khoản theo email chung, ứng dụng DSU trên chuỗi.
- [1584. Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/): cây khung nhỏ nhất bằng Kruskal, dùng đúng phép kiểm tra chu trình này.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [130. Surrounded Regions](#p0130) (Breadth-First Search, Depth-First Search, Union-Find)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [200. Number of Islands](#p0200) (Breadth-First Search, Depth-First Search, Union-Find)

---

## <a id="p0685"></a>685. Redundant Connection II

**Độ khó:** Khó · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/redundant-connection-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0685-redundant-connection-ii/)

### Bài toán hỏi gì

Một cây có gốc (mỗi nút trừ gốc có đúng một cha, mọi cạnh hướng từ cha xuống con) bị thêm vào **một cạnh có hướng** thừa. Hãy tìm một cạnh mà khi bỏ đi, đồ thị trở lại thành cây có gốc; nếu có nhiều cạnh như vậy thì chọn cạnh xuất hiện **sau cùng** trong danh sách.

### Cách nghĩ

- **Ngây thơ:** thử bỏ từng cạnh (từ cuối lên), mỗi lần kiểm tra phần còn lại có phải cây có gốc không. Mỗi lần kiểm tra O(n), tổng O(n²). Chạy được với n ≤ 1000, nhưng không cho ta hiểu cấu trúc bài.
- **Câu hỏi then chốt:** cạnh thừa phá cây theo những cách nào? Thêm cạnh `u → v` vào cây chỉ có thể gây ra hai "triệu chứng":
  1. **Một nút có hai cha** (nếu `v` không phải gốc ban đầu).
  2. **Một chu trình có hướng** (nếu `v` là tổ tiên của `u`, kể cả khi `v` là gốc).
  Có thể xảy ra cả hai cùng lúc.
- Từ đó chia ba trường hợp:
  - **Chỉ có chu trình, không nút nào hai cha:** cạnh thừa trỏ vào gốc. Bỏ bất kỳ cạnh nào trên chu trình đều được, đề bảo chọn cạnh cuối, chính là cạnh **khép chu trình** khi ta thêm lần lượt vào union-find.
  - **Có nút hai cha, không chu trình:** một trong hai cạnh vào nút đó là thừa, cả hai đều bỏ được, chọn cạnh **sau**.
  - **Có cả hai:** chỉ một trong hai cạnh vào nút đó nằm trên chu trình, phải bỏ đúng cạnh ấy.
- Mẹo gộp ba trường hợp: tạm **bỏ cạnh sau** (`second`) rồi chạy union-find. Nếu vẫn còn chu trình thì bỏ `second` là sai, đáp án là cạnh trước (`first`); nếu không có `first` thì đáp án là cạnh khép chu trình. Nếu không còn chu trình thì `second` chính là đáp án.
- Vì sao union-find (vốn làm việc với đồ thị **vô hướng**) đủ dùng ở đây? Khi đã bỏ `second`, mỗi nút có tối đa một cạnh đi vào. Một vòng k nút, k cạnh mà mỗi nút nhận tối đa một cạnh thì mỗi nút nhận **đúng** một cạnh của vòng, nên vòng đó chắc chắn là chu trình có hướng. Vậy chỉ cần hỏi "hai đầu cạnh đã cùng tập chưa".

### Kiến thức cần có trước

- Cây có gốc: mỗi nút một cha, không chu trình, n nút thì n - 1 cạnh.
- Union-find (disjoint set) với nén đường đi.
- Bài nền: [684. Redundant Connection](#p0684), bản vô hướng của bài này.

### Ý tưởng và sơ đồ

Quyết định cuối cùng chỉ dựa vào hai thông tin: có nút hai cha không, và sau khi tạm bỏ `second` thì còn chu trình không.

```mermaid
flowchart TD
    S["Quét cạnh, ghi cha của từng nút"] --> Q1{"Có nút hai cha?"}
    Q1 -- "Có" --> C["first = cạnh cũ, second = cạnh mới"]
    Q1 -- "Không" --> U["Union-find trên mọi cạnh"]
    C --> U2["Union-find, bỏ qua second"]
    U --> R1(["Trả về cạnh khép chu trình"])
    U2 --> Q2{"Gặp chu trình?"}
    Q2 -- "Có" --> R2(["Trả về first"])
    Q2 -- "Không" --> R3(["Trả về second"])
```

Ví dụ `[[2,1],[3,1],[4,2],[1,4]]`: nút 1 có hai cha (2 và 3), `first = [2,1]`, `second = [3,1]`. Bỏ `second`, các cạnh còn lại `2→1, 4→2, 1→4` tạo vòng, nên `first` mới là cạnh nằm trên vòng.

```mermaid
flowchart LR
    N3["3"] -. "second (tạm bỏ)" .-> N1["1"]
    N2["2"] -- "first" --> N1
    N1 --> N4["4"]
    N4 --> N2
```

Bỏ `[2,1]` thì còn `3 → 1 → 4 → 2`, một cây có gốc 3. Nếu bỏ `[3,1]` thì vòng `1 → 4 → 2 → 1` vẫn còn.

### Các bước giải

1. Duyệt cạnh, lưu `parent[v]`. Gặp `v` đã có cha thì đặt `first = [parent[v], v]`, `second = [u, v]`.
2. Khởi tạo union-find cho n nút.
3. Duyệt lại các cạnh, bỏ qua `second`. Với cạnh `u → v`: nếu `find(u) == find(v)` thì trả về `first` (nếu có) hoặc chính cạnh này; ngược lại gộp hai tập.
4. Không gặp chu trình thì trả về `second`.

### Độ phức tạp

- **Thời gian:** O(n · α(n)), gần như tuyến tính: hai lượt quét, mỗi thao tác union-find gần O(1).
- **Bộ nhớ:** O(n) cho mảng cha và mảng union-find.

### Sau bài này bạn nên biết

- Trước khi viết thuật toán, hãy **liệt kê các cách cấu trúc bị phá** (ở đây: hai cha, chu trình). Mỗi triệu chứng gợi ra một ứng viên.
- Kỹ thuật **"tạm bỏ một ứng viên rồi kiểm tra"** giúp phân biệt hai ứng viên chỉ với một lượt union-find.
- Union-find là công cụ chuẩn để phát hiện cạnh khép chu trình khi thêm cạnh lần lượt.
- Cạm bẫy: quên trường hợp cạnh thừa trỏ vào gốc (không có nút hai cha) hoặc trường hợp hai triệu chứng xảy ra cùng lúc.

### Bài nâng cao gợi ý

- [684. Redundant Connection](#p0684): bản vô hướng, chỉ cần union-find tìm cạnh khép chu trình.
- [547. Number of Provinces](#p0547): luyện union-find cơ bản, đếm số thành phần liên thông.
- [207. Course Schedule](#p0207): phát hiện chu trình trong đồ thị có hướng bằng sắp xếp tô-pô.
- [802. Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/): tìm các nút không dẫn tới chu trình trong đồ thị có hướng.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [130. Surrounded Regions](#p0130) (Breadth-First Search, Depth-First Search, Union-Find)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [200. Number of Islands](#p0200) (Breadth-First Search, Depth-First Search, Union-Find)

---

## <a id="p0690"></a>690. Employee Importance

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Tree, Depth-First Search, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/employee-importance/) · [Lời giải 4 ngôn ngữ](../../medium/0690-employee-importance/)

### Bài toán hỏi gì

Mỗi nhân viên có mã số, một điểm "tầm quan trọng" và danh sách mã số của các cấp dưới trực tiếp. Cho một mã số, hãy tính tổng điểm của nhân viên đó cộng với mọi người nằm dưới họ trong chuỗi báo cáo, ở bất kỳ độ sâu nào.

### Cách nghĩ

- **Nhận diện cấu trúc:** mỗi người có tối đa một quản lý trực tiếp, nên quan hệ báo cáo tạo thành một **cây** (hay một rừng). Câu hỏi "tổng của người này và mọi cấp dưới" chính là **tổng trên cây con** gốc tại mã số đã cho.
- **Chỗ vướng thật sự:** dữ liệu đến dưới dạng một danh sách phẳng, còn danh sách cấp dưới chỉ chứa mã số chứ không phải con trỏ. Nếu mỗi lần gặp một mã số lại quét cả danh sách để tìm nhân viên, tổng chi phí thành O(n²).
- **Câu hỏi mở khóa:** *làm sao đi từ mã số tới đối tượng trong O(1)?* Dựng trước một **bảng băm** `mã số → nhân viên`. Sau đó bài toán chỉ còn là một lần duyệt cây chuẩn.
- **DFS hay BFS?** Thứ tự không ảnh hưởng tới tổng, nên cách nào cũng được. Ở đây dùng DFS với ngăn xếp tường minh để khỏi lo giới hạn đệ quy khi chuỗi báo cáo rất sâu.
- Vì là cây, mỗi người được thăm đúng một lần, không cần tập `visited`. Nếu đề cho phép một người có nhiều quản lý (đồ thị có hướng không chu trình), ta phải thêm `visited` để không cộng trùng.

### Kiến thức cần có trước

- Duyệt cây bằng DFS hoặc BFS, ví dụ [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) hay [102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102).
- Bảng băm để tra nhanh theo khóa, như [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Dùng ngăn xếp tường minh thay cho đệ quy, như trong [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094).

### Ý tưởng và sơ đồ

Lấy ví dụ: nhân viên 1 (điểm 5) quản lý 2 và 3; nhân viên 2 (điểm 3) quản lý 4; nhân viên 3 (điểm 3); nhân viên 4 (điểm 1). Hỏi tổng cho mã số 1:

```mermaid
flowchart TD
    E1["1: điểm 5"] --> E2["2: điểm 3"]
    E1 --> E3["3: điểm 3"]
    E2 --> E4["4: điểm 1"]
```

Vết chạy của DFS với ngăn xếp (bảng băm đã dựng sẵn):

```mermaid
flowchart LR
    S0["stack = [1]<br/>total = 0"] --> S1["lấy 1: total = 5<br/>đẩy 2, 3 → stack = [2, 3]"]
    S1 --> S2["lấy 3: total = 8<br/>stack = [2]"]
    S2 --> S3["lấy 2: total = 11<br/>đẩy 4 → stack = [4]"]
    S3 --> S4["lấy 4: total = 12<br/>stack = []"]
    S4 --> R(["trả về 12"])
```

Nếu hỏi mã số 2 thì chỉ duyệt cây con {2, 4}, ra 4. Điểm có thể âm, nên không được "cắt tỉa" nhánh nào: phải cộng đủ cả cây con.

### Các bước giải

1. Dựng `byId`: bảng băm từ `id` tới đối tượng nhân viên.
2. Đặt `total = 0` và ngăn xếp chứa mã số ban đầu.
3. Lặp khi ngăn xếp chưa rỗng: lấy một mã số, cộng `importance` của nhân viên đó vào `total`, đẩy mọi cấp dưới của họ vào ngăn xếp.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n): dựng bảng băm O(n), mỗi nhân viên được thăm nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho bảng băm và ngăn xếp.

### Sau bài này bạn nên biết

- Khi đề cho **danh sách phẳng + tham chiếu bằng mã số**, bước đầu tiên gần như luôn là dựng bảng băm `id → đối tượng` (hoặc danh sách kề).
- "Tổng/đếm/max trên mọi cấp dưới" là **gộp trên cây con**: một lần DFS hoặc BFS là đủ.
- Cây thì không cần `visited`; đồ thị tổng quát thì cần, nếu không sẽ cộng trùng hoặc lặp vô hạn.
- Ưu tiên ngăn xếp tường minh khi độ sâu có thể lớn, để tránh tràn ngăn xếp đệ quy.

### Bài nâng cao gợi ý

- [1376. Time Needed to Inform All Employees](https://leetcode.com/problems/time-needed-to-inform-all-employees/): cùng cây quản lý, nhưng tìm đường đi dài nhất từ gốc thay vì tổng.
- [559. Maximum Depth of N-ary Tree](13-cay-nhi-phan.md#p0559): duyệt cây nhiều con, cùng khuôn DFS/BFS.
- [133. Clone Graph](#p0133): Clone Graph, duyệt đồ thị cần `visited`, đối lập với trường hợp cây ở đây.
- [207. Course Schedule](#p0207): khi quan hệ phụ thuộc là đồ thị có hướng tổng quát, cần thêm phát hiện chu trình.

### Bài liên quan (cùng tag)

- [653. Two Sum IV - Input is a BST](13-cay-nhi-phan.md#p0653) (Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Breadth-First Search, Depth-First Search, Tree)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105) (Array, Hash Table, Tree)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](13-cay-nhi-phan.md#p0106) (Array, Hash Table, Tree)

---

## <a id="p0695"></a>695. Max Area of Island

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/max-area-of-island/) · [Lời giải 4 ngôn ngữ](../../medium/0695-max-area-of-island/)

### Bài toán hỏi gì

Cho một lưới gồm 0 (nước) và 1 (đất). Một hòn đảo là nhóm ô đất nối với nhau theo bốn hướng trên, dưới, trái, phải. Trả về diện tích (số ô) của hòn đảo lớn nhất, hoặc 0 nếu không có đất.

### Cách nghĩ

- Đây là bài **đếm thành phần liên thông** trên lưới, chỉ khác là thay vì đếm số đảo, ta đo **kích thước** từng đảo.
- **Mô hình hóa:** mỗi ô đất là một đỉnh, hai ô đất kề nhau có cạnh. Một hòn đảo là một thành phần liên thông.
- **Cách làm:** quét lưới; mỗi khi gặp ô đất chưa thăm, ta đã tìm được một đảo mới. "Loang" (flood fill) từ ô đó bằng DFS hoặc BFS để thăm toàn bộ đảo, vừa loang vừa đếm.
- **Đánh dấu đã thăm:** cách tiết kiệm nhất là "nhấn chìm" ô (đặt về 0) ngay khi đưa vào ngăn xếp. Đánh dấu **lúc đẩy vào** chứ không phải lúc lấy ra, để một ô không bị đẩy hai lần qua hai hàng xóm khác nhau.
- **Đệ quy hay ngăn xếp?** Đảo có thể rộng 2500 ô; DFS đệ quy có thể sâu tới mức đó, dễ tràn ngăn xếp trong Python. Dùng ngăn xếp tường minh là an toàn.
- Union-find cũng giải được (gộp ô kề nhau, theo dõi kích thước tập), nhưng flood fill đơn giản hơn khi lưới không thay đổi.

### Kiến thức cần có trước

- Duyệt lưới bốn hướng và kiểm tra biên.
- DFS/BFS bằng ngăn xếp hoặc hàng đợi.
- Bài nền: [200. Number of Islands](#p0200) (đếm số đảo).

### Ý tưởng và sơ đồ

Lưới nhỏ:

```mermaid
flowchart LR
    subgraph G["Lưới 3 x 3"]
        A["(0,0) = 1"] --- B["(0,1) = 1"]
        A --- C["(1,0) = 1"]
        D["(2,2) = 1"]
    end
    G --> R["Đảo 1: 3 ô<br/>Đảo 2: 1 ô"]
    R --> ANS(["Kết quả: 3"])
```

Quy trình loang một đảo:

```mermaid
flowchart TD
    S["Gặp ô (r, c) = 1"] --> M["Đặt ô = 0, đẩy vào ngăn xếp<br/>area = 0"]
    M --> Q{"Ngăn xếp rỗng?"}
    Q -- "Không" --> P["Lấy ô ra, area += 1"]
    P --> N["Với 4 hàng xóm là đất:<br/>đặt = 0 rồi đẩy vào"]
    N --> Q
    Q -- "Có" --> U(["best = max(best, area)"])
```

### Các bước giải

1. `best = 0`. Duyệt mọi ô `(r, c)`.
2. Nếu ô là 1: đặt về 0, đẩy vào ngăn xếp, `area = 0`.
3. Khi ngăn xếp còn phần tử: lấy ra, tăng `area`; với mỗi hàng xóm trong lưới và là 1, đặt về 0 rồi đẩy vào.
4. Cập nhật `best = max(best, area)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(R · C): mỗi ô được đẩy vào ngăn xếp tối đa một lần, mỗi lần xét 4 hàng xóm.
- **Bộ nhớ:** O(R · C) cho ngăn xếp trong trường hợp xấu nhất (cả lưới là đất).

### Sau bài này bạn nên biết

- Bài "vùng", "đảo", "khu vực" trên lưới gần như luôn là **thành phần liên thông + flood fill**.
- Đánh dấu đã thăm **ngay khi đẩy vào**, không phải khi lấy ra.
- Sửa trực tiếp lưới đầu vào tiết kiệm bộ nhớ nhưng làm mất dữ liệu; nếu cần giữ nguyên, dùng mảng `visited` riêng.
- Với lưới lớn, ưu tiên ngăn xếp tường minh thay vì đệ quy.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): đếm số đảo, cùng khung flood fill.
- [463. Island Perimeter](#p0463): đo chu vi thay vì diện tích, chỉ cần đếm cạnh giáp nước.
- [827. Making A Large Island](https://leetcode.com/problems/making-a-large-island/): được đổi một ô nước thành đất; gán nhãn và kích thước cho từng đảo rồi thử ghép.
- [934. Shortest Bridge](https://leetcode.com/problems/shortest-bridge/): loang một đảo rồi BFS nhiều nguồn sang đảo còn lại.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
