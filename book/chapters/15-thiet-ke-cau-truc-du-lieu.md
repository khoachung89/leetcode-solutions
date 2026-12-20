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
4. **Hai cấu trúc soi nhau:** một mảng để chọn ngẫu nhiên và một bảng băm để biết vị trí, cùng cập nhật khi xóa bằng cách đổi chỗ với phần tử cuối ([380. Insert Delete GetRandom O(1)](#p0380)).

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
| 225 | [Implement Stack using Queues](#p0225) | Dễ | Single queue rotated after each push |
| 232 | [Implement Queue using Stacks](#p0232) | Dễ | Inbox and outbox stacks, refill outbox only when empty |
| 284 | [Peeking Iterator](#p0284) | Trung bình | Read one item ahead into a buffer |
| 295 | [Find Median from Data Stream](#p0295) | Khó | Two heaps: max-heap for the lower half, min-heap for the upper half |
| 297 | [Serialize and Deserialize Binary Tree](#p0297) | Khó | Level-order encoding with a null marker, rebuilt with a queue |
| 341 | [Flatten Nested List Iterator](#p0341) | Trung bình | Lazy DFS with an explicit stack of (list, index) frames |
| 355 | [Design Twitter](#p0355) | Trung bình | Per-user timestamped tweet lists merged with a max-heap (k-way merge) |
| 380 | [Insert Delete GetRandom O(1)](#p0380) | Trung bình | Array plus value-to-index map, swap with last on delete |
| 381 | [Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) | Khó | Array plus value-to-index-set map, swap with last on delete |
| 382 | [Linked List Random Node](#p0382) | Trung bình | Reservoir sampling (keep the k-th item with probability 1/k) |
| 384 | [Shuffle an Array](#p0384) | Trung bình | Fisher-Yates shuffle |
| 398 | [Random Pick Index](#p0398) | Trung bình | Value-to-indexes hash map (reservoir sampling as the O(1)-memory variant) |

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
- [380. Insert Delete GetRandom O(1)](#p0380): lại ghép bảng băm với một cấu trúc khác (mảng) để mọi thao tác đều O(1).

### Bài liên quan (cùng tag)

- [355. Design Twitter](#p0355) (Design, Hash Table, Linked List)
- [138. Copy List with Random Pointer](06-danh-sach-lien-ket.md#p0138) (Hash Table, Linked List)
- [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141) (Hash Table, Linked List)
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142) (Hash Table, Linked List)
- [160. Intersection of Two Linked Lists](06-danh-sach-lien-ket.md#p0160) (Hash Table, Linked List)
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208) (Design, Hash Table)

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

- [232. Implement Queue using Stacks](#p0232): ghép hai ngăn xếp thành hàng đợi; kết hợp với bài này sẽ cho hàng đợi có `getMin` O(1) khấu hao.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): lấy max của cửa sổ trượt, cần hàng đợi hai đầu đơn điệu thay cho ngăn xếp kèm min.
- [716. Max Stack](https://leetcode.com/problems/max-stack/): phải `popMax` ở giữa ngăn xếp, cần thêm cấu trúc có thứ tự.
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150): một bài ngăn xếp kinh điển khác để luyện thao tác đẩy/lấy.

### Bài liên quan (cùng tag)

- [173. Binary Search Tree Iterator](#p0173) (Design, Stack)
- [225. Implement Stack using Queues](#p0225) (Design, Stack)
- [232. Implement Queue using Stacks](#p0232) (Design, Stack)
- [341. Flatten Nested List Iterator](#p0341) (Design, Stack)
- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Stack)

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

- [230. Kth Smallest Element in a BST](13-cay-nhi-phan.md#p0230): gọi `next()` k lần chính là đáp án; cùng kỹ thuật duyệt trung thứ tự dừng sớm.
- [653. Two Sum IV - Input is a BST](https://leetcode.com/problems/two-sum-iv-input-is-a-bst/): dùng hai bộ lặp chạy ngược chiều (tăng và giảm) như hai con trỏ trên mảng đã sắp xếp.
- [284. Peeking Iterator](#p0284): một bài thiết kế bộ lặp khác, thêm khả năng xem trước phần tử kế tiếp.
- [341. Flatten Nested List Iterator](#p0341): biến duyệt cấu trúc lồng nhau thành bộ lặp bằng ngăn xếp, giống hệt ý tưởng ở đây.

### Bài liên quan (cùng tag)

- [341. Flatten Nested List Iterator](#p0341) (Design, Iterator, Stack, Tree)
- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Binary Tree, Stack, Tree)
- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095) (Binary Search Tree, Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Tree)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Binary Search Tree, Binary Tree, Tree)

---

## <a id="p0225"></a>225. Implement Stack using Queues

**Độ khó:** Dễ · **Tag:** Stack, Design, Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-stack-using-queues/) · [Lời giải 4 ngôn ngữ](../../easy/0225-implement-stack-using-queues/)

### Bài toán hỏi gì

Xây dựng một ngăn xếp (vào sau, ra trước) với các thao tác `push`, `pop`, `top`, `empty`, nhưng bên trong chỉ được dùng các thao tác của **hàng đợi**: thêm vào cuối, lấy ra hoặc xem phần tử ở đầu, hỏi kích thước và kiểm tra rỗng.

### Cách nghĩ

- Hàng đợi trả phần tử theo **thứ tự đến**, ngăn xếp trả theo **thứ tự ngược lại**. Mâu thuẫn nằm ở chỗ: phần tử mới nhất lại nằm ở cuối hàng, chỗ ta không lấy ra được.
- **Câu hỏi then chốt:** có cách nào giữ hàng đợi luôn ở "thứ tự ngăn xếp", tức phần tử mới nhất **đứng đầu hàng**, không?
- Có. Giả sử trước khi thêm, hàng đợi đã đúng thứ tự ngăn xếp với `k` phần tử. Thêm `x` vào cuối, rồi lần lượt lấy `k` phần tử cũ ở đầu ra và xếp lại vào cuối. `k` phần tử này giữ nguyên thứ tự tương đối với nhau, chỉ bị dời ra sau `x`. Thế là `x` đứng đầu: đúng thứ tự ngăn xếp.
- Ta đã dồn toàn bộ chi phí vào `push` (O(n)) để `pop` và `top` chỉ là thao tác ở đầu hàng, O(1). Cách ngược lại (push rẻ, pop đắt, dùng hai hàng đợi) cũng đúng, nhưng phải chuyển qua lại nhiều hơn và `top` cũng đắt.
- Đây là bài tập về **bất biến (invariant)**: chọn một trạng thái luôn đúng sau mỗi thao tác, rồi để mỗi thao tác chỉ việc giữ bất biến đó.

### Kiến thức cần có trước

- Ngăn xếp (LIFO) và hàng đợi (FIFO); xem [20. Valid Parentheses](07-ngan-xep.md#p0020) cho ứng dụng của ngăn xếp.
- Bài thiết kế lớp có trạng thái như [155. Min Stack](#p0155).
- Hàng đợi trong từng ngôn ngữ: `collections.deque` (Python), `Queue<int>` (C#); trong JS/TS dùng mảng với `push`/`shift`.

### Ý tưởng và sơ đồ

Diễn biến của hàng đợi (đầu hàng bên trái) với `push(1), push(2), push(3)`:

```mermaid
flowchart TD
    A["push(1): [1]"] --> B["push(2): thêm vào cuối<br/>[1, 2]"]
    B --> C["xoay 1 lần: lấy 1 ra, xếp lại cuối<br/>[2, 1]"]
    C --> D["push(3): thêm vào cuối<br/>[2, 1, 3]"]
    D --> E["xoay 2 lần<br/>[1, 3, 2] rồi [3, 2, 1]"]
    E --> F(["pop() = 3, top() = 2"])
```

Mỗi lần `push`, số lần xoay đúng bằng số phần tử cũ:

```mermaid
flowchart LR
    P["push(x)"] --> Q["thêm x vào cuối"]
    Q --> R{"đã xoay đủ size - 1 lần?"}
    R -- "Chưa" --> S["lấy đầu hàng, thêm vào cuối"] --> R
    R -- "Rồi" --> T(["x ở đầu hàng"])
```

### Các bước giải

1. Giữ một hàng đợi `q`.
2. `push(x)`: thêm `x` vào cuối, sau đó lặp `size - 1` lần: lấy phần tử đầu và thêm lại vào cuối.
3. `pop()`: lấy và trả về phần tử đầu hàng.
4. `top()`: trả về phần tử đầu hàng.
5. `empty()`: hàng đợi rỗng.

### Độ phức tạp

- **Thời gian:** `push` O(n) vì phải xoay mọi phần tử cũ; `pop`, `top`, `empty` O(1).
- **Bộ nhớ:** O(n) cho n phần tử đang lưu.

### Sau bài này bạn nên biết

- Khi phải giả lập cấu trúc này bằng cấu trúc khác, hãy chọn **thao tác nào chịu chi phí** và giữ một bất biến để các thao tác còn lại rẻ.
- "Xoay" hàng đợi (lấy đầu, thêm cuối) giữ nguyên thứ tự vòng tròn; đây là thủ thuật dùng lại được ở nhiều bài mô phỏng.
- Trong JS, `shift()` trên mảng về lý thuyết là O(n); với dữ liệu lớn nên tự viết hàng đợi bằng chỉ số đầu hoặc danh sách liên kết.
- So sánh với bài ngược lại ([232. Implement Queue using Stacks](#p0232)): ở đó đạt được O(1) **khấu hao**, còn ở đây một hàng đợi không thể làm tốt hơn O(n) cho một trong hai thao tác.

### Bài nâng cao gợi ý

- [232. Implement Queue using Stacks](#p0232): bài đối xứng, dùng hai ngăn xếp và phân tích khấu hao.
- [155. Min Stack](#p0155): ngăn xếp có thêm `getMin` O(1), luyện ý tưởng lưu kèm thông tin ở mỗi tầng.
- [622. Design Circular Queue](https://leetcode.com/problems/design-circular-queue/): tự cài hàng đợi trên mảng vòng, hiểu cách hàng đợi hoạt động bên trong.

### Bài liên quan (cùng tag)

- [232. Implement Queue using Stacks](#p0232) (Design, Queue, Stack)
- [341. Flatten Nested List Iterator](#p0341) (Design, Queue, Stack)
- [155. Min Stack](#p0155) (Design, Stack)
- [173. Binary Search Tree Iterator](#p0173) (Design, Stack)
- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Stack)

---

## <a id="p0232"></a>232. Implement Queue using Stacks

**Độ khó:** Dễ · **Tag:** Stack, Design, Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-queue-using-stacks/) · [Lời giải 4 ngôn ngữ](../../easy/0232-implement-queue-using-stacks/)

### Bài toán hỏi gì

Xây dựng một hàng đợi (vào trước, ra trước) với `push`, `pop`, `peek`, `empty`, nhưng bên trong chỉ được dùng thao tác của **ngăn xếp**: đẩy lên đỉnh, xem hoặc lấy phần tử ở đỉnh, hỏi kích thước. Yêu cầu nâng cao: mỗi thao tác chạy O(1) **khấu hao**.

### Cách nghĩ

- **Ngây thơ:** mỗi lần `pop`, đổ hết ngăn xếp sang một ngăn xếp phụ để lấy phần tử dưới đáy, rồi đổ ngược về. Mỗi `pop` tốn O(n), cả chuỗi n thao tác tốn O(n²).
- **Quan sát:** đổ một ngăn xếp sang ngăn xếp khác thì **đảo ngược thứ tự**. Phần tử cũ nhất (nằm dưới đáy) sẽ lên đỉnh, đúng là phần tử hàng đợi cần trả ra tiếp theo.
- **Câu hỏi then chốt:** sau khi đổ sang, có cần đổ ngược về không? Không! Cứ để các phần tử nằm ở ngăn xếp thứ hai (`outbox`) và phục vụ `pop` từ đó. Phần tử mới thì đẩy vào ngăn xếp thứ nhất (`inbox`).
- Nhưng phải cẩn thận **khi nào được đổ**: chỉ đổ khi `outbox` **rỗng**. Mọi phần tử đang ở `outbox` đều cũ hơn mọi phần tử ở `inbox`; nếu đổ sớm, phần tử mới sẽ đè lên phần tử cũ và phá thứ tự.
- Với quy tắc đó, mỗi phần tử chỉ được đẩy vào `inbox` một lần, chuyển sang `outbox` một lần và lấy ra một lần. Một lần `pop` có thể tốn O(n), nhưng tổng chi phí của cả chuỗi thao tác chỉ là O(số thao tác), nên trung bình O(1): đó là **phân tích khấu hao**.

### Kiến thức cần có trước

- Ngăn xếp và hàng đợi, xem bài đối xứng [225. Implement Stack using Queues](#p0225).
- Bài thiết kế lớp có trạng thái như [155. Min Stack](#p0155).
- Khái niệm độ phức tạp khấu hao: chi phí trung bình trên một chuỗi thao tác, không phải trên từng thao tác.

### Ý tưởng và sơ đồ

Chuỗi `push(1), push(2), pop, push(3), pop, pop` (đỉnh ngăn xếp viết bên phải):

```mermaid
flowchart TD
    A["push 1, push 2<br/>inbox [1, 2], outbox []"] --> B["pop: outbox rỗng, đổ sang<br/>inbox [], outbox [2, 1]"]
    B --> C["lấy đỉnh outbox: trả 1<br/>outbox [2]"]
    C --> D["push 3<br/>inbox [3], outbox [2]"]
    D --> E["pop: outbox còn 2, KHÔNG đổ<br/>trả 2"]
    E --> F["pop: outbox rỗng, đổ 3 sang<br/>trả 3"]
```

Quy tắc quyết định duy nhất của lời giải:

```mermaid
flowchart LR
    P["pop() hoặc peek()"] --> Q{"outbox rỗng?"}
    Q -- "Có" --> R["đổ toàn bộ inbox sang outbox"] --> S["dùng đỉnh outbox"]
    Q -- "Không" --> S
```

### Các bước giải

1. `push(x)`: đẩy `x` vào `inbox`.
2. Hàm phụ `shift()`: nếu `outbox` rỗng thì lấy lần lượt mọi phần tử của `inbox` đẩy sang `outbox`.
3. `pop()`: gọi `shift()`, rồi lấy đỉnh `outbox`.
4. `peek()`: gọi `shift()`, rồi xem đỉnh `outbox`.
5. `empty()`: cả hai ngăn xếp đều rỗng.

### Độ phức tạp

- **Thời gian:** O(1) khấu hao cho mỗi thao tác, vì mỗi phần tử chỉ di chuyển giữa hai ngăn xếp đúng một lần; riêng một lần `pop`/`peek` có thể tốn O(n).
- **Bộ nhớ:** O(n) cho n phần tử.

### Sau bài này bạn nên biết

- **Hai ngăn xếp thành một hàng đợi** là mẫu kinh điển; nó còn được dùng để làm hàng đợi có `getMin`/`getMax` khấu hao O(1) bằng cách ghép với [155. Min Stack](#p0155).
- Lập luận khấu hao theo kiểu "mỗi phần tử chỉ đi qua mỗi chặng một lần" rất hay gặp: con trỏ chỉ tiến, phần tử chỉ vào và ra ngăn xếp một lần...
- Lỗi phổ biến: đổ `inbox` sang `outbox` khi `outbox` chưa rỗng, làm sai thứ tự.
- `empty()` phải kiểm tra **cả hai** ngăn xếp.

### Bài nâng cao gợi ý

- [225. Implement Stack using Queues](#p0225): bài ngược lại; ở đó không đạt được O(1) khấu hao với một hàng đợi.
- [155. Min Stack](#p0155): kết hợp với bài này cho ra hàng đợi biết phần tử nhỏ nhất.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): max của cửa sổ trượt; có thể làm bằng hai ngăn xếp kèm max, hoặc gọn hơn bằng hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [225. Implement Stack using Queues](#p0225) (Design, Queue, Stack)
- [341. Flatten Nested List Iterator](#p0341) (Design, Queue, Stack)
- [155. Min Stack](#p0155) (Design, Stack)
- [173. Binary Search Tree Iterator](#p0173) (Design, Stack)
- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Stack)

---

## <a id="p0284"></a>284. Peeking Iterator

**Độ khó:** Trung bình · **Tag:** Array, Design, Iterator · [Đề bài trên LeetCode](https://leetcode.com/problems/peeking-iterator/) · [Lời giải 4 ngôn ngữ](../../medium/0284-peeking-iterator/)

### Bài toán hỏi gì

Cho sẵn một bộ duyệt (iterator) chỉ có `next()` và `hasNext()`. Hãy bọc nó trong một lớp có thêm `peek()`: xem phần tử mà `next()` sắp trả về, nhưng **không** tiêu thụ nó.

### Cách nghĩ

- Bộ duyệt gốc là luồng một chiều: đã đọc một phần tử thì không trả lại được. Vậy muốn "nhìn trước" thì sau khi đọc, ta phải **tự nhớ** phần tử đó.
- **Cách nghĩ đầu tiên:** chỉ đọc khi có người gọi `peek()`, rồi giữ một cờ "đã nhìn trước chưa". Đúng, nhưng mỗi phương thức phải xét hai trạng thái, dễ sai (ví dụ gọi `peek()` hai lần liên tiếp, hay `hasNext()` sau `peek()`).
- **Câu hỏi then chốt:** có bất biến nào làm mọi phương thức trở nên đơn giản? Có: **luôn đi trước đúng một phần tử**. Ngay từ hàm khởi tạo, đọc sẵn phần tử đầu tiên vào một ô đệm `buffer`, kèm cờ `has` cho biết ô đệm có hợp lệ không.
  - `peek()` trả về `buffer`, không chạm vào bộ duyệt gốc;
  - `hasNext()` trả về `has`;
  - `next()` trả về `buffer` rồi nạp phần tử kế tiếp vào ô đệm.
- Không còn cờ "đã nhìn chưa", không còn trường hợp đặc biệt. Đây lại là bài học về **chọn bất biến**, giống [155. Min Stack](#p0155) hay [173. Binary Search Tree Iterator](#p0173).

### Kiến thức cần có trước

- Giao diện iterator: `next()`/`hasNext()`; [173. Binary Search Tree Iterator](#p0173) là một bài thiết kế iterator khác.
- Mẫu thiết kế "bọc" (wrapper/decorator): lớp mới dùng lại đối tượng cũ và thêm hành vi.
- Trong C#, `IEnumerator<int>` dùng `MoveNext()` và `Current` thay cho `hasNext()`/`next()`.

### Ý tưởng và sơ đồ

Với dữ liệu `[1, 2, 3]` và chuỗi lệnh `next, peek, next, next, hasNext`:

```mermaid
flowchart TD
    A["khởi tạo: đọc trước 1<br/>buffer = 1, has = true"] --> B["next(): trả 1, nạp 2<br/>buffer = 2"]
    B --> C["peek(): trả 2<br/>không đổi gì"]
    C --> D["next(): trả 2, nạp 3<br/>buffer = 3"]
    D --> E["next(): trả 3, hết dữ liệu<br/>has = false"]
    E --> F(["hasNext() = false"])
```

Chỉ `next()` chạm tới bộ duyệt gốc:

```mermaid
flowchart LR
    N["next()"] --> V["v = buffer"]
    V --> H{"iterator.hasNext()?"}
    H -- "Có" --> R["buffer = iterator.next()<br/>has = true"]
    H -- "Không" --> X["has = false"]
    R --> O(["trả về v"])
    X --> O
```

Lưu ý riêng cho C#: trên LeetCode, `IEnumerator<int>` được truyền vào **đã trỏ sẵn tới phần tử đầu tiên** (đã gọi `MoveNext()` một lần), nên hàm khởi tạo đọc thẳng `Current`, còn `Next()` nạp tiếp bằng `MoveNext()`. Bộ kiểm thử của repo dựng enumerator đúng như vậy.

### Các bước giải

1. Khởi tạo: `has = iterator.hasNext()`; nếu đúng, `buffer = iterator.next()`.
2. `peek()`: trả về `buffer`.
3. `next()`: nhớ `v = buffer`; đặt `has = iterator.hasNext()` và nếu đúng thì `buffer = iterator.next()`; trả về `v`.
4. `hasNext()`: trả về `has`.

### Độ phức tạp

- **Thời gian:** O(1) cho mỗi thao tác.
- **Bộ nhớ:** O(1) ngoài bộ duyệt gốc.

### Sau bài này bạn nên biết

- **Đọc trước một phần tử (lookahead)** là kỹ thuật chung của bộ phân tích cú pháp, bộ đọc luồng, trình gộp nhiều luồng.
- Đọc trước **ngay từ đầu** thường đơn giản hơn đọc lười có cờ trạng thái.
- Lời giải không phụ thuộc kiểu phần tử, nên tổng quát hóa thành lớp generic (`PeekingIterator<T>`) là phần mở rộng tự nhiên; khi đó dùng cờ `has` thay vì giá trị đặc biệt như `null` để đánh dấu hết dữ liệu.

### Bài nâng cao gợi ý

- [173. Binary Search Tree Iterator](#p0173): iterator duyệt BST theo thứ tự giữa, giữ trạng thái bằng ngăn xếp.
- [341. Flatten Nested List Iterator](#p0341): iterator trên danh sách lồng nhau, cần đọc trước để trả lời `hasNext()` đúng.
- [281. Zigzag Iterator](https://leetcode.com/problems/zigzag-iterator/): xen kẽ nhiều iterator, luyện quản lý trạng thái của nhiều luồng.

### Bài liên quan (cùng tag)

- [173. Binary Search Tree Iterator](#p0173) (Design, Iterator)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Design)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Design)
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307) (Array, Design)
- [341. Flatten Nested List Iterator](#p0341) (Design, Iterator)
- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design)

---

## <a id="p0295"></a>295. Find Median from Data Stream

**Độ khó:** Khó · **Tag:** Two Pointers, Design, Sorting, Heap (Priority Queue), Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/find-median-from-data-stream/) · [Lời giải 4 ngôn ngữ](../../hard/0295-find-median-from-data-stream/)

### Bài toán hỏi gì

Thiết kế một cấu trúc nhận lần lượt từng số nguyên (`addNum`) và có thể trả lời bất cứ lúc nào **trung vị** của mọi số đã nhận (`findMedian`): phần tử ở giữa nếu số lượng lẻ, trung bình cộng hai phần tử giữa nếu số lượng chẵn.

### Cách nghĩ

- **Ngây thơ 1:** lưu mọi số, mỗi lần hỏi thì sắp xếp: O(n log n) mỗi truy vấn.
- **Ngây thơ 2:** giữ một mảng luôn được sắp xếp, chèn đúng chỗ. Hỏi trung vị O(1), nhưng chèn vào giữa mảng tốn O(n) vì phải dời phần tử.
- **Câu hỏi then chốt:** trung vị thực sự phụ thuộc vào cái gì? Chỉ phụ thuộc vào **ranh giới** giữa nửa nhỏ và nửa lớn của dãy. Thứ tự **bên trong** mỗi nửa hoàn toàn không quan trọng. Ta đang tốn công giữ một thứ tự đầy đủ mà không cần.
- Mỗi nửa chỉ cần trả lời một câu: nửa nhỏ cần biết **phần tử lớn nhất** của nó, nửa lớn cần biết **phần tử nhỏ nhất**. Cấu trúc trả lời "lớn nhất/nhỏ nhất" với thêm, bớt O(log n) chính là **đống (heap)**.
- Vậy dùng hai đống:
  - `low`: đống **max** chứa nửa nhỏ;
  - `high`: đống **min** chứa nửa lớn.
- Hai bất biến cần giữ:
  1. mọi phần tử của `low` đều ≤ mọi phần tử của `high`;
  2. `low` có cùng kích thước với `high` hoặc nhiều hơn đúng một phần tử.
- Khi đó trung vị là đỉnh của `low` (nếu tổng lẻ) hoặc trung bình hai đỉnh (nếu tổng chẵn).
- Thêm số mới sao cho giữ được cả hai bất biến? Một mẹo gọn: cho số mới **đi qua cả hai đống**. Đẩy vào `low`, lấy max của `low` chuyển sang `high`: lúc này phần tử lớn nhất của nửa nhỏ đã sang đúng phía, bất biến 1 chắc chắn đúng. Nếu `high` lớn hơn `low` thì chuyển min của `high` về `low` để sửa bất biến 2. Không cần rẽ nhánh theo giá trị.

### Kiến thức cần có trước

- Đống nhị phân và hàng đợi ưu tiên: `heapq` (Python, chỉ có đống min nên lưu số đối để làm đống max), `PriorityQueue<TElement, TPriority>` (C#); JS/TS không có sẵn nên phải tự viết.
- Định nghĩa trung vị với số lượng chẵn, lẻ; xem [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) cho trung vị của hai mảng đã sắp xếp.
- Phân tích độ phức tạp của thao tác trên đống: thêm/lấy đỉnh O(log n), xem đỉnh O(1).

### Ý tưởng và sơ đồ

Hình dung hai đống quay "đỉnh" vào nhau, trung vị nằm ngay ở chỗ giáp ranh:

```mermaid
flowchart LR
    L["low (đống max)<br/>nửa nhỏ: 1, 2, 5"] -- "đỉnh 5" --> M(["trung vị<br/>ở ranh giới"])
    H["high (đống min)<br/>nửa lớn: 6, 9"] -- "đỉnh 6" --> M
```

Diễn biến khi lần lượt thêm `6, 10, 2`:

```mermaid
flowchart TD
    A["thêm 6: low [6] sang high<br/>high lớn hơn, trả 6 về low<br/>low {6}, high {}: trung vị 6"] --> B["thêm 10: vào low, max 10 sang high<br/>low {6}, high {10}: trung vị 8"]
    B --> C["thêm 2: vào low, max 6 sang high<br/>high {6, 10} lớn hơn, trả 6 về low<br/>low {2, 6}, high {10}: trung vị 6"]
```

Các bước của `addNum(x)`:

```mermaid
flowchart LR
    X["addNum(x)"] --> P1["đẩy x vào low"]
    P1 --> P2["lấy max của low<br/>đẩy sang high"]
    P2 --> Q{"high nhiều phần tử<br/>hơn low?"}
    Q -- "Có" --> P3["lấy min của high<br/>đẩy về low"]
    Q -- "Không" --> Z(["xong"])
    P3 --> Z
```

### Các bước giải

1. Tạo `low` (đống max) và `high` (đống min), ban đầu rỗng.
2. `addNum(x)`: đẩy `x` vào `low`; lấy đỉnh `low` đẩy sang `high`; nếu `high` nhiều phần tử hơn `low`, lấy đỉnh `high` đẩy về `low`.
3. `findMedian()`: nếu `low` nhiều phần tử hơn, trả về đỉnh `low`; ngược lại trả về `(đỉnh low + đỉnh high) / 2` dưới dạng số thực.

### Độ phức tạp

- **Thời gian:** `addNum` O(log n) (vài thao tác trên đống), `findMedian` O(1).
- **Bộ nhớ:** O(n) để lưu mọi số đã nhận.

### Sau bài này bạn nên biết

- **Hai đống quay đầu vào nhau** là mẫu chuẩn khi cần theo dõi một "điểm cắt" của dãy động: trung vị, phân vị, phần tử thứ k.
- Hãy hỏi "câu trả lời phụ thuộc vào phần nào của dữ liệu?"; ở đây chỉ là ranh giới, nên không cần sắp xếp toàn bộ.
- Mẹo "cho phần tử đi qua cả hai đống" giúp tránh các so sánh dễ sai.
- Chú ý kiểu dữ liệu: trung vị là số thực; khi cộng hai đỉnh trong C#, ép sang `long` trước để không tràn.
- Câu hỏi mở rộng: nếu mọi số nằm trong `[0, 100]`, đếm tần suất bằng mảng 101 ô là đủ; nếu 99% số nằm trong khoảng đó, dùng mảng đếm cho phần lớn và hai bộ đếm phụ cho phần ngoài.

### Bài nâng cao gợi ý

- [480. Sliding Window Median](https://leetcode.com/problems/sliding-window-median/): trung vị của cửa sổ trượt; phải xóa phần tử cũ khỏi hai đống, thường dùng xóa lười.
- [703. Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/): chỉ cần một đống kích thước k, phiên bản đơn giản của ý tưởng "giữ ranh giới".
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): phần tử thứ k với dữ liệu tĩnh, so sánh đống với chọn nhanh (quickselect).
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004): trung vị của hai mảng đã sắp xếp, cũng là bài tìm "điểm cắt" nhưng bằng tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Sorting, Two Pointers)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Sorting, Two Pointers)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Sorting, Two Pointers)
- [75. Sort Colors](02-hai-con-tro.md#p0075) (Sorting, Two Pointers)
- [88. Merge Sorted Array](02-hai-con-tro.md#p0088) (Sorting, Two Pointers)
- [148. Sort List](06-danh-sach-lien-ket.md#p0148) (Sorting, Two Pointers)

---

## <a id="p0297"></a>297. Serialize and Deserialize Binary Tree

**Độ khó:** Khó · **Tag:** String, Tree, Depth-First Search, Breadth-First Search, Design, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) · [Lời giải 4 ngôn ngữ](../../hard/0297-serialize-and-deserialize-binary-tree/)

### Bài toán hỏi gì

Viết hai hàm: một hàm biến cây nhị phân thành một chuỗi, hàm kia dựng lại từ chuỗi đó một cây giống hệt (cùng hình dạng, cùng giá trị). Định dạng chuỗi do ta tự chọn; yêu cầu duy nhất là giải mã một chuỗi đã mã hóa phải cho lại đúng cây ban đầu.

### Cách nghĩ

- **Thử đơn giản nhất:** ghi các giá trị theo một phép duyệt, ví dụ thứ tự trước. Nhưng một danh sách giá trị thôi là **mơ hồ**: `1, 2` có thể là `2` làm con trái hoặc con phải của `1`. Phép duyệt làm mất thông tin về **hình dạng**.
- **Cách cổ điển:** ghi **hai** phép duyệt (thứ tự trước và thứ tự giữa) rồi dựng lại như [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105). Đúng, nhưng chuỗi dài gấp đôi và chỉ dùng được khi các giá trị khác nhau; đề này cho phép giá trị trùng.
- **Câu hỏi then chốt:** thông tin nào bị thiếu? Chỉ là chỗ **không có con**. Nếu ghi thêm một ký hiệu (ví dụ `#`) cho mỗi con rỗng, phép duyệt trở nên **khả nghịch**: khi đọc lại, ta luôn biết token tiếp theo thuộc về vị trí nào.
- Chọn phép duyệt nào? Cả thứ tự trước lẫn theo tầng (BFS) đều được. Lời giải ở đây dùng **BFS** vì cả hai chiều đều viết được bằng hàng đợi, không đệ quy, nên an toàn với cây dạng chuỗi rất sâu. Nó cũng gần với cách LeetCode tự biểu diễn cây.
- Khi giải mã theo tầng, mấu chốt là: các nút được lấy ra khỏi hàng đợi **đúng theo thứ tự** mà lúc mã hóa ta đã ghi con của chúng, nên "hai token tiếp theo" luôn là con trái và con phải của nút vừa lấy ra.

### Kiến thức cần có trước

- Duyệt cây theo tầng bằng hàng đợi ([102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102)).
- Dựng cây từ phép duyệt ([105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105)), để thấy vì sao một phép duyệt không có ký hiệu rỗng là chưa đủ.
- Tách chuỗi theo dấu phân cách và đổi chuỗi sang số (lưu ý số âm, nên không đọc từng ký tự).

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, null, null, 4, 5]` được mã hóa thành `1,2,3,#,#,4,5,#,#,#,#`:

```mermaid
flowchart TD
    N1["1"] --> N2["2"]
    N1 --> N3["3"]
    N2 --> E1["#"]
    N2 --> E2["#"]
    N3 --> N4["4"]
    N3 --> N5["5"]
    N4 --> E3["#"]
    N4 --> E4["#"]
    N5 --> E5["#"]
    N5 --> E6["#"]
```

Giải mã: mỗi nút lấy khỏi hàng đợi "tiêu thụ" đúng hai token tiếp theo:

```mermaid
flowchart TD
    S["tokens = 1,2,3,#,#,4,5,#,#,#,#<br/>tạo gốc 1, queue = [1], i = 1"] --> A["lấy 1: token 2 và 3<br/>gắn con, queue = [2, 3], i = 3"]
    A --> B["lấy 2: token # và #<br/>không gắn gì, i = 5"]
    B --> C["lấy 3: token 4 và 5<br/>gắn con, queue = [4, 5], i = 7"]
    C --> D["lấy 4, lấy 5: bốn token #<br/>queue rỗng, dừng"]
```

Quy tắc cho mỗi nút lấy ra:

```mermaid
flowchart LR
    T["lấy node khỏi queue"] --> L{"tokens[i] là #?"}
    L -- "Không" --> LA["gắn con trái mới<br/>đưa vào queue"]
    L -- "Có" --> R{"tokens[i+1] là #?"}
    LA --> R
    R -- "Không" --> RA["gắn con phải mới<br/>đưa vào queue"]
    R -- "Có" --> N(["i += 2"])
    RA --> N
```

Bộ kiểm thử của repo kiểm tra theo kiểu khứ hồi giống LeetCode: một `Codec` mã hóa, một `Codec` **mới** giải mã, rồi so cây thu được với cây ban đầu; chuỗi trung gian không bị kiểm tra. Trong JS/TS, LeetCode dùng hai hàm rời `serialize` và `deserialize` thay vì lớp.

### Các bước giải

1. `serialize(root)`: cây rỗng thì trả về chuỗi rỗng. Ngược lại duyệt BFS từ gốc; với mỗi phần tử lấy khỏi hàng đợi: nếu null thì ghi `#`, nếu không thì ghi giá trị và đưa cả hai con vào hàng đợi. Nối các token bằng dấu phẩy.
2. `deserialize(data)`: chuỗi rỗng thì trả về null. Tách theo dấu phẩy, tạo gốc từ token đầu tiên, đặt `i = 1`, hàng đợi chứa gốc.
3. Trong khi hàng đợi còn nút: lấy một nút; nếu `tokens[i]` khác `#` thì tạo con trái và đưa vào hàng đợi; làm tương tự với `tokens[i + 1]` cho con phải; tăng `i` thêm 2.

### Độ phức tạp

- **Thời gian:** O(n) cho mỗi chiều, mỗi nút và mỗi chỗ rỗng được xử lý một lần.
- **Bộ nhớ:** O(n) cho chuỗi kết quả và hàng đợi.

### Sau bài này bạn nên biết

- Một phép duyệt **có ghi chỗ rỗng** đủ để mô tả trọn vẹn một cây nhị phân, kể cả khi giá trị trùng nhau.
- Với n nút luôn có n + 1 chỗ rỗng, nên chuỗi có 2n + 1 token; có thể cắt bớt các `#` ở cuối như LeetCode làm để chuỗi ngắn hơn.
- Phiên bản thứ tự trước dùng đệ quy cũng rất phổ biến: mã hóa "gốc, trái, phải", giải mã bằng một con trỏ toàn cục đọc token theo cùng thứ tự.
- Thiết kế định dạng: chọn dấu phân cách không xuất hiện trong dữ liệu và xử lý số âm; trong thực tế còn cân nhắc độ gọn (nhị phân thay vì văn bản).

### Bài nâng cao gợi ý

- [449. Serialize and Deserialize BST](https://leetcode.com/problems/serialize-and-deserialize-bst/): với BST, chỉ cần thứ tự trước, không cần ký hiệu rỗng, nhờ tính chất trái nhỏ phải lớn.
- [428. Serialize and Deserialize N-ary Tree](https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/): mỗi nút có số con thay đổi, phải ghi thêm số con hoặc dấu kết thúc.
- [331. Verify Preorder Serialization of a Binary Tree](04-xu-ly-chuoi.md#p0331): kiểm tra một chuỗi thứ tự trước có ký hiệu `#` có hợp lệ không, mà không dựng cây.
- [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105): dựng cây từ hai phép duyệt, cách tiếp cận đối lập với ký hiệu rỗng.

### Bài liên quan (cùng tag)

- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](13-cay-nhi-phan.md#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](13-cay-nhi-phan.md#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](13-cay-nhi-phan.md#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0341"></a>341. Flatten Nested List Iterator

**Độ khó:** Trung bình · **Tag:** Stack, Tree, Depth-First Search, Design, Queue, Iterator · [Đề bài trên LeetCode](https://leetcode.com/problems/flatten-nested-list-iterator/) · [Lời giải 4 ngôn ngữ](../../medium/0341-flatten-nested-list-iterator/)

### Bài toán hỏi gì

Cho một danh sách mà mỗi phần tử hoặc là số nguyên, hoặc lại là một danh sách cùng kiểu (lồng nhau tùy ý). Hãy xây một bộ duyệt với `hasNext()` và `next()` trả lần lượt mọi số nguyên theo thứ tự từ trái sang phải, như thể cấu trúc đã được "duỗi phẳng".

### Cách nghĩ

- **Nhìn ra cấu trúc:** danh sách lồng nhau chính là một **cây**: số nguyên là lá, danh sách là nút trong. Thứ tự cần trả về là thứ tự mà phép duyệt theo chiều sâu (DFS) gặp các lá.
- **Cách đầu tiên:** chạy DFS đệ quy ngay trong hàm khởi tạo, gom hết số vào một mảng, rồi `next()` chỉ việc đọc mảng. Đúng và dễ viết, nhưng tốn O(N) thời gian và bộ nhớ trước khi trả được số đầu tiên, kể cả khi người dùng chỉ cần vài số.
- **Câu hỏi then chốt:** có thể **tạm dừng** DFS giữa chừng không? Đệ quy không cho ta dừng lại rồi đi tiếp, nhưng ngăn xếp gọi hàm của DFS chỉ là danh sách các "khung": *đang ở danh sách nào, tới vị trí nào*. Tự giữ các khung đó trên một ngăn xếp tường minh là ta có một DFS dừng được bất cứ lúc nào.
- **Ai làm việc?** Đặt toàn bộ việc "đi" vào `hasNext()`: bỏ khung đã hết, bước vào danh sách con, dừng ngay khi đỉnh ngăn xếp chỉ vào một số. Khi đó `next()` chỉ cần lấy số đó. Cách chia việc này khiến gọi `hasNext()` nhiều lần liên tiếp vẫn an toàn.
- **Bẫy:** chỉ kiểm tra "ngăn xếp còn rỗng không" là sai, vì có thể còn những danh sách rỗng như `[[], [[]]]` mà không còn số nào. `hasNext()` phải **nhìn trước** tới số thật sự kế tiếp.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu, đệ quy và khử đệ quy bằng ngăn xếp ([94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094), [144. Binary Tree Preorder Traversal](13-cay-nhi-phan.md#p0144)).
- Thiết kế iterator: [173. Binary Search Tree Iterator](#p0173) cũng giữ một DFS "dừng giữa chừng" trên ngăn xếp.
- Giao diện `NestedInteger` của LeetCode: `isInteger()`, `getInteger()`, `getList()`.

### Ý tưởng và sơ đồ

Mỗi khung trên ngăn xếp là cặp `(danh sách, chỉ số phần tử kế tiếp)`. Vòng lặp trong `hasNext()`:

```mermaid
flowchart TD
    S{"Ngăn xếp rỗng?"} -- "Có" --> F(["trả false"])
    S -- "Không" --> T{"Khung đỉnh đã hết?"}
    T -- "Có" --> P["bỏ khung đỉnh"] --> S
    T -- "Không" --> I{"Phần tử đang chỉ<br/>là số nguyên?"}
    I -- "Có" --> R(["trả true"])
    I -- "Không" --> D["tăng chỉ số khung đỉnh<br/>đẩy (danh sách con, 0)"] --> S
```

Lần theo dữ liệu `[[1, 1], 2, [1, 1]]` (viết tắt `L` là danh sách ngoài):

```mermaid
flowchart LR
    A["(L,0)<br/>gặp [1,1]"] --> B["(L,1) (A,0)<br/>next = 1"]
    B --> C["(L,1) (A,1)<br/>next = 1"]
    C --> D["(L,1) (A,2) hết<br/>bỏ, còn (L,1)<br/>next = 2"]
    D --> E["(L,2) gặp [1,1]<br/>đẩy (B,0)<br/>next = 1, 1"]
    E --> G(["mọi khung hết<br/>hasNext = false"])
```

Bộ kiểm thử chạy bộ duyệt đúng như LeetCode: gọi `hasNext()`/`next()` tới khi `hasNext()` là false rồi so danh sách thu được. Có thêm một ca gọi `hasNext()` hai lần liên tiếp và một ca toàn danh sách rỗng lồng nhau.

### Các bước giải

1. Khởi tạo: đẩy khung `(nestedList, 0)`.
2. `hasNext()`: trong khi ngăn xếp không rỗng:
   - khung đỉnh hết phần tử: bỏ khung;
   - phần tử đang chỉ là số: trả `true`;
   - phần tử là danh sách: tăng chỉ số của khung đỉnh, đẩy `(danh sách con, 0)`.
   Hết vòng lặp thì trả `false`.
3. `next()`: gọi `hasNext()`, lấy số ở khung đỉnh, tăng chỉ số khung đó, trả số.

### Độ phức tạp

- **Thời gian:** O(1) khấu hao mỗi lần gọi; cả quá trình, mỗi số và mỗi danh sách được đẩy và bỏ đúng một lần.
- **Bộ nhớ:** O(D) với D là độ sâu lồng nhau lớn nhất, thay vì O(N) của cách duỗi phẳng trước.

### Sau bài này bạn nên biết

- Biến một phép đệ quy thành iterator "lười" bằng cách **tự giữ ngăn xếp khung**: mỗi khung là trạng thái của một lần gọi hàm đang dở.
- Đặt việc tìm phần tử kế tiếp vào `hasNext()` và làm nó **idempotent** (gọi nhiều lần không đổi kết quả), còn `next()` chỉ lấy ra.
- Luôn thử dữ liệu có danh sách rỗng, nhất là rỗng lồng trong rỗng; đây là nơi các lời giải "ngăn xếp còn gì không" sai.
- So sánh hai lựa chọn: tính hết trước (đơn giản, tốn bộ nhớ) và tính lười (tiết kiệm, phức tạp hơn). Phỏng vấn thường muốn nghe cả hai.

### Bài nâng cao gợi ý

- [173. Binary Search Tree Iterator](#p0173): iterator trên cây tìm kiếm nhị phân, cùng ý tưởng DFS dừng giữa chừng bằng ngăn xếp.
- [284. Peeking Iterator](#p0284): bọc một iterator để nhìn trước một phần tử.
- [385. Mini Parser](07-ngan-xep.md#p0385): bài ngược lại, dựng `NestedInteger` từ chuỗi bằng ngăn xếp.
- [394. Decode String](07-ngan-xep.md#p0394): chuỗi lồng nhau bằng ngoặc, xử lý bằng ngăn xếp các trạng thái đang dở.

### Bài liên quan (cùng tag)

- [173. Binary Search Tree Iterator](#p0173) (Design, Iterator, Stack, Tree)
- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Depth-First Search, Stack, Tree)
- [114. Flatten Binary Tree to Linked List](13-cay-nhi-phan.md#p0114) (Depth-First Search, Stack, Tree)
- [144. Binary Tree Preorder Traversal](13-cay-nhi-phan.md#p0144) (Depth-First Search, Stack, Tree)
- [145. Binary Tree Postorder Traversal](13-cay-nhi-phan.md#p0145) (Depth-First Search, Stack, Tree)
- [225. Implement Stack using Queues](#p0225) (Design, Queue, Stack)

---

## <a id="p0355"></a>355. Design Twitter

**Độ khó:** Trung bình · **Tag:** Hash Table, Linked List, Design, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/design-twitter/) · [Lời giải 4 ngôn ngữ](../../medium/0355-design-twitter/)

### Bài toán hỏi gì

Thiết kế lớp `Twitter` thu nhỏ: người dùng đăng tweet, theo dõi và bỏ theo dõi nhau, và xem **bảng tin** gồm id của 10 tweet mới nhất do chính họ hoặc những người họ đang theo dõi đăng, mới nhất trước.

### Cách nghĩ

- **Thời gian là gì?** Id tweet không phản ánh thứ tự đăng, nên cần một **đồng hồ toàn cục**: mỗi tweet nhận một số thứ tự tăng dần.
- **Lưu trữ:** mỗi người dùng có danh sách tweet của mình theo thứ tự đăng (tự động sắp theo thời gian) và một tập người đang theo dõi. Đăng, theo dõi, bỏ theo dõi đều O(1).
- **Ngây thơ cho bảng tin:** gom toàn bộ tweet của mọi nguồn rồi sắp xếp, O(T log T) với T là tổng số tweet. Lãng phí vì chỉ cần 10 cái.
- **Câu hỏi mở khóa:** *"Bảng tin là hợp của nhiều danh sách đã sắp; lấy 10 phần tử lớn nhất của chúng thế nào?"* Đây chính là **trộn k danh sách đã sắp** ([23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023)), đọc từ đầu mới nhất. Đưa tweet mới nhất của mỗi nguồn vào một **max-heap** theo thời gian; lấy ra tweet mới nhất tổng thể, rồi đẩy vào tweet liền trước của cùng nguồn. Lặp 10 lần.
- **Chi tiết dễ sai:** người dùng luôn thấy tweet của chính mình, nên tự theo dõi bản thân không được làm tweet hiện hai lần; bỏ theo dõi người chưa theo dõi thì không làm gì.

### Kiến thức cần có trước

- Heap / hàng đợi ưu tiên và bài trộn k danh sách: [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023).
- Bảng băm và tập hợp băm.
- Thiết kế lớp có trạng thái: [146. LRU Cache](#p0146), [155. Min Stack](#p0155).

### Ý tưởng và sơ đồ

Cấu trúc dữ liệu:

```mermaid
flowchart LR
    T["time: đồng hồ toàn cục"] --> P["postTweet(u, id)<br/>tweets[u].append((time, id))"]
    F["follows[u]: tập followee"] --> G["getNewsFeed(u)"]
    P --> G
    G --> H["Max-heap theo time<br/>mỗi nguồn một con trỏ"]
    H --> R(["Tối đa 10 id"])
```

Trộn từ đầu mới nhất, ví dụ người dùng 1 theo dõi 2 và 3:

```mermaid
flowchart TD
    A["Nguồn 1: (t1, 10)<br/>Nguồn 2: (t0, 20), (t3, 21)<br/>Nguồn 3: (t2, 30)"] --> B["Heap ban đầu: t1, t3, t2"]
    B --> C["Lấy t3 → 21, đẩy t0 của nguồn 2"]
    C --> D["Lấy t2 → 30"]
    D --> E["Lấy t1 → 10"]
    E --> F["Lấy t0 → 20, heap rỗng"]
    F --> R(["[21, 30, 10, 20]"])
```

### Các bước giải

1. `postTweet(u, id)`: thêm `(time, id)` vào `tweets[u]`, tăng `time`.
2. `follow(a, b)`: nếu `a != b`, thêm `b` vào `follows[a]`. `unfollow(a, b)`: xóa `b` nếu có.
3. `getNewsFeed(u)`:
   1. Tập nguồn = `follows[u]` cộng thêm `u`.
   2. Mỗi nguồn có tweet: đẩy tweet cuối (kèm chỉ số) vào max-heap theo `time`.
   3. Lặp tối đa 10 lần: lấy tweet mới nhất, ghi id; nếu nguồn đó còn tweet trước thì đẩy vào.
   4. Trả về danh sách id.

### Độ phức tạp

- **Thời gian:** đăng, theo dõi, bỏ theo dõi O(1); bảng tin O(F + 10 log F) với F nguồn.
- **Bộ nhớ:** O(T + E) cho T tweet và E quan hệ theo dõi.

### Sau bài này bạn nên biết

- Bài thiết kế = chọn **cấu trúc cho từng thao tác**, rồi kiểm tra thao tác đắt nhất.
- "Top k mới nhất từ nhiều nguồn đã sắp" ⇒ **trộn k danh sách bằng heap**, dừng sớm sau k phần tử.
- Dùng đồng hồ toàn cục thay vì giả định id tăng theo thời gian.
- Ngoài thực tế, hệ thống lớn thường chọn giữa **kéo khi đọc** (như ở đây) và **đẩy khi ghi** (fan-out vào hộp thư của mỗi follower).

### Bài nâng cao gợi ý

- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn k danh sách liên kết đã sắp bằng heap, lõi của bảng tin.
- [146. LRU Cache](#p0146): thiết kế cấu trúc với nhiều thao tác O(1).
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): trộn k dãy đã sắp, dừng ở phần tử thứ k.
- [295. Find Median from Data Stream](#p0295): thiết kế dùng heap cho luồng dữ liệu.

### Bài liên quan (cùng tag)

- [146. LRU Cache](#p0146) (Design, Hash Table, Linked List)
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023) (Heap (Priority Queue), Linked List)
- [138. Copy List with Random Pointer](06-danh-sach-lien-ket.md#p0138) (Hash Table, Linked List)
- [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141) (Hash Table, Linked List)
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142) (Hash Table, Linked List)
- [160. Intersection of Two Linked Lists](06-danh-sach-lien-ket.md#p0160) (Hash Table, Linked List)

---

## <a id="p0380"></a>380. Insert Delete GetRandom O(1)

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Design, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/insert-delete-getrandom-o1/) · [Lời giải 4 ngôn ngữ](../../medium/0380-insert-delete-getrandom-o1/)

### Bài toán hỏi gì

Thiết kế một tập hợp số nguyên với ba thao tác, mỗi thao tác chạy trung bình O(1): thêm một giá trị (báo nó có mới không), xóa một giá trị (báo nó có tồn tại không), và trả về một phần tử ngẫu nhiên, mọi phần tử có xác suất như nhau.

### Cách nghĩ

- **Thử từng cấu trúc quen thuộc:**
  - **Bảng băm** (`set`): thêm, xóa O(1), nhưng không có cách lấy "phần tử thứ k" nên không chọn ngẫu nhiên đều được nếu không duyệt cả tập, O(n).
  - **Mảng động:** chọn ngẫu nhiên O(1) bằng `vals[chỉ số ngẫu nhiên]`, nhưng xóa ở giữa phải dịch các phần tử phía sau, O(n); kiểm tra tồn tại cũng O(n).
- **Câu hỏi then chốt:** mỗi cấu trúc mạnh đúng chỗ cấu trúc kia yếu. Ghép chúng lại được không? Giữ các giá trị trong **mảng**, và một **bảng băm `giá trị -> chỉ số trong mảng`**. Bảng băm trả lời "có không, ở đâu" trong O(1); mảng lo phần ngẫu nhiên.
- **Chỗ khó còn lại:** xóa ở giữa mảng. Mẹo: tập hợp **không quan tâm thứ tự**, vậy đưa phần tử **cuối** vào lỗ trống rồi bỏ phần tử cuối, O(1). Chỉ một mục trong bảng băm thay đổi: chỉ số của phần tử vừa được dời.
- Mẫu tư duy "hai cấu trúc dữ liệu cùng giữ một tập phần tử, mỗi cái phục vụ một thao tác" xuất hiện rất nhiều trong bài thiết kế, ví dụ [146. LRU Cache](#p0146).

### Kiến thức cần có trước

- Bảng băm: thêm, xóa, tra cứu trung bình O(1) ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Mảng động: thêm, bỏ phần tử cuối O(1); truy cập theo chỉ số O(1).
- Sinh số nguyên ngẫu nhiên đều trong `0..n-1`.

### Ý tưởng và sơ đồ

Xóa `20` khỏi tập đang có `vals = [10, 20, 30, 40]`:

```mermaid
flowchart TD
    A["vals = [10, 20, 30, 40]<br/>pos: 10→0, 20→1, 30→2, 40→3"] --> B["i = pos[20] = 1<br/>xóa 20 khỏi pos"]
    B --> C["bỏ phần tử cuối: last = 40<br/>vals = [10, _, 30]"]
    C --> D["đặt 40 vào ô 1<br/>vals = [10, 40, 30], pos[40] = 1"]
```

Luồng của `remove(val)`, chú ý trường hợp phần tử bị xóa chính là phần tử cuối:

```mermaid
flowchart LR
    S{"val có trong pos?"} -- "Không" --> F(["trả false"])
    S -- "Có" --> P["i = pos.pop(val)<br/>last = vals.pop()"]
    P --> Q{"i < len(vals)?"}
    Q -- "Có" --> M["vals[i] = last<br/>pos[last] = i"] --> T(["trả true"])
    Q -- "Không: val là phần tử cuối" --> T
```

`getRandom` chỉ cần một chỉ số ngẫu nhiên đều: mỗi phần tử chiếm đúng một ô nên xác suất bằng nhau.

Kiểm thử bài ngẫu nhiên thế nào? Không thể đòi một giá trị cố định. Bộ kiểm thử chấp nhận một lần `getRandom` nếu kết quả là **một trong** các phần tử hiện có, và có các ca gọi `getRandom` hàng chục nghìn lần rồi kiểm tra mỗi phần tử xuất hiện xấp xỉ như nhau, với ngưỡng rộng 7 độ lệch chuẩn: lời giải đúng gần như không bao giờ trượt, còn lời giải lệch (chẳng hạn không bao giờ chọn phần tử cuối) trượt ngay. Thêm một chuỗi 300 thao tác sinh sẵn để soát việc cập nhật chỉ số.

### Các bước giải

1. `insert(val)`: có trong `pos` thì trả false; ngược lại `pos[val] = len(vals)`, thêm vào cuối mảng, trả true.
2. `remove(val)`: không có thì trả false; `i = pos.pop(val)`, `last = vals.pop()`; nếu `i < len(vals)` thì `vals[i] = last`, `pos[last] = i`; trả true.
3. `getRandom()`: trả `vals[số ngẫu nhiên trong 0..len-1]`.

### Độ phức tạp

- **Thời gian:** trung bình O(1) mỗi thao tác.
- **Bộ nhớ:** O(n) cho mảng và bảng băm.

### Sau bài này bạn nên biết

- Khi một cấu trúc không làm được mọi thao tác, hãy **ghép hai cấu trúc** cùng mô tả một tập và giữ chúng đồng bộ.
- Mẹo **"đổi chỗ với phần tử cuối rồi bỏ cuối"** để xóa O(1) khỏi mảng khi thứ tự không quan trọng.
- Luôn xét trường hợp phần tử bị xóa nằm ở cuối (hoặc tập chỉ còn một phần tử).
- Kiểm thử thuật toán ngẫu nhiên bằng **tính hợp lệ** của từng kết quả và **phân phối** trên nhiều lần chạy, không bằng giá trị cụ thể.

### Bài nâng cao gợi ý

- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381): cho phép trùng lặp, mỗi giá trị cần một tập chỉ số.
- [146. LRU Cache](#p0146): LRU Cache, lại là bảng băm ghép với một cấu trúc khác (danh sách liên kết đôi).
- [398. Random Pick Index](#p0398): chọn ngẫu nhiên đều một chỉ số mang giá trị cho trước.
- [710. Random Pick with Blacklist](https://leetcode.com/problems/random-pick-with-blacklist/): chọn ngẫu nhiên trừ một danh sách đen, dùng lại mẹo ánh xạ phần tử "xấu" sang phần tử ở cuối.

### Bài liên quan (cùng tag)

- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Hash Table, Math, Randomized)
- [384. Shuffle an Array](#p0384) (Array, Design, Math, Randomized)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Hash Table, Math)
- [398. Random Pick Index](#p0398) (Hash Table, Math, Randomized)

---

## <a id="p0381"></a>381. Insert Delete GetRandom O(1) - Duplicates allowed

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Design, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/) · [Lời giải 4 ngôn ngữ](../../hard/0381-insert-delete-getrandom-o1-duplicates-allowed/)

### Bài toán hỏi gì

Giống [380. Insert Delete GetRandom O(1)](#p0380) nhưng là **đa tập**: một giá trị có thể được thêm nhiều lần. `insert` báo giá trị có vắng mặt trước đó không, `remove` xóa một bản sao, còn `getRandom` trả về một giá trị với xác suất tỉ lệ với số bản sao của nó. Mọi thao tác trung bình O(1).

### Cách nghĩ

- **Bắt đầu từ bài 380:** mảng giữ phần tử, bảng băm `giá trị -> chỉ số`, xóa bằng cách đưa phần tử cuối vào lỗ trống. Cái gì hỏng khi có trùng lặp? Một giá trị giờ nằm ở **nhiều ô**, nên một chỉ số duy nhất không đủ.
- **Sửa tối thiểu:** bảng băm lưu `giá trị -> tập các chỉ số`. Chọn **tập** (hash set) chứ không phải danh sách, vì khi dời phần tử cuối ta phải xóa một chỉ số *cụ thể* (chỉ số cuối) khỏi tập của nó, và việc đó phải O(1).
- **Phần ngẫu nhiên miễn phí:** mỗi bản sao là một ô của mảng. Chọn một ô ngẫu nhiên đều thì giá trị có `k` bản sao trên tổng `n` ô được chọn với xác suất đúng `k/n`, đúng yêu cầu. Không cần đếm hay trọng số gì thêm. Sai lầm hay gặp là chọn đều trên các **giá trị khác nhau**, làm mất trọng số.
- **Chỗ tinh tế:** khi xóa, phần tử cuối có thể **chính là** giá trị đang xóa, hoặc ô bị xóa đã là ô cuối. Thay vì rẽ nhánh, làm theo đúng thứ tự: thêm `i` vào tập của phần tử cuối, **rồi** bỏ `lastI` khỏi tập đó. Nếu `i == lastI` hai bước triệt tiêu nhau; mọi trường hợp đều đúng.

### Kiến thức cần có trước

- Bài [380. Insert Delete GetRandom O(1)](#p0380): mảng + bảng băm, đổi chỗ với phần tử cuối.
- Hash set: thêm, xóa, lấy một phần tử bất kỳ trong O(1) trung bình.
- Xác suất cơ bản: chọn đều trên các ô cho xác suất tỉ lệ với số ô.

### Ý tưởng và sơ đồ

Trạng thái sau `insert(4), insert(7), insert(4)`, rồi `remove(4)` lấy ra chỉ số `0`:

```mermaid
flowchart TD
    A["vals = [4, 7, 4]<br/>pos: 4→{0, 2}, 7→{1}"] --> B["remove(4): lấy i = 0 khỏi pos[4]<br/>pos[4] = {2}"]
    B --> C["lastI = 2, last = 4<br/>vals[0] = 4"]
    C --> D["pos[4] thêm 0 rồi bỏ 2<br/>pos[4] = {0}"]
    D --> E["bỏ ô cuối<br/>vals = [4, 7]"]
```

Thứ tự các bước trong `remove(val)`:

```mermaid
flowchart LR
    S{"val có tập chỉ số?"} -- "Không" --> F(["trả false"])
    S -- "Có" --> P["i = lấy và bỏ một chỉ số của val"]
    P --> M["vals[i] = last<br/>pos[last].add(i)<br/>pos[last].remove(lastI)"]
    M --> B["bỏ ô cuối của vals"]
    B --> E{"tập của val rỗng?"}
    E -- "Có" --> D["xóa val khỏi pos"] --> T(["trả true"])
    E -- "Không" --> T
```

Kiểm thử: một lần `getRandom` được chấp nhận nếu là một trong các giá trị hiện có; các ca lấy mẫu gọi hàng chục nghìn lần và kiểm tra **phân phối có trọng số** (với `1, 1, 2`, số `1` phải ra khoảng gấp đôi số `2`), ngưỡng rộng để lời giải đúng không bao giờ trượt. Một chuỗi 300 thao tác sinh sẵn soát việc cập nhật các tập chỉ số.

### Các bước giải

1. `insert(val)`: `isNew` = `val` chưa có tập chỉ số; thêm `len(vals)` vào tập của `val`; thêm `val` vào cuối mảng; trả `isNew`.
2. `remove(val)`: không có tập thì trả false. Lấy một chỉ số `i` ra khỏi tập; `lastI = len(vals) - 1`, `last = vals[lastI]`; gán `vals[i] = last`; thêm `i` vào tập của `last`, bỏ `lastI` khỏi tập đó; bỏ ô cuối. Nếu tập của `val` rỗng thì xóa mục đó. Trả true.
3. `getRandom()`: trả `vals[chỉ số ngẫu nhiên]`.

### Độ phức tạp

- **Thời gian:** trung bình O(1) mỗi thao tác.
- **Bộ nhớ:** O(n): mỗi bản sao một ô mảng và một mục trong tập.

### Sau bài này bạn nên biết

- Mở rộng một thiết kế khi bỏ một giả thiết (ở đây: không trùng lặp): tìm đúng chỗ giả thiết đó được dùng (`giá trị -> một chỉ số`) và tổng quát hóa nó (`giá trị -> tập chỉ số`).
- Chọn cấu trúc con theo thao tác cần: tập vì phải xóa một chỉ số cụ thể trong O(1).
- **Lưu mỗi bản sao thành một ô** là cách đơn giản nhất để có phân phối tỉ lệ với tần suất.
- Sắp xếp thứ tự cập nhật sao cho các trường hợp suy biến tự đúng, thay vì thêm nhánh `if`.

### Bài nâng cao gợi ý

- [380. Insert Delete GetRandom O(1)](#p0380): phiên bản không trùng lặp, nên làm trước.
- [528. Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/): chọn theo trọng số khi không thể "trải" mỗi đơn vị trọng số thành một ô; dùng tổng tiền tố và tìm kiếm nhị phân.
- [382. Linked List Random Node](#p0382): chọn ngẫu nhiên đều khi không truy cập được theo chỉ số.
- [146. LRU Cache](#p0146): thiết kế cấu trúc O(1) bằng bảng băm ghép danh sách liên kết.

### Bài liên quan (cùng tag)

- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Hash Table, Math, Randomized)
- [384. Shuffle an Array](#p0384) (Array, Design, Math, Randomized)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Hash Table, Math)
- [398. Random Pick Index](#p0398) (Hash Table, Math, Randomized)

---

## <a id="p0382"></a>382. Linked List Random Node

**Độ khó:** Trung bình · **Tag:** Linked List, Math, Reservoir Sampling, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/linked-list-random-node/) · [Lời giải 4 ngôn ngữ](../../medium/0382-linked-list-random-node/)

### Bài toán hỏi gì

Cho đầu một danh sách liên kết đơn. Xây một đối tượng có `getRandom()` trả về giá trị của một nút được chọn ngẫu nhiên, mọi nút có xác suất như nhau. Câu hỏi mở rộng: nếu danh sách rất dài, không biết trước độ dài, và không được dùng thêm bộ nhớ thì sao?

### Cách nghĩ

- **Cách dễ nhất:** chép các giá trị vào một mảng trong hàm khởi tạo; `getRandom` lấy một chỉ số ngẫu nhiên, O(1). Tốn O(n) bộ nhớ.
- **Cách thứ hai:** đếm độ dài `n`, chọn ngẫu nhiên `k`, đi tới nút thứ `k`. Không tốn bộ nhớ nhưng cần **biết `n`**, tức phải đi hết danh sách một lượt trước.
- **Câu hỏi then chốt:** có chọn đều được trong **một lượt**, khi đang đi mà chưa biết còn bao nhiêu nút phía sau? Hãy nghĩ như người xem một dòng dữ liệu chảy qua: sau khi đã thấy `k` phần tử, ta muốn "lựa chọn hiện tại" là mỗi phần tử trong `k` phần tử đó với xác suất `1/k`.
- **Quy nạp:** giả sử sau `k - 1` phần tử điều đó đúng. Phần tử thứ `k` đến: lấy nó với xác suất `1/k`, ngược lại giữ lựa chọn cũ. Mỗi phần tử cũ được giữ với xác suất `(1/(k-1)) * ((k-1)/k) = 1/k`. Bất biến được duy trì: đây là **lấy mẫu hồ chứa** (reservoir sampling) với hồ chứa cỡ 1.
- Đánh đổi: mỗi lần gọi phải đi hết danh sách, O(n) thời gian, để đổi lấy O(1) bộ nhớ và không cần biết độ dài.

### Kiến thức cần có trước

- Duyệt danh sách liên kết ([206. Reverse Linked List](06-danh-sach-lien-ket.md#p0206)).
- Xác suất cơ bản: biến cố độc lập, nhân xác suất.
- Quy nạp toán học để chứng minh một bất biến.

### Ý tưởng và sơ đồ

Xác suất cuối cùng để nút thứ `k` được chọn: nó phải được lấy ở lượt của mình, rồi **sống sót** qua mọi nút sau:

```mermaid
flowchart LR
    A["lượt k: lấy<br/>1/k"] --> B["lượt k+1: không bị thay<br/>k/(k+1)"]
    B --> C["lượt k+2: không bị thay<br/>(k+1)/(k+2)"]
    C --> D["..."]
    D --> E["lượt n: không bị thay<br/>(n-1)/n"]
    E --> F(["tích rút gọn = 1/n"])
```

Một lần chạy trên danh sách `1 -> 2 -> 3`:

```mermaid
flowchart TD
    A["nút 1, k = 1<br/>xác suất lấy 1/1: chosen = 1"] --> B["nút 2, k = 2<br/>xác suất lấy 1/2: giả sử không lấy"]
    B --> C["nút 3, k = 3<br/>xác suất lấy 1/3: giả sử lấy, chosen = 3"]
    C --> D(["trả 3"])
```

"Lấy với xác suất `1/k`" được viết là: sinh số nguyên ngẫu nhiên trong `0..k-1` và kiểm tra bằng `0`. Nút đầu tiên luôn được lấy (`1/1`), nên kết quả không bao giờ rỗng.

Bộ kiểm thử chấp nhận một lần gọi nếu kết quả là giá trị của một nút, và có các ca gọi hàng chục nghìn lần để kiểm tra mỗi nút ra xấp xỉ như nhau (giá trị lặp ở nhiều nút thì ra nhiều hơn tương ứng).

### Các bước giải

1. Khởi tạo: chỉ lưu `head`.
2. `getRandom()`: `chosen = 0`, `k = 0`; với mỗi nút: `k += 1`; nếu `random(0..k-1) == 0` thì `chosen = node.val`.
3. Trả `chosen`.

### Độ phức tạp

- **Thời gian:** O(1) khởi tạo, O(n) mỗi lần `getRandom`.
- **Bộ nhớ:** O(1) thêm.

### Sau bài này bạn nên biết

- **Lấy mẫu hồ chứa:** chọn đều một (hoặc `m`) phần tử từ một dòng dữ liệu độ dài không biết trước, trong một lượt, bộ nhớ O(m). Với hồ cỡ `m`: phần tử thứ `k > m` vào hồ với xác suất `m/k` và thay một ô ngẫu nhiên.
- Chứng minh thuật toán ngẫu nhiên bằng **bất biến + quy nạp**, hoặc bằng **tích rút gọn**.
- Biết cân nhắc: nhiều truy vấn trên dữ liệu cố định thì chép ra mảng (O(1) mỗi truy vấn); dữ liệu dạng dòng hoặc bộ nhớ hạn hẹp thì dùng hồ chứa.
- Lỗi lệch một: `k` đếm từ 1, xác suất là `1/k` chứ không phải `1/(k+1)`.

### Bài nâng cao gợi ý

- [398. Random Pick Index](#p0398): chọn đều một chỉ số mang giá trị cho trước; hồ chứa chỉ đếm các phần tử khớp.
- [384. Shuffle an Array](#p0384): hoán vị ngẫu nhiên đều, cùng kiểu lập luận "mỗi bước chọn đều trong phần còn lại".
- [528. Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/): chọn theo trọng số bằng tổng tiền tố và tìm kiếm nhị phân.
- [380. Insert Delete GetRandom O(1)](#p0380): chọn ngẫu nhiên đều trên một tập thay đổi liên tục.

### Bài liên quan (cùng tag)

- [398. Random Pick Index](#p0398) (Math, Randomized, Reservoir Sampling)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Linked List, Math)
- [380. Insert Delete GetRandom O(1)](#p0380) (Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Math, Randomized)
- [384. Shuffle an Array](#p0384) (Math, Randomized)
- [7. Reverse Integer](05-toan-va-bit.md#p0007) (Math)

---

## <a id="p0384"></a>384. Shuffle an Array

**Độ khó:** Trung bình · **Tag:** Array, Math, Design, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/shuffle-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/0384-shuffle-an-array/)

### Bài toán hỏi gì

Thiết kế một lớp dựng từ một mảng số nguyên với hai thao tác: `shuffle()` trả về một cách sắp xếp ngẫu nhiên của mảng sao cho **mọi hoán vị có xác suất như nhau**, và `reset()` trả về mảng theo thứ tự ban đầu.

### Cách nghĩ

- **Ý tưởng tự nhiên:** rút ngẫu nhiên từng phần tử ra khỏi một "túi" và xếp lần lượt. Đúng và đều, nhưng xóa khỏi giữa mảng tốn O(n) mỗi lần, tổng O(n²).
- **Làm "túi" rẻ hơn:** giữ phần đầu mảng `a[0..i]` là túi các phần tử chưa xếp. Rút một phần tử ngẫu nhiên `a[j]` với `j` trong `0..i`, **đổi chỗ** nó với `a[i]`: ô `i` đã xếp xong, túi co lại còn `a[0..i-1]`. Mỗi lần rút O(1). Đây là **Fisher-Yates**.
- **Vì sao đều?** Các lựa chọn độc lập, có `n * (n-1) * ... * 1 = n!` dãy lựa chọn đồng khả năng, mỗi dãy cho một hoán vị khác nhau. Vậy mỗi hoán vị có xác suất đúng `1/n!`.
- **Hai lỗi kinh điển, đều cho kết quả lệch:**
  - với **mỗi** vị trí `i` (đủ `n` vị trí), đổi với một `j` chọn trong **toàn mảng** `0..n-1`: có `n^n` kết quả đồng khả năng, mà `n^n` không chia hết cho `n!` khi `n >= 3`, nên chắc chắn có hoán vị được ưu ái;
  - chọn `j` trong `0..i-1` (bỏ `i`): phần tử không bao giờ được "đứng yên", chỉ sinh ra các hoán vị vòng (thuật toán Sattolo).
- **`reset`:** giữ một bản sao của mảng gốc và không bao giờ sửa nó; mỗi lần `shuffle` làm trên một bản sao mới.

### Kiến thức cần có trước

- Hoán vị và số hoán vị `n!` ([46. Permutations](09-quay-lui.md#p0046)).
- Sinh số nguyên ngẫu nhiên đều trong một đoạn, chú ý biên có bao gồm hay không.
- Đổi chỗ hai phần tử trong mảng.

### Ý tưởng và sơ đồ

Một lần chạy trên `[1, 2, 3]` (phần đã xếp xong nằm bên phải dấu `|`):

```mermaid
flowchart TD
    A["a = [1, 2, 3]<br/>i = 2: chọn j trong 0..2, giả sử j = 0"] --> B["đổi a[2], a[0]<br/>a = [3, 2 | 1]"]
    B --> C["i = 1: chọn j trong 0..1, giả sử j = 1<br/>đứng yên: a = [3 | 2, 1]"]
    C --> D(["kết quả [3, 2, 1]"])
```

So sánh số kết quả đồng khả năng của cách đúng và cách sai với `n = 3`:

```mermaid
flowchart LR
    F["Fisher-Yates<br/>3 x 2 = 6 dãy lựa chọn"] --> G(["6 hoán vị, mỗi cái 1/6"])
    N["Chọn j trong toàn mảng<br/>3 x 3 x 3 = 27 dãy"] --> H(["27 không chia hết cho 6<br/>một số hoán vị ra 5/27, số khác 4/27"])
```

Bộ kiểm thử không thể đòi một thứ tự cố định. Một lần `shuffle` được chấp nhận nếu là **một hoán vị** của mảng gốc; các ca lấy mẫu gọi `shuffle` hàng chục nghìn lần và kiểm tra **mọi hoán vị xuất hiện xấp xỉ như nhau**. Ngưỡng đủ rộng để lời giải đúng không bao giờ trượt, nhưng đủ chặt để bắt cả hai lỗi ở trên.

### Các bước giải

1. Khởi tạo: lưu bản sao `original`.
2. `reset()`: trả một bản sao của `original`.
3. `shuffle()`: `a = bản sao original`; với `i` từ `n - 1` xuống `1`: chọn `j` ngẫu nhiên đều trong `0..i`, đổi `a[i]` và `a[j]`; trả `a`.

### Độ phức tạp

- **Thời gian:** O(n) cho mỗi `shuffle` và `reset`.
- **Bộ nhớ:** O(n) cho bản gốc và bản sao trả về.

### Sau bài này bạn nên biết

- **Fisher-Yates** là cách chuẩn để xáo trộn đều trong O(n); thuộc lòng biên `0..i` **có bao gồm `i`**.
- Kiểm tra một thuật toán ngẫu nhiên có đều không bằng cách **đếm số kết quả đồng khả năng** và so với số kết quả mong muốn.
- Xáo trộn bằng cách sắp xếp theo khóa ngẫu nhiên cũng đều nhưng tốn O(n log n); sắp xếp với hàm so sánh ngẫu nhiên thì **sai**.
- Tách dữ liệu gốc khỏi dữ liệu làm việc để `reset` luôn đúng.

### Bài nâng cao gợi ý

- [382. Linked List Random Node](#p0382): chọn đều một phần tử trong một lượt, lập luận xác suất tương tự.
- [380. Insert Delete GetRandom O(1)](#p0380): chọn ngẫu nhiên đều trên tập thay đổi.
- [470. Implement Rand10() Using Rand7()](https://leetcode.com/problems/implement-rand10-using-rand7/): tạo phân phối đều mới từ một nguồn ngẫu nhiên khác, bằng phương pháp loại bỏ.
- [46. Permutations](09-quay-lui.md#p0046): liệt kê mọi hoán vị, để thấy `n!` kết quả mà Fisher-Yates phải phủ đều.

### Bài liên quan (cùng tag)

- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Math, Randomized)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)

---

## <a id="p0398"></a>398. Random Pick Index

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, Reservoir Sampling, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/random-pick-index/) · [Lời giải 4 ngôn ngữ](../../medium/0398-random-pick-index/)

### Bài toán hỏi gì

Cho một mảng số nguyên có thể có phần tử trùng. Xây một đối tượng có `pick(target)` trả về một chỉ số `i` với `nums[i] == target`, chọn ngẫu nhiên đều trong mọi chỉ số như vậy. Giá trị `target` luôn có trong mảng.

### Cách nghĩ

- **Ngây thơ:** mỗi lần `pick`, quét mảng gom các chỉ số khớp vào một danh sách tạm rồi chọn ngẫu nhiên. Đúng, nhưng tốn O(n) thời gian **và** O(n) bộ nhớ tạm cho mỗi lần gọi.
- **Câu hỏi then chốt 1: dữ liệu có đổi không?** Không. Mảng cố định, chỉ có truy vấn lặp lại. Vậy những gì lần nào cũng tính lại thì nên **tính một lần trong hàm khởi tạo**: bảng băm `giá trị -> danh sách chỉ số`. Sau đó mỗi `pick` chỉ là một lần chọn ngẫu nhiên trong danh sách, O(1). Mỗi chỉ số khớp chiếm đúng một ô nên xác suất bằng nhau. Đây là lời giải của chúng ta.
- **Câu hỏi then chốt 2: nếu bộ nhớ là ràng buộc?** Mảng rất lớn, hoặc dữ liệu là một dòng chảy không lưu được. Khi đó dùng **lấy mẫu hồ chứa** như [382. Linked List Random Node](#p0382): quét mảng, đếm số phần tử khớp đã gặp; ở phần tử khớp thứ `k`, lấy chỉ số của nó với xác suất `1/k`. Kết quả đều, bộ nhớ O(1), nhưng mỗi lần gọi O(n).
- Bài này dạy cách **chọn giữa tiền xử lý và xử lý tại chỗ** dựa trên số truy vấn và giới hạn bộ nhớ; đó mới là điều người phỏng vấn muốn nghe.

### Kiến thức cần có trước

- Bảng băm ánh xạ giá trị tới danh sách ([1. Two Sum](01-mang-va-bang-bam.md#p0001), [49. Group Anagrams](01-mang-va-bang-bam.md#p0049)).
- Lấy mẫu hồ chứa cỡ 1 ([382. Linked List Random Node](#p0382)).
- Sinh chỉ số ngẫu nhiên đều.

### Ý tưởng và sơ đồ

Tiền xử lý `nums = [1, 2, 3, 3, 3]` rồi trả lời `pick(3)`:

```mermaid
flowchart LR
    A["nums = [1, 2, 3, 3, 3]"] --> B["where:<br/>1 → [0]<br/>2 → [1]<br/>3 → [2, 3, 4]"]
    B --> C["pick(3): danh sách [2, 3, 4]<br/>chọn ô ngẫu nhiên"]
    C --> D(["2, 3 hoặc 4<br/>mỗi chỉ số 1/3"])
```

Chọn cách nào:

```mermaid
flowchart TD
    Q{"Nhiều lần pick<br/>trên cùng một mảng?"} -- "Có, đủ bộ nhớ" --> H["bảng băm giá trị → chỉ số<br/>O(n) dựng, O(1) mỗi pick"]
    Q -- "Bộ nhớ hạn hẹp<br/>hoặc dữ liệu dạng dòng" --> R["lấy mẫu hồ chứa<br/>O(1) bộ nhớ, O(n) mỗi pick"]
```

Bộ kiểm thử chấp nhận một lần `pick` nếu kết quả là một trong các chỉ số đúng, và có các ca gọi `pick` hàng chục nghìn lần để kiểm tra mỗi chỉ số khớp xuất hiện xấp xỉ như nhau, với ngưỡng rộng để lời giải đúng không bao giờ trượt.

### Các bước giải

1. Khởi tạo: với mỗi `i`, thêm `i` vào `where[nums[i]]`.
2. `pick(target)`: `idxs = where[target]`; trả `idxs[chỉ số ngẫu nhiên trong 0..len-1]`.

### Độ phức tạp

- **Thời gian:** O(n) để dựng, O(1) mỗi lần `pick`.
- **Bộ nhớ:** O(n) cho bảng băm (biến thể hồ chứa: O(1) bộ nhớ nhưng O(n) mỗi lần `pick`).

### Sau bài này bạn nên biết

- Dữ liệu cố định + nhiều truy vấn: **tiền xử lý** một lần để mỗi truy vấn rẻ.
- Dữ liệu không lưu được hoặc chỉ đọc một lượt: **lấy mẫu hồ chứa**, chỉ đếm những phần tử thỏa điều kiện.
- "Mỗi ứng viên chiếm đúng một ô rồi chọn ô đều" là cách đơn giản nhất để có phân phối đều (hoặc tỉ lệ với tần suất).
- Nêu được ưu nhược của cả hai cách thường quan trọng hơn chọn đúng một cách.

### Bài nâng cao gợi ý

- [382. Linked List Random Node](#p0382): lấy mẫu hồ chứa trên danh sách liên kết.
- [528. Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/): chọn theo trọng số bằng tổng tiền tố và tìm kiếm nhị phân.
- [380. Insert Delete GetRandom O(1)](#p0380): chọn ngẫu nhiên khi tập phần tử thay đổi.
- [710. Random Pick with Blacklist](https://leetcode.com/problems/random-pick-with-blacklist/): chọn đều trong một khoảng trừ các giá trị cấm, lại là bài tiền xử lý bằng bảng băm.

### Bài liên quan (cùng tag)

- [380. Insert Delete GetRandom O(1)](#p0380) (Hash Table, Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Hash Table, Math, Randomized)
- [382. Linked List Random Node](#p0382) (Math, Randomized, Reservoir Sampling)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Hash Table, Math)
