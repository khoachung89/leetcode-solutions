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
| 721 | [Accounts Merge](#p0721) | Trung bình | Union-find over emails |
| 743 | [Network Delay Time](#p0743) | Trung bình | Dijkstra's shortest paths (dense version) |
| 749 | [Contain Virus](#p0749) | Khó | Repeated flood fill simulation |
| 752 | [Open the Lock](#p0752) | Trung bình | Breadth-first search over lock states |
| 753 | [Cracking the Safe](#p0753) | Khó | Euler circuit on the de Bruijn graph (Hierholzer) |
| 773 | [Sliding Puzzle](#p0773) | Khó | BFS over board states |
| 778 | [Swim in Rising Water](#p0778) | Khó | Union-find, flooding cells in order of elevation |
| 785 | [Is Graph Bipartite?](#p0785) | Trung bình | BFS two-colouring |
| 787 | [Cheapest Flights Within K Stops](#p0787) | Trung bình | Bellman-Ford limited to k + 1 rounds |
| 797 | [All Paths From Source to Target](#p0797) | Trung bình | Backtracking DFS on a DAG |
| 802 | [Find Eventual Safe States](#p0802) | Trung bình | Reverse-graph topological peeling (Kahn's algorithm) |
| 803 | [Bricks Falling When Hit](#p0803) | Khó | Reverse the hits and union-find with a roof node |
| 815 | [Bus Routes](#p0815) | Khó | Level BFS where one level is one bus ride; each route expanded once |
| 827 | [Making A Large Island](#p0827) | Khó | Label islands with their sizes, then try each water cell with its distinct neighbours |
| 834 | [Sum of Distances in Tree](#p0834) | Khó | Re-rooting DP with subtree sizes |
| 839 | [Similar String Groups](#p0839) | Khó | Union-find over all similar pairs |
| 841 | [Keys and Rooms](#p0841) | Trung bình | Graph reachability with an iterative DFS |
| 843 | [Guess the Word](#p0843) | Khó | Minimax guess, then keep only words consistent with the reply |
| 847 | [Shortest Path Visiting All Nodes](#p0847) | Khó | Multi-source BFS over (node, visited bitmask) states |
| 851 | [Loud and Rich](#p0851) | Trung bình | Topological order (Kahn) from richest down, propagating the quietest candidate |
| 854 | [K-Similar Strings](#p0854) | Khó | BFS over strings, only swapping to fix the first wrong position |
| 864 | [Shortest Path to Get All Keys](#p0864) | Khó | BFS over (cell, collected-keys bitmask) states |
| 882 | [Reachable Nodes In Subdivided Graph](#p0882) | Khó | Dijkstra, then count partial walks along each edge |
| 886 | [Possible Bipartition](#p0886) | Trung bình | BFS two-coloring of the dislike graph |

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
- [752. Open the Lock](#p0752): BFS trên không gian trạng thái được sinh ngầm, có các trạng thái bị cấm.

### Bài liên quan (cùng tag)

- [127. Word Ladder](#p0127) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [752. Open the Lock](#p0752) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Hash Table, String)
- [301. Remove Invalid Parentheses](09-quay-lui.md#p0301) (Backtracking, Breadth-First Search, String)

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
- [752. Open the Lock](#p0752): BFS (có thể hai chiều) trên các trạng thái khóa số, có trạng thái cấm.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [752. Open the Lock](#p0752) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [721. Accounts Merge](#p0721) (Breadth-First Search, Hash Table, String)
- [839. Similar String Groups](#p0839) (Breadth-First Search, Hash Table, String)
- [854. K-Similar Strings](#p0854) (Breadth-First Search, Hash Table, String)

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
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Union-Find)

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
- [785. Is Graph Bipartite?](#p0785): BFS kèm một bảng gán nhãn cho từng nút, giống cách bảng băm ở đây gắn bản sao cho từng nút.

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
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Union-Find)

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
- [802. Find Eventual Safe States](#p0802): tìm các đỉnh không thể đi vào chu trình, làm Kahn trên đồ thị đảo chiều.
- [1462. Course Schedule IV](https://leetcode.com/problems/course-schedule-iv/): trả lời nhiều truy vấn "môn này có phải điều kiện (gián tiếp) của môn kia", kết hợp tô-pô với lan truyền tập hợp.
- [630. Course Schedule III](11-tham-lam.md#p0630): tên giống nhưng là bài tham lam với hàng đợi ưu tiên, hữu ích để thấy cùng bối cảnh có thể dẫn tới kỹ thuật khác hẳn.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [797. All Paths From Source to Target](#p0797) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)
- [802. Find Eventual Safe States](#p0802) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [851. Loud and Rich](#p0851) (Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)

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
- [802. Find Eventual Safe States](#p0802) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)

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
- [834. Sum of Distances in Tree](#p0834): tính đại lượng theo mọi gốc bằng kỹ thuật đổi gốc (rerooting).
- [543. Diameter of Binary Tree](13-cay-nhi-phan.md#p0543): tính đường kính cây bằng DFS, nền tảng cho quan sát của bài này.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [802. Find Eventual Safe States](#p0802) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)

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
- [773. Sliding Puzzle](#p0773) (Array, Breadth-First Search, Dynamic Programming, Matrix, Memoization)
- [851. Loud and Rich](#p0851) (Array, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)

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

- [753. Cracking the Safe](#p0753): dựng chuỗi de Bruijn, thực chất là một chu trình Euler.
- [2097. Valid Arrangement of Pairs](https://leetcode.com/problems/valid-arrangement-of-pairs/): đường Euler tổng quát, phải tự tìm đỉnh xuất phát theo bậc vào, bậc ra.
- [207. Course Schedule](#p0207): một bài đồ thị có hướng khác, để phân biệt "mỗi cạnh một lần" với "thứ tự tô pô".

### Bài liên quan (cùng tag)

- [753. Cracking the Safe](#p0753) (Depth-First Search, Eulerian Circuit, Eulerian Path, Graph Theory, String)
- [399. Evaluate Division](#p0399) (Array, Depth-First Search, Graph Theory, String)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Depth-First Search, Sorting, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Heap (Priority Queue), Sorting, String)
- [721. Accounts Merge](#p0721) (Array, Depth-First Search, Sorting, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting, String)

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
- [721. Accounts Merge](#p0721): gộp nhóm theo khóa chuỗi, luyện union-find với bảng băm.

### Bài liên quan (cùng tag)

- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [332. Reconstruct Itinerary](#p0332) (Array, Depth-First Search, Graph Theory, String)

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
- [778. Swim in Rising Water](#p0778): đường đi minimax trên lưới, cùng mẫu heap.
- [1631. Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/): Dijkstra với chi phí là chênh lệch lớn nhất trên đường.
- [417. Pacific Atlantic Water Flow](#p0417): cũng đi từ biên vào trong để xét nước chảy.

### Bài liên quan (cùng tag)

- [675. Cut Off Trees for Golf Event](#p0675) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix)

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
- [752. Open the Lock](#p0752): BFS trên trạng thái 4 chữ số với các trạng thái cấm.
- [126. Word Ladder II](#p0126): không chỉ đếm bước mà phải liệt kê mọi đường ngắn nhất.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [127. Word Ladder](#p0127) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [752. Open the Lock](#p0752) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [721. Accounts Merge](#p0721) (Breadth-First Search, Hash Table, String)
- [839. Similar String Groups](#p0839) (Breadth-First Search, Hash Table, String)
- [854. K-Similar Strings](#p0854) (Breadth-First Search, Hash Table, String)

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
- [827. Making A Large Island](#p0827): được đổi một ô nước thành đất; kết hợp gán nhãn đảo và tính đóng góp.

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
- [773. Sliding Puzzle](#p0773): BFS trên trạng thái bàn cờ mã hóa thành chuỗi.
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
- [773. Sliding Puzzle](#p0773) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)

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
- [721. Accounts Merge](#p0721): gộp tài khoản qua email chung, Union-Find trên chuỗi.
- [1319. Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/): đếm thành phần rồi suy ra số dây cần nối lại.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): Union-Find (hoặc bảng băm) để gom các số liên tiếp.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [886. Possible Bipartition](#p0886) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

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
- [864. Shortest Path to Get All Keys](#p0864): phải thu nhiều đích nhưng thứ tự **không** bị ép, nên cần BFS trên (vị trí, tập chìa khóa).
- [127. Word Ladder](#p0127): BFS tìm đường ngắn nhất trên đồ thị ẩn.

### Bài liên quan (cùng tag)

- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix)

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
- [721. Accounts Merge](#p0721): gộp tài khoản theo email chung, ứng dụng DSU trên chuỗi.
- [1584. Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/): cây khung nhỏ nhất bằng Kruskal, dùng đúng phép kiểm tra chu trình này.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [886. Possible Bipartition](#p0886) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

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
- [802. Find Eventual Safe States](#p0802): tìm các nút không dẫn tới chu trình trong đồ thị có hướng.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [886. Possible Bipartition](#p0886) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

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
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, Hash Table)
- [863. All Nodes Distance K in Binary Tree](13-cay-nhi-phan.md#p0863) (Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](13-cay-nhi-phan.md#p0865) (Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search, Tree)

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
- [827. Making A Large Island](#p0827): được đổi một ô nước thành đất; gán nhãn và kích thước cho từng đảo rồi thử ghép.
- [934. Shortest Bridge](https://leetcode.com/problems/shortest-bridge/): loang một đảo rồi BFS nhiều nguồn sang đảo còn lại.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Union-Find)

---

## <a id="p0721"></a>721. Accounts Merge

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/accounts-merge/) · [Lời giải 4 ngôn ngữ](../../medium/0721-accounts-merge/)

### Bài toán hỏi gì

Mỗi tài khoản gồm một tên và một số email. Hai tài khoản thuộc cùng một người nếu chúng có chung ít nhất một email, trực tiếp hoặc qua một chuỗi tài khoản trung gian. Hãy gộp lại và trả về, cho mỗi người, tên kèm toàn bộ email đã sắp xếp.

### Cách nghĩ

- **Ngây thơ:** so từng cặp tài khoản, gộp khi có email chung, rồi lặp lại cho tới khi không gộp thêm được. Mỗi vòng tốn O(n²) phép so sánh tập hợp và có thể phải lặp nhiều vòng vì quan hệ **bắc cầu** (A chung với B, B chung với C thì A, B, C là một người).
- **Đổi góc nhìn:** cái quyết định "cùng người" là **email**, không phải tên (hai người khác nhau có thể trùng tên). Hãy coi mỗi email là một **đỉnh**; mỗi tài khoản nối các email của nó lại với nhau. Một người chính là một **thành phần liên thông**.
- "Gom các phần tử thành nhóm khi đọc dần các quan hệ" là đất diễn của **Union-Find** (Disjoint Set Union): mỗi tài khoản chỉ cần hợp mọi email với email đầu tiên của nó, tổng cộng E phép hợp.
- Cũng có thể dựng đồ thị kề rồi DFS/BFS; độ phức tạp tương đương. Union-Find gọn hơn vì không cần lưu cạnh.
- **Chi tiết hay bị sai:** đề cho phép trả các tài khoản theo **thứ tự bất kỳ**, nhưng **bên trong** mỗi tài khoản thì tên phải đứng đầu và email phải sắp theo mã ký tự. Vì vậy bộ test dùng chế độ `unordered` (chỉ bỏ qua thứ tự của danh sách ngoài), không dùng `unordered_nested` vì chế độ đó sẽ trộn tên vào giữa các email và không còn kiểm tra được thứ tự bên trong. Trong C#, phép so sánh chuỗi mặc định phụ thuộc văn hóa (culture) nên `Lee_9@b.com` và `lee@a.com` có thể ra thứ tự khác; phải dùng `StringComparer.Ordinal`.

### Kiến thức cần có trước

- Đồ thị, thành phần liên thông; DFS/BFS ([200. Number of Islands](#p0200)).
- Union-Find với nén đường đi ([547. Number of Provinces](#p0547), [684. Redundant Connection](#p0684)).
- Bảng băm ánh xạ chuỗi sang chuỗi.

### Ý tưởng và sơ đồ

Ví dụ ba tài khoản cùng tên "Sam": `{s1, s2}`, `{s3, s2}`, `{s5, s3}` và một tài khoản riêng `{s4}`. Các email nối với nhau thành hai thành phần:

```mermaid
flowchart LR
    s1["s1"] --- s2["s2"]
    s3["s3"] --- s2
    s5["s5"] --- s3
    s4["s4 (đứng riêng)"]
```

Kết quả: `["Sam", s1, s2, s3, s5]` và `["Sam", s4]`, dù cả bốn tài khoản cùng tên.

Luồng xử lý với Union-Find:

```mermaid
flowchart TD
    A["Đọc một tài khoản [name, e1, e2, ...]"] --> B{"email mới?"}
    B -- "Có" --> C["parent[e] = e<br/>owner[e] = name"] --> D["union(e1, e)"]
    B -- "Không" --> D
    D --> A
    A -. "hết tài khoản" .-> G["Gom email theo find(e)"]
    G --> H["Mỗi nhóm: sắp xếp email<br/>thêm owner[gốc] lên đầu"]
    H --> R(["Danh sách tài khoản đã gộp"])
```

### Các bước giải

1. Với mỗi tài khoản, lấy tên và email đầu tiên `first`.
2. Với mỗi email `e` của tài khoản: nếu mới thì tạo tập riêng và ghi `owner[e] = name`; sau đó `union(first, e)`.
3. Duyệt mọi email, gom vào nhóm theo gốc `find(e)`.
4. Với mỗi nhóm, sắp xếp email theo mã ký tự và đặt tên của gốc lên đầu.

### Độ phức tạp

- **Thời gian:** O(E log E), E là tổng số email; phần sắp xếp chiếm ưu thế, các thao tác Union-Find gần như hằng số.
- **Bộ nhớ:** O(E) cho các bảng `parent`, `owner` và các nhóm.

### Sau bài này bạn nên biết

- Khi "cùng nhóm" là quan hệ **bắc cầu**, hãy nghĩ ngay tới thành phần liên thông và Union-Find.
- Chọn **đúng thứ làm đỉnh** (ở đây là email, không phải tài khoản hay tên) là nửa lời giải.
- Email trùng trong cùng một tài khoản phải được loại; dùng tập/bảng băm làm khóa thì tự động xử lý.
- Thứ tự sắp xếp chuỗi khác nhau giữa các ngôn ngữ: Python, JS sắp theo mã ký tự, C# cần `Ordinal`.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm thành phần liên thông trên ma trận kề, bài nhập môn Union-Find.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): dùng Union-Find (hoặc tập băm) để gom các số liên tiếp.
- [990. Satisfiability of Equality Equations](https://leetcode.com/problems/satisfiability-of-equality-equations/): hợp các biến bằng nhau rồi kiểm tra mâu thuẫn.
- [684. Redundant Connection](#p0684): Union-Find phát hiện cạnh tạo chu trình.

### Bài liên quan (cùng tag)

- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, Hash Table, String, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting, String)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [332. Reconstruct Itinerary](#p0332) (Array, Depth-First Search, Sorting, String)

---

## <a id="p0743"></a>743. Network Delay Time

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/network-delay-time/) · [Lời giải 4 ngôn ngữ](../../medium/0743-network-delay-time/)

### Bài toán hỏi gì

Có `n` nút mạng nối bằng các cạnh **có hướng**, mỗi cạnh có thời gian truyền không âm. Một tín hiệu phát ra từ nút `k`. Hỏi sau bao lâu mọi nút đều nhận được tín hiệu, hoặc -1 nếu có nút không bao giờ nhận được.

### Cách nghĩ

- Tín hiệu lan theo mọi đường cùng lúc, nên mỗi nút nhận tín hiệu ở thời điểm bằng **độ dài đường đi ngắn nhất** từ `k` tới nó. Thời điểm mọi nút đều nhận được là **giá trị lớn nhất** trong các khoảng cách ngắn nhất đó.
- Vậy bài toán là: tìm đường đi ngắn nhất từ một nguồn tới mọi nút, trọng số không âm. Đây là sân nhà của **Dijkstra**.
- Vì sao BFS thường không đủ? BFS đúng khi mọi cạnh cùng trọng số. Ở đây một đường nhiều cạnh có thể ngắn hơn đường một cạnh (ví dụ `1→2` mất 5 nhưng `1→3→2` mất 2).
- **Ý tưởng của Dijkstra:** luôn "chốt" nút chưa chốt có khoảng cách tạm thời nhỏ nhất. Do trọng số không âm, không đường nào đi vòng qua các nút xa hơn có thể làm nó ngắn hơn nữa. Sau khi chốt, dùng nó để cập nhật (nới lỏng) các nút kề.
- **Chọn cách cài đặt:** `n ≤ 100`, nên thay vì hàng đợi ưu tiên, ta quét mảng để tìm nút gần nhất: O(n²) cho phần chọn, đơn giản và như nhau ở cả bốn ngôn ngữ (JavaScript không có heap sẵn). Với đồ thị lớn và thưa, hãy dùng heap để được O(E log V).

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- BFS trên đồ thị không trọng số, ví dụ [127. Word Ladder](#p0127).
- Hàng đợi ưu tiên (heap) cho phiên bản Dijkstra trên đồ thị lớn.

### Ý tưởng và sơ đồ

Ví dụ ba nút, nguồn là 1, cạnh `1→2 (5)`, `1→3 (1)`, `3→2 (1)`:

```mermaid
flowchart LR
    N1(("1")) -- "5" --> N2(("2"))
    N1 -- "1" --> N3(("3"))
    N3 -- "1" --> N2
```

Diễn biến khoảng cách tạm thời:

```mermaid
flowchart TD
    A["Đầu: dist = [1: 0, 2: ∞, 3: ∞]"] --> B["Chốt 1 (0)<br/>nới: dist[2] = 5, dist[3] = 1"]
    B --> C["Chốt 3 (1)<br/>nới: dist[2] = min(5, 1+1) = 2"]
    C --> D["Chốt 2 (2)"]
    D --> R(["max khoảng cách = 2"])
```

Một vòng của thuật toán:

```mermaid
flowchart TD
    S["Tìm nút u chưa chốt có dist nhỏ nhất"] --> Q{"Có u với dist hữu hạn?"}
    Q -- "Không" --> F(["Dừng"])
    Q -- "Có" --> M["Chốt u"] --> L["Với mỗi cạnh u → v, trọng số w:<br/>dist[v] = min(dist[v], dist[u] + w)"] --> S
```

### Các bước giải

1. Dựng danh sách kề từ `times`.
2. `dist[k] = 0`, các nút khác là vô cùng; mảng `done` đánh dấu nút đã chốt.
3. Lặp tối đa `n` lần: chọn nút chưa chốt có `dist` nhỏ nhất; nếu không có (chỉ còn vô cùng) thì dừng; chốt nó và nới lỏng các cạnh đi ra.
4. Lấy max của `dist[1..n]`; nếu là vô cùng trả về -1, ngược lại trả về giá trị đó.

### Độ phức tạp

- **Thời gian:** O(n² + E): n lần chọn, mỗi lần quét n nút; mỗi cạnh được nới lỏng một lần.
- **Bộ nhớ:** O(n + E) cho danh sách kề và mảng khoảng cách.

### Sau bài này bạn nên biết

- Nhận diện: "thời gian để mọi nơi nhận được" = **max của các đường đi ngắn nhất** từ nguồn.
- Dijkstra chỉ đúng khi **trọng số không âm**; có cạnh âm thì dùng Bellman-Ford.
- Hai cách cài: quét mảng O(V²) hợp với đồ thị dày hoặc nhỏ; heap O(E log V) hợp với đồ thị lớn và thưa.
- Nút không tới được giữ khoảng cách vô cùng: đừng quên trường hợp trả về -1.
- Nút đánh số từ 1, nên cấp phát mảng kích thước `n + 1`.

### Bài nâng cao gợi ý

- [787. Cheapest Flights Within K Stops](#p0787): đường đi rẻ nhất có giới hạn số chặng, thường giải bằng Bellman-Ford hoặc BFS theo tầng.
- [1514. Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/): Dijkstra với phép nhân xác suất thay cho phép cộng.
- [1631. Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/): Dijkstra trên lưới với chi phí là chênh lệch lớn nhất dọc đường.

### Bài liên quan (cùng tag)

- [787. Cheapest Flights Within K Stops](#p0787) (Breadth-First Search, Depth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Shortest Path)
- [778. Swim in Rising Water](#p0778) (Breadth-First Search, Depth-First Search, Dijkstra's Algorithm, Heap (Priority Queue))
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0749"></a>749. Contain Virus

**Độ khó:** Khó · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/contain-virus/) · [Lời giải 4 ngôn ngữ](../../hard/0749-contain-virus/)

### Bài toán hỏi gì

Trên lưới, một số ô bị nhiễm virus. Mỗi đêm virus lan sang bốn ô kề chưa nhiễm. Mỗi ngày bạn được xây tường quanh **một** vùng nhiễm liên thông: vùng đang đe dọa nhiều ô lành nhất. Tường đặt trên các cạnh giữa vùng đó và ô lành. Mô phỏng tới khi virus không lan được nữa và trả về tổng số đoạn tường đã xây.

### Cách nghĩ

- Đề bài đã **chỉ định chiến lược** (luôn chặn vùng nguy hiểm nhất), nên không có gì để tối ưu: việc của ta là **mô phỏng chính xác**. Độ khó nằm ở việc tách đúng các khái niệm và cập nhật trạng thái cẩn thận.
- **Phân biệt hai đại lượng** cho mỗi vùng:
  - **Số ô lành bị đe dọa** (đếm ô **phân biệt**): dùng để chọn vùng cần chặn.
  - **Số tường cần xây** (đếm **cạnh** giữa ô nhiễm và ô lành): dùng để cộng vào đáp án.
  Hai số này khác nhau vì một ô lành có thể tiếp xúc với vùng ở nhiều phía (cần nhiều tường nhưng chỉ tính một ô bị đe dọa). Nhầm hai đại lượng là lỗi phổ biến nhất của bài này.
- **Đánh dấu ba trạng thái:** 0 lành, 1 đang nhiễm, 2 đã cách ly. Vùng đã cách ly không bao giờ lan nữa, nên đổi thành 2 để các vòng sau bỏ qua.
- **Thứ tự trong một ngày:** tìm mọi vùng (flood fill) và tính hai đại lượng → chặn vùng đe dọa nhiều nhất → các vùng còn lại lan sang các ô chúng đe dọa. Tập ô bị đe dọa đã tính sẵn chính là các ô sẽ bị nhiễm, nên không cần quét lại.
- Dừng khi không còn vùng nào, hoặc vùng nguy hiểm nhất không đe dọa ô nào.

### Kiến thức cần có trước

- Flood fill (DFS/BFS) để tìm vùng liên thông trên lưới: [200. Number of Islands](#p0200).
- Dùng tập hợp để đếm phần tử phân biệt.
- Mã hóa ô `(r, c)` thành một số `r * n + c` để đưa vào tập hợp.

### Ý tưởng và sơ đồ

Một ngày của mô phỏng:

```mermaid
flowchart TD
    A["Quét lưới, flood fill mọi vùng có giá trị 1"] --> B["Mỗi vùng: tập ô bị đe dọa (threat)<br/>và số cạnh tiếp xúc (need)"]
    B --> Q{"Không có vùng, hoặc<br/>threat lớn nhất rỗng?"}
    Q -- "Đúng" --> F(["Dừng, trả về tổng tường"])
    Q -- "Sai" --> C["Chọn vùng có threat lớn nhất<br/>tổng tường += need của nó"]
    C --> D["Đánh dấu vùng đó = 2 (cách ly)"]
    D --> E["Các vùng khác: mọi ô trong threat thành 1"]
    E --> A
```

Vì sao `threat` và `need` khác nhau. Ví dụ lưới `3 × 3` nhiễm cả viền, chỉ ô giữa lành:

```mermaid
flowchart LR
    V["Vùng viền 8 ô nhiễm"] --> T["threat = 1 ô (ô giữa)"]
    V --> W["need = 4 cạnh<br/>(ô giữa chạm vùng ở 4 phía)"]
    T --> R(["Chọn vùng theo 1, nhưng xây 4 tường"])
```

### Các bước giải

1. Lặp mỗi ngày: tạo mảng đánh dấu đã thăm; với mỗi ô bằng 1 chưa thăm, flood fill lấy danh sách ô của vùng, tập ô lành kề (`threat`) và số cạnh kề ô lành (`need`).
2. Nếu không có vùng nào, hoặc `threat` lớn nhất rỗng, dừng.
3. Cộng `need` của vùng có `threat` lớn nhất vào đáp án; gán mọi ô của vùng đó bằng 2.
4. Với mỗi vùng khác, gán mọi ô trong `threat` của nó bằng 1. Quay lại bước 1.

### Độ phức tạp

- **Thời gian:** O((m · n)²) trường hợp xấu: mỗi ngày quét toàn lưới O(m · n), và mỗi ngày cách ly ít nhất một vùng nên số ngày không vượt quá số vùng.
- **Bộ nhớ:** O(m · n) cho mảng đánh dấu, ngăn xếp và các tập `threat`.

### Sau bài này bạn nên biết

- Với bài mô phỏng, hãy viết rõ **thứ tự sự kiện** trong một bước thời gian trước khi code.
- Tách bạch "đếm ô phân biệt" (dùng tập hợp) với "đếm cạnh tiếp xúc" (dùng bộ đếm).
- Dùng một giá trị thứ ba để đánh dấu trạng thái "đã xử lý vĩnh viễn" thay vì giữ thêm cấu trúc.
- Thông tin tính được ở một pha (tập `threat`) thường dùng lại được ở pha sau (lan nhiễm), đỡ một lần quét.

### Bài nâng cao gợi ý

- [994. Rotting Oranges](https://leetcode.com/problems/rotting-oranges/): lan truyền theo từng phút trên lưới, BFS nhiều nguồn.
- [695. Max Area of Island](#p0695): flood fill và đo kích thước vùng.
- [130. Surrounded Regions](#p0130): flood fill từ biên để quyết định vùng nào bị bao vây.
- [827. Making A Large Island](#p0827): gán nhãn vùng rồi tính toán trên các ô biên giữa các vùng.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](12-ma-tran-khoang-mo-phong.md#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0752"></a>752. Open the Lock

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Breadth-First Search, Bidirectional Search · [Đề bài trên LeetCode](https://leetcode.com/problems/open-the-lock/) · [Lời giải 4 ngôn ngữ](../../medium/0752-open-the-lock/)

### Bài toán hỏi gì

Một ổ khóa có 4 bánh xe, mỗi bánh từ 0 đến 9 và quay vòng (9 lên thành 0, 0 xuống thành 9), ban đầu ở `0000`. Mỗi lần xoay một bánh đi một nấc. Một số tổ hợp bị cấm (khóa sẽ kẹt). Tìm số lần xoay ít nhất để tới tổ hợp đích, hoặc -1 nếu không thể.

### Cách nghĩ

- Đừng nghĩ theo "từng bánh xe" (xoay bánh nào trước, bao nhiêu nấc): các tổ hợp cấm khiến các bánh phụ thuộc lẫn nhau và cách tính riêng từng bánh không còn đúng.
- **Đổi góc nhìn:** coi mỗi tổ hợp là một **đỉnh của đồ thị**, mỗi lần xoay một nấc là một **cạnh**. Mỗi đỉnh có đúng 8 hàng xóm (4 bánh × 2 chiều). Câu hỏi "ít lần xoay nhất" trở thành **đường đi ngắn nhất trên đồ thị không trọng số**, tức là **BFS**.
- Không gian trạng thái chỉ có 10⁴ đỉnh, nên BFS duyệt hết cũng rất nhanh. Đồ thị không cần dựng sẵn: hàng xóm được sinh ra khi cần.
- **Mẹo gọn:** cho các tổ hợp cấm vào tập `seen` ngay từ đầu, BFS sẽ tự tránh chúng như thể đã thăm. Trường hợp đặc biệt: nếu `0000` bị cấm thì không đi đâu được, trả -1.
- **Tối ưu thêm (tùy chọn):** BFS hai chiều, loang đồng thời từ `0000` và từ đích, gặp nhau ở giữa, giảm số trạng thái phải thăm đáng kể khi không gian lớn.

### Kiến thức cần có trước

- BFS theo tầng bằng hàng đợi để tìm đường đi ngắn nhất.
- Mô hình hóa "trạng thái + phép biến đổi" thành đồ thị ngầm, như [127. Word Ladder](#p0127).
- Phép cộng/trừ vòng: `(d + 1) % 10` và `(d + 9) % 10`.

### Ý tưởng và sơ đồ

Các hàng xóm của `0000` (mỗi bánh xoay lên hoặc xuống một nấc):

```mermaid
flowchart LR
    S["0000"] --> A["1000"]
    S --> B["9000"]
    S --> C["0100"]
    S --> D["0900"]
    S --> E["0010"]
    S --> F["0090"]
    S --> G["0001"]
    S --> H["0009"]
```

BFS theo tầng, các ô cấm đã nằm sẵn trong `seen`:

```mermaid
flowchart TD
    I["seen = tập tổ hợp cấm<br/>0000 bị cấm? → -1"] --> Q0["Hàng đợi = [0000], steps = 0"]
    Q0 --> L["Lấy hết tầng hiện tại"]
    L --> T{"Gặp đích?"}
    T -- "Có" --> R(["Trả về steps"])
    T -- "Không" --> N["Sinh 8 hàng xóm,<br/>đẩy những tổ hợp chưa có trong seen"]
    N --> E{"Hàng đợi rỗng?"}
    E -- "Có" --> X(["Trả về -1"])
    E -- "Không: steps tăng 1" --> L
```

Ví dụ đích `0009` với tổ hợp cấm `8888`: `0009` là hàng xóm trực tiếp của `0000`, đáp án là 1, dù đi lên phải 9 nấc.

### Các bước giải

1. Cho mọi tổ hợp cấm vào `seen`. Nếu `0000` thuộc `seen`, trả về -1; ngược lại thêm `0000` vào `seen` và hàng đợi.
2. Xử lý từng tầng; `steps` là số tầng đã đi.
3. Với mỗi tổ hợp lấy ra: nếu là đích thì trả về `steps`; nếu không, với mỗi bánh thử xoay lên và xuống, đưa tổ hợp mới chưa thấy vào `seen` và hàng đợi.
4. Hàng đợi rỗng mà chưa gặp đích thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(10⁴ · 8 · 4): mỗi trạng thái mở rộng một lần, sinh 8 hàng xóm, mỗi hàng xóm là chuỗi dài 4.
- **Bộ nhớ:** O(10⁴) cho tập `seen` và hàng đợi.

### Sau bài này bạn nên biết

- Bài "số bước ít nhất để biến trạng thái A thành B, mỗi bước chi phí như nhau" gần như luôn là **BFS trên đồ thị ngầm**.
- Đưa các trạng thái cấm vào `seen` từ đầu là cách gọn để loại chúng.
- Đánh dấu `seen` **lúc đẩy vào hàng đợi**, không phải lúc lấy ra, để tránh đẩy trùng.
- Khi không gian lớn, BFS hai chiều có thể giảm mạnh số trạng thái phải thăm.

### Bài nâng cao gợi ý

- [127. Word Ladder](#p0127): BFS trên đồ thị ngầm của các từ khác nhau một ký tự.
- [773. Sliding Puzzle](#p0773): mỗi trạng thái là một cấu hình bảng, BFS tìm số bước ít nhất.
- [433. Minimum Genetic Mutation](#p0433): cùng khuôn mẫu với bảng chữ cái 4 ký tự.
- [279. Perfect Squares](10-quy-hoach-dong.md#p0279): BFS theo tầng trên các số còn lại.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [127. Word Ladder](#p0127) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Hash Table, String)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)

---

## <a id="p0753"></a>753. Cracking the Safe

**Độ khó:** Khó · **Tag:** String, Depth-First Search, Graph Theory, Eulerian Circuit, Eulerian Path, Eulerian Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/cracking-the-safe/) · [Lời giải 4 ngôn ngữ](../../hard/0753-cracking-the-safe/)

### Bài toán hỏi gì

Một két sắt mở ngay khi `n` chữ số gõ gần nhất (mỗi chữ số trong `0 … k-1`) trùng với mật mã. Tìm một chuỗi **ngắn nhất** mà gõ hết chuỗi đó chắc chắn mở được két, tức là chuỗi chứa mọi mã `n` chữ số làm một đoạn con liên tiếp.

### Cách nghĩ

- **Cận dưới:** có `k^n` mã khác nhau, còn một chuỗi dài `L` chỉ có `L - n + 1` "cửa sổ" độ dài `n`. Vậy `L ≥ k^n + n - 1`, và đạt được cận này khi và chỉ khi **mọi cửa sổ là một mã khác nhau**. Chuỗi như vậy gọi là **dãy de Bruijn**.
- **Ngây thơ:** quay lui thử từng chữ số, cấm lặp mã. Chạy được với dữ liệu nhỏ nhưng không có gì đảm bảo không phải quay lui rất sâu.
- **Mô hình hóa thành đồ thị (bước nhảy quan trọng):** gọi **đỉnh** là `n - 1` chữ số gõ gần nhất. Gõ thêm chữ số `d` từ đỉnh `u` sẽ chuyển sang đỉnh "bỏ chữ đầu của `u`, thêm `d` vào cuối". Cạnh đó **chính là** mã `u + d`. Mỗi mã là đúng một cạnh, nên bài toán trở thành: **đi qua mọi cạnh đúng một lần**, tức là tìm **chu trình Euler**.
- **Vì sao chu trình Euler tồn tại:** mỗi đỉnh có đúng `k` cạnh ra (gõ `0 … k-1`) và `k` cạnh vào, và đồ thị liên thông mạnh. Đó đúng là điều kiện của chu trình Euler trên đồ thị có hướng.
- **Thuật toán Hierholzer:** đi theo các cạnh chưa dùng cho tới khi kẹt, rồi lùi lại, ghi chữ số của cạnh khi rời khỏi nó. Các chữ số được ghi theo thứ tự ngược, đảo lại là xong. Viết bằng ngăn xếp tường minh để tránh đệ quy sâu (tới 4096 cạnh).
- Có một lời giải tham lam nổi tiếng (luôn thử chữ số lớn nhất chưa tạo mã cũ) cũng cho dãy de Bruijn, nhưng chứng minh nó khó hơn; mô hình chu trình Euler giải thích được **vì sao** đáp án tồn tại.

### Kiến thức cần có trước

- Đồ thị có hướng, bậc vào và bậc ra.
- Chu trình/đường đi Euler và thuật toán Hierholzer ([332. Reconstruct Itinerary](#p0332) là bài luyện tốt).
- DFS bằng ngăn xếp tường minh.

### Ý tưởng và sơ đồ

Với `n = 2`, `k = 2`: các đỉnh là `"0"` và `"1"`, bốn cạnh là bốn mã `00, 01, 10, 11`:

```mermaid
flowchart LR
    Z(("0")) -- "gõ 0: mã 00" --> Z
    Z -- "gõ 1: mã 01" --> O(("1"))
    O -- "gõ 0: mã 10" --> Z
    O -- "gõ 1: mã 11" --> O
```

Một chu trình Euler từ đỉnh `0`: `00 → 01 → 11 → 10`. Viết chữ số của đỉnh đầu (`"0"`) rồi nối chữ số của từng cạnh: `"0" + "0110"` = `"00110"`, độ dài `2^2 + 2 - 1 = 5`, chứa đủ `00, 01, 11, 10`.

Vòng lặp Hierholzer bằng ngăn xếp:

```mermaid
flowchart TD
    S["ngăn xếp = [(đỉnh 0, không chữ số)]"] --> Q{"ngăn xếp rỗng?"}
    Q -- "Rồi" --> R(["đảo các chữ số đã ghi,<br/>thêm n-1 số 0 ở đầu"])
    Q -- "Chưa" --> T{"đỉnh trên cùng còn<br/>chữ số chưa dùng e?"}
    T -- "Còn" --> P["dùng e, đẩy (đỉnh kế, e)"] --> Q
    T -- "Hết" --> O["lấy ra, ghi chữ số của nó"] --> Q
```

Đỉnh được mã hóa thành số nguyên cơ số `k`, nên đỉnh kế là `(u * k + e) mod k^(n-1)`, không cần cắt chuỗi.

Bộ kiểm thử của repo không so với một chuỗi cố định (có rất nhiều đáp án đúng) mà kiểm tra tính chất: đúng độ dài `k^n + n - 1`, chỉ dùng chữ số `0 … k-1`, và mọi cửa sổ độ dài `n` khác nhau.

### Các bước giải

1. Số đỉnh `N = k^(n-1)`; `next[u]` là chữ số chưa dùng tiếp theo của đỉnh `u`.
2. Đẩy `(0, không)` vào ngăn xếp.
3. Lặp: nếu đỉnh trên cùng còn chữ số `e < k`, tăng `next[u]` và đẩy `((u*k + e) mod N, e)`; ngược lại lấy ra và ghi chữ số của nó (nếu có).
4. Đảo danh sách chữ số, nối sau `n - 1` số `0`.

### Độ phức tạp

- **Thời gian:** O(k^n): mỗi cạnh được đẩy và lấy ra đúng một lần.
- **Bộ nhớ:** O(k^n) cho ngăn xếp và kết quả.

### Sau bài này bạn nên biết

- **"Phủ mọi tổ hợp với chồng lấn tối đa"** thường là chu trình Euler trên đồ thị de Bruijn: đỉnh là phần chồng lấn, cạnh là đối tượng cần phủ.
- Khi bài yêu cầu "dùng mỗi *cạnh* một lần" hãy nghĩ tới Euler (dễ, tuyến tính); "thăm mỗi *đỉnh* một lần" là Hamilton (khó, NP-đầy-đủ). Đặt mã lên cạnh thay vì lên đỉnh là chìa khóa.
- Hierholzer ghi kết quả **khi lùi lại**, nên thứ tự ra là ngược.
- Trường hợp biên: `n = 1` (chỉ một đỉnh rỗng với `k` vòng lặp) và `k = 1` (đáp án là `n` số `0`).

### Bài nâng cao gợi ý

- [332. Reconstruct Itinerary](#p0332): đường đi Euler với yêu cầu thứ tự từ điển nhỏ nhất.
- [2097. Valid Arrangement of Pairs](https://leetcode.com/problems/valid-arrangement-of-pairs/): đường đi Euler tổng quát trên đồ thị có hướng.
- [89. Gray Code](05-toan-va-bit.md#p0089): mã Gray, một cách khác để đi qua mọi mã nhị phân với mỗi bước chỉ đổi một bit.

### Bài liên quan (cùng tag)

- [332. Reconstruct Itinerary](#p0332) (Depth-First Search, Eulerian Circuit, Eulerian Path, Graph Theory, String)
- [399. Evaluate Division](#p0399) (Depth-First Search, Graph Theory, String)
- [79. Word Search](09-quay-lui.md#p0079) (Depth-First Search, String)
- [133. Clone Graph](#p0133) (Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Depth-First Search, Graph Theory)

---

## <a id="p0773"></a>773. Sliding Puzzle

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Backtracking, Breadth-First Search, Memoization, Matrix, Heuristic Search, Bidirectional Search, A* Search · [Đề bài trên LeetCode](https://leetcode.com/problems/sliding-puzzle/) · [Lời giải 4 ngôn ngữ](../../hard/0773-sliding-puzzle/)

### Bài toán hỏi gì

Một bảng 2 x 3 chứa các ô số 1 đến 5 và một ô trống (số 0). Mỗi bước được trượt một ô kề cạnh vào chỗ trống. Hỏi cần ít nhất bao nhiêu bước để bảng về đúng thứ tự `[[1,2,3],[4,5,0]]`, hoặc trả về -1 nếu không bao giờ đạt được.

### Cách nghĩ

- **Thử suy nghĩ tham lam** (đưa từng số về chỗ của nó) nhanh chóng thất bại: đặt đúng một ô có thể buộc phải phá ô khác, và không có quy tắc cục bộ nào đảm bảo tối ưu.
- **Đổi góc nhìn:** đừng nhìn từng ô, hãy coi **cả bảng là một trạng thái**. Một bước trượt đưa trạng thái này sang trạng thái khác. Vậy ta có một **đồ thị ẩn**: đỉnh là các cách sắp xếp bảng, cạnh là một bước trượt.
- Câu hỏi "ít bước nhất" trên đồ thị mà mọi cạnh có trọng số 1 chính là **đường đi ngắn nhất không trọng số**, công cụ chuẩn là **BFS**.
- Đồ thị có lớn không? Chỉ có 6! = 720 cách xếp 6 ký hiệu, nên BFS duyệt hết cũng chỉ vài trăm trạng thái. Đây là dấu hiệu quan trọng: **không gian trạng thái nhỏ thì cứ BFS toàn bộ**.
- Mẹo cài đặt: mã hóa bảng thành chuỗi 6 ký tự (ví dụ `"412503"`) để làm khóa băm, và tính sẵn với ô trống ở vị trí `i` thì nó đổi chỗ được với những vị trí nào: `0:[1,3]`, `1:[0,2,4]`, `2:[1,5]`, `3:[0,4]`, `4:[1,3,5]`, `5:[2,4]`.
- Vì sao có thể trả -1? Chỉ đúng một nửa số cách xếp đến được đích (lý luận chẵn lẻ của hoán vị, giống trò 15 ô). BFS tự phát hiện: hàng đợi cạn mà chưa gặp đích.

### Kiến thức cần có trước

- BFS trên lưới và đồ thị, ý nghĩa "lớp thứ k là các đỉnh cách nguồn k bước".
- Mã hóa trạng thái thành chuỗi hoặc số để đưa vào bảng băm.
- Bài BFS tìm đường ngắn nhất trên đồ thị ẩn: [127. Word Ladder](#p0127).

### Ý tưởng và sơ đồ

Chỉ số của bảng sau khi trải phẳng, và các cạnh mà ô trống có thể đi:

```mermaid
flowchart LR
    I0["0"] --- I1["1"] --- I2["2"]
    I3["3"] --- I4["4"] --- I5["5"]
    I0 --- I3
    I1 --- I4
    I2 --- I5
```

Vài lớp đầu của BFS từ `[[4,1,2],[5,0,3]]` (chuỗi `"412503"`, đáp án 5):

```mermaid
flowchart TD
    S["412503<br/>bước 0"] --> A["402513"]
    S --> B["412053"]
    S --> C["412530"]
    A --> A1["042513<br/>bước 2"]
    A --> A2["420513<br/>bước 2"]
    C --> C1["410532<br/>bước 2"]
    B --> B1["012453<br/>bước 2"]
    B1 --> M["... tiếp tục theo lớp ..."]
    M --> G(["123450 ở bước 5"])
```

Mỗi trạng thái chỉ được đưa vào hàng đợi **một lần** (lần đầu gặp là lần gần nhất), nên khoảng cách ghi lại luôn là ngắn nhất.

### Các bước giải

1. Trải bảng thành chuỗi `start`; đích là `"123450"`.
2. Khởi tạo hàng đợi với `start` và bảng `dist[start] = 0`.
3. Lấy trạng thái đầu hàng đợi; nếu là đích thì trả về khoảng cách.
4. Tìm vị trí ô trống `z`, với mỗi vị trí kề `nb` trong bảng tính sẵn, đổi chỗ để được trạng thái mới; nếu chưa thấy thì ghi `dist + 1` và đưa vào hàng đợi.
5. Hàng đợi cạn mà chưa tới đích: trả về -1.

### Độ phức tạp

- **Thời gian:** O(S · 6) với S ≤ 720 trạng thái, mỗi trạng thái sinh tối đa 3 hàng xóm và mất O(6) để tạo chuỗi. Với bảng cố định 2 x 3, đây là hằng số.
- **Bộ nhớ:** O(S) cho bảng khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- Mẫu **BFS trên không gian trạng thái**: khi "đối tượng" thay đổi theo từng bước và hỏi số bước ít nhất, hãy coi mỗi cấu hình là một đỉnh.
- Luôn **ước lượng số trạng thái** trước khi chọn BFS; nếu quá lớn (ví dụ bảng 4 x 4 có 16!/2 trạng thái) thì cần BFS hai chiều hoặc A* với heuristic như khoảng cách Manhattan.
- Bảng hàng xóm tính sẵn giúp tránh tính toán tọa độ dễ sai.
- Tính chẵn lẻ của hoán vị giải thích vì sao một nửa số cấu hình là vô vọng.

### Bài nâng cao gợi ý

- [752. Open the Lock](#p0752): BFS trên trạng thái 4 chữ số, có các trạng thái bị cấm.
- [127. Word Ladder](#p0127): BFS trên đồ thị ẩn của các từ, có thể tăng tốc bằng BFS hai chiều.
- [854. K-Similar Strings](#p0854): BFS trên chuỗi với phép hoán đổi, cần cắt tỉa hàng xóm khéo léo.
- [1091. Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/): BFS đường ngắn nhất trên lưới, bản dễ hơn để luyện tay.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Dynamic Programming, Matrix, Memoization)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, Dynamic Programming, Memoization)
- [542. 01 Matrix](#p0542) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Dynamic Programming, Memoization)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Array, Backtracking, Dynamic Programming, Memoization)

---

## <a id="p0778"></a>778. Swim in Rising Water

**Độ khó:** Khó · **Tag:** Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Minimax, Heap (Priority Queue), Matrix, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/swim-in-rising-water/) · [Lời giải 4 ngôn ngữ](../../hard/0778-swim-in-rising-water/)

### Bài toán hỏi gì

Một lưới n x n chứa các độ cao khác nhau từ 0 đến n²-1. Tại thời điểm t, mực nước là t và ta được đi tức thời giữa các ô kề nhau nếu cả hai ô đều có độ cao không quá t. Tìm thời điểm sớm nhất có thể đi từ góc trên trái tới góc dưới phải.

### Cách nghĩ

- **Diễn đạt lại:** đi được tại thời điểm t nghĩa là có một đường đi mà **ô cao nhất trên đường ≤ t**. Vậy đáp án là: trong mọi đường đi, chọn đường có **giá trị lớn nhất nhỏ nhất**. Đây là bài **minimax path**, không phải tổng trọng số như đường đi ngắn nhất thông thường.
- **Ngây thơ:** thử từng t từ 0 lên, mỗi lần BFS kiểm tra liên thông: O(n² · n²) = O(n⁴). Với n = 50 vẫn chạy được, nhưng có ba cách hay hơn:
  1. **Tìm kiếm nhị phân trên t** + BFS: "đi được tại t" là tính chất đơn điệu (đi được tại t thì đi được tại mọi t' > t). O(n² log n²).
  2. **Dijkstra biến thể:** chi phí đường = max thay vì tổng, dùng heap. O(n² log n).
  3. **Hợp nhất theo thứ tự độ cao (union-find):** đây là cách repo chọn.
- **Quan sát làm cách 3 đẹp:** độ cao là **hoán vị của 0..n²-1**, nên mỗi khi nước dâng thêm 1 đơn vị thì **đúng một ô mới** trở nên đi được. Thay vì BFS lại từ đầu, ta chỉ cần nối ô mới với các ô kề đã ngập. Câu hỏi "hai góc đã liên thông chưa" là câu hỏi sở trường của **union-find**.
- Không cần sắp xếp: chỉ cần mảng `pos[v]` cho biết ô nào có độ cao v.

### Kiến thức cần có trước

- BFS/DFS kiểm tra liên thông trên lưới, như [200. Number of Islands](#p0200).
- Cấu trúc **union-find** (find có nén đường, union).
- Ý tưởng tìm kiếm nhị phân trên đáp án khi điều kiện đơn điệu.

### Ý tưởng và sơ đồ

Lưới `[[0, 2], [1, 3]]`, nước dâng từng mức:

```mermaid
flowchart LR
    T0["t = 0<br/>ngập ô (0,0)<br/>chưa nối góc"] --> T1["t = 1<br/>ngập (1,0), nối với (0,0)"]
    T1 --> T2["t = 2<br/>ngập (0,1), nối với (0,0)"]
    T2 --> T3["t = 3<br/>ngập (1,1), nối với (1,0), (0,1)"]
    T3 --> R(["Hai góc chung gốc: trả về 3"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    A["t = 0"] --> B["Ô mới: pos[t]"]
    B --> C["Với mỗi ô kề có độ cao ≤ t:<br/>union(ô mới, ô kề)"]
    C --> D{"find(góc đầu) == find(góc cuối)?"}
    D -- "Có" --> R(["Trả về t"])
    D -- "Không" --> E["t = t + 1"] --> B
```

So sánh ba hướng: tìm kiếm nhị phân hỏi "t này đủ chưa?" nhiều lần; Dijkstra mở rộng theo đường tốt nhất; union-find đi đúng một lượt theo thời gian thật của bài toán, nên vừa đơn giản vừa gần tuyến tính.

### Các bước giải

1. Dựng `pos[v] = r * n + c` cho mọi ô.
2. Khởi tạo union-find với n² phần tử.
3. Với `t = 0, 1, 2, ...`: lấy ô `pos[t]`, hợp nhất với mỗi ô kề có độ cao ≤ t.
4. Sau mỗi bước, nếu góc `0` và góc `n² - 1` chung gốc thì trả về `t`.

### Độ phức tạp

- **Thời gian:** O(n² · α(n²)), gần tuyến tính theo số ô (α là hàm Ackermann ngược).
- **Bộ nhớ:** O(n²) cho `pos` và mảng cha.

### Sau bài này bạn nên biết

- Nhận diện **minimax path**: "giá trị lớn nhất trên đường càng nhỏ càng tốt" thì dùng Dijkstra với max, tìm kiếm nhị phân + BFS, hoặc union-find theo thứ tự trọng số (giống ý tưởng của Kruskal).
- Khi các ô/cạnh được "bật" dần theo một thứ tự, **union-find gia tăng** trả lời câu hỏi liên thông rẻ hơn nhiều so với BFS lại từ đầu.
- Khai thác ràng buộc đặc biệt (ở đây là hoán vị 0..n²-1) có thể bỏ được cả bước sắp xếp.

### Bài nâng cao gợi ý

- [1631. Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/): minimax path với chi phí là chênh lệch độ cao giữa hai ô kề.
- [1970. Last Day Where You Can Still Cross](https://leetcode.com/problems/last-day-where-you-can-still-cross/): các ô bị ngập dần, hỏi liên thông theo thời gian; union-find hoặc tìm kiếm nhị phân.
- [743. Network Delay Time](#p0743): Dijkstra chuẩn với tổng trọng số, để so sánh với biến thể max.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Heap (Priority Queue), Matrix)

---

## <a id="p0785"></a>785. Is Graph Bipartite?

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/is-graph-bipartite/) · [Lời giải 4 ngôn ngữ](../../medium/0785-is-graph-bipartite/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng dưới dạng danh sách kề (có thể không liên thông). Hỏi có thể chia các đỉnh thành hai nhóm sao cho mọi cạnh đều nối hai đỉnh thuộc hai nhóm khác nhau không (đồ thị hai phía).

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia đỉnh thành hai nhóm: 2^V cách, bất khả thi.
- **Câu hỏi then chốt:** khi đã đặt một đỉnh vào nhóm A, các đỉnh khác có còn tự do không? **Không.** Mọi hàng xóm của nó bị **buộc** vào nhóm B, hàng xóm của chúng bị buộc vào A, và cứ thế lan ra cả thành phần liên thông. Vậy trong mỗi thành phần chỉ có đúng **hai** cách tô (và chúng là đảo màu của nhau), không phải 2^V.
- Nên ta chỉ cần **lan truyền màu bằng BFS (hoặc DFS)**: tô đỉnh xuất phát màu 0, mỗi hàng xóm chưa tô nhận màu ngược lại. Nếu gặp một cạnh nối hai đỉnh **cùng màu**, sự ép buộc đã mâu thuẫn, đồ thị không hai phía.
- Ý nghĩa sâu hơn: mâu thuẫn xảy ra đúng khi đồ thị có **chu trình độ dài lẻ**. Đi vòng một chu trình lẻ thì màu đổi một số lẻ lần, quay về đỉnh đầu với màu ngược chính nó.
- **Bẫy:** đồ thị có thể **không liên thông**, nên phải bắt đầu BFS từ mọi đỉnh chưa được tô.

### Kiến thức cần có trước

- BFS/DFS trên đồ thị cho bởi danh sách kề.
- Duyệt mọi thành phần liên thông, như [200. Number of Islands](#p0200).
- Khái niệm chu trình và tính chẵn lẻ độ dài.

### Ý tưởng và sơ đồ

Đồ thị chu trình 4 đỉnh `0-1-2-3-0` (hai phía) và đồ thị có tam giác `0-1-2` (không hai phía):

```mermaid
flowchart LR
    subgraph OK["Chu trình chẵn: tô được"]
        A0["0: màu 0"] --- A1["1: màu 1"]
        A1 --- A2["2: màu 0"]
        A2 --- A3["3: màu 1"]
        A3 --- A0
    end
    subgraph BAD["Có tam giác: mâu thuẫn"]
        B0["0: màu 0"] --- B1["1: màu 1"]
        B0 --- B2["2: màu 1"]
        B1 -. "cùng màu 1!" .- B2
    end
```

Xử lý mỗi cạnh trong BFS:

```mermaid
flowchart TD
    U["Lấy u ra khỏi hàng đợi"] --> V["Xét hàng xóm v"]
    V --> Q{"v đã tô màu?"}
    Q -- "Chưa" --> C["color[v] = 1 - color[u]<br/>đưa v vào hàng đợi"]
    Q -- "Rồi" --> S{"color[v] == color[u]?"}
    S -- "Có" --> F(["false"])
    S -- "Không" --> N["Hàng xóm tiếp theo"]
    C --> N
    N --> V
```

### Các bước giải

1. Đặt `color[i] = -1` cho mọi đỉnh.
2. Với mỗi đỉnh `s` chưa tô: tô màu 0 và BFS từ `s`.
3. Với mỗi cạnh `u - v` gặp trong BFS: nếu `v` chưa tô thì tô màu ngược `u` và đưa vào hàng đợi; nếu `v` cùng màu `u` thì trả về false.
4. Tô xong mọi thành phần mà không mâu thuẫn: trả về true.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi đỉnh vào hàng đợi một lần, mỗi cạnh được xét hai lần.
- **Bộ nhớ:** O(V) cho mảng màu và hàng đợi.

### Sau bài này bạn nên biết

- Đồ thị hai phía ⇔ tô được bằng 2 màu ⇔ **không có chu trình lẻ**.
- Mẫu **lan truyền ràng buộc**: khi một lựa chọn ép buộc mọi lựa chọn lân cận, chỉ cần BFS/DFS để kiểm tra mâu thuẫn, không cần thử hết.
- Luôn nhớ trường hợp đồ thị **không liên thông** và đỉnh cô lập.
- Union-find cũng giải được: mọi hàng xóm của u phải cùng một nhóm, và nhóm đó không được chứa u.

### Bài nâng cao gợi ý

- [886. Possible Bipartition](#p0886): cùng bài nhưng phải tự dựng đồ thị từ danh sách cặp "ghét nhau".
- [1042. Flower Planting With No Adjacent](https://leetcode.com/problems/flower-planting-with-no-adjacent/): tô màu với 4 màu, mỗi đỉnh có tối đa 3 hàng xóm nên tham lam là đủ.
- [207. Course Schedule](#p0207): kiểm tra một tính chất toàn cục khác của đồ thị (không có chu trình có hướng) bằng BFS/DFS.

### Bài liên quan (cùng tag)

- [886. Possible Bipartition](#p0886) (Bipartite Graph, Breadth-First Search, Depth-First Search, Graph Coloring, Graph Theory, Union-Find)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p0787"></a>787. Cheapest Flights Within K Stops

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/cheapest-flights-within-k-stops/) · [Lời giải 4 ngôn ngữ](../../medium/0787-cheapest-flights-within-k-stops/)

### Bài toán hỏi gì

Có `n` thành phố và các chuyến bay một chiều kèm giá vé. Tìm tổng giá rẻ nhất để đi từ `src` tới `dst` mà dừng chân trung gian không quá `k` lần; nếu không có cách nào thì trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** duyệt mọi lộ trình bằng DFS với độ sâu tối đa `k + 1` chuyến. Số lộ trình bùng nổ theo hàm mũ.
- **Thử Dijkstra thuần:** Dijkstra chốt mỗi thành phố với giá rẻ nhất, bất kể đi bao nhiêu chặng. Nhưng ở đây, một đường rẻ mà **nhiều chặng** có thể chiếm chỗ của một đường đắt hơn chút nhưng **ít chặng**, và chỉ đường ít chặng mới còn đủ "quota" để đi tiếp tới đích. Vậy trạng thái thực sự là cặp (thành phố, số chặng đã dùng), không chỉ thành phố.
- **Câu hỏi then chốt:** "dừng tối đa `k` lần" chính là "đi tối đa `k + 1` chuyến bay". Thuật toán nào tự nhiên đếm **số cạnh**? Bellman-Ford: sau vòng nới lỏng thứ `r`, giá tới mỗi đỉnh là giá rẻ nhất dùng **không quá `r` cạnh**.
- **Cái bẫy:** điều trên chỉ đúng nếu mỗi vòng chỉ nới lỏng từ **kết quả của vòng trước**. Nếu cập nhật trực tiếp trên cùng một mảng, trong một vòng ta có thể nối hai chuyến liền nhau và vượt quota. Vì vậy mỗi vòng sao chép mảng giá trước khi nới lỏng.
- Đây cũng là một bài DP: `cost[r][v] = min(cost[r-1][v], cost[r-1][u] + giá(u→v))`, và ta chỉ giữ hai hàng.

### Kiến thức cần có trước

- Biểu diễn đồ thị có hướng có trọng số bằng danh sách cạnh.
- Ý tưởng nới lỏng cạnh (relaxation) của Bellman-Ford và Dijkstra, ví dụ [743. Network Delay Time](#p0743).
- DP theo "số bước" (số cạnh đã dùng).

### Ý tưởng và sơ đồ

Ví dụ: 0→1 giá 100, 1→2 giá 100, 0→2 giá 500, `src = 0`, `dst = 2`, `k = 1` (tối đa 2 chuyến):

```mermaid
flowchart LR
    R0["Vòng 0<br/>cost = [0, ∞, ∞]"] -- "nới từ vòng 0" --> R1["Vòng 1 (≤ 1 chuyến)<br/>cost = [0, 100, 500]"]
    R1 -- "nới từ vòng 1" --> R2["Vòng 2 (≤ 2 chuyến)<br/>cost = [0, 100, 200]"]
    R2 --> A(["Đáp án 200"])
```

Nếu `k = 0` thì chỉ chạy vòng 1 và đáp án là 500. Lý do cần bản sao mảng ở mỗi vòng:

```mermaid
flowchart TD
    E["Duyệt cạnh u → v giá p"] --> Q{"Đọc cost[u] từ đâu?"}
    Q -- "Từ mảng của vòng trước" --> OK["nxt[v] = min(nxt[v], cost[u] + p)<br/>mỗi vòng thêm đúng ≤ 1 chuyến"]
    Q -- "Từ mảng đang sửa" --> BAD["Có thể nối 2 chuyến trong 1 vòng<br/>vượt giới hạn k"]
```

### Các bước giải

1. `cost[src] = 0`, các thành phố khác là vô cùng.
2. Lặp `k + 1` lần: chép `cost` sang `nxt`; với mỗi chuyến `u → v` giá `p`, nếu `cost[u] + p < nxt[v]` thì cập nhật `nxt[v]`; sau đó `cost = nxt`.
3. Trả về `cost[dst]`, hoặc `-1` nếu vẫn là vô cùng.

### Độ phức tạp

- **Thời gian:** O(k · E): `k + 1` vòng, mỗi vòng duyệt mọi chuyến bay.
- **Bộ nhớ:** O(n) cho hai mảng giá.

### Sau bài này bạn nên biết

- Khi đường đi bị giới hạn **số cạnh**, hãy nghĩ tới Bellman-Ford giới hạn vòng hoặc DP theo số bước, không phải Dijkstra thuần.
- Muốn dùng Dijkstra thì phải mở rộng trạng thái thành (đỉnh, số chặng), và không được bỏ qua một đỉnh chỉ vì đã thấy giá rẻ hơn với nhiều chặng hơn.
- Lỗi kinh điển: cập nhật tại chỗ trong một vòng Bellman-Ford làm đường đi "nhảy cóc" nhiều cạnh.
- Trong C#, kiểm tra vô cùng trước khi cộng để tránh tràn `int.MaxValue`.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): đường đi ngắn nhất không giới hạn số cạnh, Dijkstra chuẩn.
- [1514. Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/): Dijkstra với phép nhân xác suất thay cho phép cộng.
- [1631. Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/): Dijkstra trên lưới với chi phí là giá trị lớn nhất trên đường.
- [1976. Number of Ways to Arrive at Destination](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/): vừa tìm đường ngắn nhất vừa đếm số đường đạt giá đó.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Breadth-First Search, Depth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Dynamic Programming, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Shortest Path)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0797"></a>797. All Paths From Source to Target

**Độ khó:** Trung bình · **Tag:** Backtracking, Depth-First Search, Breadth-First Search, Graph Theory, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/all-paths-from-source-to-target/) · [Lời giải 4 ngôn ngữ](../../medium/0797-all-paths-from-source-to-target/)

### Bài toán hỏi gì

Cho một đồ thị có hướng không chu trình (DAG) với các đỉnh `0 .. n-1`, dưới dạng danh sách kề. Liệt kê mọi đường đi từ đỉnh 0 tới đỉnh `n - 1` (thứ tự các đường không quan trọng).

### Cách nghĩ

- **Đầu ra quyết định chi phí:** đề yêu cầu **liệt kê** mọi đường, và số đường có thể tới cỡ 2ⁿ⁻². Không thuật toán nào nhanh hơn kích thước đầu ra, nên mục tiêu là sinh mỗi đường đúng một lần, không lãng phí.
- **Câu hỏi then chốt:** làm sao đi qua mọi đường mà không phải lưu từng đường dở dang riêng? Dùng **DFS quay lui**: giữ một ngăn xếp `path` là đường hiện tại, bước sang đỉnh kề, đệ quy, rồi **lùi lại** (bỏ đỉnh vừa thêm) để thử nhánh khác.
- **Vì sao không cần tập `visited`?** Trong đồ thị thường, DFS cần `visited` để tránh lặp vô hạn. Nhưng đồ thị ở đây **không có chu trình**, nên một đường đi không bao giờ quay lại đỉnh cũ và đệ quy luôn dừng. Hơn nữa, ta **muốn** đi qua một đỉnh nhiều lần theo các đường khác nhau, nên đánh dấu `visited` toàn cục sẽ làm mất đường.
- **BFS cũng được:** đưa cả đường dở vào hàng đợi, nhưng tốn bộ nhớ hơn vì lưu nhiều bản sao cùng lúc.
- **Bẫy:** khi tới đích phải lưu **bản sao** của `path`, vì `path` còn tiếp tục thay đổi.

### Kiến thức cần có trước

- Duyệt đồ thị bằng DFS, biểu diễn danh sách kề.
- Khuôn mẫu quay lui (thêm, đệ quy, bỏ), như trong [46. Permutations](09-quay-lui.md#p0046) hay [78. Subsets](09-quay-lui.md#p0078).
- Khái niệm DAG: đồ thị có hướng không chu trình.

### Ý tưởng và sơ đồ

Đồ thị `[[1, 2], [3], [3], []]` và cây đệ quy của DFS:

```mermaid
flowchart TD
    R["dfs(0)<br/>path = [0]"] --> A["dfs(1)<br/>path = [0, 1]"]
    R --> B["dfs(2)<br/>path = [0, 2]"]
    A --> A3(["dfs(3): đích<br/>lưu [0, 1, 3]"])
    B --> B3(["dfs(3): đích<br/>lưu [0, 2, 3]"])
```

Khuôn quay lui tại một đỉnh:

```mermaid
flowchart TD
    U["dfs(u)"] --> Q{"u = n - 1?"}
    Q -- "Có" --> SAVE(["Lưu bản sao path"])
    Q -- "Không" --> L["Với mỗi v kề u"]
    L --> P["path.push(v)"]
    P --> D["dfs(v)"]
    D --> POP["path.pop()"]
    POP --> L
```

### Các bước giải

1. Khởi tạo `path = [0]`, gọi `dfs(0)`.
2. Trong `dfs(u)`: nếu `u` là đỉnh cuối, lưu bản sao `path` rồi quay về.
3. Ngược lại, với mỗi đỉnh kề `v`: thêm `v` vào `path`, gọi `dfs(v)`, rồi bỏ `v`.
4. Trả về danh sách đường đã lưu.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n) trong trường hợp xấu nhất: tối đa 2ⁿ⁻² đường, mỗi đường sao chép mất O(n).
- **Bộ nhớ:** O(n) cho đệ quy và `path`, chưa kể đầu ra.

### Sau bài này bạn nên biết

- Bài **liệt kê tất cả** thường là quay lui; độ phức tạp gắn với kích thước đầu ra.
- Trên DAG không cần `visited` khi liệt kê đường; trên đồ thị có chu trình thì phải đánh dấu các đỉnh **trên đường hiện tại** (và bỏ đánh dấu khi lùi).
- Nếu chỉ cần **đếm** số đường thay vì liệt kê, dùng DP trên DAG (ghi nhớ số đường từ mỗi đỉnh) để tránh bùng nổ.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): phát hiện chu trình trong đồ thị có hướng, bước đầu để biết đồ thị có phải DAG.
- [210. Course Schedule II](#p0210): sắp xếp topo trên DAG.
- [802. Find Eventual Safe States](#p0802): tìm các đỉnh mà mọi đường đi từ đó đều kết thúc, dùng tô màu ba trạng thái.
- [329. Longest Increasing Path in a Matrix](#p0329): DFS có ghi nhớ trên một DAG ngầm.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0802"></a>802. Find Eventual Safe States

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/find-eventual-safe-states/) · [Lời giải 4 ngôn ngữ](../../medium/0802-find-eventual-safe-states/)

### Bài toán hỏi gì

Cho một đồ thị có hướng. Một đỉnh gọi là **an toàn** nếu mọi đường đi xuất phát từ nó đều dừng lại ở một đỉnh không có cạnh ra. Liệt kê các đỉnh an toàn theo thứ tự tăng dần.

### Cách nghĩ

- **Ngây thơ:** từ mỗi đỉnh, duyệt mọi đường đi để xem có đường nào chạy mãi không. Lặp lại cho từng đỉnh thì rất tốn, và đường đi có thể vô hạn nếu có chu trình.
- **Đổi góc nhìn:** một đỉnh *không* an toàn chính là đỉnh có thể đi tới một **chu trình**. Còn đỉnh an toàn thì được định nghĩa đệ quy rất gọn: đỉnh cụt (không có cạnh ra) là an toàn; một đỉnh là an toàn khi **tất cả** các cạnh ra đều dẫn tới đỉnh an toàn.
- Chữ "tất cả" gợi ngay tới **thuật toán Kahn**: đếm số cạnh ra "chưa được xác nhận", đỉnh nào về 0 thì xác nhận an toàn. Muốn lan từ đỉnh cụt ngược về các đỉnh trỏ tới nó, ta cần **đồ thị đảo chiều**.
- Đỉnh nằm trên chu trình (hoặc đi được tới chu trình) không bao giờ có bộ đếm về 0, nên tự nhiên bị loại.
- Cách khác là DFS ba màu (trắng/xám/đen), gặp đỉnh xám là có chu trình. Cách Kahn tránh đệ quy sâu nên an toàn hơn khi n lớn.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề, đảo chiều cạnh.
- Sắp xếp tô-pô bằng hàng đợi (Kahn), như trong [207. Course Schedule](#p0207) và [210. Course Schedule II](#p0210).

### Ý tưởng và sơ đồ

Ví dụ `graph = [[1,2],[2,3],[5],[0],[5],[],[]]`. Đỉnh 0, 1, 3 tạo chu trình 0 → 1 → 3 → 0, nên không an toàn.

```mermaid
flowchart LR
    N0(("0")) --> N1(("1"))
    N0 --> N2(("2"))
    N1 --> N2
    N1 --> N3(("3"))
    N3 --> N0
    N2 --> N5(("5"))
    N4(("4")) --> N5
    N6(("6"))
```

Quá trình "bóc vỏ" từ các đỉnh cụt trên đồ thị đảo chiều:

```mermaid
flowchart TD
    A["Bậc ra: 0:2, 1:2, 2:1, 3:1, 4:1, 5:0, 6:0<br/>Hàng đợi: 5, 6"] --> B["Lấy 5: an toàn<br/>giảm bậc của 2 và 4 về 0"]
    B --> C["Lấy 6: an toàn"]
    C --> D["Lấy 2: an toàn<br/>bậc của 0 còn 1, của 1 còn 1"]
    D --> E["Lấy 4: an toàn"]
    E --> R(["Hàng đợi rỗng<br/>Kết quả [2, 4, 5, 6]"])
```

### Các bước giải

1. Tính bậc ra của mỗi đỉnh và xây danh sách đỉnh trước `preds` (đồ thị đảo).
2. Đưa mọi đỉnh có bậc ra 0 vào hàng đợi.
3. Lấy một đỉnh ra, đánh dấu an toàn; với mỗi đỉnh trước của nó, giảm bậc ra đi 1, nếu về 0 thì đưa vào hàng đợi.
4. Duyệt chỉ số từ nhỏ đến lớn, trả về các đỉnh đã đánh dấu.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi đỉnh vào hàng đợi tối đa một lần, mỗi cạnh được giảm một lần.
- **Bộ nhớ:** O(V + E) cho đồ thị đảo.

### Sau bài này bạn nên biết

- Định nghĩa dạng "**mọi** lựa chọn đều tốt thì tốt" thường giải bằng bộ đếm giảm dần như Kahn; dạng "**có một** lựa chọn tốt" thì lan theo kiểu BFS thường.
- Đảo chiều đồ thị để lan thông tin từ "đích" ngược về "nguồn".
- Đỉnh tự trỏ vào chính nó (khuyên) cũng là một chu trình; cách đếm bậc xử lý đúng mà không cần trường hợp riêng.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): phát hiện chu trình bằng Kahn, nền tảng trực tiếp của bài này.
- [210. Course Schedule II](#p0210): in ra thứ tự tô-pô.
- [797. All Paths From Source to Target](#p0797): duyệt đường đi trên DAG.
- [2050. Parallel Courses III](https://leetcode.com/problems/parallel-courses-iii/): Kahn kết hợp DP trên DAG.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0803"></a>803. Bricks Falling When Hit

**Độ khó:** Khó · **Tag:** Array, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/bricks-falling-when-hit/) · [Lời giải 4 ngôn ngữ](../../hard/0803-bricks-falling-when-hit/)

### Bài toán hỏi gì

Một lưới gồm các viên gạch; viên gạch chỉ đứng vững nếu nối được (qua các ô kề cạnh) tới hàng trên cùng. Lần lượt đập vỡ một số ô; sau mỗi lần đập, mọi viên mất kết nối với hàng trên cùng sẽ rơi mất. Cho biết mỗi lần đập làm rơi bao nhiêu viên.

### Cách nghĩ

- **Ngây thơ:** sau mỗi lần đập, chạy BFS/DFS từ hàng trên cùng để tìm các viên còn đứng, rồi xóa phần còn lại. Mỗi lần O(R·C), với tới 4·10⁴ lần đập thì quá chậm.
- **Khó khăn thật sự:** đây là bài **cắt kết nối**. Union-Find gộp rất nhanh nhưng **không tách được**.
- **Câu hỏi mở khóa:** nếu xem phim **tua ngược** thì sao? Đập vỡ theo chiều xuôi trở thành **đặt gạch lại** theo chiều ngược, tức là chỉ còn phép **gộp**, đúng sở trường của Union-Find.
- Thêm một đỉnh ảo `roof` nối với mọi viên ở hàng 0. Khi đặt lại một viên, thành phần chứa `roof` lớn lên; số viên "được kéo vào" `roof` (trừ chính viên vừa đặt) chính là số viên đã rơi khi đập viên đó theo chiều xuôi.
- Cẩn thận: lần đập vào ô vốn **trống** không làm gì cả, và ta phải nhìn lưới **ban đầu** để biết điều này.

### Kiến thức cần có trước

- Union-Find có gộp theo kích thước và nén đường đi, như trong [721. Accounts Merge](#p0721).
- Kỹ thuật **xử lý ngoại tuyến theo thứ tự ngược** để biến xóa thành thêm.
- Duyệt lưới bốn hướng, như [200. Number of Islands](#p0200).

### Ý tưởng và sơ đồ

Luồng xử lý tổng thể:

```mermaid
flowchart TD
    A["Sao chép lưới, xóa mọi ô bị đập"] --> B["Union-Find cho phần còn lại<br/>hàng 0 nối với roof"]
    B --> C["Duyệt các lần đập từ cuối về đầu"]
    C --> Q{"Ô này ban đầu có gạch?"}
    Q -- "Không" --> Z["Đáp án 0"]
    Q -- "Có" --> D["before = size(roof)<br/>đặt gạch lại, gộp với roof và hàng xóm<br/>after = size(roof)"]
    D --> E["Đáp án max(0, after - before - 1)"]
```

Ví dụ lưới `[[1,0,0,0],[1,1,1,0]]`, đập ô `(1,0)`:

```mermaid
flowchart LR
    S["Sau khi xóa (1,0):<br/>roof gồm (0,0)<br/>(1,1), (1,2) là nhóm riêng"] --> P["Đặt lại (1,0):<br/>gộp với (0,0) và (1,1)"]
    P --> T["roof tăng từ 2 lên 5<br/>5 - 2 - 1 = 2"]
    T --> R(["Lần đập rơi 2 viên"])
```

### Các bước giải

1. Sao chép lưới; đặt mọi ô bị đập thành 0.
2. Tạo Union-Find cho `R·C + 1` phần tử (thêm `roof`). Với mỗi viên còn lại: nếu ở hàng 0 thì gộp với `roof`; gộp với các hàng xóm là gạch.
3. Duyệt các lần đập từ cuối lên đầu. Nếu ô đó trong lưới gốc là 0, đáp án là 0.
4. Ngược lại: ghi `before`, đặt gạch lại, gộp như bước 2 cho riêng ô này, ghi `after`.
5. Đáp án lần đập đó là `max(0, after - before - 1)`; `max` lo trường hợp viên đặt lại không nối được tới `roof`.

### Độ phức tạp

- **Thời gian:** O((R·C + H)·α(R·C)), gần như tuyến tính.
- **Bộ nhớ:** O(R·C).

### Sau bài này bạn nên biết

- Bài toán **xóa dần** mà biết trước mọi thao tác: hãy thử **làm ngược** để thành **thêm dần**.
- Đỉnh ảo (`roof`, "biển", "nguồn") giúp hỏi "có nối với biên không" chỉ bằng một lần `find`.
- Trừ 1 cho chính viên vừa đặt lại, và đừng đếm khi viên đó không chạm tới `roof`.

### Bài nâng cao gợi ý

- [1970. Last Day Where You Can Still Cross](https://leetcode.com/problems/last-day-where-you-can-still-cross/): cũng tua ngược thời gian rồi dùng Union-Find với đỉnh ảo.
- [200. Number of Islands](#p0200): nền tảng duyệt thành phần liên thông trên lưới.
- [778. Swim in Rising Water](#p0778): thêm ô theo thứ tự và dùng Union-Find để biết khi nào hai điểm nối nhau.
- [721. Accounts Merge](#p0721): luyện Union-Find trên dữ liệu không phải lưới.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Matrix, Union-Find)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)

---

## <a id="p0815"></a>815. Bus Routes

**Độ khó:** Khó · **Tag:** Array, Hash Table, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/bus-routes/) · [Lời giải 4 ngôn ngữ](../../hard/0815-bus-routes/)

### Bài toán hỏi gì

Mỗi tuyến xe buýt chạy vòng mãi qua một danh sách bến cố định. Đứng ở một bến xuất phát và chỉ đi bằng xe buýt, tìm số **chuyến xe ít nhất** phải lên để tới bến đích, hoặc -1 nếu không thể.

### Cách nghĩ

- **Đọc kỹ chi phí:** ta đếm số lần **lên xe**, không đếm số bến. Đi dọc một tuyến bao xa cũng miễn phí; chỉ việc đổi sang tuyến khác mới tốn 1. Mọi bước đều có cùng giá 1, nên đây là bài **đường đi ngắn nhất không trọng số**, công cụ chuẩn là **BFS theo tầng**.
- **Chọn đỉnh cho đúng:** nếu coi mỗi bến là một đỉnh và nối mọi cặp bến cùng tuyến, một tuyến dài L sinh ra O(L²) cạnh; tổng có thể lên hàng trăm triệu. Cạnh đó cũng không mang đúng chi phí (đi qua hai bến cùng tuyến vẫn chỉ là một chuyến).
- **Quan sát then chốt:** hãy để **mỗi tầng BFS là một chuyến xe**. Từ các bến của tầng hiện tại, lên mọi tuyến chưa dùng đi qua bến đó, đi hết tuyến; mọi bến mới gặp trên tuyến thuộc tầng kế tiếp. Cần một bảng băm `bến → các tuyến đi qua` để biết được lên tuyến nào.
- **Vì sao nhanh:** một tuyến đã lên rồi thì lên lại không bao giờ tốt hơn (BFS đã gặp nó ở tầng sớm nhất), nên **đánh dấu tuyến đã dùng** và chỉ quét mỗi tuyến một lần. Tổng công việc tuyến tính theo tổng độ dài các tuyến.
- **Bẫy:** nếu bến xuất phát trùng bến đích thì đáp án là 0, kể cả khi bến đó không thuộc tuyến nào.

### Kiến thức cần có trước

- BFS theo tầng để tìm đường ngắn nhất khi mọi cạnh có giá như nhau, như [127. Word Ladder](#p0127).
- Bảng băm ánh xạ một giá trị sang danh sách (chỉ mục ngược).
- Ý tưởng mô hình hoá lại đồ thị: chọn cái gì làm đỉnh để cạnh mang đúng chi phí.

### Ý tưởng và sơ đồ

Với tuyến 0 = `[1, 2, 7]`, tuyến 1 = `[3, 6, 7]`, đi từ bến 1 tới bến 6. Đồ thị hai phía bến–tuyến cho thấy đường đi xen kẽ:

```mermaid
flowchart LR
    S1["Bến 1"] --> R0["Tuyến 0<br/>(chuyến thứ 1)"]
    R0 --> S2["Bến 2"]
    R0 --> S7["Bến 7"]
    S7 --> R1["Tuyến 1<br/>(chuyến thứ 2)"]
    R1 --> S3["Bến 3"]
    R1 --> S6(["Bến 6: đích"])
```

Mỗi lần đi từ "bến" sang "tuyến" là một lần lên xe. Các tầng BFS:

```mermaid
flowchart TD
    L0["Tầng 0: bến {1}"] --> L1["rides = 1: lên tuyến 0<br/>gặp bến 2, 7"]
    L1 --> L2["rides = 2: từ bến 7 lên tuyến 1<br/>(tuyến 0 đã dùng, bỏ qua)"]
    L2 --> F(["gặp bến 6 = đích, trả về 2"])
```

### Các bước giải

1. Nếu `source == target`, trả về 0.
2. Xây bảng `bến → danh sách tuyến` từ mọi tuyến.
3. BFS từ `source`; đầu mỗi tầng tăng `rides` thêm 1.
4. Với mỗi bến trong tầng, với mỗi tuyến chưa dùng qua bến đó: đánh dấu đã dùng, quét các bến của tuyến; gặp đích thì trả về `rides`, bến chưa thấy thì đưa vào tầng sau.
5. Hàng đợi rỗng mà chưa tới đích thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(S), với S là tổng số bến trên mọi tuyến: mỗi tuyến được quét một lần, danh sách tuyến của mỗi bến được đọc một lần.
- **Bộ nhớ:** O(S) cho bảng chỉ mục, các tập đã thăm và hàng đợi.

### Sau bài này bạn nên biết

- Khi chi phí tính theo "số lần chuyển nhóm" chứ không theo số bước, hãy BFS **trên các nhóm** (hoặc trên đồ thị hai phía phần tử–nhóm).
- Đánh dấu **nhóm đã mở rộng** để tránh quét lại, biến bài O(S²) thành O(S).
- Luôn xét trường hợp xuất phát trùng đích trước khi chạy tìm kiếm.

### Bài nâng cao gợi ý

- [1345. Jump Game IV](https://leetcode.com/problems/jump-game-iv/): các vị trí cùng giá trị tạo thành nhóm; cũng phải "xoá nhóm sau khi dùng" để BFS không bị O(n²).
- [909. Snakes and Ladders](https://leetcode.com/problems/snakes-and-ladders/): BFS theo số lượt đi trên một mô hình đồ thị phải tự dựng.
- [787. Cheapest Flights Within K Stops](#p0787): thêm trọng số và giới hạn số chặng, phải chuyển sang Bellman-Ford hoặc Dijkstra có trạng thái.

### Bài liên quan (cùng tag)

- [690. Employee Importance](#p0690) (Array, Breadth-First Search, Hash Table)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Hash Table)
- [752. Open the Lock](#p0752) (Array, Breadth-First Search, Hash Table)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Hash Table)
- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array, Hash Table)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table)

---

## <a id="p0827"></a>827. Making A Large Island

**Độ khó:** Khó · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/making-a-large-island/) · [Lời giải 4 ngôn ngữ](../../hard/0827-making-a-large-island/)

### Bài toán hỏi gì

Trên lưới n × n gồm đất (1) và nước (0), được phép biến **tối đa một** ô nước thành đất. Tìm diện tích lớn nhất của một hòn đảo (các ô đất nối nhau theo 4 hướng) có thể có sau đó.

### Cách nghĩ

- **Ngây thơ:** thử lật từng ô nước rồi đo lại đảo lớn nhất bằng DFS: O(n²) ô nước × O(n²) mỗi lần đo = O(n⁴). Với n = 500 là quá chậm.
- **Quan sát then chốt:** lật một ô chỉ **nối các đảo chạm vào ô đó** (tối đa 4 đảo). Diện tích mới = 1 + tổng diện tích các đảo láng giềng. Diện tích các đảo **không đổi** giữa các lần thử, nên chỉ cần tính **một lần**.
- **Hai pha:**
  1. Loang (flood fill) để gán cho mỗi đảo một mã số, ghi mã vào từng ô và lưu `size[mã]`.
  2. Với mỗi ô nước, xem mã của 4 ô kề, **loại trùng**, rồi cộng diện tích.
- **Bẫy loại trùng:** một đảo hình chữ U có thể chạm ô nước từ hai, ba phía; nếu cộng hai lần sẽ sai. Dùng tập nhỏ để gom các mã khác nhau.
- **Trường hợp biên:** lưới toàn đất thì không có ô nào để lật, đáp án là n²; lưới toàn nước thì đáp án là 1.
- Loang bằng **ngăn xếp tường minh**: một đảo có thể tới 250.000 ô, đệ quy sẽ tràn ngăn xếp. Union-Find cũng làm được pha 1.

### Kiến thức cần có trước

- Loang trên lưới bằng DFS hoặc BFS, như [200. Number of Islands](#p0200).
- Tính diện tích đảo, như [695. Max Area of Island](#p0695).
- Tập băm nhỏ để loại trùng; tùy chọn: Union-Find.

### Ý tưởng và sơ đồ

Lưới `[[1,1,0],[1,0,1],[0,1,1]]` có hai đảo: A (3 ô, góc trên trái) và B (3 ô, góc dưới phải). Ô giữa chạm A hai lần và B hai lần:

```mermaid
flowchart TD
    G["Pha 1: gán mã<br/>A: 3 ô, B: 3 ô"] --> W["Pha 2: ô nước (1,1)<br/>láng giềng: A, A, B, B"]
    W --> D["Loại trùng: {A, B}"]
    D --> R(["1 + 3 + 3 = 7"])
```

Quy trình tổng thể:

```mermaid
flowchart LR
    S["Lưới"] --> P1["Loang từng đảo<br/>label[ô] = mã<br/>size[mã] = diện tích"]
    P1 --> B0["best = đảo lớn nhất"]
    B0 --> P2["Với mỗi ô nước:<br/>tập mã của 4 ô kề"]
    P2 --> U["best = max(best, 1 + tổng size)"]
    U --> E(["Trả về best"])
```

### Các bước giải

1. Duyệt lưới; gặp ô đất chưa gán mã thì loang bằng ngăn xếp, gán mã mới cho cả đảo và đếm diện tích.
2. Khởi tạo `best` bằng diện tích đảo lớn nhất (0 nếu không có đảo).
3. Với mỗi ô nước, gom các mã khác nhau của 4 ô kề, tính `1 + tổng diện tích` và cập nhật `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi ô được gán mã một lần, mỗi ô nước xét 4 ô kề.
- **Bộ nhớ:** O(n²) cho mảng mã và ngăn xếp loang.

### Sau bài này bạn nên biết

- Khi phải thử nhiều thay đổi nhỏ trên cùng một cấu trúc, hãy **tiền xử lý** những gì không đổi (mã thành phần, kích thước) để mỗi lần thử chỉ tốn O(1).
- Gộp thông tin từ láng giềng phải **loại trùng** theo mã thành phần.
- Nhớ các trường hợp biên: toàn đất (không có gì để lật) và toàn nước.

### Bài nâng cao gợi ý

- [695. Max Area of Island](#p0695): bước nền của pha 1, tính diện tích từng đảo.
- [934. Shortest Bridge](https://leetcode.com/problems/shortest-bridge/): loang đánh dấu một đảo rồi BFS đa nguồn để nối với đảo kia.
- [1568. Minimum Number of Days to Disconnect Island](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/): câu hỏi ngược lại, bớt đất để chia cắt đảo.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Union-Find)

---

## <a id="p0834"></a>834. Sum of Distances in Tree

**Độ khó:** Khó · **Tag:** Dynamic Programming, Tree, Depth-First Search, Graph Theory, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-distances-in-tree/) · [Lời giải 4 ngôn ngữ](../../hard/0834-sum-of-distances-in-tree/)

### Bài toán hỏi gì

Cho một cây vô hướng `n` đỉnh đánh số `0..n-1`. Với **mỗi** đỉnh, tính tổng khoảng cách (số cạnh) từ nó tới tất cả các đỉnh còn lại.

### Cách nghĩ

- **Ngây thơ:** chạy BFS/DFS từ từng đỉnh, mỗi lần O(n), tổng O(n²). Với `n = 3 · 10⁴` là gần 10⁹ bước, quá chậm.
- **Tính được cho một gốc:** chọn gốc 0. Đi từ dưới lên, mỗi đỉnh `u` biết `size[u]` (số đỉnh trong cây con) và `down[u]` (tổng khoảng cách từ `u` tới các đỉnh trong cây con của nó). Khi gộp con `c` vào cha `p`, mọi đỉnh dưới `c` xa `p` hơn xa `c` đúng một cạnh, nên `down[p] += down[c] + size[c]`. Vậy `ans[0] = down[0]` có trong O(n).
- **Câu hỏi then chốt:** đã có đáp án cho `p`, đáp án cho con `c` khác bao nhiêu? Khi dời "điểm nhìn" qua cạnh `p — c`:
  - `size[c]` đỉnh nằm phía `c` mỗi đỉnh **gần hơn** 1;
  - `n - size[c]` đỉnh còn lại mỗi đỉnh **xa hơn** 1.
  - Vậy `ans[c] = ans[p] - size[c] + (n - size[c])`.
- Đây là kỹ thuật **đổi gốc** (re-rooting): một lượt từ dưới lên để có thông tin cây con, một lượt từ trên xuống để "chuyển gốc" qua từng cạnh với chi phí O(1).
- Cây có thể là một đường thẳng dài 3 · 10⁴ đỉnh, nên dùng ngăn xếp tự quản thay cho đệ quy để tránh tràn ngăn xếp gọi hàm.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách kề, DFS lặp bằng ngăn xếp.
- DP trên cây từ dưới lên (kích thước cây con), như ở [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) hay [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124).
- Thứ tự duyệt sao cho cha đứng trước con (và đảo ngược để con đứng trước cha).

### Ý tưởng và sơ đồ

Cây ví dụ: `0 — 1`, `0 — 2`, `2 — 3`, `2 — 4`, `2 — 5`. Lượt 1 (từ dưới lên, gốc 0):

```mermaid
flowchart TD
    N0["0<br/>size 6, down 8"] --> N1["1<br/>size 1, down 0"]
    N0 --> N2["2<br/>size 4, down 3"]
    N2 --> N3["3<br/>size 1, down 0"]
    N2 --> N4["4<br/>size 1, down 0"]
    N2 --> N5["5<br/>size 1, down 0"]
```

`down[2] = 3 · (0 + 1) = 3`, `down[0] = (0 + 1) + (3 + 4) = 8`, nên `ans[0] = 8`.

Lượt 2 (từ trên xuống), dời gốc qua từng cạnh:

```mermaid
flowchart LR
    A0["ans[0] = 8"] -- "sang 1: -1 + 5" --> A1["ans[1] = 12"]
    A0 -- "sang 2: -4 + 2" --> A2["ans[2] = 6"]
    A2 -- "sang 3: -1 + 5" --> A3["ans[3] = 10"]
    A2 -- "sang 4: -1 + 5" --> A4["ans[4] = 10"]
    A2 -- "sang 5: -1 + 5" --> A5["ans[5] = 10"]
```

Ví dụ khi sang đỉnh 2: bốn đỉnh `{2, 3, 4, 5}` gần hơn 1, hai đỉnh `{0, 1}` xa hơn 1, nên `8 - 4 + 2 = 6`.

### Các bước giải

1. Dựng danh sách kề từ các cạnh.
2. DFS lặp từ 0, ghi `parent` và danh sách `order` trong đó mỗi đỉnh đứng sau cha.
3. Duyệt `order` ngược: với đỉnh `u` có cha `p`, `size[p] += size[u]` và `down[p] += down[u] + size[u]`.
4. `ans[0] = down[0]`; duyệt `order` xuôi: `ans[u] = ans[p] - size[u] + (n - size[u])`.
5. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt qua cây.
- **Bộ nhớ:** O(n) cho danh sách kề và các mảng.

### Sau bài này bạn nên biết

- **Đổi gốc** là mẫu chuẩn khi cần "một đáp án cho mỗi đỉnh làm gốc": tính trọn cho một gốc, rồi tìm công thức chuyển đáp án qua một cạnh.
- Công thức chuyển thường chỉ cần kích thước cây con: phía nào gần hơn, phía nào xa hơn.
- Một danh sách thứ tự DFS dùng được cho cả hai chiều: ngược cho DP từ dưới lên, xuôi cho truyền từ trên xuống.
- Tổng lớn nhất cỡ `n²/2`, vẫn vừa số nguyên 32 bit; với ràng buộc lớn hơn hãy dùng 64 bit.

### Bài nâng cao gợi ý

- [310. Minimum Height Trees](#p0310): tìm gốc tốt nhất; giải được bằng bóc lá hoặc đổi gốc.
- [2581. Count Number of Possible Root Nodes](https://leetcode.com/problems/count-number-of-possible-root-nodes/): đổi gốc với số dự đoán đúng thay cho khoảng cách.
- [2858. Minimum Edge Reversals So Every Node Is Reachable](https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/): đổi gốc trên cây có hướng cạnh.
- [979. Distribute Coins in Binary Tree](https://leetcode.com/problems/distribute-coins-in-binary-tree/): DP từ dưới lên, mỗi cạnh đóng góp theo "dòng chảy" qua nó.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](13-cay-nhi-phan.md#p0337) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [329. Longest Increasing Path in a Matrix](#p0329) (Depth-First Search, Dynamic Programming, Graph Theory)
- [508. Most Frequent Subtree Sum](13-cay-nhi-phan.md#p0508) (DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](13-cay-nhi-phan.md#p0543) (DP on Trees, Depth-First Search, Tree)
- [563. Binary Tree Tilt](13-cay-nhi-phan.md#p0563) (DP on Trees, Depth-First Search, Tree)

---

## <a id="p0839"></a>839. Similar String Groups

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find · [Đề bài trên LeetCode](https://leetcode.com/problems/similar-string-groups/) · [Lời giải 4 ngôn ngữ](../../hard/0839-similar-string-groups/)

### Bài toán hỏi gì

Cho một danh sách từ, tất cả là **hoán vị chữ cái** (anagram) của nhau. Hai từ gọi là "tương tự" nếu chúng bằng nhau hoặc đổi chỗ đúng hai chữ cái của từ này thì được từ kia. Các từ nối với nhau qua một chuỗi cặp tương tự thuộc cùng một nhóm. Đếm số nhóm.

### Cách nghĩ

- **Nhận dạng mô hình:** "nối qua một chuỗi quan hệ" là dấu hiệu của **thành phần liên thông**. Mỗi từ là một đỉnh, mỗi cặp tương tự là một cạnh, và đáp án là số thành phần liên thông.
- **Câu hỏi then chốt 1: kiểm tra tương tự thế nào cho rẻ?** Không cần thử mọi phép đổi chỗ. Vì hai từ là anagram của nhau, chúng tương tự khi và chỉ khi khác nhau ở đúng **0 hoặc 2** vị trí: nếu khác ở đúng hai vị trí `i`, `j` thì (do cùng tập chữ) bắt buộc `a[i] = b[j]` và `a[j] = b[i]`, một phép đổi chỗ là xong. Khác ở 1 vị trí là không thể với anagram, khác ở 3 trở lên thì một phép đổi không đủ. Dừng sớm khi đếm vượt 2.
- **Câu hỏi then chốt 2: dựng cạnh thế nào?** Có hai hướng: so mọi cặp từ (O(n² · m)) hoặc từ mỗi từ sinh mọi phép đổi chỗ rồi tra bảng băm (O(n · m³)). Với số từ vừa phải và từ có thể dài, so cặp đơn giản và an toàn.
- **Gộp nhóm:** dùng **union-find**. Mỗi lần hợp nhất hai tập khác nhau, số nhóm giảm 1. Mẹo tiết kiệm: nếu hai từ đã chung gốc thì khỏi so sánh chúng.

### Kiến thức cần có trước

- Union-find với nén đường đi.
- Đếm thành phần liên thông, như [200. Number of Islands](#p0200) hay [547. Number of Provinces](#p0547).
- Khái niệm anagram ([49. Group Anagrams](01-mang-va-bang-bam.md#p0049)).

### Ý tưởng và sơ đồ

Với `["tars", "rats", "arts", "star"]`:

```mermaid
flowchart LR
    T["tars"] -- "khác 2 vị trí" --- R["rats"]
    R -- "khác 2 vị trí" --- A["arts"]
    S["star"]
```

`tars` và `arts` khác 3 vị trí nhưng vẫn cùng nhóm nhờ đi qua `rats`. `star` khác mọi từ còn lại ở 4 vị trí nên đứng riêng: có 2 nhóm.

Phép kiểm tra tương tự:

```mermaid
flowchart TD
    S["So từng vị trí của a và b"] --> D{"Số vị trí khác > 2?"}
    D -- "Có" --> F(["Không tương tự, dừng sớm"])
    D -- "Không, hết chuỗi" --> Q{"diff == 0 hoặc diff == 2?"}
    Q -- "Có" --> T(["Tương tự: hợp nhất hai tập"])
    Q -- "Không" --> F
```

### Các bước giải

1. Khởi tạo union-find với `n` tập riêng, `groups = n`.
2. Với mọi cặp `i < j`: tìm gốc `ri`, `rj`; nếu khác nhau và hai từ tương tự thì hợp nhất, `groups--`.
3. Trả về `groups`.

### Độ phức tạp

- **Thời gian:** O(n² · m), `m` là độ dài từ; các thao tác union-find gần như hằng số.
- **Bộ nhớ:** O(n) cho mảng cha.

### Sau bài này bạn nên biết

- "Nhóm theo quan hệ bắc cầu" = thành phần liên thông; union-find hoặc DFS/BFS đều giải được.
- Tận dụng điều kiện đặc biệt của đề (ở đây: mọi từ là anagram) để rút gọn phép kiểm tra cạnh.
- Hai cách dựng đồ thị ngầm: so mọi cặp, hoặc sinh hàng xóm rồi tra bảng băm. Chọn theo kích thước `n` và `m`.
- Bỏ qua cặp đã cùng tập là tối ưu nhỏ nhưng hiệu quả khi nhóm lớn.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm thành phần liên thông từ ma trận kề.
- [721. Accounts Merge](#p0721): union-find với khóa là chuỗi, cần gom kết quả theo nhóm.
- [854. K-Similar Strings](#p0854): số phép đổi chỗ ít nhất giữa hai anagram, giải bằng BFS.
- [990. Satisfiability of Equality Equations](https://leetcode.com/problems/satisfiability-of-equality-equations/): union-find cho quan hệ bằng nhau, rồi kiểm tra mâu thuẫn.

### Bài liên quan (cùng tag)

- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table, String, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Union-Find)
- [690. Employee Importance](#p0690) (Array, Breadth-First Search, Depth-First Search, Hash Table)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Union-Find)

---

## <a id="p0841"></a>841. Keys and Rooms

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/keys-and-rooms/) · [Lời giải 4 ngôn ngữ](../../medium/0841-keys-and-rooms/)

### Bài toán hỏi gì

Có `n` phòng đánh số `0 .. n-1`, chỉ phòng 0 mở sẵn. Trong mỗi phòng có một số chìa khóa mở các phòng khác. Hỏi bắt đầu từ phòng 0, ta có vào được tất cả các phòng hay không.

### Cách nghĩ

- **Đừng bị lừa bởi câu chuyện:** "phòng", "chìa khóa", "mở cửa" nghe như mô phỏng, nhưng hãy dịch sang ngôn ngữ đồ thị. Mỗi phòng là một **đỉnh**; chìa khóa mở phòng `k` nằm trong phòng `r` là một **cạnh có hướng** `r → k`.
- **Câu hỏi thật sự:** "mọi đỉnh có **đi tới được** từ đỉnh 0 không?". Đây là bài toán **tính liên thông/khả năng đến được (reachability)**, lời giải chuẩn là một lần DFS hoặc BFS.
- **Thứ tự có quan trọng không?** Không. Chìa đã nhặt thì dùng mãi được, không bị mất, nên tập phòng vào được chỉ lớn dần. Vì vậy không cần thử nhiều thứ tự hay quay lui; một lần duyệt là đủ.
- **Chi phí:** mỗi phòng được xét một lần, mỗi chìa khóa được nhìn một lần: O(n + k). Không có cách nào nhanh hơn vì ta phải đọc hết dữ liệu.
- Mẹo nhỏ: đếm số phòng đã đánh dấu trong lúc duyệt, cuối cùng so với `n`, khỏi phải quét lại mảng.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề (ở đây đề cho sẵn).
- DFS/BFS với mảng `seen` để không thăm lại đỉnh, như trong [133. Clone Graph](#p0133) hay [200. Number of Islands](#p0200).
- Ngăn xếp (stack) để viết DFS không đệ quy.

### Ý tưởng và sơ đồ

Ví dụ `rooms = [[1, 3], [3, 0, 1], [2], [0]]`: đồ thị có hướng như sau. Phòng 2 chỉ có cạnh **đi ra** (tới chính nó), không phòng nào giữ chìa của nó.

```mermaid
flowchart LR
    R0(["Phòng 0"]) --> R1["Phòng 1"]
    R0 --> R3["Phòng 3"]
    R1 --> R3
    R1 --> R0
    R3 --> R0
    R2["Phòng 2<br/>(không ai có chìa)"] --> R2
```

DFS bằng ngăn xếp từ phòng 0:

```mermaid
flowchart TD
    S["seen = {0}, stack = [0]"] --> A["pop 0: chìa 1, 3<br/>seen = {0, 1, 3}, stack = [1, 3]"]
    A --> B["pop 3: chìa 0 đã thấy"]
    B --> C["pop 1: chìa 3, 0, 1 đều đã thấy"]
    C --> D{"stack rỗng<br/>đếm = 3 = n?"}
    D -- "Không (3 < 4)" --> F(["false"])
```

### Các bước giải

1. Đánh dấu phòng 0 đã thấy, đẩy 0 vào ngăn xếp, `count = 1`.
2. Lấy một phòng ra khỏi ngăn xếp; với mỗi chìa khóa mở phòng chưa thấy: đánh dấu, tăng `count`, đẩy phòng đó vào ngăn xếp.
3. Lặp tới khi ngăn xếp rỗng.
4. Trả về `count == n`.

### Độ phức tạp

- **Thời gian:** O(n + k), với k là tổng số chìa khóa: mỗi phòng vào ngăn xếp tối đa một lần, mỗi chìa được xét một lần.
- **Bộ nhớ:** O(n) cho mảng `seen` và ngăn xếp.

### Sau bài này bạn nên biết

- Kỹ năng quan trọng nhất là **nhận ra đồ thị ẩn**: khi có các "trạng thái" và "cách đi từ trạng thái này sang trạng thái khác", hãy nghĩ tới đỉnh và cạnh.
- Bài "có đi tới được hết không" = một lần DFS/BFS + đếm. Không cần thuật toán phức tạp hơn.
- Đánh dấu `seen` **ngay khi đẩy vào** ngăn xếp (không phải khi lấy ra) để một phòng không bị đẩy nhiều lần.
- Với đồ thị có hướng, "đi tới được từ 0" khác với "liên thông mạnh"; ở đây chỉ cần chiều đi ra từ 0.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm số thành phần liên thông, chạy DFS từ mỗi đỉnh chưa thăm.
- [1971. Find if Path Exists in Graph](https://leetcode.com/problems/find-if-path-exists-in-graph/): cùng ý tưởng đến được, nhưng phải tự dựng danh sách kề từ danh sách cạnh.
- [207. Course Schedule](#p0207): đồ thị có hướng, lần này phải phát hiện chu trình.
- [847. Shortest Path Visiting All Nodes](#p0847): không chỉ hỏi đến được, mà hỏi đường ngắn nhất đi qua mọi đỉnh.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0843"></a>843. Guess the Word

**Độ khó:** Khó · **Tag:** Array, Math, String, Minimax, Interactive, Game Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/guess-the-word/) · [Lời giải 4 ngôn ngữ](../../hard/0843-guess-the-word/)

### Bài toán hỏi gì

Một từ bí mật nằm trong danh sách các từ khác nhau, cùng độ dài. Ta chỉ được hỏi qua đối tượng `Master`: `master.guess(word)` cho biết `word` trùng với từ bí mật ở bao nhiêu **vị trí** (hoặc `-1` nếu từ không có trong danh sách). Hãy đoán trúng từ bí mật mà không vượt quá số lần hỏi cho phép. Hàm không trả về gì; trình chấm chỉ xem ta có đoán trúng kịp hay không.

### Cách nghĩ

- **Ngây thơ 1:** đoán lần lượt từng từ. Với 100 từ và 10 lượt thì gần như chắc chắn thua.
- **Ngây thơ 2:** đoán một từ, rồi **lọc**: giữ lại những từ trùng với từ vừa đoán đúng bằng số vị trí mà `Master` trả lời (vì từ bí mật chắc chắn có tính chất đó). Lọc là ý đúng, nhưng nếu luôn đoán "từ đầu tiên còn lại" thì vẫn có thể thua. Với từ ngẫu nhiên, hai từ thường trùng **0** vị trí, nên câu trả lời "0" xuất hiện rất hay và chỉ loại được khoảng 20% danh sách.
- **Câu hỏi then chốt:** *đoán từ nào để dù câu trả lời là gì, số ứng viên còn lại cũng ít nhất?* Đây là tư duy **minimax** của trò chơi hai người: ta chọn nước đi, "đối thủ" (từ bí mật) chọn câu trả lời tệ nhất cho ta.
- Với mỗi từ thăm dò `w`, chia các ứng viên thành nhóm theo số vị trí trùng với `w` (0 đến 6). Nếu từ bí mật nằm trong nhóm lớn nhất, đó là số ứng viên còn lại. Chọn `w` có **nhóm lớn nhất nhỏ nhất**.
- **Mẹo mở rộng:** từ thăm dò không nhất thiết phải là ứng viên; một từ đã bị loại đôi khi chia nhóm tốt hơn. Khi hòa, ưu tiên ứng viên vì nó có thể chính là đáp án. Khi chỉ còn hai ứng viên thì cứ đoán thẳng.
- Lời giải này **tất định** (luôn chọn từ tốt nhất đầu tiên theo thứ tự danh sách), nên chạy lại cho cùng kết quả, rất tiện khi kiểm thử.

### Kiến thức cần có trước

- Bài tương tác (interactive): gọi API được cho sẵn thay vì đọc hết dữ liệu, như [374. Guess Number Higher or Lower](08-tim-kiem-nhi-phan.md#p0374).
- Đếm số vị trí trùng nhau giữa hai chuỗi cùng độ dài.
- Ý niệm minimax: tối ưu cho trường hợp xấu nhất.

### Ý tưởng và sơ đồ

Một lượt chơi là một vòng lặp "chọn từ thăm dò, hỏi, lọc":

```mermaid
flowchart TD
    C["candidates = mọi từ"] --> P["Với mỗi từ w có thể thăm dò:<br/>đếm ứng viên theo số vị trí trùng với w"]
    P --> M["Chọn w có nhóm lớn nhất nhỏ nhất<br/>(hòa thì ưu tiên ứng viên)"]
    M --> G["m = master.guess(w)"]
    G --> Q{"m bằng độ dài từ?"}
    Q -- "Có" --> W(["Đoán trúng, dừng"])
    Q -- "Không" --> F["Giữ các ứng viên khác w<br/>trùng với w đúng m vị trí"]
    F --> P
```

Ví dụ với các từ `acckzz, ccbazz, eiowzz, abcczz` (bí mật `acckzz`). Số vị trí trùng giữa các từ:

```mermaid
flowchart LR
    A["acckzz"] -- "3" --> B["ccbazz"]
    A -- "2" --> E["eiowzz"]
    A -- "4" --> D["abcczz"]
    B -- "2" --> E
    B -- "2" --> D
    E -- "2" --> D
```

Thăm dò `acckzz` chia ba ứng viên còn lại thành ba nhóm một phần tử (trùng 3, 2, 4), nhóm lớn nhất chỉ là 1, nên nó được chọn và đoán trúng ngay lượt đầu.

### Các bước giải

1. `candidates` = toàn bộ danh sách.
2. Chọn từ thăm dò trong toàn bộ danh sách (hoặc trong `candidates` khi còn tối đa hai): với mỗi từ, đếm ứng viên theo số vị trí trùng, lấy nhóm lớn nhất; giữ từ có giá trị này nhỏ nhất, hòa thì ưu tiên ứng viên.
3. Gọi `master.guess`; nếu kết quả bằng độ dài từ thì dừng.
4. Giữ lại các ứng viên khác từ thăm dò và trùng với nó đúng số vị trí nhận được; lặp lại.

### Độ phức tạp

- **Thời gian:** O(g · n · c · L) với `g` số lần đoán, `n` số từ, `c` số ứng viên còn lại, `L` độ dài từ; tệ nhất O(g · n² · L), rất nhỏ với `n ≤ 100`.
- **Bộ nhớ:** O(n) cho danh sách ứng viên.

### Sau bài này bạn nên biết

- Mỗi câu trả lời là một **bộ lọc**: giữ đúng những phương án còn nhất quán với mọi câu trả lời đã nhận.
- **Minimax** chọn nước đi tốt nhất cho trường hợp xấu nhất; dùng được ở mọi trò đoán (Mastermind, Bulls and Cows).
- Một câu hỏi tốt là câu hỏi **chia đều** các khả năng, không nhất thiết là câu hỏi có thể trúng ngay.
- Bài tương tác cần lời giải tất định hoặc đủ chắc chắn: phụ thuộc may rủi thì có lúc vượt quá giới hạn lượt hỏi.

### Bài nâng cao gợi ý

- [375. Guess Number Higher or Lower II](10-quy-hoach-dong.md#p0375): minimax có chi phí, giải bằng quy hoạch động trên khoảng.
- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299): cách tính câu trả lời của một trò đoán tương tự, nền tảng để viết bộ lọc.
- [374. Guess Number Higher or Lower](08-tim-kiem-nhi-phan.md#p0374): bài tương tác đơn giản nhất, mỗi câu trả lời chia đôi không gian tìm kiếm.

### Bài liên quan (cùng tag)

- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Game Theory, Math, Minimax)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Array, Game Theory, Math, Minimax)
- [292. Nim Game](05-toan-va-bit.md#p0292) (Game Theory, Math, Minimax)
- [375. Guess Number Higher or Lower II](10-quy-hoach-dong.md#p0375) (Game Theory, Math, Minimax)
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539) (Array, Math, String)
- [810. Chalkboard XOR Game](05-toan-va-bit.md#p0810) (Array, Game Theory, Math)

---

## <a id="p0847"></a>847. Shortest Path Visiting All Nodes

**Độ khó:** Khó · **Tag:** Dynamic Programming, Bit Manipulation, Breadth-First Search, Graph Theory, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-path-visiting-all-nodes/) · [Lời giải 4 ngôn ngữ](../../hard/0847-shortest-path-visiting-all-nodes/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng liên thông có tối đa 12 đỉnh. Tìm độ dài (số cạnh) của đường đi ngắn nhất ghé qua **mọi** đỉnh ít nhất một lần. Được bắt đầu và kết thúc ở bất kỳ đâu, được đi lại đỉnh và cạnh cũ.

### Cách nghĩ

- **Thử BFS thông thường:** BFS trên đỉnh tìm đường ngắn nhất giữa hai đỉnh, nhưng ở đây ta **được phép và thường phải** quay lại đỉnh cũ (ví dụ đồ thị hình sao: đi từ lá này sang lá khác phải qua tâm nhiều lần). Nếu đánh dấu `visited` theo đỉnh, BFS sẽ cấm những bước cần thiết.
- **Câu hỏi then chốt:** "đứng ở đỉnh `u`" chưa đủ mô tả tình hình. Hai lần đứng ở `u` với tập đỉnh đã ghé khác nhau là hai tình huống khác nhau. **Trạng thái thật** là cặp `(đỉnh hiện tại, tập đỉnh đã ghé)`.
- **Vì sao làm được:** n ≤ 12, nên tập đỉnh là một **bitmask** 12 bit, có 2¹² = 4096 tập. Tổng số trạng thái ≤ 12 · 4096 ≈ 49 000, rất nhỏ.
- **Vì sao BFS:** mỗi bước đi tốn đúng 1, nên BFS trên đồ thị trạng thái cho đường ngắn nhất. Trạng thái đích là bất kỳ `(u, mask)` nào có `mask` đủ mọi bit.
- **Điểm xuất phát tự do:** thay vì chạy BFS n lần, đưa **cả n trạng thái** `(v, {v})` vào hàng đợi ở khoảng cách 0. Đây là BFS **nhiều nguồn**; lần đầu chạm trạng thái đầy đủ chính là đáp án tối ưu trên mọi điểm xuất phát.
- Liên hệ: đây là phiên bản "đường đi Hamilton cho phép lặp", họ hàng của bài người du lịch (TSP); DP trên bitmask là công cụ chuẩn khi n nhỏ.

### Kiến thức cần có trước

- BFS theo từng tầng cho đường ngắn nhất trên đồ thị không trọng số, như trong [127. Word Ladder](#p0127).
- Thao tác bit: `1 << v`, `mask | (1 << v)`, kiểm tra `mask == (1 << n) - 1`.
- Ý tưởng "mở rộng trạng thái": thêm thông tin vào đỉnh để bài toán trở lại dạng BFS chuẩn.

### Ý tưởng và sơ đồ

Đồ thị hình sao `[[1, 2, 3], [0], [0], [0]]`: tâm 0, ba lá 1, 2, 3. Một đường tối ưu dài 4.

```mermaid
flowchart LR
    S1["(1, {1})"] -- "1" --> A["(0, {0,1})"]
    A -- "2" --> B["(2, {0,1,2})"]
    B -- "3" --> C["(0, {0,1,2})"]
    C -- "4" --> D(["(3, {0,1,2,3})<br/>đủ mọi đỉnh"])
```

Lưu ý `(0, {0,1})` và `(0, {0,1,2})` là **hai trạng thái khác nhau** dù cùng đứng ở đỉnh 0: đó là lý do ta được quay lại tâm.

Vòng BFS trên trạng thái:

```mermaid
flowchart TD
    I["Hàng đợi: (v, 1 << v) với mọi v<br/>steps = 0"] --> L["steps++<br/>xử lý cả tầng hiện tại"]
    L --> P["Lấy (u, mask)<br/>với mỗi w kề u"]
    P --> N["nmask = mask | (1 << w)"]
    N --> Q{"nmask đủ mọi bit?"}
    Q -- "Có" --> R(["Trả về steps"])
    Q -- "Không" --> S{"(w, nmask) đã thấy?"}
    S -- "Chưa" --> PUSH["Đánh dấu, đưa vào tầng sau"] --> P
    S -- "Rồi" --> P
```

### Các bước giải

1. Nếu chỉ có một đỉnh, trả về 0.
2. Tạo bảng `seen[n][2ⁿ]`; đưa mọi `(v, 1 << v)` vào hàng đợi và đánh dấu.
3. BFS theo tầng, đếm số tầng `steps`. Với mỗi trạng thái `(u, mask)` và đỉnh kề `w`, tính `nmask`.
4. Nếu `nmask` đầy đủ, trả về `steps`; nếu chưa thấy `(w, nmask)` thì đánh dấu và đưa vào hàng đợi.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n²): có n · 2ⁿ trạng thái, mỗi trạng thái xét tối đa n đỉnh kề.
- **Bộ nhớ:** O(n · 2ⁿ) cho bảng `seen` và hàng đợi.

### Sau bài này bạn nên biết

- Khi BFS/DFS "bị kẹt" vì cần đi lại chỗ cũ, hãy hỏi: **trạng thái còn thiếu thông tin gì?** Thêm thông tin đó vào trạng thái.
- **Ràng buộc nhỏ (n ≤ 12, 15, 20) là gợi ý bitmask.** 2ⁿ · n² vẫn nhanh khi n ≤ 12.
- BFS nhiều nguồn: khi điểm bắt đầu tự do, cho mọi nguồn vào hàng đợi cùng lúc thay vì lặp n lần BFS.
- Bẫy: kiểm tra trạng thái đích ngay khi sinh ra (hoặc khi lấy ra) cho nhất quán với cách đếm `steps`; nhớ trường hợp n = 1 trả về 0.

### Bài nâng cao gợi ý

- [864. Shortest Path to Get All Keys](#p0864): BFS trên lưới với trạng thái `(ô, tập chìa đã có)`, cùng mẫu bitmask.
- [943. Find the Shortest Superstring](https://leetcode.com/problems/find-the-shortest-superstring/): DP bitmask kiểu người du lịch, có truy vết lời giải.
- [1293. Shortest Path in a Grid with Obstacles Elimination](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/): BFS với trạng thái mở rộng `(ô, số lần phá còn lại)`.
- [841. Keys and Rooms](#p0841): phiên bản đơn giản chỉ hỏi có đến được mọi đỉnh không.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Dynamic Programming, Graph Theory)
- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Bit Manipulation, Bitmask, Dynamic Programming)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p0851"></a>851. Loud and Rich

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/loud-and-rich/) · [Lời giải 4 ngôn ngữ](../../medium/0851-loud-and-rich/)

### Bài toán hỏi gì

Có `n` người, mỗi người một độ "ồn ào" khác nhau, và một danh sách sự thật dạng "người `a` giàu hơn người `b`" (không mâu thuẫn). Với mỗi người `x`, tìm người **ít ồn ào nhất** trong số những người chắc chắn giàu ít nhất bằng `x` (kể cả `x`).

### Cách nghĩ

- **Ngây thơ:** với mỗi `x`, chạy DFS ngược lên mọi người giàu hơn `x` rồi lấy người ít ồn nhất: O(n · (n + m)), lặp lại rất nhiều công việc.
- **Dịch sang đồ thị:** mỗi sự thật là cạnh có hướng `a → b` (giàu hơn → nghèo hơn). Vì các sự thật không mâu thuẫn nên đồ thị **không có chu trình** (DAG). "Chắc chắn giàu ít nhất bằng `x`" nghĩa là `x` hoặc bất kỳ ai có **đường đi** tới `x`.
- **Quan sát then chốt (cấu trúc con):** tập người giàu hơn `x` = hợp của `{a}` và tập người giàu hơn `a`, với mọi `a` có cạnh trực tiếp `a → x`. Vậy
  `answer[x] = người ít ồn nhất trong {x} ∪ {answer[a] : a → x}`.
  Đáp án của `x` chỉ phụ thuộc đáp án của những người ngay phía trên. Đây là **DP trên DAG**.
- **Thứ tự tính:** phải tính `answer[a]` trước `answer[x]`, tức theo **thứ tự topo** từ người giàu nhất xuống. Thuật toán Kahn cho đúng thứ tự đó mà không cần đệ quy: người có bậc vào 0 (không ai giàu hơn) xử lý trước, rồi "đẩy" ứng viên tốt nhất xuống các cạnh.
- Cách khác tương đương: DFS có ghi nhớ trên đồ thị ngược ("ai giàu hơn tôi"), tính `answer[x]` khi lần đầu cần tới.

### Kiến thức cần có trước

- Sắp xếp topo bằng thuật toán Kahn (bậc vào + hàng đợi), như trong [207. Course Schedule](#p0207) và [210. Course Schedule II](#p0210).
- DP trên DAG: giá trị của một đỉnh tính từ các đỉnh đứng trước nó.
- Danh sách kề cho đồ thị có hướng.

### Ý tưởng và sơ đồ

Ví dụ nhỏ: sự thật `0 → 1`, `0 → 2`, `1 → 3`, `2 → 3`; độ ồn `quiet = [4, 0, 3, 2]`.

```mermaid
flowchart TD
    P0["Người 0<br/>quiet 4<br/>answer = 0"] --> P1["Người 1<br/>quiet 0<br/>answer = 1"]
    P0 --> P2["Người 2<br/>quiet 3<br/>answer = 2 (3 < 4)"]
    P1 --> P3["Người 3<br/>quiet 2<br/>answer = 1 (0 nhỏ nhất)"]
    P2 --> P3
```

Kết quả `[0, 1, 2, 1]`. Người 3 nhận ứng viên từ cả hai nhánh, chọn người 1 vì độ ồn 0.

Một bước của Kahn:

```mermaid
flowchart TD
    Q["Lấy a khỏi hàng đợi<br/>(mọi người giàu hơn a đã xong)"] --> E["Với mỗi b mà a → b"]
    E --> C{"quiet[answer[a]] < quiet[answer[b]]?"}
    C -- "Có" --> U["answer[b] = answer[a]"]
    C -- "Không" --> D["giữ nguyên"]
    U --> DEC["bậc vào của b giảm 1"]
    D --> DEC
    DEC --> Z{"bậc vào b = 0?"}
    Z -- "Có" --> PUSH["Đưa b vào hàng đợi"]
```

### Các bước giải

1. Dựng cạnh `a → b` cho mỗi sự thật, đếm bậc vào.
2. Khởi tạo `answer[x] = x` cho mọi `x`; đưa mọi người có bậc vào 0 vào hàng đợi.
3. Lấy `a` ra; với mỗi `b` kề: nếu `quiet[answer[a]] < quiet[answer[b]]` thì `answer[b] = answer[a]`; giảm bậc vào của `b`, bằng 0 thì đưa vào hàng đợi.
4. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi đỉnh và mỗi cạnh được xử lý một lần.
- **Bộ nhớ:** O(n + m) cho danh sách kề và hàng đợi.

### Sau bài này bạn nên biết

- Câu hỏi "tốt nhất trong mọi tổ tiên/hậu duệ" trên DAG = **DP theo thứ tự topo**, gộp đáp án của các đỉnh kề trực tiếp.
- Hướng cạnh quyết định thứ tự: chọn hướng sao cho thông tin chảy từ đỉnh đã xong sang đỉnh chưa xong.
- Lưu **chỉ số người** trong `answer`, so sánh qua `quiet[...]`; đừng lưu độ ồn rồi mất dấu là ai.
- DFS ghi nhớ và Kahn là hai cách viết của cùng một DP; Kahn tránh tràn ngăn xếp đệ quy khi đồ thị sâu.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): thuật toán Kahn để phát hiện chu trình.
- [329. Longest Increasing Path in a Matrix](#p0329): DP trên DAG ẩn trong lưới, DFS có ghi nhớ.
- [802. Find Eventual Safe States](#p0802): phân tích đồ thị có hướng theo thứ tự topo ngược.
- [1857. Largest Color Value in a Directed Graph](https://leetcode.com/problems/largest-color-value-in-a-directed-graph/): DP theo thứ tự topo với nhiều giá trị mỗi đỉnh.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [207. Course Schedule](#p0207) (Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Depth-First Search, Graph Theory, Topological Sort)
- [332. Reconstruct Itinerary](#p0332) (Array, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Array, Depth-First Search, Graph Theory)

---

## <a id="p0854"></a>854. K-Similar Strings

**Độ khó:** Khó · **Tag:** Hash Table, String, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/k-similar-strings/) · [Lời giải 4 ngôn ngữ](../../hard/0854-k-similar-strings/)

### Bài toán hỏi gì

Cho hai chuỗi là hoán vị chữ cái của nhau (chỉ gồm `a` tới `f`, dài tối đa 20). Tìm số lần **đổi chỗ hai ký tự** ít nhất trong chuỗi thứ nhất để biến nó thành chuỗi thứ hai.

### Cách nghĩ

- **Nếu mọi ký tự khác nhau:** đây là bài hoán vị, đáp án là `n - số chu trình`. Nhưng ở đây ký tự **lặp lại**, nên không xác định được duy nhất "ký tự này phải đi đâu"; cách ghép khác nhau tạo ra số chu trình khác nhau. Không có công thức đơn giản.
- **Mô hình đồ thị:** mỗi chuỗi là một đỉnh, mỗi phép đổi chỗ là một cạnh trọng số 1. Số lần đổi ít nhất = đường đi ngắn nhất từ `s1` tới `s2` → **BFS**.
- **Vấn đề:** mỗi chuỗi có tới 190 phép đổi, đồ thị quá lớn. Cần **cắt tỉa** mà vẫn giữ tối ưu:
  - **Sửa vị trí sai đầu tiên.** Gọi `i` là vị trí đầu tiên mà `cur[i] != s2[i]`. Lời giải nào cũng phải đưa đúng chữ về `i` lúc nào đó, và thứ tự các phép đổi không làm thay đổi số lượng, nên ta có quyền sửa `i` ngay bây giờ.
  - **Chỉ lấy chữ từ vị trí cũng đang sai.** Chữ đúng `s2[i]` phải đến từ `j > i` với `cur[j] == s2[i]`. Nếu `cur[j]` đã đúng chỗ (`cur[j] == s2[j]`), lấy nó đi chỉ tạo thêm một lỗi mới, không bao giờ có lợi.
- Sau cắt tỉa, mỗi đỉnh chỉ phân nhánh theo vài `j` hữu ích, và tập `seen` ngăn mở rộng một chuỗi hai lần. BFS vẫn cần thiết vì **chọn `j` nào** ảnh hưởng tới số chu trình còn lại; BFS thử hết và dừng ở tầng nông nhất.

### Kiến thức cần có trước

- BFS theo tầng trên đồ thị trạng thái ẩn, như trong [127. Word Ladder](#p0127).
- Phân tích chu trình của hoán vị: số lần đổi chỗ tối thiểu để sắp xếp là `n - số chu trình`.
- Bảng băm/tập hợp chuỗi để đánh dấu trạng thái đã thăm.

### Ý tưởng và sơ đồ

Ví dụ `s1 = "abc"`, `s2 = "bca"`:

```mermaid
flowchart TD
    S["'abc'<br/>vị trí sai đầu: 0, cần 'b'"] -- "đổi 0 với 1" --> A["'bac'<br/>vị trí sai đầu: 1, cần 'c'"]
    A -- "đổi 1 với 2" --> B(["'bca' = s2<br/>2 lần đổi"])
```

Ở bước đầu chỉ có một ứng viên `j = 1` vì chỉ có một chữ `b` ở vị trí sai. Khi chữ lặp lại, có thể có nhiều nhánh:

```mermaid
flowchart TD
    C["Chuỗi cur ở tầng k"] --> I["i = vị trí sai đầu tiên"]
    I --> J["Với j > i"]
    J --> Q{"cur[j] == s2[i]<br/>và cur[j] != s2[j]?"}
    Q -- "Không" --> J
    Q -- "Có" --> SW["Đổi i, j → chuỗi mới"]
    SW --> D{"bằng s2?"}
    D -- "Có" --> R(["Trả về k + 1"])
    D -- "Không, chưa thấy" --> PUSH["Đưa vào tầng k + 1"]
```

### Các bước giải

1. Nếu hai chuỗi bằng nhau, trả về 0.
2. BFS từ `s1` theo từng tầng, đếm tầng là số lần đổi.
3. Với mỗi chuỗi trong tầng, tìm `i` đầu tiên sai.
4. Với mỗi `j > i` thỏa `cur[j] == s2[i]` và `cur[j] != s2[j]`: đổi chỗ; nếu được `s2` thì trả về số tầng, ngược lại đưa vào tầng sau nếu chưa thấy.

### Độ phức tạp

- **Thời gian:** trường hợp xấu nhất vẫn là hàm mũ, nhưng nhờ cắt tỉa, với độ dài 20 và 6 chữ cái số chuỗi được thăm nhỏ; mỗi lần mở rộng tốn O(n²) để quét và dựng chuỗi.
- **Bộ nhớ:** tỉ lệ với số chuỗi đã thăm.

### Sau bài này bạn nên biết

- BFS trên không gian trạng thái lớn chỉ khả thi khi **cắt tỉa bằng lập luận tối ưu**: chỉ sinh những bước mà một lời giải tối ưu nào đó chắc chắn dùng.
- Mẹo "**cố định vị trí sai đầu tiên**" loại bỏ việc thử nhiều thứ tự tương đương, rất hay dùng trong bài đổi chỗ/sắp xếp.
- Khi phần tử lặp lại, công thức chu trình của hoán vị không còn dùng trực tiếp; cần tìm kiếm hoặc phân rã thêm.
- Có thể thay BFS bằng DFS quay lui có cận (dừng khi số bước vượt kỷ lục) với cùng quy tắc cắt tỉa.

### Bài nâng cao gợi ý

- [765. Couples Holding Hands](11-tham-lam.md#p0765): đổi chỗ ít nhất, giải bằng đếm chu trình hoặc tham lam.
- [752. Open the Lock](#p0752): BFS trên không gian trạng thái chuỗi với tập cấm.
- [773. Sliding Puzzle](#p0773): BFS trên trạng thái bảng, mã hóa bảng thành chuỗi.
- [847. Shortest Path Visiting All Nodes](#p0847): BFS trên trạng thái mở rộng bằng bitmask.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Breadth-First Search, Hash Table, String)
- [127. Word Ladder](#p0127) (Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Breadth-First Search, Hash Table, String)
- [721. Accounts Merge](#p0721) (Breadth-First Search, Hash Table, String)
- [752. Open the Lock](#p0752) (Breadth-First Search, Hash Table, String)
- [839. Similar String Groups](#p0839) (Breadth-First Search, Hash Table, String)

---

## <a id="p0864"></a>864. Shortest Path to Get All Keys

**Độ khó:** Khó · **Tag:** Array, Bit Manipulation, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-path-to-get-all-keys/) · [Lời giải 4 ngôn ngữ](../../hard/0864-shortest-path-to-get-all-keys/)

### Bài toán hỏi gì

Trên một lưới có tường, một ô xuất phát, tối đa sáu chìa khóa (chữ thường) và các ổ khóa tương ứng (chữ hoa), tìm số bước di chuyển ít nhất để nhặt đủ mọi chìa khóa. Chỉ đi vào ô ổ khóa khi đã có chìa của nó. Không làm được thì trả về `-1`.

### Cách nghĩ

- **Phản xạ đầu tiên:** đường đi ngắn nhất trên lưới, mỗi bước chi phí 1, là BFS. Nhưng BFS thường đánh dấu mỗi **ô** chỉ thăm một lần, và điều đó sai ở đây.
- **Vì sao sai?** Sau khi nhặt chìa `a`, một ổ `A` trước đó chặn đường giờ đã mở. Có thể ta phải **quay lại** chính những ô đã đi qua để tới ổ đó. Ô đã thăm "không có chìa" và ô đó "có chìa a" là hai tình huống khác nhau.
- **Câu hỏi then chốt:** trạng thái thật sự của bài toán gồm những gì? Vị trí **và** tập chìa đang giữ. Với tối đa 6 chìa, tập chìa là một **bitmask** 6 bit (64 giá trị). Không gian trạng thái `m * n * 64` chỉ khoảng 57 600, BFS thoải mái.
- BFS trên trạng thái `(hàng, cột, mask)` vẫn đảm bảo: trạng thái đầu tiên có `mask` đủ mọi chìa được lấy ra ở đúng số bước nhỏ nhất.

### Kiến thức cần có trước

- BFS trên lưới: [200. Number of Islands](#p0200), [542. 01 Matrix](#p0542).
- Bitmask: bật bit bằng `|`, kiểm tra bit bằng `>>` và `&`: [78. Subsets](09-quay-lui.md#p0078).
- Ý tưởng "mở rộng trạng thái" khi vị trí thôi chưa đủ mô tả tình huống: [752. Open the Lock](#p0752).

### Ý tưởng và sơ đồ

Xử lý một bước đi sang ô hàng xóm:

```mermaid
flowchart TD
    S["Lấy trạng thái (r, c, mask)"] --> W{"mask đủ mọi chìa?"}
    W -- "Có" --> R(["Trả về số bước"])
    W -- "Không" --> N["Xét ô hàng xóm"]
    N --> X{"Ra ngoài hoặc là tường?"}
    X -- "Có" --> SKIP["Bỏ qua"]
    X -- "Không" --> L{"Ổ khóa mà chưa có chìa?"}
    L -- "Có" --> SKIP
    L -- "Không" --> K["Nếu là chìa: mask mới = mask | bit"]
    K --> V{"(ô, mask mới) đã thăm?"}
    V -- "Chưa" --> Q["Đánh dấu, đưa vào hàng đợi"]
```

Ví dụ một hàng `@Aa`: ô `A` bị khóa và chìa `a` lại nằm sau nó, nên không trạng thái nào tới được `a`: hàng đợi cạn và kết quả là `-1`. Còn với một hàng `bA@a` (xuất phát ở cột 2), đường ngắn nhất buộc phải đi qua ô xuất phát hai lần, với hai mask khác nhau:

```mermaid
flowchart LR
    A["(0,2) mask 00<br/>ổ A bên trái đang khóa"] --> B["(0,3) nhặt a<br/>mask 01"]
    B --> C["(0,2) mask 01<br/>cùng ô, trạng thái mới"]
    C --> D["(0,1) qua ổ A<br/>vì đã có a"]
    D --> E(["(0,0) nhặt b, mask 11<br/>4 bước"])
```

Nếu đánh dấu theo ô, bước thứ hai vào `(0,2)` sẽ bị chặn và ta kết luận sai là `-1`.

### Các bước giải

1. Quét lưới: tìm `@`, lập `allKeys` là mask của mọi chìa có trên lưới.
2. BFS từ `(start, 0)` với bảng `seen[r][c][mask]`, xử lý theo tầng để đếm bước.
3. Lấy ra một trạng thái: nếu `mask == allKeys` thì trả về số bước hiện tại.
4. Với bốn hướng: bỏ qua ô ngoài lưới, tường, ổ khóa chưa có chìa; gặp chìa thì bật bit; đưa trạng thái mới chưa thăm vào hàng đợi.
5. Hàng đợi cạn thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(m * n * 2^K) trạng thái, mỗi trạng thái thử 4 hướng (`K ≤ 6` là số chìa).
- **Bộ nhớ:** O(m * n * 2^K) cho bảng đã thăm.

### Sau bài này bạn nên biết

- Nếu "đi lại chỗ cũ" có thể có ích, nghĩa là vị trí **chưa phải** toàn bộ trạng thái. Hãy tự hỏi: thông tin nào khác quyết định tương lai? Đưa nó vào trạng thái.
- Tập con nhỏ (≤ 20 phần tử) nên được mã hóa bằng bitmask: so sánh, băm và lưu đều rẻ.
- Đánh dấu đã thăm **khi đưa vào hàng đợi**, không phải khi lấy ra, để tránh nhân bản trạng thái.

### Bài nâng cao gợi ý

- [847. Shortest Path Visiting All Nodes](#p0847): BFS trên trạng thái (đỉnh, tập đỉnh đã thăm), cùng khuôn bitmask.
- [1293. Shortest Path in a Grid with Obstacles Elimination](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/): thêm "số lần phá tường còn lại" vào trạng thái BFS.
- [773. Sliding Puzzle](#p0773): cả bàn cờ là một trạng thái BFS.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Matrix)

---

## <a id="p0882"></a>882. Reachable Nodes In Subdivided Graph

**Độ khó:** Khó · **Tag:** Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/) · [Lời giải 4 ngôn ngữ](../../hard/0882-reachable-nodes-in-subdivided-graph/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng; mỗi cạnh được "chia nhỏ" bằng cách chèn thêm một số nút mới vào giữa, biến cạnh thành một chuỗi. Xuất phát từ nút 0 và được đi tối đa `maxMoves` bước, hỏi có bao nhiêu nút (cả nút gốc lẫn nút mới) có thể tới được.

### Cách nghĩ

- **Ngây thơ:** dựng thật đồ thị đã chia nhỏ rồi BFS từ nút 0. Mỗi cạnh có thể chèn tới 10^4 nút, với 10^4 cạnh là tới 10^8 nút: quá tốn bộ nhớ và thời gian.
- **Quan sát 1:** một cạnh có `cnt` nút chèn chỉ là **một đường đi dài `cnt + 1`** giữa hai đầu mút. Với các nút gốc, bài toán trở thành "khoảng cách ngắn nhất từ 0 trên đồ thị có trọng số": đúng việc của **Dijkstra**. Nút gốc tới được khi `dist <= maxMoves`.
- **Quan sát 2:** các nút mới nằm trên cạnh, và chỉ có thể đi vào từ một trong hai đầu. Từ đầu `u` còn dư `maxMoves - dist[u]` bước (nếu âm hoặc không tới được thì là 0), nên đi sâu vào cạnh được bấy nhiêu nút; tương tự từ đầu `v`.
- Hai lần đi vào có thể **chồng lên nhau** ở giữa cạnh, nhưng tổng không thể vượt số nút trên cạnh. Vậy mỗi cạnh đóng góp `min(cnt, fromU + fromV)`.
- Ta không cần biết robot đi đường nào cụ thể; chỉ cần khoảng cách ngắn nhất tới hai đầu mút là đủ để đếm.

### Kiến thức cần có trước

- Thuật toán Dijkstra với hàng đợi ưu tiên, xem [743. Network Delay Time](#p0743).
- Biểu diễn đồ thị bằng danh sách kề có trọng số.

### Ý tưởng và sơ đồ

Một cạnh `u – v` với `cnt = 5` nút chèn, nếu từ `u` còn dư 3 bước và từ `v` còn dư 4 bước:

```mermaid
flowchart LR
    U(["u"]) --- A["1"] --- B["2"] --- C["3"] --- D["4"] --- E["5"] --- V(["v"])
    NU["Từ u: tới được 1, 2, 3"] -.-> C
    NV["Từ v: tới được 5, 4, 3, 2"] -.-> B
```

Hai phía cộng lại là 7 nhưng cạnh chỉ có 5 nút, nên cạnh này đóng góp `min(5, 3 + 4) = 5`.

Toàn bộ quy trình:

```mermaid
flowchart TD
    G["Cạnh (u, v, cnt) → trọng số cnt + 1"] --> DJ["Dijkstra từ nút 0 → dist[]"]
    DJ --> C1["Đếm nút gốc có dist ≤ maxMoves"]
    DJ --> C2["Mỗi cạnh: fromU = max(0, maxMoves - dist[u])<br/>fromV = max(0, maxMoves - dist[v])"]
    C2 --> C3["Cộng min(cnt, fromU + fromV)"]
    C1 --> R(["Tổng = kết quả"])
    C3 --> R
```

Ví dụ: cạnh `(0, 1, 10)`, `(0, 2, 1)`, `(1, 2, 2)`, `maxMoves = 6`. Dijkstra cho `dist = [0, 5, 2]` (đi 0 → 2 → 1 dài 2 + 3 = 5). Ba nút gốc đều tới được. Cạnh `(0, 1)`: `min(10, 6 + 1) = 7`; cạnh `(0, 2)`: `min(1, 6 + 4) = 1`; cạnh `(1, 2)`: `min(2, 1 + 4) = 2`. Tổng `3 + 7 + 1 + 2 = 13`.

### Các bước giải

1. Dựng danh sách kề, mỗi cạnh trọng số `cnt + 1`.
2. Chạy Dijkstra từ nút 0, bỏ qua phần tử cũ trong heap (`d > dist[u]`).
3. Đếm nút gốc có `dist <= maxMoves`.
4. Với mỗi cạnh, cộng `min(cnt, fromU + fromV)`.

### Độ phức tạp

- **Thời gian:** O(E log V) cho Dijkstra, cộng O(E) cho lượt đếm trên cạnh.
- **Bộ nhớ:** O(V + E).

### Sau bài này bạn nên biết

- Một chuỗi nút trung gian không có rẽ nhánh có thể **nén thành một cạnh có trọng số**: đừng dựng đồ thị khổng lồ.
- Tách bài đếm thành hai phần: phần trên đỉnh (dùng khoảng cách) và phần trên cạnh (dùng số bước dư từ hai đầu).
- Bẫy: hai phía đi vào một cạnh có thể chồng nhau, phải lấy `min` với số nút trên cạnh; nút không tới được có số bước dư là 0, không phải âm.
- Tổng `fromU + fromV` có thể tới 2·10^9, vượt `int` trong C#: dùng `long`.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): Dijkstra cơ bản, tìm thời gian lan truyền tới mọi nút.
- [787. Cheapest Flights Within K Stops](#p0787): đường đi ngắn nhất có thêm ràng buộc số bước.
- [1631. Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/): Dijkstra trên lưới với hàm chi phí khác tổng.
- [1976. Number of Ways to Arrive at Destination](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/): Dijkstra kèm đếm số đường đi ngắn nhất.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [332. Reconstruct Itinerary](#p0332) (Graph Theory, Heap (Priority Queue))
- [399. Evaluate Division](#p0399) (Graph Theory, Shortest Path)
- [778. Swim in Rising Water](#p0778) (Dijkstra's Algorithm, Heap (Priority Queue))
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023) (Heap (Priority Queue))

---

## <a id="p0886"></a>886. Possible Bipartition

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/possible-bipartition/) · [Lời giải 4 ngôn ngữ](../../medium/0886-possible-bipartition/)

### Bài toán hỏi gì

Có `n` người, một số cặp người không ưa nhau nên không được ở chung nhóm. Hỏi có thể chia tất cả thành **hai nhóm** sao cho không cặp nào như vậy chung một nhóm hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia hai nhóm, `2^n` khả năng. Vô vọng với `n` tới 2000.
- **Mô hình hóa:** mỗi người là một đỉnh, mỗi cặp "không ưa" là một cạnh. Chia hai nhóm hợp lệ chính là **tô hai màu** sao cho mọi cạnh nối hai màu khác nhau, tức là hỏi đồ thị có **hai phía (bipartite)** không.
- **Quan sát then chốt:** trong một thành phần liên thông, màu bị **ép buộc**. Khi đã chọn màu cho một người, mọi người kề phải mang màu kia, người kề của họ lại phải mang màu ban đầu, ... Không có lựa chọn nào cần quay lui.
- Vì vậy chỉ cần lan màu bằng BFS (hoặc DFS). Nếu gặp một cạnh mà hai đầu cùng màu, đồ thị có **chu trình lẻ**, không thể chia được.
- Các thành phần độc lập với nhau, nên mỗi thành phần chọn màu khởi đầu tùy ý.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- BFS/DFS trên đồ thị, xử lý nhiều thành phần liên thông ([200. Number of Islands](#p0200) là bài luyện tốt).
- Khái niệm đồ thị hai phía và chu trình lẻ.

### Ý tưởng và sơ đồ

Với `n = 4`, các cặp `(1,2), (1,3), (2,4)`: tô 1 màu A, lan ra 2 và 3 màu B, 4 kề 2 nên màu A. Không mâu thuẫn, trả về đúng.

```mermaid
flowchart LR
    P1["1: màu A"] --- P2["2: màu B"]
    P1 --- P3["3: màu B"]
    P2 --- P4["4: màu A"]
```

Với tam giác `(1,2), (2,3), (1,3)`: 1 màu A, 2 và 3 cùng màu B, nhưng 2 và 3 lại kề nhau: mâu thuẫn.

```mermaid
flowchart TD
    U["Lấy u khỏi hàng đợi"] --> V["Xét từng v kề u"]
    V --> Q{"color[v] == color[u]?"}
    Q -- "Có" --> F(["Không chia được"])
    Q -- "Không" --> Q2{"v chưa tô?"}
    Q2 -- "Có" --> T["color[v] = -color[u]<br/>đưa v vào hàng đợi"]
    Q2 -- "Không" --> N["Bỏ qua"]
```

### Các bước giải

1. Dựng danh sách kề từ các cặp không ưa nhau (cạnh vô hướng).
2. Mảng `color` khởi tạo 0 (chưa tô); dùng `1` và `-1` cho hai nhóm.
3. Với mỗi người chưa tô: tô `1`, chạy BFS. Mỗi đỉnh kề cùng màu thì trả về sai; chưa tô thì tô màu ngược lại và đưa vào hàng đợi.
4. Tô xong mọi thành phần mà không mâu thuẫn thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n + m) với m là số cặp: mỗi đỉnh vào hàng đợi một lần, mỗi cạnh được xét hai lần.
- **Bộ nhớ:** O(n + m) cho danh sách kề, mảng màu và hàng đợi.

### Sau bài này bạn nên biết

- "Chia thành hai nhóm với ràng buộc khác nhóm" gần như luôn là **kiểm tra đồ thị hai phía**.
- Một đồ thị là hai phía **khi và chỉ khi** không có chu trình lẻ.
- Đừng quên các thành phần không liên thông: phải khởi động BFS từ mọi đỉnh chưa tô.
- Cách thay thế: Union-Find, gộp tất cả người mà `u` ghét vào cùng một tập, rồi kiểm tra `u` không nằm chung tập với họ.

### Bài nâng cao gợi ý

- [785. Is Graph Bipartite?](#p0785): cùng bài toán nhưng đồ thị cho sẵn dạng danh sách kề.
- [1042. Flower Planting With No Adjacent](https://leetcode.com/problems/flower-planting-with-no-adjacent/): tô màu với bốn màu, bậc đỉnh nhỏ nên tham lam là đủ.
- [990. Satisfiability of Equality Equations](https://leetcode.com/problems/satisfiability-of-equality-equations/): ràng buộc "bằng / khác" giải bằng Union-Find.

### Bài liên quan (cùng tag)

- [785. Is Graph Bipartite?](#p0785) (Bipartite Graph, Breadth-First Search, Depth-First Search, Graph Coloring, Graph Theory, Union-Find)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
