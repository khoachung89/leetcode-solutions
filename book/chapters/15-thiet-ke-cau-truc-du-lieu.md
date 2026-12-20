# Chương 15. Thiết kế cấu trúc dữ liệu

Các bài thiết kế không yêu cầu một hàm, mà yêu cầu cả một **lớp** với nhiều thao tác, thường kèm đòi hỏi về tốc độ như "mỗi thao tác O(1)". Cách nghĩ ở đây khác các chương trước: không tìm một thuật toán, mà **ghép những cấu trúc dữ liệu quen thuộc** sao cho mỗi thao tác đều có một cấu trúc làm tốt việc của nó.

Câu hỏi then chốt luôn là: *thao tác nào cần nhanh, và cấu trúc nào làm nhanh được thao tác đó?* Bảng băm tìm theo khóa trong O(1) nhưng không giữ thứ tự. Danh sách liên kết đôi giữ thứ tự và xóa một nút đã biết trong O(1) nhưng tìm thì chậm. Ghép hai thứ lại thì được cả hai.

## Kiến thức nền

- **Chi phí của từng cấu trúc:** mảng (truy cập theo chỉ số O(1), chèn giữa O(n)), bảng băm (tìm, thêm, xóa theo khóa O(1) trung bình), danh sách liên kết đôi (xóa nút đã có con trỏ O(1)), ngăn xếp và hàng đợi (thao tác ở đầu O(1)), heap (lấy nhỏ nhất O(log n)).
- **Nút canh (sentinel):** đặt sẵn một nút giả ở đầu và cuối danh sách đôi để mọi thao tác chèn, xóa không phải xét trường hợp danh sách rỗng.
- **Bất biến của lớp:** viết ra những điều luôn đúng sau mỗi thao tác (ví dụ "bảng băm và danh sách luôn chứa cùng các khóa"), rồi kiểm tra từng phương thức giữ được chúng.
- **Phân tích khấu hao:** có thao tác thỉnh thoảng chậm nhưng tính trung bình trên một chuỗi dài vẫn nhanh.
- Trong kho, bài thiết kế dùng lớp đặt tên như LeetCode (ví dụ `LRUCache`) và tests.json mô tả một chuỗi lời gọi.

## Các mẫu tư duy thường gặp

1. **Bảng băm + danh sách liên kết đôi:** tìm nhanh theo khóa và giữ thứ tự dùng gần đây. Đây là cốt lõi của bộ nhớ đệm LRU ([146. LRU Cache](#p0146)).
2. **Lưu thêm thông tin theo từng phần tử:** mỗi phần tử của ngăn xếp giữ kèm giá trị nhỏ nhất tính đến nó, để trả lời truy vấn nhỏ nhất trong O(1) ([155. Min Stack](#p0155)).
3. **Trì hoãn công việc (lazy):** chỉ làm phần việc cần thiết đúng lúc được hỏi, như một bộ duyệt cây chỉ đi xuống nhánh trái khi cần phần tử kế tiếp ([173. Binary Search Tree Iterator](#p0173)).
4. **Hai cấu trúc soi nhau:** một mảng để chọn ngẫu nhiên và một bảng băm để biết vị trí, cùng cập nhật khi xóa bằng cách đổi chỗ với phần tử cuối ([380. Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o-1/)).

```mermaid
flowchart TD
  A["Liệt kê các thao tác<br/>và tốc độ yêu cầu"] --> B{"Cần tìm theo khóa nhanh?"}
  B -- "Có" --> C["Bảng băm"]
  B -- "Không" --> D{"Chỉ thao tác ở một đầu?"}
  D -- "Có" --> D1["Ngăn xếp hoặc hàng đợi"]
  D -- "Không" --> D2["Mảng hoặc heap"]
  C --> E{"Còn cần giữ thứ tự<br/>hoặc xóa ở giữa nhanh?"}
  E -- "Có" --> F["Ghép thêm danh sách liên kết đôi<br/>(bảng băm trỏ vào nút)"]
  E -- "Không" --> G["Bảng băm là đủ"]
  F --> H["Viết bất biến, kiểm tra<br/>từng phương thức giữ đúng"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 146 | [LRU Cache](#p0146) | Trung bình | Hash map plus doubly linked list ordered by recency |
| 155 | [Min Stack](#p0155) | Trung bình | Stack of (value, running minimum) pairs |
| 173 | [Binary Search Tree Iterator](#p0173) | Trung bình | Controlled in-order traversal with an explicit stack |

---

## <a id="p0146"></a>146. LRU Cache

**Độ khó:** Trung bình · **Tag:** Hash Table, Linked List, Design, Doubly-Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/lru-cache/) · [Lời giải 4 ngôn ngữ](../../medium/0146-lru-cache/)

### Bài toán hỏi gì

Thiết kế một bộ nhớ đệm khóa-giá trị có sức chứa cố định. `get(key)` trả về giá trị của khóa (hoặc -1 nếu không có); `put(key, value)` thêm hoặc cập nhật khóa. Khi đầy mà cần thêm khóa mới, phải loại bỏ khóa **lâu nhất chưa được dùng** (LRU). Cả hai thao tác phải chạy O(1) trung bình.

### Cách nghĩ

- **Chỉ dùng bảng băm:** tra cứu O(1), nhưng muốn biết khóa nào lâu nhất chưa dùng thì phải lưu thời điểm dùng và quét toàn bộ: O(n) mỗi lần loại bỏ.
- **Chỉ dùng mảng / danh sách theo thứ tự dùng:** biết ngay phần tử cũ nhất, nhưng tìm một khóa để chuyển nó lên đầu thì mất O(n).
- **Câu hỏi then chốt:** ta cần những thao tác nào, và cấu trúc nào làm mỗi thao tác trong O(1)?
  - Tìm theo khóa → **bảng băm**.
  - Giữ thứ tự theo lần dùng gần nhất, **rút một phần tử bất kỳ ra giữa chừng** và **đưa lên đầu**, **bỏ phần tử ở cuối** → **danh sách liên kết đôi**: khi đã cầm sẵn con trỏ tới nút, gỡ nút ra chỉ cần sửa `prev.next` và `next.prev`.
- **Ghép hai cấu trúc:** bảng băm ánh xạ `key → nút`, danh sách xếp các nút từ mới dùng nhất (đầu) tới cũ nhất (cuối). Bảng băm đưa ta thẳng tới nút, danh sách lo thứ tự.
- **Hai chi tiết giúp code gọn:**
  - Dùng **hai nút canh** (sentinel) `head` và `tail`: danh sách không bao giờ thật sự rỗng, nên gỡ và chèn không cần kiểm tra trường hợp đặc biệt.
  - Mỗi nút lưu cả **khóa**: khi loại nút cuối khỏi danh sách, ta cần khóa của nó để xóa khỏi bảng băm.

### Kiến thức cần có trước

- Bảng băm ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Danh sách liên kết đôi và nút canh; thao tác con trỏ trên danh sách ([2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002), [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021)).
- Khái niệm bài toán thiết kế: một lớp với nhiều phương thức chia sẻ trạng thái.

### Ý tưởng và sơ đồ

Cấu trúc dữ liệu: bảng băm trỏ thẳng vào các nút của danh sách đôi.

```mermaid
flowchart LR
    subgraph MAP["Bảng băm: key → nút"]
        K1["key 1"]
        K3["key 3"]
    end
    H["head (canh)"] <--> A["nút 3 : 30<br/>mới dùng nhất"] <--> B["nút 1 : 10<br/>cũ nhất"] <--> T["tail (canh)"]
    K3 -.-> A
    K1 -.-> B
```

Diễn biến với sức chứa 2 (danh sách viết từ mới nhất tới cũ nhất):

```mermaid
flowchart TD
    P1["put(1, 1): [1]"] --> P2["put(2, 2): [2, 1]"]
    P2 --> G1["get(1) = 1, đưa 1 lên đầu: [1, 2]"]
    G1 --> P3["put(3, 3): đầy, loại nút cuối là 2<br/>[3, 1]"]
    P3 --> G2["get(2) = -1"]
    G2 --> P4["put(4, 4): đầy, loại nút cuối là 1<br/>[4, 3]"]
    P4 --> G3(["get(1) = -1, get(3) = 3, get(4) = 4"])
```

### Các bước giải

1. Khởi tạo: lưu sức chứa, bảng băm rỗng, nối `head ⇄ tail`.
2. Hai thao tác phụ: `unlink(node)` gỡ nút khỏi danh sách; `pushFront(node)` chèn nút ngay sau `head`.
3. `get(key)`: không có trong bảng thì trả về -1; có thì `unlink` rồi `pushFront` nút đó, trả về giá trị.
4. `put(key, value)`:
   - Khóa đã có: cập nhật giá trị, đưa nút lên đầu.
   - Khóa mới: nếu bảng đã đầy, gỡ nút `tail.prev` và xóa khóa của nó khỏi bảng; tạo nút mới, lưu vào bảng, `pushFront`.

### Độ phức tạp

- **Thời gian:** O(1) trung bình cho cả `get` và `put`.
- **Bộ nhớ:** O(capacity) cho bảng băm và danh sách.

### Sau bài này bạn nên biết

- Mẫu "**bảng băm + danh sách liên kết đôi**" giải mọi yêu cầu kiểu "tra cứu nhanh và giữ thứ tự có thể thay đổi". Đây cũng là cách `OrderedDict` của Python và `LinkedHashMap` của Java hoạt động bên trong.
- Khi một cấu trúc không đủ, hãy **liệt kê thao tác cần O(1)** và ghép các cấu trúc, mỗi cái lo một phần, liên kết với nhau bằng con trỏ.
- Nút canh loại bỏ hầu hết lỗi rỗng / một phần tử.
- Đừng quên cập nhật **cả hai** cấu trúc khi thêm hoặc xóa; lỗi kinh điển là xóa khỏi danh sách mà quên xóa khỏi bảng băm.
- `get` cũng là một lần "dùng", nên nó cũng phải đưa nút lên đầu.

### Bài nâng cao gợi ý

- [460. LFU Cache](https://leetcode.com/problems/lfu-cache/): loại theo **tần suất** dùng ít nhất, hòa thì theo LRU; cần bảng băm từ tần suất tới danh sách đôi.
- [155. Min Stack](#p0155): một bài thiết kế khác, giữ thêm thông tin phụ để trả lời truy vấn trong O(1).
- [706. Design HashMap](https://leetcode.com/problems/design-hashmap/): tự cài đặt bảng băm, phần nền của bài này.
- [380. Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o-1/): lại ghép bảng băm với một cấu trúc khác (mảng) để mọi thao tác đều O(1).

### Bài liên quan (cùng tag)

- [138. Copy List with Random Pointer](06-danh-sach-lien-ket.md#p0138) (Hash Table, Linked List)
- [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141) (Hash Table, Linked List)
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142) (Hash Table, Linked List)
- [160. Intersection of Two Linked Lists](06-danh-sach-lien-ket.md#p0160) (Hash Table, Linked List)
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208) (Design, Hash Table)
- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Hash Table)

---

## <a id="p0155"></a>155. Min Stack

**Độ khó:** Trung bình · **Tag:** Stack, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/min-stack/) · [Lời giải 4 ngôn ngữ](../../medium/0155-min-stack/)

### Bài toán hỏi gì

Thiết kế một ngăn xếp có đủ các thao tác quen thuộc (`push`, `pop`, `top`) và thêm `getMin()` trả về phần tử nhỏ nhất hiện có. Mọi thao tác đều phải chạy trong O(1).

### Cách nghĩ

- **Ngây thơ:** mỗi lần gọi `getMin()` thì quét cả ngăn xếp, mất O(n). Hoặc giữ một biến `min` toàn cục: `push` cập nhật dễ, nhưng khi `pop` đúng phần tử nhỏ nhất thì ta không biết phần tử nhỏ nhất **tiếp theo** là gì, lại phải quét.
- **Câu hỏi then chốt:** giá trị nhỏ nhất của ngăn xếp phụ thuộc vào cái gì? Chỉ phụ thuộc vào các phần tử **từ đáy tới đỉnh**. Ngăn xếp chỉ thay đổi ở đỉnh, nên trạng thái "ngăn xếp gồm k phần tử dưới cùng" sẽ quay lại y nguyên sau khi các phần tử phía trên bị `pop`.
- Vậy khi `push` một phần tử, ta tính luôn "min của ngăn xếp tính tới phần tử này" và **lưu kèm** nó. Khi `pop`, bản ghi đó biến mất cùng phần tử, và phần tử bên dưới đã sẵn có min của ngăn xếp ngắn hơn. Không cần tính lại gì.
- Đây là ý tưởng **ghi nhớ thông tin tổng hợp theo tiền tố**: mỗi tầng của ngăn xếp là một "tiền tố" của lịch sử, và min của tiền tố chỉ cần một phép so sánh từ tiền tố trước.

### Kiến thức cần có trước

- Ngăn xếp và các thao tác LIFO ([20. Valid Parentheses](07-ngan-xep.md#p0020)).
- Khái niệm bài thiết kế: một lớp có trạng thái dùng chung giữa các phương thức ([146. LRU Cache](#p0146)).

### Ý tưởng và sơ đồ

Mỗi phần tử của ngăn xếp là một cặp `(giá trị, min tới đây)`. Diễn biến với chuỗi lệnh `push(-2), push(0), push(-3), getMin, pop, top, getMin`:

```mermaid
flowchart TD
    A["push(-2): [(-2, -2)]"] --> B["push(0): min(0, -2) = -2<br/>[(-2, -2), (0, -2)]"]
    B --> C["push(-3): min(-3, -2) = -3<br/>[(-2, -2), (0, -2), (-3, -3)]"]
    C --> D["getMin = -3 (đọc ở đỉnh)"]
    D --> E["pop: bỏ (-3, -3)<br/>[(-2, -2), (0, -2)]"]
    E --> F(["top = 0, getMin = -2"])
```

Điểm quan trọng: sau khi `pop` phần tử `-3`, ta **không** phải tìm min mới. Cặp `(0, -2)` đã ghi sẵn rằng khi ngăn xếp chỉ có hai phần tử thì min là `-2`.

```mermaid
flowchart LR
    P["push(val)"] --> Q{"Ngăn xếp rỗng?"}
    Q -- "Có" --> R["minHere = val"]
    Q -- "Không" --> S["minHere = min(val, đỉnh.min)"]
    R --> T["Đẩy (val, minHere)"]
    S --> T
```

### Các bước giải

1. Dùng một ngăn xếp các cặp `(value, minSoFar)`.
2. `push(val)`: `minSoFar` bằng `val` nếu ngăn xếp rỗng, ngược lại bằng `min(val, đỉnh.minSoFar)`; đẩy cặp vào.
3. `pop()`: bỏ cặp ở đỉnh.
4. `top()`: trả về `value` của cặp ở đỉnh; `getMin()`: trả về `minSoFar` của cặp ở đỉnh.

### Độ phức tạp

- **Thời gian:** O(1) cho mọi thao tác, mỗi thao tác chỉ chạm tới đỉnh.
- **Bộ nhớ:** O(n), mỗi phần tử lưu thêm một số.

### Sau bài này bạn nên biết

- Với cấu trúc chỉ thay đổi ở một đầu (ngăn xếp), có thể **lưu kèm thông tin tổng hợp** (min, max, tổng...) tại mỗi tầng; thao tác hoàn tác (`pop`) trở nên miễn phí.
- Biến thể tiết kiệm bộ nhớ: dùng ngăn xếp phụ chỉ đẩy khi `val <= min hiện tại`. Chú ý dấu `<=`: nếu dùng `<` thì các giá trị min **trùng nhau** sẽ làm sai khi `pop`.
- Ý tưởng này không áp dụng trực tiếp cho hàng đợi (lấy ra ở đầu kia); khi đó cần hai ngăn xếp hoặc hàng đợi đơn điệu.

### Bài nâng cao gợi ý

- [232. Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/): ghép hai ngăn xếp thành hàng đợi; kết hợp với bài này sẽ cho hàng đợi có `getMin` O(1) khấu hao.
- [239. Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/): lấy max của cửa sổ trượt, cần hàng đợi hai đầu đơn điệu thay cho ngăn xếp kèm min.
- [716. Max Stack](https://leetcode.com/problems/max-stack/): phải `popMax` ở giữa ngăn xếp, cần thêm cấu trúc có thứ tự.
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150): một bài ngăn xếp kinh điển khác để luyện thao tác đẩy/lấy.

### Bài liên quan (cùng tag)

- [173. Binary Search Tree Iterator](#p0173) (Design, Stack)
- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Stack)
- [71. Simplify Path](07-ngan-xep.md#p0071) (Stack)
- [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084) (Stack)

---

## <a id="p0173"></a>173. Binary Search Tree Iterator

**Độ khó:** Trung bình · **Tag:** Stack, Tree, Design, Binary Search Tree, Binary Tree, Iterator · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-search-tree-iterator/) · [Lời giải 4 ngôn ngữ](../../medium/0173-binary-search-tree-iterator/)

### Bài toán hỏi gì

Bọc một cây nhị phân tìm kiếm (BST) thành một **bộ lặp**: mỗi lần gọi `next()` trả về giá trị nhỏ nhất chưa được trả, còn `hasNext()` cho biết còn giá trị nào không. Mục tiêu là O(1) khấu hao mỗi lần gọi và bộ nhớ chỉ tỉ lệ với **chiều cao** cây, không phải số nút.

### Cách nghĩ

- **Ngây thơ:** duyệt trung thứ tự (in-order) toàn bộ cây ngay trong hàm khởi tạo, lưu ra một mảng đã sắp xếp, rồi `next()` chỉ việc đọc lần lượt. Mỗi lần gọi O(1), nhưng bộ nhớ O(n), và ta làm toàn bộ việc ngay từ đầu dù người dùng có thể chỉ cần vài giá trị đầu.
- **Câu hỏi then chốt:** duyệt trung thứ tự **có thể tạm dừng giữa chừng** được không? Phiên bản đệ quy thì khó, vì trạng thái nằm trong ngăn xếp lời gọi. Nhưng phiên bản **lặp với ngăn xếp tường minh** ([94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094)) thì được: toàn bộ "đang ở đâu" nằm trong ngăn xếp đó.
- Ngăn xếp chứa gì? Chuỗi các tổ tiên mà **cây con trái đã xong** nhưng **bản thân chưa được trả**. Đỉnh ngăn xếp luôn là giá trị nhỏ nhất còn lại.
- Khi trả một nút, phần tử kế tiếp của nó theo thứ tự tăng dần nằm ở nút trái nhất của cây con phải (nếu có), hoặc là tổ tiên đang chờ ở dưới trong ngăn xếp. Vì thế chỉ cần "đẩy đường đi sang trái" của cây con phải vào ngăn xếp.
- Ngăn xếp không bao giờ chứa quá một đường đi từ gốc xuống, nên bộ nhớ O(h).

### Kiến thức cần có trước

- Tính chất BST: duyệt trung thứ tự cho ra dãy tăng dần ([98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098)).
- Duyệt trung thứ tự bằng ngăn xếp ([94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094)).
- Phân tích khấu hao (amortized): một lần gọi có thể tốn nhiều, nhưng tổng chi phí chia đều thì nhỏ.

### Ý tưởng và sơ đồ

Thao tác phụ `pushLeft(node)`: đẩy `node`, rồi con trái, rồi con trái của con trái... cho tới null.

Với cây `[7, 3, 15, null, null, 9, 20]`:

```mermaid
flowchart TD
    N7["7"] --> N3["3"]
    N7 --> N15["15"]
    N15 --> N9["9"]
    N15 --> N20["20"]
```

Trạng thái ngăn xếp (viết từ đáy tới đỉnh) qua các lần gọi:

```mermaid
flowchart TD
    I["Khởi tạo: pushLeft(7) → [7, 3]"] --> A["next(): lấy 3, cây con phải rỗng → [7]<br/>trả về 3"]
    A --> B["next(): lấy 7, pushLeft(15) → [15, 9]<br/>trả về 7"]
    B --> C["next(): lấy 9, không có con phải → [15]<br/>trả về 9"]
    C --> D["next(): lấy 15, pushLeft(20) → [20]<br/>trả về 15"]
    D --> E["next(): lấy 20 → []<br/>trả về 20"]
    E --> F(["hasNext() = false"])
```

Quan sát: mỗi nút được đẩy vào đúng một lần và lấy ra đúng một lần trong suốt quá trình lặp, nên n lần `next()` tốn tổng cộng O(n).

### Các bước giải

1. Khởi tạo một ngăn xếp rỗng và gọi `pushLeft(root)`.
2. `next()`: lấy nút ở đỉnh, gọi `pushLeft(node.right)`, trả về `node.val`.
3. `hasNext()`: trả về ngăn xếp có khác rỗng không.

### Độ phức tạp

- **Thời gian:** O(1) khấu hao cho `next()` (mỗi nút vào và ra ngăn xếp một lần; một lần gọi riêng lẻ có thể tốn O(h)); `hasNext()` là O(1).
- **Bộ nhớ:** O(h), với h là chiều cao cây (O(log n) nếu cây cân bằng, O(n) nếu cây lệch).

### Sau bài này bạn nên biết

- Mẫu "**biến thuật toán duyệt thành bộ lặp**": chuyển đệ quy sang ngăn xếp tường minh rồi cắt vòng lặp thành từng bước. Cách này dùng được cho duyệt tiền thứ tự, hậu thứ tự, danh sách lồng nhau...
- Tính **lười** (lazy): chỉ làm đúng phần việc cần cho giá trị tiếp theo, không duyệt trước cả cây.
- Phân biệt O(1) **khấu hao** với O(1) **mỗi lần**: một `next()` có thể đẩy cả một nhánh dài.
- Bài thiết kế có hàm khởi tạo nhận cây; trong repo, `tests.json` khai báo `"types": {"ctor": ["TreeNode"]}` để bộ chạy test dựng cây từ mảng.

### Bài nâng cao gợi ý

- [230. Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/): gọi `next()` k lần chính là đáp án; cùng kỹ thuật duyệt trung thứ tự dừng sớm.
- [653. Two Sum IV - Input is a BST](https://leetcode.com/problems/two-sum-iv-input-is-a-bst/): dùng hai bộ lặp chạy ngược chiều (tăng và giảm) như hai con trỏ trên mảng đã sắp xếp.
- [284. Peeking Iterator](https://leetcode.com/problems/peeking-iterator/): một bài thiết kế bộ lặp khác, thêm khả năng xem trước phần tử kế tiếp.
- [341. Flatten Nested List Iterator](https://leetcode.com/problems/flatten-nested-list-iterator/): biến duyệt cấu trúc lồng nhau thành bộ lặp bằng ngăn xếp, giống hệt ý tưởng ở đây.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Binary Tree, Stack, Tree)
- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095) (Binary Search Tree, Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Tree)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Binary Search Tree, Binary Tree, Tree)
- [108. Convert Sorted Array to Binary Search Tree](13-cay-nhi-phan.md#p0108) (Binary Search Tree, Binary Tree, Tree)
