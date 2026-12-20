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
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)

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
- Flood fill bằng DFS/BFS (bài đếm đảo [200. Number of Islands](https://leetcode.com/problems/number-of-islands/) là bài luyện cơ bản).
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

- [200. Number of Islands](https://leetcode.com/problems/number-of-islands/): flood fill cơ bản, đếm số vùng.
- [1020. Number of Enclaves](https://leetcode.com/problems/number-of-enclaves/): gần như cùng bài, đếm số ô đất không thoát ra mép được.
- [417. Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/): loang ngược từ hai biên khác nhau rồi lấy giao.

### Bài liên quan (cùng tag)

- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Matrix)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Matrix)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Matrix)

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
- [200. Number of Islands](https://leetcode.com/problems/number-of-islands/): BFS/DFS với tập đã thăm trên lưới, luyện phần duyệt.
- [207. Course Schedule](https://leetcode.com/problems/course-schedule/): duyệt đồ thị có hướng và phát hiện chu trình.
- [785. Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/): BFS kèm một bảng gán nhãn cho từng nút, giống cách bảng băm ở đây gắn bản sao cho từng nút.

### Bài liên quan (cùng tag)

- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Breadth-First Search, Depth-First Search)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Breadth-First Search, Depth-First Search)
- [111. Minimum Depth of Binary Tree](13-cay-nhi-phan.md#p0111) (Breadth-First Search, Depth-First Search)
- [112. Path Sum](13-cay-nhi-phan.md#p0112) (Breadth-First Search, Depth-First Search)
- [116. Populating Next Right Pointers in Each Node](13-cay-nhi-phan.md#p0116) (Breadth-First Search, Depth-First Search)
