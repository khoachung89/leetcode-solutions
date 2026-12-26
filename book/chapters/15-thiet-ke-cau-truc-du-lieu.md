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
| 146 | [LRU Cache](#p0146) · [▶ Hoạt hình](../../medium/0146-lru-cache/animation.html) | Trung bình | Hash map plus doubly linked list ordered by recency |
| 155 | [Min Stack](#p0155) · [▶ Hoạt hình](../../medium/0155-min-stack/animation.html) | Trung bình | Stack of (value, running minimum) pairs |
| 173 | [Binary Search Tree Iterator](#p0173) · [▶ Hoạt hình](../../medium/0173-binary-search-tree-iterator/animation.html) | Trung bình | Controlled in-order traversal with an explicit stack |
| 225 | [Implement Stack using Queues](#p0225) · [▶ Hoạt hình](../../easy/0225-implement-stack-using-queues/animation.html) | Dễ | Single queue rotated after each push |
| 232 | [Implement Queue using Stacks](#p0232) · [▶ Hoạt hình](../../easy/0232-implement-queue-using-stacks/animation.html) | Dễ | Inbox and outbox stacks, refill outbox only when empty |
| 284 | [Peeking Iterator](#p0284) · [▶ Hoạt hình](../../medium/0284-peeking-iterator/animation.html) | Trung bình | Read one item ahead into a buffer |
| 295 | [Find Median from Data Stream](#p0295) · [▶ Hoạt hình](../../hard/0295-find-median-from-data-stream/animation.html) | Khó | Two heaps: max-heap for the lower half, min-heap for the upper half |
| 297 | [Serialize and Deserialize Binary Tree](#p0297) · [▶ Hoạt hình](../../hard/0297-serialize-and-deserialize-binary-tree/animation.html) | Khó | Level-order encoding with a null marker, rebuilt with a queue |
| 341 | [Flatten Nested List Iterator](#p0341) · [▶ Hoạt hình](../../medium/0341-flatten-nested-list-iterator/animation.html) | Trung bình | Lazy DFS with an explicit stack of (list, index) frames |
| 355 | [Design Twitter](#p0355) · [▶ Hoạt hình](../../medium/0355-design-twitter/animation.html) | Trung bình | Per-user timestamped tweet lists merged with a max-heap (k-way merge) |
| 380 | [Insert Delete GetRandom O(1)](#p0380) · [▶ Hoạt hình](../../medium/0380-insert-delete-getrandom-o1/animation.html) | Trung bình | Array plus value-to-index map, swap with last on delete |
| 381 | [Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) · [▶ Hoạt hình](../../hard/0381-insert-delete-getrandom-o1-duplicates-allowed/animation.html) | Khó | Array plus value-to-index-set map, swap with last on delete |
| 432 | [All O`one Data Structure](#p0432) · [▶ Hoạt hình](../../hard/0432-all-oone-data-structure/animation.html) | Khó | Hash map into a doubly linked list of count buckets |
| 460 | [LFU Cache](#p0460) · [▶ Hoạt hình](../../hard/0460-lfu-cache/animation.html) | Khó | Hash maps of key nodes and frequency lists |
| 535 | [Encode and Decode TinyURL](#p0535) · [▶ Hoạt hình](../../medium/0535-encode-and-decode-tinyurl/animation.html) | Trung bình | Counter in base 62 with two hash maps |
| 622 | [Design Circular Queue](#p0622) · [▶ Hoạt hình](../../medium/0622-design-circular-queue/animation.html) | Trung bình | Ring buffer with head index and count |
| 641 | [Design Circular Deque](#p0641) · [▶ Hoạt hình](../../medium/0641-design-circular-deque/animation.html) | Trung bình | Ring buffer with head index and count |
| 703 | [Kth Largest Element in a Stream](#p0703) · [▶ Hoạt hình](../../easy/0703-kth-largest-element-in-a-stream/animation.html) | Dễ | Min-heap of size k |
| 705 | [Design HashSet](#p0705) · [▶ Hoạt hình](../../easy/0705-design-hashset/animation.html) | Dễ | Bucket array with separate chaining |
| 706 | [Design HashMap](#p0706) · [▶ Hoạt hình](../../easy/0706-design-hashmap/animation.html) | Dễ | Bucket array with separate chaining of key-value pairs |
| 855 | [Exam Room](#p0855) · [▶ Hoạt hình](../../medium/0855-exam-room/animation.html) | Trung bình | Sorted list of taken seats; scan the gaps and the two ends on each seat |
| 895 | [Maximum Frequency Stack](#p0895) · [▶ Hoạt hình](../../hard/0895-maximum-frequency-stack/animation.html) | Khó | One stack per frequency level plus a count map |
| 900 | [RLE Iterator](#p0900) · [▶ Hoạt hình](../../medium/0900-rle-iterator/animation.html) | Trung bình | Pointer into the run-length pairs, consuming counts in place |
| 933 | [Number of Recent Calls](#p0933) · [▶ Hoạt hình](../../easy/0933-number-of-recent-calls/animation.html) | Dễ | Queue as a sliding time window |
| 1146 | [Snapshot Array](#p1146) · [▶ Hoạt hình](../../medium/1146-snapshot-array/animation.html) | Trung bình | Per-index change history with binary search by snap id |
| 1172 | [Dinner Plate Stacks](#p1172) · [▶ Hoạt hình](../../hard/1172-dinner-plate-stacks/animation.html) | Khó | List of stacks plus a lazy min-heap of indexes with room |
| 1206 | [Design Skiplist](#p1206) · [▶ Hoạt hình](../../hard/1206-design-skiplist/animation.html) | Khó | Skip list with randomized tower heights |
| 1286 | [Iterator for Combination](#p1286) · [▶ Hoạt hình](../../medium/1286-iterator-for-combination/animation.html) | Trung bình | Next combination by advancing an index array |
| 1348 | [Tweet Counts Per Frequency](#p1348) · [▶ Hoạt hình](../../medium/1348-tweet-counts-per-frequency/animation.html) | Trung bình | Sorted time lists per name, binary search and bucket by chunk |
| 1352 | [Product of the Last K Numbers](#p1352) · [▶ Hoạt hình](../../medium/1352-product-of-the-last-k-numbers/animation.html) | Trung bình | Prefix products reset at every zero |
| 1357 | [Apply Discount Every n Orders](#p1357) · [▶ Hoạt hình](../../medium/1357-apply-discount-every-n-orders/animation.html) | Trung bình | Price lookup table plus a customer counter |
| 1396 | [Design Underground System](#p1396) · [▶ Hoạt hình](../../medium/1396-design-underground-system/animation.html) | Trung bình | Two hash maps: open trips and running totals per route |
| 1472 | [Design Browser History](#p1472) · [▶ Hoạt hình](../../medium/1472-design-browser-history/animation.html) | Trung bình | Array with a cursor and a live-end index |
| 1476 | [Subrectangle Queries](#p1476) · [▶ Hoạt hình](../../medium/1476-subrectangle-queries/animation.html) | Trung bình | Update log scanned newest first |
| 1483 | [Kth Ancestor of a Tree Node](#p1483) · [▶ Hoạt hình](../../hard/1483-kth-ancestor-of-a-tree-node/animation.html) | Khó | Binary lifting (jump pointers by powers of two) |
| 1600 | [Throne Inheritance](#p1600) · [▶ Hoạt hình](../../medium/1600-throne-inheritance/animation.html) | Trung bình | Family tree with lazy death marks, preorder DFS |
| 1603 | [Design Parking System](#p1603) · [▶ Hoạt hình](../../easy/1603-design-parking-system/animation.html) | Dễ | One free-slot counter per car type |
| 1622 | [Fancy Sequence](#p1622) · [▶ Hoạt hình](../../hard/1622-fancy-sequence/animation.html) | Khó | Global affine map with modular inverse |
| 1656 | [Design an Ordered Stream](#p1656) · [▶ Hoạt hình](../../easy/1656-design-an-ordered-stream/animation.html) | Dễ | Array of slots with a moving pointer |
| 1670 | [Design Front Middle Back Queue](#p1670) · [▶ Hoạt hình](../../medium/1670-design-front-middle-back-queue/animation.html) | Trung bình | Two balanced deques split at the middle |
| 1797 | [Design Authentication Manager](#p1797) · [▶ Hoạt hình](../../medium/1797-design-authentication-manager/animation.html) | Trung bình | Hash map in expiry order with lazy eviction |
| 1825 | [Finding MK Average](#p1825) · [▶ Hoạt hình](../../hard/1825-finding-mk-average/animation.html) | Khó | Sliding window with Fenwick trees of counts and sums over values |
| 1845 | [Seat Reservation Manager](#p1845) · [▶ Hoạt hình](../../medium/1845-seat-reservation-manager/animation.html) | Trung bình | Min-heap of returned seats plus a counter for untouched ones |
| 1865 | [Finding Pairs With a Certain Sum](#p1865) · [▶ Hoạt hình](../../medium/1865-finding-pairs-with-a-certain-sum/animation.html) | Trung bình | Hash map of the long array's values, scan the short array |
| 1912 | [Design Movie Rental System](#p1912) · [▶ Hoạt hình](../../hard/1912-design-movie-rental-system/animation.html) | Khó | Min-heaps with lazy deletion |
| 1993 | [Operations on Tree](#p1993) · [▶ Hoạt hình](../../medium/1993-operations-on-tree/animation.html) | Trung bình | Lock owner array, ancestor walk and subtree DFS |
| 2013 | [Detect Squares](#p2013) · [▶ Hoạt hình](../../medium/2013-detect-squares/animation.html) | Trung bình | Point counts with diagonal enumeration |
| 2034 | [Stock Price Fluctuation](#p2034) · [▶ Hoạt hình](../../medium/2034-stock-price-fluctuation/animation.html) | Trung bình | Hash map plus two heaps with lazy deletion |
| 2043 | [Simple Bank System](#p2043) · [▶ Hoạt hình](../../medium/2043-simple-bank-system/animation.html) | Trung bình | Array of balances with validity checks before each change |
| 2069 | [Walking Robot Simulation II](#p2069) · [▶ Hoạt hình](../../medium/2069-walking-robot-simulation-ii/animation.html) | Trung bình | Track the position as an offset along the perimeter, modulo its length |
| 2080 | [Range Frequency Queries](#p2080) · [▶ Hoạt hình](../../medium/2080-range-frequency-queries/animation.html) | Trung bình | Index lists per value plus binary search |
| 2241 | [Design an ATM Machine](#p2241) · [▶ Hoạt hình](../../medium/2241-design-an-atm-machine/animation.html) | Trung bình | Greedy from the largest note, commit only on success |
| 2296 | [Design a Text Editor](#p2296) · [▶ Hoạt hình](../../hard/2296-design-a-text-editor/animation.html) | Khó | Two stacks split at the cursor |
| 2336 | [Smallest Number in Infinite Set](#p2336) · [▶ Hoạt hình](../../medium/2336-smallest-number-in-infinite-set/animation.html) | Trung bình | Counter for the untouched tail plus a min-heap of added-back numbers |
| 2349 | [Design a Number Container System](#p2349) · [▶ Hoạt hình](../../medium/2349-design-a-number-container-system/animation.html) | Trung bình | Per-number min-heaps of indexes with lazy deletion |
| 2353 | [Design a Food Rating System](#p2353) · [▶ Hoạt hình](../../medium/2353-design-a-food-rating-system/animation.html) | Trung bình | Per-cuisine max-heaps with lazy deletion |
| 2408 | [Design SQL](#p2408) · [▶ Hoạt hình](../../medium/2408-design-sql/animation.html) | Trung bình | Hash map of tables, each an ordered map from row id to row |
| 2424 | [Longest Uploaded Prefix](#p2424) · [▶ Hoạt hình](../../medium/2424-longest-uploaded-prefix/animation.html) | Trung bình | Boolean array with a pointer that only moves forward |
| 2502 | [Design Memory Allocator](#p2502) · [▶ Hoạt hình](../../medium/2502-design-memory-allocator/animation.html) | Trung bình | Owner array with a leftmost free-run scan |
| 2526 | [Find Consecutive Integers from a Data Stream](#p2526) · [▶ Hoạt hình](../../medium/2526-find-consecutive-integers-from-a-data-stream/animation.html) | Trung bình | Running streak counter |
| 2671 | [Frequency Tracker](#p2671) · [▶ Hoạt hình](../../medium/2671-frequency-tracker/animation.html) | Trung bình | Two hash maps: value counts and counts of counts |
| 3242 | [Design Neighbor Sum Service](#p3242) · [▶ Hoạt hình](../../easy/3242-design-neighbor-sum-service/animation.html) | Dễ | Map each value to its cell, then sum the in-grid neighbours |
| 3275 | [K-th Nearest Obstacle Queries](#p3275) · [▶ Hoạt hình](../../medium/3275-k-th-nearest-obstacle-queries/animation.html) | Trung bình | Max-heap of the k smallest distances |
| 3408 | [Design Task Manager](#p3408) · [▶ Hoạt hình](../../medium/3408-design-task-manager/animation.html) | Trung bình | Max-heap with lazy deletion checked against a hash map |
| 3484 | [Design Spreadsheet](#p3484) · [▶ Hoạt hình](../../medium/3484-design-spreadsheet/animation.html) | Trung bình | Hash map of set cells and formula parsing |
| 3636 | [Threshold Majority Queries](#p3636) · [▶ Hoạt hình](../../hard/3636-threshold-majority-queries/animation.html) | Khó | Rollback Mo's algorithm |
| 3709 | [Design Exam Scores Tracker](#p3709) · [▶ Hoạt hình](../../medium/3709-design-exam-scores-tracker/animation.html) | Trung bình | Prefix sums with binary search |
| 3815 | [Design Auction System](#p3815) · [▶ Hoạt hình](../../medium/3815-design-auction-system/animation.html) | Trung bình | Per-item max-heap with lazy deletion, checked against a bid map |
| 3829 | [Design Ride Sharing System](#p3829) · [▶ Hoạt hình](../../medium/3829-design-ride-sharing-system/animation.html) | Trung bình | Two FIFO queues with lazy deletion of cancelled riders |
| 3885 | [Design Event Manager](#p3885) · [▶ Hoạt hình](../../medium/3885-design-event-manager/animation.html) | Trung bình | Max-heap with lazy deletion |
| 4080 | [Design Bus Seat Booking System](#p4080) · [▶ Hoạt hình](../../medium/4080-design-bus-seat-booking-system/animation.html) | Trung bình | Per-seat cost bookkeeping |

---

## <a id="p0146"></a>146. LRU Cache

**Độ khó:** Trung bình · **Tag:** Hash Table, Linked List, Design, Doubly-Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/lru-cache/) · [Lời giải 4 ngôn ngữ](../../medium/0146-lru-cache/) · **[▶ Xem hoạt hình](../../medium/0146-lru-cache/animation.html)**

### Bài toán hỏi gì

Thiết kế một bộ nhớ đệm khóa-giá trị có sức chứa cố định. `get(key)` trả về giá trị của khóa (hoặc -1 nếu không có); `put(key, value)` thêm hoặc cập nhật khóa. Khi đầy mà cần thêm khóa mới, phải loại bỏ khóa **lâu nhất chưa được dùng** (LRU). Cả hai thao tác phải chạy O(1) trung bình.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
LRUCache(capacity: int)
get(key: int) → int
put(key: int, value: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
LRUCache(2)
put(1, 1)
put(2, 2)
get(1) → 1
put(3, 3)
get(2) → -1
put(4, 4)
get(1) → -1
get(3) → 3
get(4) → 4
```

### Giải thích ví dụ

Sức chứa là 2. Sau `put(1, 1)` và `put(2, 2)`, lệnh `get(1)` làm khóa 1 vừa được dùng, nên `put(3, 3)` loại khóa 2 và `get(2)` trả về `-1`. Tiếp theo `put(4, 4)` loại khóa 1 vì nó lâu chưa dùng hơn khóa 3, nên `get(1)` trả về `-1` còn khóa 3 và 4 vẫn còn.

### Giới hạn

- `1 ≤ capacity ≤ 3000`
- `0 ≤ key ≤ 10⁴`
- `0 ≤ value ≤ 10⁵`
- Có tối đa `2·10⁵` lệnh gọi `get` và `put`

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

- [460. LFU Cache](#p0460): loại theo **tần suất** dùng ít nhất, hòa thì theo LRU; cần bảng băm từ tần suất tới danh sách đôi.
- [155. Min Stack](#p0155): một bài thiết kế khác, giữ thêm thông tin phụ để trả lời truy vấn trong O(1).
- [706. Design HashMap](#p0706): tự cài đặt bảng băm, phần nền của bài này.
- [380. Insert Delete GetRandom O(1)](#p0380): lại ghép bảng băm với một cấu trúc khác (mảng) để mọi thao tác đều O(1).

### Bài liên quan (cùng tag)

- [432. All O`one Data Structure](#p0432) (Design, Doubly-Linked List, Hash Table, Linked List)
- [460. LFU Cache](#p0460) (Design, Doubly-Linked List, Hash Table, Linked List)
- [1797. Design Authentication Manager](#p1797) (Design, Doubly-Linked List, Hash Table, Linked List)
- [355. Design Twitter](#p0355) (Design, Hash Table, Linked List)
- [705. Design HashSet](#p0705) (Design, Hash Table, Linked List)
- [706. Design HashMap](#p0706) (Design, Hash Table, Linked List)

---

## <a id="p0155"></a>155. Min Stack

**Độ khó:** Trung bình · **Tag:** Stack, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/min-stack/) · [Lời giải 4 ngôn ngữ](../../medium/0155-min-stack/) · **[▶ Xem hoạt hình](../../medium/0155-min-stack/animation.html)**

### Bài toán hỏi gì

Thiết kế một ngăn xếp có đủ các thao tác quen thuộc (`push`, `pop`, `top`) và thêm `getMin()` trả về phần tử nhỏ nhất hiện có. Mọi thao tác đều phải chạy trong O(1).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MinStack()
push(val: int)
pop()
top() → int
getMin() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MinStack()
push(-2)
push(0)
push(-3)
getMin() → -3
pop()
top() → 0
getMin() → -2
```

### Giải thích ví dụ

Sau ba lệnh `push`, ngăn xếp chứa `-2, 0, -3` nên `getMin()` trả về `-3`. Lệnh `pop()` lấy đi `-3` ở đỉnh, vì vậy `top()` là 0 và phần tử nhỏ nhất còn lại là `-2`.

### Giới hạn

- `-2³¹ ≤ val ≤ 2³¹ - 1`
- Các thao tác `pop`, `top` và `getMin` luôn được gọi khi ngăn xếp khác rỗng
- Có tối đa `3·10⁴` lệnh gọi `push`, `pop`, `top` và `getMin`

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
- [895. Maximum Frequency Stack](#p0895) (Design, Stack)
- [901. Online Stock Span](07-ngan-xep.md#p0901) (Design, Stack)

---

## <a id="p0173"></a>173. Binary Search Tree Iterator

**Độ khó:** Trung bình · **Tag:** Stack, Tree, Design, Binary Search Tree, Binary Tree, Iterator · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-search-tree-iterator/) · [Lời giải 4 ngôn ngữ](../../medium/0173-binary-search-tree-iterator/) · **[▶ Xem hoạt hình](../../medium/0173-binary-search-tree-iterator/animation.html)**

### Bài toán hỏi gì

Bọc một cây nhị phân tìm kiếm (BST) thành một **bộ lặp**: mỗi lần gọi `next()` trả về giá trị nhỏ nhất chưa được trả, còn `hasNext()` cho biết còn giá trị nào không. Mục tiêu là O(1) khấu hao mỗi lần gọi và bộ nhớ chỉ tỉ lệ với **chiều cao** cây, không phải số nút.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
BSTIterator(root: TreeNode)
next() → int
hasNext() → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
BSTIterator([7, 3, 15, null, null, 9, 20])
next() → 3
next() → 7
hasNext() → true
next() → 9
hasNext() → true
next() → 15
hasNext() → true
next() → 20
hasNext() → false
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Các giá trị trong cây xếp tăng dần là `3, 7, 9, 15, 20`, và năm lần gọi `next()` trả về đúng thứ tự đó. Sau khi trả 7 vẫn còn 9, 15, 20 nên `hasNext()` là `true`; sau khi trả 20 thì hết, nên lần gọi cuối là `false`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁵]`
- `0 ≤ Node.val ≤ 10⁶`
- Có tối đa `10⁵` lệnh gọi `hasNext` và `next`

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
- [653. Two Sum IV - Input is a BST](13-cay-nhi-phan.md#p0653): dùng hai bộ lặp chạy ngược chiều (tăng và giảm) như hai con trỏ trên mảng đã sắp xếp.
- [284. Peeking Iterator](#p0284): một bài thiết kế bộ lặp khác, thêm khả năng xem trước phần tử kế tiếp.
- [341. Flatten Nested List Iterator](#p0341): biến duyệt cấu trúc lồng nhau thành bộ lặp bằng ngăn xếp, giống hệt ý tưởng ở đây.

### Bài liên quan (cùng tag)

- [341. Flatten Nested List Iterator](#p0341) (Design, Iterator, Stack, Tree)
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Binary Search Tree, Binary Tree, Design, Tree)
- [703. Kth Largest Element in a Stream](#p0703) (Binary Search Tree, Binary Tree, Design, Tree)
- [897. Increasing Order Search Tree](13-cay-nhi-phan.md#p0897) (Binary Search Tree, Binary Tree, Stack, Tree)
- [1008. Construct Binary Search Tree from Preorder Traversal](13-cay-nhi-phan.md#p1008) (Binary Search Tree, Binary Tree, Stack, Tree)
- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Binary Tree, Stack, Tree)

---

## <a id="p0225"></a>225. Implement Stack using Queues

**Độ khó:** Dễ · **Tag:** Stack, Design, Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-stack-using-queues/) · [Lời giải 4 ngôn ngữ](../../easy/0225-implement-stack-using-queues/) · **[▶ Xem hoạt hình](../../easy/0225-implement-stack-using-queues/animation.html)**

### Bài toán hỏi gì

Xây dựng một ngăn xếp (vào sau, ra trước) với các thao tác `push`, `pop`, `top`, `empty`, nhưng bên trong chỉ được dùng các thao tác của **hàng đợi**: thêm vào cuối, lấy ra hoặc xem phần tử ở đầu, hỏi kích thước và kiểm tra rỗng.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyStack()
push(x: int)
pop() → int
top() → int
empty() → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyStack()
push(1)
push(2)
top() → 2
pop() → 2
empty() → false
```

### Giải thích ví dụ

`1` vào trước, `2` vào sau, nên `2` đang nằm trên đỉnh ngăn xếp. `top()` chỉ xem và trả về `2`, `pop()` lấy chính số `2` đó ra. Trong ngăn xếp vẫn còn `1`, vì vậy `empty()` là `false`.

### Giới hạn

- `1 ≤ x ≤ 9`
- Có tối đa `100` lệnh gọi `push`, `pop`, `top` và `empty`
- Mọi lệnh gọi `pop` và `top` đều hợp lệ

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
- [622. Design Circular Queue](#p0622): tự cài hàng đợi trên mảng vòng, hiểu cách hàng đợi hoạt động bên trong.

### Bài liên quan (cùng tag)

- [232. Implement Queue using Stacks](#p0232) (Design, Queue, Stack)
- [341. Flatten Nested List Iterator](#p0341) (Design, Queue, Stack)
- [155. Min Stack](#p0155) (Design, Stack)
- [173. Binary Search Tree Iterator](#p0173) (Design, Stack)
- [622. Design Circular Queue](#p0622) (Design, Queue)
- [641. Design Circular Deque](#p0641) (Design, Queue)

---

## <a id="p0232"></a>232. Implement Queue using Stacks

**Độ khó:** Dễ · **Tag:** Stack, Design, Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-queue-using-stacks/) · [Lời giải 4 ngôn ngữ](../../easy/0232-implement-queue-using-stacks/) · **[▶ Xem hoạt hình](../../easy/0232-implement-queue-using-stacks/animation.html)**

### Bài toán hỏi gì

Xây dựng một hàng đợi (vào trước, ra trước) với `push`, `pop`, `peek`, `empty`, nhưng bên trong chỉ được dùng thao tác của **ngăn xếp**: đẩy lên đỉnh, xem hoặc lấy phần tử ở đỉnh, hỏi kích thước. Yêu cầu nâng cao: mỗi thao tác chạy O(1) **khấu hao**.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyQueue()
push(x: int)
pop() → int
peek() → int
empty() → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyQueue()
push(1)
push(2)
peek() → 1
pop() → 1
empty() → false
```

### Giải thích ví dụ

`1` vào hàng trước `2` nên đứng ở đầu hàng. `peek()` nhìn thấy `1`, và `pop()` cũng lấy đúng số `1` ra. Hàng còn lại số `2`, nên `empty()` trả về `false`.

### Giới hạn

- `1 ≤ x ≤ 9`
- Có tối đa `100` lệnh gọi `push`, `pop`, `peek` và `empty`
- Mọi lệnh gọi `pop` và `peek` đều hợp lệ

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
- [622. Design Circular Queue](#p0622) (Design, Queue)
- [641. Design Circular Deque](#p0641) (Design, Queue)

---

## <a id="p0284"></a>284. Peeking Iterator

**Độ khó:** Trung bình · **Tag:** Array, Design, Iterator · [Đề bài trên LeetCode](https://leetcode.com/problems/peeking-iterator/) · [Lời giải 4 ngôn ngữ](../../medium/0284-peeking-iterator/) · **[▶ Xem hoạt hình](../../medium/0284-peeking-iterator/animation.html)**

### Bài toán hỏi gì

Cho sẵn một bộ duyệt (iterator) chỉ có `next()` và `hasNext()`. Hãy bọc nó trong một lớp có thêm `peek()`: xem phần tử mà `next()` sắp trả về, nhưng **không** tiêu thụ nó.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
PeekingIterator(iterator: Iterator)
peek() → int
next() → int
hasNext() → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
PeekingIterator([1, 2, 3])
next() → 1
peek() → 2
next() → 2
next() → 3
hasNext() → false
```

- Bộ lặp gốc được viết thành mảng các giá trị mà nó sẽ lần lượt trả về.

### Giải thích ví dụ

Sau khi `next()` trả về `1`, phần tử kế tiếp là `2`. `peek()` cho xem số `2` mà không lấy nó đi, nên lệnh `next()` ngay sau vẫn trả về `2`. Thêm một lần `next()` lấy nốt `3`, vì vậy `hasNext()` là `false`.

### Giới hạn

- Bộ duyệt gốc có từ `1` đến `1000` phần tử
- Mỗi phần tử có giá trị từ `1` đến `1000`
- Mọi lệnh gọi `next` và `peek` đều hợp lệ
- Có tối đa `1000` lệnh gọi `next`, `hasNext` và `peek`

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

- [900. RLE Iterator](#p0900) (Array, Design, Iterator)
- [173. Binary Search Tree Iterator](#p0173) (Design, Iterator)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Design)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Design)
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307) (Array, Design)
- [341. Flatten Nested List Iterator](#p0341) (Design, Iterator)

---

## <a id="p0295"></a>295. Find Median from Data Stream

**Độ khó:** Khó · **Tag:** Two Pointers, Design, Sorting, Heap (Priority Queue), Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/find-median-from-data-stream/) · [Lời giải 4 ngôn ngữ](../../hard/0295-find-median-from-data-stream/) · **[▶ Xem hoạt hình](../../hard/0295-find-median-from-data-stream/animation.html)**

### Bài toán hỏi gì

Thiết kế một cấu trúc nhận lần lượt từng số nguyên (`addNum`) và có thể trả lời bất cứ lúc nào **trung vị** của mọi số đã nhận (`findMedian`): phần tử ở giữa nếu số lượng lẻ, trung bình cộng hai phần tử giữa nếu số lượng chẵn.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MedianFinder()
addNum(num: int)
findMedian() → float
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MedianFinder()
addNum(1)
addNum(2)
findMedian() → 1.5
addNum(3)
findMedian() → 2.0
```

### Giải thích ví dụ

Khi mới có `1` và `2`, số lượng là chẵn nên trung vị là `(1 + 2) / 2 = 1.5`. Thêm `3` thì có ba số `1, 2, 3`, số lượng lẻ, phần tử đứng giữa là `2` nên trả về `2.0`.

### Giới hạn

- `-10⁵ ≤ num ≤ 10⁵`
- Cấu trúc luôn có ít nhất một phần tử trước khi gọi `findMedian`
- Có tối đa `5·10⁴` lệnh gọi `addNum` và `findMedian`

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

- [480. Sliding Window Median](03-cua-so-truot.md#p0480): trung vị của cửa sổ trượt; phải xóa phần tử cũ khỏi hai đống, thường dùng xóa lười.
- [703. Kth Largest Element in a Stream](#p0703): chỉ cần một đống kích thước k, phiên bản đơn giản của ý tưởng "giữ ranh giới".
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): phần tử thứ k với dữ liệu tĩnh, so sánh đống với chọn nhanh (quickselect).
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004): trung vị của hai mảng đã sắp xếp, cũng là bài tìm "điểm cắt" nhưng bằng tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Heap (Priority Queue), Sorting, Two Pointers)
- [703. Kth Largest Element in a Stream](#p0703) (Data Stream, Design, Heap (Priority Queue))
- [786. K-th Smallest Prime Fraction](02-hai-con-tro.md#p0786) (Heap (Priority Queue), Sorting, Two Pointers)
- [1825. Finding MK Average](#p1825) (Data Stream, Design, Heap (Priority Queue))
- [2034. Stock Price Fluctuation](#p2034) (Data Stream, Design, Heap (Priority Queue))
- [2102. Sequentially Ordinal Rank Tracker](17-sap-xep-heap-chia-de-tri.md#p2102) (Data Stream, Design, Heap (Priority Queue))

---

## <a id="p0297"></a>297. Serialize and Deserialize Binary Tree

**Độ khó:** Khó · **Tag:** String, Tree, Depth-First Search, Breadth-First Search, Design, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) · [Lời giải 4 ngôn ngữ](../../hard/0297-serialize-and-deserialize-binary-tree/) · **[▶ Xem hoạt hình](../../hard/0297-serialize-and-deserialize-binary-tree/animation.html)**

### Bài toán hỏi gì

Viết hai hàm: một hàm biến cây nhị phân thành một chuỗi, hàm kia dựng lại từ chuỗi đó một cây giống hệt (cùng hình dạng, cùng giá trị). Định dạng chuỗi do ta tự chọn; yêu cầu duy nhất là giải mã một chuỗi đã mã hóa phải cho lại đúng cây ban đầu.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Codec()
serialize(root: TreeNode) → string
deserialize(data: string) → TreeNode
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Codec()
serialize([1, 2, 3, null, null, 4, 5])
Codec()
deserialize(kết quả của serialize) → [1, 2, 3, null, null, 4, 5]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây có gốc `1`, hai con là `2` và `3`, trong đó `2` là lá còn `3` có hai con `4` và `5`. `serialize` có thể tạo ra chuỗi bất kỳ, miễn là một đối tượng `Codec` khác đọc chuỗi ấy bằng `deserialize` dựng lại đúng cây này, kể cả việc `2` không có con.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `-1000 ≤ Node.val ≤ 1000`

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

- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449): với BST, chỉ cần thứ tự trước, không cần ký hiệu rỗng, nhờ tính chất trái nhỏ phải lớn.
- [428. Serialize and Deserialize N-ary Tree](https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/): mỗi nút có số con thay đổi, phải ghi thêm số con hoặc dấu kết thúc.
- [331. Verify Preorder Serialization of a Binary Tree](04-xu-ly-chuoi.md#p0331): kiểm tra một chuỗi thứ tự trước có ký hiệu `#` có hợp lệ không, mà không dựng cây.
- [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105): dựng cây từ hai phép duyệt, cách tiếp cận đối lập với ký hiệu rỗng.

### Bài liên quan (cùng tag)

- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Binary Tree, Breadth-First Search, Depth-First Search, Design, String, Tree)
- [1261. Find Elements in a Contaminated Binary Tree](13-cay-nhi-phan.md#p1261) (Binary Tree, Breadth-First Search, Depth-First Search, Design, Tree)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](13-cay-nhi-phan.md#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0341"></a>341. Flatten Nested List Iterator

**Độ khó:** Trung bình · **Tag:** Stack, Tree, Depth-First Search, Design, Queue, Iterator · [Đề bài trên LeetCode](https://leetcode.com/problems/flatten-nested-list-iterator/) · [Lời giải 4 ngôn ngữ](../../medium/0341-flatten-nested-list-iterator/) · **[▶ Xem hoạt hình](../../medium/0341-flatten-nested-list-iterator/animation.html)**

### Bài toán hỏi gì

Cho một danh sách mà mỗi phần tử hoặc là số nguyên, hoặc lại là một danh sách cùng kiểu (lồng nhau tùy ý). Hãy xây một bộ duyệt với `hasNext()` và `next()` trả lần lượt mọi số nguyên theo thứ tự từ trái sang phải, như thể cấu trúc đã được "duỗi phẳng".

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
NestedIterator(nestedList: NestedInteger[])
next() → int
hasNext() → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
NestedIterator([[], [3], [[]], [[4]], []])
hasNext() → true
hasNext() → true
next() → 3
hasNext() → true
hasNext() → true
next() → 4
hasNext() → false
hasNext() → false
```

- `NestedInteger` là một số nguyên hoặc một danh sách các `NestedInteger`.

### Giải thích ví dụ

Bỏ hết các lớp lồng nhau thì chỉ còn hai số `3` và `4`; các danh sách rỗng `[]` và `[[]]` không đóng góp số nào. Vì vậy `next()` trả về `3` rồi `4`, sau đó `hasNext()` là `false` dù cuối danh sách vẫn còn một phần tử `[]`.

### Giới hạn

- `1 ≤ nestedList.length ≤ 500`
- Các số nguyên trong danh sách lồng nhau nằm trong khoảng `[-10⁶, 10⁶]`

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

**Độ khó:** Trung bình · **Tag:** Hash Table, Linked List, Design, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/design-twitter/) · [Lời giải 4 ngôn ngữ](../../medium/0355-design-twitter/) · **[▶ Xem hoạt hình](../../medium/0355-design-twitter/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp `Twitter` thu nhỏ: người dùng đăng tweet, theo dõi và bỏ theo dõi nhau, và xem **bảng tin** gồm id của 10 tweet mới nhất do chính họ hoặc những người họ đang theo dõi đăng, mới nhất trước.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Twitter()
postTweet(userId: int, tweetId: int)
getNewsFeed(userId: int) → int[]
follow(followerId: int, followeeId: int)
unfollow(followerId: int, followeeId: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Twitter()
postTweet(1, 5)
getNewsFeed(1) → [5]
follow(1, 2)
postTweet(2, 6)
getNewsFeed(1) → [6, 5]
unfollow(1, 2)
getNewsFeed(1) → [5]
```

### Giải thích ví dụ

Lúc đầu người 1 chỉ thấy tweet `5` của mình. Sau khi theo dõi người 2 và người 2 đăng tweet `6`, bảng tin là `[6, 5]` vì `6` mới hơn. Bỏ theo dõi người 2 thì tweet `6` biến mất, chỉ còn `[5]`.

### Giới hạn

- `1 ≤ userId, followerId, followeeId ≤ 500`
- `0 ≤ tweetId ≤ 10⁴`
- Mọi tweet có ID khác nhau
- Có tối đa `3·10⁴` lệnh gọi `postTweet`, `getNewsFeed`, `follow` và `unfollow`
- Người dùng không thể tự theo dõi chính mình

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
- [432. All O`one Data Structure](#p0432) (Design, Hash Table, Linked List)
- [460. LFU Cache](#p0460) (Design, Hash Table, Linked List)
- [705. Design HashSet](#p0705) (Design, Hash Table, Linked List)
- [706. Design HashMap](#p0706) (Design, Hash Table, Linked List)
- [1172. Dinner Plate Stacks](#p1172) (Design, Hash Table, Heap (Priority Queue))

---

## <a id="p0380"></a>380. Insert Delete GetRandom O(1)

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Design, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/insert-delete-getrandom-o1/) · [Lời giải 4 ngôn ngữ](../../medium/0380-insert-delete-getrandom-o1/) · **[▶ Xem hoạt hình](../../medium/0380-insert-delete-getrandom-o1/animation.html)**

### Bài toán hỏi gì

Thiết kế một tập hợp số nguyên với ba thao tác, mỗi thao tác chạy trung bình O(1): thêm một giá trị (báo nó có mới không), xóa một giá trị (báo nó có tồn tại không), và trả về một phần tử ngẫu nhiên, mọi phần tử có xác suất như nhau.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
RandomizedSet()
insert(val: int) → bool
remove(val: int) → bool
getRandom() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
RandomizedSet()
insert(1) → true
remove(2) → false
insert(2) → true
getRandom() → một trong 1, 2
remove(1) → true
insert(2) → false
getRandom() → 2
```

### Giải thích ví dụ

`remove(2)` trả về `false` vì lúc đó tập chỉ có `1`. Sau `insert(2)`, tập là `{1, 2}` nên `getRandom()` có thể ra `1` hoặc `2`. Xóa `1` xong chỉ còn `2`: `insert(2)` là `false` do đã có sẵn, và `getRandom()` chắc chắn trả về `2`.

### Giới hạn

- `-2³¹ ≤ val ≤ 2³¹ - 1`
- Có tối đa `2·10⁵` lệnh gọi `insert`, `remove` và `getRandom`
- Cấu trúc luôn có ít nhất một phần tử khi gọi `getRandom`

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
- [398. Random Pick Index](19-ngau-nhien-va-lay-mau.md#p0398): chọn ngẫu nhiên đều một chỉ số mang giá trị cho trước.
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710): chọn ngẫu nhiên trừ một danh sách đen, dùng lại mẹo ánh xạ phần tử "xấu" sang phần tử ở cuối.

### Bài liên quan (cùng tag)

- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Hash Table, Math, Randomized)
- [384. Shuffle an Array](19-ngau-nhien-va-lay-mau.md#p0384) (Array, Design, Math, Randomized)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Hash Table, Math, Randomized)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Hash Table, Math)

---

## <a id="p0381"></a>381. Insert Delete GetRandom O(1) - Duplicates allowed

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Design, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/) · [Lời giải 4 ngôn ngữ](../../hard/0381-insert-delete-getrandom-o1-duplicates-allowed/) · **[▶ Xem hoạt hình](../../hard/0381-insert-delete-getrandom-o1-duplicates-allowed/animation.html)**

### Bài toán hỏi gì

Thiết kế một **đa tập** số nguyên, tức là một giá trị có thể được thêm nhiều lần (khác với [380. Insert Delete GetRandom O(1)](#p0380)). `insert(val)` thêm một bản sao và báo giá trị có vắng mặt trước đó không; `remove(val)` xóa một bản sao và báo giá trị có tồn tại không; `getRandom()` trả về một giá trị với xác suất tỉ lệ với số bản sao của nó. Mọi thao tác trung bình O(1).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
RandomizedCollection()
insert(val: int) → bool
remove(val: int) → bool
getRandom() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
RandomizedCollection()
insert(1) → true
insert(1) → false
insert(2) → true
getRandom() → một trong 1, 2
remove(1) → true
getRandom() → một trong 1, 2
```

### Giải thích ví dụ

`insert(1)` lần hai trả về `false` vì `1` đã có sẵn, nhưng vẫn thêm một bản sao nữa. Với `[1, 1, 2]`, `getRandom()` ra `1` với xác suất `2/3` và ra `2` với xác suất `1/3`. `remove(1)` chỉ bỏ một bản sao, còn `[1, 2]`, nên hai giá trị có xác suất như nhau.

### Giới hạn

- `-2³¹ ≤ val ≤ 2³¹ - 1`
- Có tổng cộng tối đa `2·10⁵` lệnh gọi `insert`, `remove` và `getRandom`
- Cấu trúc luôn có ít nhất một phần tử khi gọi `getRandom`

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
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528): chọn theo trọng số khi không thể "trải" mỗi đơn vị trọng số thành một ô; dùng tổng tiền tố và tìm kiếm nhị phân.
- [382. Linked List Random Node](19-ngau-nhien-va-lay-mau.md#p0382): chọn ngẫu nhiên đều khi không truy cập được theo chỉ số.
- [146. LRU Cache](#p0146): thiết kế cấu trúc O(1) bằng bảng băm ghép danh sách liên kết.

### Bài liên quan (cùng tag)

- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Hash Table, Math, Randomized)
- [384. Shuffle an Array](19-ngau-nhien-va-lay-mau.md#p0384) (Array, Design, Math, Randomized)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Hash Table, Math, Randomized)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Hash Table, Math)

---

## <a id="p0432"></a>432. All O`one Data Structure

**Độ khó:** Khó · **Tag:** Hash Table, Linked List, Design, Doubly-Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/all-oone-data-structure/) · [Lời giải 4 ngôn ngữ](../../hard/0432-all-oone-data-structure/) · **[▶ Xem hoạt hình](../../hard/0432-all-oone-data-structure/animation.html)**

### Bài toán hỏi gì

Thiết kế một bộ đếm cho các khóa chuỗi: tăng số đếm của một khóa, giảm số đếm (về 0 thì khóa biến mất), lấy ra một khóa có số đếm lớn nhất và một khóa có số đếm nhỏ nhất. Mọi thao tác phải chạy trong O(1) trung bình; khi rỗng thì hai truy vấn trả về chuỗi rỗng.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
AllOne()
inc(key: string)
dec(key: string)
getMaxKey() → string
getMinKey() → string
```

Ví dụ, các lệnh được gọi lần lượt:

```text
AllOne()
inc("hello")
inc("hello")
getMaxKey() → "hello"
getMinKey() → "hello"
inc("leet")
getMaxKey() → "hello"
getMinKey() → "leet"
```

### Giải thích ví dụ

Sau hai lần `inc("hello")`, chỉ có khóa `"hello"` với số đếm 2 nên nó vừa lớn nhất vừa nhỏ nhất. Thêm `"leet"` với số đếm 1 thì lớn nhất vẫn là `"hello"`, còn nhỏ nhất chuyển sang `"leet"`.

### Giới hạn

- `1 ≤ key.length ≤ 10`
- `key` chỉ gồm chữ cái tiếng Anh viết thường
- Với mỗi lệnh gọi `dec`, `key` chắc chắn đang có trong cấu trúc dữ liệu
- Có tối đa `5·10⁴` lệnh gọi `inc`, `dec`, `getMaxKey` và `getMinKey`

### Cách nghĩ

- **Ngây thơ:** bảng băm khóa → số đếm, mỗi lần truy vấn max/min thì quét toàn bộ: O(n). Thêm một heap thì max/min nhanh nhưng tăng/giảm tốn O(log n) và phải xử lý phần tử lỗi thời.
- **Quan sát then chốt:** số đếm chỉ thay đổi **đúng 1 đơn vị** mỗi lần. Một khóa đang ở mức `c` chỉ có thể sang `c + 1` hoặc `c − 1`, tức là sang **hàng xóm** trong danh sách các mức đếm đã sắp xếp. Không bao giờ cần "tìm chỗ chèn".
- **Câu hỏi đúng:** cấu trúc nào giữ các mức đếm theo thứ tự, cho phép chèn một mức mới ngay cạnh một mức có sẵn và xóa một mức rỗng trong O(1)? Đó là **danh sách liên kết đôi**.
- Thiết kế: danh sách liên kết đôi các **xô** (bucket), mỗi xô là một mức đếm và chứa tập các khóa có đúng mức đó; xô đầu có mức nhỏ nhất, xô cuối có mức lớn nhất. Một bảng băm ánh xạ khóa → xô của nó. Đây là cùng tinh thần "bảng băm + danh sách liên kết đôi" của [146. LRU Cache](#p0146).

### Kiến thức cần có trước

- Danh sách liên kết đôi với nút lính canh (sentinel) đầu và cuối.
- Thiết kế LRU Cache ở [146. LRU Cache](#p0146): bảng băm trỏ thẳng vào nút để thao tác O(1).
- Tập hợp băm (set) để thêm/xóa khóa trong một xô.

### Ý tưởng và sơ đồ

Trạng thái sau khi `inc("a")`, `inc("b")`, `inc("b")`, `inc("c")`:

```mermaid
flowchart LR
    H(["head"]) --> B1["xô 1<br/>{a, c}"] --> B2["xô 2<br/>{b}"] --> T(["tail"])
```

Gọi `inc("a")`: `a` đang ở xô 1, xô kế tiếp có mức 2 = 1 + 1, nên chỉ cần chuyển `a` sang đó. Gọi tiếp `inc("b")`: xô kế tiếp của xô 2 là `tail`, nên tạo xô 3 mới ngay sau xô 2; xô 2 rỗng thì gỡ ra.

```mermaid
flowchart TD
    S["inc(key)"] --> C["cur = xô của key<br/>(khóa mới: cur = head, mức 0)"]
    C --> Q{"cur.next có mức<br/>cur.count + 1?"}
    Q -- "Có" --> M["Chuyển key sang cur.next"]
    Q -- "Không" --> N["Tạo xô mức cur.count + 1<br/>chèn ngay sau cur"] --> M
    M --> E{"cur rỗng và<br/>không phải head?"}
    E -- "Có" --> R["Gỡ cur khỏi danh sách"]
    E -- "Không" --> OK(["Xong"])
    R --> OK
```

`dec` đối xứng: chuyển khóa sang xô mức `count − 1` ở ngay trước (tạo nếu chưa có), hoặc xóa hẳn khóa nếu mức đang là 1. `getMinKey` lấy một khóa bất kỳ của `head.next`, `getMaxKey` lấy một khóa bất kỳ của `tail.prev`.

### Các bước giải

1. Tạo hai xô lính canh `head`, `tail` nối nhau và bảng `where` (khóa → xô).
2. `inc(key)`: lấy `cur` (hoặc `head` cho khóa mới). Nếu `cur.next` không có mức `cur.count + 1` thì chèn xô mới sau `cur`. Thêm khóa vào xô đó, cập nhật `where`, bỏ khóa khỏi `cur` và gỡ `cur` nếu rỗng.
3. `dec(key)`: nếu mức là 1, xóa khóa khỏi `where`; ngược lại chèn (nếu cần) xô mức `count − 1` trước `cur` và chuyển khóa sang. Gỡ `cur` nếu rỗng.
4. `getMaxKey` / `getMinKey`: danh sách rỗng thì trả `""`, ngược lại lấy một khóa của xô cuối / xô đầu.

### Độ phức tạp

- **Thời gian:** O(1) trung bình cho mọi thao tác (chỉ thao tác con trỏ và bảng băm).
- **Bộ nhớ:** O(số khóa), số xô không vượt quá số khóa.

### Sau bài này bạn nên biết

- Khi giá trị chỉ thay đổi **từng bước một**, danh sách liên kết sắp xếp sẵn thay thế được heap hay cây cân bằng.
- Mẫu **"bảng băm trỏ vào nút của danh sách liên kết đôi"** là xương sống của nhiều bài thiết kế O(1).
- Nút lính canh giúp bỏ hết các trường hợp đặc biệt khi chèn/xóa ở hai đầu.
- Bẫy: quên gỡ xô rỗng thì `getMinKey` sẽ trả về khóa của một xô không còn ai; quên coi `head` như "mức 0" thì phải viết riêng nhánh cho khóa mới.

### Bài nâng cao gợi ý

- [460. LFU Cache](#p0460): cũng là danh sách các mức tần suất, thêm yêu cầu loại bỏ theo tần suất rồi theo thời gian.
- [380. Insert Delete GetRandom O(1)](#p0380): một thiết kế O(1) khác, kết hợp mảng và bảng băm.
- [146. LRU Cache](#p0146): bài nền của mẫu bảng băm cộng danh sách liên kết đôi.

### Bài liên quan (cùng tag)

- [146. LRU Cache](#p0146) (Design, Doubly-Linked List, Hash Table, Linked List)
- [460. LFU Cache](#p0460) (Design, Doubly-Linked List, Hash Table, Linked List)
- [1797. Design Authentication Manager](#p1797) (Design, Doubly-Linked List, Hash Table, Linked List)
- [355. Design Twitter](#p0355) (Design, Hash Table, Linked List)
- [705. Design HashSet](#p0705) (Design, Hash Table, Linked List)
- [706. Design HashMap](#p0706) (Design, Hash Table, Linked List)

---

## <a id="p0460"></a>460. LFU Cache

**Độ khó:** Khó · **Tag:** Hash Table, Linked List, Design, Doubly-Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/lfu-cache/) · [Lời giải 4 ngôn ngữ](../../hard/0460-lfu-cache/) · **[▶ Xem hoạt hình](../../hard/0460-lfu-cache/animation.html)**

### Bài toán hỏi gì

Thiết kế bộ nhớ đệm khóa-giá trị có sức chứa cố định, `get` và `put` đều O(1) trung bình. Khi đầy mà cần thêm khóa mới, loại khóa được dùng **ít lần nhất**; nếu hòa, loại khóa có lần dùng gần nhất **cũ nhất**. Cả `get` lẫn `put` lên khóa đã có đều tính là một lần dùng.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
LFUCache(capacity: int)
get(key: int) → int
put(key: int, value: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
LFUCache(2)
put(1, 1)
put(2, 2)
get(1) → 1
put(3, 3)
get(2) → -1
get(3) → 3
put(4, 4)
get(1) → -1
get(3) → 3
get(4) → 4
```

### Giải thích ví dụ

Khi `put(3, 3)`, bộ nhớ đã đầy: khóa `1` đã dùng 2 lần (`put` và `get`), khóa `2` mới dùng 1 lần nên bị loại, vì vậy `get(2)` là `-1`. Sau `get(3)`, khóa `1` và `3` cùng dùng 2 lần, nhưng `1` lâu chưa được dùng hơn, nên `put(4, 4)` loại khóa `1`.

### Giới hạn

- `1 ≤ capacity ≤ 10⁴`
- `0 ≤ key ≤ 10⁵`
- `0 ≤ value ≤ 10⁹`
- Có tối đa `2·10⁵` lệnh gọi `get` và `put`

### Cách nghĩ

- **Ngây thơ:** lưu số lần dùng và thời điểm dùng cho mỗi khóa, khi cần loại thì quét tìm `(số lần nhỏ nhất, thời điểm cũ nhất)`: O(n) mỗi lần loại. Dùng heap thì O(log n), nhưng đề đòi O(1).
- **Liệt kê thao tác cần O(1)**, như ở [146. LRU Cache](#p0146):
  1. tìm một khóa → bảng băm;
  2. tăng số lần dùng của một khóa và cập nhật độ "mới" của nó;
  3. tìm khóa cần loại: trong **nhóm số lần nhỏ nhất**, khóa cũ nhất.
- **Câu hỏi then chốt:** "khóa cũ nhất trong một nhóm" là gì? Chính là bài LRU thu nhỏ! Vậy hãy **chia khóa thành các nhóm theo số lần dùng**, mỗi nhóm là một danh sách giữ thứ tự gần đây như LRU. Bảng băm `số lần → nhóm`.
- Một lần dùng chỉ **chuyển khóa từ nhóm `f` sang cuối nhóm `f + 1`**: O(1) nếu ta cầm sẵn nút (danh sách liên kết đôi, hoặc `OrderedDict` / `Set` giữ thứ tự chèn).
- Còn "nhóm nhỏ nhất" thì sao, chẳng lẽ phải tìm? Không: giữ biến `minFreq`. Nó chỉ thay đổi trong hai tình huống, cả hai đều O(1):
  - khóa vừa dùng là khóa cuối cùng của nhóm `f == minFreq` → `minFreq = f + 1`;
  - thêm khóa mới → `minFreq = 1`. Việc loại bỏ chỉ xảy ra ngay trước khi thêm khóa mới, nên ta không bao giờ phải tính lại `minFreq` từ đầu.

### Kiến thức cần có trước

- Bộ nhớ đệm LRU ([146. LRU Cache](#p0146)): bảng băm + danh sách liên kết đôi.
- Cấu trúc giữ thứ tự chèn: `OrderedDict` (Python), `Map`/`Set` (JS), `LinkedList` với nút lưu sẵn (C#).
- Tư duy thiết kế: ghép nhiều cấu trúc, mỗi cái lo một thao tác.

### Ý tưởng và sơ đồ

Bố cục dữ liệu: bảng khóa trỏ vào nút; các nhóm theo số lần dùng, trong mỗi nhóm khóa cũ nhất đứng đầu.

```mermaid
flowchart LR
    subgraph KEYS["Bảng khóa: key → (value, freq)"]
        K1["1 → (1, 2)"]
        K3["3 → (3, 1)"]
        K4["4 → (4, 1)"]
    end
    subgraph GROUPS["Nhóm theo số lần dùng"]
        F1["freq 1: [3, 4]<br/>3 cũ nhất"]
        F2["freq 2: [1]"]
    end
    MF["minFreq = 1"] --> F1
```

Diễn biến với sức chứa 2:

```mermaid
flowchart TD
    A["put(1,1), put(2,2)<br/>freq 1: [1, 2], minFreq = 1"] --> B["get(1) = 1<br/>freq 1: [2], freq 2: [1]"]
    B --> C["put(3,3): đầy, loại đầu nhóm minFreq = 1 là 2<br/>freq 1: [3], freq 2: [1]"]
    C --> D["get(2) = -1; get(3) = 3<br/>freq 2: [1, 3], minFreq = 2"]
    D --> E["put(4,4): đầy, loại đầu nhóm 2 là 1 (cũ hơn 3)<br/>freq 1: [4], freq 2: [3], minFreq = 1"]
    E --> F(["get(1) = -1, get(3) = 3, get(4) = 4"])
```

### Các bước giải

1. `touch(key)`: gỡ khóa khỏi nhóm `f`; nếu nhóm rỗng thì xóa nhóm và, nếu `f == minFreq`, đặt `minFreq = f + 1`; thêm khóa vào cuối nhóm `f + 1`, cập nhật `freq`.
2. `get(key)`: không có thì trả về -1; có thì `touch` rồi trả về giá trị.
3. `put(key, value)`: sức chứa 0 thì bỏ qua. Khóa đã có: cập nhật giá trị và `touch`. Khóa mới: nếu đầy, gỡ khóa đầu nhóm `minFreq` (xóa nhóm nếu rỗng) và xóa nó khỏi bảng khóa; thêm khóa với `freq = 1` vào cuối nhóm 1, đặt `minFreq = 1`.

### Độ phức tạp

- **Thời gian:** O(1) trung bình cho mỗi thao tác.
- **Bộ nhớ:** O(capacity) cho bảng khóa và các nhóm.

### Sau bài này bạn nên biết

- LFU = **LRU lồng trong các nhóm tần suất**; nhận ra bài cũ bên trong bài mới là kỹ năng thiết kế quan trọng.
- Duy trì **cực trị một cách lười** (`minFreq`) khi biết chính xác lúc nào nó có thể thay đổi, thay vì dùng heap.
- Lỗi kinh điển: quên rằng `put` lên khóa đã có cũng là một lần dùng; quên xóa nhóm rỗng; cập nhật `minFreq` sai khi nhóm nhỏ nhất vừa rỗng.
- Thứ tự gỡ bỏ trước rồi mới thêm: khóa mới có `freq = 1` không bao giờ bị loại ngay lập tức.

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): nền tảng của bài này, nên làm trước.
- [895. Maximum Frequency Stack](#p0895): nhóm phần tử theo tần suất, mỗi nhóm là một ngăn xếp, giữ `maxFreq` theo cách tương tự `minFreq`.
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381): lại ghép bảng băm với một cấu trúc khác để mọi thao tác O(1), phải cẩn thận cập nhật cả hai phía khi xóa.

### Bài liên quan (cùng tag)

- [146. LRU Cache](#p0146) (Design, Doubly-Linked List, Hash Table, Linked List)
- [432. All O`one Data Structure](#p0432) (Design, Doubly-Linked List, Hash Table, Linked List)
- [1797. Design Authentication Manager](#p1797) (Design, Doubly-Linked List, Hash Table, Linked List)
- [355. Design Twitter](#p0355) (Design, Hash Table, Linked List)
- [705. Design HashSet](#p0705) (Design, Hash Table, Linked List)
- [706. Design HashMap](#p0706) (Design, Hash Table, Linked List)

---

## <a id="p0535"></a>535. Encode and Decode TinyURL

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Design, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/encode-and-decode-tinyurl/) · [Lời giải 4 ngôn ngữ](../../medium/0535-encode-and-decode-tinyurl/) · **[▶ Xem hoạt hình](../../medium/0535-encode-and-decode-tinyurl/animation.html)**

### Bài toán hỏi gì

Thiết kế một dịch vụ rút gọn đường dẫn: `encode` biến một URL dài thành một URL ngắn, và `decode` phải trả lại đúng URL dài ban đầu cho mọi URL ngắn mà `encode` đã sinh ra. Định dạng URL ngắn do ta tự chọn.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Codec()
encode(longUrl: string) → string
decode(shortUrl: string) → string
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Codec()
encode("http://example.com/a?b=c&d=e#frag")
encode("https://Example.com/Path")
encode("https://example.com/path")
decode(kết quả của encode) → "https://example.com/path"
decode(kết quả của encode) → "http://example.com/a?b=c&d=e#frag"
decode(kết quả của encode) → "https://Example.com/Path"
```

### Giải thích ví dụ

Ba URL dài được mã hóa, rồi `decode` lần lượt trả lại đúng nguyên văn từng URL dù thứ tự giải mã khác thứ tự mã hóa. `"https://Example.com/Path"` và `"https://example.com/path"` chỉ khác nhau chữ hoa, chữ thường nhưng là hai URL riêng, nên phải có hai URL ngắn khác nhau.

### Giới hạn

- `1 ≤ longUrl.length ≤ 10⁴`
- `longUrl` được bảo đảm là một URL hợp lệ

### Cách nghĩ

- **Hiểu đúng yêu cầu:** đề không đòi "nén" URL. Không có cách nào nén mọi chuỗi dài thành chuỗi ngắn mà vẫn giải nén được (số chuỗi ngắn ít hơn số chuỗi dài). Vậy thông tin phải nằm ở **phía máy chủ**: URL ngắn chỉ là một **khóa** để tra bảng.
- **Câu hỏi then chốt:** sinh khóa thế nào cho **duy nhất** và **ngắn**? Có ba hướng:
  - Băm URL (ví dụ lấy vài ký tự đầu của một hàm băm): ngắn, nhưng hai URL có thể trùng khóa, phải phát hiện va chạm và xử lý.
  - Sinh chuỗi ngẫu nhiên: cũng có thể trùng, phải thử lại khi trùng.
  - **Bộ đếm tăng dần:** URL thứ `n` nhận khóa `n`. Duy nhất một cách hiển nhiên, không bao giờ va chạm.
- Repo chọn bộ đếm, rồi viết số đó ở **hệ cơ số 62** (0-9, a-z, A-Z) để ngắn: 3 ký tự đã đủ cho hơn 200 nghìn URL, 6 ký tự cho hơn 56 tỉ.
- Thêm một bảng ngược "URL dài → khóa" để mã hóa cùng một URL nhiều lần thì vẫn ra cùng một URL ngắn, không phí khóa mới.
- **Đánh đổi thực tế:** khóa theo bộ đếm dễ đoán (người khác có thể dò lần lượt các URL ngắn). Dịch vụ thật có thể trộn thêm ngẫu nhiên; với bài này thì không cần.

### Kiến thức cần có trước

- Bảng băm hai chiều (khóa → giá trị và giá trị → khóa).
- Đổi số sang hệ cơ số bất kỳ bằng chia lấy dư liên tiếp.
- Ý tưởng "mã hóa rồi giải mã phải khôi phục đúng" ([297. Serialize and Deserialize Binary Tree](#p0297)).

### Ý tưởng và sơ đồ

Luồng mã hóa và giải mã:

```mermaid
flowchart LR
    U["URL dài"] --> Q{"đã có khóa?"}
    Q -- "có" --> K["dùng khóa cũ"]
    Q -- "chưa" --> N["n = số khóa đã cấp<br/>khóa = n viết ở cơ số 62<br/>lưu vào hai bảng"]
    N --> K
    K --> S(["http://tinyurl.com/ + khóa"])
    S -- "decode: bỏ tiền tố, tra bảng" --> U2(["URL dài ban đầu"])
```

Đổi `n = 125` sang cơ số 62:

```mermaid
flowchart LR
    A["125 = 2·62 + 1"] --> B["chữ số cuối: 1 → '1'"]
    B --> C["2 = 0·62 + 2"]
    C --> D(["chữ số đầu: 2 → '2'<br/>khóa = '21'"])
```

Bộ kiểm thử của repo gọi `decode` trên chính giá trị mà `encode` trả về (không quan tâm URL ngắn trông thế nào), với nhiều URL xen kẽ, URL lặp lại, URL rất dài và URL chỉ khác nhau ở chữ hoa, chữ thường.

### Các bước giải

1. Giữ `by_code` (khóa → URL) và `by_url` (URL → khóa).
2. `encode(url)`: nếu `url` chưa có khóa, lấy `n = len(by_code)`, đổi `n` sang cơ số 62 làm khóa, lưu vào cả hai bảng. Trả tiền tố cộng khóa.
3. `decode(short)`: bỏ tiền tố, tra `by_code`.

### Độ phức tạp

- **Thời gian:** O(L) mỗi lần gọi với URL dài `L` (do phải băm chuỗi); khóa chỉ có O(log n) ký tự.
- **Bộ nhớ:** O(tổng độ dài các URL đã lưu).

### Sau bài này bạn nên biết

- Rút gọn URL là **ánh xạ khóa → giá trị**, không phải nén; độ ngắn đến từ việc đánh số.
- Bộ đếm + đổi cơ số cho khóa duy nhất và ngắn nhất có thể; băm hay ngẫu nhiên thì phải lo va chạm.
- Với bài thiết kế kiểu "mã hóa / giải mã", tiêu chí đúng chỉ có một: `decode(encode(x)) == x`.

### Bài nâng cao gợi ý

- [297. Serialize and Deserialize Binary Tree](#p0297): mã hóa một cấu trúc thành chuỗi và khôi phục lại, lần này chuỗi phải tự mang đủ thông tin.
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449): tận dụng tính chất cây tìm kiếm để chuỗi mã hóa gọn hơn.
- [706. Design HashMap](#p0706): tự cài đặt bảng băm mà bài này dùng sẵn.
- [380. Insert Delete GetRandom O(1)](#p0380): một bài thiết kế khác kết hợp bảng băm với mảng.

### Bài liên quan (cùng tag)

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Function, Hash Table, String)
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208) (Design, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Hash Function, Hash Table, String)
- [676. Implement Magic Dictionary](16-cay-tien-to-trie.md#p0676) (Design, Hash Table, String)
- [677. Map Sum Pairs](16-cay-tien-to-trie.md#p0677) (Design, Hash Table, String)
- [705. Design HashSet](#p0705) (Design, Hash Function, Hash Table)

---

## <a id="p0622"></a>622. Design Circular Queue

**Độ khó:** Trung bình · **Tag:** Array, Linked List, Design, Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/design-circular-queue/) · [Lời giải 4 ngôn ngữ](../../medium/0622-design-circular-queue/) · **[▶ Xem hoạt hình](../../medium/0622-design-circular-queue/animation.html)**

### Bài toán hỏi gì

Thiết kế một hàng đợi FIFO có sức chứa cố định `k`: thêm vào cuối, lấy ra ở đầu, xem phần tử đầu và cuối, và cho biết hàng đợi đang rỗng hay đầy. Thao tác không làm được thì trả về `false` (hoặc `-1` khi xem).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyCircularQueue(k: int)
enQueue(value: int) → bool
deQueue() → bool
Front() → int
Rear() → int
isEmpty() → bool
isFull() → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyCircularQueue(3)
enQueue(1) → true
enQueue(2) → true
enQueue(3) → true
enQueue(4) → false
Rear() → 3
isFull() → true
deQueue() → true
enQueue(4) → true
Rear() → 4
```

### Giải thích ví dụ

Sức chứa là 3 nên sau khi thêm 1, 2, 3 thì hàng đợi đầy, `enQueue(4)` trả về `false` và phần tử cuối vẫn là 3. `deQueue()` lấy số 1 ở đầu ra, tạo một chỗ trống, nên lần `enQueue(4)` sau thành công và `Rear()` trả về `4`.

### Giới hạn

- `1 ≤ k ≤ 1000`
- `0 ≤ value ≤ 1000`
- Có tối đa `3000` lệnh gọi `enQueue`, `deQueue`, `Front`, `Rear`, `isEmpty` và `isFull`

### Cách nghĩ

- **Ngây thơ:** dùng một mảng, thêm vào cuối, còn khi lấy ra ở đầu thì dịch mọi phần tử sang trái một ô. Mỗi lần `deQueue` mất O(k), và đó chính là điều đề bài muốn tránh.
- **Câu hỏi mở khóa:** *vì sao phải dịch dữ liệu, khi có thể dịch cái "nhãn" chỉ vào đầu hàng?* Thay vì di chuyển phần tử, ta di chuyển chỉ số `head`. Khi `head` chạm cuối mảng, nó quay vòng về ô 0 bằng phép `% k`. Mảng lúc này giống một chiếc **vòng tròn**.
- **Cái bẫy kinh điển:** nếu chỉ giữ hai chỉ số `head` và `tail`, trạng thái `head == tail` có thể là rỗng hoặc là đầy. Có hai cách gỡ: chừa trống một ô (mảng dài `k + 1`) hoặc giữ thêm biến đếm `count`. Ở đây ta chọn `count`: mọi vị trí khác đều tính ra được từ `head` và `count`, nên không còn mơ hồ.
- Vị trí trống tiếp theo là `(head + count) % k`, phần tử cuối là `(head + count - 1) % k`. Mọi thao tác chỉ là vài phép tính số học: O(1).

### Kiến thức cần có trước

- Hàng đợi (queue) và nguyên tắc FIFO, ví dụ [102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102) dùng hàng đợi để duyệt theo tầng.
- Phép chia lấy dư `%` để "quay vòng" chỉ số.
- Bài thiết kế lớp (design): giữ trạng thái trong các trường và cập nhật qua từng phương thức, như [146. LRU Cache](#p0146).

### Ý tưởng và sơ đồ

Lấy `k = 3`, chạy chuỗi thao tác: thêm 1, 2, 3, thêm 4 (thất bại vì đầy), lấy ra một phần tử, rồi thêm 4. Để ý phần tử 4 được ghi vào ô 0, tức là đã **quay vòng**:

```mermaid
flowchart TD
    A["Khởi tạo: buf = [_, _, _]<br/>head = 0, count = 0"] --> B["enQueue 1, 2, 3<br/>buf = [1, 2, 3]<br/>head = 0, count = 3"]
    B --> C["enQueue 4: count == k<br/>trả về false"]
    C --> D["deQueue: head = 1, count = 2<br/>hàng đợi logic: [2, 3]"]
    D --> E["enQueue 4: ghi vào (1 + 2) % 3 = 0<br/>buf = [4, 2, 3], count = 3"]
    E --> F(["Rear = buf[(1 + 3 - 1) % 3] = buf[0] = 4"])
```

Mỗi thao tác chỉ cần trả lời một câu hỏi về `count` rồi tính chỉ số:

```mermaid
flowchart LR
    Q{"Thao tác nào?"} -- "enQueue" --> E1{"count == k?"}
    E1 -- "Có" --> F1(["false"])
    E1 -- "Không" --> E2["buf[(head + count) % k] = v<br/>count++"]
    Q -- "deQueue" --> D1{"count == 0?"}
    D1 -- "Có" --> F2(["false"])
    D1 -- "Không" --> D2["head = (head + 1) % k<br/>count--"]
```

Lưu ý `deQueue` không cần xóa giá trị cũ trong mảng: ô đó đã nằm ngoài vùng `[head, head + count)` nên coi như trống, lần ghi sau sẽ đè lên.

### Các bước giải

1. Khởi tạo mảng `buf` dài `k`, `head = 0`, `count = 0`.
2. `enQueue(v)`: nếu `count == k` trả về `false`; ngược lại ghi `v` vào `(head + count) % k`, tăng `count`.
3. `deQueue()`: nếu `count == 0` trả về `false`; ngược lại `head = (head + 1) % k`, giảm `count`.
4. `Front()` trả về `buf[head]`, `Rear()` trả về `buf[(head + count - 1) % k]`; cả hai trả `-1` khi rỗng.
5. `isEmpty()` là `count == 0`, `isFull()` là `count == k`.

### Độ phức tạp

- **Thời gian:** O(1) mỗi thao tác, chỉ vài phép so sánh và tính chỉ số.
- **Bộ nhớ:** O(k) cho mảng cố định, không bao giờ cấp phát thêm.

### Sau bài này bạn nên biết

- **Bộ đệm vòng (ring buffer)**: di chuyển chỉ số thay vì di chuyển dữ liệu. Đây là cách các hàng đợi trong hệ điều hành, driver mạng hay bộ đệm âm thanh hoạt động.
- Gỡ mơ hồ "rỗng hay đầy" bằng **biến đếm** (hoặc chừa trống một ô). Hãy chọn một cách và giữ nhất quán.
- Mọi vị trí suy ra được thì đừng lưu riêng: lưu `head` và `count` là đủ, `tail` tự tính ra, ít trạng thái thì ít lỗi.
- Trong ngôn ngữ mà `%` của số âm cho kết quả âm (JS, C#), khi lùi chỉ số phải viết `(i - 1 + k) % k`; bài [641. Design Circular Deque](#p0641) cần đúng điều này.

### Bài nâng cao gợi ý

- [641. Design Circular Deque](#p0641): cùng bộ đệm vòng nhưng thêm và bớt được ở cả hai đầu.
- [232. Implement Queue using Stacks](#p0232): một cách khác để có hàng đợi O(1) khấu hao, từ hai ngăn xếp.
- [1670. Design Front Middle Back Queue](#p1670): hàng đợi thêm và bớt được cả ở giữa, cần chia làm hai nửa.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): ứng dụng hàng đợi hai đầu trong bài cửa sổ trượt.

### Bài liên quan (cùng tag)

- [641. Design Circular Deque](#p0641) (Array, Design, Linked List, Queue)
- [1670. Design Front Middle Back Queue](#p1670) (Array, Design, Linked List, Queue)
- [705. Design HashSet](#p0705) (Array, Design, Linked List)
- [706. Design HashMap](#p0706) (Array, Design, Linked List)
- [1472. Design Browser History](#p1472) (Array, Design, Linked List)
- [3508. Implement Router](08-tim-kiem-nhi-phan.md#p3508) (Array, Design, Queue)

---

## <a id="p0641"></a>641. Design Circular Deque

**Độ khó:** Trung bình · **Tag:** Array, Linked List, Design, Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/design-circular-deque/) · [Lời giải 4 ngôn ngữ](../../medium/0641-design-circular-deque/) · **[▶ Xem hoạt hình](../../medium/0641-design-circular-deque/animation.html)**

### Bài toán hỏi gì

Thiết kế một hàng đợi hai đầu (deque) có sức chứa cố định `k`: thêm và xóa được ở cả đầu lẫn cuối, xem phần tử ở hai đầu, và cho biết deque rỗng hay đầy. Thao tác không làm được thì trả về `false` (hoặc `-1` khi xem).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyCircularDeque(k: int)
insertFront(value: int) → bool
insertLast(value: int) → bool
deleteFront() → bool
deleteLast() → bool
getFront() → int
getRear() → int
isEmpty() → bool
isFull() → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyCircularDeque(3)
insertLast(1) → true
insertLast(2) → true
insertFront(3) → true
insertFront(4) → false
getRear() → 2
isFull() → true
deleteLast() → true
insertFront(4) → true
getFront() → 4
```

### Giải thích ví dụ

Sau ba lần thêm đầu tiên, deque là `[3, 1, 2]` và đã đầy, nên `insertFront(4)` trả về `false`, còn `getRear()` cho `2`. `deleteLast()` bỏ số 2 đi, nhờ vậy lần `insertFront(4)` sau thành công, deque thành `[4, 3, 1]` và `getFront()` cho `4`.

### Giới hạn

- `1 ≤ k ≤ 1000`
- `0 ≤ value ≤ 1000`
- Có tối đa `2000` lệnh gọi `insertFront`, `insertLast`, `deleteFront`, `deleteLast`, `getFront`, `getRear`, `isEmpty`, `isFull`

### Cách nghĩ

- **Ngây thơ:** dùng mảng thường, thêm vào đầu bằng cách dịch mọi phần tử sang phải. Mỗi lần `insertFront` mất O(k).
- **Liên hệ bài đã biết:** [622. Design Circular Queue](#p0622) đã cho ta bộ đệm vòng với `head` và `count`, trong đó thêm cuối và xóa đầu đều O(1). Deque chỉ cần thêm hai thao tác đối xứng: **thêm ở đầu** và **xóa ở cuối**.
- **Câu hỏi mở khóa:** *nếu xóa đầu là cho `head` tiến một bước, thì thêm đầu là gì?* Chính là cho `head` **lùi** một bước, cũng quay vòng: `head = (head - 1 + k) % k`, rồi ghi giá trị vào ô mới đó.
- Còn **xóa cuối** thì đơn giản hơn nữa: cuối hàng luôn được tính từ `head + count - 1`, nên chỉ cần giảm `count`, không phải đụng tới chỉ số nào.
- Một lựa chọn khác là danh sách liên kết đôi, cũng O(1) mỗi thao tác, nhưng mảng vòng gọn hơn, không cấp phát nút và thân thiện với bộ nhớ đệm CPU.

### Kiến thức cần có trước

- Bộ đệm vòng của [622. Design Circular Queue](#p0622).
- Phép `%` với số âm: trong JS và C#, `-1 % 3` bằng `-1`, nên phải cộng thêm `k` trước khi lấy dư. Python thì `-1 % 3` bằng `2`.
- Khái niệm deque (ví dụ `collections.deque` trong Python).

### Ý tưởng và sơ đồ

Với `k = 3`: thêm cuối 1, thêm cuối 2, thêm đầu 3. Lần thêm đầu làm `head` lùi từ 0 về 2 (quay vòng):

```mermaid
flowchart TD
    A["Khởi tạo: buf = [_, _, _]<br/>head = 0, count = 0"] --> B["insertLast 1, insertLast 2<br/>buf = [1, 2, _], head = 0, count = 2"]
    B --> C["insertFront 3: head = (0 - 1 + 3) % 3 = 2<br/>buf = [1, 2, 3], count = 3"]
    C --> D["deque logic: [3, 1, 2]<br/>getFront = buf[2] = 3, getRear = buf[1] = 2"]
    D --> E["deleteLast: count = 2<br/>deque logic: [3, 1]"]
    E --> F(["insertFront 4: head = 1, buf = [1, 4, 3]<br/>deque logic: [4, 3, 1]"])
```

Bốn thao tác sửa đổi, mỗi cái đúng một dòng thay đổi trạng thái:

```mermaid
flowchart LR
    S["Trạng thái: head, count"] --> IF["insertFront<br/>head = (head - 1 + k) % k<br/>buf[head] = v, count++"]
    S --> IL["insertLast<br/>buf[(head + count) % k] = v<br/>count++"]
    S --> DF["deleteFront<br/>head = (head + 1) % k<br/>count--"]
    S --> DL["deleteLast<br/>count--"]
```

Trước mỗi thao tác thêm phải kiểm tra `count == k` (đầy), trước mỗi thao tác xóa kiểm tra `count == 0` (rỗng).

### Các bước giải

1. Khởi tạo mảng `buf` dài `k`, `head = 0`, `count = 0`.
2. `insertFront(v)`: nếu đầy trả `false`; `head = (head - 1 + k) % k`; `buf[head] = v`; `count++`.
3. `insertLast(v)`: nếu đầy trả `false`; ghi `v` vào `(head + count) % k`; `count++`.
4. `deleteFront()`: nếu rỗng trả `false`; `head = (head + 1) % k`; `count--`.
5. `deleteLast()`: nếu rỗng trả `false`; `count--`.
6. `getFront()` là `buf[head]`, `getRear()` là `buf[(head + count - 1) % k]`, trả `-1` khi rỗng; `isEmpty`, `isFull` so `count` với 0 và `k`.

### Độ phức tạp

- **Thời gian:** O(1) mỗi thao tác.
- **Bộ nhớ:** O(k) cho mảng.

### Sau bài này bạn nên biết

- Deque trên mảng vòng chỉ là hàng đợi vòng cộng thêm hai thao tác **đối xứng**: lùi `head` khi thêm đầu, giảm `count` khi xóa cuối.
- Cẩn thận với **số âm và `%`**: luôn viết `(i - 1 + k) % k` để code chạy đúng trong mọi ngôn ngữ.
- Deque là công cụ nền cho nhiều kỹ thuật: hàng đợi đơn điệu (monotonic queue), BFS 0-1, cửa sổ trượt.
- Khi cần cả "thêm/xóa ở giữa", mảng vòng không còn đủ; hãy nghĩ đến hai deque hoặc danh sách liên kết.

### Bài nâng cao gợi ý

- [622. Design Circular Queue](#p0622): phiên bản một đầu, nên làm trước.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): hàng đợi đơn điệu trên deque, ứng dụng kinh điển nhất.
- [1670. Design Front Middle Back Queue](#p1670): thêm thao tác ở giữa, giải bằng hai deque cân bằng.
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862): deque đơn điệu trên tổng tiền tố, bài khó.

### Bài liên quan (cùng tag)

- [622. Design Circular Queue](#p0622) (Array, Design, Linked List, Queue)
- [1670. Design Front Middle Back Queue](#p1670) (Array, Design, Linked List, Queue)
- [705. Design HashSet](#p0705) (Array, Design, Linked List)
- [706. Design HashMap](#p0706) (Array, Design, Linked List)
- [1472. Design Browser History](#p1472) (Array, Design, Linked List)
- [3508. Implement Router](08-tim-kiem-nhi-phan.md#p3508) (Array, Design, Queue)

---

## <a id="p0703"></a>703. Kth Largest Element in a Stream

**Độ khó:** Dễ · **Tag:** Tree, Design, Binary Search Tree, Heap (Priority Queue), Binary Tree, Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-largest-element-in-a-stream/) · [Lời giải 4 ngôn ngữ](../../easy/0703-kth-largest-element-in-a-stream/) · **[▶ Xem hoạt hình](../../easy/0703-kth-largest-element-in-a-stream/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp nhận vào số `k` cố định và một danh sách số ban đầu. Sau đó các số mới đến lần lượt; sau mỗi lần thêm, lớp phải trả về số lớn thứ `k` trong tất cả các số đã thấy.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
KthLargest(k: int, nums: int[])
add(val: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
KthLargest(3, [4, 5, 8, 2])
add(3) → 4
add(5) → 5
add(10) → 5
add(9) → 8
add(4) → 8
```

### Giải thích ví dụ

Với `k = 3`, sau `add(3)` các số là 8, 5, 4, 3, 2 nên số lớn thứ ba là `4`. Sau `add(5)` ba số lớn nhất là 8, 5, 5, cho `5`; hai số 5 bằng nhau vẫn được đếm riêng. Sau `add(10)` là 10, 8, 5, vẫn cho `5`, và sau `add(9)` là 10, 9, 8 nên cho `8`.

### Giới hạn

- `0 ≤ nums.length ≤ 10⁴`
- `1 ≤ k ≤ nums.length + 1`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- `-10⁴ ≤ val ≤ 10⁴`
- Có tối đa `10⁴` lệnh gọi `add`

### Cách nghĩ

- **Ngây thơ:** giữ mọi số trong một mảng, mỗi lần thêm thì sắp xếp lại và lấy phần tử thứ `k` từ cuối: O(n log n) cho mỗi lần thêm. Giữ mảng luôn sắp xếp và chèn đúng chỗ thì còn O(n) mỗi lần, vẫn chậm khi luồng dữ liệu dài.
- **Câu hỏi then chốt:** những số nào **có thể** là đáp án, bây giờ hoặc sau này? Một số đã rơi ra ngoài nhóm `k` số lớn nhất thì không bao giờ quay lại được: số mới đến chỉ có thể đẩy ngưỡng **lên**, không bao giờ kéo xuống. Vậy chỉ cần giữ đúng `k` số lớn nhất.
- Trong nhóm `k` số đó, đáp án là số **nhỏ nhất** của nhóm. Ta cần lấy nhanh phần tử nhỏ nhất và thay nó khi có số lớn hơn đến: đó đúng là việc của **min-heap** kích thước `k`.
- Nghe ngược đời: tìm số **lớn** thứ k lại dùng heap **nhỏ** nhất. Lý do: heap đóng vai "người gác cổng", đỉnh heap là ngưỡng vào cửa của nhóm top k.

### Kiến thức cần có trước

- Heap nhị phân (hàng đợi ưu tiên): đẩy vào, lấy đỉnh, thay đỉnh đều O(log k). Python có `heapq`, C# có `PriorityQueue`, JS/TS phải tự viết một heap nhỏ.
- Bài thiết kế lớp (design): hàm khởi tạo và phương thức, như [155. Min Stack](#p0155).

### Ý tưởng và sơ đồ

Với `k = 3`, số ban đầu `[4, 5, 8, 2]`, heap giữ 3 số lớn nhất `{4, 5, 8}`, đỉnh là 4. Lần lượt thêm 3, 5, 10, 9, 4:

```mermaid
flowchart LR
    H0["heap {4,5,8}<br/>đỉnh 4"] -- "thêm 3: 3 ≤ 4, bỏ qua" --> H1["{4,5,8}<br/>trả về 4"]
    H1 -- "thêm 5: thay 4" --> H2["{5,5,8}<br/>trả về 5"]
    H2 -- "thêm 10: thay 5" --> H3["{5,8,10}<br/>trả về 5"]
    H3 -- "thêm 9: thay 5" --> H4["{8,9,10}<br/>trả về 8"]
    H4 -- "thêm 4: bỏ qua" --> H5["{8,9,10}<br/>trả về 8"]
```

Quyết định ở mỗi lần thêm:

```mermaid
flowchart TD
    A["add(val)"] --> Q1{"heap có ít hơn k phần tử?"}
    Q1 -- "Có" --> P["đẩy val vào heap"] --> R(["trả về đỉnh heap"])
    Q1 -- "Không" --> Q2{"val > đỉnh heap?"}
    Q2 -- "Có" --> REP["thay đỉnh bằng val<br/>rồi vun lại heap"] --> R
    Q2 -- "Không" --> R
```

Nhánh "ít hơn k phần tử" cần thiết vì danh sách ban đầu có thể có ít hơn `k` số (thậm chí rỗng).

### Các bước giải

1. Hàm khởi tạo: lưu `k`, tạo min-heap rỗng, gọi `add` cho từng số ban đầu.
2. `add(val)`: nếu heap chưa đủ `k` phần tử, đẩy `val` vào.
3. Nếu đã đủ và `val` lớn hơn đỉnh, thay đỉnh bằng `val` (một thao tác vun xuống, rẻ hơn lấy ra rồi đẩy vào).
4. Trả về đỉnh heap.

### Độ phức tạp

- **Thời gian:** O(log k) cho mỗi lần `add`; khởi tạo O(n log k).
- **Bộ nhớ:** O(k), heap không bao giờ giữ quá `k` số.

### Sau bài này bạn nên biết

- Mẫu **"top k bằng heap kích thước k"**: lớn thứ k thì dùng min-heap, nhỏ thứ k thì dùng max-heap. Bộ nhớ chỉ O(k) dù luồng dữ liệu dài vô hạn.
- Với **luồng dữ liệu** (data stream), hãy hỏi "phần nào của quá khứ còn ảnh hưởng tới đáp án tương lai?" và chỉ giữ phần đó.
- Thao tác "thay đỉnh" (`heapreplace`, `EnqueueDequeue`) tiết kiệm một lần vun so với lấy ra rồi đẩy vào.
- Phần tử trùng nhau vẫn được đếm riêng: ba số 5 chiếm ba chỗ trong top k.

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): cùng câu hỏi nhưng trên mảng cố định; có thêm lời giải quickselect O(n) trung bình.
- [295. Find Median from Data Stream](#p0295): dùng **hai** heap để giữ trung vị của một luồng.
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): heap kích thước k trên tần suất thay vì giá trị.
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): top k theo khoảng cách, cùng mẫu heap giới hạn kích thước.

### Bài liên quan (cùng tag)

- [173. Binary Search Tree Iterator](#p0173) (Binary Search Tree, Binary Tree, Design, Tree)
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Binary Search Tree, Binary Tree, Design, Tree)
- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095) (Binary Search Tree, Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Tree)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Binary Search Tree, Binary Tree, Tree)

---

## <a id="p0705"></a>705. Design HashSet

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Linked List, Design, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/design-hashset/) · [Lời giải 4 ngôn ngữ](../../easy/0705-design-hashset/) · **[▶ Xem hoạt hình](../../easy/0705-design-hashset/animation.html)**

### Bài toán hỏi gì

Tự cài đặt một tập hợp (set) các số nguyên không âm với ba thao tác: thêm, xóa và kiểm tra có hay không, mà không được dùng bảng băm có sẵn của ngôn ngữ.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyHashSet()
add(key: int)
remove(key: int)
contains(key: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyHashSet()
add(1)
add(2)
contains(1) → true
contains(3) → false
add(2)
contains(2) → true
remove(2)
contains(2) → false
```

### Giải thích ví dụ

Sau khi thêm 1 và 2, `contains(1)` cho `true` còn `contains(3)` cho `false`. Thêm số 2 lần nữa không tạo ra bản sao nào, nên chỉ cần `remove(2)` một lần là `contains(2)` chuyển thành `false`.

### Giới hạn

- `0 ≤ key ≤ 10⁶`
- Có tối đa `10⁴` lệnh gọi `add`, `remove` và `contains`

### Cách nghĩ

- **Ngây thơ 1:** giữ mọi khóa trong một danh sách và tìm tuần tự: mỗi thao tác O(n).
- **Ngây thơ 2:** khóa nằm trong khoảng 0..10⁶, vậy dùng một mảng boolean 10⁶ + 1 ô: mỗi thao tác O(1). Đúng và nhanh, nhưng tốn bộ nhớ cố định cho cả miền giá trị dù chỉ lưu vài khóa, và không dùng được khi miền khóa lớn (ví dụ số 64 bit).
- **Câu hỏi then chốt:** làm sao có tốc độ gần như mảng mà bộ nhớ chỉ tỉ lệ với số khóa thật sự lưu? Câu trả lời là **bảng băm**: một mảng **nhỏ** gồm B "thùng" (bucket), và một **hàm băm** ánh xạ khóa vào chỉ số thùng, ở đây `key % B`.
- Hai khóa khác nhau có thể rơi vào cùng thùng (**va chạm**). Cách xử lý đơn giản nhất là **chuỗi riêng** (separate chaining): mỗi thùng là một danh sách nhỏ các khóa.
- Chọn B là **số nguyên tố** (1009) để các khóa có quy luật (ví dụ toàn số chẵn, hay bội của 10) vẫn rải đều các thùng. Với khoảng 10⁴ thao tác, mỗi thùng chỉ có vài khóa.

### Kiến thức cần có trước

- Mảng và phép chia lấy dư.
- Danh sách (list) hoặc danh sách liên kết để làm chuỗi trong mỗi thùng.
- Biết bảng băm dùng để làm gì, như trong [1. Two Sum](01-mang-va-bang-bam.md#p0001).

### Ý tưởng và sơ đồ

Mỗi khóa đi qua hàm băm để chọn thùng, rồi thao tác chỉ diễn ra trong thùng đó:

```mermaid
flowchart LR
    K1["key = 3"] -- "3 % 1009 = 3" --> B3["thùng 3: [3, 1012]"]
    K2["key = 1012"] -- "1012 % 1009 = 3" --> B3
    K3["key = 1009"] -- "1009 % 1009 = 0" --> B0["thùng 0: [1009]"]
    K4["key = 7"] -- "7 % 1009 = 7" --> B7["thùng 7: [7]"]
```

Khóa 3 và 1012 **va chạm** ở thùng 3 nên cùng nằm trong một danh sách. `contains(1012)` chỉ phải quét thùng 3, không đụng tới hàng nghìn thùng khác.

```mermaid
flowchart TD
    OP["add / remove / contains(key)"] --> H["b = buckets[key % 1009]"]
    H --> Q{"key có trong b?"}
    Q -- "add, chưa có" --> A["thêm key vào b"]
    Q -- "remove, có" --> R["xóa key khỏi b"]
    Q -- "contains" --> C(["trả về có / không"])
```

### Các bước giải

1. Tạo 1009 thùng rỗng.
2. `add(key)`: lấy thùng `key % 1009`; nếu chưa có `key` thì thêm vào (set không chứa trùng).
3. `remove(key)`: nếu `key` có trong thùng thì xóa.
4. `contains(key)`: kiểm tra `key` có trong thùng.

### Độ phức tạp

- **Thời gian:** trung bình O(1) mỗi thao tác (quét một thùng dài khoảng n / 1009); xấu nhất O(n) nếu mọi khóa cùng rơi vào một thùng.
- **Bộ nhớ:** O(B + n), B thùng cộng n khóa đã lưu.

### Sau bài này bạn nên biết

- Bảng băm = **mảng thùng + hàm băm + cách xử lý va chạm**. Hiệu năng O(1) chỉ là trung bình, phụ thuộc vào việc khóa rải đều.
- **Hệ số tải** (số khóa / số thùng) quyết định độ dài chuỗi. Thư viện thật sẽ **tăng gấp đôi số thùng và băm lại** khi hệ số tải vượt ngưỡng (khoảng 0.75).
- Chuỗi riêng là một cách; cách khác là **địa chỉ mở** (open addressing): khi va chạm thì dò sang ô kế tiếp.
- Khi xóa khỏi danh sách mà thứ tự không quan trọng, có thể đổi chỗ với phần tử cuối rồi bỏ phần tử cuối để xóa O(1).

### Bài nâng cao gợi ý

- [706. Design HashMap](#p0706): cùng cấu trúc, mỗi phần tử trong thùng mang thêm một giá trị.
- [146. LRU Cache](#p0146): kết hợp bảng băm với danh sách liên kết đôi để có cache O(1).
- [380. Insert Delete GetRandom O(1)](#p0380): kết hợp bảng băm với mảng để lấy ngẫu nhiên O(1).

### Bài liên quan (cùng tag)

- [706. Design HashMap](#p0706) (Array, Design, Hash Function, Hash Table, Linked List)
- [146. LRU Cache](#p0146) (Design, Hash Table, Linked List)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Function, Hash Table)
- [355. Design Twitter](#p0355) (Design, Hash Table, Linked List)
- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Hash Table)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Hash Table)

---

## <a id="p0706"></a>706. Design HashMap

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Linked List, Design, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/design-hashmap/) · [Lời giải 4 ngôn ngữ](../../easy/0706-design-hashmap/) · **[▶ Xem hoạt hình](../../easy/0706-design-hashmap/animation.html)**

### Bài toán hỏi gì

Tự cài đặt một bảng ánh xạ (map) từ khóa nguyên không âm sang giá trị nguyên, với ba thao tác: đặt giá trị cho khóa (thêm mới hoặc ghi đè), lấy giá trị (trả về `-1` nếu không có) và xóa khóa. Không được dùng bảng băm có sẵn.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyHashMap()
put(key: int, value: int)
get(key: int) → int
remove(key: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyHashMap()
put(1, 1)
put(2, 2)
get(1) → 1
get(3) → -1
put(2, 1)
get(2) → 1
remove(2)
get(2) → -1
```

### Giải thích ví dụ

`get(3)` trả về `-1` vì khóa 3 chưa từng được đặt. `put(2, 1)` ghi đè giá trị cũ của khóa 2 nên `get(2)` cho `1` chứ không phải 2. Sau `remove(2)`, khóa này không còn nữa và `get(2)` cho `-1`.

### Giới hạn

- `0 ≤ key, value ≤ 10⁶`
- Có tối đa `10⁴` lệnh gọi `put`, `get` và `remove`

### Cách nghĩ

- Đây là "anh em" của [705. Design HashSet](#p0705). Một set chỉ cần nhớ khóa; một map phải nhớ **cặp (khóa, giá trị)**. Mọi thứ khác giữ nguyên: mảng thùng, hàm băm `key % 1009`, chuỗi riêng khi va chạm.
- **Ngây thơ:** mảng 10⁶ + 1 ô, giá trị mặc định `-1`. Nhanh nhưng tốn bộ nhớ cho toàn miền khóa, và lẫn lộn giữa "chưa có khóa" với "giá trị là -1" nếu đề cho phép giá trị âm.
- **Điểm mới so với set:** `put` phải **tìm trước khi thêm**. Nếu khóa đã có, ghi đè giá trị; nếu không, ta sẽ có hai cặp cùng khóa trong một thùng và `get` có thể trả về giá trị cũ.
- Vì thế mỗi phần tử trong thùng nên là một đối tượng **sửa được tại chỗ** (danh sách `[key, value]`, mảng `int[2]`), để ghi đè không phải xóa rồi thêm.

### Kiến thức cần có trước

- Cấu trúc bảng băm với chuỗi riêng ([705. Design HashSet](#p0705)).
- Cách dùng map có sẵn của ngôn ngữ, để biết hành vi cần mô phỏng ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).

### Ý tưởng và sơ đồ

Trạng thái sau `put(1, 1)`, `put(1010, 5)`, `put(2, 2)`: khóa 1 và 1010 va chạm ở thùng 1.

```mermaid
flowchart LR
    T0["thùng 0: rỗng"]
    T1["thùng 1: [1 → 1], [1010 → 5]"]
    T2["thùng 2: [2 → 2]"]
    G["get(1010)"] -- "1010 % 1009 = 1" --> T1
    T1 -- "quét, gặp khóa 1010" --> V(["trả về 5"])
```

Luồng của `put`, chỗ khác biệt chính so với set:

```mermaid
flowchart TD
    P["put(key, value)"] --> B["b = buckets[key % 1009]"] --> Q{"có cặp nào trong b<br/>với khóa == key?"}
    Q -- "Có" --> U["ghi đè: cặp.value = value"]
    Q -- "Không" --> A["thêm cặp [key, value] vào b"]
```

### Các bước giải

1. Tạo 1009 thùng rỗng; mỗi thùng chứa các cặp `[key, value]`.
2. `put(key, value)`: quét thùng của `key`; có thì ghi đè, không thì thêm cặp mới.
3. `get(key)`: quét thùng, trả về giá trị nếu thấy, ngược lại `-1`.
4. `remove(key)`: tìm cặp có khóa `key`, đổi chỗ với cặp cuối thùng rồi bỏ cặp cuối.

### Độ phức tạp

- **Thời gian:** trung bình O(1) mỗi thao tác; xấu nhất O(n) khi mọi khóa dồn về một thùng.
- **Bộ nhớ:** O(B + n), B thùng và n cặp đã lưu.

### Sau bài này bạn nên biết

- Map = set + giá trị đi kèm. Khi tự cài đặt, luôn xử lý trường hợp **khóa đã tồn tại** trong `put`.
- Giá trị đặc biệt như `-1` cho "không tìm thấy" chỉ an toàn khi đề đảm bảo giá trị thật không bao giờ là `-1`; trong code thực tế nên trả về kiểu "có hoặc không" (Optional, `TryGetValue`).
- Thư viện chuẩn còn làm thêm: **băm lại** khi hệ số tải cao, và (như Java 8) đổi chuỗi dài thành cây cân bằng để chặn trường hợp xấu.

### Bài nâng cao gợi ý

- [705. Design HashSet](#p0705): phiên bản chỉ có khóa của cùng cấu trúc.
- [146. LRU Cache](#p0146): map + danh sách liên kết đôi để biết khóa nào ít dùng gần đây nhất.
- [380. Insert Delete GetRandom O(1)](#p0380): map từ giá trị sang chỉ số mảng, để xóa và lấy ngẫu nhiên O(1).
- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981): mỗi khóa giữ nhiều giá trị theo thời gian, tra cứu bằng tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [705. Design HashSet](#p0705) (Array, Design, Hash Function, Hash Table, Linked List)
- [146. LRU Cache](#p0146) (Design, Hash Table, Linked List)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Function, Hash Table)
- [355. Design Twitter](#p0355) (Design, Hash Table, Linked List)
- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Hash Table)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Hash Table)

---

## <a id="p0855"></a>855. Exam Room

**Độ khó:** Trung bình · **Tag:** Design, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/exam-room/) · [Lời giải 4 ngôn ngữ](../../medium/0855-exam-room/) · **[▶ Xem hoạt hình](../../medium/0855-exam-room/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp quản lý một dãy `n` ghế thi (n có thể tới 10⁹). `seat()` xếp một thí sinh mới vào ghế trống **xa người gần nhất nhất** (hòa thì chọn số ghế nhỏ nhất, phòng trống thì chọn ghế 0) và trả về số ghế; `leave(p)` cho thí sinh ở ghế `p` rời phòng.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
ExamRoom(n: int)
seat() → int
leave(p: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
ExamRoom(10)
seat() → 0
seat() → 9
seat() → 4
seat() → 2
leave(4)
seat() → 5
```

### Giải thích ví dụ

Người đầu ngồi ghế 0, người thứ hai ngồi ghế 9 cho xa nhất. Tiếp theo ghế 4 và ghế 5 đều cách người gần nhất 4 ghế, chọn số nhỏ hơn là 4; người sau đó ngồi ghế 2. Sau `leave(4)`, các ghế có người là 0, 2, 9; ghế 5 và 6 đều cách người gần nhất 3 ghế nên `seat()` trả về 5.

### Giới hạn

- `1 ≤ n ≤ 10⁹`
- Đảm bảo có thí sinh đang ngồi ở ghế `p`
- Có tối đa `10⁴` lệnh gọi `seat` và `leave`

### Cách nghĩ

- **Ngây thơ:** lưu mảng `n` ghế rồi quét mọi ghế trống mỗi lần `seat`: n tới 10⁹, không thể.
- **Quan sát then chốt:** chỉ có **các ghế đã có người** là quan trọng. Ghế tốt nhất luôn thuộc một trong ba loại ứng viên (giống hệt [849. Maximize Distance to Closest Person](01-mang-va-bang-bam.md#p0849)):
  - ghế 0, cách người đầu tiên `taken[0]`;
  - điểm giữa của mỗi khoảng trống giữa hai người `a < b`: ghế `a + (b - a) / 2`, khoảng cách `(b - a) / 2`;
  - ghế `n - 1`, cách người cuối `n - 1 - taken[-1]`.
- **Lưu gì?** Một **danh sách đã sắp xếp** các ghế có người, với k phần tử (k ≤ số lần gọi, tối đa 10⁴). Không phụ thuộc n.
- **Quy tắc hòa:** xét ứng viên **từ trái sang phải** và chỉ thay khi khoảng cách **lớn hơn ngặt**; làm tròn xuống khi chia đôi tự động chọn điểm giữa bên trái. Như vậy luôn ra ghế nhỏ nhất.
- **Đánh đổi:** mỗi thao tác O(k) là đủ với giới hạn đề. Muốn O(log k) thì dùng đống ưu tiên các khoảng trống (ưu tiên khoảng cách lớn, rồi vị trí nhỏ) kèm xóa lười và bản đồ đầu mút; code dài và dễ sai hơn nhiều. Biết đủ là đủ: chọn lời giải đơn giản nhất đạt giới hạn.

### Kiến thức cần có trước

- Duy trì danh sách đã sắp xếp: chèn đúng chỗ, xóa bằng chặt nhị phân, như trong [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Bài tĩnh [849. Maximize Distance to Closest Person](01-mang-va-bang-bam.md#p0849): ba loại ứng viên và hai đầu biên.
- Thiết kế lớp với trạng thái nội bộ.

### Ý tưởng và sơ đồ

Lần theo `n = 10`: `seat, seat, seat, seat, leave(4), seat`.

```mermaid
flowchart TD
    A["taken = []<br/>seat → 0"] --> B["taken = [0]<br/>ghế 0: cách 0; ghế 9: cách 9<br/>seat → 9"]
    B --> C["taken = [0, 9]<br/>giữa 0..9: ghế 4, cách 4<br/>seat → 4"]
    C --> D["taken = [0, 4, 9]<br/>giữa 0..4: ghế 2 cách 2<br/>giữa 4..9: ghế 6 cách 2 (hòa, giữ 2)<br/>seat → 2"]
    D --> E["leave(4)<br/>taken = [0, 2, 9]"]
    E --> F["giữa 2..9: ghế 5, cách 3<br/>seat → 5"]
```

Cách chọn ghế trong `seat()`:

```mermaid
flowchart TD
    S["seat()"] --> Q0{"taken rỗng?"}
    Q0 -- "Có" --> Z(["Chọn 0"])
    Q0 -- "Không" --> F["best = taken[0], ghế = 0"]
    F --> G["Với mỗi cặp kề (a, b):<br/>d = (b - a) / 2"]
    G --> Q1{"d > best?"}
    Q1 -- "Có" --> U["best = d, ghế = a + d"] --> G
    Q1 -- "Không" --> G
    G --> L{"n - 1 - taken[-1] > best?"}
    L -- "Có" --> LAST["ghế = n - 1"]
    L -- "Không" --> KEEP["giữ ghế đã chọn"]
    LAST --> INS(["Chèn vào taken, trả về"])
    KEEP --> INS
```

### Các bước giải

1. Lưu `n` và danh sách `taken` đã sắp xếp.
2. `seat()`: nếu `taken` rỗng chọn 0; ngược lại bắt đầu với ghế 0 (khoảng cách `taken[0]`), thử điểm giữa từng khoảng, rồi thử ghế `n - 1`, chỉ thay khi lớn hơn ngặt. Chèn ghế đã chọn vào đúng vị trí và trả về.
3. `leave(p)`: chặt nhị phân tìm `p` trong `taken` và xóa.

### Độ phức tạp

- **Thời gian:** O(k) mỗi lần `seat` (quét các khoảng, chèn vào danh sách) và O(k) mỗi lần `leave` (xóa khỏi danh sách), k là số người đang ngồi.
- **Bộ nhớ:** O(k).

### Sau bài này bạn nên biết

- Bài thiết kế thường là **phiên bản động** của một bài tĩnh: tìm lời giải tĩnh trước, rồi hỏi "cần lưu gì để trả lời lại nhanh?".
- Khi miền giá trị khổng lồ (10⁹), chỉ lưu **các điểm đặc biệt** (ghế có người), không lưu cả miền.
- Bẫy: hai đầu biên dùng công thức khác với khoảng giữa; quy tắc hòa phải kiểm tra kỹ (so sánh ngặt, duyệt trái sang phải, chia làm tròn xuống).
- Nâng cấp O(log k): đống ưu tiên các khoảng + xóa lười, hoặc cây cân bằng (`SortedSet`/`TreeSet`) các khoảng.

### Bài nâng cao gợi ý

- [849. Maximize Distance to Closest Person](01-mang-va-bang-bam.md#p0849): bản tĩnh, một lần chọn ghế.
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352): duy trì tập khoảng khi dữ liệu đến dần.
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729): danh sách khoảng đã sắp xếp, chặt nhị phân tìm láng giềng.
- [295. Find Median from Data Stream](#p0295): một bài thiết kế khác dùng đống để trả lời nhanh khi dữ liệu thay đổi.

### Bài liên quan (cùng tag)

- [1825. Finding MK Average](#p1825) (Design, Heap (Priority Queue), Ordered Set)
- [1912. Design Movie Rental System](#p1912) (Design, Heap (Priority Queue), Ordered Set)
- [2034. Stock Price Fluctuation](#p2034) (Design, Heap (Priority Queue), Ordered Set)
- [2102. Sequentially Ordinal Rank Tracker](17-sap-xep-heap-chia-de-tri.md#p2102) (Design, Heap (Priority Queue), Ordered Set)
- [2336. Smallest Number in Infinite Set](#p2336) (Design, Heap (Priority Queue), Ordered Set)
- [2349. Design a Number Container System](#p2349) (Design, Heap (Priority Queue), Ordered Set)

---

## <a id="p0895"></a>895. Maximum Frequency Stack

**Độ khó:** Khó · **Tag:** Hash Table, Stack, Design, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-frequency-stack/) · [Lời giải 4 ngôn ngữ](../../hard/0895-maximum-frequency-stack/) · **[▶ Xem hoạt hình](../../hard/0895-maximum-frequency-stack/animation.html)**

### Bài toán hỏi gì

Thiết kế một cấu trúc giống ngăn xếp với hai thao tác: `push` thêm một giá trị, `pop` lấy ra giá trị **đang xuất hiện nhiều lần nhất**; nếu nhiều giá trị cùng tần suất cao nhất, lấy giá trị được thêm vào **gần đây nhất** trong số đó.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
FreqStack()
push(val: int)
pop() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
FreqStack()
push(5)
push(7)
push(5)
push(7)
push(4)
push(5)
pop() → 5
pop() → 7
pop() → 5
pop() → 4
```

### Giải thích ví dụ

Sau 6 lần `push`, số 5 có mặt 3 lần, số 7 có 2 lần, số 4 có 1 lần, nên `pop()` đầu tiên lấy 5. Lúc này 5 và 7 cùng có 2 lần, số 7 được thêm gần đây hơn nên lấy 7, rồi mới lấy 5. Còn lại mỗi số một lần, số 4 mới nhất nên được lấy tiếp.

### Giới hạn

- `0 ≤ val ≤ 10⁹`
- Có tối đa `2·10⁴` lệnh gọi `push` và `pop`
- Đảm bảo ngăn xếp có ít nhất một phần tử trước khi gọi `pop`

### Cách nghĩ

- **Ngây thơ:** lưu cả dãy, mỗi lần `pop` đếm tần suất và quét tìm. O(n) mỗi thao tác.
- **Cải tiến kiểu "hàng đợi ưu tiên":** đưa vào heap bộ `(tần suất, thời điểm, giá trị)` mỗi lần `push`; `pop` lấy đỉnh heap. Đúng và cho O(log n), nhưng còn có cách gọn hơn.
- **Quan sát then chốt: tách theo "tầng".** Bản sao thứ nhất của giá trị `5` nằm ở tầng 1, bản sao thứ hai ở tầng 2, ... Mỗi tầng là một **ngăn xếp thường**.
  - Các giá trị có tần suất cao nhất chính là những giá trị có mặt ở **tầng cao nhất** đang không rỗng.
  - Trong tầng đó, phần tử trên đỉnh là phần tử được đẩy **muộn nhất**, đúng luật phá hòa.
- Khi `pop` một giá trị ở tầng `f`, tần suất của nó giảm còn `f - 1`, và bản sao ở tầng `f - 1` **đã nằm sẵn đúng chỗ** (theo đúng thứ tự thời gian nó được đẩy). Không cần sắp xếp lại gì cả.
- Tầng cao nhất chỉ tăng 1 khi `push` và giảm 1 khi một tầng rỗng, nên duy trì `maxFreq` là O(1).

### Kiến thức cần có trước

- Ngăn xếp và bảng băm.
- Bài thiết kế cấu trúc dữ liệu O(1): [146. LRU Cache](#p0146), [155. Min Stack](#p0155).

### Ý tưởng và sơ đồ

Đẩy lần lượt `5, 7, 5, 7, 4, 5`:

```mermaid
flowchart TD
    T3["Tầng 3: [5]"] --- T2["Tầng 2: [5, 7]"] --- T1["Tầng 1: [5, 7, 4]"]
```

Bốn lần `pop`:

```mermaid
flowchart LR
    P1["pop: tầng 3 → 5<br/>tầng 3 rỗng, max = 2"] --> P2["pop: tầng 2 → 7"]
    P2 --> P3["pop: tầng 2 → 5<br/>tầng 2 rỗng, max = 1"]
    P3 --> P4["pop: tầng 1 → 4"]
```

Kết quả `5, 7, 5, 4`: lần thứ hai `5` và `7` cùng tần suất 2 nhưng `7` được đẩy muộn hơn nên ra trước.

```mermaid
stateDiagram-v2
    [*] --> Push
    Push: push(v) → freq[v]++ → đẩy v vào tầng freq[v]
    Pop: pop() → lấy đỉnh tầng maxFreq → freq[v]-- → tầng rỗng thì maxFreq--
    Push --> Pop
    Pop --> Push
```

### Các bước giải

1. Lưu `freq` (giá trị → số bản sao đang có), `group[f]` (ngăn xếp của tầng `f`), và `maxFreq`.
2. `push(v)`: tăng `freq[v]` thành `f`; nếu `f > maxFreq` thì cập nhật `maxFreq`; đẩy `v` vào `group[f]`.
3. `pop()`: lấy `v` từ đỉnh `group[maxFreq]`; giảm `freq[v]`; nếu tầng đó rỗng thì giảm `maxFreq`; trả về `v`.

### Độ phức tạp

- **Thời gian:** O(1) cho mỗi thao tác.
- **Bộ nhớ:** O(n): mỗi bản sao đã đẩy nằm trên đúng một tầng.

### Sau bài này bạn nên biết

- Khi cần "lớn nhất theo khóa A, phá hòa theo thời gian", hãy thử **gom nhóm theo khóa A**, mỗi nhóm là một ngăn xếp (thời gian tự sắp thứ tự).
- Khóa nhảy từng đơn vị (+1, −1) thì không cần heap; chỉ cần một con trỏ tới nhóm cao nhất.
- Không xóa giá trị khỏi các tầng thấp khi đẩy lên tầng cao: chính các bản sao đó giữ lịch sử cho những lần `pop` sau.

### Bài nâng cao gợi ý

- [460. LFU Cache](#p0460): cũng gom theo tần suất, kèm thứ tự sử dụng gần nhất trong mỗi nhóm.
- [146. LRU Cache](#p0146): thiết kế O(1) với bảng băm và danh sách liên kết đôi.
- [155. Min Stack](#p0155): ngăn xếp có thêm truy vấn min, bài khởi động của dạng "ngăn xếp tăng cường".

### Bài liên quan (cùng tag)

- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Design, Hash Table, Ordered Set)
- [1172. Dinner Plate Stacks](#p1172) (Design, Hash Table, Stack)
- [1348. Tweet Counts Per Frequency](#p1348) (Design, Hash Table, Ordered Set)
- [1912. Design Movie Rental System](#p1912) (Design, Hash Table, Ordered Set)
- [2034. Stock Price Fluctuation](#p2034) (Design, Hash Table, Ordered Set)
- [2336. Smallest Number in Infinite Set](#p2336) (Design, Hash Table, Ordered Set)

---

## <a id="p0900"></a>900. RLE Iterator

**Độ khó:** Trung bình · **Tag:** Array, Design, Counting, Iterator · [Đề bài trên LeetCode](https://leetcode.com/problems/rle-iterator/) · [Lời giải 4 ngôn ngữ](../../medium/0900-rle-iterator/) · **[▶ Xem hoạt hình](../../medium/0900-rle-iterator/animation.html)**

### Bài toán hỏi gì

Một dãy số được cho ở dạng nén theo **độ dài loạt (run-length)**: các cặp `(số lần, giá trị)`, nghĩa là `giá trị` lặp lại `số lần` lần. Thiết kế bộ lặp có hàm `next(n)`: bỏ qua `n` phần tử tiếp theo và trả về phần tử cuối cùng bị bỏ qua, hoặc `-1` nếu dãy hết trước.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
RLEIterator(encoding: int[])
next(n: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
RLEIterator([3, 8, 0, 9, 2, 5])
next(2) → 8
next(1) → 8
next(1) → 5
next(2) → -1
```

### Giải thích ví dụ

Dãy nén gồm ba số 8, không số 9 nào và hai số 5, tức là `8, 8, 8, 5, 5`. `next(2)` dùng hết hai số 8 đầu, `next(1)` lấy số 8 cuối, `next(1)` lấy một số 5. Lệnh `next(2)` cuối cần hai phần tử nhưng chỉ còn một nên trả về `-1`.

### Giới hạn

- `2 ≤ encoding.length ≤ 1000`
- `encoding.length` là số chẵn
- `0 ≤ encoding[i] ≤ 10⁹`
- `1 ≤ n ≤ 10⁹`
- Có tối đa `1000` lệnh gọi `next`

### Cách nghĩ

- **Ngây thơ:** giải nén ra mảng đầy đủ rồi dùng một chỉ số. Số lần có thể tới 10^9, nên giải nén là bất khả.
- **Quan sát:** ta không bao giờ cần từng phần tử riêng lẻ, chỉ cần biết **loạt hiện tại còn bao nhiêu phần tử**. Giữ một con trỏ tới cặp hiện tại và coi `số lần` của nó là "số phần tử còn lại trong loạt".
- Với `next(n)`:
  - nếu loạt hiện tại còn ít nhất `n` phần tử, phần tử thứ `n` nằm trong loạt này: trừ `n` và trả về giá trị của loạt;
  - nếu không, cả loạt bị tiêu hết: trừ số còn lại khỏi `n` và chuyển sang loạt kế.
- Loạt có số lần bằng 0 tự động bị bỏ qua bởi nhánh thứ hai.
- **Phân tích khấu hao:** con trỏ chỉ đi tới, mỗi cặp bị vượt qua tối đa một lần trong **toàn bộ** các lần gọi, nên tổng chi phí là O(số cặp + số lần gọi).

### Kiến thức cần có trước

- Mã hóa độ dài loạt (RLE).
- Thiết kế bộ lặp có trạng thái ([173. Binary Search Tree Iterator](#p0173)).
- Phân tích khấu hao với con trỏ chỉ tiến.

### Ý tưởng và sơ đồ

Mã hóa `[3, 8, 0, 9, 2, 5]` (tức dãy `8 8 8 5 5`), gọi `next(2)`, `next(1)`, `next(1)`, `next(2)`:

```mermaid
flowchart LR
    A["next(2): loạt 8 còn 3 ≥ 2<br/>còn 1, trả 8"] --> B["next(1): loạt 8 còn 1 ≥ 1<br/>còn 0, trả 8"]
    B --> C["next(1): loạt 8 còn 0 < 1, bỏ<br/>loạt 9 còn 0 < 1, bỏ<br/>loạt 5 còn 2 ≥ 1, trả 5"]
    C --> D["next(2): loạt 5 còn 1 < 2, bỏ, n = 1<br/>hết dãy, trả -1"]
```

Vòng lặp bên trong `next(n)`:

```mermaid
flowchart TD
    S["next(n)"] --> Q0{"Còn cặp?"}
    Q0 -- "Không" --> F(["Trả -1"])
    Q0 -- "Có" --> Q{"enc[i] ≥ n?"}
    Q -- "Có" --> T["enc[i] -= n"] --> R(["Trả enc[i+1]"])
    Q -- "Không" --> K["n -= enc[i]<br/>i += 2"] --> Q0
```

### Các bước giải

1. Lưu bản sao của mảng mã hóa và con trỏ `i = 0` (luôn trỏ vào một `số lần`).
2. `next(n)`: khi `i` còn trong mảng:
   - nếu `enc[i] ≥ n`: `enc[i] -= n`, trả về `enc[i+1]`;
   - ngược lại: `n -= enc[i]`, `i += 2`.
3. Ra khỏi vòng lặp thì trả về `-1`; mọi lần gọi sau cũng trả `-1`.

### Độ phức tạp

- **Thời gian:** O(m + q) tổng cộng cho `m` cặp và `q` lần gọi, tức khấu hao O(1) mỗi lần gọi.
- **Bộ nhớ:** O(m) cho bản sao mã hóa.

### Sau bài này bạn nên biết

- Làm việc trực tiếp trên **dạng nén**, đừng giải nén khi số lượng có thể rất lớn.
- Con trỏ chỉ tiến cho chi phí khấu hao tuyến tính, dù một lần gọi riêng lẻ có thể vượt nhiều cặp.
- Chú ý kiểu số: `số lần` và `n` có thể tới 10^9; phép trừ không tràn, nhưng nếu cộng dồn thì nên dùng kiểu 64 bit.

### Bài nâng cao gợi ý

- [173. Binary Search Tree Iterator](#p0173): bộ lặp trên BST, trạng thái là một ngăn xếp thay vì một con trỏ.
- [284. Peeking Iterator](#p0284): bọc một bộ lặp có sẵn để xem trước phần tử kế.
- [341. Flatten Nested List Iterator](#p0341): bộ lặp trên cấu trúc lồng nhau, lại là bài "không trải phẳng trước".

### Bài liên quan (cùng tag)

- [284. Peeking Iterator](#p0284) (Array, Design, Iterator)
- [2013. Detect Squares](#p2013) (Array, Counting, Design)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting)
- [173. Binary Search Tree Iterator](#p0173) (Design, Iterator)
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229) (Array, Counting)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Design)

---

## <a id="p0933"></a>933. Number of Recent Calls

**Độ khó:** Dễ · **Tag:** Design, Queue, Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-recent-calls/) · [Lời giải 4 ngôn ngữ](../../easy/0933-number-of-recent-calls/) · **[▶ Xem hoạt hình](../../easy/0933-number-of-recent-calls/animation.html)**

### Bài toán hỏi gì

Thiết kế một bộ đếm nhận lần lượt các thời điểm yêu cầu (tăng dần, đơn vị mili giây). Sau mỗi yêu cầu mới tại thời điểm `t`, cho biết có bao nhiêu yêu cầu nằm trong khoảng `[t - 3000, t]`, tính cả yêu cầu vừa tới.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
RecentCounter()
ping(t: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
RecentCounter()
ping(1) → 1
ping(100) → 2
ping(3001) → 3
ping(3002) → 3
```

### Giải thích ví dụ

Lệnh `ping(3001)` xét khoảng `[1, 3001]`, chứa cả ba yêu cầu 1, 100 và 3001. Lệnh `ping(3002)` xét khoảng `[2, 3002]`, yêu cầu ở thời điểm 1 đã rơi ra ngoài nên chỉ còn 100, 3001 và 3002, vẫn là 3.

### Giới hạn

- `1 ≤ t ≤ 10⁹`
- Mỗi bộ kiểm thử gọi `ping` với các giá trị `t` tăng nghiêm ngặt
- Có tối đa `10⁴` lệnh gọi `ping`

### Cách nghĩ

- **Ngây thơ:** lưu mọi thời điểm, mỗi lần gọi đếm lại từ đầu. Chi phí tăng dần theo số lần gọi, tổng O(q²).
- **Quan sát then chốt:** thời điểm luôn **tăng**. Một yêu cầu đã rơi ra khỏi cửa sổ (nhỏ hơn `t - 3000`) thì ở mọi lần gọi sau nó càng xa hơn, không bao giờ quay lại.
- Vậy các yêu cầu cũ chỉ cần bị loại **một lần** và luôn nằm ở **đầu** danh sách, còn yêu cầu mới thêm vào **cuối**. Thêm ở cuối, bỏ ở đầu: đó đúng là **hàng đợi (queue)**.
- Đây là dạng đơn giản nhất của **cửa sổ trượt theo thời gian**: số phần tử còn trong hàng đợi chính là đáp án.

### Kiến thức cần có trước

- Hàng đợi FIFO: `deque` trong Python, `Queue<T>` trong C#; trong JS/TS có thể dùng mảng kèm chỉ số đầu để tránh `shift()` tốn O(n).
- Phân tích khấu hao: mỗi phần tử vào một lần, ra một lần.

### Ý tưởng và sơ đồ

Gọi `ping` lần lượt với 1, 100, 3001, 3002:

```mermaid
flowchart LR
    A["ping(1)<br/>hàng đợi: 1<br/>trả 1"] --> B["ping(100)<br/>hàng đợi: 1, 100<br/>trả 2"]
    B --> C["ping(3001)<br/>ngưỡng 1: giữ 1<br/>hàng đợi: 1, 100, 3001<br/>trả 3"]
    C --> D["ping(3002)<br/>ngưỡng 2: bỏ 1<br/>hàng đợi: 100, 3001, 3002<br/>trả 3"]
```

Mỗi lần gọi:

```mermaid
flowchart TD
    P["ping(t): thêm t vào cuối"] --> Q{"Đầu hàng đợi < t - 3000?"}
    Q -- "Có" --> POP["Bỏ phần tử đầu"] --> Q
    Q -- "Không" --> R(["Trả về kích thước hàng đợi"])
```

### Các bước giải

1. Khởi tạo một hàng đợi rỗng.
2. `ping(t)`: thêm `t` vào cuối.
3. Trong khi phần tử đầu nhỏ hơn `t - 3000`, lấy nó ra.
4. Trả về số phần tử còn lại.

### Độ phức tạp

- **Thời gian:** O(1) khấu hao mỗi lần gọi, vì mỗi thời điểm vào và ra hàng đợi tối đa một lần.
- **Bộ nhớ:** O(w), với w là số yêu cầu tối đa trong một cửa sổ (không quá 3001 vì các thời điểm khác nhau).

### Sau bài này bạn nên biết

- Dữ liệu đến **theo thứ tự thời gian** + câu hỏi về "khoảng gần đây" ⇒ nghĩ ngay tới hàng đợi làm cửa sổ trượt.
- Biên của cửa sổ là **bao gồm hai đầu**: điều kiện loại là `< t - 3000`, không phải `≤`.
- Trong JavaScript, `Array.prototype.shift()` là O(n); dùng chỉ số đầu hoặc một hàng đợi vòng.

### Bài nâng cao gợi ý

- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): cửa sổ trượt dùng hàng đợi hai đầu đơn điệu để lấy giá trị lớn nhất.
- [232. Implement Queue using Stacks](#p0232): tự xây hàng đợi từ hai ngăn xếp, cũng với chi phí khấu hao O(1).
- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981): lưu dữ liệu theo thời gian tăng dần và tra cứu bằng tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [1670. Design Front Middle Back Queue](#p1670) (Data Stream, Design, Queue)
- [1825. Finding MK Average](#p1825) (Data Stream, Design, Queue)
- [2526. Find Consecutive Integers from a Data Stream](#p2526) (Data Stream, Design, Queue)
- [3829. Design Ride Sharing System](#p3829) (Data Stream, Design, Queue)
- [225. Implement Stack using Queues](#p0225) (Design, Queue)
- [232. Implement Queue using Stacks](#p0232) (Design, Queue)

---

## <a id="p1146"></a>1146. Snapshot Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Design, Persistent Data Structure · [Đề bài trên LeetCode](https://leetcode.com/problems/snapshot-array/) · [Lời giải 4 ngôn ngữ](../../medium/1146-snapshot-array/) · **[▶ Xem hoạt hình](../../medium/1146-snapshot-array/animation.html)**

### Bài toán hỏi gì

Thiết kế một mảng ban đầu toàn số 0, hỗ trợ: ghi giá trị vào một vị trí, chụp ảnh nhanh (trả về mã ảnh tăng dần từ 0), và đọc giá trị của một vị trí **tại thời điểm** của một ảnh đã chụp.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
SnapshotArray(length: int)
set(index: int, val: int)
snap() → int
get(index: int, snap_id: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
SnapshotArray(3)
set(0, 5)
snap() → 0
set(0, 6)
get(0, 0) → 5
```

### Giải thích ví dụ

Lúc gọi `snap()` lần đầu, vị trí 0 đang chứa 5, và ảnh này có mã 0. Sau đó `set(0, 6)` đổi giá trị hiện tại thành 6, nhưng `get(0, 0)` hỏi giá trị tại thời điểm của ảnh 0 nên vẫn trả về 5.

### Giới hạn

- `1 ≤ length ≤ 5·10⁴`
- `0 ≤ index < length`
- `0 ≤ val ≤ 10⁹`
- `0 ≤ snap_id`, và `snap_id` nhỏ hơn tổng số lần đã gọi `snap()`
- Có tối đa `5·10⁴` lệnh gọi `set`, `snap` và `get`

### Cách nghĩ

- **Ngây thơ:** mỗi lần `snap` sao chép cả mảng. `get` khi đó là O(1), nhưng `snap` tốn O(length) thời gian và bộ nhớ; với độ dài và số lần chụp tới 5·10⁴ thì tổng có thể lên hàng tỉ ô nhớ.
- **Quan sát:** giữa hai lần chụp, thường chỉ vài vị trí thay đổi. Sao chép những ô không đổi là lãng phí. Hãy **chỉ lưu thay đổi**.
- **Đổi góc nhìn:** thay vì "mỗi ảnh là một mảng", hãy nghĩ "mỗi vị trí có một **lịch sử**": danh sách các cặp (mã ảnh lúc ghi, giá trị). Đây chính là ý tưởng của cấu trúc dữ liệu bền vững (persistent) ở mức đơn giản nhất.
- **`get(i, s)` hỏi gì?** Giá trị của lần ghi cuối cùng **có mã ≤ s**. Các mã trong lịch sử tăng dần (vì ta chỉ nối vào cuối), nên đây là tìm kiếm nhị phân "phần tử cuối ≤ s", giống hệt [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981).
- **Chi tiết nhỏ nhưng quan trọng:** nhiều lần `set` trong cùng một kỳ chụp chỉ cần giữ lần cuối, nên ghi đè lên mục cuối nếu nó cùng mã. Khởi tạo mỗi lịch sử bằng `(0, 0)` để trường hợp "chưa từng ghi" tự trả về 0 mà không cần xử lý riêng.

### Kiến thức cần có trước

- Tìm kiếm nhị phân dạng cận, như [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Thiết kế lớp có trạng thái, như [146. LRU Cache](#p0146).
- Ý tưởng lưu phiên bản theo thời gian: [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981).

### Ý tưởng và sơ đồ

Lịch sử của từng vị trí sau chuỗi thao tác `set(1,4)`, `set(1,9)`, `snap()→0`, `set(1,3)`, `snap()→1`, `snap()→2`:

```mermaid
flowchart LR
    I0["vị trí 0"] --> H0["(0, 0)"]
    I1["vị trí 1"] --> H1["(0, 9)<br/>set(1,4) bị set(1,9) ghi đè"]
    H1 --> H2["(1, 3)"]
```

Đọc `get(1, 2)`: tìm mục cuối có mã ≤ 2, đó là `(1, 3)`, trả 3. Đọc `get(1, 0)`: mục cuối có mã ≤ 0 là `(0, 9)`, trả 9.

Luồng xử lý của `set`:

```mermaid
flowchart TD
    S["set(i, v)"] --> Q{"mục cuối của i<br/>có mã = snapId hiện tại?"}
    Q -- "Có" --> O["Ghi đè giá trị mục cuối"]
    Q -- "Không" --> A["Nối thêm (snapId, v)"]
```

Và `get`:

```mermaid
flowchart TD
    G["get(i, s)"] --> B["Tìm nhị phân trong lịch sử của i:<br/>mục cuối cùng có mã ≤ s"]
    B --> R(["Trả giá trị của mục đó"])
```

Luôn tồn tại mục như vậy vì mục đầu tiên có mã 0.

### Các bước giải

1. Khởi tạo: mỗi vị trí có lịch sử `[(0, 0)]`; `snapId = 0`.
2. `set(i, v)`: nếu mục cuối có mã bằng `snapId` thì ghi đè, ngược lại nối `(snapId, v)`.
3. `snap()`: trả `snapId` rồi tăng nó lên 1.
4. `get(i, s)`: tìm nhị phân mục cuối có mã ≤ `s`, trả giá trị.

### Độ phức tạp

- **Thời gian:** `set` và `snap` O(1); `get` O(log m), m là số thay đổi của vị trí đó.
- **Bộ nhớ:** O(length + số lần `set`), không phụ thuộc số lần `snap`.

### Sau bài này bạn nên biết

- **Lưu thay đổi thay vì sao chép toàn bộ**: nền tảng của cấu trúc dữ liệu bền vững, hệ thống quản lý phiên bản, cơ sở dữ liệu nhiều phiên bản (MVCC).
- "Giá trị tại thời điểm t" luôn quy về "mục cuối có thời gian ≤ t" trên một dãy tăng: tìm kiếm nhị phân.
- Gộp các lần ghi trong cùng một kỳ giúp lịch sử gọn và mã trong lịch sử tăng **nghiêm ngặt**.
- Lỗi hay gặp: quên rằng `snap` trả về mã **trước khi** tăng; hoặc so sánh `<` thay vì `≤` khi tìm kiếm nhị phân.

### Bài nâng cao gợi ý

- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981): cùng mẫu lịch sử + tìm kiếm nhị phân, nhưng với khóa chuỗi và mốc thời gian tùy ý.
- [1157. Online Majority Element In Subarray](18-mang-cong-don-va-cay-fenwick.md#p1157): lưu danh sách vị trí của mỗi giá trị rồi tìm kiếm nhị phân để đếm trong một đoạn.
- [146. LRU Cache](#p0146): một bài thiết kế kinh điển khác, kết hợp bảng băm với danh sách liên kết.

### Bài liên quan (cùng tag)

- [911. Online Election](08-tim-kiem-nhi-phan.md#p0911) (Array, Binary Search, Design, Hash Table)
- [2080. Range Frequency Queries](#p2080) (Array, Binary Search, Design, Hash Table)
- [3508. Implement Router](08-tim-kiem-nhi-phan.md#p3508) (Array, Binary Search, Design, Hash Table)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table)

---

## <a id="p1172"></a>1172. Dinner Plate Stacks

**Độ khó:** Khó · **Tag:** Hash Table, Stack, Design, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/dinner-plate-stacks/) · [Lời giải 4 ngôn ngữ](../../hard/1172-dinner-plate-stacks/) · **[▶ Xem hoạt hình](../../hard/1172-dinner-plate-stacks/animation.html)**

### Bài toán hỏi gì

Thiết kế một dãy chồng đĩa (stack) xếp từ trái sang phải, mọi chồng có cùng sức chứa. Thao tác đẩy đặt đĩa lên **chồng trái nhất còn chỗ** (mở chồng mới bên phải nếu tất cả đã đầy); thao tác lấy thường lấy từ **chồng phải nhất còn đĩa**; thao tác lấy theo chỉ số lấy từ đúng chồng được chỉ định. Lấy không được thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
DinnerPlates(capacity: int)
push(val: int)
pop() → int
popAtStack(index: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
DinnerPlates(2)
push(1)
push(2)
push(3)
push(4)
push(5)
popAtStack(0) → 2
push(20)
push(21)
popAtStack(0) → 20
popAtStack(2) → 21
pop() → 5
pop() → 4
pop() → 3
...
```

### Giải thích ví dụ

Sau 5 lần đẩy, các chồng từ trái sang phải là `[1, 2]`, `[3, 4]`, `[5]`. `popAtStack(0)` lấy đĩa 2, để lại chỗ trống nên `push(20)` rơi vào chồng 0; `push(21)` thì vào chồng 2. Hai lệnh tiếp theo lấy lại đúng 20 và 21. Từ đó `pop()` lấy từ chồng phải nhất còn đĩa: 5, rồi 4, rồi 3.

### Giới hạn

- `1 ≤ capacity ≤ 2·10⁴`
- `1 ≤ val ≤ 2·10⁴`
- `0 ≤ index ≤ 10⁵`
- Có tối đa `2·10⁵` lệnh gọi `push`, `pop` và `popAtStack`

### Cách nghĩ

- **Ngây thơ:** giữ danh sách các chồng; mỗi lần đẩy thì quét từ trái tìm chồng chưa đầy, mỗi lần lấy thì quét từ phải tìm chồng còn đĩa. Có tới 2·10^5 thao tác và số chồng cũng có thể lên tới cỡ đó, nên O(n) mỗi thao tác là quá chậm.
- **Tách hai câu hỏi:** cấu trúc phải trả lời nhanh hai câu hỏi đối xứng nhưng bản chất khác nhau:
  1. *Chồng phải nhất còn đĩa là chồng nào?*
  2. *Chồng trái nhất còn chỗ là chồng nào?*
- **Câu hỏi 2 khó hơn**, vì thao tác `popAtStack` có thể tạo ra chỗ trống **ở bất kỳ đâu** giữa dãy. Một con trỏ đơn không đủ; ta cần "tập các chỉ số còn chỗ, lấy ra được phần tử nhỏ nhất" → đó chính là **min-heap**.
- **Câu hỏi 1 dễ hơn:** chỉ cần giữ bất biến "chồng cuối cùng của danh sách không bao giờ rỗng". Sau mỗi lần lấy, cắt bỏ các chồng rỗng ở đuôi. Khi đó chồng phải nhất còn đĩa luôn là chồng cuối.
- **Mấu chốt thứ hai: xóa lười (lazy deletion).** Heap không hỗ trợ xóa phần tử ở giữa. Thay vì cố xóa chỉ số khi chồng đầy lên hoặc bị cắt khỏi đuôi, ta cứ để nó nằm đó. Khi cần dùng đỉnh heap, kiểm tra: chỉ số còn hợp lệ không (nằm trong danh sách) và chồng đó còn chỗ không? Nếu không thì bỏ đi và xem đỉnh tiếp theo.
- Để xóa lười đúng, chỉ cần một **bất biến**: mọi chỉ số `i` trong danh sách mà chồng `i` chưa đầy đều có mặt trong heap ít nhất một lần. Một chồng chỉ "có chỗ" ở hai thời điểm: khi vừa được tạo, hoặc khi bị lấy đi một đĩa lúc đang đầy. Ta đẩy chỉ số vào heap đúng vào hai lúc đó.

### Kiến thức cần có trước

- Ngăn xếp và thiết kế lớp có nhiều thao tác, như [155. Min Stack](#p0155).
- Hàng đợi ưu tiên (heap): đẩy, lấy nhỏ nhất O(log n).
- Kỹ thuật xóa lười trong heap (bỏ qua phần tử "hết hạn" khi nó nổi lên đỉnh).

### Ý tưởng và sơ đồ

Sức chứa 2, đẩy `1..5`, rồi `popAtStack(0)`, rồi đẩy `20`, `21`:

```mermaid
flowchart TD
    A["Đẩy 1..5<br/>chồng: [1,2] [3,4] [5]<br/>heap: {2}"] --> B["popAtStack(0) → 2<br/>chồng 0 đang đầy nên đẩy 0 vào heap<br/>chồng: [1] [3,4] [5]<br/>heap: {0, 2}"]
    B --> C["Đẩy 20: đỉnh heap là 0, còn chỗ<br/>chồng: [1,20] [3,4] [5]"]
    C --> D["Đẩy 21: đỉnh 0 đã đầy → bỏ<br/>đỉnh 2 còn chỗ<br/>chồng: [1,20] [3,4] [5,21]"]
```

Quyết định khi đẩy, với phần dọn đỉnh heap theo kiểu lười:

```mermaid
flowchart TD
    P["push(val)"] --> T{"Heap rỗng?"}
    T -- "Không" --> V{"Đỉnh i nằm ngoài danh sách<br/>hoặc chồng i đã đầy?"}
    V -- "Có" --> DROP["Bỏ đỉnh heap"] --> T
    V -- "Không" --> PUT(["Đặt val lên chồng i"])
    T -- "Có" --> NEW["Mở chồng mới [val] ở cuối"]
    NEW --> CAP{"Sức chứa > 1?"}
    CAP -- "Có" --> PUSHI(["Đẩy chỉ số mới vào heap"])
    CAP -- "Không" --> DONE(["Xong"])
```

Khi lấy, sau khi lấy đĩa ra ta cắt các chồng rỗng ở đuôi. Các chỉ số của chồng bị cắt vẫn còn trong heap nhưng đã "hết hạn"; lần đẩy sau sẽ tự bỏ chúng nhờ phép kiểm tra `i >= số chồng`.

### Các bước giải

1. Trạng thái: `stacks` (danh sách các chồng, chồng cuối không rỗng), `free` (min-heap các chỉ số có thể còn chỗ), `cap`.
2. `push(val)`: dọn đỉnh `free` khi nó vượt quá số chồng hoặc trỏ tới chồng đầy. Nếu còn đỉnh `i`, đặt `val` lên chồng `i`. Nếu không, thêm chồng mới `[val]` và (nếu `cap > 1`) đẩy chỉ số của nó vào `free`.
3. `popAtStack(i)`: nếu `i` ngoài phạm vi hoặc chồng rỗng, trả về -1. Nếu chồng đang đầy, đẩy `i` vào `free`. Lấy giá trị ra, rồi cắt các chồng rỗng ở đuôi.
4. `pop()`: nếu không còn chồng thì trả về -1, ngược lại gọi `popAtStack(chỉ số cuối)`.

### Độ phức tạp

- **Thời gian:** O(log n) khấu hao mỗi thao tác: mỗi chỉ số được đẩy vào heap một lần cho mỗi lần "có chỗ" và bị bỏ ra nhiều nhất một lần; mỗi chồng bị cắt khỏi đuôi đều do một lần đẩy tạo ra.
- **Bộ nhớ:** O(số đĩa đã đẩy) cho các chồng và heap.

### Sau bài này bạn nên biết

- **Xóa lười trong heap** là kỹ thuật cực kỳ hay dùng: thay vì cập nhật heap mỗi khi trạng thái đổi, kiểm tra tính hợp lệ khi phần tử nổi lên đỉnh. Điều kiện đúng là một **bất biến** rõ ràng ("mọi ứng viên hợp lệ đều có trong heap"), còn phần tử thừa hay trùng thì vô hại.
- **Giữ bất biến ở đuôi** (chồng cuối không rỗng) biến câu hỏi "phải nhất còn đĩa" thành O(1) mà không cần cấu trúc thứ hai.
- Bẫy hay gặp: quên đẩy chỉ số vào heap khi lấy từ một chồng **đang đầy**; quên trường hợp sức chứa bằng 1 (chồng mới đã đầy ngay); quên cắt chồng rỗng ở đuôi khiến `pop()` trả về -1 sai.
- C# có sẵn `PriorityQueue`, Python có `heapq`; JavaScript/TypeScript phải tự viết heap nhỏ.

### Bài nâng cao gợi ý

- [2336. Smallest Number in Infinite Set](#p2336): cùng ý "tập các chỗ trống, luôn lấy cái nhỏ nhất" bằng min-heap.
- [895. Maximum Frequency Stack](#p0895): một thiết kế ngăn xếp khác, gom nhiều chồng theo tần suất.
- [1381. Design a Stack With Increment Operation](07-ngan-xep.md#p1381): luyện thiết kế ngăn xếp có thao tác đặc biệt với chi phí khấu hao thấp.
- [155. Min Stack](#p0155): bài thiết kế ngăn xếp nền tảng, giữ thêm thông tin phụ cho mỗi tầng.

### Bài liên quan (cùng tag)

- [355. Design Twitter](#p0355) (Design, Hash Table, Heap (Priority Queue))
- [895. Maximum Frequency Stack](#p0895) (Design, Hash Table, Stack)
- [1912. Design Movie Rental System](#p1912) (Design, Hash Table, Heap (Priority Queue))
- [2034. Stock Price Fluctuation](#p2034) (Design, Hash Table, Heap (Priority Queue))
- [2336. Smallest Number in Infinite Set](#p2336) (Design, Hash Table, Heap (Priority Queue))
- [2349. Design a Number Container System](#p2349) (Design, Hash Table, Heap (Priority Queue))

---

## <a id="p1206"></a>1206. Design Skiplist

**Độ khó:** Khó · **Tag:** Linked List, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/design-skiplist/) · [Lời giải 4 ngôn ngữ](../../hard/1206-design-skiplist/) · **[▶ Xem hoạt hình](../../hard/1206-design-skiplist/animation.html)**

### Bài toán hỏi gì

Tự cài đặt một skip list (không dùng cấu trúc có thứ tự sẵn có) hỗ trợ ba thao tác: tìm một số, thêm một số (cho phép trùng), xóa một bản sao của một số. Mỗi thao tác cần chạy trung bình O(log n).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Skiplist()
search(target: int) → bool
add(num: int)
erase(num: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Skiplist()
add(1)
add(2)
add(3)
search(0) → false
add(4)
search(1) → true
erase(0) → false
erase(1) → true
search(1) → false
```

### Giải thích ví dụ

Khi `search(0)` được gọi, danh sách chỉ có 1, 2, 3 nên trả về `false`, còn `search(1)` trả về `true`. `erase(0)` không tìm thấy số 0 để xoá nên trả về `false`. `erase(1)` xoá bản duy nhất của số 1, vì vậy lần `search(1)` cuối cùng trả về `false`.

### Giới hạn

- `0 ≤ num, target ≤ 2·10⁴`
- Có tối đa `5·10⁴` lệnh gọi `search`, `add` và `erase`

### Cách nghĩ

- **Danh sách liên kết có thứ tự:** thêm và xóa O(1) khi đã đứng đúng chỗ, nhưng **tìm chỗ** mất O(n) vì phải đi từng nút.
- **Mảng có thứ tự:** tìm nhanh bằng nhị phân, nhưng chèn và xóa phải dời phần tử, O(n).
- **Câu hỏi then chốt:** làm sao cho danh sách liên kết "nhảy cóc" được như tìm kiếm nhị phân? Ý tưởng là xây thêm các **làn cao tốc**: một danh sách thưa hơn nằm phía trên, chỉ chứa một phần các nút, để đi nhanh, rồi mới xuống làn dưới đi chậm.
- Nếu mỗi tầng giữ khoảng một nửa số nút của tầng dưới, có khoảng log n tầng và mỗi tầng chỉ phải đi vài bước: tổng O(log n). Giữ đúng "một nửa" một cách tất định rất phức tạp khi thêm/xóa, nên skip list dùng **ngẫu nhiên**: mỗi nút mới tung đồng xu để quyết định cao bao nhiêu tầng. Kỳ vọng vẫn là một nửa.
- **Một hàm dùng chung:** khi tìm từ trên xuống, chỗ ta rẽ xuống ở mỗi tầng chính là **nút đứng trước** vị trí cần chèn/xóa ở tầng đó. Lưu chúng vào mảng `update`, rồi `add` và `erase` chỉ còn là nối lại con trỏ.

### Kiến thức cần có trước

- Danh sách liên kết đơn, nút canh (sentinel), chèn và gỡ nút ([21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021), [146. LRU Cache](#p0146)).
- Ý tưởng tìm kiếm nhị phân và độ phức tạp logarit.
- Kỳ vọng của biến ngẫu nhiên hình học (tung đồng xu đến khi ra mặt sấp): trung bình 2 tầng mỗi nút.

### Ý tưởng và sơ đồ

Skip list chứa 1, 2, 3, 4, 6, 7 với các chiều cao ngẫu nhiên. Tìm 6: đi phải ở tầng cao khi nút kế còn nhỏ hơn 6, rồi rẽ xuống.

```mermaid
flowchart LR
    subgraph L2["Tầng 2"]
        H2["head"] --> A2["3"] --> N2["null"]
    end
    subgraph L1["Tầng 1"]
        H1["head"] --> B1["1"] --> C1["3"] --> D1["6"] --> N1["null"]
    end
    subgraph L0["Tầng 0"]
        H0["head"] --> E0["1"] --> F0["2"] --> G0["3"] --> I0["4"] --> J0["6"] --> K0["7"]
    end
```

Đường đi khi tìm 6: ở tầng 2 đi tới 3 (nút kế là null) rồi rẽ xuống; ở tầng 1 nút kế của 3 là 6, không nhỏ hơn 6, rẽ xuống; ở tầng 0 nút kế là 4 < 6 nên đi tới 4, rồi nút kế là 6, dừng. `update = [4, 3, 3]`, và `update[0].next[0]` là 6: tìm thấy.

Luồng của ba thao tác:

```mermaid
flowchart TD
    P["predecessors(x): từ tầng cao xuống tầng 0,<br/>đi phải khi next.val < x, ghi nút vào update"] --> Q{"Thao tác nào?"}
    Q -- "search" --> S["update[0].next[0] tồn tại và bằng x?"]
    Q -- "add" --> A["Tung đồng xu chọn chiều cao h<br/>chèn nút sau update[i] với i < h"]
    Q -- "erase" --> E["Nếu update[0].next[0] bằng x:<br/>gỡ nút ở mọi tầng mà update[i] trỏ tới nó<br/>rồi hạ số tầng nếu tầng trên cùng rỗng"]
```

### Các bước giải

1. Tạo nút `head` có `MAX_LEVEL = 16` con trỏ, cùng biến `level` là số tầng đang dùng.
2. `predecessors(x)`: bắt đầu ở `head`, từ tầng `level - 1` xuống 0, đi phải khi `next.val < x`, ghi nút hiện tại vào `update[i]`. Các tầng chưa dùng mặc định là `head`.
3. `search(x)`: kiểm tra `update[0].next[0]` có giá trị `x`.
4. `add(x)`: chọn `h = 1`, tăng `h` khi đồng xu ra ngửa (tối đa `MAX_LEVEL`); cập nhật `level`; với mỗi `i < h`, chèn nút mới giữa `update[i]` và `update[i].next[i]`.
5. `erase(x)`: nếu nút ứng viên không phải `x` thì trả về false; ngược lại gỡ nó ở mọi tầng, hạ `level` khi tầng trên cùng trống, trả về true.

### Độ phức tạp

- **Thời gian:** kỳ vọng O(log n) cho mỗi thao tác: khoảng log n tầng, mỗi tầng trung bình đi O(1) bước.
- **Bộ nhớ:** kỳ vọng O(n): trung bình mỗi nút có 2 con trỏ.

### Sau bài này bạn nên biết

- Skip list là cách "nâng cấp" danh sách liên kết thành cấu trúc có thứ tự với tìm kiếm logarit, đơn giản hơn nhiều so với cây cân bằng. Redis dùng nó cho sorted set.
- Ngẫu nhiên hóa thay cho cân bằng tất định: không cần xoay cây, chỉ cần tung đồng xu.
- Mẹo `update[]`: một lần đi từ trên xuống cho ra nút đứng trước ở mọi tầng, dùng chung cho tìm, thêm và xóa.
- Với giá trị trùng: tìm nút đầu tiên `>= x` (so sánh `<` khi đi phải) nên `erase` luôn gỡ đúng một bản sao, và bản sao đó nằm liền sau `update[i]` ở mọi tầng mà nó có mặt.

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): bài thiết kế kinh điển ghép bảng băm với danh sách liên kết đôi.
- [707. Design Linked List](06-danh-sach-lien-ket.md#p0707): luyện thao tác con trỏ cơ bản trước khi làm skip list.
- [460. LFU Cache](#p0460): thiết kế nhiều tầng danh sách liên kết, khó hơn LRU.
- [705. Design HashSet](#p0705): tự cài đặt một cấu trúc tra cứu khác, lần này là bảng băm.

### Bài liên quan (cùng tag)

- [146. LRU Cache](#p0146) (Design, Linked List)
- [355. Design Twitter](#p0355) (Design, Linked List)
- [432. All O`one Data Structure](#p0432) (Design, Linked List)
- [460. LFU Cache](#p0460) (Design, Linked List)
- [622. Design Circular Queue](#p0622) (Design, Linked List)
- [641. Design Circular Deque](#p0641) (Design, Linked List)

---

## <a id="p1286"></a>1286. Iterator for Combination

**Độ khó:** Trung bình · **Tag:** String, Backtracking, Design, Iterator · [Đề bài trên LeetCode](https://leetcode.com/problems/iterator-for-combination/) · [Lời giải 4 ngôn ngữ](../../medium/1286-iterator-for-combination/) · **[▶ Xem hoạt hình](../../medium/1286-iterator-for-combination/animation.html)**

### Bài toán hỏi gì

Thiết kế một bộ lặp (iterator) nhận một chuỗi các chữ cái khác nhau đã sắp xếp và một độ dài `k`. Mỗi lần gọi `next()` trả về tổ hợp `k` chữ cái kế tiếp (giữ nguyên thứ tự chữ trong chuỗi) theo thứ tự từ điển; `hasNext()` cho biết còn tổ hợp nào chưa trả về không.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
CombinationIterator(characters: string, combinationLength: int)
next() → string
hasNext() → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
CombinationIterator("abc", 2)
next() → "ab"
hasNext() → true
next() → "ac"
hasNext() → true
next() → "bc"
hasNext() → false
```

### Giải thích ví dụ

Từ `"abc"` chọn 2 chữ có ba tổ hợp theo thứ tự từ điển là `"ab"`, `"ac"`, `"bc"`, được trả về lần lượt qua ba lần gọi `next()`. Sau `"bc"` không còn tổ hợp nào nên `hasNext()` trả về `false`.

### Giới hạn

- `1 ≤ combinationLength ≤ characters.length ≤ 15`
- Các ký tự của `characters` đôi một khác nhau
- Có tối đa `10⁴` lệnh gọi `next` và `hasNext`
- Đảm bảo mọi lệnh gọi hàm `next` đều hợp lệ

### Cách nghĩ

- **Cách đơn giản:** ngay trong hàm khởi tạo, dùng quay lui sinh **tất cả** C(n, k) tổ hợp vào một danh sách, rồi `next()` chỉ việc trả phần tử kế tiếp. Với giới hạn nhỏ của đề thì chạy được, nhưng tốn bộ nhớ cho mọi chuỗi kể cả khi người dùng chỉ gọi `next()` vài lần. Một iterator "đúng nghĩa" nên **lười**: chỉ tính phần tử tiếp theo khi được hỏi.
- **Câu hỏi mở khóa:** nếu biết tổ hợp hiện tại, làm sao suy ra tổ hợp kế tiếp mà không cần sinh lại từ đầu?
- Biểu diễn tổ hợp bằng **dãy chỉ số tăng dần** `idx[0] < idx[1] < ... < idx[k-1]`. Vì chuỗi gốc đã sắp xếp, thứ tự từ điển của các chuỗi trùng với thứ tự từ điển của các dãy chỉ số.
- Hãy nghĩ như **cộng 1 vào một số**, nhưng mỗi "chữ số" có giới hạn riêng: vị trí `i` không thể vượt `n - k + i`, vì sau nó còn `k - 1 - i` vị trí cần chỗ. Để có dãy kế tiếp:
  1. tìm vị trí **phải nhất** còn tăng được (chưa chạm giới hạn);
  2. tăng nó thêm 1;
  3. đặt mọi vị trí sau nó về giá trị **nhỏ nhất** còn hợp lệ: liền kề nhau, `idx[j] = idx[j-1] + 1`.
- Nếu không vị trí nào tăng được, ta vừa trả về tổ hợp cuối cùng. Đây chính là ý tưởng của [31. Next Permutation](02-hai-con-tro.md#p0031) (hoán vị kế tiếp), áp dụng cho tổ hợp.

### Kiến thức cần có trước

- Sinh tổ hợp bằng quay lui: [77. Combinations](09-quay-lui.md#p0077).
- Ý tưởng "phần tử kế tiếp theo thứ tự từ điển": [31. Next Permutation](02-hai-con-tro.md#p0031).
- Thiết kế iterator với `next` / `hasNext`: [173. Binary Search Tree Iterator](#p0173).

### Ý tưởng và sơ đồ

Với chuỗi `"abcde"`, `k = 3`, giới hạn của các vị trí là `[2, 3, 4]`. Vài bước chuyển:

```mermaid
flowchart LR
    A["[0,1,2]<br/>abc"] -- "tăng vị trí 2" --> B["[0,1,3]<br/>abd"]
    B -- "tăng vị trí 2" --> C["[0,1,4]<br/>abe"]
    C -- "vị trí 2 chạm 4<br/>tăng vị trí 1, đặt lại vị trí 2" --> D["[0,2,3]<br/>acd"]
    D -- "tăng vị trí 2" --> E["[0,2,4]<br/>ace"]
    E -- "vị trí 2 kẹt<br/>tăng vị trí 1" --> F["[0,3,4]<br/>ade"]
    F -- "vị trí 1, 2 kẹt<br/>tăng vị trí 0" --> G["[1,2,3]<br/>bcd"]
```

Thủ tục "tiến một bước" sau mỗi lần `next()`:

```mermaid
flowchart TD
    S["i = k - 1"] --> Q{"i ≥ 0 và idx[i] == n - k + i?"}
    Q -- "Có (kẹt)" --> DEC["i = i - 1"] --> Q
    Q -- "Không" --> C{"i < 0?"}
    C -- "Có" --> DONE(["Hết tổ hợp: hasMore = false"])
    C -- "Không" --> INC["idx[i] += 1<br/>idx[j] = idx[j-1] + 1 với j > i"]
    INC --> OK(["Sẵn sàng cho lần next() sau"])
```

Ta luôn giữ sẵn tổ hợp **sẽ trả về lần tới**; `next()` dựng chuỗi từ `idx` rồi tiến một bước, còn `hasNext()` chỉ đọc cờ `hasMore`.

### Các bước giải

1. Khởi tạo: `idx = [0, 1, ..., k-1]`, `hasMore = true`.
2. `next()`: ghép `chars[idx[0]] ... chars[idx[k-1]]` thành chuỗi kết quả.
3. Tiến một bước: tìm `i` phải nhất với `idx[i] < n - k + i`. Nếu không có, `hasMore = false`. Nếu có, tăng `idx[i]` và đặt `idx[j] = idx[j-1] + 1` cho mọi `j > i`.
4. Trả về chuỗi đã ghép.
5. `hasNext()`: trả về `hasMore`.

### Độ phức tạp

- **Thời gian:** O(k) cho mỗi lần `next()` (ghép chuỗi và một bước tiến); `hasNext()` là O(1).
- **Bộ nhớ:** O(k) cho dãy chỉ số, thay vì O(C(n, k) · k) nếu sinh trước tất cả.

### Sau bài này bạn nên biết

- Một tổ hợp là một **dãy chỉ số tăng dần**; tổ hợp kế tiếp tìm được bằng mẫu "tìm vị trí phải nhất còn tăng được, tăng nó, đặt lại phần đuôi nhỏ nhất".
- Iterator nên **lười**: giữ trạng thái tối thiểu và tính phần tử tiếp theo khi cần.
- Mẹo thiết kế: luôn chuẩn bị sẵn phần tử **kế tiếp** ngay sau khi trả phần tử hiện tại, để `hasNext()` không phải tính gì.
- Phương án khác cũng hay gặp: duyệt bitmask n bit có đúng k bit 1, theo thứ tự giảm dần của số.

### Bài nâng cao gợi ý

- [77. Combinations](09-quay-lui.md#p0077): sinh mọi tổ hợp k phần tử bằng quay lui, cách "háo hức" (eager) của cùng bài toán.
- [31. Next Permutation](02-hai-con-tro.md#p0031): hoán vị kế tiếp, cùng tư duy "vị trí phải nhất còn tăng được".
- [284. Peeking Iterator](#p0284): thiết kế iterator giữ sẵn phần tử kế tiếp.
- [60. Permutation Sequence](05-toan-va-bit.md#p0060): nhảy thẳng tới hoán vị thứ k thay vì đi từng bước.

### Bài liên quan (cùng tag)

- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Backtracking, String)
- [79. Word Search](09-quay-lui.md#p0079) (Backtracking, String)
- [93. Restore IP Addresses](09-quay-lui.md#p0093) (Backtracking, String)
- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, String)
- [131. Palindrome Partitioning](09-quay-lui.md#p0131) (Backtracking, String)

---

## <a id="p1348"></a>1348. Tweet Counts Per Frequency

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Binary Search, Design, Sorting, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/tweet-counts-per-frequency/) · [Lời giải 4 ngôn ngữ](../../medium/1348-tweet-counts-per-frequency/) · **[▶ Xem hoạt hình](../../medium/1348-tweet-counts-per-frequency/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp ghi nhận các tweet (tên và thời điểm tính bằng giây). Với một tên và một khoảng thời gian đóng, lớp phải trả về số tweet trong từng "khúc" liên tiếp dài một phút, một giờ hoặc một ngày, tính từ đầu khoảng; khúc cuối có thể bị cắt ngắn bởi điểm kết thúc.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
TweetCounts()
recordTweet(tweetName: string, time: int)
getTweetCountsPerFrequency(freq: string, tweetName: string, startTime: int, endTime: int) → int[]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
TweetCounts()
recordTweet("tweet3", 0)
recordTweet("tweet3", 60)
recordTweet("tweet3", 10)
getTweetCountsPerFrequency("minute", "tweet3", 0, 59) → [2]
getTweetCountsPerFrequency("minute", "tweet3", 0, 60) → [2, 1]
recordTweet("tweet3", 120)
getTweetCountsPerFrequency("hour", "tweet3", 0, 210) → [4]
```

### Giải thích ví dụ

Trong đoạn `[0, 59]` có hai tweet ở giây 0 và 10, nên kết quả là `[2]`. Kéo dài tới giây 60 thì xuất hiện khúc thứ hai chỉ gồm giây 60, chứa một tweet, nên được `[2, 1]`. Sau khi thêm tweet ở giây 120, cả bốn tweet đều nằm trong khúc giờ đầu tiên, cho `[4]`.

### Giới hạn

- `0 ≤ time, startTime, endTime ≤ 10⁹`
- `0 ≤ endTime - startTime ≤ 10⁴`
- Có tối đa `10⁴` lệnh gọi tới `recordTweet` và `getTweetCountsPerFrequency` tính gộp

### Cách nghĩ

- **Ngây thơ:** lưu mọi thời điểm của mỗi tên trong một danh sách chưa sắp, mỗi truy vấn duyệt hết danh sách. Đúng, nhưng mỗi truy vấn tốn O(số tweet của tên đó) dù khoảng hỏi rất hẹp.
- **Câu hỏi then chốt:** truy vấn chỉ quan tâm các thời điểm nằm trong `[start, end]`. Nếu danh sách **đã sắp xếp**, hai lần tìm kiếm nhị phân cho ngay đoạn liên quan, không phải chạm vào tweet nằm ngoài.
- **Đánh số khúc:** với độ dài khúc `size` (60, 3600 hoặc 86400), một tweet tại `time` rơi vào khúc `(time − start) / size` (chia nguyên). Số khúc là `(end − start) / size + 1`, nên khúc cuối tự động bị cắt ngắn.
- Các tweet trùng thời điểm là các tweet khác nhau, phải giữ hết trong danh sách.
- Mỗi tên có danh sách riêng: bảng băm từ tên tới danh sách thời điểm đã sắp.

### Kiến thức cần có trước

- Bảng băm, thiết kế lớp với trạng thái.
- Tìm kiếm nhị phân cận dưới / cận trên ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035), [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034)).
- Chia nguyên để gom giá trị vào các thùng (bucket).

### Ý tưởng và sơ đồ

Cấu trúc dữ liệu và luồng một truy vấn:

```mermaid
flowchart TD
    R["recordTweet(name, time)"] --> I["Chèn time vào danh sách đã sắp<br/>của name (vị trí tìm nhị phân)"]
    Q["getTweetCountsPerFrequency<br/>(freq, name, start, end)"] --> Z["size theo freq<br/>counts = (end − start) / size + 1 số 0"]
    Z --> B["lo = vị trí đầu tiên có time ≥ start<br/>hi = vị trí đầu tiên có time > end"]
    B --> L["Với mỗi time trong [lo, hi):<br/>counts[(time − start) / size]++"]
    L --> O(["Trả về counts"])
```

Ví dụ: các tweet tại 30, 100, 100, 200; hỏi theo phút trong `[40, 160]`. Có (160 − 40) / 60 + 1 = 3 khúc:

```mermaid
flowchart LR
    K0["Khúc 0: [40, 99]<br/>0 tweet"] --> K1["Khúc 1: [100, 159]<br/>2 tweet (100, 100)"]
    K1 --> K2["Khúc 2: [160, 160]<br/>0 tweet"]
```

Tweet tại 30 và 200 nằm ngoài khoảng nên tìm kiếm nhị phân bỏ qua chúng ngay. Đáp án `[0, 2, 0]`.

### Các bước giải

1. Giữ bảng băm `tên → danh sách thời điểm đã sắp`.
2. `recordTweet`: tìm nhị phân vị trí rồi chèn để danh sách vẫn sắp.
3. `getTweetCountsPerFrequency`: chọn `size`, tạo mảng đếm toàn 0 với `(end − start) / size + 1` phần tử.
4. Tìm `lo` (time ≥ start đầu tiên) và `hi` (time > end đầu tiên).
5. Mỗi thời điểm trong `[lo, hi)` cộng 1 vào khúc `(time − start) / size`; trả về mảng đếm. Tên chưa có tweet thì trả về toàn 0.

### Độ phức tạp

- **Thời gian:** ghi nhận O(n) do chèn vào giữa mảng (tìm vị trí chỉ O(log n)); truy vấn O(log n + k + c) với `k` tweet trong khoảng và `c` khúc.
- **Bộ nhớ:** O(n) cho mọi thời điểm đã ghi.

### Sau bài này bạn nên biết

- Mẫu **"danh sách sắp xếp theo khóa + tìm nhị phân theo khoảng"** cho các truy vấn đếm trong khoảng thời gian.
- Gom vào thùng bằng `(giá trị − gốc) / độ_rộng`; số thùng là `(cuối − đầu) / độ_rộng + 1` với khoảng đóng.
- Khi cần chèn nhanh hơn, dùng cấu trúc có thứ tự (cây cân bằng, `SortedList`); với ràng buộc của bài, mảng sắp xếp là đủ.
- Phân biệt cận dưới (`≥`) và cận trên (`>`) để không bỏ sót tweet nằm đúng tại `start` hoặc `end`.

### Bài nâng cao gợi ý

- [933. Number of Recent Calls](#p0933): đếm sự kiện trong cửa sổ thời gian trượt, dùng hàng đợi.
- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981): bảng băm tới danh sách thời điểm đã sắp, tìm nhị phân giá trị mới nhất trước một mốc.
- [1146. Snapshot Array](#p1146): lưu lịch sử theo phiên bản và tìm nhị phân, cùng tư duy.

### Bài liên quan (cùng tag)

- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Binary Search, Design, Hash Table, Ordered Set)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Binary Search, Hash Table, Sorting, String)
- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981) (Binary Search, Design, Hash Table, String)
- [1170. Compare Strings by Frequency of the Smallest Character](08-tim-kiem-nhi-phan.md#p1170) (Binary Search, Hash Table, Sorting, String)
- [1418. Display Table of Food Orders in a Restaurant](01-mang-va-bang-bam.md#p1418) (Hash Table, Ordered Set, Sorting, String)
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251) (Binary Search, Hash Table, Ordered Set, Sorting)

---

## <a id="p1352"></a>1352. Product of the Last K Numbers

**Độ khó:** Trung bình · **Tag:** Array, Math, Design, Data Stream, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/product-of-the-last-k-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/1352-product-of-the-last-k-numbers/) · **[▶ Xem hoạt hình](../../medium/1352-product-of-the-last-k-numbers/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp nhận lần lượt các số nguyên không âm và trả lời được ngay: tích của `k` số được thêm vào gần đây nhất là bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
ProductOfNumbers()
add(num: int)
getProduct(k: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
ProductOfNumbers()
add(3)
add(0)
add(2)
add(5)
add(4)
getProduct(2) → 20
getProduct(3) → 40
getProduct(4) → 0
add(8)
getProduct(2) → 32
```

### Giải thích ví dụ

Sau năm lần thêm, dãy là `3, 0, 2, 5, 4`: tích hai số cuối là `5 * 4 = 20`, ba số cuối là `2 * 5 * 4 = 40`, còn bốn số cuối dính số 0 nên bằng 0. Thêm 8 vào thì hai số cuối là 4 và 8, tích là 32.

### Giới hạn

- `0 ≤ num ≤ 100`
- `1 ≤ k ≤ 4·10⁴`
- Có tối đa `4·10⁴` lệnh gọi `add` và `getProduct`
- Tại mọi thời điểm, tích của các số trong dãy nằm gọn trong số nguyên 32 bit

### Cách nghĩ

- **Ngây thơ:** lưu danh sách, mỗi truy vấn nhân `k` số cuối: O(k) mỗi lần, tệ khi có hàng chục nghìn truy vấn với `k` lớn.
- **Liên tưởng:** với **tổng** của `k` số cuối, ta dùng **tổng tiền tố**: lấy tổng toàn bộ trừ tổng của phần trước đó. Phép nhân cũng có "phép ngược" là phép chia, nên **tích tiền tố** cũng làm được: tích `k` số cuối = tích tất cả / tích của phần trước `k` số đó.
- **Chướng ngại:** số 0. Một khi tích tiền tố chạm 0 thì mọi tích sau đều là 0 và không chia ngược lại được nữa.
- **Quan sát gỡ rối:** mọi cửa sổ chứa số 0 đều có tích 0. Vậy những gì đứng **trước** số 0 gần nhất không bao giờ giúp được ta nữa. Cứ gặp 0 là **xóa sạch** và bắt đầu lại danh sách tích tiền tố. Khi truy vấn `k` lớn hơn số phần tử từ lần reset gần nhất, cửa sổ chắc chắn bao trùm số 0 đó, đáp án là 0.
- Đề bài đảm bảo tích của mọi đoạn liên tiếp không chứa 0 vừa với số nguyên 32 bit, nên các tích tiền tố (từ sau số 0 gần nhất) cũng không tràn.

### Kiến thức cần có trước

- Tổng tiền tố và cách trả lời tổng đoạn trong O(1), như [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).
- Bài thiết kế lớp: khởi tạo trạng thái, các phương thức cập nhật và truy vấn.

### Ý tưởng và sơ đồ

Giữ mảng `prefix` bắt đầu bằng `[1]` (phần tử canh). `prefix[i]` là tích của `i` số đầu tiên kể từ số 0 gần nhất.

Vết chạy với chuỗi thêm `3, 0, 2, 5, 4` rồi truy vấn:

```mermaid
flowchart LR
    A["add 3<br/>prefix = [1, 3]"] --> B["add 0<br/>reset: prefix = [1]"]
    B --> C["add 2<br/>[1, 2]"]
    C --> D["add 5<br/>[1, 2, 10]"]
    D --> E["add 4<br/>[1, 2, 10, 40]"]
    E --> F["k = 2: 40 / 2 = 20<br/>k = 3: 40 / 1 = 40<br/>k = 4: 4 ≥ độ dài → 0"]
```

Quy tắc trả lời truy vấn:

```mermaid
flowchart TD
    Q["getProduct(k)"] --> C{"k ≥ len(prefix)?"}
    C -- "Có: cửa sổ chứa số 0" --> Z(["Trả về 0"])
    C -- "Không" --> D(["prefix[-1] / prefix[-1 - k]"])
```

Phần tử canh `1` ở đầu giúp công thức chia vẫn đúng khi `k` bằng đúng số phần tử kể từ lần reset.

### Các bước giải

1. Khởi tạo `prefix = [1]`.
2. `add(num)`: nếu `num == 0` thì `prefix = [1]`; ngược lại nối thêm `prefix[-1] * num`.
3. `getProduct(k)`: nếu `k ≥ len(prefix)` trả về 0; ngược lại trả về `prefix[-1] / prefix[-1 - k]`.

### Độ phức tạp

- **Thời gian:** O(1) cho mỗi `add` và mỗi `getProduct`.
- **Bộ nhớ:** O(n) cho mảng tích tiền tố.

### Sau bài này bạn nên biết

- Kỹ thuật **tiền tố** áp dụng cho mọi phép toán có phép ngược: tổng (trừ), tích (chia), XOR (XOR lại).
- Phần tử làm hỏng phép ngược (ở đây là 0) thường xử lý bằng cách **chia dữ liệu thành các đoạn** không chứa nó.
- Phần tử canh ở đầu mảng tiền tố giúp tránh trường hợp đặc biệt.
- Luôn kiểm tra tràn số: trong C# nên giữ tích bằng `long` dù đề bảo đảm 32 bit.

### Bài nâng cao gợi ý

- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): tích tiền tố và hậu tố, không được dùng phép chia.
- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): tích lớn nhất của đoạn con, số 0 và số âm cũng làm "đứt" đoạn.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): tổng tiền tố kết hợp bảng băm để đếm đoạn.

### Bài liên quan (cùng tag)

- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Design, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Design, Prefix Sum)
- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Math)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Math)
- [384. Shuffle an Array](19-ngau-nhien-va-lay-mau.md#p0384) (Array, Design, Math)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Math, Prefix Sum)

---

## <a id="p1357"></a>1357. Apply Discount Every n Orders

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/apply-discount-every-n-orders/) · [Lời giải 4 ngôn ngữ](../../medium/1357-apply-discount-every-n-orders/) · **[▶ Xem hoạt hình](../../medium/1357-apply-discount-every-n-orders/animation.html)**

### Bài toán hỏi gì

Thiết kế máy tính tiền cho một cửa hàng: biết đơn giá từng sản phẩm, và cứ mỗi khách thứ `n` thì được giảm một tỷ lệ phần trăm cố định. Với mỗi khách (danh sách mã sản phẩm và số lượng), trả về số tiền phải trả.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Cashier(n: int, discount: int, products: int[], prices: int[])
getBill(product: int[], amount: int[]) → float
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Cashier(3, 50, [1, 2, 3, 4, 5, 6, 7], [100, 200, 300, 400, 300, 200, 100])
getBill([1, 2], [1, 2]) → 500.0
getBill([3, 7], [10, 10]) → 4000.0
getBill([1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1]) → 800.0
getBill([4], [10]) → 4000.0
getBill([7, 3], [10, 10]) → 4000.0
getBill([7, 5, 3, 1, 6, 4, 2], [10, 10, 10, 9, 9, 9, 7]) → 7350.0
getBill([2, 3, 5], [5, 3, 2]) → 2500.0
```

### Giải thích ví dụ

Khách đầu mua một sản phẩm 1 và hai sản phẩm 2, trả `100 + 2 * 200 = 500`. Khách thứ ba mua mỗi loại một món, tổng 1600, nhưng `n = 3` nên được giảm 50% còn 800. Khách thứ sáu cũng được giảm: 14700 còn 7350.

### Giới hạn

- `1 ≤ n ≤ 10⁴`
- `0 ≤ discount ≤ 100`
- `1 ≤ products.length ≤ 200`
- `prices.length = products.length`
- `1 ≤ products[i] ≤ 200`
- `1 ≤ prices[i] ≤ 1000`
- Các phần tử trong `products` đôi một khác nhau
- `1 ≤ product.length ≤ products.length`
- `amount.length = product.length`
- `product[j]` có mặt trong `products`
- `1 ≤ amount[j] ≤ 1000`
- Các phần tử của `product` đôi một khác nhau
- Có tối đa `1000` lệnh gọi `getBill`
- Chấp nhận đáp án sai lệch không quá `10⁻⁵` so với giá trị thực

### Cách nghĩ

- Bài thiết kế này không có "mẹo" thuật toán; điểm cần nghĩ là **trạng thái nào phải lưu giữa các lần gọi**.
- **Tra giá:** danh sách sản phẩm và danh sách giá là hai mảng song song. Nếu mỗi dòng hóa đơn lại dò tuyến tính để tìm giá thì mỗi hóa đơn tốn O(k · P). Chuyển sang **bảng băm** `mã → giá` ngay trong hàm khởi tạo, mỗi lần tra chỉ O(1). Vì mã sản phẩm nhỏ (≤ 200), một mảng đánh chỉ số theo mã cũng được.
- **Ai được giảm giá:** chỉ cần một **bộ đếm khách**. Khách thứ `count` được giảm khi `count % n == 0`. Không cần reset bộ đếm.
- **Số thực:** kết quả là số tiền có phần thập phân. Tính tổng bằng số nguyên trước, chỉ nhân với `(100 - discount) / 100` ở cuối, để sai số làm tròn ít nhất. Kết quả được so sánh với sai số cho phép (1e-5).

### Kiến thức cần có trước

- Bảng băm để tra cứu O(1).
- Cấu trúc một bài thiết kế lớp: hàm khởi tạo lưu trạng thái, phương thức dùng và cập nhật trạng thái.
- Phép chia lấy dư để nhận biết "mỗi lần thứ `n`".

### Ý tưởng và sơ đồ

Luồng xử lý một hóa đơn:

```mermaid
flowchart TD
    A["getBill(product, amount)"] --> B["count = count + 1"]
    B --> C["bill = Σ price[product[i]] · amount[i]"]
    C --> D{"count % n == 0?"}
    D -- "Có" --> E(["bill · (100 - discount) / 100"])
    D -- "Không" --> F(["bill"])
```

Ví dụ với `n = 3`, giảm 50%: khách 1, 2 trả đủ; khách 3 được giảm; khách 4, 5 trả đủ; khách 6 được giảm.

```mermaid
sequenceDiagram
    participant K as Khách
    participant C as Cashier
    K->>C: khách 1 (tổng 500)
    C-->>K: 500
    K->>C: khách 2 (tổng 4000)
    C-->>K: 4000
    K->>C: khách 3 (tổng 1600)
    C-->>K: 800 (giảm 50%)
    K->>C: khách 6 (tổng 14700)
    C-->>K: 7350 (giảm 50%)
```

### Các bước giải

1. Hàm khởi tạo: lưu `n`, `discount`; dựng bảng băm `mã → giá`; đặt `count = 0`.
2. `getBill`: tăng `count`; cộng dồn giá nhân số lượng của từng dòng.
3. Nếu `count` chia hết cho `n`, trả về tổng sau giảm giá; ngược lại trả về tổng.

### Độ phức tạp

- **Thời gian:** O(P) cho khởi tạo với P sản phẩm; O(k) cho mỗi hóa đơn có k dòng.
- **Bộ nhớ:** O(P) cho bảng giá.

### Sau bài này bạn nên biết

- Trong bài thiết kế, hãy **tiền xử lý dữ liệu tĩnh** (bảng giá) một lần trong hàm khởi tạo để các thao tác lặp lại nhanh.
- Bộ đếm cộng với phép `% n` là cách gọn nhất để làm việc "cứ mỗi lần thứ n".
- Với tiền tệ, cộng bằng số nguyên rồi mới chia ở bước cuối; trong hệ thống thật nên dùng kiểu thập phân thay vì số thực nhị phân.
- C# cần trả về `double`; viết `/ 100.0` để không bị chia nguyên.

### Bài nâng cao gợi ý

- [1396. Design Underground System](#p1396): bài thiết kế dùng bảng băm lưu trạng thái giữa các lần gọi.
- [146. LRU Cache](#p0146): thiết kế với yêu cầu O(1) chặt chẽ hơn, kết hợp bảng băm và danh sách liên kết.
- [1352. Product of the Last K Numbers](#p1352): thiết kế với luồng dữ liệu và tích tiền tố.

### Bài liên quan (cùng tag)

- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Hash Table)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Hash Table)
- [705. Design HashSet](#p0705) (Array, Design, Hash Table)
- [706. Design HashMap](#p0706) (Array, Design, Hash Table)
- [745. Prefix and Suffix Search](16-cay-tien-to-trie.md#p0745) (Array, Design, Hash Table)
- [911. Online Election](08-tim-kiem-nhi-phan.md#p0911) (Array, Design, Hash Table)

---

## <a id="p1396"></a>1396. Design Underground System

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/design-underground-system/) · [Lời giải 4 ngôn ngữ](../../medium/1396-design-underground-system/) · **[▶ Xem hoạt hình](../../medium/1396-design-underground-system/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp ghi nhận hành khách quẹt thẻ vào ga và ra ga (mã thẻ, tên ga, thời điểm), và khi được hỏi thì trả về **thời gian đi trung bình** của mọi chuyến đã hoàn tất từ một ga cho trước tới một ga khác. Chiều đi có ý nghĩa: A → B khác B → A.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
UndergroundSystem()
checkIn(id: int, stationName: string, t: int)
checkOut(id: int, stationName: string, t: int)
getAverageTime(startStation: string, endStation: string) → float
```

Ví dụ, các lệnh được gọi lần lượt:

```text
UndergroundSystem()
checkIn(45, "Leyton", 3)
checkIn(32, "Paradise", 8)
checkIn(27, "Leyton", 10)
checkOut(45, "Waterloo", 15)
checkOut(27, "Waterloo", 20)
checkOut(32, "Cambridge", 22)
getAverageTime("Paradise", "Cambridge") → 14.0
getAverageTime("Leyton", "Waterloo") → 11.0
checkIn(10, "Leyton", 24)
getAverageTime("Leyton", "Waterloo") → 11.0
checkOut(10, "Waterloo", 38)
getAverageTime("Leyton", "Waterloo") → 12.0
```

### Giải thích ví dụ

Khách 32 đi từ Paradise đến Cambridge mất `22 - 8 = 14`. Hai chuyến Leyton đến Waterloo mất 12 và 10, trung bình 11. Khách 10 mới vào ga chưa ra nên chưa được tính; khi ra ở thời điểm 38, chuyến đó dài 14 và trung bình thành `(12 + 10 + 14) / 3 = 12`.

### Giới hạn

- `1 ≤ id, t ≤ 10⁶`
- `1 ≤ stationName.length, startStation.length, endStation.length ≤ 10`
- Mọi chuỗi chỉ gồm chữ cái tiếng Anh viết hoa, viết thường và chữ số
- Có tối đa `2·10⁴` lệnh gọi tới `checkIn`, `checkOut` và `getAverageTime` tính gộp
- Chấp nhận đáp án sai lệch không quá `10⁻⁵` so với giá trị thực

### Cách nghĩ

- **Ngây thơ:** lưu mọi chuyến đi vào một danh sách, khi hỏi thì quét toàn bộ để lọc đúng tuyến và tính trung bình. Mỗi truy vấn O(số chuyến), quá chậm khi có nhiều truy vấn.
- **Câu hỏi đúng:** để tính trung bình, ta thật sự cần gì? Chỉ cần **tổng thời gian** và **số chuyến** của từng tuyến. Không cần nhớ từng chuyến riêng lẻ.
- Vậy tách trạng thái thành hai phần độc lập:
  1. **Chuyến đang dở:** mã thẻ → (ga vào, thời điểm vào). Một thẻ chỉ ở trong một chuyến tại một thời điểm, nên khi ra ga ta tra và xóa đúng mục này.
  2. **Thống kê theo tuyến:** cặp có thứ tự (ga đi, ga đến) → (tổng thời gian, số chuyến), cộng dồn mỗi lần một chuyến hoàn tất.
- Mọi thao tác đều là tra cứu bảng băm, nên O(1) trung bình, và truy vấn trung bình chỉ là một phép chia.
- **Chi tiết khóa:** khóa tuyến phải giữ thứ tự. Python và C# dùng tuple; JS/TS ghép chuỗi `"đi,đến"` (an toàn vì tên ga chỉ có chữ và số, không chứa dấu phẩy).

### Kiến thức cần có trước

- Bảng băm với khóa ghép (tuple hoặc chuỗi ghép).
- Bài thiết kế lớp với trạng thái, như [146. LRU Cache](#p0146) hay [155. Min Stack](#p0155).
- Chia số thực: trả về kiểu `double` / `float`, tránh chia nguyên.

### Ý tưởng và sơ đồ

Luồng dữ liệu giữa hai bảng băm:

```mermaid
flowchart LR
    CI["checkIn(id, ga, t)"] --> ACT["active[id] = (ga, t)"]
    CO["checkOut(id, ga2, t2)"] --> TAKE["Lấy và xóa active[id] = (ga, t)"]
    TAKE --> ST["stats[(ga, ga2)]:<br/>tổng += t2 - t<br/>số chuyến += 1"]
    Q["getAverageTime(a, b)"] --> DIV["tổng / số chuyến của (a, b)"]
    ST -.-> DIV
```

Một chuỗi thao tác cụ thể:

```mermaid
sequenceDiagram
    participant U as Người gọi
    participant S as UndergroundSystem
    U->>S: checkIn(10, Leyton, 3)
    U->>S: checkOut(10, Paradise, 8)
    Note over S: tuyến Leyton→Paradise: tổng 5, 1 chuyến
    U->>S: getAverageTime(Leyton, Paradise)
    S-->>U: 5.0
    U->>S: checkIn(5, Leyton, 10)
    U->>S: checkOut(5, Paradise, 16)
    Note over S: tổng 11, 2 chuyến
    U->>S: getAverageTime(Leyton, Paradise)
    S-->>U: 5.5
```

### Các bước giải

1. `checkIn(id, station, t)`: lưu `active[id] = (station, t)`.
2. `checkOut(id, station, t)`: lấy và xóa `(start, t0) = active[id]`; cộng `t - t0` vào tổng của tuyến `(start, station)` và tăng số chuyến.
3. `getAverageTime(a, b)`: trả về `tổng / số chuyến` của tuyến `(a, b)` dưới dạng số thực.

### Độ phức tạp

- **Thời gian:** O(1) trung bình cho mỗi lời gọi (cộng chi phí băm tên ga).
- **Bộ nhớ:** O(P + R), với P là số hành khách đang trong chuyến và R là số tuyến khác nhau.

### Sau bài này bạn nên biết

- Khi chỉ cần một **thống kê gộp** (trung bình, tổng, đếm), hãy lưu các đại lượng cộng dồn thay vì dữ liệu thô.
- Tách **trạng thái tạm** (chuyến đang dở) khỏi **trạng thái tích lũy** (thống kê) giúp thiết kế rõ ràng và dễ dọn dẹp bộ nhớ.
- Khóa của cặp có thứ tự: đừng sắp xếp hai đầu, vì A → B khác B → A.
- Trong C#, tổng thời gian nên dùng `long` để an toàn khi có nhiều chuyến dài.

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): thiết kế cấu trúc kết hợp bảng băm và danh sách liên kết, mọi thao tác O(1).
- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981): bảng băm kết hợp tìm kiếm nhị phân theo thời gian.
- [1348. Tweet Counts Per Frequency](#p1348): gom nhóm sự kiện theo khoảng thời gian, cũng là bài thiết kế thống kê.

### Bài liên quan (cùng tag)

- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208) (Design, Hash Table, String)
- [535. Encode and Decode TinyURL](#p0535) (Design, Hash Table, String)
- [676. Implement Magic Dictionary](16-cay-tien-to-trie.md#p0676) (Design, Hash Table, String)
- [677. Map Sum Pairs](16-cay-tien-to-trie.md#p0677) (Design, Hash Table, String)
- [745. Prefix and Suffix Search](16-cay-tien-to-trie.md#p0745) (Design, Hash Table, String)
- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981) (Design, Hash Table, String)

---

## <a id="p1472"></a>1472. Design Browser History

**Độ khó:** Trung bình · **Tag:** Array, Linked List, Stack, Design, Doubly-Linked List, Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/design-browser-history/) · [Lời giải 4 ngôn ngữ](../../medium/1472-design-browser-history/) · **[▶ Xem hoạt hình](../../medium/1472-design-browser-history/animation.html)**

### Bài toán hỏi gì

Thiết kế lịch sử duyệt web của một tab: bắt đầu ở trang chủ, có thể **truy cập** trang mới (xóa toàn bộ lịch sử "tiến tới"), **lùi** hoặc **tiến** tối đa một số bước (dừng lại ở đầu hoặc cuối lịch sử) và trả về trang đang đứng sau khi di chuyển.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
BrowserHistory(homepage: string)
visit(url: string)
back(steps: int) → string
forward(steps: int) → string
```

Ví dụ, các lệnh được gọi lần lượt:

```text
BrowserHistory("leetcode.com")
visit("google.com")
visit("facebook.com")
visit("youtube.com")
back(1) → "facebook.com"
back(1) → "google.com"
forward(1) → "facebook.com"
visit("linkedin.com")
forward(2) → "linkedin.com"
back(2) → "google.com"
back(7) → "leetcode.com"
```

### Giải thích ví dụ

Đang ở `facebook.com` mà truy cập `linkedin.com` thì `youtube.com` ở phía trước bị xóa, nên `forward(2)` không đi đâu được và vẫn đứng ở `linkedin.com`. Từ đó `back(2)` về `google.com`, còn `back(7)` chỉ lùi được 1 bước là chạm trang chủ `leetcode.com`.

### Giới hạn

- `1 ≤ homepage.length ≤ 20`
- `1 ≤ url.length ≤ 20`
- `1 ≤ steps ≤ 100`
- `homepage` và `url` chỉ gồm dấu '.' hoặc chữ cái tiếng Anh viết thường
- Có tối đa `5000` lệnh gọi `visit`, `back` và `forward`

### Cách nghĩ

- **Cách tự nhiên 1, hai ngăn xếp:** một ngăn xếp "lùi", một ngăn xếp "tiến". Lùi `s` bước là chuyển `s` trang từ ngăn này sang ngăn kia. Đúng nhưng mỗi lần lùi/tiến tốn O(steps).
- **Cách tự nhiên 2, danh sách liên kết đôi:** mỗi trang là một nút có `prev`/`next`. Đi `s` bước vẫn tốn O(steps).
- **Câu hỏi đúng:** lịch sử thực chất là **một dãy thẳng** các trang và **một con trỏ**. Nếu lưu trong mảng thì "đi `s` bước" chỉ là **cộng trừ chỉ số** và kẹp vào biên, O(1).
- Khó khăn duy nhất là thao tác truy cập phải "xóa" các trang phía trước. Thay vì xóa thật, ta giữ thêm chỉ số `last`, điểm cuối của phần lịch sử còn hiệu lực. Truy cập ghi trang mới vào `cur + 1` và đặt `last = cur + 1`; các ô phía sau trở thành rác và sẽ bị ghi đè sau này. Đây là kỹ thuật **xóa lười** (lazy deletion).

### Kiến thức cần có trước

- Mảng động và chỉ số; kẹp giá trị bằng `max`/`min`.
- Bài thiết kế lớp có trạng thái, như [155. Min Stack](#p0155).
- Ngăn xếp, để hiểu cách giải hai ngăn xếp làm mốc so sánh.

### Ý tưởng và sơ đồ

Trạng thái của mảng qua một chuỗi thao tác (`cur` là chỉ số trang đang đứng):

```mermaid
flowchart TD
    A["visit google, facebook, youtube<br/>[leetcode, google, facebook, youtube]<br/>cur = 3, last = 3"] --> B["back(1) → facebook<br/>cur = 2"]
    B --> C["back(1) → google<br/>cur = 1"]
    C --> D["forward(1) → facebook<br/>cur = 2"]
    D --> E["visit linkedin<br/>ghi đè ô 3: [leetcode, google, facebook, linkedin]<br/>cur = 3, last = 3"]
    E --> F["forward(2) → linkedin<br/>cur = min(3, 5) = 3"]
    F --> G["back(2) → google<br/>cur = 1"]
    G --> H["back(7) → leetcode<br/>cur = max(0, -6) = 0"]
```

Ba thao tác đều là phép tính trên hai chỉ số:

```mermaid
stateDiagram-v2
    [*] --> DangXem: khởi tạo cur = last = 0
    DangXem --> DangXem: visit(url)<br/>cur++, pages[cur] = url, last = cur
    DangXem --> DangXem: back(s)<br/>cur = max(0, cur - s)
    DangXem --> DangXem: forward(s)<br/>cur = min(last, cur + s)
```

### Các bước giải

1. Khởi tạo `pages = [homepage]`, `cur = last = 0`.
2. `visit(url)`: tăng `cur`; nếu mảng đủ dài thì ghi đè `pages[cur]`, không thì thêm vào cuối; đặt `last = cur`.
3. `back(steps)`: `cur = max(0, cur - steps)`, trả về `pages[cur]`.
4. `forward(steps)`: `cur = min(last, cur + steps)`, trả về `pages[cur]`.

### Độ phức tạp

- **Thời gian:** O(1) mỗi thao tác (thêm vào cuối mảng là O(1) khấu hao).
- **Bộ nhớ:** O(số lần truy cập).

### Sau bài này bạn nên biết

- Khi dữ liệu là **một dãy và một con trỏ**, mảng với chỉ số thường thắng danh sách liên kết: nhảy nhiều bước trở thành O(1).
- **Xóa lười:** đánh dấu biên hợp lệ (`last`) thay vì xóa thật, để dữ liệu cũ bị ghi đè dần.
- Phải đặt `last = cur` ở **mỗi** lần truy cập, kể cả khi ghi đè; quên bước này sẽ cho phép "tiến" tới trang đã bị xóa.

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): thiết kế cấu trúc O(1) kết hợp bảng băm và danh sách liên kết đôi.
- [707. Design Linked List](06-danh-sach-lien-ket.md#p0707): luyện cài đặt danh sách liên kết, cách giải thay thế cho bài này.
- [2296. Design a Text Editor](#p2296): con trỏ di chuyển nhiều bước trên một dãy, giải gọn bằng hai ngăn xếp.

### Bài liên quan (cùng tag)

- [1670. Design Front Middle Back Queue](#p1670) (Array, Data Stream, Design, Doubly-Linked List, Linked List)
- [2296. Design a Text Editor](#p2296) (Design, Doubly-Linked List, Linked List, Stack)
- [146. LRU Cache](#p0146) (Design, Doubly-Linked List, Linked List)
- [432. All O`one Data Structure](#p0432) (Design, Doubly-Linked List, Linked List)
- [460. LFU Cache](#p0460) (Design, Doubly-Linked List, Linked List)
- [622. Design Circular Queue](#p0622) (Array, Design, Linked List)

---

## <a id="p1476"></a>1476. Subrectangle Queries

**Độ khó:** Trung bình · **Tag:** Array, Design, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/subrectangle-queries/) · [Lời giải 4 ngôn ngữ](../../medium/1476-subrectangle-queries/) · **[▶ Xem hoạt hình](../../medium/1476-subrectangle-queries/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp bọc quanh một ma trận số nguyên, hỗ trợ hai thao tác: gán cùng một giá trị cho mọi ô trong một hình chữ nhật con, và đọc giá trị hiện tại của một ô.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
SubrectangleQueries(rectangle: int[][])
updateSubrectangle(row1: int, col1: int, row2: int, col2: int, newValue: int)
getValue(row: int, col: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
SubrectangleQueries([[1, 2, 1], [4, 3, 4], [3, 2, 1], [1, 1, 1]])
getValue(0, 2) → 1
updateSubrectangle(0, 0, 3, 2, 5)
getValue(0, 2) → 5
getValue(3, 1) → 5
updateSubrectangle(3, 0, 3, 2, 10)
getValue(3, 1) → 10
getValue(0, 2) → 5
```

### Giải thích ví dụ

Lệnh cập nhật đầu gán 5 cho toàn bộ ma trận, nên ô `(0, 2)` và ô `(3, 1)` đều đổi thành 5. Lệnh cập nhật sau chỉ gán 10 cho hàng cuối: ô `(3, 1)` thành 10, còn ô `(0, 2)` vẫn là 5.

### Giới hạn

- Có tối đa `500` thao tác tính chung cả hai phương thức `updateSubrectangle` và `getValue`
- `1 ≤ rows, cols ≤ 100`
- `rows = rectangle.length`
- `cols = rectangle[i].length`
- `0 ≤ row1 ≤ row2 < rows`
- `0 ≤ col1 ≤ col2 < cols`
- `1 ≤ newValue, rectangle[i][j] ≤ 10⁹`
- `0 ≤ row < rows`
- `0 ≤ col < cols`

### Cách nghĩ

- **Cách hiển nhiên:** khi cập nhật, tô lại từng ô của hình chữ nhật. Đọc một ô là O(1), nhưng cập nhật tốn O(số hàng × số cột). Cách này hoàn toàn được chấp nhận với giới hạn của bài (ma trận tối đa 100 × 100, tối đa 500 thao tác).
- **Câu hỏi thiết kế:** thao tác nào nhiều hơn, cập nhật hay đọc? Nếu cập nhật thường phủ vùng rất lớn còn số lần đọc ít, việc tô từng ô là lãng phí: ta làm rất nhiều việc cho những ô có thể không bao giờ được đọc.
- **Đảo góc nhìn: "làm biếng" (lazy).** Không sửa ma trận gì cả, chỉ **ghi nhật ký** mỗi lần cập nhật. Khi cần đọc ô `(r, c)`, hỏi: *lần cập nhật gần đây nhất nào phủ lên ô này?* Lần đó quyết định giá trị, vì mọi lần cũ hơn đã bị nó ghi đè.
- Vậy đọc là quét nhật ký **từ mới về cũ** và dừng ở lần phủ đầu tiên; nếu không có, trả về giá trị gốc. Cập nhật thành O(1), đọc thành O(số lần cập nhật).
- Bài học không nằm ở việc cách nào "đúng" mà ở chỗ: trong bài thiết kế, ta **chuyển chi phí** giữa các thao tác tùy theo cách dữ liệu được dùng.

### Kiến thức cần có trước

- Mảng hai chiều và kiểm tra một điểm nằm trong hình chữ nhật: `r1 ≤ r ≤ r2` và `c1 ≤ c ≤ c2`.
- Khái niệm bài thiết kế lớp (class) với nhiều phương thức, như [146. LRU Cache](#p0146) hay [155. Min Stack](#p0155).

### Ý tưởng và sơ đồ

Ví dụ: ma trận 4 × 3, cập nhật toàn bộ thành 5, sau đó cập nhật hàng cuối thành 10. Nhật ký sau hai lần cập nhật:

```mermaid
flowchart LR
    G["Ma trận gốc<br/>(không đổi)"] --- U1["#1: (0,0)-(3,2) = 5"]
    U1 --- U2["#2: (3,0)-(3,2) = 10<br/>(mới nhất)"]
```

Đọc ô `(3, 1)`: quét từ #2 về #1. Lần #2 phủ ô này nên trả về 10. Đọc ô `(0, 2)`: #2 không phủ, #1 phủ, trả về 5.

```mermaid
flowchart TD
    Q["getValue(r, c)"] --> L{"Còn lần cập nhật<br/>chưa xét (từ mới về cũ)?"}
    L -- "Không" --> O(["Trả về giá trị gốc"])
    L -- "Có" --> IN{"Hình chữ nhật<br/>chứa (r, c)?"}
    IN -- "Có" --> V(["Trả về giá trị của lần đó"])
    IN -- "Không" --> L
```

### Các bước giải

1. Hàm khởi tạo: lưu ma trận gốc và một danh sách `updates` rỗng.
2. `updateSubrectangle`: thêm bộ `(row1, col1, row2, col2, newValue)` vào cuối danh sách.
3. `getValue(row, col)`: duyệt `updates` từ cuối về đầu; gặp hình chữ nhật chứa ô thì trả về giá trị của nó.
4. Nếu không có lần nào phủ, trả về `rectangle[row][col]`.

### Độ phức tạp

- **Thời gian:** cập nhật O(1); đọc O(u) với `u` là số lần cập nhật đã có.
- **Bộ nhớ:** O(u) cho nhật ký.
- So sánh: cách tô trực tiếp là cập nhật O(R·C), đọc O(1), bộ nhớ phụ O(1).

### Sau bài này bạn nên biết

- **Lười có chủ đích (lazy evaluation):** hoãn công việc tới khi thật sự cần kết quả. Ý tưởng này xuất hiện lại trong cây phân đoạn với lazy propagation.
- Khi nhiều thao tác ghi đè lên nhau, **thao tác mới nhất thắng**, nên duyệt ngược thời gian và dừng sớm.
- Trong bài thiết kế, hãy hỏi tỉ lệ đọc/ghi trước khi chọn cấu trúc dữ liệu.
- Nếu bài đổi thành *cộng thêm* thay vì *gán*, nhật ký vẫn dùng được nhưng phải cộng mọi lần phủ (không dừng sớm); khi đó **mảng hiệu 2D** là lựa chọn tốt hơn.

### Bài nâng cao gợi ý

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tiền xử lý tổng tiền tố 2D để trả lời truy vấn tổng hình chữ nhật trong O(1).
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307): vừa cập nhật vừa truy vấn nhanh, cần cây Fenwick hoặc cây phân đoạn.
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): cộng giá trị cho cả đoạn bằng mảng hiệu, phiên bản 1D của ý tưởng "đừng tô từng ô".

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Design, Matrix)
- [3242. Design Neighbor Sum Service](#p3242) (Array, Design, Matrix)
- [3484. Design Spreadsheet](#p3484) (Array, Design, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Matrix)

---

## <a id="p1483"></a>1483. Kth Ancestor of a Tree Node

**Độ khó:** Khó · **Tag:** Binary Search, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Breadth-First Search, Design, Binary Lifting · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-ancestor-of-a-tree-node/) · [Lời giải 4 ngôn ngữ](../../hard/1483-kth-ancestor-of-a-tree-node/) · **[▶ Xem hoạt hình](../../hard/1483-kth-ancestor-of-a-tree-node/animation.html)**

### Bài toán hỏi gì

Một cây có gốc được cho dưới dạng mảng cha (cha của gốc là -1). Thiết kế một lớp trả lời nhiều truy vấn dạng "đi lên `k` bước từ nút này thì tới nút nào?", trả về -1 nếu đường lên gốc ngắn hơn `k`.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
TreeAncestor(n: int, parent: int[])
getKthAncestor(node: int, k: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
TreeAncestor(7, [-1, 0, 0, 1, 1, 2, 2])
getKthAncestor(3, 1) → 1
getKthAncestor(5, 2) → 0
getKthAncestor(6, 3) → -1
```

### Giải thích ví dụ

Từ nút 3 đi lên 1 bước tới cha là nút 1. Từ nút 5 đi lên 2 bước qua nút 2 rồi tới gốc 0. Từ nút 6 đi lên 2 bước đã tới gốc, bước thứ ba không còn nút nào nên trả về -1.

### Giới hạn

- `1 ≤ k ≤ n ≤ 5·10⁴`
- `parent.length = n`
- `parent[0] = -1`
- `0 ≤ parent[i] < n` với mọi `0 < i < n`
- `0 ≤ node < n`
- Có tối đa `5·10⁴` truy vấn

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn đi lên từng bước theo mảng cha. Mất O(k) mỗi truy vấn; với cây dạng chuỗi dài 5·10⁴ và 5·10⁴ truy vấn thì tới khoảng 2.5·10⁹ bước, quá chậm.
- **Cực đoan bên kia:** lưu sẵn tổ tiên ở mọi khoảng cách cho mọi nút. Truy vấn O(1) nhưng bộ nhớ O(n²), không chấp nhận được.
- **Câu hỏi then chốt:** có cách nào lưu **ít** bước nhảy mà vẫn ghép được **mọi** khoảng cách? Có: mọi số `k` đều là tổng của các lũy thừa 2 khác nhau (chính là biểu diễn nhị phân của `k`). Nếu mỗi nút biết tổ tiên cách nó 1, 2, 4, 8, ... bước, thì đi `k` bước chỉ cần một lần nhảy cho mỗi bit 1 của `k`, tức O(log k) lần nhảy.
- **Xây bảng nhảy thế nào?** Nhảy `2^j` bước bằng hai lần nhảy `2^(j-1)` bước: `up[j][v] = up[j-1][ up[j-1][v] ]`. Mỗi tầng được tính từ tầng ngay dưới, nên toàn bộ bảng là một quy hoạch động O(n log n).
- Đây là kỹ thuật **nâng nhị phân (binary lifting)**: đánh đổi O(n log n) bộ nhớ và tiền xử lý để mỗi truy vấn chỉ còn O(log n).
- Chi tiết nhỏ: -1 là "điểm hút". Nhảy từ -1 đi đâu cũng vẫn là -1, nên các trường hợp "đi quá gốc" tự động cho kết quả đúng mà không cần biết độ sâu.

### Kiến thức cần có trước

- Biểu diễn mảng cha của cây, duyệt từ nút lên gốc.
- Biểu diễn nhị phân và thao tác bit: `k & 1`, `k >> 1`.
- Quy hoạch động theo tầng (tầng `j` tính từ tầng `j - 1`).
- Bài cây cơ bản về tổ tiên: [236. Lowest Common Ancestor of a Binary Tree](13-cay-nhi-phan.md#p0236).

### Ý tưởng và sơ đồ

Cây ví dụ với mảng cha `[-1, 0, 0, 1, 1, 2, 2]`: nút 0 là gốc, 1 và 2 là con của 0, 3 và 4 là con của 1, 5 và 6 là con của 2.

```mermaid
flowchart TD
    N0["0 (gốc)"] --> N1["1"]
    N0 --> N2["2"]
    N1 --> N3["3"]
    N1 --> N4["4"]
    N2 --> N5["5"]
    N2 --> N6["6"]
```

Bảng nhảy của nút 5: `up[0][5] = 2` (nhảy 1 bước), `up[1][5] = up[0][2] = 0` (nhảy 2 bước), `up[2][5] = up[1][0] = -1` (nhảy 4 bước).

Truy vấn tổng quát trên một chuỗi dài, ví dụ `k = 13 = 8 + 4 + 1` (nhị phân `1101`): chỉ ba lần nhảy thay vì 13 bước.

```mermaid
flowchart LR
    V["Nút v"] -- "bit 0 = 1<br/>nhảy 1" --> A["tổ tiên cách 1"]
    A -- "bit 1 = 0<br/>bỏ qua" --> A2["vẫn ở đó"]
    A2 -- "bit 2 = 1<br/>nhảy 4" --> B["tổ tiên cách 5"]
    B -- "bit 3 = 1<br/>nhảy 8" --> C(["tổ tiên cách 13"])
```

Cách một tầng của bảng được dựng từ tầng dưới:

```mermaid
flowchart LR
    X["v"] -- "up[j-1]: 2^(j-1) bước" --> Y["w = up[j-1][v]"]
    Y -- "up[j-1]: 2^(j-1) bước" --> Z["up[j][v] = up[j-1][w]<br/>tổng 2^j bước"]
```

### Các bước giải

1. Gọi `L` là số bit của `n` (không đường đi nào dài quá `n - 1` bước, nên không cần nhảy xa hơn `2^(L-1)`).
2. `up[0] = parent`. Với `j = 1..L-1`: `up[j][v] = -1` nếu `up[j-1][v] = -1`, ngược lại `up[j][v] = up[j-1][up[j-1][v]]`.
3. Truy vấn `(node, k)`: duyệt các bit của `k` từ thấp lên cao với chỉ số `j`; nếu bit bật thì `node = up[j][node]`.
4. Dừng sớm khi `node = -1`. Nếu `k` còn bit ở tầng `≥ L` thì trả về -1.
5. Trả về `node`.

### Độ phức tạp

- **Thời gian:** O(n log n) để dựng bảng; O(log n) cho mỗi truy vấn.
- **Bộ nhớ:** O(n log n) cho bảng nhảy.

### Sau bài này bạn nên biết

- **Nâng nhị phân** áp dụng cho mọi "hàm kế tiếp" (mỗi phần tử trỏ đến đúng một phần tử khác): tổ tiên trong cây, đi theo hoán vị, đồ thị hàm. Câu hỏi "đi `k` bước thì tới đâu" luôn giải được trong O(log k).
- Mẫu tư duy: **phân rã `k` theo bit** và lưu sẵn kết quả cho các lũy thừa của 2, giống lũy thừa nhanh (`x^k` bằng bình phương liên tiếp).
- Thứ tự các lần nhảy không quan trọng vì chúng cộng dồn khoảng cách; ở đây duyệt bit từ thấp lên cao cho tiện.
- Bảng dựng **theo tầng** (mọi nút ở tầng `j - 1` trước tầng `j`) nên không phụ thuộc thứ tự đánh số nút: cha không nhất thiết có số nhỏ hơn con.
- Nền tảng cho tìm **tổ tiên chung thấp nhất (LCA)** trong O(log n): đưa hai nút về cùng độ sâu rồi cùng nhảy lên.

### Bài nâng cao gợi ý

- [236. Lowest Common Ancestor of a Binary Tree](13-cay-nhi-phan.md#p0236): tìm tổ tiên chung; với nhiều truy vấn, nâng nhị phân là cách tăng tốc chuẩn.
- [2836. Maximize Value of Function in a Ball Passing Game](10-quy-hoach-dong.md#p2836): nâng nhị phân trên đồ thị hàm, vừa nhảy vừa cộng dồn giá trị.
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846): kết hợp LCA bằng nâng nhị phân với đếm tần suất trên đường đi.

### Bài liên quan (cùng tag)

- [3585. Find Weighted Median Node in Tree](13-cay-nhi-phan.md#p3585) (Binary Search, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [297. Serialize and Deserialize Binary Tree](#p0297) (Breadth-First Search, Depth-First Search, Design, Tree)
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Breadth-First Search, Depth-First Search, Design, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](13-cay-nhi-phan.md#p0865) (Binary Lifting, Breadth-First Search, Depth-First Search, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](13-cay-nhi-phan.md#p1123) (Binary Lifting, Breadth-First Search, Depth-First Search, Tree)
- [1261. Find Elements in a Contaminated Binary Tree](13-cay-nhi-phan.md#p1261) (Breadth-First Search, Depth-First Search, Design, Tree)

---

## <a id="p1600"></a>1600. Throne Inheritance

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/throne-inheritance/) · [Lời giải 4 ngôn ngữ](../../medium/1600-throne-inheritance/) · **[▶ Xem hoạt hình](../../medium/1600-throne-inheritance/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp quản lý dòng dõi hoàng gia: ghi nhận việc một người sinh thêm con (đứa con nhỏ nhất), ghi nhận một người qua đời, và khi được hỏi thì trả về danh sách những người **còn sống** theo thứ tự kế vị. Thứ tự bắt đầu từ nhà vua; sau mỗi người là lần lượt các con của họ từ lớn tới nhỏ, mỗi người con kéo theo toàn bộ hậu duệ của mình trước khi tới anh chị em kế tiếp.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
ThroneInheritance(kingName: string)
birth(parentName: string, childName: string)
death(name: string)
getInheritanceOrder() → string[]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
ThroneInheritance("king")
birth("king", "andy")
birth("king", "bob")
birth("king", "catherine")
birth("andy", "matthew")
birth("bob", "alex")
birth("bob", "asha")
getInheritanceOrder() → ["king", "andy", "matthew", "bob", "alex", "asha", "catherine"]
death("bob")
getInheritanceOrder() → ["king", "andy", "matthew", "alex", "asha", "catherine"]
```

### Giải thích ví dụ

Các con của `king` theo thứ tự là `andy`, `bob`, `catherine`. Hậu duệ đi ngay sau cha mẹ, nên `matthew` đứng sau `andy`, còn `alex` và `asha` đứng sau `bob` và trước `catherine`. Khi `bob` qua đời, chỉ tên `bob` biến mất khỏi danh sách; hai người con vẫn giữ nguyên vị trí kế vị.

### Giới hạn

- `1 ≤ kingName.length, parentName.length, childName.length, name.length ≤ 15`
- `kingName`, `parentName`, `childName` và `name` chỉ gồm chữ cái tiếng Anh viết thường
- Tất cả các đối số `childName` và `kingName` đôi một khác nhau
- Mọi đối số `name` của `death` đều đã được truyền trước đó vào hàm khởi tạo hoặc làm `childName` cho `birth`
- Với mỗi lệnh gọi `birth(parentName, childName)`, đảm bảo `parentName` còn sống
- Có tối đa `10⁵` lệnh gọi `birth` và `death`
- Có tối đa `10` lệnh gọi `getInheritanceOrder`

### Cách nghĩ

- **Ngây thơ:** duy trì sẵn danh sách thứ tự kế vị và chèn người mới vào đúng chỗ mỗi lần có ai sinh ra. Tìm chỗ chèn và chèn vào giữa danh sách đều tốn O(N) mỗi lần, và phải tự xử lý quy tắc thứ tự rất rối.
- **Nhận ra cấu trúc:** quy tắc "một người, rồi lần lượt từng con kèm cả nhánh của con đó" chính là **duyệt tiền thứ tự (preorder)** trên cây gia phả, với các con được giữ theo thứ tự sinh.
- **Thao tác nào nhiều, thao tác nào ít?** Sinh và mất xảy ra rất nhiều, còn yêu cầu xuất danh sách thì ít. Vậy hãy làm cho `birth` và `death` rẻ (O(1)) và chỉ duyệt cây khi được hỏi.
- **Xử lý cái chết thông minh:** người mất không làm thay đổi hình dạng cây; con cháu của họ vẫn giữ nguyên vị trí. Do đó chỉ cần **đánh dấu** người đó trong một tập `dead` và **bỏ qua** khi duyệt. Đây là kỹ thuật **xóa lười** (lazy deletion).

### Kiến thức cần có trước

- Bảng băm ánh xạ tên sang danh sách con.
- Duyệt tiền thứ tự cây (cây nhị phân: [144. Binary Tree Preorder Traversal](13-cay-nhi-phan.md#p0144); cây nhiều con: [589. N-ary Tree Preorder Traversal](13-cay-nhi-phan.md#p0589)).
- Dùng ngăn xếp tường minh thay cho đệ quy.

### Ý tưởng và sơ đồ

Cây gia phả trong ví dụ mẫu (con xếp từ trái sang phải theo thứ tự sinh):

```mermaid
flowchart TD
    K["king"] --> A["andy"]
    K --> B["bob (đã mất)"]
    K --> C["catherine"]
    A --> M["matthew"]
    B --> X["alex"]
    B --> Y["asha"]
```

Duyệt tiền thứ tự cho `king, andy, matthew, bob, alex, asha, catherine`; bỏ `bob` vì đã mất, còn lại `king, andy, matthew, alex, asha, catherine`. Lưu ý `alex` và `asha` vẫn đứng đúng chỗ của nhánh `bob`.

Duyệt bằng ngăn xếp: đẩy các con theo thứ tự **ngược** (nhỏ nhất trước) để con lớn nhất nằm trên đỉnh và được lấy ra trước.

```mermaid
flowchart TD
    S["stack = [king]"] --> Q{"stack rỗng?"}
    Q -- "Chưa" --> P["person = pop()"]
    P --> D{"person trong dead?"}
    D -- "Không" --> ADD["Thêm person vào kết quả"]
    D -- "Có" --> PUSH
    ADD --> PUSH["Đẩy các con của person<br/>từ nhỏ nhất tới lớn nhất"]
    PUSH --> Q
    Q -- "Rồi" --> R(["Trả về kết quả"])
```

### Các bước giải

1. Hàm khởi tạo: lưu tên vua, tạo danh sách con rỗng cho vua, tập `dead` rỗng.
2. `birth(parent, child)`: thêm `child` vào cuối danh sách con của `parent`, tạo danh sách con rỗng cho `child`.
3. `death(name)`: thêm `name` vào `dead`.
4. `getInheritanceOrder()`: duyệt tiền thứ tự bằng ngăn xếp từ vua, thêm mọi người không có trong `dead`.

### Độ phức tạp

- **Thời gian:** `birth` và `death` O(1); `getInheritanceOrder` O(N) với N là số người từng được sinh ra.
- **Bộ nhớ:** O(N) cho cây, tập `dead` và ngăn xếp.

### Sau bài này bạn nên biết

- Đọc kỹ quy tắc thứ tự; nhiều quy tắc "nghe như đặc thù" thực chất là một phép duyệt cây quen thuộc.
- Thiết kế theo **tần suất thao tác**: làm thao tác thường xuyên thật rẻ, dồn chi phí vào thao tác hiếm.
- **Xóa lười**: khi xóa không làm đổi cấu trúc của phần còn lại, chỉ cần đánh dấu và bỏ qua.
- Cây có thể rất sâu (một chuỗi con một), nên ngăn xếp tường minh an toàn hơn đệ quy trước nguy cơ tràn ngăn xếp.

### Bài nâng cao gợi ý

- [589. N-ary Tree Preorder Traversal](13-cay-nhi-phan.md#p0589): duyệt tiền thứ tự cây nhiều con, đúng phép duyệt dùng ở đây.
- [146. LRU Cache](#p0146): một bài thiết kế kinh điển khác, kết hợp bảng băm với danh sách liên kết.
- [1472. Design Browser History](#p1472): thiết kế lớp với thao tác thêm, lùi, tiến hiệu quả.

### Bài liên quan (cùng tag)

- [1261. Find Elements in a Contaminated Binary Tree](13-cay-nhi-phan.md#p1261) (Depth-First Search, Design, Hash Table, Tree)
- [1993. Operations on Tree](#p1993) (Depth-First Search, Design, Hash Table, Tree)
- [297. Serialize and Deserialize Binary Tree](#p0297) (Depth-First Search, Design, Tree)
- [341. Flatten Nested List Iterator](#p0341) (Depth-First Search, Design, Tree)
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Depth-First Search, Design, Tree)
- [508. Most Frequent Subtree Sum](13-cay-nhi-phan.md#p0508) (Depth-First Search, Hash Table, Tree)

---

## <a id="p1603"></a>1603. Design Parking System

**Độ khó:** Dễ · **Tag:** Design, Simulation, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/design-parking-system/) · [Lời giải 4 ngôn ngữ](../../easy/1603-design-parking-system/) · **[▶ Xem hoạt hình](../../easy/1603-design-parking-system/animation.html)**

### Bài toán hỏi gì

Thiết kế một bãi đỗ xe có sẵn số chỗ cố định cho ba cỡ xe: lớn, vừa, nhỏ. Mỗi lần có xe đến (biết cỡ), trả lời xe đó có đỗ được không, và nếu được thì chiếm một chỗ đúng cỡ của nó.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
ParkingSystem(big: int, medium: int, small: int)
addCar(carType: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
ParkingSystem(1, 1, 0)
addCar(1) → true
addCar(2) → true
addCar(3) → false
addCar(1) → false
```

### Giải thích ví dụ

Bãi có 1 chỗ lớn, 1 chỗ vừa và 0 chỗ nhỏ. Xe lớn và xe vừa đầu tiên đều vào được. Xe nhỏ bị từ chối vì không có chỗ nhỏ, và xe lớn thứ hai cũng bị từ chối vì chỗ lớn duy nhất đã có xe.

### Giới hạn

- `0 ≤ big, medium, small ≤ 1000`
- `carType` là `1`, `2` hoặc `3`
- Có tối đa `1000` lệnh gọi `addCar`

### Cách nghĩ

- **Xác định trạng thái tối thiểu:** xe không bao giờ rời bãi và mỗi xe chỉ đỗ vào chỗ đúng cỡ. Vậy ta không cần biết xe nào đỗ ở đâu, chỉ cần biết **mỗi cỡ còn bao nhiêu chỗ trống**: ba con đếm độc lập.
- **Thao tác:** xe đến thì nhìn con đếm của cỡ đó; còn chỗ thì giảm 1 và trả `true`, hết chỗ thì trả `false`.
- **Mẹo nhỏ cho mã gọn:** loại xe đã là số 1, 2, 3, nên dùng mảng `free = [0, big, medium, small]` và lấy chính loại xe làm chỉ số. Không cần chuỗi `if/else` theo từng cỡ.
- Bài dễ, nhưng bài học quan trọng của dạng "thiết kế" là: **chỉ lưu những gì các thao tác thật sự cần**.

### Kiến thức cần có trước

- Lớp (class), hàm khởi tạo và thuộc tính trong ngôn ngữ bạn dùng.
- Mảng và truy cập theo chỉ số.

### Ý tưởng và sơ đồ

Ví dụ bãi có 1 chỗ lớn, 1 chỗ vừa, 0 chỗ nhỏ; lần lượt đến xe cỡ 1, 2, 3, 1:

```mermaid
flowchart LR
    S["free = [0, 1, 1, 0]"] --> A["addCar(1): còn 1<br/>→ true, free[1] = 0"]
    A --> B["addCar(2): còn 1<br/>→ true, free[2] = 0"]
    B --> C["addCar(3): còn 0<br/>→ false"]
    C --> D["addCar(1): còn 0<br/>→ false"]
```

Logic của một lần gọi:

```mermaid
flowchart TD
    X["addCar(carType)"] --> Q{"free[carType] > 0?"}
    Q -- "Có" --> Y["free[carType] -= 1"] --> T(["Trả về true"])
    Q -- "Không" --> F(["Trả về false"])
```

### Các bước giải

1. Hàm khởi tạo lưu `free = [0, big, medium, small]`.
2. `addCar(carType)`: nếu `free[carType] == 0` thì trả về `false`.
3. Ngược lại giảm `free[carType]` đi 1 và trả về `true`.

### Độ phức tạp

- **Thời gian:** O(1) cho mỗi thao tác.
- **Bộ nhớ:** O(1), chỉ ba con đếm.

### Sau bài này bạn nên biết

- Với bài thiết kế, hãy bắt đầu bằng câu hỏi: **trạng thái nhỏ nhất đủ để trả lời mọi thao tác là gì?**
- Khi khóa là số nguyên nhỏ liên tiếp, **mảng thay cho bảng băm hoặc chuỗi if** giúp mã ngắn và nhanh.
- Nếu đề mở rộng (xe rời bãi, xe nhỏ được đỗ chỗ lớn), con đếm vẫn là nền, chỉ thêm thao tác tăng lại hoặc quy tắc ưu tiên chỗ nhỏ nhất vừa.

### Bài nâng cao gợi ý

- [705. Design HashSet](#p0705): thiết kế cấu trúc dữ liệu từ mảng, cần nghĩ về phân bố khóa.
- [1381. Design a Stack With Increment Operation](07-ngan-xep.md#p1381): thiết kế với một thao tác "lạ", cần chọn trạng thái khéo.
- [1396. Design Underground System](#p1396): thiết kế với nhiều bảng băm phối hợp.

### Bài liên quan (cùng tag)

- [900. RLE Iterator](#p0900) (Counting, Design)
- [2013. Detect Squares](#p2013) (Counting, Design)
- [2043. Simple Bank System](#p2043) (Design, Simulation)
- [2069. Walking Robot Simulation II](#p2069) (Design, Simulation)
- [2296. Design a Text Editor](#p2296) (Design, Simulation)
- [2502. Design Memory Allocator](#p2502) (Design, Simulation)

---

## <a id="p1622"></a>1622. Fancy Sequence

**Độ khó:** Khó · **Tag:** Math, Design, Segment Tree, Number Theory, Fermat's Little Theorem · [Đề bài trên LeetCode](https://leetcode.com/problems/fancy-sequence/) · [Lời giải 4 ngôn ngữ](../../hard/1622-fancy-sequence/) · **[▶ Xem hoạt hình](../../hard/1622-fancy-sequence/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp `Fancy` giữ một dãy số nguyên với bốn thao tác: thêm một số vào cuối, cộng một hằng số vào **mọi** phần tử, nhân **mọi** phần tử với một hằng số (từ 1 đến 100), và đọc giá trị tại một chỉ số theo modulo 10⁹ + 7 (trả về -1 nếu chỉ số chưa tồn tại).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Fancy()
append(val: int)
addAll(inc: int)
multAll(m: int)
getIndex(idx: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Fancy()
append(2)
addAll(3)
append(7)
multAll(2)
getIndex(0) → 10
addAll(3)
append(10)
multAll(2)
getIndex(0) → 26
getIndex(1) → 34
getIndex(2) → 20
```

### Giải thích ví dụ

Số 2 được cộng 3 rồi nhân 2 nên `getIndex(0)` trả về 10; số 7 thêm sau lệnh cộng nên chỉ được nhân, thành 14. Sau `addAll(3)` dãy là `[13, 17]`, thêm 10 rồi nhân 2 thành `[26, 34, 20]`, khớp với ba lần đọc cuối.

### Giới hạn

- `1 ≤ val, inc, m ≤ 100`
- `0 ≤ idx ≤ 10⁵`
- Có tổng cộng tối đa `10⁵` lệnh gọi `append`, `addAll`, `multAll` và `getIndex`

### Cách nghĩ

- **Ngây thơ:** mỗi lần `addAll` hoặc `multAll` thì duyệt cả dãy để cập nhật. Với 10⁵ thao tác và dãy dài 10⁵ phần tử, đó là 10¹⁰ phép tính, quá chậm.
- **Cập nhật lười:** thay vì sửa từng phần tử, hãy ghi lại "phép biến đổi đã áp dụng" và chỉ tính giá trị thật khi được hỏi. Câu hỏi then chốt: chuỗi các phép cộng và nhân trông như thế nào khi gộp lại?
- **Quan sát:** cộng `c` là ánh xạ `v → v + c`, nhân `m` là `v → m · v`. Cả hai đều là **hàm affine** `v → a·v + b`, và hợp của hai hàm affine vẫn là hàm affine. Vậy toàn bộ lịch sử thao tác gói gọn trong **một cặp (a, b)**: `addAll(c)` biến (a, b) thành (a, b + c), `multAll(m)` biến thành (a·m, b·m).
- **Vướng mắc:** phần tử thêm vào **sau** không được chịu các phép biến đổi xảy ra **trước** nó. Cách đơn giản là mỗi phần tử nhớ cặp (a, b) lúc nó được thêm vào, rồi khi đọc thì "trừ" phần đã có. Cách gọn hơn: khi thêm `val`, ta lưu số `x` sao cho hàm hiện tại biến `x` thành `val`, tức `x = (val - b) · a⁻¹`. Về sau, giá trị thật luôn là `a·x + b` với cặp (a, b) **lúc đọc**.
- **Phép chia trong modulo:** 10⁹ + 7 là số nguyên tố và mỗi hệ số nhân từ 1 đến 100 nên `a` không bao giờ chia hết cho modulo, nghịch đảo luôn tồn tại (định lý Fermat nhỏ). Để `append` cũng O(1), ta giữ sẵn `a⁻¹` và nhân thêm nghịch đảo của `m` (tính trước cho 1..100) mỗi lần `multAll`.
- Một hướng khác là cây phân đoạn với lazy propagation, nhưng cặp affine toàn cục đơn giản và nhanh hơn nhiều.

### Kiến thức cần có trước

- Số học modulo, lũy thừa nhanh ([50. Pow(x, n)](05-toan-va-bit.md#p0050)) và nghịch đảo modulo qua định lý Fermat nhỏ.
- Hàm affine và phép hợp hàm.
- Ý tưởng cập nhật lười (lazy) trong thiết kế cấu trúc dữ liệu.

### Ý tưởng và sơ đồ

Trạng thái gồm danh sách `stored` và cặp toàn cục (a, b). Mỗi thao tác chỉ chạm vào vài biến:

```mermaid
flowchart TD
    OP{"Thao tác?"} -- "append(val)" --> AP["stored.push((val - b) · a⁻¹)"]
    OP -- "addAll(c)" --> AD["b = b + c"]
    OP -- "multAll(m)" --> MU["a = a · m, b = b · m<br/>a⁻¹ = a⁻¹ · inv[m]"]
    OP -- "getIndex(i)" --> GI{"i < số phần tử?"}
    GI -- "Có" --> RV(["a · stored[i] + b"])
    GI -- "Không" --> NEG(["-1"])
```

Dò ví dụ mẫu (bỏ qua modulo vì số nhỏ):

```mermaid
flowchart LR
    S1["append(2)<br/>(a,b)=(1,0), lưu 2"] --> S2["addAll(3)<br/>(1,3)"]
    S2 --> S3["append(7)<br/>lưu (7-3)/1 = 4"]
    S3 --> S4["multAll(2)<br/>(2,6)"]
    S4 --> S5["getIndex(0)<br/>2·2 + 6 = 10"]
    S5 --> S6["addAll(3), append(10)<br/>(2,9), lưu (10-9)/2 = 1/2"]
    S6 --> S7["multAll(2): (4,18)<br/>chỉ số 0,1,2 → 26, 34, 20"]
```

Giá trị "1/2" thực chất là nghịch đảo của 2 theo modulo; nó sống trong số học modulo chứ không phải số thực, và khi nhân lại với `a = 4` ta được đúng `2 + 18 = 20`.

### Các bước giải

1. Tính trước `inv[m] = m^(p-2) mod p` cho m = 1..100.
2. Khởi tạo `stored = []`, `a = 1`, `b = 0`, `invA = 1`.
3. `append(val)`: thêm `(val - b) · invA mod p`.
4. `addAll(c)`: `b = (b + c) mod p`.
5. `multAll(m)`: `a = a·m`, `b = b·m`, `invA = invA · inv[m]` (đều mod p).
6. `getIndex(i)`: nếu `i` ngoài phạm vi trả -1, ngược lại trả `(a · stored[i] + b) mod p`.
7. Trong JavaScript/TypeScript, phép nhân hai số gần 10⁹ vượt 2⁵³, nên tách một thừa số thành hai nửa 16 bit để nhân chính xác.

### Độ phức tạp

- **Thời gian:** O(1) cho mỗi thao tác, cộng O(100 · log p) một lần để lập bảng nghịch đảo.
- **Bộ nhớ:** O(n) cho các giá trị đã lưu.

### Sau bài này bạn nên biết

- Khi mọi phần tử chịu cùng một phép biến đổi, hãy giữ **một phép biến đổi toàn cục** thay vì cập nhật từng phần tử.
- Phần tử thêm sau được "chuẩn hóa ngược" bằng **phép biến đổi nghịch đảo**; điều này đòi hỏi phép biến đổi khả nghịch (ở đây nhờ modulo nguyên tố và hệ số khác 0).
- Hàm affine đóng với phép hợp: đây cũng là "nhãn lười" kinh điển của cây phân đoạn có cả cộng và nhân trên đoạn.
- Cẩn thận tràn số: trong JS phải dùng `BigInt` hoặc tách nhân; trong C# dùng `long` và lấy modulo sau mỗi phép nhân.

### Bài nâng cao gợi ý

- [50. Pow(x, n)](05-toan-va-bit.md#p0050): lũy thừa nhanh, nền tảng để tính nghịch đảo modulo.
- [372. Super Pow](05-toan-va-bit.md#p0372): lũy thừa modulo với số mũ rất lớn.
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307): bước đầu với cây phân đoạn; hướng mở rộng tự nhiên là cập nhật cộng/nhân trên đoạn bằng nhãn lười.
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): một dạng khác của cập nhật hàng loạt nhưng chỉ tính khi cần (mảng hiệu).

### Bài liên quan (cùng tag)

- [1735. Count Ways to Make Array With Product](05-toan-va-bit.md#p1735) (Fermat's Little Theorem, Math, Number Theory)
- [2338. Count the Number of Ideal Arrays](05-toan-va-bit.md#p2338) (Fermat's Little Theorem, Math, Number Theory)
- [3569. Maximize Count of Distinct Primes After Split](18-mang-cong-don-va-cay-fenwick.md#p3569) (Math, Number Theory, Segment Tree)
- [3605. Minimum Stability Factor of Array](08-tim-kiem-nhi-phan.md#p3605) (Math, Number Theory, Segment Tree)
- [3901. Good Subsequence Queries](05-toan-va-bit.md#p3901) (Math, Number Theory, Segment Tree)
- [204. Count Primes](05-toan-va-bit.md#p0204) (Math, Number Theory)

---

## <a id="p1656"></a>1656. Design an Ordered Stream

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Design, Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/design-an-ordered-stream/) · [Lời giải 4 ngôn ngữ](../../easy/1656-design-an-ordered-stream/) · **[▶ Xem hoạt hình](../../easy/1656-design-an-ordered-stream/animation.html)**

### Bài toán hỏi gì

Thiết kế một "dòng chảy có thứ tự": có `n` cặp (id, giá trị) với id từ 1 đến `n`, được đưa vào theo thứ tự lộn xộn, mỗi id đúng một lần. Sau mỗi lần chèn, trả về khối giá trị dài nhất có thể "nhả ra" theo đúng thứ tự id, bắt đầu từ id nhỏ nhất chưa được nhả.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
OrderedStream(n: int)
insert(idKey: int, value: string) → string[]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
OrderedStream(5)
insert(3, "ccccc") → []
insert(1, "aaaaa") → ["aaaaa"]
insert(2, "bbbbb") → ["bbbbb", "ccccc"]
insert(5, "eeeee") → []
insert(4, "ddddd") → ["ddddd", "eeeee"]
```

### Giải thích ví dụ

Chèn id 3 khi id 1 chưa tới nên chưa nhả được gì. Id 1 tới thì nhả ngay `"aaaaa"`, còn id 2 tới thì nhả luôn cả `"bbbbb"` lẫn `"ccccc"` đang chờ. Tương tự, id 5 phải đợi id 4 rồi hai giá trị ra cùng lúc.

### Giới hạn

- `1 ≤ n ≤ 1000`
- `1 ≤ idKey ≤ n`
- `value.length = 5`
- `value` chỉ gồm chữ cái viết thường
- Mỗi lệnh gọi `insert` có một `idKey` khác nhau
- Có đúng `n` lệnh gọi `insert`

### Cách nghĩ

- **Ngây thơ:** sau mỗi lần chèn, quét lại từ id 1 để tìm đoạn liên tiếp đã có giá trị. Mỗi lần chèn tốn O(n), tổng O(n²), và còn phải nhớ đoạn nào đã trả về rồi.
- **Câu hỏi then chốt:** sau một lần chèn, điều gì có thể thay đổi? Chỉ một thứ: ô ngay tại "vạch xuất phát" (id nhỏ nhất chưa nhả) có thể vừa được lấp. Nếu ô đó vẫn trống thì không nhả được gì, dù các ô phía sau đã đầy.
- Vậy chỉ cần một **con trỏ** `ptr` chỉ vào vạch xuất phát. Khi ô dưới con trỏ đầy, nhả nó ra và đẩy con trỏ tới, lặp cho tới khi gặp ô trống.
- Id nằm gọn trong khoảng 1..n nên một **mảng** đánh chỉ số theo id là đủ, không cần bảng băm.
- Con trỏ chỉ đi tới, không bao giờ lùi, nên tổng số bước của mọi lần gọi là n: đây là lập luận **khấu hao** (amortized).

### Kiến thức cần có trước

- Mảng và truy cập theo chỉ số.
- Ý tưởng thiết kế lớp với trạng thái bên trong (xem [146. LRU Cache](#p0146) cho một bài thiết kế kinh điển).
- Phân tích khấu hao: một vòng `while` bên trong vẫn có thể cho tổng chi phí tuyến tính.

### Ý tưởng và sơ đồ

Với `n = 5` và thứ tự chèn id 3, 1, 2, 5, 4:

```mermaid
flowchart TD
    A["chèn id 3<br/>ptr = 1, ô 1 trống"] --> RA(["trả về []"])
    RA --> B["chèn id 1<br/>ô 1 đầy, ô 2 trống"]
    B --> RB(["trả về [v1], ptr = 2"])
    RB --> C["chèn id 2<br/>ô 2, 3 đầy, ô 4 trống"]
    C --> RC(["trả về [v2, v3], ptr = 4"])
    RC --> D["chèn id 5<br/>ô 4 trống"]
    D --> RD(["trả về []"])
    RD --> E["chèn id 4<br/>ô 4, 5 đầy"]
    E --> RE(["trả về [v4, v5], ptr = 6"])
```

Logic của mỗi lần `insert`:

```mermaid
flowchart LR
    S["slots[id] = value"] --> Q{"ptr ≤ n và<br/>slots[ptr] đã có?"}
    Q -- "Có" --> P["thêm slots[ptr] vào kết quả<br/>ptr = ptr + 1"] --> Q
    Q -- "Không" --> R(["trả về khối đã gom"])
```

### Các bước giải

1. Khởi tạo mảng `slots` kích thước `n + 1` (dùng chỉ số 1..n) và `ptr = 1`.
2. `insert(id, value)`: gán `slots[id] = value`.
3. Trong khi `ptr ≤ n` và `slots[ptr]` có giá trị: thêm vào kết quả, tăng `ptr`.
4. Trả về danh sách vừa gom (có thể rỗng).

### Độ phức tạp

- **Thời gian:** O(1) khấu hao mỗi lần chèn; tổng O(n) vì con trỏ chỉ tiến, mỗi ô được nhả đúng một lần.
- **Bộ nhớ:** O(n) cho mảng ô.

### Sau bài này bạn nên biết

- Khi khóa là số nguyên trong khoảng nhỏ, liên tục, **mảng thay cho bảng băm** vừa nhanh vừa đơn giản.
- Mẫu **"con trỏ chỉ tiến"**: vòng lặp lồng trông như O(n²) nhưng tổng số bước bị chặn bởi n. Đây là cùng tinh thần với cửa sổ trượt.
- Cẩn thận lệch một (off-by-one): id bắt đầu từ 1, nên cấp phát `n + 1` ô hoặc trừ 1 khi truy cập.
- Trong bài thiết kế, hãy hỏi "trạng thái tối thiểu cần nhớ là gì?": ở đây chỉ là các ô và một con trỏ.

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): thiết kế bộ nhớ đệm LRU, phối hợp bảng băm và danh sách liên kết đôi.
- [295. Find Median from Data Stream](#p0295): một dòng dữ liệu khác, cần hai đống để trả lời trung vị.
- [1670. Design Front Middle Back Queue](#p1670): bài thiết kế hàng đợi với thao tác ở giữa, rèn cách giữ cân bằng trạng thái.

### Bài liên quan (cùng tag)

- [2013. Detect Squares](#p2013) (Array, Data Stream, Design, Hash Table)
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Data Stream, Design, Hash Table)
- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Hash Table)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Hash Table)
- [705. Design HashSet](#p0705) (Array, Design, Hash Table)
- [706. Design HashMap](#p0706) (Array, Design, Hash Table)

---

## <a id="p1670"></a>1670. Design Front Middle Back Queue

**Độ khó:** Trung bình · **Tag:** Array, Linked List, Design, Queue, Doubly-Linked List, Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/design-front-middle-back-queue/) · [Lời giải 4 ngôn ngữ](../../medium/1670-design-front-middle-back-queue/) · **[▶ Xem hoạt hình](../../medium/1670-design-front-middle-back-queue/animation.html)**

### Bài toán hỏi gì

Thiết kế một hàng đợi cho phép thêm và lấy phần tử ở **ba chỗ**: đầu, cuối và giữa. Khi số phần tử chẵn thì có hai vị trí "giữa", và ta luôn chọn vị trí gần đầu hơn. Lấy từ hàng đợi rỗng thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
FrontMiddleBackQueue()
pushFront(val: int)
pushMiddle(val: int)
pushBack(val: int)
popFront() → int
popMiddle() → int
popBack() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
FrontMiddleBackQueue()
pushFront(1)
pushBack(2)
pushMiddle(3)
pushMiddle(4)
popFront() → 1
popMiddle() → 3
popMiddle() → 4
popBack() → 2
popFront() → -1
```

### Giải thích ví dụ

Sau bốn lệnh thêm, hàng đợi là `[1, 4, 3, 2]`: số 4 chèn vào giữa `[1, 3, 2]` nên đứng trước 3. Lấy đầu được 1, còn `[4, 3, 2]` nên phần tử giữa là 3. Còn `[4, 2]` có hai vị trí giữa, chọn vị trí gần đầu là 4. Lấy cuối được 2, lần lấy tiếp theo hàng đợi đã rỗng nên trả về -1.

### Giới hạn

- `1 ≤ val ≤ 10⁹`
- Có tổng cộng tối đa `1000` lệnh gọi `pushFront`, `pushMiddle`, `pushBack`, `popFront`, `popMiddle` và `popBack`

### Cách nghĩ

- **Ngây thơ:** dùng một mảng, chèn hoặc xóa ở chỉ số giữa. Mỗi thao tác ở giữa (và ở đầu) phải dịch cả nửa mảng, tốn O(n).
- **Câu hỏi then chốt:** cấu trúc nào làm thao tác ở **hai đầu** rẻ? Hàng đợi hai đầu (deque). Vậy làm sao biến "giữa" thành "một đầu"? Bằng cách **cắt hàng đợi làm đôi ngay tại giữa**: nửa trái `left` và nửa phải `right`. Khi đó "giữa" chính là đuôi của `left` hoặc đầu của `right`.
- Để biết chính xác giữa nằm ở đâu, ta giữ một **bất biến về kích thước**: `left` chứa `⌊n/2⌋` phần tử đầu, `right` chứa `⌈n/2⌉` phần tử còn lại, tức `len(right) - len(left)` luôn là 0 hoặc 1.
- Với bất biến này:
  - chèn vào giữa (chỉ số `⌊n/2⌋`): nếu hai nửa bằng nhau thì đặt vào đầu `right`, ngược lại đặt vào đuôi `left`;
  - lấy ở giữa (chỉ số `⌊(n-1)/2⌋`): nếu hai nửa bằng nhau thì lấy đuôi `left`, ngược lại lấy đầu `right`.
- Thao tác ở đầu và cuối có thể làm lệch bất biến một đơn vị; chuyển **một** phần tử qua đường cắt là cân bằng lại. Ý tưởng "hai nửa cân bằng" này giống bài tìm trung vị của luồng dữ liệu, chỉ khác là ở đây thứ tự là thứ tự vị trí, không phải thứ tự giá trị.

### Kiến thức cần có trước

- Hàng đợi hai đầu: Python `collections.deque`, C# `LinkedList<T>`; JS/TS không có sẵn nên tự viết một deque nhỏ (ví dụ dùng `Map` với hai chỉ số đầu/cuối).
- Tư duy giữ **bất biến** trong bài thiết kế ([155. Min Stack](#p0155), [146. LRU Cache](#p0146)).

### Ý tưởng và sơ đồ

Theo dõi chuỗi thao tác trong ví dụ mẫu: `pushFront(1)`, `pushBack(2)`, `pushMiddle(3)`, `pushMiddle(4)`, rồi lấy ra lần lượt.

```mermaid
flowchart TD
    A["pushFront(1)<br/>left = [] · right = [1]"] --> B["pushBack(2)<br/>left = [] · right = [1, 2]<br/>lệch 2: chuyển 1 sang left<br/>left = [1] · right = [2]"]
    B --> C["pushMiddle(3): hai nửa bằng nhau<br/>đặt vào đầu right<br/>left = [1] · right = [3, 2]"]
    C --> D["pushMiddle(4): right dài hơn<br/>đặt vào đuôi left<br/>left = [1, 4] · right = [3, 2]"]
    D --> E["popFront() = 1<br/>left = [4] · right = [3, 2]"]
    E --> F["popMiddle(): right dài hơn<br/>lấy đầu right = 3"]
    F --> G["popMiddle(): hai nửa bằng nhau<br/>lấy đuôi left = 4"]
    G --> H["popBack() = 2, popFront() = -1"]
```

Hàng đợi đầy đủ ở bước D là `[1, 4, 3, 2]`: giữa phía đầu là `4`, nhưng sau `popFront` hàng còn `[4, 3, 2]` nên giữa là `3`, khớp với sơ đồ.

Quy tắc cân bằng sau mỗi thao tác ở hai đầu:

```mermaid
flowchart TD
    S{"So sánh kích thước"} -- "len(left) > len(right)" --> L["Đuôi left sang đầu right"]
    S -- "len(right) > len(left) + 1" --> R["Đầu right sang đuôi left"]
    S -- "chênh 0 hoặc 1" --> OK(["Giữ nguyên"])
```

### Các bước giải

1. Giữ hai deque `left`, `right` với `len(right) - len(left)` thuộc `{0, 1}`.
2. `pushFront`: thêm vào đầu `left`, cân bằng. `pushBack`: thêm vào cuối `right`, cân bằng.
3. `pushMiddle`: hai nửa bằng nhau thì thêm vào đầu `right`, ngược lại thêm vào đuôi `left`.
4. `popFront`: rỗng thì `-1`; lấy đầu `left` (hoặc đầu `right` nếu `left` rỗng), cân bằng.
5. `popMiddle`: rỗng thì `-1`; hai nửa bằng nhau thì lấy đuôi `left`, ngược lại lấy đầu `right`.
6. `popBack`: rỗng thì `-1`; lấy cuối `right`, cân bằng.

### Độ phức tạp

- **Thời gian:** O(1) cho mọi thao tác: mỗi lần cân bằng chỉ chuyển tối đa một phần tử.
- **Bộ nhớ:** O(n) cho n phần tử đang lưu.

### Sau bài này bạn nên biết

- Mẹo **chia đôi tại điểm cần truy cập**: một vị trí "khó" (giữa) trở thành "đầu" của một trong hai nửa.
- Chọn bất biến kích thước rõ ràng (ở đây `right` bằng hoặc hơn `left` một phần tử) rồi suy ra mọi quy tắc từ nó; đừng đoán từng trường hợp.
- Hàng đợi rỗng được nhận ra bằng `right` rỗng, vì theo bất biến `right` không bao giờ rỗng khi còn phần tử.
- Cẩn thận định nghĩa "giữa" khi số phần tử chẵn: chèn và lấy dùng hai công thức chỉ số khác nhau.

### Bài nâng cao gợi ý

- [641. Design Circular Deque](#p0641): tự xây hàng đợi hai đầu trên mảng vòng, chính là viên gạch của bài này.
- [295. Find Median from Data Stream](#p0295): cùng ý tưởng hai nửa cân bằng, nhưng theo giá trị nên dùng hai heap.
- [232. Implement Queue using Stacks](#p0232): một bài thiết kế khác ghép hai cấu trúc để có thao tác rẻ.
- [146. LRU Cache](#p0146): thiết kế kết hợp danh sách liên kết đôi với bảng băm để mọi thao tác O(1).

### Bài liên quan (cùng tag)

- [1472. Design Browser History](#p1472) (Array, Data Stream, Design, Doubly-Linked List, Linked List)
- [622. Design Circular Queue](#p0622) (Array, Design, Linked List, Queue)
- [641. Design Circular Deque](#p0641) (Array, Design, Linked List, Queue)
- [146. LRU Cache](#p0146) (Design, Doubly-Linked List, Linked List)
- [432. All O`one Data Structure](#p0432) (Design, Doubly-Linked List, Linked List)
- [460. LFU Cache](#p0460) (Design, Doubly-Linked List, Linked List)

---

## <a id="p1797"></a>1797. Design Authentication Manager

**Độ khó:** Trung bình · **Tag:** Hash Table, Linked List, Design, Doubly-Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/design-authentication-manager/) · [Lời giải 4 ngôn ngữ](../../medium/1797-design-authentication-manager/) · **[▶ Xem hoạt hình](../../medium/1797-design-authentication-manager/animation.html)**

### Bài toán hỏi gì

Thiết kế một bộ quản lý mã xác thực: mỗi mã sống trong một khoảng thời gian cố định kể từ lúc tạo hoặc gia hạn. Cần hỗ trợ tạo mã, gia hạn một mã còn hiệu lực (mã đã hết hạn hoặc không tồn tại thì bỏ qua), và đếm số mã còn hiệu lực tại một thời điểm. Mã hết hạn đúng vào thời điểm đang xét coi như đã hết hạn.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
AuthenticationManager(timeToLive: int)
generate(tokenId: string, currentTime: int)
renew(tokenId: string, currentTime: int)
countUnexpiredTokens(currentTime: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
AuthenticationManager(5)
renew("aaa", 1)
generate("aaa", 2)
countUnexpiredTokens(6) → 1
generate("bbb", 7)
renew("aaa", 8)
renew("bbb", 10)
countUnexpiredTokens(15) → 0
```

### Giải thích ví dụ

Lệnh gia hạn đầu bị bỏ qua vì `"aaa"` chưa tồn tại. Mã `"aaa"` tạo lúc 2 hết hạn lúc 7, nên tại thời điểm 6 còn 1 mã, còn lệnh gia hạn lúc 8 đã muộn. Mã `"bbb"` được gia hạn lúc 10 nên hết hạn đúng lúc 15, vì vậy lần đếm cuối là 0.

### Giới hạn

- `1 ≤ timeToLive ≤ 10⁸`
- `1 ≤ currentTime ≤ 10⁸`
- `1 ≤ tokenId.length ≤ 5`
- `tokenId` chỉ gồm chữ cái viết thường
- Các lệnh gọi `generate` dùng những giá trị `tokenId` khác nhau
- Giá trị `currentTime` qua tất cả các lệnh gọi hàm tăng nghiêm ngặt
- Có tổng cộng tối đa `2000` lệnh gọi tất cả các hàm

### Cách nghĩ

- **Ngây thơ:** lưu bảng băm `mã → hạn`. Tạo và gia hạn là O(1), nhưng đếm phải quét toàn bộ bảng: O(n) mỗi lần, và bảng phình ra vì mã hết hạn không bao giờ bị xóa.
- **Câu hỏi then chốt:** có cách nào biết ngay mã nào hết hạn **trước tiên** không? Một hàng đợi ưu tiên theo hạn sẽ làm được, nhưng gia hạn thì phải cập nhật phần tử giữa heap, rất phiền.
- **Quan sát quyết định:** thời gian trong các lời gọi **tăng dần**, và mọi mã có cùng thời gian sống. Vậy mã nào vừa được tạo hoặc gia hạn thì có hạn **muộn nhất** trong tất cả. Nếu luôn đưa mã đó xuống cuối danh sách, danh sách tự động được **sắp theo hạn**, không cần heap.
- Thế là ta cần cấu trúc "bảng băm có thứ tự chèn, cho phép chuyển phần tử xuống cuối": `OrderedDict` của Python, `Map` của JS/TS (xóa rồi thêm lại), hay `LinkedList` cộng `Dictionary` trong C#. Mỗi lần gọi, ta **xóa lười** các mã hết hạn ở đầu danh sách.

### Kiến thức cần có trước

- Bảng băm và danh sách liên kết đôi; ý tưởng ghép hai cấu trúc như [146. LRU Cache](#p0146).
- Phân tích độ phức tạp **khấu hao** (amortized).
- Đọc kỹ ràng buộc đề bài: thời gian tăng dần là chìa khóa.

### Ý tưởng và sơ đồ

Cấu trúc gồm một danh sách theo thứ tự hạn và một bảng băm trỏ thẳng vào từng nút:

```mermaid
flowchart LR
    H["Bảng băm<br/>mã → nút"] -.-> A
    H -.-> B
    H -.-> C
    A["a: hạn 11<br/>(hết hạn sớm nhất)"] --> B["b: hạn 12"] --> C["c: hạn 13<br/>(muộn nhất)"]
```

Mọi thao tác bắt đầu bằng việc dọn đầu danh sách, sau đó mới làm việc chính:

```mermaid
flowchart TD
    S["Lời gọi tại thời điểm t"] --> Q{"Nút đầu có hạn <= t?"}
    Q -- "Có" --> D["Xóa nút đầu khỏi danh sách và bảng băm"] --> Q
    Q -- "Không" --> K{"Loại thao tác?"}
    K -- "generate" --> G["Thêm mã vào cuối, hạn = t + ttl"]
    K -- "renew" --> R{"Mã còn trong bảng?"}
    R -- "Có" --> M["Chuyển xuống cuối, hạn = t + ttl"]
    R -- "Không" --> I(["Bỏ qua"])
    K -- "count" --> C(["Trả về kích thước bảng"])
```

Ví dụ với thời gian sống 5: tạo `aaa` lúc 2 (hạn 7); lúc 6 đếm được 1; tạo `bbb` lúc 7 thì `aaa` hết hạn đúng lúc 7 nên bị dọn trước; gia hạn `aaa` lúc 8 bị bỏ qua; gia hạn `bbb` lúc 10 thành hạn 15; lúc 15 đếm được 0 vì hạn bằng đúng thời điểm đang xét.

### Các bước giải

1. Lưu `ttl` và một bảng băm có thứ tự `mã → hạn`.
2. `evict(t)`: lặp xóa phần tử đầu khi hạn của nó `<= t`.
3. `generate(id, t)`: gọi `evict(t)`, rồi đặt `id` ở cuối với hạn `t + ttl`.
4. `renew(id, t)`: gọi `evict(t)`; nếu `id` còn trong bảng, chuyển nó xuống cuối với hạn mới.
5. `countUnexpiredTokens(t)`: gọi `evict(t)`, trả về kích thước bảng.

### Độ phức tạp

- **Thời gian:** O(1) khấu hao mỗi lời gọi; mỗi lần thêm mã chỉ dẫn tới tối đa một lần xóa về sau.
- **Bộ nhớ:** O(số mã còn sống), vì mã hết hạn bị dọn ngay.

### Sau bài này bạn nên biết

- Ràng buộc "thời gian tăng dần" thường biến một hàng đợi ưu tiên thành một **hàng đợi thường** (FIFO): phần tử mới luôn ở cuối thứ tự.
- **Xóa lười** (lazy eviction): không cần hẹn giờ, chỉ dọn khi có lời gọi tới; chi phí được khấu hao.
- Mẫu "bảng băm + danh sách liên kết đôi" là nền tảng của bộ nhớ đệm LRU; ở đây khóa sắp xếp là hạn thay vì lần dùng gần nhất.
- Cẩn thận ranh giới: hạn **bằng** thời điểm hiện tại là đã hết hạn, nên điều kiện xóa là `<=`.

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): bộ nhớ đệm LRU, cùng cấu trúc bảng băm cộng danh sách liên kết đôi.
- [933. Number of Recent Calls](#p0933): đếm lời gọi trong cửa sổ thời gian trượt, cũng dùng hàng đợi và xóa lười.
- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981): lưu giá trị theo dấu thời gian tăng dần và tìm kiếm nhị phân.
- [460. LFU Cache](#p0460): nâng cấp của LRU, cần nhiều danh sách theo tần suất.

### Bài liên quan (cùng tag)

- [146. LRU Cache](#p0146) (Design, Doubly-Linked List, Hash Table, Linked List)
- [432. All O`one Data Structure](#p0432) (Design, Doubly-Linked List, Hash Table, Linked List)
- [460. LFU Cache](#p0460) (Design, Doubly-Linked List, Hash Table, Linked List)
- [355. Design Twitter](#p0355) (Design, Hash Table, Linked List)
- [705. Design HashSet](#p0705) (Design, Hash Table, Linked List)
- [706. Design HashMap](#p0706) (Design, Hash Table, Linked List)

---

## <a id="p1825"></a>1825. Finding MK Average

**Độ khó:** Khó · **Tag:** Design, Queue, Heap (Priority Queue), Data Stream, Ordered Set, Treap · [Đề bài trên LeetCode](https://leetcode.com/problems/finding-mk-average/) · [Lời giải 4 ngôn ngữ](../../hard/1825-finding-mk-average/) · **[▶ Xem hoạt hình](../../hard/1825-finding-mk-average/animation.html)**

### Bài toán hỏi gì

Thiết kế một dòng dữ liệu với hai tham số `m` và `k`. Các số được thêm vào lần lượt; khi được hỏi, xét `m` số mới nhất, bỏ đi `k` số nhỏ nhất và `k` số lớn nhất, trả về phần nguyên của trung bình các số còn lại, hoặc `-1` nếu chưa đủ `m` số.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MKAverage(m: int, k: int)
addElement(num: int)
calculateMKAverage() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MKAverage(3, 1)
addElement(3)
addElement(1)
calculateMKAverage() → -1
addElement(10)
calculateMKAverage() → 3
addElement(5)
addElement(5)
addElement(5)
calculateMKAverage() → 5
```

### Giải thích ví dụ

Lần hỏi đầu mới có 2 số, chưa đủ 3 nên trả về -1. Với ba số `3, 1, 10`, bỏ số nhỏ nhất 1 và số lớn nhất 10, còn 3. Lần hỏi cuối, ba số mới nhất là `5, 5, 5`, bỏ một số ở mỗi đầu còn 5.

### Giới hạn

- `3 ≤ m ≤ 10⁵`
- `1 < k*2 < m`
- `1 ≤ num ≤ 10⁵`
- Có tối đa `10⁵` lệnh gọi `addElement` và `calculateMKAverage`

### Cách nghĩ

- **Ngây thơ:** mỗi lần hỏi, chép `m` số cuối, sắp xếp, cộng đoạn giữa: O(m log m) mỗi truy vấn. Với `m` và số truy vấn đều tới 1e5, đó là khoảng 1e10 thao tác.
- **Cách của sách giáo khoa:** giữ ba tập có thứ tự (ordered set) cho phần nhỏ, phần giữa, phần lớn, mỗi lần thêm/bớt thì chuyển phần tử qua lại ở ranh giới và giữ tổng của phần giữa. Đúng và O(log m), nhưng phải xử lý rất nhiều trường hợp, và Python/JS không có sẵn tập có thứ tự.
- **Câu hỏi then chốt:** đoạn giữa là gì nếu nhìn bằng tổng tiền tố trên thứ tự đã sắp xếp?
  `tổng đoạn giữa = (tổng m − k số nhỏ nhất) − (tổng k số nhỏ nhất)`.
  Vậy chỉ cần **một** câu hỏi duy nhất: "tổng của `t` số nhỏ nhất trong cửa sổ là bao nhiêu?", cùng với thêm và xóa một số.
- **Khai thác ràng buộc giá trị:** các số nằm trong `1..1e5`. Thay vì sắp xếp phần tử, ta **đánh chỉ số theo giá trị**: mảng `cnt[v]` = số lần giá trị `v` có mặt trong cửa sổ, `sum[v]` = tổng của chúng. "`t` số nhỏ nhất" là một **tiền tố** theo giá trị. Cấu trúc cho tiền tố có cập nhật điểm là **cây Fenwick (BIT)**.
- **Tìm tiền tố chứa đúng `t` phần tử** mà không cần tìm nhị phân bọc ngoài (sẽ là O(log²)): đi xuống cây Fenwick bằng **binary lifting**. Bắt đầu từ `pos = 0`, thử các bước lũy thừa 2 từ lớn đến nhỏ; nếu nút `pos + step` chứa ít hơn `t` phần tử còn thiếu thì nhảy tới, trừ số đếm và cộng tổng. Khi dừng, mọi giá trị `≤ pos` đã được lấy hết và vẫn còn thiếu `t'` phần tử, nên `t'` phần tử đó đều có giá trị `pos + 1`. Cộng thêm `t' × (pos + 1)`. Các giá trị trùng nhau được xử lý tự nhiên.
- **Cửa sổ trượt:** một hàng đợi (vòng đệm kích thước `m`) giữ thứ tự đến. Khi quá `m`, số cũ nhất rời hàng đợi và được trừ khỏi hai cây.

### Kiến thức cần có trước

- Cây Fenwick: cập nhật điểm và tổng tiền tố trong O(log V); xem [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307) và [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315).
- Binary lifting trên Fenwick để tìm phần tử thứ `t` (order statistic).
- Cửa sổ trượt bằng hàng đợi hoặc vòng đệm.
- Số nguyên 64 bit: tổng tới 1e5 × 1e5 = 1e10.

### Ý tưởng và sơ đồ

Biến bài toán "cắt hai đầu" thành hiệu hai tổng tiền tố:

```mermaid
flowchart LR
    W["cửa sổ m số<br/>(xếp theo giá trị)"] --> A["k nhỏ nhất<br/>bỏ"]
    W --> M["m − 2k ở giữa<br/>cần tổng"]
    W --> B["k lớn nhất<br/>bỏ"]
    M --> F(["tổng giữa =<br/>S(m − k) − S(k)"])
```

Đi xuống cây Fenwick để tính `S(t)`, tổng `t` số nhỏ nhất:

```mermaid
flowchart TD
    I["pos = 0, tổng = 0<br/>step = lũy thừa 2 lớn nhất ≤ 1e5"] --> Q{"pos + step ≤ 1e5 và<br/>cnt[pos + step] < t?"}
    Q -- "Có" --> J["pos += step<br/>t -= cnt[pos], tổng += sum[pos]"]
    Q -- "Không" --> K["giữ nguyên pos"]
    J --> H["step = step / 2"]
    K --> H
    H --> C{"step > 0?"}
    C -- "Có" --> Q
    C -- "Không" --> R(["S(t) = tổng + t × (pos + 1)"])
```

Lần theo ví dụ `m = 3, k = 1`, thêm `3, 1, 10, 5, 5, 5`:

```mermaid
flowchart TD
    A["thêm 3, 1: mới 2 số<br/>hỏi → -1"] --> B["thêm 10: cửa sổ {3, 1, 10}<br/>S(2) − S(1) = 4 − 1 = 3<br/>hỏi → 3 / 1 = 3"]
    B --> C["thêm 5, 5, 5: các số cũ lần lượt rời cây<br/>cửa sổ {5, 5, 5}"]
    C --> D["S(2) − S(1) = 10 − 5 = 5<br/>hỏi → 5"]
```

### Các bước giải

1. Lưu `m`, `k`, một vòng đệm kích thước `m`, số phần tử đã thêm, và hai mảng Fenwick `cnt`, `sum` kích thước `1e5 + 1`.
2. `update(v, c)`: với `i = v; i ≤ 1e5; i += i & -i`, cộng `c` vào `cnt[i]` và `c × v` vào `sum[i]`.
3. `addElement(num)`: nếu cửa sổ đã đủ `m`, gọi `update(cũ nhất, -1)`; ghi `num` vào vòng đệm và gọi `update(num, +1)`.
4. `S(t)`: đi xuống cây như sơ đồ trên.
5. `calculateMKAverage()`: chưa đủ `m` số thì trả `-1`; ngược lại trả `(S(m − k) − S(k))` chia lấy nguyên cho `m − 2k`.

### Độ phức tạp

- **Thời gian:** O(log V) cho mỗi thao tác, với V = 1e5 là giá trị lớn nhất.
- **Bộ nhớ:** O(V + m) cho hai cây và cửa sổ.

### Sau bài này bạn nên biết

- **"Bỏ hai đầu" = hiệu hai tổng tiền tố trên thứ tự sắp xếp.** Nhiều bài thống kê có thứ hạng (trung bình cắt đuôi, tổng top-k) quy về câu hỏi "tổng `t` phần tử nhỏ nhất".
- Khi **giá trị nhỏ**, đánh chỉ số theo giá trị biến tập có thứ tự thành mảng; Fenwick thay thế được treap hay ba multiset với mã ngắn hơn hẳn. Nếu giá trị lớn, nén tọa độ (offline) hoặc dùng tập có thứ tự.
- **Binary lifting trên Fenwick** cho phần tử thứ `t` trong O(log V), tốt hơn tìm nhị phân bọc truy vấn tiền tố O(log² V).
- Lỗi hay gặp: quên phần dư `t × (pos + 1)` khi nhiều phần tử có cùng giá trị ở ranh giới; dùng `int` cho tổng (tràn ở 1e10); gỡ phần tử cũ **trước** khi cửa sổ vượt `m`.
- Mẫu hai đống/ba tập vẫn đáng biết: nó áp dụng khi giá trị không bị chặn.

### Bài nâng cao gợi ý

- [480. Sliding Window Median](03-cua-so-truot.md#p0480): cửa sổ trượt cần trung vị, có thể giải bằng hai đống với xóa trễ hoặc cùng kỹ thuật Fenwick sau khi nén giá trị.
- [295. Find Median from Data Stream](#p0295): phiên bản không có cửa sổ, nền tảng của mẫu hai đống.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): Fenwick đánh chỉ số theo giá trị để đếm thứ hạng.
- [2102. Sequentially Ordinal Rank Tracker](17-sap-xep-heap-chia-de-tri.md#p2102): truy vấn phần tử thứ `i` trong một dòng dữ liệu, luyện tư duy thống kê thứ hạng động.

### Bài liên quan (cùng tag)

- [2034. Stock Price Fluctuation](#p2034) (Data Stream, Design, Heap (Priority Queue), Ordered Set)
- [2102. Sequentially Ordinal Rank Tracker](17-sap-xep-heap-chia-de-tri.md#p2102) (Data Stream, Design, Heap (Priority Queue), Ordered Set)
- [295. Find Median from Data Stream](#p0295) (Data Stream, Design, Heap (Priority Queue))
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Data Stream, Design, Ordered Set)
- [703. Kth Largest Element in a Stream](#p0703) (Data Stream, Design, Heap (Priority Queue))
- [855. Exam Room](#p0855) (Design, Heap (Priority Queue), Ordered Set)

---

## <a id="p1845"></a>1845. Seat Reservation Manager

**Độ khó:** Trung bình · **Tag:** Design, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/seat-reservation-manager/) · [Lời giải 4 ngôn ngữ](../../medium/1845-seat-reservation-manager/) · **[▶ Xem hoạt hình](../../medium/1845-seat-reservation-manager/animation.html)**

### Bài toán hỏi gì

Có `n` ghế đánh số từ 1 đến `n`, ban đầu đều trống. Thiết kế một bộ quản lý: mỗi lần đặt chỗ thì giao ghế trống có số nhỏ nhất, mỗi lần hủy thì nhận lại một ghế đã giao.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
SeatManager(n: int)
reserve() → int
unreserve(seatNumber: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
SeatManager(5)
reserve() → 1
reserve() → 2
unreserve(2)
reserve() → 2
reserve() → 3
reserve() → 4
reserve() → 5
unreserve(5)
```

### Giải thích ví dụ

Hai lần đặt đầu nhận ghế 1 và 2. Sau `unreserve(2)`, ghế 2 trống trở lại và là số nhỏ nhất trong `{2, 3, 4, 5}`, nên `reserve()` kế tiếp trả về 2 chứ không phải 3. Ba lần đặt sau lần lượt nhận 3, 4, 5, rồi `unreserve(5)` trả lại ghế 5.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `1 ≤ seatNumber ≤ n`
- Mỗi lần gọi `reserve`, đảm bảo còn ít nhất một ghế chưa được đặt
- Mỗi lần gọi `unreserve`, đảm bảo ghế `seatNumber` đang được đặt
- Có tối đa `10⁵` lệnh gọi `reserve` và `unreserve` tổng cộng

### Cách nghĩ

- **Ngây thơ:** mảng đánh dấu ghế trống, mỗi lần đặt chỗ duyệt từ ghế 1: O(n) mỗi lần, với 1e5 thao tác là quá chậm.
- **Cải tiến hiển nhiên:** đưa cả `n` ghế vào một **đống min**; đặt chỗ là lấy đỉnh, hủy là đẩy lại. Mỗi thao tác O(log n). Cách này đúng và đủ nhanh, nhưng hàm khởi tạo tốn O(n) thời gian và bộ nhớ dù có thể chỉ vài ghế được dùng.
- **Quan sát then chốt:** ghế trống thuộc hai loại rất khác nhau.
  - Ghế **chưa từng được giao**: chúng tạo thành một dãy liên tiếp `nextSeat, nextSeat + 1, ..., n`. Một con đếm là đủ mô tả cả dãy.
  - Ghế **đã được trả lại**: rời rạc, cần một đống min.
- Mọi ghế trả lại đều đã được giao trước đó, nên **luôn nhỏ hơn `nextSeat`**. Do đó nếu đống khác rỗng thì đỉnh đống chính là ghế trống nhỏ nhất toàn cục; nếu đống rỗng thì đáp án là `nextSeat`. Không cần so sánh hai nguồn.
- Kết quả: khởi tạo O(1), đống chỉ chứa những ghế thực sự đã quay lại. Đây là mẫu "phần chưa đụng tới mô tả bằng con trỏ, phần đã xáo trộn mới cần cấu trúc dữ liệu".

### Kiến thức cần có trước

- Đống min / hàng đợi ưu tiên: `heapq` (Python), `PriorityQueue<int, int>` (C#), tự viết trong JS/TS.
- Tư duy bất biến (invariant): phát biểu một điều luôn đúng giữa các thao tác rồi dựa vào nó để bỏ bớt kiểm tra.

### Ý tưởng và sơ đồ

Hai nguồn ghế trống và cách chọn:

```mermaid
flowchart TD
    R["reserve()"] --> Q{"đống freed<br/>còn ghế?"}
    Q -- "Có" --> H(["lấy đỉnh freed<br/>(luôn nhỏ hơn nextSeat)"])
    Q -- "Không" --> N(["trả nextSeat<br/>rồi tăng nextSeat"])
    U["unreserve(s)"] --> P(["đẩy s vào freed"])
```

Lần theo ví dụ với `n = 5`: đặt, đặt, hủy 2, rồi đặt bốn lần:

```mermaid
flowchart LR
    A["reserve → 1<br/>next = 2"] --> B["reserve → 2<br/>next = 3"]
    B --> C["unreserve(2)<br/>freed = {2}"]
    C --> D["reserve → 2<br/>freed rỗng"]
    D --> E["reserve → 3, 4, 5<br/>next = 6"]
```

### Các bước giải

1. Khởi tạo `nextSeat = 1` và đống min `freed` rỗng; không cần làm gì với `n`.
2. `reserve()`: nếu `freed` không rỗng thì lấy và trả về đỉnh; ngược lại trả về `nextSeat` rồi tăng nó thêm 1.
3. `unreserve(s)`: đẩy `s` vào `freed`.

### Độ phức tạp

- **Thời gian:** khởi tạo O(1); `reserve` và `unreserve` O(log q), với q là số ghế đang nằm trong đống.
- **Bộ nhớ:** O(q), chỉ lưu những ghế đã được trả lại.

### Sau bài này bạn nên biết

- **Con trỏ + đống**: khi tập ứng viên ban đầu là một dãy liên tiếp, giữ phần "chưa đụng tới" bằng một con trỏ và chỉ đưa vào đống những phần tử quay lại. Mẫu này lặp lại ở nhiều bài cấp phát id, ghế, phòng.
- Lập luận bất biến "mọi phần tử trong đống < con trỏ" giúp bỏ được phép so sánh hai nguồn. Nếu đề cho phép trả lại phần tử chưa từng giao (như tập vô hạn có thêm lại số), bất biến này mất và phải kiểm tra trùng.
- Trong C#, `PriorityQueue` cần cả phần tử lẫn độ ưu tiên; với số nguyên thì truyền cùng một giá trị hai lần.

### Bài nâng cao gợi ý

- [2336. Smallest Number in Infinite Set](#p2336): gần như cùng bài nhưng tập vô hạn và được thêm lại số bất kỳ, phải chống trùng.
- [1942. The Number of the Smallest Unoccupied Chair](17-sap-xep-heap-chia-de-tri.md#p1942): cấp ghế nhỏ nhất theo dòng thời gian, kết hợp đống ghế trống với đống người sắp rời đi.
- [1882. Process Tasks Using Servers](17-sap-xep-heap-chia-de-tri.md#p1882): cấp máy chủ theo ưu tiên, máy bận quay lại đống rảnh theo thời gian.
- [2402. Meeting Rooms III](17-sap-xep-heap-chia-de-tri.md#p2402): cấp phòng họp nhỏ nhất còn trống, phải xử lý cả việc trì hoãn cuộc họp.

### Bài liên quan (cùng tag)

- [295. Find Median from Data Stream](#p0295) (Design, Heap (Priority Queue))
- [355. Design Twitter](#p0355) (Design, Heap (Priority Queue))
- [703. Kth Largest Element in a Stream](#p0703) (Design, Heap (Priority Queue))
- [855. Exam Room](#p0855) (Design, Heap (Priority Queue))
- [1172. Dinner Plate Stacks](#p1172) (Design, Heap (Priority Queue))
- [1825. Finding MK Average](#p1825) (Design, Heap (Priority Queue))

---

## <a id="p1865"></a>1865. Finding Pairs With a Certain Sum

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/finding-pairs-with-a-certain-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1865-finding-pairs-with-a-certain-sum/) · **[▶ Xem hoạt hình](../../medium/1865-finding-pairs-with-a-certain-sum/animation.html)**

### Bài toán hỏi gì

Thiết kế một đối tượng giữ hai mảng số nguyên. Một thao tác cộng thêm vào một phần tử của mảng thứ hai; thao tác kia hỏi có bao nhiêu cặp chỉ số `(i, j)` mà `nums1[i] + nums2[j]` bằng một tổng cho trước.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
FindSumPairs(nums1: int[], nums2: int[])
add(index: int, val: int)
count(tot: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
FindSumPairs([1, 1, 2, 2, 2, 3], [1, 4, 5, 2, 5, 4])
count(7) → 8
add(3, 2)
count(8) → 2
count(4) → 1
add(0, 1)
add(1, 1)
count(7) → 11
```

### Giải thích ví dụ

Với tổng 7, ba số 2 của `nums1` ghép với hai số 5 của `nums2` được 6 cặp, số 3 ghép với hai số 4 được 2 cặp, cộng lại là 8. `add(3, 2)` đổi `nums2[3]` từ 2 thành 4, nên `count(8)` có 2 cặp `3 + 5` và `count(4)` chỉ có cặp `3 + 1`. Hai lần `add` sau biến `nums2` thành `[2, 5, 5, 4, 5, 4]`, lúc này `count(7)` là `3 * 3 + 1 * 2 = 11`.

### Giới hạn

- `1 ≤ nums1.length ≤ 1000`
- `1 ≤ nums2.length ≤ 10⁵`
- `1 ≤ nums1[i] ≤ 10⁹`
- `1 ≤ nums2[i] ≤ 10⁵`
- `0 ≤ index < nums2.length`
- `1 ≤ val ≤ 10⁵`
- `1 ≤ tot ≤ 10⁹`
- Có tối đa `1000` lệnh gọi `add` và tối đa `1000` lệnh gọi `count`

### Cách nghĩ

- **Ngây thơ:** mỗi lần hỏi duyệt mọi cặp: `nums1` tới 1000 phần tử, `nums2` tới 1e5, tức 1e8 phép cộng cho một truy vấn. Không ổn.
- **Nhớ lại Two Sum:** đếm cặp có tổng `tot` thì với mỗi `x` chỉ cần biết **có bao nhiêu** phần tử bằng `tot - x` ở phía bên kia. Một bảng băm đếm tần suất trả lời câu đó trong O(1).
- **Câu hỏi then chốt: lập bảng băm cho mảng nào?** Hai mảng lệch nhau rất nhiều, và chỉ `nums2` bị thay đổi. Nếu băm `nums2` thì:
  - truy vấn chỉ duyệt mảng **ngắn** `nums1`: tối đa 1000 bước;
  - cập nhật chỉ động vào **một** phần tử của `nums2`: chuyển một đơn vị đếm từ giá trị cũ sang giá trị mới, O(1).
  Nếu làm ngược lại (băm `nums1`, duyệt `nums2`) thì truy vấn tốn 1e5 bước, chậm hơn trăm lần. Bài này dạy cách **để ràng buộc dẫn đường**: đọc kỹ kích thước và mảng nào thay đổi.
- Để biết giá trị cũ khi cập nhật, ta vẫn giữ mảng `nums2` và ghi giá trị mới vào nó.

### Kiến thức cần có trước

- Bảng băm đếm tần suất: `Counter` (Python), `Map` (JS/TS), `Dictionary` (C#).
- Mẫu "tìm phần bù" của [1. Two Sum](01-mang-va-bang-bam.md#p0001): với mỗi `x`, tra `target - x`.
- Đọc ràng buộc để chọn độ phức tạp cho từng thao tác.

### Ý tưởng và sơ đồ

Phân vai cho hai mảng:

```mermaid
flowchart LR
    N1["nums1 (≤ 1000 phần tử)<br/>không đổi"] -- "count: duyệt từng x" --> Q(["cộng freq[tot - x]"])
    N2["nums2 (≤ 1e5 phần tử)<br/>bị add thay đổi"] -- "giữ dạng bảng đếm" --> F["freq: giá trị → số lần"]
    F --> Q
```

Một lần `add(index, val)` chỉ di chuyển một đơn vị đếm. Ví dụ `nums2[3]` đang là 2, cộng thêm 2:

```mermaid
flowchart TD
    A["old = nums2[3] = 2"] --> B["freq[2] -= 1"]
    B --> C["nums2[3] = 4"]
    C --> D["freq[4] += 1"]
```

### Các bước giải

1. Hàm khởi tạo lưu hai mảng và lập `freq`, bảng đếm các giá trị của `nums2`.
2. `add(index, val)`: lấy `old = nums2[index]`, giảm `freq[old]`, gán `nums2[index] = old + val`, tăng `freq[old + val]`.
3. `count(tot)`: duyệt từng `x` trong `nums1`, cộng `freq[tot - x]` (0 nếu không có), trả về tổng.

### Độ phức tạp

- **Thời gian:** khởi tạo O(n1 + n2); `add` O(1); `count` O(n1).
- **Bộ nhớ:** O(n2) cho bảng đếm.

### Sau bài này bạn nên biết

- Trong bài thiết kế, **mỗi thao tác có ngân sách riêng**: chọn cấu trúc sao cho thao tác được gọi nhiều hoặc đắt nhất rẻ nhất.
- Khi hai tập lệch kích thước, **băm tập lớn, duyệt tập nhỏ**; nếu tập lớn còn bị cập nhật thì càng hợp, vì cập nhật bảng đếm chỉ O(1).
- Cập nhật bảng đếm luôn gồm hai bước: bớt ở khóa cũ, thêm ở khóa mới. Quên bước bớt là lỗi kinh điển. Giá trị đếm về 0 có thể để nguyên hoặc xóa đi, kết quả như nhau.
- Đáp án tối đa 1000 × 1e5 = 1e8 nên vẫn vừa kiểu `int`.

### Bài nâng cao gợi ý

- [454. 4Sum II](01-mang-va-bang-bam.md#p0454): đếm bộ bốn có tổng 0 bằng cách băm tổng của một nửa, cùng ý "đếm phần bù".
- [1679. Max Number of K-Sum Pairs](01-mang-va-bang-bam.md#p1679): ghép cặp tổng `k` nhưng mỗi phần tử chỉ dùng một lần.
- [1010. Pairs of Songs With Total Durations Divisible by 60](01-mang-va-bang-bam.md#p1010): đếm cặp theo phần dư thay vì theo tổng chính xác.

### Bài liên quan (cùng tag)

- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Hash Table)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Hash Table)
- [705. Design HashSet](#p0705) (Array, Design, Hash Table)
- [706. Design HashMap](#p0706) (Array, Design, Hash Table)
- [745. Prefix and Suffix Search](16-cay-tien-to-trie.md#p0745) (Array, Design, Hash Table)
- [911. Online Election](08-tim-kiem-nhi-phan.md#p0911) (Array, Design, Hash Table)

---

## <a id="p1912"></a>1912. Design Movie Rental System

**Độ khó:** Khó · **Tag:** Array, Hash Table, Design, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/design-movie-rental-system/) · [Lời giải 4 ngôn ngữ](../../hard/1912-design-movie-rental-system/) · **[▶ Xem hoạt hình](../../hard/1912-design-movie-rental-system/animation.html)**

### Bài toán hỏi gì

Thiết kế một hệ thống cho thuê phim gồm nhiều cửa hàng; mỗi bản phim là một bộ `(cửa hàng, phim, giá)` và mỗi cửa hàng có tối đa một bản của mỗi phim. Hệ thống cần bốn thao tác:

- `search(movie)`: tối đa 5 cửa hàng **còn bản chưa thuê** của phim đó, rẻ nhất trước, hòa giá thì cửa hàng số nhỏ trước;
- `rent(shop, movie)` và `drop(shop, movie)`: cho thuê và nhận trả một bản;
- `report()`: tối đa 5 bản **đang được thuê** rẻ nhất, dạng `[shop, movie]`, hòa giá thì xét cửa hàng rồi tới phim.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MovieRentingSystem(n: int, entries: int[][])
search(movie: int) → int[]
rent(shop: int, movie: int)
drop(shop: int, movie: int)
report() → int[][]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MovieRentingSystem(3, [[0, 1, 5], [0, 2, 6], [0, 3, 7], [1, 1, 4], [1, 2, 7], [2, 1, 5]])
search(1) → [1, 0, 2]
rent(0, 1)
rent(1, 2)
report() → [[0, 1], [1, 2]]
drop(1, 2)
search(2) → [0, 1]
```

### Giải thích ví dụ

Phim 1 có giá 4 ở cửa hàng 1, giá 5 ở cửa hàng 0 và 2, nên `search(1)` trả về `[1, 0, 2]` (hòa giá thì số nhỏ đứng trước). Sau hai lần thuê, `report()` xếp bản `[0, 1]` giá 5 trước bản `[1, 2]` giá 7. Khi `drop(1, 2)` trả phim về, `search(2)` lại thấy cả cửa hàng 0 (giá 6) và cửa hàng 1 (giá 7).

### Giới hạn

- `1 ≤ n ≤ 3·10⁵`
- `1 ≤ entries.length ≤ 10⁵`
- `0 ≤ shop_i < n`
- `1 ≤ movie_i, price_i ≤ 10⁴`
- Mỗi cửa hàng có tối đa một bản của phim `movie_i`
- Có tối đa `10⁵` lệnh gọi `search`, `rent`, `drop` và `report` tổng cộng

### Cách nghĩ

- **Ngây thơ:** mỗi lần `search` hay `report`, lọc toàn bộ danh sách rồi sắp xếp. Mỗi truy vấn tốn O(N log N) với N tới 10^5 bản và 10^5 lệnh: quá chậm.
- **Câu hỏi mở khóa:** hai truy vấn đều hỏi **"k phần tử nhỏ nhất"** (k = 5) của một tập **thay đổi từng phần tử một**. Cấu trúc nào trả lời nhanh câu đó?
  - **Tập có thứ tự** (`SortedList`, `TreeSet`, `SortedSet`): thêm, xóa O(log N), lấy 5 phần tử đầu O(5). Đây là lời giải tự nhiên nhất.
  - **Heap (hàng đợi ưu tiên)**: lấy phần tử nhỏ nhất nhanh, nhưng **không xóa được phần tử ở giữa**.
- Không phải ngôn ngữ nào cũng có sẵn tập có thứ tự (Python chuẩn và JavaScript không có). Kỹ thuật thay thế là **xóa lười (lazy deletion)** trên heap: khi một bản đổi trạng thái, **không xóa** mục cũ khỏi heap, chỉ ghi nhận trạng thái mới trong một tập băm. Mục cũ trở thành "rác" và bị vứt bỏ khi nó **nổi lên đỉnh** trong một truy vấn.
- Cần những cấu trúc nào?
  - Mỗi phim một heap các bản **chưa thuê**, khóa `(giá, shop)`.
  - Một heap chung các bản **đang thuê**, khóa `(giá, shop, phim)`.
  - Tập `rented` cho biết bản nào đang được thuê: một mục trong heap "chưa thuê" là rác nếu bản đó đang thuê, và ngược lại.
- **Chi tiết tinh tế:** một bản có thể bị thuê rồi trả nhiều lần. Nếu mỗi lần `drop` đều đẩy thêm một mục vào heap, heap sẽ có **bản sao trùng**, và `search` có thể trả về cùng một cửa hàng hai lần. Cách chữa: ghi nhớ bản đó **còn nằm vật lý** trong heap hay không (`inUnrented`, `inRented`). Nếu mục cũ chưa bị vứt, nó tự động "sống lại" khi trạng thái quay về, không cần đẩy thêm.
- Truy vấn: lấy dần từ đỉnh, bỏ rác, gom đủ 5 mục hợp lệ, rồi **đẩy 5 mục đó trở lại** để lần sau còn dùng.

### Kiến thức cần có trước

- Heap nhỏ nhất và cách so sánh bộ nhiều trường theo thứ tự từ điển.
- Bảng băm và tập băm để tra trạng thái O(1).
- Bài thiết kế cấu trúc dữ liệu như [146. LRU Cache](#p0146) (LRU Cache): kết hợp nhiều cấu trúc để mỗi thao tác đều nhanh.

### Ý tưởng và sơ đồ

Các cấu trúc và thao tác tác động lên chúng:

```mermaid
flowchart LR
    R["rent(shop, movie)"] --> RS["rented: thêm bản"]
    R --> RH["Heap đang thuê:<br/>đẩy nếu chưa có mặt"]
    D["drop(shop, movie)"] --> RS2["rented: bỏ bản"]
    D --> UH["Heap chưa thuê của phim:<br/>đẩy nếu chưa có mặt"]
    S["search(movie)"] --> UH2["Lấy từ heap chưa thuê<br/>bỏ mục đang thuê"]
    P["report()"] --> RH2["Lấy từ heap đang thuê<br/>bỏ mục đã trả"]
```

Mô phỏng với dữ liệu mẫu: phim 1 có ở shop 0 (giá 5), shop 1 (giá 4), shop 2 (giá 5); phim 2 có ở shop 0 (giá 6), shop 1 (giá 7).

```mermaid
sequenceDiagram
    participant U as Người dùng
    participant H1 as Heap phim 1
    participant HR as Heap đang thuê
    U->>H1: search(1)
    H1-->>U: (4, shop 1), (5, shop 0), (5, shop 2) ⇒ [1, 0, 2]
    U->>HR: rent(0, 1): đẩy (5, 0, 1)
    U->>HR: rent(1, 2): đẩy (7, 1, 2)
    U->>HR: report()
    HR-->>U: [[0, 1], [1, 2]]
    U->>HR: drop(1, 2): mục (7, 1, 2) thành rác, chưa xóa
    U->>H1: search(1): (5, shop 0) đang thuê ⇒ vứt
    H1-->>U: [1, 2]
```

Vòng đời của một mục trong heap chưa thuê:

```mermaid
stateDiagram-v2
    direction LR
    state "Hợp lệ (trong heap, chưa thuê)" as V
    state "Rác (trong heap, đang thuê)" as G
    state "Đã rời heap" as X
    V --> G: rent
    G --> V: drop trước khi bị vứt
    G --> X: truy vấn lấy ra và vứt
    X --> V: drop, đẩy lại
```

### Các bước giải

1. Hàm khởi tạo: lưu giá của từng bản `(shop, movie)`, đẩy `(giá, shop)` vào heap của phim và đánh dấu có mặt.
2. `search(movie)`: lấy dần từ heap của phim; mục đang thuê thì vứt và bỏ dấu có mặt; gom tối đa 5 mục hợp lệ; đẩy chúng trở lại; trả về danh sách shop.
3. `rent(shop, movie)`: thêm vào `rented`; nếu bản chưa có mặt trong heap đang thuê thì đẩy `(giá, shop, movie)` và đánh dấu.
4. `drop(shop, movie)`: bỏ khỏi `rented`; nếu bản chưa có mặt trong heap của phim thì đẩy `(giá, shop)` và đánh dấu.
5. `report()`: giống `search` nhưng trên heap đang thuê, vứt các mục không còn trong `rented`.

### Độ phức tạp

- **Thời gian:** `rent` và `drop` O(log N). Mỗi truy vấn lấy ra tối đa 5 mục hợp lệ cộng một số mục rác; mỗi mục rác chỉ bị vứt **một lần** sau lần đẩy đã tạo ra nó, nên tính khấu hao mỗi truy vấn tốn O(log N).
- **Bộ nhớ:** O(N): mỗi bản có mặt tối đa một lần trong mỗi heap, cộng các bảng băm.

### Sau bài này bạn nên biết

- Truy vấn **"top k của tập động"** gợi ý tập có thứ tự; nếu ngôn ngữ không có, dùng **heap với xóa lười**.
- Xóa lười cần một nguồn sự thật riêng (tập `rented`) để phân biệt mục hợp lệ với rác.
- Đề phòng **bản sao trùng** trong heap khi một phần tử đổi trạng thái qua lại: theo dõi "còn nằm trong heap" hoặc dùng số phiên bản.
- Truy vấn "xem" k phần tử đầu của heap: lấy ra rồi **đẩy lại** để không làm mất dữ liệu.
- Ghép khóa `(shop, movie)` thành một số: `shop · 10001 + movie` vượt 2^31, nên C# dùng `long`.

### Bài nâng cao gợi ý

- [1845. Seat Reservation Manager](#p1845): heap nhỏ nhất cho thao tác đặt và hủy, bài khởi động cho kỹ thuật này.
- [2353. Design a Food Rating System](#p2353): cùng mẫu "top 1 theo nhóm" với cập nhật, giải bằng tập có thứ tự hoặc heap xóa lười.
- [355. Design Twitter](#p0355): thiết kế hệ thống với truy vấn "k mục mới nhất" dùng heap.
- [295. Find Median from Data Stream](#p0295): phối hợp hai heap để trả lời truy vấn trên tập động.

### Bài liên quan (cùng tag)

- [2353. Design a Food Rating System](#p2353) (Array, Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [3885. Design Event Manager](#p3885) (Array, Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2034. Stock Price Fluctuation](#p2034) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2336. Smallest Number in Infinite Set](#p2336) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2349. Design a Number Container System](#p2349) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2424. Longest Uploaded Prefix](#p2424) (Design, Hash Table, Heap (Priority Queue), Ordered Set)

---

## <a id="p1993"></a>1993. Operations on Tree

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Tree, Depth-First Search, Breadth-First Search, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/operations-on-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1993-operations-on-tree/) · **[▶ Xem hoạt hình](../../medium/1993-operations-on-tree/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp quản lý **khóa** trên một cây có gốc (cho dưới dạng mảng cha). Người dùng có thể khóa một nút đang trống, mở khóa nút do chính mình khóa, và "nâng cấp" một nút: khóa nút đó và mở hết các nút con cháu đang bị khóa, nhưng chỉ khi nút đang trống, không tổ tiên nào bị khóa và có ít nhất một con cháu đang bị khóa.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
LockingTree(parent: int[])
lock(num: int, user: int) → bool
unlock(num: int, user: int) → bool
upgrade(num: int, user: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
LockingTree([-1, 0, 0, 1, 1, 2, 2])
lock(2, 2) → true
unlock(2, 3) → false
unlock(2, 2) → true
lock(4, 5) → true
upgrade(0, 1) → true
lock(0, 1) → false
```

### Giải thích ví dụ

Người 2 khóa nút 2, nên người 3 không mở được (`false`) còn chính người 2 thì mở được. Sau khi người 5 khóa nút 4, `upgrade(0, 1)` thành công vì nút 0 đang trống, không có tổ tiên và có con cháu 4 đang bị khóa: nút 4 được mở, nút 0 bị người 1 khóa. Do đó `lock(0, 1)` ngay sau đó trả về `false`.

### Giới hạn

- `n = parent.length`
- `2 ≤ n ≤ 2000`
- `0 ≤ parent[i] ≤ n - 1` với `i ≠ 0`
- `parent[0] = -1`
- `0 ≤ num ≤ n - 1`
- `1 ≤ user ≤ 10⁴`
- `parent` tạo thành một cây hợp lệ
- Có tối đa `2000` lệnh gọi `lock`, `unlock` và `upgrade` tổng cộng

### Cách nghĩ

- **Trạng thái cần lưu:** mỗi nút đang bị ai khóa. Một mảng `locked[v]` (0 nghĩa là trống, ngược lại là mã người dùng) là đủ cho `lock` và `unlock`: cả hai chỉ là một phép so sánh O(1).
- **Phần khó là `upgrade`:** nó hỏi về hai hướng của cây cùng lúc:
  - *Đi lên:* có tổ tiên nào bị khóa không? Mảng cha cho sẵn đường đi lên, chỉ cần lần theo `parent` tới gốc.
  - *Đi xuống:* có con cháu nào bị khóa không? Mảng cha **không** cho đường đi xuống, nên ta dựng thêm danh sách con `children[v]` ngay trong hàm khởi tạo.
- **Có nên tối ưu hơn không?** Ta có thể duy trì "số con cháu bị khóa" ở mỗi nút để trả lời O(1), nhưng `upgrade` vẫn phải mở khóa từng con cháu, nên vẫn là O(kích thước cây con). Với giới hạn đề (n và số thao tác cỡ 2000), duyệt trực tiếp là đơn giản và đủ nhanh.
- **Mẹo gộp hai việc:** khi duyệt cây con, vừa kiểm tra vừa mở khóa luôn. Nếu duyệt xong mà không gặp nút khóa nào thì cũng không có gì bị thay đổi, trả về false an toàn. Điều kiện "nút trống" và "không tổ tiên bị khóa" phải kiểm tra **trước** khi đụng vào cây con.

### Kiến thức cần có trước

- Biểu diễn cây bằng mảng cha và chuyển sang danh sách kề (danh sách con).
- Duyệt cây bằng DFS dùng ngăn xếp.
- Bài thiết kế lớp với trạng thái, như [146. LRU Cache](#p0146) (LRU Cache).

### Ý tưởng và sơ đồ

Cây mẫu: `parent = [-1, 0, 0, 1, 1, 2, 2]`, tức nút 0 có con 1, 2; nút 1 có con 3, 4; nút 2 có con 5, 6.

```mermaid
flowchart TD
    N0["0"] --> N1["1"]
    N0 --> N2["2"]
    N1 --> N3["3"]
    N1 --> N4["4 (khóa bởi user 5)"]
    N2 --> N5["5"]
    N2 --> N6["6"]
```

Khi gọi `upgrade(0, 1)`: nút 0 trống, không có tổ tiên, cây con có nút 4 đang khóa, nên nút 4 được mở và nút 0 bị khóa bởi user 1.

```mermaid
flowchart TD
    U["upgrade(num, user)"] --> A{"locked[num] khác 0?"}
    A -- "Có" --> F1(["false"])
    A -- "Không" --> B["Đi lên theo parent tới gốc"]
    B --> C{"Gặp tổ tiên bị khóa?"}
    C -- "Có" --> F1
    C -- "Không" --> D["DFS cây con:<br/>gặp nút khóa thì mở, found = true"]
    D --> E{"found?"}
    E -- "Không" --> F1
    E -- "Có" --> G(["locked[num] = user<br/>true"])
```

### Các bước giải

1. Khởi tạo: `locked = [0] * n`; với mỗi nút `v > 0`, thêm `v` vào `children[parent[v]]`.
2. `lock(num, user)`: nếu `locked[num]` khác 0 trả false; ngược lại gán `user`, trả true.
3. `unlock(num, user)`: nếu `locked[num]` khác `user` trả false; ngược lại gán 0, trả true.
4. `upgrade(num, user)`: kiểm tra nút trống; lần theo `parent` kiểm tra tổ tiên; DFS cây con bằng ngăn xếp, mở mọi nút đang khóa và ghi nhận `found`; nếu `found` thì khóa `num` cho `user` và trả true, ngược lại trả false.

### Độ phức tạp

- **Thời gian:** `lock`/`unlock` O(1); `upgrade` O(n) trường hợp xấu nhất (chuỗi tổ tiên cộng cây con).
- **Bộ nhớ:** O(n) cho mảng khóa và danh sách con.

### Sau bài này bạn nên biết

- Mảng cha chỉ cho đường **đi lên**; muốn **đi xuống** phải tự dựng danh sách con. Đây là bước chuẩn bị gặp rất nhiều ở các bài cây cho dạng mảng.
- Trong bài thiết kế, kiểm tra hết các điều kiện "chỉ đọc" trước, rồi mới thay đổi trạng thái; nếu thay đổi xen kẽ, phải chắc rằng nhánh thất bại không để lại trạng thái dở dang (ở đây nhánh thất bại không mở khóa gì).
- Chọn cấu trúc dữ liệu theo giới hạn đề: duyệt trực tiếp O(n) mỗi lần là đủ khi n và số thao tác nhỏ, không cần cây đoạn hay đếm tăng dần.

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): bài thiết kế kinh điển kết hợp nhiều cấu trúc để mọi thao tác đều O(1).
- [1483. Kth Ancestor of a Tree Node](#p1483): cũng đi lên theo mảng cha, nhưng cần nhảy nhị phân để trả lời nhanh.
- [236. Lowest Common Ancestor of a Binary Tree](13-cay-nhi-phan.md#p0236): phối hợp thông tin từ cây con và tổ tiên.
- [2003. Smallest Missing Genetic Value in Each Subtree](13-cay-nhi-phan.md#p2003): truy vấn trên mọi cây con của một cây cho bằng mảng cha.

### Bài liên quan (cùng tag)

- [690. Employee Importance](14-do-thi-bfs-dfs.md#p0690) (Array, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [1261. Find Elements in a Contaminated Binary Tree](13-cay-nhi-phan.md#p1261) (Breadth-First Search, Depth-First Search, Design, Hash Table, Tree)
- [2368. Reachable Nodes With Restrictions](14-do-thi-bfs-dfs.md#p2368) (Array, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [297. Serialize and Deserialize Binary Tree](#p0297) (Breadth-First Search, Depth-First Search, Design, Tree)
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Breadth-First Search, Depth-First Search, Design, Tree)
- [653. Two Sum IV - Input is a BST](13-cay-nhi-phan.md#p0653) (Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p2013"></a>2013. Detect Squares

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Design, Counting, Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/detect-squares/) · [Lời giải 4 ngôn ngữ](../../medium/2013-detect-squares/) · **[▶ Xem hoạt hình](../../medium/2013-detect-squares/animation.html)**

### Bài toán hỏi gì

Thiết kế một cấu trúc nhận dần các điểm trên lưới (điểm có thể trùng, mỗi bản sao tính riêng). Với một điểm truy vấn, đếm số cách chọn ba điểm đã lưu để cùng điểm truy vấn tạo thành một **hình vuông có cạnh song song trục** và diện tích dương.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
DetectSquares()
add(point: int[])
count(point: int[]) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
DetectSquares()
add([3, 10])
add([11, 2])
add([3, 2])
count([11, 10]) → 1
count([14, 8]) → 0
add([11, 2])
count([11, 10]) → 2
```

### Giải thích ví dụ

Điểm `[11, 10]` cùng ba điểm `[3, 10]`, `[3, 2]`, `[11, 2]` tạo thành hình vuông cạnh 8, nên lần `count` đầu trả về 1. Điểm `[14, 8]` không thẳng hàng ngang hay dọc với điểm nào đã lưu nên cho 0. Khi thêm `[11, 2]` lần nữa, đỉnh này có hai bản để chọn, kết quả thành 2.

### Giới hạn

- `point.length = 2`
- `0 ≤ x, y ≤ 1000`
- Có tối đa `3000` lệnh gọi `add` và `count` tổng cộng

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba điểm đã lưu, O(m³) mỗi truy vấn, quá chậm.
- **Một hình vuông được xác định bởi bao nhiêu thông tin?** Biết điểm truy vấn `(x, y)` và **một** đỉnh khác là đủ, nếu chọn khéo. Chọn đỉnh **cùng cột** `(x, py)` với `py ≠ y`: cạnh là `d = py - y`, hai đỉnh còn lại hoặc ở bên phải `(x + d, y), (x + d, py)`, hoặc ở bên trái `(x - d, y), (x - d, py)`.
- Vậy mỗi truy vấn chỉ cần duyệt các điểm **trong cột của nó**, không phải toàn bộ tập điểm.
- **Điểm trùng:** nếu mỗi góc có nhiều bản sao, số hình vuông là **tích** số bản sao của ba góc (quy tắc nhân). Nên ta lưu **số lần xuất hiện** của mỗi điểm, không lưu danh sách bản sao.
- **Cấu trúc dữ liệu:** bảng đếm `cnt[x][y]` (tọa độ chỉ 0..1000 nên mảng 1001×1001 là đủ) và, cho mỗi cột, danh sách các `y` **khác nhau** đã xuất hiện. `add` là O(1), `count` tỉ lệ với số điểm khác nhau trong cột.
- Cách chọn "đỉnh cùng cột" tránh được việc phải kiểm tra điều kiện đường chéo `|dx| = |dy|` trên mọi điểm; đó là một biến thể tương đương nhưng chậm hơn.

### Kiến thức cần có trước

- Bảng băm/mảng đếm tần suất.
- Quy tắc nhân trong tổ hợp.
- Bài thiết kế lớp có trạng thái, như [146. LRU Cache](#p0146).

### Ý tưởng và sơ đồ

Từ điểm truy vấn và đỉnh cùng cột suy ra hai hình vuông khả dĩ:

```mermaid
flowchart TD
    Q["Truy vấn (x, y)"] --> C["Đỉnh cùng cột (x, py), py ≠ y<br/>d = py - y"]
    C --> R["Vuông bên phải:<br/>(x + d, y) và (x + d, py)"]
    C --> L["Vuông bên trái:<br/>(x - d, y) và (x - d, py)"]
    R --> M["cộng cnt[x][py] × cnt[x+d][y] × cnt[x+d][py]"]
    L --> N["cộng cnt[x][py] × cnt[x-d][y] × cnt[x-d][py]"]
```

Ví dụ: thêm `(3,10)`, `(11,2)`, `(3,2)`, truy vấn `(11,10)`. Cột 11 có `y = 2`, nên `d = 2 - 10 = -8`:

```mermaid
flowchart LR
    A["Cột 11: py = 2<br/>cnt[11][2] = 1"] --> B["nx = 11 + (-8) = 3<br/>cnt[3][10] = 1, cnt[3][2] = 1<br/>→ 1"]
    A --> C["nx = 11 - (-8) = 19<br/>không có điểm → 0"]
    B --> R(["Kết quả 1"])
    C --> R
```

Thêm một bản sao `(11,2)` nữa thì `cnt[11][2] = 2` và kết quả thành 2.

### Các bước giải

1. `add(x, y)`: nếu `cnt[x][y]` đang là 0 thì thêm `y` vào danh sách của cột `x`; tăng `cnt[x][y]`.
2. `count(x, y)`: với mỗi `py` trong cột `x`, bỏ qua `py = y`; đặt `d = py - y`, `c = cnt[x][py]`.
3. Với `nx` thuộc `{x + d, x - d}` nằm trong lưới, cộng `c × cnt[nx][y] × cnt[nx][py]`.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** `add` O(1); `count` O(k) với k là số điểm khác nhau trong cột truy vấn.
- **Bộ nhớ:** O(G²) cho bảng đếm với G = 1001 (dùng bảng băm thì O(số điểm khác nhau)).

### Sau bài này bạn nên biết

- Tìm **tham số ít nhất** xác định đối tượng hình học (ở đây: một đỉnh cùng cột) để giảm số thứ phải liệt kê.
- Điểm trùng xử lý bằng **đếm + quy tắc nhân**, không lưu từng bản sao.
- Loại trường hợp suy biến (diện tích 0) bằng điều kiện `d ≠ 0`.
- Tọa độ nhỏ cho phép dùng mảng thay bảng băm, tra cứu nhanh và đơn giản.

### Bài nâng cao gợi ý

- [939. Minimum Area Rectangle](05-toan-va-bit.md#p0939): tìm hình chữ nhật song song trục có diện tích nhỏ nhất, cũng dựa vào tra cứu góc đối diện.
- [963. Minimum Area Rectangle II](05-toan-va-bit.md#p0963): hình chữ nhật xoay tùy ý, cần nhóm theo tâm và độ dài đường chéo.
- [149. Max Points on a Line](05-toan-va-bit.md#p0149): một bài hình học điểm khác dùng bảng băm để gom nhóm.

### Bài liên quan (cùng tag)

- [1656. Design an Ordered Stream](#p1656) (Array, Data Stream, Design, Hash Table)
- [2526. Find Consecutive Integers from a Data Stream](#p2526) (Counting, Data Stream, Design, Hash Table)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Hash Table)
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Data Stream, Design, Hash Table)

---

## <a id="p2034"></a>2034. Stock Price Fluctuation

**Độ khó:** Trung bình · **Tag:** Hash Table, Design, Heap (Priority Queue), Data Stream, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/stock-price-fluctuation/) · [Lời giải 4 ngôn ngữ](../../medium/2034-stock-price-fluctuation/) · **[▶ Xem hoạt hình](../../medium/2034-stock-price-fluctuation/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp `StockPrice` nhận các bản ghi `(thời điểm, giá)` đến không theo thứ tự; bản ghi mới cho cùng một thời điểm sẽ **sửa** giá cũ. Lớp phải trả lời: giá ở thời điểm mới nhất, giá cao nhất và giá thấp nhất trong các bản ghi hiện hành (đã sửa).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
StockPrice()
update(timestamp: int, price: int)
current() → int
maximum() → int
minimum() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
StockPrice()
update(1, 10)
update(2, 5)
current() → 5
maximum() → 10
update(1, 3)
maximum() → 5
update(4, 2)
minimum() → 2
```

### Giải thích ví dụ

Sau hai lần cập nhật đầu, thời điểm mới nhất là 2 nên `current()` trả về 5, còn giá cao nhất là 10. Lệnh `update(1, 3)` sửa giá ở thời điểm 1 từ 10 thành 3, nên `maximum()` giảm còn 5. Thêm giá 2 ở thời điểm 4 thì `minimum()` là 2.

### Giới hạn

- `1 ≤ timestamp, price ≤ 10⁹`
- Có tối đa `10⁵` lệnh gọi `update`, `current`, `maximum` và `minimum` tổng cộng
- `current`, `maximum` và `minimum` chỉ được gọi sau khi `update` đã được gọi ít nhất một lần

### Cách nghĩ

- **`current()` là phần dễ:** bảng băm `thời điểm → giá` luôn giữ giá đúng, cộng thêm một biến `latest` lưu thời điểm lớn nhất từng thấy.
- **Ngây thơ cho max/min:** mỗi lần hỏi thì quét cả bảng băm: O(n) mỗi truy vấn, quá chậm với 10^5 thao tác.
- **Muốn dùng heap, nhưng vướng phép sửa.** Heap trả max/min trong O(1), nhưng khi một giá bị sửa, ta phải xóa phần tử cũ nằm đâu đó giữa heap, việc mà heap thông thường không hỗ trợ.
- **Câu hỏi mở khóa:** có thật sự phải xóa ngay không? Không! Chỉ cần đảm bảo **đỉnh heap đúng khi ta nhìn vào nó**. Đó là kỹ thuật **xóa lười (lazy deletion)**:
  - Mỗi lần `update`, đẩy `(giá, thời điểm)` vào cả heap max lẫn heap min, để nguyên các bản ghi cũ.
  - Khi hỏi max, nhìn đỉnh `(p, t)`. Đối chiếu với "nguồn sự thật" là bảng băm: nếu `prices[t] != p` thì bản ghi đã lỗi thời, bỏ đi và nhìn tiếp.
- Mỗi phần tử được đẩy vào một lần và bị bỏ ra tối đa một lần, nên chi phí **khấu hao** O(log n) mỗi thao tác.
- Phương án khác: một tập có thứ tự cho phép trùng (multiset, `SortedList`) lưu các giá; khi sửa thì xóa giá cũ, thêm giá mới. Cũng O(log n), nhưng không phải ngôn ngữ nào cũng có sẵn.

### Kiến thức cần có trước

- Bảng băm.
- Heap / hàng đợi ưu tiên (min-heap, max-heap; trong Python max-heap bằng cách đổi dấu).
- Khái niệm độ phức tạp khấu hao.
- [155. Min Stack](#p0155): thiết kế cấu trúc dữ liệu trả min nhanh.

### Ý tưởng và sơ đồ

Cấu trúc gồm ba phần, bảng băm là "trọng tài":

```mermaid
flowchart LR
    U["update(t, p)"] --> H["prices[t] = p<br/>latest = max(latest, t)"]
    U --> MX["heap max: thêm (p, t)"]
    U --> MN["heap min: thêm (p, t)"]
    MX -. "đối chiếu khi hỏi" .-> H
    MN -. "đối chiếu khi hỏi" .-> H
```

Truy vấn `maximum()` với xóa lười:

```mermaid
flowchart TD
    A["Nhìn đỉnh heap max: (p, t)"] --> Q{"prices[t] == p?"}
    Q -- "Không: bản ghi đã bị sửa" --> P["Bỏ đỉnh"] --> A
    Q -- "Có" --> R(["Trả về p"])
```

Ví dụ: `update(1, 10)`, `update(2, 5)`, rồi sửa `update(1, 3)`. Heap max chứa `(10,1), (5,2), (3,1)`. Khi hỏi max, đỉnh `(10, 1)` không khớp với `prices[1] = 3` nên bị bỏ; đỉnh mới `(5, 2)` khớp, trả về 5.

### Các bước giải

1. `update(t, p)`: ghi `prices[t] = p`, cập nhật `latest`, đẩy `(p, t)` vào heap max và heap min.
2. `current()`: trả về `prices[latest]`.
3. `maximum()`: trong khi đỉnh heap max `(p, t)` có `prices[t] != p` thì bỏ đỉnh; trả về `p` của đỉnh.
4. `minimum()`: tương tự với heap min.

### Độ phức tạp

- **Thời gian:** O(log n) khấu hao mỗi thao tác (mỗi bản ghi vào và ra heap tối đa một lần).
- **Bộ nhớ:** O(n), n là số lần `update` (heap giữ cả bản ghi cũ).

### Sau bài này bạn nên biết

- **Xóa lười** là mẫu chuẩn khi cần "heap có xóa": giữ một nguồn sự thật bên ngoài và chỉ dọn rác ở đỉnh.
- Điều kiện kiểm tra lỗi thời phải dựa vào nguồn sự thật (giá hiện hành của thời điểm), không dựa vào việc "đã thấy bản ghi mới hơn".
- Một giá bị sửa về đúng giá cũ vẫn đúng: bản ghi cũ và mới đều khớp, trả về cùng giá trị.
- Đánh đổi: bộ nhớ heap có thể lớn hơn số bản ghi hiện hành; nếu cần, định kỳ xây lại heap.

### Bài nâng cao gợi ý

- [295. Find Median from Data Stream](#p0295): hai heap trên luồng dữ liệu, nền tảng cho nhiều bài thiết kế.
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218): heap max với xóa lười các tòa nhà đã kết thúc.
- [1825. Finding MK Average](#p1825): luồng dữ liệu với cửa sổ trượt, cần cấu trúc có thứ tự hỗ trợ xóa.
- [146. LRU Cache](#p0146): một bài thiết kế kinh điển khác kết hợp bảng băm với cấu trúc thứ hai.

### Bài liên quan (cùng tag)

- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Data Stream, Design, Hash Table, Ordered Set)
- [1825. Finding MK Average](#p1825) (Data Stream, Design, Heap (Priority Queue), Ordered Set)
- [1912. Design Movie Rental System](#p1912) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2102. Sequentially Ordinal Rank Tracker](17-sap-xep-heap-chia-de-tri.md#p2102) (Data Stream, Design, Heap (Priority Queue), Ordered Set)
- [2336. Smallest Number in Infinite Set](#p2336) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2349. Design a Number Container System](#p2349) (Design, Hash Table, Heap (Priority Queue), Ordered Set)

---

## <a id="p2043"></a>2043. Simple Bank System

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Design, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/simple-bank-system/) · [Lời giải 4 ngôn ngữ](../../medium/2043-simple-bank-system/) · **[▶ Xem hoạt hình](../../medium/2043-simple-bank-system/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp `Bank` quản lý một dãy tài khoản đánh số từ 1, mỗi tài khoản có số dư ban đầu. Lớp hỗ trợ chuyển tiền giữa hai tài khoản, gửi tiền và rút tiền; mỗi thao tác trả về việc nó có hợp lệ hay không (số tài khoản phải tồn tại, không tài khoản nào bị âm tiền), và thao tác không hợp lệ thì không được thay đổi gì.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Bank(balance: int[])
transfer(account1: int, account2: int, money: int) → bool
deposit(account: int, money: int) → bool
withdraw(account: int, money: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Bank([10, 100, 20, 50, 30])
withdraw(3, 10) → true
transfer(5, 1, 20) → true
deposit(5, 20) → true
transfer(3, 4, 15) → false
withdraw(10, 50) → false
```

### Giải thích ví dụ

Rút 10 từ tài khoản 3 thì nó còn 10. Chuyển 20 từ tài khoản 5 sang tài khoản 1 rồi gửi lại 20 vào tài khoản 5 đều hợp lệ. Lệnh `transfer(3, 4, 15)` thất bại vì tài khoản 3 chỉ còn 10, và `withdraw(10, 50)` thất bại vì chỉ có 5 tài khoản.

### Giới hạn

- `n = balance.length`
- `1 ≤ n, account, account1, account2 ≤ 10⁵`
- `0 ≤ balance[i], money ≤ 10¹²`
- Có tối đa `10⁴` lệnh gọi cho mỗi hàm `transfer`, `deposit`, `withdraw`

### Cách nghĩ

- **Trạng thái tối thiểu:** tài khoản được đánh số liên tiếp `1..n`, nên chỉ cần một mảng số dư, tài khoản `a` nằm ở chỉ số `a - 1`. Không cần bảng băm.
- **Điểm mấu chốt của bài thiết kế kiểu "giao dịch":** *kiểm tra trước, thay đổi sau*. Một lần chuyển tiền gồm hai bước (trừ bên gửi, cộng bên nhận). Nếu trừ xong mới phát hiện tài khoản nhận không tồn tại, ta đã để lại trạng thái hỏng. Vì vậy mọi điều kiện (hai số tài khoản hợp lệ, đủ tiền) phải được kiểm tra **hết** trước khi chạm vào số dư.
- **Thứ tự kiểm tra cũng quan trọng:** phải kiểm tra số tài khoản hợp lệ **trước** khi đọc `balance[a - 1]`, nếu không sẽ truy cập ngoài mảng.
- **Kiểu dữ liệu:** số dư và số tiền có thể tới 10^12, vượt `int` 32 bit, nên C# dùng `long`; số trong JS vẫn chính xác ở mức này.
- Chuyển tiền cho chính mình (`a = b`) vẫn đúng tự nhiên: trừ rồi cộng lại cùng một ô.

### Kiến thức cần có trước

- Mảng và ánh xạ chỉ số 1-based sang 0-based.
- Bài thiết kế lớp có trạng thái, ví dụ [155. Min Stack](#p0155) (Min Stack) hoặc [146. LRU Cache](#p0146) (LRU Cache).

### Ý tưởng và sơ đồ

Luồng xử lý của `transfer(a, b, money)`: mọi nhánh thất bại đều kết thúc **trước** khi có thay đổi nào.

```mermaid
flowchart TD
    T["transfer(a, b, money)"] --> V1{"1 <= a <= n và<br/>1 <= b <= n?"}
    V1 -- "Không" --> F(["false, không đổi gì"])
    V1 -- "Có" --> V2{"balance[a-1] >= money?"}
    V2 -- "Không" --> F
    V2 -- "Có" --> U["balance[a-1] -= money<br/>balance[b-1] += money"]
    U --> OK(["true"])
```

Một chuỗi thao tác trên số dư `[10, 100, 20, 50, 30]`:

```mermaid
flowchart LR
    S0["[10, 100, 20, 50, 30]"] -- "withdraw(3, 10): true" --> S1["[10, 100, 10, 50, 30]"]
    S1 -- "transfer(5, 1, 20): true" --> S2["[30, 100, 10, 50, 10]"]
    S2 -- "deposit(5, 20): true" --> S3["[30, 100, 10, 50, 30]"]
    S3 -- "transfer(3, 4, 15): false<br/>(chỉ có 10)" --> S3
```

### Các bước giải

1. Hàm khởi tạo lưu mảng số dư.
2. Hàm phụ `valid(a)`: trả về `1 <= a <= n`.
3. `transfer(a, b, money)`: nếu một trong hai tài khoản không hợp lệ hoặc `balance[a-1] < money` thì trả false; ngược lại trừ bên `a`, cộng bên `b`, trả true.
4. `deposit(a, money)`: nếu `a` không hợp lệ trả false; ngược lại cộng tiền, trả true.
5. `withdraw(a, money)`: nếu `a` không hợp lệ hoặc không đủ tiền trả false; ngược lại trừ tiền, trả true.

### Độ phức tạp

- **Thời gian:** O(1) cho mỗi thao tác.
- **Bộ nhớ:** O(n) cho mảng số dư.

### Sau bài này bạn nên biết

- **Kiểm tra trước, thay đổi sau** là nguyên tắc nền của mọi thao tác kiểu giao dịch: thất bại thì không để lại dấu vết.
- Kiểm tra chỉ số hợp lệ trước khi truy cập mảng; thứ tự điều kiện trong biểu thức `||`/`&&` có tác dụng "ngắt mạch" bảo vệ phép truy cập phía sau.
- Chọn kiểu số theo giới hạn đề (ở đây là `long`), đừng mặc định `int`.

### Bài nâng cao gợi ý

- [1396. Design Underground System](#p1396): thiết kế lớp lưu trạng thái tạm (khách đang trong hành trình) và thống kê, dùng bảng băm.
- [2034. Stock Price Fluctuation](#p2034): thiết kế lớp phải cho phép sửa dữ liệu cũ mà vẫn trả lời nhanh giá lớn nhất, nhỏ nhất.
- [146. LRU Cache](#p0146): bài thiết kế kinh điển cần kết hợp hai cấu trúc để mọi thao tác O(1).

### Bài liên quan (cùng tag)

- [2502. Design Memory Allocator](#p2502) (Array, Design, Hash Table, Simulation)
- [3242. Design Neighbor Sum Service](#p3242) (Array, Design, Hash Table, Simulation)
- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Hash Table)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Hash Table)
- [705. Design HashSet](#p0705) (Array, Design, Hash Table)
- [706. Design HashMap](#p0706) (Array, Design, Hash Table)

---

## <a id="p2069"></a>2069. Walking Robot Simulation II

**Độ khó:** Trung bình · **Tag:** Design, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/walking-robot-simulation-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2069-walking-robot-simulation-ii/) · **[▶ Xem hoạt hình](../../medium/2069-walking-robot-simulation-ii/animation.html)**

### Bài toán hỏi gì

Thiết kế một robot trên lưới `width x height`, bắt đầu ở góc dưới trái `(0, 0)` và quay mặt về hướng Đông. Mỗi bước nó tiến một ô; nếu ô phía trước nằm ngoài lưới thì nó quay trái 90 độ rồi thử lại. Cần hỗ trợ ba thao tác: đi `num` bước, hỏi vị trí hiện tại và hỏi hướng hiện tại.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Robot(width: int, height: int)
step(num: int)
getPos() → int[]
getDir() → string
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Robot(6, 3)
step(2)
step(2)
getPos() → [4, 0]
getDir() → "East"
step(2)
step(1)
step(4)
getPos() → [1, 2]
getDir() → "West"
```

### Giải thích ví dụ

Lưới rộng 6, cao 3. Sau 4 bước về hướng Đông robot ở `(4, 0)`. Hai bước tiếp theo đưa nó tới `(5, 0)`, rồi quay sang hướng Bắc lên `(5, 1)`; thêm một bước tới `(5, 2)`. Lệnh `step(4)` gặp mép trên nên robot quay sang hướng Tây và đi 4 ô, dừng ở `(1, 2)`, mặt hướng `"West"`.

### Giới hạn

- `2 ≤ width, height ≤ 100`
- `1 ≤ num ≤ 10⁵`
- Có tối đa `10⁴` lệnh gọi `step`, `getPos` và `getDir` tổng cộng

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng bước một. Mỗi lần gọi có thể tới 10^5 bước và có tới 10^4 lần gọi, tức khoảng 10^9 bước: quá chậm.
- **Quan sát then chốt:** robot xuất phát ở góc và chỉ quay khi chạm biên, nên nó **không bao giờ rời khỏi đường viền**. Nó cứ chạy vòng quanh chu vi hình chữ nhật theo chiều ngược kim đồng hồ.
- Vậy trạng thái của robot chỉ là **một con số**: quãng đường đã đi dọc đường viền, lấy theo modulo chu vi `P = 2(w - 1) + 2(h - 1)`. Thao tác `step` thành một phép cộng và một phép modulo, dù `num` lớn đến đâu.
- Vị trí và hướng được "giải mã" từ con số này bằng cách xem nó rơi vào cạnh nào: đáy (đi Đông), cạnh phải (đi Bắc), đỉnh (đi Tây), cạnh trái (đi Nam).
- **Cái bẫy duy nhất là gốc tọa độ.** Lúc mới tạo, robot ở `(0, 0)` và nhìn về Đông. Nhưng khi đã đi và dừng lại ở `(0, 0)` sau trọn vòng, nó vừa đi xuống cạnh trái nên đang nhìn về **Nam**. Cùng một offset 0 nhưng hai hướng khác nhau, nên cần thêm cờ `moved`.
- Tương tự ở các góc khác: robot đứng ở góc nhưng **chưa** quay, vì nó chỉ quay khi thử bước tiếp. Nên góc thuộc về cạnh mà robot vừa đi tới.

### Kiến thức cần có trước

- Thiết kế lớp với trạng thái và phương thức (bài thiết kế).
- Phép modulo để "cuộn" chuyển động có chu kỳ.
- Bài mô phỏng robot cơ bản: [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874).

### Ý tưởng và sơ đồ

Với lưới `6 x 3`, chu vi `P = 2·5 + 2·2 = 14`. Offset trên đường viền được chia thành bốn đoạn:

```mermaid
flowchart LR
    O0["offset 0<br/>(0,0)"] -- "1..5: Đông" --> O5["offset 5<br/>(5,0)"]
    O5 -- "6..7: Bắc" --> O7["offset 7<br/>(5,2)"]
    O7 -- "8..12: Tây" --> O12["offset 12<br/>(0,2)"]
    O12 -- "13..14, mà 14 chính là 0: Nam" --> O0
```

Giải mã hướng từ offset `i` và cờ `moved`:

```mermaid
flowchart TD
    I["offset i"] --> Z{"i = 0?"}
    Z -- "Có" --> MV{"Đã từng đi?"}
    MV -- "Chưa" --> E1(["East"])
    MV -- "Rồi" --> S1(["South"])
    Z -- "Không" --> A{"i không vượt w - 1?"}
    A -- "Có" --> E2(["East"])
    A -- "Không" --> B{"i không vượt (w-1) + (h-1)?"}
    B -- "Có" --> N(["North"])
    B -- "Không" --> C{"i không vượt 2(w-1) + (h-1)?"}
    C -- "Có" --> W(["West"])
    C -- "Không" --> S2(["South"])
```

Ví dụ trên lưới `6 x 3`: đi 2, rồi 2 thì offset 4, vị trí `(4, 0)`, hướng Đông. Đi thêm 2, 1, 4 thì offset 11, nằm trên cạnh đỉnh: `x = 5 - (11 - 7) = 1`, vị trí `(1, 2)`, hướng Tây.

### Các bước giải

1. Hàm khởi tạo lưu `w`, `h`, chu vi `P`, `idx = 0`, `moved = false`.
2. `step(num)`: nếu `num > 0` thì `moved = true`, `idx = (idx + num) % P`.
3. `getPos()`: lần lượt trừ độ dài từng cạnh khỏi `idx` để biết nằm trên cạnh nào rồi tính tọa độ: đáy `(i, 0)`, phải `(w-1, i)`, đỉnh `(w-1-i, h-1)`, trái `(0, h-1-i)`.
4. `getDir()`: dùng các mốc `w-1`, `(w-1)+(h-1)`, `2(w-1)+(h-1)` như sơ đồ, với trường hợp đặc biệt offset 0.

### Độ phức tạp

- **Thời gian:** O(1) cho mỗi thao tác.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Rút gọn trạng thái:** trước khi mô phỏng, hãy hỏi "trạng thái thật sự cần nhớ là gì?". Ở đây một số nguyên thay được cả cặp tọa độ và hướng.
- **Chuyển động có chu kỳ thì dùng modulo**, nhưng phải xem lại những điểm mà modulo "đánh đồng" hai trạng thái khác nhau (offset 0 trước và sau khi đi).
- Các góc là chỗ dễ sai lệch một đơn vị; hãy tự hỏi robot đang "đến" góc hay "rời" góc.
- Viết một bộ mô phỏng từng bước để đối chiếu là cách kiểm thử rất hiệu quả cho bài thiết kế kiểu này.

### Bài nâng cao gợi ý

- [1041. Robot Bounded In Circle](12-ma-tran-khoang-mo-phong.md#p1041): cũng là nhận ra tính tuần hoàn của chuyển động robot.
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054): duyệt xoắn ốc, luyện xử lý biên và đổi hướng ở góc.
- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874): phiên bản đầu, mô phỏng trực tiếp với chướng ngại vật.

### Bài liên quan (cùng tag)

- [1603. Design Parking System](#p1603) (Design, Simulation)
- [2043. Simple Bank System](#p2043) (Design, Simulation)
- [2296. Design a Text Editor](#p2296) (Design, Simulation)
- [2502. Design Memory Allocator](#p2502) (Design, Simulation)
- [3242. Design Neighbor Sum Service](#p3242) (Design, Simulation)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Simulation)

---

## <a id="p2080"></a>2080. Range Frequency Queries

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Design, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/range-frequency-queries/) · [Lời giải 4 ngôn ngữ](../../medium/2080-range-frequency-queries/) · **[▶ Xem hoạt hình](../../medium/2080-range-frequency-queries/animation.html)**

### Bài toán hỏi gì

Thiết kế một cấu trúc dữ liệu trên một mảng **không đổi**, trả lời nhanh nhiều truy vấn dạng: giá trị `value` xuất hiện bao nhiêu lần trong đoạn chỉ số từ `left` đến `right` (tính cả hai đầu)?

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
RangeFreqQuery(arr: int[])
query(left: int, right: int, value: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
RangeFreqQuery([5])
query(0, 0, 5) → 1
query(0, 0, 6) → 0
query(0, 0, 1) → 0
```

### Giải thích ví dụ

Mảng chỉ có một phần tử là 5 nên đoạn duy nhất hỏi được là từ 0 đến 0. Hỏi giá trị 5 thì đếm được 1 lần, còn 6 và 1 không có trong mảng nên cả hai truy vấn sau trả về 0.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁵`
- `1 ≤ arr[i], value ≤ 10⁴`
- `0 ≤ left ≤ right < arr.length`
- Có tối đa `10⁵` lệnh gọi `query`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn duyệt đoạn `[left, right]` và đếm, O(n) mỗi truy vấn. Với tới 10^5 truy vấn trên mảng 10^5 phần tử, tổng là 10^10: quá chậm.
- **Thử tổng tiền tố?** Với [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303), ta lưu tổng tiền tố. Ở đây cần tiền tố **cho từng giá trị**: mảng `n × (số giá trị khác nhau)`, quá tốn bộ nhớ khi có tới 10^4 giá trị.
- **Câu hỏi mở khóa:** với một giá trị cố định, thứ duy nhất quan trọng là **những vị trí nó xuất hiện**. Nếu có danh sách vị trí đã sắp xếp của `value`, câu hỏi trở thành: *có bao nhiêu phần tử của danh sách này nằm trong `[left, right]`?*
- Đếm phần tử nằm trong một khoảng của danh sách đã sắp xếp chính là việc của **tìm kiếm nhị phân**: vị trí đầu tiên `≥ right + 1` trừ vị trí đầu tiên `≥ left`.
- Tổng độ dài mọi danh sách vị trí bằng `n`, nên bộ nhớ chỉ O(n). Duyệt mảng từ trái sang phải thì mỗi danh sách tự động đã sắp xếp, không cần sắp xếp thêm.

### Kiến thức cần có trước

- Bảng băm ánh xạ giá trị → danh sách.
- Tìm kiếm nhị phân dạng `lower_bound` (xem [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035) và [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034)).
- Thiết kế lớp: tiền xử lý trong hàm khởi tạo, truy vấn nhiều lần (như [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303)).

### Ý tưởng và sơ đồ

Với `arr = [12, 33, 4, 56, 22, 2, 34, 33, 22, 12, 34, 56]`, bảng vị trí có ví dụ `33 → [1, 7]`, `22 → [4, 8]`, `4 → [2]`.

```mermaid
flowchart LR
    A["arr"] --> M["Bảng vị trí<br/>4 → [2]<br/>22 → [4, 8]<br/>33 → [1, 7]<br/>..."]
    M --> Q1["query(1, 2, 4)<br/>danh sách [2]<br/>lb(3) - lb(1) = 1 - 0"]
    M --> Q2["query(0, 11, 33)<br/>danh sách [1, 7]<br/>lb(12) - lb(0) = 2 - 0"]
    Q1 --> R1(["1"])
    Q2 --> R2(["2"])
```

Hai lần tìm nhị phân cắt danh sách vị trí thành ba phần, phần giữa là câu trả lời:

```mermaid
flowchart LR
    L["Vị trí < left<br/>(trước lb(left))"] --> MID["left ≤ vị trí ≤ right<br/>đếm = lb(right + 1) - lb(left)"]
    MID --> Rr["Vị trí > right<br/>(từ lb(right + 1))"]
```

### Các bước giải

1. Khởi tạo: duyệt `arr`, thêm chỉ số `i` vào cuối danh sách `pos[arr[i]]`.
2. Truy vấn: nếu `value` không có trong bảng, trả về `0`.
3. Ngược lại, trả về `lowerBound(pos[value], right + 1) - lowerBound(pos[value], left)`.

### Độ phức tạp

- **Thời gian:** O(n) để xây dựng; O(log n) cho mỗi truy vấn.
- **Bộ nhớ:** O(n), tổng độ dài các danh sách vị trí.

### Sau bài này bạn nên biết

- Mẫu **"danh sách vị trí + tìm nhị phân"**: đếm số lần xuất hiện của một giá trị trong một đoạn mà không cần cấu trúc phức tạp.
- Đếm phần tử trong khoảng `[a, b]` của mảng sắp xếp: `lb(b + 1) - lb(a)` (hoặc `upper_bound(b) - lower_bound(a)`).
- Khi tiền xử lý "theo mọi giá trị" tốn quá nhiều bộ nhớ, hãy chỉ lưu **những gì thực sự xuất hiện**.
- Bài có thẻ Segment Tree: cây phân đoạn với bảng đếm ở mỗi nút cũng giải được, nhưng nặng hơn nhiều so với cần thiết.

### Bài nâng cao gợi ý

- [2055. Plates Between Candles](18-mang-cong-don-va-cay-fenwick.md#p2055): truy vấn đoạn trên mảng không đổi, kết hợp tiền tố với vị trí gần nhất.
- [1146. Snapshot Array](#p1146): lưu lịch sử theo từng chỉ số, truy vấn bằng tìm nhị phân.
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307): khi mảng được cập nhật, cần cây Fenwick hoặc cây phân đoạn.

### Bài liên quan (cùng tag)

- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Binary Search, Design, Segment Tree)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Binary Search, Design, Segment Tree)
- [911. Online Election](08-tim-kiem-nhi-phan.md#p0911) (Array, Binary Search, Design, Hash Table)
- [1146. Snapshot Array](#p1146) (Array, Binary Search, Design, Hash Table)
- [1157. Online Majority Element In Subarray](18-mang-cong-don-va-cay-fenwick.md#p1157) (Array, Binary Search, Design, Segment Tree)
- [2424. Longest Uploaded Prefix](#p2424) (Binary Search, Design, Hash Table, Segment Tree)

---

## <a id="p2241"></a>2241. Design an ATM Machine

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/design-an-atm-machine/) · [Lời giải 4 ngôn ngữ](../../medium/2241-design-an-atm-machine/) · **[▶ Xem hoạt hình](../../medium/2241-design-an-atm-machine/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp `ATM` lưu năm loại tiền 20, 50, 100, 200, 500. `deposit` nạp thêm số tờ mỗi loại. `withdraw` phải rút đúng theo cách của chiếc máy này: luôn lấy nhiều tờ mệnh giá lớn nhất có thể rồi mới xuống mệnh giá nhỏ hơn. Nếu cách đó không ra đúng số tiền thì từ chối, trả về `[-1]` và không tờ nào rời máy; nếu được thì trả về số tờ đã dùng của từng loại.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
ATM()
deposit(banknotesCount: int[])
withdraw(amount: int) → int[]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
ATM()
deposit([0, 0, 1, 2, 1])
withdraw(600) → [0, 0, 1, 0, 1]
deposit([0, 1, 0, 1, 1])
withdraw(600) → [-1]
withdraw(550) → [0, 1, 0, 0, 1]
```

### Giải thích ví dụ

Lần rút 600 đầu tiên dùng một tờ 500 và một tờ 100. Sau lần nạp tiếp theo, máy có một tờ 50, ba tờ 200 và một tờ 500. Rút 600 lần nữa: máy buộc phải lấy tờ 500 trước, còn thiếu 100 mà chỉ có một tờ 50, nên từ chối dù ba tờ 200 đủ tiền. Rút 550 thì được, với một tờ 500 và một tờ 50.

### Giới hạn

- `banknotesCount.length = 5`
- `0 ≤ banknotesCount[i] ≤ 10⁹`
- `1 ≤ amount ≤ 10⁹`
- Có tối đa `5000` lệnh gọi tính chung cho `withdraw` và `deposit`
- Mỗi hàm `withdraw` và `deposit` được gọi ít nhất một lần
- Tổng của `banknotesCount[i]` trong mọi lần nạp không vượt quá `10⁹`

### Cách nghĩ

- **Đọc kỹ đề trước khi tối ưu:** đây không phải bài "đổi tiền tối ưu" như Coin Change. Đề đã quy định sẵn thuật toán của máy: tham lam từ mệnh giá lớn. Nhiệm vụ chỉ là **mô phỏng đúng**.
- **Không duyệt từng tờ:** số tờ có thể tới hàng tỷ. Với mỗi mệnh giá, số tờ lấy được tính thẳng bằng `min(số tờ đang có, số tiền còn lại / mệnh giá)`. Năm mệnh giá, năm phép tính.
- **Điểm mấu chốt là tính nguyên tử (atomic):** một lần rút thất bại không được làm mất tờ nào. Nếu vừa tính vừa trừ kho, khi phát hiện thất bại ở cuối ta phải hoàn tác. Cách sạch hơn: **lập kế hoạch trước** vào mảng `take`, chỉ khi phần dư bằng 0 mới **trừ kho**. Cùng nguyên tắc "kiểm tra trước, thay đổi sau" như bài ngân hàng.
- **Tham lam không phải lúc nào cũng tối ưu:** có một tờ 50 và ba tờ 20, rút 60 thì máy lấy tờ 50 trước, còn 10, thất bại, dù ba tờ 20 đủ trả. Nhưng đó chính là hành vi đề yêu cầu, nên ta không "sửa" nó.
- **Tràn số:** nạp nhiều lần mỗi lần tới 10^9 tờ, tổng có thể vượt `int` 32 bit; C# dùng `long` cho kho.

### Kiến thức cần có trước

- Thuật toán tham lam với tiền tệ và giới hạn của nó.
- Bài thiết kế lớp có trạng thái và giao dịch: [2043. Simple Bank System](#p2043).

### Ý tưởng và sơ đồ

Kho có `[0, 0, 1, 2, 1]` (một tờ 100, hai tờ 200, một tờ 500), rút 600:

```mermaid
flowchart TD
    S["còn 600"] --> A["500: lấy min(1, 600/500)=1, còn 100"]
    A --> B["200: lấy min(2, 100/200)=0, còn 100"]
    B --> C["100: lấy min(1, 100/100)=1, còn 0"]
    C --> D["50 và 20: lấy 0"]
    D --> Q{"còn 0?"}
    Q -- "Có" --> OK(["trừ kho, trả về [0, 0, 1, 0, 1]"])
```

Luồng tổng quát của `withdraw`, nhấn mạnh việc chỉ chạm vào kho ở nhánh thành công:

```mermaid
flowchart LR
    W["withdraw(amount)"] --> P["lập kế hoạch take<br/>từ 500 xuống 20"]
    P --> Q{"phần dư = 0?"}
    Q -- "Không" --> F(["trả về [-1]<br/>kho giữ nguyên"])
    Q -- "Có" --> U["count -= take"]
    U --> R(["trả về take"])
```

### Các bước giải

1. Giữ mảng `count[5]` số tờ mỗi loại theo thứ tự 20, 50, 100, 200, 500.
2. `deposit`: cộng từng phần tử vào `count`.
3. `withdraw(amount)`: duyệt mệnh giá từ lớn xuống nhỏ, `take[i] = min(count[i], amount / note[i])`, trừ `take[i] * note[i]` khỏi `amount`.
4. Nếu `amount` khác 0, trả về `[-1]`. Ngược lại trừ `take` khỏi `count` và trả về `take`.

### Độ phức tạp

- **Thời gian:** O(1) mỗi lần gọi: chỉ có năm mệnh giá.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Mô phỏng đúng đặc tả** quan trọng hơn tìm lời giải "tốt hơn": nếu đề quy định thuật toán, hãy làm theo nó.
- **Lập kế hoạch rồi mới cam kết** là cách đơn giản nhất để có thao tác nguyên tử, không cần hoàn tác.
- Dùng phép chia nguyên để lấy "nhiều nhất có thể" một lần, thay vì lặp từng tờ.
- Tham lam đổi tiền chỉ tối ưu với một số hệ mệnh giá; với hệ bất kỳ cần quy hoạch động.
- Để ý tràn số khi trạng thái được cộng dồn qua nhiều lần gọi.

### Bài nâng cao gợi ý

- [322. Coin Change](10-quy-hoach-dong.md#p0322): đổi tiền với số đồng ít nhất, nơi tham lam có thể sai và cần quy hoạch động.
- [518. Coin Change II](10-quy-hoach-dong.md#p0518): đếm số cách đổi tiền, quy hoạch động cái túi không giới hạn.
- [860. Lemonade Change](11-tham-lam.md#p0860): trả tiền thối bằng tham lam từ tờ lớn, cùng ý tưởng với máy ATM.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Greedy)
- [134. Gas Station](11-tham-lam.md#p0134) (Array, Greedy)
- [135. Candy](11-tham-lam.md#p0135) (Array, Greedy)

---

## <a id="p2296"></a>2296. Design a Text Editor

**Độ khó:** Khó · **Tag:** Linked List, String, Stack, Design, Simulation, Doubly-Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/design-a-text-editor/) · [Lời giải 4 ngôn ngữ](../../hard/2296-design-a-text-editor/) · **[▶ Xem hoạt hình](../../hard/2296-design-a-text-editor/animation.html)**

### Bài toán hỏi gì

Thiết kế một trình soạn thảo nhỏ có con trỏ: chèn văn bản tại con trỏ, xoá tối đa `k` ký tự bên trái con trỏ (trả về số ký tự đã xoá), và dời con trỏ sang trái hoặc phải tối đa `k` vị trí (trả về tối đa 10 ký tự nằm ngay bên trái con trỏ sau khi dời). Con trỏ không bao giờ ra ngoài văn bản.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
TextEditor()
addText(text: string)
deleteText(k: int) → int
cursorLeft(k: int) → string
cursorRight(k: int) → string
```

Ví dụ, các lệnh được gọi lần lượt:

```text
TextEditor()
addText("leetcode")
deleteText(4) → 4
addText("practice")
cursorRight(3) → "etpractice"
cursorLeft(8) → "leet"
deleteText(10) → 4
cursorLeft(2) → ""
cursorRight(6) → "practi"
```

### Giải thích ví dụ

Xoá 4 ký tự khỏi `leetcode` còn `leet`, thêm `practice` thành `leetpractice`. Con trỏ đã ở cuối nên `cursorRight(3)` không dời được, trả về 10 ký tự cuối `"etpractice"`. `cursorLeft(8)` đưa con trỏ về ngay sau `leet`; `deleteText(10)` chỉ xoá được 4 ký tự có sẵn. Còn lại `practice` với con trỏ ở đầu, nên `cursorLeft(2)` cho `""` và `cursorRight(6)` cho `"practi"`.

### Giới hạn

- `1 ≤ text.length, k ≤ 40`
- `text` chỉ gồm chữ cái tiếng Anh viết thường
- Có tối đa `2·10⁴` lệnh gọi tính chung cho `addText`, `deleteText`, `cursorLeft` và `cursorRight`

### Cách nghĩ

- **Ngây thơ:** giữ cả văn bản trong một xâu và một chỉ số con trỏ. Chèn hay xoá ở giữa xâu buộc phải dời toàn bộ phần phía sau, O(độ dài văn bản) mỗi thao tác. Với hàng chục nghìn thao tác trên văn bản dài, quá chậm.
- **Quan sát:** **mọi** thao tác đều xảy ra **ngay tại con trỏ**: chèn ở đó, xoá ở đó, dời từng bước qua ký tự kề đó, và cái cần trả về cũng là các ký tự kề con trỏ. Phần văn bản ở xa con trỏ không bao giờ bị chạm tới.
- Khi mọi hoạt động diễn ra ở "một điểm", hãy cắt cấu trúc tại điểm đó thành **hai ngăn xếp** có đỉnh quay vào con trỏ:
  - `left`: các ký tự bên trái con trỏ, ký tự sát con trỏ ở đỉnh;
  - `right`: các ký tự bên phải, ký tự sát con trỏ ở đỉnh.
- Khi đó: gõ chữ = đẩy vào `left`; xoá lùi = lấy ra khỏi `left`; dời con trỏ một bước = lấy một ký tự từ ngăn này đẩy sang ngăn kia; 10 ký tự cần trả về = 10 phần tử trên đỉnh `left`. Không còn gì phải dời hàng loạt.
- Cách khác là danh sách liên kết đôi với một nút "con trỏ" (đúng như nhãn Doubly-Linked List của bài), nhưng hai ngăn xếp đơn giản hơn và nhanh hơn trong thực tế.

### Kiến thức cần có trước

- Ngăn xếp: đẩy, lấy, xem đỉnh trong O(1).
- Bài thiết kế lớp với nhiều phương thức, như [155. Min Stack](#p0155) hay [146. LRU Cache](#p0146).

### Ý tưởng và sơ đồ

Hình dung văn bản `leet|practice` (dấu `|` là con trỏ) được giữ như sau:

```mermaid
flowchart LR
    L["left (đáy → đỉnh)<br/>l · e · e · t"] -- "đỉnh t sát con trỏ" --> C(["con trỏ"])
    R["right (đỉnh → đáy)<br/>p · r · a · c · t · i · c · e"] -- "đỉnh p sát con trỏ" --> C
```

Dò ví dụ mẫu của đề, mỗi ô ghi văn bản sau thao tác và giá trị trả về:

```mermaid
flowchart TD
    A["addText('leetcode')<br/>leetcode|"] --> B["deleteText(4) → 4<br/>leet|"]
    B --> C["addText('practice')<br/>leetpractice|"]
    C --> D["cursorRight(3) → 'etpractice'<br/>(bên phải rỗng, con trỏ đứng yên)"]
    D --> E["cursorLeft(8) → 'leet'<br/>leet|practice"]
    E --> F["deleteText(10) → 4<br/>|practice"]
    F --> G["cursorLeft(2) → ''<br/>|practice"]
    G --> H["cursorRight(6) → 'practi'<br/>practi|ce"]
```

Một bước dời con trỏ sang trái:

```mermaid
flowchart LR
    S["left: ...t | right: p..."] --> M["Lấy 't' khỏi left<br/>đẩy 't' vào right"]
    M --> T["left: ...e | right: tp..."]
```

### Các bước giải

1. `addText(text)`: đẩy lần lượt từng ký tự của `text` vào `left`.
2. `deleteText(k)`: `d = min(k, |left|)`; lấy `d` ký tự khỏi `left`; trả về `d`.
3. `cursorLeft(k)`: chuyển `min(k, |left|)` ký tự, từng cái một, từ `left` sang `right`; trả về `min(10, |left|)` ký tự cuối của `left`.
4. `cursorRight(k)`: đối xứng, chuyển từ `right` sang `left`; trả về như trên.

### Độ phức tạp

- **Thời gian:** `addText` O(|text|); `deleteText`, `cursorLeft`, `cursorRight` O(k), cộng thêm O(10) để dựng xâu trả về.
- **Bộ nhớ:** O(tổng số ký tự đã gõ) cho hai ngăn xếp.

### Sau bài này bạn nên biết

- Mẫu **"hai ngăn xếp quay mặt vào nhau"** (gap buffer) cho mọi cấu trúc có một "điểm hoạt động" duy nhất: con trỏ soạn thảo, lịch sử trình duyệt tiến/lùi.
- Luôn kẹp `k` bằng `min(k, kích thước)`: đề cho phép xoá hay dời quá giới hạn.
- Trả về đúng **tối đa 10** ký tự, có thể ít hơn hoặc là xâu rỗng.
- Trong Python, xoá cuối danh sách bằng `del left[-d:]` nhưng nhớ trường hợp `d = 0` (vì `left[-0:]` là cả danh sách!).

### Bài nâng cao gợi ý

- [1472. Design Browser History](#p1472): cùng ý tưởng điểm hoạt động, lịch sử lùi/tiến.
- [155. Min Stack](#p0155): thiết kế ngăn xếp kèm thông tin phụ.
- [1146. Snapshot Array](#p1146): một bài thiết kế khác đòi hỏi tránh sao chép toàn bộ dữ liệu.

### Bài liên quan (cùng tag)

- [1472. Design Browser History](#p1472) (Design, Doubly-Linked List, Linked List, Stack)
- [146. LRU Cache](#p0146) (Design, Doubly-Linked List, Linked List)
- [432. All O`one Data Structure](#p0432) (Design, Doubly-Linked List, Linked List)
- [460. LFU Cache](#p0460) (Design, Doubly-Linked List, Linked List)
- [844. Backspace String Compare](02-hai-con-tro.md#p0844) (Simulation, Stack, String)
- [1670. Design Front Middle Back Queue](#p1670) (Design, Doubly-Linked List, Linked List)

---

## <a id="p2336"></a>2336. Smallest Number in Infinite Set

**Độ khó:** Trung bình · **Tag:** Hash Table, Design, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-number-in-infinite-set/) · [Lời giải 4 ngôn ngữ](../../medium/2336-smallest-number-in-infinite-set/) · **[▶ Xem hoạt hình](../../medium/2336-smallest-number-in-infinite-set/animation.html)**

### Bài toán hỏi gì

Thiết kế một tập hợp ban đầu chứa **mọi số nguyên dương**. Thao tác `popSmallest` lấy ra và xóa số nhỏ nhất đang có; thao tác `addBack(num)` trả `num` lại vào tập nếu nó chưa có trong đó.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
SmallestInfiniteSet()
popSmallest() → int
addBack(num: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
SmallestInfiniteSet()
addBack(2)
popSmallest() → 1
popSmallest() → 2
popSmallest() → 3
addBack(1)
popSmallest() → 1
popSmallest() → 4
popSmallest() → 5
```

### Giải thích ví dụ

`addBack(2)` không đổi gì vì `2` vẫn còn trong tập. Ba lần `popSmallest` lấy ra `1, 2, 3`. Sau `addBack(1)`, số `1` lại là nhỏ nhất nên được lấy ra trước, rồi mới tới `4` và `5`.

### Giới hạn

- `1 ≤ num ≤ 1000`
- Có tối đa `1000` lệnh gọi tính chung cho `popSmallest` và `addBack`

### Cách nghĩ

- **Ngây thơ:** tập vô hạn không lưu được. Có thể lưu một mảng đánh dấu "đã bị lấy" cho các số đến giới hạn nào đó rồi quét từ 1 mỗi lần `popSmallest`, nhưng việc quét là O(n) và phụ thuộc vào giới hạn của đề.
- **Đặt câu hỏi đúng:** tập hợp này *trông như thế nào* sau một loạt thao tác? Các số bị lấy ra luôn là số nhỏ nhất, nên phần "chưa từng bị đụng tới" luôn là một **đoạn đuôi liên tục** `next, next+1, next+2, ...`. Đoạn đuôi vô hạn này chỉ cần **một biến đếm** `next`.
- Ngoài đoạn đuôi, tập chỉ còn vài số lẻ tẻ: những số đã bị lấy ra rồi được `addBack`. Mọi số như vậy đều **nhỏ hơn `next`** (vì nó từng bị lấy ra). Vậy nếu có số lẻ tẻ nào, số nhỏ nhất của tập chắc chắn nằm trong nhóm này.
- Nhóm lẻ tẻ cần "lấy nhỏ nhất" và "thêm vào": đúng việc của **min-heap**. Thêm một **tập băm** để biết số đã ở trong heap chưa, tránh thêm trùng.
- `addBack(num)` với `num >= next` là vô nghĩa: số đó vẫn còn trong đoạn đuôi.

### Kiến thức cần có trước

- Min-heap (hàng đợi ưu tiên): thêm và lấy nhỏ nhất trong O(log n). `heapq` trong Python, `PriorityQueue` trong C#; JS/TS phải tự viết một heap nhỏ.
- Tập băm để kiểm tra phần tử có mặt trong O(1).
- Bài nền về thiết kế cấu trúc dữ liệu như [155. Min Stack](#p0155).

### Ý tưởng và sơ đồ

Hình dung tập hợp là hai phần: heap các số trả lại (tất cả nhỏ hơn `next`) và đoạn đuôi vô hạn bắt đầu từ `next`.

```mermaid
flowchart LR
    subgraph T["Tập hợp hiện tại"]
        HP["Heap số trả lại<br/>(đều nhỏ hơn next)"]
        TL["Đoạn đuôi<br/>next, next+1, ..."]
    end
    P{"popSmallest:<br/>heap rỗng?"} -- "Không" --> A(["Lấy min của heap"])
    P -- "Có" --> B(["Trả next, rồi next tăng 1"])
    AB{"addBack(num):<br/>num < next và<br/>chưa có trong heap?"} -- "Có" --> C["Đẩy num vào heap"]
    AB -- "Không" --> D["Không làm gì"]
```

Lần theo một chuỗi thao tác:

```mermaid
flowchart TD
    S["next = 1, heap = {}"] --> O1["addBack(2): 2 ≥ next, bỏ qua"]
    O1 --> O2["pop → 1, pop → 2, pop → 3<br/>next = 4"]
    O2 --> O3["addBack(1): 1 < 4, heap = {1}"]
    O3 --> O4["pop → 1 (lấy từ heap)<br/>heap = {}"]
    O4 --> O5["pop → 4, pop → 5<br/>next = 6"]
```

### Các bước giải

1. Khởi tạo `next = 1`, heap rỗng, tập băm `inHeap` rỗng.
2. `popSmallest()`: nếu heap không rỗng, lấy min `x`, xóa `x` khỏi `inHeap`, trả `x`. Ngược lại trả `next` rồi tăng `next`.
3. `addBack(num)`: nếu `num < next` và `num` chưa có trong `inHeap`, đẩy `num` vào heap và ghi vào `inHeap`; còn lại không làm gì.

### Độ phức tạp

- **Thời gian:** O(log m) mỗi thao tác, với m là số phần tử đang nằm trong heap.
- **Bộ nhớ:** O(m), chỉ lưu các số đã được trả lại.

### Sau bài này bạn nên biết

- **Mô tả trạng thái bằng hình dạng của nó:** "một đoạn đuôi liên tục + vài ngoại lệ" là mẫu nén rất mạnh, dùng được cho tập vô hạn hoặc rất lớn.
- **Heap + tập băm:** heap không hỗ trợ "đã có chưa?", nên ghép thêm một tập băm để chặn phần tử trùng.
- Bẫy hay gặp: quên kiểm tra `num < next` trong `addBack`, khiến một số có mặt hai lần (một lần trong heap, một lần trong đoạn đuôi) và bị trả về hai lần.
- Trong C#, `HashSet.Add` trả về `false` khi phần tử đã có, tiện để gộp kiểm tra và thêm trong một bước.

### Bài nâng cao gợi ý

- [1845. Seat Reservation Manager](#p1845): gần như cùng bài, ghế được đặt và trả lại, luôn cấp ghế có số nhỏ nhất.
- [2349. Design a Number Container System](#p2349): heap theo từng nhóm, thêm kỹ thuật xóa lười khi dữ liệu bị ghi đè.
- [295. Find Median from Data Stream](#p0295): dùng hai heap phối hợp để duy trì một thống kê động.

### Bài liên quan (cùng tag)

- [1912. Design Movie Rental System](#p1912) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2034. Stock Price Fluctuation](#p2034) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2349. Design a Number Container System](#p2349) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2353. Design a Food Rating System](#p2353) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2424. Longest Uploaded Prefix](#p2424) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [3408. Design Task Manager](#p3408) (Design, Hash Table, Heap (Priority Queue), Ordered Set)

---

## <a id="p2349"></a>2349. Design a Number Container System

**Độ khó:** Trung bình · **Tag:** Hash Table, Design, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/design-a-number-container-system/) · [Lời giải 4 ngôn ngữ](../../medium/2349-design-a-number-container-system/) · **[▶ Xem hoạt hình](../../medium/2349-design-a-number-container-system/animation.html)**

### Bài toán hỏi gì

Thiết kế một hệ thống "ô chứa" đánh số bằng chỉ số. `change(index, number)` ghi `number` vào ô `index` (đè lên giá trị cũ nếu có), còn `find(number)` trả về **chỉ số nhỏ nhất** của ô đang chứa `number`, hoặc `-1` nếu không ô nào chứa nó.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
NumberContainers()
change(index: int, number: int)
find(number: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
NumberContainers()
find(10) → -1
change(2, 10)
change(1, 10)
change(3, 10)
change(5, 10)
find(10) → 1
change(1, 20)
find(10) → 2
```

### Giải thích ví dụ

Lúc đầu chưa ô nào có số 10 nên `find(10)` trả về `-1`. Sau bốn lệnh ghi, số 10 nằm ở các ô 1, 2, 3, 5 và ô nhỏ nhất là 1. Lệnh `change(1, 20)` đè ô 1 thành 20, vì vậy lần hỏi cuối chỉ còn các ô 2, 3, 5 và kết quả là 2.

### Giới hạn

- `1 ≤ index, number ≤ 10⁹`
- Tổng số lệnh gọi `change` và `find` không vượt quá `10⁵`

### Cách nghĩ

- **Ngây thơ:** lưu `index → number` rồi mỗi lần `find` thì quét mọi ô. Mỗi truy vấn O(n), quá chậm khi có tới 10⁵ thao tác.
- **Câu hỏi "nhỏ nhất trong một nhóm" lặp đi lặp lại** gợi ý: với mỗi `number`, giữ sẵn một cấu trúc trả được chỉ số nhỏ nhất nhanh, tức một **min-heap các chỉ số**.
- **Khó khăn thật sự là ghi đè.** Khi ô `i` đổi từ số `a` sang số `b`, chỉ số `i` phải rời khỏi heap của `a`. Heap không hỗ trợ xóa một phần tử bất kỳ một cách rẻ.
- **Ý tưởng then chốt: xóa lười (lazy deletion).** Không xóa ngay; cứ để chỉ số `i` nằm "mốc" trong heap của `a`. Ta luôn có bản đồ `index → number` là sự thật. Khi `find(a)` nhìn thấy đỉnh heap là `i` nhưng bản đồ nói ô `i` giờ chứa `b`, ta biết đỉnh đó đã cũ và **bỏ nó đi lúc ấy**. Mỗi phần tử chỉ được đẩy vào một lần và bị lấy ra nhiều nhất một lần, nên tổng chi phí dọn dẹp được khấu hao.
- Một chi tiết tinh tế: nếu ô `i` đổi `a → b → a`, heap của `a` có hai bản `i`. Cả hai đều "đúng" (bản đồ nói ô `i` chứa `a`), nên trả về bản nào cũng được, không sai.
- (Một hướng khác là tập có thứ tự, như `SortedSet` trong C#, cho phép xóa thật; nhưng JS/TS không có sẵn, nên heap + xóa lười gọn và đồng nhất hơn cho cả bốn ngôn ngữ.)

### Kiến thức cần có trước

- Bảng băm và min-heap.
- Bài làm quen với heap trong thiết kế: [2336. Smallest Number in Infinite Set](#p2336).
- Khái niệm chi phí khấu hao (amortized): một thao tác có thể tốn nhiều, nhưng tổng trên mọi thao tác vẫn nhỏ.

### Ý tưởng và sơ đồ

Hai cấu trúc: `at` (sự thật) và `heaps[number]` (có thể chứa phần tử cũ).

```mermaid
flowchart TD
    F["find(number)"] --> H{"Có heap cho number?"}
    H -- "Không" --> N1(["Trả -1"])
    H -- "Có" --> T{"Heap rỗng?"}
    T -- "Có" --> N2(["Trả -1"])
    T -- "Không" --> V{"at[đỉnh] == number?"}
    V -- "Không: phần tử cũ" --> POP["Bỏ đỉnh"] --> T
    V -- "Có" --> R(["Trả đỉnh"])
```

Lần theo ví dụ: ghi số 10 vào các ô 2, 1, 3, 5, rồi đổi ô 1 thành 20.

```mermaid
flowchart LR
    A["change 2,1,3,5 → 10<br/>heap[10] = {1,2,3,5}"] --> B["find(10)<br/>đỉnh 1, at[1]=10 → trả 1"]
    B --> C["change(1, 20)<br/>at[1]=20, heap[20]={1}<br/>heap[10] vẫn còn 1 (cũ)"]
    C --> D["find(10)<br/>đỉnh 1, at[1]=20 → bỏ<br/>đỉnh 2, at[2]=10 → trả 2"]
```

### Các bước giải

1. Giữ `at`: bảng băm `index → number`, và `heaps`: bảng băm `number → min-heap chỉ số`.
2. `change(index, number)`: gán `at[index] = number`, đẩy `index` vào heap của `number` (tạo heap nếu chưa có). Không đụng tới heap cũ.
3. `find(number)`: nếu không có heap thì trả `-1`. Trong khi heap còn phần tử và `at[đỉnh] != number`, bỏ đỉnh. Trả đỉnh nếu heap còn phần tử, ngược lại `-1`.

### Độ phức tạp

- **Thời gian:** O(log c) khấu hao cho mỗi thao tác, với c là số lần gọi `change` (mỗi phần tử vào heap một lần, ra tối đa một lần).
- **Bộ nhớ:** O(c), vì heap giữ cả các phần tử cũ chưa dọn.

### Sau bài này bạn nên biết

- **Xóa lười** là mẫu chuẩn khi cần "heap có cập nhật": giữ một nguồn sự thật riêng, kiểm tra đỉnh khi đọc, bỏ đỉnh nếu đã cũ.
- Phép kiểm tra "cũ hay mới" phải so với **sự thật hiện tại**, không phải với thời điểm đẩy vào. Nhờ vậy cả trường hợp đổi qua lại `a → b → a` vẫn đúng.
- Chỉ số và số có thể lớn tới 10⁹: dùng bảng băm, không dùng mảng đánh chỉ số trực tiếp.
- Khi ngôn ngữ có tập có thứ tự (`SortedSet`, `TreeSet`), có thể xóa thật thay cho xóa lười; hãy biết cả hai cách.

### Bài nâng cao gợi ý

- [2353. Design a Food Rating System](#p2353): cùng kỹ thuật xóa lười, nhưng khóa so sánh là cặp (điểm, tên).
- [2034. Stock Price Fluctuation](#p2034): giá tại một thời điểm có thể được sửa; dùng heap max/min với xóa lười.
- [295. Find Median from Data Stream](#p0295): phối hợp hai heap; biến thể có xóa phần tử cần đúng kỹ thuật này.

### Bài liên quan (cùng tag)

- [1912. Design Movie Rental System](#p1912) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2034. Stock Price Fluctuation](#p2034) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2336. Smallest Number in Infinite Set](#p2336) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2353. Design a Food Rating System](#p2353) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2424. Longest Uploaded Prefix](#p2424) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [3408. Design Task Manager](#p3408) (Design, Hash Table, Heap (Priority Queue), Ordered Set)

---

## <a id="p2353"></a>2353. Design a Food Rating System

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Design, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/design-a-food-rating-system/) · [Lời giải 4 ngôn ngữ](../../medium/2353-design-a-food-rating-system/) · **[▶ Xem hoạt hình](../../medium/2353-design-a-food-rating-system/animation.html)**

### Bài toán hỏi gì

Mỗi món ăn thuộc một ẩm thực và có một điểm đánh giá. Cần hỗ trợ hai thao tác: đổi điểm của một món, và hỏi món **tốt nhất** của một ẩm thực, tức món có điểm cao nhất; nếu hòa điểm thì chọn món có tên nhỏ hơn theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
FoodRatings(foods: string[], cuisines: string[], ratings: int[])
changeRating(food: string, newRating: int)
highestRated(cuisine: string) → string
```

Ví dụ, các lệnh được gọi lần lượt:

```text
FoodRatings(["kimchi", "miso", "sushi", "moussaka", "ramen", "bulgogi"], ["korean", "japanese", "japanese", "greek", "japanese", "korean"], [9, 12, 8, 15, 14, 7])
highestRated("korean") → "kimchi"
highestRated("japanese") → "ramen"
changeRating("sushi", 16)
highestRated("japanese") → "sushi"
changeRating("ramen", 16)
highestRated("japanese") → "ramen"
```

### Giải thích ví dụ

Ban đầu món Hàn tốt nhất là `"kimchi"` (9 so với 7 của `"bulgogi"`), món Nhật tốt nhất là `"ramen"` với 14 điểm. Khi `"sushi"` lên 16, nó vượt `"ramen"`. Sau đó `"ramen"` cũng lên 16, hai món hòa điểm và `"ramen"` thắng vì đứng trước `"sushi"` theo thứ tự từ điển.

### Giới hạn

- `1 ≤ n ≤ 2·10⁴`
- `n = foods.length = cuisines.length = ratings.length`
- `1 ≤ foods[i].length, cuisines[i].length ≤ 10`
- `foods[i]`, `cuisines[i]` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ ratings[i] ≤ 10⁸`
- Các chuỗi trong `foods` đôi một khác nhau
- Trong mọi lệnh gọi `changeRating`, `food` luôn là tên một món có trong hệ thống
- Trong mọi lệnh gọi `highestRated`, `cuisine` luôn là ẩm thực của ít nhất một món có trong hệ thống
- Tổng số lệnh gọi `changeRating` và `highestRated` không vượt quá `2·10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn `highestRated`, quét mọi món của ẩm thực đó. O(n) mỗi truy vấn, quá chậm khi có nhiều truy vấn.
- **Mỗi truy vấn chỉ nhìn một ẩm thực**, nên tách dữ liệu theo ẩm thực và giữ cho mỗi ẩm thực một cấu trúc trả "phần tử tốt nhất" nhanh: một **max-heap** theo khóa (điểm giảm dần, tên tăng dần).
- **Vấn đề là đổi điểm.** Món `sushi` đổi từ 8 lên 16; phần tử `(8, sushi)` trong heap trở nên sai. Sửa một phần tử giữa heap rất rắc rối.
- **Xóa lười:** khi đổi điểm, cứ đẩy thêm `(16, sushi)` vào heap và để `(8, sushi)` nằm đó. Một bảng băm `food → điểm hiện tại` là nguồn sự thật. Khi trả lời truy vấn, nếu đỉnh heap có điểm khác điểm hiện tại của món đó thì nó đã cũ: bỏ đi và xem đỉnh tiếp theo.
- Vì sao đỉnh "đúng" luôn là đáp án? Mọi món đều có **đúng một** phần tử mang điểm hiện tại của nó trong heap (cộng có thể vài phần tử cũ). Sau khi dọn hết phần tử cũ ở đỉnh, đỉnh là phần tử đúng tốt nhất, tức món tốt nhất.
- Chi tiết dễ sai: so sánh tên. Python và JS so chuỗi theo mã ký tự; trong C# phải dùng `string.CompareOrdinal`, vì `CompareTo` mặc định theo văn hóa (culture) có thể xếp khác.

### Kiến thức cần có trước

- Heap với khóa phức hợp (so điểm trước, rồi so tên).
- Kỹ thuật xóa lười từ [2349. Design a Number Container System](#p2349).
- Bảng băm để tra cứu điểm và ẩm thực của từng món.

### Ý tưởng và sơ đồ

Cấu trúc dữ liệu: hai bảng băm theo món, và một heap cho mỗi ẩm thực.

```mermaid
flowchart LR
    FD["Món ăn"] --> RT["rating[món]<br/>điểm hiện tại"]
    FD --> CS["cuisine[món]<br/>ẩm thực"]
    CS --> HP["heaps[ẩm thực]<br/>max-heap (điểm, tên)<br/>có thể chứa phần tử cũ"]
    Q["highestRated(c)"] --> HP
    HP -- "kiểm tra đỉnh" --> RT
```

Lần theo ẩm thực Nhật: miso 12, sushi 8, ramen 14.

```mermaid
flowchart TD
    S["heap = (14 ramen), (12 miso), (8 sushi)"] --> A["highestRated → ramen"]
    A --> B["changeRating(sushi, 16)<br/>đẩy (16 sushi); (8 sushi) thành cũ"]
    B --> C["highestRated: đỉnh (16 sushi)<br/>rating[sushi] = 16 → trả sushi"]
    C --> D["changeRating(ramen, 16)<br/>đẩy (16 ramen)"]
    D --> E["highestRated: hòa 16<br/>'ramen' < 'sushi' → đỉnh (16 ramen) → trả ramen"]
```

### Các bước giải

1. Hàm khởi tạo: với mỗi món, lưu `rating[món]`, `cuisine[món]` và đẩy `(điểm, món)` vào heap của ẩm thực tương ứng.
2. `changeRating(món, r)`: cập nhật `rating[món] = r`, đẩy `(r, món)` vào heap của `cuisine[món]`.
3. `highestRated(c)`: trong khi điểm ở đỉnh heap của `c` khác `rating` của món ở đỉnh, bỏ đỉnh; trả tên món ở đỉnh.

### Độ phức tạp

- **Thời gian:** O(n log n) để khởi tạo; mỗi thao tác sau đó O(log(n + u)) khấu hao, với u là số lần đổi điểm.
- **Bộ nhớ:** O(n + u) cho các bảng băm và heap (kể cả phần tử cũ).

### Sau bài này bạn nên biết

- **Heap + xóa lười** là lời giải chuẩn cho "lấy phần tử tốt nhất trong khi phần tử bị cập nhật".
- Khi khóa là cặp, hãy viết rõ hàm so sánh: điểm cao hơn thắng, hòa thì tên nhỏ hơn thắng. Trong Python dùng `(-điểm, tên)` để biến min-heap thành thứ tự mong muốn.
- **So sánh chuỗi theo thứ tự byte/mã ký tự** (`CompareOrdinal` trong C#) khi đề nói "thứ tự từ điển", để tránh khác biệt do văn hóa.
- Đổi điểm về đúng giá trị cũ vẫn đúng: phần tử mới và phần tử cũ giống hệt nhau, cả hai đều "hợp lệ".

### Bài nâng cao gợi ý

- [355. Design Twitter](#p0355): gộp nhiều nguồn theo thời gian bằng heap, một bài thiết kế kinh điển.
- [2034. Stock Price Fluctuation](#p2034): giá được sửa lại theo thời điểm; xóa lười trên cả heap max và heap min.
- [2349. Design a Number Container System](#p2349): cùng mẫu xóa lười với khóa đơn giản hơn.
- [1845. Seat Reservation Manager](#p1845): bài heap thiết kế nhẹ hơn để luyện tay.

### Bài liên quan (cùng tag)

- [1912. Design Movie Rental System](#p1912) (Array, Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [3885. Design Event Manager](#p3885) (Array, Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, Heap (Priority Queue), String)
- [745. Prefix and Suffix Search](16-cay-tien-to-trie.md#p0745) (Array, Design, Hash Table, String)
- [1348. Tweet Counts Per Frequency](#p1348) (Design, Hash Table, Ordered Set, String)
- [1418. Display Table of Food Orders in a Restaurant](01-mang-va-bang-bam.md#p1418) (Array, Hash Table, Ordered Set, String)

---

## <a id="p2408"></a>2408. Design SQL

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/design-sql/) · [Lời giải 4 ngôn ngữ](../../medium/2408-design-sql/) · **[▶ Xem hoạt hình](../../medium/2408-design-sql/animation.html)**

### Bài toán hỏi gì

Xây một "cơ sở dữ liệu" tí hon trong bộ nhớ: lúc tạo được cho tên các bảng và số cột của từng bảng. Cần hỗ trợ bốn thao tác: chèn một hàng (`ins`, báo thành công hay không), xóa hàng theo mã (`rmv`), đọc một ô (`sel`, trả `"<null>"` nếu không tồn tại) và xuất cả bảng thành các dòng chữ `"mã,giá trị 1,giá trị 2,..."` (`exp`). Mã hàng của mỗi bảng bắt đầu từ 1, tăng sau mỗi lần chèn thành công và không bao giờ được dùng lại.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
SQL(names: string[], columns: int[])
ins(name: string, row: string[]) → bool
rmv(name: string, rowId: int)
sel(name: string, rowId: int, columnId: int) → string
exp(name: string) → string[]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
SQL(["one", "two", "three"], [2, 3, 1])
ins("two", ["first", "second", "third"]) → true
sel("two", 1, 3) → "third"
ins("two", ["fourth", "fifth", "sixth"]) → true
exp("two") → ["1,first,second,third", "2,fourth,fifth,sixth"]
rmv("two", 1)
sel("two", 2, 2) → "fifth"
exp("two") → ["2,fourth,fifth,sixth"]
```

### Giải thích ví dụ

Hai lần chèn vào bảng `"two"` tạo ra hàng mã 1 và mã 2, nên `sel("two", 1, 3)` đọc cột 3 của hàng 1 là `"third"`. Sau khi xóa hàng 1, hàng còn lại vẫn giữ mã 2: `sel("two", 2, 2)` trả về `"fifth"` và `exp("two")` chỉ còn dòng `"2,fourth,fifth,sixth"`.

### Giới hạn

- `n = names.length = columns.length`
- `1 ≤ n ≤ 10⁴`
- `1 ≤ names[i].length, row[i].length, name.length ≤ 10`
- `names[i]`, `row[i]` và `name` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ columns[i] ≤ 10`
- `1 ≤ row.length ≤ 10`
- Các `names[i]` đôi một khác nhau
- Có tối đa `2000` lệnh gọi `ins` và `rmv`
- Có tối đa `10⁴` lệnh gọi `sel`
- Có tối đa `500` lệnh gọi `exp`

### Cách nghĩ

- Đây là bài **thiết kế**: không có thuật toán khó, cái khó là chọn đúng cấu trúc dữ liệu và **liệt kê đủ các trường hợp biên**.
- **Mọi thao tác đều là tra cứu theo khóa:** theo tên bảng, rồi theo mã hàng, rồi theo số cột. Tra cứu theo khóa → **bảng băm (hash map)**, hai tầng: `tên bảng → bản ghi bảng`, và trong mỗi bảng `mã hàng → mảng giá trị`.
- **Vì sao không dùng mảng các hàng?** Xóa hàng ở giữa mảng tốn O(r), hoặc phải để lại "lỗ" rồi bỏ qua khi xuất. Map theo mã hàng xóa trong O(1) và tự nhiên bỏ qua hàng đã xóa.
- **Thứ tự khi xuất:** `exp` phải liệt kê theo mã tăng dần. Quan sát: mã chỉ tăng, nên **thứ tự chèn chính là thứ tự mã**. Vì thế một map giữ thứ tự chèn (`dict` của Python, `Map` của JS) là đủ. `Dictionary` của C# không cam kết thứ tự, nên dùng `SortedDictionary`.
- **Bộ đếm mã riêng cho từng bảng** và chỉ tăng khi chèn thành công. Một lần chèn sai số cột không "tiêu" mất mã nào.
- **Danh sách trường hợp trả `"<null>"`/`false`/bỏ qua:** bảng không tồn tại; hàng không tồn tại (chưa từng có hoặc đã xóa); cột ngoài khoảng `1..số cột`; hàng chèn có số giá trị khác số cột. Viết kiểm tra theo đúng thứ tự bảng → hàng → cột để không truy cập vào thứ chưa tồn tại.

### Kiến thức cần có trước

- Bảng băm và map lồng nhau.
- Khác biệt giữa map giữ thứ tự chèn, map sắp xếp và map không thứ tự ở từng ngôn ngữ.
- Chỉ số 1-based so với 0-based (`columnId − 1`).
- Bài thiết kế quen thuộc như [146. LRU Cache](#p0146) để làm quen với khuôn "lớp + các phương thức".

### Ý tưởng và sơ đồ

Cấu trúc dữ liệu:

```mermaid
flowchart LR
    T["tables (hash map)"] --> A["'one' → cols = 2, nextId = 1<br/>rows = {}"]
    T --> B["'two' → cols = 3, nextId = 3"]
    B --> R1["rows: 2 → ['fourth','fifth','sixth']"]
    B -.-> X["hàng 1 đã bị xóa:<br/>không còn trong rows,<br/>mã 1 không cấp lại"]
```

Luồng kiểm tra của `sel(name, rowId, columnId)`:

```mermaid
flowchart TD
    S["sel(name, rowId, columnId)"] --> Q1{"Có bảng name?"}
    Q1 -- "Không" --> N(["Trả về chuỗi báo rỗng<br/>(chữ null trong ngoặc nhọn)"])
    Q1 -- "Có" --> Q2{"rows có rowId?"}
    Q2 -- "Không" --> N
    Q2 -- "Có" --> Q3{"1 ≤ columnId ≤ cols?"}
    Q3 -- "Không" --> N
    Q3 -- "Có" --> V(["rows[rowId][columnId − 1]"])
```

`ins` theo cùng khuôn: bảng tồn tại và độ dài hàng bằng `cols` thì lưu `rows[nextId] = row`, tăng `nextId`, trả `true`; ngược lại trả `false` và không đổi gì.

### Các bước giải

1. Hàm tạo: với mỗi cặp `(tên, số cột)` tạo bản ghi `{cols, nextId = 1, rows = map rỗng}`.
2. `ins(name, row)`: nếu bảng không có hoặc `len(row) ≠ cols` thì trả `false`; ngược lại lưu bản sao của `row` dưới mã `nextId`, tăng `nextId`, trả `true`.
3. `rmv(name, rowId)`: nếu bảng có thì xóa khóa `rowId` (không có thì thôi).
4. `sel(name, rowId, columnId)`: kiểm tra bảng → hàng → cột như sơ đồ.
5. `exp(name)`: với mỗi `(mã, hàng)` theo thứ tự mã, nối `mã` và các giá trị bằng dấu phẩy; bảng không có thì trả danh sách rỗng.

### Độ phức tạp

- **Thời gian:** `ins` O(c) để sao chép hàng c giá trị; `rmv`, `sel` O(1) trung bình (C# thêm O(log r) do `SortedDictionary`); `exp` tỉ lệ với độ dài văn bản xuất ra.
- **Bộ nhớ:** O(tổng số giá trị đang lưu).

### Sau bài này bạn nên biết

- Với bài thiết kế, hãy viết ra **bảng mọi trường hợp biên** trước khi code: thứ gì có thể không tồn tại, thứ gì có thể sai kích thước.
- Mã tự tăng không dùng lại cho phép lợi dụng "thứ tự chèn = thứ tự mã", tránh phải sắp xếp khi xuất.
- Biết map của ngôn ngữ mình có giữ thứ tự hay không: `dict` (Python 3.7+) và `Map` (JS) giữ thứ tự chèn, `Dictionary` (C#) và `HashMap` (Java) thì không.
- Lưu **bản sao** của mảng đầu vào nếu người gọi có thể sửa nó về sau.

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): LRU Cache, thiết kế kết hợp map với danh sách liên kết để giữ thứ tự sử dụng.
- [1396. Design Underground System](#p1396): map lồng nhau theo khóa ghép, cùng tinh thần "tra cứu theo nhiều tầng".
- [2349. Design a Number Container System](#p2349): map kèm cấu trúc có thứ tự để trả về phần tử nhỏ nhất.
- [2353. Design a Food Rating System](#p2353): thiết kế với cập nhật và truy vấn cực trị theo nhóm.

### Bài liên quan (cùng tag)

- [745. Prefix and Suffix Search](16-cay-tien-to-trie.md#p0745) (Array, Design, Hash Table, String)
- [2166. Design Bitset](05-toan-va-bit.md#p2166) (Array, Design, Hash Table, String)
- [2227. Encrypt and Decrypt Strings](16-cay-tien-to-trie.md#p2227) (Array, Design, Hash Table, String)
- [2353. Design a Food Rating System](#p2353) (Array, Design, Hash Table, String)
- [3484. Design Spreadsheet](#p3484) (Array, Design, Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)

---

## <a id="p2424"></a>2424. Longest Uploaded Prefix

**Độ khó:** Trung bình · **Tag:** Hash Table, Binary Search, Union-Find, Design, Binary Indexed Tree, Segment Tree, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-uploaded-prefix/) · [Lời giải 4 ngôn ngữ](../../medium/2424-longest-uploaded-prefix/) · **[▶ Xem hoạt hình](../../medium/2424-longest-uploaded-prefix/animation.html)**

### Bài toán hỏi gì

Các video đánh số `1..n` được tải lên lần lượt theo thứ tự bất kỳ, mỗi video đúng một lần. Ở mọi thời điểm cần trả lời: `i` lớn nhất sao cho các video `1, 2, ..., i` đều đã được tải lên (bằng 0 nếu video 1 chưa có).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
LUPrefix(n: int)
upload(video: int)
longest() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
LUPrefix(4)
upload(3)
longest() → 0
upload(1)
longest() → 1
upload(2)
longest() → 3
```

### Giải thích ví dụ

Khi mới có video 3, video 1 còn thiếu nên `longest()` trả về 0. Có thêm video 1 thì được 1, vì video 2 vẫn chưa lên. Sau khi tải video 2, cả ba video 1, 2, 3 đều đã có nên kết quả nhảy thẳng lên 3.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `1 ≤ video ≤ n`
- Các giá trị `video` đôi một khác nhau
- Tổng số lệnh gọi `upload` và `longest` không vượt quá `2·10⁵`
- Có ít nhất một lệnh gọi `longest`

### Cách nghĩ

- **Ngây thơ:** mỗi lần hỏi `longest`, đếm từ 1 lên cho tới video đầu tiên còn thiếu. Mỗi truy vấn O(n), tổng có thể O(n²).
- Các thẻ của bài (cây chỉ số nhị phân, cây phân đoạn, union-find, ordered set...) gợi ý những công cụ nặng. Nhưng trước khi dùng chúng, hãy hỏi: **đáp án có tính chất đặc biệt nào không?**
- **Quan sát then chốt: đáp án không bao giờ giảm.** Video đã tải thì không bị xóa, nên khi `1..i` đã đủ thì mãi mãi đủ. Đại lượng chỉ tăng → dùng **một con trỏ chỉ đi tới**.
- Sau mỗi lần đánh dấu một video, cho con trỏ `prefix` tiến lên trong khi video `prefix + 1` đã có. Video tới sớm chỉ nằm chờ trong mảng đánh dấu; khi khoảng trống trước nó được lấp, vòng lặp sẽ quét qua nó.
- **Phân tích khấu hao:** một lần `upload` có thể đẩy con trỏ đi rất xa (ví dụ video 1 tới cuối cùng), nhưng **mỗi vị trí chỉ bị con trỏ bước qua đúng một lần** trong cả vòng đời đối tượng. Tổng công sức O(n), trung bình O(1) mỗi thao tác.
- Mẹo nhỏ: thêm ô **lính canh** `n + 1` không bao giờ được đánh dấu, vòng lặp tự dừng mà không cần kiểm tra biên.

### Kiến thức cần có trước

- Mảng đánh dấu (boolean / bitmap).
- Phân tích khấu hao (amortized): tổng chi phí chia đều cho các thao tác.
- Ý tưởng "đại lượng đơn điệu thì dùng con trỏ một chiều", giống hai con trỏ trong [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003).

### Ý tưởng và sơ đồ

Lần theo ví dụ `n = 4`, tải lên 3, rồi 1, rồi 2:

```mermaid
flowchart LR
    A["upload(3)<br/>đã có: {3}<br/>video 1 thiếu → prefix = 0"] --> B["upload(1)<br/>đã có: {1, 3}<br/>tiến qua 1, dừng ở 2<br/>prefix = 1"]
    B --> C["upload(2)<br/>đã có: {1, 2, 3}<br/>tiến qua 2 và 3, dừng ở 4<br/>prefix = 3"]
```

Video 3 tới sớm nhất nhưng chỉ được "tính" ở bước cuối, khi khoảng trống tại 2 được lấp. Con trỏ không bao giờ lùi:

```mermaid
stateDiagram-v2
    [*] --> Mark: upload(video)
    Mark --> Check: đánh dấu uploaded[video]
    Check --> Advance: uploaded[prefix + 1] đúng
    Advance --> Check: prefix += 1
    Check --> [*]: uploaded[prefix + 1] sai
```

### Các bước giải

1. Hàm tạo: mảng `uploaded` kích thước `n + 2` toàn `false`, `prefix = 0`.
2. `upload(video)`: đặt `uploaded[video] = true`; trong khi `uploaded[prefix + 1]` đúng thì tăng `prefix`.
3. `longest()`: trả về `prefix`.

### Độ phức tạp

- **Thời gian:** `upload` O(1) khấu hao (O(n) cho tất cả lần tải cộng lại), `longest` O(1).
- **Bộ nhớ:** O(n) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- Trước khi rút ra cây phân đoạn hay union-find, hãy kiểm tra xem đáp án có **đơn điệu** không. Nếu có, một con trỏ thường đủ.
- Khấu hao: vòng `while` bên trong một thao tác không có nghĩa là thao tác đó chậm, nếu tổng số bước của vòng lặp bị chặn trên toàn bộ quá trình.
- Lính canh ở cuối mảng giúp vòng lặp gọn và tránh lỗi truy cập ngoài biên.
- Nếu đề cho phép **xóa** video, đáp án mất tính đơn điệu và lúc đó mới cần tới cấu trúc như ordered set hoặc cây phân đoạn.

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): tìm dãy liên tiếp dài nhất trong tập số, cùng ý "nối các đoạn liên tiếp".
- [2336. Smallest Number in Infinite Set](#p2336): con trỏ đơn điệu kết hợp với tập các số được trả lại.
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352): duy trì các đoạn liên tiếp khi số đến tùy ý, cần ordered map hoặc union-find.
- [1488. Avoid Flood in The City](11-tham-lam.md#p1488): bài mô phỏng theo thời gian cần cấu trúc có thứ tự để tìm ngày khô kế tiếp.

### Bài liên quan (cùng tag)

- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Binary Search, Design, Hash Table, Ordered Set, Union-Find)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Binary Indexed Tree, Heap (Priority Queue), Ordered Set, Segment Tree)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Binary Search, Design, Ordered Set, Segment Tree)

---

## <a id="p2502"></a>2502. Design Memory Allocator

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Design, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/design-memory-allocator/) · [Lời giải 4 ngôn ngữ](../../medium/2502-design-memory-allocator/) · **[▶ Xem hoạt hình](../../medium/2502-design-memory-allocator/animation.html)**

### Bài toán hỏi gì

Mô phỏng một dãy `n` ô nhớ. Thao tác `allocate(size, mID)` phải cấp đoạn `size` ô trống liên tiếp **nằm bên trái nhất** cho mã `mID` và trả về vị trí bắt đầu (hoặc -1 nếu không có chỗ). Thao tác `freeMemory(mID)` giải phóng **mọi** ô đang thuộc mã đó (có thể nằm ở nhiều khối khác nhau) và trả về số ô đã giải phóng.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Allocator(n: int)
allocate(size: int, mID: int) → int
freeMemory(mID: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Allocator(10)
allocate(1, 1) → 0
allocate(1, 2) → 1
allocate(1, 3) → 2
freeMemory(2) → 1
allocate(3, 4) → 3
allocate(1, 1) → 1
allocate(1, 1) → 6
freeMemory(1) → 3
allocate(10, 2) → -1
freeMemory(7) → 0
```

### Giải thích ví dụ

Ba lệnh đầu chiếm ô 0, 1, 2; giải phóng mã 2 làm ô 1 trống. Mã 4 cần 3 ô liền nhau nên phải bắt đầu ở ô 3, còn mã 1 lần lượt nhận ô 1 và ô 6. Lúc này mã 1 giữ các ô 0, 1, 6 nên `freeMemory(1)` trả về 3. Lệnh `allocate(10, 2)` thất bại vì mã 3 và 4 vẫn đang chiếm chỗ, còn mã 7 không giữ ô nào nên giải phóng được 0 ô.

### Giới hạn

- `1 ≤ n, size, mID ≤ 1000`
- Có tối đa `1000` lệnh gọi `allocate` và `freeMemory`

### Cách nghĩ

- **Đọc giới hạn trước khi thiết kế:** bộ nhớ tối đa 1000 ô, tối đa 1000 lời gọi. Một lần quét toàn bộ mảng tốn 1000 bước, nhân 1000 lời gọi là 10⁶ bước: quá nhỏ để phải dùng cây phân đoạn hay danh sách khối trống. Bài "thiết kế" này thực chất là bài **mô phỏng cho đúng**.
- **Chọn cách biểu diễn:** lưu từng khối `(start, size, mID)` nghe có vẻ "chuyên nghiệp", nhưng một mã có thể được cấp nhiều lần, và khi giải phóng phải gom hết. Cách đơn giản hơn: mảng `mem` mà `mem[i]` là mã đang giữ ô `i` (0 nếu trống). Khi đó "giải phóng mọi ô của `mID`" chỉ là một vòng lặp xóa nhãn.
- **Tìm đoạn trống trái nhất:** đi từ trái sang phải, đếm độ dài **chuỗi ô trống hiện tại** (`run`). Gặp ô bận thì `run` về 0. Khoảnh khắc đầu tiên `run == size`, đoạn kết thúc tại đây chính là đoạn trái nhất vừa khít: mọi đoạn bắt đầu sớm hơn đều đã bị một ô bận cắt ngang.
- Kỹ thuật "đếm chuỗi liên tiếp, gặp phần tử xấu thì reset" xuất hiện rất nhiều, ví dụ ở [2526. Find Consecutive Integers from a Data Stream](#p2526).

### Kiến thức cần có trước

- Mảng và duyệt tuần tự.
- Mẫu đếm độ dài chuỗi liên tiếp thỏa điều kiện (như [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485)).
- Cách viết một lớp có trạng thái (bài thiết kế), ví dụ [146. LRU Cache](#p0146).

### Ý tưởng và sơ đồ

Luồng xử lý của `allocate`:

```mermaid
flowchart TD
    S["run = 0, i = 0"] --> Q{"mem[i] == 0?"}
    Q -- "Có" --> INC["run = run + 1"]
    Q -- "Không" --> RST["run = 0"]
    INC --> F{"run == size?"}
    F -- "Có" --> FILL["Gán mID cho mem[i-size+1 .. i]"] --> RET(["Trả về i - size + 1"])
    F -- "Không" --> NX["i = i + 1"]
    RST --> NX
    NX --> E{"i < n?"}
    E -- "Có" --> Q
    E -- "Không" --> NO(["Trả về -1"])
```

Một vết chạy với `n = 10` (dấu `.` là ô trống, chữ số là mã):

```mermaid
flowchart LR
    A["allocate 1,1 / 1,2 / 1,3<br/>123......."] --> B["freeMemory(2) trả 1<br/>1.3......."]
    B --> C["allocate(3, 4) trả 3<br/>1.3444...."]
    C --> D["allocate(1,1) trả 1<br/>allocate(1,1) trả 6<br/>1134441..."]
    D --> E2["freeMemory(1) trả 3<br/>..3444...."]
```

Chú ý bước `allocate(1, 1)` thứ hai: ô 1 vừa bị chiếm nên chuỗi trống đầu tiên đủ dài là ô 6. Và `freeMemory(1)` gom đủ cả ba ô 0, 1, 6 dù chúng thuộc ba lần cấp khác nhau, nhờ cách gắn nhãn theo từng ô.

### Các bước giải

1. Khởi tạo `mem` gồm `n` số 0.
2. `allocate(size, mID)`: duyệt `i`, cập nhật `run` (tăng nếu ô trống, về 0 nếu bận). Khi `run == size`, gán `mID` cho đoạn `[i - size + 1, i]` và trả về điểm đầu. Hết vòng lặp thì trả về -1.
3. `freeMemory(mID)`: duyệt mảng, ô nào bằng `mID` thì đặt về 0 và đếm. Trả về số đếm.

### Độ phức tạp

- **Thời gian:** O(n) mỗi lời gọi, vì mỗi thao tác chỉ quét mảng một hoặc hai lần.
- **Bộ nhớ:** O(n) cho mảng nhãn.

### Sau bài này bạn nên biết

- Đọc giới hạn để quyết định độ phức tạp cần thiết: đôi khi mô phỏng thẳng là lời giải tốt nhất, viết cấu trúc phức tạp chỉ thêm lỗi.
- Gắn nhãn chủ sở hữu cho từng phần tử giúp thao tác "xóa tất cả của X" trở nên tầm thường, kể cả khi X sở hữu nhiều mảnh rời rạc.
- Mẫu "đếm chuỗi liên tiếp với reset" cho phép tìm đoạn trái nhất trong một lượt.
- Bẫy thường gặp: tính sai điểm bắt đầu (`i - size + 1`, không phải `i - size`), hoặc chỉ giải phóng khối đầu tiên của một mã.
- Nếu giới hạn lớn hơn nhiều (10⁹ ô), cần cấu trúc quản lý khoảng như cây phân đoạn lưu "đoạn trống dài nhất", hoặc tập các khoảng trống có thứ tự.

### Bài nâng cao gợi ý

- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729): quản lý các khoảng đã đặt và kiểm tra chồng lấn.
- [715. Range Module](12-ma-tran-khoang-mo-phong.md#p0715): thêm, xóa và truy vấn các khoảng; phiên bản "quy mô lớn" của việc theo dõi ô bận.
- [2276. Count Integers in Intervals](12-ma-tran-khoang-mo-phong.md#p2276): gộp khoảng động và đếm số điểm được phủ.
- [146. LRU Cache](#p0146): một bài thiết kế kinh điển khác, nơi việc chọn cấu trúc dữ liệu quyết định tất cả.

### Bài liên quan (cùng tag)

- [2043. Simple Bank System](#p2043) (Array, Design, Hash Table, Simulation)
- [3242. Design Neighbor Sum Service](#p3242) (Array, Design, Hash Table, Simulation)
- [380. Insert Delete GetRandom O(1)](#p0380) (Array, Design, Hash Table)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Array, Design, Hash Table)
- [705. Design HashSet](#p0705) (Array, Design, Hash Table)
- [706. Design HashMap](#p0706) (Array, Design, Hash Table)

---

## <a id="p2526"></a>2526. Find Consecutive Integers from a Data Stream

**Độ khó:** Trung bình · **Tag:** Hash Table, Design, Queue, Counting, Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/) · [Lời giải 4 ngôn ngữ](../../medium/2526-find-consecutive-integers-from-a-data-stream/) · **[▶ Xem hoạt hình](../../medium/2526-find-consecutive-integers-from-a-data-stream/animation.html)**

### Bài toán hỏi gì

Các số nguyên đến lần lượt theo một luồng. Sau mỗi số, cho biết `k` số **gần nhất** (nếu đã có đủ `k` số) có cùng bằng một giá trị cố định `value` hay không.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
DataStream(value: int, k: int)
consec(num: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
DataStream(4, 3)
consec(4) → false
consec(4) → false
consec(4) → true
consec(3) → false
```

### Giải thích ví dụ

Ở hai lệnh đầu mới có 1 rồi 2 số, chưa đủ `k = 3` nên trả về `false`. Lệnh thứ ba có ba số gần nhất là `4, 4, 4`, đúng bằng `value`, nên là `true`. Lệnh cuối có ba số gần nhất là `4, 4, 3` nên là `false`.

### Giới hạn

- `1 ≤ value, num ≤ 10⁹`
- `1 ≤ k ≤ 10⁵`
- Có tối đa `10⁵` lệnh gọi `consec`

### Cách nghĩ

- **Ngây thơ:** giữ một hàng đợi chứa `k` số gần nhất, mỗi lần nhận số mới thì đẩy vào, bỏ số cũ ra, rồi kiểm tra cả hàng đợi. Mỗi lần kiểm tra tốn O(k), với `k` tới 10⁵ và 10⁵ lời gọi thì quá chậm.
- **Cải tiến nửa vời:** vẫn giữ hàng đợi nhưng đếm số phần tử bằng `value` trong cửa sổ, tăng khi vào, giảm khi ra. Đã O(1) mỗi lời gọi nhưng vẫn tốn O(k) bộ nhớ.
- **Câu hỏi mấu chốt:** "`k` số cuối cùng đều bằng `value`" có nghĩa là gì nếu nhìn từ cuối luồng ngược lại? Là **chuỗi `value` liên tiếp kết thúc tại số mới nhất dài ít nhất `k`**. Ta không cần nhớ các số, chỉ cần nhớ độ dài chuỗi đó.
- Số mới bằng `value` thì chuỗi dài thêm 1; khác `value` thì chuỗi gãy, về 0. Trường hợp "chưa đủ `k` số" tự động đúng vì chuỗi không thể dài hơn số phần tử đã đến.

### Kiến thức cần có trước

- Cách viết một lớp có trạng thái giữa các lời gọi (bài thiết kế, luồng dữ liệu).
- Mẫu đếm chuỗi liên tiếp như [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485).

### Ý tưởng và sơ đồ

Trạng thái duy nhất là `run`, chuyển đổi theo số vừa đến:

```mermaid
stateDiagram-v2
    [*] --> Dem
    Dem --> Dem: num == value / run = run + 1
    Dem --> Dem: num != value / run = 0
    note right of Dem
        Trả về run >= k sau mỗi số
    end note
```

Vết chạy với `value = 4`, `k = 3`, luồng `4, 4, 4, 3`:

```mermaid
flowchart LR
    A["nhận 4<br/>run = 1<br/>false"] --> B["nhận 4<br/>run = 2<br/>false"]
    B --> C["nhận 4<br/>run = 3<br/>true"]
    C --> D["nhận 3<br/>run = 0<br/>false"]
```

### Các bước giải

1. Hàm khởi tạo lưu `value`, `k` và đặt `run = 0`.
2. `consec(num)`: nếu `num == value` thì `run += 1`, ngược lại `run = 0`.
3. Trả về `run >= k`.

### Độ phức tạp

- **Thời gian:** O(1) mỗi lời gọi.
- **Bộ nhớ:** O(1), không lưu lại số nào của luồng.

### Sau bài này bạn nên biết

- Khi câu hỏi về "cửa sổ gần nhất" chỉ cần biết **mọi phần tử đều thỏa** một điều kiện, hãy đổi sang "chuỗi thỏa điều kiện dài bao nhiêu"; cửa sổ biến mất, chỉ còn một bộ đếm.
- Với bài luồng dữ liệu, luôn tự hỏi: trạng thái **tối thiểu** cần nhớ là gì?
- Dùng `>= k` chứ không phải `== k`: khi chuỗi dài hơn `k`, `k` số cuối vẫn đều bằng `value`.
- Thẻ "Queue" của bài gợi ý cách làm hàng đợi; đó là lời giải đúng nhưng không cần thiết. Tag chỉ là gợi ý, không phải yêu cầu.

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): chuỗi liên tiếp được phép "sửa" tối đa `k` phần tử, cần cửa sổ trượt thật sự.
- [703. Kth Largest Element in a Stream](#p0703): một bài luồng dữ liệu khác, trạng thái tối thiểu là một heap kích thước `k`.
- [2502. Design Memory Allocator](#p2502): dùng lại đúng mẫu đếm chuỗi có reset để tìm đoạn ô trống.

### Bài liên quan (cùng tag)

- [2013. Detect Squares](#p2013) (Counting, Data Stream, Design, Hash Table)
- [3829. Design Ride Sharing System](#p3829) (Data Stream, Design, Hash Table, Queue)
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Data Stream, Design, Hash Table)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, Hash Table, Queue)
- [933. Number of Recent Calls](#p0933) (Data Stream, Design, Queue)
- [1656. Design an Ordered Stream](#p1656) (Data Stream, Design, Hash Table)

---

## <a id="p2671"></a>2671. Frequency Tracker

**Độ khó:** Trung bình · **Tag:** Hash Table, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/frequency-tracker/) · [Lời giải 4 ngôn ngữ](../../medium/2671-frequency-tracker/) · **[▶ Xem hoạt hình](../../medium/2671-frequency-tracker/animation.html)**

### Bài toán hỏi gì

Thiết kế một cấu trúc lưu các số, hỗ trợ thêm một số, xóa một bản sao của một số (không làm gì nếu số đó không có), và hỏi xem có số nào đang xuất hiện **đúng** `f` lần hay không.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
FrequencyTracker()
add(number: int)
deleteOne(number: int)
hasFrequency(frequency: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
FrequencyTracker()
add(3)
add(3)
hasFrequency(2) → true
```

### Giải thích ví dụ

Sau hai lệnh `add(3)`, cấu trúc chứa hai bản sao của số 3. Vì có số 3 xuất hiện đúng 2 lần nên `hasFrequency(2)` trả về `true`. Nếu hỏi `hasFrequency(1)` lúc này thì câu trả lời là `false`, do không số nào xuất hiện đúng 1 lần.

### Giới hạn

- `1 ≤ number ≤ 10⁵`
- `1 ≤ frequency ≤ 10⁵`
- Có tối đa `2·10⁵` lệnh gọi tính chung cho `add`, `deleteOne` và `hasFrequency`

### Cách nghĩ

- **Ngây thơ:** một bảng băm `số → số lần`. Thêm và xóa O(1), nhưng câu hỏi "có số nào xuất hiện đúng `f` lần?" phải quét toàn bộ bảng: O(k) mỗi lần.
- **Đảo ngược câu hỏi:** thay vì hỏi từng số có tần suất bao nhiêu, hãy duy trì luôn đáp án cho mọi tần suất: `freq[f]` = có bao nhiêu số khác nhau đang xuất hiện đúng `f` lần ("đếm của đếm").
- **Mỗi thao tác chỉ làm thay đổi một số**, chuyển nó từ tần suất `old` sang `old ± 1`. Vì vậy chỉ hai ô của `freq` đổi: `freq[old]` giảm 1, `freq[new]` tăng 1 (bỏ qua tần suất 0, vì số không còn được lưu).
- Truy vấn khi đó chỉ là một lần tra: `freq[f] > 0`.
- **Bẫy:** `deleteOne` một số không có mặt phải không làm gì, nếu không tần suất sẽ âm và `freq` hỏng.

### Kiến thức cần có trước

- Bảng băm để đếm tần suất ([1. Two Sum](01-mang-va-bang-bam.md#p0001) cho thao tác tra cứu bảng băm).
- Ý tưởng duy trì thông tin tổng hợp được cập nhật tăng dần thay vì tính lại từ đầu.

### Ý tưởng và sơ đồ

Hai bảng và cách một thao tác chạm vào chúng:

```mermaid
flowchart LR
    OP["add(x) / deleteOne(x)"] --> C["count[x]: old → new"]
    C --> D["freq[old] -= 1<br/>(nếu old > 0)"]
    C --> I["freq[new] += 1<br/>(nếu new > 0)"]
    Q["hasFrequency(f)"] --> L{"freq[f] > 0?"}
```

Lần theo chuỗi thao tác: thêm 3, thêm 3, thêm 5, xóa 3, rồi hỏi tần suất 1:

```mermaid
flowchart TD
    A["add(3): count[3] 0→1<br/>freq = {1: 1}"] --> B["add(3): count[3] 1→2<br/>freq = {1: 0, 2: 1}"]
    B --> C["add(5): count[5] 0→1<br/>freq = {1: 1, 2: 1}"]
    C --> D["deleteOne(3): count[3] 2→1<br/>freq = {1: 2, 2: 0}"]
    D --> E(["hasFrequency(1): freq[1] = 2 > 0 → true"])
```

### Các bước giải

1. Giữ `count` (số → số bản sao) và `freq` (số bản sao → số lượng số).
2. Hàm phụ `move(x, delta)`: `old = count[x]`, `new = old + delta`; giảm `freq[old]` nếu `old > 0`; tăng `freq[new]` nếu `new > 0`; lưu `count[x] = new`.
3. `add(x)`: `move(x, +1)`.
4. `deleteOne(x)`: chỉ khi `count[x] > 0` mới `move(x, -1)`.
5. `hasFrequency(f)`: trả về `freq[f] > 0`.

### Độ phức tạp

- **Thời gian:** O(1) trung bình cho mỗi thao tác.
- **Bộ nhớ:** O(k) với k là số giá trị khác nhau từng được thêm.

### Sau bài này bạn nên biết

- Mẫu **"đếm của đếm"**: khi truy vấn hỏi về tần suất chứ không về giá trị, duy trì thêm một bảng tần suất → số lượng.
- Thao tác nào chỉ thay đổi một phần tử thì chỉ cập nhật đúng những ô thông tin tổng hợp liên quan, giữ mọi thứ O(1).
- Luôn xử lý trường hợp xóa phần tử không tồn tại trong các bài thiết kế.

### Bài nâng cao gợi ý

- [895. Maximum Frequency Stack](#p0895): cũng nhóm phần tử theo tần suất, thêm yêu cầu lấy ra phần tử mới nhất trong nhóm tần suất cao nhất.
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): bài khởi động về bảng đếm tần suất, sắp xếp theo số lần xuất hiện.
- [1224. Maximum Equal Frequency](01-mang-va-bang-bam.md#p1224): dùng đúng cặp bảng `count` và `freq` để kiểm tra điều kiện trên từng tiền tố.

### Bài liên quan (cùng tag)

- [146. LRU Cache](#p0146) (Design, Hash Table)
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208) (Design, Hash Table)
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Design, Hash Table)
- [355. Design Twitter](#p0355) (Design, Hash Table)
- [380. Insert Delete GetRandom O(1)](#p0380) (Design, Hash Table)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](#p0381) (Design, Hash Table)

---

## <a id="p3242"></a>3242. Design Neighbor Sum Service

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Design, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/design-neighbor-sum-service/) · [Lời giải 4 ngôn ngữ](../../easy/3242-design-neighbor-sum-service/) · **[▶ Xem hoạt hình](../../easy/3242-design-neighbor-sum-service/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp nhận lưới vuông `n x n` chứa mỗi số từ `0` tới `n² - 1` đúng một lần. Với một giá trị cho trước, trả về tổng các ô kề cạnh (trên, dưới, trái, phải) hoặc tổng các ô kề chéo của ô chứa giá trị đó.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
NeighborSum(grid: int[][])
adjacentSum(value: int) → int
diagonalSum(value: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
NeighborSum([[0, 1, 2], [3, 4, 5], [6, 7, 8]])
adjacentSum(1) → 6
adjacentSum(4) → 16
diagonalSum(4) → 16
diagonalSum(8) → 4
```

### Giải thích ví dụ

Số 1 nằm giữa hàng đầu, kề với 0, 2 và 4 nên `adjacentSum(1) = 6`. Số 4 ở chính giữa: các ô kề cạnh cho `1 + 3 + 5 + 7 = 16`, các ô chéo cho `0 + 2 + 6 + 8 = 16`. Số 8 ở góc chỉ có một ô chéo là 4.

### Giới hạn

- `3 ≤ n = grid.length = grid[0].length ≤ 10`
- `0 ≤ grid[i][j] ≤ n² - 1`
- Mọi `grid[i][j]` đôi một khác nhau
- `value` trong `adjacentSum` và `diagonalSum` nằm trong khoảng `[0, n² - 1]`
- Có tối đa `2 * n²` lệnh gọi `adjacentSum` và `diagonalSum`

### Cách nghĩ

- **Ngây thơ:** mỗi lần hỏi, quét cả lưới để tìm ô chứa giá trị: O(n²) mỗi truy vấn.
- **Quan sát:** các giá trị khác nhau, nên mỗi giá trị ứng với **đúng một ô**. Ghi lại vị trí một lần trong hàm khởi tạo, sau đó mỗi truy vấn chỉ là tra cứu O(1) rồi cộng tối đa 4 ô.
- Vì giá trị nằm trong `0..n²-1`, có thể dùng mảng thay cho bảng băm; ở đây dùng bảng băm cho dễ đọc.
- Phần còn lại là kỹ thuật quen thuộc: mảng **độ lệch hướng** và kiểm tra ô có nằm trong lưới không.

### Kiến thức cần có trước

- Bảng băm ánh xạ giá trị → vị trí.
- Duyệt hàng xóm trong lưới bằng mảng độ lệch `(di, dj)` ([289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289)).

### Ý tưởng và sơ đồ

Lưới `[[0,1,2],[3,4,5],[6,7,8]]`, truy vấn với giá trị 4 (ở ô `(1, 1)`):

```mermaid
flowchart LR
    V["Giá trị 4"] --> P["pos[4] = (1, 1)"]
    P --> A["Kề cạnh: 1 + 7 + 3 + 5 = 16"]
    P --> D["Kề chéo: 0 + 2 + 6 + 8 = 16"]
```

Với giá trị 8 ở góc `(2, 2)`, chỉ ô chéo `(1, 1)` nằm trong lưới, nên tổng chéo là 4.

```mermaid
flowchart TD
    Q["Truy vấn value"] --> L["(i, j) = pos[value]"]
    L --> F["Với mỗi độ lệch (di, dj)"]
    F --> C{"(i+di, j+dj) nằm trong lưới?"}
    C -- "Có" --> S["Cộng grid[i+di][j+dj]"]
    C -- "Không" --> K["Bỏ qua"]
```

### Các bước giải

1. Hàm khởi tạo: lưu lưới và ghi `pos[giá trị] = (hàng, cột)` cho mọi ô.
2. `adjacentSum`: cộng các ô hợp lệ tại độ lệch `(-1,0), (1,0), (0,-1), (0,1)`.
3. `diagonalSum`: như trên với `(-1,-1), (-1,1), (1,-1), (1,1)`.

### Độ phức tạp

- **Thời gian:** O(n²) cho khởi tạo, O(1) cho mỗi truy vấn.
- **Bộ nhớ:** O(n²) cho bảng vị trí.

### Sau bài này bạn nên biết

- Bài thiết kế thường xoay quanh câu hỏi: **tính trước gì trong hàm khởi tạo** để truy vấn nhanh.
- Mảng độ lệch hướng giúp code ngắn và tránh lỗi sao chép; dùng chung một hàm cho hai loại hàng xóm.
- Luôn kiểm tra biên khi lấy hàng xóm ở cạnh và góc lưới.

### Bài nâng cao gợi ý

- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289): đếm hàng xóm cả kề cạnh lẫn kề chéo cho mọi ô.
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314): tổng một vùng quanh mỗi ô, dùng tổng tiền tố hai chiều.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): bài thiết kế với tiền xử lý để trả lời tổng hình chữ nhật trong O(1).

### Bài liên quan (cùng tag)

- [1275. Find Winner on a Tic Tac Toe Game](12-ma-tran-khoang-mo-phong.md#p1275) (Array, Hash Table, Matrix, Simulation)
- [2043. Simple Bank System](#p2043) (Array, Design, Hash Table, Simulation)
- [2352. Equal Row and Column Pairs](12-ma-tran-khoang-mo-phong.md#p2352) (Array, Hash Table, Matrix, Simulation)
- [2502. Design Memory Allocator](#p2502) (Array, Design, Hash Table, Simulation)
- [3484. Design Spreadsheet](#p3484) (Array, Design, Hash Table, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table, Matrix)

---

## <a id="p3275"></a>3275. K-th Nearest Obstacle Queries

**Độ khó:** Trung bình · **Tag:** Array, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/k-th-nearest-obstacle-queries/) · [Lời giải 4 ngôn ngữ](../../medium/3275-k-th-nearest-obstacle-queries/) · **[▶ Xem hoạt hình](../../medium/3275-k-th-nearest-obstacle-queries/animation.html)**

### Bài toán hỏi gì

Các vật cản lần lượt được đặt vào mặt phẳng tại những điểm khác nhau. Sau mỗi lần đặt, cho biết khoảng cách Manhattan `|x| + |y|` từ gốc tọa độ đến vật cản gần thứ `k`, hoặc `-1` nếu chưa đủ `k` vật cản.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `resultsArray(queries: int[][], k: int) → int[]`

```text
queries = [[1, 2], [3, 4], [2, 3], [-3, 0]], k = 2
→ [-1, 7, 5, 3]

queries = [[5, 5], [4, 4], [3, 3]], k = 1
→ [10, 8, 6]

queries = [[1, 1]], k = 2
→ [-1]
```

### Giải thích ví dụ

Khoảng cách của các vật cản lần lượt là 3, 7, 5, 3. Sau lần đầu chỉ có một vật cản nên ghi `-1`. Sau đó khoảng cách nhỏ thứ hai trong `{3, 7}` là 7, trong `{3, 5, 7}` là 5, trong `{3, 3, 5, 7}` là 3.

### Giới hạn

- `1 ≤ queries.length ≤ 2·10⁵`
- Các `queries[i]` đôi một khác nhau
- `-10⁹ ≤ queries[i][0], queries[i][1] ≤ 10⁹`
- `1 ≤ k ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** sau mỗi truy vấn, sắp xếp lại toàn bộ khoảng cách rồi lấy phần tử thứ `k`. Với `q` tới 2·10^5, chi phí O(q² log q) là quá lớn.
- **Câu hỏi then chốt:** khi các giá trị chỉ được **thêm vào** và không bao giờ bị xóa, ta thực sự cần nhớ những gì để trả lời "phần tử nhỏ thứ k"? Chỉ cần `k` giá trị nhỏ nhất. Một khoảng cách đã lớn hơn `k` giá trị khác thì mãi mãi lớn hơn chúng, không bao giờ quay lại vị trí thứ `k` được.
- Trong `k` giá trị nhỏ nhất ấy, đáp án là **giá trị lớn nhất**. Cấu trúc giữ được "lớn nhất" và cho phép thay nó nhanh chính là **max-heap kích thước k**.
- Khi có khoảng cách mới `d`: nếu heap chưa đủ `k`, thêm vào; nếu `d` nhỏ hơn đỉnh, đỉnh bị loại (nó giờ là nhỏ thứ `k + 1`) và `d` vào thay; nếu không, bỏ qua `d`.

### Kiến thức cần có trước

- Heap (hàng đợi ưu tiên): thêm và lấy đỉnh O(log k). Python chỉ có min-heap nên lưu số âm; C# dùng `PriorityQueue` với độ ưu tiên `-d`; JS/TS tự viết heap.
- Bài kinh điển "phần tử lớn thứ k": [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215).
- Khoảng cách Manhattan.

### Ý tưởng và sơ đồ

Với truy vấn `[1,2], [3,4], [2,3], [-3,0]` và `k = 2` (khoảng cách 3, 7, 5, 3):

```mermaid
flowchart LR
    Q1["d = 3<br/>heap {3}<br/>chưa đủ k → -1"] --> Q2["d = 7<br/>heap {7, 3}<br/>đỉnh 7"]
    Q2 --> Q3["d = 5 < 7<br/>bỏ 7, thêm 5<br/>heap {5, 3} → 5"]
    Q3 --> Q4["d = 3 < 5<br/>bỏ 5, thêm 3<br/>heap {3, 3} → 3"]
    Q4 --> R(["[-1, 7, 5, 3]"])
```

Quyết định tại mỗi truy vấn:

```mermaid
flowchart TD
    D["d = |x| + |y|"] --> A{"heap có ít hơn k phần tử?"}
    A -- "Có" --> P["Thêm d"]
    A -- "Không" --> B{"d < đỉnh heap?"}
    B -- "Có" --> R["Thay đỉnh bằng d"]
    B -- "Không" --> S["Bỏ qua d"]
    P --> O{"heap đủ k?"}
    R --> O
    S --> O
    O -- "Có" --> T["Ghi đỉnh heap"]
    O -- "Không" --> U["Ghi -1"]
```

### Các bước giải

1. Tạo max-heap rỗng.
2. Với mỗi truy vấn, tính `d = |x| + |y|`.
3. Nếu heap có ít hơn `k` phần tử, thêm `d`; ngược lại, nếu `d` nhỏ hơn đỉnh thì thay đỉnh bằng `d`.
4. Ghi đỉnh heap nếu heap có đủ `k` phần tử, ngược lại ghi `-1`.

### Độ phức tạp

- **Thời gian:** O(q log k), mỗi truy vấn tốn nhiều nhất một thao tác heap.
- **Bộ nhớ:** O(k) ngoài kết quả.

### Sau bài này bạn nên biết

- Mẫu **"k nhỏ nhất dùng max-heap, k lớn nhất dùng min-heap"**: nghe ngược nhưng hợp lý, vì đỉnh heap là phần tử **biên** cần bị loại đầu tiên.
- Dữ liệu chỉ thêm, không xóa, cho phép vứt bỏ vĩnh viễn những gì đã vượt khỏi top k.
- Dùng thao tác "thay đỉnh" (`heapreplace`, `DequeueEnqueue`) gộp lấy ra và thêm vào thành một lần sàng, nhanh hơn hai thao tác riêng.
- Tọa độ tới 10^9 nên khoảng cách tới 2·10^9: vẫn vừa số nguyên 32 bit có dấu, nhưng chỉ vừa sát; cộng thêm gì nữa là phải dùng 64 bit.

### Bài nâng cao gợi ý

- [703. Kth Largest Element in a Stream](#p0703): cùng mẫu heap kích thước k trên luồng dữ liệu.
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): k điểm gần gốc nhất theo khoảng cách Euclid.
- [295. Find Median from Data Stream](#p0295): hai heap để giữ trung vị khi dữ liệu liên tục được thêm.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Heap (Priority Queue))
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Heap (Priority Queue))
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Heap (Priority Queue))
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue))
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Heap (Priority Queue))
- [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373) (Array, Heap (Priority Queue))

---

## <a id="p3408"></a>3408. Design Task Manager

**Độ khó:** Trung bình · **Tag:** Hash Table, Design, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/design-task-manager/) · [Lời giải 4 ngôn ngữ](../../medium/3408-design-task-manager/) · **[▶ Xem hoạt hình](../../medium/3408-design-task-manager/animation.html)**

### Bài toán hỏi gì

Thiết kế một bộ quản lý công việc: mỗi việc có người sở hữu, mã việc và độ ưu tiên. Cần hỗ trợ thêm việc, sửa độ ưu tiên, xóa việc, và "chạy việc đứng đầu": lấy việc có độ ưu tiên cao nhất (hòa thì mã việc lớn hơn), xóa nó và trả về người sở hữu, hoặc -1 nếu không còn việc.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
TaskManager(tasks: int[][])
add(userId: int, taskId: int, priority: int)
edit(taskId: int, newPriority: int)
rmv(taskId: int)
execTopTask() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
TaskManager([[1, 101, 10], [2, 102, 20], [3, 103, 15]])
add(4, 104, 5)
edit(102, 8)
execTopTask() → 3
rmv(101)
add(5, 105, 15)
execTopTask() → 5
```

### Giải thích ví dụ

Sau `edit(102, 8)`, các việc 101, 102, 103, 104 có độ ưu tiên 10, 8, 15, 5. Lệnh `execTopTask()` đầu tiên lấy việc 103 và trả về chủ của nó là 3. Tiếp theo việc 101 bị xóa, việc 105 của người 5 được thêm với độ ưu tiên 15, cao hơn 8 và 5, nên lần gọi sau trả về 5.

### Giới hạn

- `1 ≤ tasks.length ≤ 10⁵`
- `0 ≤ userId ≤ 10⁵`
- `0 ≤ taskId ≤ 10⁵`
- `0 ≤ priority ≤ 10⁹`
- `0 ≤ newPriority ≤ 10⁹`
- Có tổng cộng tối đa `2·10⁵` lệnh gọi các phương thức `add`, `edit`, `rmv` và `execTopTask`
- Dữ liệu vào được sinh sao cho `taskId` luôn hợp lệ

### Cách nghĩ

- **Thao tác chính** là "lấy phần tử lớn nhất rồi xóa": dấu hiệu rõ ràng của **heap (hàng đợi ưu tiên)**.
- **Vướng mắc:** heap nhị phân không tìm và xóa được một phần tử bất kỳ một cách rẻ. Vậy `edit` và `rmv` làm sao?
- **Ý tưởng then chốt: xóa lười (lazy deletion).** Đừng sửa heap. Giữ một bảng băm `info` là **nguồn sự thật**: `taskId → (userId, priority)` của trạng thái hiện tại. Heap được phép chứa các bản ghi cũ.
  - `edit`: đẩy bản ghi mới với độ ưu tiên mới; bản ghi cũ tự trở nên "lỗi thời" vì không còn khớp với `info`.
  - `rmv`: chỉ xóa khỏi `info`.
  - `execTopTask`: bóc đỉnh heap cho tới khi gặp bản ghi **khớp** với `info`; đó mới là việc thật.
- **Tại sao vẫn nhanh?** Mỗi bản ghi được đẩy vào một lần và bóc ra nhiều nhất một lần, nên tổng chi phí bóc lười được "trả trước" bởi các lần đẩy: O(log N) khấu hao.
- Cấu trúc thay thế là cây cân bằng có thứ tự (SortedList), xóa trực tiếp được; nhưng heap + bảng băm có sẵn trong mọi ngôn ngữ (JS phải tự viết heap).

### Kiến thức cần có trước

- Heap nhị phân và hàng đợi ưu tiên; khóa so sánh nhiều tiêu chí.
- Bảng băm.
- Phân tích khấu hao ở mức cơ bản.

### Ý tưởng và sơ đồ

Chạy ví dụ mẫu: ban đầu các việc 101 (ưu tiên 10), 102 (20), 103 (15); thêm 104 (5); sửa 102 thành 8.

```mermaid
flowchart TD
    H["Heap: (20,102) (15,103) (10,101) (8,102) (5,104)"] --> P1["Bóc (20,102)<br/>info[102] có ưu tiên 8: lỗi thời, bỏ"]
    P1 --> P2["Bóc (15,103)<br/>khớp info"]
    P2 --> R(["Xóa 103, trả về user 3"])
```

Vòng đời của một bản ghi trong heap:

```mermaid
stateDiagram-v2
    [*] --> HopLe: add hoặc edit đẩy vào
    HopLe --> LoiThoi: edit sau đó hoặc rmv
    HopLe --> DaChay: execTopTask bóc ra và khớp info
    LoiThoi --> BoQua: execTopTask bóc ra, không khớp
    DaChay --> [*]
    BoQua --> [*]
```

### Các bước giải

1. Hàm tạo: gọi `add` cho từng việc ban đầu.
2. `add(u, t, p)`: `info[t] = (u, p)`, đẩy `(p, t, u)` vào heap max.
3. `edit(t, p)`: gọi `add` với người sở hữu hiện tại và ưu tiên mới.
4. `rmv(t)`: xóa `t` khỏi `info`.
5. `execTopTask`: lặp bóc đỉnh; nếu `info[t]` tồn tại và đúng `(u, p)` thì xóa `t`, trả về `u`. Heap rỗng thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(log N) khấu hao cho mỗi thao tác, N là tổng số bản ghi từng đẩy vào.
- **Bộ nhớ:** O(N) cho heap và bảng băm.

### Sau bài này bạn nên biết

- **Heap + bảng băm + xóa lười** là bộ ba chuẩn cho "hàng đợi ưu tiên có sửa/xóa phần tử".
- Khi kiểm tra bản ghi còn hợp lệ, so khớp **toàn bộ** trạng thái (cả ưu tiên lẫn người sở hữu), không chỉ sự tồn tại của khóa: một việc có thể bị xóa rồi thêm lại.
- Mã hóa tiêu chí hòa vào khóa heap: `(-priority, -taskId)` cho heap min, hoặc so sánh hai tầng trong heap tự viết.

### Bài nâng cao gợi ý

- [1845. Seat Reservation Manager](#p1845): heap đơn giản cho "lấy nhỏ nhất".
- [2353. Design a Food Rating System](#p2353): cùng mẫu heap + xóa lười theo từng nhóm.
- [2034. Stock Price Fluctuation](#p2034): heap lười để lấy max/min khi giá trị bị sửa.
- [355. Design Twitter](#p0355): thiết kế kết hợp bảng băm và heap.

### Bài liên quan (cùng tag)

- [1912. Design Movie Rental System](#p1912) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2034. Stock Price Fluctuation](#p2034) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2336. Smallest Number in Infinite Set](#p2336) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2349. Design a Number Container System](#p2349) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2353. Design a Food Rating System](#p2353) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2424. Longest Uploaded Prefix](#p2424) (Design, Hash Table, Heap (Priority Queue), Ordered Set)

---

## <a id="p3484"></a>3484. Design Spreadsheet

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Design, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/design-spreadsheet/) · [Lời giải 4 ngôn ngữ](../../medium/3484-design-spreadsheet/) · **[▶ Xem hoạt hình](../../medium/3484-design-spreadsheet/animation.html)**

### Bài toán hỏi gì

Thiết kế một bảng tính nhỏ có 26 cột (`A` tới `Z`) và một số hàng. Cần hỗ trợ: gán giá trị cho một ô, đặt lại ô về 0, và tính công thức dạng `=X+Y`, trong đó mỗi toán hạng là tên ô (như `B7`) hoặc một số nguyên không âm.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Spreadsheet(rows: int)
setCell(cell: string, value: int)
resetCell(cell: string)
getValue(formula: string) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Spreadsheet(3)
getValue("=5+7") → 12
setCell("A1", 10)
getValue("=A1+6") → 16
setCell("B2", 15)
getValue("=A1+B2") → 25
resetCell("A1")
getValue("=A1+B2") → 15
```

### Giải thích ví dụ

`"=5+7"` chỉ gồm hai số nên cho `12`. Sau khi `A1 = 10`, công thức `"=A1+6"` cho `16`; thêm `B2 = 15` thì `"=A1+B2"` cho `25`. Khi `A1` bị đặt lại về 0, cùng công thức đó chỉ còn `0 + 15 = 15`.

### Giới hạn

- `1 ≤ rows ≤ 10³`
- `0 ≤ value ≤ 10⁵`
- Công thức luôn có dạng `"=X+Y"`, trong đó `X` và `Y` là tên ô hợp lệ hoặc số nguyên không âm có giá trị không quá `10⁵`
- Mỗi tên ô gồm một chữ cái in hoa từ `'A'` đến `'Z'`, theo sau là số hàng từ `1` đến `rows`
- Tổng cộng có tối đa `10⁴` lệnh gọi `setCell`, `resetCell` và `getValue`

### Cách nghĩ

- **Ngây thơ:** tạo ma trận `rows × 26` và chuyển tên ô thành chỉ số hàng/cột. Cách này đúng, nhưng tốn bộ nhớ cho cả những ô chưa bao giờ được gán (số hàng có thể lên tới 1000, nhưng số lệnh thì ít).
- **Quan sát:** đề không bao giờ hỏi duyệt theo hàng hay cột; mọi thao tác chỉ đọc/ghi **một ô theo tên**. Vậy bảng băm với khóa là chính chuỗi tên ô (`"A1"`) là đủ. Ô không có trong bảng nghĩa là 0, và "đặt lại" chỉ là xóa khóa.
- Phần còn lại là **phân tích cú pháp** công thức: bỏ dấu `=`, tách tại dấu `+`, rồi xác định mỗi phần là tên ô (bắt đầu bằng chữ cái) hay số (bắt đầu bằng chữ số).
- Bài dạy một nguyên tắc thiết kế quan trọng: **chọn cấu trúc dữ liệu theo các thao tác được hỏi**, không theo hình dạng "tự nhiên" của dữ liệu. Bảng tính trông như ma trận, nhưng truy cập thì như từ điển.

### Kiến thức cần có trước

- Bảng băm và giá trị mặc định khi khóa vắng mặt.
- Tách chuỗi (`split`) và chuyển chuỗi thành số.
- Bài thiết kế lớp quen thuộc như [146. LRU Cache](#p0146).

### Ý tưởng và sơ đồ

Một chuỗi thao tác mẫu:

```mermaid
sequenceDiagram
    participant U as Người dùng
    participant S as Spreadsheet (bảng băm)
    U->>S: getValue('=5+7')
    S-->>U: 12
    U->>S: setCell('A1', 10)
    U->>S: getValue('=A1+6')
    S-->>U: 16
    U->>S: setCell('B2', 15)
    U->>S: getValue('=A1+B2')
    S-->>U: 25
    U->>S: resetCell('A1')
    U->>S: getValue('=A1+B2')
    S-->>U: 15 (A1 vắng mặt nên là 0)
```

Cách đánh giá một toán hạng:

```mermaid
flowchart TD
    F["Công thức '=X+Y'"] --> SP["Bỏ '=', tách tại '+'"]
    SP --> T["Toán hạng token"]
    T --> Q{"Ký tự đầu là chữ cái?"}
    Q -- "Có" --> C["Tra bảng băm,<br/>vắng mặt thì 0"]
    Q -- "Không" --> N["Chuyển thành số nguyên"]
    C --> SUM(["Cộng hai toán hạng"])
    N --> SUM
```

### Các bước giải

1. Hàm khởi tạo tạo bảng băm rỗng (không cần dùng số hàng).
2. `setCell(cell, value)`: lưu `cells[cell] = value`.
3. `resetCell(cell)`: xóa khóa `cell` nếu có.
4. `getValue(formula)`: bỏ ký tự đầu, tách tại `+`, đánh giá từng phần như sơ đồ, trả về tổng.

### Độ phức tạp

- **Thời gian:** O(1) mỗi thao tác (độ dài công thức rất ngắn).
- **Bộ nhớ:** O(số ô đã được gán), không phụ thuộc kích thước bảng.

### Sau bài này bạn nên biết

- Lưu **thưa** (chỉ những gì khác mặc định) khi phần lớn dữ liệu bằng giá trị mặc định.
- "Đặt lại về mặc định" trong lưu thưa = xóa khóa, giữ bảng băm gọn.
- Phân biệt token bằng ký tự đầu là cách phân tích cú pháp đơn giản và đủ dùng cho ngữ pháp nhỏ.
- Nếu đề mở rộng (công thức tham chiếu lẫn nhau, cập nhật lan truyền), sẽ cần đồ thị phụ thuộc và sắp xếp tô-pô.

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): thiết kế lớp với bảng băm kết hợp danh sách liên kết.
- [1146. Snapshot Array](#p1146): lưu thưa theo phiên bản, chỉ ghi những ô bị thay đổi.
- [1001. Grid Illumination](01-mang-va-bang-bam.md#p1001): lưới rất lớn nhưng chỉ lưu thông tin thưa bằng bảng băm.

### Bài liên quan (cùng tag)

- [745. Prefix and Suffix Search](16-cay-tien-to-trie.md#p0745) (Array, Design, Hash Table, String)
- [2166. Design Bitset](05-toan-va-bit.md#p2166) (Array, Design, Hash Table, String)
- [2227. Encrypt and Decrypt Strings](16-cay-tien-to-trie.md#p2227) (Array, Design, Hash Table, String)
- [2353. Design a Food Rating System](#p2353) (Array, Design, Hash Table, String)
- [2408. Design SQL](#p2408) (Array, Design, Hash Table, String)
- [3242. Design Neighbor Sum Service](#p3242) (Array, Design, Hash Table, Matrix)

---

## <a id="p3636"></a>3636. Threshold Majority Queries

**Độ khó:** Khó · **Tag:** Array, Hash Table, Binary Search, Divide and Conquer, Counting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/threshold-majority-queries/) · [Lời giải 4 ngôn ngữ](../../hard/3636-threshold-majority-queries/) · **[▶ Xem hoạt hình](../../hard/3636-threshold-majority-queries/animation.html)**

### Bài toán hỏi gì

Cho một mảng và rất nhiều truy vấn, mỗi truy vấn gồm một đoạn chỉ số `[l, r]` và một ngưỡng. Với mỗi truy vấn, cần tìm giá trị xuất hiện nhiều lần nhất trong đoạn (nếu hòa thì lấy giá trị nhỏ nhất); nếu số lần xuất hiện của nó đạt ngưỡng thì trả về giá trị đó, ngược lại trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subarrayMajority(nums: int[], queries: int[][]) → int[]`

```text
nums = [1, 1, 2, 2, 1, 1], queries = [[0, 5, 4], [0, 3, 3], [2, 3, 2]]
→ [1, -1, 2]

nums = [3, 2, 3, 2, 3, 2, 3]
queries = [[0, 6, 4], [1, 5, 2], [2, 4, 1], [3, 3, 1]]
→ [3, 2, 3, 2]

nums = [7], queries = [[0, 0, 1]]
→ [7]
```

### Giải thích ví dụ

Đoạn `[0, 5]` có số `1` xuất hiện 4 lần, đạt ngưỡng 4 nên trả về `1`. Đoạn `[0, 3]` có `1` và `2` đều xuất hiện 2 lần, chưa tới ngưỡng 3 nên trả về `-1`. Đoạn `[2, 3]` gồm hai số `2`, đạt ngưỡng 2 nên trả về `2`.

### Giới hạn

- `1 ≤ nums.length = n ≤ 10⁴`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ queries.length ≤ 5·10⁴`
- `queries[i] = [l_i, r_i, threshold_i]`
- `0 ≤ l_i ≤ r_i < n`
- `1 ≤ threshold_i ≤ r_i - l_i + 1`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, đếm tần suất cả đoạn bằng bảng băm: O(n) mỗi truy vấn, tổng O(n·q). Với n = 10⁴ và q = 5·10⁴ là khoảng 5·10⁸ thao tác, quá chậm.
- **Bóc lớp ngưỡng ra trước:** ngưỡng không làm thay đổi "ai thắng". Giá trị cần trả về luôn là **yếu vị** (mode) của đoạn, ngưỡng chỉ quyết định trả yếu vị hay `-1`. Vậy bài thực chất là "truy vấn yếu vị trên đoạn".
- **Vì sao cây phân đoạn không giúp được:** yếu vị của hai nửa không cho ta yếu vị của cả đoạn (giá trị đứng thứ hai ở mỗi nửa có thể cộng lại thành thứ nhất). Không có phép gộp gọn, nên ta nghĩ tới xử lý **ngoại tuyến** (offline).
- **Thuật toán Mo:** sắp xếp truy vấn sao cho hai đầu `L`, `R` chỉ dịch chuyển tổng cộng O((n + q)·√n) bước, và duy trì bảng đếm khi thêm/bớt từng phần tử.
- **Vướng mắc:** *thêm* một phần tử thì cập nhật cặp (tần suất, giá trị) tốt nhất trong O(1); nhưng *bớt* một phần tử thì không biết ai trở thành tốt nhất. Lời giải là **Mo có hoàn tác (rollback Mo)**: chỉ cho phép thêm. Các truy vấn có `l` cùng khối dùng chung một con trỏ phải chỉ tăng; phần bên trái (ngắn hơn một khối) được thêm tạm, đọc đáp án, rồi trừ lại bảng đếm mà không cần biết "tốt nhất mới" là ai, vì ta đã lưu bản sao trước khi thêm.
- **Nén giá trị:** đổi giá trị thành thứ hạng `0..d−1` để bảng đếm là mảng, và thứ hạng nhỏ hơn đồng nghĩa giá trị nhỏ hơn, nên quy tắc hòa vẫn đúng.

### Kiến thức cần có trước

- Bảng băm đếm tần suất, nén tọa độ.
- Chia căn (sqrt decomposition) và ý tưởng xử lý truy vấn ngoại tuyến.
- Bài phần tử đa số kinh điển: [169. Majority Element](01-mang-va-bang-bam.md#p0169).

### Ý tưởng và sơ đồ

Chia mảng thành các khối dài khoảng √n. Truy vấn nằm gọn trong một khối thì đếm trực tiếp (ngắn). Các truy vấn còn lại được gom theo khối chứa `l` và sắp theo `r` tăng dần.

```mermaid
flowchart TD
    Q["Truy vấn (l, r, ngưỡng)"] --> S{"l và r cùng một khối?"}
    S -- "Có" --> D["Đếm trực tiếp đoạn ngắn<br/>rồi trừ lại bảng đếm"]
    S -- "Không" --> G["Đưa vào nhóm của khối chứa l"]
    G --> SORT["Trong nhóm: sắp theo r tăng dần"]
    SORT --> MO["Mo có hoàn tác cho từng nhóm"]
```

Trong một nhóm, con trỏ phải bắt đầu ngay trước khối kế tiếp và chỉ đi tới. Phần bên trái được thêm tạm thời:

```mermaid
flowchart LR
    A["Mở rộng R tới r<br/>cập nhật best = (tần suất, giá trị)"] --> B["Sao chép best thành tạm"]
    B --> C["Thêm tạm nums[l .. cuối khối]<br/>cập nhật bản tạm"]
    C --> E["Đáp án: tần suất tạm ≥ ngưỡng ?<br/>giá trị tạm : -1"]
    E --> F["Trừ lại các phần tử vừa thêm tạm<br/>best gốc vẫn còn nguyên"]
    F --> A
```

Ví dụ `nums = [1,1,2,2,1,1]`, truy vấn `[0,5,4]`: yếu vị là 1 với 4 lần, đạt ngưỡng 4, trả về 1. Truy vấn `[0,3,3]`: 1 và 2 cùng 2 lần, yếu vị là 1 nhưng 2 < 3 nên trả về `-1`.

### Các bước giải

1. Nén giá trị thành thứ hạng (giữ thứ tự).
2. Chọn kích thước khối `B ≈ √n`.
3. Truy vấn nằm trong một khối: đếm trực tiếp, đọc đáp án, trừ lại bảng đếm.
4. Truy vấn khác: gom theo `l / B`, sắp theo `r`.
5. Mỗi nhóm: `R` bắt đầu ở cuối khối; với từng truy vấn, mở rộng `R`, sao chép cặp tốt nhất, thêm tạm phần trái, ghi đáp án, rồi trừ phần trái.
6. Hết nhóm thì xóa các đếm do `R` thêm vào.

### Độ phức tạp

- **Thời gian:** O((n + q)·√n): mỗi nhóm con trỏ phải đi tối đa n bước, mỗi truy vấn thêm tạm tối đa √n phần tử.
- **Bộ nhớ:** O(n + q) cho bảng đếm, mảng nén và nhóm truy vấn.

### Sau bài này bạn nên biết

- Khi đáp án có điều kiện kèm (ngưỡng), hãy tách: tìm "ứng viên duy nhất" trước, kiểm tra điều kiện sau.
- Đại lượng **chỉ thêm được, khó bớt** (max, yếu vị) là dấu hiệu dùng Mo có hoàn tác thay vì Mo thường.
- Kỹ thuật "sao chép trạng thái, thêm tạm, rồi hoàn tác" là mẫu chung cho nhiều cấu trúc không hỗ trợ xóa.
- Nhớ xử lý riêng truy vấn nằm trong một khối, nếu không con trỏ phải sẽ đứng sau con trỏ trái.

### Bài nâng cao gợi ý

- [169. Majority Element](01-mang-va-bang-bam.md#p0169): phần tử đa số trên cả mảng, nền tảng của khái niệm "xuất hiện đủ nhiều".
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229): mở rộng sang ngưỡng n/3 với thuật toán bỏ phiếu Boyer-Moore.
- [1157. Online Majority Element In Subarray](18-mang-cong-don-va-cay-fenwick.md#p1157): truy vấn đa số trên đoạn nhưng trực tuyến, dùng chọn ngẫu nhiên hoặc cây phân đoạn kết hợp tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Array, Binary Search, Counting, Hash Table, Prefix Sum)
- [3737. Count Subarrays With Majority Element I](18-mang-cong-don-va-cay-fenwick.md#p3737) (Array, Counting, Divide and Conquer, Hash Table, Prefix Sum)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Divide and Conquer, Hash Table)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Divide and Conquer, Hash Table)
- [1658. Minimum Operations to Reduce X to Zero](03-cua-so-truot.md#p1658) (Array, Binary Search, Hash Table, Prefix Sum)
- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Counting, Hash Table)

---

## <a id="p3709"></a>3709. Design Exam Scores Tracker

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Design, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/design-exam-scores-tracker/) · [Lời giải 4 ngôn ngữ](../../medium/3709-design-exam-scores-tracker/) · **[▶ Xem hoạt hình](../../medium/3709-design-exam-scores-tracker/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp ghi lại điểm các bài thi kèm thời điểm (thời điểm tăng dần qua các lần ghi), và trả lời truy vấn: tổng điểm của các bài thi có thời điểm nằm trong một khoảng `[startTime, endTime]`.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
ExamTracker()
record(time: int, score: int)
totalScore(startTime: int, endTime: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
ExamTracker()
record(1, 98)
totalScore(1, 1) → 98
record(5, 99)
totalScore(1, 3) → 98
totalScore(1, 5) → 197
totalScore(3, 4) → 0
totalScore(2, 5) → 99
```

### Giải thích ví dụ

Có hai bài thi: 98 điểm ở thời điểm 1 và 99 điểm ở thời điểm 5. Khoảng `[1, 5]` chứa cả hai nên tổng là `98 + 99 = 197`, khoảng `[2, 5]` chỉ chứa bài thứ hai nên được 99, còn khoảng `[3, 4]` không có bài nào nên bằng 0.

### Giới hạn

- `1 ≤ time ≤ 10⁹`
- `1 ≤ score ≤ 10⁹`
- `1 ≤ startTime ≤ endTime ≤ t`, trong đó `t` là giá trị `time` của lệnh gọi `record()` gần nhất
- Các lệnh gọi `record()` có `time` tăng nghiêm ngặt
- Sau `ExamTracker()`, lệnh gọi đầu tiên luôn là `record()`
- Có tối đa `10⁵` lệnh gọi `record()` và `totalScore()` tính chung

### Cách nghĩ

- **Ngây thơ:** lưu danh sách, mỗi truy vấn duyệt toàn bộ: O(m) mỗi truy vấn, với 10^5 thao tác thì có thể tới 10^10 bước.
- **Tổng một khoảng** gợi ý ngay **tổng tiền tố**: `tổng(l..r) = prefix[r+1] − prefix[l]`. Nhưng khoảng ở đây cho theo **thời điểm**, không theo chỉ số.
- **Chìa khóa:** thời điểm được ghi theo thứ tự tăng dần, nên danh sách thời điểm **tự động đã sắp xếp** khi ta chỉ việc thêm vào cuối. Danh sách có thứ tự thì đổi "thời điểm" sang "chỉ số" bằng **tìm kiếm nhị phân**.
- Mảng tiền tố cũng chỉ cần thêm vào cuối, nên ghi điểm là O(1), truy vấn là O(log m).
- Tổng có thể tới 10^5 × 10^9 = 10^14, cần `long` trong C#.

### Kiến thức cần có trước

- Tổng tiền tố cho truy vấn tổng đoạn: [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).
- Tìm kiếm nhị phân cận dưới và cận trên (`bisect_left`, `bisect_right`): [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).

### Ý tưởng và sơ đồ

Ví dụ ghi `(1, 98)` rồi `(5, 99)`: `times = [1, 5]`, `prefix = [0, 98, 197]`. Truy vấn `[2, 5]`:

```mermaid
flowchart LR
    Q["Truy vấn [2, 5]"] --> L["lo = vị trí đầu tiên<br/>có time ≥ 2 → 1"]
    Q --> H["hi = vị trí đầu tiên<br/>có time lớn hơn 5 → 2"]
    L --> R["prefix[2] - prefix[1]<br/>= 197 - 98 = 99"]
    H --> R
```

Hai thao tác của lớp:

```mermaid
flowchart TD
    A["record(time, score)"] --> A1["times thêm time"]
    A1 --> A2["prefix thêm prefix cuối + score"]
    B["totalScore(start, end)"] --> B1["lo = bisect_left(times, start)"]
    B1 --> B2["hi = bisect_right(times, end)"]
    B2 --> B3{"lo nhỏ hơn hi ?"}
    B3 -- "Có" --> B4(["prefix[hi] - prefix[lo]"])
    B3 -- "Không" --> B5(["0"])
```

Truy vấn `[3, 4]` cho `lo = hi = 1`: không có bài thi nào, kết quả 0.

### Các bước giải

1. Giữ hai mảng `times` và `prefix` (bắt đầu bằng `[0]`).
2. `record`: thêm `time` vào `times`, thêm `prefix[-1] + score` vào `prefix`.
3. `totalScore`: tìm `lo` (vị trí đầu tiên `≥ start`) và `hi` (vị trí đầu tiên `> end`) bằng tìm kiếm nhị phân, trả về `prefix[hi] − prefix[lo]`.

### Độ phức tạp

- **Thời gian:** O(1) cho mỗi `record`, O(log m) cho mỗi `totalScore`.
- **Bộ nhớ:** O(m).

### Sau bài này bạn nên biết

- Dữ liệu đến theo thứ tự tăng dần là một "món quà": mảng thêm cuối vẫn luôn sắp xếp, không cần cây cân bằng.
- Đổi khoảng giá trị sang khoảng chỉ số bằng hai lần tìm kiếm nhị phân (cận dưới và cận trên).
- Nếu dữ liệu có thể bị sửa, tổng tiền tố không còn đủ và cần cây Fenwick hoặc cây phân đoạn.

### Bài nâng cao gợi ý

- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981): cũng dựa vào thời điểm tăng dần và tìm kiếm nhị phân.
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307): khi phần tử bị cập nhật, cần cây Fenwick.
- [1146. Snapshot Array](#p1146): lưu lịch sử theo thời điểm, truy vấn bằng tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Binary Search, Design, Prefix Sum)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Design, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Design, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Binary Search, Prefix Sum)

---

## <a id="p3815"></a>3815. Design Auction System

**Độ khó:** Trung bình · **Tag:** Hash Table, Design, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/design-auction-system/) · [Lời giải 4 ngôn ngữ](../../medium/3815-design-auction-system/) · **[▶ Xem hoạt hình](../../medium/3815-design-auction-system/animation.html)**

### Bài toán hỏi gì

Thiết kế một hệ thống đấu giá: mỗi người dùng có tối đa một giá đặt cho mỗi món hàng; hỗ trợ thêm (hoặc thay) giá, sửa giá, xóa giá, và hỏi ai đang trả giá cao nhất cho một món (hòa thì người có mã lớn hơn), trả -1 nếu món đó chưa có ai đặt.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
AuctionSystem()
addBid(userId: int, itemId: int, bidAmount: int)
updateBid(userId: int, itemId: int, newAmount: int)
removeBid(userId: int, itemId: int)
getHighestBidder(itemId: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
AuctionSystem()
addBid(1, 7, 5)
addBid(2, 7, 6)
getHighestBidder(7) → 2
updateBid(1, 7, 8)
getHighestBidder(7) → 1
removeBid(2, 7)
getHighestBidder(7) → 1
getHighestBidder(3) → -1
```

### Giải thích ví dụ

Với món 7, người 1 đặt 5 và người 2 đặt 6 nên người 2 dẫn đầu. Sau khi người 1 nâng lên 8, người 1 dẫn đầu, và việc người 2 rút giá không làm thay đổi điều đó. Món 3 chưa có ai đặt nên trả về -1.

### Giới hạn

- `1 ≤ userId, itemId ≤ 5·10⁴`
- `1 ≤ bidAmount, newAmount ≤ 10⁹`
- Có tối đa `5·10⁴` lệnh gọi `addBid`, `updateBid`, `removeBid` và `getHighestBidder` tính chung
- Dữ liệu vào được tạo sao cho với `updateBid` và `removeBid`, giá đặt của `userId` cho `itemId` tương ứng luôn tồn tại

### Cách nghĩ

- **Ngây thơ:** lưu mọi giá trong một bảng băm, mỗi truy vấn quét hết các giá của món đó: O(số giá) cho mỗi truy vấn, có thể tới 5·10⁴ × 5·10⁴ phép.
- Truy vấn là "lấy cực đại của một tập đang thay đổi", gợi ý **heap cực đại** cho từng món, sắp theo `(giá, mã người dùng)`.
- **Khó khăn:** heap không xóa hay sửa được một phần tử bất kỳ một cách rẻ. Hai lựa chọn:
  1. Dùng tập có thứ tự (cây cân bằng, `SortedSet`), xóa/sửa trực tiếp trong O(log m).
  2. **Xóa lười (lazy deletion):** giữ một bảng băm `bids[(user, item)]` luôn đúng sự thật, còn heap được phép chứa bản ghi cũ. Khi truy vấn, nếu đỉnh heap không khớp với bảng băm thì bỏ đi và xem tiếp.
- Ta chọn cách 2 vì dễ cài đặt giống nhau ở cả bốn ngôn ngữ. Mỗi bản ghi bị đẩy vào heap một lần và bị lấy ra tối đa một lần, nên tổng chi phí dọn dẹp được "trả trước" bởi các lần thêm: độ phức tạp khấu hao vẫn là O(log m).

### Kiến thức cần có trước

- Heap (hàng đợi ưu tiên) và cách đảo chiều để có heap cực đại.
- Bảng băm với khóa ghép `(user, item)`.
- Bài thiết kế cơ bản: [146. LRU Cache](#p0146).

### Ý tưởng và sơ đồ

Mỗi thao tác chạm vào bảng băm (nguồn sự thật) và có thể vào heap của món hàng:

```mermaid
flowchart LR
    ADD["addBid / updateBid"] --> M["bids[(u, i)] = amount"]
    ADD --> H["push (amount, u) vào heap[i]"]
    REM["removeBid"] --> M2["xóa bids[(u, i)]<br/>heap giữ nguyên"]
    GET["getHighestBidder(i)"] --> T{"Đỉnh heap[i] khớp bids?"}
    T -- "Khớp" --> R(["Trả về user"])
    T -- "Không" --> P["pop bản ghi cũ"] --> T
```

Truy vết ví dụ của đề với món 7:

```mermaid
flowchart TD
    A["add(1, 7, 5), add(2, 7, 6)<br/>heap: (6,2), (5,1)"] --> B["get(7): đỉnh (6,2) khớp, trả 2"]
    B --> C["update(1, 7, 8): bids[(1,7)] = 8<br/>heap: (8,1), (6,2), (5,1) cũ"]
    C --> D["get(7): đỉnh (8,1) khớp, trả 1"]
    D --> E["remove(2, 7): chỉ xóa trong bids"]
    E --> F["get(7): đỉnh (8,1) vẫn khớp, trả 1"]
```

Bản ghi `(5, 1)` và `(6, 2)` chỉ bị dọn khi chúng nổi lên đỉnh.

### Các bước giải

1. `addBid` / `updateBid`: ghi `bids[(user, item)] = amount`, đẩy `(amount, user)` vào heap của món.
2. `removeBid`: xóa `bids[(user, item)]`.
3. `getHighestBidder(item)`: trong khi heap còn phần tử, nếu đỉnh `(amount, user)` có `bids[(user, item)] == amount` thì trả `user`, ngược lại pop. Hết heap thì trả -1.

### Độ phức tạp

- **Thời gian:** O(log m) mỗi lần thêm/sửa, O(1) mỗi lần xóa, O(log m) khấu hao mỗi truy vấn (m là số bản ghi đã đẩy).
- **Bộ nhớ:** O(m).

### Sau bài này bạn nên biết

- Xóa lười là mẹo chuẩn khi cần "heap có xóa": một nguồn sự thật riêng + kiểm tra đỉnh khi truy vấn.
- Bản ghi trùng (cùng người, cùng giá được đẩy hai lần) vô hại: nó hợp lệ đúng khi bản gốc hợp lệ.
- Thứ tự hòa phải đưa vào khóa so sánh của heap (`(giá, mã)` cùng chiều giảm), đừng xử lý hòa sau khi lấy đỉnh.

### Bài nâng cao gợi ý

- [2353. Design a Food Rating System](#p2353): cực đại theo nhóm với thay đổi điểm, cùng kỹ thuật heap + xóa lười.
- [2034. Stock Price Fluctuation](#p2034): giá được sửa lại, truy vấn cực đại và cực tiểu.
- [355. Design Twitter](#p0355): thiết kế với nhiều bảng băm và heap để trộn dữ liệu.

### Bài liên quan (cùng tag)

- [1912. Design Movie Rental System](#p1912) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2034. Stock Price Fluctuation](#p2034) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2336. Smallest Number in Infinite Set](#p2336) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2349. Design a Number Container System](#p2349) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2353. Design a Food Rating System](#p2353) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2424. Longest Uploaded Prefix](#p2424) (Design, Hash Table, Heap (Priority Queue), Ordered Set)

---

## <a id="p3829"></a>3829. Design Ride Sharing System

**Độ khó:** Trung bình · **Tag:** Hash Table, Design, Queue, Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/design-ride-sharing-system/) · [Lời giải 4 ngôn ngữ](../../medium/3829-design-ride-sharing-system/) · **[▶ Xem hoạt hình](../../medium/3829-design-ride-sharing-system/animation.html)**

### Bài toán hỏi gì

Thiết kế một hệ thống ghép xe: tài xế và hành khách lần lượt xuất hiện, lệnh ghép nối tài xế chờ lâu nhất với hành khách chờ lâu nhất (hoặc báo `[-1, -1]` nếu một bên trống), và hành khách đang chờ có thể hủy yêu cầu.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
RideSharingSystem()
addRider(riderId: int)
addDriver(driverId: int)
matchDriverWithRider() → int[]
cancelRider(riderId: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
RideSharingSystem()
addRider(3)
addDriver(2)
addRider(1)
matchDriverWithRider() → [2, 3]
addDriver(5)
cancelRider(3)
matchDriverWithRider() → [5, 1]
matchDriverWithRider() → [-1, -1]
```

### Giải thích ví dụ

Lần ghép đầu lấy tài xế 2 và hành khách 3, người đến trước. Lệnh `cancelRider(3)` sau đó không có tác dụng vì hành khách 3 đã được ghép. Lần ghép tiếp theo là tài xế 5 với hành khách 1, rồi không còn ai chờ nên trả về `[-1, -1]`.

### Giới hạn

- `1 ≤ riderId, driverId ≤ 1000`
- Mỗi `riderId` là duy nhất trong các hành khách và được thêm nhiều nhất một lần
- Mỗi `driverId` là duy nhất trong các tài xế và được thêm nhiều nhất một lần
- Có tối đa 1000 lệnh gọi `addRider`, `addDriver`, `matchDriverWithRider` và `cancelRider` tính chung

### Cách nghĩ

- "Ai đến trước được phục vụ trước" ở cả hai phía → **hai hàng đợi FIFO**.
- Thao tác khó là **hủy hành khách ở giữa hàng đợi**. Tìm và xóa trong hàng đợi tốn O(n).
- **Câu hỏi mở khóa:** có cần xóa ngay không? Không. Chỉ cần biết hành khách đó còn hiệu lực hay không khi tới lượt. Giữ một tập `waiting` các hành khách còn đang chờ; hủy = bỏ khỏi tập. Phần tử "chết" vẫn nằm trong hàng đợi và bị vứt đi khi nó lên đầu hàng: **xóa lười (lazy deletion)**.
- Hủy một hành khách đã được ghép hoặc chưa từng thêm: không có trong tập, nên không làm gì, đúng yêu cầu.
- Mỗi id vào và ra hàng đợi tối đa một lần, nên chi phí dọn dẹp tính trung bình là O(1).

### Kiến thức cần có trước

- Hàng đợi FIFO (`deque`, `Queue<T>`).
- Tập băm để kiểm tra thành viên O(1).
- Phân tích khấu hao (amortized).

### Ý tưởng và sơ đồ

Các cấu trúc dữ liệu và thao tác:

```mermaid
flowchart LR
    AR["addRider(id)"] --> RQ["Hàng đợi hành khách"]
    AR --> W["Tập waiting"]
    AD["addDriver(id)"] --> DQ["Hàng đợi tài xế"]
    CR["cancelRider(id)"] -- "chỉ xóa khỏi tập" --> W
    M["matchDriverWithRider()"] --> RQ
    M --> DQ
    M --> W
```

Lệnh ghép:

```mermaid
flowchart TD
    S["matchDriverWithRider()"] --> C{"Đầu hàng hành khách<br/>còn trong waiting?"}
    C -- "Không, và hàng chưa rỗng" --> P["Bỏ phần tử đầu"] --> C
    C -- "Có hoặc hàng rỗng" --> E{"Một trong hai hàng rỗng?"}
    E -- "Có" --> N(["[-1, -1]"])
    E -- "Không" --> Y["Lấy đầu cả hai hàng<br/>xóa hành khách khỏi waiting"] --> R(["[driver, rider]"])
```

Ví dụ: thêm hành khách 3, tài xế 2, hành khách 1, ghép → `[2, 3]`; thêm tài xế 5, hủy 3 (đã ghép, không tác dụng), ghép → `[5, 1]`; ghép lần nữa → `[-1, -1]`.

### Các bước giải

1. `addRider`: đẩy vào hàng hành khách, thêm vào `waiting`.
2. `addDriver`: đẩy vào hàng tài xế.
3. `matchDriverWithRider`: bỏ các hành khách đầu hàng không còn trong `waiting`; nếu một hàng rỗng trả `[-1, -1]`; ngược lại lấy hai đầu, xóa hành khách khỏi `waiting`, trả `[driver, rider]`.
4. `cancelRider`: xóa id khỏi `waiting`.

### Độ phức tạp

- **Thời gian:** O(1) khấu hao cho mỗi lệnh.
- **Bộ nhớ:** O(số lệnh).

### Sau bài này bạn nên biết

- **Xóa lười**: khi cấu trúc chỉ hỗ trợ xóa ở đầu (hàng đợi, heap), đánh dấu phần tử là "đã chết" và dọn khi nó lên đầu.
- Kết hợp một cấu trúc giữ **thứ tự** (hàng đợi) với một cấu trúc giữ **trạng thái** (tập băm) là mẫu thiết kế rất phổ biến.
- Trong JS/TS, dùng mảng với chỉ số đầu thay vì `shift()` (O(n)).

### Bài nâng cao gợi ý

- [146. LRU Cache](#p0146): kết hợp bảng băm với danh sách liên kết để vừa tra cứu vừa giữ thứ tự.
- [933. Number of Recent Calls](#p0933): hàng đợi bỏ phần tử hết hạn ở đầu.
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700): mô phỏng hai hàng chờ ghép với nhau.
- [2034. Stock Price Fluctuation](#p2034): xóa lười trong heap kết hợp bảng băm.

### Bài liên quan (cùng tag)

- [2526. Find Consecutive Integers from a Data Stream](#p2526) (Data Stream, Design, Hash Table, Queue)
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Data Stream, Design, Hash Table)
- [933. Number of Recent Calls](#p0933) (Data Stream, Design, Queue)
- [1656. Design an Ordered Stream](#p1656) (Data Stream, Design, Hash Table)
- [1670. Design Front Middle Back Queue](#p1670) (Data Stream, Design, Queue)
- [1825. Finding MK Average](#p1825) (Data Stream, Design, Queue)

---

## <a id="p3885"></a>3885. Design Event Manager

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Design, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/design-event-manager/) · [Lời giải 4 ngôn ngữ](../../medium/3885-design-event-manager/) · **[▶ Xem hoạt hình](../../medium/3885-design-event-manager/animation.html)**

### Bài toán hỏi gì

Thiết kế một hàng đợi sự kiện: ban đầu có một danh sách sự kiện, mỗi sự kiện có mã riêng và một mức ưu tiên. Ta có thể đổi ưu tiên của một sự kiện còn trong hàng, và mỗi lần "lấy ra" phải trả về sự kiện ưu tiên cao nhất (hòa thì mã nhỏ nhất) rồi xóa nó; hàng rỗng thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
EventManager(events: int[][])
updatePriority(eventId: int, newPriority: int)
pollHighest() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
EventManager([[5, 7], [2, 7], [9, 4]])
pollHighest() → 2
updatePriority(9, 7)
pollHighest() → 5
pollHighest() → 9
```

### Giải thích ví dụ

Lúc đầu sự kiện 5 và 2 cùng ưu tiên 7, lấy ra mã nhỏ hơn là 2. Sau khi nâng sự kiện 9 lên ưu tiên 7, nó ngang với sự kiện 5, nên lần tiếp theo vẫn lấy ra 5 trước rồi mới đến 9.

### Giới hạn

- `1 ≤ events.length ≤ 10⁵`
- `events[i] = [eventId, priority]`
- `1 ≤ eventId ≤ 10⁹`
- `1 ≤ priority ≤ 10⁹`
- Các giá trị `eventId` trong `events` đôi một khác nhau
- `1 ≤ newPriority ≤ 10⁹`
- Trong mỗi lệnh gọi `updatePriority`, `eventId` là một sự kiện còn trong hàng đợi
- Có tối đa `10⁵` lệnh gọi `updatePriority` và `pollHighest` tính chung

### Cách nghĩ

- **Ngây thơ:** giữ một danh sách, mỗi lần lấy ra thì duyệt hết để tìm phần tử lớn nhất: O(n) mỗi lần, với 10^5 lệnh là 10^10 bước.
- "Liên tục lấy phần tử lớn nhất" là tín hiệu của **hàng đợi ưu tiên (heap)**. Vấn đề duy nhất: heap không cho sửa khóa của một phần tử nằm giữa cây.
- **Câu hỏi mở khóa:** có thật sự cần sửa không? Ta có thể **đẩy thêm một bản ghi mới** với ưu tiên mới, và coi bản ghi cũ là "rác". Chỉ cần một bảng băm `mã → ưu tiên hiện tại` để phân biệt bản ghi thật với rác.
- Đây là kỹ thuật **xóa lười (lazy deletion)**: không dọn rác ngay, chỉ bỏ qua khi rác nổi lên đỉnh heap. Mỗi bản ghi bị lấy ra tối đa một lần, nên tổng chi phí vẫn là O(log) khấu hao cho mỗi thao tác.

### Kiến thức cần có trước

- Heap nhị phân: thêm và lấy đỉnh O(log n); trong Python là `heapq` (heap nhỏ nhất), C# có `PriorityQueue`, JS/TS phải tự viết.
- Mẹo đổi heap nhỏ nhất thành heap lớn nhất: lưu `-ưu tiên`; so sánh theo cặp `(-ưu tiên, mã)` để tự xử lý luật hòa.
- Bảng băm tra cứu O(1), như trong [1. Two Sum](01-mang-va-bang-bam.md#p0001).

### Ý tưởng và sơ đồ

Ví dụ: sự kiện `(5, 7), (2, 7), (9, 4)`, rồi lấy ra, đổi ưu tiên của 9 thành 7, lấy ra hai lần.

```mermaid
flowchart TD
    S["heap: (-7,2) (-7,5) (-4,9)<br/>map: 5→7, 2→7, 9→4"] --> P1["lấy ra: đỉnh (-7,2) khớp map<br/>trả về 2, xóa 2 khỏi map"]
    P1 --> U["đổi 9 thành 7: map 9→7<br/>đẩy thêm (-7,9); (-4,9) thành rác"]
    U --> P2["lấy ra: (-7,5) khớp → trả về 5"]
    P2 --> P3["lấy ra: (-7,9) khớp → trả về 9"]
    P3 --> R(["Còn (-4,9) là rác,<br/>lần sau sẽ bị bỏ qua"])
```

Quy tắc kiểm tra một bản ghi khi nó lên đỉnh:

```mermaid
flowchart TD
    T["Lấy đỉnh heap (-p, id)"] --> Q{"id còn trong map<br/>và map[id] == p?"}
    Q -- "Có" --> OK(["Xóa id khỏi map, trả về id"])
    Q -- "Không: bản ghi cũ" --> D["Bỏ đi"] --> E{"Heap còn phần tử?"}
    E -- "Còn" --> T
    E -- "Hết" --> N(["Trả về -1"])
```

Chú ý trường hợp đổi ưu tiên A → B → A: trong heap có hai bản ghi cùng `(-A, id)`. Bản đầu tiên lên đỉnh được trả về và xóa id khỏi map, nên bản thứ hai tự động thành rác. Không cần đếm phiên bản.

### Các bước giải

1. Khởi tạo: ghi mọi sự kiện vào map, đưa `(-ưu tiên, mã)` vào heap.
2. `updatePriority`: ghi đè map và đẩy bản ghi mới vào heap.
3. `pollHighest`: lấy đỉnh cho tới khi gặp bản ghi khớp map; xóa mã khỏi map và trả về. Heap rỗng thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(log(n + u)) khấu hao mỗi thao tác, vì mỗi bản ghi được đẩy vào và lấy ra nhiều nhất một lần.
- **Bộ nhớ:** O(n + u), với `u` là số lần cập nhật.

### Sau bài này bạn nên biết

- **Xóa lười** là cách chuẩn để "sửa khóa" trên heap của thư viện chuẩn: đẩy bản mới, đánh dấu bản cũ là rác bằng một nguồn sự thật riêng (map).
- Ghép điều kiện hòa vào khóa so sánh (`(-p, id)`) gọn hơn viết bộ so sánh riêng.
- Một cách khác là cây cân bằng có thứ tự (`SortedSet` trong C#, `SortedList` trong Python) cho phép xóa đúng phần tử cũ; heap + xóa lười thường đơn giản hơn.

### Bài nâng cao gợi ý

- [2349. Design a Number Container System](#p2349): tìm chỉ số nhỏ nhất của một số, dùng heap theo từng số với xóa lười.
- [2353. Design a Food Rating System](#p2353): đổi điểm món ăn và hỏi món tốt nhất theo loại, cùng kỹ thuật.
- [703. Kth Largest Element in a Stream](#p0703): bài khởi động về heap trên luồng dữ liệu.
- [146. LRU Cache](#p0146): một bài thiết kế kinh điển khác, kết hợp bảng băm với danh sách liên kết.

### Bài liên quan (cùng tag)

- [1912. Design Movie Rental System](#p1912) (Array, Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2353. Design a Food Rating System](#p2353) (Array, Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2034. Stock Price Fluctuation](#p2034) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2336. Smallest Number in Infinite Set](#p2336) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2349. Design a Number Container System](#p2349) (Design, Hash Table, Heap (Priority Queue), Ordered Set)
- [2424. Longest Uploaded Prefix](#p2424) (Design, Hash Table, Heap (Priority Queue), Ordered Set)

---

## <a id="p4080"></a>4080. Design Bus Seat Booking System

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/design-bus-seat-booking-system/) · [Lời giải 4 ngôn ngữ](../../medium/4080-design-bus-seat-booking-system/) · **[▶ Xem hoạt hình](../../medium/4080-design-bus-seat-booking-system/animation.html)**

### Bài toán hỏi gì

Xe buýt có nhiều hàng, mỗi hàng bốn ghế A, B, C, D (A, D sát cửa sổ; B, C ở giữa, A cạnh B, D cạnh C). Đặt ghế mất 1 giây, riêng ghế cửa sổ mất 3 giây nếu ghế giữa bên cạnh đã có người đặt. Cần hỗ trợ: bật/tắt đặt một ghế, tổng thời gian thực tế của các ghế đang được đặt (theo đúng thứ tự đã đặt), và tổng thời gian nhỏ nhất có thể nếu được chọn thứ tự đặt.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
BusBooking(n: int)
toggle(seat: string)
getTotalTime() → int
getMinTime() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
BusBooking(20)
toggle("B3")
toggle("A3")
getTotalTime() → 4
getMinTime() → 2
toggle("C3")
toggle("D3")
getTotalTime() → 8
getMinTime() → 4
```

### Giải thích ví dụ

Đặt `B3` mất 1 giây. Đặt `A3` sau đó mất 3 giây vì ghế giữa `B3` bên cạnh đã có người, nên tổng thực tế là 4. Nếu đặt `A3` trước thì mỗi ghế chỉ mất 1 giây, nên tổng nhỏ nhất là 2. Cặp `C3`, `D3` lặp lại đúng tình huống đó, nên hai con số tăng thành 8 và 4.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `seat[0]` là một trong `'A'`, `'B'`, `'C'`, `'D'`
- Các ký tự còn lại của `seat` tạo thành số nguyên `row` với `1 ≤ row ≤ n`
- Tổng số lệnh gọi `toggle`, `getTotalTime` và `getMinTime` không vượt quá `10⁵`

### Cách nghĩ

- **Ngây thơ:** mỗi lần hỏi tổng thì phát lại toàn bộ lịch sử thao tác: O(số thao tác) mỗi truy vấn, tới 10^10 khi có 10^5 lệnh.
- **Đọc kỹ ghi chú:** chi phí của một ghế được **chốt tại lúc đặt**; đặt hay hủy ghế khác sau đó không làm thay đổi nó. Vậy chỉ cần lưu chi phí của từng ghế và một tổng chạy: đặt thì cộng, hủy thì trừ.
- **Tổng nhỏ nhất:** sự kiện "đắt" duy nhất là đặt ghế cửa sổ **sau** ghế giữa cạnh nó. Nếu đặt hết các ghế cửa sổ trước rồi mới đặt ghế giữa thì không ghế nào bị phạt, nên đáp án luôn là **số ghế đang được đặt**. Đây là bài "thiết kế" mà phần khó nằm ở việc nhận ra truy vấn khó nhìn có lời giải O(1).

### Kiến thức cần có trước

- Thiết kế lớp với trạng thái duy trì dần (incremental bookkeeping).
- Mảng hoặc bảng băm để lưu thông tin theo khóa (ở đây khóa là hàng và ký tự ghế).

### Ý tưởng và sơ đồ

Ví dụ 2: đặt C7, đặt D7, hủy D7, hủy C7, đặt lại D7.

```mermaid
flowchart LR
    A["đặt C7<br/>giá 1, tổng 1"] --> B["đặt D7, C7 đã đặt<br/>giá 3, tổng 4"]
    B --> C["hủy D7<br/>tổng 1"]
    C --> D["hủy C7<br/>tổng 0"]
    D --> E["đặt D7, C7 trống<br/>giá 1, tổng 1"]
    E --> R(["getTotalTime = 1<br/>getMinTime = 1"])
```

```mermaid
flowchart TD
    T["toggle(seat)"] --> Q{"ghế đang được đặt?"}
    Q -- "Có" --> U["tổng -= cost[seat]<br/>cost[seat] = 0, đếm -= 1"]
    Q -- "Không" --> W{"cửa sổ và ghế giữa<br/>bên cạnh đã đặt?"}
    W -- "Có" --> C3["giá 3"]
    W -- "Không" --> C1["giá 1"]
    C3 --> S["lưu giá, tổng += giá, đếm += 1"]
    C1 --> S
```

### Các bước giải

1. Lưu `cost[hàng][ghế]` (0 nghĩa là trống), biến `total` và biến đếm `booked`.
2. `toggle`: tách ký tự ghế và số hàng. Nếu ghế đang đặt thì trừ chi phí và xóa; ngược lại tính giá (3 nếu là A với B đã đặt hoặc D với C đã đặt, còn lại 1), lưu lại, cộng vào tổng.
3. `getTotalTime` trả về `total`; `getMinTime` trả về `booked`.

### Độ phức tạp

- **Thời gian:** O(1) mỗi thao tác (cộng chi phí đọc số hàng trong chuỗi).
- **Bộ nhớ:** O(n) cho bảng chi phí.

### Sau bài này bạn nên biết

- Khi một giá trị "đóng băng" tại thời điểm tạo, hãy lưu nó cùng đối tượng thay vì tính lại; tổng chạy cho phép trả lời O(1).
- Câu hỏi "thứ tự tốt nhất" đôi khi có lời giải hiển nhiên: tìm sự kiện gây chi phí và xem có thứ tự nào tránh được hoàn toàn không.
- Số hàng có thể nhiều chữ số (`D20`, `B100000`): đừng chỉ đọc một ký tự.

### Bài nâng cao gợi ý

- [1845. Seat Reservation Manager](#p1845): thiết kế đặt ghế với hàng đợi ưu tiên.
- [1386. Cinema Seat Allocation](11-tham-lam.md#p1386): phân tích từng hàng ghế theo các khối ghế liền nhau.
- [855. Exam Room](#p0855): thiết kế chọn ghế xa người khác nhất, cần cấu trúc có thứ tự.

### Bài liên quan (cùng tag)

- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208) (Design, Hash Table, String)
- [535. Encode and Decode TinyURL](#p0535) (Design, Hash Table, String)
- [676. Implement Magic Dictionary](16-cay-tien-to-trie.md#p0676) (Design, Hash Table, String)
- [677. Map Sum Pairs](16-cay-tien-to-trie.md#p0677) (Design, Hash Table, String)
- [745. Prefix and Suffix Search](16-cay-tien-to-trie.md#p0745) (Design, Hash Table, String)
- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981) (Design, Hash Table, String)
