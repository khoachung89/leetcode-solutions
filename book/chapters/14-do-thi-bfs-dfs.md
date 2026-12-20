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
- [433. Minimum Genetic Mutation](https://leetcode.com/problems/minimum-genetic-mutation/): cùng mô hình biến đổi từng ký tự với bảng chữ cái 4 ký tự.
- [752. Open the Lock](https://leetcode.com/problems/open-the-lock/): BFS trên không gian trạng thái được sinh ngầm, có các trạng thái bị cấm.

### Bài liên quan (cùng tag)

- [127. Word Ladder](#p0127) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Hash Table, String)
- [301. Remove Invalid Parentheses](09-quay-lui.md#p0301) (Backtracking, Breadth-First Search, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)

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
- [433. Minimum Genetic Mutation](https://leetcode.com/problems/minimum-genetic-mutation/): cùng bài với bảng chữ cái gồm 4 ký tự.
- [752. Open the Lock](https://leetcode.com/problems/open-the-lock/): BFS (có thể hai chiều) trên các trạng thái khóa số, có trạng thái cấm.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)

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
- [417. Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/): loang ngược từ hai biên khác nhau rồi lấy giao.

### Bài liên quan (cùng tag)

- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)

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
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search)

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

- [695. Max Area of Island](https://leetcode.com/problems/max-area-of-island/): cùng khung loang, nhưng đếm diện tích từng đảo và lấy lớn nhất.
- [130. Surrounded Regions](#p0130): loang từ biên để tìm vùng bị bao kín.
- [547. Number of Provinces](https://leetcode.com/problems/number-of-provinces/): đếm thành phần liên thông trên ma trận kề, hợp với DFS hoặc Union-Find.
- [994. Rotting Oranges](https://leetcode.com/problems/rotting-oranges/): BFS nhiều nguồn trên lưới, đếm số bước lan.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)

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
- [630. Course Schedule III](https://leetcode.com/problems/course-schedule-iii/): tên giống nhưng là bài tham lam với hàng đợi ưu tiên, hữu ích để thấy cùng bối cảnh có thể dẫn tới kỹ thuật khác hẳn.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search)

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
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search)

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
- [543. Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/): tính đường kính cây bằng DFS, nền tảng cho quan sát của bài này.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search)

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
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Sorting, String)
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Heap (Priority Queue), Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Heap (Priority Queue), Sorting)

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

- [547. Number of Provinces](https://leetcode.com/problems/number-of-provinces/): union-find hoặc DFS cơ bản để đếm thành phần liên thông.
- [990. Satisfiability of Equality Equations](https://leetcode.com/problems/satisfiability-of-equality-equations/): union-find trên các ràng buộc bằng và khác giữa biến.
- [684. Redundant Connection](https://leetcode.com/problems/redundant-connection/): union-find phát hiện cạnh tạo chu trình.
- [721. Accounts Merge](https://leetcode.com/problems/accounts-merge/): gộp nhóm theo khóa chuỗi, luyện union-find với bảng băm.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [332. Reconstruct Itinerary](#p0332) (Array, Depth-First Search, Graph Theory, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search, String)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
