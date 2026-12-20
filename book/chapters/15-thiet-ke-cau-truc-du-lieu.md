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
2. **Lưu thêm thông tin theo từng phần tử:** mỗi phần tử của ngăn xếp giữ kèm giá trị nhỏ nhất tính đến nó, để trả lời truy vấn nhỏ nhất trong O(1) ([155. Min Stack](https://leetcode.com/problems/min-stack/)).
3. **Trì hoãn công việc (lazy):** chỉ làm phần việc cần thiết đúng lúc được hỏi, như một bộ duyệt cây chỉ đi xuống nhánh trái khi cần phần tử kế tiếp ([173. Binary Search Tree Iterator](https://leetcode.com/problems/binary-search-tree-iterator/)).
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
- [155. Min Stack](https://leetcode.com/problems/min-stack/): một bài thiết kế khác, giữ thêm thông tin phụ để trả lời truy vấn trong O(1).
- [706. Design HashMap](https://leetcode.com/problems/design-hashmap/): tự cài đặt bảng băm, phần nền của bài này.
- [380. Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o-1/): lại ghép bảng băm với một cấu trúc khác (mảng) để mọi thao tác đều O(1).

### Bài liên quan (cùng tag)

- [138. Copy List with Random Pointer](06-danh-sach-lien-ket.md#p0138) (Hash Table, Linked List)
- [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141) (Hash Table, Linked List)
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142) (Hash Table, Linked List)
- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Hash Table)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Linked List)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table)
