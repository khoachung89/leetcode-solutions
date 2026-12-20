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
| 2 | [Add Two Numbers](#p0002) | Trung bình | Digit-by-digit addition with a carry, building a new list |
| 19 | [Remove Nth Node From End of List](#p0019) | Trung bình | Fast and slow pointers n apart, with a dummy head |
| 21 | [Merge Two Sorted Lists](#p0021) | Dễ | Splice the smaller head onto a dummy-headed tail, then attach the rest |
| 23 | [Merge k Sorted Lists](#p0023) | Khó | Divide and conquer: merge lists in pairs, doubling the gap each round |
| 24 | [Swap Nodes in Pairs](#p0024) | Trung bình | Iterative pointer rewiring of each pair behind a dummy head |
| 25 | [Reverse Nodes in k-Group](#p0025) | Khó | Check k nodes ahead, reverse that group in place, reconnect, repeat |
| 61 | [Rotate List](#p0061) | Trung bình | Measure length, reduce k mod length, cut at the new tail and relink |
| 82 | [Remove Duplicates from Sorted List II](#p0082) | Trung bình | Dummy head; unlink whole runs of repeated values |
| 83 | [Remove Duplicates from Sorted List](#p0083) | Dễ | Single pass, unlinking a node when it repeats its predecessor |
| 86 | [Partition List](#p0086) | Trung bình | Split into two dummy-headed lists (< x and >= x), then join them |
| 92 | [Reverse Linked List II](#p0092) | Trung bình | Dummy head, then repeatedly move the next node to the front of the section |

---

## <a id="p0002"></a>2. Add Two Numbers

**Độ khó:** Trung bình · **Tag:** Linked List, Math, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/add-two-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/0002-add-two-numbers/)

### Bài toán hỏi gì

Hai số nguyên không âm được lưu dưới dạng danh sách liên kết, mỗi nút là một chữ số, **chữ số hàng đơn vị đứng đầu**. Hãy trả về tổng của chúng, cũng dưới dạng danh sách liên kết theo cùng quy ước.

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

- [445. Add Two Numbers II](https://leetcode.com/problems/add-two-numbers-ii/): chữ số hàng cao đứng đầu; cần ngăn xếp hoặc đảo danh sách trước khi cộng.
- [67. Add Binary](04-xu-ly-chuoi.md#p0067): cùng phép cộng có nhớ, nhưng trên chuỗi nhị phân.
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043): nhân hai số lớn dạng chuỗi, mở rộng ý tưởng "tính theo từng chữ số, mang số nhớ".
- [415. Add Strings](https://leetcode.com/problems/add-strings/): cộng hai số dạng chuỗi thập phân, bản trên mảng của bài này.

### Bài liên quan (cùng tag)

- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)
- [24. Swap Nodes in Pairs](#p0024) (Linked List, Recursion)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List, Recursion)
- [50. Pow(x, n)](05-toan-va-bit.md#p0050) (Math, Recursion)
- [60. Permutation Sequence](05-toan-va-bit.md#p0060) (Math, Recursion)
- [7. Reverse Integer](05-toan-va-bit.md#p0007) (Math)

---

## <a id="p0019"></a>19. Remove Nth Node From End of List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) · [Lời giải 4 ngôn ngữ](../../medium/0019-remove-nth-node-from-end-of-list/)

### Bài toán hỏi gì

Cho một danh sách liên kết đơn và số `n`, hãy bỏ đi nút đứng ở vị trí thứ `n` **tính từ cuối** (n = 1 là nút cuối cùng), rồi trả về đầu danh sách sau khi xóa.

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

- [876. Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/): hai con trỏ nhanh/chậm (bước 2 và bước 1) để tìm điểm giữa.
- [141. Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/): con trỏ nhanh/chậm để phát hiện chu trình.
- [61. Rotate List](#p0061): cũng phải tìm điểm cắt tính từ cuối danh sách.
- [1721. Swapping Nodes in a Linked List](https://leetcode.com/problems/swapping-nodes-in-a-linked-list/): cùng lúc cần nút thứ k từ đầu và thứ k từ cuối.

### Bài liên quan (cùng tag)

- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)
- [86. Partition List](#p0086) (Linked List, Two Pointers)
- [2. Add Two Numbers](#p0002) (Linked List)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Two Pointers)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Two Pointers)

---

## <a id="p0021"></a>21. Merge Two Sorted Lists

**Độ khó:** Dễ · **Tag:** Linked List, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-two-sorted-lists/) · [Lời giải 4 ngôn ngữ](../../easy/0021-merge-two-sorted-lists/)

### Bài toán hỏi gì

Có hai danh sách liên kết, mỗi danh sách đã được sắp xếp tăng dần (cho phép bằng nhau). Hãy ghép chúng thành **một** danh sách tăng dần, dùng lại chính các nút đã có, và trả về đầu danh sách mới.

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
- [148. Sort List](https://leetcode.com/problems/sort-list/): sắp xếp trộn cả danh sách liên kết, bài này là bước trộn.
- [1669. Merge In Between Linked Lists](https://leetcode.com/problems/merge-in-between-linked-lists/): luyện thêm thao tác cắt và nối các đoạn danh sách.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [24. Swap Nodes in Pairs](#p0024) (Linked List, Recursion)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List, Recursion)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)

---

## <a id="p0023"></a>23. Merge k Sorted Lists

**Độ khó:** Khó · **Tag:** Linked List, Divide and Conquer, Heap (Priority Queue), Merge Sort, Tournament Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-k-sorted-lists/) · [Lời giải 4 ngôn ngữ](../../hard/0023-merge-k-sorted-lists/)

### Bài toán hỏi gì

Cho một mảng gồm `k` danh sách liên kết, mỗi danh sách đã sắp xếp tăng dần (có thể rỗng). Hãy gộp tất cả các nút thành một danh sách tăng dần duy nhất và trả về đầu của nó.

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

- [148. Sort List](https://leetcode.com/problems/sort-list/): sắp xếp trộn trên danh sách liên kết, dùng đúng hàm trộn hai danh sách.
- [378. Kth Smallest Element in a Sorted Matrix](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/): mỗi hàng là một dãy đã sắp xếp; heap k nguồn như cách thay thế ở đây.
- [373. Find K Pairs with Smallest Sums](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/): lại là "lấy nhỏ nhất từ nhiều dãy đã sắp xếp" bằng heap.
- [264. Ugly Number II](https://leetcode.com/problems/ugly-number-ii/): trộn nhiều dãy sinh ra động, chọn phần tử nhỏ nhất ở mỗi bước.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Divide and Conquer)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p0024"></a>24. Swap Nodes in Pairs

**Độ khó:** Trung bình · **Tag:** Linked List, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/swap-nodes-in-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/0024-swap-nodes-in-pairs/)

### Bài toán hỏi gì

Đổi chỗ từng cặp nút liền kề trong danh sách liên kết (nút 1 với nút 2, nút 3 với nút 4, ...) bằng cách **nối lại con trỏ**, không được đổi giá trị trong nút. Nếu số nút lẻ, nút cuối giữ nguyên.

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
- [206. Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/): thao tác đảo cơ bản nhất, nên thuộc lòng.
- [1721. Swapping Nodes in a Linked List](https://leetcode.com/problems/swapping-nodes-in-a-linked-list/): đổi hai nút ở xa nhau.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List, Recursion)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)

---

## <a id="p0025"></a>25. Reverse Nodes in k-Group

**Độ khó:** Khó · **Tag:** Linked List, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-nodes-in-k-group/) · [Lời giải 4 ngôn ngữ](../../hard/0025-reverse-nodes-in-k-group/)

### Bài toán hỏi gì

Chia danh sách liên kết thành các khối liên tiếp gồm `k` nút và **đảo ngược thứ tự nút trong mỗi khối đủ k nút**; khối cuối nếu thiếu thì giữ nguyên. Chỉ được nối lại con trỏ (không đổi giá trị) và bộ nhớ phụ nên là O(1).

### Cách nghĩ

- **Ngây thơ:** chép k giá trị ra mảng, đảo, ghi lại vào nút. Đề cấm đổi giá trị, và cách này tốn O(k) bộ nhớ.
- **Một cách khác tốn bộ nhớ:** đệ quy "đảo k nút đầu, nối vào kết quả đệ quy của phần còn lại". Đúng và gọn, nhưng sâu n/k tầng ngăn xếp.
- **Chia nhỏ bài toán:** ta đã biết đảo cả danh sách bằng ba con trỏ ([206. Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/)) và đã biết xử lý từng nhóm 2 nút với con trỏ `prev` đứng trước nhóm ([24. Swap Nodes in Pairs](#p0024)). Bài này là ghép hai kỹ năng: với mỗi nhóm, (1) kiểm tra có đủ k nút không, (2) đảo nhóm, (3) nối hai đầu nhóm vào phần còn lại.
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
- [2074. Reverse Nodes in Even Length Groups](https://leetcode.com/problems/reverse-nodes-in-even-length-groups/): nhóm có độ dài tăng dần, chỉ đảo nhóm có số nút chẵn.
- [143. Reorder List](https://leetcode.com/problems/reorder-list/): kết hợp tìm điểm giữa, đảo nửa sau và đan xen hai nửa.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List, Recursion)
- [21. Merge Two Sorted Lists](#p0021) (Linked List, Recursion)
- [24. Swap Nodes in Pairs](#p0024) (Linked List, Recursion)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)

---

## <a id="p0061"></a>61. Rotate List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/rotate-list/) · [Lời giải 4 ngôn ngữ](../../medium/0061-rotate-list/)

### Bài toán hỏi gì

Xoay một danh sách liên kết sang phải `k` lần, mỗi lần đưa nút cuối lên đầu, rồi trả về đầu danh sách mới. `k` có thể lớn hơn rất nhiều so với độ dài danh sách.

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như đề: lặp `k` lần, mỗi lần đi tới nút áp chót để cắt nút cuối đưa lên đầu. Mỗi lần mất O(L), tổng O(k · L); với `k` tới hai tỷ thì không thể.
- **Quan sát 1:** xoay `L` lần thì danh sách trở lại như cũ. Vậy chỉ có `k % L` là quan trọng.
- **Quan sát 2:** xoay phải `k` lần (với `k < L`) không phải là `k` thao tác nhỏ, mà là **một** thao tác lớn: khối `k` nút cuối được nhấc nguyên khối lên trước các nút còn lại. Với danh sách liên kết, "nhấc khối" chỉ tốn hai phép sửa con trỏ: cắt sau nút đuôi mới, và nối đuôi cũ vào đầu cũ.
- Để biết `k % L` và tìm đuôi cũ, phải đi hết danh sách một lần; sau đó đi thêm `L - k - 1` bước để tới đuôi mới. Mẹo hai con trỏ (một con đi trước `k` bước) cũng tìm được điểm cắt, nhưng vẫn phải biết `L` trước để rút gọn `k`, nên không lợi gì hơn.

### Kiến thức cần có trước

- Duyệt danh sách và đếm độ dài.
- Phép chia lấy dư để rút gọn số lần xoay (giống [189. Rotate Array](https://leetcode.com/problems/rotate-array/) trên mảng).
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

- [189. Rotate Array](https://leetcode.com/problems/rotate-array/): cùng bài trên mảng; mẹo đảo ba lần để xoay tại chỗ.
- [19. Remove Nth Node From End of List](#p0019): kỹ thuật tìm nút thứ n từ cuối.
- [725. Split Linked List in Parts](https://leetcode.com/problems/split-linked-list-in-parts/): đếm độ dài trước rồi cắt danh sách thành nhiều đoạn.

### Bài liên quan (cùng tag)

- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)
- [86. Partition List](#p0086) (Linked List, Two Pointers)
- [2. Add Two Numbers](#p0002) (Linked List)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Two Pointers)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Two Pointers)

---

## <a id="p0082"></a>82. Remove Duplicates from Sorted List II

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0082-remove-duplicates-from-sorted-list-ii/)

### Bài toán hỏi gì

Cho một danh sách liên kết đã sắp xếp, hãy loại bỏ **mọi** giá trị xuất hiện từ hai lần trở lên (xóa sạch tất cả các bản của nó), chỉ giữ lại những giá trị vốn chỉ xuất hiện một lần, và trả về danh sách (vẫn đã sắp xếp).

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
- [203. Remove Linked List Elements](https://leetcode.com/problems/remove-linked-list-elements/): xóa mọi nút có giá trị cho trước, luyện nút giả.

### Bài liên quan (cùng tag)

- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [86. Partition List](#p0086) (Linked List, Two Pointers)
- [2. Add Two Numbers](#p0002) (Linked List)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Two Pointers)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Two Pointers)

---

## <a id="p0083"></a>83. Remove Duplicates from Sorted List

**Độ khó:** Dễ · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-list/) · [Lời giải 4 ngôn ngữ](../../easy/0083-remove-duplicates-from-sorted-list/)

### Bài toán hỏi gì

Cho một danh sách liên kết đã sắp xếp, giữ lại **đúng một nút** cho mỗi giá trị và bỏ các bản sao thừa, rồi trả về danh sách (vẫn đã sắp xếp).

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
- [203. Remove Linked List Elements](https://leetcode.com/problems/remove-linked-list-elements/): gỡ nút theo điều kiện, nút đầu có thể bị xóa.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)

---

## <a id="p0086"></a>86. Partition List

**Độ khó:** Trung bình · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-list/) · [Lời giải 4 ngôn ngữ](../../medium/0086-partition-list/)

### Bài toán hỏi gì

Cho danh sách liên kết và giá trị `x`, sắp xếp lại các nút sao cho mọi nút có giá trị nhỏ hơn `x` đứng trước mọi nút có giá trị lớn hơn hoặc bằng `x`. Trong mỗi nhóm, các nút phải giữ **nguyên thứ tự tương đối** như ban đầu.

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

- [328. Odd Even Linked List](https://leetcode.com/problems/odd-even-linked-list/): chia nút theo vị trí chẵn/lẻ rồi ghép, cùng mẫu.
- [75. Sort Colors](02-hai-con-tro.md#p0075): phân hoạch ba nhóm trên mảng (cờ Hà Lan), tại chỗ.
- [725. Split Linked List in Parts](https://leetcode.com/problems/split-linked-list-in-parts/): cắt danh sách thành nhiều phần, lại phải cắt đúng `next` ở cuối mỗi phần.
- [148. Sort List](https://leetcode.com/problems/sort-list/): sắp xếp toàn bộ danh sách; phân hoạch hoặc trộn đều dùng được.

### Bài liên quan (cùng tag)

- [19. Remove Nth Node From End of List](#p0019) (Linked List, Two Pointers)
- [61. Rotate List](#p0061) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](#p0082) (Linked List, Two Pointers)
- [2. Add Two Numbers](#p0002) (Linked List)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Two Pointers)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Two Pointers)

---

## <a id="p0092"></a>92. Reverse Linked List II

**Độ khó:** Trung bình · **Tag:** Linked List · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-linked-list-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0092-reverse-linked-list-ii/)

### Bài toán hỏi gì

Cho danh sách liên kết đơn và hai vị trí (đánh số từ 1) `left <= right`, chỉ đảo ngược đoạn nút từ vị trí `left` tới `right`, phần còn lại giữ nguyên, rồi trả về đầu danh sách. Nên làm trong một lượt duyệt.

### Cách nghĩ

- **Ngây thơ:** chép giá trị của đoạn ra mảng, đảo mảng, ghi lại. O(n) bộ nhớ và chỉ đổi giá trị chứ không đổi nút.
- **Cách "cắt, đảo, nối":** cắt đoạn ra, đảo nó như [206. Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/), rồi nối hai đầu vào. Làm được, nhưng phải nhớ bốn con trỏ biên (nút trước đoạn, đầu đoạn, cuối đoạn, nút sau đoạn) và nối lại cẩn thận.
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

- [206. Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/): đảo toàn bộ, nền tảng của mọi bài đảo.
- [25. Reverse Nodes in k-Group](#p0025): đảo lặp lại theo từng nhóm k nút.
- [234. Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/): đảo nửa sau để so sánh với nửa đầu trong O(1) bộ nhớ.
- [143. Reorder List](https://leetcode.com/problems/reorder-list/): tìm giữa, đảo nửa sau, đan hai nửa.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](#p0002) (Linked List)
- [19. Remove Nth Node From End of List](#p0019) (Linked List)
- [21. Merge Two Sorted Lists](#p0021) (Linked List)
- [23. Merge k Sorted Lists](#p0023) (Linked List)
- [24. Swap Nodes in Pairs](#p0024) (Linked List)
- [25. Reverse Nodes in k-Group](#p0025) (Linked List)
