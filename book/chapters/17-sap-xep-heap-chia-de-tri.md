# Chương 17. Sắp xếp, heap và chia để trị

Chương này gom ba công cụ hay đi cùng nhau. **Sắp xếp** đưa dữ liệu về một thứ tự để các bước sau đơn giản hơn. **Heap** (hàng đợi ưu tiên) luôn cho lấy ra phần tử nhỏ nhất hoặc lớn nhất trong O(log n) mà không cần sắp xếp toàn bộ. **Chia để trị** tách bài toán thành hai nửa, giải từng nửa rồi ghép kết quả, như cách merge sort hoạt động.

Điểm chung của cả ba là câu hỏi: *mình có thật sự cần sắp xếp hết không?* Nhiều bài chỉ cần phần tử thứ k, chỉ cần khoảng cách giữa các phần tử kề nhau, hoặc chỉ cần ghép hai kết quả đã có thứ tự. Khi đó có cách nhanh hơn O(n log n).

## Kiến thức nền

- **Sắp xếp so sánh tốn ít nhất O(n log n).** Muốn nhanh hơn phải dựa vào đặc điểm của dữ liệu: đếm, xô (bucket), cơ số (radix).
- **Phân hoạch (partition) của quicksort:** chia mảng quanh một chốt thành phần nhỏ hơn, bằng và lớn hơn. Quickselect chỉ đi tiếp vào một phía nên trung bình O(n).
- **Heap:** cây nhị phân gần đầy lưu trong mảng, cha luôn nhỏ hơn (hoặc lớn hơn) con. Thêm và lấy đỉnh đều O(log n). Python có `heapq`, C# có `PriorityQueue`, còn JavaScript phải tự viết.
- **Trộn hai dãy đã sắp xếp** bằng hai con trỏ trong O(n + m), là bước ghép của merge sort ([88. Merge Sorted Array](02-hai-con-tro.md#p0088), [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021)).
- **Nguyên lý chuồng bồ câu:** đặt n phần tử vào n + 1 ô thì chắc chắn có ô trống, nên khoảng cách lớn nhất phải nằm giữa hai ô khác nhau ([164. Maximum Gap](#p0164)).

## Các mẫu tư duy thường gặp

1. **Chọn phần tử thứ k bằng quickselect hoặc heap cỡ k:** không cần sắp xếp toàn bộ mảng ([215. Kth Largest Element in an Array](#p0215)).
2. **Chia xô để tránh sắp xếp:** chia miền giá trị thành các xô đều nhau, chỉ giữ nhỏ nhất và lớn nhất của mỗi xô ([164. Maximum Gap](#p0164), [220. Contains Duplicate III](03-cua-so-truot.md#p0220)).
3. **Chia để trị rồi trộn:** giải hai nửa độc lập, phần khó nằm ở bước ghép hai kết quả ([218. The Skyline Problem](#p0218), [148. Sort List](06-danh-sach-lien-ket.md#p0148), [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023)).
4. **Heap để luôn biết phần tử lớn nhất đang "còn hiệu lực":** quét các sự kiện theo thứ tự, thêm và bỏ phần tử khỏi heap ([218. The Skyline Problem](#p0218)).
5. **Sắp xếp theo một phép so sánh tự định nghĩa:** khi thứ tự đúng không phải thứ tự số thông thường ([179. Largest Number](11-tham-lam.md#p0179), [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056)).

```mermaid
flowchart TD
  A{"Cần thứ tự đến mức nào?"} -- "Toàn bộ dãy" --> B["Sắp xếp O(n log n)<br/>hoặc đếm/xô nếu miền giá trị nhỏ"]
  A -- "Chỉ phần tử thứ k" --> C{"Dữ liệu tĩnh hay đến dần?"}
  C -- "Tĩnh" --> C1["Quickselect, trung bình O(n)"]
  C -- "Đến dần" --> C2["Heap cỡ k"]
  A -- "Chỉ khoảng cách giữa các phần tử kề nhau" --> D["Chia xô theo<br/>nguyên lý chuồng bồ câu"]
  A -- "Ghép kết quả của hai nửa" --> E["Chia để trị,<br/>bước trộn hai con trỏ"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 164 | [Maximum Gap](#p0164) | Trung bình | Pigeonhole buckets keeping only each bucket's min and max |
| 215 | [Kth Largest Element in an Array](#p0215) | Trung bình | Quickselect with a random pivot and three-way partition |
| 218 | [The Skyline Problem](#p0218) | Khó | Divide and conquer: merge two skylines like merge sort |

---

## <a id="p0164"></a>164. Maximum Gap

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Bucket Sort, Radix Sort, Pigeonhole Principle · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-gap/) · [Lời giải 4 ngôn ngữ](../../medium/0164-maximum-gap/)

### Bài toán hỏi gì

Nếu sắp xếp mảng số nguyên không âm này, khoảng cách lớn nhất giữa hai phần tử đứng cạnh nhau là bao nhiêu? Mảng có ít hơn hai phần tử thì trả về 0. Yêu cầu thời gian và bộ nhớ tuyến tính.

### Cách nghĩ

- **Ngây thơ:** sắp xếp rồi duyệt các cặp kề nhau: O(n log n). Đúng, ngắn gọn, nhưng đề đòi O(n).
- **Muốn tuyến tính thì phải hỏi:** ta có thực sự cần **toàn bộ** thứ tự không? Ta chỉ cần biết khoảng trống lớn nhất. Có những cặp kề nhau chắc chắn **không thể** là đáp án không?
- **Quan sát then chốt (nguyên lý chuồng bồ câu):** gọi `lo`, `hi` là min và max. Có `n - 1` khoảng giữa các phần tử kề nhau sau khi sắp xếp, tổng của chúng đúng bằng `hi - lo`. Vậy khoảng lớn nhất **ít nhất** bằng trung bình `(hi - lo) / (n - 1)`.
- Chia đoạn `[lo, hi]` thành các **xô** có độ rộng `size = max(1, floor((hi - lo) / (n - 1)))`, không vượt quá giá trị trung bình đó. Hai số cùng một xô chênh nhau **ít hơn** `size`, tức nhỏ hơn hoặc bằng đáp án, nên khoảng lớn nhất **không cần tìm bên trong một xô**. Nó luôn nằm giữa **max của một xô** và **min của xô khác rỗng kế tiếp**.
- Hệ quả đẹp: với mỗi xô chỉ cần nhớ **hai số** (min, max), không cần sắp xếp gì bên trong. Đây là "bucket sort một nửa": phân xô xong là đủ.
- Một hướng khác cũng đạt O(n) là radix sort (giá trị tới 10⁹ nên số chữ số cố định), nhưng lời giải xô gọn và dạy được tư duy chuồng bồ câu.

### Kiến thức cần có trước

- Nguyên lý chuồng bồ câu: tổng cố định chia cho k phần thì có phần ít nhất bằng trung bình.
- Ý tưởng bucket sort: ánh xạ giá trị `x` vào xô `(x - lo) / size`.
- Biết vì sao sắp xếp dựa trên so sánh không thể nhanh hơn O(n log n).

### Ý tưởng và sơ đồ

Với `nums = [1, 10, 5, 3, 8, 20]`: `lo = 1`, `hi = 20`, `n = 6`, `size = floor(19 / 5) = 3`, số xô `= 19 / 3 + 1 = 7`. Xô `b` chứa các giá trị `x` với `(x - 1) / 3 = b`:

```mermaid
flowchart LR
    B0["Xô 0 [1..3]<br/>min 1, max 3"] --> B1["Xô 1 [4..6]<br/>min 5, max 5"]
    B1 --> B2["Xô 2 [7..9]<br/>min 8, max 8"]
    B2 --> B3["Xô 3 [10..12]<br/>min 10, max 10"]
    B3 --> E["Xô 4, 5: rỗng"]
    E --> B6["Xô 6 [19..21]<br/>min 20, max 20"]
```

Các khoảng ứng viên: `5 - 3 = 2`, `8 - 5 = 3`, `10 - 8 = 2`, `20 - 10 = 10`. Đáp án là `10`, nằm ngang qua hai xô rỗng, đúng như lập luận chuồng bồ câu dự đoán.

```mermaid
flowchart TD
    A["Tìm lo, hi"] --> Q{"n < 2 hoặc lo == hi?"}
    Q -- "Có" --> Z(["Trả về 0"])
    Q -- "Không" --> S["size = max(1, (hi - lo) / (n - 1))<br/>số xô = (hi - lo) / size + 1"]
    S --> P["Mỗi x vào xô (x - lo) / size<br/>cập nhật min, max của xô"]
    P --> W["Duyệt xô theo thứ tự, bỏ xô rỗng<br/>khoảng = min xô này - max xô trước"]
    W --> R(["Trả về khoảng lớn nhất"])
```

### Các bước giải

1. Nếu ít hơn hai phần tử, hoặc mọi giá trị bằng nhau, trả về 0.
2. Tính `size` và số xô như trên; tạo hai mảng `min`, `max` cho các xô (đánh dấu xô rỗng).
3. Đưa từng `x` vào xô `(x - lo) / size`, cập nhật min và max của xô.
4. Duyệt các xô theo thứ tự với `prev = lo`; với mỗi xô khác rỗng, ứng viên là `min - prev`, rồi gán `prev = max` của xô.
5. Trả về ứng viên lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n), số xô nhỏ hơn 2n và mỗi phần tử được xử lý một lần.
- **Bộ nhớ:** O(n) cho các xô.

### Sau bài này bạn nên biết

- **Chuồng bồ câu** là công cụ để chứng minh "đáp án ít nhất là bao nhiêu", từ đó biết phần nào của dữ liệu có thể bỏ qua.
- Không phải bài nào liên quan đến thứ tự cũng cần sắp xếp đầy đủ; đôi khi chỉ cần **phân nhóm thô** đúng kích thước.
- Bẫy: `size` phải ít nhất là 1 (khi `hi - lo < n - 1`), nếu không sẽ chia cho 0; xô rỗng phải được bỏ qua khi tính khoảng.
- Khoảng lớn nhất có thể vắt qua nhiều xô rỗng; luôn so với **max của xô khác rỗng gần nhất** trước đó.

### Bài nâng cao gợi ý

- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): dùng xô có độ rộng bằng ngưỡng giá trị để kiểm tra hai số gần nhau trong O(n).
- [41. First Missing Positive](01-mang-va-bang-bam.md#p0041): một bài O(n) khác dựa vào việc đáp án nằm trong một khoảng giá trị giới hạn.
- [287. Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/): nguyên lý chuồng bồ câu áp dụng cùng binary search hoặc phát hiện chu trình.
- [912. Sort an Array](https://leetcode.com/problems/sort-an-array/): luyện cài đặt các thuật toán sắp xếp, kể cả counting sort và radix sort.

### Bài liên quan (cùng tag)

- [220. Contains Duplicate III](03-cua-so-truot.md#p0220) (Array, Bucket Sort, Sorting)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)

---

## <a id="p0215"></a>215. Kth Largest Element in an Array

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Sorting, Heap (Priority Queue), Quickselect · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-largest-element-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/0215-kth-largest-element-in-an-array/)

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k`. Tìm giá trị sẽ đứng ở vị trí thứ `k` nếu sắp xếp mảng giảm dần (các giá trị trùng nhau vẫn tính riêng), lý tưởng là không cần sắp xếp toàn bộ.

### Cách nghĩ

- **Ngây thơ:** sắp xếp rồi lấy phần tử thứ `n - k`: O(n log n). Đúng, nhưng sắp xếp trả lời quá nhiều câu hỏi (vị trí của **mọi** phần tử) trong khi ta chỉ cần một vị trí.
- **Cách thứ hai:** min-heap kích thước `k`, giữ `k` phần tử lớn nhất đã gặp; đỉnh heap là đáp án. O(n log k), rất hợp khi dữ liệu đến dạng luồng.
- **Câu hỏi mở khóa:** sau một lần phân hoạch kiểu quicksort quanh một chốt, chốt nằm đúng vị trí cuối cùng của nó, mọi thứ bên trái nhỏ hơn, bên phải lớn hơn. *Vậy vị trí cần tìm nằm ở bên nào?* Chỉ đi tiếp vào **một** bên, bỏ hẳn bên kia. Đó là **quickselect**: tổng công việc kỳ vọng là n + n/2 + n/4 + ... ≈ 2n, tức O(n).
- **Hai cạm bẫy và cách lời giải xử lý:**
  - *Chốt tệ* (mảng đã sắp xếp, chốt luôn là đầu mút) làm mỗi vòng chỉ bớt một phần tử, thành O(n²). Chọn chốt **ngẫu nhiên** làm trường hợp xấu gần như không xảy ra.
  - *Nhiều giá trị trùng* (ví dụ toàn số 7): phân hoạch hai phần vẫn suy biến. **Phân hoạch ba phần** (nhỏ hơn / bằng / lớn hơn, kiểu cờ Hà Lan) gom hết các giá trị bằng chốt vào giữa; nếu vị trí cần tìm rơi vào khối đó thì trả lời ngay.

### Kiến thức cần có trước

- Phân hoạch của quicksort và phân tích kỳ vọng với chốt ngẫu nhiên.
- Phân hoạch ba màu (cờ Hà Lan) như trong [75. Sort Colors](02-hai-con-tro.md#p0075).
- Hàng đợi ưu tiên (heap), để hiểu cách giải thay thế.

### Ý tưởng và sơ đồ

Một vòng quickselect: phân hoạch đoạn `[lo, hi]` thành ba khối rồi quyết định đi đâu tiếp.

```mermaid
flowchart TD
    P["Chọn chốt ngẫu nhiên trong [lo, hi]"] --> D["Phân hoạch ba phần<br/>[lo, lt): nhỏ hơn | [lt, gt]: bằng | (gt, hi]: lớn hơn"]
    D --> Q{"target nằm ở đâu?"}
    Q -- "target < lt" --> L["hi = lt - 1"]
    Q -- "target > gt" --> R["lo = gt + 1"]
    Q -- "lt <= target <= gt" --> OK(["Trả về chốt"])
    L --> P
    R --> P
```

Ví dụ `nums = [3, 2, 1, 5, 6, 4]`, `k = 2`, nên `target = 6 - 2 = 4` (chỉ số trong thứ tự tăng dần):

```mermaid
flowchart LR
    A["Chốt 3<br/>[2,1] [3] [5,6,4]<br/>lt = gt = 2"] --> B["target 4 > 2<br/>xét [5,6,4]"]
    B --> C["Chốt 5<br/>[4] [5] [6]<br/>lt = gt = 4"]
    C --> D(["target = 4: trả về 5"])
```

### Các bước giải

1. Đặt `target = n - k`, phạm vi `[lo, hi] = [0, n - 1]`.
2. Chọn chốt ngẫu nhiên, phân hoạch ba phần với ba con trỏ `lt`, `i`, `gt`.
3. Nếu `target < lt` thu hẹp sang trái, nếu `target > gt` thu hẹp sang phải, còn lại trả về chốt.
4. Lặp đến khi tìm được (vòng lặp luôn kết thúc vì khối "bằng" không rỗng).

### Độ phức tạp

- **Thời gian:** kỳ vọng O(n); trường hợp xấu nhất O(n²) với xác suất cực nhỏ.
- **Bộ nhớ:** O(1) thêm, làm việc ngay trên mảng (mảng bị sắp xếp lại).

### Sau bài này bạn nên biết

- **Chọn thay vì sắp xếp:** khi chỉ cần một thứ hạng, quickselect cho O(n) kỳ vọng; heap kích thước `k` cho O(n log k) và hợp với dữ liệu luồng.
- Đổi "thứ k lớn nhất" thành "chỉ số `n - k` theo thứ tự tăng" để tránh nhầm lẫn off-by-one.
- Luôn nghĩ tới đầu vào đối kháng: mảng đã sắp xếp và mảng toàn giá trị bằng nhau. Chốt ngẫu nhiên và phân hoạch ba phần giải quyết cả hai.
- Hàm sửa mảng đầu vào; nếu người gọi cần giữ nguyên thì sao chép trước.

### Bài nâng cao gợi ý

- [347. Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/): đếm tần suất rồi chọn `k` phần tử lớn nhất, bằng heap, quickselect hoặc bucket.
- [973. K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/): quickselect theo khoảng cách, trả về cả `k` phần tử chứ không chỉ một.
- [703. Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/): dữ liệu đến dần, min-heap kích thước `k` là lựa chọn tự nhiên.
- [295. Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/): giữ trung vị động bằng hai heap.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](#p0218) (Array, Divide and Conquer, Heap (Priority Queue), Sorting)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Divide and Conquer, Sorting)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Divide and Conquer)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)

---

## <a id="p0218"></a>218. The Skyline Problem

**Độ khó:** Khó · **Tag:** Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Sweep Line, Sorting, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/the-skyline-problem/) · [Lời giải 4 ngôn ngữ](../../hard/0218-the-skyline-problem/)

### Bài toán hỏi gì

Mỗi tòa nhà là một hình chữ nhật đứng trên mặt đất, cho bởi `[trái, phải, cao]`. Trả về đường viền (skyline) của hợp các tòa nhà dưới dạng danh sách điểm then chốt `[x, cao]`: những hoành độ, theo thứ tự tăng, mà tại đó độ cao đường viền thay đổi, kèm độ cao mới. Hai điểm liên tiếp không được có cùng độ cao.

### Cách nghĩ

- **Nhìn đúng bản chất:** skyline là một **hàm bậc thang** `H(x)` = độ cao lớn nhất trong các tòa nhà phủ `x`. Ta chỉ cần ghi lại những chỗ `H` đổi giá trị.
- **Ngây thơ:** với mỗi hoành độ biên (có `2n` cái), quét mọi tòa nhà để tìm độ cao lớn nhất phủ nó: O(n²).
- **Câu hỏi mở khóa 1 (chia để trị):** *skyline của hợp hai nhóm tòa nhà liên hệ thế nào với skyline của từng nhóm?* Nó là **max từng điểm** của hai hàm bậc thang. Và max của hai hàm bậc thang tính được bằng cách đi song song qua các điểm then chốt của cả hai theo thứ tự `x`, giống hệt bước trộn của merge sort. Skyline của một tòa nhà chỉ có hai điểm. Chia đôi, giải từng nửa, trộn: O(n log n). Đây là cách kho chọn.
- **Câu hỏi mở khóa 2 (quét):** *khi quét từ trái sang phải, tại mỗi `x` ta cần biết gì?* Độ cao lớn nhất trong các tòa đang "mở". Đó là việc của **max-heap** (với xóa trễ) hoặc tập có thứ tự. Cũng O(n log n), nhưng cần heap, mà JS/TS không có sẵn; chia để trị đọc giống nhau ở cả bốn ngôn ngữ.
- **Chi tiết dễ sai khi trộn:** nếu cả hai skyline có điểm tại **cùng một `x`**, phải cập nhật **cả hai** độ cao trước khi lấy max. Nếu xử lý từng điểm một, sẽ sinh ra một điểm trung gian thừa cùng hoành độ. Ngoài ra, chỉ thêm điểm khi độ cao thực sự thay đổi, nhờ đó các tòa nhà nối liền cùng độ cao gộp lại thành một đoạn.

### Kiến thức cần có trước

- Trộn hai dãy đã sắp xếp ([88. Merge Sorted Array](02-hai-con-tro.md#p0088), [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021)) và merge sort ([148. Sort List](06-danh-sach-lien-ket.md#p0148)).
- Chia để trị với đệ quy trên khoảng chỉ số.
- Hàng đợi ưu tiên, nếu muốn tự cài cách quét.

### Ý tưởng và sơ đồ

Cây chia để trị cho 4 tòa nhà A, B, C, D:

```mermaid
flowchart TD
    ALL["build(A..D)"] --> L["build(A..B)"]
    ALL --> R["build(C..D)"]
    L --> LA["A: [[l,h],[r,0]]"]
    L --> LB["B: [[l,h],[r,0]]"]
    R --> RC["C"]
    R --> RD["D"]
    LA --> ML["merge"]
    LB --> ML
    RC --> MR["merge"]
    RD --> MR
    ML --> MALL(["merge: skyline cuối"])
    MR --> MALL
```

Bước trộn `a = [[2,10],[9,0]]` (tòa `[2,9,10]`) với `b = [[3,15],[7,0]]` (tòa `[3,7,15]`):

```mermaid
flowchart LR
    S["ha = 0, hb = 0"] --> X2["x = 2: ha = 10<br/>max 10: thêm [2,10]"]
    X2 --> X3["x = 3: hb = 15<br/>max 15: thêm [3,15]"]
    X3 --> X7["x = 7: hb = 0<br/>max 10: thêm [7,10]"]
    X7 --> X9["x = 9: ha = 0<br/>max 0: thêm [9,0]"]
    X9 --> OUT(["[[2,10],[3,15],[7,10],[9,0]]"])
```

### Các bước giải

1. `build(lo, hi)`: nếu chỉ một tòa, trả về `[[trái, cao], [phải, 0]]`; ngược lại trộn `build(lo, mid)` và `build(mid + 1, hi)`.
2. `merge(a, b)`: hai chỉ số `i, j`, hai độ cao hiện tại `ha = hb = 0`.
3. Lấy `x` nhỏ nhất trong hai điểm kế tiếp; cập nhật `ha` nếu `a` có điểm tại `x`, cập nhật `hb` nếu `b` có điểm tại `x` (cả hai nếu bằng nhau), tiến các chỉ số tương ứng.
4. `h = max(ha, hb)`; chỉ thêm `[x, h]` khi `h` khác độ cao của điểm cuối đã thêm.
5. Trả về `build(0, n - 1)`.

### Độ phức tạp

- **Thời gian:** O(n log n): log n tầng trộn, mỗi tầng tuyến tính theo tổng số điểm then chốt.
- **Bộ nhớ:** O(n) cho các skyline đang trộn, O(log n) cho đệ quy.

### Sau bài này bạn nên biết

- **Hợp = max từng điểm:** khi kết quả của hợp hai phần tính được từ kết quả của từng phần bằng một phép trộn tuyến tính, chia để trị cho O(n log n).
- Hai lối giải kinh điển cho bài hình học trên trục: **chia để trị** và **đường quét + heap**. Đáng cài cả hai.
- Cẩn thận với **hoành độ trùng nhau** và **độ cao lặp lại**: đó là nguồn gốc của hầu hết lỗi ở bài này.
- Toạ độ có thể tới 2³¹ - 1: khi dùng giá trị canh "vô cực" trong C#, dùng `long` để không trùng với toạ độ thật.

### Bài nâng cao gợi ý

- [850. Rectangle Area II](https://leetcode.com/problems/rectangle-area-ii/): diện tích hợp các hình chữ nhật, đường quét kết hợp nén toạ độ hoặc cây phân đoạn.
- [699. Falling Squares](https://leetcode.com/problems/falling-squares/): độ cao chồng khối theo thời gian, luyện cây phân đoạn trên khoảng.
- [315. Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/): một bài khác mà bước trộn của merge sort mang thêm thông tin.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn nhiều danh sách đã sắp xếp, cùng ý tưởng trộn theo cặp hoặc dùng heap.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Array, Divide and Conquer, Heap (Priority Queue), Sorting)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Divide and Conquer, Sorting)
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220) (Array, Ordered Set, Sorting)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Divide and Conquer)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
