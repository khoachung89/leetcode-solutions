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
| 164 | [Maximum Gap](#p0164) · [▶ Hoạt hình](../../medium/0164-maximum-gap/animation.html) | Trung bình | Pigeonhole buckets keeping only each bucket's min and max |
| 215 | [Kth Largest Element in an Array](#p0215) · [▶ Hoạt hình](../../medium/0215-kth-largest-element-in-an-array/animation.html) | Trung bình | Quickselect with a random pivot and three-way partition |
| 218 | [The Skyline Problem](#p0218) · [▶ Hoạt hình](../../hard/0218-the-skyline-problem/animation.html) | Khó | Divide and conquer: merge two skylines like merge sort |
| 313 | [Super Ugly Number](#p0313) · [▶ Hoạt hình](../../medium/0313-super-ugly-number/animation.html) | Trung bình | One pointer per prime merging the sorted multiples (k-way merge DP) |
| 324 | [Wiggle Sort II](#p0324) · [▶ Hoạt hình](../../medium/0324-wiggle-sort-ii/animation.html) | Trung bình | Sort, then interleave both halves in reverse |
| 373 | [Find K Pairs with Smallest Sums](#p0373) · [▶ Hoạt hình](../../medium/0373-find-k-pairs-with-smallest-sums/animation.html) | Trung bình | K-way merge with a min-heap |
| 395 | [Longest Substring with At Least K Repeating Characters](#p0395) · [▶ Hoạt hình](../../medium/0395-longest-substring-with-at-least-k-repeating-characters/animation.html) | Trung bình | Divide and conquer on letters that occur fewer than k times |
| 451 | [Sort Characters By Frequency](#p0451) · [▶ Hoạt hình](../../medium/0451-sort-characters-by-frequency/animation.html) | Trung bình | Counting and bucket sort by frequency |
| 493 | [Reverse Pairs](#p0493) · [▶ Hoạt hình](../../hard/0493-reverse-pairs/animation.html) | Khó | Merge sort counting across halves |
| 912 | [Sort an Array](#p0912) · [▶ Hoạt hình](../../medium/0912-sort-an-array/animation.html) | Trung bình | Merge sort with a reusable buffer |
| 973 | [K Closest Points to Origin](#p0973) · [▶ Hoạt hình](../../medium/0973-k-closest-points-to-origin/animation.html) | Trung bình | Quickselect on squared distance |
| 1046 | [Last Stone Weight](#p1046) · [▶ Hoạt hình](../../easy/1046-last-stone-weight/animation.html) | Dễ | Max-heap simulation |
| 1051 | [Height Checker](#p1051) · [▶ Hoạt hình](../../easy/1051-height-checker/animation.html) | Dễ | Counting sort, then compare position by position |
| 1122 | [Relative Sort Array](#p1122) · [▶ Hoạt hình](../../easy/1122-relative-sort-array/animation.html) | Dễ | Counting sort guided by the order of arr2 |
| 1200 | [Minimum Absolute Difference](#p1200) · [▶ Hoạt hình](../../easy/1200-minimum-absolute-difference/animation.html) | Dễ | Sort, then scan adjacent gaps |
| 1333 | [Filter Restaurants by Vegan-Friendly, Price and Distance](#p1333) · [▶ Hoạt hình](../../medium/1333-filter-restaurants-by-vegan-friendly-price-and-distance/animation.html) | Trung bình | Filter, then sort by a composite key |
| 1337 | [The K Weakest Rows in a Matrix](#p1337) · [▶ Hoạt hình](../../easy/1337-the-k-weakest-rows-in-a-matrix/animation.html) | Dễ | Binary search soldier counts, sort by (count, index) |
| 1569 | [Number of Ways to Reorder Array to Get Same BST](#p1569) · [▶ Hoạt hình](../../hard/1569-number-of-ways-to-reorder-array-to-get-same-bst/animation.html) | Khó | Divide and conquer with binomial interleavings |
| 1606 | [Find Servers That Handled Most Number of Requests](#p1606) · [▶ Hoạt hình](../../hard/1606-find-servers-that-handled-most-number-of-requests/animation.html) | Khó | Simulation with two heaps (busy by end time, free by rotated index) |
| 1675 | [Minimize Deviation in Array](#p1675) · [▶ Hoạt hình](../../hard/1675-minimize-deviation-in-array/animation.html) | Khó | Double the odds, then keep halving the maximum with a max-heap |
| 1705 | [Maximum Number of Eaten Apples](#p1705) · [▶ Hoạt hình](../../medium/1705-maximum-number-of-eaten-apples/animation.html) | Trung bình | Greedy: min-heap by rot day, eat the apple that rots first |
| 1738 | [Find Kth Largest XOR Coordinate Value](#p1738) · [▶ Hoạt hình](../../medium/1738-find-kth-largest-xor-coordinate-value/animation.html) | Trung bình | 2D prefix XOR, then sort the values |
| 1792 | [Maximum Average Pass Ratio](#p1792) · [▶ Hoạt hình](../../medium/1792-maximum-average-pass-ratio/animation.html) | Trung bình | Greedy with a max-heap on marginal gain |
| 1801 | [Number of Orders in the Backlog](#p1801) · [▶ Hoạt hình](../../medium/1801-number-of-orders-in-the-backlog/animation.html) | Trung bình | Order book with a max-heap of buys and a min-heap of sells |
| 1834 | [Single-Threaded CPU](#p1834) · [▶ Hoạt hình](../../medium/1834-single-threaded-cpu/animation.html) | Trung bình | Event simulation with a min-heap |
| 1847 | [Closest Room](#p1847) · [▶ Hoạt hình](../../hard/1847-closest-room/animation.html) | Khó | Offline queries by size descending; Fenwick tree as an ordered set of room ids |
| 1851 | [Minimum Interval to Include Each Query](#p1851) · [▶ Hoạt hình](../../hard/1851-minimum-interval-to-include-each-query/animation.html) | Khó | Offline sweep over sorted queries with a min-heap of interval sizes |
| 1882 | [Process Tasks Using Servers](#p1882) · [▶ Hoạt hình](../../medium/1882-process-tasks-using-servers/animation.html) | Trung bình | Two heaps (free and busy servers) with a time jump |
| 1942 | [The Number of the Smallest Unoccupied Chair](#p1942) · [▶ Hoạt hình](../../medium/1942-the-number-of-the-smallest-unoccupied-chair/animation.html) | Trung bình | Event sweep with two min-heaps (free chairs, leaving times) |
| 1962 | [Remove Stones to Minimize the Total](#p1962) · [▶ Hoạt hình](../../medium/1962-remove-stones-to-minimize-the-total/animation.html) | Trung bình | Greedy: always halve the largest pile (bucket counts as a max-heap) |
| 2054 | [Two Best Non-Overlapping Events](#p2054) · [▶ Hoạt hình](../../medium/2054-two-best-non-overlapping-events/animation.html) | Trung bình | Sort by start, suffix maximum and binary search |
| 2102 | [Sequentially Ordinal Rank Tracker](#p2102) · [▶ Hoạt hình](../../hard/2102-sequentially-ordinal-rank-tracker/animation.html) | Khó | Two heaps split at the query rank |
| 2144 | [Minimum Cost of Buying Candies With Discount](#p2144) · [▶ Hoạt hình](../../easy/2144-minimum-cost-of-buying-candies-with-discount/animation.html) | Dễ | Sort descending, every third item is free |
| 2163 | [Minimum Difference in Sums After Removal of Elements](#p2163) · [▶ Hoạt hình](../../hard/2163-minimum-difference-in-sums-after-removal-of-elements/animation.html) | Khó | Prefix min-sums and suffix max-sums with heaps |
| 2191 | [Sort the Jumbled Numbers](#p2191) · [▶ Hoạt hình](../../medium/2191-sort-the-jumbled-numbers/animation.html) | Trung bình | Precompute mapped keys, then stable sort |
| 2208 | [Minimum Operations to Halve Array Sum](#p2208) · [▶ Hoạt hình](../../medium/2208-minimum-operations-to-halve-array-sum/animation.html) | Trung bình | Greedy with a max-heap: always halve the largest |
| 2231 | [Largest Number After Digit Swaps by Parity](#p2231) · [▶ Hoạt hình](../../easy/2231-largest-number-after-digit-swaps-by-parity/animation.html) | Dễ | Sort each parity's digits descending and refill their positions |
| 2233 | [Maximum Product After K Increments](#p2233) · [▶ Hoạt hình](../../medium/2233-maximum-product-after-k-increments/animation.html) | Trung bình | Greedy: raise the minimum, done in bulk by leveling a sorted prefix |
| 2274 | [Maximum Consecutive Floors Without Special Floors](#p2274) · [▶ Hoạt hình](../../medium/2274-maximum-consecutive-floors-without-special-floors/animation.html) | Trung bình | Sort and take the largest gap |
| 2386 | [Find the K-Sum of an Array](#p2386) · [▶ Hoạt hình](../../hard/2386-find-the-k-sum-of-an-array/animation.html) | Khó | Max sum minus the k-th smallest loss, found with a min-heap |
| 2402 | [Meeting Rooms III](#p2402) · [▶ Hoạt hình](../../hard/2402-meeting-rooms-iii/animation.html) | Khó | Two heaps: free rooms by number, busy rooms by end time |
| 2406 | [Divide Intervals Into Minimum Number of Groups](#p2406) · [▶ Hoạt hình](../../medium/2406-divide-intervals-into-minimum-number-of-groups/animation.html) | Trung bình | Sorted starts and ends, sweep for maximum overlap |
| 2418 | [Sort the People](#p2418) · [▶ Hoạt hình](../../easy/2418-sort-the-people/animation.html) | Dễ | Sort indexes by height in descending order |
| 2456 | [Most Popular Video Creator](#p2456) · [▶ Hoạt hình](../../medium/2456-most-popular-video-creator/animation.html) | Trung bình | Hash maps of view totals and best video per creator |
| 2462 | [Total Cost to Hire K Workers](#p2462) · [▶ Hoạt hình](../../medium/2462-total-cost-to-hire-k-workers/animation.html) | Trung bình | Min-heap over two candidate ends with two pointers |
| 2500 | [Delete Greatest Value in Each Row](#p2500) · [▶ Hoạt hình](../../easy/2500-delete-greatest-value-in-each-row/animation.html) | Dễ | Sort each row, sum column maxima |
| 2530 | [Maximal Score After Applying K Operations](#p2530) · [▶ Hoạt hình](../../medium/2530-maximal-score-after-applying-k-operations/animation.html) | Trung bình | Greedy with a max-heap |
| 2532 | [Time to Cross a Bridge](#p2532) · [▶ Hoạt hình](../../hard/2532-time-to-cross-a-bridge/animation.html) | Khó | Event simulation with four priority queues |
| 2542 | [Maximum Subsequence Score](#p2542) · [▶ Hoạt hình](../../medium/2542-maximum-subsequence-score/animation.html) | Trung bình | Sort by the minimum factor, min-heap of the k largest sums |
| 2545 | [Sort the Students by Their Kth Score](#p2545) · [▶ Hoạt hình](../../medium/2545-sort-the-students-by-their-kth-score/animation.html) | Trung bình | Sort rows by a key column |
| 2551 | [Put Marbles in Bags](#p2551) · [▶ Hoạt hình](../../hard/2551-put-marbles-in-bags/animation.html) | Khó | Greedy: sort boundary pair sums |
| 2558 | [Take Gifts From the Richest Pile](#p2558) · [▶ Hoạt hình](../../easy/2558-take-gifts-from-the-richest-pile/animation.html) | Dễ | Max-heap simulation |
| 2593 | [Find Score of an Array After Marking All Elements](#p2593) · [▶ Hoạt hình](../../medium/2593-find-score-of-an-array-after-marking-all-elements/animation.html) | Trung bình | Sort indices by (value, index) and simulate marking |
| 4055 | [Count Shadow Pairs II](#p4055) · [▶ Hoạt hình](../../hard/4055-count-shadow-pairs-ii/animation.html) | Khó | Divide and conquer with a Fenwick tree (empty-rectangle pairs) |
| 4065 | [Rearrange Array by Removing Distinct Values](#p4065) · [▶ Hoạt hình](../../easy/4065-rearrange-array-by-removing-distinct-values/animation.html) | Dễ | Counting, then round-by-round output |
| 4099 | [Minimum Operations to Sort With Locked Indices](#p4099) · [▶ Hoạt hình](../../medium/4099-minimum-operations-to-sort-with-locked-indices/animation.html) | Trung bình | Forced unlocks plus inversion count (Fenwick tree) |
| 4147 | [Sum of Subarray Extremum Ratios II](#p4147) · [▶ Hoạt hình](../../hard/4147-sum-of-subarray-extremum-ratios-ii/animation.html) | Khó | Divide and conquer with prefix sums |

---

## <a id="p0164"></a>164. Maximum Gap

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Bucket Sort, Radix Sort, Pigeonhole Principle · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-gap/) · [Lời giải 4 ngôn ngữ](../../medium/0164-maximum-gap/) · **[▶ Xem hoạt hình](../../medium/0164-maximum-gap/animation.html)**

### Bài toán hỏi gì

Nếu sắp xếp mảng số nguyên không âm này, khoảng cách lớn nhất giữa hai phần tử đứng cạnh nhau là bao nhiêu? Mảng có ít hơn hai phần tử thì trả về 0. Yêu cầu thời gian và bộ nhớ tuyến tính.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumGap(nums: int[]) → int`

```text
nums = [3, 6, 9, 1]
→ 3

nums = [10]
→ 0

nums = [5, 5, 5, 5]
→ 0
```

### Giải thích ví dụ

Sắp xếp lại được `1, 3, 6, 9`, các khoảng cách kề nhau là 2, 3, 3, lớn nhất là 3. Ở ví dụ thứ ba, mọi phần tử bằng nhau nên khoảng cách nào cũng là 0.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`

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
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): nguyên lý chuồng bồ câu áp dụng cùng binary search hoặc phát hiện chu trình.
- [912. Sort an Array](#p0912): luyện cài đặt các thuật toán sắp xếp, kể cả counting sort và radix sort.

### Bài liên quan (cùng tag)

- [912. Sort an Array](#p0912) (Array, Bucket Sort, Radix Sort, Sorting)
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220) (Array, Bucket Sort, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Bucket Sort, Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Bucket Sort, Sorting)
- [2343. Query Kth Smallest Trimmed Number](04-xu-ly-chuoi.md#p2343) (Array, Radix Sort, Sorting)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)

---

## <a id="p0215"></a>215. Kth Largest Element in an Array

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Sorting, Heap (Priority Queue), Quickselect · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-largest-element-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/0215-kth-largest-element-in-an-array/) · **[▶ Xem hoạt hình](../../medium/0215-kth-largest-element-in-an-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k`. Tìm giá trị sẽ đứng ở vị trí thứ `k` nếu sắp xếp mảng giảm dần (các giá trị trùng nhau vẫn tính riêng), lý tưởng là không cần sắp xếp toàn bộ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findKthLargest(nums: int[], k: int) → int`

```text
nums = [3, 2, 1, 5, 6, 4], k = 2
→ 5

nums = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4
→ 4

nums = [1], k = 1
→ 1
```

### Giải thích ví dụ

Xếp giảm dần được `6, 5, 4, 3, 2, 1`, số đứng thứ hai là 5. Ở ví dụ thứ hai, thứ tự là `6, 5, 5, 4, …`; hai số 5 được tính riêng nên số đứng thứ tư là 4.

### Giới hạn

- `1 ≤ k ≤ nums.length ≤ 10⁵`
- `-10⁴ ≤ nums[i] ≤ 10⁴`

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

- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): đếm tần suất rồi chọn `k` phần tử lớn nhất, bằng heap, quickselect hoặc bucket.
- [973. K Closest Points to Origin](#p0973): quickselect theo khoảng cách, trả về cả `k` phần tử chứ không chỉ một.
- [703. Kth Largest Element in a Stream](15-thiet-ke-cau-truc-du-lieu.md#p0703): dữ liệu đến dần, min-heap kích thước `k` là lựa chọn tự nhiên.
- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): giữ trung vị động bằng hai heap.

### Bài liên quan (cùng tag)

- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [973. K Closest Points to Origin](#p0973) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [1738. Find Kth Largest XOR Coordinate Value](#p1738) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [1985. Find the Kth Largest Integer in the Array](04-xu-ly-chuoi.md#p1985) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [2343. Query Kth Smallest Trimmed Number](04-xu-ly-chuoi.md#p2343) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [218. The Skyline Problem](#p0218) (Array, Divide and Conquer, Heap (Priority Queue), Sorting)

---

## <a id="p0218"></a>218. The Skyline Problem

**Độ khó:** Khó · **Tag:** Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Sweep Line, Sorting, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/the-skyline-problem/) · [Lời giải 4 ngôn ngữ](../../hard/0218-the-skyline-problem/) · **[▶ Xem hoạt hình](../../hard/0218-the-skyline-problem/animation.html)**

### Bài toán hỏi gì

Mỗi tòa nhà là một hình chữ nhật đứng trên mặt đất, cho bởi `[trái, phải, cao]`. Trả về đường viền (skyline) của hợp các tòa nhà dưới dạng danh sách điểm then chốt `[x, cao]`: những hoành độ, theo thứ tự tăng, mà tại đó độ cao đường viền thay đổi, kèm độ cao mới. Hai điểm liên tiếp không được có cùng độ cao.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getSkyline(buildings: int[][]) → int[][]`

```text
buildings = [[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]
→ [[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]]

buildings = [[0, 2, 3], [2, 5, 3]]
→ [[0, 3], [5, 0]]

buildings = [[1, 5, 7]]
→ [[1, 7], [5, 0]]
```

### Giải thích ví dụ

Độ cao tăng lên 10 tại `x = 2` và lên 15 tại `x = 3`. Tại `x = 7` tòa cao 15 kết thúc, còn lại tòa cao 12 nên hạ xuống 12, rồi về 0 tại `x = 12`. Cụm sau lên 10 tại 15, hạ xuống 8 tại 20 và về 0 tại 24. Tại `x = 9` và `x = 19` không có điểm nào vì tòa thấp hơn bị che, đường viền không đổi.

### Giới hạn

- `1 ≤ buildings.length ≤ 10⁴`
- `0 ≤ left_i < right_i ≤ 2³¹ - 1`
- `1 ≤ height_i ≤ 2³¹ - 1`
- `buildings` được sắp xếp không giảm theo `left_i`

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

- [850. Rectangle Area II](18-mang-cong-don-va-cay-fenwick.md#p0850): diện tích hợp các hình chữ nhật, đường quét kết hợp nén toạ độ hoặc cây phân đoạn.
- [699. Falling Squares](18-mang-cong-don-va-cay-fenwick.md#p0699): độ cao chồng khối theo thời gian, luyện cây phân đoạn trên khoảng.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): một bài khác mà bước trộn của merge sort mang thêm thông tin.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn nhiều danh sách đã sắp xếp, cùng ý tưởng trộn theo cặp hoặc dùng heap.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)
- [493. Reverse Pairs](#p0493) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)
- [1649. Create Sorted Array through Instructions](18-mang-cong-don-va-cay-fenwick.md#p1649) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)
- [2179. Count Good Triplets in an Array](18-mang-cong-don-va-cay-fenwick.md#p2179) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)
- [2426. Number of Pairs Satisfying Inequality](18-mang-cong-don-va-cay-fenwick.md#p2426) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)

---

## <a id="p0313"></a>313. Super Ugly Number

**Độ khó:** Trung bình · **Tag:** Array, Math, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/super-ugly-number/) · [Lời giải 4 ngôn ngữ](../../medium/0313-super-ugly-number/) · **[▶ Xem hoạt hình](../../medium/0313-super-ugly-number/animation.html)**

### Bài toán hỏi gì

Một số nguyên dương gọi là "siêu xấu" nếu mọi thừa số nguyên tố của nó đều thuộc một danh sách số nguyên tố cho trước (số 1 được tính là số đầu tiên). Tìm số siêu xấu thứ `n` theo thứ tự tăng dần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `nthSuperUglyNumber(n: int, primes: int[]) → int`

```text
n = 12, primes = [2, 7, 13, 19]
→ 32

n = 1, primes = [2, 3, 5]
→ 1

n = 10, primes = [2, 3, 5]
→ 12
```

### Giải thích ví dụ

Các số chỉ có thừa số nguyên tố trong `2, 7, 13, 19`, xếp tăng dần, là `1, 2, 4, 7, 8, 13, 14, 16, 19, 26, 28, 32`. Số thứ 12 là `32`.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `1 ≤ primes.length ≤ 100`
- `2 ≤ primes[i] ≤ 1000`
- `primes[i]` chắc chắn là số nguyên tố
- Các giá trị trong `primes` đôi một khác nhau và được sắp xếp tăng dần

### Cách nghĩ

- **Ngây thơ:** duyệt 1, 2, 3, ... và phân tích thừa số từng số. Các số siêu xấu thưa dần rất nhanh, nên phải duyệt cực nhiều số.
- **Đảo chiều: sinh thay vì lọc.** Mọi số siêu xấu (trừ 1) đều bằng **một số siêu xấu nhỏ hơn nhân với một số nguyên tố** trong danh sách. Vậy chỉ cần sinh từ các số đã có.
- **Câu hỏi mở khóa:** *sinh theo đúng thứ tự tăng dần thế nào?* Với mỗi số nguyên tố `p`, dãy `ugly[0]*p, ugly[1]*p, ugly[2]*p, ...` tự nó đã tăng dần. Đáp án là **trộn k dãy đã sắp xếp** này lại, bỏ trùng.
- Trộn k dãy: mỗi số nguyên tố giữ một **con trỏ** `idx[j]` vào mảng `ugly`. Ứng viên của nó là `ugly[idx[j]] * primes[j]`. Số tiếp theo là ứng viên nhỏ nhất.
- **Bẫy trùng lặp:** 14 = 2·7 = 7·2 xuất hiện ở hai dãy. Cách xử lý: sau khi chọn giá trị nhỏ nhất, **tăng con trỏ của mọi số nguyên tố có ứng viên bằng nó**, không chỉ một.
- Đây là dạng tổng quát của [264. Ugly Number II](10-quy-hoach-dong.md#p0264) (chỉ có 2, 3, 5).

### Kiến thức cần có trước

- Định nghĩa và kiểm tra số xấu ([263. Ugly Number](05-toan-va-bit.md#p0263)).
- Trộn các dãy đã sắp xếp ([21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021), [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023)).
- Quy hoạch động: kết quả mới xây từ kết quả cũ.

### Ý tưởng và sơ đồ

Mỗi số nguyên tố là một "dòng chảy" bội số, trộn lại bằng cách lấy giá trị nhỏ nhất:

```mermaid
flowchart LR
    U["Mảng ugly đã có<br/>1, 2, 4, 7, 8, ..."] --> P2["Dòng nhân 2<br/>ugly[idx0] * 2"]
    U --> P7["Dòng nhân 7<br/>ugly[idx1] * 7"]
    U --> P13["Dòng nhân 13<br/>ugly[idx2] * 13"]
    P2 --> M{"Lấy min"}
    P7 --> M
    P13 --> M
    M -- "nối vào cuối" --> U
```

Với `primes = [2, 7]`, vài bước đầu (ứng viên của 2 và của 7):

```mermaid
flowchart TD
    S0["ugly = [1]<br/>ứng viên: 2, 7"] -- "min 2, tăng con trỏ của 2" --> S1["ugly = [1, 2]<br/>ứng viên: 4, 7"]
    S1 -- "min 4" --> S2["ugly = [1, 2, 4]<br/>ứng viên: 8, 7"]
    S2 -- "min 7, tăng con trỏ của 7" --> S3["ugly = [1, 2, 4, 7]<br/>ứng viên: 8, 14"]
    S3 -- "min 8" --> S4["ugly = [1, 2, 4, 7, 8]<br/>ứng viên: 14, 14"]
    S4 -- "min 14, tăng CẢ HAI con trỏ" --> S5["ugly = [..., 14]<br/>ứng viên: 16, 28"]
```

### Các bước giải

1. `ugly[0] = 1`; với mỗi số nguyên tố `j`: `idx[j] = 0`, `next[j] = primes[j]`.
2. Với `i` từ 1 đến `n - 1`:
   - `ugly[i] = min(next)`;
   - mọi `j` có `next[j] == ugly[i]`: `idx[j] += 1`, `next[j] = ugly[idx[j]] * primes[j]`.
3. Trả về `ugly[n - 1]`.

### Độ phức tạp

- **Thời gian:** O(n · k) với k số nguyên tố; dùng heap có thể đạt O(n log k).
- **Bộ nhớ:** O(n + k).

### Sau bài này bạn nên biết

- **Sinh có thứ tự thay vì lọc**: khi tập cần tìm được tạo từ chính nó qua vài phép biến đổi, hãy sinh trực tiếp.
- Mẫu **k con trỏ trộn k dãy**; luôn nhớ xử lý phần tử trùng bằng cách tăng mọi con trỏ bằng min.
- Ứng viên có thể vượt 32 bit dù đáp án nằm trong giới hạn; C# dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [264. Ugly Number II](10-quy-hoach-dong.md#p0264): trường hợp riêng với ba số nguyên tố 2, 3, 5.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn k danh sách đã sắp xếp bằng heap, cùng cấu trúc với bài này.
- [373. Find K Pairs with Smallest Sums](#p0373): sinh k phần tử nhỏ nhất từ nhiều dòng đã sắp xếp bằng heap.
- [1201. Ugly Number III](05-toan-va-bit.md#p1201): biến thể khác hẳn, giải bằng tìm nhị phân và bao hàm loại trừ.

### Bài liên quan (cùng tag)

- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Dynamic Programming, Math)
- [396. Rotate Function](05-toan-va-bit.md#p0396) (Array, Dynamic Programming, Math)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Dynamic Programming, Math)
- [553. Optimal Division](05-toan-va-bit.md#p0553) (Array, Dynamic Programming, Math)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Dynamic Programming, Math)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Array, Dynamic Programming, Math)

---

## <a id="p0324"></a>324. Wiggle Sort II

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Greedy, Sorting, Quickselect · [Đề bài trên LeetCode](https://leetcode.com/problems/wiggle-sort-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0324-wiggle-sort-ii/) · **[▶ Xem hoạt hình](../../medium/0324-wiggle-sort-ii/animation.html)**

### Bài toán hỏi gì

Sắp xếp lại mảng ngay tại chỗ sao cho các phần tử lên xuống xen kẽ một cách ngặt: vị trí chẵn là "đáy", nhỏ hơn hai hàng xóm; vị trí lẻ là "đỉnh", lớn hơn hai hàng xóm. Đề đảm bảo luôn có đáp án, và chấp nhận bất kỳ cách xếp hợp lệ nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `wiggleSort(nums: int[])`

```text
nums = [1, 5, 1, 1, 6, 4]
→ nums = [1, 4, 1, 5, 1, 6]

nums = [1, 3, 2, 2, 3, 1]
→ nums = [1, 2, 1, 3, 2, 3]

nums = [1]
→ nums = [1]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.
- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Trong `[1, 4, 1, 5, 1, 6]`, các vị trí chẵn 0, 2, 4 đều là `1`, còn các vị trí lẻ là `4`, `5`, `6`. Mỗi số ở vị trí lẻ đều lớn hơn hẳn hai số bên cạnh: `1 < 4 > 1 < 5 > 1 < 6`.

### Giới hạn

- `1 ≤ nums.length ≤ 5·10⁴`
- `0 ≤ nums[i] ≤ 5000`
- `nums` cho trước luôn có ít nhất một đáp án

### Cách nghĩ

- **Ý đầu tiên:** sắp xếp rồi đổi chỗ từng cặp kề nhau (`a[1]↔a[2]`, `a[3]↔a[4]`...). Cách này chạy tốt cho bài không ngặt (Wiggle Sort I), nhưng ở đây có thể tạo ra hai giá trị bằng nhau đứng cạnh nhau.
- **Chia đôi:** sau khi sắp xếp, nửa nhỏ làm đáy, nửa lớn làm đỉnh. Mọi đỉnh đều lớn hơn hoặc bằng mọi đáy. Phần "lớn hơn hoặc bằng" chính là rắc rối: các giá trị bằng **trung vị** có thể xuất hiện ở cả hai nửa.
- **Câu hỏi mở khóa:** *"Làm sao để các bản sao của trung vị ở hai nửa không bao giờ đứng cạnh nhau?"* Trong nửa nhỏ, trung vị nằm ở **cuối**; trong nửa lớn, nó nằm ở **đầu**. Nếu đổ cả hai nửa theo thứ tự **ngược**, bản sao trung vị của nửa nhỏ dồn lên đầu dãy đáy, còn bản sao của nửa lớn dồn về cuối dãy đỉnh. Hai nhóm bị đẩy ra hai đầu mảng, xa nhau nhất có thể.
- Ví dụ `[4, 5, 5, 6]`: xếp xuôi cho `4 5 5 6` (sai); xếp ngược cho `5 6 4 5` (đúng).
- **Câu hỏi nâng cao (follow-up)** đòi O(n) thời gian, O(1) bộ nhớ: tìm trung vị bằng quickselect, rồi phân hoạch ba phần (như bài cờ Hà Lan) qua một phép "đánh chỉ số ảo" đưa phần tử lớn vào vị trí lẻ. Lời giải ở đây dùng sắp xếp, dễ hiểu hơn nhiều và vẫn được chấp nhận.

### Kiến thức cần có trước

- Sắp xếp và khái niệm trung vị.
- Phân hoạch ba phần như [75. Sort Colors](02-hai-con-tro.md#p0075) (cần cho phiên bản O(n)).

### Ý tưởng và sơ đồ

Với `nums = [1, 5, 1, 1, 6, 4]`: sắp xếp được `[1, 1, 1, 4, 5, 6]`, nửa nhỏ `[1, 1, 1]`, nửa lớn `[4, 5, 6]`.

```mermaid
flowchart LR
    S["Sắp xếp: 1 1 1 | 4 5 6"] --> L["Nửa nhỏ đảo ngược:<br/>1 1 1 → vị trí 0, 2, 4"]
    S --> H["Nửa lớn đảo ngược:<br/>6 5 4 → vị trí 1, 3, 5"]
    L --> R(["Kết quả 1 6 1 5 1 4"])
    H --> R
```

Vì sao phải đảo ngược, minh họa với `[4, 5, 5, 6]` (trung vị 5 có ở cả hai nửa):

```mermaid
flowchart TD
    A["Nửa nhỏ 4 5, nửa lớn 5 6"] --> Q{"Đổ theo thứ tự nào?"}
    Q -- "Xuôi" --> X["4 5 5 6<br/>hai số 5 kề nhau: sai"]
    Q -- "Ngược" --> Y["5 6 4 5<br/>hai số 5 ở hai đầu: đúng"]
```

### Các bước giải

1. Sắp xếp một bản sao `s` của mảng; `half = (n + 1) / 2`.
2. Ghi vào các vị trí chẵn 0, 2, 4... lần lượt `s[half-1], s[half-2], ..., s[0]`.
3. Ghi vào các vị trí lẻ 1, 3, 5... lần lượt `s[n-1], s[n-2], ..., s[half]`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- **Phần tử bằng nhau là kẻ phá bĩnh** của mọi điều kiện "ngặt"; luôn thử bộ test có nhiều bản sao của trung vị.
- Mẫu **"chia theo trung vị rồi xen kẽ"**: nửa nhỏ vào đáy, nửa lớn vào đỉnh.
- Đảo ngược thứ tự để **tách xa các phần tử trùng** là mẹo hữu ích trong nhiều bài sắp xếp xen kẽ.
- Khi bài có nhiều đáp án hợp lệ, cách kiểm thử phải chấp nhận mọi đáp án, không so khớp một mảng duy nhất.

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](#p0215): quickselect, công cụ tìm trung vị trong O(n) trung bình cho phiên bản follow-up.
- [376. Wiggle Subsequence](11-tham-lam.md#p0376): cùng khái niệm lên xuống xen kẽ nhưng chọn dãy con dài nhất thay vì xếp lại.
- [75. Sort Colors](02-hai-con-tro.md#p0075): phân hoạch ba phần, mảnh ghép còn lại của lời giải O(1) bộ nhớ.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Array, Divide and Conquer, Quickselect, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Divide and Conquer, Quickselect, Sorting)
- [973. K Closest Points to Origin](#p0973) (Array, Divide and Conquer, Quickselect, Sorting)
- [1738. Find Kth Largest XOR Coordinate Value](#p1738) (Array, Divide and Conquer, Quickselect, Sorting)
- [1985. Find the Kth Largest Integer in the Array](04-xu-ly-chuoi.md#p1985) (Array, Divide and Conquer, Quickselect, Sorting)
- [2343. Query Kth Smallest Trimmed Number](04-xu-ly-chuoi.md#p2343) (Array, Divide and Conquer, Quickselect, Sorting)

---

## <a id="p0373"></a>373. Find K Pairs with Smallest Sums

**Độ khó:** Trung bình · **Tag:** Array, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/) · [Lời giải 4 ngôn ngữ](../../medium/0373-find-k-pairs-with-smallest-sums/) · **[▶ Xem hoạt hình](../../medium/0373-find-k-pairs-with-smallest-sums/animation.html)**

### Bài toán hỏi gì

Cho hai mảng đã sắp xếp tăng dần. Mỗi cặp gồm một số từ mảng thứ nhất và một số từ mảng thứ hai. Hãy liệt kê `k` cặp có tổng nhỏ nhất (khi có nhiều cặp cùng tổng, chọn cặp nào cũng được).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kSmallestPairs(nums1: int[], nums2: int[], k: int) → int[][]`

```text
nums1 = [1, 7, 11], nums2 = [2, 4, 6], k = 3
→ [[1, 2], [1, 4], [1, 6]]

nums1 = [1, 1, 2], nums2 = [1, 2, 3], k = 2
→ [[1, 1], [1, 1]]

nums1 = [1, 2], nums2 = [3], k = 3
→ [[1, 3], [2, 3]]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Ghép `1` với `2`, `4`, `6` được các tổng `3`, `5`, `7`. Cặp nhỏ nhất không dùng số `1` là `[7, 2]` có tổng `9`, đã lớn hơn cả ba tổng trên, nên ba cặp với `1` là đáp án.

### Giới hạn

- `1 ≤ nums1.length, nums2.length ≤ 10⁵`
- `-10⁹ ≤ nums1[i], nums2[i] ≤ 10⁹`
- `nums1` và `nums2` đều được sắp xếp không giảm
- `1 ≤ k ≤ 10⁴`
- `k ≤ nums1.length * nums2.length` (riêng ví dụ thứ ba thử thêm `k` vượt số cặp, khi đó trả về mọi cặp)

### Cách nghĩ

- **Ngây thơ:** sinh mọi `m · n` cặp, sắp xếp theo tổng, lấy `k` cặp đầu. Với mỗi mảng 10⁵ phần tử là 10¹⁰ cặp, không thể.
- **Hình dung bảng:** đặt ô `(i, j)` chứa `nums1[i] + nums2[j]`. Vì `nums2` tăng, **mỗi hàng đã được sắp xếp** từ trái sang phải. Vì `nums1` tăng, mỗi cột cũng tăng từ trên xuống.
- **Câu hỏi mở khóa:** *"Ta đang cần gì?"*. Lấy `k` phần tử nhỏ nhất từ **nhiều danh sách đã sắp xếp** (các hàng). Đó chính là bài **trộn k danh sách** ([23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023)): giữ một min-heap chứa phần tử "chưa dùng" đầu tiên của mỗi hàng; lấy ra phần tử nhỏ nhất, rồi đẩy vào ô bên phải của nó.
- **Chỉ cần `min(k, m)` hàng:** phần tử đầu hàng `i` không nhỏ hơn phần tử đầu các hàng trước, nên hàng thứ `k + 1` trở đi không bao giờ đóng góp vào `k` cặp nhỏ nhất. Heap vì vậy không bao giờ lớn quá `min(k, m)`.
- **Vì sao không cần tập "đã thăm"?** Mỗi ô chỉ được đẩy vào bởi ô ngay bên trái trong cùng hàng, nên không có ô nào bị đẩy hai lần.

### Kiến thức cần có trước

- Hàng đợi ưu tiên (min-heap): `heapq` trong Python, `PriorityQueue` trong C#; JS/TS phải tự cài heap nhị phân.
- Bài trộn k danh sách đã sắp xếp ([23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023)).
- Tổng có thể tới khoảng 2·10⁹, vượt `int` trong C#, nên độ ưu tiên dùng `long`.

### Ý tưởng và sơ đồ

Với `nums1 = [1, 7, 11]`, `nums2 = [2, 4, 6]`, `k = 3`. Bảng tổng: hàng 0 là `3, 5, 7`; hàng 1 là `9, 11, 13`; hàng 2 là `13, 15, 17`.

```mermaid
flowchart TD
    S["Heap ban đầu: (3; 0,0) (9; 1,0) (13; 2,0)"] --> P1["Lấy (3; 0,0) → cặp [1, 2]<br/>đẩy (5; 0,1)"]
    P1 --> P2["Lấy (5; 0,1) → cặp [1, 4]<br/>đẩy (7; 0,2)"]
    P2 --> P3["Lấy (7; 0,2) → cặp [1, 6]<br/>đủ k = 3"]
    P3 --> R(["[[1, 2], [1, 4], [1, 6]]"])
```

Mỗi ô chỉ "mở" ô bên phải, nên heap đi như một đường biên tiến dần sang phải trên từng hàng:

```mermaid
flowchart LR
    A["(i, j) vừa lấy ra"] -- "j + 1 < n" --> B["đẩy (i, j + 1) vào heap"]
    A -- "j là cột cuối" --> C["hàng i hết, không đẩy gì"]
```

### Các bước giải

1. Đẩy `(nums1[i] + nums2[0], i, 0)` vào heap với mọi `i < min(k, m)`.
2. Khi chưa đủ `k` cặp và heap còn phần tử: lấy `(tổng, i, j)` nhỏ nhất, thêm `[nums1[i], nums2[j]]` vào kết quả.
3. Nếu `j + 1 < n`, đẩy `(nums1[i] + nums2[j + 1], i, j + 1)`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(k log min(k, m)): k lần lấy và đẩy trên heap tối đa `min(k, m)` phần tử.
- **Bộ nhớ:** O(min(k, m)) cho heap, chưa tính kết quả.

### Sau bài này bạn nên biết

- Nhìn bài "cặp từ hai mảng đã sắp xếp" như một **bảng có hàng và cột tăng**; đó là cầu nối sang các kỹ thuật trên ma trận sắp xếp.
- Mẫu **trộn k danh sách bằng heap**: heap chứa "ứng viên kế tiếp" của mỗi nguồn, lấy một thì nạp một từ cùng nguồn.
- Chỉ nạp những nguồn có thể đóng góp (`min(k, m)` hàng) để heap nhỏ.
- Cẩn thận tràn số khi cộng hai số lớn trong ngôn ngữ có `int` 32 bit.

### Bài nâng cao gợi ý

- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn k danh sách liên kết, khuôn mẫu gốc của kỹ thuật heap này.
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): cùng bảng hàng/cột tăng, giải được bằng heap hoặc tìm nhị phân trên giá trị.
- [719. Find K-th Smallest Pair Distance](02-hai-con-tro.md#p0719): phần tử thứ k trong tập cặp, dùng tìm nhị phân trên đáp án.
- [1439. Find the Kth Smallest Sum of a Matrix With Sorted Rows](08-tim-kiem-nhi-phan.md#p1439): mở rộng từ hai mảng lên nhiều hàng.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Array, Heap (Priority Queue))
- [218. The Skyline Problem](#p0218) (Array, Heap (Priority Queue))
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Heap (Priority Queue))
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue))
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Heap (Priority Queue))
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue))

---

## <a id="p0395"></a>395. Longest Substring with At Least K Repeating Characters

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Divide and Conquer, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/) · [Lời giải 4 ngôn ngữ](../../medium/0395-longest-substring-with-at-least-k-repeating-characters/) · **[▶ Xem hoạt hình](../../medium/0395-longest-substring-with-at-least-k-repeating-characters/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ thường và số `k`. Tìm độ dài của chuỗi con (liên tiếp) dài nhất sao cho **mọi** chữ cái có mặt trong nó đều xuất hiện ít nhất `k` lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSubstring(s: string, k: int) → int`

```text
s = "aaabb", k = 3
→ 3

s = "ababbc", k = 2
→ 5

s = "a", k = 1
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ hai với `k = 2`, đoạn `"ababb"` có 2 chữ `a` và 3 chữ `b`, đều đủ số lần, nên độ dài là 5. Không lấy được cả chuỗi vì chữ `c` chỉ xuất hiện một lần.

### Giới hạn

- `1 ≤ s.length ≤ 10⁴`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ k ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** xét mọi chuỗi con O(n²), mỗi chuỗi kiểm tra tần suất. Kể cả khi cập nhật tần suất dần dần vẫn là O(26·n²).
- **Thử cửa sổ trượt?** Cửa sổ trượt cần tính đơn điệu: mở rộng thì "xấu đi", thu hẹp thì "tốt lên". Ở đây không có: thêm một chữ cái có thể làm cửa sổ hợp lệ (đủ `k`) hoặc không hợp lệ (chữ mới chỉ có 1 lần). Nên cửa sổ trượt thông thường **không dùng trực tiếp được**.
- **Câu hỏi mở khóa:** *"Có chữ cái nào chắc chắn không thể nằm trong đáp án không?"* Có: nếu chữ `c` xuất hiện **ít hơn `k` lần trong cả đoạn đang xét**, thì mọi chuỗi con của đoạn đó chứa `c` đều có ít hơn `k` chữ `c`. Vậy `c` là **bức tường**: đáp án nằm trọn trong một mảnh giữa các bức tường.
- Đây là **chia để trị**: cắt đoạn tại mọi chữ cái "yếu", giải từng mảnh độc lập, lấy max. Nếu đoạn không có chữ yếu nào thì cả đoạn hợp lệ.
- **Vì sao nhanh:** mỗi mảnh con thiếu ít nhất một chữ cái so với đoạn cha (chính chữ đã bị cắt), nên độ sâu đệ quy tối đa 26. Mỗi tầng tổng công việc O(n), tổng O(26·n).
- **Cách khác:** cố định số chữ cái khác nhau `u` trong cửa sổ (1 đến 26); khi đã cố định `u`, cửa sổ trượt lại có tính đơn điệu. Chạy 26 lần, mỗi lần O(n).

### Kiến thức cần có trước

- Đếm tần suất chữ cái bằng mảng 26 ô (xem [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387)).
- Đệ quy chia để trị.
- Cửa sổ trượt cơ bản ở [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003), để hiểu vì sao nó không áp dụng thẳng được.

### Ý tưởng và sơ đồ

Cây đệ quy với `s = "bbaaacbd"`, `k = 3` (tần suất trong cả chuỗi: a:3, b:3, c:1, d:1):

```mermaid
flowchart TD
    R["'bbaaacbd'<br/>c, d yếu"] -- "cắt tại c và d" --> A["'bbaaa'<br/>b:2 yếu"]
    R --> B["'b'<br/>ngắn hơn k → 0"]
    R --> C["''<br/>0"]
    A -- "cắt tại b" --> A1["''"]
    A --> A2["''"]
    A --> A3["'aaa'<br/>không có chữ yếu → 3"]
    A3 --> ANS(["Đáp án 3"])
```

Chú ý mảnh `"bbaaa"`: trong chuỗi gốc chữ `b` có 3 lần nên không yếu, nhưng trong mảnh này chỉ có 2 lần nên trở thành yếu. Vì vậy phải **đếm lại** trong từng mảnh.

```mermaid
flowchart LR
    S["solve(đoạn)"] --> Q1{"Dài hơn hoặc bằng k?"}
    Q1 -- "Không" --> Z(["0"])
    Q1 -- "Có" --> C["Đếm tần suất trong đoạn"]
    C --> Q2{"Có chữ xuất hiện < k?"}
    Q2 -- "Không" --> W(["Độ dài đoạn"])
    Q2 -- "Có" --> D["Cắt tại các chữ đó,<br/>solve từng mảnh, lấy max"]
```

### Các bước giải

1. Hàm `solve(lo, hi)` trả về đáp án trong `s[lo:hi]`.
2. Nếu `hi - lo < k`, trả về 0.
3. Đếm tần suất các chữ trong đoạn.
4. Duyệt đoạn; mỗi khi gặp chữ có tần suất `< k`, gọi `solve` cho mảnh từ điểm bắt đầu hiện tại tới trước nó, rồi dời điểm bắt đầu qua nó.
5. Nếu không cắt lần nào, trả về `hi - lo`; ngược lại giải nốt mảnh cuối và trả về max.

### Độ phức tạp

- **Thời gian:** O(26 · n): tối đa 26 tầng đệ quy, mỗi tầng tổng O(n).
- **Bộ nhớ:** O(26) độ sâu đệ quy, cộng mảng đếm ở mỗi tầng.

### Sau bài này bạn nên biết

- Khi cửa sổ trượt mất tính đơn điệu, hãy tìm **phần tử không thể thuộc đáp án** và dùng nó để **chia để trị**.
- Một mẹo khác để khôi phục tính đơn điệu: **cố định thêm một tham số** (số chữ cái khác nhau) rồi trượt cửa sổ với từng giá trị.
- Bảng chữ cái nhỏ (26) thường là chìa khóa cho các cận độ phức tạp kiểu O(26·n).
- Bẫy: tần suất phải được tính lại trong từng mảnh, không dùng tần suất của chuỗi gốc.

### Bài nâng cao gợi ý

- [424. Longest Repeating Character Replacement](03-cua-so-truot.md#p0424): cửa sổ trượt với điều kiện dựa trên tần suất chữ cái nhiều nhất.
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076): cửa sổ trượt với ràng buộc tần suất, mẫu chuẩn cần thuộc.
- [992. Subarrays with K Different Integers](03-cua-so-truot.md#p0992): kỹ thuật cố định số phần tử khác nhau, nâng cấp của ý tưởng "cố định thêm một tham số".

### Bài liên quan (cùng tag)

- [1763. Longest Nice Substring](04-xu-ly-chuoi.md#p1763) (Divide and Conquer, Hash Table, Sliding Window, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](03-cua-so-truot.md#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p0451"></a>451. Sort Characters By Frequency

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sorting, Heap (Priority Queue), Bucket Sort, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-characters-by-frequency/) · [Lời giải 4 ngôn ngữ](../../medium/0451-sort-characters-by-frequency/) · **[▶ Xem hoạt hình](../../medium/0451-sort-characters-by-frequency/animation.html)**

### Bài toán hỏi gì

Sắp xếp lại các ký tự của một chuỗi sao cho ký tự xuất hiện nhiều hơn đứng trước, và mọi bản sao của cùng một ký tự đứng liền nhau. Các ký tự có cùng số lần xuất hiện được xếp theo thứ tự tùy ý, nên có thể có nhiều đáp án đúng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `frequencySort(s: string) → string`

```text
s = "tree"
→ "eert"

s = "cccaaa"
→ "aaaccc"

s = "Aabb"
→ "bbAa"
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Trong `"tree"`, chữ `e` xuất hiện 2 lần nên đứng đầu, còn `r` và `t` mỗi chữ một lần nên đứng sau. Vì `r` và `t` bằng số lần, `"eetr"` cũng là đáp án đúng. Ở ví dụ thứ ba, `A` và `a` được coi là hai ký tự khác nhau.

### Giới hạn

- `1 ≤ s.length ≤ 5·10⁵`
- `s` gồm chữ cái tiếng Anh viết hoa, viết thường và chữ số

### Cách nghĩ

- **Bước một luôn là đếm:** bảng băm `ký tự → số lần`. Sau đó bài toán chỉ còn là: *sắp các ký tự khác nhau theo số lần giảm dần*.
- **Cách thông thường:** sắp xếp danh sách ký tự theo số lần, O(k log k) với k ký tự khác nhau; hoặc dùng heap lấy dần ký tự nhiều nhất. Cả hai đều ổn vì k nhỏ.
- **Câu hỏi đáng hỏi:** khóa sắp xếp (số lần xuất hiện) có gì đặc biệt? Nó là **số nguyên nhỏ, bị chặn bởi độ dài chuỗi `n`**. Khi khóa là số nguyên trong một miền nhỏ, không cần so sánh: **sắp xếp theo xô** (bucket sort). Đặt ký tự vào xô có số hiệu bằng số lần xuất hiện, rồi đọc các xô từ lớn xuống nhỏ.
- Cách này tuyến tính, và cho thấy một mẫu tư duy chung: khi gặp "sắp theo tần suất", hãy nghĩ tới xô vì tần suất không thể vượt quá `n`.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm ([242. Valid Anagram](01-mang-va-bang-bam.md#p0242), [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387)).
- Sắp xếp theo xô / đếm phân phối.
- Bài anh em dùng đúng kỹ thuật xô: [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347).

### Ý tưởng và sơ đồ

Với `"tree"`: đếm được `e:2, t:1, r:1`. Đặt vào các xô theo số lần:

```mermaid
flowchart LR
    C["Bảng đếm<br/>e: 2, t: 1, r: 1"] --> B2["xô 2: [e]"]
    C --> B1["xô 1: [t, r]"]
    B2 --> O["Đọc xô 4 → 1<br/>'ee' + 't' + 'r'"]
    B1 --> O
    O --> R(["'eetr' (hoặc 'eert', cũng đúng)"])
```

Toàn bộ quy trình:

```mermaid
flowchart TD
    A["Đếm số lần mỗi ký tự"] --> B["Tạo n + 1 xô rỗng"]
    B --> C["Ký tự xuất hiện f lần → xô f"]
    C --> D["f từ n xuống 1:<br/>với mỗi ký tự trong xô f, viết ký tự đó f lần"]
    D --> E(["Nối lại thành chuỗi kết quả"])
```

Vì các ký tự cùng tần suất có thể đứng theo bất kỳ thứ tự nào, bộ kiểm thử liệt kê mọi đáp án hợp lệ trong `accept`.

### Các bước giải

1. Đếm số lần xuất hiện của từng ký tự.
2. Tạo `n + 1` xô; thêm mỗi ký tự vào `buckets[số lần]`.
3. Duyệt `f` từ `n` về 1, nối mỗi ký tự trong `buckets[f]` lặp lại `f` lần.
4. Trả về chuỗi đã nối.

### Độ phức tạp

- **Thời gian:** O(n): đếm O(n), `n + 1` xô, ghi ra đúng `n` ký tự.
- **Bộ nhớ:** O(n) cho các xô và chuỗi kết quả.

### Sau bài này bạn nên biết

- **Tần suất bị chặn bởi `n`**, nên "sắp theo tần suất" luôn làm được bằng xô trong thời gian tuyến tính.
- Ba công cụ cho bài "theo tần suất": sắp xếp (đơn giản), heap (khi chỉ cần top k), xô (tuyến tính).
- Xây chuỗi bằng cách gom mảnh rồi nối một lần (`join`, `StringBuilder`), tránh nối chuỗi lặp lại tốn O(n²).
- Chữ hoa và chữ thường là **hai ký tự khác nhau** (`'A'` khác `'a'`).

### Bài nâng cao gợi ý

- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): chỉ lấy k phần tử nhiều nhất, cùng kỹ thuật xô hoặc heap.
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692): thêm luật hòa theo thứ tự từ điển, buộc phải nghĩ về so sánh tùy chỉnh hoặc heap.
- [767. Reorganize String](11-tham-lam.md#p0767): dùng tần suất để xếp sao cho hai ký tự giống nhau không kề nhau, cần heap và lập luận tham lam.
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): sắp theo tần suất tăng, hòa thì theo giá trị giảm.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Bucket Sort, Counting, Hash Table, Heap (Priority Queue), Sorting, String)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Bucket Sort, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, Heap (Priority Queue), Sorting, String)
- [3081. Replace Question Marks in String to Minimize Its Value](11-tham-lam.md#p3081) (Counting, Hash Table, Heap (Priority Queue), Sorting, String)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Counting, Hash Table, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Counting, Hash Table, Heap (Priority Queue), Sorting)

---

## <a id="p0493"></a>493. Reverse Pairs

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-pairs/) · [Lời giải 4 ngôn ngữ](../../hard/0493-reverse-pairs/) · **[▶ Xem hoạt hình](../../hard/0493-reverse-pairs/animation.html)**

### Bài toán hỏi gì

Đếm số cặp chỉ số `i < j` mà `nums[i]` lớn hơn **hai lần** `nums[j]`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reversePairs(nums: int[]) → int`

```text
nums = [1, 3, 2, 3, 1]
→ 2

nums = [2, 4, 3, 5, 1]
→ 3

nums = [5]
→ 0
```

### Giải thích ví dụ

Hai cặp thỏa mãn đều ghép một số `3` với số `1` ở cuối, tại các chỉ số `(1, 4)` và `(3, 4)`, vì `3 > 2 * 1`. Cặp `2` và `1` không được tính do `2` chỉ bằng chứ không lớn hơn `2 * 1`.

### Giới hạn

- `1 ≤ nums.length ≤ 5·10⁴`
- `-2³¹ ≤ nums[i] ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp, O(n²). Với n tới 5·10⁴ là khoảng 1,25 tỷ phép so sánh, quá chậm.
- **Nhận ra họ hàng:** đây là bài **đếm nghịch thế** (cặp `i < j` mà `nums[i] > nums[j]`), chỉ đổi điều kiện thành `nums[i] > 2·nums[j]`. Đếm nghịch thế có lời giải kinh điển bằng **sắp xếp trộn (merge sort)**.
- **Chia để trị:** cắt mảng làm đôi. Mỗi cặp hoặc nằm gọn trong nửa trái, hoặc gọn trong nửa phải, hoặc **vắt ngang** (i ở trái, j ở phải). Hai loại đầu đếm đệ quy.
- **Câu hỏi mở khóa:** *đếm cặp vắt ngang nhanh thế nào?* Sau khi đệ quy, hai nửa đã **được sắp xếp**, và vị trí gốc vẫn đảm bảo mọi phần tử trái đứng trước mọi phần tử phải. Khi `left[i]` tăng, tập các `right[j]` thỏa `left[i] > 2·right[j]` chỉ **mở rộng thêm**. Vì vậy con trỏ `j` chỉ đi tới, tổng cộng O(n) cho mỗi tầng.
- **Bẫy:** không gộp bước đếm vào bước trộn, vì trộn dùng điều kiện `<=` thường còn đếm dùng `> 2·`. Làm **hai lượt riêng**: đếm trước, trộn sau.
- **Bẫy tràn số:** `2 · nums[j]` với `nums[j]` gần 2³¹ vượt kiểu `int` 32 bit; C# phải nhân dưới dạng `long`.

### Kiến thức cần có trước

- Sắp xếp trộn và bước trộn hai mảng đã sắp xếp ([88. Merge Sorted Array](02-hai-con-tro.md#p0088), [148. Sort List](06-danh-sach-lien-ket.md#p0148)).
- Kỹ thuật hai con trỏ trên hai dãy đã sắp xếp.
- Tràn số nguyên 32 bit.

### Ý tưởng và sơ đồ

Với `nums = [2, 4, 3, 5, 1]`, cây chia để trị (mỗi nút ghi số cặp vắt ngang đếm được khi gộp hai con của nó):

```mermaid
flowchart TD
    R["[2,4,3,5,1]<br/>vắt ngang: 1"] --> L["[2,4]<br/>vắt ngang: 0"]
    R --> RR["[3,5,1]<br/>vắt ngang: 1 (3 với 1)"]
    L --> L1["[2]"]
    L --> L2["[4]"]
    RR --> R1["[3]"]
    RR --> R2["[5,1]<br/>vắt ngang: 1 (5 với 1)"]
    R --> T(["Tổng = 1 + 0 + 1 + 1 = 3"])
```

Bước đếm cặp vắt ngang ở gốc: trái đã sắp `[2, 4]`, phải đã sắp `[1, 3, 5]`:

```mermaid
flowchart LR
    A["i: 2, j bắt đầu ở 1"] -- "2 > 2·1? Không" --> B["2 góp 0 cặp"]
    B --> C["i: 4, j vẫn ở 1"]
    C -- "4 > 2·1? Có, j tiến" --> D["4 > 2·3? Không"]
    D --> E["4 góp 1 cặp"]
    E --> F(["Gốc góp 1 cặp"])
```

### Các bước giải

1. Sao chép mảng (để không làm thay đổi đầu vào) và gọi `sortCount(lo, hi)` trên khoảng `[lo, hi)`.
2. Nếu khoảng có ≤ 1 phần tử, trả về 0.
3. Chia đôi tại `mid`, cộng kết quả đệ quy của hai nửa (đồng thời hai nửa được sắp xếp).
4. Với mỗi `i` ở nửa trái, đẩy `j` ở nửa phải tiến khi `a[i] > 2·a[j]`; cộng `j - mid`.
5. Trộn hai nửa vào bộ đệm rồi chép lại; trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi tầng đếm và trộn O(n), có log n tầng.
- **Bộ nhớ:** O(n) cho bộ đệm, cộng O(log n) cho đệ quy.

### Sau bài này bạn nên biết

- Mẫu **"đếm cặp i < j thỏa điều kiện"**: merge sort đếm phần vắt ngang khi hai nửa đã sắp xếp, hoặc dùng cây Fenwick / cây phân đoạn trên giá trị đã nén.
- Tách **bước đếm** khỏi **bước trộn** khi điều kiện đếm khác điều kiện sắp xếp.
- Luôn kiểm tra tràn khi nhân hai, cộng hai số gần giới hạn 32 bit.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm nghịch thế cho từng phần tử, merge sort kèm chỉ số.
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327): merge sort trên tổng tiền tố, đếm cặp trong một khoảng giá trị.
- [1649. Create Sorted Array through Instructions](18-mang-cong-don-va-cay-fenwick.md#p1649): đếm phần tử nhỏ hơn / lớn hơn bằng cây Fenwick.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [1649. Create Sorted Array through Instructions](18-mang-cong-don-va-cay-fenwick.md#p1649) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2179. Count Good Triplets in an Array](18-mang-cong-don-va-cay-fenwick.md#p2179) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2426. Number of Pairs Satisfying Inequality](18-mang-cong-don-va-cay-fenwick.md#p2426) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [218. The Skyline Problem](#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)

---

## <a id="p0912"></a>912. Sort an Array

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Sorting, Heap (Priority Queue), Merge Sort, Bucket Sort, Radix Sort, Counting Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/0912-sort-an-array/) · **[▶ Xem hoạt hình](../../medium/0912-sort-an-array/animation.html)**

### Bài toán hỏi gì

Sắp xếp một mảng số nguyên theo thứ tự tăng dần **mà không dùng hàm sắp xếp có sẵn**, với thời gian O(n log n) và tốn ít bộ nhớ phụ nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortArray(nums: int[]) → int[]`

```text
nums = [5, 2, 3, 1]
→ [1, 2, 3, 5]

nums = [5, 1, 1, 2, 0, 0]
→ [0, 0, 1, 1, 2, 5]

nums = [7]
→ [7]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, mảng có hai số 0, hai số 1, một số 2 và một số 5. Xếp từ nhỏ tới lớn và giữ đủ các số lặp, ta được `[0, 0, 1, 1, 2, 5]`.

### Giới hạn

- `1 ≤ nums.length ≤ 5·10⁴`
- `-5·10⁴ ≤ nums[i] ≤ 5·10⁴`

### Cách nghĩ

- **Ngây thơ:** sắp xếp nổi bọt, chèn, chọn đều O(n²). Với `n = 5·10^4` là hơn 10^9 phép, quá chậm.
- **Chọn thuật toán O(n log n) nào?**
  - **Quicksort** nhanh trên thực tế nhưng trường hợp xấu là O(n²): mảng đã sắp xếp với chốt ở đầu, hoặc mảng nhiều phần tử bằng nhau. Bộ test của bài này cố ý có những mảng như vậy, nên quicksort "ngây thơ" thường bị quá thời gian.
  - **Heapsort** đảm bảo O(n log n) và O(1) bộ nhớ phụ, nhưng khó viết hơn và không ổn định.
  - **Merge sort** đảm bảo O(n log n) trên **mọi** đầu vào, ổn định, và dễ viết đúng. Đây là lựa chọn của lời giải.
- **Ý tưởng chia để trị:** mảng một phần tử đã được sắp xếp. Chia mảng làm đôi, sắp xếp từng nửa (đệ quy), rồi **trộn** hai nửa đã sắp xếp bằng hai con trỏ: mỗi bước lấy phần tử nhỏ hơn ở đầu hai nửa.
- **Tối ưu bộ nhớ:** cấp phát **một** mảng đệm duy nhất từ đầu và dùng lại ở mọi lần trộn, thay vì tạo mảng mới ở mỗi tầng đệ quy.

### Kiến thức cần có trước

- Đệ quy và tư duy chia để trị.
- Trộn hai mảng đã sắp xếp bằng hai con trỏ ([88. Merge Sorted Array](02-hai-con-tro.md#p0088)).
- Định lý thợ (master theorem) cho `T(n) = 2T(n/2) + O(n)`.

### Ý tưởng và sơ đồ

Cây chia để trị với `[5, 2, 3, 1]`:

```mermaid
flowchart TD
    A["[5, 2, 3, 1]"] --> B["[5, 2]"]
    A --> C["[3, 1]"]
    B --> B1["[5]"]
    B --> B2["[2]"]
    C --> C1["[3]"]
    C --> C2["[1]"]
    B1 --> M1["trộn: [2, 5]"]
    B2 --> M1
    C1 --> M2["trộn: [1, 3]"]
    C2 --> M2
    M1 --> M3(["trộn: [1, 2, 3, 5]"])
    M2 --> M3
```

Một lần trộn `[2, 5]` với `[1, 3]` bằng hai con trỏ:

```mermaid
flowchart LR
    S["i → 2, j → 1"] -- "1 nhỏ hơn: lấy 1" --> T1["i → 2, j → 3"]
    T1 -- "2 nhỏ hơn: lấy 2" --> T2["i → 5, j → 3"]
    T2 -- "3 nhỏ hơn: lấy 3" --> T3["i → 5, j hết"]
    T3 -- "chép phần còn lại" --> R(["[1, 2, 3, 5]"])
```

### Các bước giải

1. Chép đầu vào vào `a`, cấp phát mảng đệm `buf` cùng độ dài.
2. `sort(lo, hi)` sắp xếp đoạn `[lo, hi)`: nếu đoạn có tối đa một phần tử thì dừng.
3. Đệ quy `sort(lo, mid)` và `sort(mid, hi)`.
4. Trộn hai nửa vào `buf[lo..hi)` bằng hai con trỏ (khi bằng nhau lấy bên trái để giữ ổn định), rồi chép ngược lại vào `a`.
5. Trả về `a`.

### Độ phức tạp

- **Thời gian:** O(n log n): có log n tầng, mỗi tầng trộn tổng cộng O(n).
- **Bộ nhớ:** O(n) cho mảng đệm, cộng O(log n) cho ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- Biết rõ ưu nhược của các thuật toán sắp xếp: trường hợp xấu, tính ổn định, bộ nhớ phụ. Phỏng vấn thường hỏi đúng những điều này.
- Quicksort cần **chốt ngẫu nhiên** và **phân hoạch ba ngả** để an toàn với mảng đã sắp xếp và nhiều giá trị trùng.
- Trộn với `≤` (lấy bên trái khi bằng) giữ merge sort **ổn định**.
- Với miền giá trị nhỏ (ở đây `[−5·10^4, 5·10^4]`), **sắp xếp đếm (counting sort)** cho O(n + miền giá trị), cũng là một lời giải hợp lệ.
- Thủ tục trộn còn dùng để đếm cặp nghịch thế và nhiều bài khác.

### Bài nâng cao gợi ý

- [148. Sort List](06-danh-sach-lien-ket.md#p0148): merge sort trên danh sách liên kết, O(1) bộ nhớ phụ khi làm từ dưới lên.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm trong lúc trộn của merge sort.
- [493. Reverse Pairs](#p0493): thêm một lượt đếm hai con trỏ trước mỗi lần trộn.
- [215. Kth Largest Element in an Array](#p0215): quickselect, phân hoạch của quicksort nhưng chỉ đi một nhánh.

### Bài liên quan (cùng tag)

- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Bucket Sort, Divide and Conquer, Heap (Priority Queue), Sorting)
- [2343. Query Kth Smallest Trimmed Number](04-xu-ly-chuoi.md#p2343) (Array, Divide and Conquer, Heap (Priority Queue), Radix Sort, Sorting)
- [164. Maximum Gap](#p0164) (Array, Bucket Sort, Radix Sort, Sorting)
- [215. Kth Largest Element in an Array](#p0215) (Array, Divide and Conquer, Heap (Priority Queue), Sorting)
- [218. The Skyline Problem](#p0218) (Array, Divide and Conquer, Heap (Priority Queue), Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Bucket Sort, Heap (Priority Queue), Sorting)

---

## <a id="p0973"></a>973. K Closest Points to Origin

**Độ khó:** Trung bình · **Tag:** Array, Math, Divide and Conquer, Geometry, Sorting, Heap (Priority Queue), Quickselect, K-D Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/k-closest-points-to-origin/) · [Lời giải 4 ngôn ngữ](../../medium/0973-k-closest-points-to-origin/) · **[▶ Xem hoạt hình](../../medium/0973-k-closest-points-to-origin/animation.html)**

### Bài toán hỏi gì

Cho danh sách các điểm trên mặt phẳng và số `k`, trả về `k` điểm gần gốc tọa độ `(0, 0)` nhất theo khoảng cách Euclid. Thứ tự trong kết quả không quan trọng, và đề đảm bảo tập `k` điểm đó là duy nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kClosest(points: int[][], k: int) → int[][]`

```text
points = [[1, 3], [-2, 2]], k = 1
→ [[-2, 2]]

points = [[3, 3], [5, -1], [-2, 4]], k = 2
→ [[3, 3], [-2, 4]]

points = [[0, 0]], k = 1
→ [[0, 0]]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Bình phương khoảng cách từ gốc tới `[1, 3]` là `1 + 9 = 10`, tới `[-2, 2]` là `4 + 4 = 8`. Vì `8 < 10` nên `[-2, 2]` là điểm gần nhất.

### Giới hạn

- `1 ≤ k ≤ points.length ≤ 10⁴`
- `-10⁴ ≤ x_i, y_i ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** tính khoảng cách mọi điểm, sắp xếp, lấy `k` điểm đầu. Mất O(n log n), đúng và đủ nhanh, nhưng làm thừa việc: ta **không cần thứ tự** giữa `k` điểm, cũng không cần thứ tự của `n - k` điểm còn lại.
- **Bỏ căn bậc hai:** so sánh `√(x² + y²)` cũng như so sánh `x² + y²`, vì căn là hàm đồng biến. Dùng bình phương khoảng cách là số nguyên, không lo sai số.
- **Câu hỏi đúng:** "tập `k` phần tử nhỏ nhất" là bài toán **chọn (selection)**, không phải bài toán sắp xếp. Có hai công cụ quen thuộc:
  - **Heap tối đa kích thước `k`:** duyệt từng điểm, đẩy vào heap, khi heap quá `k` thì bỏ điểm xa nhất. O(n log k).
  - **Quickselect:** giống quicksort nhưng sau mỗi lần phân hoạch chỉ đi tiếp **một phía**, phía chứa vị trí `k - 1`. Trung bình O(n).
- Ta chọn quickselect: sau khi xong, `k` ô đầu của mảng chính là đáp án. Chọn pivot **ngẫu nhiên** để tránh trường hợp xấu O(n²) với dữ liệu đã sắp sẵn.

### Kiến thức cần có trước

- Phân hoạch kiểu Lomuto trong quicksort.
- Ý tưởng "chỉ đệ quy một nhánh" của quickselect.
- Heap (hàng đợi ưu tiên) nếu muốn làm theo cách thứ hai.

### Ý tưởng và sơ đồ

Một lần phân hoạch trên đoạn `[lo, hi]`: đưa pivot ngẫu nhiên về cuối, dồn mọi điểm có khoảng cách **nhỏ hơn** pivot lên đầu, rồi đặt pivot ngay sau chúng tại vị trí `store`. Lúc đó pivot đứng đúng **thứ hạng cuối cùng** của nó.

```mermaid
flowchart TD
    P["Phân hoạch đoạn [lo, hi]<br/>pivot về vị trí store"] --> Q{"So sánh store với k - 1"}
    Q -- "store = k - 1" --> D(["Xong: k ô đầu là đáp án"])
    Q -- "store < k - 1" --> R["lo = store + 1<br/>(thiếu điểm, tìm bên phải)"]
    Q -- "store > k - 1" --> L["hi = store - 1<br/>(thừa điểm, thu hẹp bên trái)"]
    R --> P
    L --> P
```

Ví dụ `[[3,3], [5,-1], [-2,4]]`, `k = 2`; bình phương khoảng cách lần lượt `18, 26, 20`. Giả sử pivot là `[-2,4]` (20):

```mermaid
flowchart LR
    A["d = 18, 26, 20<br/>pivot = 20"] --> B["18 < 20: dồn lên đầu<br/>26 ≥ 20: để yên"]
    B --> C["đặt pivot tại store = 1<br/>[3,3], [-2,4], [5,-1]"]
    C --> E(["store = k - 1 = 1<br/>trả [[3,3], [-2,4]]"])
```

### Các bước giải

1. Sao chép mảng điểm (không làm xáo trộn dữ liệu của người gọi).
2. Đặt `lo = 0`, `hi = n - 1`. Khi `lo < hi`:
   - đổi một phần tử ngẫu nhiên về `hi`, lấy bình phương khoảng cách của nó làm pivot;
   - dồn các điểm gần hơn pivot lên đầu đoạn, đặt pivot tại `store`;
   - nếu `store = k - 1` thì dừng; nếu nhỏ hơn thì xét `[store + 1, hi]`, ngược lại xét `[lo, store - 1]`.
3. Trả về `k` điểm đầu.

### Độ phức tạp

- **Thời gian:** trung bình O(n), vì mỗi vòng chỉ xử lý một phần đoạn và đoạn co lại theo cấp số nhân; xấu nhất O(n²) nhưng gần như không xảy ra nhờ pivot ngẫu nhiên.
- **Bộ nhớ:** O(n) cho bản sao (O(1) nếu được phép sửa mảng đầu vào).

### Sau bài này bạn nên biết

- Khi đề hỏi "k phần tử lớn/nhỏ nhất, thứ tự tùy ý", hãy nghĩ tới **quickselect** hoặc **heap kích thước k** trước khi sắp xếp cả mảng.
- So sánh khoảng cách thì **bỏ căn bậc hai**. Trong C#, tính bình phương bằng `long` cho an toàn khi tọa độ lớn.
- Quickselect cần pivot ngẫu nhiên; chọn cố định phần tử cuối dễ rơi vào O(n²).
- Heap kích thước `k` hợp với **dữ liệu dạng luồng** (điểm đến dần), còn quickselect cần cả mảng trong bộ nhớ.

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](#p0215): bài gốc của quickselect, tìm đúng một phần tử theo thứ hạng.
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): chọn k phần tử theo tần suất, dùng heap hoặc bucket sort.
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658): k phần tử gần một giá trị trong mảng đã sắp xếp, giải bằng tìm kiếm nhị phân trên cửa sổ.
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692): như 347 nhưng phải xử lý thứ tự khi bằng tần suất.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [1738. Find Kth Largest XOR Coordinate Value](#p1738) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [1985. Find the Kth Largest Integer in the Array](04-xu-ly-chuoi.md#p1985) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [2343. Query Kth Smallest Trimmed Number](04-xu-ly-chuoi.md#p2343) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [218. The Skyline Problem](#p0218) (Array, Divide and Conquer, Heap (Priority Queue), Sorting)

---

## <a id="p1046"></a>1046. Last Stone Weight

**Độ khó:** Dễ · **Tag:** Array, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/last-stone-weight/) · [Lời giải 4 ngôn ngữ](../../easy/1046-last-stone-weight/) · **[▶ Xem hoạt hình](../../easy/1046-last-stone-weight/animation.html)**

### Bài toán hỏi gì

Có một nhóm hòn đá với các khối lượng cho trước. Mỗi lượt, lấy hai hòn **nặng nhất** đập vào nhau: nếu bằng nhau thì cả hai biến mất, nếu không thì chỉ còn lại một hòn có khối lượng bằng hiệu. Lặp lại tới khi còn nhiều nhất một hòn; trả về khối lượng của nó, hoặc 0 nếu không còn hòn nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lastStoneWeight(stones: int[]) → int`

```text
stones = [2, 7, 4, 1, 8, 1]
→ 1

stones = [1]
→ 1

stones = [5, 5]
→ 0
```

### Giải thích ví dụ

Đập 8 với 7 còn 1, dãy thành `[2, 4, 1, 1, 1]`. Đập 4 với 2 còn 2, dãy thành `[2, 1, 1, 1]`. Đập 2 với 1 còn 1, dãy thành `[1, 1, 1]`. Đập 1 với 1 thì cả hai biến mất, còn lại đúng một hòn nặng 1.

### Giới hạn

- `1 ≤ stones.length ≤ 30`
- `1 ≤ stones[i] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** mỗi lượt sắp xếp lại mảng rồi lấy hai phần tử cuối. Mỗi lượt O(n log n), cả quá trình O(n² log n). Với n nhỏ vẫn chạy, nhưng lãng phí.
- **Câu hỏi mở khóa:** mỗi lượt ta cần gì? Chỉ cần **hai phần tử lớn nhất** của một tập đang thay đổi, rồi có thể thêm lại một phần tử. Cấu trúc dữ liệu làm đúng việc "lấy max, thêm phần tử" trong O(log n) là **đống cực đại (max-heap)**.
- Không có mẹo toán học nào cần thiết: đề chỉ yêu cầu mô phỏng, và heap làm mô phỏng nhanh.
- Python (`heapq`) và C# (`PriorityQueue`) chỉ có đống cực tiểu, nên dùng **giá trị đối** làm khóa. Lời giải JS/TS tự viết một max-heap nhỏ bằng mảng.

### Kiến thức cần có trước

- Đống nhị phân: cách lưu trong mảng, thao tác đẩy lên và đẩy xuống.
- Thư viện hàng đợi ưu tiên của từng ngôn ngữ.
- Mẹo đổi dấu để biến đống cực tiểu thành đống cực đại.

### Ý tưởng và sơ đồ

Mô phỏng với `[2, 7, 4, 1, 8, 1]`:

```mermaid
flowchart TD
    A["Đống: 8, 7, 4, 2, 1, 1"] -- "8 và 7: còn 1" --> B["4, 2, 1, 1, 1"]
    B -- "4 và 2: còn 2" --> C["2, 1, 1, 1"]
    C -- "2 và 1: còn 1" --> D["1, 1, 1"]
    D -- "1 và 1: biến mất" --> E["1"]
    E --> R(["Trả về 1"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    Q{"Còn ít nhất 2 hòn?"} -- "Có" --> P["a = lấy max, b = lấy max"]
    P --> D{"a khác b?"}
    D -- "Có" --> U["Đẩy a - b vào đống"] --> Q
    D -- "Không" --> Q
    Q -- "Không" --> R(["Trả hòn còn lại hoặc 0"])
```

### Các bước giải

1. Đưa mọi khối lượng vào một max-heap.
2. Khi đống còn từ hai phần tử: lấy `a` (lớn nhất), `b` (lớn thứ hai); nếu `a != b` thì đẩy `a - b` vào.
3. Trả phần tử còn lại nếu có, không thì 0.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi lượt bớt ít nhất một hòn, mỗi thao tác đống O(log n).
- **Bộ nhớ:** O(n) cho đống.

### Sau bài này bạn nên biết

- Dấu hiệu dùng heap: **liên tục cần phần tử lớn nhất (hoặc nhỏ nhất)** của một tập hợp đang thay đổi.
- Mẹo đổi dấu với `heapq`; với C# có thể truyền độ ưu tiên âm hoặc một `Comparer` đảo ngược.
- Biết tự cài một đống nhị phân là kỹ năng hữu ích khi ngôn ngữ (như JavaScript) không có sẵn.

### Bài nâng cao gợi ý

- [1049. Last Stone Weight II](10-quy-hoach-dong.md#p1049): được chọn hai hòn bất kỳ, bài biến thành chia tập thành hai nhóm có tổng gần nhau (DP balo).
- [703. Kth Largest Element in a Stream](15-thiet-ke-cau-truc-du-lieu.md#p0703): duy trì đống kích thước k cho dữ liệu đến liên tục.
- [215. Kth Largest Element in an Array](#p0215): heap hoặc quickselect.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn k danh sách bằng đống cực tiểu.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Array, Heap (Priority Queue))
- [218. The Skyline Problem](#p0218) (Array, Heap (Priority Queue))
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Heap (Priority Queue))
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue))
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Heap (Priority Queue))
- [373. Find K Pairs with Smallest Sums](#p0373) (Array, Heap (Priority Queue))

---

## <a id="p1051"></a>1051. Height Checker

**Độ khó:** Dễ · **Tag:** Array, Sorting, Counting Sort, Bubble Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/height-checker/) · [Lời giải 4 ngôn ngữ](../../easy/1051-height-checker/) · **[▶ Xem hoạt hình](../../easy/1051-height-checker/animation.html)**

### Bài toán hỏi gì

Một hàng học sinh đứng theo chiều cao bất kỳ. Nếu xếp lại theo chiều cao không giảm, hỏi có bao nhiêu vị trí mà chiều cao hiện tại khác chiều cao đúng ra phải đứng ở đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `heightChecker(heights: int[]) → int`

```text
heights = [1, 1, 4, 2, 1, 3]
→ 3

heights = [5, 1, 2, 3, 4]
→ 5

heights = [1, 2, 3, 4, 5]
→ 0
```

### Giải thích ví dụ

Thứ tự đúng là `[1, 1, 1, 2, 3, 4]`. So với hàng hiện tại `[1, 1, 4, 2, 1, 3]`, chiều cao khác nhau ở ba chỉ số 2, 4 và 5, nên kết quả là 3.

### Giới hạn

- `1 ≤ heights.length ≤ 100`
- `1 ≤ heights[i] ≤ 100`

### Cách nghĩ

- **Cách thẳng:** sao chép mảng, sắp xếp bản sao, rồi so từng vị trí. O(n log n), hoàn toàn đủ nhanh và là lời giải đầu tiên nên nghĩ tới.
- **Câu hỏi để làm tốt hơn:** dữ liệu có gì đặc biệt? Chiều cao chỉ nằm trong khoảng nhỏ 1..100. Khi khóa sắp xếp nằm trong một miền nhỏ, **sắp xếp đếm (counting sort)** cho thứ tự đã sắp trong O(n + K).
- Hơn nữa, ta **không cần dựng mảng đã sắp**. Thứ tự sắp xếp chính là: đi qua các chiều cao từ nhỏ đến lớn, mỗi chiều cao lặp đúng số lần xuất hiện. Ta có thể "phát" dần chiều cao kỳ vọng từ bảng đếm, song song với việc đi qua hàng hiện tại, và so sánh ngay.

### Kiến thức cần có trước

- Sắp xếp và so sánh hai mảng theo vị trí.
- Sắp xếp đếm: đếm tần suất từng giá trị rồi phát lại theo thứ tự tăng dần.

### Ý tưởng và sơ đồ

Với `heights = [1, 1, 4, 2, 1, 3]`: bảng đếm là `1→3, 2→1, 3→1, 4→1`, nên thứ tự đúng là `1, 1, 1, 2, 3, 4`.

```mermaid
flowchart LR
    H["Hàng hiện tại<br/>1 1 4 2 1 3"] --> C["So từng vị trí"]
    E["Phát từ bảng đếm<br/>1 1 1 2 3 4"] --> C
    C --> R(["Khác ở vị trí 2, 4, 5<br/>đáp án 3"])
```

Con trỏ `expected` chỉ tới chiều cao nhỏ nhất còn "hàng tồn" trong bảng đếm:

```mermaid
flowchart TD
    A["Lấy chiều cao h tiếp theo của hàng"] --> B{"count[expected] = 0?"}
    B -- "Có" --> C["expected++"] --> B
    B -- "Không" --> D{"h khác expected?"}
    D -- "Có" --> E["mismatch++"] --> F["count[expected]--"]
    D -- "Không" --> F
    F --> A
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi chiều cao vào mảng `count[0..100]`.
2. Đặt `expected = 0`, `mismatches = 0`.
3. Với mỗi `h` trong hàng: tăng `expected` cho tới khi `count[expected] > 0`; nếu `h != expected` thì tăng `mismatches`; giảm `count[expected]`.
4. Trả về `mismatches`.

### Độ phức tạp

- **Thời gian:** O(n + K) với `K = 101`; con trỏ `expected` chỉ tiến, tổng cộng tối đa K bước.
- **Bộ nhớ:** O(K) cho bảng đếm.

### Sau bài này bạn nên biết

- Khi giá trị nằm trong miền nhỏ đã biết, sắp xếp đếm đánh bại mọi sắp xếp so sánh.
- Có thể **duyệt thứ tự đã sắp mà không dựng mảng**, chỉ bằng bảng đếm và một con trỏ.
- Đừng quên trường hợp tất cả bằng nhau hoặc đã sắp sẵn: đáp án là 0.

### Bài nâng cao gợi ý

- [75. Sort Colors](02-hai-con-tro.md#p0075): sắp xếp mảng chỉ có ba giá trị; có thể đếm, hoặc làm trong một lượt với ba con trỏ.
- [1122. Relative Sort Array](#p1122): sắp xếp đếm với thứ tự do một mảng khác quy định.
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581): cũng so mảng với bản đã sắp, nhưng hỏi đoạn ngắn nhất cần sắp lại.

### Bài liên quan (cùng tag)

- [1122. Relative Sort Array](#p1122) (Array, Bubble Sort, Counting Sort, Sorting)
- [75. Sort Colors](02-hai-con-tro.md#p0075) (Array, Bubble Sort, Sorting)
- [274. H-Index](01-mang-va-bang-bam.md#p0274) (Array, Counting Sort, Sorting)
- [561. Array Partition](05-toan-va-bit.md#p0561) (Array, Counting Sort, Sorting)
- [912. Sort an Array](#p0912) (Array, Counting Sort, Sorting)
- [1365. How Many Numbers Are Smaller Than the Current Number](01-mang-va-bang-bam.md#p1365) (Array, Counting Sort, Sorting)

---

## <a id="p1122"></a>1122. Relative Sort Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting, Counting Sort, Quicksort, Bubble Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/relative-sort-array/) · [Lời giải 4 ngôn ngữ](../../easy/1122-relative-sort-array/) · **[▶ Xem hoạt hình](../../easy/1122-relative-sort-array/animation.html)**

### Bài toán hỏi gì

Sắp xếp lại mảng thứ nhất sao cho các giá trị có mặt trong mảng thứ hai đứng trước, theo đúng thứ tự xuất hiện trong mảng thứ hai (các bản sao của cùng giá trị đứng liền nhau); các giá trị còn lại xếp ở cuối theo thứ tự tăng dần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `relativeSortArray(arr1: int[], arr2: int[]) → int[]`

```text
arr1 = [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19], arr2 = [2, 1, 4, 3, 9, 6]
→ [2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19]

arr1 = [28, 6, 22, 8, 44, 17], arr2 = [22, 28, 8, 6]
→ [22, 28, 8, 6, 17, 44]

arr1 = [5], arr2 = [5]
→ [5]
```

### Giải thích ví dụ

Theo thứ tự của `arr2`, ta viết ba số 2, một số 1, một số 4, hai số 3, một số 9, một số 6. Hai số `7` và `19` không có trong `arr2` nên đứng cuối theo thứ tự tăng dần.

### Giới hạn

- `1 ≤ arr1.length, arr2.length ≤ 1000`
- `0 ≤ arr1[i], arr2[i] ≤ 1000`
- Các phần tử của `arr2` đôi một khác nhau
- Mỗi `arr2[i]` đều có trong `arr1`

### Cách nghĩ

- **Cách tổng quát:** đây là sắp xếp với một **khóa tùy biến**. Gán cho mỗi giá trị trong `arr2` thứ hạng bằng vị trí của nó; giá trị không có trong `arr2` nhận thứ hạng `len(arr2)` (đứng sau tất cả). Sắp xếp `arr1` theo cặp `(thứ hạng, giá trị)` là xong, O(n log n). Cách này luôn đúng, bất kể miền giá trị.
- **Câu hỏi khai thác giới hạn:** giá trị chỉ nằm trong `0..1000`. Khi miền giá trị nhỏ, ta không cần so sánh mà chỉ cần **đếm**: đếm số lần xuất hiện của mỗi giá trị, rồi "in" chúng ra theo thứ tự mong muốn. Đó là **sắp xếp đếm (counting sort)**, O(n + R).
- **Thứ tự in ra:** đầu tiên đi theo `arr2`, in mỗi giá trị đúng số lần đã đếm rồi xóa số đếm về 0. Sau đó quét mảng đếm từ 0 lên 1000: những giá trị còn số đếm chính là phần "thừa", và quét tăng dần thì chúng tự động đã được sắp xếp.
- Bài học chung: **đọc kỹ giới hạn** có thể biến bài sắp xếp so sánh thành bài đếm tuyến tính.

### Kiến thức cần có trước

- Sắp xếp với khóa tùy biến (hàm `key`, hàm so sánh).
- Sắp xếp đếm: mảng đếm theo giá trị, như trong [75. Sort Colors](02-hai-con-tro.md#p0075).
- Bảng băm để tra thứ hạng (cho cách tổng quát).

### Ý tưởng và sơ đồ

Ví dụ `arr1 = [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19]`, `arr2 = [2, 1, 4, 3, 9, 6]`:

```mermaid
flowchart LR
    C["Đếm arr1:<br/>1:1, 2:3, 3:2, 4:1,<br/>6:1, 7:1, 9:1, 19:1"] --> A["Theo arr2:<br/>2,2,2, 1, 4, 3,3, 9, 6<br/>(xóa đếm các giá trị này)"]
    A --> L["Quét 0..1000 phần còn lại:<br/>7, 19"]
    L --> R(["[2,2,2,1,4,3,3,9,6,7,19]"])
```

Chọn cách nào tùy theo miền giá trị:

```mermaid
flowchart TD
    Q{"Miền giá trị nhỏ?<br/>(ví dụ 0..1000)"} -- "Có" --> CS["Sắp xếp đếm<br/>O(n + R)"]
    Q -- "Không" --> KS["Sắp xếp theo khóa<br/>(thứ hạng trong arr2, giá trị)<br/>O(n log n)"]
```

### Các bước giải

1. Tạo mảng `count` kích thước 1001; đếm số lần xuất hiện của mỗi giá trị trong `arr1`.
2. Duyệt `arr2`: với mỗi `x`, thêm `x` vào kết quả `count[x]` lần rồi đặt `count[x] = 0`.
3. Duyệt `v` từ 0 tới 1000: thêm `v` vào kết quả `count[v]` lần.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n + m + R), với n, m là độ dài hai mảng và R = 1001 giá trị có thể có.
- **Bộ nhớ:** O(R) cho mảng đếm (chưa kể mảng kết quả).

### Sau bài này bạn nên biết

- **Miền giá trị nhỏ → nghĩ tới đếm** thay vì so sánh; sắp xếp đếm phá được giới hạn O(n log n).
- Sắp xếp theo khóa ghép `(ưu tiên, giá trị)` là công cụ tổng quát cho mọi kiểu "thứ tự tùy biến".
- Nhớ xóa số đếm sau khi đã in theo `arr2`, nếu không các giá trị đó bị in lại ở phần cuối.

### Bài nâng cao gợi ý

- [791. Custom Sort String](01-mang-va-bang-bam.md#p0791): cùng ý tưởng sắp theo thứ tự cho trước, trên các ký tự của chuỗi.
- [75. Sort Colors](02-hai-con-tro.md#p0075): sắp xếp ba giá trị, có thể đếm hoặc dùng ba con trỏ trong một lượt.
- [451. Sort Characters By Frequency](#p0451): đếm tần suất rồi sắp theo tần suất, có thể dùng thùng (bucket).
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): sắp xếp với khóa ghép (tần suất tăng, giá trị giảm).

### Bài liên quan (cùng tag)

- [75. Sort Colors](02-hai-con-tro.md#p0075) (Array, Bubble Sort, Quicksort, Sorting)
- [1051. Height Checker](#p1051) (Array, Bubble Sort, Counting Sort, Sorting)
- [1365. How Many Numbers Are Smaller Than the Current Number](01-mang-va-bang-bam.md#p1365) (Array, Counting Sort, Hash Table, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Quicksort, Sorting)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Hash Table, Sorting)

---

## <a id="p1200"></a>1200. Minimum Absolute Difference

**Độ khó:** Dễ · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-absolute-difference/) · [Lời giải 4 ngôn ngữ](../../easy/1200-minimum-absolute-difference/) · **[▶ Xem hoạt hình](../../easy/1200-minimum-absolute-difference/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên đôi một khác nhau. Tìm hiệu nhỏ nhất giữa hai phần tử bất kỳ, rồi liệt kê mọi cặp `[a, b]` (với `a < b`) đạt đúng hiệu đó, theo thứ tự tăng dần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumAbsDifference(arr: int[]) → int[][]`

```text
arr = [4, 2, 1, 3]
→ [[1, 2], [2, 3], [3, 4]]

arr = [1, 3, 6, 10, 15]
→ [[1, 3]]

arr = [3, 8, -10, 23, 19, -4, -14, 27]
→ [[-14, -10], [19, 23], [23, 27]]
```

### Giải thích ví dụ

Các số xếp tăng dần là 1, 2, 3, 4. Hiệu nhỏ nhất là 1, và ba cặp đạt hiệu đó là `[1, 2]`, `[2, 3]`, `[3, 4]`.

### Giới hạn

- `2 ≤ arr.length ≤ 10⁵`
- `-10⁶ ≤ arr[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp, tính hiệu, giữ hiệu nhỏ nhất và các cặp đạt được: O(n²), lại phải sắp xếp kết quả.
- **Câu hỏi mở khóa:** hai số gần nhau nhất có quan hệ gì sau khi sắp xếp? Chúng phải **đứng cạnh nhau**. Nếu có số `c` nằm giữa `a < c < b` thì `c - a` và `b - c` đều nhỏ hơn `b - a`, mâu thuẫn với việc `a, b` gần nhau nhất.
- Vậy sau khi sắp xếp, chỉ cần xét `n - 1` cặp kề nhau thay vì `n²/2` cặp. Các cặp kề lấy theo thứ tự từ trái sang phải đã tự động **tăng dần**, đúng yêu cầu đầu ra.
- Đây là mẫu quen thuộc: **sắp xếp để biến quan hệ "gần nhau" thành quan hệ "kề nhau"**.

### Kiến thức cần có trước

- Sắp xếp mảng (và nhớ dùng hàm so sánh số trong JS: `(x, y) => x - y`).
- Duyệt các cặp phần tử kề nhau.

### Ý tưởng và sơ đồ

Với `arr = [3, 8, -10, 23, 19, -4, -14, 27]`:

```mermaid
flowchart LR
    S["Sắp xếp:<br/>-14, -10, -4, 3, 8, 19, 23, 27"] --> G["Khoảng cách kề nhau:<br/>4, 6, 7, 5, 11, 4, 4"]
    G --> M["Nhỏ nhất = 4"]
    M --> R(["[-14,-10], [19,23], [23,27]"])
```

Vì sao chỉ cần xét cặp kề nhau:

```mermaid
flowchart TD
    A["Giả sử a < c < b sau khi sắp xếp"] --> B["c - a < b - a và b - c < b - a"]
    B --> C(["Cặp a, b không thể là cặp gần nhất<br/>nên cặp gần nhất luôn kề nhau"])
```

### Các bước giải

1. Sắp xếp một bản sao của mảng.
2. Duyệt các cặp kề nhau, tìm hiệu nhỏ nhất.
3. Duyệt lần nữa, thu mọi cặp kề nhau có hiệu bằng giá trị đó.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; hai lượt duyệt là O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp và kết quả.

### Sau bài này bạn nên biết

- Sắp xếp biến bài "cặp gần nhất" từ O(n²) thành O(n log n).
- Có thể làm trong một lượt: khi gặp hiệu nhỏ hơn thì xóa danh sách cũ, bằng thì thêm vào. Hai lượt thì dễ đọc hơn.
- Trong JS/TS, `sort()` mặc định so sánh theo chuỗi: `[-10, 3, 23].sort()` cho thứ tự sai. Luôn truyền hàm so sánh.
- Đề cho phần tử khác nhau nên hiệu nhỏ nhất luôn dương; nếu có trùng lặp, hiệu 0 sẽ xuất hiện và cách làm vẫn đúng.

### Bài nâng cao gợi ý

- [530. Minimum Absolute Difference in BST](13-cay-nhi-phan.md#p0530): duyệt trung thứ tự cây BST cho dãy đã sắp xếp, rồi so các phần tử kề nhau.
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539): cùng ý tưởng nhưng trên vòng tròn 24 giờ, phải xét thêm cặp cuối với đầu.
- [164. Maximum Gap](#p0164): khoảng cách kề nhau lớn nhất trong thời gian tuyến tính bằng ý tưởng chia ngăn (bucket).

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p1333"></a>1333. Filter Restaurants by Vegan-Friendly, Price and Distance

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/) · [Lời giải 4 ngôn ngữ](../../medium/1333-filter-restaurants-by-vegan-friendly-price-and-distance/) · **[▶ Xem hoạt hình](../../medium/1333-filter-restaurants-by-vegan-friendly-price-and-distance/animation.html)**

### Bài toán hỏi gì

Mỗi nhà hàng được mô tả bởi `[id, điểm đánh giá, có món chay, giá, khoảng cách]`. Lọc ra các nhà hàng thỏa ba điều kiện (chay nếu được yêu cầu, giá và khoảng cách không vượt giới hạn), rồi trả về danh sách `id` theo điểm giảm dần, hòa điểm thì `id` lớn đứng trước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `filterRestaurants(restaurants: int[][], veganFriendly: int, maxPrice: int, maxDistance: int) → int[]`

```text
restaurants = [[1, 4, 1, 40, 10],
               [2, 8, 0, 50, 5],
               [3, 8, 1, 30, 4],
               [4, 10, 0, 10, 3],
               [5, 1, 1, 15, 1]]
veganFriendly = 1
maxPrice = 50
maxDistance = 10
→ [3, 1, 5]

restaurants = [[1, 4, 1, 40, 10],
               [2, 8, 0, 50, 5],
               [3, 8, 1, 30, 4],
               [4, 10, 0, 10, 3],
               [5, 1, 1, 15, 1]]
veganFriendly = 0
maxPrice = 50
maxDistance = 10
→ [4, 3, 2, 1, 5]

restaurants = [[1, 4, 1, 40, 10],
               [2, 8, 0, 50, 5],
               [3, 8, 1, 30, 4],
               [4, 10, 0, 10, 3],
               [5, 1, 1, 15, 1]]
veganFriendly = 0
maxPrice = 30
maxDistance = 3
→ [4, 5]
```

### Giải thích ví dụ

`veganFriendly = 1` nên chỉ giữ các nhà hàng có món chay: 1, 3 và 5; cả ba đều có giá không quá 50 và khoảng cách không quá 10. Điểm của chúng là 4, 8 và 1, xếp giảm dần được `[3, 1, 5]`.

### Giới hạn

- `1 ≤ restaurants.length ≤ 10⁴`
- `restaurants[i].length = 5`
- `1 ≤ id_i, rating_i, price_i, distance_i ≤ 10⁵`
- `1 ≤ maxPrice, maxDistance ≤ 10⁵`
- `veganFriendly_i` và `veganFriendly` là 0 hoặc 1
- Các `id_i` đôi một khác nhau

### Cách nghĩ

- Đây là bài **lọc rồi sắp xếp**, kỹ năng hằng ngày khi làm việc với dữ liệu, giống câu SQL `WHERE ... ORDER BY rating DESC, id DESC`.
- **Chỗ dễ sai nhất là điều kiện chay:** cờ `veganFriendly = 0` nghĩa là "không yêu cầu", tức nhận cả nhà hàng chay lẫn không chay, **không** phải "chỉ nhận nhà hàng không chay". Điều kiện đúng: `veganFriendly == 0 or r[2] == 1`.
- **Chỗ thứ hai là khóa sắp xếp ghép:** sắp theo hai tiêu chí cùng giảm dần. Trong Python dùng khóa `(-rating, -id)`; trong JS/TS dùng hàm so sánh `y.rating - x.rating || y.id - x.id`; trong C# dùng `OrderByDescending(...).ThenByDescending(...)`.
- Lọc **trước** rồi mới sắp xếp để không tốn công sắp các phần tử bị loại.

### Kiến thức cần có trước

- Lọc mảng theo điều kiện.
- Sắp xếp với hàm so sánh hoặc khóa nhiều tiêu chí.
- Logic Boolean: biểu diễn "nếu có yêu cầu thì phải thỏa" bằng `không yêu cầu OR thỏa`.

### Ý tưởng và sơ đồ

Dòng chảy dữ liệu:

```mermaid
flowchart LR
    A["Danh sách nhà hàng"] --> F1{"vegan = 0<br/>hoặc nhà hàng chay?"}
    F1 -- "Đạt" --> F2{"giá ≤ maxPrice<br/>và khoảng cách ≤ maxDistance?"}
    F1 -- "Loại" --> X["bỏ qua"]
    F2 -- "Loại" --> X
    F2 -- "Đạt" --> S["sắp xếp theo<br/>điểm giảm, rồi id giảm"]
    S --> R(["danh sách id"])
```

Cách so sánh hai nhà hàng `x`, `y` trong bước sắp xếp:

```mermaid
flowchart TD
    C{"điểm x khác điểm y?"} -- "Có" --> H(["điểm cao hơn đứng trước"])
    C -- "Không" --> I(["id lớn hơn đứng trước"])
```

### Các bước giải

1. Giữ nhà hàng `r` nếu `(veganFriendly == 0 or r[2] == 1)` và `r[3] <= maxPrice` và `r[4] <= maxDistance`.
2. Sắp xếp danh sách còn lại theo điểm giảm dần, hòa thì theo `id` giảm dần.
3. Trả về các `id`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp.
- **Bộ nhớ:** O(n) cho danh sách đã lọc.

### Sau bài này bạn nên biết

- Cờ "có yêu cầu hay không" được viết thành `not required or satisfied`, rất hay gặp khi lọc dữ liệu.
- Sắp xếp nhiều tiêu chí: Python dùng tuple làm khóa (đổi dấu để giảm dần), JS/TS nối các phép so sánh bằng `||`, C# dùng `ThenBy`.
- Hàm so sánh trong JS phải trả về số, không phải Boolean.

### Bài nâng cao gợi ý

- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): sắp xếp hai tiêu chí ngược chiều nhau (tần suất tăng, giá trị giảm).
- [937. Reorder Data in Log Files](04-xu-ly-chuoi.md#p0937): hàm so sánh nhiều tầng với các nhóm phần tử khác nhau.
- [179. Largest Number](11-tham-lam.md#p0179): hàm so sánh không tầm thường, so hai cách ghép chuỗi.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p1337"></a>1337. The K Weakest Rows in a Matrix

**Độ khó:** Dễ · **Tag:** Array, Binary Search, Sorting, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/1337-the-k-weakest-rows-in-a-matrix/) · **[▶ Xem hoạt hình](../../easy/1337-the-k-weakest-rows-in-a-matrix/animation.html)**

### Bài toán hỏi gì

Mỗi hàng của một ma trận 0/1 có tất cả số 1 (binh lính) đứng trước tất cả số 0. Hàng ít lính hơn thì "yếu" hơn; cùng số lính thì hàng có chỉ số nhỏ hơn yếu hơn. Trả về chỉ số của `k` hàng yếu nhất, từ yếu đến mạnh.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kWeakestRows(mat: int[][], k: int) → int[]`

```text
mat = [[1, 1, 0, 0, 0],
       [1, 1, 1, 1, 0],
       [1, 0, 0, 0, 0],
       [1, 1, 0, 0, 0],
       [1, 1, 1, 1, 1]]
k = 3
→ [2, 0, 3]

mat = [[1, 0, 0, 0], [1, 1, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0]], k = 2
→ [0, 2]

mat = [[1, 1], [1, 1]], k = 2
→ [0, 1]
```

### Giải thích ví dụ

Số lính của các hàng từ 0 đến 4 lần lượt là 2, 4, 1, 2, 5. Hàng 2 yếu nhất, tiếp theo hàng 0 và hàng 3 cùng có 2 lính thì hàng chỉ số nhỏ đứng trước, nên ba hàng yếu nhất là `[2, 0, 3]`.

### Giới hạn

- `m = mat.length`
- `n = mat[i].length`
- `2 ≤ n, m ≤ 100`
- `1 ≤ k ≤ m`
- `mat[i][j]` là 0 hoặc 1

### Cách nghĩ

- **Bước 1, đếm lính:** đếm từng số 1 mất O(n) mỗi hàng. Nhưng đề cho một tính chất rất mạnh: các số 1 **dồn hết về đầu hàng**. Vậy số lính chính là **vị trí số 0 đầu tiên**, và hàng là một dãy đơn điệu `1...10...0`. Tìm ranh giới trong dãy đơn điệu là việc của **tìm kiếm nhị phân**, O(log n).
- **Bước 2, xếp hạng:** độ yếu được xác định bởi cặp `(số lính, chỉ số)`. Sắp xếp các chỉ số hàng theo cặp này rồi lấy `k` phần tử đầu.
- **Lựa chọn khác:** dùng đống cực đại kích thước `k` để giữ `k` hàng yếu nhất, O(m log k). Có lợi khi `k` rất nhỏ so với `m`; với ràng buộc nhỏ của bài, sắp xếp là đủ và dễ đọc hơn.
- Tie-break theo chỉ số là tự nhiên nếu đưa chỉ số vào khóa sắp xếp.

### Kiến thức cần có trước

- Tìm kiếm nhị phân tìm ranh giới (vị trí đầu tiên thỏa điều kiện), như [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Sắp xếp theo khóa nhiều tiêu chí.
- (Tùy chọn) đống / hàng đợi ưu tiên cho bài top-k.

### Ý tưởng và sơ đồ

Tìm số lính trong hàng `[1, 1, 1, 0, 0]` bằng tìm kiếm nhị phân trên `[lo, hi) = [0, 5)`:

```mermaid
flowchart LR
    A["lo=0, hi=5<br/>mid=2: row[2]=1"] --> B["lo=3, hi=5<br/>mid=4: row[4]=0"]
    B --> C["lo=3, hi=4<br/>mid=3: row[3]=0"]
    C --> D(["lo=hi=3<br/>3 lính"])
```

Với ma trận ví dụ có số lính theo hàng `[2, 4, 1, 2, 5]` và `k = 3`:

```mermaid
flowchart TD
    M["cặp (lính, hàng)<br/>(2,0) (4,1) (1,2) (2,3) (5,4)"] --> S["sắp xếp<br/>(1,2) (2,0) (2,3) (4,1) (5,4)"]
    S --> K(["lấy 3 đầu: [2, 0, 3]"])
```

Hàng 0 và hàng 3 cùng 2 lính, hàng 0 có chỉ số nhỏ hơn nên đứng trước.

### Các bước giải

1. Với mỗi hàng, tìm kiếm nhị phân vị trí số 0 đầu tiên; đó là số lính.
2. Sắp xếp các chỉ số hàng theo `(số lính, chỉ số)`.
3. Trả về `k` chỉ số đầu tiên.

### Độ phức tạp

- **Thời gian:** O(m log n + m log m) với `m` hàng dài `n`.
- **Bộ nhớ:** O(m) cho mảng số lính và danh sách chỉ số.

### Sau bài này bạn nên biết

- Dữ liệu **có cấu trúc đơn điệu** (dồn 1 về đầu, đã sắp xếp) là tín hiệu dùng tìm kiếm nhị phân.
- Mẫu tìm ranh giới với khoảng nửa mở `[lo, hi)` trả về đúng "số phần tử thỏa điều kiện".
- Bài top-k: sắp xếp toàn bộ (đơn giản) hoặc đống kích thước `k` (tiết kiệm khi `k` nhỏ).
- Đưa chỉ số vào khóa sắp xếp giúp phá hòa ổn định, không phụ thuộc thuật toán sắp xếp có ổn định hay không.

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](#p0215): bài top-k kinh điển với đống hoặc quickselect.
- [973. K Closest Points to Origin](#p0973): top-k theo một khóa tính toán, dùng đống kích thước `k`.
- [1351. Count Negative Numbers in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p1351): tận dụng tính đơn điệu theo hàng và cột của ma trận để đếm nhanh.

### Bài liên quan (cùng tag)

- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Heap (Priority Queue), Matrix, Sorting)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [778. Swim in Rising Water](14-do-thi-bfs-dfs.md#p0778) (Array, Binary Search, Heap (Priority Queue), Matrix)
- [786. K-th Smallest Prime Fraction](02-hai-con-tro.md#p0786) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [1268. Search Suggestions System](16-cay-tien-to-trie.md#p1268) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [1439. Find the Kth Smallest Sum of a Matrix With Sorted Rows](08-tim-kiem-nhi-phan.md#p1439) (Array, Binary Search, Heap (Priority Queue), Matrix)

---

## <a id="p1569"></a>1569. Number of Ways to Reorder Array to Get Same BST

**Độ khó:** Khó · **Tag:** Array, Math, Divide and Conquer, Dynamic Programming, Tree, Union-Find, Binary Search Tree, Memoization, Combinatorics, Binary Tree, Fermat's Little Theorem · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/) · [Lời giải 4 ngôn ngữ](../../hard/1569-number-of-ways-to-reorder-array-to-get-same-bst/) · **[▶ Xem hoạt hình](../../hard/1569-number-of-ways-to-reorder-array-to-get-same-bst/animation.html)**

### Bài toán hỏi gì

Chèn lần lượt các phần tử của một hoán vị vào cây nhị phân tìm kiếm (BST) rỗng sẽ được một cây cụ thể. Đếm xem có bao nhiêu **thứ tự khác** của cùng các giá trị cho ra **đúng cây đó**, lấy kết quả modulo 1e9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numOfWays(nums: int[]) → int`

```text
nums = [2, 1, 3]
→ 1

nums = [3, 4, 5, 1, 2]
→ 5

nums = [1, 2, 3]
→ 0
```

### Giải thích ví dụ

Cây có gốc 2, con trái 1, con phải 3. Phải chèn 2 trước để nó làm gốc, còn 1 và 3 chèn theo thứ tự nào cũng được. Ngoài `[2, 1, 3]` đã cho chỉ còn thứ tự `[2, 3, 1]`, nên đáp án là 1.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ nums.length`
- Các số nguyên trong `nums` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị, dựng cây và so sánh: n! hoán vị, vô vọng ngay cả với n = 12.
- **Quan sát 1: phần tử đầu tiên là gốc và phải đứng đầu.** Bất kỳ giá trị nào khác đứng đầu sẽ trở thành gốc, cây đổi ngay.
- **Quan sát 2: hai phía không ảnh hưởng nhau.** Sau gốc, các giá trị nhỏ hơn gốc đều đi vào cây con trái, lớn hơn đi vào cây con phải. Thứ tự giữa một giá trị bên trái và một giá trị bên phải **không quan trọng**; chỉ thứ tự **bên trong** mỗi nhóm quyết định hình dạng cây con.
- **Câu hỏi mở khóa:** có bao nhiêu cách **trộn** (interleave) một dãy độ dài `L` với một dãy độ dài `R` mà giữ thứ tự nội bộ mỗi dãy? Chọn `L` vị trí trong `L + R` ô cho dãy trái: `C(L + R, L)` cách.
- Vậy ta có công thức chia để trị: `ways(arr) = C(L + R, L) · ways(trái) · ways(phải)`, trong đó `trái`, `phải` giữ nguyên thứ tự xuất hiện trong `arr`. Đáp án trừ 1 vì không tính chính thứ tự ban đầu.
- Hệ số tổ hợp lấy từ **tam giác Pascal** (n ≤ 1000), tránh phải tính nghịch đảo modulo.

### Kiến thức cần có trước

- Cách chèn vào BST và tính chất trái nhỏ, phải lớn ([98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098)).
- Tổ hợp `C(n, k)` và quy tắc Pascal `C(n, k) = C(n-1, k-1) + C(n-1, k)`.
- Phép nhân modulo; trong JS/TS phải tránh tràn độ chính xác của số thực khi nhân hai số cỡ 1e9.
- Đệ quy chia để trị trên cây ([96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) đếm số BST bằng cách chọn gốc).

### Ý tưởng và sơ đồ

Với `nums = [3, 4, 5, 1, 2]`:

```mermaid
flowchart TD
    A["[3, 4, 5, 1, 2]<br/>gốc 3, L = 2, R = 2<br/>C(4, 2) = 6"] --> B["trái [1, 2]<br/>độ dài ≤ 2: 1 cách"]
    A --> C["phải [4, 5]<br/>độ dài ≤ 2: 1 cách"]
    B --> R(["ways = 6 · 1 · 1 = 6<br/>đáp án 6 - 1 = 5"])
    C --> R
```

Hình dung "trộn": giữ `1` trước `2`, `4` trước `5`, mọi cách xếp xen kẽ đều cho cùng cây.

```mermaid
flowchart LR
    G["3 cố định đầu tiên"] --> S["4 ô còn lại"]
    S --> P1["4 5 1 2"]
    S --> P2["4 1 5 2"]
    S --> P3["1 4 2 5"]
    S --> P4["... 6 cách chọn 2 ô cho nhóm trái"]
```

### Các bước giải

1. Dựng bảng `comb[a][b] = C(a, b) mod p` cho `a ≤ n` bằng quy tắc Pascal.
2. Hàm đệ quy `ways(arr)`: nếu `len(arr) ≤ 2` trả về 1 (chỉ có một cách).
3. Lấy `root = arr[0]`, tách `left` (nhỏ hơn) và `right` (lớn hơn) giữ nguyên thứ tự.
4. Trả về `comb[len - 1][len(left)] · ways(left) · ways(right) mod p`.
5. Đáp án là `(ways(nums) - 1) mod p`.

### Độ phức tạp

- **Thời gian:** O(n²): bảng Pascal O(n²), và mỗi tầng đệ quy lọc O(n) với tối đa n tầng khi cây lệch.
- **Bộ nhớ:** O(n²) cho bảng tổ hợp.

### Sau bài này bạn nên biết

- Mẫu **"trộn hai dãy giữ thứ tự" = C(L + R, L)** xuất hiện ở rất nhiều bài đếm trên cây (đếm thứ tự topo của cây).
- Đếm trên cấu trúc đệ quy: tách thành các phần **độc lập**, nhân số cách của từng phần với số cách ghép chúng.
- Tam giác Pascal là cách lấy tổ hợp modulo an toàn khi n vài nghìn; khi n lớn hơn mới cần giai thừa và nghịch đảo theo định lý Fermat nhỏ.
- Cạm bẫy: nhớ trừ 1 cho thứ tự gốc, và lấy modulo sau khi trừ để không ra số âm.

### Bài nâng cao gợi ý

- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096): đếm số BST theo cách chọn gốc, cùng tư duy chia trái phải.
- [1008. Construct Binary Search Tree from Preorder Traversal](13-cay-nhi-phan.md#p1008): dựng BST từ thứ tự chèn đặc biệt (tiền thứ tự).
- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095): liệt kê các BST thay vì đếm.
- [1155. Number of Dice Rolls With Target Sum](10-quy-hoach-dong.md#p1155): luyện thêm phép đếm modulo bằng quy hoạch động.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Combinatorics, Dynamic Programming, Fermat's Little Theorem, Math, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Dynamic Programming, Math, Tree)
- [108. Convert Sorted Array to Binary Search Tree](13-cay-nhi-phan.md#p0108) (Array, Binary Search Tree, Binary Tree, Divide and Conquer, Tree)
- [1735. Count Ways to Make Array With Product](05-toan-va-bit.md#p1735) (Array, Combinatorics, Dynamic Programming, Fermat's Little Theorem, Math)
- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105) (Array, Binary Tree, Divide and Conquer, Tree)

---

## <a id="p1606"></a>1606. Find Servers That Handled Most Number of Requests

**Độ khó:** Khó · **Tag:** Array, Heap (Priority Queue), Simulation, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/) · [Lời giải 4 ngôn ngữ](../../hard/1606-find-servers-that-handled-most-number-of-requests/) · **[▶ Xem hoạt hình](../../hard/1606-find-servers-that-handled-most-number-of-requests/animation.html)**

### Bài toán hỏi gì

Có `k` máy chủ xếp thành vòng tròn. Yêu cầu thứ `i` đến vào một thời điểm và chiếm máy trong một khoảng thời gian; nó được giao cho máy `i % k` nếu máy đó rảnh, nếu không thì cho máy rảnh kế tiếp theo vòng tròn, và bị bỏ nếu mọi máy đều bận. Hãy trả về các máy xử lý **nhiều yêu cầu nhất** (thứ tự tùy ý).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `busiestServers(k: int, arrival: int[], load: int[]) → int[]`

```text
k = 3, arrival = [1, 2, 3, 4, 5], load = [5, 2, 3, 3, 3]
→ [1]

k = 3, arrival = [1, 2, 3, 4], load = [1, 2, 1, 2]
→ [0]

k = 3, arrival = [1, 2, 3], load = [10, 12, 11]
→ [0, 1, 2]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Ba yêu cầu đầu lần lượt vào máy 0 (bận tới thời điểm 6), máy 1 (tới 4) và máy 2 (tới 6). Yêu cầu thứ tư đến lúc 4 muốn vào máy 0 nhưng máy này bận, nên chuyển sang máy 1 vừa rảnh. Yêu cầu thứ năm đến lúc 5 thì cả ba máy đều bận nên bị bỏ. Máy 1 xử lý 2 yêu cầu, nhiều nhất.

### Giới hạn

- `1 ≤ k ≤ 10⁵`
- `1 ≤ arrival.length, load.length ≤ 10⁵`
- `arrival.length = load.length`
- `1 ≤ arrival[i], load[i] ≤ 10⁹`
- `arrival` tăng nghiêm ngặt

### Cách nghĩ

- **Ngây thơ:** với mỗi yêu cầu, đi vòng từ `i % k` để tìm máy rảnh đầu tiên. Mỗi yêu cầu tốn O(k), tổng O(n · k), quá chậm khi cả `n` và `k` đều tới 10^5.
- **Tách làm hai câu hỏi:**
  1. *Đến thời điểm `t`, những máy nào đã xong việc?* Máy bận nên nằm trong **heap nhỏ nhất theo thời điểm xong**: lấy ra dần các máy có thời điểm xong `<= t`.
  2. *Trong các máy rảnh, máy nào là máy đầu tiên tính từ `i % k` theo vòng tròn?* Đây là phép "tìm phần tử nhỏ nhất `>= x`, nếu không có thì quay về đầu", lời giải quen thuộc là **tập có thứ tự** (TreeSet, SortedList).
- **Vướng mắc:** JavaScript và TypeScript không có tập có thứ tự sẵn. Có cách nào chỉ dùng heap không?
- **Mẹo "chỉ số ảo":** lưu máy rảnh `id` không bằng chính `id` mà bằng số `v = i + (id - i) mod k`, tức số nhỏ nhất `>= i` có cùng số dư với `id` khi chia `k`. Các số ảo trong đoạn `[i, i + k)` được sắp đúng theo thứ tự vòng tròn bắt đầu từ `i % k`. Vì vậy phần tử **nhỏ nhất** của heap chính là máy cần tìm, và `v % k` cho lại `id` thật.
- Máy rảnh từ trước vẫn giữ số ảo cũ. Điều này vẫn đúng vì mỗi yêu cầu luôn lấy số ảo nhỏ nhất, nên một số ảo cũ luôn được dùng trước khi bộ đếm `i` vượt qua nó (kiểm chứng bằng mô phỏng vét cạn trên hàng nghìn bộ dữ liệu ngẫu nhiên).

### Kiến thức cần có trước

- Heap (hàng đợi ưu tiên) và các thao tác đẩy, lấy nhỏ nhất ([215. Kth Largest Element in an Array](#p0215)).
- Mô phỏng sự kiện theo thời gian: giải phóng tài nguyên trước khi cấp phát.
- Phép chia lấy dư với số âm: trong JS, TS, C# phải viết `((x % k) + k) % k`.

### Ý tưởng và sơ đồ

Ví dụ `k = 3`, thời điểm đến `[1, 2, 3, 4, 5]`, thời gian xử lý `[5, 2, 3, 3, 3]`:

```mermaid
flowchart TD
    R0["i=0, t=1: máy 0 rảnh → nhận, xong lúc 6"] --> R1["i=1, t=2: máy 1 rảnh → nhận, xong lúc 4"]
    R1 --> R2["i=2, t=3: máy 2 rảnh → nhận, xong lúc 6"]
    R2 --> R3["i=3, t=4: máy 1 vừa xong<br/>(máy 0 đang bận, máy 1 rảnh) → máy 1 nhận, xong lúc 7"]
    R3 --> R4["i=4, t=5: cả ba máy đều bận → bỏ"]
    R4 --> A(["Đếm: [1, 2, 1] → trả về [1]"])
```

Ở `i = 3`, máy 1 được đưa lại vào heap rảnh với số ảo `3 + (1 - 3) mod 3 = 4`; `4 % 3 = 1`. Luồng xử lý một yêu cầu:

```mermaid
flowchart TD
    S["Yêu cầu i đến lúc t"] --> F{"Heap bận có máy xong <= t?"}
    F -- "Có" --> P["Lấy máy id ra<br/>đẩy i + (id - i) mod k vào heap rảnh"] --> F
    F -- "Không" --> E{"Heap rảnh rỗng?"}
    E -- "Rỗng" --> D(["Bỏ yêu cầu"])
    E -- "Không" --> G["v = lấy nhỏ nhất, id = v % k<br/>đếm[id] += 1<br/>đẩy (t + load, id) vào heap bận"]
```

### Các bước giải

1. Heap rảnh chứa `0..k-1`; heap bận rỗng; mảng đếm toàn 0.
2. Với yêu cầu `i` đến lúc `t`, thời gian `d`: lấy khỏi heap bận mọi máy xong `<= t`, đẩy số ảo `i + (id - i) mod k` của chúng vào heap rảnh.
3. Nếu heap rảnh rỗng thì bỏ yêu cầu. Ngược lại lấy `v` nhỏ nhất, `id = v % k`, tăng đếm và đẩy `(t + d, id)` vào heap bận.
4. Trả về mọi `id` có số đếm bằng giá trị lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n log k + k): mỗi yêu cầu đẩy và lấy mỗi heap tối đa một lần, mỗi heap chứa tối đa `k` máy.
- **Bộ nhớ:** O(k).

### Sau bài này bạn nên biết

- Mẫu **hai heap cho mô phỏng tài nguyên**: một heap "đang bận" theo thời điểm xong, một heap "đang rảnh" theo thứ tự ưu tiên chọn.
- Thứ tự **vòng tròn** có thể biến thành thứ tự tuyến tính bằng cách "dịch" chỉ số (số ảo cùng số dư), giúp heap thay được tập có thứ tự.
- Luôn **giải phóng trước, cấp phát sau** tại cùng một thời điểm: máy xong đúng lúc `t` vẫn nhận được yêu cầu đến lúc `t`.
- Thời điểm xong có thể tới 2 · 10^9: trong C#, Java phải dùng `long`.

### Bài nâng cao gợi ý

- [1882. Process Tasks Using Servers](#p1882): cùng mẫu hai heap, máy rảnh được chọn theo trọng số rồi chỉ số.
- [1834. Single-Threaded CPU](#p1834): mô phỏng lịch xử lý tác vụ với heap theo thời gian xử lý.
- [2402. Meeting Rooms III](#p2402): phòng họp thay cho máy chủ, có thêm việc hoãn cuộc họp khi hết phòng.
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857): heap kết hợp sắp xếp để giữ tập tốt nhất trong khi duyệt.

### Bài liên quan (cùng tag)

- [3507. Minimum Pair Removal to Sort Array I](06-danh-sach-lien-ket.md#p3507) (Array, Heap (Priority Queue), Ordered Set, Simulation)
- [3510. Minimum Pair Removal to Sort Array II](06-danh-sach-lien-ket.md#p3510) (Array, Heap (Priority Queue), Ordered Set, Simulation)
- [4065. Rearrange Array by Removing Distinct Values](#p4065) (Array, Heap (Priority Queue), Ordered Set, Simulation)
- [218. The Skyline Problem](#p0218) (Array, Heap (Priority Queue), Ordered Set)
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](03-cua-so-truot.md#p1438) (Array, Heap (Priority Queue), Ordered Set)

---

## <a id="p1675"></a>1675. Minimize Deviation in Array

**Độ khó:** Khó · **Tag:** Array, Greedy, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-deviation-in-array/) · [Lời giải 4 ngôn ngữ](../../hard/1675-minimize-deviation-in-array/) · **[▶ Xem hoạt hình](../../hard/1675-minimize-deviation-in-array/animation.html)**

### Bài toán hỏi gì

Mỗi bước được chia đôi một số chẵn hoặc nhân đôi một số lẻ trong mảng, làm bao nhiêu lần cũng được. Độ lệch của mảng là hiệu giữa số lớn nhất và số nhỏ nhất. Tìm độ lệch nhỏ nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumDeviation(nums: int[]) → int`

```text
nums = [1, 2, 3, 4]
→ 1

nums = [4, 1, 5, 20, 3]
→ 3

nums = [2, 10, 8]
→ 3
```

### Giải thích ví dụ

Nhân đôi 1 thành 2 và chia đôi 4 thành 2, mảng trở thành `[2, 2, 3, 2]` có độ lệch `3 - 2 = 1`. Độ lệch 0 là không thể, vì số 1 chỉ thành được 1 hoặc 2, còn số 3 chỉ thành được 3 hoặc 6.

### Giới hạn

- `n = nums.length`
- `2 ≤ n ≤ 5·10⁴`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi giá trị mỗi số có thể nhận rồi thử mọi tổ hợp: số tổ hợp tăng theo cấp số nhân.
- **Quan sát 1, mỗi số có một "trần":** số lẻ `x` chỉ nhận được `x` hoặc `2x` (sau khi nhân đôi nó thành chẵn, chia đôi chỉ đưa về `x`). Số chẵn `x` nhận được chính nó và các giá trị khi chia đôi liên tiếp tới lúc lẻ. Trong mọi trường hợp, giá trị **lớn nhất** đạt được là `2x` nếu lẻ, `x` nếu chẵn.
- **Quan sát 2, chỉ còn một chiều đi:** nếu đưa mọi số lên trần của nó ngay từ đầu, thì từ đó về sau các số chỉ có thể **giảm** (chia đôi số chẵn). Bài toán hai chiều trở thành một chiều.
- **Quan sát 3, chỉ có một nước đi đáng làm:** độ lệch là `max - min`. Giảm một số không phải max thì max không đổi, min chỉ có thể giảm theo, nên độ lệch không tốt hơn. Nước đi duy nhất có thể giúp là **chia đôi số lớn nhất hiện tại**.
- **Khi nào dừng:** khi số lớn nhất là số lẻ, nó không thể giảm nữa; mọi trạng thái sau đó có max ít nhất bằng nó và min không tăng, nên không thể tốt hơn. Ta dừng và trả về độ lệch tốt nhất đã ghi nhận.
- Cần liên tục lấy ra số lớn nhất và đẩy lại giá trị mới, theo dõi min: **heap lớn nhất (max-heap)** cộng một biến `low`.

### Kiến thức cần có trước

- Hàng đợi ưu tiên / heap: lấy phần tử lớn nhất O(log n) ([1046. Last Stone Weight](#p1046)). Python `heapq` là min-heap nên lưu số âm; C# `PriorityQueue` dùng độ ưu tiên âm; JS/TS tự viết heap.
- Lập luận tham lam "chỉ một nước đi có ích" và chứng minh điểm dừng.

### Ý tưởng và sơ đồ

Với `nums = [4, 1, 5, 20, 3]`: nhân đôi các số lẻ được `[4, 2, 10, 20, 6]`, `low = 2`.

```mermaid
flowchart TD
    A["heap: 20, 10, 6, 4, 2 · low = 2<br/>lệch = 18"] --> B["Chia 20 → 10<br/>heap: 10, 10, 6, 4, 2 · lệch = 8"]
    B --> C["Chia 10 → 5<br/>heap: 10, 6, 5, 4, 2 · lệch = 8"]
    C --> D["Chia 10 → 5<br/>heap: 6, 5, 5, 4, 2 · lệch = 4"]
    D --> E["Chia 6 → 3<br/>heap: 5, 5, 4, 3, 2 · lệch = 3"]
    E --> F{"max = 5 là số lẻ"}
    F --> R(["Dừng, trả về 3"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    S["Nhân đôi mọi số lẻ<br/>đẩy tất cả vào max-heap, low = min"] --> Q{"max của heap là số chẵn?"}
    Q -- "Có" --> H["Lấy max ra, chia đôi<br/>low = min(low, max / 2)<br/>đẩy lại vào heap"]
    H --> U["best = min(best, max mới - low)"] --> Q
    Q -- "Không" --> R(["Trả về best"])
```

### Các bước giải

1. Nhân đôi mọi số lẻ; đẩy tất cả vào max-heap; `low` là số nhỏ nhất.
2. `best = max - low`.
3. Khi số lớn nhất còn chẵn: lấy ra, chia đôi, cập nhật `low`, đẩy lại, cập nhật `best = min(best, max - low)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n log n · log M), với M là giá trị lớn nhất: mỗi số bị chia đôi tối đa log M lần, mỗi lần là một thao tác heap.
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Khi các phép biến đổi đi theo **hai chiều** (tăng và giảm), hãy tìm cách chuẩn hóa về một chiều: đẩy mọi thứ lên trần (hoặc xuống đáy) trước.
- Bài "thu hẹp khoảng `max - min`" thường chỉ có một nước đi có ích: tác động lên đầu mút. Heap giữ đầu mút đó.
- Theo dõi `min` bằng một biến riêng là đủ, vì các giá trị chỉ giảm và giá trị mới duy nhất là `max / 2`.
- Trong C#, `2 · x` với `x` lẻ lớn có thể gần giới hạn `int`; ở đây số lẻ lớn nhất là `10⁹ - 1` nên `2x` vẫn vừa, nhưng hãy luôn kiểm tra.

### Bài nâng cao gợi ý

- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632): cũng thu hẹp khoảng `max - min` bằng heap, mỗi danh sách góp một giá trị.
- [1642. Furthest Building You Can Reach](11-tham-lam.md#p1642): tham lam với heap, luôn xử lý phần tử "đắt nhất".
- [871. Minimum Number of Refueling Stops](11-tham-lam.md#p0871): heap lớn nhất để chọn nước đi tốt nhất đã bỏ qua.

### Bài liên quan (cùng tag)

- [3962. Maximum Subarray Sum After at Most K Swaps](11-tham-lam.md#p3962) (Array, Greedy, Heap (Priority Queue), Ordered Set)
- [218. The Skyline Problem](#p0218) (Array, Heap (Priority Queue), Ordered Set)
- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p1705"></a>1705. Maximum Number of Eaten Apples

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-eaten-apples/) · [Lời giải 4 ngôn ngữ](../../medium/1705-maximum-number-of-eaten-apples/) · **[▶ Xem hoạt hình](../../medium/1705-maximum-number-of-eaten-apples/animation.html)**

### Bài toán hỏi gì

Mỗi ngày `i` một cái cây ra `apples[i]` quả táo, số táo này hỏng sau `days[i]` ngày (ăn được từ ngày `i` tới ngày `i + days[i] - 1`). Mỗi ngày ăn tối đa một quả, và có thể tiếp tục ăn sau ngày cuối cùng cây ra quả. Hỏi ăn được nhiều nhất bao nhiêu quả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `eatenApples(apples: int[], days: int[]) → int`

```text
apples = [1, 2, 3, 5, 2], days = [3, 2, 1, 4, 2]
→ 7

apples = [3, 0, 0, 0, 0, 2], days = [3, 0, 0, 0, 0, 2]
→ 5

apples = [1], days = [1]
→ 1
```

### Giải thích ví dụ

Ngày 0 ăn quả ra ngày 0. Ngày 1 và 2 ăn hai quả ra ngày 1. Từ ngày 3 đến ngày 6 ăn bốn quả ra ngày 3, loại này giữ được tới hết ngày 6. Tổng là `1 + 2 + 4 = 7` quả; sau ngày 6 mọi quả đều hỏng, nên ngày nào cũng ăn thì cũng chỉ được 7.

### Giới hạn

- `n = apples.length = days.length`
- `1 ≤ n ≤ 2·10⁴`
- `0 ≤ apples[i], days[i] ≤ 2·10⁴`
- `days[i] = 0` khi và chỉ khi `apples[i] = 0`

### Cách nghĩ

- **Ngây thơ:** mỗi ngày quét lại toàn bộ các đợt táo còn tốt để chọn: O(n²), lại phải tự xử lý những đợt hết hạn.
- **Câu hỏi thứ nhất:** có nên bỏ qua một ngày khi còn táo tốt không? Không: ăn một quả hôm nay không bao giờ làm kết quả tệ hơn.
- **Câu hỏi thứ hai, quan trọng hơn:** ăn quả nào? Hãy ăn quả **sắp hỏng nhất**. Lập luận trao đổi: nếu phương án tối ưu hôm nay ăn quả hỏng muộn hơn, đổi sang quả hỏng sớm hơn thì quả hỏng muộn vẫn còn ăn được ở mọi ngày mà quả kia đã từng được dùng. Kết quả không giảm.
- "Luôn lấy phần tử có hạn sớm nhất trong một tập thay đổi liên tục" chính là việc của **heap nhỏ nhất** (min-heap) theo ngày hỏng.
- **Tối ưu thêm:** sau ngày cuối cùng không còn táo mới. Lúc đó lấy đợt hỏng sớm nhất và ăn liền `min(số quả, ngàyHỏng - ngày)` quả, nhảy thẳng qua nhiều ngày thay vì lặp từng ngày (táo có thể giữ tới 20000 ngày).

### Kiến thức cần có trước

- Heap / hàng đợi ưu tiên: thêm và lấy nhỏ nhất trong O(log n), như [215. Kth Largest Element in an Array](#p0215).
- Tư duy tham lam theo hạn chót (deadline), lập luận trao đổi.

### Ý tưởng và sơ đồ

Mỗi ngày đi qua đúng một chuỗi quyết định:

```mermaid
flowchart TD
    D["Ngày day"] --> A{"day < n và có táo mới?"}
    A -- "Có" --> P["Đẩy (day + days[day], apples[day]) vào heap"]
    A -- "Không" --> C
    P --> C["Bỏ các đợt đã hỏng<br/>(ngàyHỏng <= day) hoặc đã hết"]
    C --> E{"Heap rỗng?"}
    E -- "Có" --> N["Sang ngày sau"]
    E -- "Không" --> F{"day < n?"}
    F -- "Có" --> G["Ăn 1 quả của đợt đầu heap"]
    F -- "Không" --> H["Lấy đợt đầu heap<br/>ăn min(số quả, ngàyHỏng - day)<br/>nhảy qua bấy nhiêu ngày"]
```

Lần theo `apples = [1,2,3,5,2]`, `days = [3,2,1,4,2]` (đợt ghi dạng ngàyHỏng:sốQuả):

```mermaid
flowchart LR
    D0["Ngày 0<br/>heap 3:1<br/>ăn, còn rỗng"] --> D1["Ngày 1<br/>heap 3:2<br/>ăn, còn 3:1"]
    D1 --> D2["Ngày 2<br/>thêm 3:3<br/>ăn 1 quả hạn 3"]
    D2 --> D3["Ngày 3<br/>đợt hạn 3 hỏng<br/>thêm 7:5, ăn"]
    D3 --> D4["Ngày 4<br/>thêm 6:2, ăn đợt 6"]
    D4 --> D5["Ngày 5 trở đi<br/>ăn 6:1 rồi 7:4<br/>được 2 quả"]
    D5 --> R(["Tổng 7"])
```

### Các bước giải

1. Tạo min-heap các cặp `(ngàyHỏng, sốQuả)`.
2. Lặp `day` từ 0 khi còn ngày ra quả hoặc heap còn phần tử:
   - nếu hôm nay có táo, đẩy đợt mới vào heap;
   - loại bỏ các đợt đã hỏng hoặc đã hết;
   - nếu heap rỗng, sang ngày sau;
   - trước ngày cuối cùng: ăn một quả của đợt sắp hỏng nhất;
   - sau đó: lấy đợt đầu, ăn `min(sốQuả, ngàyHỏng - day)` quả và nhảy bấy nhiêu ngày.
3. Trả về số quả đã ăn.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi đợt vào và ra heap một lần; giai đoạn sau ngày cuối xử lý mỗi đợt một lần.
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Mẫu **"hạn chót sớm nhất trước" (earliest deadline first)** với heap: dùng cho mọi bài lập lịch có hạn dùng.
- Xóa phần tử hết hạn **lười** (lazy deletion): không cần tìm và xóa giữa heap, chỉ bỏ khi chúng nổi lên đầu.
- Khi không còn sự kiện mới, hãy tính theo khối thay vì mô phỏng từng bước.
- Trong C#, `PriorityQueue` không cho sửa phần tử: lấy ra, giảm số quả, rồi đẩy lại.

### Bài nâng cao gợi ý

- [1353. Maximum Number of Events That Can Be Attended](11-tham-lam.md#p1353): cùng khuôn mẫu, mỗi ngày dự một sự kiện có hạn kết thúc sớm nhất.
- [630. Course Schedule III](11-tham-lam.md#p0630): tham lam theo hạn chót kết hợp heap để đổi lựa chọn cũ.
- [621. Task Scheduler](11-tham-lam.md#p0621): lập lịch từng đơn vị thời gian với ràng buộc, tư duy tham lam tương tự.

### Bài liên quan (cùng tag)

- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Greedy, Heap (Priority Queue))
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p1738"></a>1738. Find Kth Largest XOR Coordinate Value

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Bit Manipulation, Sorting, Heap (Priority Queue), Matrix, Prefix Sum, Quickselect · [Đề bài trên LeetCode](https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/) · [Lời giải 4 ngôn ngữ](../../medium/1738-find-kth-largest-xor-coordinate-value/) · **[▶ Xem hoạt hình](../../medium/1738-find-kth-largest-xor-coordinate-value/animation.html)**

### Bài toán hỏi gì

Mỗi ô `(i, j)` của ma trận có một "giá trị tọa độ" bằng XOR của mọi phần tử trong hình chữ nhật từ góc trên trái `(0, 0)` đến ô đó. Tìm giá trị lớn thứ `k` trong tất cả các giá trị này (tính cả giá trị trùng nhau).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kthLargestValue(matrix: int[][], k: int) → int`

```text
matrix = [[5, 2], [1, 6]], k = 1
→ 7

matrix = [[5, 2], [1, 6]], k = 2
→ 5

matrix = [[5, 2], [1, 6]], k = 3
→ 4
```

### Giải thích ví dụ

Các giá trị tọa độ là: ô `(0, 0)` bằng 5, ô `(0, 1)` bằng `5 XOR 2 = 7`, ô `(1, 0)` bằng `5 XOR 1 = 4`, ô `(1, 1)` bằng `5 XOR 2 XOR 1 XOR 6 = 0`. Giá trị lớn nhất, ứng với `k = 1`, là 7.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ m, n ≤ 1000`
- `0 ≤ matrix[i][j] ≤ 10⁶`
- `1 ≤ k ≤ m * n`

### Cách nghĩ

- **Ngây thơ:** với mỗi ô, XOR lại toàn bộ hình chữ nhật của nó: O(m·n) mỗi ô, tổng O(m²n²). Với ma trận 1000 × 1000 là bất khả thi.
- **Câu hỏi đúng:** giá trị của ô `(i, j)` có liên quan gì đến các ô lân cận đã tính? Đây chính là **tổng tiền tố 2 chiều**, chỉ đổi phép cộng thành XOR.
- Với phép cộng ta dùng bao hàm loại trừ: `trên + trái - chéo + ô`. Với XOR, phép "trừ" chính là XOR (vì `x ^ x = 0`), nên công thức càng gọn: `trên ^ trái ^ chéo ^ ô`. Vùng chéo bị gộp hai lần trong `trên ^ trái` và tự triệt tiêu; XOR thêm một lần để đưa nó trở lại.
- Khi đã có đủ `m·n` giá trị, phần còn lại là bài kinh điển "phần tử lớn thứ k": sắp xếp, heap kích thước `k`, hoặc quickselect.

### Kiến thức cần có trước

- Tính chất XOR: giao hoán, kết hợp, `x ^ x = 0`, `x ^ 0 = x`.
- Tổng tiền tố 1 chiều và 2 chiều (bao hàm loại trừ).
- Tìm phần tử lớn thứ k: sắp xếp hoặc heap, như [215. Kth Largest Element in an Array](#p0215).

### Ý tưởng và sơ đồ

Mỗi ô chỉ phụ thuộc ba ô đã tính trước nó:

```mermaid
flowchart LR
    D["pre[i][j]<br/>(chéo trên trái)"] --> X["pre[i+1][j+1]"]
    U["pre[i][j+1]<br/>(trên)"] --> X
    L["pre[i+1][j]<br/>(trái)"] --> X
    M["matrix[i][j]<br/>(ô hiện tại)"] --> X
```

Thêm một hàng và một cột số 0 ở viền giúp ô đầu hàng, đầu cột không cần xử lý riêng. Với ma trận `[[5, 2], [1, 6]]`:

```mermaid
flowchart TD
    A["(0,0): 5"] --> B["(0,1): 5 ^ 2 = 7"]
    A --> C["(1,0): 5 ^ 1 = 4"]
    B --> E["(1,1): 7 ^ 4 ^ 5 ^ 6 = 0"]
    C --> E
    E --> S(["Sắp giảm dần: 7, 5, 4, 0<br/>k = 1 cho 7, k = 2 cho 5"])
```

### Các bước giải

1. Tạo bảng `pre` kích thước `(m + 1) × (n + 1)` toàn 0.
2. Duyệt từng ô theo hàng: `pre[i+1][j+1] = pre[i][j+1] ^ pre[i+1][j] ^ pre[i][j] ^ matrix[i][j]`, đưa giá trị vào danh sách.
3. Sắp xếp danh sách giảm dần, trả về phần tử ở vị trí `k - 1`.

### Độ phức tạp

- **Thời gian:** O(mn log(mn)) do sắp xếp; phần dựng bảng chỉ O(mn). Dùng min-heap kích thước `k` thì O(mn log k), quickselect trung bình O(mn).
- **Bộ nhớ:** O(mn) cho bảng và danh sách giá trị.

### Sau bài này bạn nên biết

- Mọi phép toán có **phần tử nghịch đảo** (cộng/trừ, XOR/XOR) đều dựng được "tiền tố" và truy vấn đoạn bằng bao hàm loại trừ. Phép `max`, `min` thì không.
- Thêm viền 0 là mẹo chuẩn để bỏ mọi trường hợp đặc biệt ở hàng/cột đầu.
- Bài "lớn thứ k" có ba lựa chọn với đánh đổi khác nhau: sắp xếp (đơn giản), heap (ít bộ nhớ khi `k` nhỏ), quickselect (nhanh trung bình).
- Đề tính cả giá trị trùng: không được khử trùng trước khi chọn.

### Bài nâng cao gợi ý

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố 2 chiều nguyên bản với phép cộng.
- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310): tiền tố XOR một chiều để trả lời truy vấn đoạn.
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): tìm phần tử thứ k trong ma trận, có thể dùng heap hoặc tìm kiếm nhị phân theo giá trị.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [973. K Closest Points to Origin](#p0973) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [1878. Get Biggest Three Rhombus Sums in a Grid](12-ma-tran-khoang-mo-phong.md#p1878) (Array, Heap (Priority Queue), Matrix, Prefix Sum, Sorting)
- [1985. Find the Kth Largest Integer in the Array](04-xu-ly-chuoi.md#p1985) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [2343. Query Kth Smallest Trimmed Number](04-xu-ly-chuoi.md#p2343) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)

---

## <a id="p1792"></a>1792. Maximum Average Pass Ratio

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-average-pass-ratio/) · [Lời giải 4 ngôn ngữ](../../medium/1792-maximum-average-pass-ratio/) · **[▶ Xem hoạt hình](../../medium/1792-maximum-average-pass-ratio/animation.html)**

### Bài toán hỏi gì

Mỗi lớp có một số học sinh đỗ trên tổng số học sinh. Có thêm một số học sinh giỏi (chắc chắn đỗ) cần xếp vào các lớp. Xếp thế nào để **trung bình cộng tỉ lệ đỗ** của các lớp lớn nhất, và trả về giá trị trung bình đó (số thực).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxAverageRatio(classes: int[][], extraStudents: int) → float`

```text
classes = [[1, 2], [3, 5], [2, 2]], extraStudents = 2
→ 0.7833333333333333

classes = [[2, 4], [3, 9], [4, 5], [2, 10]], extraStudents = 4
→ 0.5348484848484849

classes = [[1, 1]], extraStudents = 5
→ 1.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Xếp cả hai học sinh vào lớp đầu, tỉ lệ đỗ tăng từ `1/2` lên `3/4`. Trung bình là `(3/4 + 3/5 + 2/2) / 3 = 2.35 / 3`, khoảng 0.78333. Nếu chia mỗi lớp trong hai lớp đầu một em thì chỉ được `(2/3 + 4/6 + 1) / 3`, khoảng 0.77778.

### Giới hạn

- `1 ≤ classes.length ≤ 10⁵`
- `classes[i].length = 2`
- `1 ≤ pass_i ≤ total_i ≤ 10⁵`
- `1 ≤ extraStudents ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi học sinh, duyệt mọi lớp để xem thêm vào lớp nào lợi nhất: O(extra · n), tới 10^10 phép tính khi cả hai cỡ 10^5. Quá chậm, nhưng ý tưởng "mỗi lần chọn lớp lợi nhất" lại đúng hướng.
- **Đặt câu hỏi đúng:** thêm một học sinh đỗ vào lớp `p/t` thì tỉ lệ tăng bao nhiêu?
  `gain(p, t) = (p+1)/(t+1) - p/t = (t - p) / (t(t + 1))`.
- Quan sát hai điều:
  1. Các lớp **độc lập**: thêm học sinh vào lớp này không làm đổi tỉ lệ lớp khác. Vì trung bình chia cho số lớp cố định, tối đa trung bình cũng là tối đa tổng các tỉ lệ.
  2. Phần lợi của cùng một lớp **giảm dần** mỗi lần thêm (lợi ích biên giảm dần).
- Với các phần lợi độc lập và giảm dần, **tham lam** là tối ưu: mỗi học sinh đi vào lớp có phần lợi kế tiếp lớn nhất ngay lúc đó. Nếu một phương án tối ưu đặt học sinh vào lớp có phần lợi nhỏ hơn, đổi sang lớp có phần lợi lớn hơn không làm kết quả kém đi.
- "Lấy phần tử lớn nhất, sửa nó, rồi lấy lớn nhất tiếp" là đúng công việc của **hàng đợi ưu tiên** (max-heap), mỗi lần O(log n).
- Bẫy hay gặp: luôn ưu tiên lớp có **tỉ lệ đỗ thấp nhất**. Lớp `1/100000` có tỉ lệ thấp hơn hẳn lớp `1/2`, nhưng thêm một người vào đó chỉ tăng khoảng 0.00001, còn vào lớp `1/2` thì tăng 1/6. Cái cần so là **phần lợi**, không phải tỉ lệ hiện tại.

### Kiến thức cần có trước

- Hàng đợi ưu tiên / heap: `heapq` của Python (min-heap, đẩy giá trị âm để có max-heap), `PriorityQueue` của C#, tự viết heap nhị phân trong JS/TS.
- Biến đổi phân số đơn giản để rút gọn công thức phần lợi.
- Lập luận tham lam bằng hoán đổi (exchange argument).

### Ý tưởng và sơ đồ

Ví dụ lớp `[[1,2],[3,5],[2,2]]`, có 2 học sinh thêm:

```mermaid
flowchart TD
    S["Phần lợi ban đầu:<br/>1/2 → 0.1667, 3/5 → 0.0667, 2/2 → 0"] --> A["HS 1 vào lớp 1/2 → 2/3<br/>phần lợi mới 0.0833"]
    A --> B["HS 2: lớn nhất vẫn là lớp 2/3<br/>→ 3/4"]
    B --> R(["Trung bình (3/4 + 3/5 + 2/2) / 3 = 0.78333"])
```

Vòng lặp chính quanh heap:

```mermaid
flowchart LR
    H["Max-heap theo gain(p, t)"] --> P["Lấy lớp có gain lớn nhất"]
    P --> U["p += 1, t += 1<br/>tính gain mới"]
    U --> Q{"Còn học sinh?"}
    Q -- "Còn" --> H
    Q -- "Hết" --> R(["Cộng p/t của mọi lớp<br/>chia cho số lớp"])
```

### Các bước giải

1. Đưa mọi lớp vào max-heap, khóa là `gain(p, t) = (t - p) / (t(t + 1))`.
2. Lặp `extraStudents` lần: lấy lớp đầu heap, tăng `p` và `t` lên 1, đưa lại vào heap với phần lợi mới.
3. Tính tổng `p / t` của tất cả các lớp rồi chia cho số lớp.

### Độ phức tạp

- **Thời gian:** O((n + extra) · log n): dựng heap O(n), mỗi học sinh một lần lấy ra và đưa vào.
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Mẫu **"tham lam theo lợi ích biên"**: phân bổ từng đơn vị tài nguyên vào nơi lợi nhất lúc đó, đúng khi lợi ích độc lập và giảm dần.
- Hãy tham lam theo **đại lượng thay đổi** (phần lợi), không theo trạng thái hiện tại (tỉ lệ).
- Python chỉ có min-heap: đẩy `-gain` để mô phỏng max-heap. Trong JS/TS có thể sửa phần tử ở đỉnh rồi chỉ cần `siftDown`, khỏi lấy ra rồi đưa vào.
- Kết quả là số thực: so sánh với sai số cho phép (ở đây 1e-5), đừng so bằng tuyệt đối.

### Bài nâng cao gợi ý

- [502. IPO](11-tham-lam.md#p0502): chọn dự án lợi nhất bằng heap, với điều kiện vốn thay đổi theo thời gian.
- [871. Minimum Number of Refueling Stops](11-tham-lam.md#p0871): tham lam bằng max-heap, quyết định "trễ" khi cần.
- [1642. Furthest Building You Can Reach](11-tham-lam.md#p1642): phân bổ tài nguyên có hạn (thang, gạch) bằng heap.
- [2208. Minimum Operations to Halve Array Sum](#p2208): cùng mẫu lấy phần tử lớn nhất, giảm nó, rồi đưa lại vào heap.

### Bài liên quan (cùng tag)

- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Greedy, Heap (Priority Queue))
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p1801"></a>1801. Number of Orders in the Backlog

**Độ khó:** Trung bình · **Tag:** Array, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-orders-in-the-backlog/) · [Lời giải 4 ngôn ngữ](../../medium/1801-number-of-orders-in-the-backlog/) · **[▶ Xem hoạt hình](../../medium/1801-number-of-orders-in-the-backlog/animation.html)**

### Bài toán hỏi gì

Các lô lệnh mua và lệnh bán lần lượt đổ vào một sàn giao dịch, mỗi lô có giá và số lượng. Lô mới khớp với những lệnh tốt nhất đang chờ ở phía đối diện chừng nào giá còn cho phép; phần còn thừa nằm lại trong sổ chờ (backlog). Sau khi xử lý hết, cho biết tổng số lệnh lẻ còn chờ, lấy dư cho 1e9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getNumberOfBacklogOrders(orders: int[][]) → int`

```text
orders = [[10, 5, 0], [15, 2, 1], [25, 1, 1], [30, 4, 0]]
→ 6

orders = [[7, 1000000000, 1], [15, 3, 0], [5, 999999995, 0], [5, 1, 1]]
→ 999999984

orders = [[1, 1, 0]]
→ 1
```

### Giải thích ví dụ

Lô mua 5 lệnh giá 10 phải chờ, vì hai lô bán sau đó đòi giá 15 và 25. Lô mua 4 lệnh giá 30 khớp với 2 lệnh bán giá 15 và 1 lệnh bán giá 25, còn thừa 1. Sổ chờ còn `5 + 1 = 6` lệnh.

### Giới hạn

- `1 ≤ orders.length ≤ 10⁵`
- `orders[i].length = 3`
- `1 ≤ price_i, amount_i ≤ 10⁹`
- `orderType_i` là `0` hoặc `1`

### Cách nghĩ

- **Mô phỏng ngây thơ:** lưu mọi lệnh chờ trong một danh sách, mỗi lô mới thì duyệt cả danh sách tìm lệnh giá tốt nhất. Với 1e5 lô, mỗi lần tìm O(n) thì tổng O(n²), quá chậm. Tệ hơn nữa nếu ta tách mỗi lô thành từng lệnh lẻ: số lượng lên tới 1e9, không thể đẩy từng lệnh một.
- **Câu hỏi then chốt:** khi một lô mua tới, nó cần biết gì? Chỉ cần biết **lệnh bán rẻ nhất** đang chờ. Nếu lệnh rẻ nhất đắt hơn giá mua thì mọi lệnh bán khác cũng đắt hơn, dừng ngay. Tương tự, lô bán chỉ cần **lệnh mua trả giá cao nhất**. Mỗi phía chỉ cần truy cập nhanh phần tử "tốt nhất" và thêm, bớt phần tử: đó chính là **đống (heap)**.
  - phía mua: đống **max** theo giá;
  - phía bán: đống **min** theo giá.
- **Gộp lệnh theo lô:** mỗi phần tử trong đống là một cặp `[giá, số lượng còn lại]` chứ không phải từng lệnh lẻ. Khi khớp, ta trừ `min(số cần, số đang có ở đỉnh)` ở cả hai bên; đỉnh hết hàng thì bỏ ra. Giá ở đỉnh không đổi nên được phép sửa số lượng ngay tại chỗ mà không phá cấu trúc đống.
- **Vì sao vòng khớp không làm chậm?** Mỗi lượt lặp hoặc làm lô mới hết hàng (thoát vòng), hoặc bỏ hẳn một phần tử khỏi đống. Mỗi lô được đẩy vào đống tối đa một lần nên cũng bị lấy ra tối đa một lần. Tổng số lượt lặp vì thế là O(n), mỗi lượt O(log n).
- Cuối cùng cộng số lượng còn lại ở cả hai đống. Tổng có thể tới 1e14, phải dùng số nguyên 64 bit (JS/TS vẫn an toàn vì nhỏ hơn 2^53).

### Kiến thức cần có trước

- Đống nhị phân và hàng đợi ưu tiên: `heapq` trong Python (đống min, lưu giá âm để làm đống max), `PriorityQueue<TElement, TPriority>` trong C#; JS/TS phải tự viết một đống nhỏ.
- Phân tích khấu hao (amortized): đếm tổng số lần mỗi phần tử vào và ra khỏi đống thay vì nhân số vòng lặp lồng nhau.
- Phép lấy dư với số lớn, tràn số 32 bit.

### Ý tưởng và sơ đồ

Hai đống quay "đỉnh" về phía nhau như hai bên của một sổ lệnh:

```mermaid
flowchart LR
    B["buys (đống max)<br/>giá cao nhất ở đỉnh"] -- "lô bán mới: khớp khi<br/>đỉnh buys ≥ giá bán" --> X(["khớp lệnh"])
    S["sells (đống min)<br/>giá thấp nhất ở đỉnh"] -- "lô mua mới: khớp khi<br/>đỉnh sells ≤ giá mua" --> X
```

Lần theo ví dụ `[[10,5,mua],[15,2,bán],[25,1,bán],[30,4,mua]]`:

```mermaid
flowchart TD
    A["mua 10 × 5: sells rỗng<br/>buys = {10:5}"] --> B["bán 15 × 2: đỉnh buys 10 < 15<br/>sells = {15:2}"]
    B --> C["bán 25 × 1: đỉnh buys 10 < 25<br/>sells = {15:2, 25:1}"]
    C --> D["mua 30 × 4: khớp 2 ở giá 15, 1 ở giá 25<br/>còn 1, buys = {30:1, 10:5}"]
    D --> E(["còn chờ: 1 + 5 = 6"])
```

Vòng khớp cho một lô mua (lô bán đối xứng):

```mermaid
flowchart TD
    S0["lô mua (giá p, số a)"] --> Q{"a > 0 và sells có đỉnh<br/>với giá ≤ p?"}
    Q -- "Có" --> T["lấy t = min(a, số ở đỉnh)<br/>a -= t, đỉnh -= t<br/>đỉnh bằng 0 thì bỏ ra"]
    T --> Q
    Q -- "Không" --> R{"a > 0?"}
    R -- "Có" --> P(["đẩy [p, a] vào buys"])
    R -- "Không" --> Z(["xong"])
```

### Các bước giải

1. Tạo `buys` (đống max theo giá) và `sells` (đống min theo giá), mỗi phần tử là `[giá, số lượng]`.
2. Với lô mua `(p, a)`: trong khi `a > 0` và đỉnh `sells` có giá `≤ p`, khớp `t = min(a, số ở đỉnh)`, trừ cả hai bên, bỏ đỉnh nếu về 0. Còn dư thì đẩy `[p, a]` vào `buys`.
3. Với lô bán `(p, a)`: làm đối xứng với đỉnh `buys` có giá `≥ p`; còn dư thì đẩy vào `sells`.
4. Cộng số lượng của mọi phần tử trong hai đống bằng số 64 bit, trả về tổng dư cho 1e9 + 7.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi lô vào và ra khỏi đống nhiều nhất một lần, mỗi thao tác đống O(log n).
- **Bộ nhớ:** O(n) cho hai đống.

### Sau bài này bạn nên biết

- **Sổ lệnh = hai đống quay đỉnh vào nhau**, giống mẫu hai đống của bài trung vị: mỗi phía chỉ cần phần tử tốt nhất của nó.
- **Gộp số lượng vào một phần tử** thay vì nhân bản: khi số lượng khổng lồ (1e9), đây là khác biệt giữa chạy được và không chạy được.
- Được phép sửa dữ liệu của phần tử ở đỉnh đống **miễn là khóa ưu tiên không đổi**; nếu khóa đổi thì phải lấy ra rồi đẩy lại.
- Khi có vòng `while` lồng trong `for`, hãy đếm khấu hao theo số lần phần tử rời khỏi cấu trúc, đừng vội kết luận O(n²).
- Lấy dư **ở cuối** là đủ vì tổng thật nằm gọn trong 64 bit; nhớ ép kiểu đúng ở C#.

### Bài nâng cao gợi ý

- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): cùng ý tưởng hai đống đối diện nhau, nhưng phải cân bằng kích thước.
- [1882. Process Tasks Using Servers](#p1882): mô phỏng với hai đống (máy rảnh, máy bận) và thời gian, khó hơn ở chỗ quản lý sự kiện.
- [1834. Single-Threaded CPU](#p1834): mô phỏng lập lịch, đống chọn việc ngắn nhất trong số việc đã tới.
- [502. IPO](11-tham-lam.md#p0502): hai đống phối hợp, một đống mở khóa dần phần tử cho đống kia.

### Bài liên quan (cùng tag)

- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation)
- [1606. Find Servers That Handled Most Number of Requests](#p1606) (Array, Heap (Priority Queue), Simulation)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Heap (Priority Queue), Simulation)
- [2402. Meeting Rooms III](#p2402) (Array, Heap (Priority Queue), Simulation)
- [2462. Total Cost to Hire K Workers](#p2462) (Array, Heap (Priority Queue), Simulation)
- [2500. Delete Greatest Value in Each Row](#p2500) (Array, Heap (Priority Queue), Simulation)

---

## <a id="p1834"></a>1834. Single-Threaded CPU

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/single-threaded-cpu/) · [Lời giải 4 ngôn ngữ](../../medium/1834-single-threaded-cpu/) · **[▶ Xem hoạt hình](../../medium/1834-single-threaded-cpu/animation.html)**

### Bài toán hỏi gì

Có n công việc, mỗi việc có thời điểm xuất hiện và thời gian xử lý. Một CPU đơn luồng, mỗi khi rảnh, chọn trong các việc đã xuất hiện việc có thời gian xử lý ngắn nhất (hòa thì chọn chỉ số nhỏ hơn) và chạy trọn vẹn; nếu chưa có việc nào thì ngồi chờ. Trả về thứ tự chỉ số các việc được chạy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getOrder(tasks: int[][]) → int[]`

```text
tasks = [[1, 2], [2, 4], [3, 2], [4, 1]]
→ [0, 2, 3, 1]

tasks = [[7, 10], [7, 12], [7, 5], [7, 4], [7, 2]]
→ [4, 3, 2, 0, 1]

tasks = [[5, 3]]
→ [0]
```

### Giải thích ví dụ

Lúc 1 chỉ có việc 0, CPU chạy nó đến lúc 3. Khi đó việc 1 (dài 4) và việc 2 (dài 2) đang chờ, việc 2 ngắn hơn nên chạy đến lúc 5. Tiếp theo việc 3 (dài 1) được chọn trước việc 1 (dài 4), vì vậy thứ tự là `[0, 2, 3, 1]`.

### Giới hạn

- `1 ≤ tasks.length ≤ 10⁵`
- `tasks[i] = [enqueueTime_i, processingTime_i]`
- `1 ≤ enqueueTime_i, processingTime_i ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mỗi lần CPU rảnh, quét toàn bộ danh sách tìm việc đã xuất hiện, chưa chạy, ngắn nhất. O(n) mỗi lần, O(n²) tổng: quá chậm với 10^5 việc.
- **Tách hai câu hỏi:**
  1. *Việc nào đã xuất hiện tính tới thời điểm hiện tại?* Thời gian chỉ tăng, nên sắp xếp việc theo thời điểm xuất hiện rồi dùng một con trỏ "nhả" dần các việc vào hàng chờ.
  2. *Trong hàng chờ, việc nào được chọn?* Luôn là phần tử nhỏ nhất theo khóa `(thời gian xử lý, chỉ số)`: đúng việc của **min-heap**.
- **Mô phỏng theo sự kiện, không theo từng giây:** đồng hồ chỉ nhảy tới thời điểm có chuyện xảy ra: lúc một việc kết thúc, hoặc khi hàng chờ rỗng thì nhảy thẳng tới thời điểm xuất hiện của việc kế tiếp.
- Khóa của heap mã hóa luôn luật hòa (chỉ số nhỏ hơn), nên không cần xử lý riêng trường hợp bằng nhau.

### Kiến thức cần có trước

- Heap / hàng đợi ưu tiên (`heapq` trong Python, `PriorityQueue` trong C#; JS/TS phải tự viết heap nhị phân).
- Sắp xếp chỉ số theo một khóa.
- Tư duy mô phỏng sự kiện rời rạc.

### Ý tưởng và sơ đồ

Vòng lặp mô phỏng:

```mermaid
flowchart TD
    A{"Heap rỗng và việc kế tiếp<br/>xuất hiện sau time?"} -- "Có" --> J["time = thời điểm xuất hiện<br/>của việc kế tiếp"]
    A -- "Không" --> P
    J --> P["Đẩy mọi việc có enqueue <= time<br/>vào heap theo (xử lý, chỉ số)"]
    P --> Q["Lấy việc nhỏ nhất khỏi heap<br/>ghi chỉ số, time += xử lý"]
    Q --> D{"Đã chạy đủ n việc?"}
    D -- "Chưa" --> A
    D -- "Rồi" --> R(["Trả về thứ tự"])
```

Ví dụ `tasks = [[1,2],[2,4],[3,2],[4,1]]` (dạng `[xuất hiện, xử lý]`):

```mermaid
flowchart LR
    T0["time 0: heap rỗng<br/>nhảy tới 1"] --> T1["time 1: heap {0}<br/>chạy 0, time = 3"]
    T1 --> T3["time 3: heap {1:4, 2:2}<br/>chạy 2, time = 5"]
    T3 --> T5["time 5: heap {1:4, 3:1}<br/>chạy 3, time = 6"]
    T5 --> T6["time 6: heap {1:4}<br/>chạy 1, time = 10"]
    T6 --> R(["[0, 2, 3, 1]"])
```

### Các bước giải

1. Tạo mảng chỉ số, sắp xếp theo thời điểm xuất hiện; `time = 0`, con trỏ `j = 0`.
2. Lặp cho tới khi chạy đủ n việc:
   - Nếu heap rỗng và việc tại `j` xuất hiện sau `time`, đặt `time` bằng thời điểm đó.
   - Đẩy mọi việc có thời điểm xuất hiện `<= time` vào heap với khóa `(xử lý, chỉ số)`.
   - Lấy việc nhỏ nhất ra, ghi chỉ số, cộng thời gian xử lý vào `time`.
3. Trả về danh sách chỉ số.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp một lần, mỗi việc vào và ra heap một lần.
- **Bộ nhớ:** O(n) cho mảng chỉ số và heap.

### Sau bài này bạn nên biết

- **Mẫu "sắp xếp theo thời điểm đến + heap theo độ ưu tiên"** là khung chuẩn cho các bài lập lịch, phục vụ khách, phân việc cho máy chủ.
- **Nhảy đồng hồ** khi rảnh thay vì tăng từng đơn vị; nếu không sẽ lặp tới 10^9 lần.
- Nhét luật hòa vào khóa so sánh (tuple) thay vì viết điều kiện riêng.
- **Tràn số:** tổng thời gian có thể tới cỡ 10^14, vượt `int` 32 bit; C# phải dùng `long`.

### Bài nâng cao gợi ý

- [1882. Process Tasks Using Servers](#p1882): hai heap (máy rảnh, máy bận) với cùng kỹ thuật nhảy đồng hồ.
- [621. Task Scheduler](11-tham-lam.md#p0621): lập lịch có thời gian nghỉ giữa các việc cùng loại, giải bằng heap hoặc công thức đếm.
- [502. IPO](11-tham-lam.md#p0502): cùng mẫu "nhả dần phần tử đủ điều kiện vào heap" sau khi sắp xếp.
- [630. Course Schedule III](11-tham-lam.md#p0630): sắp xếp theo hạn chót, heap để bỏ việc tốn thời gian nhất, tham lam khó hơn.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Array, Heap (Priority Queue), Sorting)
- [218. The Skyline Problem](#p0218) (Array, Heap (Priority Queue), Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Heap (Priority Queue), Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Sorting)
- [502. IPO](11-tham-lam.md#p0502) (Array, Heap (Priority Queue), Sorting)

---

## <a id="p1847"></a>1847. Closest Room

**Độ khó:** Khó · **Tag:** Array, Binary Search, Sorting, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/closest-room/) · [Lời giải 4 ngôn ngữ](../../hard/1847-closest-room/) · **[▶ Xem hoạt hình](../../hard/1847-closest-room/animation.html)**

### Bài toán hỏi gì

Mỗi phòng có một mã số riêng và một diện tích. Mỗi truy vấn cho một mã phòng mong muốn và một diện tích tối thiểu; cần trả về mã của phòng **đủ rộng** có mã **gần nhất** với mã mong muốn (hòa thì lấy mã nhỏ hơn), hoặc -1 nếu không phòng nào đủ rộng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `closestRoom(rooms: int[][], queries: int[][]) → int[]`

```text
rooms = [[2, 2], [1, 2], [3, 2]], queries = [[3, 1], [3, 3], [5, 2]]
→ [3, -1, 3]

rooms = [[1, 4], [2, 3], [3, 5], [4, 1], [5, 2]]
queries = [[2, 3], [2, 4], [2, 5]]
→ [2, 1, 3]

rooms = [[7, 10]], queries = [[1, 1], [100, 10], [7, 11]]
→ [7, 7, -1]
```

### Giải thích ví dụ

Mọi phòng đều có diện tích 2. Truy vấn `[3, 1]` có ngay phòng 3 đủ rộng; `[3, 3]` cần diện tích 3 nên không phòng nào đạt, trả về -1; `[5, 2]` thì cả ba phòng đều đủ rộng và phòng 3 có mã gần 5 nhất (cách 2).

### Giới hạn

- `n = rooms.length`
- `1 ≤ n ≤ 10⁵`
- `k = queries.length`
- `1 ≤ k ≤ 10⁴`
- `1 ≤ roomId_i, preferred_j ≤ 10⁷`
- `1 ≤ size_i, minSize_j ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, quét mọi phòng: O(n·k), tới 10⁵ × 10⁴ = 10⁹ phép tính. Quá chậm.
- Mỗi truy vấn có **hai điều kiện** cùng lúc: diện tích (lọc) và mã (tìm gần nhất). Xử lý cả hai trong một cấu trúc là khó. Mẹo là **loại bỏ một chiều bằng cách sắp xếp**.
- **Câu hỏi then chốt:** nếu trả lời truy vấn theo diện tích tối thiểu **giảm dần**, tập phòng đủ rộng thay đổi thế nào? Nó chỉ **lớn lên**, không bao giờ mất phòng. Đây là kỹ thuật **truy vấn ngoại tuyến (offline)**: ta được phép trả lời theo thứ tự mình chọn, rồi ghi đáp án về đúng chỗ.
- Còn lại một bài con: duy trì một tập mã phòng chỉ thêm vào, và hỏi "phần tử gần `preferred` nhất". Câu trả lời luôn là **phần tử lớn nhất ≤ preferred** hoặc **phần tử nhỏ nhất > preferred**. Đó là việc của một **tập có thứ tự** (cây cân bằng, `SortedSet`...).
- Để cả bốn ngôn ngữ dùng chung một thuật toán (JS/TS không có tập có thứ tự sẵn), ta dùng **cây Fenwick** trên danh sách mã đã sắp xếp: đánh dấu 1 ở hạng của mỗi phòng được mở. Số phòng mở có mã ≤ `preferred` là một tổng tiền tố `c`; phòng thứ `c` và thứ `c + 1` (tìm bằng "nhảy nhị phân" trên cây Fenwick) chính là hai ứng viên dưới và trên.

### Kiến thức cần có trước

- Sắp xếp kèm chỉ số gốc (để trả lời ngoại tuyến).
- Tìm kiếm nhị phân cận trên (`bisect_right`).
- Cây Fenwick (Binary Indexed Tree): cập nhật điểm, tổng tiền tố, tìm phần tử thứ k.
- Hoặc tập có thứ tự (`SortedSet` trong C#, `SortedList` trong Python).

### Ý tưởng và sơ đồ

Luồng xử lý tổng thể:

```mermaid
flowchart TD
    A["Sắp phòng theo diện tích giảm dần"] --> C["Lấy truy vấn tiếp theo<br/>theo minSize giảm dần"]
    B["Sắp truy vấn theo minSize giảm dần"] --> C
    C --> D["Mở mọi phòng có diện tích ≥ minSize<br/>(thêm mã vào Fenwick)"]
    D --> E["c = số phòng mở có mã ≤ preferred"]
    E --> F{"Có phòng mở?"}
    F -- "Không" --> N(["-1"])
    F -- "Có" --> G["Ứng viên dưới: phòng thứ c<br/>Ứng viên trên: phòng thứ c + 1"]
    G --> H(["Chọn mã gần hơn, hòa lấy mã dưới"])
```

Ví dụ phòng `(1,4) (2,3) (3,5) (4,1) (5,2)`, truy vấn `(2,3) (2,4) (2,5)`:

```mermaid
flowchart LR
    Q1["minSize 5: mở phòng 3<br/>gần 2 nhất: 3"] --> Q2["minSize 4: mở thêm phòng 1<br/>1 và 3 cách đều 2: lấy 1"]
    Q2 --> Q3["minSize 3: mở thêm phòng 2<br/>trùng mã: 2"]
    Q3 --> R(["Đáp án theo thứ tự gốc: 2, 1, 3"])
```

### Các bước giải

1. Sắp xếp mọi mã phòng, ánh xạ mỗi mã sang hạng (1-based). Tạo cây Fenwick rỗng.
2. Sắp phòng theo diện tích giảm dần; sắp chỉ số truy vấn theo diện tích tối thiểu giảm dần.
3. Với mỗi truy vấn: mở mọi phòng có diện tích ≥ diện tích tối thiểu (cộng 1 tại hạng của nó).
4. Nếu chưa có phòng nào mở, đáp án -1.
5. Tìm `c` = tổng tiền tố đến vị trí `bisect_right(ids, preferred)`.
6. Nếu `c > 0`, ứng viên dưới là phòng mở thứ `c`; nếu `c` nhỏ hơn số phòng đã mở, ứng viên trên là phòng thứ `c + 1`. Chọn phòng gần hơn, hòa thì lấy ứng viên dưới.

### Độ phức tạp

- **Thời gian:** O((n + k) log n + k log k): sắp xếp, mỗi lần thêm và mỗi lần hỏi đều O(log n).
- **Bộ nhớ:** O(n + k).

### Sau bài này bạn nên biết

- **Truy vấn ngoại tuyến:** khi truy vấn có điều kiện ngưỡng, sắp xếp truy vấn theo ngưỡng để tập dữ liệu chỉ thêm (hoặc chỉ bớt) một chiều.
- "Gần nhất trong một tập" luôn quy về **tiền nhiệm và kế nhiệm**: hai ứng viên là đủ.
- Cây Fenwick trên **hạng** (sau khi nén tọa độ) có thể thay cho tập có thứ tự khi ngôn ngữ không có sẵn.
- Cẩn thận quy tắc hòa: ứng viên dưới thắng khi khoảng cách bằng nhau.

### Bài nâng cao gợi ý

- [1851. Minimum Interval to Include Each Query](#p1851): truy vấn ngoại tuyến sắp theo giá trị, kết hợp với heap.
- [1707. Maximum XOR With an Element From Array](16-cay-tien-to-trie.md#p1707): sắp truy vấn theo ngưỡng, thêm dần phần tử vào trie.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): cây Fenwick trên tọa độ đã nén.
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): tìm phần tử gần nhất trong một tập có thứ tự trượt.

### Bài liên quan (cùng tag)

- [1818. Minimum Absolute Sum Difference](08-tim-kiem-nhi-phan.md#p1818) (Array, Binary Search, Ordered Set, Sorting)
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Binary Search, Ordered Set, Sorting)
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251) (Array, Binary Search, Ordered Set, Sorting)
- [2659. Make Array Empty](18-mang-cong-don-va-cay-fenwick.md#p2659) (Array, Binary Search, Ordered Set, Sorting)
- [2713. Maximum Strictly Increasing Cells in a Matrix](14-do-thi-bfs-dfs.md#p2713) (Array, Binary Search, Ordered Set, Sorting)
- [218. The Skyline Problem](#p0218) (Array, Ordered Set, Sorting)

---

## <a id="p1851"></a>1851. Minimum Interval to Include Each Query

**Độ khó:** Khó · **Tag:** Array, Binary Search, Sweep Line, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-interval-to-include-each-query/) · [Lời giải 4 ngôn ngữ](../../hard/1851-minimum-interval-to-include-each-query/) · **[▶ Xem hoạt hình](../../hard/1851-minimum-interval-to-include-each-query/animation.html)**

### Bài toán hỏi gì

Cho một danh sách đoạn đóng `[left, right]` (độ dài tính là `right - left + 1`) và các điểm truy vấn. Với mỗi điểm, tìm độ dài của **đoạn ngắn nhất chứa điểm đó**, hoặc -1 nếu không đoạn nào chứa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minInterval(intervals: int[][], queries: int[]) → int[]`

```text
intervals = [[1, 4], [2, 4], [3, 6], [4, 4]], queries = [2, 3, 4, 5]
→ [3, 3, 1, 4]

intervals = [[2, 3], [2, 5], [1, 8], [20, 25]]
queries = [2, 19, 5, 22]
→ [2, -1, 4, 6]

intervals = [[5, 5]], queries = [4, 5, 6]
→ [-1, 1, -1]
```

### Giải thích ví dụ

Điểm 2 nằm trong `[1, 4]` (dài 4) và `[2, 4]` (dài 3), lấy 3; điểm 3 cũng có `[2, 4]` là ngắn nhất. Điểm 4 được đoạn `[4, 4]` dài 1 chứa, còn điểm 5 chỉ nằm trong `[3, 6]` dài 4. Kết quả là `[3, 3, 1, 4]`.

### Giới hạn

- `1 ≤ intervals.length ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `intervals[i].length = 2`
- `1 ≤ left_i ≤ right_i ≤ 10⁷`
- `1 ≤ queries[j] ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, quét mọi đoạn: O(n·k), tới 10¹⁰ phép tính. Không chạy được.
- **Đổi góc nhìn sang quét (sweep line):** nếu xử lý các điểm truy vấn theo thứ tự **tăng dần**, mỗi đoạn có "vòng đời" rõ ràng: nó trở thành ứng viên khi điểm quét vượt qua `left`, và **vĩnh viễn** hết là ứng viên khi điểm quét vượt qua `right`.
- Như vậy tập ứng viên chỉ thay đổi theo hai sự kiện: **thêm** (theo `left` tăng dần) và **loại** (theo `right`). Ta cần lấy ứng viên **nhỏ nhất theo độ dài** ở mỗi truy vấn: đó là việc của **min-heap**.
- **Mẹo xóa lười (lazy deletion):** heap không xóa được phần tử ở giữa. Nhưng ta không cần xóa ngay: chỉ khi một đoạn đã hết hạn **nằm ở đỉnh heap** thì nó mới gây sai, lúc đó mới bỏ nó đi. Đoạn hết hạn nằm sâu bên dưới vô hại, sẽ bị bỏ khi nổi lên.
- Vì sao bỏ đi là an toàn? Truy vấn sau còn lớn hơn, nên đoạn đã kết thúc trước điểm hiện tại cũng không chứa được các điểm sau.

### Kiến thức cần có trước

- Sắp xếp kèm chỉ số gốc, trả lời truy vấn ngoại tuyến.
- Hàng đợi ưu tiên (min-heap): thêm, xem đỉnh, lấy đỉnh trong O(log n).
- Ý tưởng quét đường thẳng trên các đoạn, ví dụ [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).

### Ý tưởng và sơ đồ

Luồng xử lý một truy vấn `x`:

```mermaid
flowchart TD
    Q["Truy vấn x (theo thứ tự tăng)"] --> A["Đẩy mọi đoạn có left ≤ x<br/>vào heap dạng (độ dài, right)"]
    A --> B{"Đỉnh heap có right < x?"}
    B -- "Có" --> P["Bỏ đỉnh"] --> B
    B -- "Không" --> C{"Heap rỗng?"}
    C -- "Có" --> N(["Đáp án -1"])
    C -- "Không" --> Y(["Đáp án = độ dài ở đỉnh"])
```

Ví dụ đoạn `[1,4] [2,4] [3,6] [4,4]`, truy vấn `2, 3, 4, 5`:

```mermaid
flowchart LR
    X2["x = 2: thêm [1,4] dài 4, [2,4] dài 3<br/>đỉnh 3"] --> X3["x = 3: thêm [3,6] dài 4<br/>đỉnh 3"]
    X3 --> X4["x = 4: thêm [4,4] dài 1<br/>đỉnh 1"]
    X4 --> X5["x = 5: bỏ các đoạn hết hạn<br/>khi chúng lên đỉnh, đỉnh [3,6] dài 4"]
    X5 --> R(["3, 3, 1, 4"])
```

### Các bước giải

1. Sắp các đoạn theo `left`; sắp chỉ số truy vấn theo giá trị.
2. Với mỗi truy vấn `x` theo thứ tự tăng:
   - Đẩy mọi đoạn có `left ≤ x` vào heap với khóa là độ dài, kèm `right`.
   - Lấy bỏ đỉnh heap chừng nào `right < x`.
   - Nếu heap còn phần tử, đáp án là độ dài ở đỉnh; ngược lại -1.
3. Ghi đáp án vào đúng chỉ số gốc của truy vấn.

### Độ phức tạp

- **Thời gian:** O(n log n + k log k): mỗi đoạn vào và ra heap tối đa một lần, cộng chi phí sắp xếp.
- **Bộ nhớ:** O(n + k) cho heap và mảng thứ tự.

### Sau bài này bạn nên biết

- **Quét + heap** là bộ đôi kinh điển cho câu hỏi "trong các đối tượng đang hoạt động tại điểm x, cái nào tốt nhất".
- **Xóa lười** giúp heap xử lý được phần tử hết hạn mà không cần thao tác xóa tùy ý.
- Truy vấn ngoại tuyến: sắp truy vấn để tập ứng viên thay đổi đơn điệu, rồi ghi đáp án về vị trí gốc. Nhớ xử lý truy vấn trùng giá trị.
- Độ dài đoạn đóng là `right - left + 1`, đừng quên `+ 1`.

### Bài nâng cao gợi ý

- [1847. Closest Room](#p1847): cũng sắp truy vấn ngoại tuyến, nhưng dùng tập có thứ tự thay cho heap.
- [1834. Single-Threaded CPU](#p1834): sắp theo thời điểm bắt đầu, chọn việc ngắn nhất bằng heap.
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251): đếm số đoạn chứa mỗi điểm, quét hoặc tìm nhị phân.
- [218. The Skyline Problem](#p0218): quét đường thẳng với heap và xóa lười ở mức khó hơn.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](#p0218) (Array, Heap (Priority Queue), Sorting, Sweep Line)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [786. K-th Smallest Prime Fraction](02-hai-con-tro.md#p0786) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [1268. Search Suggestions System](16-cay-tien-to-trie.md#p1268) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [1337. The K Weakest Rows in a Matrix](#p1337) (Array, Binary Search, Heap (Priority Queue), Sorting)

---

## <a id="p1882"></a>1882. Process Tasks Using Servers

**Độ khó:** Trung bình · **Tag:** Array, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/process-tasks-using-servers/) · [Lời giải 4 ngôn ngữ](../../medium/1882-process-tasks-using-servers/) · **[▶ Xem hoạt hình](../../medium/1882-process-tasks-using-servers/animation.html)**

### Bài toán hỏi gì

Có một dãy máy chủ, mỗi máy có trọng số, và một dãy công việc: công việc `j` xuất hiện ở giây `j` và chạy trong một số giây cho trước. Công việc đang chờ được xử lý theo thứ tự đến, mỗi công việc giao cho máy rảnh có trọng số nhỏ nhất (hoà thì chỉ số nhỏ nhất). Trả về máy nhận từng công việc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `assignTasks(servers: int[], tasks: int[]) → int[]`

```text
servers = [3, 3, 2], tasks = [1, 2, 3, 2, 1, 2]
→ [2, 2, 0, 2, 1, 2]

servers = [5, 1, 4, 3, 2], tasks = [2, 1, 2, 4, 5, 2, 1]
→ [1, 4, 1, 4, 1, 3, 2]

servers = [7], tasks = [3, 1, 2]
→ [0, 0, 0]
```

### Giải thích ví dụ

Máy 2 nhẹ nhất nên nhận việc 0 (giây 0) và việc 1 (giây 1, chạy đến giây 3). Ở giây 2 máy 2 còn bận, việc 2 vào máy 0 vì máy 0 và 1 cùng trọng số 3 nhưng chỉ số 0 nhỏ hơn. Giây 3 máy 2 rảnh, nhận việc 3 đến giây 5; giây 4 chỉ còn máy 1 rảnh nên nhận việc 4; giây 5 máy 2 lại nhận việc 5.

### Giới hạn

- `servers.length = n`
- `tasks.length = m`
- `1 ≤ n, m ≤ 2·10⁵`
- `1 ≤ servers[i], tasks[j] ≤ 2·10⁵`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng giây, mỗi lần cần máy thì quét toàn bộ danh sách máy để tìm máy rảnh tốt nhất: O(m · n) cho phép chọn, chưa kể thời gian có thể kéo tới hàng tỉ giây nếu đếm từng giây. Quá chậm.
- **Câu hỏi 1:** ta lặp đi lặp lại thao tác nào? "Lấy máy rảnh nhỏ nhất theo (trọng số, chỉ số)" và "máy nào được rảnh sớm nhất". Cả hai đều là "lấy phần tử nhỏ nhất" trong một tập thay đổi liên tục, dấu hiệu kinh điển của **hàng đợi ưu tiên (heap)**.
- Vậy dùng **hai heap**: `free` sắp theo `(trọng số, chỉ số)`, `busy` sắp theo thời điểm rảnh.
- **Câu hỏi 2:** có cần mô phỏng từng giây không? Không. Chỉ có hai loại sự kiện: công việc đến (giây `j`) và máy được giải phóng. Khi không còn máy rảnh, **nhảy thẳng** thời gian tới lúc máy sớm nhất được giải phóng.
- **Bẫy:** trước khi chọn máy, phải đưa **mọi** máy có thời điểm rảnh `≤ t` về `free`, không chỉ một máy. Một máy nhẹ vừa rảnh đúng lúc `t` phải thắng một máy nặng đã rảnh từ trước.
- Vì công việc luôn được xử lý theo thứ tự và thời gian `t` chỉ tăng, ta không cần hàng đợi công việc riêng: công việc `j` bắt đầu ở `t = max(t, j)` hoặc muộn hơn nếu phải chờ.

### Kiến thức cần có trước

- Heap / hàng đợi ưu tiên: `heapq` (Python), `PriorityQueue` (C#); JS/TS phải tự viết heap nhị phân.
- So sánh bộ (tuple) theo thứ tự từ điển để phá hoà.
- Mô phỏng hướng sự kiện: nhảy thời gian thay vì đếm từng đơn vị.

### Ý tưởng và sơ đồ

Mỗi công việc đi qua các bước sau:

```mermaid
flowchart TD
    A["Công việc j, thời lượng d"] --> B["t = max(t, j)"]
    B --> C{"free rỗng?"}
    C -- "Có" --> D["t = thời điểm rảnh sớm nhất trong busy"]
    C -- "Không" --> E["Đưa mọi máy busy có thời điểm ≤ t về free"]
    D --> E
    E --> F["Lấy máy tốt nhất (trọng số, chỉ số) từ free"]
    F --> G["Ghi kết quả, đẩy máy vào busy với thời điểm t + d"]
```

Ví dụ `servers = [3, 3, 2]`, `tasks = [1, 2, 3, 2, 1, 2]`:

```mermaid
flowchart LR
    T0["t=0: free 2,0,1<br/>chọn máy 2, rảnh lúc 1"] --> T1["t=1: máy 2 rảnh lại<br/>chọn máy 2, rảnh lúc 3"]
    T1 --> T2["t=2: chọn máy 0<br/>rảnh lúc 5"]
    T2 --> T3["t=3: máy 2 rảnh lại<br/>chọn máy 2, rảnh lúc 5"]
    T3 --> T4["t=4: chỉ còn máy 1<br/>chọn máy 1, rảnh lúc 5"]
    T4 --> T5["t=5: cả ba rảnh<br/>chọn máy 2"]
    T5 --> R(["[2, 2, 0, 2, 1, 2]"])
```

### Các bước giải

1. Đưa mọi máy vào `free` dưới dạng `(trọng số, chỉ số)`; `busy` rỗng; `t = 0`.
2. Với công việc `j` thời lượng `d`:
   1. `t = max(t, j)`; nếu `free` rỗng thì `t = max(t, đỉnh busy)`.
   2. Lấy khỏi `busy` mọi máy có thời điểm rảnh `≤ t`, đẩy vào `free`.
   3. Lấy máy tốt nhất khỏi `free`, ghi lại, đẩy vào `busy` với thời điểm `t + d`.
3. Trả về danh sách máy đã ghi.

### Độ phức tạp

- **Thời gian:** O((n + m) log n): mỗi máy vào/ra heap một lần cho mỗi công việc nó nhận.
- **Bộ nhớ:** O(n + m) cho hai heap và mảng kết quả.

### Sau bài này bạn nên biết

- Mẫu **hai heap "rảnh / bận"**: rất hay gặp trong bài lập lịch tài nguyên (phòng họp, ghế, CPU).
- **Nhảy thời gian** tới sự kiện kế tiếp thay vì đếm từng giây.
- Giải phóng **tất cả** tài nguyên đã rảnh trước khi chọn, nếu không quy tắc phá hoà sẽ sai.
- Thời điểm có thể vượt 2³¹ (2·10⁵ công việc, mỗi việc tới 2·10⁵ giây): dùng `long` trong C#.

### Bài nâng cao gợi ý

- [1834. Single-Threaded CPU](#p1834): một CPU, chọn công việc ngắn nhất trong số đã đến, cũng dùng heap và nhảy thời gian.
- [1942. The Number of the Smallest Unoccupied Chair](#p1942): hai heap ghế trống / ghế đang dùng, rất giống bài này.
- [2402. Meeting Rooms III](#p2402): lập lịch phòng họp có trì hoãn, phiên bản khó hơn của mẫu hai heap.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Array, Heap (Priority Queue))
- [218. The Skyline Problem](#p0218) (Array, Heap (Priority Queue))
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Heap (Priority Queue))
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue))
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Heap (Priority Queue))
- [373. Find K Pairs with Smallest Sums](#p0373) (Array, Heap (Priority Queue))

---

## <a id="p1942"></a>1942. The Number of the Smallest Unoccupied Chair

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/) · [Lời giải 4 ngôn ngữ](../../medium/1942-the-number-of-the-smallest-unoccupied-chair/) · **[▶ Xem hoạt hình](../../medium/1942-the-number-of-the-smallest-unoccupied-chair/animation.html)**

### Bài toán hỏi gì

Khách lần lượt đến và rời một bữa tiệc theo các mốc thời gian cho trước (không có hai người đến cùng lúc). Người đến luôn ngồi vào ghế trống có số nhỏ nhất, và ghế được trả lại ngay tại thời điểm khách rời đi. Hỏi một vị khách cụ thể sẽ ngồi ghế số mấy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestChair(times: int[][], targetFriend: int) → int`

```text
times = [[1, 4], [2, 3], [4, 6]], targetFriend = 1
→ 1

times = [[3, 10], [1, 5], [2, 6]], targetFriend = 0
→ 2

times = [[1, 2]], targetFriend = 0
→ 0
```

### Giải thích ví dụ

Người 0 đến lúc 1 và ngồi ghế 0 cho tới lúc 4. Người 1 đến lúc 2, ghế 0 đang có người nên ngồi ghế trống nhỏ nhất kế tiếp là ghế 1. Vì `targetFriend = 1` nên trả về 1.

### Giới hạn

- `n = times.length`
- `2 ≤ n ≤ 10⁴`
- `times[i].length = 2`
- `1 ≤ arrival_i < leaving_i ≤ 10⁵`
- `0 ≤ targetFriend ≤ n - 1`
- Các thời điểm đến `arrival_i` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** giữ mảng trạng thái các ghế; mỗi khi có người đến, quét từ ghế 0 để tìm ghế trống đầu tiên và kiểm tra ai đã rời. Có thể tới O(n²) với 10^4 khách.
- **Mô phỏng theo sự kiện:** chỉ những thời điểm có người đến mới quan trọng. Sắp xếp khách theo giờ đến rồi xử lý lần lượt.
- Tại mỗi lần có người đến, có hai câu hỏi:
  1. "Ai đã rời đi tính tới lúc này?": tức là những người có **giờ rời nhỏ nhất** và không vượt quá giờ đến.
  2. "Ghế trống nhỏ nhất là ghế nào?": một phép lấy **min** trên tập ghế trống.
- Cả hai đều là "lấy phần tử nhỏ nhất của một tập thay đổi liên tục", dấu hiệu rõ ràng của **hai min-heap**: một heap `busy` theo giờ rời, một heap `free` chứa các ghế đã được trả.
- **Mẹo nhỏ:** không cần nạp sẵn n ghế vào heap. Dùng biến đếm `nextNew`: mọi ghế nhỏ hơn `nextNew` hoặc đang có người, hoặc nằm trong `free`. Nếu `free` rỗng thì lấy ghế mới `nextNew`.
- Chú ý dấu `<=`: người rời đúng lúc người khác đến thì ghế đã trống.

### Kiến thức cần có trước

- Heap (hàng đợi ưu tiên): `heapq` trong Python, `PriorityQueue` trong C#; JS/TS phải tự viết heap nhỏ.
- Sắp xếp chỉ số theo một khóa (giờ đến) để giữ lại danh tính khách.
- Kỹ thuật quét sự kiện theo thời gian như trong [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094).

### Ý tưởng và sơ đồ

Mỗi lần có khách đến, thuật toán đi qua các bước sau:

```mermaid
flowchart TD
    A["Khách i đến lúc t"] --> B{"Đỉnh busy có giờ rời <= t?"}
    B -- "Có" --> C["Lấy ra, đưa ghế vào free"] --> B
    B -- "Không" --> D{"free rỗng?"}
    D -- "Không" --> E["Lấy ghế nhỏ nhất từ free"]
    D -- "Có" --> F["Lấy ghế mới nextNew, tăng nextNew"]
    E --> G{"i là khách cần tìm?"}
    F --> G
    G -- "Có" --> R(["Trả về số ghế"])
    G -- "Không" --> H["Đẩy (giờ rời, ghế) vào busy"]
```

Ví dụ `times = [[1,4],[2,3],[4,6]]`, khách cần tìm là khách 1:

```mermaid
flowchart LR
    T1["t=1: khách 0<br/>free rỗng, lấy ghế 0"] --> T2["t=2: khách 1<br/>không ai rời, lấy ghế 1"]
    T2 --> R(["Khách 1 ngồi ghế 1"])
```

Nếu hỏi khách 2 (đến lúc 4): khách 1 rời lúc 3 và khách 0 rời lúc 4, nên `free = {0, 1}` và khách 2 ngồi ghế 0.

### Các bước giải

1. Sắp xếp chỉ số khách theo giờ đến.
2. Với mỗi khách theo thứ tự đó: lấy khỏi `busy` mọi người có giờ rời `<=` giờ đến, đưa ghế của họ vào `free`.
3. Chọn ghế: đỉnh `free` nếu có, ngược lại `nextNew++`.
4. Nếu là khách cần tìm, trả về ghế; nếu không, đẩy `(giờ rời, ghế)` vào `busy`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và các thao tác heap (mỗi khách vào và ra mỗi heap tối đa một lần).
- **Bộ nhớ:** O(n) cho hai heap.

### Sau bài này bạn nên biết

- Mẫu **"hai heap": một heap sự kiện theo thời gian, một heap tài nguyên rảnh**, gặp rất nhiều trong bài phân phối phòng, máy chủ, CPU.
- Biến đếm "tài nguyên mới" thay cho việc khởi tạo sẵn toàn bộ tài nguyên.
- Cẩn thận biên: rời và đến cùng thời điểm thì tài nguyên đã được giải phóng.
- Có thể dừng sớm ngay khi gặp khách cần tìm.

### Bài nâng cao gợi ý

- [1834. Single-Threaded CPU](#p1834): cũng mô phỏng theo thời gian với heap tác vụ đang chờ.
- [1882. Process Tasks Using Servers](#p1882): gần như cùng cấu trúc "heap máy rảnh + heap máy bận".
- [1606. Find Servers That Handled Most Number of Requests](#p1606): biến thể khó hơn, tài nguyên rảnh phải chọn theo vòng tròn.

### Bài liên quan (cùng tag)

- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Hash Table, Heap (Priority Queue))
- [480. Sliding Window Median](03-cua-so-truot.md#p0480) (Array, Hash Table, Heap (Priority Queue))
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Hash Table, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Hash Table, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Hash Table, Heap (Priority Queue))
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, Heap (Priority Queue))

---

## <a id="p1962"></a>1962. Remove Stones to Minimize the Total

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-stones-to-minimize-the-total/) · [Lời giải 4 ngôn ngữ](../../medium/1962-remove-stones-to-minimize-the-total/) · **[▶ Xem hoạt hình](../../medium/1962-remove-stones-to-minimize-the-total/animation.html)**

### Bài toán hỏi gì

Có nhiều đống đá. Ta phải làm đúng `k` lần thao tác: mỗi lần chọn một đống và bỏ đi một nửa số đá của nó (làm tròn xuống phần bị bỏ). Hỏi tổng số đá còn lại nhỏ nhất có thể là bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minStoneSum(piles: int[], k: int) → int`

```text
piles = [5, 4, 9], k = 2
→ 12

piles = [4, 3, 6, 7], k = 3
→ 12

piles = [1], k = 5
→ 1
```

### Giải thích ví dụ

Lần đầu chọn đống 9, bỏ đi 4 viên, còn 5. Lần sau chọn một đống 5, bỏ đi 2 viên, còn 3. Các đống còn lại là 3, 4 và 5, tổng `3 + 4 + 5 = 12`.

### Giới hạn

- `1 ≤ piles.length ≤ 10⁵`
- `1 ≤ piles[i] ≤ 10⁴`
- `1 ≤ k ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** mỗi lần thao tác, quét cả mảng để tìm đống lớn nhất rồi chia đôi nó. Mất O(n · k), với n và k cỡ 10^5 là quá chậm.
- **Câu hỏi mở khóa:** một thao tác trên đống `x` bỏ đi `floor(x / 2)` viên. Lượng bỏ đi **tăng theo `x`**, vậy lần nào cũng nên chọn đống **lớn nhất hiện tại**. Có lo rằng chọn đống lớn bây giờ làm hỏng cơ hội sau này không? Không: nếu một phương án tối ưu bỏ qua đống lớn nhất để chọn đống nhỏ hơn, đổi lại chọn đống lớn nhất không bao giờ làm kết quả tệ đi (lập luận trao đổi).
- "Liên tục lấy phần tử lớn nhất, sửa nó, đưa lại vào" là tín hiệu kinh điển của **hàng đợi ưu tiên (max-heap)**: mỗi lần O(log n), tổng O(n + k log n).
- **Tinh chỉnh:** kích thước mỗi đống chỉ tối đa 10^4. Khi giá trị nhỏ, một **mảng đếm theo kích thước** có thể thay heap: đi từ kích thước lớn xuống nhỏ, xử lý cả loạt đống cùng kích thước `v` một lần, chuyển chúng sang ô `v - floor(v/2)`. Ô mới luôn **nhỏ hơn** `v` (với `v ≥ 2`), nên con trỏ chỉ cần đi xuống, không bao giờ phải quay lên.
- Đống cỡ 1 thì chia đôi không bớt được gì (bỏ 0 viên), nên dừng khi tới cỡ 1 là an toàn.

### Kiến thức cần có trước

- Hàng đợi ưu tiên / heap: lấy phần tử lớn nhất trong O(log n).
- Đếm theo giá trị (counting sort) khi miền giá trị nhỏ.
- Lập luận tham lam bằng trao đổi (exchange argument), như ở [1046. Last Stone Weight](#p1046).

### Ý tưởng và sơ đồ

Với `piles = [5, 4, 9]`, `k = 2`, mỗi bước đều đánh vào đống lớn nhất:

```mermaid
flowchart LR
    S["Các đống: 5, 4, 9<br/>tổng 18"] --> A["Lớn nhất 9<br/>bỏ 4, còn 5"]
    A --> B["Các đống: 5, 4, 5<br/>lớn nhất 5, bỏ 2, còn 3"]
    B --> R(["Các đống: 3, 4, 5<br/>tổng 12"])
```

Phiên bản mảng đếm xử lý theo lô, con trỏ kích thước `v` chỉ đi xuống:

```mermaid
flowchart TD
    I["cnt[size] = số đống có cỡ size<br/>v = cỡ lớn nhất"] --> Q{"v > 1 và k > 0?"}
    Q -- "Không" --> SUM(["Tổng = Σ size × cnt[size]"])
    Q -- "Có" --> H{"cnt[v] > 0?"}
    H -- "Không" --> DOWN["v = v - 1"] --> Q
    H -- "Có" --> T["t = min(cnt[v], k)<br/>cnt[v] -= t<br/>cnt[v - v/2] += t<br/>k -= t"]
    T --> Q
```

Vì sao xử lý cả lô `t` đống cùng lúc là đúng? Các đống cùng cỡ `v` đều là "lớn nhất" như nhau, và sau khi chia, chúng rơi xuống cỡ `v - v/2 < v`, nên heap cũng sẽ lần lượt lấy hết chúng trước khi đụng tới bất kỳ đống nào nhỏ hơn `v`.

### Các bước giải

1. Đếm số đống theo từng kích thước vào `cnt`.
2. Đặt `v` là kích thước lớn nhất.
3. Khi `v > 1` và còn `k`: nếu `cnt[v] > 0`, chia đôi `t = min(cnt[v], k)` đống, chuyển chúng sang ô `v - v/2`, trừ `t` khỏi `k`; khi ô `v` rỗng thì giảm `v`.
4. Trả về tổng `size × cnt[size]`.

### Độ phức tạp

- **Thời gian:** O(n + M) với M là cỡ đống lớn nhất: mỗi ô được rút cạn rồi con trỏ đi xuống. Bản heap là O(n + k log n).
- **Bộ nhớ:** O(M) cho mảng đếm (bản heap là O(n)).

### Sau bài này bạn nên biết

- **"Luôn xử lý phần tử lớn nhất" ⇒ max-heap.** Đây là khung chung cho cả họ bài "làm k lần thao tác lên phần tử tốt nhất".
- Khi miền giá trị nhỏ và thao tác chỉ làm giá trị **giảm**, mảng đếm + con trỏ đi xuống là một heap rẻ hơn.
- Xử lý **theo lô** các phần tử giống nhau giúp số bước không phụ thuộc vào `k`.
- Bẫy: đống cỡ 1 không giảm được; nếu không dừng ở đó, vòng lặp có thể chạy vô ích hết `k` lần.

### Bài nâng cao gợi ý

- [1046. Last Stone Weight](#p1046): bài nhập môn về max-heap, lặp lấy hai phần tử lớn nhất.
- [2558. Take Gifts From the Richest Pile](#p2558): gần như song sinh, thay "chia đôi" bằng "lấy căn bậc hai".
- [2530. Maximal Score After Applying K Operations](#p2530): lấy phần tử lớn nhất k lần, cộng điểm rồi giảm nó xuống.
- [1354. Construct Target Array With Multiple Sums](11-tham-lam.md#p1354): max-heap chạy ngược quá trình, khó hơn nhiều.

### Bài liên quan (cùng tag)

- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Greedy, Heap (Priority Queue))
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p2054"></a>2054. Two Best Non-Overlapping Events

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Dynamic Programming, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/two-best-non-overlapping-events/) · [Lời giải 4 ngôn ngữ](../../medium/2054-two-best-non-overlapping-events/) · **[▶ Xem hoạt hình](../../medium/2054-two-best-non-overlapping-events/animation.html)**

### Bài toán hỏi gì

Mỗi sự kiện có thời điểm bắt đầu, kết thúc (tính cả hai đầu) và một giá trị. Chọn **tối đa hai** sự kiện không chồng lên nhau (sự kiện sau phải bắt đầu sau khi sự kiện trước kết thúc hẳn) sao cho tổng giá trị lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxTwoEvents(events: int[][]) → int`

```text
events = [[1, 3, 2], [4, 5, 2], [2, 4, 3]]
→ 4

events = [[1, 3, 2], [4, 5, 2], [1, 5, 5]]
→ 5

events = [[1, 5, 3], [1, 5, 1], [6, 6, 5]]
→ 8
```

### Giải thích ví dụ

Chọn sự kiện `[1, 3, 2]` và `[4, 5, 2]`: sự kiện sau bắt đầu lúc 4, sau khi sự kiện trước kết thúc lúc 3, tổng giá trị là 4. Sự kiện `[2, 4, 3]` chồng lên cả hai nên chỉ đứng một mình được 3.

### Giới hạn

- `2 ≤ events.length ≤ 10⁵`
- `events[i].length = 3`
- `1 ≤ startTime_i ≤ endTime_i ≤ 10⁹`
- `1 ≤ value_i ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp sự kiện, kiểm tra không chồng nhau, lấy tổng lớn nhất: O(n²). Với n đến 10^5 là quá chậm.
- **Cố định một nửa:** chỉ có hai sự kiện, nên hãy cố định sự kiện **diễn ra trước**. Khi đó câu hỏi còn lại rất gọn: *trong các sự kiện bắt đầu sau thời điểm `end` của nó, giá trị lớn nhất là bao nhiêu?*
- **Biến "những sự kiện bắt đầu sau `end`" thành một đoạn liên tiếp:** sắp xếp theo thời điểm bắt đầu. Khi đó các ứng viên là một **hậu tố** của mảng đã sắp xếp, bắt đầu từ chỉ số đầu tiên có `start > end`. Chỉ số đó tìm được bằng tìm kiếm nhị phân.
- **"Giá trị lớn nhất của một hậu tố"** là thứ tính trước được trong O(n): `best[i] = max(best[i+1], value[i])`. Mỗi truy vấn sau đó là O(1).
- Trường hợp chỉ chọn một sự kiện được xử lý tự nhiên bằng cách đặt `best[n] = 0` (không có sự kiện thứ hai).

### Kiến thức cần có trước

- Sắp xếp mảng theo một khóa.
- Tìm kiếm nhị phân dạng "vị trí đầu tiên thỏa điều kiện" như [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Mảng cực đại hậu tố (suffix max), một biến thể của tổng tiền tố.

### Ý tưởng và sơ đồ

Ví dụ `[[1,3,2],[4,5,2],[2,4,3]]`. Sắp xếp theo `start`: `[1,3,2], [2,4,3], [4,5,2]`. Mảng hậu tố `best = [3, 3, 2, 0]`.

```mermaid
flowchart LR
    E0["[1,3,2]<br/>start đầu tiên lớn hơn 3: chỉ số 2<br/>2 + best[2] = 4"] --> E1["[2,4,3]<br/>không có start lớn hơn 4: chỉ số 3<br/>3 + best[3] = 3"]
    E1 --> E2["[4,5,2]<br/>chỉ số 3<br/>2 + 0 = 2"]
    E2 --> R(["Đáp án 4"])
```

Quan hệ giữa ba mảng: tìm kiếm nhị phân trên `start` cho ra vị trí, mảng `best` cho ra giá trị tốt nhất từ vị trí đó.

```mermaid
flowchart TD
    A["Sự kiện thứ nhất: (start, end, value)"] --> B["Tìm nhị phân: idx = chỉ số đầu tiên<br/>có start lớn hơn end"]
    B --> C["best[idx]: giá trị lớn nhất<br/>trong các sự kiện idx..n-1"]
    C --> D["ứng viên = value + best[idx]"]
    D --> E(["answer = max(answer, ứng viên)"])
```

Chú ý điều kiện là `start > end`, **không phải** `>=`: đầu mút được tính vào sự kiện, nên một sự kiện kết thúc lúc 3 và một sự kiện bắt đầu lúc 3 vẫn chồng nhau.

### Các bước giải

1. Sắp xếp sự kiện theo thời điểm bắt đầu.
2. Tạo `best` dài `n + 1`, `best[n] = 0`, rồi đi từ phải sang trái: `best[i] = max(best[i+1], value[i])`.
3. Với mỗi sự kiện, tìm nhị phân chỉ số `idx` đầu tiên có `start > end` của nó.
4. Cập nhật `answer = max(answer, value + best[idx])`.
5. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và n lần tìm kiếm nhị phân.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp và mảng `best`.

### Sau bài này bạn nên biết

- **Chọn hai thứ không xung đột:** cố định một thứ, rồi hỏi "thứ tốt nhất tương thích với nó". Nếu tập tương thích là một đoạn liên tiếp sau khi sắp xếp, dùng cực đại tiền tố/hậu tố.
- **Sắp xếp + tìm nhị phân + mảng hậu tố** là bộ ba rất hay đi cùng nhau trong bài lịch trình.
- Cẩn thận đầu mút tính cả hai phía (`>` hay `>=`).
- Cách khác: sắp xếp theo `end`, dùng hàng đợi ưu tiên hoặc quét sự kiện; tổng quát hóa lên k sự kiện thì cần quy hoạch động.

### Bài nâng cao gợi ý

- [1235. Maximum Profit in Job Scheduling](10-quy-hoach-dong.md#p1235): không giới hạn số công việc, cần quy hoạch động kết hợp tìm kiếm nhị phân.
- [1751. Maximum Number of Events That Can Be Attended II](10-quy-hoach-dong.md#p1751): tổng quát lên tối đa k sự kiện, DP hai chiều.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): tham lam theo thời điểm kết thúc, nền tảng cho các bài khoảng.
- [2008. Maximum Earnings From Taxi](10-quy-hoach-dong.md#p2008): lịch trình có giá trị, DP theo thời gian.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Dynamic Programming, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [786. K-th Smallest Prime Fraction](02-hai-con-tro.md#p0786) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Sorting)
- [1187. Make Array Strictly Increasing](10-quy-hoach-dong.md#p1187) (Array, Binary Search, Dynamic Programming, Sorting)

---

## <a id="p2102"></a>2102. Sequentially Ordinal Rank Tracker

**Độ khó:** Khó · **Tag:** Design, Heap (Priority Queue), Data Stream, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/sequentially-ordinal-rank-tracker/) · [Lời giải 4 ngôn ngữ](../../hard/2102-sequentially-ordinal-rank-tracker/) · **[▶ Xem hoạt hình](../../hard/2102-sequentially-ordinal-rank-tracker/animation.html)**

### Bài toán hỏi gì

Thiết kế một bộ theo dõi các địa điểm du lịch, mỗi địa điểm có tên và điểm số. Địa điểm được thêm dần dần; lần gọi truy vấn thứ `i` phải trả về địa điểm tốt thứ `i` trong số đã thêm, với "tốt hơn" nghĩa là điểm cao hơn, và nếu bằng điểm thì tên nhỏ hơn theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
SORTracker()
add(name: string, score: int)
get() → string
```

Ví dụ, các lệnh được gọi lần lượt:

```text
SORTracker()
add("bradford", 2)
add("branford", 3)
get() → "branford"
add("alps", 2)
get() → "alps"
add("orland", 2)
get() → "bradford"
add("orlando", 3)
get() → "bradford"
add("alpine", 2)
get() → "bradford"
get() → "orland"
```

### Giải thích ví dụ

Lần `get` thứ nhất lấy địa điểm tốt nhất là `"branford"` (điểm 3). Sau khi thêm `"alps"`, thứ hạng là `branford, alps, bradford` (hai tên sau cùng 2 điểm, xếp theo từ điển) nên lần thứ hai trả về `"alps"`. Về sau, `"orlando"` và `"alpine"` chen vào phía trước, vì vậy các lần thứ 3, 4, 5 đều rơi vào `"bradford"`, còn lần thứ 6 là `"orland"`.

### Giới hạn

- `name` chỉ gồm chữ cái tiếng Anh viết thường và không trùng với tên của địa điểm nào khác
- `1 ≤ name.length ≤ 10`
- `1 ≤ score ≤ 10⁵`
- Tại mọi thời điểm, số lệnh gọi `get` không vượt quá số lệnh gọi `add`
- Có tối đa `4·10⁴` lệnh gọi tính chung cho `add` và `get`

### Cách nghĩ

- **Ngây thơ:** giữ danh sách đã sắp xếp, chèn mỗi địa điểm mới vào đúng chỗ (O(n) mỗi lần chèn với mảng), rồi đọc phần tử thứ `i`. Với tới 4·10^4 thao tác thì vẫn có thể chạy, nhưng chèn vào giữa mảng là chi phí tuyến tính, và ta muốn một cách tổng quát hơn.
- **Quan sát then chốt:** hạng được hỏi **chỉ tăng đúng 1 sau mỗi lần truy vấn**. Đây là dấu hiệu của mẫu **"hai đống cắt tại một vị trí"**, giống bài tìm trung vị trong luồng dữ liệu: ta không cần sắp xếp toàn bộ, chỉ cần biết ranh giới giữa "nhóm `i` phần tử tốt nhất" và "phần còn lại".
- Chia các địa điểm thành hai đống:
  - `shown`: `i` địa điểm tốt nhất (`i` là số lần đã truy vấn), đỉnh đống là **phần tử tệ nhất** trong nhóm.
  - `rest`: tất cả phần còn lại, đỉnh đống là **phần tử tốt nhất** trong nhóm.
- Khi đó câu trả lời cho truy vấn thứ `i + 1` chính là đỉnh của `rest`.
- **Thêm** một địa điểm: nó có thể chen vào nhóm tốt nhất. Đẩy vào `shown`, rồi lấy phần tử tệ nhất của `shown` chuyển sang `rest`. Kích thước `shown` vẫn là `i`, ranh giới vẫn đúng.
- **Truy vấn:** lấy đỉnh `rest` chuyển sang `shown` (giờ có `i + 1` phần tử) và trả về tên của nó.
- Cái khó còn lại là **thứ tự so sánh hai chiều**: điểm giảm dần nhưng tên tăng dần. Viết một hàm `better(x, y)` duy nhất rồi dùng nó (hoặc đảo ngược nó) cho cả hai đống để tránh nhầm lẫn.

### Kiến thức cần có trước

- Đống nhị phân (heap / priority queue) và cách tuỳ biến hàm so sánh.
- Mẫu "phần tử lớn thứ k trong luồng" như [703. Kth Largest Element in a Stream](15-thiet-ke-cau-truc-du-lieu.md#p0703).
- So sánh chuỗi theo thứ tự từ điển (C# nên dùng `string.CompareOrdinal`).

### Ý tưởng và sơ đồ

Hai đống luôn giữ bất biến: mọi phần tử của `shown` đều tốt hơn mọi phần tử của `rest`, và `shown` có đúng `i` phần tử.

```mermaid
flowchart LR
    subgraph S["shown: i địa điểm tốt nhất"]
        SW["đỉnh = tệ nhất trong nhóm"]
    end
    subgraph R["rest: phần còn lại"]
        RB["đỉnh = tốt nhất trong nhóm"]
    end
    N["add(name, score)"] --> S
    SW -- "đẩy kẻ thua sang" --> R
    RB -- "get(): chuyển lên và trả về" --> S
```

Truy vết ngắn: thêm `bradford 2`, `branford 3`, rồi `get`.

```mermaid
flowchart TD
    A["add bradford 2<br/>shown = {} → rest = {bradford}"] --> B["add branford 3<br/>shown = {} → rest = {branford, bradford}"]
    B --> C["get: đỉnh rest = branford<br/>shown = {branford}"]
    C --> D["add alps 2<br/>alps vào shown, kẻ tệ nhất là alps → rest"]
    D --> E["get: đỉnh rest = alps (2, tên nhỏ hơn bradford)<br/>shown = {branford, alps}"]
```

### Các bước giải

1. Định nghĩa `better(x, y)`: điểm của `x` lớn hơn, hoặc bằng điểm và tên `x` nhỏ hơn.
2. `shown` là đống có đỉnh là phần tử **kém** nhất theo `better`; `rest` là đống có đỉnh là phần tử **tốt** nhất.
3. `add(name, score)`: đẩy vào `shown`, lấy đỉnh `shown` ra, đẩy vào `rest`.
4. `get()`: lấy đỉnh `rest`, đẩy vào `shown`, trả về tên.

### Độ phức tạp

- **Thời gian:** O(log n) mỗi thao tác, vì mỗi lần chỉ có hằng số thao tác trên đống.
- **Bộ nhớ:** O(n) để lưu mọi địa điểm.

### Sau bài này bạn nên biết

- Khi vị trí cần hỏi **di chuyển đơn điệu từng bước**, hai đống đối đầu nhau (một đống "max", một đống "min") giữ được ranh giới với chi phí log.
- Thao tác "đẩy vào rồi lấy ra" (`heappushpop`) là cách gọn để một phần tử mới tự tìm đúng phía của ranh giới.
- Khi khoá so sánh có hai thành phần ngược chiều nhau (số giảm, chuỗi tăng), đừng cố "đổi dấu chuỗi"; hãy viết hàm so sánh riêng hoặc lớp bọc có `__lt__`.
- Một cách khác là cây có thứ tự (SortedList) kèm con trỏ; hai đống đơn giản hơn và không cần thư viện ngoài.

### Bài nâng cao gợi ý

- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): mẫu hai đống kinh điển, ranh giới ở giữa thay vì ở vị trí tăng dần.
- [703. Kth Largest Element in a Stream](15-thiet-ke-cau-truc-du-lieu.md#p0703): chỉ cần một đống vì `k` cố định.
- [480. Sliding Window Median](03-cua-so-truot.md#p0480): hai đống cộng thêm việc xoá phần tử khỏi cửa sổ, khó hơn hẳn.
- [2353. Design a Food Rating System](15-thiet-ke-cau-truc-du-lieu.md#p2353): cũng xếp hạng theo điểm rồi theo tên, có thêm cập nhật điểm.

### Bài liên quan (cùng tag)

- [1825. Finding MK Average](15-thiet-ke-cau-truc-du-lieu.md#p1825) (Data Stream, Design, Heap (Priority Queue), Ordered Set)
- [2034. Stock Price Fluctuation](15-thiet-ke-cau-truc-du-lieu.md#p2034) (Data Stream, Design, Heap (Priority Queue), Ordered Set)
- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295) (Data Stream, Design, Heap (Priority Queue))
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Data Stream, Design, Ordered Set)
- [703. Kth Largest Element in a Stream](15-thiet-ke-cau-truc-du-lieu.md#p0703) (Data Stream, Design, Heap (Priority Queue))
- [855. Exam Room](15-thiet-ke-cau-truc-du-lieu.md#p0855) (Design, Heap (Priority Queue), Ordered Set)

---

## <a id="p2144"></a>2144. Minimum Cost of Buying Candies With Discount

**Độ khó:** Dễ · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/) · [Lời giải 4 ngôn ngữ](../../easy/2144-minimum-cost-of-buying-candies-with-discount/) · **[▶ Xem hoạt hình](../../easy/2144-minimum-cost-of-buying-candies-with-discount/animation.html)**

### Bài toán hỏi gì

Cửa hàng kẹo khuyến mãi: cứ mua hai cái thì được tặng một cái, với điều kiện cái được tặng không đắt hơn cái rẻ hơn trong hai cái đã mua. Bạn muốn lấy hết số kẹo; tính số tiền ít nhất phải trả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumCost(cost: int[]) → int`

```text
cost = [1, 2, 3]
→ 5

cost = [6, 5, 7, 9, 2, 2]
→ 23

cost = [5, 5]
→ 10
```

### Giải thích ví dụ

Mua hai cái giá `3` và `2` thì được tặng cái giá `1`, vì `1` không đắt hơn `2`. Số tiền phải trả là `3 + 2 = 5`.

### Giới hạn

- `1 ≤ cost.length ≤ 100`
- `1 ≤ cost[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia kẹo thành nhóm "mua hai tặng một": số cách bùng nổ, không khả thi.
- **Đặt câu hỏi đúng:** muốn trả ít nhất tức là muốn **tổng giá các cái được tặng lớn nhất**. Cái được tặng phải "đứng sau" hai cái ít nhất bằng nó về giá. Vậy cái kẹo đắt nhất không thể được tặng, cái đắt nhì cũng không; cái đắt thứ ba thì có thể.
- **Tham lam:** sắp giá giảm dần, chia thành từng nhóm ba liên tiếp. Trong mỗi nhóm, hai cái đầu mua, cái thứ ba (rẻ nhất nhóm) được tặng. Lập luận trao đổi: bất kỳ cách nhóm nào khác đều tặng ra một cái không đắt hơn ở vị trí tương ứng.
- Phần dư cuối (1 hoặc 2 cái) phải trả đủ.

### Kiến thức cần có trước

- Sắp xếp và duyệt theo chỉ số.
- Ý tưởng tham lam với lập luận trao đổi (exchange argument).

### Ý tưởng và sơ đồ

Với giá `[6, 5, 7, 9, 2, 2]`, sắp giảm dần thành `[9, 7, 6, 5, 2, 2]`:

```mermaid
flowchart LR
    G1["Nhóm 1: 9, 7 mua<br/>6 tặng"] --> G2["Nhóm 2: 5, 2 mua<br/>2 tặng"]
    G2 --> R(["Trả 9 + 7 + 5 + 2 = 23"])
```

Quy tắc chọn cho từng vị trí trong mảng đã sắp xếp:

```mermaid
flowchart TD
    X["Phần tử ở chỉ số i<br/>(mảng giảm dần)"] --> Q{"i mod 3 == 2 ?"}
    Q -- "Có" --> F["Miễn phí"]
    Q -- "Không" --> P["Cộng vào tổng tiền"]
```

### Các bước giải

1. Sắp xếp giá giảm dần.
2. Duyệt với chỉ số `i`; cộng giá vào tổng nếu `i % 3 != 2`.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi khuyến mãi phụ thuộc vào **thứ tự giá**, sắp xếp gần như luôn là bước đầu tiên.
- Mẫu "chia nhóm cố định sau khi sắp xếp" và chọn phần tử ở vị trí nhất định trong nhóm.
- Đừng quên phần dư không đủ một nhóm.

### Bài nâng cao gợi ý

- [1561. Maximum Number of Coins You Can Get](11-tham-lam.md#p1561): cũng nhóm ba sau khi sắp xếp, nhưng cách ghép nhóm khác.
- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam sau khi sắp xếp cả hai mảng.
- [1029. Two City Scheduling](11-tham-lam.md#p1029): tham lam theo hiệu chi phí, lập luận trao đổi tinh tế hơn.

### Bài liên quan (cùng tag)

- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Sorting)

---

## <a id="p2163"></a>2163. Minimum Difference in Sums After Removal of Elements

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-difference-in-sums-after-removal-of-elements/) · [Lời giải 4 ngôn ngữ](../../hard/2163-minimum-difference-in-sums-after-removal-of-elements/) · **[▶ Xem hoạt hình](../../hard/2163-minimum-difference-in-sums-after-removal-of-elements/animation.html)**

### Bài toán hỏi gì

Cho mảng gồm `3n` phần tử. Xoá đúng `n` phần tử bất kỳ; `2n` phần tử còn lại giữ nguyên thứ tự và được chia thành nửa đầu `n` phần tử và nửa sau `n` phần tử. Tìm giá trị nhỏ nhất của (tổng nửa đầu) trừ (tổng nửa sau).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumDifference(nums: int[]) → int`

```text
nums = [3, 1, 2]
→ -1

nums = [7, 9, 5, 8, 1, 3]
→ 1

nums = [5, 5, 5]
→ 0
```

### Giải thích ví dụ

Ở đây `n = 1`: xoá một số, còn lại hai số, lấy số trước trừ số sau. Xoá `3` được `1 - 2 = -1`, xoá `1` được `3 - 2 = 1`, xoá `2` được `3 - 1 = 2`. Nhỏ nhất là `-1`.

### Giới hạn

- `nums.length = 3 * n`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn `n` phần tử để xoá: C(3n, n) cách, bùng nổ tổ hợp.
- **Câu hỏi then chốt:** sau khi xoá, nửa đầu kết thúc ở đâu trong mảng gốc? Có một **đường ranh** `k` (với `n ≤ k ≤ 2n`) sao cho nửa đầu gồm `n` phần tử lấy từ `nums[0..k)` và nửa sau gồm `n` phần tử lấy từ `nums[k..)`. Đường ranh phải nằm trong `[n, 2n]` vì mỗi bên cần ít nhất `n` phần tử.
- **Cố định ranh giới thì hai bên độc lập.** Muốn hiệu nhỏ nhất, bên trái chọn `n` phần tử **nhỏ nhất** của tiền tố, bên phải chọn `n` phần tử **lớn nhất** của hậu tố. Những phần tử không được chọn chính là `n` phần tử bị xoá.
- **Vậy bài toán tách thành hai mảng:** `left[k]` = tổng nhỏ nhất của `n` phần tử trong `nums[0..k)`, `right[k]` = tổng lớn nhất của `n` phần tử trong `nums[k..)`. Đáp án = `min(left[k] - right[k])`.
- **Tính `left` khi tiền tố lớn dần:** đây là mẫu "giữ `n` phần tử tốt nhất" bằng **heap**. Giữ `n` phần tử nhỏ nhất trong một max-heap; phần tử mới nhỏ hơn đỉnh heap thì thay đỉnh, cập nhật tổng. Mỗi bước O(log n). Tương tự với `right`, duyệt từ phải sang và dùng min-heap.
- Đây là sự kết hợp **tiền tố/hậu tố + heap**, họ hàng của kỹ thuật chia mảng làm hai phía như [123. Best Time to Buy and Sell Stock III](10-quy-hoach-dong.md#p0123).

### Kiến thức cần có trước

- Heap (hàng đợi ưu tiên): min-heap, max-heap, thao tác đẩy và lấy đỉnh O(log n).
- Mẫu "giữ k phần tử lớn nhất / nhỏ nhất" như [215. Kth Largest Element in an Array](#p0215).
- Ý tưởng tính thông tin tiền tố và hậu tố rồi ghép tại mỗi điểm chia, như [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).

### Ý tưởng và sơ đồ

Với `nums = [7, 9, 5, 8, 1, 3]` (`n = 2`), ranh giới `k` từ 2 đến 4:

```mermaid
flowchart LR
    K2["k = 2<br/>trái {7, 9}: 16<br/>phải lớn nhất {8, 5}: 13<br/>hiệu 3"] --> K3["k = 3<br/>trái {7, 5}: 12<br/>phải {8, 3}: 11<br/>hiệu 1"]
    K3 --> K4["k = 4<br/>trái {7, 5}: 12<br/>phải {1, 3}: 4<br/>hiệu 8"]
    K4 --> R(["min = 1"])
```

Cập nhật `left` bằng max-heap khi tiền tố dài thêm một phần tử:

```mermaid
flowchart TD
    X["phần tử mới x = nums[k]"] --> Q{"x < đỉnh max-heap?"}
    Q -- "Có" --> S["tổng += x - đỉnh<br/>thay đỉnh bằng x"]
    Q -- "Không" --> K["giữ nguyên"]
    S --> L["left[k + 1] = tổng"]
    K --> L
```

Phía phải làm đối xứng: duyệt từ `2n - 1` về `n`, min-heap giữ `n` phần tử lớn nhất, phần tử mới lớn hơn đỉnh thì thay.

### Các bước giải

1. Đưa `nums[0..n)` vào max-heap, `left[n]` = tổng của chúng.
2. Với `k` từ `n` đến `2n - 1`: nếu `nums[k]` nhỏ hơn đỉnh, thay đỉnh và cập nhật tổng; ghi `left[k + 1]`.
3. Đưa `nums[2n..3n)` vào min-heap, `right[2n]` = tổng của chúng.
4. Với `k` từ `2n - 1` về `n`: nếu `nums[k]` lớn hơn đỉnh, thay đỉnh và cập nhật tổng; ghi `right[k]`.
5. Trả về `min(left[k] - right[k])` với `k` trong `[n, 2n]`.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi phần tử vào heap tối đa một lần ở mỗi lượt.
- **Bộ nhớ:** O(n) cho hai heap và hai mảng `left`, `right`.

### Sau bài này bạn nên biết

- Bài "xoá k phần tử rồi chia đôi" thường quy về **chọn ranh giới**: cố định ranh giới thì hai bên độc lập.
- **Heap giữ k phần tử tốt nhất** trên một tiền tố lớn dần cho tổng tốt nhất ở mọi tiền tố trong O(n log k).
- Muốn giữ phần tử **nhỏ nhất** thì dùng **max-heap** (để biết phần tử tệ nhất mà loại), và ngược lại; đây là chỗ hay nhầm.
- Tổng có thể tới cỡ 10^10, vượt `int` 32 bit: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): hai heap đối xứng giữ hai nửa của dữ liệu.
- [2542. Maximum Subsequence Score](#p2542): duyệt theo một thứ tự và dùng heap giữ k phần tử có tổng lớn nhất.
- [1383. Maximum Performance of a Team](11-tham-lam.md#p1383): cùng mẫu "sắp xếp + heap giữ k phần tử tốt nhất".
- [123. Best Time to Buy and Sell Stock III](10-quy-hoach-dong.md#p0123): chia mảng tại mỗi điểm và ghép kết quả tối ưu của tiền tố với hậu tố.

### Bài liên quan (cùng tag)

- [871. Minimum Number of Refueling Stops](11-tham-lam.md#p0871) (Array, Dynamic Programming, Heap (Priority Queue))
- [1388. Pizza With 3n Slices](10-quy-hoach-dong.md#p1388) (Array, Dynamic Programming, Heap (Priority Queue))
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Dynamic Programming, Heap (Priority Queue))
- [1687. Delivering Boxes from Storage to Ports](10-quy-hoach-dong.md#p1687) (Array, Dynamic Programming, Heap (Priority Queue))
- [1696. Jump Game VI](07-ngan-xep.md#p1696) (Array, Dynamic Programming, Heap (Priority Queue))
- [2054. Two Best Non-Overlapping Events](#p2054) (Array, Dynamic Programming, Heap (Priority Queue))

---

## <a id="p2191"></a>2191. Sort the Jumbled Numbers

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-the-jumbled-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/2191-sort-the-jumbled-numbers/) · **[▶ Xem hoạt hình](../../medium/2191-sort-the-jumbled-numbers/animation.html)**

### Bài toán hỏi gì

Có một bảng ánh xạ mỗi chữ số thập phân sang một chữ số khác. Sắp xếp các số theo giá trị chúng nhận được sau khi thay từng chữ số qua bảng; các số có giá trị ánh xạ bằng nhau giữ nguyên thứ tự ban đầu. Kết quả trả về là các số gốc, không phải số đã ánh xạ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortJumbled(mapping: int[], nums: int[]) → int[]`

```text
mapping = [8, 9, 4, 0, 2, 1, 3, 5, 7, 6], nums = [991, 338, 38]
→ [338, 38, 991]

mapping = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], nums = [789, 456, 123]
→ [123, 456, 789]

mapping = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0], nums = [0, 9, 10, 99]
→ [9, 99, 0, 10]
```

### Giải thích ví dụ

Theo bảng, `9 → 6`, `1 → 9`, `3 → 0`, `8 → 7`. Vì vậy `991` thành 669, `338` thành `007` tức 7, `38` thành `07` cũng là 7. Hai số bằng 7 đứng trước và giữ thứ tự ban đầu `338, 38`, rồi mới tới `991`.

### Giới hạn

- `mapping.length = 10`
- `0 ≤ mapping[i] ≤ 9`
- Các giá trị `mapping[i]` đôi một khác nhau
- `1 ≤ nums.length ≤ 3·10⁴`
- `0 ≤ nums[i] < 10⁹`

### Cách nghĩ

- Đây là dạng **sắp xếp theo khoá dẫn xuất**: thứ tự không do giá trị gốc quyết định mà do một hàm `f(x)`.
- **Ngây thơ:** tính `f(x)` bên trong hàm so sánh. Mỗi phần tử bị so sánh O(log n) lần, nên phép biến đổi chữ số bị lặp lại nhiều lần một cách vô ích.
- **Tốt hơn:** tính khoá **một lần** cho mỗi phần tử, lưu lại, rồi sắp xếp chỉ số theo khoá (mẫu "decorate-sort-undecorate").
- Yêu cầu "bằng nhau thì giữ thứ tự cũ" chính là định nghĩa của **sắp xếp ổn định**. `sorted` của Python, `Array.prototype.sort` của JS (từ ES2019) và `OrderBy` của LINQ đều ổn định, nên không cần thêm chỉ số làm khoá phụ.
- Cách tính khoá: dựng lại số từ hàng đơn vị lên, `value += mapping[d] * place`. Các chữ số 0 ở đầu kết quả tự biến mất vì chúng nhân với số 0.
- Trường hợp dễ quên: số `0` có một chữ số, khoá của nó là `mapping[0]`, nhưng vòng `while x > 0` sẽ không chạy, nên phải xử lý riêng.

### Kiến thức cần có trước

- Tách chữ số bằng `x % 10` và `x / 10`.
- Sắp xếp với hàm khoá hoặc hàm so sánh; khái niệm sắp xếp ổn định.
- Bài [179. Largest Number](11-tham-lam.md#p0179) cũng là sắp xếp theo một tiêu chí do ta tự định nghĩa.

### Ý tưởng và sơ đồ

Ví dụ `mapping = [8, 9, 4, 0, 2, 1, 3, 5, 7, 6]`, `nums = [991, 338, 38]`:

```mermaid
flowchart LR
    A["991 → 6 6 9 → 669"] --> S["Sắp xếp ổn định theo khoá"]
    B["338 → 0 0 7 → 7"] --> S
    C["38 → 0 7 → 7"] --> S
    S --> R(["338, 38, 991<br/>(338 và 38 cùng khoá 7, giữ thứ tự cũ)"])
```

Tính khoá cho một số:

```mermaid
flowchart TD
    X["x"] --> Z{"x == 0?"}
    Z -- "Có" --> M0(["khoá = mapping[0]"])
    Z -- "Không" --> L["value = 0, place = 1"]
    L --> D["d = x % 10<br/>value += mapping[d] * place<br/>place *= 10, x = x / 10"]
    D --> Q{"x > 0?"}
    Q -- "Có" --> D
    Q -- "Không" --> K(["khoá = value"])
```

### Các bước giải

1. Tính mảng `keys` với `keys[i] = f(nums[i])`.
2. Sắp xếp ổn định các chỉ số `0..n-1` theo `keys[i]`.
3. Trả về `nums` theo thứ tự chỉ số vừa sắp.

### Độ phức tạp

- **Thời gian:** O(n log n + n · d), với d ≤ 10 là số chữ số.
- **Bộ nhớ:** O(n) cho mảng khoá và mảng chỉ số.

### Sau bài này bạn nên biết

- **Tính khoá trước, sắp sau** khi khoá đắt: tránh lặp lại công việc trong hàm so sánh.
- Biết ngôn ngữ của mình có sắp xếp ổn định hay không; nếu không, thêm chỉ số làm khoá phụ.
- Số `0` là trường hợp biên kinh điển của mọi vòng lặp tách chữ số.
- Trong C#, dùng `long` cho khoá là thói quen an toàn dù ở đây giá trị vẫn vừa `int`.

### Bài nâng cao gợi ý

- [179. Largest Number](11-tham-lam.md#p0179): sắp xếp bằng một phép so sánh tự định nghĩa trên chuỗi số.
- [1356. Sort Integers by The Number of 1 Bits](05-toan-va-bit.md#p1356): sắp xếp theo khoá dẫn xuất (số bit 1), hoà thì theo giá trị.
- [791. Custom Sort String](01-mang-va-bang-bam.md#p0791): thứ tự do một bảng cho trước quyết định.
- [1122. Relative Sort Array](#p1122): kết hợp thứ tự tuỳ chỉnh với thứ tự tự nhiên.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p2208"></a>2208. Minimum Operations to Halve Array Sum

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-halve-array-sum/) · [Lời giải 4 ngôn ngữ](../../medium/2208-minimum-operations-to-halve-array-sum/) · **[▶ Xem hoạt hình](../../medium/2208-minimum-operations-to-halve-array-sum/animation.html)**

### Bài toán hỏi gì

Mỗi thao tác chọn một số trong mảng (kể cả số đã từng bị chia) và thay nó bằng một nửa của nó, cho phép ra số thập phân. Tìm số thao tác ít nhất để tổng của mảng giảm được ít nhất một nửa so với ban đầu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `halveArray(nums: int[]) → int`

```text
nums = [5, 19, 8, 1]
→ 3

nums = [3, 8, 20]
→ 3

nums = [1]
→ 1
```

### Giải thích ví dụ

Tổng ban đầu là 33, cần giảm ít nhất 16,5. Chia `19` còn 9,5 (giảm 9,5), chia tiếp còn 4,75 (giảm 4,75), rồi chia `8` còn 4 (giảm 4). Tổng mức giảm là 18,25, đã đủ sau 3 thao tác; sau 2 thao tác đầu mới giảm 14,25.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** mỗi lần quét cả mảng tìm số lớn nhất rồi chia đôi: O(n) mỗi thao tác, có thể tới n thao tác, tổng O(n²).
- **Câu hỏi mấu chốt:** chia đôi `x` làm tổng giảm `x / 2`. Vậy mỗi bước nên chọn số nào? Số **lớn nhất**, vì nó cho mức giảm lớn nhất. Lý luận trao đổi: nếu một kế hoạch tối ưu chia một số nhỏ hơn ở bước nào đó, đổi sang chia số lớn nhất không làm mất gì, vì các số còn lại vẫn ít nhất tốt như trước.
- Thao tác lặp đi lặp lại là "lấy max, thay bằng giá trị nhỏ hơn, lấy max tiếp". Đó chính là việc của **max-heap**: mỗi lần O(log n).
- **Giới hạn số bước:** chia đôi mỗi số ban đầu một lần đã giảm đúng một nửa tổng, nên đáp án không vượt quá n. Tổng chi phí O(n log n).
- **Số thực có an toàn không?** Chỉ chia cho 2 nên kiểu `double` biểu diễn chính xác trong phạm vi này, việc so sánh `removed < target` không bị sai lệch đáng kể.

### Kiến thức cần có trước

- Hàng đợi ưu tiên (heap): Python `heapq` là min-heap nên lưu số âm; C# `PriorityQueue` với độ ưu tiên âm; JS/TS tự viết heap nhị phân.
- Lập luận tham lam bằng trao đổi (exchange argument).

### Ý tưởng và sơ đồ

Ví dụ `nums = [5, 19, 8, 1]`, tổng 33, cần giảm ít nhất 16.5:

```mermaid
flowchart LR
    A["Lấy 19 → 9.5<br/>đã giảm 9.5"] --> B["Lấy 9.5 → 4.75<br/>đã giảm 14.25"]
    B --> C["Lấy 8 → 4<br/>đã giảm 18.25"]
    C --> R(["18.25 ≥ 16.5<br/>đáp án 3"])
```

Để ý bước 2: số vừa bị chia (9.5) vẫn là lớn nhất nên lại bị chọn. Heap tự xử lý điều này.

```mermaid
flowchart TD
    S["heap = mọi số, target = tổng / 2"] --> Q{"removed < target?"}
    Q -- "Có" --> P["x = lấy max<br/>removed += x / 2<br/>đẩy x / 2 vào heap<br/>ops++"] --> Q
    Q -- "Không" --> R(["Trả về ops"])
```

### Các bước giải

1. Đưa mọi số vào max-heap; `target = sum / 2`, `removed = 0`, `ops = 0`.
2. Khi `removed < target`: lấy max `x`, cộng `x / 2` vào `removed`, đẩy `x / 2` trở lại, tăng `ops`.
3. Trả về `ops`.

### Độ phức tạp

- **Thời gian:** O(n log n): tối đa n thao tác, mỗi thao tác O(log n) (dựng heap O(n)).
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Mẫu **"lặp: lấy cực trị, sửa nó, trả lại"** gần như luôn là heap.
- Muốn max-heap từ min-heap thì đảo dấu khoá.
- Thao tác "thay đỉnh" (`replaceTop`) rẻ hơn pop rồi push riêng, vì chỉ cần một lần đẩy xuống.
- Ước lượng số vòng lặp tối đa (ở đây ≤ n) để chắc chắn tổng chi phí chấp nhận được.

### Bài nâng cao gợi ý

- [1046. Last Stone Weight](#p1046): mô phỏng với max-heap, mỗi bước lấy hai phần tử lớn nhất.
- [1962. Remove Stones to Minimize the Total](#p1962): gần như cùng bài, giảm một nửa số lớn nhất k lần với số nguyên.
- [2530. Maximal Score After Applying K Operations](#p2530): lấy max, cộng điểm, thay bằng phần nguyên trên của một phần ba.

### Bài liên quan (cùng tag)

- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Greedy, Heap (Priority Queue))
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p2231"></a>2231. Largest Number After Digit Swaps by Parity

**Độ khó:** Dễ · **Tag:** Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity/) · [Lời giải 4 ngôn ngữ](../../easy/2231-largest-number-after-digit-swaps-by-parity/) · **[▶ Xem hoạt hình](../../easy/2231-largest-number-after-digit-swaps-by-parity/animation.html)**

### Bài toán hỏi gì

Cho một số nguyên dương. Ta được đổi chỗ hai chữ số bất kỳ miễn là chúng **cùng tính chẵn lẻ**, bao nhiêu lần cũng được. Hỏi số lớn nhất có thể tạo ra là bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestInteger(num: int) → int`

```text
num = 1234
→ 3412

num = 65875
→ 87655

num = 1
→ 1
```

### Giải thích ví dụ

Hai chữ số lẻ `1` và `3` đổi chỗ được cho nhau, hai chữ số chẵn `2` và `4` cũng vậy. Đưa `3` và `4` lên trước ở mỗi nhóm thì `1234` thành `3412`. Không thể được `4321` vì vị trí đầu luôn là chữ số lẻ.

### Giới hạn

- `1 ≤ num ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi phép đổi chỗ, hoặc liệt kê mọi hoán vị hợp lệ rồi lấy số lớn nhất. Số chữ số ít (tối đa 10) nhưng số hoán vị vẫn có thể lên tới hàng triệu, và cách này không dạy được gì.
- **Câu hỏi then chốt:** phép đổi chỗ cho phép ta đạt tới **những cấu hình nào**? Đổi chỗ hai phần tử bất kỳ trong một nhóm, lặp lại tùy ý, sinh ra **mọi hoán vị** của nhóm đó (giống như sắp xếp bằng các phép đổi chỗ). Vậy các chữ số chẵn có thể xếp theo bất kỳ thứ tự nào trên các **vị trí đang chứa chữ số chẵn**, tương tự với chữ số lẻ.
- Điều không bao giờ thay đổi là **vị trí nào thuộc nhóm nào**: một ô chứa chữ số chẵn mãi mãi chứa chữ số chẵn.
- Muốn số lớn nhất thì chữ số càng bên trái càng quan trọng. Trong mỗi nhóm, đặt chữ số lớn nhất vào vị trí trái nhất của nhóm, lớn nhì vào vị trí kế tiếp... Đó chính là **sắp xếp giảm dần mỗi nhóm rồi đổ lại vào đúng vị trí của nhóm**. Hai nhóm độc lập nhau nên tối ưu từng nhóm là tối ưu toàn cục.

### Kiến thức cần có trước

- Tách các chữ số của một số (qua chuỗi hoặc qua `% 10`).
- Sắp xếp, và ý: các phép đổi chỗ tùy ý trong một tập sinh ra mọi hoán vị của tập đó.

### Ý tưởng và sơ đồ

Ví dụ `num = 65875`: chữ số chẵn là 6, 8 (ở vị trí 0 và 2), chữ số lẻ là 5, 7, 5 (ở vị trí 1, 3, 4).

```mermaid
flowchart LR
    N["6 5 8 7 5"] --> E["Nhóm chẵn: 6, 8<br/>giảm dần: 8, 6"]
    N --> O["Nhóm lẻ: 5, 7, 5<br/>giảm dần: 7, 5, 5"]
    E --> R["Vị trí chẵn 0, 2 nhận 8, 6"]
    O --> R2["Vị trí lẻ 1, 3, 4 nhận 7, 5, 5"]
    R --> A(["8 7 6 5 5 = 87655"])
    R2 --> A
```

Khi đổ lại, ta duyệt chữ số gốc từ trái sang phải và hỏi chữ số đó thuộc nhóm nào:

```mermaid
flowchart TD
    D["Chữ số gốc d ở vị trí hiện tại"] --> Q{"d chẵn?"}
    Q -- "Có" --> E["Lấy phần tử kế tiếp<br/>của danh sách chẵn"]
    Q -- "Không" --> O["Lấy phần tử kế tiếp<br/>của danh sách lẻ"]
    E --> B["result = result * 10 + giá trị đó"]
    O --> B
```

### Các bước giải

1. Tách các chữ số, chia thành hai danh sách chẵn và lẻ, sắp xếp mỗi danh sách giảm dần.
2. Duyệt chữ số gốc từ trái sang phải; chữ số chẵn thì lấy phần tử kế tiếp của danh sách chẵn, chữ số lẻ thì lấy từ danh sách lẻ.
3. Ghép các giá trị lấy được thành số kết quả.

### Độ phức tạp

- **Thời gian:** O(d log d) với d là số chữ số (d ≤ 10), coi như hằng số.
- **Bộ nhớ:** O(d) cho hai danh sách.

### Sau bài này bạn nên biết

- Khi bài cho "đổi chỗ tùy ý trong một nhóm", hãy dịch ngay thành "**nhóm đó có thể sắp xếp tùy ý**". Câu hỏi thật sự là: cái gì **bất biến** (ở đây là tập vị trí của mỗi nhóm)?
- Số lớn nhất từ các chữ số cố định: chữ số lớn đặt trước, tức sắp xếp giảm dần.
- Nhiều lời giải dùng hàng đợi ưu tiên (max-heap) cho mỗi nhóm; về bản chất giống hệt sắp xếp giảm dần rồi lấy lần lượt.

### Bài nâng cao gợi ý

- [670. Maximum Swap](05-toan-va-bit.md#p0670): chỉ được đổi chỗ **một lần**, phải chọn cặp khôn ngoan thay vì sắp xếp toàn bộ.
- [179. Largest Number](11-tham-lam.md#p0179): ghép các số thành số lớn nhất, cần một phép so sánh tùy chỉnh khi sắp xếp.
- [2165. Smallest Value of the Rearranged Number](05-toan-va-bit.md#p2165): sắp xếp lại chữ số để được số nhỏ nhất, phải xử lý dấu âm và chữ số 0 đứng đầu.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Heap (Priority Queue), Sorting)
- [218. The Skyline Problem](#p0218) (Heap (Priority Queue), Sorting)
- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295) (Heap (Priority Queue), Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Heap (Priority Queue), Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Heap (Priority Queue), Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Heap (Priority Queue), Sorting)

---

## <a id="p2233"></a>2233. Maximum Product After K Increments

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-after-k-increments/) · [Lời giải 4 ngôn ngữ](../../medium/2233-maximum-product-after-k-increments/) · **[▶ Xem hoạt hình](../../medium/2233-maximum-product-after-k-increments/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên không âm và `k` lượt, mỗi lượt cộng thêm 1 vào một phần tử tùy chọn (có thể chọn lại cùng phần tử). Tìm tích lớn nhất của mảng sau tối đa `k` lượt, lấy theo modulo `10^9 + 7`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumProduct(nums: int[], k: int) → int`

```text
nums = [0, 4], k = 5
→ 20

nums = [6, 3, 3, 2], k = 2
→ 216

nums = [0], k = 1
→ 1
```

### Giải thích ví dụ

Cộng 4 lượt vào `0` thành 4, lượt còn lại cộng vào một trong hai số để được 5 và 4: tích là `5 × 4 = 20`. Dồn cả 5 lượt vào `0` cũng cho `5 × 4 = 20`, còn dồn hết vào `4` thì tích vẫn là 0.

### Giới hạn

- `1 ≤ nums.length, k ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách phân phối `k` lượt: bùng nổ tổ hợp, không khả thi.
- **Câu hỏi then chốt:** một lượt cộng nên dành cho phần tử nào? Cộng 1 vào `x` làm tích nhân thêm `(x + 1) / x`. Tỉ số này **lớn nhất khi `x` nhỏ nhất**. Vậy mỗi lượt nên đưa cho **phần tử nhỏ nhất hiện tại**. Với `x = 0` điều này càng rõ: còn một số 0 thì tích bằng 0.
- Cách cài đặt trực tiếp: một **min-heap**, lấy nhỏ nhất ra, cộng 1, đẩy lại, lặp `k` lần. Độ phức tạp O(k log n), đủ nhanh với giới hạn của bài.
- **Làm gọn hơn bằng cách "đổ nước":** sau khi sắp xếp tăng dần, tham lam sẽ nâng `a[0]` lên bằng `a[1]`, rồi nâng cả hai lên `a[2]`... tức là nó luôn giữ một **tiền tố bằng phẳng**. Ta tìm tiền tố dài nhất `a[0..m-1]` có thể nâng hết lên `a[m-1]` với chi phí `a[m-1] × m − tổng(tiền tố) ≤ k`. Khi đó mọi lượt đều rơi vào `m` phần tử này, và kết quả cuối cùng là chia đều `tổng + k` cho `m` phần tử: `extra = (tổng + k) mod m` phần tử nhận `base + 1`, còn lại nhận `base = (tổng + k) div m`.
- Vì tiền tố không đủ tiền để chạm `a[m]`, ta có `base + 1 ≤ a[m]`, nên các phần tử phía sau không bị "vượt mặt" và bức tranh nhất quán.

### Kiến thức cần có trước

- Lập luận tham lam bằng tỉ số tăng trưởng.
- Hàng đợi ưu tiên (min-heap) cho cách cài đặt trực tiếp.
- Sắp xếp, tổng tiền tố, lũy thừa nhanh theo modulo (xem [50. Pow(x, n)](05-toan-va-bit.md#p0050)).

### Ý tưởng và sơ đồ

Ví dụ `nums = [6, 3, 3, 2]`, `k = 2`. Sau khi sắp xếp: `[2, 3, 3, 6]`.

```mermaid
flowchart LR
    A["m = 1: [2]<br/>tổng = 2"] --> B["Thử m = 2: nâng 2 lên 3<br/>chi phí 3×2 − 5 = 1 ≤ 2<br/>tổng = 5"]
    B --> C["Thử m = 3: nâng lên 3<br/>chi phí 3×3 − 8 = 1 ≤ 2<br/>tổng = 8"]
    C --> D["Thử m = 4: nâng lên 6<br/>chi phí 6×4 − 14 = 10 > 2<br/>dừng"]
    D --> E["tổng + k = 10, m = 3<br/>base = 3, extra = 1<br/>→ 4, 3, 3"]
    E --> R(["4 × 3 × 3 × 6 = 216"])
```

So sánh với mô phỏng bằng heap, hai cách cho cùng kết quả:

```mermaid
flowchart TD
    H["Heap: 2, 3, 3, 6"] --> S1["Lấy 2 → 3<br/>heap: 3, 3, 3, 6"]
    S1 --> S2["Lấy 3 → 4<br/>heap: 3, 3, 4, 6"]
    S2 --> P(["Tích = 3 × 3 × 4 × 6 = 216"])
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Bắt đầu `m = 1`, `prefix = a[0]`. Khi `m < n` và `a[m] × (m + 1) − (prefix + a[m]) ≤ k` thì cộng `a[m]` vào `prefix` và tăng `m`.
3. `total = prefix + k`, `base = total div m`, `extra = total mod m`.
4. Kết quả = `base^(m − extra) × (base + 1)^extra × a[m] × … × a[n−1]`, lấy modulo sau mỗi phép nhân.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần còn lại O(n + log k).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Mẫu tham lam "**luôn tăng phần tử nhỏ nhất**" xuất hiện mỗi khi muốn tích lớn nhất, hoặc muốn phân phối tài nguyên đều nhất.
- Mô phỏng từng bước bằng heap có thể thay bằng **"đổ nước" lên tiền tố đã sắp xếp**, tính hàng loạt trong O(1) mỗi bước.
- Lấy modulo sau **mỗi** phép nhân. Trong JS/TS, tích hai số dưới `10^9 + 7` vượt 2^53, nên phải dùng `BigInt` (hoặc nhân tách đôi) để không mất chính xác.

### Bài nâng cao gợi ý

- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234): cùng kỹ thuật "đổ nước" lên tiền tố để nâng giá trị nhỏ nhất, kết hợp liệt kê.
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838): chi phí nâng một đoạn đã sắp xếp lên bằng phần tử lớn nhất, dùng cửa sổ trượt.
- [1642. Furthest Building You Can Reach](11-tham-lam.md#p1642): tham lam với heap để phân phối tài nguyên có hạn.

### Bài liên quan (cùng tag)

- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Greedy, Heap (Priority Queue))
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p2274"></a>2274. Maximum Consecutive Floors Without Special Floors

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/) · [Lời giải 4 ngôn ngữ](../../medium/2274-maximum-consecutive-floors-without-special-floors/) · **[▶ Xem hoạt hình](../../medium/2274-maximum-consecutive-floors-without-special-floors/animation.html)**

### Bài toán hỏi gì

Các tầng từ `bottom` đến `top` được thuê, trong đó một số tầng (đều nằm trong khoảng này) được dành riêng làm tầng đặc biệt. Tìm số tầng liên tiếp nhiều nhất không chứa tầng đặc biệt nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxConsecutive(bottom: int, top: int, special: int[]) → int`

```text
bottom = 2, top = 9, special = [4, 6]
→ 3

bottom = 6, top = 8, special = [7, 6, 8]
→ 0

bottom = 1, top = 1, special = [1]
→ 0
```

### Giải thích ví dụ

Bỏ hai tầng đặc biệt 4 và 6, còn các đoạn tầng `2 đến 3` (2 tầng), `5` (1 tầng) và `7 đến 9` (3 tầng). Đoạn dài nhất có 3 tầng.

### Giới hạn

- `1 ≤ special.length ≤ 10⁵`
- `1 ≤ bottom ≤ special[i] ≤ top ≤ 10⁹`
- Các giá trị trong `special` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** đánh dấu từng tầng rồi đếm dãy dài nhất. Khoảng tầng có thể dài 10^9, không thể tạo mảng như vậy.
- **Đổi góc nhìn:** các tầng đặc biệt cắt khoảng `[bottom, top]` thành nhiều mảnh, đáp án là mảnh dài nhất. Ta chỉ cần làm việc với **các khoảng trống giữa các tầng đặc biệt**, không cần từng tầng.
- Muốn biết hai tầng đặc biệt nào kề nhau thì phải **sắp xếp**. Sau khi sắp xếp, có ba loại mảnh: trước tầng đặc biệt đầu tiên, giữa hai tầng đặc biệt kề nhau, và sau tầng đặc biệt cuối cùng.
- Đây là mẫu "sắp xếp rồi nhìn các phần tử kề nhau", rất phổ biến khi dữ liệu là các điểm trên trục số.

### Kiến thức cần có trước

- Sắp xếp mảng số nguyên (nhớ dùng so sánh số trong JS/TS, không để mặc định so sánh chuỗi).
- Đếm số nguyên trong một khoảng: từ `x + 1` đến `y - 1` có `y - x - 1` số.

### Ý tưởng và sơ đồ

Với `bottom = 2`, `top = 9`, `special = [4, 6]`:

```mermaid
flowchart LR
    B["bottom = 2"] --> G1["tầng 2..3<br/>4 - 2 = 2 tầng"]
    G1 --> S1["đặc biệt 4"]
    S1 --> G2["tầng 5<br/>6 - 4 - 1 = 1 tầng"]
    G2 --> S2["đặc biệt 6"]
    S2 --> G3["tầng 7..9<br/>9 - 6 = 3 tầng"]
    G3 --> R(["Đáp án 3"])
```

Ba công thức cho ba loại mảnh:

```mermaid
flowchart TD
    A["Sắp xếp special"] --> F["Mảnh đầu: special[0] - bottom"]
    A --> M["Mảnh giữa: special[i] - special[i-1] - 1"]
    A --> L["Mảnh cuối: top - special[k-1]"]
    F --> MAX(["Lấy giá trị lớn nhất"])
    M --> MAX
    L --> MAX
```

### Các bước giải

1. Sắp xếp `special`.
2. Khởi tạo `best = max(special[0] - bottom, top - special[k-1])`.
3. Với mỗi cặp kề nhau, cập nhật `best` bằng `special[i] - special[i-1] - 1`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(k log k) với `k` tầng đặc biệt.
- **Bộ nhớ:** O(k) cho bản sao đã sắp xếp (hoặc O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi miền giá trị rất lớn nhưng số điểm ít, hãy làm việc với các **khoảng giữa điểm** thay vì từng giá trị.
- Cẩn thận lệch một đơn vị: mảnh giữa trừ thêm 1, hai mảnh ở biên thì không (vì `bottom` và `top` được tính).
- Trong JS/TS, `sort()` mặc định so sánh chuỗi; luôn truyền hàm so sánh số.

### Bài nâng cao gợi ý

- [164. Maximum Gap](#p0164): khoảng cách lớn nhất giữa hai phần tử kề nhau sau sắp xếp, nhưng đòi hỏi thời gian tuyến tính bằng ý tưởng chia ngăn.
- [228. Summary Ranges](01-mang-va-bang-bam.md#p0228): gom các số liên tiếp thành khoảng, mặt còn lại của cùng mẫu "nhìn phần tử kề nhau".
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): sắp xếp các đoạn rồi xử lý đoạn kề nhau, khái quát của bài này.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p2386"></a>2386. Find the K-Sum of an Array

**Độ khó:** Khó · **Tag:** Array, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-k-sum-of-an-array/) · [Lời giải 4 ngôn ngữ](../../hard/2386-find-the-k-sum-of-an-array/) · **[▶ Xem hoạt hình](../../hard/2386-find-the-k-sum-of-an-array/animation.html)**

### Bài toán hỏi gì

Xét tổng của tất cả `2ⁿ` dãy con của một mảng số nguyên (dãy con rỗng có tổng 0). Sắp các tổng này giảm dần (giữ cả các giá trị trùng nhau) và trả về tổng đứng ở vị trí thứ `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kSum(nums: int[], k: int) → int`

```text
nums = [2, 4, -2], k = 5
→ 2

nums = [1, -2, 3, 4, -10, 12], k = 16
→ 10

nums = [5], k = 2
→ 0
```

### Giải thích ví dụ

Tám dãy con của `[2, 4, -2]` có tổng xếp giảm dần là 6, 4, 4, 2, 2, 0, 0, -2. Tổng đứng thứ 5 là 2: giá trị này xuất hiện hai lần, từ dãy con `[2]` và dãy con `[4, -2]`.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ min(2000, 2^n)`

### Cách nghĩ

- **Ngây thơ:** liệt kê `2ⁿ` tổng rồi sắp xếp: không thể với n = 10⁵. Nhưng `k ≤ 2000` nhỏ, gợi ý rằng ta chỉ cần sinh ra **k tổng lớn nhất** theo đúng thứ tự.
- **Bước 1: tổng lớn nhất.** Lấy mọi số dương: `maxSum`. Đây chắc chắn là tổng thứ nhất.
- **Bước 2: đổi sang "mất mát".** Mọi dãy con khác đều là `maxSum` trừ đi một lượng mất mát: **bỏ** một số dương `x` làm mất `x`, **thêm** một số âm `x` cũng làm mất `|x|`. Hai loại thao tác này hóa ra giống nhau: chọn một tập con của các giá trị `|x|` để trừ. Và mỗi dãy con ứng với **đúng một** tập con như vậy.
- Vậy bài toán trở thành: tìm **tổng tập con nhỏ thứ k** của mảng `c` = các `|x|` đã sắp xếp tăng, mọi phần tử không âm. Đáp án = `maxSum −` giá trị đó.
- **Bước 3: sinh tổng tập con theo thứ tự tăng.** Dùng min-heap với trạng thái `(tổng, i)` trong đó `i` là chỉ số lớn nhất đã dùng. Từ `(s, i)` sinh hai con:
  - **Thêm** `c[i+1]`: `(s + c[i+1], i+1)`.
  - **Thay** `c[i]` bằng `c[i+1]`: `(s − c[i] + c[i+1], i+1)`.
  Mỗi tập con khác rỗng được sinh ra **đúng một lần** (cây sinh không trùng lặp), và con luôn **không nhỏ hơn** cha vì `c` tăng dần. Do đó heap lấy ra các tổng theo đúng thứ tự tăng, giống Dijkstra trên một cây.
- Tập rỗng (tổng 0) là nhỏ nhất thứ nhất; ta đặt `(c[0], 0)` vào heap rồi lấy ra `k − 1` lần.

### Kiến thức cần có trước

- Hàng đợi ưu tiên (min-heap), như ở [215. Kth Largest Element in an Array](#p0215).
- Liệt kê tập con, như ở [78. Subsets](09-quay-lui.md#p0078).
- Kỹ thuật "sinh phần tử thứ k bằng heap" từ các trạng thái có thứ tự, như ở [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023).

### Ý tưởng và sơ đồ

Cây sinh tập con với `c = [a, b, c]` (sắp tăng). Mỗi nút là một tập con, hai cạnh là "thêm" và "thay":

```mermaid
flowchart TD
    R["{a}"] -- "thêm" --> AB["{a, b}"]
    R -- "thay" --> B["{b}"]
    AB -- "thêm" --> ABC["{a, b, c}"]
    AB -- "thay" --> AC["{a, c}"]
    B -- "thêm" --> BC["{b, c}"]
    B -- "thay" --> C["{c}"]
```

Đủ 7 tập con khác rỗng, không trùng lần nào. Ví dụ `nums = [2, 4, −2]`, `k = 5`: `maxSum = 6`, `c = [2, 2, 4]`.

```mermaid
flowchart LR
    S["Mất mát thứ 1: 0<br/>heap: (2, 0)"] --> P1["Lấy (2, 0)<br/>thêm (4, 1), (2, 1)"]
    P1 --> P2["Lấy (2, 1)<br/>thêm (6, 2), (4, 2)"]
    P2 --> P3["Lấy (4, 1)<br/>thêm (8, 2), (6, 2)"]
    P3 --> P4["Lấy (4, 2)<br/>mất mát thứ 5 = 4"]
    P4 --> R(["6 − 4 = 2"])
```

Các mất mát theo thứ tự: 0, 2, 2, 4, 4, ... nên tổng thứ 5 là `6 − 4 = 2`.

### Các bước giải

1. Tính `maxSum` = tổng các số dương; tạo `c` = trị tuyệt đối đã sắp tăng.
2. Đẩy `(c[0], 0)` vào min-heap; đặt `loss = 0`.
3. Lặp `k − 1` lần: lấy `(s, i)`, gán `loss = s`; nếu `i + 1 < n` thì đẩy `(s + c[i+1], i+1)` và `(s − c[i] + c[i+1], i+1)`.
4. Trả về `maxSum − loss` (dùng số 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n + k log k): sắp xếp một lần, mỗi lần lấy ra đẩy tối đa hai phần tử.
- **Bộ nhớ:** O(n + k).

### Sau bài này bạn nên biết

- **Biến đổi bài toán:** "k tổng lớn nhất có số âm" thành "k tổng nhỏ nhất của các số không âm" nhờ đổi sang mất mát so với cực đại.
- Mẫu **thêm / thay phần tử cuối** sinh mọi tập con của mảng đã sắp xếp theo thứ tự tăng, không trùng lặp.
- Khi `k` nhỏ còn không gian lớn, hãy **sinh lười** bằng heap thay vì liệt kê hết.
- Bẫy: tổng tới 10¹⁴ nên phải dùng 64 bit; nhớ tập rỗng là phần tử thứ nhất nên chỉ lấy ra `k − 1` lần.

### Bài nâng cao gợi ý

- [373. Find K Pairs with Smallest Sums](#p0373): sinh k cặp nhỏ nhất bằng heap, mỗi trạng thái sinh trạng thái kế tiếp.
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): heap trên nhiều dãy đã sắp xếp.
- [1439. Find the Kth Smallest Sum of a Matrix With Sorted Rows](08-tim-kiem-nhi-phan.md#p1439): tổng nhỏ thứ k khi chọn một phần tử mỗi hàng.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](#p0215) (Array, Heap (Priority Queue), Sorting)
- [218. The Skyline Problem](#p0218) (Array, Heap (Priority Queue), Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Heap (Priority Queue), Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Sorting)
- [502. IPO](11-tham-lam.md#p0502) (Array, Heap (Priority Queue), Sorting)

---

## <a id="p2402"></a>2402. Meeting Rooms III

**Độ khó:** Khó · **Tag:** Array, Hash Table, Sorting, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/meeting-rooms-iii/) · [Lời giải 4 ngôn ngữ](../../hard/2402-meeting-rooms-iii/) · **[▶ Xem hoạt hình](../../hard/2402-meeting-rooms-iii/animation.html)**

### Bài toán hỏi gì

Có `n` phòng họp đánh số `0..n-1` và một danh sách cuộc họp (mỗi cuộc có giờ bắt đầu riêng). Cuộc họp nào bắt đầu trước được xếp trước: vào phòng trống có số nhỏ nhất; nếu không còn phòng trống thì phải chờ phòng xong sớm nhất (hòa thì phòng số nhỏ hơn) và giữ nguyên thời lượng của nó. Hỏi phòng nào tổ chức nhiều cuộc họp nhất, hòa thì lấy phòng số nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mostBooked(n: int, meetings: int[][]) → int`

```text
n = 2, meetings = [[0, 10], [1, 5], [2, 7], [3, 4]]
→ 0

n = 3, meetings = [[1, 20], [2, 10], [3, 5], [4, 9], [6, 8]]
→ 1

n = 1, meetings = [[5, 6]]
→ 0
```

### Giải thích ví dụ

Cuộc `[0, 10]` vào phòng 0, cuộc `[1, 5]` vào phòng 1. Cuộc `[2, 7]` chờ tới giờ 5 rồi dùng phòng 1 từ 5 đến 10. Cuộc `[3, 4]` chờ tới giờ 10, khi cả hai phòng cùng trống, và vào phòng 0. Mỗi phòng có 2 cuộc họp, hòa nhau nên trả về phòng 0.

### Giới hạn

- `1 ≤ n ≤ 100`
- `1 ≤ meetings.length ≤ 10⁵`
- `meetings[i].length = 2`
- `0 ≤ start_i < end_i ≤ 5·10⁵`
- Các giá trị `start_i` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với mỗi cuộc họp, duyệt cả `n` phòng để tìm phòng trống số nhỏ nhất, hoặc phòng kết thúc sớm nhất. Mỗi cuộc họp tốn O(n), tổng O(m·n). Với `n` nhỏ (đề cho tới 100) cách này vẫn chạy, nhưng nó che mất cấu trúc thật của bài.
- **Câu hỏi then chốt:** luật xếp phòng chỉ hỏi hai câu, lặp đi lặp lại: *"phòng trống nào có số nhỏ nhất?"* và *"phòng bận nào xong sớm nhất?"*. Hai câu "nhỏ nhất theo một tiêu chí, trong một tập liên tục thay đổi" chính là việc của **hàng đợi ưu tiên (heap)**.
- Vì vậy dùng **hai heap**: `free` chứa số phòng trống, `busy` chứa cặp `(giờ kết thúc, số phòng)`. Thứ tự cặp tự động xử lý luật hòa: cùng giờ kết thúc thì phòng số nhỏ ra trước.
- **Chuyển phòng giữa hai heap:** trước khi xếp cuộc họp bắt đầu lúc `s`, mọi phòng bận có giờ kết thúc `≤ s` đã rảnh, nên chuyển chúng sang `free`. Chú ý dấu `≤`: phòng xong đúng lúc `s` được dùng ngay.
- **Khi phải chờ:** không cần mô phỏng thời gian trôi. Chỉ cần lấy phòng xong sớm nhất ra, cuộc họp bắt đầu đúng lúc phòng đó xong, nên giờ kết thúc mới là `finish + (end − start)`.
- **Bẫy tràn số:** độ trễ cộng dồn. Tới 10⁵ cuộc họp, mỗi cuộc dài tới gần 5·10⁵, giờ kết thúc có thể lên khoảng 5·10¹⁰, vượt `int` 32 bit. Trong C# phải dùng `long`; ca kiểm thử cuối được dựng để bản dùng `int` chọn sai phòng.

### Kiến thức cần có trước

- Heap / hàng đợi ưu tiên và so sánh theo cặp (tuple).
- Sắp xếp khoảng theo điểm bắt đầu, như [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).
- Ý tưởng "sự kiện theo thời gian" (sweep line) trong mô phỏng.

### Ý tưởng và sơ đồ

Quyết định cho mỗi cuộc họp `[start, end)`:

```mermaid
flowchart TD
    M["Cuộc họp tiếp theo [start, end)"] --> R["Chuyển mọi phòng trong busy có<br/>giờ kết thúc ≤ start sang free"]
    R --> Q{"free còn phòng?"}
    Q -- "Có" --> A["room = phòng số nhỏ nhất trong free<br/>đẩy (end, room) vào busy"]
    Q -- "Không" --> B["(finish, room) = phòng xong sớm nhất<br/>đẩy (finish + end − start, room) vào busy"]
    A --> C["count[room] += 1"]
    B --> C
    C --> M
```

Lần theo ví dụ `n = 2`, các cuộc họp `[0,10], [1,5], [2,7], [3,4]`:

```mermaid
flowchart LR
    S0["[0,10]: free = {0,1}<br/>vào phòng 0, xong lúc 10"] --> S1["[1,5]: free = {1}<br/>vào phòng 1, xong lúc 5"]
    S1 --> S2["[2,7]: hết phòng<br/>chờ phòng 1 (xong 5)<br/>chạy 5 → 10"]
    S2 --> S3["[3,4]: hết phòng<br/>busy = (10,0), (10,1)<br/>hòa → phòng 0, chạy 10 → 11"]
    S3 --> E(["Đếm: phòng 0 = 2, phòng 1 = 2<br/>hòa → đáp án 0"])
```

Bước cuối cho thấy vì sao cặp `(giờ kết thúc, số phòng)` quan trọng: hai phòng cùng xong lúc 10, heap trả về phòng 0 trước.

### Các bước giải

1. Sắp xếp cuộc họp theo giờ bắt đầu.
2. Đưa `0..n-1` vào heap `free`; heap `busy` rỗng; mảng `count` toàn 0.
3. Với mỗi cuộc họp `[start, end]`:
   1. Trong khi đỉnh `busy` có giờ kết thúc `≤ start`, lấy ra và đẩy số phòng vào `free`.
   2. Nếu `free` khác rỗng: lấy phòng nhỏ nhất, đẩy `(end, room)` vào `busy`.
   3. Ngược lại: lấy `(finish, room)` từ `busy`, đẩy `(finish + end − start, room)` trở lại.
   4. Tăng `count[room]`.
4. Trả về phòng có `count` lớn nhất, hòa thì số nhỏ nhất.

### Độ phức tạp

- **Thời gian:** O(m log m + m log n): sắp xếp, rồi mỗi cuộc họp chỉ gây một số hằng lần thao tác heap (mỗi lần phòng rời `busy` sang `free` đều ứng với một lần nó được xếp vào trước đó).
- **Bộ nhớ:** O(n + m) cho hai heap, mảng đếm và bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Khi luật chọn là "nhỏ nhất theo tiêu chí X trong một tập luôn biến đổi", hãy nghĩ ngay tới heap; khi có **hai** tập (rảnh / bận) thì thường là **hai heap** và chuyển phần tử qua lại.
- Mã hóa luật hòa vào khóa so sánh (`(giờ, số phòng)`) giúp tránh các nhánh `if` dễ sai.
- Không cần mô phỏng từng đơn vị thời gian: nhảy thẳng tới sự kiện tiếp theo (phòng xong sớm nhất).
- Luôn ước lượng giá trị lớn nhất của các đại lượng **cộng dồn**: ở đây giờ kết thúc vượt 2³¹ dù mọi số trong đầu vào đều nhỏ.
- Cẩn thận ranh giới `≤` hay `<`: khoảng nửa mở `[start, end)` nghĩa là phòng xong lúc `t` dùng được cho cuộc họp bắt đầu lúc `t`.

### Bài nâng cao gợi ý

- [253. Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/): bài gốc của chuỗi, đếm số phòng tối thiểu, cũng dùng heap giờ kết thúc.
- [1882. Process Tasks Using Servers](#p1882): cùng khuôn hai heap rảnh / bận, khóa so sánh có thêm trọng số máy chủ.
- [1942. The Number of the Smallest Unoccupied Chair](#p1942): hai heap ghế trống / ghế đang dùng, hỏi ghế của một người cụ thể.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): sự kiện lên / xuống xe theo thời gian, luyện tư duy sweep line.

### Bài liên quan (cùng tag)

- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [2593. Find Score of an Array After Marking All Elements](#p2593) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [3080. Mark Elements on Array by Performing Queries](01-mang-va-bang-bam.md#p3080) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [4065. Rearrange Array by Removing Distinct Values](#p4065) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Hash Table, Heap (Priority Queue), Sorting)

---

## <a id="p2406"></a>2406. Divide Intervals Into Minimum Number of Groups

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue), Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/) · [Lời giải 4 ngôn ngữ](../../medium/2406-divide-intervals-into-minimum-number-of-groups/) · **[▶ Xem hoạt hình](../../medium/2406-divide-intervals-into-minimum-number-of-groups/animation.html)**

### Bài toán hỏi gì

Cho các đoạn số nguyên **đóng** `[left, right]`. Xếp chúng vào ít nhóm nhất sao cho trong cùng một nhóm không có hai đoạn nào giao nhau (chạm nhau ở một đầu mút cũng tính là giao). Trả về số nhóm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minGroups(intervals: int[][]) → int`

```text
intervals = [[5, 10], [6, 8], [1, 5], [2, 3], [1, 10]]
→ 3

intervals = [[1, 3], [5, 6], [8, 10], [11, 13]]
→ 1

intervals = [[1, 1]]
→ 1
```

### Giải thích ví dụ

Có thể xếp thành 3 nhóm: `[1, 5]` với `[6, 8]`, `[2, 3]` với `[5, 10]`, và `[1, 10]` một mình. Không thể ít hơn, vì ba đoạn `[5, 10]`, `[6, 8]`, `[1, 10]` đều chứa số 6 nên phải ở ba nhóm khác nhau.

### Giới hạn

- `1 ≤ intervals.length ≤ 10⁵`
- `intervals[i].length = 2`
- `1 ≤ left_i ≤ right_i ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** xếp từng đoạn vào nhóm đầu tiên còn chỗ, kiểm tra mọi nhóm: O(n · số nhóm), có thể tới O(n²).
- **Cận dưới tự nhiên:** nếu có một điểm `t` nằm trong `k` đoạn cùng lúc, thì `k` đoạn đó đôi một giao nhau, nên cần ít nhất `k` nhóm. Vậy đáp án ≥ **độ phủ lớn nhất** tại một điểm.
- **Cận trên đạt được:** xét đoạn theo thứ tự đầu mút trái tăng dần, mỗi đoạn mới vào một nhóm đã "rảnh" (đoạn cuối của nhóm kết thúc trước nó), nếu không có thì mở nhóm mới. Mở nhóm mới chỉ xảy ra khi mọi nhóm đều đang bận tại điểm bắt đầu, tức độ phủ tại đó bằng số nhóm. Vậy số nhóm = độ phủ lớn nhất. Đây chính là bài "số phòng họp tối thiểu".
- **Đếm độ phủ nhanh:** không cần biết nhóm nào rảnh, chỉ cần biết **có** nhóm rảnh hay không. Sắp xếp riêng các điểm bắt đầu và các điểm kết thúc; con trỏ `j` chỉ vào điểm kết thúc sớm nhất chưa được "tái sử dụng". Nếu `ends[j] < start` thì có một nhóm đã xong, dùng lại nó; ngược lại mở nhóm mới.
- **Bẫy đầu mút:** đoạn đóng nên `[1, 5]` và `[5, 10]` giao nhau. Điều kiện tái sử dụng phải là `<` nghiêm ngặt, không phải `<=`.
- Cách khác tương đương: min-heap chứa điểm kết thúc của các nhóm; hoặc mảng hiệu (difference array) cộng +1 tại `left`, −1 tại `right + 1` rồi lấy tiền tố lớn nhất.

### Kiến thức cần có trước

- Sắp xếp và hai con trỏ.
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): làm việc với đoạn sau khi sắp xếp theo đầu mút.
- Ý tưởng quét sự kiện (sweep line).

### Ý tưởng và sơ đồ

Với các đoạn `[5,10], [6,8], [1,5], [2,3], [1,10]`: starts = `1, 1, 2, 5, 6`, ends = `3, 5, 8, 10, 10`.

```mermaid
flowchart TD
    A["start 1: ends[0] = 3 không < 1<br/>mở nhóm → 1"] --> B["start 1: 3 không < 1<br/>mở nhóm → 2"]
    B --> C["start 2: 3 không < 2<br/>mở nhóm → 3"]
    C --> D["start 5: 3 < 5<br/>dùng lại, j = 1"]
    D --> E["start 6: ends[1] = 5 < 6<br/>dùng lại, j = 2"]
    E --> R(["3 nhóm"])
```

Quy tắc tại mỗi điểm bắt đầu:

```mermaid
flowchart LR
    S["Điểm bắt đầu s"] --> Q{"ends[j] < s?"}
    Q -- "Có: một nhóm đã xong" --> R1["j++ (dùng lại nhóm)"]
    Q -- "Không: mọi nhóm đang bận" --> R2["groups++"]
```

### Các bước giải

1. Tách và sắp xếp riêng mảng `starts` và mảng `ends`.
2. `groups = 0`, `j = 0`.
3. Với mỗi `s` trong `starts` (tăng dần): nếu `ends[j] < s` thì `j++`, ngược lại `groups++`.
4. Trả về `groups`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần quét O(n).
- **Bộ nhớ:** O(n) cho hai mảng đã sắp xếp.

### Sau bài này bạn nên biết

- **Số nhóm tối thiểu = độ phủ lớn nhất**: một cặp cận dưới/cận trên khớp nhau là cách chứng minh tham lam rất gọn.
- Sắp xếp riêng đầu và cuối đoạn là được, vì ta chỉ cần **số lượng** chứ không cần biết đoạn nào thuộc nhóm nào.
- Luôn hỏi: đoạn đóng hay nửa mở? Một dấu `<` thay vì `<=` quyết định đúng sai.

### Bài nâng cao gợi ý

- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): tham lam theo đầu mút phải để bỏ ít đoạn nhất.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): cùng ý tưởng độ phủ, kiểm tra bằng mảng hiệu.
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732): độ phủ lớn nhất khi các đoạn được thêm dần.
- [2402. Meeting Rooms III](#p2402): phân phòng bằng hai heap, theo dõi cả thời gian trễ.

### Bài liên quan (cùng tag)

- [3362. Zero Array Transformation III](11-tham-lam.md#p3362) (Array, Greedy, Heap (Priority Queue), Prefix Sum, Sorting, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Greedy, Prefix Sum, Sorting, Two Pointers)
- [3645. Maximum Total from Optimal Activation Order](02-hai-con-tro.md#p3645) (Array, Greedy, Heap (Priority Queue), Sorting, Two Pointers)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting, Two Pointers)
- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p2418"></a>2418. Sort the People

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-the-people/) · [Lời giải 4 ngôn ngữ](../../easy/2418-sort-the-people/) · **[▶ Xem hoạt hình](../../easy/2418-sort-the-people/animation.html)**

### Bài toán hỏi gì

Có hai mảng song song: tên và chiều cao của từng người (các chiều cao khác nhau). Trả về danh sách tên xếp từ người cao nhất đến người thấp nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortPeople(names: string[], heights: int[]) → string[]`

```text
names = ["Mary", "John", "Emma"], heights = [180, 165, 170]
→ ["Mary", "Emma", "John"]

names = ["Alice", "Bob", "Bob"], heights = [155, 185, 150]
→ ["Bob", "Alice", "Bob"]

names = ["Solo"], heights = [100]
→ ["Solo"]
```

### Giải thích ví dụ

Mary cao nhất với 180, tiếp theo là Emma với 170, thấp nhất là John với 165. Vì vậy thứ tự tên là Mary, Emma, John.

### Giới hạn

- `n = names.length = heights.length`
- `1 ≤ n ≤ 10³`
- `1 ≤ names[i].length ≤ 20`
- `1 ≤ heights[i] ≤ 10⁵`
- `names[i]` gồm chữ cái tiếng Anh viết thường và viết hoa
- Các giá trị trong `heights` đôi một khác nhau

### Cách nghĩ

- Thứ tự cần sắp là theo **chiều cao**, nhưng thứ cần trả về là **tên**. Vấn đề chính là giữ liên kết giữa hai mảng khi sắp xếp.
- **Cách sai dễ mắc:** sắp riêng mảng chiều cao rồi tra ngược tên bằng cách tìm theo tên hoặc dựng bảng băm từ tên sang chiều cao. Tên có thể **trùng nhau** (ví dụ hai người tên `"Bob"`), nên bảng băm theo tên sẽ ghi đè và làm mất người.
- **Câu hỏi then chốt:** thứ gì gắn duy nhất với mỗi người? Chính là **chỉ số** `i`. Sắp xếp danh sách chỉ số `0..n-1` theo `heights[i]` giảm dần, rồi đọc `names[i]` theo thứ tự đó.
- Cách tương đương: tạo các cặp `(chiều cao, tên)` và sắp xếp. Vì chiều cao khác nhau nên không bao giờ phải so sánh đến tên.
- Bảng băm từ **chiều cao** sang tên cũng đúng (chiều cao là duy nhất), nhưng sắp chỉ số tổng quát hơn: vẫn chạy nếu đề cho phép chiều cao trùng.

### Kiến thức cần có trước

- Sắp xếp với hàm so sánh tùy biến (`key` trong Python, `sort((a, b) => ...)` trong JS/TS, `Array.Sort` với `Comparison` trong C#).
- Ý tưởng "sắp xếp gián tiếp" qua chỉ số.

### Ý tưởng và sơ đồ

Với tên `["Mary", "John", "Emma"]` và chiều cao `[180, 165, 170]`:

```mermaid
flowchart LR
    I["Chỉ số [0, 1, 2]"] --> S["Sắp theo chiều cao giảm dần<br/>180, 170, 165"]
    S --> O["Thứ tự chỉ số [0, 2, 1]"]
    O --> N(["Tên: Mary, Emma, John"])
```

Vì sao không tra theo tên:

```mermaid
flowchart TD
    Q{"Dùng gì làm khóa<br/>để giữ liên kết?"} -- "Tên" --> X["Hỏng khi tên trùng<br/>(hai người Bob)"]
    Q -- "Chỉ số" --> OK["Luôn duy nhất,<br/>đúng trong mọi trường hợp"]
```

### Các bước giải

1. Tạo danh sách chỉ số `0..n-1`.
2. Sắp xếp danh sách đó sao cho `heights[i]` lớn hơn đứng trước.
3. Trả về `names[i]` theo thứ tự chỉ số đã sắp.

### Độ phức tạp

- **Thời gian:** O(n log n) cho phép sắp xếp.
- **Bộ nhớ:** O(n) cho danh sách chỉ số.

### Sau bài này bạn nên biết

- Khi sắp xếp dữ liệu nằm ở **nhiều mảng song song**, hãy sắp **chỉ số** (hoặc sắp các bộ ghép), đừng sắp từng mảng riêng.
- Đừng dùng một trường có thể trùng (như tên) làm khóa tra cứu.
- Với JS/TS, hàm so sánh `b - a` cho thứ tự giảm dần; quên hàm so sánh thì `sort` sẽ so theo chuỗi.

### Bài nâng cao gợi ý

- [451. Sort Characters By Frequency](#p0451): sắp theo một đại lượng phụ (tần suất) rồi dựng kết quả.
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): sắp với khóa hai tầng, có xử lý trường hợp bằng nhau.
- [2191. Sort the Jumbled Numbers](#p2191): sắp theo một giá trị được biến đổi, cần giữ thứ tự ổn định.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, Sorting, String)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Hash Table, Sorting, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Hash Table, Sorting, String)

---

## <a id="p2456"></a>2456. Most Popular Video Creator

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/most-popular-video-creator/) · [Lời giải 4 ngôn ngữ](../../medium/2456-most-popular-video-creator/) · **[▶ Xem hoạt hình](../../medium/2456-most-popular-video-creator/animation.html)**

### Bài toán hỏi gì

Mỗi video có người tạo, mã video và số lượt xem. Độ nổi tiếng của một người tạo là tổng lượt xem của mọi video của họ. Trả về mọi người tạo có độ nổi tiếng cao nhất, mỗi người kèm mã video được xem nhiều nhất của họ (nếu hòa lượt xem thì lấy mã nhỏ nhất theo thứ tự từ điển). Thứ tự các cặp trong kết quả tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mostPopularCreator(creators: string[], ids: string[], views: int[]) → string[][]`

```text
creators = ["alice", "bob", "alice", "chris"]
ids = ["one", "two", "three", "four"]
views = [5, 10, 5, 4]
→ [["alice", "one"], ["bob", "two"]]

creators = ["alice", "alice", "alice"]
ids = ["a", "b", "c"]
views = [1, 2, 2]
→ [["alice", "b"]]

creators = ["solo"], ids = ["x"], views = [0]
→ [["solo", "x"]]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Alice có `5 + 5 = 10` lượt xem, Bob có 10, Chris có 4, nên Alice và Bob cùng nổi tiếng nhất. Hai video `"one"` và `"three"` của Alice hòa 5 lượt, chọn `"one"` vì đứng trước theo thứ tự từ điển. Bob chỉ có video `"two"`.

### Giới hạn

- `n = creators.length = ids.length = views.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ creators[i].length, ids[i].length ≤ 5`
- `creators[i]` và `ids[i]` chỉ gồm chữ cái tiếng Anh viết thường
- `0 ≤ views[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi người tạo, duyệt lại toàn bộ danh sách để cộng lượt xem và tìm video tốt nhất: O(n · số người tạo), có thể O(n²).
- **Tách bài thành hai câu hỏi độc lập về mỗi người tạo:** (1) tổng lượt xem là bao nhiêu, (2) video tốt nhất là video nào. Cả hai đều là **gộp theo nhóm** (group by): một lần duyệt, một hash map cho mỗi câu hỏi.
- **Tổng** là phép cộng dồn bình thường. **Video tốt nhất** là phép "lấy cực đại có luật hòa": video mới thay video cũ khi lượt xem lớn hơn, **hoặc** lượt xem bằng nhau và mã nhỏ hơn. Không cần sắp xếp; so sánh ngay khi duyệt là đủ.
- Sau khi duyệt xong, tìm tổng lớn nhất rồi lọc những người đạt đúng tổng đó. Có thể nhiều người cùng đạt, nên kết quả là danh sách.
- **Bẫy tràn số:** tối đa 10⁵ video, mỗi video tới 10⁵ lượt xem, tổng một người có thể tới 10¹⁰, vượt `int` 32 bit. C# phải cộng vào `long`; ca kiểm thử cuối có một người đạt 3·10⁹ lượt, bản dùng `int` sẽ bị âm và chọn sai người. JavaScript dùng số thực 64 bit, chính xác tới 2⁵³ nên an toàn.
- **So sánh chuỗi:** "thứ tự từ điển" ở đây là so từng ký tự. Trong C# dùng `string.CompareOrdinal` thay vì so sánh theo văn hóa (culture) mặc định.

### Kiến thức cần có trước

- Hash map để gộp theo khóa, như [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) gom các từ theo nhóm.
- So sánh theo nhiều tiêu chí (lượt xem giảm dần, mã tăng dần).
- Ước lượng giới hạn tổng để chọn kiểu số nguyên.

### Ý tưởng và sơ đồ

Lần theo ví dụ: người tạo `alice, bob, alice, chris`, mã `one, two, three, four`, lượt xem `5, 10, 5, 4`.

```mermaid
flowchart LR
    V1["alice, one, 5"] --> A["alice<br/>tổng = 10<br/>tốt nhất = (5, 'one')"]
    V3["alice, three, 5<br/>hòa 5 lượt, 'three' > 'one'<br/>→ giữ 'one'"] --> A
    V2["bob, two, 10"] --> B["bob<br/>tổng = 10<br/>tốt nhất = (10, 'two')"]
    V4["chris, four, 4"] --> C["chris<br/>tổng = 4"]
    A --> R(["tổng lớn nhất = 10<br/>kết quả: [alice, one], [bob, two]"])
    B --> R
```

Luật cập nhật video tốt nhất của một người tạo:

```mermaid
flowchart TD
    N["Video mới (id, v) của người c"] --> Q1{"c chưa có video tốt nhất?"}
    Q1 -- "Đúng" --> U["best[c] = (v, id)"]
    Q1 -- "Sai" --> Q2{"v > best.views?"}
    Q2 -- "Đúng" --> U
    Q2 -- "Sai" --> Q3{"v = best.views và id < best.id?"}
    Q3 -- "Đúng" --> U
    Q3 -- "Sai" --> K["Giữ nguyên"]
```

### Các bước giải

1. Duyệt từng video `(c, id, v)`:
   1. `total[c] += v`.
   2. Cập nhật `best[c]` theo luật ở sơ đồ.
2. `top = max(total)`.
3. Với mỗi người `c` có `total[c] = top`, thêm `[c, best[c].id]` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n · L) với L là độ dài chuỗi dài nhất (băm và so sánh chuỗi), tức tuyến tính theo kích thước đầu vào.
- **Bộ nhớ:** O(số người tạo) cho hai hash map.

### Sau bài này bạn nên biết

- Mẫu **group by + aggregate**: một lần duyệt, mỗi đại lượng cần tính là một map (tổng, cực đại, đếm...).
- Luật hòa nhiều tiêu chí nên viết thành một điều kiện so sánh rõ ràng, tránh sắp xếp không cần thiết.
- Luôn kiểm tra giới hạn của **tổng**, không chỉ của từng phần tử.
- Khi đề nói "thứ tự tùy ý", đừng tốn công sắp xếp kết quả; bộ kiểm thử ở đây so sánh không theo thứ tự.

### Bài nâng cao gợi ý

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049): gom nhóm bằng hash map theo một khóa chuẩn hóa.
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): đếm theo nhóm rồi chọn k nhóm lớn nhất bằng heap hoặc bucket.
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692): đếm theo nhóm với luật hòa theo thứ tự từ điển, giống bài này.
- [2353. Design a Food Rating System](15-thiet-ke-cau-truc-du-lieu.md#p2353): cực đại theo nhóm có luật hòa từ điển, nhưng giá trị thay đổi liên tục nên cần heap.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, Heap (Priority Queue), Sorting, String)
- [2512. Reward Top K Students](01-mang-va-bang-bam.md#p2512) (Array, Hash Table, Heap (Priority Queue), Sorting, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting, String)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), Sorting, String)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [451. Sort Characters By Frequency](#p0451) (Hash Table, Heap (Priority Queue), Sorting, String)

---

## <a id="p2462"></a>2462. Total Cost to Hire K Workers

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/total-cost-to-hire-k-workers/) · [Lời giải 4 ngôn ngữ](../../medium/2462-total-cost-to-hire-k-workers/) · **[▶ Xem hoạt hình](../../medium/2462-total-cost-to-hire-k-workers/animation.html)**

### Bài toán hỏi gì

Các ứng viên xếp thành một hàng, mỗi người có một chi phí thuê. Ta thuê `k` người qua `k` vòng; ở mỗi vòng chỉ được chọn trong `candidates` người **đầu hàng** và `candidates` người **cuối hàng** còn lại, lấy người rẻ nhất (hòa thì người có chỉ số nhỏ hơn) rồi đưa họ ra khỏi hàng. Tính tổng chi phí.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `totalCost(costs: int[], k: int, candidates: int) → int`

```text
costs = [17, 12, 10, 2, 7, 2, 11, 20, 8], k = 3, candidates = 4
→ 11

costs = [1, 2, 4, 1], k = 3, candidates = 3
→ 4

costs = [5], k = 1, candidates = 1
→ 5
```

### Giải thích ví dụ

Vòng 1 chọn người giá 2 ở chỉ số 3 (hòa với người giá 2 ở chỉ số 5 nhưng chỉ số nhỏ hơn). Vòng 2 chọn người giá 2 còn lại. Vòng 3 bốn người đầu hàng là 17, 12, 10, 7 nên người rẻ nhất có giá 7. Tổng là `2 + 2 + 7 = 11`.

### Giới hạn

- `1 ≤ costs.length ≤ 10⁵`
- `1 ≤ costs[i] ≤ 10⁵`
- `1 ≤ k, candidates ≤ costs.length`

### Cách nghĩ

- **Ngây thơ:** mỗi vòng quét lại `2·candidates` người ở hai đầu để tìm người rẻ nhất, rồi xóa khỏi mảng: O(k·candidates) cộng chi phí xóa, có thể tới 10¹⁰.
- **Quan sát:** từ vòng này sang vòng sau, tập ứng viên chỉ thay đổi **một người ra, tối đa một người vào**: người vừa được thuê rời đi, và người kế tiếp **ở cùng phía** bước vào vùng được chọn. Một tập liên tục thêm và lấy phần tử nhỏ nhất: đó là việc của **min-heap**.
- **Hai con trỏ** `lo` và `hi` đánh dấu người chưa vào vùng chọn kế tiếp ở bên trái và bên phải. Khi `lo > hi`, mọi người còn lại đều đã nằm trong heap, ta không thêm ai nữa. Đây là trường hợp hai vùng chồng lên nhau, cần xử lý cẩn thận để không đưa một người vào heap hai lần.
- **Biết người vừa thuê thuộc phía nào?** Người bên trái luôn có chỉ số `< lo`, người bên phải có chỉ số `> hi`. Nhìn chỉ số là biết cần bổ sung từ phía nào.
- **Luật hòa:** sắp heap theo cặp `(chi phí, chỉ số)` là tự động đúng luật "chỉ số nhỏ hơn thắng", nên chỉ cần **một** heap thay vì hai.

### Kiến thức cần có trước

- Hàng đợi ưu tiên: `heapq` trong Python, `PriorityQueue` trong C#, tự cài heap nhị phân trong JS/TS.
- So sánh theo cặp (chi phí trước, chỉ số sau).
- Kỹ thuật hai con trỏ tiến từ hai đầu: [11. Container With Most Water](02-hai-con-tro.md#p0011).

### Ý tưởng và sơ đồ

Ví dụ `costs = [17, 12, 10, 2, 7, 2, 11, 20, 8]`, `k = 3`, `candidates = 4`. Ban đầu heap chứa chỉ số 0..3 (trái) và 5..8 (phải), `lo = 4`, `hi = 4`.

```mermaid
flowchart TD
    R1["Vòng 1: rẻ nhất (2, chỉ số 3)<br/>tổng = 2<br/>3 < lo nên thêm chỉ số 4, lo = 5"] --> R2["Vòng 2: rẻ nhất (2, chỉ số 5)<br/>tổng = 4<br/>lo > hi: không thêm ai"]
    R2 --> R3["Vòng 3: rẻ nhất (7, chỉ số 4)<br/>tổng = 11"]
    R3 --> A(["Đáp án 11"])
```

Quy trình mỗi vòng:

```mermaid
flowchart TD
    P["Lấy (c, i) nhỏ nhất khỏi heap<br/>total += c"] --> Q{"lo ≤ hi?"}
    Q -- "Không" --> N["Không bổ sung"]
    Q -- "Có" --> S{"i < lo?"}
    S -- "Có, bên trái" --> L["Đẩy (costs[lo], lo)<br/>lo += 1"]
    S -- "Không, bên phải" --> H["Đẩy (costs[hi], hi)<br/>hi −= 1"]
```

### Các bước giải

1. Đẩy tối đa `candidates` người từ trái (tăng `lo`), rồi tối đa `candidates` người từ phải (giảm `hi`), luôn giữ `lo ≤ hi` trước mỗi lần đẩy.
2. Lặp `k` lần: lấy cặp `(chi phí, chỉ số)` nhỏ nhất, cộng vào tổng.
3. Nếu còn người chưa vào heap (`lo ≤ hi`), bổ sung từ phía của người vừa thuê.
4. Trả về tổng (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O((candidates + k) · log candidates): mỗi thao tác heap trên tối đa `2·candidates` phần tử.
- **Bộ nhớ:** O(candidates) cho heap.

### Sau bài này bạn nên biết

- Khi "tập ứng viên" chỉ thay đổi từng chút một mỗi vòng, hãy duy trì nó bằng **heap** thay vì quét lại.
- Mã hóa luật hòa vào **khóa so sánh** (`(chi phí, chỉ số)`) giúp gộp nhiều heap thành một.
- Cẩn thận khi hai vùng ở hai đầu **chồng lên nhau**: dùng hai con trỏ và điều kiện `lo ≤ hi` để mỗi người chỉ vào heap một lần.
- Tổng có thể tới 10⁵ · 10⁵ = 10¹⁰: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857): thuê `k` người với ràng buộc tỉ lệ lương, cũng dùng heap.
- [1834. Single-Threaded CPU](#p1834): mô phỏng theo vòng với heap và luật hòa theo chỉ số.
- [502. IPO](11-tham-lam.md#p0502): lần lượt mở rộng tập ứng viên và chọn tốt nhất bằng heap.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): dùng heap để luôn lấy phần tử nhỏ nhất từ nhiều nguồn.

### Bài liên quan (cùng tag)

- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Heap (Priority Queue), Two Pointers)
- [786. K-th Smallest Prime Fraction](02-hai-con-tro.md#p0786) (Array, Heap (Priority Queue), Two Pointers)
- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Simulation, Two Pointers)
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation)
- [1606. Find Servers That Handled Most Number of Requests](#p1606) (Array, Heap (Priority Queue), Simulation)
- [1801. Number of Orders in the Backlog](#p1801) (Array, Heap (Priority Queue), Simulation)

---

## <a id="p2500"></a>2500. Delete Greatest Value in Each Row

**Độ khó:** Dễ · **Tag:** Array, Sorting, Heap (Priority Queue), Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-greatest-value-in-each-row/) · [Lời giải 4 ngôn ngữ](../../easy/2500-delete-greatest-value-in-each-row/) · **[▶ Xem hoạt hình](../../easy/2500-delete-greatest-value-in-each-row/animation.html)**

### Bài toán hỏi gì

Cho một lưới số nguyên dương. Mỗi lượt, xóa phần tử lớn nhất của **mỗi hàng**, rồi cộng phần tử lớn nhất trong số vừa xóa vào điểm. Lặp tới khi lưới rỗng và trả về tổng điểm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deleteGreatestValue(grid: int[][]) → int`

```text
grid = [[1, 2, 4], [3, 3, 1]]
→ 8

grid = [[10]]
→ 10

grid = [[5, 1, 3]]
→ 9
```

### Giải thích ví dụ

Lượt 1 xóa 4 và 3, cộng 4. Lượt 2 xóa 2 và 3, cộng 3. Lượt 3 xóa 1 và 1, cộng 1. Tổng điểm là `4 + 3 + 1 = 8`.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 50`
- `1 ≤ grid[i][j] ≤ 100`

### Cách nghĩ

- **Mô phỏng trực tiếp:** mỗi lượt quét từng hàng tìm max rồi xóa: O(n) lượt, mỗi lượt O(m·n), tổng O(m·n²). Với lưới nhỏ (tối đa 50 x 50) vẫn chạy được, nhưng có cách gọn hơn.
- **Quan sát:** thứ tự các phần tử bị xóa khỏi một hàng chính là thứ tự **giảm dần** của hàng đó. Vậy nếu sắp xếp trước từng hàng tăng dần, lượt thứ nhất xóa cột cuối, lượt thứ hai xóa cột kế cuối, và cứ thế.
- Mỗi lượt tương ứng đúng một **cột** của lưới đã sắp xếp, và điểm của lượt đó là **max của cột**. Bài toán chỉ còn: sắp xếp từng hàng, cộng max từng cột.

### Kiến thức cần có trước

- Sắp xếp mảng và duyệt ma trận theo cột.
- Ý tưởng "sắp xếp trước để biến mô phỏng thành một lượt duyệt".

### Ý tưởng và sơ đồ

Ví dụ `grid = [[1, 2, 4], [3, 3, 1]]`. Sau khi sắp xếp từng hàng: `[1, 2, 4]` và `[1, 3, 3]`.

```mermaid
flowchart LR
    G["Hàng đã sắp:<br/>1 2 4<br/>1 3 3"] --> C3["Lượt 1: cột cuối<br/>max(4, 3) = 4"]
    C3 --> C2["Lượt 2: cột giữa<br/>max(2, 3) = 3"]
    C2 --> C1["Lượt 3: cột đầu<br/>max(1, 1) = 1"]
    C1 --> R(["Điểm = 4 + 3 + 1 = 8"])
```

### Các bước giải

1. Sắp xếp tăng dần từng hàng của lưới.
2. Với mỗi chỉ số cột `c`, lấy max của `row[c]` trên mọi hàng.
3. Cộng các max đó và trả về.

### Độ phức tạp

- **Thời gian:** O(m · n log n) cho việc sắp xếp `m` hàng độ dài `n`, cộng O(m · n) để quét cột.
- **Bộ nhớ:** O(m · n) nếu sắp xếp trên bản sao, O(1) thêm nếu sắp xếp tại chỗ.

### Sau bài này bạn nên biết

- Khi một mô phỏng lặp đi lặp lại "lấy max/min", hãy nghĩ tới **sắp xếp một lần** để biết trước toàn bộ thứ tự.
- Các hàng độc lập với nhau, nên sắp xếp riêng từng hàng là hợp lệ; chỉ bước tính điểm mới gộp theo cột.
- Thứ tự cộng các cột không ảnh hưởng tổng, nên duyệt cột từ trái sang phải cũng được.

### Bài nâng cao gợi ý

- [2679. Sum in a Matrix](11-tham-lam.md#p2679): gần như cùng bài, cũng sắp xếp hàng rồi cộng max theo cột.
- [1337. The K Weakest Rows in a Matrix](#p1337): kết hợp ma trận, sắp xếp và heap.
- [2545. Sort the Students by Their Kth Score](#p2545): sắp xếp các hàng của ma trận theo một cột.

### Bài liên quan (cùng tag)

- [2679. Sum in a Matrix](11-tham-lam.md#p2679) (Array, Heap (Priority Queue), Matrix, Simulation, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix, Sorting)
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation, Sorting)
- [1337. The K Weakest Rows in a Matrix](#p1337) (Array, Heap (Priority Queue), Matrix, Sorting)
- [1738. Find Kth Largest XOR Coordinate Value](#p1738) (Array, Heap (Priority Queue), Matrix, Sorting)
- [1878. Get Biggest Three Rhombus Sums in a Grid](12-ma-tran-khoang-mo-phong.md#p1878) (Array, Heap (Priority Queue), Matrix, Sorting)

---

## <a id="p2530"></a>2530. Maximal Score After Applying K Operations

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximal-score-after-applying-k-operations/) · [Lời giải 4 ngôn ngữ](../../medium/2530-maximal-score-after-applying-k-operations/) · **[▶ Xem hoạt hình](../../medium/2530-maximal-score-after-applying-k-operations/animation.html)**

### Bài toán hỏi gì

Có một mảng số nguyên dương và đúng `k` lượt. Mỗi lượt chọn một phần tử, cộng giá trị hiện tại của nó vào điểm, rồi thay nó bằng một phần ba của chính nó (làm tròn lên). Tìm số điểm lớn nhất có thể đạt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxKelements(nums: int[], k: int) → int`

```text
nums = [10, 10, 10, 10, 10], k = 5
→ 50

nums = [1, 10, 3, 3, 3], k = 3
→ 17

nums = [1], k = 5
→ 5
```

### Giải thích ví dụ

Cả năm phần tử đều bằng 10 và có đúng 5 lượt, nên mỗi lượt chọn một phần tử còn nguyên giá trị 10. Điểm là `10 * 5 = 50`; chọn lại phần tử đã dùng thì chỉ được 4 vì 10 chia ba làm tròn lên là 4.

### Giới hạn

- `1 ≤ nums.length, k ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mỗi lượt quét cả mảng tìm phần tử lớn nhất: O(n) mỗi lượt, tổng O(n·k). Với `n` và `k` cỡ 10^5 thì quá chậm.
- **Có nên tham lam không?** Câu hỏi then chốt: lấy phần tử lớn nhất *ngay bây giờ* có bao giờ thiệt về sau không? Không. Một phần tử sau khi bị chia chỉ nhỏ đi, không bao giờ lớn lên. Nếu một phương án tối ưu nào đó bỏ qua phần tử lớn nhất ở lượt này, ta có thể đổi lượt đó cho phần tử lớn nhất mà tổng không giảm.
- Vậy bài toán thực chất là: **k lần liên tiếp lấy max rồi đưa lại một giá trị mới vào tập**. Đó chính xác là việc của **heap cực đại (max-heap)**: lấy max O(log n), chèn lại O(log n).
- Chi tiết nhỏ: `ceil(x / 3)` viết bằng số nguyên là `(x + 2) / 3`, tránh lỗi làm tròn của số thực.

### Kiến thức cần có trước

- Heap / hàng đợi ưu tiên: `heapq` trong Python (là min-heap, nên lưu số âm), `PriorityQueue` trong C#, tự cài heap trong JS/TS.
- Lập luận tham lam bằng **đổi chỗ (exchange argument)**.
- Bài cùng mẫu đơn giản hơn: [1046. Last Stone Weight](#p1046).

### Ý tưởng và sơ đồ

Mỗi lượt là một vòng "rút max → cộng điểm → đẩy lại phần ba":

```mermaid
flowchart TD
    H["Max-heap chứa mọi phần tử"] --> P["Rút x = max"]
    P --> S["score += x"]
    S --> Q["Đẩy lại ceil(x / 3)"]
    Q --> K{"Đã đủ k lượt?"}
    K -- "Chưa" --> P
    K -- "Rồi" --> R(["Trả về score"])
```

Lần theo ví dụ `nums = [1, 10, 3, 3, 3]`, `k = 3`:

```mermaid
flowchart LR
    A["Heap: 10 3 3 3 1"] -- "lấy 10, đẩy 4" --> B["Heap: 4 3 3 3 1<br/>score = 10"]
    B -- "lấy 4, đẩy 2" --> C["Heap: 3 3 3 2 1<br/>score = 14"]
    C -- "lấy 3, đẩy 1" --> D(["score = 17"])
```

### Các bước giải

1. Đưa mọi phần tử vào một max-heap.
2. Lặp `k` lần: rút `x` lớn nhất, cộng `x` vào điểm, đẩy `(x + 2) / 3` trở lại heap.
3. Trả về điểm (kiểu 64 bit vì tổng có thể vượt 2^31).

### Độ phức tạp

- **Thời gian:** O(n + k log n): dựng heap O(n), mỗi lượt O(log n).
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Mẫu **"lặp lại: lấy max, biến đổi, trả lại"** gần như luôn là heap.
- Khi giá trị chỉ có thể giảm sau mỗi lần dùng, tham lam lấy lớn nhất hiện tại thường đúng; hãy tự chứng minh bằng đổi chỗ.
- Cẩn thận tràn số: tổng `k` giá trị đến 10^9 cần kiểu `long`.
- Làm tròn lên bằng số nguyên: `ceil(a / b) = (a + b - 1) / b` với `a, b` dương.

### Bài nâng cao gợi ý

- [2558. Take Gifts From the Richest Pile](#p2558): gần như cùng khuôn, thay "chia 3" bằng "lấy căn bậc hai".
- [1962. Remove Stones to Minimize the Total](#p1962): mặt kia của cùng mẫu, tối thiểu hóa phần còn lại thay vì tối đa hóa điểm.
- [2208. Minimum Operations to Halve Array Sum](#p2208): heap cực đại kết hợp điều kiện dừng theo tổng.

### Bài liên quan (cùng tag)

- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Greedy, Heap (Priority Queue))
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p2532"></a>2532. Time to Cross a Bridge

**Độ khó:** Khó · **Tag:** Array, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/time-to-cross-a-bridge/) · [Lời giải 4 ngôn ngữ](../../hard/2532-time-to-cross-a-bridge/) · **[▶ Xem hoạt hình](../../hard/2532-time-to-cross-a-bridge/animation.html)**

### Bài toán hỏi gì

`k` công nhân đứng ở bờ trái, cần mang `n` thùng hàng từ bờ phải về qua một cây cầu chỉ cho **một người** đi mỗi lúc. Công nhân `i` có bốn thời gian: sang phải, nhặt thùng, sang trái, đặt thùng. Ai được lên cầu tiếp theo do các luật ưu tiên cố định quyết định. Hỏi thời điểm thùng cuối cùng tới bờ trái.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findCrossingTime(n: int, k: int, time: int[][]) → int`

```text
n = 1, k = 3, time = [[1, 1, 2, 1], [1, 1, 3, 1], [1, 1, 4, 1]]
→ 6

n = 3, k = 2, time = [[1, 5, 1, 8], [10, 10, 10, 10]]
→ 37

n = 3, k = 2, time = [[1, 9, 1, 8], [10, 10, 10, 10]]
→ 50
```

### Giải thích ví dụ

Chỉ có 1 thùng nên chỉ một người phải đi. Luật ưu tiên chọn người có tổng thời gian qua cầu hai chiều lớn nhất, tức công nhân 2 (`1 + 4 = 5`). Người này sang phải tới thời điểm 1, nhặt thùng xong ở thời điểm 2, rồi mất 4 đơn vị để sang trái, tới nơi ở thời điểm 6.

### Giới hạn

- `1 ≤ n, k ≤ 10⁴`
- `time.length = k`
- `time[i].length = 4`
- `1 ≤ left_i, pick_i, right_i, put_i ≤ 1000`

### Cách nghĩ

- **Không có "mẹo" toán học** ở đây: luật ưu tiên quyết định hoàn toàn diễn biến, nên đáp án chỉ có thể đến từ **mô phỏng**. Cái khó là mô phỏng cho **đúng** và **nhanh**.
- **Mô phỏng theo từng phút** thì dễ viết nhưng thời gian có thể lên tới hàng chục triệu phút. Thay vào đó, **mô phỏng theo sự kiện**: chỉ dừng lại ở những thời điểm có gì đó thay đổi (cầu rảnh, ai đó làm xong việc).
- **Tài nguyên chung duy nhất là cây cầu.** Vậy vòng lặp chính chỉ cần trả lời: "ở thời điểm hiện tại, ai lên cầu?". Muốn trả lời nhanh, chia công nhân theo vị trí, mỗi nhóm một hàng đợi ưu tiên:
  - `waitLeft`, `waitRight`: đang đứng chờ ở hai đầu cầu. Người đi trước là người **kém hiệu quả nhất**: `right + left` lớn hơn, hòa thì chỉ số lớn hơn. Đây là max-heap theo cặp `(right + left, i)`.
  - `busyLeft`, `busyRight`: đang đặt hoặc nhặt thùng, sắp theo **thời điểm làm xong** (min-heap).
- **Luật ưu tiên dịch thành code:** người chờ bên phải luôn được qua trước; chỉ khi bên phải không ai chờ **và còn thùng chưa có người nhận** thì mới cho người bên trái sang.
- **Chi tiết dễ sai nhất:** đếm thùng còn lại ở thời điểm nào? Nếu chỉ giảm `n` khi thùng về tới bờ trái, sẽ có thêm người sang phải lấy những thùng đã có người lấy. Đúng ra phải giảm `n` ngay khi một công nhân **rời bờ trái**: người đó đã "nhận" một thùng.
- **Điều kiện dừng:** một lượt qua trái mà sau đó không còn thùng chưa nhận, không ai chờ và không ai đang nhặt ở bờ phải, đó là thùng cuối. Thời gian đặt thùng cuối không tính.

### Kiến thức cần có trước

- Hàng đợi ưu tiên (heap) và cách đổi min-heap thành max-heap (đổi dấu khóa).
- Mô phỏng theo sự kiện: nhảy thời gian tới sự kiện kế tiếp thay vì tăng từng đơn vị.
- So sánh theo nhiều tiêu chí (khóa ghép, phá hòa).

### Ý tưởng và sơ đồ

Mỗi công nhân di chuyển vòng quanh bốn trạng thái; mũi tên qua cầu chỉ xảy ra khi cầu rảnh và người đó được ưu tiên:

```mermaid
flowchart LR
    WL["waitLeft<br/>chờ ở bờ trái"] -- "qua phải, n giảm 1<br/>(+ right)" --> BR["busyRight<br/>đang nhặt thùng"]
    BR -- "nhặt xong<br/>(+ pick)" --> WR["waitRight<br/>chờ ở bờ phải"]
    WR -- "qua trái<br/>(+ left)" --> BL["busyLeft<br/>đang đặt thùng"]
    BL -- "đặt xong<br/>(+ put)" --> WL
```

Quyết định tại mỗi bước của vòng lặp:

```mermaid
flowchart TD
    A["Chuyển người đã làm xong (mốc <= now)<br/>từ busy sang wait cùng bên"] --> Q1{"waitRight có người?"}
    Q1 -- "Có" --> R["Người kém hiệu quả nhất qua trái<br/>now += left"]
    R --> Q3{"n == 0 và bờ phải<br/>không còn ai?"}
    Q3 -- "Có" --> DONE(["Trả về now"])
    Q3 -- "Không" --> PB["Đưa vào busyLeft<br/>mốc = now + put"] --> A
    Q1 -- "Không" --> Q2{"n > 0 và<br/>waitLeft có người?"}
    Q2 -- "Có" --> L["Người kém hiệu quả nhất qua phải<br/>now += right, n -= 1<br/>vào busyRight"] --> A
    Q2 -- "Không" --> J["Cầu rảnh: nhảy now tới<br/>mốc nhỏ nhất của busyLeft, busyRight"] --> A
```

Ví dụ nhỏ: `n = 1`, ba công nhân cùng có `right = 1`, `left` lần lượt 2, 3, 4. Người 2 kém hiệu quả nhất (`1 + 4`) nên qua trước: tới bờ phải lúc 1, nhặt xong lúc 2, qua trái tới lúc 6. Không còn thùng và bờ phải trống, đáp án là 6.

### Các bước giải

1. Đưa mọi công nhân vào `waitLeft`; `now = 0`.
2. Lặp: chuyển mọi người trong `busyLeft`, `busyRight` có mốc `<= now` sang `waitLeft`, `waitRight`.
3. Nếu `waitRight` khác rỗng: lấy người `i`, `now += left_i`. Nếu `n == 0`, `waitRight` và `busyRight` đều rỗng thì trả về `now`; ngược lại đẩy `(now + put_i, i)` vào `busyLeft`.
4. Ngược lại, nếu `n > 0` và `waitLeft` khác rỗng: lấy người `i`, `now += right_i`, `n -= 1`, đẩy `(now + pick_i, i)` vào `busyRight`.
5. Ngược lại: đặt `now` bằng mốc nhỏ nhất trong hai heap `busy`.

### Độ phức tạp

- **Thời gian:** O((n + k) log k): mỗi thùng gây ra một số hằng thao tác heap, mỗi thao tác O(log k); số lần "nhảy thời gian" không vượt quá số sự kiện.
- **Bộ nhớ:** O(k) cho bốn heap.

### Sau bài này bạn nên biết

- Bài mô phỏng nhiều luật: xác định **tài nguyên bị tranh chấp** (ở đây là cây cầu) và cho vòng lặp xoay quanh câu hỏi "ai được dùng nó tiếp theo".
- Mỗi trạng thái một heap: hai heap "đang chờ" sắp theo luật ưu tiên, hai heap "đang bận" sắp theo thời điểm xong việc. Đây là khuôn mẫu chung cho các bài lập lịch máy chủ, CPU.
- Nhảy thời gian tới sự kiện kế tiếp thay vì tăng từng phút.
- Bẫy: giảm số thùng còn lại quá muộn; quên chuyển người đã làm xong trước khi chọn; xử lý hòa sai chiều (ở bài này hòa thì **chỉ số lớn hơn** đi trước); cộng thêm thời gian đặt thùng cuối vào đáp án.
- Khi đề có luật phức tạp, viết thêm một bản mô phỏng từng phút thật đơn giản và so sánh trên dữ liệu ngẫu nhiên nhỏ: cách rất hiệu quả để bắt lỗi luật.

### Bài nâng cao gợi ý

- [1834. Single-Threaded CPU](#p1834): lập lịch theo sự kiện với một heap chờ và nhảy thời gian khi rảnh.
- [1882. Process Tasks Using Servers](#p1882): hai heap "rảnh" và "bận", gần như cùng khuôn với bài này.
- [2402. Meeting Rooms III](#p2402): phân phòng họp với heap phòng trống và heap phòng đang bận, có luật hòa theo chỉ số.
- [621. Task Scheduler](11-tham-lam.md#p0621): một bài lập lịch có thời gian chờ, giải được bằng mô phỏng với heap hoặc bằng công thức.

### Bài liên quan (cùng tag)

- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation)
- [1606. Find Servers That Handled Most Number of Requests](#p1606) (Array, Heap (Priority Queue), Simulation)
- [1801. Number of Orders in the Backlog](#p1801) (Array, Heap (Priority Queue), Simulation)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Heap (Priority Queue), Simulation)
- [2402. Meeting Rooms III](#p2402) (Array, Heap (Priority Queue), Simulation)
- [2462. Total Cost to Hire K Workers](#p2462) (Array, Heap (Priority Queue), Simulation)

---

## <a id="p2542"></a>2542. Maximum Subsequence Score

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subsequence-score/) · [Lời giải 4 ngôn ngữ](../../medium/2542-maximum-subsequence-score/) · **[▶ Xem hoạt hình](../../medium/2542-maximum-subsequence-score/animation.html)**

### Bài toán hỏi gì

Có hai mảng cùng độ dài. Chọn đúng `k` chỉ số; điểm của lựa chọn là tổng các giá trị `nums1` được chọn nhân với giá trị `nums2` **nhỏ nhất** trong các chỉ số được chọn. Tìm điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxScore(nums1: int[], nums2: int[], k: int) → int`

```text
nums1 = [1, 3, 3, 2], nums2 = [2, 1, 3, 4], k = 3
→ 12

nums1 = [4, 2, 3, 1, 1], nums2 = [7, 5, 10, 9, 6], k = 1
→ 30

nums1 = [5], nums2 = [3], k = 1
→ 15
```

### Giải thích ví dụ

Chọn các chỉ số 0, 2, 3: tổng `nums1` là `1 + 3 + 2 = 6`, giá trị nhỏ nhất của `nums2` là `min(2, 3, 4) = 2`, điểm là `6 * 2 = 12`. Mọi cách chọn khác đều có chỉ số 1 với `nums2[1] = 1`, nên điểm nhiều nhất là `3 + 3 + 2 = 8`.

### Giới hạn

- `n = nums1.length = nums2.length`
- `1 ≤ n ≤ 10⁵`
- `0 ≤ nums1[i], nums2[j] ≤ 10⁵`
- `1 ≤ k ≤ n`

### Cách nghĩ

- **Ngây thơ:** thử mọi tổ hợp `k` chỉ số: C(n, k), không khả thi.
- **Hai đại lượng kéo nhau:** muốn tổng `nums1` lớn nhưng cũng muốn min `nums2` lớn. Mẹo kinh điển: **cố định một đại lượng, tối ưu đại lượng còn lại**.
- **Cố định cái min:** giả sử chỉ số `i` là chỉ số mang `nums2` nhỏ nhất trong nhóm. Khi đó mọi chỉ số còn lại phải có `nums2 ≥ nums2[i]`, và trong số đó ta muốn `k - 1` giá trị `nums1` lớn nhất.
- **Sắp xếp biến "các chỉ số có nums2 ≥ nums2[i]" thành một tiền tố:** duyệt chỉ số theo `nums2` giảm dần thì tập hợp đó chính là mọi chỉ số đã duyệt. Bài toán còn: "duy trì tổng `k` giá trị `nums1` lớn nhất trong một tập lớn dần", việc của **min-heap kích thước k**: thêm phần tử mới, nếu quá `k` thì loại phần tử nhỏ nhất.
- **Chi tiết tinh tế:** nếu chỉ số `i` vừa thêm lại bị loại ngay khỏi heap thì `total * nums2[i]` vẫn hợp lệ? Khi đó heap gồm `k` chỉ số đều có `nums2 ≥ nums2[i]`, nên điểm thật của nhóm đó ≥ giá trị ta tính. Ta chỉ đánh giá thấp, không bao giờ đánh giá cao, nên đáp án vẫn đúng.

### Kiến thức cần có trước

- Sắp xếp chỉ số theo một khóa.
- Heap cực tiểu giữ `k` phần tử lớn nhất (bài [215. Kth Largest Element in an Array](#p0215) dùng cùng ý).
- Mẫu "cố định một chiều, tối ưu chiều còn lại".

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Sắp chỉ số theo nums2 giảm dần"] --> I["Lấy chỉ số i tiếp theo"]
    I --> P["Đẩy nums1[i] vào min-heap<br/>total += nums1[i]"]
    P --> O{"Heap có hơn k phần tử?"}
    O -- "Có" --> D["total -= rút phần tử nhỏ nhất"]
    O -- "Không" --> E
    D --> E{"Heap có đúng k phần tử?"}
    E -- "Có" --> U["best = max(best, total * nums2[i])"]
    E -- "Không" --> M
    U --> M{"Còn chỉ số?"}
    M -- "Có" --> I
    M -- "Không" --> R(["Trả về best"])
```

Lần theo `nums1 = [1, 3, 3, 2]`, `nums2 = [2, 1, 3, 4]`, `k = 3`. Thứ tự theo `nums2` giảm dần là chỉ số 3, 2, 0, 1:

```mermaid
flowchart LR
    A["i = 3: heap {2}<br/>total = 2"] --> B["i = 2: heap {2, 3}<br/>total = 5"]
    B --> C["i = 0: heap {1, 2, 3}<br/>total = 6, min nums2 = 2<br/>điểm 12"]
    C --> D["i = 1: thêm 3, bỏ 1<br/>total = 8, min nums2 = 1<br/>điểm 8"]
    D --> R(["best = 12"])
```

### Các bước giải

1. Sắp xếp chỉ số theo `nums2` giảm dần.
2. Với mỗi chỉ số `i`: đẩy `nums1[i]` vào min-heap, cộng vào `total`; nếu heap có hơn `k` phần tử, rút phần tử nhỏ nhất và trừ khỏi `total`.
3. Khi heap có đúng `k` phần tử, cập nhật `best = max(best, total * nums2[i])`.
4. Trả về `best` (kiểu 64 bit: tích có thể tới 10^15).

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và các thao tác heap.
- **Bộ nhớ:** O(n) cho mảng chỉ số và heap.

### Sau bài này bạn nên biết

- Mục tiêu dạng **"tổng × min"**: sắp xếp theo đại lượng min để nó trở thành phần tử hiện tại, phần còn lại là bài "k lớn nhất trong tiền tố".
- Min-heap kích thước `k` là cấu trúc chuẩn để giữ `k` phần tử lớn nhất của một tập tăng dần.
- Một giá trị ước lượng **không vượt** đáp án thật vẫn an toàn khi tìm max; hãy dùng lập luận này để bớt trường hợp đặc biệt.
- Coi chừng tràn số khi nhân tổng với một hệ số.

### Bài nâng cao gợi ý

- [1383. Maximum Performance of a Team](11-tham-lam.md#p1383): gần như cùng bài ("tổng tốc độ × hiệu suất nhỏ nhất"), chọn tối đa k người.
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857): sắp xếp theo tỉ lệ rồi heap giữ k chất lượng nhỏ nhất.
- [2462. Total Cost to Hire K Workers](#p2462): heap kết hợp hai con trỏ để chọn dần k phần tử.
- [502. IPO](11-tham-lam.md#p0502): sắp xếp theo một chiều, heap theo chiều kia, chọn tham lam k lần.

### Bài liên quan (cùng tag)

- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p2545"></a>2545. Sort the Students by Their Kth Score

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-the-students-by-their-kth-score/) · [Lời giải 4 ngôn ngữ](../../medium/2545-sort-the-students-by-their-kth-score/) · **[▶ Xem hoạt hình](../../medium/2545-sort-the-students-by-their-kth-score/animation.html)**

### Bài toán hỏi gì

Mỗi hàng của ma trận là bảng điểm của một học sinh qua nhiều kỳ thi. Hãy sắp xếp lại các hàng sao cho điểm ở cột `k` giảm dần từ trên xuống.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortTheStudents(score: int[][], k: int) → int[][]`

```text
score = [[10, 6, 9, 1], [7, 5, 11, 2], [4, 8, 3, 15]], k = 2
→ [[7, 5, 11, 2], [10, 6, 9, 1], [4, 8, 3, 15]]

score = [[3, 4], [5, 6]], k = 0
→ [[5, 6], [3, 4]]

score = [[42]], k = 0
→ [[42]]
```

### Giải thích ví dụ

Điểm ở cột 2 của ba hàng là 9, 11 và 3. Xếp giảm dần thành 11, 9, 3, nên hàng `[7, 5, 11, 2]` lên đầu, tiếp theo là `[10, 6, 9, 1]` và cuối cùng là `[4, 8, 3, 15]`.

### Giới hạn

- `m = score.length`
- `n = score[i].length`
- `1 ≤ m, n ≤ 250`
- `1 ≤ score[i][j] ≤ 10⁵`
- `score` gồm các số nguyên đôi một khác nhau
- `0 ≤ k < n`

### Cách nghĩ

- **Nhận diện bài toán:** các hàng di chuyển như một khối nguyên vẹn, ta không động vào thứ tự các cột. Thứ duy nhất quyết định vị trí của một hàng là **một con số**: `row[k]`.
- **Ngây thơ:** tự viết sắp xếp nổi bọt, mỗi lần đổi chỗ hai hàng. Đúng nhưng O(m²) và dễ sai.
- **Câu hỏi đúng:** "sắp xếp theo khóa nào?". Hầu hết ngôn ngữ cho phép truyền **khóa** hoặc **hàm so sánh** vào hàm sắp xếp có sẵn. Khóa ở đây là `row[k]`, chiều giảm dần.
- Đề đảm bảo các giá trị khác nhau nên không có hai hàng "hòa", ta không cần bận tâm đến tính ổn định (stable) của thuật toán sắp xếp.
- Lưu ý: sắp xếp chỉ hoán đổi **tham chiếu** tới các hàng, không sao chép nội dung hàng, nên chi phí so sánh và di chuyển đều O(1).

### Kiến thức cần có trước

- Mảng hai chiều: mỗi phần tử của mảng ngoài là một mảng (một hàng).
- Hàm sắp xếp có sẵn với khóa/hàm so sánh: `sorted(..., key=..., reverse=True)` trong Python, `sort((a, b) => b[k] - a[k])` trong JS/TS, `OrderByDescending` trong C#.

### Ý tưởng và sơ đồ

Với ba học sinh và `k = 2`, ta chỉ nhìn cột thứ ba để quyết định thứ tự:

```mermaid
flowchart LR
    A["Hàng A: [10, 6, 9, 1]<br/>khóa = 9"] --> S{"Sắp xếp theo khóa<br/>giảm dần"}
    B["Hàng B: [7, 5, 11, 2]<br/>khóa = 11"] --> S
    C["Hàng C: [4, 8, 3, 15]<br/>khóa = 3"] --> S
    S --> R(["B (11), A (9), C (3)"])
```

Hàm so sánh trả về số âm khi hàng thứ nhất phải đứng trước. Để có thứ tự giảm dần, ta viết `b[k] - a[k]` thay vì `a[k] - b[k]`:

```mermaid
flowchart TD
    P["So sánh hai hàng a, b"] --> Q{"b[k] - a[k]"}
    Q -- "âm: a[k] lớn hơn" --> X["a đứng trước"]
    Q -- "dương: b[k] lớn hơn" --> Y["b đứng trước"]
```

### Các bước giải

1. Gọi hàm sắp xếp có sẵn trên danh sách các hàng.
2. Khóa so sánh là `row[k]`, chiều giảm dần.
3. Trả về danh sách đã sắp xếp.

### Độ phức tạp

- **Thời gian:** O(m log m) với `m` hàng; mỗi phép so sánh chỉ đọc một ô.
- **Bộ nhớ:** O(m) cho danh sách tham chiếu mới (hoặc O(log m) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Mẫu **"sắp xếp theo khóa"**: khi đối tượng phức tạp nhưng thứ tự chỉ phụ thuộc một thuộc tính, hãy để thư viện làm việc và chỉ cung cấp khóa.
- Cẩn thận với chiều sắp xếp: đảo `a` và `b` trong hàm so sánh là cách nhanh nhất để đổi tăng thành giảm.
- Trong JS, `a - b` an toàn khi giá trị nhỏ; với số rất lớn hoặc chuỗi thì nên dùng phép so sánh tường minh.
- Khi khóa có thể trùng, hãy nghĩ tới tính ổn định hoặc thêm khóa phụ.

### Bài nâng cao gợi ý

- [2418. Sort the People](#p2418): sắp xếp tên theo chiều cao, cùng ý tưởng "sắp theo một thuộc tính đi kèm".
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): khóa phức hợp gồm tần suất và giá trị, phải xử lý trường hợp hòa.
- [179. Largest Number](11-tham-lam.md#p0179): hàm so sánh không tầm thường, so sánh hai cách ghép chuỗi.

### Bài liên quan (cùng tag)

- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Matrix, Sorting)
- [1030. Matrix Cells in Distance Order](12-ma-tran-khoang-mo-phong.md#p1030) (Array, Matrix, Sorting)
- [1329. Sort the Matrix Diagonally](12-ma-tran-khoang-mo-phong.md#p1329) (Array, Matrix, Sorting)
- [1337. The K Weakest Rows in a Matrix](#p1337) (Array, Matrix, Sorting)
- [1632. Rank Transform of a Matrix](14-do-thi-bfs-dfs.md#p1632) (Array, Matrix, Sorting)
- [1727. Largest Submatrix With Rearrangements](12-ma-tran-khoang-mo-phong.md#p1727) (Array, Matrix, Sorting)

---

## <a id="p2551"></a>2551. Put Marbles in Bags

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/put-marbles-in-bags/) · [Lời giải 4 ngôn ngữ](../../hard/2551-put-marbles-in-bags/) · **[▶ Xem hoạt hình](../../hard/2551-put-marbles-in-bags/animation.html)**

### Bài toán hỏi gì

Chia một dãy viên bi (có trọng lượng) thành đúng `k` túi, mỗi túi là một đoạn liên tiếp khác rỗng. Điểm của một túi là trọng lượng viên đầu cộng viên cuối; điểm của cách chia là tổng điểm các túi. Tìm hiệu giữa điểm lớn nhất và nhỏ nhất có thể đạt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `putMarbles(weights: int[], k: int) → int`

```text
weights = [1, 3, 5, 1], k = 2
→ 4

weights = [1, 3], k = 2
→ 0

weights = [5], k = 1
→ 0
```

### Giải thích ví dụ

Có 3 cách chia thành 2 túi: `[1] | [3, 5, 1]` được `(1 + 1) + (3 + 1) = 6`, `[1, 3] | [5, 1]` được `(1 + 3) + (5 + 1) = 10`, `[1, 3, 5] | [1]` được `(1 + 5) + (1 + 1) = 8`. Hiệu giữa lớn nhất và nhỏ nhất là `10 - 6 = 4`.

### Giới hạn

- `1 ≤ k ≤ weights.length ≤ 10⁵`
- `1 ≤ weights[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt `k - 1` vách ngăn, tức C(n-1, k-1) cách. Hoặc dùng DP phân hoạch O(n²·k). Cả hai đều quá chậm với n = 10^5.
- **Đổi góc nhìn:** đừng nhìn vào túi, hãy nhìn vào **vách ngăn**. Viên đầu tiên của dãy và viên cuối cùng của dãy luôn được tính, bất kể chia thế nào.
- Mỗi vách ngăn đặt giữa vị trí `i` và `i + 1` làm viên `i` trở thành viên cuối của một túi và viên `i + 1` thành viên đầu của túi sau. Vậy vách đó đóng góp đúng `w[i] + w[i+1]`, và đóng góp này **không phụ thuộc** các vách khác.
- Bài toán biến thành: có `n - 1` "giá trị cặp", chọn `k - 1` cái. Điểm lớn nhất chọn `k - 1` cặp lớn nhất, điểm nhỏ nhất chọn `k - 1` cặp nhỏ nhất. Phần cố định `w[0] + w[n-1]` triệt tiêu khi lấy hiệu.
- Đây là kiểu **tham lam sau khi tách đóng góp độc lập**: khi tổng được phân rã thành các phần độc lập, chỉ cần sắp xếp và chọn.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Ý tưởng tách tổng thành các đóng góp độc lập (như trong [1029. Two City Scheduling](11-tham-lam.md#p1029)).

### Ý tưởng và sơ đồ

Với `w = [1, 3, 5, 1]`, `k = 2` (một vách ngăn), các giá trị cặp là `4, 8, 6`:

```mermaid
flowchart LR
    W["w = 1, 3, 5, 1"] --> P["Giá trị cặp<br/>1+3 = 4, 3+5 = 8, 5+1 = 6"]
    P --> S["Sắp xếp: 4, 6, 8"]
    S --> MX["Lớn nhất: chọn 8"]
    S --> MN["Nhỏ nhất: chọn 4"]
    MX --> R(["Hiệu = 8 - 4 = 4"])
    MN --> R
```

Vì sao mỗi vách đóng góp độc lập:

```mermaid
flowchart LR
    A["túi trước: ..., w[i]"] -- "vách giữa i và i+1" --> B["túi sau: w[i+1], ..."]
    B --> C["điểm tăng thêm đúng w[i] + w[i+1]"]
```

### Các bước giải

1. Tạo mảng `pairs` với `pairs[i] = w[i] + w[i+1]`, `i` từ 0 đến `n - 2`.
2. Sắp xếp `pairs`.
3. Cộng `k - 1` phần tử lớn nhất, trừ đi `k - 1` phần tử nhỏ nhất.
4. Trả về hiệu (bằng 0 khi `k = 1`).

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho mảng cặp.

### Sau bài này bạn nên biết

- Khi bài chia đoạn có chi phí chỉ phụ thuộc **biên** của đoạn, hãy chuyển sang nhìn các vách ngăn.
- Mẫu **"phân rã thành đóng góp độc lập rồi sắp xếp"** thường biến bài trông như DP thành bài tham lam.
- Tràn số: tổng có thể tới cỡ 10^14, cần `long` trong C# (JavaScript vẫn chính xác vì dưới 2^53).
- Có thể dùng heap hoặc chọn phần tử thứ k để đạt O(n log k) hay O(n) trung bình, nhưng sắp xếp là đủ.

### Bài nâng cao gợi ý

- [1029. Two City Scheduling](11-tham-lam.md#p1029): chuyển chi phí thành hiệu số rồi sắp xếp để chọn tham lam.
- [2611. Mice and Cheese](11-tham-lam.md#p2611): chọn k phần tử có chênh lệch lớn nhất, cùng mẫu tách đóng góp.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): một bài chia đoạn khác, nơi chi phí phụ thuộc cả đoạn nên phải dùng tìm kiếm nhị phân hoặc DP.

### Bài liên quan (cùng tag)

- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p2558"></a>2558. Take Gifts From the Richest Pile

**Độ khó:** Dễ · **Tag:** Array, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/take-gifts-from-the-richest-pile/) · [Lời giải 4 ngôn ngữ](../../easy/2558-take-gifts-from-the-richest-pile/) · **[▶ Xem hoạt hình](../../easy/2558-take-gifts-from-the-richest-pile/animation.html)**

### Bài toán hỏi gì

Có nhiều đống quà. Trong `k` lượt, mỗi lượt chọn đống **lớn nhất** và thu nhỏ nó về phần nguyên căn bậc hai của số quà hiện có. Sau `k` lượt, hỏi tổng số quà còn lại là bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pickGifts(gifts: int[], k: int) → int`

```text
gifts = [25, 64, 9, 4, 100], k = 4
→ 29

gifts = [1, 1, 1, 1], k = 4
→ 4

gifts = [1000000000], k = 1
→ 31622
```

### Giải thích ví dụ

Bốn lượt lần lượt thu đống 100 còn 10, đống 64 còn 8, đống 25 còn 5, rồi đống 10 còn 3. Các đống cuối cùng là `[5, 8, 9, 4, 3]`, tổng là 29.

### Giới hạn

- `1 ≤ gifts.length ≤ 10³`
- `1 ≤ gifts[i] ≤ 10⁹`
- `1 ≤ k ≤ 10³`

### Cách nghĩ

- **Ngây thơ:** mỗi lượt quét cả mảng để tìm max rồi sửa nó: O(k · n). Với giới hạn nhỏ thì vẫn chạy, nhưng đây là thao tác lặp lại "lấy max, sửa max" quá điển hình.
- **Câu hỏi then chốt:** mỗi lượt ta cần gì? Chỉ cần **phần tử lớn nhất hiện tại**, và sau đó chỉ **một** giá trị thay đổi. Cấu trúc dữ liệu sinh ra cho đúng nhu cầu này là **heap (hàng đợi ưu tiên) cực đại**: xem đỉnh O(1), thay đỉnh rồi khôi phục O(log n).
- **Dừng sớm:** khi đỉnh heap đã là 1 thì mọi đống đều là 1, căn bậc hai của 1 vẫn là 1, các lượt còn lại không đổi gì cả. Thoát vòng lặp ngay.
- Cẩn thận với căn bậc hai: dùng `isqrt` (Python) hoặc `sqrt` số thực rồi chỉnh lại ±1 để chắc chắn lấy đúng phần nguyên.

### Kiến thức cần có trước

- Heap nhị phân: thao tác heapify, đẩy xuống (sift down), lấy đỉnh.
- Mẹo "đảo dấu" để biến min-heap (Python `heapq`, C# `PriorityQueue`) thành max-heap.
- Căn bậc hai nguyên và sai số của số thực dấu phẩy động.

### Ý tưởng và sơ đồ

Ví dụ `gifts = [25, 64, 9, 4, 100]`, `k = 4`:

```mermaid
flowchart LR
    S["Heap: 100, 64, 25, 9, 4"] --> A["Lượt 1: lấy 100<br/>thay bằng 10"]
    A --> B["Lượt 2: lấy 64<br/>thay bằng 8"]
    B --> C["Lượt 3: lấy 25<br/>thay bằng 5"]
    C --> D["Lượt 4: lấy 10<br/>thay bằng 3"]
    D --> R(["Còn: 3 + 8 + 5 + 9 + 4 = 29"])
```

Mỗi lượt chỉ là một vòng của vòng lặp sau:

```mermaid
flowchart TD
    T["Xem đỉnh heap: top"] --> Q{"top <= 1?"}
    Q -- "Có" --> STOP(["Dừng: không còn gì thay đổi"])
    Q -- "Không" --> REP["Thay đỉnh bằng isqrt(top)<br/>rồi đẩy xuống"]
    REP --> K{"Đã đủ k lượt?"}
    K -- "Chưa" --> T
    K -- "Rồi" --> SUM(["Cộng toàn bộ heap"])
```

Thao tác "thay đỉnh rồi đẩy xuống" (`heapreplace`) nhanh hơn "lấy ra rồi đẩy vào" vì chỉ cần một lần sift.

### Các bước giải

1. Đưa mọi đống vào một max-heap.
2. Lặp `k` lần: nếu đỉnh ≤ 1 thì dừng; ngược lại thay đỉnh bằng phần nguyên căn bậc hai và khôi phục heap.
3. Trả về tổng các phần tử trong heap (dùng số 64 bit vì mỗi đống có thể tới 10^9).

### Độ phức tạp

- **Thời gian:** O(n + k log n): heapify O(n), mỗi lượt một thao tác heap O(log n).
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Dấu hiệu dùng heap: "lặp lại nhiều lần: lấy phần tử lớn nhất/nhỏ nhất rồi sửa nó và đưa trở lại".
- Đảo dấu giá trị để có max-heap trong các thư viện chỉ có min-heap.
- Tìm điểm dừng sớm khi trạng thái không còn thay đổi (ở đây là khi max bằng 1).
- Tổng có thể vượt kiểu `int` 32 bit; chọn kiểu trả về `long` như LeetCode yêu cầu ở C#.

### Bài nâng cao gợi ý

- [1046. Last Stone Weight](#p1046): cùng mẫu "lấy hai phần tử lớn nhất, sửa, đưa lại" bằng heap.
- [1962. Remove Stones to Minimize the Total](#p1962): gần như cùng bài, mỗi lượt giảm một nửa đống lớn nhất.
- [2530. Maximal Score After Applying K Operations](#p2530): lấy max k lần, cộng điểm rồi thu nhỏ phần tử đó.

### Bài liên quan (cùng tag)

- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation)
- [1606. Find Servers That Handled Most Number of Requests](#p1606) (Array, Heap (Priority Queue), Simulation)
- [1801. Number of Orders in the Backlog](#p1801) (Array, Heap (Priority Queue), Simulation)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Heap (Priority Queue), Simulation)
- [2402. Meeting Rooms III](#p2402) (Array, Heap (Priority Queue), Simulation)
- [2462. Total Cost to Hire K Workers](#p2462) (Array, Heap (Priority Queue), Simulation)

---

## <a id="p2593"></a>2593. Find Score of an Array After Marking All Elements

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sorting, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-score-of-an-array-after-marking-all-elements/) · [Lời giải 4 ngôn ngữ](../../medium/2593-find-score-of-an-array-after-marking-all-elements/) · **[▶ Xem hoạt hình](../../medium/2593-find-score-of-an-array-after-marking-all-elements/animation.html)**

### Bài toán hỏi gì

Lặp lại: chọn phần tử nhỏ nhất chưa bị đánh dấu (nếu bằng nhau thì lấy chỉ số nhỏ hơn), cộng nó vào điểm, rồi đánh dấu nó cùng hai phần tử kề bên. Khi mọi phần tử đã bị đánh dấu, trả về tổng điểm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findScore(nums: int[]) → int`

```text
nums = [2, 1, 3, 4, 5, 2]
→ 7

nums = [2, 3, 5, 1, 3, 2]
→ 5

nums = [9]
→ 9
```

### Giải thích ví dụ

Đầu tiên chọn `1` ở chỉ số 1, đánh dấu luôn `2` và `3` ở hai bên. Trong các số còn lại, `2` ở chỉ số 5 nhỏ nhất, chọn nó thì `5` cũng bị đánh dấu. Cuối cùng chỉ còn `4`. Tổng điểm là `1 + 2 + 4 = 7`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁶`

### Cách nghĩ

- **Mô phỏng ngây thơ:** mỗi lượt quét cả mảng tìm phần tử nhỏ nhất chưa đánh dấu: O(n) lượt nhân O(n) mỗi lượt, tức O(n²). Với n tới 10^5 là quá chậm.
- **Câu hỏi then chốt:** thứ tự "nhỏ nhất, chỉ số nhỏ nhất" có bao giờ thay đổi trong quá trình chạy không? Không: việc đánh dấu chỉ **loại bớt** ứng viên, không làm thay đổi giá trị hay chỉ số của các phần tử còn lại.
- Vậy thứ tự xét các phần tử được biết trước hoàn toàn: sắp xếp chỉ số theo cặp khóa `(giá trị, chỉ số)`. Duyệt theo thứ tự đó; gặp chỉ số đã bị đánh dấu thì bỏ qua, chưa bị thì lấy điểm và đánh dấu hàng xóm.
- Một hàng đợi ưu tiên (heap) cũng cho cùng kết quả, nhưng vì không có phần tử mới chen vào, một lần sắp xếp là đủ và gọn hơn.
- Tổng điểm có thể vượt 2^31 (10^5 phần tử, mỗi phần tử tới 10^6), nên phải dùng số nguyên 64 bit.

### Kiến thức cần có trước

- Sắp xếp với khóa kép (giá trị, rồi chỉ số).
- Mảng đánh dấu (visited) trong mô phỏng.
- Phân biệt khi nào cần heap (dữ liệu thay đổi động) và khi nào một lần sắp xếp là đủ.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 1, 3, 4, 5, 2]`. Thứ tự theo `(giá trị, chỉ số)`: chỉ số 1, 0, 5, 2, 3, 4.

```mermaid
flowchart LR
    A["i = 1 (giá trị 1)<br/>lấy, đánh dấu 0, 1, 2"] --> B["i = 0: đã đánh dấu<br/>bỏ qua"]
    B --> C["i = 5 (giá trị 2)<br/>lấy, đánh dấu 4, 5"]
    C --> D["i = 2: đã đánh dấu"]
    D --> E["i = 3 (giá trị 4)<br/>lấy, đánh dấu 2, 3, 4"]
    E --> F["i = 4: đã đánh dấu"]
    F --> R(["Điểm = 1 + 2 + 4 = 7"])
```

```mermaid
flowchart TD
    X["Lấy chỉ số i tiếp theo<br/>theo (giá trị, chỉ số)"] --> Q{"marked[i]?"}
    Q -- "Có" --> X
    Q -- "Không" --> T["score += nums[i]<br/>đánh dấu i - 1, i, i + 1"] --> X
```

### Các bước giải

1. Tạo danh sách chỉ số và sắp xếp theo `(nums[i], i)`.
2. Tạo mảng `marked` dài `n + 1` (ô thừa bên phải giúp khỏi kiểm tra biên).
3. Duyệt theo thứ tự đã sắp; bỏ qua chỉ số đã đánh dấu; còn lại thì cộng điểm và đánh dấu `i - 1`, `i`, `i + 1`.
4. Trả về điểm.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần duyệt O(n).
- **Bộ nhớ:** O(n) cho danh sách chỉ số và mảng đánh dấu.

### Sau bài này bạn nên biết

- Nếu một mô phỏng "liên tục lấy min" mà các phần tử chỉ **bị loại** chứ không đổi giá trị, hãy sắp xếp một lần thay vì dùng heap.
- Quy tắc phá hòa (tie-break) phải được đưa vào khóa sắp xếp; trong JS nhớ dùng so sánh hai tầng `nums[a] - nums[b] || a - b`.
- Luôn ước lượng biên của tổng để chọn kiểu dữ liệu (ở đây là `long`).

### Bài nâng cao gợi ý

- [2558. Take Gifts From the Richest Pile](#p2558): mô phỏng lấy max lặp lại, lần này giá trị thay đổi nên cần heap.
- [1046. Last Stone Weight](#p1046): mô phỏng với heap khi phần tử mới được thêm vào.
- [2530. Maximal Score After Applying K Operations](#p2530): heap cho bài "lấy max, cộng điểm, cập nhật".

### Bài liên quan (cùng tag)

- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [2402. Meeting Rooms III](#p2402) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [3080. Mark Elements on Array by Performing Queries](01-mang-va-bang-bam.md#p3080) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [4065. Rearrange Array by Removing Distinct Values](#p4065) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Hash Table, Heap (Priority Queue), Sorting)

---

## <a id="p4055"></a>4055. Count Shadow Pairs II

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer, Stack, Binary Indexed Tree, Segment Tree, Sorting, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/count-shadow-pairs-ii/) · [Lời giải 4 ngôn ngữ](../../hard/4055-count-shadow-pairs-ii/) · **[▶ Xem hoạt hình](../../hard/4055-count-shadow-pairs-ii/animation.html)**

### Bài toán hỏi gì

Đếm số cặp `i < j` có `nums[i] < nums[j]` mà giữa chúng không có phần tử nào có giá trị nằm **chặt giữa** `nums[i]` và `nums[j]`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shadowPairs(nums: int[]) → int`

```text
nums = [3, 1, 4, 2, 5]
→ 5

nums = [6, 7, 8, 9]
→ 3

nums = [9, 8, 7]
→ 0
```

### Giải thích ví dụ

Các cặp giá trị hợp lệ là `(3, 4)`, `(1, 4)`, `(1, 2)`, `(4, 5)` và `(2, 5)`. Hai cặp tăng còn lại bị loại: giữa `3` và `5` có số `4`, giữa `1` và `5` có số `4` và `2`, đều nằm chặt giữa hai giá trị của cặp. Vậy có 5 cặp.

### Giới hạn

- `3 ≤ n = nums.length ≤ 5·10⁴`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi `j`, đi ngược sang trái và kiểm tra, O(n²) = 2.5·10^9 với n = 5·10^4: quá chậm.
- **Hình học hóa:** vẽ mỗi phần tử thành điểm `(chỉ số, giá trị)`. Cặp hợp lệ khi **hình chữ nhật mở** có góc dưới-trái là điểm `i` và góc trên-phải là điểm `j` không chứa điểm nào khác. Đây là bài đếm "cặp trội trực tiếp" (direct dominance), một bài kinh điển của hình học tính toán.
- **Chia để trị theo chỉ số:** cắt đôi tại `mid`. Cặp nằm gọn trong một nửa được đếm đệ quy. Với cặp vắt ngang (`i` bên trái, `j` bên phải), điểm chặn chỉ có thể là:
  - một điểm bên trái, sau `i`, có giá trị trong `(nums[i], nums[j])`. Gọi `cap[i]` là giá trị **nhỏ nhất lớn hơn** `nums[i]` trong các điểm bên trái sau `i`. Không bị chặn khi `nums[j] ≤ cap[i]`.
  - một điểm bên phải, trước `j`, có giá trị trong khoảng đó. Gọi `floor[j]` là giá trị **lớn nhất nhỏ hơn** `nums[j]` trong các điểm bên phải trước `j`. Không bị chặn khi `nums[i] ≥ floor[j]`.
- Mấu chốt: hai điều kiện **tách rời**, mỗi điều kiện chỉ phụ thuộc vào một phía. Cặp vắt ngang hợp lệ khi `floor[j] ≤ nums[i] < nums[j] ≤ cap[i]`. Đây là bài đếm 2 chiều ngoại tuyến: sắp xếp và dùng cây Fenwick.
- `cap` và `floor` là truy vấn **phần tử kế tiếp / liền trước** trong tập đang lớn dần, cũng làm được bằng Fenwick (đếm tiền tố rồi tìm phần tử thứ k bằng cách đi xuống cây).

### Kiến thức cần có trước

- Chia để trị kiểu merge sort để đếm cặp ([493. Reverse Pairs](#p0493), [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315)).
- Cây Fenwick: cộng điểm, đếm tiền tố, tìm phần tử thứ k.
- Nén giá trị thành thứ hạng.
- Phiên bản dễ hơn: [4054. Count Shadow Pairs I](07-ngan-xep.md#p4054).

### Ý tưởng và sơ đồ

Cấu trúc chia để trị:

```mermaid
flowchart TD
    A["solve(lo, hi)"] --> B["solve(lo, mid)"]
    A --> C["solve(mid, hi)"]
    A --> D["Nửa trái, quét phải sang trái:<br/>cap[i] = giá trị kế tiếp lớn hơn"]
    A --> E["Nửa phải, quét trái sang phải:<br/>floor[j] = giá trị liền trước nhỏ hơn"]
    D --> F["Đếm cặp floor[j] ≤ v[i] < v[j] ≤ cap[i]"]
    E --> F
```

Ví dụ `nums = [3, 1, 4, 2, 5]`, cắt sau chỉ số 1: trái `[3, 1]`, phải `[4, 2, 5]`.

```mermaid
flowchart LR
    L0["i = 0 (3): sau nó có 1, không lớn hơn<br/>cap = vô cùng"] --> X["Cặp vắt ngang"]
    L1["i = 1 (1): cuối nửa trái<br/>cap = vô cùng"] --> X
    R2["j = 2 (4): floor = -vô cùng"] --> X
    R3["j = 3 (2): trước nó có 4, không nhỏ hơn<br/>floor = -vô cùng"] --> X
    R4["j = 4 (5): trước nó có 4, 2<br/>floor = 4"] --> X
    X --> Y["(0,2) (1,2) (1,3) hợp lệ<br/>(0,4) (1,4) bị 4 chặn"]
```

Cộng thêm hai cặp `(2, 4)` và `(3, 4)` được đếm đệ quy trong nửa phải, tổng là 5.

Đếm cặp vắt ngang: sắp các điểm phải theo giá trị giảm dần; mỗi lần, "kích hoạt" mọi điểm trái có `cap ≥ v[j]` vào Fenwick theo thứ hạng giá trị, rồi đếm số điểm đã kích hoạt có thứ hạng trong `[floor[j], v[j])`. Vì `v[j]` giảm dần, tập kích hoạt chỉ lớn thêm.

### Các bước giải

1. Nén giá trị thành thứ hạng `0..m-1`; dùng chung một cây Fenwick, mọi phép thêm đều được hoàn tác sau khi dùng.
2. `solve(lo, hi)`: nếu ít hơn 2 điểm thì trả 0; gọi đệ quy hai nửa.
3. Quét nửa trái từ phải sang trái: `cap[i]` = thứ hạng kế tiếp lớn hơn trong cây (hoặc `m` nếu không có), rồi thêm `rank[i]`.
4. Quét nửa phải từ trái sang phải: `floor[j]` = thứ hạng liền trước nhỏ hơn (hoặc 0), rồi thêm `rank[j]`.
5. Sắp xếp và quét như trên để cộng số cặp vắt ngang.

### Độ phức tạp

- **Thời gian:** O(n log² n): mỗi tầng đệ quy tốn O(n log n), có log n tầng.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Điều kiện "không có phần tử nào nằm giữa cả về vị trí lẫn giá trị" là bài **hình chữ nhật rỗng**; nghĩ theo điểm trên mặt phẳng giúp thấy cấu trúc.
- Trong chia để trị, hãy tìm cách để điều kiện cho cặp vắt ngang **tách thành phần chỉ phụ thuộc bên trái và phần chỉ phụ thuộc bên phải**.
- Fenwick không chỉ đếm: "tìm phần tử thứ k" bằng cách đi xuống theo lũy thừa 2 cho truy vấn kế tiếp/liền trước mà không cần cây cân bằng.
- Kết quả có thể tới khoảng 1.25·10^9 cặp: vẫn vừa `int`, nhưng cộng dồn bằng 64 bit cho an toàn.

### Bài nâng cao gợi ý

- [4054. Count Shadow Pairs I](07-ngan-xep.md#p4054): chỉ chặn bởi phần tử nhỏ hơn, giải bằng ngăn xếp đơn điệu.
- [493. Reverse Pairs](#p0493): đếm cặp vắt ngang trong merge sort, nền tảng của kỹ thuật này.
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327): chia để trị trên tiền tố, đếm cặp có hiệu nằm trong một đoạn.

### Bài liên quan (cùng tag)

- [2736. Maximum Sum Queries](07-ngan-xep.md#p2736) (Array, Binary Indexed Tree, Binary Search, Monotonic Stack, Segment Tree, Sorting, Stack)
- [2940. Find Building Where Alice and Bob Can Meet](07-ngan-xep.md#p2940) (Array, Binary Indexed Tree, Binary Search, Monotonic Stack, Segment Tree, Stack)
- [218. The Skyline Problem](#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree, Sorting)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Segment Tree)
- [493. Reverse Pairs](#p0493) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Segment Tree)

---

## <a id="p4065"></a>4065. Rearrange Array by Removing Distinct Values

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting, Heap (Priority Queue), Simulation, Counting, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/) · [Lời giải 4 ngôn ngữ](../../easy/4065-rearrange-array-by-removing-distinct-values/) · **[▶ Xem hoạt hình](../../easy/4065-rearrange-array-by-removing-distinct-values/animation.html)**

### Bài toán hỏi gì

Lặp lại cho tới khi mảng rỗng: lấy ra mỗi giá trị khác nhau đang có đúng một bản sao, ghi chúng theo thứ tự tăng dần vào cuối kết quả. Trả về dãy kết quả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rearrangeArray(nums: int[]) → int[]`

```text
nums = [3, 1, 3, 2, 1, 3]
→ [1, 2, 3, 1, 3, 3]

nums = [7, 7, 4, 4, 4]
→ [4, 7, 4, 7, 4]

nums = [5]
→ [5]
```

### Giải thích ví dụ

Lượt đầu lấy mỗi giá trị một bản: `1, 2, 3`, còn lại `3, 1, 3`. Lượt hai lấy `1, 3`, lượt ba lấy số `3` cuối cùng. Nối lại được `[1, 2, 3, 1, 3, 3]`.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như mô tả: mỗi vòng tìm tập giá trị khác nhau, sắp xếp, xóa một bản sao. Với `n ≤ 100` vẫn chạy được, nhưng xóa phần tử khỏi mảng là việc rườm rà.
- **Quan sát:** vòng thứ `r` (đếm từ 0) lấy đúng những giá trị có **số lần xuất hiện lớn hơn `r`**. Giá trị xuất hiện 3 lần sẽ góp mặt ở vòng 0, 1, 2 rồi biến mất.
- Vậy chỉ cần **đếm tần suất** một lần, sắp các giá trị khác nhau một lần, rồi in từng vòng.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm hoặc mảng đếm.
- Sắp xếp các khóa.

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 1, 3, 2, 1, 3]`: đếm được `1 → 2`, `2 → 1`, `3 → 3`.

```mermaid
flowchart LR
    C["đếm: 1→2, 2→1, 3→3"] --> R0["vòng 0: đếm > 0<br/>1, 2, 3"]
    R0 --> R1["vòng 1: đếm > 1<br/>1, 3"]
    R1 --> R2["vòng 2: đếm > 2<br/>3"]
    R2 --> A(["[1, 2, 3, 1, 3, 3]"])
```

```mermaid
flowchart TD
    A["Đếm tần suất, sắp giá trị tăng dần"] --> B["r = 0"]
    B --> Q{"r < tần suất lớn nhất?"}
    Q -- "Có" --> C["Ghi mọi giá trị có đếm > r"]
    C --> D["r = r + 1"]
    D --> Q
    Q -- "Không" --> E(["trả kết quả"])
```

### Các bước giải

1. Đếm số lần xuất hiện của từng giá trị.
2. Sắp các giá trị khác nhau tăng dần.
3. Với `r` từ 0 tới `maxCount - 1`, ghi theo thứ tự mọi giá trị có số lần xuất hiện lớn hơn `r`.

### Độ phức tạp

- **Thời gian:** O(d log d + d · maxCount), với `d` là số giá trị khác nhau; tối đa O(n^2), rất nhỏ khi `n ≤ 100`.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi quá trình mô phỏng lặp lại theo "vòng", hãy hỏi: phần tử nào còn sống ở vòng `r`? Thường câu trả lời chỉ phụ thuộc tần suất.
- Đếm một lần, sắp một lần, rồi sinh kết quả: tránh xóa phần tử nhiều lần.

### Bài nâng cao gợi ý

- [2610. Convert an Array Into a 2D Array With Conditions](01-mang-va-bang-bam.md#p2610): cùng ý tưởng, mỗi hàng chứa các giá trị khác nhau còn lại.
- [1370. Increasing Decreasing String](01-mang-va-bang-bam.md#p1370): lấy ký tự theo vòng, xen kẽ tăng và giảm dần.
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): sắp xếp theo tần suất rồi theo giá trị.

### Bài liên quan (cùng tag)

- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [2402. Meeting Rooms III](#p2402) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)

---

## <a id="p4099"></a>4099. Minimum Operations to Sort With Locked Indices

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Greedy, Binary Indexed Tree, Segment Tree, Sorting, Merge Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/) · [Lời giải 4 ngôn ngữ](../../medium/4099-minimum-operations-to-sort-with-locked-indices/) · **[▶ Xem hoạt hình](../../medium/4099-minimum-operations-to-sort-with-locked-indices/animation.html)**

### Bài toán hỏi gì

Cho một hoán vị của `1..n` và một mảng đánh dấu vị trí nào bị khóa. Chỉ được đổi chỗ hai phần tử kề nhau khi cả hai vị trí đều mở; được mở khóa vĩnh viễn tối đa `k` vị trí. Tìm tổng số thao tác (đổi chỗ + mở khóa) ít nhất để sắp xếp tăng dần, hoặc -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[], locked: int[], k: int) → int`

```text
nums = [2, 1, 3, 4], locked = [0, 1, 0, 1], k = 1
→ 2

nums = [3, 1, 2], locked = [1, 0, 1], k = 2
→ 4

nums = [2, 3, 1], locked = [1, 0, 0], k = 0
→ -1
```

### Giải thích ví dụ

Chỉ cần đổi chỗ `2` và `1` ở hai vị trí đầu, nhưng vị trí 1 đang bị khóa. Mở khóa vị trí này tốn 1 thao tác, đổi chỗ tốn thêm 1, tổng là 2. Các vị trí còn lại đã đúng nên không phải động tới.

### Giới hạn

- `1 ≤ n = nums.length = locked.length ≤ 2000`
- `1 ≤ nums[i] ≤ n`
- `0 ≤ locked[i] ≤ 1`
- `nums` là một hoán vị của các số nguyên trong khoảng `[1, n]`
- `0 ≤ k ≤ n`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập vị trí để mở khóa rồi đếm số lần đổi chỗ là hàm mũ. Cần hiểu bản chất của một vị trí **vẫn còn khóa**.
- **Quan sát 1:** vị trí bị khóa không bao giờ tham gia đổi chỗ, nên giá trị ở đó đứng yên, và không giá trị nào **vượt qua** được nó. Vì vậy vị trí `i` chỉ có thể giữ khóa nếu `nums[i] = i + 1` **và** đoạn trước nó chứa đúng các giá trị `1..i`, tương đương **max tiền tố tới `i` bằng `i + 1`**.
- **Quan sát 2:** các vị trí thỏa điều kiện đó có thể **cùng lúc** giữ khóa: mỗi vị trí là một "vách ngăn" mà hai bên đã có đúng tập giá trị của mình. Những vị trí bị khóa không thỏa thì **bắt buộc** phải mở.
- **Quan sát 3:** số lần đổi chỗ kề nhau tối thiểu để sắp xếp là **số nghịch thế**. Khi các khối giữa các vách ngăn đã chứa đúng giá trị của mình, không có nghịch thế nào vắt qua vách, nên số lần đổi chỗ đúng bằng số nghịch thế của cả mảng. Mở thêm khóa không làm giảm con số này.
- Kết luận: đáp án = số nghịch thế + số khóa bắt buộc mở (nếu không vượt `k`).

### Kiến thức cần có trước

- Nghịch thế và sắp xếp nổi bọt: mỗi lần đổi chỗ kề nhau giảm đúng một nghịch thế.
- Đếm nghịch thế bằng cây Fenwick (BIT) hoặc sắp xếp trộn.
- Ý tưởng "max tiền tố = i + 1" như trong bài chia khối có thể sắp riêng.

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 1, 2]`, `locked = [1, 0, 1]`, `k = 2`:

```mermaid
flowchart LR
    I0["i = 0: giá trị 3, max 3<br/>cần 1 → phải mở"] --> I1["i = 1: không khóa"]
    I1 --> I2["i = 2: giá trị 2, cần 3<br/>→ phải mở"]
    I2 --> C["Bắt buộc mở 2 ≤ k = 2"]
    C --> V["Nghịch thế: (3,1), (3,2) = 2"]
    V --> R(["2 + 2 = 4"])
```

Điều kiện giữ khóa cho một vị trí:

```mermaid
flowchart TD
    L["Vị trí i đang khóa"] --> Q1{"nums[i] = i + 1?"}
    Q1 -- "Không" --> U["Bắt buộc mở"]
    Q1 -- "Có" --> Q2{"max(nums[0..i]) = i + 1?"}
    Q2 -- "Không" --> U
    Q2 -- "Có" --> K["Giữ khóa: là vách ngăn hợp lệ"]
```

### Các bước giải

1. Duyệt mảng với max tiền tố; đếm số vị trí khóa không thỏa `nums[i] = i + 1 = max tiền tố`.
2. Nếu số đó lớn hơn `k`, trả về -1.
3. Đếm nghịch thế bằng cây Fenwick: duyệt từ phải sang, cộng số giá trị nhỏ hơn đã gặp, rồi thêm giá trị hiện tại.
4. Trả về số nghịch thế + số khóa phải mở.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc đếm nghịch thế; phần kiểm tra khóa là O(n).
- **Bộ nhớ:** O(n) cho cây Fenwick.

### Sau bài này bạn nên biết

- Số lần đổi chỗ kề nhau ít nhất để sắp xếp = số nghịch thế; đây là bất biến cực kỳ hữu ích.
- "Không phần tử nào cần vượt qua vị trí i" ⇔ tiền tố tới i là đúng tập `1..i+1` ⇔ max tiền tố bằng `i + 1` (vì là hoán vị).
- Tách chi phí thành các phần độc lập (mở khóa và đổi chỗ) rồi chứng minh từng phần đạt cận dưới.

### Bài nâng cao gợi ý

- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): đúng điều kiện max tiền tố bằng chỉ số để chia khối.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm nghịch thế theo từng phần tử bằng BIT.
- [493. Reverse Pairs](#p0493): biến thể đếm cặp nghịch thế bằng sắp xếp trộn.
- [775. Global and Local Inversions](05-toan-va-bit.md#p0775): lập luận về nghịch thế trong hoán vị.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree, Sorting)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [493. Reverse Pairs](#p0493) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [1649. Create Sorted Array through Instructions](18-mang-cong-don-va-cay-fenwick.md#p1649) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [2179. Count Good Triplets in an Array](18-mang-cong-don-va-cay-fenwick.md#p2179) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)

---

## <a id="p4147"></a>4147. Sum of Subarray Extremum Ratios II

**Độ khó:** Khó · **Tag:** Array, Math, Divide and Conquer, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-ii/) · [Lời giải 4 ngôn ngữ](../../hard/4147-sum-of-subarray-extremum-ratios-ii/) · **[▶ Xem hoạt hình](../../hard/4147-sum-of-subarray-extremum-ratios-ii/animation.html)**

### Bài toán hỏi gì

Giống phiên bản I: cộng `max / min` (số thực) của mọi mảng con, nhưng mảng dài tới `5·10^4`, nên không thể duyệt từng mảng con.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `extremumRatioSum(nums: int[]) → float`

```text
nums = [1, 3, 2]
→ 10.5

nums = [3, 7]
→ 4.3333333

nums = [6, 6, 6, 6, 6]
→ 15.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Ở ví dụ thứ hai, `[3]` và `[7]` mỗi mảng con cho tỉ số 1, còn `[3, 7]` cho `7 / 3 ≈ 2.3333333`. Cộng lại được khoảng `4.3333333`.

### Giới hạn

- `1 ≤ nums.length ≤ 5·10⁴`
- `1 ≤ nums[i] ≤ 5·10⁴`

### Cách nghĩ

- **Ngây thơ:** O(n²) như bản I là khoảng 1,25·10^9 mảng con, quá chậm.
- **Thử kỹ thuật đóng góp:** với tổng max hay tổng min, ta cho mỗi phần tử "nhận" các mảng con mà nó là max (ngăn xếp đơn điệu). Nhưng ở đây là **tỉ số** của max và min cùng một mảng con, hai đại lượng dính vào nhau, không tách thành tổng riêng được.
- **Câu hỏi mở khoá:** nếu mọi mảng con đều **đi qua một điểm cố định** `mid`, max và min của chúng có cấu trúc gì? Khi đó `[l, r]` gồm phần trái `[l, mid]` và phần phải `[mid+1, r]`. Max của cả đoạn là max của hai phần, min cũng vậy.
- Đó là chìa khoá của **chia để trị**: chia đôi, đệ quy hai nửa, chỉ cần đếm các mảng con **cắt qua giữa**.
- Khi `l` lùi sang trái, max trái `LM` chỉ tăng, min trái `Lm` chỉ giảm. Bên phải, max tiền tố `RM[r]` tăng, min tiền tố `Rm[r]` giảm theo `r`. Do đó hai ranh giới `p1` (từ đây max đến từ bên phải) và `p2` (từ đây min đến từ bên phải) **chỉ dịch sang phải**: hai con trỏ.
- Hai ranh giới chia nửa phải thành tối đa ba khối, mỗi khối có công thức đóng bằng tổng tiền tố. Mỗi tầng O(n), có log n tầng.

### Kiến thức cần có trước

- Chia để trị trên mảng (giống đếm nghịch thế bằng merge sort).
- Max/min tiền tố và tổng tiền tố.
- Hai con trỏ đơn điệu.
- Phiên bản nhỏ: [4144. Sum of Subarray Extremum Ratios I](05-toan-va-bit.md#p4144).

### Ý tưởng và sơ đồ

Với một `l` cố định, nửa phải chia thành ba khối theo `a = min(p1, p2)` và `b = max(p1, p2)`:

```mermaid
flowchart LR
    K1["r trong [mid+1, a)<br/>max = LM, min = Lm<br/>cộng (số r)·LM/Lm"] --> K2["r trong [a, b)<br/>nếu p1 < p2: RM[r]/Lm<br/>nếu p2 < p1: LM/Rm[r]"]
    K2 --> K3["r trong [b, hi]<br/>RM[r]/Rm[r]<br/>tổng tiền tố có sẵn"]
```

Khối giữa: nếu max đã sang phải nhưng min chưa, ta cần `Σ RM[r]` rồi chia một lần cho `Lm`; ngược lại cần `LM · Σ 1/Rm[r]`. Vì thế chuẩn bị ba mảng tổng tiền tố: `RM/Rm`, `RM`, `1/Rm`.

```mermaid
flowchart TD
    D["solve(lo, hi)"] --> SPLIT["mid = (lo+hi)/2<br/>đệ quy [lo, mid] và [mid+1, hi]"]
    SPLIT --> PRE["Nửa phải: RM, Rm và 3 tổng tiền tố"]
    PRE --> LOOP["l từ mid lùi về lo: cập nhật LM, Lm"]
    LOOP --> PTR["đẩy p1 khi RM[p1] ≤ LM<br/>đẩy p2 khi Rm[p2] ≥ Lm"]
    PTR --> ADD["cộng ba khối"]
    ADD --> LOOP
```

### Các bước giải

1. Mỗi mảng con một phần tử đóng góp 1.
2. Với mỗi đoạn `[lo, hi]` (dùng ngăn xếp thay đệ quy), lấy `mid`, dựng `RM`, `Rm` và ba tổng tiền tố cho nửa phải.
3. Lùi `l` từ `mid` về `lo`, cập nhật `LM`, `Lm`, đẩy `p1`, `p2`, cộng đóng góp ba khối.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n), mỗi tầng chia để trị làm việc tuyến tính.
- **Bộ nhớ:** O(n) cho các mảng của một lần chia.

### Sau bài này bạn nên biết

- Khi đại lượng của mảng con phụ thuộc **đồng thời** max và min, kỹ thuật đóng góp khó áp dụng; chia để trị với "mảng con cắt qua giữa" là lựa chọn mạnh.
- Với mảng con cắt qua giữa, các ranh giới "phía nào thắng" luôn đơn điệu → hai con trỏ.
- Tổng số thực rất lớn (tới khoảng 10^13): sai số tương đối của `double` vẫn rất nhỏ, nhưng tránh trừ hai số gần bằng nhau không cần thiết.

### Bài nâng cao gợi ý

- [4151. Sum of Subarray Extremum Ratios IV](07-ngan-xep.md#p4151): tỉ số làm tròn xuống, giá trị phân biệt, dùng đóng góp của min và ngưỡng điều hoà.
- [2104. Sum of Subarray Ranges](07-ngan-xep.md#p2104): max - min tách được thành hai tổng, giải bằng ngăn xếp đơn điệu.
- [2281. Sum of Total Strength of Wizards](07-ngan-xep.md#p2281): kết hợp min của mảng con với tổng, cần đóng góp và tổng tiền tố của tổng tiền tố.

### Bài liên quan (cùng tag)

- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Math, Prefix Sum)
- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Array, Math, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Math, Prefix Sum)
- [932. Beautiful Array](05-toan-va-bit.md#p0932) (Array, Divide and Conquer, Math)
- [973. K Closest Points to Origin](#p0973) (Array, Divide and Conquer, Math)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Math, Prefix Sum)
