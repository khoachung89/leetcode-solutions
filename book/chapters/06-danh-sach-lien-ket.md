# Chương 6. Danh sách liên kết

Danh sách liên kết (linked list) là chuỗi các nút, mỗi nút giữ một giá trị và một con trỏ `next` tới nút kế tiếp; nút cuối trỏ tới `null`. Khác với mảng, các nút không nằm liền nhau trong bộ nhớ, nên ta **không có chỉ số**: muốn tới nút thứ k phải đi từng bước từ đầu. Bù lại, khi đã đứng ở đúng chỗ, chèn hay xóa một nút chỉ là sửa vài con trỏ, mất O(1).

Gần như mọi bài trong chương này không đòi thuật toán khó, mà đòi **sự cẩn thận khi nối lại con trỏ**: làm sai thứ tự một phép gán là mất cả phần đuôi danh sách, hoặc tạo ra vòng lặp vô hạn.

## Kiến thức nền

- **Cấu trúc nút:** `ListNode(val, next)`. Trong repo, Python dùng `structures.ListNode`, JS/TS/C# có lớp `ListNode` tương ứng.
- **Chi phí:** truy cập phần tử thứ k O(k); chèn/xóa sau một nút đã biết O(1); tìm độ dài O(n).
- **Xóa nút `x`** cần biết **nút đứng trước** `x` (gọi là `prev`), vì ta phải sửa `prev.next = x.next`. Đây là lý do nút đầu thường gây rắc rối: nó không có nút đứng trước.
- **Thứ tự gán con trỏ:** trước khi ghi đè `a.next`, hãy chắc rằng phần đuôi mà `a.next` đang giữ đã được lưu ở một biến khác.
- **Đệ quy trên danh sách:** "xử lý nút đầu, gọi đệ quy cho phần còn lại" thường cho code ngắn, nhưng tốn O(n) bộ nhớ ngăn xếp.

## Các mẫu tư duy thường gặp

1. **Nút giả (dummy head):** đặt một nút giả trước nút đầu. Mọi nút thật khi đó đều có nút đứng trước, nên trường hợp "xóa/đổi nút đầu" không còn đặc biệt; kết quả luôn là `dummy.next`. Cũng dùng làm điểm bắt đầu khi **xây danh sách mới** bằng cách nối vào đuôi.
2. **Hai con trỏ cách nhau một khoảng / nhanh-chậm:** để tìm nút thứ n từ cuối, điểm giữa, hay phát hiện chu trình chỉ trong một lượt đi, cho một con trỏ đi trước.
3. **Đảo chiều tại chỗ:** đảo danh sách bằng ba con trỏ `prev`, `cur`, `next`; đảo một đoạn hoặc từng nhóm k nút là cùng ý tưởng, chỉ thêm bước "nối hai đầu đoạn vào phần còn lại".
4. **Chia ra rồi ghép lại:** đi một lượt và "chia bài" các nút vào vài danh sách mới (mỗi danh sách có nút giả riêng), cuối cùng nối chúng lại. Giữ nguyên thứ tự tương đối mà không cần di chuyển nút phức tạp.
5. **Trộn (merge):** hai danh sách đã sắp xếp trộn được trong O(m + n); k danh sách thì trộn theo cặp kiểu sắp xếp trộn (merge sort) hoặc dùng heap.
6. **Đo độ dài trước:** khi số bước phụ thuộc vào độ dài (xoay danh sách, chia nhóm), đi một lượt để đếm rồi mới làm là cách đơn giản và vẫn O(n).

```mermaid
flowchart TD
    P["Bài toán trên danh sách liên kết"] --> Q1{"Nút đầu có thể bị<br/>xóa, đổi hoặc chưa biết trước?"}
    Q1 -- "Có" --> D["Dùng nút giả (dummy head)"]
    Q1 -- "Không" --> Q2
    D --> Q2{"Cần vị trí tính từ cuối,<br/>điểm giữa hay chu trình?"}
    Q2 -- "Có" --> TP["Hai con trỏ: cách nhau n<br/>hoặc nhanh/chậm"]
    Q2 -- "Không" --> Q3{"Cần đổi chiều một đoạn<br/>hoặc từng nhóm nút?"}
    Q3 -- "Có" --> R["Đảo tại chỗ bằng ba con trỏ,<br/>rồi nối hai đầu đoạn"]
    Q3 -- "Không" --> Q4{"Cần sắp xếp lại theo<br/>điều kiện hoặc gộp nhiều danh sách?"}
    Q4 -- "Phân loại" --> S["Chia vào vài danh sách mới<br/>rồi nối lại"]
    Q4 -- "Gộp danh sách đã sắp xếp" --> M["Trộn hai danh sách;<br/>k danh sách: trộn theo cặp hoặc heap"]
    Q4 -- "Không" --> L["Đi một lượt, có thể đếm độ dài trước"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 2 | [Add Two Numbers](#p0002) · [▶ Hoạt hình](../../medium/0002-add-two-numbers/animation.html) | Trung bình | Digit-by-digit addition with a carry, building a new list |
| 19 | [Remove Nth Node From End of List](#p0019) · [▶ Hoạt hình](../../medium/0019-remove-nth-node-from-end-of-list/animation.html) | Trung bình | Fast and slow pointers n apart, with a dummy head |
| 21 | [Merge Two Sorted Lists](#p0021) · [▶ Hoạt hình](../../easy/0021-merge-two-sorted-lists/animation.html) | Dễ | Splice the smaller head onto a dummy-headed tail, then attach the rest |
| 23 | [Merge k Sorted Lists](#p0023) · [▶ Hoạt hình](../../hard/0023-merge-k-sorted-lists/animation.html) | Khó | Divide and conquer: merge lists in pairs, doubling the gap each round |
| 24 | [Swap Nodes in Pairs](#p0024) · [▶ Hoạt hình](../../medium/0024-swap-nodes-in-pairs/animation.html) | Trung bình | Iterative pointer rewiring of each pair behind a dummy head |
| 25 | [Reverse Nodes in k-Group](#p0025) · [▶ Hoạt hình](../../hard/0025-reverse-nodes-in-k-group/animation.html) | Khó | Check k nodes ahead, reverse that group in place, reconnect, repeat |
| 61 | [Rotate List](#p0061) · [▶ Hoạt hình](../../medium/0061-rotate-list/animation.html) | Trung bình | Measure length, reduce k mod length, cut at the new tail and relink |
| 82 | [Remove Duplicates from Sorted List II](#p0082) · [▶ Hoạt hình](../../medium/0082-remove-duplicates-from-sorted-list-ii/animation.html) | Trung bình | Dummy head; unlink whole runs of repeated values |
| 83 | [Remove Duplicates from Sorted List](#p0083) · [▶ Hoạt hình](../../easy/0083-remove-duplicates-from-sorted-list/animation.html) | Dễ | Single pass, unlinking a node when it repeats its predecessor |
| 86 | [Partition List](#p0086) · [▶ Hoạt hình](../../medium/0086-partition-list/animation.html) | Trung bình | Split into two dummy-headed lists (< x and >= x), then join them |
| 92 | [Reverse Linked List II](#p0092) · [▶ Hoạt hình](../../medium/0092-reverse-linked-list-ii/animation.html) | Trung bình | Dummy head, then repeatedly move the next node to the front of the section |
| 138 | [Copy List with Random Pointer](#p0138) · [▶ Hoạt hình](../../medium/0138-copy-list-with-random-pointer/animation.html) | Trung bình | Interleave copies with originals, then split (O(1) extra space) |
| 141 | [Linked List Cycle](#p0141) · [▶ Hoạt hình](../../easy/0141-linked-list-cycle/animation.html) | Dễ | Floyd's slow and fast pointers |
| 142 | [Linked List Cycle II](#p0142) · [▶ Hoạt hình](../../medium/0142-linked-list-cycle-ii/animation.html) | Trung bình | Floyd's cycle detection, then a second walk from the head to the entry |
| 143 | [Reorder List](#p0143) · [▶ Hoạt hình](../../medium/0143-reorder-list/animation.html) | Trung bình | Find the middle, reverse the second half, merge alternately |
| 147 | [Insertion Sort List](#p0147) · [▶ Hoạt hình](../../medium/0147-insertion-sort-list/animation.html) | Trung bình | Insertion sort with a dummy head and a sorted-tail shortcut |
| 148 | [Sort List](#p0148) · [▶ Hoạt hình](../../medium/0148-sort-list/animation.html) | Trung bình | Bottom-up merge sort on the list (O(1) extra space) |
| 160 | [Intersection of Two Linked Lists](#p0160) · [▶ Hoạt hình](../../easy/0160-intersection-of-two-linked-lists/animation.html) | Dễ | Two pointers that switch lists to cancel the length difference |
| 203 | [Remove Linked List Elements](#p0203) · [▶ Hoạt hình](../../easy/0203-remove-linked-list-elements/animation.html) | Dễ | Dummy head and a trailing pointer |
| 206 | [Reverse Linked List](#p0206) · [▶ Hoạt hình](../../easy/0206-reverse-linked-list/animation.html) | Dễ | Iterative pointer reversal with prev/cur |
| 234 | [Palindrome Linked List](#p0234) · [▶ Hoạt hình](../../easy/0234-palindrome-linked-list/animation.html) | Dễ | Fast/slow pointers to the middle, reverse the second half, compare |
| 237 | [Delete Node in a Linked List](#p0237) · [▶ Hoạt hình](../../medium/0237-delete-node-in-a-linked-list/animation.html) | Trung bình | Copy the next node's value, then unlink the next node |
| 328 | [Odd Even Linked List](#p0328) · [▶ Hoạt hình](../../medium/0328-odd-even-linked-list/animation.html) | Trung bình | Two interleaved chains, then link odd tail to even head |
| 430 | [Flatten a Multilevel Doubly Linked List](#p0430) · [▶ Hoạt hình](../../medium/0430-flatten-a-multilevel-doubly-linked-list/animation.html) | Trung bình | Splice each child level in place while walking (O(1) extra space) |
| 445 | [Add Two Numbers II](#p0445) · [▶ Hoạt hình](../../medium/0445-add-two-numbers-ii/animation.html) | Trung bình | Stacks to add from the least significant digit, prepend result nodes |
| 707 | [Design Linked List](#p0707) · [▶ Hoạt hình](../../medium/0707-design-linked-list/animation.html) | Trung bình | Singly linked list with a sentinel head and a size counter |
| 725 | [Split Linked List in Parts](#p0725) · [▶ Hoạt hình](../../medium/0725-split-linked-list-in-parts/animation.html) | Trung bình | Count the length, then cut into sized parts |
| 817 | [Linked List Components](#p0817) · [▶ Hoạt hình](../../medium/0817-linked-list-components/animation.html) | Trung bình | Hash set plus counting where a run of wanted nodes ends |
| 1171 | [Remove Zero Sum Consecutive Nodes from Linked List](#p1171) · [▶ Hoạt hình](../../medium/1171-remove-zero-sum-consecutive-nodes-from-linked-list/animation.html) | Trung bình | Prefix sums with a last-occurrence map, two passes |
| 1290 | [Convert Binary Number in a Linked List to Integer](#p1290) · [▶ Hoạt hình](../../easy/1290-convert-binary-number-in-a-linked-list-to-integer/animation.html) | Dễ | Horner's rule while walking the list |
| 1669 | [Merge In Between Linked Lists](#p1669) · [▶ Hoạt hình](../../medium/1669-merge-in-between-linked-lists/animation.html) | Trung bình | Find the nodes around the cut and splice the second list in |
| 1721 | [Swapping Nodes in a Linked List](#p1721) · [▶ Hoạt hình](../../medium/1721-swapping-nodes-in-a-linked-list/animation.html) | Trung bình | Two pointers k apart to find the k-th node from the end, then swap values |
| 2058 | [Find the Minimum and Maximum Number of Nodes Between Critical Points](#p2058) · [▶ Hoạt hình](../../medium/2058-find-the-minimum-and-maximum-number-of-nodes-between-critical-points/animation.html) | Trung bình | One pass remembering the first and previous critical index |
| 2074 | [Reverse Nodes in Even Length Groups](#p2074) · [▶ Hoạt hình](../../medium/2074-reverse-nodes-in-even-length-groups/animation.html) | Trung bình | Count each group, then reverse it in place when its length is even |
| 2095 | [Delete the Middle Node of a Linked List](#p2095) · [▶ Hoạt hình](../../medium/2095-delete-the-middle-node-of-a-linked-list/animation.html) | Trung bình | Slow and fast pointers with a head start |
| 2130 | [Maximum Twin Sum of a Linked List](#p2130) · [▶ Hoạt hình](../../medium/2130-maximum-twin-sum-of-a-linked-list/animation.html) | Trung bình | Slow/fast pointers, reverse the second half |
| 2181 | [Merge Nodes in Between Zeros](#p2181) · [▶ Hoạt hình](../../medium/2181-merge-nodes-in-between-zeros/animation.html) | Trung bình | One pass with a running sum, emit a node at each zero |
| 2487 | [Remove Nodes From Linked List](#p2487) · [▶ Hoạt hình](../../medium/2487-remove-nodes-from-linked-list/animation.html) | Trung bình | Reverse, keep nodes not below the running maximum, reverse back |
| 2807 | [Insert Greatest Common Divisors in Linked List](#p2807) · [▶ Hoạt hình](../../medium/2807-insert-greatest-common-divisors-in-linked-list/animation.html) | Trung bình | Single pass splicing a GCD node between neighbours |
| 2816 | [Double a Number Represented as a Linked List](#p2816) · [▶ Hoạt hình](../../medium/2816-double-a-number-represented-as-a-linked-list/animation.html) | Trung bình | Look-ahead carry: next digit >= 5 adds one |
| 3217 | [Delete Nodes From Linked List Present in Array](#p3217) · [▶ Hoạt hình](../../medium/3217-delete-nodes-from-linked-list-present-in-array/animation.html) | Trung bình | Hash set lookup with a dummy head |
| 3507 | [Minimum Pair Removal to Sort Array I](#p3507) · [▶ Hoạt hình](../../easy/3507-minimum-pair-removal-to-sort-array-i/animation.html) | Dễ | Direct simulation |
| 3510 | [Minimum Pair Removal to Sort Array II](#p3510) · [▶ Hoạt hình](../../hard/3510-minimum-pair-removal-to-sort-array-ii/animation.html) | Khó | Doubly linked list + lazy min-heap, counting inverted neighbours |

---

## <a id="p0002"></a>2. Add Two Numbers

**Độ khó:** Trung bình · **Tag:** Linked List, Math, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/add-two-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/0002-add-two-numbers/) · **[▶ Xem hoạt hình](../../medium/0002-add-two-numbers/animation.html)**

### Bài toán hỏi gì

Hai số nguyên không âm được lưu dưới dạng danh sách liên kết, mỗi nút là một chữ số, **chữ số hàng đơn vị đứng đầu**. Hãy trả về tổng của chúng, cũng dưới dạng danh sách liên kết theo cùng quy ước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `addTwoNumbers(l1: ListNode, l2: ListNode) → ListNode`

```text
l1 = [2, 4, 3], l2 = [5, 6, 4]
→ [7, 0, 8]

l1 = [0], l2 = [0]
→ [0]

l1 = [9, 9, 9, 9, 9, 9, 9], l2 = [9, 9, 9, 9]
→ [8, 9, 9, 9, 0, 0, 0, 1]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Đọc từ hàng đơn vị, hai danh sách là các số 342 và 465. Tổng `342 + 465 = 807`, viết lại từ hàng đơn vị thành `[7, 0, 8]`.

### Giới hạn

- Số nút của mỗi danh sách nằm trong khoảng `[1, 100]`
- `0 ≤ Node.val ≤ 9`
- Dữ liệu đảm bảo số mà danh sách biểu diễn không có chữ số 0 thừa ở đầu

### Cách nghĩ

- **Ngây thơ:** đọc mỗi danh sách thành một số nguyên, cộng lại, rồi tách tổng thành chữ số. Cách này vỡ ngay khi danh sách dài cả trăm nút: số vượt quá `int`/`long` (Python thì chịu được nhờ số lớn, nhưng JS, C# thì không), và nó bỏ qua cấu trúc sẵn có của dữ liệu.
- **Quan sát then chốt:** thứ tự "hàng đơn vị trước" chính là thứ tự ta **cộng tay trên giấy**: bắt đầu từ cột phải nhất, cộng hai chữ số và số nhớ, viết hàng đơn vị, mang phần chục sang cột kế tiếp.
- Vì cả hai danh sách đều đi từ hàng thấp lên hàng cao, ta chỉ cần đi song song trên hai danh sách, mỗi bước sinh ra **một** chữ số của kết quả. Không cần đảo danh sách, không cần số lớn.
- Kết quả là một danh sách **đang được xây dần**, nên dùng nút giả làm đầu và một con trỏ `tail` để nối thêm vào cuối.

### Kiến thức cần có trước

- Cộng hai số theo cột với số nhớ (phép chia lấy dư `% 10` và chia nguyên `// 10`).
- Duyệt danh sách liên kết, tạo nút mới và nối vào đuôi.
- Kỹ thuật nút giả (xem phần mở đầu chương).

### Ý tưởng và sơ đồ

Mỗi vòng lặp xử lý một "cột": `total = nhớ + chữ số của l1 (hoặc 0) + chữ số của l2 (hoặc 0)`. Chữ số ghi xuống là `total % 10`, số nhớ mới là `total // 10`. Danh sách nào hết nút thì coi như đóng góp 0.

Ví dụ `342 + 465 = 807`, lưu là `2→4→3` và `5→6→4`:

```mermaid
flowchart LR
    C1["Cột 1: 2 + 5 + 0 = 7<br/>ghi 7, nhớ 0"] --> C2["Cột 2: 4 + 6 + 0 = 10<br/>ghi 0, nhớ 1"]
    C2 --> C3["Cột 3: 3 + 4 + 1 = 8<br/>ghi 8, nhớ 0"]
    C3 --> R(["Kết quả: 7 → 0 → 8"])
```

Điều kiện dừng là điểm dễ sai: vòng lặp phải chạy **khi còn nút ở một trong hai danh sách hoặc còn số nhớ**. Nếu quên số nhớ, `5 + 5` sẽ ra `0` thay vì `0 → 1`.

```mermaid
flowchart TD
    S["dummy, tail = dummy, carry = 0"] --> Q{"Còn l1, còn l2<br/>hoặc carry khác 0?"}
    Q -- "Không" --> OUT(["Trả về dummy.next"])
    Q -- "Có" --> A["total = carry + giá trị l1 (nếu có) + giá trị l2 (nếu có)<br/>tiến l1, l2"]
    A --> B["carry = total // 10<br/>nối nút mới total % 10 vào tail"]
    B --> Q
```

### Các bước giải

1. Tạo nút giả `dummy`, đặt `tail = dummy`, `carry = 0`.
2. Lặp khi `l1` hoặc `l2` còn nút, hoặc `carry > 0`:
   - `total = carry`; nếu `l1` còn thì cộng `l1.val` và tiến `l1`; tương tự với `l2`.
   - `carry, digit = divmod(total, 10)`.
   - Nối nút mới mang `digit` vào sau `tail`, tiến `tail`.
3. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(max(m, n)), mỗi cột xử lý một lần.
- **Bộ nhớ:** O(max(m, n)) cho danh sách kết quả; ngoài kết quả chỉ dùng O(1).

### Sau bài này bạn nên biết

- Khi dữ liệu đã được sắp theo đúng thứ tự mà phép toán cần, hãy **mô phỏng trực tiếp** thay vì chuyển đổi qua kiểu khác (ở đây: tránh chuyển sang số nguyên và bị tràn số).
- Mẫu "còn phần tử ở A **hoặc** ở B **hoặc** còn trạng thái treo (số nhớ)" xuất hiện ở mọi bài cộng số theo chữ số.
- Nút giả + `tail` là cách chuẩn để xây một danh sách mới mà không phải xử lý riêng nút đầu.
- Nếu danh sách lưu **hàng cao nhất trước**, ta không đi xuôi được nữa: phải đảo danh sách hoặc đẩy chữ số vào ngăn xếp.

### Bài nâng cao gợi ý

- [445. Add Two Numbers II](#p0445): chữ số hàng cao đứng đầu; cần ngăn xếp hoặc đảo danh sách trước khi cộng.
- [67. Add Binary](04-xu-ly-chuoi.md#p0067): cùng phép cộng có nhớ, nhưng trên chuỗi nhị phân.
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043): nhân hai số lớn dạng chuỗi, mở rộng ý tưởng "tính theo từng chữ số, mang số nhớ".
- [415. Add Strings](04-xu-ly-chuoi.md#p0415): cộng hai số dạng chuỗi thập phân, bản trên mảng của bài này.

### Bài liên quan (cùng tag)

- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)
- [24. Swap Nodes in Pairs](#p0024) (Linked List, Recursion)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List, Recursion)
- [50. Pow(x, n)](05-toan-va-bit.md#p0050) (Math, Recursion)
- [60. Permutation Sequence](05-toan-va-bit.md#p0060) (Math, Recursion)
- [143. Reorder List](#p0143) (Linked List, Recursion)

---

## <a id="p0019"></a>19. Remove Nth Node From End of List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) · [Lời giải 4 ngôn ngữ](../../medium/0019-remove-nth-node-from-end-of-list/) · **[▶ Xem hoạt hình](../../medium/0019-remove-nth-node-from-end-of-list/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết đơn và số `n`, hãy bỏ đi nút đứng ở vị trí thứ `n` **tính từ cuối** (n = 1 là nút cuối cùng), rồi trả về đầu danh sách sau khi xóa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeNthFromEnd(head: ListNode, n: int) → ListNode`

```text
head = [1, 2, 3, 4, 5], n = 2
→ [1, 2, 3, 5]

head = [1], n = 1
→ []

head = [1, 2], n = 1
→ [1]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Đếm từ cuối danh sách, nút 5 đứng thứ nhất và nút 4 đứng thứ hai. Với `n = 2`, nút 4 bị bỏ, nút 3 nối thẳng sang nút 5 và còn lại `[1, 2, 3, 5]`.

### Giới hạn

- Số nút của danh sách là `sz`
- `1 ≤ sz ≤ 30`
- `0 ≤ Node.val ≤ 100`
- `1 ≤ n ≤ sz`

### Cách nghĩ

- **Ngây thơ (hai lượt):** đi một lượt để đếm độ dài `L`, rồi đi lượt thứ hai tới nút thứ `L - n` (nút đứng trước nút cần xóa). Cách này hoàn toàn đúng và vẫn O(L), nhưng đề gợi ý thử làm trong **một lượt**.
- **Câu hỏi mở khóa:** "thứ n từ cuối" nghĩa là gì nếu ta không biết cuối ở đâu? Đó là nút cách nút cuối đúng `n - 1` bước. Nếu ta có **hai con trỏ cách nhau một khoảng cố định**, khi con trỏ trước chạm cuối thì con trỏ sau tự động đứng đúng chỗ.
- Khoảng cách không đổi khi cả hai cùng bước một nút mỗi lần. Vậy chỉ cần cho `fast` đi trước `n` bước, rồi cho cả hai cùng đi.
- **Vấn đề nút đầu:** nếu nút cần xóa chính là nút đầu (n = L), nó không có nút đứng trước. Thêm **nút giả** trước đầu danh sách để mọi nút thật đều có nút đứng trước, và để `slow` có chỗ xuất phát.

### Kiến thức cần có trước

- Xóa một nút khi biết nút đứng trước: `prev.next = prev.next.next`.
- Kỹ thuật nút giả và hai con trỏ (xem phần mở đầu chương).

### Ý tưởng và sơ đồ

Cả `fast` và `slow` bắt đầu ở `dummy`. Cho `fast` đi trước `n` bước để mở ra khoảng cách `n`. Sau đó cả hai cùng đi cho tới khi `fast` đứng ở **nút cuối** (`fast.next` là null). Lúc đó `slow` đứng ngay trước nút cần xóa.

Ví dụ danh sách `1 → 2 → 3 → 4 → 5`, `n = 2` (cần xóa 4):

```mermaid
flowchart TD
    S0["Bắt đầu: slow = dummy, fast = dummy"] --> S1["fast đi trước 2 bước<br/>slow = dummy, fast = 2"]
    S1 --> S2["Cùng đi: slow = 1, fast = 3"]
    S2 --> S3["Cùng đi: slow = 2, fast = 4"]
    S3 --> S4["Cùng đi: slow = 3, fast = 5<br/>fast.next = null nên dừng"]
    S4 --> S5(["slow.next = slow.next.next<br/>1 → 2 → 3 → 5"])
```

Khoảng cách giữa hai con trỏ là bất biến của thuật toán:

```mermaid
flowchart LR
    D["dummy"] --> A["1"] --> B["2"] --> C["3"] --> X["4 (cần xóa)"] --> E["5"] --> N["null"]
    SL["slow"] -. "đứng trước nút cần xóa" .-> C
    FA["fast"] -. "đứng ở nút cuối" .-> E
```

### Các bước giải

1. Tạo `dummy` với `dummy.next = head`; đặt `fast = slow = dummy`.
2. Tiến `fast` thêm `n` bước.
3. Khi `fast.next` còn tồn tại, tiến cả `fast` và `slow` một bước.
4. Gỡ nút đích: `slow.next = slow.next.next`.
5. Trả về `dummy.next` (khác `head` nếu chính nút đầu bị xóa).

### Độ phức tạp

- **Thời gian:** O(L), chỉ một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"hai con trỏ cách nhau k"** biến câu hỏi "vị trí tính từ cuối" thành bài một lượt duyệt.
- Muốn xóa nút thì con trỏ phải dừng ở **nút đứng trước**, không phải ở chính nút đó; vì vậy điều kiện dừng là `fast.next` chứ không phải `fast`.
- Nút giả loại bỏ ca đặc biệt "xóa nút đầu"; hãy luôn trả về `dummy.next`, không phải `head`.
- Một lượt hay hai lượt đều O(L); "một lượt" có giá trị khi dữ liệu là dòng chảy (stream) không đọc lại được.

### Bài nâng cao gợi ý

- [876. Middle of the Linked List](02-hai-con-tro.md#p0876): hai con trỏ nhanh/chậm (bước 2 và bước 1) để tìm điểm giữa.
- [141. Linked List Cycle](#p0141): con trỏ nhanh/chậm để phát hiện chu trình.
- [61. Rotate List](#p0061): cũng phải tìm điểm cắt tính từ cuối danh sách.
- [1721. Swapping Nodes in a Linked List](#p1721): cùng lúc cần nút thứ k từ đầu và thứ k từ cuối.

### Bài liên quan (cùng tag)

- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)
- [86. Partition List](#p0086) (Linked List, Two Pointers)
- [141. Linked List Cycle](#p0141) (Linked List, Two Pointers)
- [142. Linked List Cycle II](#p0142) (Linked List, Two Pointers)
- [143. Reorder List](#p0143) (Linked List, Two Pointers)

---

## <a id="p0021"></a>21. Merge Two Sorted Lists

**Độ khó:** Dễ · **Tag:** Linked List, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-two-sorted-lists/) · [Lời giải 4 ngôn ngữ](../../easy/0021-merge-two-sorted-lists/) · **[▶ Xem hoạt hình](../../easy/0021-merge-two-sorted-lists/animation.html)**

### Bài toán hỏi gì

Có hai danh sách liên kết, mỗi danh sách đã được sắp xếp tăng dần (cho phép bằng nhau). Hãy ghép chúng thành **một** danh sách tăng dần, dùng lại chính các nút đã có, và trả về đầu danh sách mới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mergeTwoLists(list1: ListNode, list2: ListNode) → ListNode`

```text
list1 = [1, 2, 4], list2 = [1, 3, 4]
→ [1, 1, 2, 3, 4, 4]

list1 = [], list2 = []
→ []

list1 = [], list2 = [0]
→ [0]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Hai danh sách góp tổng cộng sáu nút: 1, 2, 4 và 1, 3, 4. Xếp chung theo thứ tự tăng dần được `[1, 1, 2, 3, 4, 4]`; các giá trị 1 và 4 có ở cả hai bên nên đều xuất hiện hai lần.

### Giới hạn

- Số nút của mỗi danh sách nằm trong khoảng `[0, 50]`
- `-100 ≤ Node.val ≤ 100`
- Cả `list1` và `list2` đều được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ:** gom mọi giá trị vào một mảng, sắp xếp, rồi dựng danh sách mới. Mất O((m + n) log(m + n)) và tạo nút mới, lại bỏ phí thông tin "đã sắp xếp sẵn".
- **Quan sát then chốt:** phần tử nhỏ nhất còn lại **luôn nằm ở đầu một trong hai danh sách**. Vì vậy ở mỗi bước chỉ cần so sánh hai nút đầu, lấy nút nhỏ hơn nối vào kết quả.
- Đây chính là bước **trộn** (merge) của sắp xếp trộn. Khi một danh sách hết, phần còn lại của danh sách kia đã sắp xếp sẵn và đều lớn hơn hoặc bằng mọi thứ đã lấy, nên nối nguyên khúc vào là xong.
- Danh sách kết quả được xây dần từ trái sang phải, nên dùng nút giả và con trỏ `tail`.

### Kiến thức cần có trước

- Duyệt danh sách liên kết, nối nút vào đuôi.
- Kỹ thuật nút giả.
- Ý tưởng hai con trỏ trên hai dãy đã sắp xếp (giống trộn hai mảng ở [88. Merge Sorted Array](02-hai-con-tro.md#p0088)).

### Ý tưởng và sơ đồ

Ví dụ `list1 = 1 → 2 → 4`, `list2 = 1 → 3 → 4`:

```mermaid
flowchart LR
    A["So 1 và 1<br/>lấy 1 của list1"] --> B["So 2 và 1<br/>lấy 1 của list2"]
    B --> C["So 2 và 3<br/>lấy 2"]
    C --> D["So 4 và 3<br/>lấy 3"]
    D --> E["So 4 và 4<br/>lấy 4 của list1"]
    E --> F["list1 hết<br/>nối phần còn lại: 4"]
    F --> R(["1 → 1 → 2 → 3 → 4 → 4"])
```

Khi bằng nhau, lấy nút của `list1` trước (dùng `<=`). Điều này giữ thứ tự ổn định (stable), một tính chất quan trọng khi bước trộn này được dùng bên trong sắp xếp trộn.

```mermaid
flowchart TD
    S["dummy, tail = dummy"] --> Q{"Cả hai danh sách còn nút?"}
    Q -- "Có" --> C{"list1.val <= list2.val?"}
    C -- "Có" --> T1["tail.next = list1, tiến list1"]
    C -- "Không" --> T2["tail.next = list2, tiến list2"]
    T1 --> MV["tiến tail"]
    T2 --> MV
    MV --> Q
    Q -- "Không" --> REST["tail.next = danh sách còn lại"] --> OUT(["Trả về dummy.next"])
```

### Các bước giải

1. Tạo `dummy` và `tail = dummy`.
2. Khi cả hai danh sách còn nút: nối nút có giá trị nhỏ hơn (ưu tiên `list1` nếu bằng) vào `tail.next`, tiến danh sách đó và tiến `tail`.
3. Nối `tail.next` vào danh sách nào còn nút (hoặc `null`).
4. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(m + n), mỗi nút được xét một lần.
- **Bộ nhớ:** O(1); chỉ nối lại con trỏ, không sao chép nút. (Bản đệ quy cũng gọn nhưng tốn O(m + n) ngăn xếp.)

### Sau bài này bạn nên biết

- Bước trộn hai dãy đã sắp xếp là viên gạch nền của sắp xếp trộn, trộn k danh sách, và nhiều bài "gộp kết quả".
- Khi một bên hết, **nối nguyên phần còn lại** thay vì chép từng nút: đây là lợi thế riêng của danh sách liên kết so với mảng.
- Dùng `<=` để trộn ổn định.
- Bản đệ quy ("đầu nhỏ hơn, `next` là kết quả trộn phần còn lại") đẹp nhưng có thể tràn ngăn xếp với danh sách dài.

### Bài nâng cao gợi ý

- [23. Merge k Sorted Lists](#p0023): trộn k danh sách; dùng lại đúng hàm trộn của bài này theo kiểu chia để trị.
- [88. Merge Sorted Array](02-hai-con-tro.md#p0088): cùng ý tưởng trên mảng, trộn từ cuối về để không ghi đè.
- [148. Sort List](#p0148): sắp xếp trộn cả danh sách liên kết, bài này là bước trộn.
- [1669. Merge In Between Linked Lists](#p1669): luyện thêm thao tác cắt và nối các đoạn danh sách.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [24. Swap Nodes in Pairs](#p0024) (Linked List, Recursion)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List, Recursion)
- [143. Reorder List](#p0143) (Linked List, Recursion)
- [203. Remove Linked List Elements](#p0203) (Linked List, Recursion)
- [206. Reverse Linked List](#p0206) (Linked List, Recursion)

---

## <a id="p0023"></a>23. Merge k Sorted Lists

**Độ khó:** Khó · **Tag:** Linked List, Divide and Conquer, Heap (Priority Queue), Merge Sort, Tournament Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-k-sorted-lists/) · [Lời giải 4 ngôn ngữ](../../hard/0023-merge-k-sorted-lists/) · **[▶ Xem hoạt hình](../../hard/0023-merge-k-sorted-lists/animation.html)**

### Bài toán hỏi gì

Cho một mảng gồm `k` danh sách liên kết, mỗi danh sách đã sắp xếp tăng dần (có thể rỗng). Hãy gộp tất cả các nút thành một danh sách tăng dần duy nhất và trả về đầu của nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mergeKLists(lists: ListNode[]) → ListNode`

```text
lists = [[1, 4, 5], [1, 3, 4], [2, 6]]
→ [1, 1, 2, 3, 4, 4, 5, 6]

lists = []
→ []

lists = [[]]
→ []
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Ba danh sách có `3 + 3 + 2 = 8` nút. Gộp lại và xếp tăng dần, số 1 và số 4 mỗi số xuất hiện hai lần (từ danh sách thứ nhất và thứ hai), nên được `[1, 1, 2, 3, 4, 4, 5, 6]`.

### Giới hạn

- `k = lists.length`
- `0 ≤ k ≤ 10⁴`
- `0 ≤ lists[i].length ≤ 500`
- `-10⁴ ≤ lists[i][j] ≤ 10⁴`
- `lists[i]` được sắp xếp tăng dần
- Tổng các `lists[i].length` không vượt quá `10⁴`

### Cách nghĩ

- **Ngây thơ 1:** gom hết giá trị vào mảng, sắp xếp, dựng lại danh sách: O(N log N) với N là tổng số nút, và bỏ phí việc từng danh sách đã có thứ tự.
- **Ngây thơ 2:** trộn lần lượt: kết quả = trộn(kết quả, danh sách tiếp theo). Mỗi lần trộn lại phải đi qua toàn bộ kết quả đang lớn dần, nên các nút ở danh sách đầu bị đi qua tới k lần: tổng O(k · N).
- **Câu hỏi mở khóa:** vì sao cách 2 chậm? Vì các lần trộn **mất cân bằng**: một danh sách khổng lồ trộn với một danh sách nhỏ. Sắp xếp trộn tránh điều đó bằng cách luôn trộn hai nửa có kích thước gần bằng nhau.
- Vậy hãy trộn **theo cặp, theo từng vòng**: vòng 1 trộn (0,1), (2,3), ...; vòng 2 trộn các kết quả (0,2), (4,6), ... Mỗi vòng mỗi nút chỉ được đi qua một lần, và số danh sách giảm một nửa, nên chỉ có log k vòng. Tổng O(N log k).
- **Cách khác cùng độ phức tạp:** heap nhỏ nhất chứa đầu của k danh sách; mỗi lần lấy nút nhỏ nhất ra và đẩy nút kế tiếp của nó vào. Repo chọn cách trộn theo cặp vì JavaScript/TypeScript không có sẵn heap.

### Kiến thức cần có trước

- Trộn hai danh sách đã sắp xếp: [21. Merge Two Sorted Lists](#p0021).
- Ý tưởng chia để trị của sắp xếp trộn, và vì sao số tầng là log k.
- (Cho cách thay thế) Hàng đợi ưu tiên / heap.

### Ý tưởng và sơ đồ

Với k = 5 danh sách L0..L4, bước nhảy `step` tăng gấp đôi sau mỗi vòng; ở vòng có bước `step`, ta trộn `lists[i]` với `lists[i + step]` và ghi kết quả vào `lists[i]`:

```mermaid
flowchart TD
    subgraph V1["Vòng 1: step = 1"]
        L0["L0"] --> M01["L0 + L1"]
        L1["L1"] --> M01
        L2["L2"] --> M23["L2 + L3"]
        L3["L3"] --> M23
        L4["L4 (đứng yên)"]
    end
    subgraph V2["Vòng 2: step = 2"]
        M01 --> M03["L0..L3"]
        M23 --> M03
    end
    subgraph V3["Vòng 3: step = 4"]
        M03 --> ALL(["L0..L4 trong lists[0]"])
        L4 --> ALL
    end
```

Vì sao O(N log k)? Mỗi vòng là một "tầng" của cây trộn; trong một tầng, mỗi nút thuộc đúng một phép trộn nên tổng công việc của tầng là O(N). Có ⌈log₂ k⌉ tầng.

```mermaid
flowchart LR
    A["Trộn lần lượt<br/>(mất cân bằng)"] -- "nút đầu bị đi qua tới k lần" --> CA["O(k · N)"]
    B["Trộn theo cặp<br/>(cân bằng)"] -- "mỗi nút đi qua log k lần" --> CB["O(N log k)"]
    C["Heap k phần tử"] -- "mỗi nút: 1 lần push và 1 lần pop" --> CC["O(N log k)"]
```

### Các bước giải

1. Nếu mảng rỗng, trả về `null`.
2. Với `step = 1, 2, 4, ...` trong khi `step < k`:
   - Với `i = 0, 2·step, 4·step, ...` sao cho `i + step < k`: `lists[i] = merge(lists[i], lists[i + step])`.
3. Trả về `lists[0]`.

`merge(a, b)` chính là lời giải bài 21: nút giả, luôn lấy nút nhỏ hơn, cuối cùng nối phần còn lại.

### Độ phức tạp

- **Thời gian:** O(N log k), với N là tổng số nút.
- **Bộ nhớ:** O(1) ngoài bản sao mảng k đầu danh sách; các nút chỉ được nối lại. (Cách heap tốn O(k) cho heap.)

### Sau bài này bạn nên biết

- Khi gộp nhiều thứ, **thứ tự gộp** quyết định độ phức tạp: luôn cố gộp các phần có kích thước tương đương (giống sắp xếp trộn, giống mã Huffman).
- Trộn theo cặp với bước nhân đôi là cách viết sắp xếp trộn **từ dưới lên** (bottom-up), không cần đệ quy.
- Heap nhỏ nhất là công cụ chung cho mọi bài "lấy phần tử nhỏ nhất trong k nguồn đã sắp xếp".
- Nhớ xử lý mảng rỗng và các danh sách rỗng bên trong mảng.

### Bài nâng cao gợi ý

- [148. Sort List](#p0148): sắp xếp trộn trên danh sách liên kết, dùng đúng hàm trộn hai danh sách.
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): mỗi hàng là một dãy đã sắp xếp; heap k nguồn như cách thay thế ở đây.
- [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373): lại là "lấy nhỏ nhất từ nhiều dãy đã sắp xếp" bằng heap.
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264): trộn nhiều dãy sinh ra động, chọn phần tử nhỏ nhất ở mỗi bước.

### Bài liên quan (cùng tag)

- [148. Sort List](#p0148) (Divide and Conquer, Linked List, Merge Sort)
- [912. Sort an Array](17-sap-xep-heap-chia-de-tri.md#p0912) (Divide and Conquer, Heap (Priority Queue), Merge Sort)
- [109. Convert Sorted List to Binary Search Tree](13-cay-nhi-phan.md#p0109) (Divide and Conquer, Linked List)
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Divide and Conquer, Heap (Priority Queue))
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Divide and Conquer, Heap (Priority Queue))
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Divide and Conquer, Merge Sort)

---

## <a id="p0024"></a>24. Swap Nodes in Pairs

**Độ khó:** Trung bình · **Tag:** Linked List, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/swap-nodes-in-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/0024-swap-nodes-in-pairs/) · **[▶ Xem hoạt hình](../../medium/0024-swap-nodes-in-pairs/animation.html)**

### Bài toán hỏi gì

Đổi chỗ từng cặp nút liền kề trong danh sách liên kết (nút 1 với nút 2, nút 3 với nút 4, ...) bằng cách **nối lại con trỏ**, không được đổi giá trị trong nút. Nếu số nút lẻ, nút cuối giữ nguyên.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `swapPairs(head: ListNode) → ListNode`

```text
head = [1, 2, 3, 4]
→ [2, 1, 4, 3]

head = []
→ []

head = [1]
→ [1]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Bốn nút chia thành hai cặp `(1, 2)` và `(3, 4)`. Đổi chỗ trong từng cặp được `(2, 1)` và `(4, 3)`, nối lại thành `[2, 1, 4, 3]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 100]`
- `0 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Đường tắt bị cấm:** đổi `val` của hai nút là xong, nhưng đề không cho. Đề muốn ta luyện thao tác thật sự với con trỏ.
- **Thu nhỏ bài toán:** đổi chỗ một cặp `first`, `second` cần sửa những liên kết nào? Đúng ba liên kết: liên kết **đi vào** cặp (từ nút đứng trước), liên kết **giữa** hai nút, và liên kết **đi ra** khỏi cặp.
- Muốn sửa liên kết đi vào, ta phải đứng ở **nút đứng trước cặp** (`prev`). Cặp đầu tiên không có nút đứng trước, nên thêm nút giả.
- Sau khi đổi, `first` trở thành nút cuối của cặp, nên nó chính là `prev` của cặp kế tiếp. Vòng lặp tự nhiên hình thành.
- Bản đệ quy ("đổi hai nút đầu, nối vào kết quả đệ quy của phần còn lại") rất gọn nhưng tốn O(n) ngăn xếp.

### Kiến thức cần có trước

- Nút giả.
- Nguyên tắc "lưu phần đuôi trước khi ghi đè con trỏ".

### Ý tưởng và sơ đồ

Trước và sau khi đổi một cặp:

```mermaid
flowchart LR
    subgraph TRUOC["Trước"]
        P1["prev"] --> F1["first"] --> S1["second"] --> R1["rest"]
    end
    subgraph SAU["Sau"]
        P2["prev"] --> S2["second"] --> F2["first"] --> R2["rest"]
    end
    TRUOC ~~~ SAU
```

Thứ tự ba phép gán quyết định tất cả. Nếu ghi `second.next = first` trước, ta mất luôn `rest`. Thứ tự an toàn là sửa từ liên kết "ngoài cùng" vào:

```mermaid
flowchart TD
    A["first = prev.next, second = first.next"] --> B["1. first.next = second.next<br/>(first nắm lấy rest trước)"]
    B --> C["2. second.next = first"]
    C --> D["3. prev.next = second"]
    D --> E["4. prev = first<br/>(first giờ là đuôi của cặp)"]
    E --> Q{"prev.next và prev.next.next<br/>đều tồn tại?"}
    Q -- "Có" --> A
    Q -- "Không" --> OUT(["Trả về dummy.next"])
```

Ví dụ `1 → 2 → 3 → 4 → 5`: cặp (1,2) thành `2 → 1`, cặp (3,4) thành `4 → 3`, còn lại nút 5 lẻ: kết quả `2 → 1 → 4 → 3 → 5`.

### Các bước giải

1. Tạo `dummy` trỏ tới `head`; đặt `prev = dummy`.
2. Khi `prev.next` và `prev.next.next` đều tồn tại:
   - `first = prev.next`, `second = first.next`.
   - `first.next = second.next`; `second.next = first`; `prev.next = second`.
   - `prev = first`.
3. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xử lý một lần.
- **Bộ nhớ:** O(1) cho bản lặp (bản đệ quy O(n)).

### Sau bài này bạn nên biết

- Mọi thao tác "đổi vị trí nút" chỉ là sửa một số ít liên kết; hãy **vẽ trước và sau**, liệt kê các liên kết thay đổi, rồi tìm thứ tự gán không làm mất nút nào.
- Con trỏ `prev` đứng **trước** nhóm đang xử lý là mẫu chung cho mọi bài biến đổi từng nhóm nút.
- Điều kiện lặp kiểm tra đủ hai nút, nên nút lẻ cuối cùng tự động được giữ nguyên.

### Bài nâng cao gợi ý

- [25. Reverse Nodes in k-Group](#p0025): tổng quát từ nhóm 2 lên nhóm k, cần đảo cả nhóm.
- [92. Reverse Linked List II](#p0092): đảo một đoạn bất kỳ, cũng dựa vào nút đứng trước đoạn.
- [206. Reverse Linked List](#p0206): thao tác đảo cơ bản nhất, nên thuộc lòng.
- [1721. Swapping Nodes in a Linked List](#p1721): đổi hai nút ở xa nhau.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List, Recursion)
- [143. Reorder List](#p0143) (Linked List, Recursion)
- [203. Remove Linked List Elements](#p0203) (Linked List, Recursion)
- [206. Reverse Linked List](#p0206) (Linked List, Recursion)

---

## <a id="p0025"></a>25. Reverse Nodes in k-Group

**Độ khó:** Khó · **Tag:** Linked List, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-nodes-in-k-group/) · [Lời giải 4 ngôn ngữ](../../hard/0025-reverse-nodes-in-k-group/) · **[▶ Xem hoạt hình](../../hard/0025-reverse-nodes-in-k-group/animation.html)**

### Bài toán hỏi gì

Chia danh sách liên kết thành các khối liên tiếp gồm `k` nút và **đảo ngược thứ tự nút trong mỗi khối đủ k nút**; khối cuối nếu thiếu thì giữ nguyên. Chỉ được nối lại con trỏ (không đổi giá trị) và bộ nhớ phụ nên là O(1).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseKGroup(head: ListNode, k: int) → ListNode`

```text
head = [1, 2, 3, 4, 5], k = 2
→ [2, 1, 4, 3, 5]

head = [1, 2, 3, 4, 5], k = 3
→ [3, 2, 1, 4, 5]

head = [1], k = 1
→ [1]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Với `k = 2`, danh sách chia thành các khối `(1, 2)`, `(3, 4)` và `(5)`. Hai khối đầu đủ 2 nút nên bị đảo thành `(2, 1)` và `(4, 3)`; khối cuối chỉ có một nút nên giữ nguyên.

### Giới hạn

- Số nút của danh sách là `n`
- `1 ≤ k ≤ n ≤ 5000`
- `0 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** chép k giá trị ra mảng, đảo, ghi lại vào nút. Đề cấm đổi giá trị, và cách này tốn O(k) bộ nhớ.
- **Một cách khác tốn bộ nhớ:** đệ quy "đảo k nút đầu, nối vào kết quả đệ quy của phần còn lại". Đúng và gọn, nhưng sâu n/k tầng ngăn xếp.
- **Chia nhỏ bài toán:** ta đã biết đảo cả danh sách bằng ba con trỏ ([206. Reverse Linked List](#p0206)) và đã biết xử lý từng nhóm 2 nút với con trỏ `prev` đứng trước nhóm ([24. Swap Nodes in Pairs](#p0024)). Bài này là ghép hai kỹ năng: với mỗi nhóm, (1) kiểm tra có đủ k nút không, (2) đảo nhóm, (3) nối hai đầu nhóm vào phần còn lại.
- **Mẹo làm bước (3) gần như miễn phí:** khi đảo, thay vì khởi tạo `prev = null` như bình thường, hãy khởi tạo `prev = groupNext` (nút đầu của nhóm kế tiếp). Khi đảo xong, nút đầu cũ của nhóm (giờ là nút cuối) tự động trỏ đúng sang nhóm sau. Chỉ còn phải nối đầu: `groupPrev.next = kth`.
- **Vì sao phải kiểm tra trước khi đảo?** Nếu đảo xong mới biết nhóm thiếu nút, ta phải đảo ngược lại. Đi trước k bước để "nhìn" là rẻ hơn nhiều.

### Kiến thức cần có trước

- Đảo danh sách liên kết bằng ba con trỏ `prev`, `cur`, `next`.
- Xử lý theo nhóm với nút đứng trước nhóm: [24. Swap Nodes in Pairs](#p0024).
- Đảo một đoạn giữa danh sách: [92. Reverse Linked List II](#p0092).

### Ý tưởng và sơ đồ

Mỗi vòng lặp xử lý một nhóm, với các con trỏ: `groupPrev` (nút đứng trước nhóm), `kth` (nút thứ k của nhóm), `groupNext = kth.next`.

```mermaid
flowchart TD
    S["dummy.next = head<br/>groupPrev = dummy"] --> LOOK["kth = đi k bước từ groupPrev"]
    LOOK --> Q{"Gặp null trước khi đủ k bước?"}
    Q -- "Có" --> OUT(["Nhóm cuối thiếu nút:<br/>trả về dummy.next"])
    Q -- "Không" --> GN["groupNext = kth.next"]
    GN --> REV["Đảo nhóm với prev = groupNext,<br/>cur = groupPrev.next, dừng khi cur = groupNext"]
    REV --> JOIN["first = groupPrev.next (đầu cũ, giờ là đuôi)<br/>groupPrev.next = kth"]
    JOIN --> MOVE["groupPrev = first"] --> LOOK
```

Ví dụ `1 → 2 → 3 → 4 → 5`, `k = 2`, nhóm đầu tiên:

```mermaid
flowchart LR
    subgraph TRUOC["Trước khi đảo nhóm 1"]
        D1["dummy (groupPrev)"] --> A1["1"] --> B1["2 (kth)"] --> C1["3 (groupNext)"]
    end
    subgraph SAU["Sau khi đảo và nối"]
        D2["dummy"] --> B2["2"] --> A2["1 (groupPrev mới)"] --> C2["3"]
    end
    TRUOC ~~~ SAU
```

Nhóm thứ hai (3, 4) cũng được đảo; nhóm cuối chỉ có nút 5, thiếu nút nên giữ nguyên. Kết quả: `2 → 1 → 4 → 3 → 5`.

### Các bước giải

1. Tạo `dummy` với `dummy.next = head`; `groupPrev = dummy`.
2. Lặp:
   - Đi `k` bước từ `groupPrev` để tìm `kth`; nếu gặp `null` thì trả về `dummy.next`.
   - `groupNext = kth.next`.
   - `prev = groupNext`, `cur = groupPrev.next`; khi `cur != groupNext`: lật `cur.next` về `prev`, rồi tiến `prev`, `cur`.
   - `first = groupPrev.next`; `groupPrev.next = kth`; `groupPrev = first`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút được đi qua một lần khi "nhìn trước" và một lần khi đảo.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài khó trên danh sách liên kết thường là **ghép các thao tác cơ bản**: tìm nút thứ k, đảo đoạn, nối hai đầu. Viết từng thao tác cho chắc trước.
- Khởi tạo `prev` của phép đảo bằng **nút sau đoạn** thay vì `null` là mẹo giúp đoạn đã đảo tự nối vào phần còn lại.
- "Nhìn trước rồi mới sửa" tránh được việc phải hoàn tác.
- Đặt tên con trỏ rõ ràng (`groupPrev`, `kth`, `groupNext`) giúp vẽ sơ đồ và tránh nhầm lẫn khi debug.

### Bài nâng cao gợi ý

- [24. Swap Nodes in Pairs](#p0024): trường hợp riêng k = 2, nên làm trước bài này.
- [92. Reverse Linked List II](#p0092): đảo một đoạn duy nhất từ vị trí `left` tới `right`.
- [2074. Reverse Nodes in Even Length Groups](#p2074): nhóm có độ dài tăng dần, chỉ đảo nhóm có số nút chẵn.
- [143. Reorder List](#p0143): kết hợp tìm điểm giữa, đảo nửa sau và đan xen hai nửa.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)
- [24. Swap Nodes in Pairs](#p0024) (Linked List, Recursion)
- [143. Reorder List](#p0143) (Linked List, Recursion)
- [203. Remove Linked List Elements](#p0203) (Linked List, Recursion)
- [206. Reverse Linked List](#p0206) (Linked List, Recursion)

---

## <a id="p0061"></a>61. Rotate List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/rotate-list/) · [Lời giải 4 ngôn ngữ](../../medium/0061-rotate-list/) · **[▶ Xem hoạt hình](../../medium/0061-rotate-list/animation.html)**

### Bài toán hỏi gì

Xoay một danh sách liên kết sang phải `k` lần, mỗi lần đưa nút cuối lên đầu, rồi trả về đầu danh sách mới. `k` có thể lớn hơn rất nhiều so với độ dài danh sách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rotateRight(head: ListNode, k: int) → ListNode`

```text
head = [1, 2, 3, 4, 5], k = 2
→ [4, 5, 1, 2, 3]

head = [0, 1, 2], k = 4
→ [2, 0, 1]

head = [], k = 0
→ []
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Lần xoay thứ nhất đưa nút 5 lên đầu, được `[5, 1, 2, 3, 4]`. Lần thứ hai đưa nút 4 lên đầu, được `[4, 5, 1, 2, 3]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 500]`
- `-100 ≤ Node.val ≤ 100`
- `0 ≤ k ≤ 2·10⁹`

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như đề: lặp `k` lần, mỗi lần đi tới nút áp chót để cắt nút cuối đưa lên đầu. Mỗi lần mất O(L), tổng O(k · L); với `k` tới hai tỷ thì không thể.
- **Quan sát 1:** xoay `L` lần thì danh sách trở lại như cũ. Vậy chỉ có `k % L` là quan trọng.
- **Quan sát 2:** xoay phải `k` lần (với `k < L`) không phải là `k` thao tác nhỏ, mà là **một** thao tác lớn: khối `k` nút cuối được nhấc nguyên khối lên trước các nút còn lại. Với danh sách liên kết, "nhấc khối" chỉ tốn hai phép sửa con trỏ: cắt sau nút đuôi mới, và nối đuôi cũ vào đầu cũ.
- Để biết `k % L` và tìm đuôi cũ, phải đi hết danh sách một lần; sau đó đi thêm `L - k - 1` bước để tới đuôi mới. Mẹo hai con trỏ (một con đi trước `k` bước) cũng tìm được điểm cắt, nhưng vẫn phải biết `L` trước để rút gọn `k`, nên không lợi gì hơn.

### Kiến thức cần có trước

- Duyệt danh sách và đếm độ dài.
- Phép chia lấy dư để rút gọn số lần xoay (giống [189. Rotate Array](02-hai-con-tro.md#p0189) trên mảng).
- Tìm nút thứ n từ cuối: [19. Remove Nth Node From End of List](#p0019).

### Ý tưởng và sơ đồ

Ví dụ `1 → 2 → 3 → 4 → 5`, `k = 2`. Độ dài `L = 5`, `k % L = 2`, đuôi mới cách đầu `5 - 2 - 1 = 2` bước (nút 3):

```mermaid
flowchart LR
    subgraph TRUOC["Trước: cắt sau nút 3"]
        A1["1 (head)"] --> B1["2"] --> C1["3 (đuôi mới)"] -- "cắt" --> D1["4 (đầu mới)"] --> E1["5 (đuôi cũ)"]
    end
    subgraph SAU["Sau: 5 nối vào 1"]
        D2["4"] --> E2["5"] --> A2["1"] --> B2["2"] --> C2["3"] --> N2["null"]
    end
    TRUOC ~~~ SAU
```

Các trường hợp biên quyết định độ đúng của lời giải:

```mermaid
flowchart TD
    S["Nhận head, k"] --> Q1{"Danh sách có 0 hoặc 1 nút?"}
    Q1 -- "Có" --> R1(["Trả về head"])
    Q1 -- "Không" --> LEN["Đi tới nút cuối, đếm L"]
    LEN --> MOD["k = k % L"]
    MOD --> Q2{"k == 0?"}
    Q2 -- "Có" --> R2(["Trả về head (không đổi)"])
    Q2 -- "Không" --> CUT["Đi L - k - 1 bước tới đuôi mới<br/>newHead = newTail.next<br/>newTail.next = null, tail.next = head"]
    CUT --> R3(["Trả về newHead"])
```

Một cách nhìn khác: nối đuôi vào đầu để tạo **vòng tròn**, rồi cắt vòng ở đúng chỗ. Hai cách cho cùng kết quả.

### Các bước giải

1. Nếu danh sách có 0 hoặc 1 nút, trả về nguyên trạng.
2. Đi tới nút cuối `tail`, đếm `length`.
3. `k = k % length`; nếu `k == 0`, trả về `head`.
4. Đi `length - k - 1` bước từ `head` để tới `newTail`; `newHead = newTail.next`.
5. `newTail.next = null`; `tail.next = head`.
6. Trả về `newHead`.

### Độ phức tạp

- **Thời gian:** O(L), tối đa hai lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Phép toán **có chu kỳ** (xoay, quay vòng) luôn nên rút gọn bằng `% chu kỳ` trước khi làm.
- Hãy nhìn "k thao tác nhỏ" như "một thao tác lớn" nếu có thể: xoay k lần = di chuyển một khối.
- Cẩn thận ca `k % L == 0` và danh sách rỗng (chia cho 0!).
- Danh sách liên kết di chuyển khối nút với chi phí O(1) sau khi đã tìm được điểm cắt, điều mảng không làm được.

### Bài nâng cao gợi ý

- [189. Rotate Array](02-hai-con-tro.md#p0189): cùng bài trên mảng; mẹo đảo ba lần để xoay tại chỗ.
- [19. Remove Nth Node From End of List](#p0019): kỹ thuật tìm nút thứ n từ cuối.
- [725. Split Linked List in Parts](#p0725): đếm độ dài trước rồi cắt danh sách thành nhiều đoạn.

### Bài liên quan (cùng tag)

- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)
- [86. Partition List](#p0086) (Linked List, Two Pointers)
- [141. Linked List Cycle](#p0141) (Linked List, Two Pointers)
- [142. Linked List Cycle II](#p0142) (Linked List, Two Pointers)
- [143. Reorder List](#p0143) (Linked List, Two Pointers)

---

## <a id="p0082"></a>82. Remove Duplicates from Sorted List II

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0082-remove-duplicates-from-sorted-list-ii/) · **[▶ Xem hoạt hình](../../medium/0082-remove-duplicates-from-sorted-list-ii/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết đã sắp xếp, hãy loại bỏ **mọi** giá trị xuất hiện từ hai lần trở lên (xóa sạch tất cả các bản của nó), chỉ giữ lại những giá trị vốn chỉ xuất hiện một lần, và trả về danh sách (vẫn đã sắp xếp).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deleteDuplicates(head: ListNode) → ListNode`

```text
head = [1, 2, 3, 3, 4, 4, 5]
→ [1, 2, 5]

head = [1, 1, 1, 2, 3]
→ [2, 3]

head = []
→ []
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Số 3 và số 4 đều xuất hiện hai lần nên mọi nút mang hai giá trị này bị xóa sạch, không giữ lại nút nào. Còn lại 1, 2, 5 là các giá trị chỉ xuất hiện một lần.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 300]`
- `-100 ≤ Node.val ≤ 100`
- Danh sách đảm bảo được sắp xếp tăng dần

### Cách nghĩ

- **Ngây thơ:** đếm tần suất bằng bảng băm trong lượt đầu, lượt hai xóa các nút có tần suất lớn hơn 1. Đúng, O(n) thời gian nhưng O(n) bộ nhớ, và bỏ phí thông tin "đã sắp xếp".
- **Quan sát then chốt:** danh sách đã sắp xếp nên các bản sao của cùng một giá trị đứng **liền nhau thành một "đoạn chạy" (run)**. Một giá trị được giữ khi và chỉ khi đoạn chạy của nó dài đúng 1.
- So với [83. Remove Duplicates from Sorted List](#p0083) (giữ một bản), bài này khó hơn ở chỗ **nút đầu của đoạn cũng bị xóa**. Muốn xóa nó, ta phải đứng ở nút **trước** đoạn. Vì vậy con trỏ chính là `prev`: nút cuối cùng mà ta đã chắc chắn giữ.
- Nút đầu danh sách cũng có thể bị xóa (ví dụ `1, 1, 2`), nên cần nút giả làm `prev` ban đầu.
- Điểm tinh tế: sau khi xóa một đoạn, **không được tiến `prev`**, vì đoạn kế tiếp nối vào cũng có thể là đoạn trùng.

### Kiến thức cần có trước

- Xóa nút khi biết nút đứng trước; nút giả.
- Bản dễ hơn: [83. Remove Duplicates from Sorted List](#p0083).
- Tư duy "đoạn chạy" trên dãy đã sắp xếp (giống [26. Remove Duplicates from Sorted Array](02-hai-con-tro.md#p0026)).

### Ý tưởng và sơ đồ

Ở mỗi bước, nhìn đoạn chạy bắt đầu tại `prev.next`:

```mermaid
flowchart TD
    S["dummy.next = head, prev = dummy"] --> Q0{"prev.next tồn tại?"}
    Q0 -- "Không" --> OUT(["Trả về dummy.next"])
    Q0 -- "Có" --> N["node = prev.next"]
    N --> Q1{"node.next có cùng giá trị?"}
    Q1 -- "Có: đoạn dài từ 2" --> SKIP["Tiến node cho tới khi giá trị đổi<br/>prev.next = node<br/>(prev đứng yên)"]
    Q1 -- "Không: đoạn dài 1" --> KEEP["Giữ nút: prev = node"]
    SKIP --> Q0
    KEEP --> Q0
```

Ví dụ `1 → 2 → 3 → 3 → 4 → 4 → 5`:

```mermaid
flowchart LR
    A["prev = dummy<br/>đoạn [1]: giữ"] --> B["prev = 1<br/>đoạn [2]: giữ"]
    B --> C["prev = 2<br/>đoạn [3, 3]: bỏ<br/>2.next = 4"]
    C --> D["prev vẫn = 2<br/>đoạn [4, 4]: bỏ<br/>2.next = 5"]
    D --> E["prev vẫn = 2<br/>đoạn [5]: giữ"]
    E --> R(["1 → 2 → 5"])
```

Bước C và D cho thấy vì sao `prev` phải đứng yên sau khi bỏ một đoạn: nếu tiến `prev` sang 4, ta sẽ giữ nhầm nút 4.

### Các bước giải

1. `dummy.next = head`, `prev = dummy`.
2. Khi `prev.next` tồn tại, đặt `node = prev.next`:
   - Nếu `node.next` có cùng giá trị: ghi nhớ giá trị đó, tiến `node` cho tới khi giá trị khác (hoặc hết danh sách), rồi `prev.next = node`.
   - Ngược lại: `prev = node`.
3. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xét một số lần không đổi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trên dãy đã sắp xếp, hãy nghĩ theo **đoạn chạy các giá trị bằng nhau**, không phải theo từng phần tử.
- Khi phải xóa cả nút đầu của một nhóm, con trỏ làm việc phải đứng **trước** nhóm; kèm theo đó là nút giả.
- Quy tắc "chỉ tiến `prev` khi chắc chắn giữ nút" là bất biến giúp lời giải đúng với các đoạn trùng liên tiếp.
- So sánh với [83. Remove Duplicates from Sorted List](#p0083): chỉ khác một yêu cầu nhỏ mà vị trí con trỏ và ca đặc biệt thay đổi hẳn.

### Bài nâng cao gợi ý

- [83. Remove Duplicates from Sorted List](#p0083): bản giữ lại một bản của mỗi giá trị.
- [80. Remove Duplicates from Sorted Array II](02-hai-con-tro.md#p0080): trên mảng, giữ tối đa hai bản mỗi giá trị; cùng tư duy đoạn chạy.
- [203. Remove Linked List Elements](#p0203): xóa mọi nút có giá trị cho trước, luyện nút giả.

### Bài liên quan (cùng tag)

- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [86. Partition List](#p0086) (Linked List, Two Pointers)
- [141. Linked List Cycle](#p0141) (Linked List, Two Pointers)
- [142. Linked List Cycle II](#p0142) (Linked List, Two Pointers)
- [143. Reorder List](#p0143) (Linked List, Two Pointers)

---

## <a id="p0083"></a>83. Remove Duplicates from Sorted List

**Độ khó:** Dễ · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-list/) · [Lời giải 4 ngôn ngữ](../../easy/0083-remove-duplicates-from-sorted-list/) · **[▶ Xem hoạt hình](../../easy/0083-remove-duplicates-from-sorted-list/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết đã sắp xếp, giữ lại **đúng một nút** cho mỗi giá trị và bỏ các bản sao thừa, rồi trả về danh sách (vẫn đã sắp xếp).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deleteDuplicates(head: ListNode) → ListNode`

```text
head = [1, 1, 2]
→ [1, 2]

head = [1, 1, 2, 3, 3]
→ [1, 2, 3]

head = []
→ []
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Ở ví dụ thứ hai, số 1 và số 3 đều có hai nút, mỗi số bỏ bớt một nút và giữ lại một. Số 2 vốn chỉ có một nút nên danh sách còn `[1, 2, 3]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 300]`
- `-100 ≤ Node.val ≤ 100`
- Danh sách đảm bảo được sắp xếp tăng dần

### Cách nghĩ

- **Ngây thơ:** dùng một tập hợp ghi nhận các giá trị đã gặp, nút nào có giá trị đã có trong tập thì xóa. Đúng với cả danh sách chưa sắp xếp, nhưng tốn O(n) bộ nhớ.
- **Quan sát then chốt:** danh sách đã sắp xếp, nên các bản sao của một giá trị **nằm liền nhau**. Muốn biết một nút có phải bản sao không, chỉ cần so với **nút ngay trước nó**. Không cần nhớ gì thêm.
- Ta luôn giữ nút đầu tiên của mỗi nhóm giá trị, nên nút đầu danh sách không bao giờ bị xóa: không cần nút giả.
- Điểm dễ sai: sau khi gỡ một bản sao, **đừng tiến con trỏ**, vì nút kế tiếp mới cũng có thể là bản sao (ví dụ `1, 1, 1`).

### Kiến thức cần có trước

- Duyệt danh sách liên kết và gỡ một nút: `node.next = node.next.next`.
- Ý tưởng giữ phần tử đầu mỗi nhóm trên dãy đã sắp xếp (giống [26. Remove Duplicates from Sorted Array](02-hai-con-tro.md#p0026) trên mảng).

### Ý tưởng và sơ đồ

Một con trỏ `node` đứng ở nút đang được giữ. So `node` với `node.next`:

```mermaid
flowchart TD
    S["node = head"] --> Q{"node và node.next<br/>đều tồn tại?"}
    Q -- "Không" --> OUT(["Trả về head"])
    Q -- "Có" --> C{"node.next.val == node.val?"}
    C -- "Có: bản sao" --> DEL["node.next = node.next.next<br/>(đứng yên tại node)"]
    C -- "Không" --> MOVE["node = node.next"]
    DEL --> Q
    MOVE --> Q
```

Ví dụ `1 → 1 → 2 → 3 → 3`:

```mermaid
flowchart LR
    A["node = 1, kế là 1<br/>gỡ bản sao"] --> B["node = 1, kế là 2<br/>tiến"]
    B --> C["node = 2, kế là 3<br/>tiến"]
    C --> D["node = 3, kế là 3<br/>gỡ bản sao"]
    D --> E["node = 3, hết danh sách"]
    E --> R(["1 → 2 → 3"])
```

### Các bước giải

1. `node = head`.
2. Khi `node` và `node.next` đều tồn tại:
   - Nếu `node.next.val == node.val`, đặt `node.next = node.next.next`.
   - Ngược lại, `node = node.next`.
3. Trả về `head`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trên dãy đã sắp xếp, câu hỏi "đã gặp giá trị này chưa?" thu gọn thành "có bằng phần tử ngay trước không?", tiết kiệm bảng băm.
- Gỡ nút thì đứng yên, chỉ tiến khi giữ nút: một bất biến nhỏ nhưng là chỗ sai phổ biến nhất.
- Biết khi nào **không cần** nút giả: khi nút đầu chắc chắn được giữ.
- Trong ngôn ngữ không có bộ thu gom rác, nút bị gỡ cần được giải phóng; trong Python/JS/C# thì không phải lo.

### Bài nâng cao gợi ý

- [82. Remove Duplicates from Sorted List II](#p0082): xóa sạch mọi giá trị bị lặp, cần nút giả và con trỏ đứng trước nhóm.
- [26. Remove Duplicates from Sorted Array](02-hai-con-tro.md#p0026): cùng bài trên mảng, giải bằng hai con trỏ đọc/ghi.
- [203. Remove Linked List Elements](#p0203): gỡ nút theo điều kiện, nút đầu có thể bị xóa.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p0086"></a>86. Partition List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-list/) · [Lời giải 4 ngôn ngữ](../../medium/0086-partition-list/) · **[▶ Xem hoạt hình](../../medium/0086-partition-list/animation.html)**

### Bài toán hỏi gì

Cho danh sách liên kết và giá trị `x`, sắp xếp lại các nút sao cho mọi nút có giá trị nhỏ hơn `x` đứng trước mọi nút có giá trị lớn hơn hoặc bằng `x`. Trong mỗi nhóm, các nút phải giữ **nguyên thứ tự tương đối** như ban đầu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `partition(head: ListNode, x: int) → ListNode`

```text
head = [1, 4, 3, 2, 5, 2], x = 3
→ [1, 2, 2, 4, 3, 5]

head = [2, 1], x = 2
→ [1, 2]

head = [], x = 0
→ []
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Các nút nhỏ hơn 3 theo thứ tự ban đầu là 1, 2, 2; các nút lớn hơn hoặc bằng 3 là 4, 3, 5. Đặt nhóm nhỏ trước, nhóm lớn sau, được `[1, 2, 2, 4, 3, 5]`; số 4 vẫn đứng trước số 3 vì phải giữ thứ tự cũ.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 200]`
- `-100 ≤ Node.val ≤ 100`
- `-200 ≤ x ≤ 200`

### Cách nghĩ

- **Ngây thơ:** chép giá trị ra hai mảng (nhỏ hơn `x` và còn lại), rồi ghi đè lần lượt vào các nút. Đúng nhưng tốn O(n) bộ nhớ.
- **Cố di chuyển nút trong một danh sách:** đi qua danh sách, gặp nút nhỏ thì gỡ ra và chèn vào sau "nút nhỏ cuối cùng". Làm được nhưng phải quản lý nhiều con trỏ và ca đặc biệt, rất dễ sai.
- **Đổi góc nhìn:** đừng sửa danh sách cũ tại chỗ; hãy **chia bài** các nút vào hai danh sách mới khi đi một lượt: danh sách "trước" cho nút `< x`, danh sách "sau" cho nút `>= x`. Vì luôn nối vào **đuôi**, thứ tự bên trong mỗi nhóm được giữ nguyên (phân hoạch ổn định). Cuối cùng nối danh sách "sau" vào cuối danh sách "trước".
- Ta không tạo nút mới, chỉ nối lại nút cũ, nên bộ nhớ vẫn O(1). Mỗi danh sách có nút giả riêng để không phải xử lý ca nhóm rỗng.

### Kiến thức cần có trước

- Nút giả và xây danh sách bằng con trỏ `tail`.
- Khái niệm phân hoạch (partition) như trong quicksort, và tính ổn định của thuật toán sắp xếp.

### Ý tưởng và sơ đồ

Ví dụ `1 → 4 → 3 → 2 → 5 → 2`, `x = 3`: mỗi nút được đưa vào một trong hai "làn".

```mermaid
flowchart LR
    IN["1, 4, 3, 2, 5, 2"] --> Q{"val < 3?"}
    Q -- "Có" --> BF["before: dummy → 1 → 2 → 2"]
    Q -- "Không" --> AF["after: dummy → 4 → 3 → 5"]
    BF --> J["beforeTail.next = after.next"]
    AF --> J
    J --> R(["1 → 2 → 2 → 4 → 3 → 5"])
```

**Cái bẫy chu trình:** nút cuối của danh sách "sau" (ở đây là 5) vẫn còn trỏ tới nút đứng sau nó trong danh sách gốc (nút 2 cuối cùng), mà nút đó giờ nằm ở danh sách "trước". Nếu không cắt, kết quả sẽ có vòng lặp:

```mermaid
flowchart LR
    B2["2 (cuối before)"] --> A4["4"] --> A3["3"] --> A5["5 (cuối after)"]
    A5 -. "next cũ còn trỏ về 2: tạo chu trình" .-> B2
    A5 -- "sửa: afterTail.next = null" --> NUL["null"]
```

### Các bước giải

1. Tạo hai nút giả `before`, `after` cùng hai con trỏ đuôi `beforeTail`, `afterTail`.
2. Duyệt từng nút: nếu `val < x` nối vào `beforeTail`, ngược lại nối vào `afterTail`; tiến đuôi tương ứng.
3. `afterTail.next = null` (cắt liên kết cũ).
4. `beforeTail.next = after.next`.
5. Trả về `before.next`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ nối lại nút.

### Sau bài này bạn nên biết

- Mẫu **"chia vào nhiều danh sách rồi ghép"**: thay vì di chuyển nút trong danh sách cũ, xây danh sách mới bằng cách nối vào đuôi. Thứ tự được giữ tự nhiên.
- Khi tái sử dụng nút, luôn tự hỏi: **nút cuối còn trỏ đi đâu?** Quên cắt là nguồn gốc của chu trình và vòng lặp vô hạn.
- Phân hoạch trên danh sách liên kết ổn định dễ dàng, còn trên mảng thì phân hoạch tại chỗ thường không ổn định.

### Bài nâng cao gợi ý

- [328. Odd Even Linked List](#p0328): chia nút theo vị trí chẵn/lẻ rồi ghép, cùng mẫu.
- [75. Sort Colors](02-hai-con-tro.md#p0075): phân hoạch ba nhóm trên mảng (cờ Hà Lan), tại chỗ.
- [725. Split Linked List in Parts](#p0725): cắt danh sách thành nhiều phần, lại phải cắt đúng `next` ở cuối mỗi phần.
- [148. Sort List](#p0148): sắp xếp toàn bộ danh sách; phân hoạch hoặc trộn đều dùng được.

### Bài liên quan (cùng tag)

- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)
- [141. Linked List Cycle](#p0141) (Linked List, Two Pointers)
- [142. Linked List Cycle II](#p0142) (Linked List, Two Pointers)
- [143. Reorder List](#p0143) (Linked List, Two Pointers)

---

## <a id="p0092"></a>92. Reverse Linked List II

**Độ khó:** Trung bình · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-linked-list-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0092-reverse-linked-list-ii/) · **[▶ Xem hoạt hình](../../medium/0092-reverse-linked-list-ii/animation.html)**

### Bài toán hỏi gì

Cho danh sách liên kết đơn và hai vị trí (đánh số từ 1) `left <= right`, chỉ đảo ngược đoạn nút từ vị trí `left` tới `right`, phần còn lại giữ nguyên, rồi trả về đầu danh sách. Nên làm trong một lượt duyệt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseBetween(head: ListNode, left: int, right: int) → ListNode`

```text
head = [1, 2, 3, 4, 5], left = 2, right = 4
→ [1, 4, 3, 2, 5]

head = [5], left = 1, right = 1
→ [5]

head = [3, 5], left = 1, right = 2
→ [5, 3]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Các nút ở vị trí 2 đến 4 là 2, 3, 4, đảo lại thành 4, 3, 2. Nút 1 ở đầu và nút 5 ở cuối đứng yên, nên được `[1, 4, 3, 2, 5]`.

### Giới hạn

- Số nút của danh sách là `n`
- `1 ≤ n ≤ 500`
- `-500 ≤ Node.val ≤ 500`
- `1 ≤ left ≤ right ≤ n`

### Cách nghĩ

- **Ngây thơ:** chép giá trị của đoạn ra mảng, đảo mảng, ghi lại. O(n) bộ nhớ và chỉ đổi giá trị chứ không đổi nút.
- **Cách "cắt, đảo, nối":** cắt đoạn ra, đảo nó như [206. Reverse Linked List](#p0206), rồi nối hai đầu vào. Làm được, nhưng phải nhớ bốn con trỏ biên (nút trước đoạn, đầu đoạn, cuối đoạn, nút sau đoạn) và nối lại cẩn thận.
- **Cách "chèn lên đầu" gọn hơn:** đứng ở `before` (nút ngay trước đoạn) và nhìn `first` (nút đầu đoạn). Lặp lại `right - left` lần: nhấc nút **ngay sau `first`** ra và chèn vào ngay sau `before`, tức là lên đầu đoạn. Mỗi lần như vậy `first` trượt về sau một bậc, và đoạn phía trước nó đã được đảo. Đoạn luôn được nối liền với phần còn lại, nên không có bước "nối lại" nào ở cuối.
- `left = 1` nghĩa là `before` không tồn tại; nút giả giải quyết ca này.

### Kiến thức cần có trước

- Đảo danh sách liên kết và thao tác chèn/gỡ nút.
- Nút giả.
- [24. Swap Nodes in Pairs](#p0024): xử lý một nhóm nút với con trỏ đứng trước nhóm.

### Ý tưởng và sơ đồ

Ví dụ `1 → 2 → 3 → 4 → 5`, `left = 2`, `right = 4`. `before = 1`, `first = 2` (luôn là nút 2 suốt quá trình):

```mermaid
flowchart TD
    S["1 → [2 → 3 → 4] → 5<br/>before = 1, first = 2"] --> M1["Lần 1: nhấc 3 (sau first), chèn sau before<br/>1 → [3 → 2 → 4] → 5"]
    M1 --> M2["Lần 2: nhấc 4 (sau first), chèn sau before<br/>1 → [4 → 3 → 2] → 5"]
    M2 --> R(["Đủ right - left = 2 lần: xong"])
```

Mỗi lần "nhấc và chèn" là bốn phép gán theo đúng thứ tự:

```mermaid
flowchart LR
    A["moved = first.next"] --> B["first.next = moved.next<br/>(gỡ moved ra)"]
    B --> C["moved.next = before.next<br/>(moved trỏ tới đầu đoạn hiện tại)"]
    C --> D["before.next = moved<br/>(moved thành đầu đoạn)"]
```

Bất biến: sau mỗi lần, đoạn từ `before.next` tới `first` là phần đã đảo, và `first.next` luôn là nút kế tiếp chưa xử lý (hoặc phần sau đoạn).

### Các bước giải

1. Tạo `dummy → head`; tiến `before` từ `dummy` đi `left - 1` bước.
2. `first = before.next`.
3. Lặp `right - left` lần:
   - `moved = first.next`
   - `first.next = moved.next`
   - `moved.next = before.next`
   - `before.next = moved`
4. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(right): đi tới đầu đoạn rồi qua đoạn một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Có hai cách đảo một đoạn: **cắt-đảo-nối** và **chèn lên đầu** (head insertion). Cách thứ hai luôn giữ danh sách liền mạch nên ít lỗi biên hơn.
- Nút giả lại cứu ca `left = 1`.
- Vị trí đánh số từ 1 dễ gây lệch một bước: `before` đi `left - 1` bước tính từ nút giả.
- Thao tác này là viên gạch cho [25. Reverse Nodes in k-Group](#p0025) (đảo theo nhóm) và các bài đảo một phần danh sách.

### Bài nâng cao gợi ý

- [206. Reverse Linked List](#p0206): đảo toàn bộ, nền tảng của mọi bài đảo.
- [25. Reverse Nodes in k-Group](#p0025): đảo lặp lại theo từng nhóm k nút.
- [234. Palindrome Linked List](#p0234): đảo nửa sau để so sánh với nửa đầu trong O(1) bộ nhớ.
- [143. Reorder List](#p0143): tìm giữa, đảo nửa sau, đan hai nửa.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p0138"></a>138. Copy List with Random Pointer

**Độ khó:** Trung bình · **Tag:** Hash Table, Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/copy-list-with-random-pointer/) · [Lời giải 4 ngôn ngữ](../../medium/0138-copy-list-with-random-pointer/) · **[▶ Xem hoạt hình](../../medium/0138-copy-list-with-random-pointer/animation.html)**

### Bài toán hỏi gì

Mỗi nút của danh sách liên kết có thêm con trỏ `random` trỏ tới một nút bất kỳ trong danh sách hoặc `null`. Hãy tạo **bản sao sâu**: các nút mới có cùng giá trị, `next` và `random` của bản sao trỏ vào các nút **của bản sao**, không bao giờ trỏ ngược về danh sách gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `copyRandomList(head: RandomListNode) → RandomListNode`

```text
head = [[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]
→ [[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]

head = [[1, 1], [2, 1]]
→ [[1, 1], [2, 1]]

head = [[3, null], [3, 0], [3, null]]
→ [[3, null], [3, 0], [3, null]]
```

- Mỗi nút được viết là `[val, chỉ số nút mà random trỏ tới]`.

### Giải thích ví dụ

Cặp `[13, 0]` nghĩa là nút 13 có `random` trỏ tới nút ở chỉ số 0, tức nút 7; cặp `[11, 4]` trỏ tới nút 1 ở cuối. Trong bản sao, nút 13 mới phải trỏ tới nút 7 mới chứ không phải nút 7 cũ, nên viết ra thì giống hệt đầu vào.

### Giới hạn

- `0 ≤ n ≤ 1000`
- `-10⁴ ≤ Node.val ≤ 10⁴`
- `Node.random` là `null` hoặc trỏ tới một nút nào đó trong danh sách liên kết

### Cách nghĩ

- **Khó khăn thật sự** nằm ở `random`: khi sao nút `X`, nút mà `X.random` trỏ tới có thể ở phía sau và **chưa được sao**. Ta không biết trỏ bản sao vào đâu.
- **Cách 1, bảng băm:** lượt đầu tạo mọi bản sao và lưu `gốc → bản sao`; lượt hai gán `copy(X).next = copy(X.next)`, `copy(X).random = copy(X.random)`. Đơn giản, O(n) thời gian, nhưng O(n) bộ nhớ cho bảng. Đây là cùng mẫu với [133. Clone Graph](14-do-thi-bfs-dfs.md#p0133).
- **Câu hỏi để tiến xa hơn:** có thể "giấu" ánh xạ gốc → bản sao ở đâu đó không tốn bộ nhớ thêm? Có: **ngay trong danh sách**. Chèn bản sao `X'` liền sau `X`: `A → A' → B → B' → ...`. Khi đó bản sao của bất kỳ nút `Y` nào chính là `Y.next`.
- Vậy `X'.random = X.random.next`. Mọi bản sao đã tồn tại sẵn nên không còn vấn đề "chưa được sao".
- Cuối cùng **tách** hai danh sách xen kẽ ra, đồng thời trả danh sách gốc về nguyên trạng (đề không cho phép làm hỏng đầu vào).

### Kiến thức cần có trước

- Chèn và gỡ nút trong danh sách liên kết ([21. Merge Two Sorted Lists](#p0021), [24. Swap Nodes in Pairs](#p0024)).
- Bảng băm với khóa là đối tượng (cách 1).
- Ý tưởng "deep copy" và vì sao cần ánh xạ gốc → bản sao ([133. Clone Graph](14-do-thi-bfs-dfs.md#p0133)).

### Ý tưởng và sơ đồ

Danh sách `7 → 13 → 11`, với `13.random = 7`. Sau bước đan xen:

```mermaid
flowchart LR
    A["7"] --> A2["7'"] --> B["13"] --> B2["13'"] --> C["11"] --> C2["11'"]
    B -. "random" .-> A
    B2 -. "random = 13.random.next = 7'" .-> A2
```

Ba lượt của thuật toán:

```mermaid
flowchart TD
    S["Danh sách gốc"] --> W["Lượt 1: đan xen<br/>chèn X' ngay sau mỗi X"]
    W --> R["Lượt 2: với mỗi X gốc<br/>nếu X.random khác null<br/>X'.random = X.random.next"]
    R --> U["Lượt 3: tách<br/>X.next = X'.next<br/>X'.next = X'.next.next"]
    U --> O(["Trả về bản sao đầu tiên<br/>danh sách gốc nguyên vẹn"])
```

Thứ tự lượt 2 và 3 không đảo được: nếu tách trước, mối liên hệ `Y → Y'` biến mất và không còn cách tìm bản sao của `X.random`.

### Các bước giải

1. Nếu danh sách rỗng, trả về rỗng.
2. Đan xen: với mỗi nút gốc `X`, tạo `X'` cùng giá trị, chèn giữa `X` và `X.next`; đi tiếp hai bước.
3. Gán `random`: với mỗi nút gốc `X`, nếu `X.random` khác rỗng thì `X.next.random = X.random.next`.
4. Tách: với mỗi nút gốc `X`, `copy = X.next`; `X.next = copy.next`; `copy.next = copy.next ? copy.next.next : null`.
5. Trả về bản sao của đầu danh sách (đã lưu trước khi tách).

### Độ phức tạp

- **Thời gian:** O(n), ba lượt tuyến tính.
- **Bộ nhớ:** O(1) thêm, ngoài chính danh sách bản sao.

### Sau bài này bạn nên biết

- Mẫu tổng quát cho deep copy: **ánh xạ gốc → bản sao**. Bảng băm là cách dễ nhất; nhét bản sao xen vào cấu trúc gốc là mẹo tiết kiệm bộ nhớ khi cấu trúc cho phép.
- Khi một bước cần "thứ chưa tồn tại", hãy tách thành nhiều lượt: **tạo hết trước, nối sau**.
- Luôn trả đầu vào về nguyên trạng nếu bạn tạm sửa nó.
- Bẫy hay gặp: trả về nút gốc hoặc để `random` của bản sao trỏ vào nút gốc. Bộ kiểm thử trong repo bắt cả hai.

### Bài nâng cao gợi ý

- [133. Clone Graph](14-do-thi-bfs-dfs.md#p0133): deep copy cho đồ thị, cùng tư duy bảng gốc → bản sao.
- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146): kết hợp bảng băm và danh sách liên kết đôi, luyện thao tác con trỏ.
- [430. Flatten a Multilevel Doubly Linked List](#p0430): thêm một loại con trỏ phụ (`child`) và phải nối lại cẩn thận.

### Bài liên quan (cùng tag)

- [141. Linked List Cycle](#p0141) (Hash Table, Linked List)
- [142. Linked List Cycle II](#p0142) (Hash Table, Linked List)
- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146) (Hash Table, Linked List)
- [160. Intersection of Two Linked Lists](#p0160) (Hash Table, Linked List)
- [355. Design Twitter](15-thiet-ke-cau-truc-du-lieu.md#p0355) (Hash Table, Linked List)
- [432. All O`one Data Structure](15-thiet-ke-cau-truc-du-lieu.md#p0432) (Hash Table, Linked List)

---

## <a id="p0141"></a>141. Linked List Cycle

**Độ khó:** Dễ · **Tag:** Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/linked-list-cycle/) · [Lời giải 4 ngôn ngữ](../../easy/0141-linked-list-cycle/) · **[▶ Xem hoạt hình](../../easy/0141-linked-list-cycle/animation.html)**

### Bài toán hỏi gì

Cho đầu một danh sách liên kết, hãy cho biết nếu cứ đi theo `next` thì có lúc nào quay lại một nút đã đi qua không, tức là danh sách có **chu trình** hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `hasCycle(head: ListNode) → bool`

```text
head = [3, 2, 0, -4], pos = 1
→ true

head = [1, 2], pos = 0
→ true

head = [1], pos = -1
→ false
```

- `pos` là chỉ số của nút mà nút cuối nối tới (`-1` là không có vòng). Nó chỉ dùng để mô tả danh sách, hàm không nhận được giá trị này.

### Giải thích ví dụ

`pos = 1` nghĩa là nút cuối `-4` nối ngược về nút 2 ở chỉ số 1. Đi theo `next` sẽ gặp `3, 2, 0, -4, 2, 0, -4, …` lặp mãi, nên có chu trình. Ở ví dụ thứ ba, nút duy nhất trỏ tới `null` nên đi một bước là hết.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 10⁴]`
- `-10⁵ ≤ Node.val ≤ 10⁵`
- `pos` là `-1` hoặc một chỉ số hợp lệ trong danh sách liên kết

### Cách nghĩ

- **Ngây thơ 1:** đi mãi và đếm bước, quá một ngưỡng thì kết luận có vòng. Dựa vào giới hạn đề, mong manh và không phải thuật toán thật sự.
- **Ngây thơ 2:** lưu mọi nút đã thăm vào tập băm; gặp lại nút cũ là có vòng, tới `null` là không. Đúng, O(n) thời gian nhưng O(n) bộ nhớ.
- **Câu hỏi then chốt:** có cách nào phát hiện "đang đi vòng tròn" mà không cần nhớ gì? Hãy nghĩ tới hai người chạy trên đường đua: nếu đường là đường thẳng, người nhanh về đích trước; nếu là đường vòng, người nhanh sẽ **bắt kịp** người chậm từ phía sau.
- Đó là thuật toán **rùa và thỏ** của Floyd: `slow` đi 1 bước, `fast` đi 2 bước.
  - Không có vòng: `fast` chạm `null` trước.
  - Có vòng: khi cả hai đã vào vòng, mỗi lượt khoảng cách (đo dọc vòng) từ `fast` đến `slow` giảm **đúng 1**. Khoảng cách giảm từng đơn vị nên không thể "nhảy qua" nhau, chắc chắn có lúc bằng 0, tức hai con trỏ trùng nút.
- So sánh **danh tính nút** (`slow is fast`), không so giá trị: hai nút khác nhau có thể cùng giá trị.

### Kiến thức cần có trước

- Duyệt danh sách liên kết, kiểm tra `null` trước khi đi tiếp.
- Kỹ thuật hai con trỏ cùng chiều, khác tốc độ (giống [19. Remove Nth Node From End of List](#p0019), nơi hai con trỏ cách nhau một khoảng cố định).
- Phân biệt so sánh tham chiếu với so sánh giá trị.

### Ý tưởng và sơ đồ

Danh sách `3 → 2 → 0 → -4`, đuôi nối về nút `2` (chỉ số 1):

```mermaid
flowchart LR
    N3["3"] --> N2["2"] --> N0["0"] --> N4["-4"]
    N4 -- "đuôi nối lại" --> N2
```

Vị trí hai con trỏ qua từng lượt:

```mermaid
flowchart TD
    S["Bắt đầu: slow = 3, fast = 3"] --> A["Lượt 1: slow = 2, fast = 0"]
    A --> B["Lượt 2: slow = 0, fast = 2"]
    B --> C["Lượt 3: slow = -4, fast = -4"]
    C --> R(["Trùng nút: có chu trình"])
```

### Các bước giải

1. `slow = fast = head`.
2. Khi `fast` và `fast.next` đều khác rỗng: `slow = slow.next`, `fast = fast.next.next`; nếu `slow` và `fast` là cùng một nút thì trả về đúng.
3. Thoát vòng lặp nghĩa là `fast` đã tới cuối: trả về sai.

### Độ phức tạp

- **Thời gian:** O(n). Không có vòng: `fast` đi hết danh sách. Có vòng: sau khi `slow` vào vòng, `fast` đuổi kịp trong chưa tới một vòng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Con trỏ nhanh-chậm** là công cụ chuẩn để phát hiện chu trình trong bất kỳ "hàm đi tiếp" nào, không riêng danh sách liên kết.
- Điều kiện vòng lặp phải kiểm tra cả `fast` và `fast.next` để không truy cập vào `null`.
- Kiểm tra trùng **sau khi** di chuyển, vì lúc đầu hai con trỏ vốn đã trùng nhau.
- Danh sách rỗng hoặc một nút không vòng phải trả về sai; một nút tự trỏ vào mình là có vòng.

### Bài nâng cao gợi ý

- [142. Linked List Cycle II](#p0142): không chỉ phát hiện mà còn tìm **điểm vào** của chu trình, dùng thêm một lập luận về khoảng cách.
- [202. Happy Number](05-toan-va-bit.md#p0202): dãy số sinh bởi một hàm; dùng rùa và thỏ để phát hiện lặp mà không cần tập băm.
- [876. Middle of the Linked List](02-hai-con-tro.md#p0876): cùng cặp con trỏ nhanh-chậm, dùng để tìm điểm giữa.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): coi mảng như danh sách liên kết ngầm và áp dụng Floyd.

### Bài liên quan (cùng tag)

- [142. Linked List Cycle II](#p0142) (Floyd's Cycle Finding Algorithm, Hash Table, Linked List, Two Pointers)
- [160. Intersection of Two Linked Lists](#p0160) (Hash Table, Linked List, Two Pointers)
- [202. Happy Number](05-toan-va-bit.md#p0202) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [457. Circular Array Loop](02-hai-con-tro.md#p0457) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)

---

## <a id="p0142"></a>142. Linked List Cycle II

**Độ khó:** Trung bình · **Tag:** Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/linked-list-cycle-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0142-linked-list-cycle-ii/) · **[▶ Xem hoạt hình](../../medium/0142-linked-list-cycle-ii/animation.html)**

### Bài toán hỏi gì

Nếu danh sách liên kết có chu trình, hãy trả về **nút đầu tiên của chu trình** (nút đầu tiên bị gặp lại khi đi từ đầu danh sách); nếu không có chu trình thì trả về `null`. Không được sửa danh sách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `detectCycle(head: ListNode) → ListNode`

```text
head = [3, 2, 0, -4], pos = 1
→ 1

head = [1, 2], pos = 0
→ 0

head = [1], pos = -1
→ -1
```

- `pos` là chỉ số của nút mà nút cuối nối tới (`-1` là không có vòng). Nó chỉ dùng để mô tả danh sách, hàm không nhận được giá trị này.
- Kết quả được ghi bằng chỉ số của nút trả về (`-1` nếu hàm trả về `null`).

### Giải thích ví dụ

Nút cuối `-4` nối về nút ở chỉ số 1 (giá trị 2), nên chu trình là `2 → 0 → -4 → 2`. Đi từ đầu danh sách, nút 3 nằm ngoài vòng còn nút 2 là nút đầu tiên bị gặp lại, vì vậy kết quả là nút ở chỉ số 1.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 10⁴]`
- `-10⁵ ≤ Node.val ≤ 10⁵`
- `pos` là `-1` hoặc một chỉ số hợp lệ trong danh sách liên kết

### Cách nghĩ

- **Ngây thơ:** đi từ đầu, lưu mọi nút vào tập băm; nút đầu tiên gặp lại chính là điểm vào vòng. Đúng ngay, nhưng O(n) bộ nhớ.
- **Bước 1 quen thuộc:** dùng rùa và thỏ như [141. Linked List Cycle](#p0141) để biết có vòng không và có được một **điểm gặp** bên trong vòng. Nhưng điểm gặp thường không phải điểm vào.
- **Câu hỏi then chốt:** điểm gặp nằm cách điểm vào bao xa? Đặt:
  - `a` = số bước từ đầu danh sách tới điểm vào,
  - `L` = độ dài vòng,
  - `b` = số bước từ điểm vào tới điểm gặp (đi theo chiều vòng).
- Lúc gặp, `slow` đã đi `a + b` bước, `fast` đi gấp đôi `2(a + b)`. Phần `fast` đi thêm là một số **vòng trọn**: `2(a + b) - (a + b) = kL`, suy ra `a + b = kL`, tức là **`a = kL - b`**.
- Ý nghĩa: từ điểm gặp, đi thêm `a` bước sẽ hoàn tất vòng đang dở (`L - b` bước) rồi đi thêm vài vòng trọn, tức là đứng đúng **ở điểm vào**. Mà từ đầu danh sách đi `a` bước cũng tới điểm vào.
- Vậy đặt một con trỏ ở đầu, một ở điểm gặp, cho **cả hai đi 1 bước mỗi lượt**: chúng gặp nhau đúng tại điểm vào. Không cần biết `a`, `b`, `L` cụ thể.

### Kiến thức cần có trước

- Thuật toán rùa và thỏ phát hiện chu trình ([141. Linked List Cycle](#p0141)).
- Biến đổi đại số đơn giản với số dư theo độ dài vòng.
- Hai con trỏ cùng tốc độ xuất phát từ hai chỗ khác nhau.

### Ý tưởng và sơ đồ

Ký hiệu các đoạn trên danh sách có vòng:

```mermaid
flowchart LR
    H["Đầu danh sách"] -- "a bước" --> E["Điểm vào vòng"]
    E -- "b bước" --> M["Điểm gặp"]
    M -- "L - b bước" --> E
```

Với `3 → 2 → 0 → -4` và đuôi nối về `2`: `a = 1`, `L = 3`. Rùa và thỏ gặp ở `-4` (`b = 2`). Giai đoạn 2:

```mermaid
flowchart TD
    S["finder = 3 (đầu)<br/>slow = -4 (điểm gặp)"] --> A["Đi 1 bước:<br/>finder = 2, slow = 2"]
    A --> R(["Trùng nhau tại 2: điểm vào vòng, chỉ số 1"])
```

### Các bước giải

1. `slow = fast = head`. Khi `fast` và `fast.next` khác rỗng: `slow` đi 1, `fast` đi 2; nếu trùng nút thì sang bước 2.
2. Nếu thoát vòng lặp mà chưa trùng: trả về `null`.
3. `finder = head`. Khi `finder` khác `slow`: cả hai đi 1 bước.
4. Trả về `finder`.

### Độ phức tạp

- **Thời gian:** O(n): giai đoạn 1 như [141. Linked List Cycle](#p0141), giai đoạn 2 đi `a` bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Một bài "tìm vị trí" đôi khi giải được bằng **lập luận về độ dài quãng đường** thay vì lưu trữ. Viết ra phương trình quãng đường là bước quyết định.
- Đẳng thức `a ≡ -b (mod L)` là điều cần nhớ; mọi biến thể (tìm số trùng, phát hiện lặp trong dãy) đều dựa vào nó.
- Trả về **nút**, không phải giá trị: nhiều nút có thể cùng giá trị. Bộ kiểm thử trong repo so theo chỉ số của nút trả về nên bắt được lỗi này.
- Không sửa danh sách (ví dụ đánh dấu nút đã thăm bằng cách đổi giá trị) dù cách đó cũng "chạy được".

### Bài nâng cao gợi ý

- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): mảng giá trị `1..n` là một danh sách liên kết ngầm; số trùng chính là điểm vào vòng.
- [160. Intersection of Two Linked Lists](#p0160): hai danh sách giao nhau; cũng dùng mẹo cân bằng quãng đường của hai con trỏ.
- [202. Happy Number](05-toan-va-bit.md#p0202): phát hiện vòng lặp trong dãy số bằng rùa và thỏ.

### Bài liên quan (cùng tag)

- [141. Linked List Cycle](#p0141) (Floyd's Cycle Finding Algorithm, Hash Table, Linked List, Two Pointers)
- [160. Intersection of Two Linked Lists](#p0160) (Hash Table, Linked List, Two Pointers)
- [202. Happy Number](05-toan-va-bit.md#p0202) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [457. Circular Array Loop](02-hai-con-tro.md#p0457) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)

---

## <a id="p0143"></a>143. Reorder List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers, Stack, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/reorder-list/) · [Lời giải 4 ngôn ngữ](../../medium/0143-reorder-list/) · **[▶ Xem hoạt hình](../../medium/0143-reorder-list/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết đơn `L0 → L1 → … → Ln`. Hãy sắp xếp lại **tại chỗ** (chỉ đổi con trỏ, không đổi giá trị) để các nút xen kẽ từ đầu và từ cuối: `L0 → Ln → L1 → Ln-1 → L2 → …`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reorderList(head: ListNode)`

```text
head = [1, 2, 3, 4]
→ head = [1, 4, 2, 3]

head = [1, 2, 3, 4, 5]
→ head = [1, 5, 2, 4, 3]

head = [1]
→ head = [1]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.
- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Ở ví dụ thứ hai, lấy xen kẽ từ hai đầu: 1 ở đầu, 5 ở cuối, rồi 2, rồi 4, còn lại 3 ở giữa đứng sau cùng. Kết quả là `[1, 5, 2, 4, 3]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 5·10⁴]`
- `1 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút ở nửa đầu, đi tới cuối danh sách để lấy nút cuối rồi chèn vào. Mỗi lần tìm nút cuối mất O(n): tổng O(n²).
- **Dùng thêm bộ nhớ:** đẩy mọi nút vào một mảng (hoặc ngăn xếp), rồi dùng hai chỉ số từ hai đầu để nối lại. O(n) thời gian, O(n) bộ nhớ. Ổn, nhưng có thể làm tốt hơn.
- **Quan sát:** kết quả là sự **đan xen** của hai dãy: nửa đầu theo thứ tự xuôi `L0, L1, L2, …` và nửa sau theo thứ tự **ngược** `Ln, Ln-1, …`. Danh sách đơn không đi lùi được, nhưng nếu ta **đảo ngược nửa sau** thì nó trở thành một danh sách đi xuôi bình thường.
- Vậy bài toán tách thành ba thao tác kinh điển trên danh sách liên kết, mỗi cái O(n), O(1) bộ nhớ:
  1. Tìm điểm giữa bằng **con trỏ nhanh/chậm**.
  2. **Đảo ngược** nửa sau.
  3. **Trộn xen kẽ** hai nửa.
- Chi tiết điểm giữa: cho `fast` dừng khi không còn hai bước, khi đó `slow` là nút cuối của nửa đầu, và nửa đầu nhận nút thừa khi `n` lẻ. Điều này khớp với kết quả mong muốn: nút ở giữa luôn đứng cuối.

### Kiến thức cần có trước

- Duyệt và đổi con trỏ trong danh sách liên kết đơn ([2. Add Two Numbers](#p0002), [21. Merge Two Sorted Lists](#p0021)).
- Hai con trỏ nhanh/chậm để tìm điểm giữa.
- Đảo ngược danh sách liên kết bằng ba con trỏ `prev`, `cur`, `next` (xem [92. Reverse Linked List II](#p0092), [206. Reverse Linked List](#p0206)).

### Ý tưởng và sơ đồ

Với `1 → 2 → 3 → 4 → 5`:

```mermaid
flowchart TD
    A["Ban đầu: 1 → 2 → 3 → 4 → 5"] --> B["Bước 1: slow dừng ở 3<br/>nửa đầu: 1 → 2 → 3<br/>nửa sau: 4 → 5"]
    B --> C["Bước 2: đảo nửa sau<br/>5 → 4"]
    C --> D["Bước 3: đan xen<br/>1 → 5 → 2 → 4 → 3"]
```

Bước trộn: mỗi vòng cắm một nút của nửa sau (đã đảo) vào sau một nút của nửa đầu.

```mermaid
flowchart LR
    subgraph H1["Nửa đầu"]
        N1["1"] -.-> N2["2"] -.-> N3["3"]
    end
    subgraph H2["Nửa sau đã đảo"]
        M5["5"] -.-> M4["4"]
    end
    N1 == "1.next = 5" ==> M5
    M5 == "5.next = 2" ==> N2
    N2 == "2.next = 4" ==> M4
    M4 == "4.next = 3" ==> N3
```

Nét đậm là con trỏ mới; vòng lặp dừng khi nửa sau hết nút. Nút 3 vẫn trỏ tới rỗng vì ta đã cắt `slow.next = null` ở bước 1.

### Các bước giải

1. Nếu danh sách có ít hơn hai nút, không làm gì.
2. `slow = fast = head`; trong khi `fast.next` và `fast.next.next` tồn tại: `slow` đi 1 bước, `fast` đi 2 bước.
3. Lấy `second = slow.next`, đặt `slow.next = null`, đảo ngược `second`.
4. `first = head`; trong khi `second` khác rỗng: lưu `first.next` và `second.next`, nối `first → second → first.next cũ`, rồi tiến cả hai con trỏ.

### Độ phức tạp

- **Thời gian:** O(n), ba lượt tuyến tính.
- **Bộ nhớ:** O(1) bộ nhớ phụ.

### Sau bài này bạn nên biết

- Nhiều bài danh sách liên kết "khó" thực chất là **ghép các thao tác cơ bản**: tìm giữa, đảo ngược, trộn. Hãy luyện ba thao tác này đến mức viết không cần nghĩ.
- Muốn đọc ngược một danh sách đơn mà không tốn bộ nhớ: **đảo ngược nó** (và đảo lại nếu cần giữ nguyên).
- Luôn **cắt đứt** hai nửa (`slow.next = null`) để tránh tạo vòng.
- Khi nối con trỏ, lưu `next` trước khi ghi đè; vẽ hình với 4 và 5 nút để kiểm tra cả trường hợp chẵn và lẻ.

### Bài nâng cao gợi ý

- [234. Palindrome Linked List](#p0234): cùng bộ "tìm giữa + đảo nửa sau", rồi so sánh hai nửa.
- [876. Middle of the Linked List](02-hai-con-tro.md#p0876): luyện riêng kỹ thuật nhanh/chậm và cách chọn nút giữa khi số nút chẵn.
- [25. Reverse Nodes in k-Group](#p0025): đảo ngược theo từng nhóm k nút, thao tác con trỏ phức tạp hơn.
- [148. Sort List](#p0148): lại "tìm giữa, xử lý hai nửa, trộn", lần này là sắp xếp trộn.

### Bài liên quan (cùng tag)

- [234. Palindrome Linked List](#p0234) (Linked List, Recursion, Stack, Two Pointers)
- [2130. Maximum Twin Sum of a Linked List](#p2130) (Linked List, Stack, Two Pointers)
- [2487. Remove Nodes From Linked List](#p2487) (Linked List, Recursion, Stack)
- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)

---

## <a id="p0147"></a>147. Insertion Sort List

**Độ khó:** Trung bình · **Tag:** Linked List, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/insertion-sort-list/) · [Lời giải 4 ngôn ngữ](../../medium/0147-insertion-sort-list/) · **[▶ Xem hoạt hình](../../medium/0147-insertion-sort-list/animation.html)**

### Bài toán hỏi gì

Sắp xếp một danh sách liên kết đơn theo thứ tự tăng dần bằng **sắp xếp chèn** (insertion sort), trả về đầu danh sách mới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `insertionSortList(head: ListNode) → ListNode`

```text
head = [4, 2, 1, 3]
→ [1, 2, 3, 4]

head = [-1, 5, 3, 4, 0]
→ [-1, 0, 3, 4, 5]

head = [1]
→ [1]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Lần lượt chèn từng nút vào phần đã sắp: bắt đầu có `[4]`, chèn 2 được `[2, 4]`, chèn 1 được `[1, 2, 4]`, chèn 3 vào giữa 2 và 4 được `[1, 2, 3, 4]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 5000]`
- `-5000 ≤ Node.val ≤ 5000`

### Cách nghĩ

- **Nhắc lại sắp xếp chèn trên mảng:** giữ một tiền tố đã sắp xếp; lấy phần tử kế tiếp, dịch các phần tử lớn hơn sang phải để chừa chỗ, rồi đặt nó vào. Chi phí lớn nằm ở việc **dịch chuyển**.
- **Trên danh sách liên kết thì sao?** Chèn lại rất rẻ: chỉ đổi hai con trỏ, không dịch gì cả. Nhưng **tìm chỗ** thì khó hơn: không đi lùi được, nên phải quét từ đầu tiền tố đã sắp xếp tới khi gặp vị trí phù hợp.
- **Hai chi tiết làm lời giải gọn và nhanh:**
  - **Nút giả** đứng trước đầu danh sách: chèn vào trước nút đầu tiên không còn là trường hợp đặc biệt.
  - Con trỏ `last` giữ **nút cuối của phần đã sắp xếp**. Nếu nút kế tiếp không nhỏ hơn `last`, nó đã đúng chỗ, chỉ cần dời `last`. Nhờ vậy danh sách đã sắp sẵn chỉ tốn O(n).
- Khi phải chèn: gỡ nút `cur` ra khỏi sau `last`, quét `prev` từ nút giả **khi `prev.next.val <= cur.val`**, rồi chèn `cur` sau `prev`. Dùng `<=` để nút mới đứng sau các giá trị bằng nó, giữ tính **ổn định**.
- Vòng quét này chắc chắn dừng trước khi tới `null`, vì `last.val > cur.val` nên ít nhất `last` thỏa điều kiện dừng.

### Kiến thức cần có trước

- Thuật toán sắp xếp chèn trên mảng.
- Gỡ và chèn một nút trong danh sách liên kết; kỹ thuật nút giả ([21. Merge Two Sorted Lists](#p0021), [86. Partition List](#p0086)).
- Khái niệm sắp xếp ổn định.

### Ý tưởng và sơ đồ

Danh sách `4 → 2 → 1 → 3`. Phần trước dấu `|` là tiền tố đã sắp xếp:

```mermaid
flowchart TD
    S["4 | 2 1 3"] --> A["cur = 2 nhỏ hơn last = 4<br/>chèn sau nút giả"]
    A --> B["2 4 | 1 3"]
    B --> C["cur = 1 nhỏ hơn 4<br/>chèn sau nút giả"]
    C --> D["1 2 4 | 3"]
    D --> E["cur = 3 nhỏ hơn 4<br/>quét: 1, 2 nhỏ hơn hoặc bằng 3, chèn sau 2"]
    E --> R(["1 2 3 4"])
```

Quyết định cho mỗi nút kế tiếp:

```mermaid
flowchart TD
    X["cur = last.next"] --> Q{"cur.val >= last.val?"}
    Q -- "Có" --> K["last = cur<br/>(đã đúng chỗ)"]
    Q -- "Không" --> U["last.next = cur.next<br/>(gỡ cur)"]
    U --> P["prev = dummy<br/>dời prev khi prev.next.val <= cur.val"]
    P --> I["cur.next = prev.next<br/>prev.next = cur"]
```

### Các bước giải

1. Tạo `dummy → head`, đặt `last = head`.
2. Khi `last` và `last.next` khác rỗng, gọi `cur = last.next`:
   - nếu `cur.val >= last.val`: `last = cur`, sang lượt sau;
   - ngược lại: `last.next = cur.next`; quét `prev` từ `dummy` khi `prev.next.val <= cur.val`; chèn `cur` sau `prev`.
3. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(n²) trường hợp xấu nhất (danh sách giảm dần), O(n) khi đã sắp xếp sẵn.
- **Bộ nhớ:** O(1), chỉ nối lại các nút có sẵn.

### Sau bài này bạn nên biết

- Cùng một thuật toán, chi phí "dịch chuyển" và "tìm kiếm" đổi chỗ cho nhau giữa mảng và danh sách liên kết. Luôn hỏi: cấu trúc này làm thao tác nào rẻ?
- Mẹo `last` biến insertion sort thành **thích ứng** (adaptive): dữ liệu gần như đã sắp xếp thì chạy gần tuyến tính.
- Gỡ nút **trước** khi quét chỗ chèn, nếu không có thể tạo vòng hoặc mất nút.
- O(n²) là quá chậm cho danh sách dài; [148. Sort List](#p0148) giải cùng yêu cầu trong O(n log n).

### Bài nâng cao gợi ý

- [148. Sort List](#p0148): sắp xếp danh sách trong O(n log n) bằng sắp xếp trộn.
- [21. Merge Two Sorted Lists](#p0021): trộn hai danh sách đã sắp xếp, viên gạch của sắp xếp trộn.
- [23. Merge k Sorted Lists](#p0023): trộn k danh sách, mở rộng ý tưởng trộn.
- [86. Partition List](#p0086): một bài sắp xếp lại các nút theo điều kiện, cũng dùng nút giả.

### Bài liên quan (cùng tag)

- [148. Sort List](#p0148) (Linked List, Sorting)
- [2. Add Two Numbers](#p0002) (Linked List)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Sorting)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)

---

## <a id="p0148"></a>148. Sort List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers, Divide and Conquer, Sorting, Merge Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-list/) · [Lời giải 4 ngôn ngữ](../../medium/0148-sort-list/) · **[▶ Xem hoạt hình](../../medium/0148-sort-list/animation.html)**

### Bài toán hỏi gì

Sắp xếp một danh sách liên kết tăng dần và trả về đầu danh sách, lý tưởng là trong thời gian O(n log n) và bộ nhớ thêm O(1).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortList(head: ListNode) → ListNode`

```text
head = [4, 2, 1, 3]
→ [1, 2, 3, 4]

head = [-1, 5, 3, 4, 0]
→ [-1, 0, 3, 4, 5]

head = []
→ []
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Ở ví dụ thứ hai, giá trị nhỏ nhất là `-1` nên vẫn đứng đầu, số 0 từ cuối danh sách chuyển lên thứ hai, còn 5 chuyển xuống cuối. Kết quả là `[-1, 0, 3, 4, 5]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 5·10⁴]`
- `-10⁵ ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** chép giá trị ra mảng, sắp xếp, ghi lại vào các nút. O(n log n) nhưng O(n) bộ nhớ, và né mất bản chất của bài.
- **Chọn thuật toán nào?** Quicksort cần truy cập ngẫu nhiên và dễ rơi vào O(n²); heapsort cũng cần mảng. **Sắp xếp trộn** lại rất hợp với danh sách liên kết: bước trộn hai danh sách đã sắp xếp chỉ nối lại con trỏ, không cần mảng phụ ([21. Merge Two Sorted Lists](#p0021)), và thuật toán chỉ cần đi tuần tự.
- **Bản từ trên xuống:** tìm điểm giữa bằng con trỏ nhanh-chậm, cắt đôi, đệ quy hai nửa rồi trộn. Gọn, nhưng ngăn xếp đệ quy tốn O(log n).
- **Câu hỏi để đạt O(1):** có thể bỏ đệ quy không? Đệ quy thực chất chỉ tạo ra các đoạn có độ dài 1, 2, 4, 8... rồi trộn từng cặp. Ta có thể làm **ngược lại, từ dưới lên**: lượt đầu trộn các cặp đoạn dài 1 thành đoạn dài 2, lượt sau trộn đoạn dài 2 thành 4, cứ thế tới khi một đoạn phủ cả danh sách.
- Mỗi lượt đi dọc danh sách một lần: cắt ra hai đoạn liên tiếp dài `size` (hàm `split`), trộn chúng và nối vào sau con trỏ `tail` của phần đã xử lý. Nút giả giúp lượt nào cũng bắt đầu giống nhau.

### Kiến thức cần có trước

- Trộn hai danh sách đã sắp xếp ([21. Merge Two Sorted Lists](#p0021)).
- Ý tưởng chia để trị của sắp xếp trộn.
- Cắt danh sách sau k nút, nút giả, con trỏ đuôi.

### Ý tưởng và sơ đồ

Danh sách `4 → 2 → 1 → 3 → 5`, `n = 5`:

```mermaid
flowchart TD
    S["4 | 2 | 1 | 3 | 5"] -- "size = 1: trộn từng cặp đoạn dài 1" --> A["2 4 | 1 3 | 5"]
    A -- "size = 2: trộn từng cặp đoạn dài 2" --> B["1 2 3 4 | 5"]
    B -- "size = 4: trộn đoạn dài 4 với đoạn dài 1" --> C(["1 2 3 4 5"])
```

Một lượt với kích thước `size`:

```mermaid
flowchart TD
    I["tail = dummy<br/>cur = dummy.next"] --> Q{"cur rỗng?"}
    Q -- "Có" --> D(["Xong lượt, size = size * 2"])
    Q -- "Không" --> L["left = cur<br/>right = split(left, size)<br/>cur = split(right, size)"]
    L --> M["tail = merge(left, right, tail)<br/>(nối kết quả sau tail, trả về đuôi mới)"]
    M --> Q
```

`split(head, size)` đi `size - 1` bước, cắt `next` tại đó và trả về phần còn lại; nếu danh sách ngắn hơn thì trả về rỗng. Đoạn cuối có thể ngắn hơn `size` hoặc không có bạn để trộn; khi đó `merge` chỉ đơn giản nối nó vào.

### Các bước giải

1. Đếm số nút `n`; tạo nút giả trỏ vào đầu.
2. Với `size = 1, 2, 4, ...` khi `size < n`:
   - `tail = dummy`, `cur = dummy.next`.
   - Khi `cur` khác rỗng: `left = cur`, `right = split(left, size)`, `cur = split(right, size)`, `tail = merge(left, right, tail)`.
3. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(n log n): có khoảng log n lượt, mỗi lượt O(n).
- **Bộ nhớ:** O(1) thêm: không đệ quy, không mảng phụ.

### Sau bài này bạn nên biết

- Sắp xếp trộn là lựa chọn tự nhiên cho danh sách liên kết: trộn không cần bộ nhớ phụ, và ổn định nếu khi bằng nhau lấy nút bên trái.
- Mọi đệ quy chia đôi đều có thể viết lại **từ dưới lên** bằng vòng lặp theo kích thước đoạn tăng gấp đôi.
- `merge` trả về **đuôi** của phần vừa trộn để lượt sau nối tiếp mà không phải đi lại từ đầu.
- Cẩn thận khi cắt: quên đặt `next = null` sẽ khiến hai đoạn vẫn dính nhau và `merge` chạy sai.

### Bài nâng cao gợi ý

- [147. Insertion Sort List](#p0147): sắp xếp chèn trên danh sách, để so sánh O(n²) với O(n log n).
- [23. Merge k Sorted Lists](#p0023): trộn k danh sách đã sắp xếp; có thể làm bằng cách trộn từng cặp giống các lượt ở đây.
- [876. Middle of the Linked List](02-hai-con-tro.md#p0876): tìm điểm giữa bằng con trỏ nhanh-chậm, bước chia của bản từ trên xuống.
- [912. Sort an Array](17-sap-xep-heap-chia-de-tri.md#p0912): viết sắp xếp trộn trên mảng để so sánh chỗ khác biệt về bộ nhớ.

### Bài liên quan (cùng tag)

- [23. Merge k Sorted Lists](#p0023) (Divide and Conquer, Linked List, Merge Sort)
- [912. Sort an Array](17-sap-xep-heap-chia-de-tri.md#p0912) (Divide and Conquer, Merge Sort, Sorting)
- [4099. Minimum Operations to Sort With Locked Indices](17-sap-xep-heap-chia-de-tri.md#p4099) (Divide and Conquer, Merge Sort, Sorting)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Sorting, Two Pointers)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Sorting, Two Pointers)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Sorting, Two Pointers)

---

## <a id="p0160"></a>160. Intersection of Two Linked Lists

**Độ khó:** Dễ · **Tag:** Hash Table, Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/intersection-of-two-linked-lists/) · [Lời giải 4 ngôn ngữ](../../easy/0160-intersection-of-two-linked-lists/) · **[▶ Xem hoạt hình](../../easy/0160-intersection-of-two-linked-lists/animation.html)**

### Bài toán hỏi gì

Hai danh sách liên kết đơn có thể "nhập làm một" tại một nút nào đó và dùng chung toàn bộ phần đuôi phía sau. Tìm nút chung đầu tiên đó (chung theo **danh tính**, tức cùng một đối tượng, không phải chỉ cùng giá trị), hoặc trả về null nếu hai danh sách không gặp nhau. Không được làm thay đổi cấu trúc danh sách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getIntersectionNode(headA: ListNode, headB: ListNode) → ListNode`

```text
intersectVal = 8
listA = [4, 1, 8, 4, 5]
listB = [5, 6, 1, 8, 4, 5]
skipA = 2
skipB = 3
→ 8

intersectVal = 2
listA = [1, 9, 1, 2, 4]
listB = [3, 2, 4]
skipA = 3
skipB = 1
→ 2

intersectVal = 0
listA = [2, 6, 4]
listB = [1, 5]
skipA = 3
skipB = 2
→ null
```

- `skipA`, `skipB` là số nút trước chỗ giao nhau (`intersectVal = 0`: không giao). Chúng chỉ mô tả dữ liệu; hàm chỉ nhận hai nút đầu `headA`, `headB`.

### Giải thích ví dụ

Hai danh sách dùng chung phần đuôi `8 → 4 → 5`; trước đó danh sách A có 2 nút riêng, danh sách B có 3 nút riêng. Nút giá trị 1 đứng ngay trước số 8 ở cả hai bên chỉ trùng giá trị chứ là hai nút khác nhau, nên nút chung đầu tiên là nút 8.

### Giới hạn

- Số nút của `listA` là `m`
- Số nút của `listB` là `n`
- `1 ≤ m, n ≤ 3·10⁴`
- `1 ≤ Node.val ≤ 10⁵`
- `0 ≤ skipA ≤ m`
- `0 ≤ skipB ≤ n`
- `intersectVal` là `0` nếu `listA` và `listB` không giao nhau
- `intersectVal = listA[skipA] = listB[skipB]` nếu `listA` và `listB` giao nhau

### Cách nghĩ

- **Ngây thơ:** với mỗi nút của A, duyệt cả B để xem có nút nào trùng: O(m·n).
- **Dùng bảng băm:** cho mọi nút của A vào một tập hợp (theo địa chỉ), rồi duyệt B, nút đầu tiên có trong tập là đáp án. O(m + n) thời gian nhưng tốn O(m) bộ nhớ.
- **Câu hỏi then chốt:** vì sao không đi song song hai con trỏ được? Vì phần riêng của hai danh sách dài khác nhau, nên hai con trỏ tới phần chung ở hai thời điểm khác nhau. Nếu **bù được độ lệch** thì chúng sẽ gặp nhau đúng tại nút chung.
- Cách bù thứ nhất: đếm độ dài hai danh sách, cho con trỏ của danh sách dài đi trước một khoảng bằng hiệu độ dài.
- Cách bù gọn hơn: gọi `a`, `b` là độ dài phần riêng, `c` là độ dài phần chung. Con trỏ đi hết A rồi **chuyển sang đầu B** sẽ đi qua `a + c + b` nút (cộng một bước ở null) trước khi vào phần chung lần hai; con trỏ đi B rồi chuyển sang A đi qua `b + c + a` nút, cũng cộng một bước ở null. Hai quãng đường bằng nhau, nên chúng tới nút chung **cùng lúc**. Nếu không có phần chung (`c = 0`), cả hai cùng tới null sau nhiều nhất `m + n + 1` bước, vòng lặp vẫn dừng.

### Kiến thức cần có trước

- Duyệt danh sách liên kết và so sánh nút theo danh tính (`is` trong Python, `===` trong JS/TS, so sánh tham chiếu trong C#).
- Kỹ thuật hai con trỏ trên danh sách ([141. Linked List Cycle](#p0141), [19. Remove Nth Node From End of List](#p0019)).

### Ý tưởng và sơ đồ

Ví dụ A = `4 → 1 → 8 → 4 → 5`, B = `5 → 6 → 1 → 8 → 4 → 5`, phần chung bắt đầu ở nút `8`:

```mermaid
flowchart LR
    A1["A: 4"] --> A2["1"] --> C1["8 (chung)"]
    B1["B: 5"] --> B2["6"] --> B3["1"] --> C1
    C1 --> C2["4"] --> C3["5"] --> N(["null"])
```

Phần riêng: `a = 2`, `b = 3`; phần chung `c = 3`. Hành trình của hai con trỏ:

```mermaid
flowchart TD
    S["p bắt đầu ở A, q bắt đầu ở B"] --> P1["p đi qua 5 nút của A (2 riêng + 3 chung)<br/>tới null rồi nhảy sang đầu B"]
    S --> Q1["q đi qua 6 nút của B (3 riêng + 3 chung)<br/>tới null rồi nhảy sang đầu A"]
    P1 --> P2["p đi qua 3 nút riêng của B"]
    Q1 --> Q2["q đi qua 2 nút riêng của A"]
    P2 --> M(["Cả hai đã đi qua 2 + 3 + 3 = 8 nút<br/>và cùng bước vào nút 8: gặp nhau"])
    Q2 --> M
```

Vòng lặp chỉ có một điều kiện `while p is not q`, nên trường hợp không giao nhau cũng được xử lý tự nhiên: cả hai cùng là null.

### Các bước giải

1. Đặt `p = headA`, `q = headB`.
2. Trong khi `p` và `q` là hai nút khác nhau:
   - `p` sang nút kế; nếu `p` đang là null thì nhảy về `headB`.
   - `q` sang nút kế; nếu `q` đang là null thì nhảy về `headA`.
3. Trả về `p` (nút chung, hoặc null).

### Độ phức tạp

- **Thời gian:** O(m + n), mỗi con trỏ đi tối đa hết cả hai danh sách một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **So sánh theo danh tính** khác so sánh theo giá trị: hai nút cùng giá trị `1` ở hai danh sách không phải là điểm giao. Bộ test của repo cố ý kiểm tra điều này.
- Mẹo "**đi hết đường mình rồi đi đường người kia**" là cách bù độ lệch độ dài mà không cần đếm. Nó xuất hiện lại khi tìm tổ tiên chung của hai nút có con trỏ cha.
- Coi null là "một nút đặc biệt cuối cùng": nhờ vậy trường hợp không giao nhau không cần nhánh riêng.
- Đề yêu cầu giữ nguyên danh sách: không được "đánh dấu" bằng cách sửa `next` hay giá trị.

### Bài nâng cao gợi ý

- [141. Linked List Cycle](#p0141): phát hiện chu trình bằng hai con trỏ nhanh/chậm, cùng họ kỹ thuật con trỏ trên danh sách.
- [142. Linked List Cycle II](#p0142): tìm điểm bắt đầu chu trình, cũng dựa trên một lập luận về quãng đường bằng nhau.
- [1650. Lowest Common Ancestor of a Binary Tree III](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/): hai nút có con trỏ cha; bài này chính là bài giao điểm hai danh sách trá hình.

### Bài liên quan (cùng tag)

- [141. Linked List Cycle](#p0141) (Hash Table, Linked List, Two Pointers)
- [142. Linked List Cycle II](#p0142) (Hash Table, Linked List, Two Pointers)
- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)
- [86. Partition List](#p0086) (Linked List, Two Pointers)

---

## <a id="p0203"></a>203. Remove Linked List Elements

**Độ khó:** Dễ · **Tag:** Linked List, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-linked-list-elements/) · [Lời giải 4 ngôn ngữ](../../easy/0203-remove-linked-list-elements/) · **[▶ Xem hoạt hình](../../easy/0203-remove-linked-list-elements/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết và một giá trị, xóa mọi nút mang giá trị đó rồi trả về đầu của danh sách còn lại (có thể là danh sách rỗng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeElements(head: ListNode, val: int) → ListNode`

```text
head = [1, 2, 6, 3, 4, 5, 6], val = 6
→ [1, 2, 3, 4, 5]

head = [], val = 1
→ []

head = [7, 7, 7, 7], val = 7
→ []
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Hai nút mang giá trị 6, một ở giữa và một ở cuối, đều bị xóa, còn lại `[1, 2, 3, 4, 5]`. Ở ví dụ thứ ba, nút nào cũng bằng 7 nên danh sách trở thành rỗng.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 10⁴]`
- `1 ≤ Node.val ≤ 50`
- `0 ≤ val ≤ 50`

### Cách nghĩ

- Trong danh sách liên kết đơn, muốn bỏ một nút thì phải sửa `next` của **nút đứng trước** nó. Vì vậy con trỏ duyệt nên đứng ở nút trước, và nhìn sang nút kế tiếp để quyết định.
- **Vướng mắc:** nút đầu không có nút nào đứng trước. Cách viết thẳng sẽ cần một vòng lặp riêng "bỏ các nút đầu khớp giá trị" rồi mới xử lý phần giữa, rất dễ sót trường hợp (danh sách toàn giá trị cần xóa, danh sách rỗng...).
- **Câu hỏi then chốt:** có cách nào để nút đầu cũng có "nút đứng trước" không? Có: tạo một **nút giả (dummy)** đặt trước đầu danh sách. Mọi nút thật giờ đều có nút đứng trước, một vòng lặp duy nhất xử lý tất cả. Đáp án là `dummy.next`.
- Chi tiết nhỏ nhưng quan trọng: sau khi bỏ một nút, **không** tiến con trỏ, vì nút kế tiếp mới cũng có thể cần bỏ (ví dụ `7 → 7 → 7`).
- Bài cũng có lời giải đệ quy rất gọn: xử lý phần đuôi trước, rồi quyết định giữ hay bỏ nút hiện tại. Nhưng đệ quy tốn O(n) ngăn xếp, nên ta chọn bản lặp.

### Kiến thức cần có trước

- Danh sách liên kết đơn và thao tác nối lại con trỏ `next` ([21. Merge Two Sorted Lists](#p0021)).
- Kỹ thuật nút giả ở đầu danh sách ([2. Add Two Numbers](#p0002), [19. Remove Nth Node From End of List](#p0019)).

### Ý tưởng và sơ đồ

Với danh sách `6 → 1 → 6 → 6 → 2`, xóa giá trị `6`:

```mermaid
flowchart LR
    D["dummy"] --> A["6"] --> B["1"] --> C["6"] --> E["6"] --> F["2"] --> N(["null"])
```

Quyết định tại mỗi bước, với `prev` bắt đầu ở `dummy`:

```mermaid
flowchart TD
    S["prev = dummy"] --> Q{"prev.next tồn tại?"}
    Q -- "Không" --> R(["Trả về dummy.next"])
    Q -- "Có" --> V{"prev.next.val == val?"}
    V -- "Có" --> X["prev.next = prev.next.next<br/>(giữ nguyên prev)"]
    V -- "Không" --> Y["prev = prev.next"]
    X --> Q
    Y --> Q
```

Diễn biến: `dummy` bỏ `6` đầu tiên, rồi tiến tới `1`; tại `1` bỏ liên tiếp hai nút `6`; tiến tới `2`; hết danh sách. Kết quả `1 → 2`.

### Các bước giải

1. Tạo `dummy` với `dummy.next = head`, đặt `prev = dummy`.
2. Trong khi `prev.next` khác null:
   - Nếu `prev.next.val == val`: nối tắt `prev.next = prev.next.next`.
   - Ngược lại: `prev = prev.next`.
3. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xét một lần.
- **Bộ nhớ:** O(1) (chỉ thêm một nút giả).

### Sau bài này bạn nên biết

- **Nút giả** là cách chuẩn để xóa hoặc chèn ở đầu danh sách mà không cần trường hợp riêng; trả về `dummy.next` chứ không phải `head` cũ.
- Khi xóa, con trỏ đứng ở **nút trước**; sau khi xóa thì đứng yên để kiểm tra nút mới.
- Kiểm tra các trường hợp biên: danh sách rỗng, toàn bộ nút bị xóa, nút cuối bị xóa.

### Bài nâng cao gợi ý

- [83. Remove Duplicates from Sorted List](#p0083): xóa trùng lặp trong danh sách đã sắp xếp, cùng mẫu "đứng ở nút trước và nối tắt".
- [82. Remove Duplicates from Sorted List II](#p0082): xóa toàn bộ các giá trị bị trùng, cần nút giả vì đầu danh sách có thể bị xóa.
- [19. Remove Nth Node From End of List](#p0019): xóa nút thứ n từ cuối, kết hợp nút giả với hai con trỏ cách nhau n bước.
- [237. Delete Node in a Linked List](#p0237): tình huống ngược lại, không có nút trước nên phải chép giá trị của nút sau.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)
- [24. Swap Nodes in Pairs](#p0024) (Linked List, Recursion)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List, Recursion)
- [143. Reorder List](#p0143) (Linked List, Recursion)
- [206. Reverse Linked List](#p0206) (Linked List, Recursion)

---

## <a id="p0206"></a>206. Reverse Linked List

**Độ khó:** Dễ · **Tag:** Linked List, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-linked-list/) · [Lời giải 4 ngôn ngữ](../../easy/0206-reverse-linked-list/) · **[▶ Xem hoạt hình](../../easy/0206-reverse-linked-list/animation.html)**

### Bài toán hỏi gì

Đảo ngược thứ tự một danh sách liên kết đơn ngay trên chính các nút của nó, rồi trả về đầu mới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseList(head: ListNode) → ListNode`

```text
head = [1, 2, 3, 4, 5]
→ [5, 4, 3, 2, 1]

head = [1, 2]
→ [2, 1]

head = []
→ []
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Nút 5 vốn ở cuối trở thành đầu danh sách, mỗi nút quay sang trỏ về nút từng đứng trước nó, và nút 1 thành nút cuối. Đọc từ đầu mới được `[5, 4, 3, 2, 1]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 5000]`
- `-5000 ≤ Node.val ≤ 5000`

### Cách nghĩ

- **Ngây thơ:** chép các giá trị ra mảng, rồi tạo danh sách mới (hoặc ghi đè giá trị) theo thứ tự ngược. Đúng, nhưng tốn O(n) bộ nhớ và không thật sự "đảo các liên kết".
- **Câu hỏi then chốt:** đảo cả danh sách nghĩa là mỗi mũi tên `a → b` phải thành `b → a`. Có thể đảo **từng mũi tên một** không? Có, nếu ta chia danh sách thành hai phần:
  - phần **đã đảo**, đầu là `prev`;
  - phần **chưa đảo**, bắt đầu ở `cur`.
- Chuyển một nút từ phần chưa đảo sang đầu phần đã đảo chỉ là một phép gán `cur.next = prev`. Nhưng phép gán đó **cắt mất** đường tới phần còn lại, nên phải lưu `cur.next` vào biến tạm **trước**.
- Lặp lại đến khi phần chưa đảo rỗng; lúc đó `prev` là đầu mới. Bất biến "hai phần rời nhau, mỗi phần là một danh sách hợp lệ" giúp ta tin vòng lặp đúng.
- Cách đệ quy: đảo phần đuôi `head.next`, rồi móc `head` vào sau nút cuối của phần đuôi đã đảo (`head.next.next = head; head.next = null`). Gọn và đẹp, nhưng dùng O(n) ngăn xếp, có thể tràn với danh sách rất dài.

### Kiến thức cần có trước

- Danh sách liên kết đơn và con trỏ `next` ([21. Merge Two Sorted Lists](#p0021)).
- Biến tạm khi hoán đổi hoặc cắt liên kết.

### Ý tưởng và sơ đồ

Một bước của vòng lặp gồm ba phép gán theo đúng thứ tự:

```mermaid
flowchart LR
    A["nxt = cur.next<br/>(giữ đường đi tiếp)"] --> B["cur.next = prev<br/>(đảo mũi tên)"] --> C["prev = cur<br/>cur = nxt<br/>(tiến cả hai)"]
```

Diễn biến với `1 → 2 → 3`:

```mermaid
flowchart TD
    S["prev = null, cur = 1<br/>đã đảo: (rỗng) | chưa đảo: 1 → 2 → 3"] --> T1["đã đảo: 1 | chưa đảo: 2 → 3"]
    T1 --> T2["đã đảo: 2 → 1 | chưa đảo: 3"]
    T2 --> T3["đã đảo: 3 → 2 → 1 | chưa đảo: (rỗng)"]
    T3 --> R(["cur = null, trả về prev = 3"])
```

### Các bước giải

1. Đặt `prev = null`, `cur = head`.
2. Trong khi `cur` khác null:
   - `nxt = cur.next`;
   - `cur.next = prev`;
   - `prev = cur`, `cur = nxt`.
3. Trả về `prev`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xử lý một lần.
- **Bộ nhớ:** O(1) cho bản lặp (O(n) ngăn xếp nếu dùng đệ quy).

### Sau bài này bạn nên biết

- Bộ ba **`prev` / `cur` / `nxt`** là "câu thần chú" của mọi bài đảo danh sách: lưu trước, đảo sau, rồi tiến.
- Thứ tự phép gán là tất cả: gán `cur.next = prev` trước khi lưu `nxt` sẽ làm mất phần còn lại của danh sách.
- Đảo danh sách là **khối xây dựng** cho nhiều bài khó hơn: đảo một đoạn, đảo theo nhóm k nút, kiểm tra đối xứng, sắp xếp lại danh sách.
- Danh sách rỗng và một nút được xử lý tự nhiên, không cần nhánh riêng.

### Bài nâng cao gợi ý

- [92. Reverse Linked List II](#p0092): chỉ đảo đoạn từ vị trí left tới right; cần nối lại hai đầu đoạn đã đảo.
- [25. Reverse Nodes in k-Group](#p0025): đảo theo từng nhóm k nút, dùng lại vòng lặp của bài này cho mỗi nhóm.
- [234. Palindrome Linked List](#p0234): đảo nửa sau rồi so sánh với nửa đầu, bộ nhớ O(1).
- [143. Reorder List](#p0143): tìm giữa, đảo nửa sau, rồi đan xen hai nửa.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)
- [24. Swap Nodes in Pairs](#p0024) (Linked List, Recursion)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List, Recursion)
- [143. Reorder List](#p0143) (Linked List, Recursion)
- [203. Remove Linked List Elements](#p0203) (Linked List, Recursion)

---

## <a id="p0234"></a>234. Palindrome Linked List

**Độ khó:** Dễ · **Tag:** Linked List, Two Pointers, Stack, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/palindrome-linked-list/) · [Lời giải 4 ngôn ngữ](../../easy/0234-palindrome-linked-list/) · **[▶ Xem hoạt hình](../../easy/0234-palindrome-linked-list/animation.html)**

### Bài toán hỏi gì

Cho đầu một danh sách liên kết đơn, kiểm tra dãy giá trị của nó đọc xuôi và đọc ngược có giống nhau không (danh sách đối xứng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isPalindrome(head: ListNode) → bool`

```text
head = [1, 2, 2, 1]
→ true

head = [1, 2]
→ false

head = [7]
→ true
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Đọc từ đầu tới cuối được `1, 2, 2, 1`, đọc từ cuối về đầu cũng được `1, 2, 2, 1`, nên danh sách đối xứng. Ở ví dụ thứ hai, đọc xuôi là `1, 2` còn đọc ngược là `2, 1`, khác nhau nên trả về `false`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 10⁵]`
- `0 ≤ Node.val ≤ 9`

### Cách nghĩ

- **Ngây thơ:** chép mọi giá trị ra một mảng rồi dùng hai con trỏ từ hai đầu so vào giữa. O(n) thời gian, nhưng tốn O(n) bộ nhớ.
- **Câu hỏi then chốt:** vì sao không dùng hai con trỏ trực tiếp trên danh sách? Vì danh sách liên kết đơn **chỉ đi được một chiều**: không có cách nào đi lùi từ cuối về.
- **Lời giải:** nếu không đi lùi được, hãy **làm cho nửa sau đi được theo chiều ngược** bằng cách đảo chiều nó tại chỗ. Khi đó:
  - một con trỏ đi từ đầu danh sách tới giữa;
  - một con trỏ đi từ nút cuối (giờ là đầu của nửa đã đảo) về giữa;
  - so sánh từng cặp giống hệt cách hai con trỏ trên mảng.
- Để tìm điểm giữa mà không biết trước độ dài, dùng cặp **con trỏ chậm / nhanh**: chậm đi 1 bước, nhanh đi 2 bước. Khi nhanh tới cuối, chậm đứng ở giữa.
- **Lịch sự với người gọi:** đảo nửa sau làm thay đổi dữ liệu đầu vào. Sau khi so xong, đảo lại lần nữa để trả danh sách về nguyên trạng.

### Kiến thức cần có trước

- Danh sách liên kết đơn, con trỏ `next`.
- Đảo ngược danh sách liên kết tại chỗ: [206. Reverse Linked List](#p0206).
- Con trỏ chậm / nhanh (thỏ và rùa): [141. Linked List Cycle](#p0141).
- Hai con trỏ trên chuỗi đối xứng: [125. Valid Palindrome](02-hai-con-tro.md#p0125).

### Ý tưởng và sơ đồ

Với danh sách `1 → 2 → 3 → 2 → 1`, sau khi chậm/nhanh dừng, `slow` ở nút `3`. Đảo từ `slow` trở đi:

```mermaid
flowchart LR
    subgraph T1["Trước khi đảo"]
        A1["1"] --> A2["2"] --> A3["3 (slow)"] --> A4["2"] --> A5["1"]
    end
    subgraph T2["Sau khi đảo nửa sau"]
        B1["1"] --> B2["2"] --> B3["3"]
        B5["1 (tail)"] --> B4["2"] --> B3
    end
    T1 --> T2
```

Giờ có hai "đầu": `head` và `tail`, cùng chạy về nút giữa. So từng cặp:

```mermaid
flowchart TD
    S["l = head, r = tail"] --> Q{"r rỗng?"}
    Q -- "Có" --> OK(["Đối xứng"])
    Q -- "Không" --> C{"l.val == r.val?"}
    C -- "Không" --> NO(["Không đối xứng"])
    C -- "Có" --> M["l = l.next, r = r.next"] --> Q
```

Với độ dài lẻ, nút giữa chỉ thuộc nửa đã đảo, nên nửa đã đảo không dài hơn nửa đầu; dừng khi `r` hết là đủ.

### Các bước giải

1. `slow = fast = head`; khi `fast` và `fast.next` khác rỗng: `slow` đi 1 bước, `fast` đi 2 bước.
2. Đảo danh sách bắt đầu từ `slow`, gọi đầu mới là `tail`.
3. Cho `l = head`, `r = tail` đi song song tới khi `r` rỗng; gặp cặp khác nhau thì ghi nhận kết quả sai.
4. Đảo lại danh sách từ `tail` để khôi phục, rồi trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n): một lượt tìm giữa, hai lượt đảo, một lượt so sánh.
- **Bộ nhớ:** O(1), chỉ dùng vài con trỏ.

### Sau bài này bạn nên biết

- Ba "viên gạch" cơ bản của danh sách liên kết: **tìm giữa** bằng chậm/nhanh, **đảo** tại chỗ, **đi song song** hai danh sách. Nhiều bài khó hơn chỉ là ghép ba viên gạch này.
- Khi cấu trúc dữ liệu thiếu một thao tác (đi lùi), hãy tự tạo ra nó bằng cách biến đổi tạm thời rồi khôi phục.
- Cẩn thận điều kiện dừng của chậm/nhanh với độ dài chẵn và lẻ; thử tay với 1, 2, 3 phần tử.
- Cách khác: dùng ngăn xếp hoặc đệ quy để "đi lùi", nhưng đều tốn O(n) bộ nhớ.

### Bài nâng cao gợi ý

- [143. Reorder List](#p0143): tìm giữa, đảo nửa sau rồi xen kẽ hai nửa; đúng ba viên gạch trên.
- [876. Middle of the Linked List](02-hai-con-tro.md#p0876): luyện riêng kỹ thuật chậm/nhanh và quy ước nút giữa khi độ dài chẵn.
- [92. Reverse Linked List II](#p0092): đảo một đoạn con của danh sách, rèn kỹ năng nối lại các đầu mối.
- [9. Palindrome Number](05-toan-va-bit.md#p0009): cùng câu hỏi đối xứng nhưng trên một số nguyên, gợi ý "đảo nửa sau" tương tự.

### Bài liên quan (cùng tag)

- [143. Reorder List](#p0143) (Linked List, Recursion, Stack, Two Pointers)
- [2130. Maximum Twin Sum of a Linked List](#p2130) (Linked List, Stack, Two Pointers)
- [2487. Remove Nodes From Linked List](#p2487) (Linked List, Recursion, Stack)
- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)

---

## <a id="p0237"></a>237. Delete Node in a Linked List

**Độ khó:** Trung bình · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-node-in-a-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/0237-delete-node-in-a-linked-list/) · **[▶ Xem hoạt hình](../../medium/0237-delete-node-in-a-linked-list/animation.html)**

### Bài toán hỏi gì

Ta chỉ được cho tham chiếu tới **một nút** của danh sách liên kết đơn, không có nút đầu. Nút này chắc chắn không phải nút cuối, và các giá trị trong danh sách khác nhau. Hãy sửa danh sách sao cho giá trị của nút đó biến mất, các giá trị còn lại giữ nguyên thứ tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deleteNode(node: ListNode)`

```text
head = [4, 5, 1, 9], node = 5
→ head = [4, 1, 9]

head = [4, 5, 1, 9], node = 1
→ head = [4, 5, 9]

head = [1, 2], node = 1
→ head = [2]
```

- Hàm chỉ nhận nút cần xóa `node`, không nhận `head`; kết quả là danh sách sau khi gọi hàm.
- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Hàm chỉ nhận được nút mang giá trị `5`, không thấy nút `4` đứng trước. Sau khi gọi hàm, `5` phải biến mất khỏi danh sách, còn `4`, `1`, `9` giữ nguyên thứ tự, tức là `[4, 1, 9]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[2, 1000]`
- `-1000 ≤ Node.val ≤ 1000`
- Giá trị của các nút trong danh sách đôi một khác nhau
- Nút `node` cần xóa có trong danh sách và không phải nút cuối

### Cách nghĩ

- **Cách xóa quen thuộc:** tìm nút đứng trước rồi cho nó trỏ vượt qua nút cần xóa. Nhưng ở đây ta **không có** nút đầu, và liên kết chỉ đi một chiều, nên không thể quay lại nút đứng trước.
- **Câu hỏi then chốt:** ta thực sự có quyền thay đổi những gì? Chính nút được cho và mọi thứ phía sau nó.
- Đổi góc nhìn: đề yêu cầu **giá trị** biến mất, không bắt buộc **đối tượng nút** đó phải biến mất. Vậy ta để nút này "đóng vai" nút kế tiếp: chép giá trị của nút kế tiếp vào đây, rồi xóa nút kế tiếp, việc này thì làm được vì ta đang đứng ngay trước nó.
- Nhìn từ đầu danh sách, chuỗi giá trị giờ y như thể nút được cho đã bị cắt bỏ.
- Điều kiện "không phải nút cuối" là thiết yếu: nút cuối không có ai để thế chỗ, và không có cách nào báo cho nút đứng trước rằng nó phải trỏ vào null.

### Kiến thức cần có trước

- Cấu trúc danh sách liên kết đơn và thao tác bỏ qua một nút (`prev.next = prev.next.next`); xem [203. Remove Linked List Elements](#p0203).
- Phân biệt **giá trị** của nút với **danh tính** (đối tượng) của nút.

### Ý tưởng và sơ đồ

Danh sách `4 → 5 → 1 → 9`, cần xóa nút giữ giá trị `5`:

```mermaid
flowchart LR
    subgraph T["Trước"]
        A1["4"] --> B1["5 (node)"] --> C1["1"] --> D1["9"]
    end
    subgraph S["Sau"]
        A2["4"] --> B2["1 (vẫn là node,<br/>đã chép giá trị)"] --> D2["9"]
    end
    T -- "node.val = node.next.val<br/>node.next = node.next.next" --> S
```

Nút đối tượng chứa `1` ban đầu bị tách khỏi danh sách; nút `node` vẫn ở chỗ cũ nhưng giờ mang giá trị `1`.

### Các bước giải

1. Chép giá trị: `node.val = node.next.val`.
2. Bỏ qua nút kế tiếp: `node.next = node.next.next`.

### Độ phức tạp

- **Thời gian:** O(1), chỉ hai phép gán.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi không với tới được thứ mình muốn sửa, hãy hỏi lại **yêu cầu thật sự** là gì; ở đây là "giá trị biến mất", không phải "đối tượng biến mất".
- Thủ thuật chép giá trị chỉ hợp lệ khi nút đó có nút kế tiếp. Nó cũng có tác dụng phụ: ai đang giữ tham chiếu tới nút kế tiếp sẽ thấy nút đó "rơi" khỏi danh sách. Trong hệ thống thật, điều này có thể gây lỗi khó thấy.
- Với các bài xóa có nút đầu, kỹ thuật chuẩn vẫn là nút giả (dummy) đứng trước đầu danh sách ([19. Remove Nth Node From End of List](#p0019), [83. Remove Duplicates from Sorted List](#p0083)).

### Bài nâng cao gợi ý

- [203. Remove Linked List Elements](#p0203): xóa mọi nút có một giá trị cho trước, luyện nút giả.
- [19. Remove Nth Node From End of List](#p0019): xóa nút thứ n tính từ cuối, cần tìm đúng nút đứng trước bằng hai con trỏ.
- [2095. Delete the Middle Node of a Linked List](#p2095): tìm nút đứng trước điểm giữa bằng con trỏ nhanh và chậm.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p0328"></a>328. Odd Even Linked List

**Độ khó:** Trung bình · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/odd-even-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/0328-odd-even-linked-list/) · **[▶ Xem hoạt hình](../../medium/0328-odd-even-linked-list/animation.html)**

### Bài toán hỏi gì

Sắp xếp lại một danh sách liên kết đơn sao cho các nút ở vị trí lẻ (thứ 1, 3, 5...) đứng trước, sau đó mới đến các nút ở vị trí chẵn; trong mỗi nhóm giữ nguyên thứ tự cũ. Phải làm ngay trên danh sách với O(1) bộ nhớ phụ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `oddEvenList(head: ListNode) → ListNode`

```text
head = [1, 2, 3, 4, 5]
→ [1, 3, 5, 2, 4]

head = [2, 1, 3, 5, 6, 4, 7]
→ [2, 3, 6, 7, 1, 5, 4]

head = []
→ []
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Các nút ở vị trí thứ 1, 3, 5 mang giá trị `1, 3, 5`, được đưa lên trước. Các nút thứ 2 và thứ 4 mang giá trị `2, 4`, nối vào sau. Lưu ý chỉ xét vị trí: ở ví dụ thứ hai, nhóm đứng trước là `2, 3, 6, 7`, có cả số chẵn.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 10⁴]`
- `-10⁶ ≤ Node.val ≤ 10⁶`

### Cách nghĩ

- **Cách dễ nhưng tốn bộ nhớ:** chép giá trị ra hai mảng (lẻ, chẵn) rồi ghi lại, mất O(n) bộ nhớ, vi phạm yêu cầu.
- **Nhìn lại cấu trúc:** nút lẻ và nút chẵn đứng xen kẽ, nên danh sách thực chất là **hai chuỗi đan vào nhau**. Việc cần làm chỉ là "gỡ" hai chuỗi ra rồi nối chuỗi chẵn vào sau chuỗi lẻ.
- **Câu hỏi mở khóa:** *"Từ một nút lẻ, nút lẻ kế tiếp ở đâu?"* Ngay sau nút chẵn hiện tại: `even.next`. Tương tự, nút chẵn kế tiếp nằm ngay sau nút lẻ mới. Hai con trỏ cứ thế nhảy cóc qua nhau.
- **Điều phải nhớ:** khi gỡ xong, nút chẵn đầu tiên không còn ai trỏ tới, nên phải **lưu đầu chuỗi chẵn** ngay từ đầu để cuối cùng nối vào.
- Điều kiện dừng `even && even.next` bao được cả độ dài chẵn lẫn lẻ: khi hết cặp, `odd` luôn đứng ở nút lẻ cuối cùng.

### Kiến thức cần có trước

- Thao tác con trỏ trên danh sách liên kết: đổi `next`, không làm mất nút (như [206. Reverse Linked List](#p0206)).
- Mẫu tách danh sách thành hai phần như [86. Partition List](#p0086).

### Ý tưởng và sơ đồ

Danh sách `1 → 2 → 3 → 4 → 5` được gỡ thành hai chuỗi:

```mermaid
flowchart LR
    subgraph ODD["Chuỗi lẻ"]
        A1["1"] --> A3["3"] --> A5["5"]
    end
    subgraph EVEN["Chuỗi chẵn"]
        B2["2"] --> B4["4"]
    end
    A5 -- "odd.next = evenHead" --> B2
```

Một vòng lặp làm hai lần "nhảy cóc":

```mermaid
flowchart TD
    S["odd = 1, even = 2, evenHead = 2"] --> Q{"even và even.next khác null?"}
    Q -- "Có" --> J1["odd.next = even.next<br/>odd tiến lên"]
    J1 --> J2["even.next = odd.next<br/>even tiến lên"]
    J2 --> Q
    Q -- "Không" --> L["odd.next = evenHead"]
    L --> R(["Trả về head"])
```

### Các bước giải

1. Nếu danh sách rỗng, trả về luôn.
2. Đặt `odd = head`, `even = head.next`, lưu `evenHead = even`.
3. Trong khi `even` và `even.next` còn tồn tại: `odd.next = even.next`, `odd = odd.next`, `even.next = odd.next`, `even = even.next`.
4. Nối `odd.next = evenHead` và trả về `head`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đi qua một lần.
- **Bộ nhớ:** O(1), chỉ đổi con trỏ.

### Sau bài này bạn nên biết

- Bài toán "vị trí lẻ/chẵn" nói về **vị trí**, không phải **giá trị** của nút; đọc đề kỹ.
- Mẫu **tách một danh sách thành nhiều chuỗi rồi nối lại**, luôn nhớ giữ con trỏ đầu của mỗi chuỗi.
- Khi gỡ chuỗi, cuối chuỗi chẵn tự kết thúc bằng `null` (vì `even.next = odd.next` cuối cùng là `null`), nên không tạo vòng.
- Thử các danh sách rỗng, một nút, hai nút để kiểm tra điều kiện dừng.

### Bài nâng cao gợi ý

- [86. Partition List](#p0086): tách danh sách theo giá trị thay vì vị trí, cùng ý "hai chuỗi rồi nối".
- [143. Reorder List](#p0143): đan xen nửa đầu với nửa sau đảo ngược, thao tác con trỏ phức tạp hơn.
- [725. Split Linked List in Parts](#p0725): chia danh sách thành k phần gần bằng nhau.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p0430"></a>430. Flatten a Multilevel Doubly Linked List

**Độ khó:** Trung bình · **Tag:** Linked List, Depth-First Search, Doubly-Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/0430-flatten-a-multilevel-doubly-linked-list/) · **[▶ Xem hoạt hình](../../medium/0430-flatten-a-multilevel-doubly-linked-list/animation.html)**

### Bài toán hỏi gì

Mỗi nút của một danh sách liên kết đôi có thể trỏ (qua `child`) tới đầu một danh sách liên kết đôi khác, và danh sách đó lại có thể có con. Hãy nối lại các nút **tại chỗ** thành một danh sách liên kết đôi duy nhất, trong đó danh sách con của một nút đứng ngay sau nút đó và trước `next` cũ của nó; mọi con trỏ `child` phải về `null`. Trả về đầu danh sách.

LeetCode gọi lớp nút là `Node`; trong repo này nó tên là `MultilevelNode` (`val`, `prev`, `next`, `child`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `flatten(head: MultilevelNode) → MultilevelNode`

```text
head = [1, 2, 3, 4, 5, 6, null, null, null, 7, 8, 9, 10, null, null, 11, 12]
→ [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6]

head = [1, 2, null, 3]
→ [1, 3, 2]

head = []
→ []
```

- Danh sách được viết theo từng tầng; các `null` cho biết danh sách con bắt đầu dưới nút nào.

### Giải thích ví dụ

Nút `3` có danh sách con `7, 8, 9, 10`, và nút `8` lại có danh sách con `11, 12`. Vì thế `11, 12` chen vào giữa `8` và `9`, còn cả nhóm `7, 8, 11, 12, 9, 10` chen vào giữa `3` và `4`, cho `[1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6]`.

### Giới hạn

- Số nút không vượt quá `1000`
- `1 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Nhận dạng thứ tự:** kết quả là "nút, rồi toàn bộ những gì nằm dưới `child` của nó, rồi mới tới `next`". Xoay cấu trúc 90 độ, `child` giống con trái và `next` giống con phải: đó là **duyệt tiền thứ tự** (pre-order) của một cây nhị phân, giống hệt [114. Flatten Binary Tree to Linked List](13-cay-nhi-phan.md#p0114).
- **Cách thẳng:** DFS đệ quy trả về đuôi của đoạn đã làm phẳng, hoặc dùng ngăn xếp cất các `next` đang chờ. Đúng, nhưng tốn O(độ sâu) bộ nhớ.
- **Câu hỏi then chốt:** có cần nhớ `next` đang chờ không, nếu ta **chèn ngay** cả tầng con vào giữa `node` và `node.next`? Khi chèn xong, `next` cũ không mất: nó đã được móc vào sau đuôi của tầng con. Việc "nhớ" được giao cho chính danh sách.
- Sau khi chèn, ta cứ tiếp tục đi theo `next`: nút kế tiếp giờ là đầu tầng con, nên các con sâu hơn sẽ được gặp và chèn theo đúng thứ tự tiền thứ tự. Không cần ngăn xếp, bộ nhớ thêm O(1).
- Có lo O(n²) vì phải đi tìm đuôi tầng con không? Mỗi nút chỉ bị đi qua khi tìm đuôi **của tầng chứa nó** đúng một lần, cộng một lần của vòng đi chính: tổng vẫn O(n).

### Kiến thức cần có trước

- Danh sách liên kết đôi: mỗi thao tác nối phải sửa **cả hai chiều** `next` và `prev`.
- Duyệt tiền thứ tự cây nhị phân, và bài làm phẳng cây [114. Flatten Binary Tree to Linked List](13-cay-nhi-phan.md#p0114).
- Kỹ thuật chèn một đoạn danh sách vào giữa hai nút.

### Ý tưởng và sơ đồ

Ví dụ: `1-2-3-4`, nút 2 có con `5-6`, nút 5 có con `7`. Bốn phép gán khi chèn tầng con của `node`:

```mermaid
flowchart LR
    N["node (2)"] -- "1. node.next = child" --> C["child (5)"]
    C -- "2. child.prev = node" --> N
    T["tail (6)"] -- "3. tail.next = next cũ" --> X["next cũ (3)"]
    X -- "4. next cũ.prev = tail" --> T
```

Diễn biến của vòng đi chính:

```mermaid
flowchart TD
    A["node = 1: không có con"] --> B["node = 2: có con 5-6<br/>đuôi là 6; chèn → 1-2-5-6-3-4"]
    B --> C["node = 5: có con 7<br/>đuôi là 7; chèn → 1-2-5-7-6-3-4"]
    C --> D["node = 7, 6, 3, 4: không có con"]
    D --> E(["kết quả 1-2-5-7-6-3-4, mọi child = null"])
```

Lưu ý thứ tự gán: phải đọc `node.next` (next cũ) **trước** khi ghi đè `node.next = child`, và nhớ đặt `node.child = null`.

### Các bước giải

1. `node = head`.
2. Khi `node` khác `null`: nếu `node.child` tồn tại thì
   - `child = node.child`, đi theo `next` từ `child` để tìm `tail`;
   - `tail.next = node.next`; nếu `node.next` tồn tại thì `node.next.prev = tail`;
   - `node.next = child`, `child.prev = node`, `node.child = null`.
3. `node = node.next` rồi lặp lại.
4. Trả `head`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một số lần cố định.
- **Bộ nhớ:** O(1) thêm (bản đệ quy hoặc dùng ngăn xếp cần O(độ sâu)).

### Sau bài này bạn nên biết

- Nhìn cấu trúc "con + kế tiếp" như **cây nhị phân xoay**: nhiều bài danh sách nhiều tầng thực chất là duyệt tiền thứ tự.
- Mẹo **"chèn ngay, khỏi nhớ"**: thay ngăn xếp bằng việc sửa cấu trúc sao cho phần việc còn lại nằm sẵn trên đường đi.
- Với danh sách liên kết đôi, mọi lần nối đều có **hai** con trỏ cần sửa; bộ kiểm thử của repo kiểm tra từng `prev` và báo lỗi nếu còn `child` nào chưa xóa.
- Cẩn thận trường hợp nút có con nằm ở **cuối** danh sách (`node.next` là `null`) và danh sách rỗng.

### Bài nâng cao gợi ý

- [114. Flatten Binary Tree to Linked List](13-cay-nhi-phan.md#p0114): làm phẳng cây nhị phân thành danh sách theo tiền thứ tự, cùng mẹo nối tại chỗ với bộ nhớ O(1).
- [341. Flatten Nested List Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0341): làm phẳng cấu trúc lồng nhau nhưng theo kiểu lười, dùng ngăn xếp.
- [138. Copy List with Random Pointer](#p0138): một bài khác về danh sách có con trỏ phụ, buộc phải giữ đúng mọi liên kết khi sao chép.

### Bài liên quan (cùng tag)

- [114. Flatten Binary Tree to Linked List](13-cay-nhi-phan.md#p0114) (Depth-First Search, Linked List)
- [116. Populating Next Right Pointers in Each Node](13-cay-nhi-phan.md#p0116) (Depth-First Search, Linked List)
- [117. Populating Next Right Pointers in Each Node II](13-cay-nhi-phan.md#p0117) (Depth-First Search, Linked List)
- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146) (Doubly-Linked List, Linked List)
- [432. All O`one Data Structure](15-thiet-ke-cau-truc-du-lieu.md#p0432) (Doubly-Linked List, Linked List)
- [460. LFU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0460) (Doubly-Linked List, Linked List)

---

## <a id="p0445"></a>445. Add Two Numbers II

**Độ khó:** Trung bình · **Tag:** Linked List, Math, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/add-two-numbers-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0445-add-two-numbers-ii/) · **[▶ Xem hoạt hình](../../medium/0445-add-two-numbers-ii/animation.html)**

### Bài toán hỏi gì

Hai số nguyên không âm được lưu dưới dạng danh sách liên kết, mỗi nút một chữ số, **chữ số hàng cao nhất đứng đầu**. Trả về tổng của chúng dưới dạng danh sách cùng định dạng, không đảo ngược danh sách đầu vào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `addTwoNumbers(l1: ListNode, l2: ListNode) → ListNode`

```text
l1 = [7, 2, 4, 3], l2 = [5, 6, 4]
→ [7, 8, 0, 7]

l1 = [2, 4, 3], l2 = [5, 6, 4]
→ [8, 0, 7]

l1 = [0], l2 = [0]
→ [0]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Hai danh sách biểu diễn các số `7243` và `564`. Tổng là `7243 + 564 = 7807`, viết từ hàng cao nhất thành `[7, 8, 0, 7]`.

### Giới hạn

- Số nút của mỗi danh sách nằm trong khoảng `[1, 100]`
- `0 ≤ Node.val ≤ 9`
- Danh sách chắc chắn biểu diễn một số không có số 0 ở đầu

### Cách nghĩ

- **Khác biệt với [2. Add Two Numbers](#p0002):** ở bài đó chữ số hàng đơn vị đứng đầu, nên cộng ngay khi duyệt. Ở đây phép cộng phải bắt đầu từ **cuối** danh sách, mà danh sách liên kết đơn chỉ đi được về phía trước.
- **Cách đơn giản nhất:** đảo hai danh sách, cộng như [2. Add Two Numbers](#p0002), rồi đảo kết quả. Nhưng đề yêu cầu không sửa đầu vào.
- **Câu hỏi đúng:** cấu trúc nào cho ta đọc lại các phần tử **theo thứ tự ngược**? **Ngăn xếp**: đẩy hết chữ số vào, lấy ra sẽ là từ hàng đơn vị trở lên.
- **Dựng kết quả:** các chữ số của tổng sinh ra theo thứ tự hàng đơn vị trước. Nếu mỗi nút mới được **chèn vào đầu** danh sách kết quả, thì danh sách cuối cùng tự nhiên có hàng cao nhất đứng đầu, không cần đảo thêm lần nào.
- Có thể làm không cần ngăn xếp bằng cách đếm độ dài rồi đệ quy, nhưng đệ quy cũng chính là ngăn xếp ngầm.

### Kiến thức cần có trước

- Cộng hai số theo từng chữ số với biến nhớ, như ở [2. Add Two Numbers](#p0002).
- Ngăn xếp: vào sau ra trước.
- Chèn nút vào đầu danh sách liên kết.

### Ý tưởng và sơ đồ

Với `7243 + 564`:

```mermaid
flowchart LR
    S["s1 = [7,2,4,3]<br/>s2 = [5,6,4]"] --> A["3 + 4 = 7<br/>nhớ 0<br/>kết quả: 7"]
    A --> B["4 + 6 = 10<br/>nhớ 1<br/>kết quả: 0 → 7"]
    B --> C["2 + 5 + 1 = 8<br/>nhớ 0<br/>kết quả: 8 → 0 → 7"]
    C --> D["7 + 0 = 7<br/>kết quả: 7 → 8 → 0 → 7"]
```

Vòng lặp chính:

```mermaid
flowchart TD
    Q{"Còn s1, s2<br/>hoặc carry?"} -- "Không" --> R(["trả về head"])
    Q -- "Có" --> P["total = carry + pop(s1) + pop(s2)<br/>(stack rỗng thì lấy 0)"]
    P --> N["carry = total / 10<br/>node = ListNode(total % 10, head)"]
    N --> H["head = node"]
    H --> Q
```

### Các bước giải

1. Đẩy các chữ số của `l1` vào ngăn xếp `s1`, của `l2` vào `s2`.
2. `head = null`, `carry = 0`.
3. Khi còn chữ số trong một ngăn xếp hoặc còn nhớ: lấy mỗi ngăn xếp một chữ số (rỗng thì 0), cộng với `carry`.
4. Tạo nút mới mang `total % 10`, trỏ tới `head` cũ, rồi đặt làm `head`; cập nhật `carry = total / 10`.
5. Trả về `head`.

### Độ phức tạp

- **Thời gian:** O(m + n).
- **Bộ nhớ:** O(m + n) cho hai ngăn xếp (chưa kể danh sách kết quả).

### Sau bài này bạn nên biết

- Cần duyệt danh sách liên kết đơn **theo chiều ngược** mà không sửa nó → dùng **ngăn xếp** (hoặc đệ quy).
- **Chèn vào đầu** là cách dựng danh sách theo thứ tự ngược với thứ tự sinh ra.
- Bẫy: quên vòng lặp cho phần nhớ cuối cùng, ví dụ `5 + 5` phải ra `1 → 0`.

### Bài nâng cao gợi ý

- [2. Add Two Numbers](#p0002): phiên bản chữ số ngược, nền tảng của bài này.
- [206. Reverse Linked List](#p0206): kỹ thuật đảo danh sách, cách giải thay thế khi được phép sửa đầu vào.
- [234. Palindrome Linked List](#p0234): một bài khác cần đọc danh sách theo chiều ngược.

### Bài liên quan (cùng tag)

- [2816. Double a Number Represented as a Linked List](#p2816) (Linked List, Math, Stack)
- [2. Add Two Numbers](#p0002) (Linked List, Math)
- [114. Flatten Binary Tree to Linked List](13-cay-nhi-phan.md#p0114) (Linked List, Stack)
- [143. Reorder List](#p0143) (Linked List, Stack)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Math, Stack)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Stack)

---

## <a id="p0707"></a>707. Design Linked List

**Độ khó:** Trung bình · **Tag:** Linked List, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/design-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/0707-design-linked-list/) · **[▶ Xem hoạt hình](../../medium/0707-design-linked-list/animation.html)**

### Bài toán hỏi gì

Tự viết một lớp danh sách liên kết hỗ trợ thao tác theo chỉ số: đọc giá trị tại vị trí `index`, chèn vào đầu, chèn vào cuối, chèn trước vị trí `index`, và xóa phần tử tại `index`. Chỉ số không hợp lệ thì đọc trả về `-1`, còn chèn/xóa thì không làm gì.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyLinkedList()
get(index: int) → int
addAtHead(val: int)
addAtTail(val: int)
addAtIndex(index: int, val: int)
deleteAtIndex(index: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyLinkedList()
addAtHead(1)
addAtTail(3)
addAtIndex(1, 2)
get(1) → 2
deleteAtIndex(1)
get(1) → 3
```

### Giải thích ví dụ

Sau hai lệnh đầu, danh sách là `1 → 3`. `addAtIndex(1, 2)` chèn 2 vào trước số 3, thành `1 → 2 → 3`, nên `get(1)` cho `2`. Xóa vị trí 1 thì danh sách trở lại `1 → 3`, lúc này `get(1)` cho `3`.

### Giới hạn

- `0 ≤ index, val ≤ 1000`
- Không được dùng thư viện LinkedList có sẵn
- Có tối đa `2000` lệnh gọi `get`, `addAtHead`, `addAtTail`, `addAtIndex` và `deleteAtIndex`

### Cách nghĩ

- Bài không có "thuật toán" khó; cái khó là **viết đúng** với ít trường hợp đặc biệt nhất. Cách viết ngây thơ thường có một rừng `if`: danh sách rỗng, chèn vào đầu (phải đổi `head`), xóa phần tử đầu, xóa phần tử cuối...
- **Câu hỏi then chốt:** vì sao chèn/xóa ở đầu lại đặc biệt? Vì phần tử đầu **không có nút đứng trước**, còn mọi phần tử khác thì có. Nếu ta thêm một nút giả (**sentinel**, dummy) đứng trước vị trí 0, thì **mọi** vị trí đều có nút đứng trước, và mọi thao tác chèn/xóa trở thành cùng một đoạn code: "đi tới nút đứng trước `index`, sửa một con trỏ".
- Công cụ thứ hai là biến **size**. Có nó, kiểm tra chỉ số hợp lệ là O(1), không phải đi hết danh sách để biết độ dài, và `addAtTail(val)` chỉ là `addAtIndex(size, val)`.
- Chú ý ranh giới khác nhau: đọc/xóa cần `0 <= index < size`, nhưng chèn cho phép `index == size` (nghĩa là thêm vào cuối).

### Kiến thức cần có trước

- Nút danh sách liên kết đơn: giá trị và con trỏ `next` ([2. Add Two Numbers](#p0002), [21. Merge Two Sorted Lists](#p0021)).
- Kỹ thuật nút giả ở đầu danh sách ([19. Remove Nth Node From End of List](#p0019), [203. Remove Linked List Elements](#p0203)).

### Ý tưởng và sơ đồ

Mọi thao tác đều quy về một hàm phụ `before(index)`: đi từ nút giả `index` bước.

```mermaid
flowchart LR
    D["dummy"] --> A["1<br/>chỉ số 0"] --> B["3<br/>chỉ số 1"] --> N(["null"])
    P["before(1) = nút 1"] -.-> A
```

Chèn 2 vào chỉ số 1 (`addAtIndex(1, 2)`): `prev = before(1)`, nút mới trỏ tới `prev.next`, rồi `prev.next` trỏ tới nút mới. Thứ tự hai lệnh này quan trọng: làm ngược sẽ mất phần đuôi danh sách.

```mermaid
flowchart LR
    D["dummy"] --> A["1 (prev)"]
    A -- "bước 2: prev.next = nút mới" --> X["2 (nút mới)"]
    X -- "bước 1: nút mới.next = prev.next" --> B["3"]
    B --> N(["null"])
```

Xóa tại chỉ số 1 thì ngược lại: `prev.next = prev.next.next`, nút bị bỏ qua sẽ được bộ thu gom rác dọn.

### Các bước giải

1. Lưu một nút giả `dummy` và `size = 0`.
2. `before(index)`: bắt đầu từ `dummy`, đi `index` bước theo `next`.
3. `get(index)`: nếu `0 <= index < size` trả về `before(index).next.val`, ngược lại `-1`.
4. `addAtIndex(index, val)`: nếu `0 <= index <= size`, chèn nút mới sau `before(index)` và tăng `size`.
5. `addAtHead(val)` = `addAtIndex(0, val)`; `addAtTail(val)` = `addAtIndex(size, val)`.
6. `deleteAtIndex(index)`: nếu `0 <= index < size`, bỏ qua nút sau `before(index)` và giảm `size`.

### Độ phức tạp

- **Thời gian:** O(index) mỗi thao tác, nên `addAtTail` là O(n). Giữ thêm con trỏ `tail` (hoặc dùng danh sách liên kết đôi và đi từ phía gần hơn) sẽ đưa hai đầu về O(1).
- **Bộ nhớ:** O(n) cho các nút.

### Sau bài này bạn nên biết

- **Nút giả** xóa bỏ trường hợp đặc biệt "không có nút đứng trước". Đây là thói quen nên có trong mọi bài sửa danh sách liên kết.
- Giữ **kích thước** riêng giúp kiểm tra ranh giới O(1) và tránh đi hết danh sách.
- Viết một hàm phụ chung (`before`) rồi xây mọi thao tác trên nó giúp code ngắn và ít lỗi.
- Ranh giới chèn (`<= size`) khác ranh giới đọc/xóa (`< size`): sai một ký tự là lỗi lệch một (off-by-one).

### Bài nâng cao gợi ý

- [206. Reverse Linked List](#p0206): thao tác con trỏ cơ bản nhất, cần nắm chắc thứ tự gán.
- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146): danh sách liên kết đôi với hai nút giả, kết hợp bảng băm.
- [641. Design Circular Deque](15-thiet-ke-cau-truc-du-lieu.md#p0641): thiết kế hàng đợi hai đầu với thêm/xóa O(1) ở cả hai phía.
- [19. Remove Nth Node From End of List](#p0019): xóa phần tử thứ n từ cuối, dùng nút giả và hai con trỏ.

### Bài liên quan (cùng tag)

- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146) (Design, Linked List)
- [355. Design Twitter](15-thiet-ke-cau-truc-du-lieu.md#p0355) (Design, Linked List)
- [432. All O`one Data Structure](15-thiet-ke-cau-truc-du-lieu.md#p0432) (Design, Linked List)
- [460. LFU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0460) (Design, Linked List)
- [622. Design Circular Queue](15-thiet-ke-cau-truc-du-lieu.md#p0622) (Design, Linked List)
- [641. Design Circular Deque](15-thiet-ke-cau-truc-du-lieu.md#p0641) (Design, Linked List)

---

## <a id="p0725"></a>725. Split Linked List in Parts

**Độ khó:** Trung bình · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/split-linked-list-in-parts/) · [Lời giải 4 ngôn ngữ](../../medium/0725-split-linked-list-in-parts/) · **[▶ Xem hoạt hình](../../medium/0725-split-linked-list-in-parts/animation.html)**

### Bài toán hỏi gì

Chia một danh sách liên kết thành `k` đoạn liên tiếp sao cho kích thước các đoạn chênh nhau không quá 1 và các đoạn lớn đứng trước. Nếu danh sách ngắn hơn `k` thì các đoạn cuối là rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `splitListToParts(head: ListNode, k: int) → ListNode[]`

```text
head = [1, 2, 3], k = 5
→ [[1], [2], [3], [], []]

head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], k = 3
→ [[1, 2, 3, 4], [5, 6, 7], [8, 9, 10]]

head = [], k = 3
→ [[], [], []]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Ở ví dụ thứ hai, 10 nút chia thành 3 đoạn: mỗi đoạn 3 nút thì còn dư 1, phần dư dồn cho đoạn đầu nên kích thước là 4, 3, 3. Ở ví dụ đầu, chỉ có 3 nút cho 5 đoạn nên hai đoạn cuối rỗng.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[0, 1000]`
- `0 ≤ Node.val ≤ 1000`
- `1 ≤ k ≤ 50`

### Cách nghĩ

- Bài này không có "thuật toán khó", cái khó là **xác định kích thước trước rồi mới cắt**. Nếu vừa đi vừa đoán thì không biết đoạn nào phải dài hơn.
- **Quan sát:** với độ dài L, chia đều được `size = L // k` nút mỗi đoạn, còn dư `extra = L % k` nút. Để chênh lệch không quá 1 và đoạn lớn đứng trước, chỉ có một cách: **`extra` đoạn đầu mỗi đoạn thêm 1 nút**. Kích thước được quyết định hoàn toàn trước khi cắt.
- Vậy cần hai lượt: một lượt **đếm** độ dài, một lượt **cắt**. Cắt nghĩa là tới nút cuối của mỗi đoạn thì đặt `next = null`, nhớ giữ lại nút kế tiếp để bắt đầu đoạn sau.
- Ta tái sử dụng chính các nút của danh sách, không tạo nút mới.

### Kiến thức cần có trước

- Duyệt và cắt danh sách liên kết ([2. Add Two Numbers](#p0002), [19. Remove Nth Node From End of List](#p0019)).
- Phép chia lấy thương và dư.

### Ý tưởng và sơ đồ

`L = 10`, `k = 3`: `size = 3`, `extra = 1`, nên kích thước là 4, 3, 3.

```mermaid
flowchart LR
    subgraph P1["Đoạn 1 (4 nút)"]
        A1["1"] --> A2["2"] --> A3["3"] --> A4["4"]
    end
    subgraph P2["Đoạn 2 (3 nút)"]
        B1["5"] --> B2["6"] --> B3["7"]
    end
    subgraph P3["Đoạn 3 (3 nút)"]
        C1["8"] --> C2["9"] --> C3["10"]
    end
    A4 -. "cắt" .-> B1
    B3 -. "cắt" .-> C1
```

Khi `L < k` (ví dụ `[1, 2, 3]`, `k = 5`): `size = 0`, `extra = 3`, ba đoạn đầu mỗi đoạn một nút, hai đoạn sau rỗng.

```mermaid
flowchart TD
    S["Đếm L<br/>size = L // k, extra = L % k"] --> F["i = 0"]
    F --> H["parts[i] = node hiện tại<br/>len = size + (i < extra ? 1 : 0)"]
    H --> W["Đi len - 1 bước"]
    W --> C{"node khác rỗng<br/>và len > 0?"}
    C -- "Có" --> X["nxt = node.next<br/>node.next = null<br/>node = nxt"] --> N["i += 1"]
    C -- "Không" --> N
    N --> Q{"i < k?"}
    Q -- "Có" --> H
    Q -- "Không" --> R(["Trả về parts"])
```

### Các bước giải

1. Đếm độ dài L.
2. Tính `size = L // k`, `extra = L % k`.
3. Với `i` từ 0 tới k-1: ghi nút hiện tại làm đầu đoạn; tính `len = size + (1 nếu i < extra)`; tiến `len - 1` bước; nếu đoạn không rỗng thì cắt `next` và chuyển sang nút kế.
4. Trả về mảng `k` đầu đoạn (đoạn rỗng là null).

### Độ phức tạp

- **Thời gian:** O(L + k).
- **Bộ nhớ:** O(k) cho mảng kết quả; không tạo nút mới.

### Sau bài này bạn nên biết

- Nhiều bài danh sách liên kết trở nên dễ khi bạn **đếm độ dài trước**.
- Công thức "chia đều, `L % k` phần đầu nhận thêm một" dùng được ở mọi bài chia việc cân bằng.
- Khi cắt, luôn **lưu `next` trước khi đặt về null**, nếu không sẽ mất phần còn lại.
- Đoạn rỗng là `null` chứ không phải một nút giả; khi `L < k`, vòng cắt phải bỏ qua các đoạn có độ dài 0.

### Bài nâng cao gợi ý

- [61. Rotate List](#p0061): cũng đếm độ dài trước rồi cắt và nối lại danh sách.
- [86. Partition List](#p0086): tách danh sách thành hai phần theo giá trị rồi nối.
- [328. Odd Even Linked List](#p0328): tách theo vị trí chẵn lẻ, giữ nguyên nút.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p0817"></a>817. Linked List Components

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/linked-list-components/) · [Lời giải 4 ngôn ngữ](../../medium/0817-linked-list-components/) · **[▶ Xem hoạt hình](../../medium/0817-linked-list-components/animation.html)**

### Bài toán hỏi gì

Một danh sách liên kết chứa các giá trị khác nhau, và ta được cho một tập con các giá trị đó. Đếm số nhóm lớn nhất gồm các giá trị trong tập con nằm **liền nhau** trong danh sách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numComponents(head: ListNode, nums: int[]) → int`

```text
head = [0, 1, 2, 3], nums = [0, 1, 3]
→ 2

head = [0, 1, 2, 3, 4], nums = [0, 3, 1, 4]
→ 2

head = [0], nums = [0]
→ 1
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Trong danh sách `0 → 1 → 2 → 3`, hai giá trị 0 và 1 đứng liền nhau nên tạo thành một nhóm. Số 2 không thuộc `nums` nên ngắt mạch, và 3 đứng riêng thành nhóm thứ hai.

### Giới hạn

- Số nút của danh sách liên kết là `n`
- `1 ≤ n ≤ 10⁴`
- `0 ≤ Node.val < n`
- Các giá trị `Node.val` đôi một khác nhau
- `1 ≤ nums.length ≤ n`
- `0 ≤ nums[i] < n`
- Các giá trị trong `nums` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** dựng đồ thị nối hai giá trị kề nhau trong danh sách nếu cả hai thuộc tập con, rồi đếm thành phần liên thông bằng DFS hoặc Union-Find. Đúng, nhưng quá nặng cho một cấu trúc chỉ có một chiều.
- **Quan sát then chốt:** danh sách là một đường thẳng, nên "thành phần liên thông" chỉ là các **đoạn chạy liên tiếp** các nút được chọn. Đếm số đoạn chạy thì không cần dựng gì cả: mỗi đoạn có đúng **một điểm kết thúc**, là nút được chọn mà nút kế tiếp không được chọn (hoặc không tồn tại).
- Cách khác tương đương là đếm **điểm bắt đầu**; đếm điểm kết thúc tiện hơn vì khi đứng ở một nút ta nhìn được nút sau, còn nút trước thì không.
- Để hỏi "giá trị này có được chọn không" trong O(1), đưa tập con vào **bảng băm**.

### Kiến thức cần có trước

- Duyệt danh sách liên kết, như trong [83. Remove Duplicates from Sorted List](#p0083).
- Tập băm (`set`, `Set`, `HashSet`) cho truy vấn thành viên O(1).
- Khái niệm thành phần liên thông, ví dụ [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200).

### Ý tưởng và sơ đồ

Danh sách `0 → 1 → 2 → 3 → 4`, tập con `{0, 1, 3, 4}`. Nhãn ghi rõ nút nào được chọn và điểm kết thúc nào được đếm:

```mermaid
flowchart LR
    N0["0: chọn"] --> N1["1: chọn<br/>sau là 2 (không chọn)<br/>kết thúc, đếm 1"]
    N1 --> N2["2: không chọn"]
    N2 --> N3["3: chọn"]
    N3 --> N4["4: chọn<br/>sau là null<br/>kết thúc, đếm 2"]
```

Quy tắc đếm tại mỗi nút:

```mermaid
flowchart TD
    V["Nút hiện tại"] --> Q1{"val trong tập?"}
    Q1 -- "Không" --> S["Bỏ qua"]
    Q1 -- "Có" --> Q2{"next null hoặc<br/>next.val không trong tập?"}
    Q2 -- "Có" --> C(["count += 1"])
    Q2 -- "Không" --> S
```

### Các bước giải

1. Đưa các giá trị của tập con vào tập băm `wanted`.
2. Duyệt danh sách từ đầu.
3. Tại mỗi nút, nếu giá trị thuộc `wanted` và nút sau rỗng hoặc không thuộc `wanted`, tăng bộ đếm.
4. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n + m) với n nút và m giá trị trong tập con.
- **Bộ nhớ:** O(m) cho tập băm.

### Sau bài này bạn nên biết

- "Đếm số đoạn liên tiếp thỏa điều kiện" = đếm số **ranh giới** (điểm đầu hoặc điểm cuối của đoạn); không cần lưu đoạn.
- Trên cấu trúc một chiều, đừng vội dùng công cụ đồ thị tổng quát; hãy tận dụng thứ tự sẵn có.
- Mẫu "tập băm làm bộ lọc" giúp biến câu hỏi thành viên thành O(1).

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): tìm đoạn liên tiếp dài nhất trong tập số, cũng dùng ý "chỉ bắt đầu từ điểm đầu đoạn".
- [547. Number of Provinces](14-do-thi-bfs-dfs.md#p0547): thành phần liên thông trên đồ thị tổng quát, cần DFS hoặc Union-Find thật sự.
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): đếm thành phần trên lưới hai chiều.

### Bài liên quan (cùng tag)

- [705. Design HashSet](15-thiet-ke-cau-truc-du-lieu.md#p0705) (Array, Hash Table, Linked List)
- [706. Design HashMap](15-thiet-ke-cau-truc-du-lieu.md#p0706) (Array, Hash Table, Linked List)
- [3217. Delete Nodes From Linked List Present in Array](#p3217) (Array, Hash Table, Linked List)
- [3507. Minimum Pair Removal to Sort Array I](#p3507) (Array, Hash Table, Linked List)
- [3510. Minimum Pair Removal to Sort Array II](#p3510) (Array, Hash Table, Linked List)
- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array, Hash Table)

---

## <a id="p1171"></a>1171. Remove Zero Sum Consecutive Nodes from Linked List

**Độ khó:** Trung bình · **Tag:** Hash Table, Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/1171-remove-zero-sum-consecutive-nodes-from-linked-list/) · **[▶ Xem hoạt hình](../../medium/1171-remove-zero-sum-consecutive-nodes-from-linked-list/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết số nguyên, lặp lại việc cắt bỏ các đoạn nút liên tiếp có tổng bằng 0 cho tới khi không còn đoạn nào như vậy, rồi trả về đầu danh sách còn lại (có thể rỗng). Thứ tự cắt khác nhau có thể cho kết quả khác nhau; kết quả nào hợp lệ cũng được chấp nhận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeZeroSumSublists(head: ListNode) → ListNode`

```text
head = [1, 2, -3, 3, 1]
→ [3, 1]

head = [1, 2, 3, -3, 4]
→ [1, 2, 4]

head = [1, 2, 3, -3, -2]
→ [1]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Ba nút đầu có tổng `1 + 2 - 3 = 0` nên cắt bỏ, còn lại `[3, 1]`. Nếu cắt đoạn `-3, 3` trước thì còn `[1, 2, 1]`, đây cũng là một đáp án hợp lệ.

### Giới hạn

- Danh sách liên kết đã cho có từ `1` đến `1000` nút
- Mỗi nút của danh sách có `-1000 ≤ node.val ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút đầu, cộng dồn sang phải để tìm đoạn tổng 0, cắt đi rồi làm lại từ đầu. Mỗi lượt O(n²), có thể phải làm nhiều lượt.
- **Đổi góc nhìn sang tổng tiền tố:** thêm một nút giả giá trị 0 ở đầu, gọi `P(x)` là tổng từ nút giả tới hết nút `x`. Đoạn từ sau `x` tới hết `y` có tổng 0 **khi và chỉ khi** `P(x) = P(y)`. Câu hỏi "có đoạn tổng 0 không" trở thành "có hai nút cùng tổng tiền tố không", một câu hỏi dành cho **bảng băm**.
- **Câu hỏi then chốt:** nếu một tổng tiền tố xuất hiện ở nhiều nút, nên nhảy tới đâu? Nhảy tới **lần xuất hiện cuối cùng**: toàn bộ khúc giữa lần đầu và lần cuối có tổng 0, bỏ một lần là xong, kể cả các đoạn 0 lồng bên trong.
- Vậy cần hai lượt: lượt 1 ghi lại nút **cuối** cho mỗi tổng tiền tố, lượt 2 đi từ nút giả và nối thẳng mỗi nút tới sau nút cuối có cùng tổng.
- Sau khi nhảy, các nút còn lại có tổng tiền tố đôi một khác nhau (phần bị bỏ có tổng 0 nên tổng tiền tố của nút giữ lại không đổi), nên không còn đoạn tổng 0 nào.

### Kiến thức cần có trước

- Danh sách liên kết và kỹ thuật nút giả (dummy) ở đầu ([2. Add Two Numbers](#p0002), [203. Remove Linked List Elements](#p0203)).
- Tổng tiền tố: tổng một đoạn bằng hiệu hai tổng tiền tố.
- Bảng băm ánh xạ giá trị → đối tượng ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).

### Ý tưởng và sơ đồ

Với `[1, 2, -3, 3, 1]` (thêm nút giả `D` giá trị 0):

```mermaid
flowchart LR
    D["D<br/>P = 0"] --> A["1<br/>P = 1"] --> B["2<br/>P = 3"] --> C["-3<br/>P = 0"] --> E["3<br/>P = 3"] --> F["1<br/>P = 4"]
```

Lượt 1 ghi nút cuối cho mỗi tổng: `0 → -3`, `1 → 1`, `3 → 3` (nút giá trị 3), `4 → 1` (nút cuối). Lượt 2:

```mermaid
flowchart TD
    S["Ở D, tổng 0"] --> J1["last[0] là nút -3<br/>D.next = nút 3"]
    J1 --> S2["Ở nút 3, tổng 3"]
    S2 --> J2["last[3] là chính nút 3<br/>next giữ nguyên"]
    J2 --> S3["Ở nút 1, tổng 4"]
    S3 --> J3["last[4] là chính nó<br/>next = null"]
    J3 --> R(["Kết quả [3, 1]"])
```

Đoạn `1, 2, -3` (tổng 0) bị bỏ chỉ bằng một phép gán. Nếu cắt theo cách khác, bỏ đoạn `-3, 3`, ta được `[1, 2, 1]`, cũng là một đáp án hợp lệ.

### Các bước giải

1. Tạo nút giả `dummy` giá trị 0, trỏ tới `head`.
2. Lượt 1: đi từ `dummy`, cộng dồn `sum`, gán `last[sum] = node` (lần sau ghi đè lần trước).
3. Lượt 2: đi lại từ `dummy` với `sum` mới; tại mỗi nút, cộng `sum` rồi gán `node.next = last[sum].next`, sau đó sang `node.next`.
4. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(n): hai lượt duyệt, mỗi thao tác bảng băm O(1) trung bình.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- **"Hai tổng tiền tố bằng nhau ⇔ đoạn giữa có tổng 0"** là mẫu nền tảng cho rất nhiều bài về đoạn con.
- Ghi **lần xuất hiện cuối** (thay vì đầu) để một phép nhảy xoá được cả khối lớn nhất, gồm các đoạn 0 lồng nhau.
- Nút giả giá trị 0 vừa giúp xoá được cả các nút đầu danh sách, vừa đóng vai tổng tiền tố rỗng.
- Kết quả không duy nhất; khi kiểm thử phải kiểm tra tính chất: là dãy con thu được bằng cách bỏ các khoảng có tổng 0, và không còn đoạn tổng 0 nào.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): đếm đoạn con có tổng k bằng tổng tiền tố và bảng băm.
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525): đổi 0 thành -1 rồi tìm đoạn dài nhất có tổng 0, cùng mẫu tiền tố bằng nhau.
- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974): so tổng tiền tố theo số dư thay vì bằng nhau.
- [82. Remove Duplicates from Sorted List II](#p0082): xoá nút trên danh sách liên kết với nút giả ở đầu.

### Bài liên quan (cùng tag)

- [138. Copy List with Random Pointer](#p0138) (Hash Table, Linked List)
- [141. Linked List Cycle](#p0141) (Hash Table, Linked List)
- [142. Linked List Cycle II](#p0142) (Hash Table, Linked List)
- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146) (Hash Table, Linked List)
- [160. Intersection of Two Linked Lists](#p0160) (Hash Table, Linked List)
- [355. Design Twitter](15-thiet-ke-cau-truc-du-lieu.md#p0355) (Hash Table, Linked List)

---

## <a id="p1290"></a>1290. Convert Binary Number in a Linked List to Integer

**Độ khó:** Dễ · **Tag:** Linked List, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/) · [Lời giải 4 ngôn ngữ](../../easy/1290-convert-binary-number-in-a-linked-list-to-integer/) · **[▶ Xem hoạt hình](../../easy/1290-convert-binary-number-in-a-linked-list-to-integer/animation.html)**

### Bài toán hỏi gì

Một danh sách liên kết đơn chứa các bit 0/1 của một số nhị phân, bit cao nhất ở đầu danh sách. Trả về giá trị thập phân của số đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getDecimalValue(head: ListNode) → int`

```text
head = [1, 0, 1]
→ 5

head = [0]
→ 0

head = [1]
→ 1
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Danh sách đọc thành số nhị phân `101`, có giá trị `4 + 0 + 1 = 5`.

### Giới hạn

- Danh sách liên kết không rỗng
- Số nút không vượt quá `30`
- Giá trị của mỗi nút là `0` hoặc `1`

### Cách nghĩ

- **Cách nghĩ đầu tiên:** bit thứ `i` tính từ cuối có trọng số `2^i`. Muốn biết trọng số của bit đầu tiên thì phải biết **độ dài** danh sách, nên ta đi một lượt để đếm, rồi đi lượt nữa để cộng `bit · 2^(len - 1 - i)`. Hoặc chép ra mảng rồi đi ngược. Đúng, nhưng vòng vèo.
- **Câu hỏi mở khóa:** có cách nào đọc từ trái sang phải mà không cần biết trước độ dài? Hãy nhìn cách ta đọc số thập phân "234": đọc 2, rồi "2 · 10 + 3 = 23", rồi "23 · 10 + 4 = 234". Mỗi chữ số mới làm mọi thứ đã đọc **dịch sang trái một hàng**.
- Với hệ nhị phân, "dịch sang trái một hàng" là nhân 2: `value = value · 2 + bit` (hay `value << 1 | bit`). Đây là **quy tắc Horner**. Chỉ cần một lượt duyệt, không cần biết độ dài.
- Danh sách có tối đa 30 nút nên giá trị nằm gọn trong số nguyên 32 bit có dấu.

### Kiến thức cần có trước

- Duyệt danh sách liên kết đơn từ đầu tới cuối: [2. Add Two Numbers](#p0002), [21. Merge Two Sorted Lists](#p0021).
- Hệ nhị phân: giá trị của một dãy bit và phép dịch trái.
- Bài cộng số nhị phân dạng chuỗi: [67. Add Binary](04-xu-ly-chuoi.md#p0067).

### Ý tưởng và sơ đồ

Vết chạy với danh sách `1 → 0 → 1`:

```mermaid
flowchart LR
    S["value = 0"] --> A["bit 1<br/>0·2 + 1 = 1"]
    A --> B["bit 0<br/>1·2 + 0 = 2"]
    B --> C["bit 1<br/>2·2 + 1 = 5"]
    C --> R(["Trả về 5"])
```

Hai cách tư duy về cùng một con số:

```mermaid
flowchart TD
    P["Cách trọng số:<br/>1·4 + 0·2 + 1·1<br/>cần biết độ dài trước"] --> V(["5"])
    H["Cách Horner:<br/>((0·2 + 1)·2 + 0)·2 + 1<br/>đọc lần lượt, không cần độ dài"] --> V
```

Hai biểu thức bằng nhau vì khai triển Horner chính là nhóm lại tổng trọng số: mỗi lần nhân 2 đẩy tất cả bit đã đọc lên một bậc lũy thừa.

### Các bước giải

1. Đặt `value = 0`.
2. Với mỗi nút từ đầu danh sách: `value = value · 2 + node.val`.
3. Trả về `value`.

### Độ phức tạp

- **Thời gian:** O(n) với n là số nút, mỗi nút xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Quy tắc Horner**: đọc một số từ chữ số cao xuống thấp bằng `value = value · base + digit`; dùng cho mọi cơ số, cho cả việc chuyển chuỗi thành số (như [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008)) và tính giá trị đa thức.
- Khi dữ liệu đến tuần tự và không biết trước độ dài, hãy tìm cách cập nhật lời giải **tăng dần** thay vì cần nhìn toàn bộ.
- Với danh sách dài hơn (hơn 31 bit), cần số nguyên lớn hơn hoặc lấy modulo sau mỗi bước.

### Bài nâng cao gợi ý

- [2. Add Two Numbers](#p0002): cộng hai số lưu trong danh sách liên kết, chữ số thấp ở đầu, xử lý số nhớ.
- [67. Add Binary](04-xu-ly-chuoi.md#p0067): cộng hai số nhị phân dạng chuỗi.
- [206. Reverse Linked List](#p0206): đảo danh sách, kỹ thuật cần khi bit thấp lại nằm ở đầu.
- [1009. Complement of Base 10 Integer](05-toan-va-bit.md#p1009): một bài thao tác bit khác trên biểu diễn nhị phân của số.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Math)
- [382. Linked List Random Node](19-ngau-nhien-va-lay-mau.md#p0382) (Linked List, Math)
- [445. Add Two Numbers II](#p0445) (Linked List, Math)
- [2807. Insert Greatest Common Divisors in Linked List](#p2807) (Linked List, Math)
- [2816. Double a Number Represented as a Linked List](#p2816) (Linked List, Math)
- [7. Reverse Integer](05-toan-va-bit.md#p0007) (Math)

---

## <a id="p1669"></a>1669. Merge In Between Linked Lists

**Độ khó:** Trung bình · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-in-between-linked-lists/) · [Lời giải 4 ngôn ngữ](../../medium/1669-merge-in-between-linked-lists/) · **[▶ Xem hoạt hình](../../medium/1669-merge-in-between-linked-lists/animation.html)**

### Bài toán hỏi gì

Cho hai danh sách liên kết. Hãy cắt bỏ đoạn nút từ vị trí `a` đến vị trí `b` (đánh số từ 0) của danh sách thứ nhất, rồi lắp nguyên danh sách thứ hai vào chỗ trống đó. Trả về đầu của danh sách thứ nhất sau khi ghép.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mergeInBetween(list1: ListNode, a: int, b: int, list2: ListNode) → ListNode`

```text
list1 = [10, 1, 13, 6, 9, 5]
a = 3
b = 4
list2 = [1000000, 1000001, 1000002]
→ [10, 1, 13, 1000000, 1000001, 1000002, 5]

list1 = [0, 1, 2, 3, 4, 5, 6]
a = 2
b = 5
list2 = [1000000, 1000001, 1000002, 1000003, 1000004]
→ [0, 1, 1000000, 1000001, 1000002, 1000003, 1000004, 6]

list1 = [1, 2, 3], a = 1, b = 1, list2 = [7]
→ [1, 7, 3]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Các nút ở vị trí 3 và 4 của `list1` mang giá trị 6 và 9 bị cắt bỏ. Ba nút của `list2` lấp vào chỗ đó, nằm giữa nút 13 và nút 5.

### Giới hạn

- `3 ≤ list1.length ≤ 10⁴`
- `1 ≤ a ≤ b < list1.length - 1`
- `1 ≤ list2.length ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** chép hết giá trị ra mảng, cắt ghép mảng, rồi dựng lại danh sách mới. Đúng, nhưng tốn O(n + m) bộ nhớ và bỏ phí ưu điểm lớn nhất của danh sách liên kết: nối lại chỉ cần đổi con trỏ.
- **Câu hỏi then chốt:** để "khâu" một đoạn mới vào giữa, ta thực sự cần chạm vào những nút nào? Chỉ có **hai mối nối**: nút đứng ngay trước chỗ cắt (chỉ số `a - 1`) và nút đứng ngay sau chỗ cắt (chỉ số `b + 1`). Các nút bị cắt không cần xóa từng cái; chỉ cần không còn con trỏ nào trỏ tới chúng.
- **Phía danh sách thứ hai** cũng chỉ có hai đầu quan trọng: đầu (để nối vào `before`) và đuôi (để nối sang `after`). Muốn có đuôi thì phải đi hết danh sách thứ hai một lần.
- Vì đề đảm bảo `a ≥ 1`, nút `before` luôn tồn tại và đầu danh sách thứ nhất không bao giờ đổi, nên không cần nút giả (dummy).

### Kiến thức cần có trước

- Danh sách liên kết đơn: duyệt bằng con trỏ, đổi `next` để nối lại ([21. Merge Two Sorted Lists](#p0021), [206. Reverse Linked List](#p0206)).
- Kỹ năng đếm bước chính xác để đứng đúng nút thứ `k` (dễ sai lệch một đơn vị).

### Ý tưởng và sơ đồ

Ví dụ `list1 = 10 → 1 → 13 → 6 → 9 → 5`, `a = 3`, `b = 4`, `list2 = X → Y → Z`. Đoạn bị cắt là `6 → 9`; `before` là nút `13` (chỉ số 2), `after` là nút `5` (chỉ số 5).

```mermaid
flowchart LR
    N0["10"] --> N1["1"] --> N2["13<br/>(before)"]
    N2 -. "bỏ" .-> N3["6"] --> N4["9"] -. "bỏ" .-> N5["5<br/>(after)"]
    N2 == "nối mới" ==> X["X"] --> Y["Y"] --> Z["Z<br/>(đuôi list2)"]
    Z == "nối mới" ==> N5
```

Chỉ có đúng hai con trỏ bị sửa (hai mũi tên đậm). Thứ tự thao tác cũng quan trọng: phải tìm `after` **trước** khi đổi `before.next`, nếu không ta sẽ mất đường đi tới phần còn lại của danh sách thứ nhất.

```mermaid
flowchart TD
    S["Đi a - 1 bước từ đầu: được before"] --> T["Đi tiếp b - a + 2 bước: được after"]
    T --> U["before.next = đầu list2"]
    U --> V["Đi tới đuôi list2"]
    V --> W["đuôi.next = after"]
    W --> R(["Trả về list1"])
```

### Các bước giải

1. Từ đầu `list1`, đi `a - 1` bước để tới `before`.
2. Từ `before`, đi thêm `b - a + 2` bước để tới `after` (chỉ số `b + 1`).
3. Gán `before.next = list2`.
4. Đi đến nút cuối của `list2`, gán `next` của nó bằng `after`.
5. Trả về `list1`.

### Độ phức tạp

- **Thời gian:** O(n + m): đi tới vị trí `b + 1` trong danh sách thứ nhất và đi hết danh sách thứ hai.
- **Bộ nhớ:** O(1): chỉ đổi con trỏ, không tạo nút mới.

### Sau bài này bạn nên biết

- Thao tác "cắt và ghép" trên danh sách liên kết quy về việc tìm **các mối nối** và đổi đúng vài con trỏ.
- Luôn lưu lại nút "phía sau" trước khi ghi đè `next`, nếu không sẽ mất phần còn lại của danh sách.
- Đếm bước: muốn đứng ở chỉ số `k` thì từ đầu đi `k` bước; muốn từ chỉ số `a - 1` tới chỉ số `b + 1` thì đi `b - a + 2` bước. Hãy thử tay với một ví dụ nhỏ để chắc không lệch một.
- Nếu chỗ cắt có thể bắt đầu từ nút đầu tiên, hãy dùng nút giả để khỏi phải xử lý riêng trường hợp đổi đầu danh sách.

### Bài nâng cao gợi ý

- [92. Reverse Linked List II](#p0092): cũng tìm hai mối nối quanh một đoạn, nhưng phải đảo ngược đoạn giữa.
- [25. Reverse Nodes in k-Group](#p0025): lặp lại thao tác cắt, đảo và khâu lại theo từng nhóm `k` nút.
- [19. Remove Nth Node From End of List](#p0019): tìm nút đứng trước nút cần xóa, đếm từ cuối danh sách bằng hai con trỏ.
- [1721. Swapping Nodes in a Linked List](#p1721): định vị hai nút theo vị trí từ đầu và từ cuối rồi hoán đổi.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p1721"></a>1721. Swapping Nodes in a Linked List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/swapping-nodes-in-a-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/1721-swapping-nodes-in-a-linked-list/) · **[▶ Xem hoạt hình](../../medium/1721-swapping-nodes-in-a-linked-list/animation.html)**

### Bài toán hỏi gì

Cho đầu một danh sách liên kết đơn và số `k`. Hoán đổi giá trị của nút thứ `k` tính từ đầu và nút thứ `k` tính từ cuối, rồi trả về đầu danh sách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `swapNodes(head: ListNode, k: int) → ListNode`

```text
head = [1, 2, 3, 4, 5], k = 2
→ [1, 4, 3, 2, 5]

head = [7, 9, 6, 6, 7, 8, 3, 0, 9, 5], k = 5
→ [7, 9, 6, 6, 8, 7, 3, 0, 9, 5]

head = [1], k = 1
→ [1]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Nút thứ 2 từ đầu có giá trị 2, nút thứ 2 từ cuối có giá trị 4. Đổi hai giá trị này cho nhau được `[1, 4, 3, 2, 5]`, các nút khác giữ nguyên.

### Giới hạn

- Số nút của danh sách là `n`
- `1 ≤ k ≤ n ≤ 10⁵`
- `0 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Ngây thơ:** đi một lượt để đếm độ dài `L`, rồi đi lượt nữa tới nút thứ `k` và nút thứ `L - k + 1`. Vẫn O(n), nhưng cần hai lượt và phải biết độ dài.
- **Câu hỏi then chốt:** *làm sao tìm nút thứ `k` từ cuối mà không biết độ dài?* Dùng **hai con trỏ cách nhau cố định**. Đặt `runner` ở nút thứ `k` từ đầu và `back` ở đầu danh sách, cho cả hai cùng tiến. Khi `runner` tới nút cuối, `back` cách cuối đúng `k - 1` nút, tức là nút thứ `k` từ cuối.
- Nút thứ `k` từ đầu chính là vị trí xuất phát của `runner`, nên ta giữ lại nó làm `front`.
- **Đổi giá trị hay đổi liên kết?** Đề chỉ cần kết quả có các giá trị đúng chỗ, nên hoán đổi `val` là đủ, tránh mọi rắc rối khi hai nút kề nhau hoặc trùng nhau.

### Kiến thức cần có trước

- Danh sách liên kết đơn và cách duyệt.
- Kỹ thuật hai con trỏ cách nhau `k`, xem [19. Remove Nth Node From End of List](#p0019).

### Ý tưởng và sơ đồ

Với `1 → 2 → 3 → 4 → 5`, `k = 2`:

```mermaid
flowchart TD
    S["front đi 1 bước: front = 2<br/>runner = 2, back = 1"] --> M1["Tiến cùng nhau: runner = 3, back = 2"]
    M1 --> M2["runner = 4, back = 3"]
    M2 --> M3["runner = 5 (nút cuối), back = 4"]
    M3 --> W["Đổi giá trị front (2) và back (4)"]
    W --> R(["1 → 4 → 3 → 2 → 5"])
```

Khoảng cách giữa hai con trỏ là bất biến:

```mermaid
flowchart LR
    B["back"] -- "luôn cách k - 1 nút" --> RN["runner"]
    RN -- "runner ở cuối" --> K["back là nút thứ k từ cuối"]
```

Nếu danh sách có độ dài lẻ và `k` trỏ đúng giữa, `front` và `back` là cùng một nút, phép đổi không làm gì, vẫn đúng.

### Các bước giải

1. Cho `front` đi từ đầu `k - 1` bước.
2. Đặt `runner = front`, `back = head`; trong khi `runner.next` tồn tại, tiến cả hai.
3. Đổi `front.val` và `back.val`; trả về `head`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ vài con trỏ.

### Sau bài này bạn nên biết

- **Hai con trỏ cách nhau cố định** tìm nút thứ `k` từ cuối trong một lượt.
- Khi đề cho phép, đổi **giá trị** đơn giản hơn nhiều so với đổi **liên kết**.
- Kiểm tra trường hợp biên: danh sách một nút, `k = 1`, `k = n`, hai vị trí trùng nhau.

### Bài nâng cao gợi ý

- [19. Remove Nth Node From End of List](#p0019): xóa nút thứ `n` từ cuối, cùng kỹ thuật hai con trỏ.
- [24. Swap Nodes in Pairs](#p0024): đổi chỗ từng cặp nút bằng cách nối lại liên kết, không đổi giá trị.
- [61. Rotate List](#p0061): xoay danh sách, cần tìm nút thứ `k` từ cuối.
- [876. Middle of the Linked List](02-hai-con-tro.md#p0876): hai con trỏ nhanh chậm tìm nút giữa.

### Bài liên quan (cùng tag)

- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)
- [86. Partition List](#p0086) (Linked List, Two Pointers)
- [141. Linked List Cycle](#p0141) (Linked List, Two Pointers)
- [142. Linked List Cycle II](#p0142) (Linked List, Two Pointers)

---

## <a id="p2058"></a>2058. Find the Minimum and Maximum Number of Nodes Between Critical Points

**Độ khó:** Trung bình · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/) · [Lời giải 4 ngôn ngữ](../../medium/2058-find-the-minimum-and-maximum-number-of-nodes-between-critical-points/) · **[▶ Xem hoạt hình](../../medium/2058-find-the-minimum-and-maximum-number-of-nodes-between-critical-points/animation.html)**

### Bài toán hỏi gì

Trong một danh sách liên kết, một nút (có cả nút trước và nút sau) là **điểm tới hạn** nếu nó là đỉnh cục bộ (lớn hơn hẳn hai bên) hoặc đáy cục bộ (nhỏ hơn hẳn hai bên). Trả về khoảng cách nhỏ nhất và lớn nhất giữa hai điểm tới hạn khác nhau, hoặc `[-1, -1]` nếu có ít hơn hai điểm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `nodesBetweenCriticalPoints(head: ListNode) → int[]`

```text
head = [3, 1]
→ [-1, -1]

head = [5, 3, 1, 2, 5, 1, 2]
→ [1, 3]

head = [1, 3, 2, 2, 3, 2, 2, 2, 7]
→ [3, 3]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Ở ví dụ thứ hai, `[5, 3, 1, 2, 5, 1, 2]` có đáy ở nút thứ 3 (giá trị 1), đỉnh ở nút thứ 5 (giá trị 5) và đáy ở nút thứ 6 (giá trị 1). Khoảng cách nhỏ nhất là `6 - 5 = 1`, lớn nhất là `6 - 3 = 3`. Ví dụ đầu chỉ có hai nút, không nút nào có đủ hai bên, nên trả về `[-1, -1]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[2, 10⁵]`
- `1 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** gom tất cả chỉ số tới hạn vào một mảng, rồi xét mọi cặp: O(k²) với k điểm tới hạn. Hoặc gom xong rồi mới tính: tốn O(k) bộ nhớ.
- **Câu hỏi then chốt cho khoảng cách lớn nhất:** cặp nào xa nhau nhất? Chắc chắn là **điểm tới hạn đầu tiên và cuối cùng**. Vậy chỉ cần nhớ chỉ số đầu tiên.
- **Câu hỏi then chốt cho khoảng cách nhỏ nhất:** cặp gần nhất có thể "nhảy cóc" qua một điểm khác không? Không: nếu giữa hai điểm có điểm thứ ba, thì một trong hai đoạn con còn ngắn hơn. Vậy cặp gần nhất luôn là **hai điểm liên tiếp**, chỉ cần nhớ điểm tới hạn trước đó.
- Danh sách liên kết chỉ đi tới được, nên ta trượt một "cửa sổ" ba nút `prev, cur, next` để kiểm tra đỉnh/đáy, đồng thời đếm chỉ số. Tất cả trong một lượt, O(1) bộ nhớ.

### Kiến thức cần có trước

- Duyệt danh sách liên kết với nhiều con trỏ, như ở [2. Add Two Numbers](#p0002) hoặc [19. Remove Nth Node From End of List](#p0019).
- Khái niệm cực trị cục bộ (đỉnh, đáy) với so sánh **nghiêm ngặt**.

### Ý tưởng và sơ đồ

Với danh sách `5 → 3 → 1 → 2 → 5 → 1 → 2` (chỉ số bắt đầu từ 0):

```mermaid
flowchart LR
    N0["0: 5"] --> N1["1: 3"] --> N2["2: 1<br/>ĐÁY"] --> N3["3: 2"] --> N4["4: 5<br/>ĐỈNH"] --> N5["5: 1<br/>ĐÁY"] --> N6["6: 2"]
```

Điểm tới hạn ở chỉ số 2, 4, 5. Khoảng cách nhỏ nhất là giữa hai điểm liên tiếp gần nhau nhất (4 và 5: 1), lớn nhất là đầu với cuối (5 - 2 = 3). Đáp án `[1, 3]`.

Cách cập nhật khi gặp một điểm tới hạn mới:

```mermaid
flowchart TD
    S["Cửa sổ prev, cur, next<br/>index là chỉ số của cur"] --> Q{"cur là đỉnh hoặc đáy?"}
    Q -- "Không" --> M["Trượt cửa sổ, index + 1"]
    Q -- "Có" --> F{"first == -1?"}
    F -- "Có" --> SF["first = index"]
    F -- "Không" --> SM["minGap = min(minGap, index - last)"]
    SF --> SL["last = index"]
    SM --> SL
    SL --> M
    M --> S
```

Cuối cùng, nếu `first == last` (không có điểm nào hoặc chỉ có một), trả về `[-1, -1]`; ngược lại trả về `[minGap, last - first]`.

### Các bước giải

1. Đặt `first = last = -1`, `minGap = vô cùng`; `prev = head`, `cur = head.next`, `index = 1`.
2. Khi `cur` và `cur.next` còn tồn tại: kiểm tra `cur` có lớn hơn hẳn hoặc nhỏ hơn hẳn cả `prev` lẫn `cur.next`.
3. Nếu có: lần đầu thì gán `first = index`; các lần sau cập nhật `minGap` bằng `index - last`. Luôn gán `last = index`.
4. Trượt cửa sổ sang phải, tăng `index`.
5. Trả về `[-1, -1]` nếu `first == last`, ngược lại `[minGap, last - first]`.

### Độ phức tạp

- **Thời gian:** O(n), duyệt danh sách đúng một lần.
- **Bộ nhớ:** O(1), chỉ vài biến.

### Sau bài này bạn nên biết

- **Cực trị của khoảng cách trên các điểm đã sắp xếp:** lớn nhất là đầu và cuối, nhỏ nhất luôn nằm giữa hai điểm liên tiếp. Nhận xét này giúp bỏ được mảng phụ.
- **Cửa sổ ba nút** là cách tự nhiên để xét "hàng xóm" trên danh sách liên kết.
- Bẫy: các giá trị bằng nhau (`2, 2, 2`) không tạo điểm tới hạn vì so sánh là nghiêm ngặt; nút đầu và nút cuối không bao giờ là điểm tới hạn.
- Dùng `first == last` để phát hiện trường hợp có ít hơn hai điểm là một mẹo gọn.

### Bài nâng cao gợi ý

- [162. Find Peak Element](08-tim-kiem-nhi-phan.md#p0162): Find Peak Element, cũng là bài về đỉnh cục bộ nhưng trên mảng và giải bằng tìm kiếm nhị phân.
- [852. Peak Index in a Mountain Array](08-tim-kiem-nhi-phan.md#p0852): tìm đỉnh của mảng hình núi.
- [876. Middle of the Linked List](02-hai-con-tro.md#p0876): thêm một mẫu duyệt danh sách liên kết với hai con trỏ.
- [1019. Next Greater Node In Linked List](07-ngan-xep.md#p1019): so sánh giá trị giữa các nút, cần ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p2074"></a>2074. Reverse Nodes in Even Length Groups

**Độ khó:** Trung bình · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-nodes-in-even-length-groups/) · [Lời giải 4 ngôn ngữ](../../medium/2074-reverse-nodes-in-even-length-groups/) · **[▶ Xem hoạt hình](../../medium/2074-reverse-nodes-in-even-length-groups/animation.html)**

### Bài toán hỏi gì

Cắt một danh sách liên kết thành các nhóm liên tiếp có kích thước 1, 2, 3, ... (nhóm cuối có thể thiếu). Đảo ngược thứ tự nút trong mọi nhóm có **số nút thực tế** là số chẵn, rồi trả về danh sách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseEvenLengthGroups(head: ListNode) → ListNode`

```text
head = [5, 2, 6, 3, 9, 1, 7, 3, 8, 4]
→ [5, 6, 2, 3, 9, 1, 4, 8, 3, 7]

head = [1, 1, 0, 6]
→ [1, 0, 1, 6]

head = [1, 1, 0, 6, 5]
→ [1, 0, 1, 5, 6]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Danh sách được cắt thành `[5]`, `[2, 6]`, `[3, 9, 1]` và `[7, 3, 8, 4]`. Nhóm 2 nút và nhóm 4 nút có số nút chẵn nên bị đảo thành `[6, 2]` và `[4, 8, 3, 7]`, hai nhóm lẻ giữ nguyên.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 10⁵]`
- `0 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- Bài này không cần ý tưởng thuật toán mới, mà là bài tập **thao tác con trỏ chính xác**. Khung quen thuộc: giữ con trỏ `prev` trỏ vào nút ngay trước nhóm hiện tại, xử lý nhóm, rồi dời `prev` tới cuối nhóm.
- **Cái bẫy:** quyết định đảo hay không dựa vào **độ dài thực tế**, không phải kích thước danh nghĩa. Nhóm cuối danh nghĩa có thể là 5 nhưng chỉ còn 4 nút, và khi đó phải đảo. Vì vậy luôn **đếm trước** số nút của nhóm.
- Đếm xong thì ta cũng đã có luôn nút ngay sau nhóm (`node`). Đảo ngược đoạn bằng ba con trỏ, nhưng bắt đầu chuỗi đảo từ `p = node` thay vì `null`: nút đầu cũ sau khi đảo sẽ tự nối vào phần còn lại của danh sách.
- Sau khi đảo, nút đầu cũ (`first`) trở thành nút cuối của nhóm, nên nó chính là `prev` cho nhóm sau. Nếu không đảo thì chỉ cần đi tiếp `count` bước.
- Nhóm đầu tiên luôn có 1 nút (lẻ) nên ta có thể bắt đầu với `prev = head` và kích thước 2, không cần nút giả.

### Kiến thức cần có trước

- Đảo ngược danh sách liên kết bằng ba con trỏ: [206. Reverse Linked List](#p0206).
- Đảo ngược một đoạn con và nối lại hai đầu: [92. Reverse Linked List II](#p0092).

### Ý tưởng và sơ đồ

Danh sách `5 → 2 → 6 → 3 → 9 → 1 → 7 → 3 → 8 → 4`, các nhóm có kích thước 1, 2, 3, 4:

```mermaid
flowchart LR
    G1["Nhóm 1: [5]<br/>1 nút, giữ"] --> G2["Nhóm 2: [2, 6]<br/>2 nút, đảo thành [6, 2]"]
    G2 --> G3["Nhóm 3: [3, 9, 1]<br/>3 nút, giữ"]
    G3 --> G4["Nhóm 4: [7, 3, 8, 4]<br/>4 nút, đảo thành [4, 8, 3, 7]"]
    G4 --> R(["5, 6, 2, 3, 9, 1, 4, 8, 3, 7"])
```

Xử lý một nhóm:

```mermaid
flowchart TD
    A["prev đứng trước nhóm, size = kích thước danh nghĩa"] --> C["Đếm tối đa size nút từ prev.next<br/>count = số nút thực tế, node = nút sau nhóm"]
    C --> Q{"count chẵn?"}
    Q -- "Có" --> R["Đảo count nút với p = node<br/>prev.next = đầu mới<br/>prev = first (nút đầu cũ)"]
    Q -- "Không" --> S["Dời prev tiến count bước"]
    R --> N["size = size + 1"]
    S --> N
    N --> L{"prev.next còn nút?"}
    L -- "Còn" --> A
    L -- "Hết" --> E(["Trả về head"])
```

Ví dụ nhóm cuối bị thiếu: `[1, 1, 0, 6, 5]` có nhóm 3 danh nghĩa nhưng chỉ còn `[6, 5]` (2 nút, chẵn) nên vẫn đảo, cho `[1, 0, 1, 5, 6]`.

### Các bước giải

1. `prev = head`, `size = 2`.
2. Khi `prev` và `prev.next` còn tồn tại: đếm `count` nút (tối đa `size`) bắt đầu từ `prev.next`, để `node` dừng ở nút sau nhóm.
3. Nếu `count` chẵn: đảo `count` nút với `p = node`, `c = first`; sau vòng lặp gán `prev.next = p`, `prev = first`.
4. Nếu lẻ: cho `prev` tiến `count` bước.
5. Tăng `size` và lặp lại; cuối cùng trả về `head` (đầu danh sách không bao giờ đổi).

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút được đếm một lần và được di chuyển (đảo hoặc đi qua) một lần.
- **Bộ nhớ:** O(1), chỉ dùng vài con trỏ.

### Sau bài này bạn nên biết

- Mẫu **"prev đứng trước đoạn cần xử lý"** giúp nối lại danh sách sau khi đảo mà không phải xử lý riêng nút đầu.
- **Khởi tạo chuỗi đảo bằng nút sau đoạn** (`p = node`) là mẹo gọn để đoạn đã đảo tự nối vào phần sau.
- Luôn dựa vào **số nút thực tế** của nhóm cuối; đây là lỗi phổ biến nhất của bài.
- Nhận ra khi nào không cần nút giả: ở đây nút đầu không bao giờ bị đảo nên `head` giữ nguyên.

### Bài nâng cao gợi ý

- [25. Reverse Nodes in k-Group](#p0025): đảo theo nhóm k cố định, và nhóm cuối không đủ k thì giữ nguyên.
- [24. Swap Nodes in Pairs](#p0024): trường hợp riêng đảo từng cặp, luyện nối con trỏ.
- [92. Reverse Linked List II](#p0092): đảo một đoạn bất kỳ, nền tảng trực tiếp của bài này.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p2095"></a>2095. Delete the Middle Node of a Linked List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/2095-delete-the-middle-node-of-a-linked-list/) · **[▶ Xem hoạt hình](../../medium/2095-delete-the-middle-node-of-a-linked-list/animation.html)**

### Bài toán hỏi gì

Xoá nút ở giữa của một danh sách liên kết đơn có `n` nút, tức nút ở vị trí `⌊n / 2⌋` (đánh số từ 0), rồi trả về đầu danh sách. Với `n` chẵn, đó là nút thứ hai trong hai nút ở giữa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deleteMiddle(head: ListNode) → ListNode`

```text
head = [1, 3, 4, 7, 1, 2, 6]
→ [1, 3, 4, 1, 2, 6]

head = [1, 2, 3, 4]
→ [1, 2, 4]

head = [2, 1]
→ [2]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Danh sách có `n = 7` nút nên nút giữa ở vị trí `⌊7 / 2⌋ = 3`. Đếm từ 0, đó là nút mang giá trị `7`; bỏ nút này thì còn `[1, 3, 4, 1, 2, 6]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** đi một lượt để đếm `n`, đi lượt thứ hai tới nút đứng trước vị trí `⌊n / 2⌋` rồi bỏ qua nút giữa. Đúng, O(n), nhưng cần hai lượt.
- **Một lượt:** cặp con trỏ **chậm/nhanh** (nhanh đi 2 bước khi chậm đi 1). Khi nhanh tới cuối, chậm ở giữa, như trong [876. Middle of the Linked List](02-hai-con-tro.md#p0876).
- **Câu hỏi then chốt:** để xoá một nút trong danh sách liên kết đơn, ta cần nút **đứng trước** nó. Làm sao để con trỏ chậm dừng sớm một nút? Cho con trỏ nhanh **đi trước hai bước** (bắt đầu ở `head.next.next`). Như vậy điểm dừng của chậm lùi lại đúng một vị trí.
- **Trường hợp biên:** danh sách một nút thì nút đó chính là giữa, kết quả là danh sách rỗng. Cần xử lý trước vì `head.next.next` không tồn tại.

### Kiến thức cần có trước

- Danh sách liên kết đơn: xoá nút bằng `prev.next = prev.next.next`.
- Hai con trỏ chậm/nhanh, như [876. Middle of the Linked List](02-hai-con-tro.md#p0876) và [141. Linked List Cycle](#p0141).

### Ý tưởng và sơ đồ

Ví dụ `1 → 3 → 4 → 7 → 1 → 2 → 6` (`n = 7`, giữa là chỉ số 3, giá trị 7):

```mermaid
flowchart LR
    S0["slow = 1 (chỉ số 0)<br/>fast = 4 (chỉ số 2)"] --> S1["slow = 3 (1)<br/>fast = 1 (4)"]
    S1 --> S2["slow = 4 (2)<br/>fast = 6 (6)"]
    S2 --> D["fast.next rỗng: dừng<br/>slow.next = 7 là nút giữa"]
    D --> R(["1 → 3 → 4 → 1 → 2 → 6"])
```

Vì sao bắt đầu nhanh ở `head.next.next`:

```mermaid
flowchart TD
    A{"Danh sách có ít hơn 2 nút?"} -- "Có" --> N(["Trả về null"])
    A -- "Không" --> B["slow = head<br/>fast = head.next.next"]
    B --> C{"fast và fast.next tồn tại?"}
    C -- "Có" --> M["slow đi 1, fast đi 2"] --> C
    C -- "Không" --> X["slow.next = slow.next.next"] --> H(["Trả về head"])
```

### Các bước giải

1. Nếu danh sách rỗng hoặc chỉ có một nút, trả về `null`.
2. `slow = head`, `fast = head.next.next`.
3. Khi `fast` và `fast.next` còn tồn tại: `slow = slow.next`, `fast = fast.next.next`.
4. `slow.next = slow.next.next`; trả về `head`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Điều chỉnh điểm xuất phát** của con trỏ nhanh để chọn chính xác nút dừng (giữa trái, giữa phải, hay nút trước giữa).
- Để xoá trong danh sách đơn, luôn nhắm tới **nút đứng trước**; nút giả (dummy) là cách khác để tránh trường hợp đặc biệt.
- Kiểm tra tay với `n = 1, 2, 3, 4` để chắc chắn không lệch một: `n = 2` xoá nút thứ hai, `n = 4` xoá nút chỉ số 2.

### Bài nâng cao gợi ý

- [876. Middle of the Linked List](02-hai-con-tro.md#p0876): tìm nút giữa bằng chậm/nhanh.
- [19. Remove Nth Node From End of List](#p0019): xoá nút thứ k từ cuối, dùng hai con trỏ cách nhau k bước.
- [143. Reorder List](#p0143): tìm giữa, đảo nửa sau rồi trộn xen kẽ.
- [234. Palindrome Linked List](#p0234): tìm giữa và đảo nửa sau để so sánh.

### Bài liên quan (cùng tag)

- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)
- [86. Partition List](#p0086) (Linked List, Two Pointers)
- [141. Linked List Cycle](#p0141) (Linked List, Two Pointers)
- [142. Linked List Cycle II](#p0142) (Linked List, Two Pointers)

---

## <a id="p2130"></a>2130. Maximum Twin Sum of a Linked List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/2130-maximum-twin-sum-of-a-linked-list/) · **[▶ Xem hoạt hình](../../medium/2130-maximum-twin-sum-of-a-linked-list/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết có số nút chẵn. Ghép nút thứ `i` tính từ đầu với nút thứ `i` tính từ cuối thành một cặp "song sinh"; hãy tìm tổng lớn nhất của một cặp như vậy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pairSum(head: ListNode) → int`

```text
head = [5, 4, 2, 1]
→ 6

head = [4, 2, 2, 3]
→ 7

head = [1, 100000]
→ 100001
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Ở ví dụ thứ hai, nút đầu ghép với nút cuối cho `4 + 3 = 7`, hai nút giữa ghép với nhau cho `2 + 2 = 4`. Tổng lớn nhất là 7.

### Giới hạn

- Số nút của danh sách là một số nguyên chẵn nằm trong khoảng `[2, 10⁵]`
- `1 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** chép các giá trị vào mảng, rồi dùng hai chỉ số `i` và `n - 1 - i`. Đơn giản, O(n) thời gian nhưng tốn O(n) bộ nhớ. Một biến thể là đẩy nửa đầu vào ngăn xếp rồi rút ra khi đi nửa sau, cũng O(n) bộ nhớ.
- **Câu hỏi then chốt:** vì sao mảng dễ? Vì ta đi được **từ cuối ngược lại**. Danh sách đơn không đi ngược được, nhưng ta có thể **đảo chiều nửa sau** để nửa sau "chạy ngược".
- Khi nửa sau đã đảo, nút đầu của nửa sau đảo chính là nút cuối của danh sách gốc, nút thứ hai là nút áp chót... Đi song song hai nửa là gặp đúng từng cặp song sinh.
- Để biết nửa sau bắt đầu ở đâu mà không đếm trước, dùng cặp con trỏ **chậm/nhanh**: khi nhanh đi hết, chậm đứng ở nút đầu tiên của nửa sau (với số nút chẵn).
- Kết quả: ba thao tác kinh điển của danh sách liên kết ghép lại, O(1) bộ nhớ phụ.

### Kiến thức cần có trước

- Con trỏ chậm/nhanh để tìm giữa danh sách, như [876. Middle of the Linked List](02-hai-con-tro.md#p0876).
- Đảo ngược danh sách liên kết tại chỗ, như [206. Reverse Linked List](#p0206).
- Kiểu dữ liệu `ListNode` dùng chung trong repo.

### Ý tưởng và sơ đồ

Ba pha xử lý:

```mermaid
flowchart LR
    P1["Pha 1: chậm/nhanh<br/>tìm đầu nửa sau"] --> P2["Pha 2: đảo nửa sau<br/>prev = đầu nửa đảo"]
    P2 --> P3["Pha 3: a từ head, b từ prev<br/>cùng tiến, lấy max(a + b)"]
```

Ví dụ `5 → 4 → 2 → 1`. Chậm/nhanh dừng khi chậm ở nút `2`. Đảo nửa `2 → 1` thành `1 → 2`, rồi đi song song:

```mermaid
flowchart TD
    S["Nửa đầu: 5 → 4<br/>Nửa sau đã đảo: 1 → 2"] --> C1["Cặp 1: 5 + 1 = 6"]
    C1 --> C2["Cặp 2: 4 + 2 = 6"]
    C2 --> R(["Lớn nhất = 6"])
```

Lưu ý: sau pha 2, nút cuối của nửa đầu (`4`) vẫn trỏ vào `2`, nhưng ta dừng vòng lặp theo `b` (nửa sau), nên không bị đi lạc.

### Các bước giải

1. Đặt `slow = fast = head`; khi `fast` và `fast.next` còn, cho `slow` đi 1 bước, `fast` đi 2 bước.
2. Đảo danh sách bắt đầu từ `slow`; gọi đầu mới là `prev`.
3. Cho `a = head`, `b = prev`; khi `b` còn, cập nhật `best = max(best, a.val + b.val)` rồi cùng tiến.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi pha đi qua tối đa n nút.
- **Bộ nhớ:** O(1) phụ trợ (danh sách bị sửa tại chỗ).

### Sau bài này bạn nên biết

- "Ghép đầu với cuối" trên danh sách đơn gần như luôn là: **tìm giữa → đảo nửa sau → đi song song**.
- Cách này sửa danh sách đầu vào. Nếu người gọi cần giữ nguyên, hãy đảo lại nửa sau sau khi tính xong.
- Với số nút chẵn, vòng `while fast and fast.next` cho `slow` ở nút đầu nửa sau; với số nút lẻ thì `slow` ở đúng nút giữa, cần nghĩ lại điều kiện nếu tái sử dụng.
- Khi bộ nhớ không quan trọng, dùng mảng hoặc ngăn xếp là lời giải dễ đúng hơn; hãy biết cả hai.

### Bài nâng cao gợi ý

- [234. Palindrome Linked List](#p0234): cùng ba pha, nhưng so sánh bằng nhau thay vì tính tổng.
- [143. Reorder List](#p0143): tìm giữa, đảo nửa sau rồi **đan xen** hai nửa.
- [2095. Delete the Middle Node of a Linked List](#p2095): biến thể chậm/nhanh dừng sớm một nút để xoá nút giữa.

### Bài liên quan (cùng tag)

- [143. Reorder List](#p0143) (Linked List, Stack, Two Pointers)
- [234. Palindrome Linked List](#p0234) (Linked List, Stack, Two Pointers)
- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Stack, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)

---

## <a id="p2181"></a>2181. Merge Nodes in Between Zeros

**Độ khó:** Trung bình · **Tag:** Linked List, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-nodes-in-between-zeros/) · [Lời giải 4 ngôn ngữ](../../medium/2181-merge-nodes-in-between-zeros/) · **[▶ Xem hoạt hình](../../medium/2181-merge-nodes-in-between-zeros/animation.html)**

### Bài toán hỏi gì

Một danh sách liên kết bắt đầu và kết thúc bằng số 0, giữa đó các số 0 chia danh sách thành từng đoạn (không có hai số 0 liền nhau). Hãy thay mỗi đoạn bằng **một nút duy nhất mang tổng của đoạn**, bỏ hết các số 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mergeNodes(head: ListNode) → ListNode`

```text
head = [0, 3, 1, 0, 4, 5, 2, 0]
→ [4, 11]

head = [0, 1, 0, 3, 0, 2, 2, 0]
→ [1, 3, 4]

head = [0, 7, 0]
→ [7]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Các số 0 chia danh sách thành hai đoạn: `3, 1` có tổng 4 và `4, 5, 2` có tổng 11. Mỗi đoạn thành một nút, được `[4, 11]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[3, 2·10⁵]`
- `0 ≤ Node.val ≤ 1000`
- Không có hai nút liền nhau nào cùng có `Node.val = 0`
- Nút đầu và nút cuối của danh sách có `Node.val = 0`

### Cách nghĩ

- **Ngây thơ:** gom các giá trị ra mảng, tách mảng theo số 0, cộng từng phần rồi dựng lại danh sách. Đúng, nhưng tốn bộ nhớ trung gian và nhiều bước không cần thiết.
- **Quan sát:** số 0 đóng vai trò **dấu phân cách**. Ta chỉ cần một biến "tổng đang chạy": gặp số khác 0 thì cộng vào, gặp số 0 thì "chốt" đoạn hiện tại thành một nút kết quả rồi đặt lại tổng về 0.
- Số 0 đầu tiên chỉ là dấu mở đầu, nên bắt đầu duyệt từ `head.next`. Vì không có hai số 0 liền nhau, mỗi lần chốt luôn có một đoạn khác rỗng, không bao giờ sinh nút mang giá trị 0.
- Kết quả là một danh sách mới xây dần, nên dùng nút giả và con trỏ `tail` như ở bài cộng hai số.

### Kiến thức cần có trước

- Duyệt danh sách liên kết một lượt.
- Kỹ thuật nút giả + `tail` để nối nút mới (xem [2. Add Two Numbers](#p0002)).

### Ý tưởng và sơ đồ

Ví dụ `0 → 3 → 1 → 0 → 4 → 5 → 2 → 0`:

```mermaid
flowchart LR
    A["Bỏ qua 0 đầu<br/>tổng = 0"] --> B["3: tổng 3"] --> C["1: tổng 4"]
    C --> D["0: chốt nút 4<br/>tổng về 0"]
    D --> E["4, 5, 2: tổng 11"]
    E --> F["0: chốt nút 11"]
    F --> R(["Kết quả: 4 → 11"])
```

Máy trạng thái của mỗi bước:

```mermaid
flowchart TD
    S["node = head.next, total = 0"] --> Q{"node còn?"}
    Q -- "Không" --> OUT(["Trả về dummy.next"])
    Q -- "Có" --> Z{"node.val = 0?"}
    Z -- "Có" --> E["Nối nút mới total vào tail<br/>total = 0"]
    Z -- "Không" --> P["total += node.val"]
    E --> NX["node = node.next"]
    P --> NX
    NX --> Q
```

### Các bước giải

1. Tạo `dummy`, `tail = dummy`, `total = 0`.
2. Duyệt từ `head.next`: nếu giá trị khác 0 thì cộng vào `total`; nếu bằng 0 thì nối nút mới mang `total` vào sau `tail`, tiến `tail`, đặt `total = 0`.
3. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Mẫu **"tích lũy rồi chốt tại dấu phân cách"**: giống tách chuỗi theo ký tự phân cách, chỉ cần một biến trạng thái.
- Đọc kỹ các bảo đảm của đề (bắt đầu và kết thúc bằng 0, không có hai số 0 liền nhau) để bỏ được các trường hợp biên.
- Có thể làm tại chỗ bằng cách ghi tổng vào chính nút 0 rồi nối tắt, tiết kiệm bộ nhớ nhưng khó đọc hơn; với danh sách, xây danh sách mới bằng nút giả thường an toàn hơn.

### Bài nâng cao gợi ý

- [1171. Remove Zero Sum Consecutive Nodes from Linked List](#p1171): cũng làm việc với tổng các đoạn liên tiếp trên danh sách, nhưng cần tổng tiền tố và bảng băm.
- [86. Partition List](#p0086): chia danh sách thành hai phần theo điều kiện, luyện nhiều con trỏ `tail`.
- [725. Split Linked List in Parts](#p0725): chia danh sách thành các đoạn theo độ dài.

### Bài liên quan (cùng tag)

- [2289. Steps to Make Array Non-decreasing](07-ngan-xep.md#p2289) (Linked List, Simulation)
- [2296. Design a Text Editor](15-thiet-ke-cau-truc-du-lieu.md#p2296) (Linked List, Simulation)
- [2326. Spiral Matrix IV](12-ma-tran-khoang-mo-phong.md#p2326) (Linked List, Simulation)
- [3507. Minimum Pair Removal to Sort Array I](#p3507) (Linked List, Simulation)
- [3510. Minimum Pair Removal to Sort Array II](#p3510) (Linked List, Simulation)
- [2. Add Two Numbers](#p0002) (Linked List)

---

## <a id="p2487"></a>2487. Remove Nodes From Linked List

**Độ khó:** Trung bình · **Tag:** Linked List, Stack, Recursion, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-nodes-from-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/2487-remove-nodes-from-linked-list/) · **[▶ Xem hoạt hình](../../medium/2487-remove-nodes-from-linked-list/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết đơn. Xóa mọi nút mà phía sau nó (ở bất kỳ đâu về bên phải) có một nút mang giá trị **lớn hơn hẳn**, rồi trả về đầu danh sách còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeNodes(head: ListNode) → ListNode`

```text
head = [5, 2, 13, 3, 8]
→ [13, 8]

head = [1, 1, 1, 1]
→ [1, 1, 1, 1]

head = [7]
→ [7]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Nút 5 và nút 2 bị xóa vì phía sau có 13. Nút 3 bị xóa vì phía sau có 8. Còn 13 và 8 không có nút nào lớn hơn ở bên phải nên được giữ lại.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt hết phần sau để xem có giá trị lớn hơn không: O(n²), quá chậm với 10⁵ nút.
- **Viết lại điều kiện:** nút được giữ khi và chỉ khi giá trị của nó **≥ giá trị lớn nhất bên phải nó**. Đây là câu hỏi "phần tử lớn hơn tiếp theo", gợi ý **ngăn xếp đơn điệu**: duyệt từ trái, gặp phần tử lớn hơn thì bật các phần tử nhỏ hơn khỏi đỉnh. Kết quả là dãy không tăng.
- **Cách gọn hơn cho danh sách liên kết:** "lớn nhất bên phải" khó tính vì ta chỉ đi được sang phải. Nhưng nếu **đảo ngược** danh sách, "bên phải" trở thành "những gì đã đi qua", và lớn nhất trong đó chỉ là một **cực đại chạy**.
- Vậy: đảo ngược, đi một lượt giữ lại những nút ≥ cực đại hiện tại (nút được giữ cuối cùng chính là cực đại đó), rồi đảo ngược lại. Ba lượt tuyến tính, không cần bộ nhớ phụ.

### Kiến thức cần có trước

- Đảo ngược danh sách liên kết tại chỗ, xem [206. Reverse Linked List](#p0206).
- Ý tưởng ngăn xếp đơn điệu, như [496. Next Greater Element I](07-ngan-xep.md#p0496).
- Thao tác nối lại con trỏ `next` để "bỏ qua" nút.

### Ý tưởng và sơ đồ

Ví dụ `5 → 2 → 13 → 3 → 8`. Sau khi đảo: `8 → 3 → 13 → 2 → 5`, đi một lượt với cực đại chạy:

```mermaid
flowchart LR
    A["8: nút đầu<br/>giữ, max = 8"] --> B["3 < 8<br/>bỏ"]
    B --> C["13 ≥ 8<br/>giữ, max = 13"]
    C --> D["2 < 13<br/>bỏ"]
    D --> E["5 < 13<br/>bỏ"]
    E --> F(["Còn 8 → 13<br/>đảo lại: 13 → 8"])
```

Toàn bộ quy trình:

```mermaid
flowchart TD
    H["head"] --> R1["Đảo ngược danh sách"]
    R1 --> K["keep = nút đầu (đuôi cũ, luôn được giữ)"]
    K --> L{"Còn nút node?"}
    L -- "Có" --> Q{"node.val ≥ keep.val?"}
    Q -- "Có" --> A["keep.next = node<br/>keep = node"]
    Q -- "Không" --> S["Bỏ qua node"]
    A --> L
    S --> L
    L -- "Không" --> C["keep.next = null"]
    C --> R2(["Đảo ngược lại và trả về"])
```

Chú ý dùng `≥` chứ không phải `>`: các giá trị **bằng nhau** đều được giữ, vì đề chỉ xóa khi bên phải có giá trị lớn hơn hẳn (ví dụ `1 → 1 → 1` giữ nguyên).

### Các bước giải

1. Đảo ngược danh sách.
2. Đặt `keep` là nút đầu của danh sách đảo; duyệt các nút sau, nút nào có giá trị `≥ keep.val` thì nối vào sau `keep` và dời `keep` tới nó.
3. Gán `keep.next = null` để cắt phần đuôi bị bỏ.
4. Đảo ngược lại và trả về đầu mới.

### Độ phức tạp

- **Thời gian:** O(n), ba lượt duyệt tuyến tính.
- **Bộ nhớ:** O(1) ngoài danh sách, chỉ nối lại con trỏ.

### Sau bài này bạn nên biết

- Điều kiện "so với mọi phần tử bên phải" trên danh sách đơn thường dễ hơn nhiều sau khi **đảo ngược**: nó thành điều kiện trên phần đã duyệt.
- Phần tử được giữ tạo thành dãy **không tăng**, chính là nội dung của ngăn xếp đơn điệu; đảo ngược chỉ là cách cài đặt không tốn bộ nhớ.
- Đệ quy (xử lý phần sau trước) cũng cho lời giải ngắn, nhưng sâu 10⁵ tầng có thể tràn ngăn xếp.
- Phân biệt `>` và `≥` khi có giá trị trùng.

### Bài nâng cao gợi ý

- [1019. Next Greater Node In Linked List](07-ngan-xep.md#p1019): tìm phần tử lớn hơn tiếp theo trên danh sách liên kết bằng ngăn xếp đơn điệu.
- [739. Daily Temperatures](07-ngan-xep.md#p0739): bài ngăn xếp đơn điệu kinh điển trên mảng.
- [2289. Steps to Make Array Non-decreasing](07-ngan-xep.md#p2289): xóa phần tử theo từng vòng dựa trên hàng xóm, cần ngăn xếp đơn điệu kèm đếm.
- [206. Reverse Linked List](#p0206): thao tác nền tảng dùng hai lần trong lời giải này.

### Bài liên quan (cùng tag)

- [143. Reorder List](#p0143) (Linked List, Recursion, Stack)
- [234. Palindrome Linked List](#p0234) (Linked List, Recursion, Stack)
- [1019. Next Greater Node In Linked List](07-ngan-xep.md#p1019) (Linked List, Monotonic Stack, Stack)
- [2289. Steps to Make Array Non-decreasing](07-ngan-xep.md#p2289) (Linked List, Monotonic Stack, Stack)
- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)

---

## <a id="p2807"></a>2807. Insert Greatest Common Divisors in Linked List

**Độ khó:** Trung bình · **Tag:** Linked List, Math, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/2807-insert-greatest-common-divisors-in-linked-list/) · **[▶ Xem hoạt hình](../../medium/2807-insert-greatest-common-divisors-in-linked-list/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết đơn. Giữa mỗi cặp nút kề nhau, chèn thêm một nút mới mang giá trị là ước chung lớn nhất (ƯCLN) của hai nút đó, rồi trả về đầu danh sách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `insertGreatestCommonDivisors(head: ListNode) → ListNode`

```text
head = [18, 6, 10, 3]
→ [18, 6, 6, 2, 10, 1, 3]

head = [7]
→ [7]

head = [4, 4]
→ [4, 4, 4]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

ƯCLN của `18` và `6` là 6, của `6` và `10` là 2, của `10` và `3` là 1. Chèn từng số vào giữa cặp tương ứng được `[18, 6, 6, 2, 10, 1, 3]`.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 5000]`
- `1 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** chép giá trị ra mảng, xây mảng mới có xen ƯCLN, rồi dựng lại danh sách. Đúng nhưng tốn O(n) bộ nhớ phụ và bỏ qua thế mạnh của danh sách liên kết: chèn giữa chỉ tốn O(1).
- **Quan sát:** mỗi phép chèn chỉ cần hai con trỏ: nút hiện tại `node` và nút kế `nxt`. Tạo nút mới trỏ tới `nxt`, rồi cho `node` trỏ tới nút mới.
- **Bẫy cần tránh:** sau khi chèn, nếu chỉ đi `node = node.next` thì ta sẽ đứng ở nút vừa chèn và tính tiếp ƯCLN giữa nút mới với `nxt`, sinh ra chèn lặp vô tận hoặc kết quả sai. Cách đúng là **nhảy thẳng tới `nxt`** đã lưu từ trước.
- ƯCLN tính bằng thuật toán Euclid: `gcd(a, b) = gcd(b, a % b)`, dừng khi `b = 0`.

### Kiến thức cần có trước

- Thao tác con trỏ trên danh sách liên kết, như [2. Add Two Numbers](#p0002) hay [21. Merge Two Sorted Lists](#p0021).
- Thuật toán Euclid tính ƯCLN.

### Ý tưởng và sơ đồ

Một bước chèn giữa 18 và 6:

```mermaid
flowchart LR
    A["node: 18"] -- "trước" --> B["nxt: 6"]
    A2["node: 18"] -- "sau" --> G["mới: gcd = 6"] --> B2["nxt: 6"]
```

Lần theo `18 → 6 → 10 → 3`:

```mermaid
flowchart TD
    S1["node = 18, nxt = 6<br/>chèn 6"] --> S2["node = 6, nxt = 10<br/>chèn 2"]
    S2 --> S3["node = 10, nxt = 3<br/>chèn 1"]
    S3 --> S4["node = 3, không có nxt<br/>dừng"]
    S4 --> R(["18 → 6 → 6 → 2 → 10 → 1 → 3"])
```

### Các bước giải

1. Bắt đầu với `node = head`.
2. Trong khi `node` có nút kế `nxt`: `node.next = ListNode(gcd(node.val, nxt.val), nxt)`, rồi `node = nxt`.
3. Trả về `head`.

### Độ phức tạp

- **Thời gian:** O(n log V): mỗi cặp gọi Euclid một lần, mất O(log V) bước với V là giá trị lớn nhất.
- **Bộ nhớ:** O(1) ngoài n - 1 nút mới thuộc về kết quả.

### Sau bài này bạn nên biết

- Khi vừa sửa danh sách trong lúc duyệt, hãy **lưu nút kế tiếp trước** rồi mới nối lại; đó là nguyên tắc chung của mọi bài chèn hoặc xoá nút.
- Euclid là công cụ số học nền tảng; `gcd(a, a) = a` và `gcd(a, 1) = 1` là hai biên dễ kiểm tra.
- Một nút duy nhất thì không có cặp nào, trả về nguyên danh sách.

### Bài nâng cao gợi ý

- [24. Swap Nodes in Pairs](#p0024): đổi chỗ từng cặp nút, luyện kỹ năng giữ con trỏ khi sửa danh sách.
- [1979. Find Greatest Common Divisor of Array](05-toan-va-bit.md#p1979): áp dụng Euclid đơn giản trên mảng.
- [1071. Greatest Common Divisor of Strings](04-xu-ly-chuoi.md#p1071): mở rộng ý tưởng ƯCLN sang chuỗi.
- [2654. Minimum Number of Operations to Make All Array Elements Equal to 1](05-toan-va-bit.md#p2654): ƯCLN của các đoạn con kề nhau, khó hơn hẳn.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Math)
- [204. Count Primes](05-toan-va-bit.md#p0204) (Math, Number Theory)
- [258. Add Digits](05-toan-va-bit.md#p0258) (Math, Number Theory)
- [382. Linked List Random Node](19-ngau-nhien-va-lay-mau.md#p0382) (Linked List, Math)
- [445. Add Two Numbers II](#p0445) (Linked List, Math)
- [858. Mirror Reflection](05-toan-va-bit.md#p0858) (Math, Number Theory)

---

## <a id="p2816"></a>2816. Double a Number Represented as a Linked List

**Độ khó:** Trung bình · **Tag:** Linked List, Math, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/double-a-number-represented-as-a-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/2816-double-a-number-represented-as-a-linked-list/) · **[▶ Xem hoạt hình](../../medium/2816-double-a-number-represented-as-a-linked-list/animation.html)**

### Bài toán hỏi gì

Một số không âm được lưu trong danh sách liên kết đơn, chữ số hàng cao nhất đứng đầu, không có số 0 thừa ở đầu. Trả về danh sách biểu diễn số gấp đôi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `doubleIt(head: ListNode) → ListNode`

```text
head = [1, 8, 9]
→ [3, 7, 8]

head = [9, 9, 9]
→ [1, 9, 9, 8]

head = [0]
→ [0]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Danh sách biểu diễn số 189, gấp đôi là 378, viết lại thành `[3, 7, 8]`. Ở ví dụ thứ hai, `999 · 2 = 1998` có thêm một chữ số nên danh sách dài ra một nút.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 10⁴]`
- `0 ≤ Node.val ≤ 9`
- Danh sách luôn biểu diễn một số không có chữ số 0 ở đầu, trừ chính số `0`

### Cách nghĩ

- **Ngây thơ:** đổi danh sách thành số nguyên rồi nhân 2. Danh sách có thể dài tới 10⁴ chữ số, vượt mọi kiểu số nguyên cố định (trừ số lớn).
- **Cách quen thuộc:** phép nhân đi từ hàng đơn vị lên, nên đảo danh sách (hoặc đẩy vào ngăn xếp), nhân với nhớ, rồi đảo lại. Đúng, nhưng tốn hai lượt đảo.
- **Quan sát then chốt:** nhân đôi một chữ số cho tối đa 18, nên số nhớ sang hàng bên trái chỉ là 0 hoặc 1, và bằng 1 **đúng khi chữ số đó >= 5**. Vậy số nhớ mà một chữ số nhận được chỉ phụ thuộc vào **chữ số ngay sau nó**, thứ mà danh sách cho phép nhìn trước.
- Nhờ đó chỉ cần một lượt từ trái sang phải: mỗi chữ số thành `(2 × chữ số) % 10`, cộng 1 nếu chữ số kế tiếp `>= 5`. Riêng chữ số đầu `>= 5` thì kết quả dài thêm một chữ số, nên thêm nút 0 ở đầu trước khi duyệt.

### Kiến thức cần có trước

- Cộng hai số dạng danh sách liên kết với số nhớ, như [2. Add Two Numbers](#p0002).
- Bài cộng một vào số dạng mảng [66. Plus One](01-mang-va-bang-bam.md#p0066).

### Ý tưởng và sơ đồ

Quy tắc cho mỗi nút:

```mermaid
flowchart TD
    A{"Chữ số đầu >= 5?"} -- "Có" --> P["Thêm nút 0 vào đầu"]
    A -- "Không" --> L
    P --> L["Với mỗi nút"]
    L --> C{"Nút kế tồn tại<br/>và >= 5?"}
    C -- "Có" --> X["val = 2·val % 10 + 1"]
    C -- "Không" --> Y["val = 2·val % 10"]
```

Lần theo `9 → 9 → 9`:

```mermaid
flowchart LR
    S0["9 >= 5: thêm 0<br/>0 → 9 → 9 → 9"] --> S1["0: kế là 9, thành 1"]
    S1 --> S2["9: kế là 9, thành 8 + 1 = 9"]
    S2 --> S3["9: kế là 9, thành 9"]
    S3 --> S4["9 cuối: không có kế, thành 8"]
    S4 --> R(["1 → 9 → 9 → 8"])
```

### Các bước giải

1. Nếu `head.val >= 5`, tạo nút 0 trỏ tới `head` làm đầu mới.
2. Với mỗi nút: `val = (2 × val) % 10 + (nút kế tồn tại và nút kế >= 5 ? 1 : 0)`.
3. Trả về đầu danh sách.

Lưu ý thứ tự: khi sửa nút hiện tại ta đọc giá trị **gốc** của nút kế, vì nút kế chưa bị sửa.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1) phụ (nhiều nhất một nút mới).

### Sau bài này bạn nên biết

- Khi số nhớ bị chặn và xác định được từ một chữ số, có thể xử lý từ hàng cao xuống mà không cần đảo.
- Nhân với `k` thì nhớ tối đa `k - 1`; với `k = 2` điều kiện nhớ gọn là "chữ số >= 5".
- Cẩn thận chữ số đầu: quên thêm nút mới sẽ làm mất chữ số hàng cao nhất.

### Bài nâng cao gợi ý

- [445. Add Two Numbers II](#p0445): cộng hai số lưu theo thứ tự hàng cao trước, cần ngăn xếp hoặc đệ quy.
- [206. Reverse Linked List](#p0206): kỹ thuật đảo danh sách, nền tảng của cách giải thông thường.
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043): nhân hai số lớn dạng chuỗi, tổng quát hoá việc quản lý số nhớ.

### Bài liên quan (cùng tag)

- [445. Add Two Numbers II](#p0445) (Linked List, Math, Stack)
- [2. Add Two Numbers](#p0002) (Linked List, Math)
- [114. Flatten Binary Tree to Linked List](13-cay-nhi-phan.md#p0114) (Linked List, Stack)
- [143. Reorder List](#p0143) (Linked List, Stack)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Math, Stack)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Stack)

---

## <a id="p3217"></a>3217. Delete Nodes From Linked List Present in Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/) · [Lời giải 4 ngôn ngữ](../../medium/3217-delete-nodes-from-linked-list-present-in-array/) · **[▶ Xem hoạt hình](../../medium/3217-delete-nodes-from-linked-list-present-in-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng số và một danh sách liên kết. Xóa khỏi danh sách mọi nút có giá trị xuất hiện trong mảng, trả về đầu của danh sách còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `modifiedList(nums: int[], head: ListNode) → ListNode`

```text
nums = [1, 2, 3], head = [1, 2, 3, 4, 5]
→ [4, 5]

nums = [1], head = [1, 2, 1, 2, 1, 2]
→ [2, 2, 2]

nums = [5], head = [1, 2, 3, 4]
→ [1, 2, 3, 4]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Các nút mang giá trị 1, 2, 3 đều có trong `nums` nên bị xóa. Còn lại nút 4 và nút 5, danh sách mới là `[4, 5]`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- Các phần tử trong `nums` đôi một khác nhau
- Số nút của danh sách đã cho nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 10⁵`
- Dữ liệu vào được sinh sao cho danh sách có ít nhất một nút mang giá trị không xuất hiện trong `nums`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, tìm giá trị của nó trong mảng bằng duyệt tuyến tính: O(n · m), với cả hai tới 10^5 là quá chậm.
- **Câu hỏi "giá trị này có trong tập không?"** là dấu hiệu của **bảng băm**: đưa mảng vào một tập hợp, mỗi lần tra O(1).
- **Phần còn lại là xóa nút khỏi danh sách liên kết**, giống hệt [203. Remove Linked List Elements](#p0203), chỉ khác điều kiện xóa:
  - Đầu danh sách cũng có thể bị xóa (thậm chí nhiều nút đầu liên tiếp). Thay vì xử lý riêng, đặt một **nút giả** (dummy) trước đầu.
  - Luôn đứng ở nút `prev` và xét `prev.next`. Xóa thì nối `prev.next = prev.next.next` và **đứng yên**, vì nút mới đứng sau cũng cần xét.

### Kiến thức cần có trước

- Danh sách liên kết đơn và thao tác nối lại con trỏ.
- Kỹ thuật nút giả: [203. Remove Linked List Elements](#p0203), [82. Remove Duplicates from Sorted List II](#p0082).
- Tập hợp băm (`set`, `Set`, `HashSet`).

### Ý tưởng và sơ đồ

Vòng lặp xóa với nút giả:

```mermaid
flowchart TD
    S["prev = dummy, dummy.next = head"] --> Q{"prev.next tồn tại?"}
    Q -- "Không" --> R(["Trả về dummy.next"])
    Q -- "Có" --> H{"prev.next.val trong tập?"}
    H -- "Có" --> D["prev.next = prev.next.next<br/>(không di chuyển prev)"]
    H -- "Không" --> M["prev = prev.next"]
    D --> Q
    M --> Q
```

Vết chạy với tập `{1, 2, 3}` và danh sách `1 → 2 → 3 → 4 → 5`:

```mermaid
flowchart LR
    A["dummy → 1 → 2 → 3 → 4 → 5"] --> B["xóa 1: dummy → 2 → ..."]
    B --> C["xóa 2: dummy → 3 → ..."]
    C --> D["xóa 3: dummy → 4 → 5"]
    D --> E["4, 5 giữ lại, prev tiến"]
    E --> R(["Kết quả 4 → 5"])
```

Ba lần xóa liên tiếp đều xảy ra khi `prev` vẫn là `dummy`. Nếu sau mỗi lần xóa ta lại tiến `prev`, nút `2` sẽ bị bỏ sót.

### Các bước giải

1. Tạo tập hợp từ `nums`.
2. Tạo `dummy` với `dummy.next = head`, đặt `prev = dummy`.
3. Khi `prev.next` khác rỗng: nếu giá trị của nó thuộc tập, nối `prev.next = prev.next.next`; ngược lại, `prev = prev.next`.
4. Trả về `dummy.next`.

### Độ phức tạp

- **Thời gian:** O(n + m): dựng tập O(m), duyệt danh sách O(n).
- **Bộ nhớ:** O(m) cho tập hợp.

### Sau bài này bạn nên biết

- Nút giả loại bỏ trường hợp đặc biệt "xóa đầu danh sách"; hãy dùng nó mặc định cho mọi bài xóa nút.
- Sau khi xóa `prev.next`, **không** tiến `prev`: lỗi này làm sót các nút cần xóa liên tiếp.
- Tách bài thành hai câu hỏi độc lập: "kiểm tra thành viên" (bảng băm) và "xóa nút" (con trỏ).
- Mảng có thể chứa giá trị trùng lặp hoặc không xuất hiện trong danh sách; tập hợp xử lý cả hai.

### Bài nâng cao gợi ý

- [203. Remove Linked List Elements](#p0203): cùng kỹ thuật, điều kiện xóa là bằng một giá trị.
- [82. Remove Duplicates from Sorted List II](#p0082): xóa mọi nút có giá trị bị lặp trong danh sách đã sắp xếp, cũng cần nút giả.
- [2487. Remove Nodes From Linked List](#p2487): xóa nút nếu có giá trị lớn hơn ở phía sau, cần ngăn xếp hoặc đảo danh sách.

### Bài liên quan (cùng tag)

- [705. Design HashSet](15-thiet-ke-cau-truc-du-lieu.md#p0705) (Array, Hash Table, Linked List)
- [706. Design HashMap](15-thiet-ke-cau-truc-du-lieu.md#p0706) (Array, Hash Table, Linked List)
- [817. Linked List Components](#p0817) (Array, Hash Table, Linked List)
- [3507. Minimum Pair Removal to Sort Array I](#p3507) (Array, Hash Table, Linked List)
- [3510. Minimum Pair Removal to Sort Array II](#p3510) (Array, Hash Table, Linked List)
- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array, Hash Table)

---

## <a id="p3507"></a>3507. Minimum Pair Removal to Sort Array I

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Linked List, Heap (Priority Queue), Simulation, Doubly-Linked List, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-pair-removal-to-sort-array-i/) · [Lời giải 4 ngôn ngữ](../../easy/3507-minimum-pair-removal-to-sort-array-i/) · **[▶ Xem hoạt hình](../../easy/3507-minimum-pair-removal-to-sort-array-i/animation.html)**

### Bài toán hỏi gì

Lặp lại thao tác: tìm cặp phần tử kề nhau có tổng nhỏ nhất (nếu hòa thì lấy cặp bên trái nhất) và thay cả cặp bằng một phần tử là tổng của chúng. Hỏi cần bao nhiêu thao tác để mảng trở thành không giảm. Mảng có tối đa 50 phần tử.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumPairRemoval(nums: int[]) → int`

```text
nums = [5, 2, 3, 1]
→ 2

nums = [1, 2, 2]
→ 0

nums = [7]
→ 0
```

### Giải thích ví dụ

Trong `[5, 2, 3, 1]`, các tổng kề nhau là `7, 5, 4`, nên gộp `3` và `1` thành `4`, được `[5, 2, 4]`. Lúc này các tổng là `7, 6`, gộp `2` và `4` thành `6`, được `[5, 6]` đã không giảm. Hết `2` thao tác.

### Giới hạn

- `1 ≤ nums.length ≤ 50`
- `-1000 ≤ nums[i] ≤ 1000`

### Cách nghĩ

- Đọc kỹ đề: **không có lựa chọn nào cả**. Mỗi bước, cặp bị gộp được xác định duy nhất bởi luật "tổng nhỏ nhất, bên trái nhất". Vì thế không cần tham lam hay quy hoạch động: chỉ cần **mô phỏng** đúng luật và đếm.
- Câu hỏi còn lại là chi phí: mỗi lần gộp mảng ngắn đi 1, nên có tối đa `n - 1` lần gộp. Mỗi lần cần một lượt quét tìm cặp và một lượt quét kiểm tra đã sắp xếp chưa. Với n ≤ 50 thì O(n²) là quá nhỏ.
- Bài học: trước khi tìm thuật toán thông minh, hãy hỏi "giới hạn có cho phép làm thẳng không?". Phiên bản II của bài này (n tới 10^5) mới cần danh sách liên kết và heap.

### Kiến thức cần có trước

- Duyệt mảng, tìm giá trị nhỏ nhất kèm chỉ số đầu tiên.
- Kiểm tra mảng không giảm.
- Thao tác xóa/thay phần tử trong danh sách.

### Ý tưởng và sơ đồ

Vòng lặp mô phỏng:

```mermaid
flowchart TD
    A["Mảng hiện tại"] --> Q{"Đã không giảm?"}
    Q -- "Có" --> R(["Trả về số thao tác"])
    Q -- "Không" --> F["Tìm cặp kề có tổng nhỏ nhất<br/>(bên trái nhất khi hòa)"]
    F --> M["Thay cặp bằng tổng<br/>ops = ops + 1"]
    M --> A
```

Theo dõi ví dụ `[5, 2, 3, 1]`:

```mermaid
flowchart LR
    S0["[5, 2, 3, 1]<br/>tổng các cặp: 7, 5, 4"] --> S1["[5, 2, 4]<br/>tổng các cặp: 7, 6"]
    S1 --> S2["[5, 6]<br/>đã không giảm"]
    S2 --> R(["2 thao tác"])
```

Chú ý: luật chọn cặp **không** nhắm vào chỗ đang sai thứ tự. Ở bước đầu, cặp sai `(5, 2)` không bị gộp; cặp `(3, 1)` mới là cặp có tổng nhỏ nhất.

### Các bước giải

1. Sao chép mảng để thao tác, `ops = 0`.
2. Trong khi còn cặp kề `a[i] > a[i+1]`:
   - tìm chỉ số `best` của cặp có tổng nhỏ nhất (so sánh nghiêm ngặt để giữ cặp bên trái nhất),
   - thay `a[best], a[best+1]` bằng tổng, tăng `ops`.
3. Trả về `ops`.

### Độ phức tạp

- **Thời gian:** O(n²): tối đa n lần gộp, mỗi lần O(n).
- **Bộ nhớ:** O(n) cho bản sao.

### Sau bài này bạn nên biết

- Khi đề cho một **luật xác định**, bài toán là mô phỏng; công sức nằm ở việc làm mỗi bước đủ nhanh.
- So sánh `<` (không phải `<=`) khi quét từ trái để giữ lựa chọn bên trái nhất lúc hòa.
- Giới hạn nhỏ (n ≤ 50) là tín hiệu để chọn lời giải đơn giản, ít lỗi.

### Bài nâng cao gợi ý

- [3510. Minimum Pair Removal to Sort Array II](#p3510): cùng luật với n tới 10^5, cần danh sách liên kết đôi, heap lười và bộ đếm cặp sai thứ tự.
- [1046. Last Stone Weight](17-sap-xep-heap-chia-de-tri.md#p1046): mô phỏng gộp phần tử, chọn theo giá trị bằng heap.
- [2289. Steps to Make Array Non-decreasing](07-ngan-xep.md#p2289): đếm số bước của một quá trình xóa phần tử cho tới khi mảng không giảm.

### Bài liên quan (cùng tag)

- [3510. Minimum Pair Removal to Sort Array II](#p3510) (Array, Doubly-Linked List, Hash Table, Heap (Priority Queue), Linked List, Ordered Set, Simulation)
- [4065. Rearrange Array by Removing Distinct Values](17-sap-xep-heap-chia-de-tri.md#p4065) (Array, Hash Table, Heap (Priority Queue), Ordered Set, Simulation)
- [1606. Find Servers That Handled Most Number of Requests](17-sap-xep-heap-chia-de-tri.md#p1606) (Array, Heap (Priority Queue), Ordered Set, Simulation)
- [1912. Design Movie Rental System](15-thiet-ke-cau-truc-du-lieu.md#p1912) (Array, Hash Table, Heap (Priority Queue), Ordered Set)
- [2353. Design a Food Rating System](15-thiet-ke-cau-truc-du-lieu.md#p2353) (Array, Hash Table, Heap (Priority Queue), Ordered Set)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Hash Table, Heap (Priority Queue), Simulation)

---

## <a id="p3510"></a>3510. Minimum Pair Removal to Sort Array II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Linked List, Heap (Priority Queue), Simulation, Doubly-Linked List, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3510-minimum-pair-removal-to-sort-array-ii/) · **[▶ Xem hoạt hình](../../hard/3510-minimum-pair-removal-to-sort-array-ii/animation.html)**

### Bài toán hỏi gì

Cùng luật với phiên bản I: liên tục gộp cặp kề nhau có tổng nhỏ nhất (bên trái nhất khi hòa) thành tổng của chúng, đếm số lần gộp cho tới khi mảng không giảm. Nhưng giờ mảng có tới 10^5 phần tử, giá trị tới 10^9 về trị tuyệt đối.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumPairRemoval(nums: int[]) → int`

```text
nums = [5, 2, 3, 1]
→ 2

nums = [1, 2, 2]
→ 0

nums = [7]
→ 0
```

### Giải thích ví dụ

Mảng `[5, 2, 3, 1]` chưa không giảm. Cặp có tổng nhỏ nhất là `3 + 1 = 4`, gộp lại được `[5, 2, 4]`; tiếp theo là `2 + 4 = 6`, được `[5, 6]`. Mảng này đã không giảm nên dừng sau `2` lần gộp.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- Luật vẫn xác định, nên đáp án vẫn là **mô phỏng**. Nhưng mô phỏng ngây thơ O(n²) (mỗi bước quét lại cả mảng) quá chậm. Câu hỏi đúng: **mỗi bước cần biết gì, và có thể duy trì nó với chi phí nhỏ không?** Có ba thứ:
  1. **Cặp nào sẽ bị gộp?** Cần lấy nhanh cặp có tổng nhỏ nhất ⇒ **heap nhỏ nhất** theo `(tổng, chỉ số trái)`. Chỉ số gốc của các phần tử còn sống vẫn giữ đúng thứ tự trái-phải, nên chỉ số nhỏ hơn đồng nghĩa "bên trái hơn".
  2. **Hàng xóm của một phần tử là ai** sau khi các phần tử bị gộp? ⇒ **danh sách liên kết đôi** trên chỉ số (`prev`, `next`), gộp là bỏ một nút trong O(1).
  3. **Mảng đã không giảm chưa?** Thay vì quét, đếm số cặp kề bị ngược thứ tự (`bad`). Một lần gộp `(i, j)` chỉ chạm tới các cặp `(prev, i)`, `(i, j)`, `(j, next)` và tạo ra hai cặp mới `(prev, i)`, `(i, next)`. Trừ đóng góp cũ, cộng đóng góp mới: O(1).
- **Heap lười (lazy deletion):** khi gộp, các mục cũ trong heap liên quan tới `i`, `j` trở nên lỗi thời. Không cần xóa chúng; khi lấy ra, kiểm tra: `i` còn sống, còn có hàng xóm phải `j`, và `val[i] + val[j]` đúng bằng tổng đã lưu. Không khớp thì bỏ qua.
- Tổng có thể lên tới khoảng 10^14: dùng số nguyên 64 bit.

### Kiến thức cần có trước

- Phiên bản đơn giản: [3507. Minimum Pair Removal to Sort Array I](#p3507).
- Heap ưu tiên và kỹ thuật xóa lười.
- Danh sách liên kết đôi mô phỏng bằng mảng chỉ số.

### Ý tưởng và sơ đồ

Một lần gộp cặp `(i, j)` với hàng xóm `p` bên trái và `q` bên phải:

```mermaid
flowchart LR
    subgraph T["Trước"]
        P1["p"] --- I1["i"] --- J1["j"] --- Q1["q"]
    end
    subgraph S["Sau"]
        P2["p"] --- I2["i = val[i] + val[j]"] --- Q2["q"]
    end
    T --> S
```

Vòng lặp chính:

```mermaid
flowchart TD
    A{"bad > 0 ?"} -- "Không" --> R(["Trả về ops"])
    A -- "Có" --> B["Lấy (s, i) nhỏ nhất từ heap"]
    B --> C{"i còn sống, có next j<br/>và val[i] + val[j] == s ?"}
    C -- "Không (lỗi thời)" --> A
    C -- "Có" --> D["Trừ các cặp sai cũ:<br/>(p,i), (i,j), (j,q)"]
    D --> E["val[i] = s, gỡ j khỏi danh sách"]
    E --> F["Cộng các cặp sai mới (p,i), (i,q)<br/>đẩy tổng mới vào heap"]
    F --> G["ops = ops + 1"] --> A
```

### Các bước giải

1. Khởi tạo `prev`, `next`, `alive`; đẩy mọi cặp kề `(val[i] + val[i+1], i)` vào heap; đếm `bad`.
2. Trong khi `bad > 0`: lấy mục nhỏ nhất, bỏ qua nếu lỗi thời.
3. Với mục hợp lệ `(s, i)`, `j = next[i]`, `p = prev[i]`, `q = next[j]`: cập nhật `bad` cho ba cặp cũ, gộp, cập nhật `bad` cho hai cặp mới, đẩy hai tổng mới vào heap.
4. Tăng `ops`; cuối cùng trả về `ops`.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi lần gộp đẩy tối đa 2 mục, tổng số mục O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Để tăng tốc mô phỏng, xác định **thông tin mỗi bước cần**, rồi tìm cấu trúc duy trì nó theo cập nhật cục bộ.
- **Đếm vi phạm** (số cặp sai thứ tự) thay cho kiểm tra toàn cục: một thay đổi cục bộ chỉ ảnh hưởng vài cặp.
- Heap + xóa lười + điều kiện hợp lệ khi lấy ra là bộ ba kinh điển khi phần tử trong heap có thể bị thay đổi.
- Chỉ số gốc giữ thứ tự trái-phải trong danh sách liên kết, nên dùng được làm tiêu chí hòa.

### Bài nâng cao gợi ý

- [2593. Find Score of an Array After Marking All Elements](17-sap-xep-heap-chia-de-tri.md#p2593): heap kết hợp đánh dấu hàng xóm.
- [2289. Steps to Make Array Non-decreasing](07-ngan-xep.md#p2289): mô phỏng xóa phần tử cho tới khi mảng không giảm, cần cách đếm thông minh.
- [1046. Last Stone Weight](17-sap-xep-heap-chia-de-tri.md#p1046): mô phỏng gộp với heap, phiên bản đơn giản.

### Bài liên quan (cùng tag)

- [3507. Minimum Pair Removal to Sort Array I](#p3507) (Array, Doubly-Linked List, Hash Table, Heap (Priority Queue), Linked List, Ordered Set, Simulation)
- [4065. Rearrange Array by Removing Distinct Values](17-sap-xep-heap-chia-de-tri.md#p4065) (Array, Hash Table, Heap (Priority Queue), Ordered Set, Simulation)
- [1606. Find Servers That Handled Most Number of Requests](17-sap-xep-heap-chia-de-tri.md#p1606) (Array, Heap (Priority Queue), Ordered Set, Simulation)
- [1912. Design Movie Rental System](15-thiet-ke-cau-truc-du-lieu.md#p1912) (Array, Hash Table, Heap (Priority Queue), Ordered Set)
- [2353. Design a Food Rating System](15-thiet-ke-cau-truc-du-lieu.md#p2353) (Array, Hash Table, Heap (Priority Queue), Ordered Set)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Hash Table, Heap (Priority Queue), Simulation)
