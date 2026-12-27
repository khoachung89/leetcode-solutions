# Chương 8. Tìm kiếm nhị phân

Tìm kiếm nhị phân (binary search) là kỹ thuật **loại bỏ một nửa không gian tìm kiếm sau mỗi lần hỏi**. Với n ứng viên, chỉ cần khoảng log₂ n câu hỏi: một triệu phần tử chỉ tốn khoảng 20 bước. Nhiều người nghĩ binary search chỉ dùng cho "tìm số trong mảng đã sắp xếp", nhưng điều kiện thật sự rộng hơn nhiều: chỉ cần **một câu hỏi có/không mà câu trả lời đổi chiều đúng một lần** khi đi qua các ứng viên.

## Kiến thức nền

- **Tính đơn điệu:** nếu điều kiện `P(x)` sai với mọi x nhỏ và đúng với mọi x lớn (dạng `sai...sai, đúng...đúng`), thì ranh giới giữa hai vùng tìm được bằng binary search. Mảng đã sắp xếp chỉ là trường hợp riêng: `P(i) = nums[i] >= target`.
- **Bất biến của khoảng tìm kiếm:** luôn nói rõ `lo`, `hi` nghĩa là gì. Hai cách phổ biến:
  - Khoảng đóng `[lo, hi]`, lặp `while lo <= hi`, cập nhật `lo = mid + 1` / `hi = mid - 1`. Hợp với "tìm đúng một giá trị".
  - Khoảng nửa mở `[lo, hi)`, lặp `while lo < hi`, cập nhật `lo = mid + 1` / `hi = mid`. Hợp với "tìm ranh giới" (lower bound).
- **Làm tròn `mid`:** khi nhánh cập nhật là `lo = mid`, phải lấy `mid` làm tròn lên (`(lo + hi + 1) // 2`), nếu không khoảng hai phần tử sẽ lặp mãi.
- **Tràn số:** `lo + hi` hoặc `mid * mid` có thể vượt 32 bit trong C#/Java; dùng `lo + (hi - lo) / 2` và kiểu `long` khi cần. Python không tràn, JavaScript chính xác tới 2⁵³.
- **Độ phức tạp:** O(log n) lần lặp, mỗi lần O(1) hoặc O(chi phí kiểm tra điều kiện).

## Các mẫu tư duy thường gặp

1. **Tìm đúng một giá trị** trên dãy đã sắp xếp: so sánh `nums[mid]` với đích, bỏ nửa không thể chứa nó ([74. Search a 2D Matrix](#p0074): coi ma trận như một mảng phẳng).
2. **Tìm ranh giới (lower bound / upper bound):** tìm vị trí đầu tiên thỏa `nums[i] >= x`. Một hàm này giải được cả "vị trí chèn" ([35. Search Insert Position](#p0035)) lẫn "lần xuất hiện đầu và cuối" ([34. Find First and Last Position of Element in Sorted Array](#p0034)).
3. **Tìm kiếm trên miền đáp án:** không có mảng nào cả, ta binary search trên chính giá trị đáp án với một điều kiện đơn điệu, ví dụ "r lớn nhất mà r² ≤ x" ([69. Sqrt(x)](#p0069)).
4. **Dãy "gần như" sắp xếp:** mảng bị xoay vẫn cho phép biết ít nhất một nửa là có thứ tự, đủ để quyết định bỏ nửa nào ([33. Search in Rotated Sorted Array](#p0033), [81. Search in Rotated Sorted Array II](#p0081)).
5. **Tìm điểm cắt:** binary search trên vị trí chia hai mảng thành nửa trái/nửa phải hợp lệ, như bài trung vị của hai mảng ([4. Median of Two Sorted Arrays](#p0004)).

```mermaid
flowchart TD
    P["Bài toán có dấu hiệu O(log n)<br/>hoặc dữ liệu đã sắp xếp"] --> Q1{"Dữ liệu là mảng/ma trận<br/>đã sắp xếp hoàn toàn?"}
    Q1 -- "Có" --> Q2{"Cần đúng một giá trị<br/>hay một ranh giới?"}
    Q2 -- "Một giá trị" --> A1["Khoảng đóng [lo, hi]<br/>so sánh nums[mid] với đích"]
    Q2 -- "Ranh giới / vị trí chèn" --> A2["Lower bound trên [lo, hi)"]
    Q1 -- "Không" --> Q3{"Mảng sắp xếp nhưng bị xoay?"}
    Q3 -- "Có" --> A3["Xác định nửa đã có thứ tự<br/>rồi quyết định giữ nửa nào"]
    Q3 -- "Không" --> Q4{"Có điều kiện P(x) đơn điệu<br/>trên miền đáp án?"}
    Q4 -- "Có" --> A4["Binary search trên đáp án<br/>(chú ý làm tròn mid, tràn số)"]
    Q4 -- "Không" --> Q5{"Cần chia hai dãy<br/>thành hai nửa cân bằng?"}
    Q5 -- "Có" --> A5["Binary search vị trí cắt"]
    Q5 -- "Không" --> O["Có lẽ không phải binary search:<br/>xem hai con trỏ, bảng băm, ..."]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 4 | [Median of Two Sorted Arrays](#p0004) · [▶ Hoạt hình](../../hard/0004-median-of-two-sorted-arrays/animation.html) | Khó | Binary search for the partition point on the shorter array |
| 33 | [Search in Rotated Sorted Array](#p0033) · [▶ Hoạt hình](../../medium/0033-search-in-rotated-sorted-array/animation.html) | Trung bình | Binary search that keeps the half which is still sorted |
| 34 | [Find First and Last Position of Element in Sorted Array](#p0034) · [▶ Hoạt hình](../../medium/0034-find-first-and-last-position-of-element-in-sorted-array/animation.html) | Trung bình | Two lower-bound binary searches (target and target + 1) |
| 35 | [Search Insert Position](#p0035) · [▶ Hoạt hình](../../easy/0035-search-insert-position/animation.html) | Dễ | Lower-bound binary search for the first value >= target |
| 69 | [Sqrt(x)](#p0069) · [▶ Hoạt hình](../../easy/0069-sqrtx/animation.html) | Dễ | Binary search for the largest r with r * r <= x |
| 74 | [Search a 2D Matrix](#p0074) · [▶ Hoạt hình](../../medium/0074-search-a-2d-matrix/animation.html) | Trung bình | Binary search over the matrix read as one flat sorted array |
| 81 | [Search in Rotated Sorted Array II](#p0081) · [▶ Hoạt hình](../../medium/0081-search-in-rotated-sorted-array-ii/animation.html) | Trung bình | Binary search on the sorted half, shrinking both ends when duplicates hide it |
| 153 | [Find Minimum in Rotated Sorted Array](#p0153) · [▶ Hoạt hình](../../medium/0153-find-minimum-in-rotated-sorted-array/animation.html) | Trung bình | Binary search comparing the middle with the right end |
| 154 | [Find Minimum in Rotated Sorted Array II](#p0154) · [▶ Hoạt hình](../../hard/0154-find-minimum-in-rotated-sorted-array-ii/animation.html) | Khó | Binary search against the right end, shrinking by one on ties |
| 162 | [Find Peak Element](#p0162) · [▶ Hoạt hình](../../medium/0162-find-peak-element/animation.html) | Trung bình | Binary search on the slope (compare mid with mid + 1) |
| 240 | [Search a 2D Matrix II](#p0240) · [▶ Hoạt hình](../../medium/0240-search-a-2d-matrix-ii/animation.html) | Trung bình | Staircase search from the top-right corner |
| 275 | [H-Index II](#p0275) · [▶ Hoạt hình](../../medium/0275-h-index-ii/animation.html) | Trung bình | Binary search for the first i with citations[i] >= n - i |
| 278 | [First Bad Version](#p0278) · [▶ Hoạt hình](../../easy/0278-first-bad-version/animation.html) | Dễ | Binary search for the first true of a monotone predicate |
| 374 | [Guess Number Higher or Lower](#p0374) · [▶ Hoạt hình](../../easy/0374-guess-number-higher-or-lower/animation.html) | Dễ | Binary search on a three-way answer |
| 378 | [Kth Smallest Element in a Sorted Matrix](#p0378) · [▶ Hoạt hình](../../medium/0378-kth-smallest-element-in-a-sorted-matrix/animation.html) | Trung bình | Binary search on the value + staircase count |
| 410 | [Split Array Largest Sum](#p0410) · [▶ Hoạt hình](../../hard/0410-split-array-largest-sum/animation.html) | Khó | Binary search on the answer with a greedy check |
| 436 | [Find Right Interval](#p0436) · [▶ Hoạt hình](../../medium/0436-find-right-interval/animation.html) | Trung bình | Sort starts with indices, binary search each end |
| 441 | [Arranging Coins](#p0441) · [▶ Hoạt hình](../../easy/0441-arranging-coins/animation.html) | Dễ | Binary search on the number of full rows |
| 483 | [Smallest Good Base](#p0483) · [▶ Hoạt hình](../../hard/0483-smallest-good-base/animation.html) | Khó | Try each digit count, binary search the base |
| 540 | [Single Element in a Sorted Array](#p0540) · [▶ Hoạt hình](../../medium/0540-single-element-in-a-sorted-array/animation.html) | Trung bình | Binary search on even indices by pair alignment |
| 668 | [Kth Smallest Number in Multiplication Table](#p0668) · [▶ Hoạt hình](../../hard/0668-kth-smallest-number-in-multiplication-table/animation.html) | Khó | Binary search on the answer, counting entries <= mid row by row |
| 704 | [Binary Search](#p0704) · [▶ Hoạt hình](../../easy/0704-binary-search/animation.html) | Dễ | Classic binary search on a closed interval |
| 744 | [Find Smallest Letter Greater Than Target](#p0744) · [▶ Hoạt hình](../../easy/0744-find-smallest-letter-greater-than-target/animation.html) | Dễ | Binary search for the first greater letter with wrap-around |
| 852 | [Peak Index in a Mountain Array](#p0852) · [▶ Hoạt hình](../../medium/0852-peak-index-in-a-mountain-array/animation.html) | Trung bình | Binary search on the slope: compare arr[mid] with arr[mid + 1] |
| 875 | [Koko Eating Bananas](#p0875) · [▶ Hoạt hình](../../medium/0875-koko-eating-bananas/animation.html) | Trung bình | Binary search on the answer |
| 878 | [Nth Magical Number](#p0878) · [▶ Hoạt hình](../../hard/0878-nth-magical-number/animation.html) | Khó | Binary search on the answer with inclusion-exclusion |
| 911 | [Online Election](#p0911) · [▶ Hoạt hình](../../medium/0911-online-election/animation.html) | Trung bình | Precompute the leader at each vote time, binary search per query |
| 981 | [Time Based Key-Value Store](#p0981) · [▶ Hoạt hình](../../medium/0981-time-based-key-value-store/animation.html) | Trung bình | Hash map of append-only timestamp lists with binary search |
| 1011 | [Capacity To Ship Packages Within D Days](#p1011) · [▶ Hoạt hình](../../medium/1011-capacity-to-ship-packages-within-d-days/animation.html) | Trung bình | Binary search on the answer (capacity) with a greedy check |
| 1095 | [Find in Mountain Array](#p1095) · [▶ Hoạt hình](../../hard/1095-find-in-mountain-array/animation.html) | Khó | Three binary searches |
| 1170 | [Compare Strings by Frequency of the Smallest Character](#p1170) · [▶ Hoạt hình](../../medium/1170-compare-strings-by-frequency-of-the-smallest-character/animation.html) | Trung bình | Bucket counts of f(word) with suffix sums |
| 1283 | [Find the Smallest Divisor Given a Threshold](#p1283) · [▶ Hoạt hình](../../medium/1283-find-the-smallest-divisor-given-a-threshold/animation.html) | Trung bình | Binary search on the answer |
| 1300 | [Sum of Mutated Array Closest to Target](#p1300) · [▶ Hoạt hình](../../medium/1300-sum-of-mutated-array-closest-to-target/animation.html) | Trung bình | Sort, then solve for the cap on the right segment |
| 1351 | [Count Negative Numbers in a Sorted Matrix](#p1351) · [▶ Hoạt hình](../../easy/1351-count-negative-numbers-in-a-sorted-matrix/animation.html) | Dễ | Staircase walk from the bottom-left corner |
| 1385 | [Find the Distance Value Between Two Arrays](#p1385) · [▶ Hoạt hình](../../easy/1385-find-the-distance-value-between-two-arrays/animation.html) | Dễ | Sorting and binary search |
| 1439 | [Find the Kth Smallest Sum of a Matrix With Sorted Rows](#p1439) · [▶ Hoạt hình](../../hard/1439-find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/animation.html) | Khó | Merge rows one by one, keeping only the k smallest partial sums |
| 1482 | [Minimum Number of Days to Make m Bouquets](#p1482) · [▶ Hoạt hình](../../medium/1482-minimum-number-of-days-to-make-m-bouquets/animation.html) | Trung bình | Binary search on the answer (day) |
| 1508 | [Range Sum of Sorted Subarray Sums](#p1508) · [▶ Hoạt hình](../../medium/1508-range-sum-of-sorted-subarray-sums/animation.html) | Trung bình | Binary search on the k-th sum with a sliding window over prefix sums |
| 1539 | [Kth Missing Positive Number](#p1539) · [▶ Hoạt hình](../../easy/1539-kth-missing-positive-number/animation.html) | Dễ | Binary search on the count of missing numbers before each index |
| 1552 | [Magnetic Force Between Two Balls](#p1552) · [▶ Hoạt hình](../../medium/1552-magnetic-force-between-two-balls/animation.html) | Trung bình | Binary search on the answer with a greedy feasibility check |
| 1648 | [Sell Diminishing-Valued Colored Balls](#p1648) · [▶ Hoạt hình](../../medium/1648-sell-diminishing-valued-colored-balls/animation.html) | Trung bình | Binary search the price threshold, then sum arithmetic series |
| 1713 | [Minimum Operations to Make a Subsequence](#p1713) · [▶ Hoạt hình](../../hard/1713-minimum-operations-to-make-a-subsequence/animation.html) | Khó | Map to target indices, then LIS with binary search |
| 1760 | [Minimum Limit of Balls in a Bag](#p1760) · [▶ Hoạt hình](../../medium/1760-minimum-limit-of-balls-in-a-bag/animation.html) | Trung bình | Binary search on the answer (bag size) |
| 1802 | [Maximum Value at a Given Index in a Bounded Array](#p1802) · [▶ Hoạt hình](../../medium/1802-maximum-value-at-a-given-index-in-a-bounded-array/animation.html) | Trung bình | Binary search on the answer with arithmetic-series sums |
| 1818 | [Minimum Absolute Sum Difference](#p1818) · [▶ Hoạt hình](../../medium/1818-minimum-absolute-sum-difference/animation.html) | Trung bình | Sorted copy and binary search for the best single replacement |
| 1870 | [Minimum Speed to Arrive on Time](#p1870) · [▶ Hoạt hình](../../medium/1870-minimum-speed-to-arrive-on-time/animation.html) | Trung bình | Binary search on the answer |
| 1889 | [Minimum Space Wasted From Packaging](#p1889) · [▶ Hoạt hình](../../hard/1889-minimum-space-wasted-from-packaging/animation.html) | Khó | Sort and binary-search package ranges per box size |
| 1898 | [Maximum Number of Removable Characters](#p1898) · [▶ Hoạt hình](../../medium/1898-maximum-number-of-removable-characters/animation.html) | Trung bình | Binary search on the answer with a two-pointer subsequence check |
| 1901 | [Find a Peak Element II](#p1901) · [▶ Hoạt hình](../../medium/1901-find-a-peak-element-ii/animation.html) | Trung bình | Binary search on rows, comparing each row's maximum with the cell below |
| 1964 | [Find the Longest Valid Obstacle Course at Each Position](#p1964) · [▶ Hoạt hình](../../hard/1964-find-the-longest-valid-obstacle-course-at-each-position/animation.html) | Khó | Non-decreasing LIS with tails array and upper-bound binary search |
| 2040 | [Kth Smallest Product of Two Sorted Arrays](#p2040) · [▶ Hoạt hình](../../hard/2040-kth-smallest-product-of-two-sorted-arrays/animation.html) | Khó | Binary search on the answer with per-row counting |
| 2064 | [Minimized Maximum of Products Distributed to Any Store](#p2064) · [▶ Hoạt hình](../../medium/2064-minimized-maximum-of-products-distributed-to-any-store/animation.html) | Trung bình | Binary search on the answer with a ceiling-division count |
| 2070 | [Most Beautiful Item for Each Query](#p2070) · [▶ Hoạt hình](../../medium/2070-most-beautiful-item-for-each-query/animation.html) | Trung bình | Sort by price, prefix maximum of beauty, binary search each query |
| 2071 | [Maximum Number of Tasks You Can Assign](#p2071) · [▶ Hoạt hình](../../hard/2071-maximum-number-of-tasks-you-can-assign/animation.html) | Khó | Binary search on k with a greedy deque check |
| 2111 | [Minimum Operations to Make the Array K-Increasing](#p2111) · [▶ Hoạt hình](../../hard/2111-minimum-operations-to-make-the-array-k-increasing/animation.html) | Khó | Split into k chains, longest non-decreasing subsequence by patience sorting |
| 2141 | [Maximum Running Time of N Computers](#p2141) · [▶ Hoạt hình](../../hard/2141-maximum-running-time-of-n-computers/animation.html) | Khó | Greedy: retire oversized batteries, then average |
| 2187 | [Minimum Time to Complete Trips](#p2187) · [▶ Hoạt hình](../../medium/2187-minimum-time-to-complete-trips/animation.html) | Trung bình | Binary search on the answer |
| 2226 | [Maximum Candies Allocated to K Children](#p2226) · [▶ Hoạt hình](../../medium/2226-maximum-candies-allocated-to-k-children/animation.html) | Trung bình | Binary search on the answer |
| 2300 | [Successful Pairs of Spells and Potions](#p2300) · [▶ Hoạt hình](../../medium/2300-successful-pairs-of-spells-and-potions/animation.html) | Trung bình | Sort potions, binary search the ceiling threshold per spell |
| 2332 | [The Latest Time to Catch a Bus](#p2332) · [▶ Hoạt hình](../../medium/2332-the-latest-time-to-catch-a-bus/animation.html) | Trung bình | Sorting and boarding simulation with two pointers |
| 2389 | [Longest Subsequence With Limited Sum](#p2389) · [▶ Hoạt hình](../../easy/2389-longest-subsequence-with-limited-sum/animation.html) | Dễ | Sort, prefix sums, upper-bound binary search |
| 2439 | [Minimize Maximum of Array](#p2439) · [▶ Hoạt hình](../../medium/2439-minimize-maximum-of-array/animation.html) | Trung bình | Prefix sum averages (ceil) |
| 2448 | [Minimum Cost to Make Array Equal](#p2448) · [▶ Hoạt hình](../../hard/2448-minimum-cost-to-make-array-equal/animation.html) | Khó | Weighted median |
| 2517 | [Maximum Tastiness of Candy Basket](#p2517) · [▶ Hoạt hình](../../medium/2517-maximum-tastiness-of-candy-basket/animation.html) | Trung bình | Binary search on the answer with a greedy check |
| 2528 | [Maximize the Minimum Powered City](#p2528) · [▶ Hoạt hình](../../hard/2528-maximize-the-minimum-powered-city/animation.html) | Khó | Binary search on the answer, greedy placement with a difference array |
| 2529 | [Maximum Count of Positive Integer and Negative Integer](#p2529) · [▶ Hoạt hình](../../easy/2529-maximum-count-of-positive-integer-and-negative-integer/animation.html) | Dễ | Two lower-bound binary searches (for 0 and for 1) |
| 2560 | [House Robber IV](#p2560) · [▶ Hoạt hình](../../medium/2560-house-robber-iv/animation.html) | Trung bình | Binary search on the answer with a greedy check |
| 2563 | [Count the Number of Fair Pairs](#p2563) · [▶ Hoạt hình](../../medium/2563-count-the-number-of-fair-pairs/animation.html) | Trung bình | Sort, then count pairs with sum at most X by two pointers |
| 2594 | [Minimum Time to Repair Cars](#p2594) · [▶ Hoạt hình](../../medium/2594-minimum-time-to-repair-cars/animation.html) | Trung bình | Binary search on the answer (time) |
| 2601 | [Prime Subtraction Operation](#p2601) · [▶ Hoạt hình](../../medium/2601-prime-subtraction-operation/animation.html) | Trung bình | Greedy: subtract the largest prime that keeps the array increasing |
| 2602 | [Minimum Operations to Make All Array Elements Equal](#p2602) · [▶ Hoạt hình](../../medium/2602-minimum-operations-to-make-all-array-elements-equal/animation.html) | Trung bình | Sort, prefix sums and binary search per query |
| 2616 | [Minimize the Maximum Difference of Pairs](#p2616) · [▶ Hoạt hình](../../medium/2616-minimize-the-maximum-difference-of-pairs/animation.html) | Trung bình | Binary search on the answer with greedy adjacent pairing |
| 2790 | [Maximum Number of Groups With Increasing Length](#p2790) · [▶ Hoạt hình](../../hard/2790-maximum-number-of-groups-with-increasing-length/animation.html) | Khó | Sort and compare prefix sums with triangular numbers |
| 2812 | [Find the Safest Path in a Grid](#p2812) · [▶ Hoạt hình](../../medium/2812-find-the-safest-path-in-a-grid/animation.html) | Trung bình | Multi-source BFS, then union-find opening cells by decreasing distance |
| 2861 | [Maximum Number of Alloys](#p2861) · [▶ Hoạt hình](../../medium/2861-maximum-number-of-alloys/animation.html) | Trung bình | Binary search on the answer for each machine |
| 2967 | [Minimum Cost to Make Array Equalindromic](#p2967) · [▶ Hoạt hình](../../medium/2967-minimum-cost-to-make-array-equalindromic/animation.html) | Trung bình | Median, then the nearest palindromes on each side |
| 3048 | [Earliest Second to Mark Indices I](#p3048) · [▶ Hoạt hình](../../medium/3048-earliest-second-to-mark-indices-i/animation.html) | Trung bình | Binary search on the answer with a greedy check |
| 3049 | [Earliest Second to Mark Indices II](#p3049) · [▶ Hoạt hình](../../hard/3049-earliest-second-to-mark-indices-ii/animation.html) | Khó | Binary search on the answer, backward greedy with a min-heap |
| 3281 | [Maximize Score of Numbers in Ranges](#p3281) · [▶ Hoạt hình](../../medium/3281-maximize-score-of-numbers-in-ranges/animation.html) | Trung bình | Binary search on the answer with a greedy check |
| 3288 | [Length of the Longest Increasing Path](#p3288) · [▶ Hoạt hình](../../hard/3288-length-of-the-longest-increasing-path/animation.html) | Khó | LIS on the points below and above the fixed point |
| 3296 | [Minimum Number of Seconds to Make Mountain Height Zero](#p3296) · [▶ Hoạt hình](../../medium/3296-minimum-number-of-seconds-to-make-mountain-height-zero/animation.html) | Trung bình | Binary search on the answer |
| 3356 | [Zero Array Transformation II](#p3356) · [▶ Hoạt hình](../../medium/3356-zero-array-transformation-ii/animation.html) | Trung bình | Sweep with a difference array, adding queries only when needed |
| 3357 | [Minimize the Maximum Adjacent Element Difference](#p3357) · [▶ Hoạt hình](../../hard/3357-minimize-the-maximum-adjacent-element-difference/animation.html) | Khó | Binary search on the answer with two fill values fixed by the bound |
| 3398 | [Smallest Substring With Identical Characters I](#p3398) · [▶ Hoạt hình](../../hard/3398-smallest-substring-with-identical-characters-i/animation.html) | Khó | Binary search on the answer, run splitting |
| 3399 | [Smallest Substring With Identical Characters II](#p3399) · [▶ Hoạt hình](../../hard/3399-smallest-substring-with-identical-characters-ii/animation.html) | Khó | Binary search on the answer, run splitting |
| 3449 | [Maximize the Minimum Game Score](#p3449) · [▶ Hoạt hình](../../hard/3449-maximize-the-minimum-game-score/animation.html) | Khó | Binary search on the answer with greedy check |
| 3453 | [Separate Squares I](#p3453) · [▶ Hoạt hình](../../medium/3453-separate-squares-i/animation.html) | Trung bình | Sweep line over y with exact area |
| 3464 | [Maximize the Distance Between Points on a Square](#p3464) · [▶ Hoạt hình](../../hard/3464-maximize-the-distance-between-points-on-a-square/animation.html) | Khó | Binary search on the answer with a greedy walk around the perimeter |
| 3488 | [Closest Equal Element Queries](#p3488) · [▶ Hoạt hình](../../medium/3488-closest-equal-element-queries/animation.html) | Trung bình | Group indices by value, circular neighbours |
| 3508 | [Implement Router](#p3508) · [▶ Hoạt hình](../../medium/3508-implement-router/animation.html) | Trung bình | Queue + per-destination timestamp lists with binary search |
| 3532 | [Path Existence Queries in a Graph I](#p3532) · [▶ Hoạt hình](../../medium/3532-path-existence-queries-in-a-graph-i/animation.html) | Trung bình | Component labels from gaps in a sorted array |
| 3534 | [Path Existence Queries in a Graph II](#p3534) · [▶ Hoạt hình](../../hard/3534-path-existence-queries-in-a-graph-ii/animation.html) | Khó | Sort, two-pointer reach, binary lifting over greedy jumps |
| 3605 | [Minimum Stability Factor of Array](#p3605) · [▶ Hoạt hình](../../hard/3605-minimum-stability-factor-of-array/animation.html) | Khó | Binary search on answer + greedy interval stabbing with GCD sparse table |
| 3639 | [Minimum Time to Activate String](#p3639) · [▶ Hoạt hình](../../medium/3639-minimum-time-to-activate-string/animation.html) | Trung bình | Binary search on time |
| 3661 | [Maximum Walls Destroyed by Robots](#p3661) · [▶ Hoạt hình](../../hard/3661-maximum-walls-destroyed-by-robots/animation.html) | Khó | DP over sorted robots with binary search |
| 3710 | [Maximum Partition Factor](#p3710) · [▶ Hoạt hình](../../hard/3710-maximum-partition-factor/animation.html) | Khó | Binary search on the answer with a bipartite check |
| 3748 | [Count Stable Subarrays](#p3748) · [▶ Hoạt hình](../../hard/3748-count-stable-subarrays/animation.html) | Khó | Non-decreasing runs + prefix sums |
| 3759 | [Count Elements With at Least K Greater Values](#p3759) · [▶ Hoạt hình](../../medium/3759-count-elements-with-at-least-k-greater-values/animation.html) | Trung bình | Sorting and the k-th largest value |
| 3766 | [Minimum Operations to Make Binary Palindrome](#p3766) · [▶ Hoạt hình](../../medium/3766-minimum-operations-to-make-binary-palindrome/animation.html) | Trung bình | Precomputed binary palindromes and binary search |
| 3771 | [Total Score of Dungeon Runs](#p3771) · [▶ Hoạt hình](../../medium/3771-total-score-of-dungeon-runs/animation.html) | Trung bình | Prefix sums and binary search per room |
| 3824 | [Minimum K to Reduce Array Within Limit](#p3824) · [▶ Hoạt hình](../../medium/3824-minimum-k-to-reduce-array-within-limit/animation.html) | Trung bình | Binary search on the answer |
| 3825 | [Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND](#p3825) · [▶ Hoạt hình](../../medium/3825-longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/animation.html) | Trung bình | Per-bit filter plus patience-sorting LIS |
| 3911 | [K-th Smallest Remaining Even Integer in Subarray Queries](#p3911) · [▶ Hoạt hình](../../hard/3911-k-th-smallest-remaining-even-integer-in-subarray-queries/animation.html) | Khó | Prefix counts and binary search on missing count |
| 3920 | [Maximize Fixed Points After Deletions](#p3920) · [▶ Hoạt hình](../../hard/3920-maximize-fixed-points-after-deletions/animation.html) | Khó | Sort by (index - value) then strictly increasing LIS |
| 3924 | [Minimum Threshold Path With Limited Heavy Edges](#p3924) · [▶ Hoạt hình](../../hard/3924-minimum-threshold-path-with-limited-heavy-edges/animation.html) | Khó | Binary search on threshold with 0-1 BFS |
| 3985 | [Palindromic Subarray Sum](#p3985) · [▶ Hoạt hình](../../hard/3985-palindromic-subarray-sum/animation.html) | Khó | Manacher's algorithm with prefix sums |
| 4008 | [Minimum Initial Strength to Defeat All Monsters](#p4008) · [▶ Hoạt hình](../../medium/4008-minimum-initial-strength-to-defeat-all-monsters/animation.html) | Trung bình | Difference array plus backward requirement scan |
| 4012 | [Count of Unfinished Tasks After Each Shift](#p4012) · [▶ Hoạt hình](../../medium/4012-count-of-unfinished-tasks-after-each-shift/animation.html) | Trung bình | Prefix sums plus binary search on work done |
| 4031 | [Find All Numbers Disappeared in an Array II](#p4031) · [▶ Hoạt hình](../../medium/4031-find-all-numbers-disappeared-in-an-array-ii/animation.html) | Trung bình | Presence array scan |
| 4053 | [Minimum Operations to Make Every Element Palindromic](#p4053) · [▶ Hoạt hình](../../medium/4053-minimum-operations-to-make-every-element-palindromic/animation.html) | Trung bình | Precomputed palindromes split by parity + binary search |
| 4056 | [Number of Intersecting Interval Pairs I](#p4056) · [▶ Hoạt hình](../../easy/4056-number-of-intersecting-interval-pairs-i/animation.html) | Dễ | Check every pair |
| 4057 | [Number of Intersecting Interval Pairs II](#p4057) · [▶ Hoạt hình](../../medium/4057-number-of-intersecting-interval-pairs-ii/animation.html) | Trung bình | Complement counting with sorted starts |

---

## <a id="p0004"></a>4. Median of Two Sorted Arrays

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer · [Đề bài trên LeetCode](https://leetcode.com/problems/median-of-two-sorted-arrays/) · [Lời giải 4 ngôn ngữ](../../hard/0004-median-of-two-sorted-arrays/) · **[▶ Xem hoạt hình](../../hard/0004-median-of-two-sorted-arrays/animation.html)**

### Bài toán hỏi gì

Cho hai mảng, mỗi mảng đã sắp xếp tăng dần. Tìm trung vị của tất cả các số khi gộp hai mảng lại, trong thời gian logarit chứ không phải bằng cách trộn hai mảng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMedianSortedArrays(nums1: int[], nums2: int[]) → float`

```text
nums1 = [1, 3], nums2 = [2]
→ 2.0

nums1 = [1, 2], nums2 = [3, 4]
→ 2.5

nums1 = [], nums2 = [1]
→ 1.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Ở ví dụ thứ hai, gộp hai mảng được `[1, 2, 3, 4]`. Có bốn số nên trung vị là trung bình cộng của hai số đứng giữa: `(2 + 3) / 2 = 2.5`. Còn ở ví dụ đầu, dãy gộp `[1, 2, 3]` có đúng một số đứng giữa là 2.

### Giới hạn

- `nums1.length = m`
- `nums2.length = n`
- `0 ≤ m ≤ 1000`
- `0 ≤ n ≤ 1000`
- `1 ≤ m + n ≤ 2000`
- `-10⁶ ≤ nums1[i], nums2[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** trộn hai mảng như trong merge sort rồi lấy phần tử giữa, O(m + n). Cải tiến nhỏ: chỉ trộn tới giữa, vẫn O(m + n).
- **Trung vị thực chất là gì?** Nó là điểm **chia đôi** tập hợp: nửa trái có (gần) một nửa số phần tử, và mọi phần tử bên trái ≤ mọi phần tử bên phải. Câu hỏi đổi thành: *cắt mỗi mảng ở đâu để hai phần trái gộp lại thành đúng nửa trái của tập hợp?*
- **Bậc tự do chỉ có một:** nếu lấy `i` phần tử đầu của `a` vào nửa trái, thì phải lấy đúng `j = half − i` phần tử đầu của `b`, với `half = (m + n + 1) // 2`. Chọn `i` là xong; ta chỉ cần tìm đúng một con số trong `[0, m]`.
- **Vì sao binary search được trên `i`?** Một lát cắt hợp lệ khi `a[i-1] ≤ b[j]` và `b[j-1] ≤ a[i]`. Nếu `a[i-1] > b[j]`, ta đã lấy **quá nhiều** từ `a`: mọi `i` lớn hơn còn tệ hơn, nên giảm `i`. Ngược lại nếu `b[j-1] > a[i]`, ta lấy **quá ít** từ `a`, tăng `i`. Đó là một điều kiện đơn điệu, đúng thứ binary search cần.
- **Tìm trên mảng ngắn hơn:** để `j = half − i` luôn nằm trong `[0, n]`, và để số bước là log(min(m, n)).

### Kiến thức cần có trước

- Định nghĩa trung vị cho số phần tử chẵn và lẻ.
- Binary search trên miền đáp án ([69. Sqrt(x)](#p0069)) và trên mảng có thứ tự ([35. Search Insert Position](#p0035)).
- Trộn hai mảng đã sắp xếp ([88. Merge Sorted Array](02-hai-con-tro.md#p0088)) để hiểu lời giải ngây thơ.

### Ý tưởng và sơ đồ

Hình dung lát cắt với `a = [1, 3, 8]`, `b = [7, 9, 10, 11]` (tổng 7 phần tử, `half = 4`):

```mermaid
flowchart LR
    subgraph L["Nửa trái (4 phần tử)"]
        direction TB
        AL["từ a: 1, 3<br/>aLeft = 3"]
        BL["từ b: 7, 9<br/>bLeft = 9"]
    end
    subgraph R["Nửa phải (3 phần tử)"]
        direction TB
        AR["từ a: 8<br/>aRight = 8"]
        BR["từ b: 10, 11<br/>bRight = 10"]
    end
    L --> C{"aLeft ≤ bRight: 3 ≤ 10<br/>bLeft ≤ aRight: 9 ≤ 8 ✗"}
    R --> C
    C --> D["bLeft quá lớn:<br/>lấy thêm từ a, tăng i"]
```

Các bước binary search trên `i ∈ [0, 3]` cho ví dụ đó:

```mermaid
flowchart TD
    S["lo = 0, hi = 3"] --> A["i = 1, j = 3<br/>aLeft = 1, aRight = 3<br/>bLeft = 10, bRight = 11<br/>10 > 3: lấy quá ít từ a → lo = 2"]
    A --> B["i = 2, j = 2<br/>aLeft = 3, aRight = 8<br/>bLeft = 9, bRight = 10<br/>9 > 8: lấy quá ít từ a → lo = 3"]
    B --> C["i = 3, j = 1<br/>aLeft = 8, aRight = +∞<br/>bLeft = 7, bRight = 9<br/>8 ≤ 9 và 7 ≤ +∞: hợp lệ"]
    C --> R(["Tổng lẻ: trung vị = max(8, 7) = 8"])
```

Kiểm tra: gộp lại là `1 3 7 8 9 10 11`, phần tử giữa đúng là 8. Khi một phía rỗng (`i = 0`, `i = m`, `j = 0`, `j = n`) ta dùng `−∞` / `+∞` để phép so sánh tự động đúng, không cần xét riêng.

### Các bước giải

1. Đặt `a` là mảng ngắn hơn (độ dài `m`), `b` là mảng dài hơn (độ dài `n`); `half = (m + n + 1) // 2`.
2. Binary search `i` trong `[0, m]`, `j = half − i`.
3. Đọc bốn giá trị biên `aLeft, aRight, bLeft, bRight`, thay bằng `±∞` khi vượt biên.
4. Nếu `aLeft ≤ bRight` và `bLeft ≤ aRight`: tổng lẻ trả về `max(aLeft, bLeft)`; tổng chẵn trả về trung bình của `max(aLeft, bLeft)` và `min(aRight, bRight)`.
5. Nếu `aLeft > bRight` thì `hi = i − 1`, ngược lại `lo = i + 1`.

### Độ phức tạp

- **Thời gian:** O(log(min(m, n))).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đổi bài toán "tìm giá trị" thành "tìm điểm cắt":** đặc trưng thứ tự (trái ≤ phải) thay cho việc thực sự trộn dữ liệu.
- Giảm số biến tự do: hai chỉ số `i`, `j` bị ràng buộc bởi `i + j = half`, nên chỉ còn một biến để tìm.
- Dùng giá trị canh (`±∞`) để loại bỏ các trường hợp biên.
- `half = (m + n + 1) // 2` khiến nửa trái nhiều hơn một phần tử khi tổng lẻ, nên trung vị luôn là `max` của nửa trái.
- Cách khác cũng O(log(m + n)): tìm phần tử nhỏ thứ k của hai mảng, mỗi bước loại `k/2` phần tử.

### Bài nâng cao gợi ý

- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): trung vị khi dữ liệu đến liên tục, dùng hai heap thay vì binary search.
- [2040. Kth Smallest Product of Two Sorted Arrays](#p2040): binary search trên miền đáp án kết hợp đếm trên hai mảng đã sắp xếp.
- [719. Find K-th Smallest Pair Distance](02-hai-con-tro.md#p0719): cùng tư duy "phần tử thứ k" giải bằng binary search trên giá trị và đếm.
- [410. Split Array Largest Sum](#p0410): binary search trên đáp án, một bài khó kinh điển để luyện mẫu này.

### Bài liên quan (cùng tag)

- [240. Search a 2D Matrix II](#p0240) (Array, Binary Search, Divide and Conquer)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Search, Divide and Conquer)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Search, Divide and Conquer)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Divide and Conquer)
- [1649. Create Sorted Array through Instructions](18-mang-cong-don-va-cay-fenwick.md#p1649) (Array, Binary Search, Divide and Conquer)
- [2179. Count Good Triplets in an Array](18-mang-cong-don-va-cay-fenwick.md#p2179) (Array, Binary Search, Divide and Conquer)

---

## <a id="p0033"></a>33. Search in Rotated Sorted Array

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array/) · [Lời giải 4 ngôn ngữ](../../medium/0033-search-in-rotated-sorted-array/) · **[▶ Xem hoạt hình](../../medium/0033-search-in-rotated-sorted-array/animation.html)**

### Bài toán hỏi gì

Một mảng tăng dần gồm các giá trị khác nhau đã bị "xoay" tại một điểm không biết trước (phần đuôi bị chuyển lên đầu). Tìm chỉ số của một giá trị đích trong O(log n), hoặc trả về `-1` nếu không có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `search(nums: int[], target: int) → int`

```text
nums = [4, 5, 6, 7, 0, 1, 2], target = 0
→ 4

nums = [4, 5, 6, 7, 0, 1, 2], target = 3
→ -1

nums = [1], target = 0
→ -1
```

### Giải thích ví dụ

Mảng gốc `[0, 1, 2, 4, 5, 6, 7]` đã bị xoay, đưa phần `4, 5, 6, 7` lên trước. Trong mảng hiện tại, số 0 nằm ngay sau số 7, ở chỉ số 4. Ở ví dụ thứ hai, số 3 không có trong mảng nên trả về `-1`.

### Giới hạn

- `1 ≤ nums.length ≤ 5000`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- Các giá trị trong `nums` đôi một khác nhau
- `nums` là một mảng tăng dần, có thể đã bị xoay
- `-10⁴ ≤ target ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** quét tuyến tính, O(n). Hoặc tìm điểm xoay trước (một lần binary search), rồi binary search trong đoạn phù hợp: đúng, O(log n), nhưng phải viết hai lần tìm kiếm.
- **Binary search thường hỏng ở đâu?** Nó dựa vào câu hỏi "đích nằm bên trái hay bên phải `mid`?", câu hỏi này cần toàn bộ dãy có thứ tự. Mảng xoay thì không.
- **Quan sát then chốt:** cắt mảng xoay ở bất kỳ `mid` nào, **ít nhất một nửa vẫn sắp xếp hoàn toàn**, vì điểm gãy chỉ có thể nằm ở một bên. Và với một đoạn đã sắp xếp, ta trả lời được ngay "đích có nằm trong đoạn này không" bằng cách nhìn hai đầu của nó.
- Vậy mỗi bước: (1) xác định nửa nào đã có thứ tự, (2) hỏi đích có nằm trong khoảng giá trị của nửa đó không, (3) giữ nửa đó hoặc nửa kia. Vẫn bỏ một nửa mỗi bước, vẫn O(log n).
- Nhận biết nửa có thứ tự: `nums[lo] <= nums[mid]` nghĩa là đoạn `lo..mid` không có điểm gãy.

### Kiến thức cần có trước

- Binary search trên khoảng đóng `[lo, hi]`.
- Hiểu "xoay mảng": mảng xoay gồm hai đoạn tăng dần nối nhau, mọi phần tử đoạn đầu lớn hơn mọi phần tử đoạn sau.

### Ý tưởng và sơ đồ

Với `nums = [4, 5, 6, 7, 0, 1, 2]`, `target = 0`:

```mermaid
flowchart LR
    S["lo = 0, hi = 6"] --> A["mid = 3 (7)<br/>nums[0]=4 ≤ 7: trái có thứ tự<br/>0 không thuộc [4, 7)<br/>lo = 4"]
    A --> B["mid = 5 (1)<br/>nums[4]=0 ≤ 1: trái có thứ tự<br/>0 thuộc [0, 1)<br/>hi = 4"]
    B --> C["mid = 4 (0)<br/>bằng đích"]
    C --> R(["Trả về 4"])
```

Quyết định tại mỗi bước:

```mermaid
flowchart TD
    M["Lấy mid"] --> E{"nums[mid] == target?"}
    E -- "Có" --> R(["Trả về mid"])
    E -- "Không" --> Q{"nums[lo] ≤ nums[mid]?"}
    Q -- "Có: nửa trái có thứ tự" --> L{"nums[lo] ≤ target < nums[mid]?"}
    L -- "Có" --> GL["hi = mid - 1"]
    L -- "Không" --> GR["lo = mid + 1"]
    Q -- "Không: nửa phải có thứ tự" --> P{"nums[mid] < target ≤ nums[hi]?"}
    P -- "Có" --> GR2["lo = mid + 1"]
    P -- "Không" --> GL2["hi = mid - 1"]
```

Dấu `≤` trong `nums[lo] <= nums[mid]` quan trọng khi `lo == mid` (còn hai phần tử, ví dụ `[3, 1]`): đoạn một phần tử `lo..mid` luôn được coi là có thứ tự.

### Các bước giải

1. `lo = 0`, `hi = n - 1`.
2. Khi `lo <= hi`, lấy `mid`. Nếu `nums[mid] == target`, trả về `mid`.
3. Nếu nửa trái có thứ tự: giữ nửa trái khi `nums[lo] <= target < nums[mid]`, ngược lại giữ nửa phải.
4. Nếu không, nửa phải có thứ tự: giữ nửa phải khi `nums[mid] < target <= nums[hi]`, ngược lại giữ nửa trái.
5. Khoảng rỗng: trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(log n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Binary search không đòi toàn bộ dãy có thứ tự; nó chỉ cần **mỗi bước có cách loại bỏ chắc chắn một nửa**.
- Mẫu "tìm nửa có thứ tự rồi kiểm tra khoảng" dùng lại cho nhiều bài mảng xoay.
- Cẩn thận dấu `<` và `≤` ở hai đầu khoảng: đầu đã kiểm tra (`mid`) dùng dấu nghiêm ngặt, đầu chưa kiểm tra dùng `≤`.
- Bài này dựa vào giả thiết **giá trị khác nhau**; khi có trùng lặp, phép thử `nums[lo] <= nums[mid]` có thể sai (xem [81. Search in Rotated Sorted Array II](#p0081)).

### Bài nâng cao gợi ý

- [81. Search in Rotated Sorted Array II](#p0081): cùng bài nhưng cho phép giá trị trùng, phải xử lý trường hợp không phân biệt được nửa nào có thứ tự.
- [153. Find Minimum in Rotated Sorted Array](#p0153): tìm chính điểm xoay bằng binary search.
- [154. Find Minimum in Rotated Sorted Array II](#p0154): tìm điểm xoay khi có trùng lặp, trường hợp xấu O(n).
- [162. Find Peak Element](#p0162): một ví dụ khác của binary search trên dãy không sắp xếp nhưng vẫn loại được một nửa.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)
- [153. Find Minimum in Rotated Sorted Array](#p0153) (Array, Binary Search)

---

## <a id="p0034"></a>34. Find First and Last Position of Element in Sorted Array

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) · [Lời giải 4 ngôn ngữ](../../medium/0034-find-first-and-last-position-of-element-in-sorted-array/) · **[▶ Xem hoạt hình](../../medium/0034-find-first-and-last-position-of-element-in-sorted-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên không giảm (có thể có giá trị lặp lại) và một giá trị đích. Trả về chỉ số đầu tiên và chỉ số cuối cùng nơi đích xuất hiện, hoặc `[-1, -1]` nếu không có. Yêu cầu O(log n).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `searchRange(nums: int[], target: int) → int[]`

```text
nums = [5, 7, 7, 8, 8, 10], target = 8
→ [3, 4]

nums = [5, 7, 7, 8, 8, 10], target = 6
→ [-1, -1]

nums = [], target = 0
→ [-1, -1]
```

### Giải thích ví dụ

Số 8 nằm ở hai ô liền nhau là chỉ số 3 và 4, nên vị trí đầu là 3 và vị trí cuối là 4. Ở ví dụ thứ hai, mảng nhảy từ 5 lên 7, không có số 6, nên trả về `[-1, -1]`.

### Giới hạn

- `0 ≤ nums.length ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`
- `nums` là một mảng không giảm
- `-10⁹ ≤ target ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ 1:** quét cả mảng, O(n).
- **Ngây thơ 2:** binary search tìm được *một* bản sao của đích, rồi đi sang trái và sang phải tới khi hết bản sao. Nghe có vẻ log n, nhưng nếu mảng toàn là đích (`[8, 8, 8, ..., 8]`) thì bước "đi sang hai bên" là O(n).
- **Câu hỏi đúng:** ta không cần tìm "một phần tử", ta cần tìm hai **ranh giới**: nơi bắt đầu khối các giá trị bằng đích và nơi khối đó kết thúc. Mỗi ranh giới là một binary search riêng.
- **Một hàm cho cả hai:** `lower_bound(x)` = chỉ số đầu tiên có giá trị `≥ x`.
  - Vị trí đầu = `lower_bound(target)`.
  - Vị trí cuối = (vị trí đầu tiên có giá trị `> target`) − 1. Với số nguyên, "`> target`" chính là "`≥ target + 1`", nên vị trí cuối = `lower_bound(target + 1) − 1`.
- Viết một hàm, gọi hai lần, tránh được cả đống điều kiện biên khi viết hai hàm "tìm trái nhất" và "tìm phải nhất" riêng.

### Kiến thức cần có trước

- Lower bound trên khoảng nửa mở ([35. Search Insert Position](#p0035)).
- Kiểu số nguyên và tràn số (C#: `target + 1` khi `target = int.MaxValue`).

### Ý tưởng và sơ đồ

Với `nums = [5, 7, 7, 8, 8, 10]`, `target = 8`:

```mermaid
flowchart LR
    subgraph arr["Mảng"]
        direction LR
        I0["0: 5"] --- I1["1: 7"] --- I2["2: 7"] --- I3["3: 8"] --- I4["4: 8"] --- I5["5: 10"]
    end
    LB1["lower_bound(8) = 3<br/>phần tử đầu ≥ 8"] -.-> I3
    LB2["lower_bound(9) = 5<br/>phần tử đầu ≥ 9"] -.-> I5
    LB2 --> RES(["Kết quả [3, 5 - 1] = [3, 4]"])
    LB1 --> RES
```

Trường hợp đích vắng mặt cần kiểm tra ngay sau lần gọi đầu:

```mermaid
flowchart TD
    A["first = lower_bound(target)"] --> Q{"first == n<br/>hoặc nums[first] ≠ target?"}
    Q -- "Có" --> N(["Trả về [-1, -1]"])
    Q -- "Không" --> B["last = lower_bound(target + 1) - 1"] --> R(["Trả về [first, last]"])
```

Vì sao phải kiểm tra `first == n`? Khi mọi phần tử nhỏ hơn đích, lower bound trả về `n`, và đọc `nums[n]` sẽ vượt mảng.

### Các bước giải

1. Viết `lower_bound(x)` trên `[0, n)`: nếu `nums[mid] < x` thì `lo = mid + 1`, ngược lại `hi = mid`.
2. `first = lower_bound(target)`. Nếu `first == n` hoặc `nums[first] != target`, trả về `[-1, -1]`.
3. Trả về `[first, lower_bound(target + 1) - 1]`.

### Độ phức tạp

- **Thời gian:** O(log n), hai lần binary search.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đếm số lần xuất hiện** của `x` trong mảng sắp xếp = `lower_bound(x + 1) - lower_bound(x)`, cũng O(log n).
- Với số nguyên, upper bound (phần tử đầu `> x`) = lower bound của `x + 1`. Với số thực hay chuỗi thì không dùng mẹo này được; khi đó viết upper bound bằng điều kiện `nums[mid] <= x`.
- Coi chừng tràn số ở `target + 1` trong các ngôn ngữ có `int` cố định.
- Đừng "tìm một bản rồi lan ra": nó phá hỏng đảm bảo log n trong trường hợp xấu.

### Bài nâng cao gợi ý

- [35. Search Insert Position](#p0035): bản một ranh giới của cùng ý tưởng.
- [2529. Maximum Count of Positive Integer and Negative Integer](#p2529): hai lần lower bound (quanh số 0) để đếm số âm và số dương.
- [275. H-Index II](#p0275): tìm ranh giới trên mảng sắp xếp với điều kiện phụ thuộc cả giá trị lẫn chỉ số.
- [153. Find Minimum in Rotated Sorted Array](#p0153): tìm ranh giới khi mảng không còn sắp xếp hoàn toàn.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)
- [153. Find Minimum in Rotated Sorted Array](#p0153) (Array, Binary Search)

---

## <a id="p0035"></a>35. Search Insert Position

**Độ khó:** Dễ · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/search-insert-position/) · [Lời giải 4 ngôn ngữ](../../easy/0035-search-insert-position/) · **[▶ Xem hoạt hình](../../easy/0035-search-insert-position/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên đã sắp xếp tăng dần, các giá trị khác nhau, và một giá trị đích. Trả về chỉ số của đích nếu nó có trong mảng; nếu không, trả về vị trí mà ta phải chèn nó vào để mảng vẫn có thứ tự. Yêu cầu thời gian logarit.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `searchInsert(nums: int[], target: int) → int`

```text
nums = [1, 3, 5, 6], target = 5
→ 2

nums = [1, 3, 5, 6], target = 2
→ 1

nums = [1, 3, 5, 6], target = 7
→ 4
```

### Giải thích ví dụ

Ở ví dụ thứ hai, số 2 không có trong mảng; muốn giữ thứ tự thì phải chèn nó vào giữa 1 và 3, tức tại chỉ số 1. Ở ví dụ thứ ba, 7 lớn hơn mọi phần tử nên được chèn vào cuối, tại chỉ số 4.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- `nums` chứa các giá trị đôi một khác nhau, được sắp xếp tăng dần
- `-10⁴ ≤ target ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** duyệt từ trái sang phải, dừng ở phần tử đầu tiên không nhỏ hơn đích. O(n), đúng nhưng không đạt yêu cầu log n.
- **Nhìn hai câu hỏi thành một:** "đích ở đâu?" và "chèn đích vào đâu?" thực chất cùng một đáp án: **chỉ số đầu tiên có giá trị ≥ đích**. Nếu đích có mặt, chỗ đó chứa đích; nếu không, đó đúng là chỗ đích thuộc về. Nếu mọi phần tử đều nhỏ hơn, đáp án là `n`.
- **Vì sao binary search được:** điều kiện `nums[i] >= target` cho dãy kết quả dạng `sai, sai, ..., đúng, đúng`. Ta không tìm một giá trị, ta tìm **ranh giới** giữa hai vùng. Đây chính là hàm *lower bound* nổi tiếng, và nó sẽ quay lại ở rất nhiều bài khác.
- Dùng khoảng nửa mở `[0, n)` thì đáp án "sau phần tử cuối" (`n`) tự nhiên nằm trong khoảng, không cần xét riêng.

### Kiến thức cần có trước

- Mảng đã sắp xếp, chỉ số bắt đầu từ 0.
- Ý tưởng chia đôi: mỗi bước bỏ đi một nửa số ứng viên, nên chỉ cần khoảng log₂ n bước.

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 5, 6]`, `target = 4` (đáp án là 2, vì 4 nằm giữa 3 và 5):

```mermaid
flowchart LR
    S["lo = 0, hi = 4<br/>khoảng [0, 4)"] --> A["mid = 2, nums[2] = 5 ≥ 4<br/>ranh giới ở mid hoặc bên trái<br/>hi = 2"]
    A --> B["mid = 1, nums[1] = 3 < 4<br/>ranh giới ở bên phải<br/>lo = 2"]
    B --> R(["lo = hi = 2<br/>trả về 2"])
```

Bất biến cần giữ: mọi chỉ số `< lo` chắc chắn có giá trị nhỏ hơn đích, mọi chỉ số `≥ hi` chắc chắn có giá trị ≥ đích. Khi `lo == hi`, ranh giới chính là `lo`.

```mermaid
flowchart TD
    L{"lo < hi?"} -- "Không" --> R(["Trả về lo"])
    L -- "Có" --> M["mid = (lo + hi) // 2"]
    M --> Q{"nums[mid] < target?"}
    Q -- "Có: mid thuộc vùng 'quá nhỏ'" --> U["lo = mid + 1"] --> L
    Q -- "Không: mid có thể là ranh giới" --> V["hi = mid"] --> L
```

### Các bước giải

1. Đặt `lo = 0`, `hi = len(nums)`.
2. Khi `lo < hi`: tính `mid`; nếu `nums[mid] < target` thì `lo = mid + 1`, ngược lại `hi = mid`.
3. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(log n), khoảng tìm kiếm giảm một nửa mỗi bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Lower bound** là viên gạch nền của binary search: thuộc lòng nó, nhiều bài khác chỉ là gọi lower bound một hai lần.
- `hi = mid` (không phải `mid - 1`) vì `mid` vẫn có thể là đáp án; vòng lặp `lo < hi` vẫn dừng vì `mid` luôn nhỏ hơn `hi`.
- Chọn `hi = n` chứ không phải `n - 1` để bao gồm cả khả năng "chèn vào cuối".
- Thư viện chuẩn có sẵn: Python `bisect.bisect_left`, C# `Array.BinarySearch` (trả về bù bit `~index` khi không tìm thấy).

### Bài nâng cao gợi ý

- [34. Find First and Last Position of Element in Sorted Array](#p0034): dùng lower bound hai lần để tìm vị trí đầu và cuối của một giá trị lặp lại.
- [704. Binary Search](#p0704): bản cơ bản nhất, tìm đúng một giá trị, so sánh hai cách viết khoảng đóng và nửa mở.
- [278. First Bad Version](#p0278): cùng ranh giới `sai...đúng`, nhưng điều kiện là một hàm gọi API thay vì mảng.
- [744. Find Smallest Letter Greater Than Target](#p0744): biến thể upper bound, có vòng quay về đầu mảng.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)
- [153. Find Minimum in Rotated Sorted Array](#p0153) (Array, Binary Search)

---

## <a id="p0069"></a>69. Sqrt(x)

**Độ khó:** Dễ · **Tag:** Math, Binary Search, Newton's Method · [Đề bài trên LeetCode](https://leetcode.com/problems/sqrtx/) · [Lời giải 4 ngôn ngữ](../../easy/0069-sqrtx/) · **[▶ Xem hoạt hình](../../easy/0069-sqrtx/animation.html)**

### Bài toán hỏi gì

Cho một số nguyên không âm `x` (vừa với 32 bit), tính căn bậc hai của nó làm tròn xuống thành số nguyên, mà không được dùng hàm căn hay hàm lũy thừa có sẵn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mySqrt(x: int) → int`

```text
x = 4
→ 2

x = 8
→ 2

x = 0
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `2 × 2 = 4` không vượt quá 8 nhưng `3 × 3 = 9` đã vượt, nên căn bậc hai của 8 (khoảng 2.83) làm tròn xuống là 2. Ở ví dụ đầu, `2 × 2 = 4` nên đáp án đúng bằng 2.

### Giới hạn

- `0 ≤ x ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ:** thử `r = 0, 1, 2, ...` cho tới khi `r * r > x`. Với `x ≈ 2·10⁹` cần khoảng 46 nghìn bước: chạy được, nhưng là O(√x) và không dạy ta điều gì.
- **Đổi câu hỏi:** đáp án là **số `r` lớn nhất thỏa `r * r ≤ x`**. Điều kiện `r * r ≤ x` đúng với mọi `r` từ 0 tới đáp án và sai với mọi `r` lớn hơn: dãy `đúng...đúng, sai...sai`.
- Không có mảng nào ở đây, nhưng binary search không cần mảng. Nó chỉ cần một **miền ứng viên có thứ tự** (`0..x`) và một **điều kiện đơn điệu**. Đây là mẫu "tìm kiếm trên miền đáp án", một trong những ý tưởng mạnh nhất của chương.
- Hai cái bẫy mà bài dễ này cố tình đặt ra: **làm tròn `mid`** và **tràn số** khi tính `mid * mid`.

### Kiến thức cần có trước

- Lower bound và bất biến của khoảng tìm kiếm ([35. Search Insert Position](#p0035)).
- Giới hạn của kiểu số: `int` 32 bit tối đa khoảng 2,1·10⁹; JavaScript chính xác tới 2⁵³.

### Ý tưởng và sơ đồ

Ta giữ `lo` là một giá trị **đã biết là thỏa** (`lo² ≤ x`) và `hi` là chặn trên. Vì nhánh thành công gán `lo = mid`, nếu `mid` làm tròn xuống thì với khoảng `[lo, lo+1]` ta có `mid = lo`, khoảng không co lại và vòng lặp chạy mãi. Do đó lấy `mid = (lo + hi + 1) // 2`.

Trace với `x = 8` (đáp án 2):

```mermaid
flowchart LR
    S["lo = 0, hi = 8"] --> A["mid = 4, 16 > 8<br/>hi = 3"]
    A --> B["mid = 2, 4 ≤ 8<br/>lo = 2"]
    B --> C["mid = 3, 9 > 8<br/>hi = 2"]
    C --> R(["lo = hi = 2<br/>trả về 2"])
```

```mermaid
flowchart TD
    L{"lo < hi?"} -- "Không" --> R(["Trả về lo"])
    L -- "Có" --> M["mid = (lo + hi + 1) // 2<br/>làm tròn lên"]
    M --> Q{"mid * mid ≤ x?<br/>(JS: mid ≤ x / mid,<br/>C#: tính bằng long)"}
    Q -- "Có: mid hợp lệ" --> U["lo = mid"] --> L
    Q -- "Không: mid quá lớn" --> V["hi = mid - 1"] --> L
```

Về tràn số: `mid` có thể tới khoảng 10⁹, `mid * mid` khoảng 10¹⁸, vượt `int` 32 bit. Lời giải C# đổi sang `long`; JavaScript so sánh `mid <= x / mid` để tích không vượt 2⁵³; Python không có giới hạn.

### Các bước giải

1. `lo = 0`, `hi = x`.
2. Khi `lo < hi`: `mid = (lo + hi + 1) // 2`; nếu `mid * mid ≤ x` thì `lo = mid`, ngược lại `hi = mid - 1`.
3. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(log x), khoảng 31 vòng lặp với `x` 32 bit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Binary search trên đáp án:** khi đề hỏi "giá trị lớn nhất/nhỏ nhất sao cho ...", hãy kiểm tra xem điều kiện có đơn điệu không.
- Quy tắc làm tròn: cập nhật `lo = mid` thì `mid` làm tròn **lên**; cập nhật `hi = mid` thì làm tròn **xuống**.
- Luôn ước lượng độ lớn của phép nhân trước khi viết; đổi `a * b ≤ c` thành `a ≤ c / b` là mẹo tránh tràn quen thuộc.
- Phương pháp Newton (`r = (r + x / r) / 2`) hội tụ nhanh hơn, nhưng binary search dễ chứng minh đúng hơn.

### Bài nâng cao gợi ý

- [367. Valid Perfect Square](05-toan-va-bit.md#p0367): cùng cách tìm, chỉ khác câu hỏi cuối "có bằng đúng không".
- [50. Pow(x, n)](05-toan-va-bit.md#p0050): phép lũy thừa nhanh, cũng dựa trên ý tưởng chia đôi số mũ.
- [875. Koko Eating Bananas](#p0875): binary search trên miền đáp án với điều kiện phức tạp hơn (tốc độ ăn đủ nhanh hay chưa).
- [1011. Capacity To Ship Packages Within D Days](#p1011): cùng khuôn "tìm giá trị nhỏ nhất thỏa điều kiện kiểm tra được bằng tham lam".

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](05-toan-va-bit.md#p0367) (Binary Search, Math)
- [400. Nth Digit](05-toan-va-bit.md#p0400) (Binary Search, Math)
- [441. Arranging Coins](#p0441) (Binary Search, Math)
- [483. Smallest Good Base](#p0483) (Binary Search, Math)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Binary Search, Math)

---

## <a id="p0074"></a>74. Search a 2D Matrix

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/search-a-2d-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/0074-search-a-2d-matrix/) · **[▶ Xem hoạt hình](../../medium/0074-search-a-2d-matrix/animation.html)**

### Bài toán hỏi gì

Cho một ma trận `m × n` trong đó mỗi hàng tăng dần, và phần tử đầu của mỗi hàng lớn hơn phần tử cuối của hàng ngay trên. Cho biết một giá trị đích có nằm trong ma trận hay không, với thời gian logarit.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `searchMatrix(matrix: int[][], target: int) → bool`

```text
matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]
target = 3
→ true

matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]
target = 13
→ false

matrix = [[1]], target = 1
→ true
```

### Giải thích ví dụ

Số 3 nằm ở hàng đầu, vị trí thứ hai, nên kết quả là `true`. Ở ví dụ thứ hai, 13 chỉ có thể nằm ở hàng `[10, 11, 16, 20]`, nhưng hàng đó nhảy từ 11 sang 16 nên kết quả là `false`.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ m, n ≤ 100`
- `-10⁴ ≤ matrix[i][j], target ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi ô, O(m·n). Khá hơn một chút: binary search trong từng hàng, O(m·log n). Cả hai đều bỏ phí tính chất thứ hai của đề.
- **Quan sát then chốt:** hai tính chất cộng lại nghĩa là nếu đọc ma trận **theo từng hàng nối tiếp nhau**, ta được **một dãy tăng dần duy nhất** dài `m·n`. Ma trận chỉ là một mảng đã sắp xếp bị "gập" thành nhiều dòng.
- Ta không cần dựng dãy đó ra (tốn O(m·n) bộ nhớ). Chỉ cần biết chuyển **chỉ số phẳng** `k` về tọa độ: hàng `k / n`, cột `k % n` (chia nguyên). Thế là binary search thông thường chạy thẳng trên ma trận.
- Cách tương đương: binary search lần một để chọn hàng (hàng cuối có phần tử đầu ≤ đích), lần hai trong hàng đó. Cùng O(log(m·n)), nhưng cách "mảng phẳng" ngắn hơn và ít điều kiện biên hơn.

### Kiến thức cần có trước

- Binary search tìm đúng một giá trị trên khoảng đóng `[lo, hi]`.
- Lưu trữ ma trận theo hàng (row-major): ô `(r, c)` có chỉ số phẳng `r·n + c`.

### Ý tưởng và sơ đồ

Ma trận 3 × 4 đọc như mảng phẳng:

```mermaid
flowchart LR
    subgraph M["Ma trận 3 × 4"]
        direction TB
        R0["hàng 0: 1, 3, 5, 7"]
        R1["hàng 1: 10, 11, 16, 20"]
        R2["hàng 2: 23, 30, 34, 60"]
    end
    M --> F["Mảng phẳng chỉ số 0..11:<br/>1 3 5 7 10 11 16 20 23 30 34 60"]
    F --> K["k = 6 → hàng 6 / 4 = 1<br/>cột 6 % 4 = 2 → giá trị 16"]
```

Trace tìm `target = 3`:

```mermaid
flowchart LR
    S["lo = 0, hi = 11"] --> A["mid = 5 → (1, 1) = 11<br/>11 > 3: hi = 4"]
    A --> B["mid = 2 → (0, 2) = 5<br/>5 > 3: hi = 1"]
    B --> C["mid = 0 → (0, 0) = 1<br/>1 < 3: lo = 1"]
    C --> D["mid = 1 → (0, 1) = 3<br/>bằng đích"]
    D --> R(["Trả về true"])
```

### Các bước giải

1. `lo = 0`, `hi = m·n - 1`.
2. Khi `lo <= hi`: `mid = (lo + hi) / 2`, `value = matrix[mid / n][mid % n]`.
3. Bằng đích thì trả `true`; nhỏ hơn thì `lo = mid + 1`; lớn hơn thì `hi = mid - 1`.
4. Hết vòng lặp: trả `false`.

### Độ phức tạp

- **Thời gian:** O(log(m·n)) = O(log m + log n).
- **Bộ nhớ:** O(1), không tạo mảng phẳng thật.

### Sau bài này bạn nên biết

- **Đổi chỉ số phẳng ↔ tọa độ 2 chiều** là kỹ năng dùng lại rất nhiều (duyệt lưới, union-find trên lưới, BFS mã hóa trạng thái).
- Khi một cấu trúc "trông" hai chiều nhưng thứ tự thực chất là một chiều, hãy làm phẳng nó trong đầu.
- Chia cho `n` (số cột), không phải `m`: nhầm chỗ này là lỗi phổ biến nhất.
- Với ma trận lớn, `m·n` có thể tràn `int`; ở đây kích thước tối đa 100 × 100 nên an toàn.

### Bài nâng cao gợi ý

- [240. Search a 2D Matrix II](#p0240): chỉ hàng và cột riêng lẻ tăng dần, không còn làm phẳng được; dùng "bước cầu thang" từ góc trên phải, O(m + n).
- [378. Kth Smallest Element in a Sorted Matrix](#p0378): binary search trên miền giá trị, đếm số phần tử ≤ mid bằng bước cầu thang.
- [33. Search in Rotated Sorted Array](#p0033): binary search khi thứ tự bị phá một phần do xoay mảng.

### Bài liên quan (cùng tag)

- [240. Search a 2D Matrix II](#p0240) (Array, Binary Search, Matrix)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Matrix)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Matrix)
- [778. Swim in Rising Water](14-do-thi-bfs-dfs.md#p0778) (Array, Binary Search, Matrix)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Binary Search, Matrix)
- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337) (Array, Binary Search, Matrix)

---

## <a id="p0081"></a>81. Search in Rotated Sorted Array II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0081-search-in-rotated-sorted-array-ii/) · **[▶ Xem hoạt hình](../../medium/0081-search-in-rotated-sorted-array-ii/animation.html)**

### Bài toán hỏi gì

Một mảng không giảm (được phép có giá trị trùng nhau) đã bị xoay tại một điểm không biết trước. Cho biết một giá trị đích có xuất hiện trong mảng hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `search(nums: int[], target: int) → bool`

```text
nums = [2, 5, 6, 0, 0, 1, 2], target = 0
→ true

nums = [2, 5, 6, 0, 0, 1, 2], target = 3
→ false

nums = [1], target = 1
→ true
```

### Giải thích ví dụ

Số 0 có mặt ở chỉ số 3 và 4 nên kết quả là `true`. Ở ví dụ thứ hai, mảng chỉ có các giá trị 0, 1, 2, 5, 6, không có số 3, nên kết quả là `false`.

### Giới hạn

- `1 ≤ nums.length ≤ 5000`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- Dữ liệu đảm bảo `nums` đã bị xoay tại một điểm nào đó
- `-10⁴ ≤ target ≤ 10⁴`

### Cách nghĩ

- Đây là [33. Search in Rotated Sorted Array](#p0033) cộng thêm **giá trị trùng**. Câu hỏi đầu tiên nên đặt ra: lập luận của bài 33 còn đúng ở chỗ nào, và hỏng ở chỗ nào?
- Ý chính vẫn đúng: cắt ở `mid`, ít nhất một nửa có thứ tự. Thứ bị hỏng là **cách nhận biết** nửa nào có thứ tự. Ở bài 33, `nums[lo] <= nums[mid]` chắc chắn nghĩa là nửa trái không có điểm gãy. Giờ hãy xét `[1, 1, 1, 3, 1]`: `nums[lo] = nums[mid] = nums[hi] = 1`, điểm gãy nằm bên phải; còn với `[1, 3, 1, 1, 1]` thì điểm gãy nằm bên trái. Nhìn ba giá trị ở hai đầu và giữa, hai trường hợp giống hệt nhau.
- **Thoát khỏi chỗ mập mờ:** khi `nums[lo] == nums[mid] == nums[hi]` và `nums[mid]` không phải đích, thì hai đầu cũng không phải đích (chúng bằng `nums[mid]`). Bỏ chúng đi (`lo++`, `hi--`) là an toàn, không mất đáp án. Sau vài lần như vậy, hoặc hai đầu khác nhau và ta lại phân biệt được, hoặc khoảng rỗng.
- **Cái giá:** mỗi lần như vậy chỉ thu hẹp 2 phần tử, nên trường hợp xấu (gần như mọi giá trị bằng nhau) là O(n). Đây không phải do lời giải kém: một giá trị khác biệt có thể nằm ở **bất kỳ đâu** giữa một biển giá trị bằng nhau, và không thuật toán nào tìm được nó mà không xem gần hết các ô.

### Kiến thức cần có trước

- Lời giải và lập luận "nửa có thứ tự" của [33. Search in Rotated Sorted Array](#p0033).
- Phân biệt độ phức tạp trung bình và trường hợp xấu nhất.

### Ý tưởng và sơ đồ

Cây quyết định so với bài 33 chỉ thêm một nhánh ở trên cùng:

```mermaid
flowchart TD
    M["Lấy mid"] --> E{"nums[mid] == target?"}
    E -- "Có" --> R(["Trả về true"])
    E -- "Không" --> D{"nums[lo] == nums[mid] == nums[hi]?"}
    D -- "Có: không biết nửa nào có thứ tự" --> S["lo++, hi--<br/>(hai đầu chắc chắn không phải đích)"]
    D -- "Không" --> Q{"nums[lo] ≤ nums[mid]?"}
    Q -- "Có" --> L["Nửa trái có thứ tự:<br/>xét target thuộc [nums[lo], nums[mid])"]
    Q -- "Không" --> P["Nửa phải có thứ tự:<br/>xét target thuộc (nums[mid], nums[hi]]"]
```

Trace với `nums = [1, 0, 1, 1, 1]`, `target = 0`:

```mermaid
flowchart LR
    S["lo = 0, hi = 4<br/>mid = 2: 1, 1, 1 bằng nhau"] --> A["lo = 1, hi = 3"]
    A --> B["mid = 2 (1)<br/>nums[1]=0 ≤ 1: trái có thứ tự<br/>0 thuộc [0, 1): hi = 1"]
    B --> C["mid = 1 (0)<br/>bằng đích"]
    C --> R(["Trả về true"])
```

Lưu ý nhánh "trái có thứ tự" ở đây vẫn đúng: khi không phải cả ba giá trị bằng nhau, `nums[lo] <= nums[mid]` lại đảm bảo được nửa trái không có điểm gãy.

### Các bước giải

1. `lo = 0`, `hi = n - 1`.
2. Khi `lo <= hi`: lấy `mid`; nếu `nums[mid] == target`, trả `true`.
3. Nếu `nums[lo] == nums[mid] == nums[hi]`: `lo++`, `hi--`, sang vòng tiếp.
4. Ngược lại xử lý như bài 33: nửa trái có thứ tự thì kiểm tra `nums[lo] <= target < nums[mid]`; nếu không thì nửa phải có thứ tự, kiểm tra `nums[mid] < target <= nums[hi]`.
5. Hết vòng lặp: trả `false`.

### Độ phức tạp

- **Thời gian:** trung bình O(log n), xấu nhất O(n) khi hầu hết các giá trị bằng nhau.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi thêm một ràng buộc mới (ở đây là trùng lặp), hãy tìm **chính xác** bước nào trong lập luận cũ bị hỏng, rồi chỉ vá bước đó.
- Thao tác "loại bỏ phần tử chắc chắn không phải đáp án" là cách thoát khỏi trạng thái mập mờ mà vẫn đúng.
- Biết lúc nào giới hạn dưới của bài toán là O(n): đừng cố tìm lời giải log n không tồn tại.

### Bài nâng cao gợi ý

- [154. Find Minimum in Rotated Sorted Array II](#p0154): tìm điểm xoay khi có trùng, cùng mẹo thu hẹp đầu mút và cùng trường hợp xấu O(n).
- [153. Find Minimum in Rotated Sorted Array](#p0153): bản không trùng, luôn O(log n).
- [34. Find First and Last Position of Element in Sorted Array](#p0034): một cách khác xử lý giá trị trùng trong binary search, bằng ranh giới.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [153. Find Minimum in Rotated Sorted Array](#p0153) (Array, Binary Search)

---

## <a id="p0153"></a>153. Find Minimum in Rotated Sorted Array

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) · [Lời giải 4 ngôn ngữ](../../medium/0153-find-minimum-in-rotated-sorted-array/) · **[▶ Xem hoạt hình](../../medium/0153-find-minimum-in-rotated-sorted-array/animation.html)**

### Bài toán hỏi gì

Một mảng tăng dần gồm các giá trị khác nhau đã bị xoay (một phần đầu bị chuyển xuống cuối) với số bước không biết trước. Tìm giá trị nhỏ nhất trong O(log n).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMin(nums: int[]) → int`

```text
nums = [3, 4, 5, 1, 2]
→ 1

nums = [4, 5, 6, 7, 0, 1, 2]
→ 0

nums = [11, 13, 15, 17]
→ 11
```

### Giải thích ví dụ

Mảng gốc là `[1, 2, 3, 4, 5]`, phần `1, 2` bị đẩy xuống sau `3, 4, 5`, và số nhỏ nhất là 1. Ở ví dụ thứ ba, xoay trọn vòng nên mảng vẫn tăng dần như cũ, số nhỏ nhất nằm ngay đầu là 11.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 5000`
- `-5000 ≤ nums[i] ≤ 5000`
- Các số nguyên trong `nums` đôi một khác nhau
- `nums` đã được sắp xếp rồi xoay từ `1` đến `n` lần

### Cách nghĩ

- **Ngây thơ:** quét cả mảng lấy min, O(n). Không đạt yêu cầu O(log n).
- **Hình dung đúng:** mảng xoay là **hai đoạn tăng** nối nhau, và mọi phần tử đoạn đầu đều lớn hơn mọi phần tử đoạn sau. Giá trị nhỏ nhất chính là **phần tử đầu tiên của đoạn sau**, tức chỗ giá trị "tụt xuống".
- **Câu hỏi then chốt:** nhìn `nums[mid]`, làm sao biết `mid` thuộc đoạn đầu hay đoạn sau? So với **đầu phải** `nums[hi]`:
  - `nums[mid] > nums[hi]`: `mid` ở đoạn đầu (cao), chỗ tụt nằm **sau** `mid`, nên `lo = mid + 1`.
  - `nums[mid] < nums[hi]`: đoạn `mid..hi` tăng liền mạch, không có gì bên phải nhỏ hơn `nums[mid]`; đáp án ở `mid` hoặc bên trái, nên `hi = mid` (không phải `mid - 1`, vì `mid` có thể chính là đáp án).
- **Vì sao so với đầu phải mà không phải đầu trái?** Nếu đoạn đang xét không bị xoay (đã tăng hoàn toàn), so với đầu trái sẽ cho `nums[lo] <= nums[mid]` giống hệt trường hợp "đang ở đoạn cao", và ta sẽ đi sai hướng. So với `nums[hi]` thì trường hợp không xoay rơi tự nhiên vào nhánh `hi = mid`.
- Đây là dạng **binary search tìm biên**: vòng `while lo < hi`, một nhánh `lo = mid + 1`, một nhánh `hi = mid`, kết thúc khi `lo == hi` là đáp án.

### Kiến thức cần có trước

- Binary search, đặc biệt dạng thu hẹp về một điểm (`lo < hi`, `hi = mid`) như trong [35. Search Insert Position](#p0035).
- Cấu trúc mảng xoay đã gặp ở [33. Search in Rotated Sorted Array](#p0033).

### Ý tưởng và sơ đồ

Với `nums = [4, 5, 6, 7, 0, 1, 2]`:

```mermaid
flowchart LR
    S["lo = 0, hi = 6"] --> A["mid = 3: 7 > 2<br/>chỗ tụt bên phải<br/>lo = 4"]
    A --> B["mid = 5: 1 < 2<br/>mid..hi tăng<br/>hi = 5"]
    B --> C["mid = 4: 0 < 1<br/>hi = 4"]
    C --> R(["lo = hi = 4<br/>trả về 0"])
```

Quyết định tại mỗi bước chỉ có hai nhánh:

```mermaid
flowchart TD
    M["mid = (lo + hi) / 2"] --> Q{"nums[mid] > nums[hi]?"}
    Q -- "Có: mid ở đoạn cao" --> L["lo = mid + 1"]
    Q -- "Không: mid..hi tăng" --> H["hi = mid"]
    L --> C{"lo < hi?"}
    H --> C
    C -- "Có" --> M
    C -- "Không" --> R(["Trả về nums[lo]"])
```

Vì các giá trị khác nhau và `mid < hi`, trường hợp `nums[mid] == nums[hi]` không xảy ra.

### Các bước giải

1. `lo = 0`, `hi = n - 1`.
2. Khi `lo < hi`: tính `mid`; nếu `nums[mid] > nums[hi]` thì `lo = mid + 1`, ngược lại `hi = mid`.
3. Trả về `nums[lo]`.

### Độ phức tạp

- **Thời gian:** O(log n), khoảng tìm kiếm giảm một nửa mỗi bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Binary search không cần mảng sắp xếp; nó cần một **phép thử chia mảng thành hai phần đơn điệu** ("trước chỗ tụt" và "từ chỗ tụt trở đi").
- Chọn **mốc so sánh** khéo léo (ở đây là `nums[hi]`) giúp gộp trường hợp không xoay vào trường hợp chung.
- Khi `mid` có thể là đáp án, dùng `hi = mid` và điều kiện `lo < hi` để tránh vòng lặp vô hạn và lỗi lệch một.
- Biết vị trí min cũng là biết **số bước xoay**, từ đó giải được [33. Search in Rotated Sorted Array](#p0033) bằng hai lần binary search.

### Bài nâng cao gợi ý

- [154. Find Minimum in Rotated Sorted Array II](#p0154): cùng bài nhưng có giá trị trùng, phải xử lý trường hợp `nums[mid] == nums[hi]`.
- [33. Search in Rotated Sorted Array](#p0033): tìm một giá trị đích trong mảng xoay.
- [162. Find Peak Element](#p0162): binary search trên mảng không sắp xếp, dựa vào độ dốc.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p0154"></a>154. Find Minimum in Rotated Sorted Array II

**Độ khó:** Khó · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0154-find-minimum-in-rotated-sorted-array-ii/) · **[▶ Xem hoạt hình](../../hard/0154-find-minimum-in-rotated-sorted-array-ii/animation.html)**

### Bài toán hỏi gì

Giống [153. Find Minimum in Rotated Sorted Array](#p0153): tìm giá trị nhỏ nhất của một mảng không giảm đã bị xoay. Điểm khác: các giá trị **có thể trùng nhau**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMin(nums: int[]) → int`

```text
nums = [1, 3, 5]
→ 1

nums = [2, 2, 2, 0, 1]
→ 0

nums = [7]
→ 7
```

### Giải thích ví dụ

Ở ví dụ thứ hai, mảng gốc là `[0, 1, 2, 2, 2]`, ba số 2 bằng nhau bị chuyển lên đầu nên thành `[2, 2, 2, 0, 1]`. Giá trị nhỏ nhất là 0, nay nằm ở chỉ số 3.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 5000`
- `-5000 ≤ nums[i] ≤ 5000`
- `nums` đã được sắp xếp rồi xoay từ `1` đến `n` lần

### Cách nghĩ

- **Xuất phát từ [153. Find Minimum in Rotated Sorted Array](#p0153):** so `nums[mid]` với `nums[hi]`. Hai trường hợp nghiêm ngặt vẫn đúng nguyên vẹn:
  - `nums[mid] > nums[hi]`: chỗ tụt nằm sau `mid`, `lo = mid + 1`.
  - `nums[mid] < nums[hi]`: đoạn `mid..hi` không giảm, `hi = mid`.
- **Trường hợp mới `nums[mid] == nums[hi]`:** đây là chỗ trùng lặp phá hỏng thông tin. So sánh hai mảng `[1, 0, 1, 1, 1]` và `[1, 1, 1, 0, 1]`: cả hai đều có `nums[mid] == nums[hi] == 1`, nhưng chỗ tụt một bên nằm trái `mid`, một bên nằm phải. **Không có cách nào** biết nên bỏ nửa nào chỉ từ ba giá trị ta nhìn thấy.
- **Câu hỏi then chốt:** nếu không bỏ được một nửa, có bỏ được **ít nhất một phần tử** một cách an toàn không? Có: bỏ `hi`. Vì `nums[hi] == nums[mid]`, giá trị đó vẫn còn ở `mid`, nên nếu `nums[hi]` là giá trị nhỏ nhất thì ta cũng không mất nó. (Đề chỉ hỏi **giá trị**, không hỏi chỉ số, nên điều này đủ.)
- **Cái giá:** mỗi lần gặp bằng nhau ta chỉ thu hẹp một phần tử. Với mảng gần như toàn giá trị giống nhau, ví dụ `[1, 1, 1, ..., 0, 1, 1]`, thuật toán suy biến thành O(n). Đây là giới hạn của bài toán chứ không phải của cách giải: mọi thuật toán đều phải nhìn gần hết mảng mới tìm được số `0` lẻ loi đó.

### Kiến thức cần có trước

- Lời giải [153. Find Minimum in Rotated Sorted Array](#p0153) và lý do so với đầu phải.
- Binary search dạng `while lo < hi` với `hi = mid`.
- Phân tích trường hợp xấu nhất so với trường hợp trung bình.

### Ý tưởng và sơ đồ

Ba nhánh của mỗi bước:

```mermaid
flowchart TD
    M["mid = (lo + hi) / 2"] --> Q{"So nums[mid] với nums[hi]"}
    Q -- "lớn hơn" --> L["lo = mid + 1<br/>(bỏ nửa trái)"]
    Q -- "nhỏ hơn" --> H["hi = mid<br/>(bỏ nửa phải)"]
    Q -- "bằng" --> D["hi = hi - 1<br/>(chỉ bỏ một phần tử)"]
    L --> C{"lo < hi?"}
    H --> C
    D --> C
    C -- "Có" --> M
    C -- "Không" --> R(["Trả về nums[lo]"])
```

Vết chạy với `nums = [1, 0, 1, 1, 1]`, trường hợp không phân biệt được bên:

```mermaid
flowchart LR
    S["lo = 0, hi = 4"] --> A["mid = 2: 1 == 1<br/>hi = 3"]
    A --> B["mid = 1: 0 < 1<br/>hi = 1"]
    B --> C["mid = 0: 1 > 0<br/>lo = 1"]
    C --> R(["lo = hi = 1<br/>trả về 0"])
```

### Các bước giải

1. `lo = 0`, `hi = n - 1`.
2. Khi `lo < hi`, tính `mid`:
   - `nums[mid] > nums[hi]`: `lo = mid + 1`.
   - `nums[mid] < nums[hi]`: `hi = mid`.
   - Bằng nhau: `hi -= 1`.
3. Trả về `nums[lo]`.

### Độ phức tạp

- **Thời gian:** O(log n) khi ít trùng lặp, O(n) trong trường hợp xấu nhất (nhiều giá trị bằng nhau).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi binary search gặp trường hợp **không đủ thông tin**, hãy tìm bước thu hẹp nhỏ nhất mà vẫn an toàn thay vì đoán.
- Bỏ `hi` an toàn vì có bản sao ở `mid`; nhưng nếu đề hỏi **chỉ số** của điểm xoay, bước này có thể làm mất đáp án, phải cẩn thận hơn.
- Trùng lặp thường là thứ biến O(log n) thành O(n) trong các bài mảng xoay (giống [81. Search in Rotated Sorted Array II](#p0081) so với [33. Search in Rotated Sorted Array](#p0033)).
- Đừng bỏ `lo` trong trường hợp bằng nhau: `nums[lo]` không có bản sao được đảm bảo ở đâu.

### Bài nâng cao gợi ý

- [81. Search in Rotated Sorted Array II](#p0081): tìm một giá trị đích trong mảng xoay có trùng, cùng kỹ thuật thu hẹp từng phần tử.
- [153. Find Minimum in Rotated Sorted Array](#p0153): phiên bản không trùng, nên đọc trước.
- [33. Search in Rotated Sorted Array](#p0033): tìm kiếm trong mảng xoay giá trị khác nhau.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p0162"></a>162. Find Peak Element

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/find-peak-element/) · [Lời giải 4 ngôn ngữ](../../medium/0162-find-peak-element/) · **[▶ Xem hoạt hình](../../medium/0162-find-peak-element/animation.html)**

### Bài toán hỏi gì

Trong một mảng mà hai phần tử kề nhau luôn khác nhau, hãy tìm chỉ số của **một** "đỉnh", tức phần tử lớn hơn cả hai hàng xóm. Hai vị trí ngay ngoài mảng coi như âm vô cùng. Có thể có nhiều đỉnh, trả về đỉnh nào cũng được, và phải chạy trong O(log n).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findPeakElement(nums: int[]) → int`

```text
nums = [1, 2, 3, 1]
→ 2

nums = [1, 2, 1, 3, 5, 6, 4]
→ 1

nums = [5]
→ 0
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Số 3 ở chỉ số 2 lớn hơn cả hai hàng xóm là 2 và 1 nên là đỉnh. Ở ví dụ thứ hai có hai đỉnh: số 2 ở chỉ số 1 và số 6 ở chỉ số 5, trả về 1 hay 5 đều đúng.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `-2³¹ ≤ nums[i] ≤ 2³¹ - 1`
- `nums[i] ≠ nums[i + 1]` với mọi `i` hợp lệ

### Cách nghĩ

- **Ngây thơ:** quét tìm phần tử đầu tiên lớn hơn phần tử kế tiếp, hoặc lấy chỉ số của giá trị lớn nhất. Cả hai đúng (giá trị lớn nhất chắc chắn là đỉnh) nhưng O(n).
- **Rào cản tâm lý:** mảng không sắp xếp, vậy binary search lấy gì để bỏ một nửa? Hãy nhớ: ta không cần tìm **mọi** đỉnh, chỉ cần một nửa mà **chắc chắn còn chứa ít nhất một đỉnh**.
- **Quan sát then chốt (leo núi):** đứng ở `mid`, nhìn sang `mid + 1`.
  - Nếu `nums[mid] < nums[mid + 1]`, ta đang **lên dốc** sang phải. Cứ đi tiếp về bên phải: hoặc dốc lên mãi đến cuối mảng (phần tử cuối là đỉnh vì bên ngoài là âm vô cùng), hoặc đến lúc nào đó đổi chiều đi xuống, và chỗ đổi chiều là đỉnh. Vậy đoạn `mid+1..hi` **chắc chắn** có đỉnh.
  - Ngược lại ta đang **xuống dốc**, lập luận đối xứng cho thấy đoạn `lo..mid` có đỉnh (có thể chính `mid`).
- Mỗi bước giữ một nửa có đỉnh, khoảng co lại đến một phần tử: phần tử đó là đỉnh.
- Giả thiết "hai phần tử kề nhau khác nhau" rất quan trọng: nếu có đoạn bằng phẳng, câu hỏi "lên hay xuống" không còn trả lời được.

### Kiến thức cần có trước

- Binary search dạng thu hẹp về một điểm (`while lo < hi`, `hi = mid`), như [153. Find Minimum in Rotated Sorted Array](#p0153).
- Ý tưởng **bất biến vòng lặp**: phát biểu điều luôn đúng với `[lo, hi]` và giữ nó qua mọi bước.

### Ý tưởng và sơ đồ

Bất biến: đoạn `[lo, hi]` luôn chứa ít nhất một đỉnh. Với `nums = [1, 2, 1, 3, 5, 6, 4]`:

```mermaid
flowchart LR
    S["lo = 0, hi = 6"] --> A["mid = 3: 3 < 5<br/>lên dốc<br/>lo = 4"]
    A --> B["mid = 5: 6 > 4<br/>xuống dốc<br/>hi = 5"]
    B --> C["mid = 4: 5 < 6<br/>lên dốc<br/>lo = 5"]
    C --> R(["lo = hi = 5<br/>đỉnh 6"])
```

Lần chạy này trả về `5`; chỉ số `1` (giá trị 2) cũng là một đỉnh hợp lệ, thuật toán chỉ đơn giản đi về phía khác.

```mermaid
flowchart TD
    M["Lấy mid (luôn có mid + 1 vì mid < hi)"] --> Q{"nums[mid] < nums[mid + 1]?"}
    Q -- "Có: lên dốc" --> R1["Đỉnh nằm ở mid+1..hi<br/>lo = mid + 1"]
    Q -- "Không: xuống dốc" --> R2["Đỉnh nằm ở lo..mid<br/>hi = mid"]
    R1 --> C{"lo < hi?"}
    R2 --> C
    C -- "Có" --> M
    C -- "Không" --> E(["Trả về lo"])
```

### Các bước giải

1. `lo = 0`, `hi = n - 1`.
2. Khi `lo < hi`: tính `mid`; nếu `nums[mid] < nums[mid + 1]` thì `lo = mid + 1`, ngược lại `hi = mid`.
3. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(log n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Binary search là công cụ cho **"bỏ chắc chắn một nửa"**, không chỉ cho mảng sắp xếp. Hãy tìm một tính chất cục bộ (ở đây là độ dốc) đảm bảo nửa còn lại có đáp án.
- Khi đề cho phép "trả về bất kỳ đáp án nào", thường đó là gợi ý rằng có lời giải nhanh hơn việc tìm đáp án "đẹp nhất".
- Biên ảo âm vô cùng giúp phần tử ở hai đầu cũng có thể là đỉnh; nhờ `mid < hi` ta không bao giờ đọc ra ngoài mảng.
- Bài kiểm thử cần chấp nhận nhiều đáp án (repo dùng `accept`).

### Bài nâng cao gợi ý

- [852. Peak Index in a Mountain Array](#p0852): trường hợp đặc biệt chỉ có một đỉnh, cùng phép thử độ dốc.
- [1095. Find in Mountain Array](#p1095): tìm đỉnh rồi binary search hai sườn núi.
- [1901. Find a Peak Element II](#p1901): mở rộng lên ma trận hai chiều.
- [153. Find Minimum in Rotated Sorted Array](#p0153): một bài binary search khác trên mảng không sắp xếp hoàn toàn.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p0240"></a>240. Search a 2D Matrix II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Divide and Conquer, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/search-a-2d-matrix-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0240-search-a-2d-matrix-ii/) · **[▶ Xem hoạt hình](../../medium/0240-search-a-2d-matrix-ii/animation.html)**

### Bài toán hỏi gì

Cho một ma trận số nguyên mà mỗi hàng tăng dần từ trái sang phải và mỗi cột tăng dần từ trên xuống dưới. Kiểm tra một giá trị cho trước có nằm trong ma trận không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `searchMatrix(matrix: int[][], target: int) → bool`

```text
matrix = [[1, 4, 7, 11, 15],
          [2, 5, 8, 12, 19],
          [3, 6, 9, 16, 22],
          [10, 13, 14, 17, 24],
          [18, 21, 23, 26, 30]]
target = 5
→ true

matrix = [[1, 4, 7, 11, 15],
          [2, 5, 8, 12, 19],
          [3, 6, 9, 16, 22],
          [10, 13, 14, 17, 24],
          [18, 21, 23, 26, 30]]
target = 20
→ false

matrix = [[5]], target = 5
→ true
```

### Giải thích ví dụ

Số `5` nằm ở hàng thứ hai, cột thứ hai của ma trận nên kết quả là `true`. Ở ví dụ thứ hai, không ô nào chứa `20`: quanh giá trị đó chỉ có `19`, `21`, `22`, nên trả về `false`.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ n, m ≤ 300`
- `-10⁹ ≤ matrix[i][j] ≤ 10⁹`
- Các số nguyên trong mỗi hàng được sắp xếp tăng dần
- Các số nguyên trong mỗi cột được sắp xếp tăng dần
- `-10⁹ ≤ target ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** quét toàn bộ ma trận, O(m·n). Không dùng tí thông tin sắp xếp nào.
- **Khác bài [74. Search a 2D Matrix](#p0074):** ở đó hàng sau nối tiếp hàng trước nên cả ma trận là một dãy tăng, tìm kiếm nhị phân một lần là xong. Ở đây hàng sau **không** nhất thiết lớn hơn hàng trước, nên không "trải phẳng" được.
- **Cải tiến thứ nhất:** tìm kiếm nhị phân trên từng hàng: O(m log n). Đã tốt hơn, nhưng mới dùng thứ tự theo hàng, bỏ phí thứ tự theo cột.
- **Câu hỏi then chốt:** đứng ở ô nào thì một phép so sánh cho ta **loại bỏ được nhiều nhất**? Ở góc trên trái, cả sang phải lẫn đi xuống đều làm giá trị tăng, nên nếu giá trị nhỏ hơn đích ta không biết đi hướng nào. Nhưng ở **góc trên phải**: sang trái thì giảm, đi xuống thì tăng. Hai hướng ngược chiều, mỗi phép so sánh có một kết luận rõ ràng:
  - giá trị **lớn hơn** đích: mọi ô **phía dưới** trong cột này còn lớn hơn nữa, bỏ cả cột, sang trái;
  - giá trị **nhỏ hơn** đích: mọi ô **bên trái** trong hàng này còn nhỏ hơn nữa, bỏ cả hàng, đi xuống.
- Mỗi bước loại một hàng hoặc một cột, nên tối đa `m + n` bước. Đường đi trông như một **cầu thang**, vì thế gọi là tìm kiếm bậc thang. Góc dưới trái cũng dùng được (đổi vai hai hướng).

### Kiến thức cần có trước

- Tìm kiếm nhị phân và ý tưởng "mỗi phép so sánh loại bỏ một phần không gian tìm kiếm".
- Ma trận và chỉ số hàng, cột.
- [74. Search a 2D Matrix](#p0074): phiên bản ma trận có thể trải phẳng.
- Hai con trỏ trên mảng đã sắp xếp ([167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167)), cùng tinh thần "mỗi bước bỏ một ứng viên".

### Ý tưởng và sơ đồ

Ma trận ví dụ, tìm `5`, bắt đầu ở góc trên phải `15`:

```mermaid
flowchart LR
    A["(0,4) = 15<br/>15 > 5: sang trái"] --> B["(0,3) = 11<br/>11 > 5: sang trái"]
    B --> C["(0,2) = 7<br/>7 > 5: sang trái"]
    C --> D["(0,1) = 4<br/>4 < 5: đi xuống"]
    D --> E["(1,1) = 5<br/>Tìm thấy"]
```

Mỗi bước xóa một đường thẳng khỏi không gian tìm kiếm:

```mermaid
flowchart TD
    S["Đứng tại (row, col)"] --> Q{"So matrix[row][col] với đích"}
    Q -- "Bằng" --> T(["Tìm thấy"])
    Q -- "Lớn hơn" --> L["Bỏ cột col<br/>col = col - 1"]
    Q -- "Nhỏ hơn" --> D["Bỏ hàng row<br/>row = row + 1"]
    L --> IN{"Còn trong ma trận?"}
    D --> IN
    IN -- "Có" --> S
    IN -- "Không" --> F(["Không có"])
```

### Các bước giải

1. Đặt `row = 0`, `col = n - 1` (góc trên phải).
2. Khi `row < m` và `col >= 0`:
   1. Nếu `matrix[row][col]` bằng đích, trả về đúng.
   2. Nếu lớn hơn đích, `col -= 1`.
   3. Ngược lại, `row += 1`.
3. Ra khỏi ma trận thì trả về sai.

### Độ phức tạp

- **Thời gian:** O(m + n), mỗi bước loại một hàng hoặc một cột.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tư duy chung của tìm kiếm: chọn **điểm xuất phát** sao cho mỗi phép so sánh cho ra một quyết định không mơ hồ.
- Ma trận sắp xếp theo cả hàng và cột có thể xem như một "cây tìm kiếm" với gốc ở góc trên phải: trái là nhỏ hơn, dưới là lớn hơn.
- Không phải bài nào có chữ "sắp xếp" cũng là tìm kiếm nhị phân thuần; đôi khi một con trỏ đi bậc thang đơn giản và nhanh hơn.
- Kiểm tra ma trận rỗng trước khi đọc `matrix[0]`.

### Bài nâng cao gợi ý

- [378. Kth Smallest Element in a Sorted Matrix](#p0378): cùng loại ma trận; tìm kiếm nhị phân trên giá trị kết hợp đếm bằng bước bậc thang.
- [1351. Count Negative Numbers in a Sorted Matrix](#p1351): đếm theo đường bậc thang trong O(m + n).
- [74. Search a 2D Matrix](#p0074): so sánh để thấy khi nào ma trận trải phẳng được.
- [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167): hai con trỏ trên mảng sắp xếp, phiên bản một chiều của cùng ý tưởng loại bỏ.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search, Divide and Conquer)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search, Matrix)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Search, Divide and Conquer)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Search, Divide and Conquer)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Matrix)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Matrix)

---

## <a id="p0275"></a>275. H-Index II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/h-index-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0275-h-index-ii/) · **[▶ Xem hoạt hình](../../medium/0275-h-index-ii/animation.html)**

### Bài toán hỏi gì

Giống [274. H-Index](01-mang-va-bang-bam.md#p0274): tìm `h` lớn nhất sao cho có ít nhất `h` bài được trích dẫn ít nhất `h` lần. Khác biệt: mảng trích dẫn đã được sắp xếp tăng dần, và lời giải phải chạy trong thời gian logarit.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `hIndex(citations: int[]) → int`

```text
citations = [0, 1, 3, 5, 6]
→ 3

citations = [1, 2, 100]
→ 2

citations = [0]
→ 0
```

### Giải thích ví dụ

Ba bài cuối có `3`, `5`, `6` trích dẫn, đều từ 3 trở lên, nên `h = 3` đạt. Với `h = 4` chỉ còn hai bài `5` và `6` đủ số trích dẫn, không đủ 4 bài. Đáp án là `3`.

### Giới hạn

- `n = citations.length`
- `1 ≤ n ≤ 10⁵`
- `0 ≤ citations[i] ≤ 1000`
- `citations` được sắp xếp tăng dần

### Cách nghĩ

- **Ngây thơ:** quét tuyến tính từ đầu mảng đã sắp xếp, dừng ở chỉ số đầu tiên đạt điều kiện: O(n). Không đáp ứng yêu cầu O(log n).
- **Nhìn vào mảng đã sắp xếp:** các bài từ chỉ số `i` tới cuối là `n - i` bài được trích dẫn nhiều nhất, và bài "yếu nhất" trong nhóm có `citations[i]` trích dẫn. Vậy `h = n - i` đạt được khi và chỉ khi `citations[i] >= n - i`.
- **Câu hỏi then chốt:** điều kiện `citations[i] >= n - i` thay đổi thế nào khi `i` tăng? Vế trái không giảm (mảng tăng dần), vế phải giảm. Nên điều kiện **sai ở một đoạn đầu và đúng ở toàn bộ phần sau**: dạng `F F F T T T`. Đây là dấu hiệu kinh điển của **tìm kiếm nhị phân tìm điểm chuyển đầu tiên**.
- Chỉ số `i` đúng đầu tiên cho `n - i` lớn nhất, chính là đáp án. Nếu không có chỉ số nào đúng, `i = n` và đáp án là 0, nên ta để vùng tìm kiếm là `[0, n]` (bao gồm cả `n`).

### Kiến thức cần có trước

- Định nghĩa và lời giải đếm của [274. H-Index](01-mang-va-bang-bam.md#p0274).
- Tìm kiếm nhị phân dạng "vị trí đầu tiên thỏa vị từ đơn điệu" (xem [35. Search Insert Position](#p0035), [34. Find First and Last Position of Element in Sorted Array](#p0034)).

### Ý tưởng và sơ đồ

Với `citations = [0, 1, 3, 5, 6]`, `n = 5`, xét điều kiện tại từng chỉ số:

```mermaid
flowchart LR
    I0["i = 0<br/>0 >= 5? F"] --> I1["i = 1<br/>1 >= 4? F"]
    I1 --> I2["i = 2<br/>3 >= 3? T"]
    I2 --> I3["i = 3<br/>5 >= 2? T"]
    I3 --> I4["i = 4<br/>6 >= 1? T"]
```

Điểm chuyển đầu tiên là `i = 2`, đáp án `n - i = 3`. Tìm kiếm nhị phân tìm ra điểm đó:

```mermaid
flowchart TD
    S["lo = 0, hi = 5"] --> M1["mid = 2: 3 >= 3 đúng<br/>hi = 2"]
    M1 --> M2["mid = 1: 1 >= 4 sai<br/>lo = 2"]
    M2 --> D["lo = hi = 2"]
    D --> R(["Trả về 5 - 2 = 3"])
```

### Các bước giải

1. `lo = 0`, `hi = n`.
2. Khi `lo < hi`: `mid = (lo + hi) / 2`; nếu `citations[mid] >= n - mid` thì `hi = mid`, ngược lại `lo = mid + 1`.
3. Trả về `n - lo`.

### Độ phức tạp

- **Thời gian:** O(log n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tìm kiếm nhị phân không chỉ để tìm một giá trị: nó tìm **điểm chuyển của bất kỳ vị từ đơn điệu nào**. Việc chính là phát biểu đúng vị từ.
- Mẫu nửa mở `[lo, hi)` với `hi = n` xử lý gọn trường hợp "không có phần tử nào thỏa".
- Viết `mid = lo + (hi - lo) / 2` trong ngôn ngữ có số nguyên cố định để tránh tràn.

### Bài nâng cao gợi ý

- [274. H-Index](01-mang-va-bang-bam.md#p0274): bản chưa sắp xếp, giải bằng sắp xếp đếm.
- [35. Search Insert Position](#p0035): bài nhập môn tìm vị trí đầu tiên `>=` một giá trị.
- [1608. Special Array With X Elements Greater Than or Equal X](05-toan-va-bit.md#p1608): cùng điều kiện "đếm phần tử `>=` x", giải được bằng sắp xếp rồi tìm kiếm nhị phân.
- [153. Find Minimum in Rotated Sorted Array](#p0153): một bài khác cần phát hiện vị từ đơn điệu ẩn trong mảng.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p0278"></a>278. First Bad Version

**Độ khó:** Dễ · **Tag:** Binary Search, Interactive · [Đề bài trên LeetCode](https://leetcode.com/problems/first-bad-version/) · [Lời giải 4 ngôn ngữ](../../easy/0278-first-bad-version/) · **[▶ Xem hoạt hình](../../easy/0278-first-bad-version/animation.html)**

### Bài toán hỏi gì

Có các phiên bản `1..n` phát hành theo thứ tự; kể từ một phiên bản nào đó, mọi phiên bản đều lỗi. Ta được dùng hàm hỏi `isBadVersion(v)` trả lời phiên bản `v` có lỗi hay không. Hãy tìm phiên bản lỗi **đầu tiên** với số lần gọi hàm ít nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `firstBadVersion(n: int) → int`

```text
n = 5, bad = 4
→ 4

n = 1, bad = 1
→ 1

n = 2, bad = 1
→ 1
```

- `bad` là đáp án ẩn: hàm chỉ nhận `n` và được gọi `isBadVersion(v)`.

### Giải thích ví dụ

Với `bad = 4`, các phiên bản `1`, `2`, `3` còn tốt, còn `4` và `5` đều lỗi. Lời gọi `isBadVersion(3)` trả về `false` và `isBadVersion(4)` trả về `true`, nên phiên bản lỗi đầu tiên là `4`.

### Giới hạn

- `1 ≤ bad ≤ n ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ:** hỏi lần lượt `1, 2, 3, ...` cho tới phiên bản lỗi đầu tiên. Tệ nhất `n` lần gọi, mà `n` có thể gần 2^31: quá chậm.
- **Quan sát:** viết các câu trả lời thành một hàng: `tốt, tốt, ..., tốt, lỗi, lỗi, ..., lỗi`. Câu trả lời chỉ **đổi đúng một lần**, từ sai sang đúng. Ta đang tìm ranh giới của một **mệnh đề đơn điệu**.
- **Câu hỏi then chốt:** hỏi một phiên bản ở giữa cho ta biết gì? Nếu `mid` lỗi thì đáp án là `mid` hoặc sớm hơn; nếu `mid` tốt thì đáp án nằm sau `mid`. Mỗi câu hỏi loại được một nửa khoảng: đó là **tìm kiếm nhị phân**, O(log n) lần gọi, khoảng 31 lần cho `n` lớn nhất.
- Bài này là khuôn mẫu "tìm vị trí `true` đầu tiên" mà rất nhiều bài tìm kiếm nhị phân quy về được, kể cả những bài không hề có mảng (tìm kiếm nhị phân trên đáp án).

### Kiến thức cần có trước

- Tìm kiếm nhị phân cơ bản ([35. Search Insert Position](#p0035), [704. Binary Search](#p0704)).
- Tràn số nguyên 32 bit: `lo + hi` có thể vượt quá `2^31 - 1`.
- Bài tương tác: hàm `isBadVersion` do hệ thống cung cấp, ta chỉ gọi nó.

### Ý tưởng và sơ đồ

Giữ khoảng `[lo, hi]` **luôn chứa** phiên bản lỗi đầu tiên. Ví dụ `n = 5`, phiên bản lỗi đầu tiên là `4`:

```mermaid
flowchart TD
    A["lo = 1, hi = 5<br/>mid = 3: tốt"] --> B["lo = 4, hi = 5<br/>mid = 4: lỗi"]
    B --> C["lo = 4, hi = 4<br/>lo = hi, dừng"]
    C --> D(["đáp án 4"])
```

Quy tắc cập nhật, chú ý nhánh lỗi **giữ lại** `mid`:

```mermaid
flowchart LR
    S{"lo < hi?"} -- "Có" --> M["mid = lo + (hi - lo) / 2"]
    M --> Q{"isBadVersion(mid)?"}
    Q -- "Lỗi" --> H["hi = mid"] --> S
    Q -- "Tốt" --> L["lo = mid + 1"] --> S
    S -- "Không" --> R(["trả về lo"])
```

Hai chi tiết dễ sai:

- `mid = (lo + hi) / 2` tràn số khi `n` gần `2^31 - 1`; viết `lo + (hi - lo) / 2`.
- Vì nhánh lỗi gán `hi = mid`, `mid` phải **làm tròn xuống**; nếu làm tròn lên, khi `hi = lo + 1` khoảng có thể không thu hẹp và lặp vô hạn.

Mỗi ngôn ngữ nhận `isBadVersion` theo cách của LeetCode: biến toàn cục trong Python, hàm nhà máy `solution(isBadVersion)` trong JS/TS, lớp cha `VersionControl` trong C#. Bộ kiểm thử còn đếm số lần gọi để bắt lời giải quét tuyến tính.

### Các bước giải

1. `lo = 1`, `hi = n`.
2. Trong khi `lo < hi`: tính `mid = lo + (hi - lo) / 2` (làm tròn xuống).
3. Nếu `isBadVersion(mid)` thì `hi = mid`, ngược lại `lo = mid + 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(log n) lần gọi `isBadVersion`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"tìm `true` đầu tiên của mệnh đề đơn điệu"**: khoảng `[lo, hi]`, `hi = mid` khi đúng, `lo = mid + 1` khi sai, dừng khi `lo == hi`. Thuộc lòng mẫu này giúp tránh hầu hết lỗi lệch một.
- Luôn tự hỏi: bất biến của khoảng là gì, và mỗi nhánh có thực sự thu hẹp khoảng không?
- Tính `mid` an toàn với tràn số.
- Tìm kiếm nhị phân không cần mảng; chỉ cần một câu hỏi đúng/sai đơn điệu theo chỉ số.

### Bài nâng cao gợi ý

- [34. Find First and Last Position of Element in Sorted Array](#p0034): tìm vị trí đầu và cuối của một giá trị, chính là hai lần "tìm `true` đầu tiên".
- [374. Guess Number Higher or Lower](#p0374): một bài tương tác khác, câu trả lời có ba trạng thái.
- [153. Find Minimum in Rotated Sorted Array](#p0153): tìm điểm xoay của mảng đã xoay; mệnh đề đơn điệu là "phần tử nhỏ hơn hoặc bằng phần tử cuối".
- [875. Koko Eating Bananas](#p0875): tìm kiếm nhị phân trên đáp án, mệnh đề là "tốc độ này có kịp không".

### Bài liên quan (cùng tag)

- [374. Guess Number Higher or Lower](#p0374) (Binary Search, Interactive)
- [1095. Find in Mountain Array](#p1095) (Binary Search, Interactive)
- [1237. Find Positive Integer Solution for a Given Equation](02-hai-con-tro.md#p1237) (Binary Search, Interactive)
- [4. Median of Two Sorted Arrays](#p0004) (Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Binary Search)

---

## <a id="p0374"></a>374. Guess Number Higher or Lower

**Độ khó:** Dễ · **Tag:** Binary Search, Interactive · [Đề bài trên LeetCode](https://leetcode.com/problems/guess-number-higher-or-lower/) · [Lời giải 4 ngôn ngữ](../../easy/0374-guess-number-higher-or-lower/) · **[▶ Xem hoạt hình](../../easy/0374-guess-number-higher-or-lower/animation.html)**

### Bài toán hỏi gì

Có một số bí mật trong đoạn `1..n`. Ta được gọi hàm `guess(num)`, hàm cho biết `num` lớn hơn số bí mật (`-1`), nhỏ hơn (`1`) hay đúng bằng (`0`). Hãy tìm số bí mật.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `guessNumber(n: int) → int`

```text
n = 10, pick = 6
→ 6

n = 1, pick = 1
→ 1

n = 2, pick = 1
→ 1
```

- `pick` là số ẩn: hàm chỉ nhận `n` và được gọi `guess(num)`, trả về `-1` nếu `num` lớn hơn số ẩn, `1` nếu nhỏ hơn, `0` nếu đúng.

### Giải thích ví dụ

Số bí mật là `6`. Gọi `guess(5)` nhận `1` vì `5` còn nhỏ, gọi `guess(7)` nhận `-1` vì `7` quá lớn, và chỉ `guess(6)` trả về `0`. Vì vậy hàm trả về `6`.

### Giới hạn

- `1 ≤ n ≤ 2³¹ - 1`
- `1 ≤ pick ≤ n`

### Cách nghĩ

- **Ngây thơ:** đoán lần lượt `1, 2, 3, ...`. Tệ nhất `n` lần gọi, mà `n` có thể gần 2^31: không chấp nhận được.
- **Quan sát:** mỗi câu trả lời chia các ứng viên thành ba phần, "nhỏ hơn `num`", "chính `num`" và "lớn hơn `num`", và cho biết đáp án nằm ở phần nào. Đây là trò chơi "đoán số" quen thuộc: người chơi giỏi luôn đoán **ở giữa** khoảng còn lại để loại đi một nửa.
- **Khác với [278. First Bad Version](#p0278):** ở bài đó câu trả lời chỉ có hai trạng thái nên phải giữ `mid` lại trong khoảng. Ở đây có trạng thái thứ ba "đúng rồi", nên dừng ngay khi gặp `0`, và cả hai nhánh còn lại đều **loại được `mid`**: dùng khoảng đóng `[lo, hi]` với `while lo <= hi`, `hi = mid - 1`, `lo = mid + 1`.
- **Chú ý chiều của dấu:** `-1` nói về **số mình đoán** (đoán quá cao), nên phải tìm tiếp ở bên trái. Đọc nhầm chiều là lỗi phổ biến nhất của bài này.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên khoảng đóng ([35. Search Insert Position](#p0035), [704. Binary Search](#p0704)).
- Tràn số nguyên 32 bit khi tính `lo + hi`.
- Bài tương tác: hàm `guess` do hệ thống cung cấp, ta chỉ gọi.

### Ý tưởng và sơ đồ

Ví dụ `n = 10`, số bí mật là `6`:

```mermaid
flowchart TD
    A["lo = 1, hi = 10<br/>mid = 5: guess = 1 (thấp)"] --> B["lo = 6, hi = 10<br/>mid = 8: guess = -1 (cao)"]
    B --> C["lo = 6, hi = 7<br/>mid = 6: guess = 0"]
    C --> D(["đáp án 6"])
```

Quy tắc cho từng câu trả lời:

```mermaid
flowchart LR
    S{"lo <= hi?"} -- "Có" --> M["mid = lo + (hi - lo) / 2<br/>r = guess(mid)"]
    M --> Q{"r?"}
    Q -- "0" --> R(["trả mid"])
    Q -- "-1: đoán cao" --> H["hi = mid - 1"] --> S
    Q -- "1: đoán thấp" --> L["lo = mid + 1"] --> S
```

Mỗi ngôn ngữ nhận `guess` theo cách của LeetCode: biến toàn cục trong Python và JS/TS (TypeScript khai báo bằng `declare function guess`), lớp cha `GuessGame` trong C#. Bộ kiểm thử đếm số lần gọi và đánh trượt ngay khi vượt `2 * bits(n) + 2` lần, nên lời giải quét tuyến tính không qua được.

### Các bước giải

1. `lo = 1`, `hi = n`.
2. Trong khi `lo <= hi`: `mid = lo + (hi - lo) / 2`, `r = guess(mid)`.
3. Nếu `r == 0` trả `mid`; nếu `r < 0` thì `hi = mid - 1`; ngược lại `lo = mid + 1`.

### Độ phức tạp

- **Thời gian:** O(log n) lần gọi `guess`, nhiều nhất khoảng 32 lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Hai khuôn tìm kiếm nhị phân: **khoảng đóng có điểm dừng sớm** (bài này, khi câu hỏi có câu trả lời "đúng") và **tìm `true` đầu tiên** ([278. First Bad Version](#p0278), khi chỉ có đúng/sai).
- Với khoảng đóng, hai nhánh phải là `mid - 1` và `mid + 1`; viết `hi = mid` ở đây có thể lặp vô hạn.
- Đọc kỹ quy ước của API tương tác: giá trị trả về nói về *ai* (số mình đoán hay số bí mật)?
- Tính `mid` an toàn với tràn số.

### Bài nâng cao gợi ý

- [278. First Bad Version](#p0278): cùng dạng tương tác, câu trả lời hai trạng thái.
- [375. Guess Number Higher or Lower II](10-quy-hoach-dong.md#p0375): mỗi lần đoán sai phải trả tiền; tìm chiến lược tối thiểu chi phí xấu nhất bằng quy hoạch động.
- [35. Search Insert Position](#p0035): vị trí chèn, khuôn tìm kiếm nhị phân trên mảng đã sắp xếp.
- [69. Sqrt(x)](#p0069): căn bậc hai nguyên, tìm kiếm nhị phân trên đáp án.

### Bài liên quan (cùng tag)

- [278. First Bad Version](#p0278) (Binary Search, Interactive)
- [1095. Find in Mountain Array](#p1095) (Binary Search, Interactive)
- [1237. Find Positive Integer Solution for a Given Equation](02-hai-con-tro.md#p1237) (Binary Search, Interactive)
- [4. Median of Two Sorted Arrays](#p0004) (Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Binary Search)

---

## <a id="p0378"></a>378. Kth Smallest Element in a Sorted Matrix

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sorting, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/0378-kth-smallest-element-in-a-sorted-matrix/) · **[▶ Xem hoạt hình](../../medium/0378-kth-smallest-element-in-a-sorted-matrix/animation.html)**

### Bài toán hỏi gì

Cho ma trận vuông `n × n` có mỗi hàng và mỗi cột đều tăng dần. Tìm phần tử nhỏ thứ `k` nếu xếp tất cả các phần tử thành một dãy tăng (các giá trị trùng nhau tính riêng). Đề khuyến khích dùng ít hơn O(n²) bộ nhớ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kthSmallest(matrix: int[][], k: int) → int`

```text
matrix = [[1, 5, 9], [10, 11, 13], [12, 13, 15]], k = 8
→ 13

matrix = [[-5]], k = 1
→ -5

matrix = [[1, 2], [1, 3]], k = 2
→ 1
```

### Giải thích ví dụ

Xếp cả 9 phần tử theo thứ tự tăng được `1, 5, 9, 10, 11, 12, 13, 13, 15`. Hai số `13` được tính riêng, chiếm vị trí thứ 7 và thứ 8, nên với `k = 8` đáp án là `13`.

### Giới hạn

- `n = matrix.length = matrix[i].length`
- `1 ≤ n ≤ 300`
- `-10⁹ ≤ matrix[i][j] ≤ 10⁹`
- Mọi hàng và mọi cột của `matrix` chắc chắn được sắp xếp không giảm
- `1 ≤ k ≤ n²`

### Cách nghĩ

- **Ngây thơ:** trải phẳng ma trận, sắp xếp, lấy phần tử thứ `k`. O(n² log n) thời gian và O(n²) bộ nhớ, đúng nhưng bỏ phí cấu trúc đã sắp xếp.
- **Cách dùng heap:** mỗi hàng là một danh sách đã sắp xếp, nên có thể trộn `n` hàng bằng min-heap và lấy ra `k` lần, giống [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373). O(k log n) thời gian, O(n) bộ nhớ.
- **Câu hỏi mở khóa:** *"Thay vì tìm vị trí, ta có thể tìm giá trị không?"*. Với một giá trị `v`, gọi `count(v)` là số phần tử `<= v`. Hàm này **không giảm** theo `v`, nên có thể **tìm nhị phân trên giá trị**: tìm `v` nhỏ nhất mà `count(v) >= k`.
- **Đếm nhanh nhờ cấu trúc bậc thang:** bắt đầu ở góc **dưới trái**. Nếu phần tử `<= v` thì cả cột phía trên nó cũng `<= v` (cột tăng dần), cộng `hàng + 1` rồi sang phải; ngược lại đi lên. Đường đi chỉ có tối đa `2n` bước, nên `count(v)` là O(n). Đây là cùng một đường đi bậc thang như bài tìm kiếm trong ma trận sắp xếp.
- **Vì sao kết quả luôn là phần tử của ma trận?** Nếu `v` nhỏ nhất thỏa mãn mà không có trong ma trận thì `v - 1` có cùng `count`, mâu thuẫn với "nhỏ nhất".

### Kiến thức cần có trước

- Tìm nhị phân trên đáp án (như [69. Sqrt(x)](#p0069)) và mẫu "tìm giá trị nhỏ nhất thỏa điều kiện".
- Đường đi bậc thang trên ma trận có hàng/cột tăng ([240. Search a 2D Matrix II](#p0240)).
- Heap trộn nhiều danh sách ([23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023)) để hiểu phương án thay thế.

### Ý tưởng và sơ đồ

Ma trận `[[1, 5, 9], [10, 11, 13], [12, 13, 15]]`, `k = 8`. Tìm nhị phân trên khoảng giá trị `[1, 15]`:

```mermaid
flowchart TD
    S["lo = 1, hi = 15"] --> A["mid = 8: count = 2 < 8<br/>lo = 9"]
    A --> B["mid = 12: count = 6 < 8<br/>lo = 13"]
    B --> C["mid = 14: count = 8 >= 8<br/>hi = 14"]
    C --> D["mid = 13: count = 8 >= 8<br/>hi = 13"]
    D --> R(["lo = hi = 13"])
```

Đường đi bậc thang khi đếm `count(12)`:

```mermaid
flowchart LR
    A["(2,0) = 12 <= 12<br/>+3, sang phải"] --> B["(2,1) = 13 > 12<br/>đi lên"]
    B --> C["(1,1) = 11 <= 12<br/>+2, sang phải"]
    C --> D["(1,2) = 13 > 12<br/>đi lên"]
    D --> E["(0,2) = 9 <= 12<br/>+1, sang phải"]
    E --> R(["count = 6"])
```

### Các bước giải

1. Đặt `lo` là phần tử góc trên trái, `hi` là phần tử góc dưới phải.
2. Khi `lo < hi`: lấy `mid`; nếu `count(mid) >= k` thì `hi = mid`, ngược lại `lo = mid + 1`.
3. Trả về `lo`.
4. `count(v)`: đi bậc thang từ góc dưới trái như mô tả trên.

### Độ phức tạp

- **Thời gian:** O(n · log(max - min)): khoảng 32 lần đếm, mỗi lần O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tìm nhị phân trên giá trị** là công cụ mạnh cho câu hỏi "phần tử thứ k" khi đếm số phần tử `<= v` dễ hơn tìm trực tiếp.
- Ma trận hàng/cột tăng có **đường đi bậc thang** O(n) từ góc dưới trái (hoặc trên phải).
- Dùng điều kiện `count >= k` với `hi = mid` để hội tụ về giá trị nhỏ nhất, và kết quả tự động là một phần tử có thật.
- Giá trị có thể âm và trải rộng khoảng 2·10⁹: trong C# phải tính `mid` bằng `long` để không tràn.

### Bài nâng cao gợi ý

- [240. Search a 2D Matrix II](#p0240): đường đi bậc thang để tìm một giá trị.
- [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373): bảng tổng có hàng/cột tăng, giải bằng heap.
- [668. Kth Smallest Number in Multiplication Table](#p0668): cùng kỹ thuật tìm nhị phân trên giá trị với bảng cửu chương.
- [719. Find K-th Smallest Pair Distance](02-hai-con-tro.md#p0719): tìm nhị phân trên giá trị kết hợp hai con trỏ để đếm.

### Bài liên quan (cùng tag)

- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337) (Array, Binary Search, Heap (Priority Queue), Matrix, Sorting)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [778. Swim in Rising Water](14-do-thi-bfs-dfs.md#p0778) (Array, Binary Search, Heap (Priority Queue), Matrix)
- [786. K-th Smallest Prime Fraction](02-hai-con-tro.md#p0786) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [1268. Search Suggestions System](16-cay-tien-to-trie.md#p1268) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [1439. Find the Kth Smallest Sum of a Matrix With Sorted Rows](#p1439) (Array, Binary Search, Heap (Priority Queue), Matrix)

---

## <a id="p0410"></a>410. Split Array Largest Sum

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/split-array-largest-sum/) · [Lời giải 4 ngôn ngữ](../../hard/0410-split-array-largest-sum/) · **[▶ Xem hoạt hình](../../hard/0410-split-array-largest-sum/animation.html)**

### Bài toán hỏi gì

Chia một mảng số nguyên không âm thành `k` đoạn liên tiếp, không rỗng, sao cho tổng lớn nhất trong các đoạn là nhỏ nhất có thể. Trả về giá trị nhỏ nhất đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `splitArray(nums: int[], k: int) → int`

```text
nums = [7, 2, 5, 10, 8], k = 2
→ 18

nums = [1, 2, 3, 4, 5], k = 2
→ 9

nums = [5], k = 1
→ 5
```

### Giải thích ví dụ

Chia thành `[7, 2, 5]` và `[10, 8]` có tổng 14 và 18, tổng lớn hơn là `18`. Dời điểm cắt sang trái thì đoạn sau thành `5 + 10 + 8 = 23`, dời sang phải thì đoạn trước thành `7 + 2 + 5 + 10 = 24`, đều tệ hơn.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `0 ≤ nums[i] ≤ 10⁶`
- `1 ≤ k ≤ min(50, nums.length)`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt `k - 1` vách ngăn: C(n-1, k-1) cách, bùng nổ.
- **Quy hoạch động:** `dp[i][j]` = kết quả tốt nhất khi chia `i` phần tử đầu thành `j` đoạn; chuyển trạng thái thử vị trí đoạn cuối. Đúng, nhưng O(k·n²), khá nặng.
- **Đổi câu hỏi tối ưu thành câu hỏi có/không:** "Nếu mỗi đoạn được phép có tổng tối đa `limit`, có chia được thành không quá `k` đoạn không?" Câu hỏi này trả lời được bằng **tham lam** trong một lượt: cứ nhét phần tử vào đoạn hiện tại cho tới khi vượt `limit` thì mở đoạn mới. Nhồi đầy mỗi đoạn luôn dùng ít đoạn nhất.
- **Tính đơn điệu:** nếu `limit` chia được thì mọi `limit` lớn hơn cũng chia được. Câu trả lời có dạng `không, không, ..., không, có, có, ...`. Vậy ta **tìm kiếm nhị phân trên đáp án** để tìm `limit` nhỏ nhất cho "có".
- Khoảng tìm kiếm: ít nhất `max(nums)` (một đoạn phải chứa phần tử lớn nhất), nhiều nhất `sum(nums)` (một đoạn duy nhất).
- Vì sao "không quá k đoạn" là đủ, dù đề đòi **đúng** k? Vì k không vượt quá số phần tử, nên luôn tách thêm một đoạn được mà không làm tăng tổng lớn nhất.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên miền giá trị, mẫu `lo < hi`, `hi = mid` ([35. Search Insert Position](#p0035), [69. Sqrt(x)](#p0069)).
- Tham lam nhồi đầy từng nhóm.
- Ý tưởng hàm kiểm tra đơn điệu.

### Ý tưởng và sơ đồ

Với `nums = [7, 2, 5, 10, 8]`, `k = 2`, khoảng tìm kiếm là `[10, 32]`:

```mermaid
flowchart TD
    A["lo = 10, hi = 32"] --> B["mid = 21: [7,2,5] [10,8]<br/>2 đoạn ≤ 2 → hi = 21"]
    B --> C["mid = 15: [7,2,5] [10] [8]<br/>3 đoạn > 2 → lo = 16"]
    C --> D["mid = 18: [7,2,5] [10,8]<br/>2 đoạn → hi = 18"]
    D --> E["mid = 17: [7,2,5] [10] [8]<br/>3 đoạn → lo = 18"]
    E --> R(["lo = hi = 18"])
```

Hàm kiểm tra tham lam:

```mermaid
flowchart LR
    X["Phần tử x"] --> Q{"current + x > limit?"}
    Q -- "Có" --> N["Mở đoạn mới<br/>count++, current = 0"]
    Q -- "Không" --> K["Giữ đoạn hiện tại"]
    N --> ADD["current += x"]
    K --> ADD
```

### Các bước giải

1. `lo = max(nums)`, `hi = sum(nums)`.
2. Khi `lo < hi`: `mid = (lo + hi) / 2`; đếm số đoạn tham lam cần với giới hạn `mid`.
3. Nếu số đoạn ≤ `k` thì `hi = mid`, ngược lại `lo = mid + 1`.
4. Trả `lo`.

### Độ phức tạp

- **Thời gian:** O(n log S), S là tổng mảng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"tìm kiếm nhị phân trên đáp án"**: khi bài hỏi "giá trị nhỏ nhất sao cho làm được", hãy viết hàm `feasible(x)` rồi kiểm tra tính đơn điệu.
- Cận dưới chọn sai (ví dụ 0 thay vì `max`) vẫn chạy đúng nhờ hàm kiểm tra, nhưng cận chặt giúp nhanh và dễ lý luận.
- Trong C#/Java, tổng có thể vượt `int`; dùng `long`.
- Phiên bản quy hoạch động vẫn đáng biết: nó áp dụng được khi không có tính đơn điệu.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): tìm kiếm nhị phân trên tốc độ, cùng khung hàm kiểm tra.
- [1011. Capacity To Ship Packages Within D Days](#p1011): gần như cùng bài với cách kể khác.
- [1482. Minimum Number of Days to Make m Bouquets](#p1482): tìm kiếm nhị phân trên thời gian, hàm kiểm tra đếm nhóm liên tiếp.

### Bài liên quan (cùng tag)

- [2439. Minimize Maximum of Array](#p2439) (Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum)
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671) (Array, Binary Search, Dynamic Programming, Greedy)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Prefix Sum)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Prefix Sum)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Binary Search, Greedy, Prefix Sum)
- [2389. Longest Subsequence With Limited Sum](#p2389) (Array, Binary Search, Greedy, Prefix Sum)

---

## <a id="p0436"></a>436. Find Right Interval

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-right-interval/) · [Lời giải 4 ngôn ngữ](../../medium/0436-find-right-interval/) · **[▶ Xem hoạt hình](../../medium/0436-find-right-interval/animation.html)**

### Bài toán hỏi gì

Cho các khoảng có điểm đầu đôi một khác nhau. Với mỗi khoảng, tìm khoảng có điểm đầu nhỏ nhất mà vẫn không nhỏ hơn điểm cuối của khoảng đang xét (có thể là chính nó), và trả về chỉ số của khoảng đó, hoặc −1 nếu không có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findRightInterval(intervals: int[][]) → int[]`

```text
intervals = [[1, 2]]
→ [-1]

intervals = [[3, 4], [2, 3], [1, 2]]
→ [-1, 0, 1]

intervals = [[1, 4], [2, 3], [3, 4]]
→ [-1, 2, -1]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, khoảng `[3, 4]` cần điểm đầu từ 4 trở lên, không có nên là `-1`. Khoảng `[2, 3]` cần điểm đầu từ 3, gặp `[3, 4]` ở chỉ số 0. Khoảng `[1, 2]` cần điểm đầu từ 2, gần nhất là `[2, 3]` ở chỉ số 1.

### Giới hạn

- `1 ≤ intervals.length ≤ 2·10⁴`
- `intervals[i].length = 2`
- `-10⁶ ≤ start_i ≤ end_i ≤ 10⁶`
- Điểm đầu của các khoảng đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với mỗi khoảng, quét tất cả các khoảng khác để tìm điểm đầu phù hợp nhỏ nhất: O(n²).
- **Nhìn lại câu hỏi:** với mỗi khoảng, ta hỏi "điểm đầu nhỏ nhất mà ≥ end là gì?". Đó chính là truy vấn **lower bound** trên tập các điểm đầu. Lower bound làm được bằng tìm kiếm nhị phân nếu tập đã **sắp xếp**.
- **Vấn đề nhỏ:** sắp xếp làm mất chỉ số gốc. Vậy hãy sắp xếp **các chỉ số** theo điểm đầu (hoặc sắp các cặp `(start, index)`), để khi tìm được vị trí ta vẫn biết nó là khoảng nào.
- Một lần sắp xếp O(n log n), n lần tìm kiếm O(log n): tổng O(n log n).

### Kiến thức cần có trước

- Tìm kiếm nhị phân dạng "vị trí đầu tiên thỏa điều kiện", như ở [35. Search Insert Position](#p0035).
- Sắp xếp kèm chỉ số gốc (argsort).

### Ý tưởng và sơ đồ

Với `[[3,4], [2,3], [1,2]]`, các điểm đầu đã sắp là `1 (chỉ số 2), 2 (chỉ số 1), 3 (chỉ số 0)`:

```mermaid
flowchart LR
    A["[3,4]: end = 4<br/>điểm đầu ≥ 4? không có"] --> RA(["−1"])
    B["[2,3]: end = 3<br/>đầu tiên ≥ 3 là 3"] --> RB(["chỉ số 0"])
    C["[1,2]: end = 2<br/>đầu tiên ≥ 2 là 2"] --> RC(["chỉ số 1"])
```

Tìm kiếm nhị phân lower bound trên mảng thứ tự `order`:

```mermaid
flowchart TD
    S["lo = 0, hi = n"] --> L{"lo nhỏ hơn hi?"}
    L -- "Không" --> E["lo là vị trí đầu tiên có start ≥ end<br/>lo = n nghĩa là không có"]
    L -- "Có" --> M["mid = (lo + hi) / 2"]
    M --> Q{"start của order[mid]<br/>nhỏ hơn end?"}
    Q -- "Có" --> R1["lo = mid + 1"]
    Q -- "Không" --> R2["hi = mid"]
    R1 --> L
    R2 --> L
```

### Các bước giải

1. Tạo `order`: các chỉ số 0..n−1 sắp theo điểm đầu tăng dần.
2. Với mỗi khoảng `i`, tìm nhị phân vị trí đầu tiên `pos` trong `order` có điểm đầu ≥ `end_i`.
3. Nếu `pos < n`, kết quả của `i` là `order[pos]`; ngược lại là −1.

### Độ phức tạp

- **Thời gian:** O(n log n), một lần sắp xếp và n lần tìm kiếm nhị phân.
- **Bộ nhớ:** O(n) cho mảng `order`.

### Sau bài này bạn nên biết

- "Phần tử nhỏ nhất ≥ x" = **lower bound**; câu hỏi lặp lại nhiều lần trên cùng một tập → sắp một lần, tìm nhiều lần.
- Kỹ thuật **sắp xếp chỉ số** để giữ liên kết với vị trí gốc.
- Bẫy: điều kiện là ≥ chứ không phải >, nên một khoảng độ dài 0 như `[5,5]` có thể tự trỏ vào chính nó.

### Bài nâng cao gợi ý

- [35. Search Insert Position](#p0035): lower bound ở dạng đơn giản nhất.
- [1235. Maximum Profit in Job Scheduling](10-quy-hoach-dong.md#p1235): dùng đúng truy vấn "công việc tiếp theo bắt đầu sau khi việc này kết thúc" bên trong quy hoạch động.
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352): quản lý khoảng động, cần cấu trúc có thứ tự để tìm khoảng lân cận.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Sorting)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting)

---

## <a id="p0441"></a>441. Arranging Coins

**Độ khó:** Dễ · **Tag:** Math, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/arranging-coins/) · [Lời giải 4 ngôn ngữ](../../easy/0441-arranging-coins/) · **[▶ Xem hoạt hình](../../easy/0441-arranging-coins/animation.html)**

### Bài toán hỏi gì

Xếp `n` đồng xu thành hình bậc thang: hàng thứ `i` cần đúng `i` đồng. Hỏi xếp được bao nhiêu hàng **đầy đủ**?

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `arrangeCoins(n: int) → int`

```text
n = 5
→ 2

n = 8
→ 3

n = 1
→ 1
```

### Giải thích ví dụ

Hàng 1 dùng 1 đồng, hàng 2 dùng 2 đồng, còn lại `5 - 3 = 2` đồng, không đủ 3 đồng cho hàng thứ ba. Vậy có 2 hàng đầy đủ.

### Giới hạn

- `1 ≤ n ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ:** trừ dần 1, 2, 3, ... cho tới khi không đủ. Mất O(√n) bước, với n cỡ 2·10⁹ là khoảng 65 nghìn bước: chạy được, nhưng chưa tận dụng cấu trúc bài toán.
- **Quan sát:** `k` hàng đầy cần `1 + 2 + ... + k = k(k+1)/2` đồng. Hàm này **tăng dần** theo `k`. Ta cần `k` lớn nhất thỏa `k(k+1)/2 ≤ n`.
- "Giá trị lớn nhất thỏa một điều kiện đơn điệu" là tín hiệu của **tìm kiếm nhị phân trên đáp án**: O(log n).
- Cũng có công thức đóng `k = floor((√(8n + 1) − 1) / 2)` từ việc giải phương trình bậc hai. Nhanh, nhưng phép căn số thực có thể lệch một đơn vị ở gần số chính phương; tìm kiếm nhị phân trên số nguyên thì luôn chính xác.

### Kiến thức cần có trước

- Công thức tổng `1 + 2 + ... + k`.
- Tìm kiếm nhị phân trên miền đáp án, giống [69. Sqrt(x)](#p0069).

### Ý tưởng và sơ đồ

Với `n = 8`: `3` hàng dùng 6 đồng, `4` hàng cần 10 đồng, nên đáp án 3.

```mermaid
flowchart LR
    A["lo=0, hi=8<br/>mid=4: 10 vượt 8<br/>hi=3"] --> B["lo=0, hi=3<br/>mid=2: 3 ≤ 8<br/>lo=2"]
    B --> C["lo=2, hi=3<br/>mid=3: 6 ≤ 8<br/>lo=3"]
    C --> R(["lo = hi = 3"])
```

Vì sao lấy **trung vị lệch trên** `mid = (lo + hi + 1) / 2`? Khi nhánh đúng gán `lo = mid`, nếu `mid` lệch dưới thì với `hi = lo + 1` ta có `mid = lo` và vòng lặp không tiến.

```mermaid
flowchart TD
    S["lo = 0, hi = n"] --> Q{"lo nhỏ hơn hi?"}
    Q -- "Không" --> R(["trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi + 1) / 2"]
    M --> C{"mid·(mid+1)/2 ≤ n?"}
    C -- "Có" --> L["lo = mid"]
    C -- "Không" --> H["hi = mid − 1"]
    L --> Q
    H --> Q
```

### Các bước giải

1. `lo = 0`, `hi = n`.
2. Khi `lo < hi`: `mid = (lo + hi + 1) / 2`.
3. Nếu `mid·(mid+1)/2 ≤ n` thì `lo = mid`, ngược lại `hi = mid − 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(log n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhận ra **hàm đơn điệu** rồi tìm nhị phân trên đáp án.
- Khi gán `lo = mid`, dùng trung vị lệch trên để tránh vòng lặp vô hạn.
- Bẫy tràn số: `mid·(mid+1)` có thể vượt 32 bit; C# dùng `long`. Trong JavaScript số thực 64 bit đủ chính xác ở cỡ này.

### Bài nâng cao gợi ý

- [69. Sqrt(x)](#p0069): căn bậc hai nguyên, cùng khuôn tìm nhị phân "giá trị lớn nhất thỏa".
- [367. Valid Perfect Square](05-toan-va-bit.md#p0367): kiểm tra số chính phương bằng tìm kiếm nhị phân.
- [875. Koko Eating Bananas](#p0875): tìm nhị phân trên đáp án với hàm kiểm tra phức tạp hơn.

### Bài liên quan (cùng tag)

- [69. Sqrt(x)](#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](05-toan-va-bit.md#p0367) (Binary Search, Math)
- [400. Nth Digit](05-toan-va-bit.md#p0400) (Binary Search, Math)
- [483. Smallest Good Base](#p0483) (Binary Search, Math)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Binary Search, Math)

---

## <a id="p0483"></a>483. Smallest Good Base

**Độ khó:** Khó · **Tag:** Math, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-good-base/) · [Lời giải 4 ngôn ngữ](../../hard/0483-smallest-good-base/) · **[▶ Xem hoạt hình](../../hard/0483-smallest-good-base/animation.html)**

### Bài toán hỏi gì

Cho một số nguyên `n` rất lớn (dạng chuỗi, tới khoảng 10¹⁸). Tìm cơ số `k ≥ 2` nhỏ nhất sao cho khi viết `n` trong cơ số `k`, mọi chữ số đều là 1. Trả về `k` dưới dạng chuỗi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestGoodBase(n: string) → string`

```text
n = "13"
→ "3"

n = "4681"
→ "8"

n = "1000000000000000000"
→ "999999999999999999"
```

### Giải thích ví dụ

Trong cơ số 3, `13` viết là `111` vì `9 + 3 + 1 = 13`. Cơ số 2 nhỏ hơn nhưng `13` khi đó viết là `1101`, có chữ số 0, nên đáp án là `"3"`.

### Giới hạn

- `n` là một số nguyên trong khoảng `[3, 10¹⁸]`
- `n` không có số 0 ở đầu

### Cách nghĩ

- **Ngây thơ:** thử lần lượt `k = 2, 3, 4, ...` và đổi `n` sang cơ số `k`. Với `n` cỡ 10¹⁸, đáp án có thể là `n - 1`, nên vòng lặp này vô vọng.
- **Viết lại bằng công thức:** nếu `n` có `m + 1` chữ số 1 trong cơ số `k` thì `n = 1 + k + k² + ... + kᵐ`. Bài toán có **hai ẩn** `k` và `m`, nhưng chúng ràng buộc nhau chặt chẽ.
- **Câu hỏi mở khóa:** *ẩn nào có miền giá trị nhỏ?* Vì `k ≥ 2` nên `2ᵐ ≤ n`, tức `m ≤ log₂ n < 60`. Chỉ có chưa tới 60 giá trị `m` để thử, trong khi `k` có thể tới 10¹⁸.
- **Thứ tự thử:** cơ số càng nhỏ thì cần càng nhiều chữ số. Vậy thử `m` **từ lớn xuống nhỏ**: `m` đầu tiên có lời giải cho ra `k` nhỏ nhất, dừng ngay.
- **Với `m` cố định, tìm `k` thế nào?** Tổng `1 + k + ... + kᵐ` **tăng nghiêm ngặt** theo `k`, nên chặt nhị phân `k`. Cận trên: từ `kᵐ < n` suy ra `k < n^(1/m)`; lấy `floor(n^(1/m)) + 1` để bù sai số dấu phẩy động.
- **Lưới an toàn:** `m = 1` luôn có nghiệm `k = n - 1` (`n` viết là "11"), nên đó là đáp án dự phòng.
- **Bẫy tràn số:** tính tổng phải **dừng ngay** khi vượt `n`. Trong C# với `ulong`, kiểm tra `power > (n - total) / k` trước khi nhân; trong JS/TS dùng `BigInt` vì `n` vượt 2⁵³.

### Kiến thức cần có trước

- Biểu diễn số trong một cơ số bất kỳ và tổng cấp số nhân.
- Chặt nhị phân trên miền đáp án đơn điệu (xem [69. Sqrt(x)](#p0069), [35. Search Insert Position](#p0035)).
- Kiểm soát tràn số khi nhân số lớn (xem [29. Divide Two Integers](05-toan-va-bit.md#p0029), [50. Pow(x, n)](05-toan-va-bit.md#p0050)).

### Ý tưởng và sơ đồ

Với `n = 4681`: `log₂ 4681 ≈ 12.2`, nên thử `m` từ 12 xuống.

```mermaid
flowchart TD
    A["n = 4681"] --> M12["m = 12 ... 5:<br/>chặt nhị phân k, không có k nào cho tổng đúng bằng n"]
    M12 --> M4["m = 4: k trong [2, floor(4681^(1/4)) + 1] = [2, 9]"]
    M4 --> B1["k = 5: 1+5+25+125+625 = 781 < n, tăng k"]
    B1 --> B2["k = 7: tổng 2801 < n, tăng k"]
    B2 --> B3["k = 8: 1+8+64+512+4096 = 4681 = n"]
    B3 --> R(["Trả về '8'"])
```

Khung tổng quát của thuật toán:

```mermaid
flowchart TD
    S["m = bit_length(n) - 1"] --> Q{"m ≥ 2?"}
    Q -- "Không" --> F(["Trả về n - 1"])
    Q -- "Có" --> BS["Chặt nhị phân k trong [2, n^(1/m) + 1]"]
    BS --> C{"Tổng 1 + k + ... + k^m so với n"}
    C -- "Bằng" --> OK(["Trả về k"])
    C -- "Nhỏ hơn" --> UP["lo = k + 1"] --> BS
    C -- "Lớn hơn" --> DN["hi = k - 1"] --> BS
    BS -- "hết khoảng" --> NX["m -= 1"] --> Q
```

### Các bước giải

1. Đổi `n` sang số nguyên 64 bit (hoặc `BigInt`).
2. Với `m` từ `bit_length(n) - 1` giảm về 2: chặt nhị phân `k` trong `[2, floor(n^(1/m)) + 1]`.
3. Mỗi bước, cộng dồn `1 + k + ... + kᵐ`, dừng sớm nếu vượt `n`; nếu bằng `n` thì trả về `k`.
4. Không `m` nào thành công: trả về `n - 1`.

### Độ phức tạp

- **Thời gian:** O(log³ n): khoảng 60 giá trị `m`, mỗi lần chặt nhị phân O(log n) bước, mỗi bước cộng tối đa 60 số hạng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi bài toán có hai ẩn, hãy **liệt kê ẩn có miền nhỏ** và tìm ẩn còn lại bằng chặt nhị phân.
- Thứ tự liệt kê có thể biến "tìm nhỏ nhất" thành "dừng ở nghiệm đầu tiên".
- Dùng số thực chỉ để **ước lượng cận**, còn phép kiểm tra cuối cùng phải bằng số nguyên chính xác.
- Cộng dồn có điểm dừng sớm là cách tự nhiên để tránh tràn số.

### Bài nâng cao gợi ý

- [69. Sqrt(x)](#p0069): chặt nhị phân căn bậc hai, nền tảng cho việc tìm `k` ở đây.
- [372. Super Pow](05-toan-va-bit.md#p0372): lũy thừa lớn với số học modulo, luyện tư duy về số rất lớn.
- [410. Split Array Largest Sum](#p0410): chặt nhị phân trên đáp án với hàm kiểm tra đơn điệu.

### Bài liên quan (cùng tag)

- [69. Sqrt(x)](#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](05-toan-va-bit.md#p0367) (Binary Search, Math)
- [400. Nth Digit](05-toan-va-bit.md#p0400) (Binary Search, Math)
- [441. Arranging Coins](#p0441) (Binary Search, Math)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Binary Search, Math)

---

## <a id="p0540"></a>540. Single Element in a Sorted Array

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/single-element-in-a-sorted-array/) · [Lời giải 4 ngôn ngữ](../../medium/0540-single-element-in-a-sorted-array/) · **[▶ Xem hoạt hình](../../medium/0540-single-element-in-a-sorted-array/animation.html)**

### Bài toán hỏi gì

Một mảng đã sắp xếp chứa mọi giá trị đúng hai lần, trừ một giá trị chỉ xuất hiện một lần. Tìm giá trị đó với thời gian O(log n) và bộ nhớ phụ O(1).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `singleNonDuplicate(nums: int[]) → int`

```text
nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]
→ 2

nums = [3, 3, 7, 7, 10, 11, 11]
→ 10

nums = [5]
→ 5
```

### Giải thích ví dụ

Các số `1`, `3`, `4` và `8` đều xuất hiện thành cặp hai phần tử liền nhau. Chỉ có số `2` ở chỉ số 2 đứng một mình, nên nó là đáp án.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** XOR toàn bộ mảng (như [136. Single Number](05-toan-va-bit.md#p0136)), hoặc duyệt từng cặp. Đúng nhưng O(n), trong khi đề đòi O(log n). Yêu cầu O(log n) trên mảng sắp xếp là gợi ý mạnh về **tìm kiếm nhị phân**.
- **Câu hỏi then chốt:** tìm nhị phân cần một tính chất đúng/sai **đổi đúng một lần** dọc theo mảng. Tính chất nào như vậy ở đây?
- Nhìn vào cách các cặp "xếp hàng". **Bên trái** phần tử lẻ loi, mỗi cặp chiếm vị trí `(2j, 2j + 1)`: chỉ số chẵn luôn là phần tử đầu của cặp, nên `nums[2j] == nums[2j + 1]`. **Từ phần tử lẻ loi trở đi**, mọi thứ lệch một ô, nên tại chỉ số chẵn `nums[2j] != nums[2j + 1]`.
- Vậy trên các chỉ số **chẵn**, phép thử "`nums[i] == nums[i + 1]`" cho đúng, đúng, ..., rồi sai từ phần tử lẻ loi trở đi. Đó là một tính chất đơn điệu; tìm nhị phân tìm chỉ số chẵn đầu tiên làm nó sai, và đó chính là đáp án.
- Mẹo cài đặt: làm tròn `mid` xuống số chẵn, khi đó bước nhảy sang phải là `mid + 2`, và `lo`, `hi` luôn chẵn.

### Kiến thức cần có trước

- Tìm kiếm nhị phân dạng "tìm vị trí đầu tiên thỏa điều kiện" ([35. Search Insert Position](#p0035), [34. Find First and Last Position of Element in Sorted Array](#p0034)).
- Tính chẵn lẻ của chỉ số.
- Lời giải XOR của [136. Single Number](05-toan-va-bit.md#p0136) để so sánh.

### Ý tưởng và sơ đồ

Mảng `[1, 1, 2, 3, 3, 4, 4, 8, 8]`, xét các chỉ số chẵn:

```mermaid
flowchart LR
    I0["i = 0<br/>1 = 1 ✓"] --> I2["i = 2<br/>2 ≠ 3 ✗"]
    I2 --> I4["i = 4<br/>3 ≠ 4 ✗"]
    I4 --> I6["i = 6<br/>4 ≠ 8 ✗"]
    I6 --> I8["i = 8<br/>(cuối) ✗"]
```

Điểm chuyển từ ✓ sang ✗ là `i = 2`, nên đáp án là `nums[2] = 2`. Tại mỗi bước tìm nhị phân:

```mermaid
flowchart TD
    M["mid = giữa lo và hi<br/>làm tròn xuống số chẵn"] --> Q{"nums[mid] == nums[mid + 1]?"}
    Q -- "Có: các cặp còn thẳng hàng" --> R["Phần tử lẻ ở bên phải<br/>lo = mid + 2"]
    Q -- "Không: đã lệch" --> L["Phần tử lẻ ở mid hoặc bên trái<br/>hi = mid"]
    R --> C{"lo < hi?"}
    L --> C
    C -- "Có" --> M
    C -- "Không" --> A(["Trả nums[lo]"])
```

### Các bước giải

1. `lo = 0`, `hi = n - 1` (n lẻ nên cả hai đều chẵn).
2. Trong khi `lo < hi`: lấy `mid`, nếu lẻ thì trừ 1.
   - Nếu `nums[mid] == nums[mid + 1]`: `lo = mid + 2`.
   - Ngược lại: `hi = mid`.
3. Trả về `nums[lo]`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi bước loại một nửa số chỉ số chẵn.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tìm nhị phân không chỉ để tìm một giá trị: nó tìm **điểm đổi** của bất kỳ tính chất đơn điệu nào.
- Khi mảng có cấu trúc theo cặp, hãy nhìn **chẵn lẻ của chỉ số** để tìm tính chất đơn điệu.
- Giữ `lo`, `hi` cùng tính chẵn và cập nhật `hi = mid` (không phải `mid - 1`) để không bỏ sót đáp án.

### Bài nâng cao gợi ý

- [153. Find Minimum in Rotated Sorted Array](#p0153): tìm điểm đổi trong mảng xoay, cũng dựa trên một tính chất đơn điệu ẩn.
- [162. Find Peak Element](#p0162): tìm nhị phân trên mảng không sắp xếp, dựa vào hướng đi lên.
- [136. Single Number](05-toan-va-bit.md#p0136): cùng câu hỏi nhưng mảng không sắp xếp, lời giải XOR O(n).

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p0668"></a>668. Kth Smallest Number in Multiplication Table

**Độ khó:** Khó · **Tag:** Math, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/) · [Lời giải 4 ngôn ngữ](../../hard/0668-kth-smallest-number-in-multiplication-table/) · **[▶ Xem hoạt hình](../../hard/0668-kth-smallest-number-in-multiplication-table/animation.html)**

### Bài toán hỏi gì

Tưởng tượng bảng cửu chương cỡ `m × n`, ô ở hàng `i`, cột `j` chứa `i * j`. Nếu viết mọi ô ra thành một dãy tăng dần (giữ cả giá trị lặp), số đứng ở vị trí thứ `k` là bao nhiêu?

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findKthNumber(m: int, n: int, k: int) → int`

```text
m = 3, n = 3, k = 5
→ 3

m = 2, n = 3, k = 6
→ 6

m = 1, n = 1, k = 1
→ 1
```

### Giải thích ví dụ

Bảng `3 × 3` gồm các hàng `1 2 3`, `2 4 6`, `3 6 9`. Xếp tăng dần thành 1, 2, 2, 3, 3, 4, 6, 6, 9, và số ở vị trí thứ 5 là `3`.

### Giới hạn

- `1 ≤ m, n ≤ 3·10⁴`
- `1 ≤ k ≤ m * n`

### Cách nghĩ

- **Ngây thơ:** sinh hết `m * n` số rồi sắp xếp, hoặc dùng heap lấy dần `k` số nhỏ nhất. Bảng có thể lên tới 9 × 10^8 ô, nên cả hai cách đều không khả thi về thời gian lẫn bộ nhớ.
- **Đổi câu hỏi:** thay vì hỏi "số thứ `k` là gì?", hãy hỏi ngược lại: *với một giá trị `x` cho trước, có bao nhiêu ô `≤ x`?* Câu hỏi này lại rất dễ. Hàng `i` là dãy `i, 2i, ..., n·i`, nên số ô `≤ x` trong hàng đó là `min(x / i, n)` (chia lấy phần nguyên). Cộng qua mọi hàng mất O(m).
- Hàm đếm `count(x)` **không giảm** khi `x` tăng. Đây chính là dấu hiệu của **tìm kiếm nhị phân trên đáp án**: đáp án là giá trị `x` **nhỏ nhất** mà `count(x) ≥ k`.
- Một băn khoăn tự nhiên: `x` tìm được có chắc là một ô thật của bảng không? Có. `count(x)` chỉ thay đổi tại những giá trị có trong bảng; nếu `x` không nằm trong bảng thì `count(x - 1) = count(x)`, mâu thuẫn với việc `x` là nhỏ nhất.
- Mẹo nhỏ: đổi để `m` là cạnh ngắn hơn, vòng lặp đếm chạy theo cạnh ngắn.

### Kiến thức cần có trước

- Tìm kiếm nhị phân cổ điển và biến thể "tìm vị trí đầu tiên thỏa điều kiện" ([35. Search Insert Position](#p0035), [34. Find First and Last Position of Element in Sorted Array](#p0034)).
- Ý tưởng tìm kiếm nhị phân trên **giá trị** thay vì trên chỉ số.
- Phép chia nguyên và đếm bội số: trong `1..x` có `x / i` bội của `i`.

### Ý tưởng và sơ đồ

Với `m = 3`, `n = 3`, `k = 5`, bảng là `1 2 3 / 2 4 6 / 3 6 9`, dãy sắp xếp `1 2 2 3 3 4 6 6 9`, đáp án là 3.

```mermaid
flowchart TD
    S["lo = 1, hi = 9"] --> M1["mid = 5<br/>đếm: 3 + 2 + 1 = 6 ≥ 5<br/>hi = 5"]
    M1 --> M2["mid = 3<br/>đếm: 3 + 1 + 1 = 5 ≥ 5<br/>hi = 3"]
    M2 --> M3["mid = 2<br/>đếm: 2 + 1 + 0 = 3 < 5<br/>lo = 3"]
    M3 --> R(["lo = hi = 3: đáp án"])
```

Hàm đếm cho một giá trị `mid` đi qua từng hàng:

```mermaid
flowchart LR
    X["mid"] --> R1["Hàng 1: min(mid / 1, n)"]
    X --> R2["Hàng 2: min(mid / 2, n)"]
    X --> R3["Hàng i: min(mid / i, n)"]
    R1 --> C{"Tổng ≥ k?"}
    R2 --> C
    R3 --> C
    C -- "Có" --> H["Đáp án ≤ mid: hi = mid"]
    C -- "Không" --> L["Đáp án > mid: lo = mid + 1"]
```

### Các bước giải

1. Nếu `m > n` thì đổi chỗ để `m` nhỏ hơn.
2. Đặt `lo = 1`, `hi = m * n`.
3. Khi `lo < hi`: lấy `mid`, tính `count = Σ min(mid / i, n)` với `i` từ 1 tới `m`.
4. Nếu `count ≥ k` thì `hi = mid`, ngược lại `lo = mid + 1`.
5. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(min(m, n) · log(m·n)): khoảng 30 bước nhị phân, mỗi bước đếm qua cạnh ngắn.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tìm kiếm nhị phân trên đáp án**: khi không liệt kê được các ứng viên nhưng *kiểm tra/đếm* được "có bao nhiêu phần tử ≤ x", hãy tìm nhị phân trên `x`.
- Phải chọn đúng biến thể "nhỏ nhất thỏa điều kiện" (`hi = mid` chứ không phải `hi = mid - 1`) để đáp án rơi đúng vào một giá trị có thật.
- Cẩn thận tràn số: `m * n` có thể tới 9 × 10^8, vẫn vừa `int` 32 bit, nhưng `lo + hi` nên viết thành `lo + (hi - lo) / 2`.
- Ma trận có hàng và cột đều tăng (như bảng cửu chương) luôn đếm được "số phần tử ≤ x" nhanh, đó là chìa khóa của cả một họ bài.

### Bài nâng cao gợi ý

- [378. Kth Smallest Element in a Sorted Matrix](#p0378): cùng ý tưởng nhưng ma trận tùy ý đã sắp theo hàng và cột, đếm bằng cách đi bậc thang.
- [719. Find K-th Smallest Pair Distance](02-hai-con-tro.md#p0719): tìm nhị phân trên khoảng cách, đếm số cặp bằng hai con trỏ.
- [786. K-th Smallest Prime Fraction](02-hai-con-tro.md#p0786): tìm nhị phân trên giá trị thực, đếm số phân số ≤ x.
- [410. Split Array Largest Sum](#p0410): một bài kinh điển khác về tìm kiếm nhị phân trên đáp án.

### Bài liên quan (cùng tag)

- [69. Sqrt(x)](#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](05-toan-va-bit.md#p0367) (Binary Search, Math)
- [400. Nth Digit](05-toan-va-bit.md#p0400) (Binary Search, Math)
- [441. Arranging Coins](#p0441) (Binary Search, Math)
- [483. Smallest Good Base](#p0483) (Binary Search, Math)

---

## <a id="p0704"></a>704. Binary Search

**Độ khó:** Dễ · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-search/) · [Lời giải 4 ngôn ngữ](../../easy/0704-binary-search/) · **[▶ Xem hoạt hình](../../easy/0704-binary-search/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên đã sắp xếp tăng dần, các phần tử khác nhau, và một giá trị đích. Trả về chỉ số của giá trị đích trong mảng, hoặc `-1` nếu không có, với thời gian logarit.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `search(nums: int[], target: int) → int`

```text
nums = [-1, 0, 3, 5, 9, 12], target = 9
→ 4

nums = [-1, 0, 3, 5, 9, 12], target = 2
→ -1

nums = [5], target = 5
→ 0
```

### Giải thích ví dụ

Số 9 nằm ở chỉ số 4 khi đếm từ 0, nên trả về `4`. Ở ví dụ thứ hai, số 2 phải nằm giữa 0 và 3 nhưng ở đó không có phần tử nào, nên trả về `-1`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-10⁴ < nums[i], target < 10⁴`
- Các số nguyên trong `nums` đôi một khác nhau
- `nums` được sắp xếp tăng dần

### Cách nghĩ

- **Ngây thơ:** duyệt từ đầu đến cuối, O(n). Cách này không dùng tới việc mảng đã sắp xếp.
- **Câu hỏi then chốt:** nhìn **một** phần tử ở giữa, ta biết được gì? Vì mảng tăng dần, nếu `nums[mid] < target` thì mọi phần tử bên trái `mid` còn nhỏ hơn nữa, không thể là đích. Một phép so sánh loại được **một nửa** mảng.
- Lặp lại việc loại một nửa: sau khoảng log₂(n) bước vùng tìm kiếm còn rỗng hoặc đã tìm thấy. Với n = 10⁴ chỉ cần khoảng 14 bước.
- Cái khó của tìm kiếm nhị phân không phải ý tưởng mà là **ranh giới**: `lo <= hi` hay `lo < hi`, `hi = mid` hay `hi = mid - 1`. Cách an toàn là giữ một **bất biến** rõ ràng: "nếu đích có trong mảng thì nó nằm trong đoạn đóng `[lo, hi]`". Mọi lựa chọn đều suy ra từ câu này.

### Kiến thức cần có trước

- Mảng, chỉ số và khái niệm mảng đã sắp xếp.
- Ý niệm logarit: chia đôi liên tục thì sau log₂(n) lần còn 1.

### Ý tưởng và sơ đồ

Mảng `[-1, 0, 3, 5, 9, 12]`, tìm 9:

```mermaid
flowchart LR
    S1["lo=0, hi=5<br/>mid=2, nums[2]=3 < 9<br/>lo = 3"] --> S2["lo=3, hi=5<br/>mid=4, nums[4]=9"]
    S2 --> R(["tìm thấy, trả về 4"])
```

Cách giữ bất biến "đích nằm trong `[lo, hi]`":

```mermaid
flowchart TD
    A{"lo <= hi?<br/>(đoạn còn phần tử)"} -- "Không" --> NF(["trả về -1"])
    A -- "Có" --> M["mid = (lo + hi) / 2"] --> Q{"so sánh nums[mid] với target"}
    Q -- "bằng" --> F(["trả về mid"])
    Q -- "nhỏ hơn" --> L["lo = mid + 1<br/>(mid và bên trái bị loại)"] --> A
    Q -- "lớn hơn" --> H["hi = mid - 1<br/>(mid và bên phải bị loại)"] --> A
```

Vì `mid` đã được kiểm tra, ta loại luôn nó (`mid + 1`, `mid - 1`), nên đoạn luôn co lại và vòng lặp chắc chắn dừng.

### Các bước giải

1. `lo = 0`, `hi = n - 1`.
2. Trong khi `lo <= hi`: tính `mid` ở giữa.
3. Nếu `nums[mid] == target`, trả về `mid`.
4. Nếu `nums[mid] < target`, đặt `lo = mid + 1`; ngược lại đặt `hi = mid - 1`.
5. Hết vòng lặp mà chưa thấy thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi bước đoạn tìm kiếm giảm một nửa.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Viết tìm kiếm nhị phân bằng cách **phát biểu bất biến trước**, rồi chọn điều kiện dừng và cách cập nhật cho khớp với bất biến đó.
- Trong ngôn ngữ có số nguyên tràn (C#, Java), tính `mid = lo + (hi - lo) / 2` thay vì `(lo + hi) / 2`.
- Tìm kiếm nhị phân không chỉ dành cho "tìm giá trị": nó áp dụng cho mọi bài có tính **đơn điệu** (một điều kiện sai ở nửa đầu, đúng ở nửa sau).
- Biến thể "tìm vị trí chèn" hay "vị trí đầu tiên ≥ target" chỉ khác ở bất biến và cách trả về.

### Bài nâng cao gợi ý

- [35. Search Insert Position](#p0035): khi không tìm thấy, trả về vị trí chèn; chính là `lo` lúc vòng lặp dừng.
- [34. Find First and Last Position of Element in Sorted Array](#p0034): tìm vị trí đầu và cuối của một giá trị lặp lại bằng hai lần tìm kiếm nhị phân cận.
- [33. Search in Rotated Sorted Array](#p0033): mảng đã sắp xếp nhưng bị xoay; phải xác định nửa nào còn sắp xếp.
- [278. First Bad Version](#p0278): tìm kiếm nhị phân trên một điều kiện đúng/sai thay vì trên giá trị.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p0744"></a>744. Find Smallest Letter Greater Than Target

**Độ khó:** Dễ · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/find-smallest-letter-greater-than-target/) · [Lời giải 4 ngôn ngữ](../../easy/0744-find-smallest-letter-greater-than-target/) · **[▶ Xem hoạt hình](../../easy/0744-find-smallest-letter-greater-than-target/animation.html)**

### Bài toán hỏi gì

Cho một danh sách chữ cái thường đã sắp xếp (có thể lặp) và một chữ cái mục tiêu. Tìm chữ cái nhỏ nhất trong danh sách mà **lớn hơn hẳn** mục tiêu; nếu không có thì vòng lại, trả về chữ cái đầu tiên.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `nextGreatestLetter(letters: string[], target: string) → string`

```text
letters = ["c", "f", "j"], target = "a"
→ "c"

letters = ["c", "f", "j"], target = "c"
→ "f"

letters = ["x", "x", "y", "y"], target = "z"
→ "x"
```

### Giải thích ví dụ

Cả ba chữ đều lớn hơn `a`, nhỏ nhất trong đó là `c`. Ở ví dụ thứ hai, mục tiêu là `c` nên chính `c` không được tính, phải lấy `f`. Ở ví dụ thứ ba không có chữ nào lớn hơn `z` nên vòng về chữ đầu tiên là `x`.

### Giới hạn

- `2 ≤ letters.length ≤ 10⁴`
- `letters[i]` là một chữ cái tiếng Anh viết thường
- `letters` được sắp xếp không giảm
- `letters` chứa ít nhất hai ký tự khác nhau
- `target` là một chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** duyệt từ đầu, gặp chữ đầu tiên lớn hơn mục tiêu thì trả về. O(n), đúng nhưng bỏ phí việc danh sách đã sắp xếp.
- **Câu hỏi đúng:** trong dãy đã sắp, các chữ `≤ target` nằm liền nhau ở đầu, các chữ `> target` nằm liền nhau ở cuối. Ta cần **ranh giới** giữa hai phần, tức chỉ số đầu tiên có chữ `> target`. Đây là phép tìm "cận trên" (upper bound), làm được bằng **tìm kiếm nhị phân** trong O(log n).
- **Chi tiết đáng chú ý:**
  - Dùng khoảng nửa mở `[lo, hi)` với `hi = len`, để kết quả có thể là `len` (không có chữ nào lớn hơn).
  - Phải dùng `<=` khi so sánh để nhảy qua cả những chữ **bằng** mục tiêu (trường hợp lặp như `e, e, e, k`).
  - Trường hợp vòng lại xử lý gọn bằng `letters[lo % len]`.

### Kiến thức cần có trước

- Tìm kiếm nhị phân cơ bản: [35. Search Insert Position](#p0035).
- Phân biệt cận dưới (phần tử đầu tiên `≥ x`) và cận trên (phần tử đầu tiên `> x`): [34. Find First and Last Position of Element in Sorted Array](#p0034).

### Ý tưởng và sơ đồ

Với `letters = [c, f, j]`, `target = c`:

```mermaid
flowchart LR
    S["lo = 0, hi = 3"] --> A["mid = 1: f > c<br/>hi = 1"]
    A --> B["mid = 0: c ≤ c<br/>lo = 1"]
    B --> R(["lo = hi = 1, trả về letters[1] = f"])
```

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    M["mid = (lo + hi) / 2"] --> Q{"letters[mid] ≤ target?"}
    Q -- "Có: đáp án ở bên phải" --> L["lo = mid + 1"]
    Q -- "Không: mid có thể là đáp án" --> H["hi = mid"]
    L --> C{"lo < hi?"}
    H --> C
    C -- "Có" --> M
    C -- "Không" --> R(["Trả về letters[lo % len]"])
```

### Các bước giải

1. Đặt `lo = 0`, `hi = len(letters)`.
2. Khi `lo < hi`: tính `mid`; nếu `letters[mid] <= target` thì `lo = mid + 1`, ngược lại `hi = mid`.
3. Trả về `letters[lo % len(letters)]`.

### Độ phức tạp

- **Thời gian:** O(log n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu tìm nhị phân "chỉ số đầu tiên thỏa điều kiện" với khoảng nửa mở `[lo, hi)`: vòng lặp luôn dừng và `lo` chính là ranh giới.
- Đổi `<` thành `<=` là đổi từ cận dưới sang cận trên; đây là nguồn lỗi phổ biến khi có phần tử lặp.
- Phép `% len` là cách gọn để xử lý "vòng lại" trên mảng tròn.

### Bài nâng cao gợi ý

- [34. Find First and Last Position of Element in Sorted Array](#p0034): tìm cả cận dưới và cận trên của một giá trị.
- [704. Binary Search](#p0704): tìm nhị phân dạng cơ bản nhất.
- [153. Find Minimum in Rotated Sorted Array](#p0153): tìm nhị phân trên mảng đã sắp xếp rồi bị xoay vòng.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p0852"></a>852. Peak Index in a Mountain Array

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Ternary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/peak-index-in-a-mountain-array/) · [Lời giải 4 ngôn ngữ](../../medium/0852-peak-index-in-a-mountain-array/) · **[▶ Xem hoạt hình](../../medium/0852-peak-index-in-a-mountain-array/animation.html)**

### Bài toán hỏi gì

Mảng tăng ngặt tới một đỉnh duy nhất rồi giảm ngặt. Tìm chỉ số của đỉnh trong thời gian O(log n).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `peakIndexInMountainArray(arr: int[]) → int`

```text
arr = [0, 1, 0]
→ 1

arr = [0, 2, 1, 0]
→ 1

arr = [0, 10, 5, 2]
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ ba, mảng `[0, 10, 5, 2]` tăng từ 0 lên 10 rồi giảm dần qua 5 và 2. Đỉnh là số 10, nằm ở chỉ số 1.

### Giới hạn

- `3 ≤ arr.length ≤ 10⁵`
- `0 ≤ arr[i] ≤ 10⁶`
- `arr` được đảm bảo là một mảng hình núi (tăng ngặt tới đỉnh rồi giảm ngặt)

### Cách nghĩ

- **Ngây thơ:** quét từ trái tới khi phần tử sau nhỏ hơn: O(n). Đúng, nhưng đề đòi O(log n), tức phải **chia đôi**.
- **Câu hỏi then chốt:** nhìn vào một vị trí `mid` bất kỳ, ta biết được gì? So sánh `arr[mid]` với **láng giềng bên phải** `arr[mid + 1]`:
  - Nếu `arr[mid] < arr[mid + 1]`: ta đang ở **sườn lên**, đỉnh nằm hẳn bên phải `mid`.
  - Ngược lại: ta đang ở **sườn xuống** hoặc chính đỉnh, đỉnh nằm tại `mid` hoặc bên trái.
- **Vì sao chặt nhị phân được:** mảng không được sắp xếp, nhưng câu hỏi "ở đây đang đi xuống không?" có dạng **sai, sai, ..., sai, đúng, đúng, ..., đúng** dọc theo mảng. Chặt nhị phân thực chất là tìm **điểm chuyển** của một tính chất đơn điệu, không cần mảng sắp xếp.
- Đỉnh chính là vị trí **đầu tiên** mà tính chất "đi xuống" đúng.

### Kiến thức cần có trước

- Chặt nhị phân dạng "tìm vị trí đầu tiên thỏa mãn" với bất biến `lo < hi`, như trong [35. Search Insert Position](#p0035).
- Bài cùng ý tưởng so sánh với láng giềng: [162. Find Peak Element](#p0162).

### Ý tưởng và sơ đồ

Lần theo `arr = [1, 3, 5, 7, 9, 8, 6, 4, 2, 0]` (đỉnh tại 4):

```mermaid
flowchart TD
    A["lo=0, hi=9, mid=4<br/>9 > 8: sườn xuống → hi=4"] --> B["lo=0, hi=4, mid=2<br/>5 < 7: sườn lên → lo=3"]
    B --> C["lo=3, hi=4, mid=3<br/>7 < 9: sườn lên → lo=4"]
    C --> D(["lo = hi = 4: đỉnh"])
```

Quy tắc thu hẹp:

```mermaid
flowchart TD
    M["mid = (lo + hi) / 2"] --> Q{"arr[mid] < arr[mid + 1]?"}
    Q -- "Có: đang leo" --> R["lo = mid + 1"]
    Q -- "Không: đang xuống hoặc ở đỉnh" --> L["hi = mid"]
    R --> W{"lo < hi?"}
    L --> W
    W -- "Có" --> M
    W -- "Không" --> E(["Trả về lo"])
```

### Các bước giải

1. `lo = 0`, `hi = n - 1`.
2. Khi `lo < hi`: lấy `mid`; nếu `arr[mid] < arr[mid + 1]` thì `lo = mid + 1`, ngược lại `hi = mid`.
3. Trả về `lo`.

`mid + 1` luôn hợp lệ vì trong vòng lặp `mid < hi`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi bước loại một nửa.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Chặt nhị phân áp dụng cho **mọi tính chất đơn điệu**, không chỉ mảng sắp xếp. Hãy tìm câu hỏi có/không mà câu trả lời đổi chiều đúng một lần.
- Khuôn `while (lo < hi)` với `hi = mid` / `lo = mid + 1` không cần biến kết quả phụ và không lặp vô hạn.
- Bẫy: không dùng `hi = mid - 1` khi `mid` có thể chính là đáp án; trong C#/Java tính `mid = lo + (hi - lo) / 2` để tránh tràn số.

### Bài nâng cao gợi ý

- [162. Find Peak Element](#p0162): mảng có thể có nhiều đỉnh, cùng phép so sánh với láng giềng.
- [1095. Find in Mountain Array](#p1095): tìm đỉnh, rồi chặt nhị phân trên từng sườn với chiều sắp xếp khác nhau.
- [153. Find Minimum in Rotated Sorted Array](#p0153): tìm điểm xoay của mảng sắp xếp bị quay, cùng ý tưởng tìm điểm chuyển.
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845): mảng có nhiều núi, tìm núi dài nhất bằng một lượt quét.

### Bài liên quan (cùng tag)

- [1095. Find in Mountain Array](#p1095) (Array, Binary Search, Ternary Search)
- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)

---

## <a id="p0875"></a>875. Koko Eating Bananas

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/koko-eating-bananas/) · [Lời giải 4 ngôn ngữ](../../medium/0875-koko-eating-bananas/) · **[▶ Xem hoạt hình](../../medium/0875-koko-eating-bananas/animation.html)**

### Bài toán hỏi gì

Có nhiều đống chuối và `h` giờ. Nếu ăn với tốc độ `k`, mỗi giờ ta ăn tối đa `k` quả từ **một** đống (đống còn ít hơn `k` thì ăn hết đống đó và chờ sang giờ sau). Tìm tốc độ nguyên nhỏ nhất để ăn hết trong `h` giờ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minEatingSpeed(piles: int[], h: int) → int`

```text
piles = [3, 6, 7, 11], h = 8
→ 4

piles = [30, 11, 23, 4, 20], h = 5
→ 30

piles = [30, 11, 23, 4, 20], h = 6
→ 23
```

### Giải thích ví dụ

Với tốc độ 4, bốn đống 3, 6, 7, 11 lần lượt tốn 1, 2, 2, 3 giờ, tổng đúng 8 giờ. Giảm xuống tốc độ 3 thì tốn `1 + 2 + 3 + 4 = 10` giờ, quá hạn, nên 4 là nhỏ nhất.

### Giới hạn

- `1 ≤ piles.length ≤ 10⁴`
- `piles.length ≤ h ≤ 10⁹`
- `1 ≤ piles[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử `k = 1, 2, 3, ...` cho tới khi đủ nhanh. Với đống lớn tới 10^9 thì có thể phải thử cả tỷ giá trị, mỗi lần O(n): quá chậm.
- **Quan sát then chốt:** với tốc độ `k`, đống `p` mất `ceil(p / k)` giờ. Tăng `k` thì số giờ **không bao giờ tăng**. Vậy câu hỏi "tốc độ `k` có kịp không?" có dạng `không, không, ..., không, có, có, ...`.
- Một câu hỏi có/không đơn điệu theo đáp án là dấu hiệu của **tìm kiếm nhị phân trên đáp án**: ta không tìm trong mảng mà tìm trong khoảng giá trị có thể của `k`.
- Khoảng tìm: từ 1 tới `max(piles)`. Tốc độ lớn hơn `max(piles)` không giúp gì thêm vì mỗi đống đã chỉ mất 1 giờ.

### Kiến thức cần có trước

- Tìm kiếm nhị phân, đặc biệt dạng "tìm vị trí đầu tiên thỏa điều kiện", xem [35. Search Insert Position](#p0035) và [69. Sqrt(x)](#p0069).
- Phép chia làm tròn lên: `ceil(p / k) = (p + k - 1) // k`.

### Ý tưởng và sơ đồ

Ví dụ `piles = [3, 6, 7, 11]`, `h = 8`:

```mermaid
flowchart LR
    A["lo = 1, hi = 11<br/>mid = 6: 1+1+2+2 = 6 giờ ≤ 8"] -- "kịp: hi = 6" --> B["lo = 1, hi = 6<br/>mid = 3: 1+2+3+4 = 10 > 8"]
    B -- "không kịp: lo = 4" --> C["lo = 4, hi = 6<br/>mid = 5: 1+2+2+3 = 8 ≤ 8"]
    C -- "kịp: hi = 5" --> D["lo = 4, hi = 5<br/>mid = 4: 1+2+2+3 = 8 ≤ 8"]
    D -- "kịp: hi = 4" --> R(["lo = hi = 4"])
```

Khung tìm kiếm nhị phân "giá trị nhỏ nhất thỏa điều kiện":

```mermaid
flowchart TD
    S["lo = 1, hi = max(piles)"] --> Q{"lo < hi?"}
    Q -- "Không" --> R(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi) // 2"]
    M --> C{"hours(mid) ≤ h?"}
    C -- "Có" --> H["hi = mid"] --> Q
    C -- "Không" --> L["lo = mid + 1"] --> Q
```

### Các bước giải

1. `lo = 1`, `hi = max(piles)`.
2. Lặp khi `lo < hi`: tính tổng giờ ở tốc độ `mid`; kịp thì `hi = mid`, không thì `lo = mid + 1`.
3. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log M), M là đống lớn nhất.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tìm kiếm nhị phân trên đáp án**: khi đề hỏi "giá trị nhỏ nhất/lớn nhất sao cho điều kiện X đúng" và X đơn điệu, hãy viết hàm kiểm tra X rồi tìm nhị phân.
- Giữ bất biến rõ ràng: `hi` luôn là một giá trị kịp, đáp án nằm trong `[lo, hi]`.
- Bẫy tràn số: tổng giờ ở tốc độ 1 có thể tới 10^13, C# phải dùng `long`.

### Bài nâng cao gợi ý

- [1011. Capacity To Ship Packages Within D Days](#p1011): cùng khung, kiểm tra bằng cách chia mảng thành các đoạn liên tiếp.
- [410. Split Array Largest Sum](#p0410): bản khó hơn của cùng ý tưởng.
- [1482. Minimum Number of Days to Make m Bouquets](#p1482): tìm nhị phân trên số ngày, kiểm tra bằng đếm đoạn liên tiếp.
- [69. Sqrt(x)](#p0069): bài nhập môn của tìm kiếm nhị phân trên đáp án.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p0878"></a>878. Nth Magical Number

**Độ khó:** Khó · **Tag:** Math, Binary Search, Least Common Multiple, Inclusion-Exclusion Principle · [Đề bài trên LeetCode](https://leetcode.com/problems/nth-magical-number/) · [Lời giải 4 ngôn ngữ](../../hard/0878-nth-magical-number/) · **[▶ Xem hoạt hình](../../hard/0878-nth-magical-number/animation.html)**

### Bài toán hỏi gì

Một số nguyên dương gọi là "kỳ diệu" nếu nó chia hết cho `a` **hoặc** cho `b`. Tìm số kỳ diệu thứ `n` (theo thứ tự tăng dần), lấy dư cho 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `nthMagicalNumber(n: int, a: int, b: int) → int`

```text
n = 1, a = 2, b = 3
→ 2

n = 4, a = 2, b = 3
→ 6

n = 3, a = 6, b = 4
→ 8
```

### Giải thích ví dụ

Ở ví dụ thứ hai, các số chia hết cho 2 hoặc 3 theo thứ tự tăng dần là 2, 3, 4, 6, … nên số thứ tư là 6. Số 5 bị bỏ qua, còn số 6 chia hết cho cả hai nhưng chỉ tính một lần.

### Giới hạn

- `1 ≤ n ≤ 10⁹`
- `2 ≤ a, b ≤ 4·10⁴`

### Cách nghĩ

- **Ngây thơ:** đi lần lượt 1, 2, 3, ... và đếm, hoặc trộn hai dãy bội số của `a` và `b` như trộn hai mảng đã sắp xếp. Cả hai đều mất O(n) với n tới 10^9: quá chậm.
- **Đảo câu hỏi:** "số thứ n là gì?" khó, nhưng "có bao nhiêu số kỳ diệu `<= x`?" lại dễ: `x/a + x/b - x/lcm(a, b)` (chia nguyên). Số nào chia hết cho cả hai bị đếm hai lần nên trừ đi một lần: đó là **nguyên lý bao hàm và loại trừ**.
- Hàm đếm này **không giảm** theo `x`. Vậy số kỳ diệu thứ n chính là `x` nhỏ nhất có `count(x) >= n`: **tìm kiếm nhị phân trên đáp án**.
- Vì sao `x` tìm được chắc chắn là số kỳ diệu? Vì `count` chỉ tăng tại các số kỳ diệu: nếu `x` không kỳ diệu thì `count(x - 1) = count(x) >= n`, trái với tính nhỏ nhất.
- Cận trên: số thứ n không vượt quá `n * min(a, b)` (chỉ tính bội của số nhỏ hơn đã đủ n số).

### Kiến thức cần có trước

- Ước chung lớn nhất (thuật toán Euclid) và bội chung nhỏ nhất: `lcm = a / gcd * b` (chia trước để tránh tràn).
- Tìm kiếm nhị phân "giá trị nhỏ nhất thỏa điều kiện", như [875. Koko Eating Bananas](#p0875).
- Nguyên lý bao hàm và loại trừ cho hai tập.

### Ý tưởng và sơ đồ

Ví dụ `n = 4`, `a = 2`, `b = 3`: các số kỳ diệu là 2, 3, 4, 6, 8, 9, ... và `lcm = 6`.

```mermaid
flowchart LR
    A["lo = 2, hi = 8<br/>mid = 5: 2 + 1 - 0 = 3 < 4"] -- "lo = 6" --> B["lo = 6, hi = 8<br/>mid = 7: 3 + 2 - 1 = 4 ≥ 4"]
    B -- "hi = 7" --> C["lo = 6, hi = 7<br/>mid = 6: 3 + 2 - 1 = 4 ≥ 4"]
    C -- "hi = 6" --> R(["Đáp án 6"])
```

Hàm đếm bằng bao hàm và loại trừ:

```mermaid
flowchart TD
    X["Các số từ 1 tới x"] --> A["Bội của a: x / a"]
    X --> B["Bội của b: x / b"]
    A --> C["Bội chung (bị đếm 2 lần):<br/>x / lcm(a, b)"]
    B --> C
    C --> R(["count(x) = x/a + x/b - x/lcm"])
```

### Các bước giải

1. Tính `g = gcd(a, b)`, `lcm = a / g * b`.
2. `lo = min(a, b)`, `hi = n * min(a, b)`.
3. Khi `lo < hi`: `mid = (lo + hi) / 2`; nếu `count(mid) >= n` thì `hi = mid`, ngược lại `lo = mid + 1`.
4. Trả về `lo mod (10^9 + 7)`.

### Độ phức tạp

- **Thời gian:** O(log(n · min(a, b))), khoảng 46 vòng lặp.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi "tìm phần tử thứ k" khó nhưng "đếm số phần tử `<= x`" dễ và đơn điệu, hãy tìm nhị phân trên `x`.
- Bao hàm và loại trừ là cách đếm hợp của các tập bội số.
- Tràn số: giá trị tới khoảng 4·10^13, C# cần `long`; JS vẫn chính xác vì dưới 2^53. Chỉ lấy dư ở bước cuối, không lấy dư trong lúc tìm kiếm.

### Bài nâng cao gợi ý

- [1201. Ugly Number III](05-toan-va-bit.md#p1201): cùng ý tưởng với ba số, bao hàm và loại trừ cho ba tập.
- [668. Kth Smallest Number in Multiplication Table](#p0668): tìm nhị phân trên giá trị, đếm số phần tử `<= x` trong bảng.
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264): sinh dãy theo thứ tự bằng nhiều con trỏ, một cách tiếp cận khác khi n nhỏ.
- [875. Koko Eating Bananas](#p0875): bài nhập môn của tìm kiếm nhị phân trên đáp án.

### Bài liên quan (cùng tag)

- [1201. Ugly Number III](05-toan-va-bit.md#p1201) (Binary Search, Inclusion-Exclusion Principle, Least Common Multiple, Math)
- [2513. Minimize the Maximum of Two Arrays](05-toan-va-bit.md#p2513) (Binary Search, Inclusion-Exclusion Principle, Least Common Multiple, Math)
- [69. Sqrt(x)](#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](05-toan-va-bit.md#p0367) (Binary Search, Math)
- [400. Nth Digit](05-toan-va-bit.md#p0400) (Binary Search, Math)

---

## <a id="p0911"></a>911. Online Election

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/online-election/) · [Lời giải 4 ngôn ngữ](../../medium/0911-online-election/) · **[▶ Xem hoạt hình](../../medium/0911-online-election/animation.html)**

### Bài toán hỏi gì

Các phiếu bầu được cho theo thứ tự thời gian: phiếu thứ `i` bầu cho `persons[i]` tại thời điểm `times[i]`. Thiết kế lớp có hàm `q(t)` trả về người đang dẫn đầu tại thời điểm `t` (tính mọi phiếu có thời điểm `≤ t`). Nếu hòa, người vừa nhận phiếu gần đây nhất trong số những người hòa sẽ dẫn đầu.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
TopVotedCandidate(persons: int[], times: int[])
q(t: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
TopVotedCandidate([0, 1, 1, 0, 0, 1, 0], [0, 5, 10, 15, 20, 25, 30])
q(3) → 0
q(12) → 1
q(25) → 1
q(15) → 0
q(24) → 0
q(8) → 1
```

### Giải thích ví dụ

Tại thời điểm 12, người 1 có 2 phiếu, người 0 có 1 phiếu nên `q(12)` trả về 1. Tại thời điểm 15, hai người hòa 2 phiếu nhưng người 0 vừa nhận phiếu nên dẫn đầu. Tại thời điểm 25, hai người hòa 3 phiếu và phiếu mới nhất thuộc về người 1.

### Giới hạn

- `1 ≤ persons.length ≤ 5000`
- `times.length = persons.length`
- `0 ≤ persons[i] < persons.length`
- `0 ≤ times[i] ≤ 10⁹`
- `times` được sắp xếp tăng nghiêm ngặt
- `times[0] ≤ t ≤ 10⁹`
- Có tối đa `10⁴` lệnh gọi `q`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn đếm lại các phiếu tới thời điểm `t`: O(n) mỗi truy vấn, với nhiều truy vấn sẽ chậm.
- **Quan sát 1:** người dẫn đầu **chỉ có thể thay đổi khi có phiếu mới**. Giữa hai phiếu liên tiếp, đáp án không đổi. Vậy chỉ có `n` "khoảnh khắc" đáng quan tâm, ta **tính trước** người dẫn đầu ngay sau mỗi phiếu.
- **Quan sát 2:** khi tính trước, không cần tìm max trên cả bảng đếm. Chỉ người vừa được bầu mới có thể vượt lên. So số phiếu của họ với người đang dẫn đầu: nếu `≥` thì họ dẫn đầu. Dấu `≥` xử lý luôn luật hòa (người được bầu gần nhất thắng).
- **Quan sát 3:** truy vấn `q(t)` cần phiếu **cuối cùng có thời điểm `≤ t`**. Mảng `times` tăng dần, nên đây là bài **tìm kiếm nhị phân** cận trên.
- Mẫu tổng quát: **tiền xử lý O(n), mỗi truy vấn O(log n)**, rất hay gặp ở các bài thiết kế có dữ liệu cố định và nhiều truy vấn.

### Kiến thức cần có trước

- Bảng băm đếm tần suất.
- Tìm kiếm nhị phân phần tử cuối cùng `≤ t` (biến thể của [35. Search Insert Position](#p0035)).
- Ý tưởng tính trước đáp án tại các điểm thay đổi.

### Ý tưởng và sơ đồ

Ví dụ `persons = [0, 1, 1, 0, 0, 1, 0]`, `times = [0, 5, 10, 15, 20, 25, 30]`. Tính trước người dẫn đầu sau mỗi phiếu:

```mermaid
flowchart LR
    A["t=0: bầu 0<br/>0:1, dẫn 0"] --> B["t=5: bầu 1<br/>1:1 ≥ 1, dẫn 1"]
    B --> C["t=10: bầu 1<br/>1:2, dẫn 1"]
    C --> D["t=15: bầu 0<br/>0:2 ≥ 2, dẫn 0"]
    D --> E["t=20: bầu 0<br/>0:3, dẫn 0"]
    E --> F["t=25: bầu 1<br/>1:3 ≥ 3, dẫn 1"]
    F --> G["t=30: bầu 0<br/>0:4, dẫn 0"]
```

Truy vấn `q(12)`: tìm nhị phân phiếu cuối có thời điểm `≤ 12`:

```mermaid
flowchart TD
    Q["q(12)"] --> BS["Tìm nhị phân trên times<br/>[0, 5, 10, 15, 20, 25, 30]"]
    BS --> I["Chỉ số cuối có times ≤ 12 là 2 (t=10)"]
    I --> R(["leaders[2] = 1"])
```

### Các bước giải

1. Hàm khởi tạo: duyệt các phiếu, tăng số phiếu của `persons[i]`; nếu số phiếu đó `≥` số phiếu của người đang dẫn đầu thì đổi người dẫn đầu; lưu vào `leaders[i]`.
2. `q(t)`: tìm nhị phân chỉ số lớn nhất `i` có `times[i] ≤ t`, trả về `leaders[i]`.

### Độ phức tạp

- **Thời gian:** O(n) để khởi tạo, O(log n) mỗi truy vấn.
- **Bộ nhớ:** O(n) cho mảng người dẫn đầu và bảng đếm.

### Sau bài này bạn nên biết

- Khi đáp án chỉ thay đổi tại các sự kiện rời rạc, hãy **ghi lại đáp án tại mỗi sự kiện** rồi dùng tìm kiếm nhị phân cho truy vấn.
- Cập nhật cực đại theo kiểu tăng dần: chỉ phần tử vừa thay đổi mới có thể trở thành cực đại mới.
- Dấu `≥` hay `>` quyết định luật hòa; đọc kỹ đề và chọn đúng.
- Viết tìm kiếm nhị phân "phần tử cuối `≤ t`" cẩn thận với `mid = (lo + hi + 1) / 2` để tránh lặp vô hạn, hoặc dùng `bisect_right − 1`.

### Bài nâng cao gợi ý

- [981. Time Based Key-Value Store](#p0981): cùng mẫu lưu theo thời gian và tìm nhị phân giá trị mới nhất `≤ t`.
- [704. Binary Search](#p0704): luyện các biến thể cận dưới/cận trên.
- [901. Online Stock Span](07-ngan-xep.md#p0901): một bài thiết kế khác trên luồng dữ liệu theo thời gian.

### Bài liên quan (cùng tag)

- [1146. Snapshot Array](15-thiet-ke-cau-truc-du-lieu.md#p1146) (Array, Binary Search, Design, Hash Table)
- [2080. Range Frequency Queries](15-thiet-ke-cau-truc-du-lieu.md#p2080) (Array, Binary Search, Design, Hash Table)
- [3508. Implement Router](#p3508) (Array, Binary Search, Design, Hash Table)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table)

---

## <a id="p0981"></a>981. Time Based Key-Value Store

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Binary Search, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/time-based-key-value-store/) · [Lời giải 4 ngôn ngữ](../../medium/0981-time-based-key-value-store/) · **[▶ Xem hoạt hình](../../medium/0981-time-based-key-value-store/animation.html)**

### Bài toán hỏi gì

Thiết kế một kho khóa–giá trị lưu **mọi phiên bản** theo thời gian. `set(key, value, timestamp)` ghi một phiên bản; `get(key, timestamp)` trả về giá trị của phiên bản mới nhất được ghi **tại hoặc trước** thời điểm đó, hoặc chuỗi rỗng nếu không có.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
TimeMap()
set(key: string, value: string, timestamp: int)
get(key: string, timestamp: int) → string
```

Ví dụ, các lệnh được gọi lần lượt:

```text
TimeMap()
set("foo", "bar", 1)
get("foo", 1) → "bar"
get("foo", 3) → "bar"
set("foo", "bar2", 4)
get("foo", 4) → "bar2"
get("foo", 5) → "bar2"
```

### Giải thích ví dụ

`get("foo", 3)` không có phiên bản nào ghi đúng thời điểm 3 nên lấy phiên bản gần nhất trước đó, ghi ở thời điểm 1, là `"bar"`. Sau khi ghi `"bar2"` ở thời điểm 4, `get("foo", 4)` và `get("foo", 5)` đều trả về `"bar2"`.

### Giới hạn

- `1 ≤ key.length, value.length ≤ 100`
- `key` và `value` chỉ gồm chữ cái tiếng Anh viết thường và chữ số
- `1 ≤ timestamp ≤ 10⁷`
- Các thời điểm `timestamp` của `set` tăng nghiêm ngặt
- Có tối đa `2·10⁵` lệnh gọi `set` và `get`

### Cách nghĩ

- **Ngây thơ:** với mỗi khóa giữ danh sách phiên bản, `get` duyệt tuyến tính tìm phiên bản phù hợp: O(m) mỗi lần, với m tới 2·10⁵ lần gọi là quá chậm.
- **Câu hỏi đúng:** `get` thực chất hỏi "**timestamp lớn nhất ≤ t**" trong danh sách các timestamp của khóa. Đó là bài **tìm phần tử liền trước** trên dãy đã sắp xếp, tức tìm kiếm nhị phân.
- **Danh sách có sẵn thứ tự không?** Đề cam kết timestamp của các lần `set` tăng nghiêm ngặt. Vậy chỉ cần **nối vào cuối** là danh sách tự sắp xếp, không cần cây cân bằng hay sắp xếp lại. Đọc kỹ ràng buộc đã tiết kiệm cả một cấu trúc dữ liệu.
- **Thiết kế:** bảng băm từ khóa tới hai danh sách song song (timestamp và giá trị). `set` là O(1), `get` là O(log m).

### Kiến thức cần có trước

- Bảng băm.
- Tìm kiếm nhị phân dạng "cận trên" (vị trí đầu tiên lớn hơn `t`), như [35. Search Insert Position](#p0035).
- Thiết kế lớp có trạng thái, như [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146).

### Ý tưởng và sơ đồ

Cấu trúc dữ liệu sau vài lần `set`:

```mermaid
flowchart LR
    M["Bảng băm"] --> F["'foo'"]
    M --> L["'love'"]
    F --> F1["times: 1, 4<br/>vals: bar, bar2"]
    L --> L1["times: 10, 20<br/>vals: high, low"]
```

`get(key, t)`: tìm chỉ số `lo` nhỏ nhất có `times[lo] > t`; phiên bản cần tìm nằm ngay trước đó.

```mermaid
flowchart TD
    G["get(key, t)"] --> K{"key đã có?"}
    K -- "Không" --> E1(["trả ''"])
    K -- "Có" --> B["Tìm nhị phân: lo = vị trí đầu tiên<br/>có times[lo] > t"]
    B --> Q{"lo > 0?"}
    Q -- "Có" --> V(["trả vals[lo - 1]"])
    Q -- "Không" --> E2(["trả ''<br/>(mọi phiên bản đều mới hơn t)"])
```

Ví dụ với `'love'`: `get('love', 15)` cho `lo = 1` (vì 20 > 15), trả `vals[0] = 'high'`; `get('love', 5)` cho `lo = 0`, trả chuỗi rỗng.

### Các bước giải

1. Giữ bảng băm `key → (times, vals)`.
2. `set`: nối timestamp và giá trị vào cuối hai danh sách của khóa.
3. `get`: khóa chưa có thì trả rỗng; ngược lại tìm nhị phân vị trí đầu tiên có timestamp lớn hơn `t`, trả giá trị đứng trước nếu có.

### Độ phức tạp

- **Thời gian:** `set` O(1), `get` O(log m) với m là số phiên bản của khóa đó.
- **Bộ nhớ:** O(tổng số lần `set`).

### Sau bài này bạn nên biết

- "Giá trị tại thời điểm t" = "phiên bản cuối cùng có thời gian ≤ t" = tìm kiếm nhị phân cận trên rồi lùi một ô.
- **Đọc ràng buộc** để chọn cấu trúc: timestamp tăng dần biến danh sách nối đuôi thành danh sách đã sắp xếp. Nếu không có cam kết đó, cần cây có thứ tự (TreeMap, SortedList).
- Viết tìm kiếm nhị phân theo dạng nửa mở `[lo, hi)` với điều kiện `times[mid] <= t` giúp tránh lỗi lệch một.

### Bài nâng cao gợi ý

- [1146. Snapshot Array](15-thiet-ke-cau-truc-du-lieu.md#p1146): mảng có ảnh chụp theo phiên bản, cùng kỹ thuật "danh sách phiên bản + tìm nhị phân".
- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146): một bài thiết kế kinh điển kết hợp bảng băm với cấu trúc thứ hai.
- [35. Search Insert Position](#p0035): luyện tìm kiếm nhị phân vị trí chèn, nền tảng của `get`.

### Bài liên quan (cùng tag)

- [1348. Tweet Counts Per Frequency](15-thiet-ke-cau-truc-du-lieu.md#p1348) (Binary Search, Design, Hash Table, String)
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208) (Design, Hash Table, String)
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Binary Search, Design, Hash Table)
- [535. Encode and Decode TinyURL](15-thiet-ke-cau-truc-du-lieu.md#p0535) (Design, Hash Table, String)
- [676. Implement Magic Dictionary](16-cay-tien-to-trie.md#p0676) (Design, Hash Table, String)
- [677. Map Sum Pairs](16-cay-tien-to-trie.md#p0677) (Design, Hash Table, String)

---

## <a id="p1011"></a>1011. Capacity To Ship Packages Within D Days

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) · [Lời giải 4 ngôn ngữ](../../medium/1011-capacity-to-ship-packages-within-d-days/) · **[▶ Xem hoạt hình](../../medium/1011-capacity-to-ship-packages-within-d-days/animation.html)**

### Bài toán hỏi gì

Có một dãy kiện hàng với khối lượng cho trước, phải chở **theo đúng thứ tự**. Mỗi ngày tàu chở một đoạn liên tiếp các kiện, tổng khối lượng không vượt sức chở. Tìm sức chở nhỏ nhất để chở hết trong số ngày cho phép.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shipWithinDays(weights: int[], days: int) → int`

```text
weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days = 5
→ 15

weights = [3, 2, 2, 4, 1, 4], days = 3
→ 6

weights = [1, 2, 3, 1, 1], days = 4
→ 3
```

### Giải thích ví dụ

Với sức chở 15, chia năm ngày thành `[1, 2, 3, 4, 5]`, `[6, 7]`, `[8]`, `[9]`, `[10]`, tổng lần lượt là 15, 13, 8, 9, 10. Nếu sức chở chỉ là 14, ngày đầu dừng ở kiện 4, ngày hai chở `[5, 6]`, rồi 7, 8, 9, 10 mỗi kiện một ngày, thành 6 ngày và vượt giới hạn.

### Giới hạn

- `1 ≤ days ≤ weights.length ≤ 5·10⁴`
- `1 ≤ weights[i] ≤ 500`

### Cách nghĩ

- **Ngây thơ:** thử sức chở `c = 1, 2, 3, ...` và với mỗi `c` mô phỏng xem cần bao nhiêu ngày. Mô phỏng tốn O(n), nhưng số giá trị `c` có thể tới tổng khối lượng (hàng triệu), quá chậm.
- **Câu hỏi then chốt:** nếu sức chở `c` đủ dùng thì sức chở `c + 1` có đủ không? Chắc chắn có: tàu to hơn không bao giờ cần thêm ngày. Tính chất **đơn điệu** này biến bài toán "tìm giá trị nhỏ nhất thỏa điều kiện" thành **tìm kiếm nhị phân trên đáp án**.
- Còn với một sức chở cố định, cần bao nhiêu ngày? Dùng **tham lam**: chất kiện lên ngày hiện tại cho tới khi kiện kế tiếp làm quá tải thì sang ngày mới. Chất càng sớm càng tốt không bao giờ làm hại các kiện phía sau.
- Khoảng tìm kiếm: sức chở ít nhất phải bằng kiện nặng nhất (nếu không, kiện đó không lên tàu được), và nhiều nhất là tổng khối lượng (chở hết trong một ngày).

### Kiến thức cần có trước

- Tìm kiếm nhị phân và cách viết vòng `while lo < hi` tìm biên trái, như [35. Search Insert Position](#p0035) hay [34. Find First and Last Position of Element in Sorted Array](#p0034).
- Ý tưởng "đoán đáp án rồi kiểm tra" (binary search on the answer).
- Thuật toán tham lam đơn giản trên mảng.

### Ý tưởng và sơ đồ

Hàm kiểm tra `daysNeeded(c)` cho ra số ngày cần; điều kiện `daysNeeded(c) <= days` là một dãy dạng `Sai, Sai, ..., Sai, Đúng, Đúng, ...` theo `c`. Ta tìm chữ `Đúng` đầu tiên.

```mermaid
flowchart LR
    A["c = 10<br/>cần 7 ngày: Sai"] --> B["c = 14<br/>cần 6 ngày: Sai"]
    B --> C["c = 15<br/>cần 5 ngày: Đúng"]
    C --> D["c = 16<br/>cần 5 ngày: Đúng"]
    D --> E["c = 55<br/>cần 1 ngày: Đúng"]
```

(Với `weights = [1..10]`, `days = 5`, đáp án là 15.)

Vòng tìm kiếm nhị phân:

```mermaid
flowchart TD
    S["lo = max(weights), hi = sum(weights)"] --> Q{"lo < hi?"}
    Q -- "Không" --> R(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi) / 2<br/>đếm ngày bằng tham lam"]
    M --> K{"Số ngày <= days?"}
    K -- "Có: mid đủ" --> H["hi = mid"] --> Q
    K -- "Không: mid thiếu" --> L["lo = mid + 1"] --> Q
```

### Các bước giải

1. Đặt `lo = max(weights)`, `hi = sum(weights)`.
2. Trong khi `lo < hi`: lấy `mid` ở giữa.
3. Đếm số ngày với sức chở `mid`: duyệt kiện, nếu `load + w > mid` thì tăng ngày và đặt `load = 0`, rồi cộng `w` vào `load`.
4. Nếu số ngày `<= days` thì `hi = mid`, ngược lại `lo = mid + 1`.
5. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log S), với S là tổng khối lượng: log S lần tìm nhị phân, mỗi lần mô phỏng O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Dấu hiệu nhận ra **tìm nhị phân trên đáp án**: đề hỏi "giá trị nhỏ nhất (lớn nhất) sao cho ..." và việc **kiểm tra** một giá trị cho trước thì dễ hơn nhiều so với tìm trực tiếp.
- Luôn chứng minh tính đơn điệu trước khi tìm nhị phân.
- Chọn biên dưới cẩn thận: nếu đặt `lo = 1`, hàm tham lam phải xử lý kiện nặng hơn sức chở; đặt `lo = max(weights)` loại bỏ lỗi đó.
- Trong ngôn ngữ có tràn số, tính `mid = lo + (hi - lo) / 2`.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): cùng khuôn "tìm tốc độ nhỏ nhất", hàm kiểm tra là tổng các phép chia làm tròn lên.
- [410. Split Array Largest Sum](#p0410): gần như cùng bài nhưng phát biểu dưới dạng chia mảng thành k đoạn; có thêm lời giải DP để so sánh.
- [1482. Minimum Number of Days to Make m Bouquets](#p1482): tìm nhị phân trên số ngày, hàm kiểm tra đếm các đoạn hoa liên tiếp.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p1095"></a>1095. Find in Mountain Array

**Độ khó:** Khó · **Tag:** Array, Binary Search, Interactive, Ternary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/find-in-mountain-array/) · [Lời giải 4 ngôn ngữ](../../hard/1095-find-in-mountain-array/) · **[▶ Xem hoạt hình](../../hard/1095-find-in-mountain-array/animation.html)**

### Bài toán hỏi gì

Có một mảng "núi" ẩn: tăng ngặt lên một đỉnh rồi giảm ngặt. Ta chỉ đọc được mảng qua hai hàm `get(index)` và `length()`, và được gọi `get` tối đa 100 lần. Hãy trả về chỉ số **nhỏ nhất** chứa `target`, hoặc `-1` nếu không có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findInMountainArray(target: int, mountainArr: MountainArray) → int`

```text
target = 3, mountainArr = [1, 2, 3, 4, 5, 3, 1]
→ 2

target = 3, mountainArr = [0, 1, 2, 4, 2, 1]
→ -1

target = 5, mountainArr = [1, 5, 2]
→ 1
```

- Mảng không được đọc trực tiếp, chỉ qua `mountainArr.get(i)` và `mountainArr.length()`.

### Giải thích ví dụ

Trong mảng `[1, 2, 3, 4, 5, 3, 1]`, giá trị 3 nằm ở chỉ số 2 (sườn lên) và chỉ số 5 (sườn xuống). Đề yêu cầu chỉ số nhỏ nhất nên trả về 2.

### Giới hạn

- `3 ≤ mountainArr.length() ≤ 10⁴`
- `0 ≤ target ≤ 10⁹`
- `0 ≤ mountainArr.get(index) ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** duyệt từ trái sang phải. Mảng dài tới 10.000 phần tử, vượt xa ngân sách 100 lần gọi.
- **Ngân sách nói gì?** `log2(10.000) ≈ 14`, nên 100 lần gọi chỉ đủ cho **vài lần tìm kiếm nhị phân**. Đây là gợi ý mạnh về hướng giải.
- **Vấn đề:** mảng không sắp xếp, nên không tìm nhị phân trực tiếp được. Nhưng nó được ghép từ **hai đoạn đã sắp xếp**: đoạn tăng `[0, peak]` và đoạn giảm `[peak+1, n-1]`. Nếu biết `peak`, bài toán tách thành hai lần tìm nhị phân thông thường.
- **Tìm đỉnh cũng bằng nhị phân:** so `get(mid)` với `get(mid+1)`. Nếu nhỏ hơn, `mid` đang ở sườn lên, đỉnh ở bên phải; ngược lại đỉnh là `mid` hoặc ở bên trái. Đây chính là [852. Peak Index in a Mountain Array](#p0852).
- **Thứ tự tìm quan trọng:** `target` có thể xuất hiện một lần ở mỗi sườn. Sườn trái luôn có chỉ số nhỏ hơn, nên tìm sườn trái trước; thấy là trả về ngay.
- Tổng số lần gọi: khoảng `2·14 + 14 + 14 ≈ 56`, an toàn dưới 100.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên khoảng đóng và dạng "tìm vị trí đầu tiên thỏa điều kiện" ([35. Search Insert Position](#p0035), [374. Guess Number Higher or Lower](#p0374)).
- Tìm đỉnh bằng so sánh với phần tử kế bên: [162. Find Peak Element](#p0162), [852. Peak Index in a Mountain Array](#p0852).
- Bài tương tác: chỉ gọi API, không truy cập mảng trực tiếp.

### Ý tưởng và sơ đồ

Ba lần tìm kiếm nhị phân nối tiếp nhau:

```mermaid
flowchart TD
    A["n = length()"] --> P["Tìm đỉnh:<br/>get(mid) < get(mid+1) → lo = mid + 1<br/>ngược lại → hi = mid"]
    P --> L["Tìm nhị phân tăng trên [0, peak]"]
    L --> Q{"thấy target?"}
    Q -- "Có" --> R1(["trả chỉ số (luôn nhỏ nhất)"])
    Q -- "Không" --> D["Tìm nhị phân giảm trên [peak+1, n-1]<br/>(đảo chiều so sánh)"]
    D --> R2(["trả chỉ số hoặc -1"])
```

Ví dụ `arr = [1, 2, 3, 4, 5, 3, 1]`, `target = 3`:

```mermaid
flowchart LR
    S1["lo=0, hi=6, mid=3<br/>4 < 5 → lo = 4"] --> S2["lo=4, hi=6, mid=5<br/>3 < 1? không → hi = 5"]
    S2 --> S3["lo=4, hi=5, mid=4<br/>5 < 3? không → hi = 4"]
    S3 --> PK["peak = 4"]
    PK --> T["tìm 3 trên [0, 4] (tăng)<br/>mid=2: get(2) = 3"]
    T --> R(["trả 2, không cần xét sườn phải<br/>dù 3 cũng có ở chỉ số 5"])
```

Trong lần tìm trên sườn giảm, điều kiện "đi sang phải" đảo lại: phần tử lớn hơn `target` thì đáp án ở bên phải. Lời giải gộp hai chiều bằng một cờ `rising`: đi phải khi `(v < target) == rising`.

Mỗi ngôn ngữ nhận API như LeetCode: một đối tượng truyền vào làm tham số thứ hai, với `get`/`length` trong Python, JS, TS và `Get`/`Length` trong C#. Bộ kiểm thử đếm số lần gọi `get` và đánh trượt ngay ở lần thứ 101, nên lời giải quét tuyến tính không qua được.

### Các bước giải

1. `n = length()`; `lo = 0`, `hi = n - 1`; khi `lo < hi`: nếu `get(mid) < get(mid + 1)` thì `lo = mid + 1`, ngược lại `hi = mid`. Đỉnh là `lo`.
2. Tìm nhị phân `target` trên `[0, peak]` theo chiều tăng; thấy thì trả về.
3. Tìm nhị phân trên `[peak + 1, n - 1]` theo chiều giảm; trả chỉ số hoặc `-1`.

### Độ phức tạp

- **Thời gian:** O(log n) lần gọi `get` (khoảng 4 · log2 n, dưới 60 lần với n = 10.000).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc **ngân sách truy vấn** như một gợi ý độ phức tạp: 100 lần với n = 10^4 nghĩa là "vài lần log n".
- Mảng không sắp xếp nhưng **đơn điệu từng đoạn** vẫn tìm nhị phân được: tìm điểm gãy trước, rồi tìm trên từng đoạn.
- Muốn chỉ số nhỏ nhất thì tìm đoạn bên trái trước.
- Khi tìm đỉnh bằng `get(mid)` và `get(mid + 1)`, dùng `lo < hi` để `mid + 1` luôn hợp lệ.
- Có thể lưu đệm (cache) các giá trị đã đọc để tiết kiệm lần gọi, nhưng ở đây không cần.

### Bài nâng cao gợi ý

- [852. Peak Index in a Mountain Array](#p0852): bước 1 của bài này, đứng riêng.
- [162. Find Peak Element](#p0162): tìm một đỉnh bất kỳ trong mảng không phải núi, cùng ý so sánh với hàng xóm.
- [33. Search in Rotated Sorted Array](#p0033): mảng xoay vòng là hai đoạn sắp xếp ghép lại, tìm nhị phân phải xác định nửa nào có thứ tự.
- [1901. Find a Peak Element II](#p1901): tìm đỉnh trên ma trận hai chiều bằng tìm nhị phân theo cột.

### Bài liên quan (cùng tag)

- [852. Peak Index in a Mountain Array](#p0852) (Array, Binary Search, Ternary Search)
- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)

---

## <a id="p1170"></a>1170. Compare Strings by Frequency of the Smallest Character

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/) · [Lời giải 4 ngôn ngữ](../../medium/1170-compare-strings-by-frequency-of-the-smallest-character/) · **[▶ Xem hoạt hình](../../medium/1170-compare-strings-by-frequency-of-the-smallest-character/animation.html)**

### Bài toán hỏi gì

Định nghĩa `f(s)` là số lần chữ cái **nhỏ nhất** (theo thứ tự bảng chữ cái) xuất hiện trong chuỗi `s`. Với mỗi chuỗi truy vấn, đếm xem có bao nhiêu từ trong danh sách `words` có giá trị `f` **lớn hơn hẳn** giá trị `f` của truy vấn đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numSmallerByFrequency(queries: string[], words: string[]) → int[]`

```text
queries = ["cbd"], words = ["zaaaz"]
→ [1]

queries = ["bbb", "cc"], words = ["a", "aa", "aaa", "aaaa"]
→ [1, 2]

queries = ["a"], words = ["b"]
→ [0]
```

### Giải thích ví dụ

Trong `"cbd"`, chữ nhỏ nhất là `b`, xuất hiện 1 lần nên `f = 1`. Trong `"zaaaz"`, chữ nhỏ nhất là `a`, xuất hiện 3 lần nên `f = 3`. Vì `3 > 1`, có đúng một từ thoả mãn.

### Giới hạn

- `1 ≤ queries.length ≤ 2000`
- `1 ≤ words.length ≤ 2000`
- `1 ≤ queries[i].length, words[i].length ≤ 10`
- `queries[i][j]`, `words[i][j]` là chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, duyệt toàn bộ `words`, tính `f` rồi so sánh. Nếu có `q` truy vấn và `w` từ thì mất O(q · w) phép so sánh, chưa kể tính lại `f` nhiều lần.
- **Tách hai việc ra:** việc tính `f` chỉ cần làm **một lần** cho mỗi chuỗi. Sau đó bài toán không còn liên quan gì đến chuỗi nữa: ta có một danh sách số nguyên (các `f(word)`) và nhiều câu hỏi "có bao nhiêu số lớn hơn `x`?".
- Câu hỏi "đếm số phần tử lớn hơn `x`" có hai lời đáp kinh điển:
  1. **Sắp xếp + tìm kiếm nhị phân:** sắp xếp các giá trị, mỗi truy vấn tìm vị trí đầu tiên lớn hơn `x`. O(w log w + q log w).
  2. **Đếm theo giá trị + tổng hậu tố:** nếu miền giá trị nhỏ, đếm số từ cho mỗi giá trị rồi cộng dồn từ phải sang trái.
- **Quan sát mở khóa:** chuỗi dài tối đa 10 ký tự, nên `f` chỉ nằm trong `1..10`. Miền giá trị nhỏ như vậy thì cách 2 thắng tuyệt đối: mảng đếm cỡ hằng số, mỗi truy vấn là một lần tra mảng O(1).
- Tính `f` cũng không cần sắp xếp chuỗi: đi một lượt, giữ "chữ nhỏ nhất đang thấy" và số lần gặp nó; gặp chữ nhỏ hơn thì đặt lại bộ đếm về 1.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng (counting), như trong [1. Two Sum](01-mang-va-bang-bam.md#p0001) dùng bảng băm để ghi nhớ.
- Tổng tiền tố / hậu tố (prefix / suffix sum).
- Tìm kiếm nhị phân trên mảng đã sắp xếp, như [35. Search Insert Position](#p0035) (cách giải thay thế).

### Ý tưởng và sơ đồ

Ví dụ `words` có các giá trị `f` là `[1, 2, 3, 4]` (tức `a, aa, aaa, aaaa`). Ta đếm `cnt[v]` rồi tính `greater[v]` = số từ có `f > v` bằng cách cộng dồn từ phải sang trái:

```mermaid
flowchart RL
    C4["cnt[4] = 1"] --> G3["greater[3] = 1"]
    G3 --> G2["greater[2] = greater[3] + cnt[3] = 2"]
    G2 --> G1["greater[1] = greater[2] + cnt[2] = 3"]
    G1 --> G0["greater[0] = greater[1] + cnt[1] = 4"]
```

Khi đó truy vấn `"bbb"` có `f = 3` nên đáp án là `greater[3] = 1`; truy vấn `"cc"` có `f = 2` nên đáp án là `greater[2] = 2`.

Toàn bộ luồng xử lý:

```mermaid
flowchart TD
    W["Mỗi từ trong words"] --> FW["Tính f(word)<br/>một lượt duyệt"]
    FW --> CNT["cnt[f]++"]
    CNT --> SUF["Cộng dồn từ phải sang trái<br/>greater[v] = greater[v+1] + cnt[v+1]"]
    Q["Mỗi truy vấn"] --> FQ["Tính f(query)"]
    FQ --> ANS(["Đáp án = greater[f(query)]"])
    SUF --> ANS
```

### Các bước giải

1. Viết hàm `f(s)`: duyệt `s`, giữ chữ nhỏ nhất `best` và số lần `count`; gặp chữ nhỏ hơn thì `best = c, count = 1`, gặp chữ bằng thì `count++`.
2. Tạo mảng `cnt` cỡ 12 (dư một chút cho an toàn), với mỗi từ tăng `cnt[f(word)]`.
3. Tính `greater[v] = greater[v + 1] + cnt[v + 1]` cho `v` từ 10 về 0.
4. Với mỗi truy vấn, trả về `greater[f(query)]`.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các chuỗi), vì mảng đếm có kích thước hằng số và mỗi truy vấn tra O(1).
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- **Tách phần "tính đặc trưng" khỏi phần "trả lời truy vấn":** biến mỗi đối tượng phức tạp thành một con số, rồi giải bài toán trên các con số đó.
- **Miền giá trị nhỏ → đếm thay vì sắp xếp.** Luôn liếc qua giới hạn đề bài: nếu giá trị bị chặn bởi một hằng số nhỏ, mảng đếm + tổng dồn cho O(1) mỗi truy vấn.
- Cẩn thận **"lớn hơn hẳn"** so với "lớn hơn hoặc bằng": `greater[v]` bắt đầu cộng từ `cnt[v + 1]`, không phải `cnt[v]`. Nếu dùng tìm kiếm nhị phân thì cần `upper_bound` (vị trí đầu tiên **lớn hơn**), không phải `lower_bound`.

### Bài nâng cao gợi ý

- [1365. How Many Numbers Are Smaller Than the Current Number](01-mang-va-bang-bam.md#p1365): cùng mẫu đếm theo giá trị + tổng tiền tố trên miền giá trị nhỏ.
- [1385. Find the Distance Value Between Two Arrays](#p1385): đếm phần tử thỏa điều kiện so sánh, giải gọn bằng sắp xếp + tìm kiếm nhị phân.
- [2389. Longest Subsequence With Limited Sum](#p2389): sắp xếp, tổng tiền tố rồi tìm kiếm nhị phân cho từng truy vấn.
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): luyện thêm việc biến phần tử thành "tần suất" rồi xử lý trên đó.

### Bài liên quan (cùng tag)

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Hash Table, Sorting, String)
- [3143. Maximum Points Inside the Square](01-mang-va-bang-bam.md#p3143) (Array, Binary Search, Hash Table, Sorting, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting, String)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Sorting)

---

## <a id="p1283"></a>1283. Find the Smallest Divisor Given a Threshold

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/) · [Lời giải 4 ngôn ngữ](../../medium/1283-find-the-smallest-divisor-given-a-threshold/) · **[▶ Xem hoạt hình](../../medium/1283-find-the-smallest-divisor-given-a-threshold/animation.html)**

### Bài toán hỏi gì

Chọn một số chia nguyên dương; chia từng phần tử của mảng cho nó, làm tròn lên, rồi cộng các kết quả lại. Tìm số chia nhỏ nhất sao cho tổng này không vượt quá ngưỡng cho trước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestDivisor(nums: int[], threshold: int) → int`

```text
nums = [1, 2, 5, 9], threshold = 6
→ 5

nums = [44, 22, 33, 11, 1], threshold = 5
→ 44

nums = [7], threshold = 7
→ 1
```

### Giải thích ví dụ

Chia cho 5 và làm tròn lên, bốn phần tử thành 1, 1, 1, 2, có tổng 5, không vượt quá 6. Nếu chia cho 4 thì được 1, 1, 2, 3, có tổng 7, đã vượt ngưỡng, nên số chia nhỏ nhất là 5.

### Giới hạn

- `1 ≤ nums.length ≤ 5·10⁴`
- `1 ≤ nums[i] ≤ 10⁶`
- `nums.length ≤ threshold ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** thử số chia `d = 1, 2, 3, ...` cho tới khi tổng đủ nhỏ. Mỗi lần thử tốn O(n), và `d` có thể phải đi tới giá trị lớn nhất của mảng (cỡ 10⁶), nên tổng cộng có thể tới 10¹¹ phép tính. Quá chậm.
- **Câu hỏi mở khóa:** khi số chia tăng thì tổng thay đổi thế nào? Mỗi số hạng `ceil(x / d)` chỉ có thể giảm hoặc giữ nguyên, nên tổng cũng **không tăng**. Vậy câu hỏi "tổng có ≤ ngưỡng không?" có dạng: sai, sai, ..., sai, đúng, đúng, ..., đúng. Ta cần tìm điểm chuyển đầu tiên.
- Một hàm kiểm tra **đơn điệu** trên một miền số nguyên là tín hiệu kinh điển của **tìm kiếm nhị phân trên đáp án**: ta không tìm trong mảng, mà tìm trong khoảng các đáp án có thể.
- **Khoảng tìm kiếm:** chặn dưới là 1. Chặn trên là `max(nums)`: khi đó mọi số hạng bằng 1, tổng bằng `n`, và đề bảo đảm ngưỡng không nhỏ hơn `n`, nên chặn trên luôn là một đáp án hợp lệ.
- **Làm tròn lên bằng số nguyên:** `ceil(x / d) = (x + d - 1) // d`. Tránh dùng số thực để khỏi sai số.

### Kiến thức cần có trước

- Tìm kiếm nhị phân cơ bản: [35. Search Insert Position](#p0035), [69. Sqrt(x)](#p0069).
- Mẫu "tìm vị trí đầu tiên thỏa điều kiện" với `lo < hi`, `hi = mid` / `lo = mid + 1`.
- Phép chia làm tròn lên bằng số nguyên.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 5, 9]`, ngưỡng 6, bảng giá trị của hàm kiểm tra:

```mermaid
flowchart LR
    D1["d = 1<br/>tổng 17<br/>vượt"] --> D2["d = 2<br/>tổng 10<br/>vượt"] --> D3["d = 3<br/>tổng 7<br/>vượt"] --> D4["d = 4<br/>tổng 7<br/>vượt"] --> D5["d = 5<br/>tổng 5<br/>đạt"] --> D9["d = 9<br/>tổng 4<br/>đạt"]
```

Tìm kiếm nhị phân không duyệt hết bảng này mà chỉ thử vài điểm giữa:

```mermaid
flowchart TD
    S["lo = 1, hi = 9"] --> M1["mid = 5: tổng 5 ≤ 6<br/>hi = 5"]
    M1 --> M2["mid = 3: tổng 7 > 6<br/>lo = 4"]
    M2 --> M3["mid = 4: tổng 7 > 6<br/>lo = 5"]
    M3 --> R(["lo = hi = 5: trả về 5"])
```

Điểm mấu chốt: khi `mid` đạt, ta giữ `mid` trong khoảng (`hi = mid`) vì có thể chính nó là đáp án; khi `mid` không đạt, ta loại hẳn nó (`lo = mid + 1`). Vòng lặp dừng khi khoảng chỉ còn một giá trị.

### Các bước giải

1. Đặt `lo = 1`, `hi = max(nums)`.
2. Trong khi `lo < hi`: lấy `mid = (lo + hi) // 2`, tính `S = Σ (x + mid - 1) // mid`.
3. Nếu `S ≤ threshold` thì `hi = mid`, ngược lại `lo = mid + 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log M) với M là giá trị lớn nhất: khoảng log M lần thử, mỗi lần một lượt qua mảng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tìm kiếm nhị phân trên đáp án**: khi đề hỏi "giá trị nhỏ nhất/lớn nhất sao cho điều kiện X đúng" và X đơn điệu theo giá trị đó.
- Việc chính là chứng minh tính đơn điệu và chọn khoảng `[lo, hi]` chắc chắn chứa đáp án.
- Cẩn thận tràn số: với `d = 1` tổng có thể tới 5·10¹⁰, vượt số nguyên 32 bit, nên trong C# phải cộng bằng `long`.
- `(x + d - 1) // d` là cách làm tròn lên an toàn cho số nguyên dương.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): gần như cùng bài, tìm tốc độ ăn nhỏ nhất với cùng phép làm tròn lên.
- [1011. Capacity To Ship Packages Within D Days](#p1011): hàm kiểm tra là mô phỏng tham lam thay vì một tổng.
- [1482. Minimum Number of Days to Make m Bouquets](#p1482): tìm nhị phân trên số ngày, kiểm tra bằng đếm đoạn liên tiếp.
- [410. Split Array Largest Sum](#p0410): bài khó hơn cùng khuôn mẫu, cực tiểu hóa giá trị lớn nhất.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p1300"></a>1300. Sum of Mutated Array Closest to Target

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/) · [Lời giải 4 ngôn ngữ](../../medium/1300-sum-of-mutated-array-closest-to-target/) · **[▶ Xem hoạt hình](../../medium/1300-sum-of-mutated-array-closest-to-target/animation.html)**

### Bài toán hỏi gì

Chọn một số nguyên `v` làm "trần": mọi phần tử lớn hơn `v` bị hạ xuống bằng `v`. Tìm `v` sao cho tổng mảng sau khi hạ gần `target` nhất; nếu hòa thì lấy `v` nhỏ hơn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findBestValue(arr: int[], target: int) → int`

```text
arr = [4, 9, 3], target = 10
→ 3

arr = [2, 3, 5], target = 10
→ 5

arr = [60864, 25176, 27249, 21296, 20204], target = 56803
→ 11361
```

### Giải thích ví dụ

Với `v = 3`, mảng thành `[3, 3, 3]`, tổng 9, lệch 1 so với 10. Với `v = 4`, mảng thành `[4, 4, 3]`, tổng 11, cũng lệch 1. Hai bên hoà nhau nên lấy số nhỏ hơn là 3.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁴`
- `1 ≤ arr[i], target ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi `v` từ 0 đến `max(arr)`, mỗi lần tính lại tổng: O(n · max), có thể tới 10⁴ · 10⁵.
- **Quan sát 1, tính đơn điệu:** khi `v` tăng, tổng sau khi hạ `S(v)` không bao giờ giảm. Vậy có thể **tìm kiếm nhị phân** `v` nhỏ nhất với `S(v) ≥ target`, rồi so `v` với `v - 1`. Mỗi lần tính `S(v)` mất O(n), tổng O(n log max).
- **Quan sát 2, công thức trên từng đoạn:** sắp xếp mảng. Nếu trần nằm giữa `a[i-1]` và `a[i]`, thì `i` phần tử đầu giữ nguyên còn `n - i` phần tử sau đều bằng `v`:
  `S(v) = prefix(i) + (n - i) · v`, một hàm **tuyến tính** theo `v`.
  Vậy chỉ cần tìm **đúng đoạn** chứa trần, rồi giải phương trình `prefix(i) + (n - i) · v = target` và làm tròn.
- Tìm đoạn: đi từ trái sang phải, giữ `remaining = target - prefix(i)`. Đoạn đúng là đoạn đầu tiên mà `a[i] · (n - i) ≥ remaining`, tức là dù hạ mọi phần tử còn lại xuống `a[i]` thì tổng vẫn đạt `target`.

### Kiến thức cần có trước

- Sắp xếp và tổng tiền tố.
- Tìm kiếm nhị phân trên đáp án với hàm đơn điệu, như [875. Koko Eating Bananas](#p0875).
- Làm tròn chia nguyên: so sánh khoảng cách tới `floor` và `floor + 1`.

### Ý tưởng và sơ đồ

Với `arr = [4, 9, 3]`, `target = 10`, sắp xếp thành `[3, 4, 9]`:

```mermaid
flowchart LR
    S["remaining = 10"] --> I0["i = 0, a = 3, cnt = 3<br/>3 · 3 = 9 < 10: chưa đủ<br/>remaining = 7"]
    I0 --> I1["i = 1, a = 4, cnt = 2<br/>4 · 2 = 8 ≥ 7: đúng đoạn"]
    I1 --> V["v lý tưởng = 7 / 2 = 3.5<br/>v = 3 cho 6, v = 4 cho 8"]
    V --> R(["Hòa, lấy nhỏ hơn: 3"])
```

Kiểm tra: với `v = 3`, mảng thành `[3, 3, 3]`, tổng 9, lệch 1; với `v = 4`, mảng thành `[4, 4, 3]`, tổng 11, lệch 1. Hòa nên chọn 3.

Quy trình tổng quát:

```mermaid
flowchart TD
    A["Sắp xếp, remaining = target"] --> B["Xét i, cnt = n - i"]
    B --> C{"a[i] · cnt ≥ remaining?"}
    C -- "Không" --> D["remaining -= a[i]<br/>i = i + 1"]
    D --> E{"Hết mảng?"}
    E -- "Chưa" --> B
    E -- "Rồi" --> M(["Trả về max(arr)"])
    C -- "Có" --> F["v = remaining // cnt"]
    F --> G{"v + 1 gần hơn hẳn?"}
    G -- "Có" --> H(["Trả về v + 1"])
    G -- "Không" --> K(["Trả về v"])
```

Vì sao làm tròn vẫn nằm trong đoạn đúng? Lần kiểm tra trước (tại `i - 1`) thất bại, nên `remaining > a[i-1] · (n - i)`, tức `v ≥ a[i-1]`. Phía trên, nếu `v + 1 > a[i]` thì `v = a[i]` và tổng đã bằng đúng `target`, không cần làm tròn lên.

### Các bước giải

1. Sắp xếp một bản sao; đặt `remaining = target`.
2. Với `i` từ 0: `cnt = n - i`. Nếu `a[i] · cnt ≥ remaining`: tính `v = remaining // cnt`; nếu `(v + 1) · cnt - remaining < remaining - v · cnt` thì tăng `v`. Trả về `v`.
3. Ngược lại `remaining -= a[i]` và sang `i` tiếp theo.
4. Nếu duyệt hết, tổng nguyên bản vẫn nhỏ hơn `target`: trả về `max(arr)`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, lượt duyệt O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Hàm đơn điệu theo đáp án là tín hiệu cho **tìm kiếm nhị phân trên đáp án**; nhưng nếu hàm là **tuyến tính từng đoạn**, sắp xếp rồi giải trực tiếp trên đúng đoạn còn gọn hơn.
- Luật hòa "lấy nhỏ hơn" đòi hỏi so sánh **nghiêm ngặt** khi quyết định làm tròn lên.
- Trường hợp biên: tổng ban đầu đã nhỏ hơn `target` thì trả về `max(arr)`, không phải một số lớn hơn (mọi trần lớn hơn cho cùng tổng, và đề muốn số nhỏ nhất).
- Đáp án có thể là 0 khi `target` rất nhỏ so với số phần tử; đề không cấm.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): tìm kiếm nhị phân trên tốc độ, hàm kiểm tra đơn điệu.
- [1011. Capacity To Ship Packages Within D Days](#p1011): cùng khuôn "nhị phân trên đáp án" với hàm kiểm tra tham lam.
- [410. Split Array Largest Sum](#p0410): bài khó hơn cùng khuôn, có thêm lời giải quy hoạch động.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Sorting)
- [436. Find Right Interval](#p0436) (Array, Binary Search, Sorting)

---

## <a id="p1351"></a>1351. Count Negative Numbers in a Sorted Matrix

**Độ khó:** Dễ · **Tag:** Array, Binary Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/1351-count-negative-numbers-in-a-sorted-matrix/) · **[▶ Xem hoạt hình](../../easy/1351-count-negative-numbers-in-a-sorted-matrix/animation.html)**

### Bài toán hỏi gì

Cho một ma trận mà mỗi hàng và mỗi cột đều được sắp xếp **giảm dần** (không tăng). Đếm xem có bao nhiêu ô mang giá trị âm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countNegatives(grid: int[][]) → int`

```text
grid = [[4, 3, 2, -1],
        [3, 2, 1, -1],
        [1, 1, -1, -2],
        [-1, -1, -2, -3]]
→ 8

grid = [[3, 2], [1, 0]]
→ 0

grid = [[-1]]
→ 1
```

### Giải thích ví dụ

Hai hàng đầu mỗi hàng có một số âm (`-1`), hàng thứ ba có hai số (`-1, -2`), hàng cuối cả bốn số đều âm. Tổng là `1 + 1 + 2 + 4 = 8`.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 100`
- `-100 ≤ grid[i][j] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** duyệt hết `m · n` ô và đếm. Đúng, nhưng bỏ phí hoàn toàn thông tin "đã sắp xếp".
- **Dùng một nửa thông tin:** mỗi hàng giảm dần, nên các số âm của hàng đó là một **đoạn đuôi**. Tìm kiếm nhị phân vị trí số âm đầu tiên trong từng hàng: O(m log n). Tốt hơn, nhưng vẫn chưa dùng tới việc **cột** cũng giảm dần.
- **Câu hỏi mấu chốt:** khi đi từ một hàng lên hàng ngay trên nó, vị trí số âm đầu tiên thay đổi thế nào? Vì cột giảm dần từ trên xuống, ô phía trên luôn **lớn hơn hoặc bằng** ô phía dưới. Một ô ở trên mà âm thì ô ngay dưới nó chắc chắn âm. Nói ngược lại: đi **lên** thì ranh giới âm chỉ có thể **lùi sang phải** (hoặc đứng yên), không bao giờ sang trái.
- Ranh giới di chuyển một chiều như vậy là dấu hiệu của **đi cầu thang** (staircase): bắt đầu từ góc dưới bên trái, mỗi bước loại bỏ hẳn một hàng hoặc một cột. Tổng số bước không quá `m + n`.
- Tại sao chọn góc dưới trái? Ở góc đó, đi lên làm giá trị **tăng**, đi sang phải làm giá trị **giảm**: hai hướng có tác dụng ngược nhau, nên mỗi lần so sánh đều cho ta biết chắc chắn nên đi hướng nào. Góc trên phải cũng có tính chất đó; còn góc trên trái hay dưới phải thì không.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng, cột.
- Ý tưởng tìm kiếm trên ma trận sắp xếp, như [74. Search a 2D Matrix](#p0074).
- Hiểu vì sao một con trỏ chỉ đi một chiều cho độ phức tạp tuyến tính (giống hai con trỏ).

### Ý tưởng và sơ đồ

Đứng tại ô `(r, c)`:

- Nếu `grid[r][c] < 0` thì mọi ô bên phải trong cùng hàng cũng âm: cộng ngay `n - c` rồi **đi lên** (hàng này đã xong).
- Nếu không âm thì mọi ô phía trên trong cùng cột cũng không âm: **sang phải** (cột này không còn gì để đếm).

```mermaid
flowchart TD
    S["r = m - 1, c = 0, count = 0"] --> Q{"Còn trong ma trận?"}
    Q -- "Không" --> R(["Trả về count"])
    Q -- "Có" --> N{"grid[r][c] < 0?"}
    N -- "Có" --> U["count += n - c<br/>r = r - 1 (lên)"]
    N -- "Không" --> V["c = c + 1 (sang phải)"]
    U --> Q
    V --> Q
```

Vết đi trên ma trận 4 × 4 `[[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]`:

```mermaid
flowchart LR
    A["(3,0) = -1<br/>+4, lên"] --> B["(2,0) = 1<br/>sang phải"]
    B --> C["(2,1) = 1<br/>sang phải"]
    C --> D["(2,2) = -1<br/>+2, lên"]
    D --> E["(1,2) = 1<br/>sang phải"]
    E --> F["(1,3) = -1<br/>+1, lên"]
    F --> G["(0,3) = -1<br/>+1, lên"]
    G --> H(["Tổng = 8"])
```

Đường đi trông như một bậc thang đi từ góc dưới trái lên góc trên phải, bám sát ranh giới giữa vùng không âm và vùng âm.

### Các bước giải

1. Đặt `r = m - 1`, `c = 0`, `count = 0`.
2. Khi `r ≥ 0` và `c < n`:
   - nếu `grid[r][c] < 0`: `count += n - c`, giảm `r`;
   - ngược lại: tăng `c`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(m + n), mỗi bước làm `r` giảm hoặc `c` tăng, không bao giờ quay lại.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Ma trận sắp xếp theo **cả hàng lẫn cột** gợi ý ngay kỹ thuật **đi cầu thang từ một góc** mà hai hướng đi có tác dụng ngược nhau.
- Khi đếm, đừng đếm từng ô: một phép so sánh có thể khẳng định cả một đoạn (ở đây là `n - c` ô) cùng lúc.
- Tìm kiếm nhị phân từng hàng là phương án dự phòng tốt, O(m log n), khi chỉ hàng được sắp xếp.
- Cẩn thận chiều sắp xếp: bài này giảm dần, nên vùng âm nằm ở góc dưới phải chứ không phải góc trên trái.

### Bài nâng cao gợi ý

- [240. Search a 2D Matrix II](#p0240): cùng kiểu ma trận, đi cầu thang để tìm một giá trị.
- [378. Kth Smallest Element in a Sorted Matrix](#p0378): kết hợp đếm kiểu cầu thang với tìm kiếm nhị phân trên đáp án.
- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337): đếm phần đầu/đuôi của mỗi hàng bằng tìm kiếm nhị phân rồi sắp xếp.

### Bài liên quan (cùng tag)

- [74. Search a 2D Matrix](#p0074) (Array, Binary Search, Matrix)
- [240. Search a 2D Matrix II](#p0240) (Array, Binary Search, Matrix)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Matrix)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Matrix)
- [778. Swim in Rising Water](14-do-thi-bfs-dfs.md#p0778) (Array, Binary Search, Matrix)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Binary Search, Matrix)

---

## <a id="p1385"></a>1385. Find the Distance Value Between Two Arrays

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-distance-value-between-two-arrays/) · [Lời giải 4 ngôn ngữ](../../easy/1385-find-the-distance-value-between-two-arrays/) · **[▶ Xem hoạt hình](../../easy/1385-find-the-distance-value-between-two-arrays/animation.html)**

### Bài toán hỏi gì

Cho hai mảng số nguyên và một số `d`. Đếm xem có bao nhiêu phần tử của mảng thứ nhất mà **mọi** phần tử của mảng thứ hai đều cách nó **xa hơn** `d`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findTheDistanceValue(arr1: int[], arr2: int[], d: int) → int`

```text
arr1 = [4, 5, 8], arr2 = [10, 9, 1, 8], d = 2
→ 2

arr1 = [1, 4, 2, 3], arr2 = [-4, -3, 6, 10, 20, 30], d = 3
→ 2

arr1 = [2, 1, 100, 3], arr2 = [-5, -2, 10, -3, 7], d = 6
→ 1
```

### Giải thích ví dụ

Số 4 cách `10, 9, 1, 8` lần lượt 6, 5, 3, 4, đều lớn hơn 2. Số 5 cách chúng 5, 4, 4, 3, cũng đều lớn hơn 2. Số 8 thì trùng với số 8 trong `arr2` (khoảng cách 0) nên bị loại, còn lại 2 số.

### Giới hạn

- `1 ≤ arr1.length, arr2.length ≤ 500`
- `-1000 ≤ arr1[i], arr2[j] ≤ 1000`
- `0 ≤ d ≤ 100`

### Cách nghĩ

- **Ngây thơ:** với mỗi `x` trong `arr1`, so với từng phần tử của `arr2`. Tốn O(n·m). Với giới hạn nhỏ của bài thì vẫn qua, nhưng đây là dịp tốt để luyện một mẫu quan trọng.
- **Đổi góc nhìn:** "`x` cách mọi `y` xa hơn `d`" tương đương "**không có** `y` nào nằm trong đoạn `[x - d, x + d]`". Bài toán biến thành câu hỏi: *một đoạn số có chứa phần tử nào của `arr2` không?*
- Câu hỏi về **khoảng giá trị** gợi ý ngay: **sắp xếp** `arr2` rồi **tìm kiếm nhị phân**. Tìm phần tử đầu tiên `≥ x - d` (lower bound). Nếu nó không tồn tại hoặc lớn hơn `x + d`, đoạn đó trống, `x` được tính.
- Cách khác tương đương: chỉ cần so `x` với hai láng giềng gần nhất của nó trong `arr2` đã sắp (phần tử lớn nhất `≤ x` và nhỏ nhất `≥ x`). Phần tử gần `x` nhất luôn là một trong hai.

### Kiến thức cần có trước

- Sắp xếp.
- Tìm kiếm nhị phân dạng lower bound: [35. Search Insert Position](#p0035).

### Ý tưởng và sơ đồ

Ví dụ `arr1 = [4, 5, 8]`, `arr2` sắp xếp thành `[1, 8, 9, 10]`, `d = 2`:

```mermaid
flowchart TD
    X4["x = 4, đoạn [2, 6]<br/>lower bound của 2 là 8"] --> C4{"8 > 6 ?"}
    C4 -- "Có, đoạn trống" --> Y4["Tính x = 4"]
    X5["x = 5, đoạn [3, 7]<br/>lower bound của 3 là 8"] --> C5{"8 > 7 ?"}
    C5 -- "Có, đoạn trống" --> Y5["Tính x = 5"]
    X8["x = 8, đoạn [6, 10]<br/>lower bound của 6 là 8"] --> C8{"8 > 10 ?"}
    C8 -- "Không, 8 nằm trong đoạn" --> N8["Bỏ x = 8"]
```

Kết quả: 2.

Hình dung trên trục số: `arr2` là các điểm cố định, mỗi `x` mở một "cửa sổ" bán kính `d`; ta chỉ hỏi cửa sổ có chứa điểm nào không.

```mermaid
flowchart LR
    L["x - d"] --- X["x"] --- R["x + d"]
    B["lower_bound(x - d)"] --> Q{"tồn tại và ≤ x + d ?"}
    Q -- "Có" --> BAD(["x bị loại"])
    Q -- "Không" --> GOOD(["x được tính"])
```

### Các bước giải

1. Sắp xếp một bản sao của `arr2`.
2. Với mỗi `x` trong `arr1`, tìm chỉ số đầu tiên có giá trị `≥ x - d`.
3. Nếu chỉ số vượt cuối mảng, hoặc giá trị tại đó `> x + d`, tăng biến đếm.
4. Trả về biến đếm.

### Độ phức tạp

- **Thời gian:** O(m log m + n log m): sắp xếp `arr2` và một lần tìm kiếm nhị phân cho mỗi phần tử của `arr1`.
- **Bộ nhớ:** O(m) cho bản sao đã sắp (hoặc O(1) nếu được phép sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Câu hỏi "**có phần tử nào trong khoảng [L, R]?**" trên tập tĩnh: sắp xếp + lower bound của `L`, rồi so với `R`.
- "Phần tử gần nhất" trong mảng đã sắp nằm ở **vị trí chèn** hoặc ngay trước nó.
- Có thể sắp cả hai mảng và dùng hai con trỏ, cũng O((n + m) log) vì phải sắp xếp, nhưng tiết kiệm phần tìm kiếm.
- Chú ý điều kiện nghiêm ngặt: "xa hơn `d`" nghĩa là `|x - y| > d`, nên `y` đúng bằng `x ± d` vẫn làm `x` bị loại.

### Bài nâng cao gợi ý

- [475. Heaters](02-hai-con-tro.md#p0475): với mỗi ngôi nhà tìm lò sưởi gần nhất bằng tìm kiếm nhị phân, rồi lấy max.
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658): tìm vị trí chèn rồi mở rộng hai phía, hoặc tìm nhị phân trực tiếp trên cửa sổ.
- [2300. Successful Pairs of Spells and Potions](#p2300): sắp một mảng, với mỗi phần tử mảng kia đếm bằng một lần lower bound.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p1439"></a>1439. Find the Kth Smallest Sum of a Matrix With Sorted Rows

**Độ khó:** Khó · **Tag:** Array, Binary Search, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/) · [Lời giải 4 ngôn ngữ](../../hard/1439-find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/) · **[▶ Xem hoạt hình](../../hard/1439-find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/animation.html)**

### Bài toán hỏi gì

Cho một ma trận mà mỗi hàng đã sắp xếp tăng dần. Từ mỗi hàng chọn đúng một phần tử và cộng lại; trong tất cả các cách chọn, tìm tổng nhỏ thứ `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kthSmallest(mat: int[][], k: int) → int`

```text
mat = [[1, 3, 11], [2, 4, 6]], k = 5
→ 7

mat = [[1, 3, 11], [2, 4, 6]], k = 9
→ 17

mat = [[1, 10, 10], [1, 4, 5], [2, 3, 6]], k = 7
→ 9
```

### Giải thích ví dụ

Các tổng nhỏ nhất theo thứ tự là `1 + 2 = 3`, `1 + 4 = 5`, `3 + 2 = 5`, `1 + 6 = 7`, `3 + 4 = 7`. Tổng đứng thứ 5 là 7; hai cách chọn khác nhau có cùng tổng vẫn được đếm riêng.

### Giới hạn

- `m = mat.length`
- `n = mat[i].length`
- `1 ≤ m, n ≤ 40`
- `1 ≤ mat[i][j] ≤ 5000`
- `1 ≤ k ≤ min(200, n^m)`
- `mat[i]` là mảng không giảm

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi cách chọn: n^m tổng (tới 40^40), không thể.
- **Thu hẹp câu hỏi:** ta chỉ cần `k` tổng nhỏ nhất, với `k ≤ 200`. Có cách nào chỉ giữ một lượng nhỏ thông tin mà vẫn đủ?
- **Thêm từng hàng một.** Gọi `S` là danh sách tổng một phần sau khi đã chọn ở `i` hàng đầu. Khi thêm hàng tiếp theo, mỗi tổng mới là `s + x` với `s` trong `S` và `x` trong hàng mới.
- **Quan sát then chốt:** một tổng một phần không nằm trong top-`k` của `S` thì **không bao giờ** đóng góp vào top-`k` cuối cùng. Lý do: có ít nhất `k` tổng một phần nhỏ hơn hoặc bằng nó; mỗi tổng đó cộng **cùng** các lựa chọn ở các hàng sau sẽ cho `k` tổng đầy đủ không lớn hơn. Vậy sau mỗi hàng, chỉ cần giữ `k` tổng nhỏ nhất.
- Mỗi lần gộp: tối đa `k · n = 200 · 40 = 8000` ứng viên, sắp xếp rồi cắt lấy `k`. Làm 40 lần, rất nhanh.
- **Các cách khác:** gộp hai danh sách đã sắp xếp bằng heap (như [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373)) để tránh sinh đủ `k · n` ứng viên; hoặc **tìm kiếm nhị phân trên đáp án**, đếm số cách chọn có tổng ≤ `mid` bằng DFS có cắt tỉa. Cách "sinh, sắp xếp, cắt" là đơn giản nhất và đủ nhanh.

### Kiến thức cần có trước

- Sắp xếp và cắt mảng.
- Lập luận "chỉ giữ top-k" (cắt tỉa trạng thái không bao giờ dẫn tới đáp án).
- (Cho cách khác) Heap ưu tiên, tìm kiếm nhị phân trên đáp án.

### Ý tưởng và sơ đồ

Với `mat = [[1, 3, 11], [2, 4, 6]]`, `k = 5`:

```mermaid
flowchart TD
    S["sums = [0]"] --> R1["Hàng 1: [1, 3, 11]<br/>sums = [1, 3, 11]"]
    R1 --> R2["Hàng 2: [2, 4, 6]<br/>ứng viên: 3, 5, 7, 5, 7, 9, 13, 15, 17<br/>sắp xếp: 3, 5, 5, 7, 7, 9, 13, 15, 17<br/>giữ 5 đầu: 3, 5, 5, 7, 7"]
    R2 --> A(["Tổng nhỏ thứ 5 = 7"])
```

Vì sao được phép cắt về `k` sau mỗi hàng:

```mermaid
flowchart LR
    T["Tổng một phần t<br/>đứng sau k tổng khác"] --> C["k tổng nhỏ hơn đó<br/>cùng nối thêm các lựa chọn sau"]
    C --> D["Tạo ra k tổng đầy đủ<br/>không lớn hơn tổng xây từ t"]
    D --> E(["t không thể vào top-k cuối<br/>nên bỏ t an toàn"])
```

### Các bước giải

1. Khởi tạo `sums = [0]`.
2. Với mỗi hàng: sinh mọi `s + x` (`s` trong `sums`, `x` trong hàng), sắp xếp, giữ `k` phần tử đầu.
3. Trả về `sums[k − 1]`.

### Độ phức tạp

- **Thời gian:** O(m · k·n · log(k·n)), khoảng 40 · 8000 · 13 phép tính ở giới hạn.
- **Bộ nhớ:** O(k · n) cho ứng viên của một hàng.

### Sau bài này bạn nên biết

- Khi chỉ cần top-`k` của một phép "tổ hợp nhiều tầng", hãy **cắt về `k` sau mỗi tầng**; chứng minh bằng lập luận "có `k` phương án tốt hơn đi cùng một đuôi".
- Hai danh sách đã sắp xếp, tìm `k` tổng cặp nhỏ nhất là bài con kinh điển; bài này lặp lại nó `m − 1` lần.
- Tìm kiếm nhị phân trên đáp án + đếm là lựa chọn khi `k` lớn nhưng giá trị nhỏ.

### Bài nâng cao gợi ý

- [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373): bài con hai hàng, dùng heap để không phải sinh mọi cặp.
- [378. Kth Smallest Element in a Sorted Matrix](#p0378): phần tử nhỏ thứ k trong ma trận sắp xếp, dùng heap hoặc tìm kiếm nhị phân trên giá trị.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): gộp k danh sách đã sắp xếp bằng heap, nền tảng của mọi bài "gộp có thứ tự".
- [719. Find K-th Smallest Pair Distance](02-hai-con-tro.md#p0719): tìm kiếm nhị phân trên đáp án kết hợp đếm bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Heap (Priority Queue), Matrix)
- [778. Swim in Rising Water](14-do-thi-bfs-dfs.md#p0778) (Array, Binary Search, Heap (Priority Queue), Matrix)
- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337) (Array, Binary Search, Heap (Priority Queue), Matrix)
- [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631) (Array, Binary Search, Heap (Priority Queue), Matrix)
- [2812. Find the Safest Path in a Grid](#p2812) (Array, Binary Search, Heap (Priority Queue), Matrix)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search, Matrix)

---

## <a id="p1482"></a>1482. Minimum Number of Days to Make m Bouquets

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/) · [Lời giải 4 ngôn ngữ](../../medium/1482-minimum-number-of-days-to-make-m-bouquets/) · **[▶ Xem hoạt hình](../../medium/1482-minimum-number-of-days-to-make-m-bouquets/animation.html)**

### Bài toán hỏi gì

Mỗi bông hoa trong một hàng nở vào một ngày cho trước. Một bó hoa cần `k` bông **liền kề** đã nở, mỗi bông chỉ dùng một lần. Tìm ngày sớm nhất có thể làm được `m` bó, hoặc -1 nếu không bao giờ làm được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDays(bloomDay: int[], m: int, k: int) → int`

```text
bloomDay = [1, 10, 3, 10, 2], m = 3, k = 1
→ 3

bloomDay = [1, 10, 3, 10, 2], m = 3, k = 2
→ -1

bloomDay = [7, 7, 7, 7, 12, 7, 7], m = 2, k = 3
→ 12
```

### Giải thích ví dụ

Mỗi bó chỉ cần 1 bông nên cần có 3 bông đã nở. Đến ngày 3, các bông nở ở ngày 1, 3 và 2 đã sẵn sàng, đủ 3 bó; ngày 2 mới có hai bông.

### Giới hạn

- `bloomDay.length = n`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ bloomDay[i] ≤ 10⁹`
- `1 ≤ m ≤ 10⁶`
- `1 ≤ k ≤ n`

### Cách nghĩ

- **Ngây thơ:** thử từng ngày từ nhỏ đến lớn, mỗi ngày quét cả hàng để đếm số bó. Số ngày có thể tới 10⁹, quá chậm. Chỉ thử các ngày nở khác nhau thì vẫn O(n²).
- **Câu hỏi đúng:** nếu ngày `d` làm được `m` bó thì ngày `d + 1` thì sao? Hoa đã nở không tàn lại, nên chắc chắn vẫn làm được. Tính chất **đơn điệu** này biến bài toán "tìm ngày nhỏ nhất thỏa mãn" thành **tìm kiếm nhị phân trên đáp án**.
- **Hàm kiểm tra cho một ngày cố định:** quét trái sang phải, đếm độ dài chuỗi hoa đã nở liên tiếp; đủ `k` thì cắt một bó và đếm lại từ 0, gặp hoa chưa nở thì đặt lại về 0. Cắt bó **ngay khi đủ** là tối ưu: chờ thêm không giúp gì vì bông thừa ở cuối chuỗi chỉ có thể nằm trong bó tiếp theo.
- **Loại trừ sớm:** nếu `m · k` lớn hơn số hoa thì không bao giờ đủ, trả về -1. Lưu ý `m · k` có thể tới 10¹², vượt quá `int` 32 bit.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên mảng đã sắp xếp: [35. Search Insert Position](#p0035).
- Tư duy "tìm kiếm nhị phân trên đáp án": tìm giá trị nhỏ nhất làm một điều kiện đơn điệu trở thành đúng.

### Ý tưởng và sơ đồ

Với `bloomDay = [7, 7, 7, 7, 12, 7, 7]`, `m = 2`, `k = 3`:

```mermaid
flowchart LR
    D7["Ngày 7<br/>nở: ■■■■□■■<br/>chuỗi 4 → 1 bó, chuỗi 2 → 0 bó<br/>tổng 1 < 2"] --> D12["Ngày 12<br/>nở: ■■■■■■■<br/>chuỗi 7 → 2 bó<br/>tổng 2 ≥ 2"]
    D12 --> R(["Đáp án 12"])
```

Vòng tìm kiếm nhị phân trên khoảng `[min, max]` của ngày nở:

```mermaid
flowchart TD
    S["lo = min ngày, hi = max ngày"] --> L{"lo < hi?"}
    L -- "Không" --> R(["Trả về lo"])
    L -- "Có" --> M["mid = (lo + hi) / 2<br/>đếm số bó vào ngày mid"]
    M --> Q{"số bó ≥ m?"}
    Q -- "Có" --> H["hi = mid<br/>(mid có thể là đáp án)"] --> L
    Q -- "Không" --> LO["lo = mid + 1"] --> L
```

### Các bước giải

1. Nếu `m · k > n` (tính bằng số 64 bit), trả về -1.
2. Đặt `lo = min(bloomDay)`, `hi = max(bloomDay)`.
3. Trong khi `lo < hi`: lấy `mid`, đếm số bó làm được vào ngày `mid` bằng cách quét tham lam.
4. Nếu đủ `m` bó thì `hi = mid`, ngược lại `lo = mid + 1`.
5. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log D), với D là khoảng giá trị ngày nở (tối đa khoảng 30 vòng tìm kiếm).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Dấu hiệu của **tìm kiếm nhị phân trên đáp án**: đề hỏi "giá trị nhỏ nhất/lớn nhất sao cho ..." và điều kiện có tính đơn điệu theo giá trị đó.
- Tách lời giải thành hai phần: hàm `feasible(x)` và khung tìm kiếm nhị phân. Khung luôn giống nhau, chỉ hàm kiểm tra thay đổi.
- Dùng mẫu `lo < hi`, `hi = mid` / `lo = mid + 1` để tìm vị trí **đầu tiên** đúng mà không lo vòng lặp vô hạn.
- Cẩn thận **tràn số** khi nhân `m · k`, và khi tính `mid` trong C# nên dùng `lo + (hi - lo) / 2`.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): tìm tốc độ ăn nhỏ nhất, cùng khung tìm kiếm nhị phân trên đáp án.
- [1011. Capacity To Ship Packages Within D Days](#p1011): hàm kiểm tra tham lam chia dãy thành các đoạn liên tiếp.
- [410. Split Array Largest Sum](#p0410): cùng ý tưởng nhưng khó hơn, tối thiểu hóa tổng lớn nhất của các đoạn.
- [1552. Magnetic Force Between Two Balls](#p1552): tìm kiếm nhị phân để **tối đa hóa** khoảng cách nhỏ nhất.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p1508"></a>1508. Range Sum of Sorted Subarray Sums

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/range-sum-of-sorted-subarray-sums/) · [Lời giải 4 ngôn ngữ](../../medium/1508-range-sum-of-sorted-subarray-sums/) · **[▶ Xem hoạt hình](../../medium/1508-range-sum-of-sorted-subarray-sums/animation.html)**

### Bài toán hỏi gì

Cho mảng `n` số nguyên dương. Lấy tổng của tất cả `n(n + 1)/2` mảng con liên tiếp, sắp xếp tăng dần, rồi tính tổng các phần tử ở vị trí (đánh số từ 1) `left` đến `right`, lấy dư cho `10^9 + 7`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rangeSum(nums: int[], n: int, left: int, right: int) → int`

```text
nums = [1, 2, 3, 4], n = 4, left = 4, right = 5
→ 7

nums = [1, 2, 3, 4], n = 4, left = 3, right = 4
→ 6

nums = [1, 2, 3, 4], n = 4, left = 1, right = 10
→ 50
```

### Giải thích ví dụ

Mười tổng mảng con xếp tăng dần là `1, 2, 3, 3, 4, 5, 6, 7, 9, 10`. Vị trí thứ 4 là 3 và vị trí thứ 5 là 4, cộng lại bằng 7.

### Giới hạn

- `n = nums.length`
- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ 100`
- `1 ≤ left ≤ right ≤ n * (n + 1) / 2`

### Cách nghĩ

- **Ngây thơ:** sinh hết các tổng mảng con, sắp xếp, cộng đoạn cần lấy. Có O(n²) tổng, sắp xếp mất O(n² log n). Với `n = 1000` là khoảng 500 nghìn tổng, vẫn chạy được, và đây là lời giải đủ để qua bài. Nhưng hãy hỏi: **ta có thật sự cần danh sách đã sắp xếp không?**
- **Đổi bài toán:** tổng đoạn `[left, right]` của dãy đã sắp bằng `F(right) − F(left − 1)`, trong đó `F(k)` là **tổng của k tổng nhỏ nhất**. Đây là mẹo "hiệu hai tiền tố", giống như tính tổng đoạn bằng tổng tiền tố.
- **Tìm giá trị thứ k mà không sắp xếp:** câu hỏi "có bao nhiêu tổng mảng con ≤ v?" là **đơn điệu theo v**, nên có thể **tìm kiếm nhị phân trên giá trị** để ra tổng nhỏ thứ k. Đây là mẫu quen thuộc "tìm phần tử thứ k bằng đếm".
- **Đếm nhanh nhờ số dương:** vì mọi số đều dương, khi mở rộng đầu phải `j`, đầu trái nhỏ nhất `i` để tổng `≤ v` chỉ tiến về phải. Hai con trỏ đếm trong O(n).
- **Cộng luôn tổng, không chỉ đếm:** các mảng con kết thúc tại `j`, bắt đầu từ `i..j`, có tổng là `P[j+1] − P[s]`. Cộng lại được `(j − i + 1)·P[j+1] − (PP[j+1] − PP[i])`, với `PP` là **tổng tiền tố của tổng tiền tố**. Thế là cùng một lượt ta có cả số lượng lẫn tổng.
- **Xử lý giá trị trùng:** gọi `v` là giá trị nhỏ nhất có `count(v) ≥ k`. Mọi tổng `< v` đều nằm trong k tổng nhỏ nhất, phần còn lại là các bản sao của `v`. Vậy `F(k) = total(v) − (count(v) − k)·v`.

### Kiến thức cần có trước

- Tổng tiền tố và tính tổng đoạn trong O(1).
- Cửa sổ trượt / hai con trỏ trên mảng số dương (xem [713. Subarray Product Less Than K](03-cua-so-truot.md#p0713)).
- Tìm kiếm nhị phân trên miền giá trị (xem [378. Kth Smallest Element in a Sorted Matrix](#p0378)).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 4]`, các tổng đã sắp là `1, 2, 3, 3, 4, 5, 6, 7, 9, 10`. Muốn `left = 1`, `right = 5` thì tính `F(5) − F(0)`:

```mermaid
flowchart TD
    K["Cần F(5): tổng 5 tổng nhỏ nhất"] --> B["Nhị phân trên v trong [1, 10]"]
    B --> C1["v = 5: có 6 tổng ≤ 5, đủ, thu hẹp sang trái"]
    C1 --> C2["v = 3: có 4 tổng ≤ 3, thiếu, sang phải"]
    C2 --> C3["v = 4: có 5 tổng ≤ 4, đủ"]
    C3 --> V["v nhỏ nhất = 4<br/>count = 5, total = 1+2+3+3+4 = 13"]
    V --> F["F(5) = 13 − (5 − 5)·4 = 13"]
```

Cửa sổ trượt khi đếm với `v = 4` (mỗi bước cho biết các mảng con kết thúc tại `j`):

```mermaid
flowchart LR
    J0["j = 0: i = 0<br/>{1}: 1 tổng"] --> J1["j = 1: i = 0<br/>{1,2}=3, {2}: 2 tổng"]
    J1 --> J2["j = 2: i tiến tới 2<br/>{3}: 1 tổng"]
    J2 --> J3["j = 3: i tiến tới 3<br/>{4}: 1 tổng"]
    J3 --> S(["count = 5"])
```

### Các bước giải

1. Tính `P` (tổng tiền tố) và `PP` (tổng tiền tố của `P`).
2. Viết `countAndSum(v)`: với mỗi `j`, đẩy `i` sang phải khi `P[j+1] − P[i] > v`; cộng `j − i + 1` vào số lượng và công thức trên vào tổng.
3. Viết `F(k)`: nhị phân `v` trong `[min(nums), sum(nums)]` tìm giá trị nhỏ nhất có `count(v) ≥ k`, rồi trừ phần bản sao thừa của `v`.
4. Trả về `(F(right) − F(left − 1)) mod (10^9 + 7)`.

### Độ phức tạp

- **Thời gian:** O(n log S), với `S` là tổng mảng: mỗi lần kiểm tra trong nhị phân mất O(n).
- **Bộ nhớ:** O(n) cho hai mảng tiền tố.

### Sau bài này bạn nên biết

- **"Tổng đoạn = hiệu hai tiền tố"** không chỉ áp dụng cho mảng, mà còn cho cả dãy đã sắp ngầm định: `F(right) − F(left − 1)`.
- **Tìm phần tử thứ k bằng nhị phân trên giá trị + đếm**, không cần sinh và sắp toàn bộ.
- Mảng **toàn số dương** là tín hiệu cho cửa sổ trượt hai con trỏ.
- **Tổng tiền tố bậc hai** giúp cộng nhiều tổng đoạn cùng lúc trong O(1).
- Cẩn thận khi giá trị thứ k bị trùng: phải trừ đúng số bản sao thừa. Và chú ý tràn số: tổng trung gian có thể tới cỡ `5 · 10^10`, cần số nguyên 64 bit.

### Bài nâng cao gợi ý

- [719. Find K-th Smallest Pair Distance](02-hai-con-tro.md#p0719): cùng mẫu nhị phân trên giá trị + đếm bằng hai con trỏ.
- [378. Kth Smallest Element in a Sorted Matrix](#p0378): tìm phần tử thứ k trong ma trận đã sắp, đếm theo từng hàng.
- [2040. Kth Smallest Product of Two Sorted Arrays](#p2040): phiên bản khó hơn, phải xử lý cả số âm khi đếm.

### Bài liên quan (cùng tag)

- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Prefix Sum, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p1539"></a>1539. Kth Missing Positive Number

**Độ khó:** Dễ · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-missing-positive-number/) · [Lời giải 4 ngôn ngữ](../../easy/1539-kth-missing-positive-number/) · **[▶ Xem hoạt hình](../../easy/1539-kth-missing-positive-number/animation.html)**

### Bài toán hỏi gì

Cho một mảng tăng ngặt gồm các số nguyên dương. Tìm số nguyên dương thứ `k` **không** xuất hiện trong mảng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findKthPositive(arr: int[], k: int) → int`

```text
arr = [2, 3, 4, 7, 11], k = 5
→ 9

arr = [1, 2, 3, 4], k = 2
→ 6

arr = [5], k = 1
→ 1
```

### Giải thích ví dụ

Các số nguyên dương không có trong mảng lần lượt là `1, 5, 6, 8, 9, 10, 12, ...`. Số thứ 5 là 9.

### Giới hạn

- `1 ≤ arr.length ≤ 1000`
- `1 ≤ arr[i] ≤ 1000`
- `1 ≤ k ≤ 1000`
- `arr[i] < arr[j]` với `1 ≤ i < j ≤ arr.length`

### Cách nghĩ

- **Ngây thơ:** đếm từ 1 lên, bỏ qua các số có trong mảng, dừng khi đếm đủ `k` số thiếu. Mất O(n + k), chấp nhận được nhưng chưa tận dụng việc mảng đã sắp xếp.
- **Quan sát then chốt:** nếu không thiếu số nào, chỉ số `i` sẽ chứa giá trị `i + 1`. Vậy `arr[i] - (i + 1)` chính là **số lượng số dương bị thiếu nhỏ hơn `arr[i]`**.
- Đại lượng này **không giảm** dọc theo mảng, nên có thể **tìm kiếm nhị phân** vị trí đầu tiên mà số lượng thiếu đạt `k`.
- **Công thức đáp án:** nếu vị trí đó là `lo`, thì đúng `lo` phần tử của mảng nhỏ hơn đáp án. Số thiếu thứ `k` bị "đẩy lên" bởi `lo` số có mặt, nên đáp án là `k + lo`. Công thức này vẫn đúng khi `lo = n` (đáp án nằm sau toàn bộ mảng).

### Kiến thức cần có trước

- Tìm kiếm nhị phân dạng "vị trí đầu tiên thỏa điều kiện" (lower bound), như [35. Search Insert Position](#p0035).
- So sánh giá trị với chỉ số để đếm phần tử thiếu, như [41. First Missing Positive](01-mang-va-bang-bam.md#p0041).

### Ý tưởng và sơ đồ

Ví dụ `arr = [2, 3, 4, 7, 11]`, `k = 5`:

```mermaid
flowchart LR
    A["i = 0, arr = 2<br/>thiếu 1"] --> B["i = 1, arr = 3<br/>thiếu 1"]
    B --> C["i = 2, arr = 4<br/>thiếu 1"]
    C --> D["i = 3, arr = 7<br/>thiếu 3"]
    D --> E["i = 4, arr = 11<br/>thiếu 6 ≥ 5"]
    E --> R(["lo = 4<br/>đáp án 4 + 5 = 9"])
```

Các số thiếu là 1, 5, 6, 8, 9, 10; số thứ năm là 9, khớp công thức.

Vòng tìm kiếm nhị phân:

```mermaid
flowchart TD
    S["lo = 0, hi = n"] --> Q{"lo < hi?"}
    Q -- "Không" --> R(["Trả về lo + k"])
    Q -- "Có" --> M["mid = (lo + hi) / 2"]
    M --> C{"arr[mid] - mid - 1 < k?"}
    C -- "Có" --> L["lo = mid + 1"]
    C -- "Không" --> H["hi = mid"]
    L --> Q
    H --> Q
```

### Các bước giải

1. `lo = 0`, `hi = n`.
2. Trong khi `lo < hi`: lấy `mid`; nếu `arr[mid] - mid - 1 < k` thì `lo = mid + 1`, ngược lại `hi = mid`.
3. Trả về `lo + k`.

### Độ phức tạp

- **Thời gian:** O(log n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"giá trị trừ chỉ số"** cho biết có bao nhiêu phần tử bị thiếu trong một dãy tăng ngặt.
- Tìm kiếm nhị phân không chỉ trên giá trị: bất kỳ đại lượng **đơn điệu** nào theo chỉ số đều dùng được.
- Chọn `hi = n` (không phải `n - 1`) để xử lý gọn trường hợp đáp án nằm sau toàn bộ mảng.

### Bài nâng cao gợi ý

- [268. Missing Number](01-mang-va-bang-bam.md#p0268): tìm một số thiếu duy nhất bằng tổng hoặc XOR.
- [41. First Missing Positive](01-mang-va-bang-bam.md#p0041): tìm số dương nhỏ nhất bị thiếu trong mảng chưa sắp xếp.
- [275. H-Index II](#p0275): tìm kiếm nhị phân trên một điều kiện so sánh giá trị với chỉ số.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p1552"></a>1552. Magnetic Force Between Two Balls

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/magnetic-force-between-two-balls/) · [Lời giải 4 ngôn ngữ](../../medium/1552-magnetic-force-between-two-balls/) · **[▶ Xem hoạt hình](../../medium/1552-magnetic-force-between-two-balls/animation.html)**

### Bài toán hỏi gì

Có các giỏ đặt tại những vị trí khác nhau trên một đường thẳng. Cần đặt `m` quả bóng vào `m` giỏ khác nhau sao cho khoảng cách **nhỏ nhất** giữa hai quả bóng bất kỳ là **lớn nhất** có thể. Trả về khoảng cách đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxDistance(position: int[], m: int) → int`

```text
position = [1, 2, 3, 4, 7], m = 3
→ 3

position = [5, 4, 3, 2, 1, 1000000000], m = 2
→ 999999999

position = [1, 2], m = 2
→ 1
```

### Giải thích ví dụ

Đặt ba quả bóng ở vị trí 1, 4 và 7, hai quả kề nhau đều cách nhau 3. Không thể đạt 4, vì ba quả cách nhau ít nhất 4 sẽ trải dài ít nhất 8, trong khi từ 1 đến 7 chỉ dài 6.

### Giới hạn

- `n = position.length`
- `2 ≤ n ≤ 10⁵`
- `1 ≤ position[i] ≤ 10⁹`
- Các số nguyên trong `position` đôi một khác nhau
- `2 ≤ m ≤ position.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn `m` giỏ trong `n` giỏ, tổ hợp C(n, m). Bùng nổ ngay khi `n` vài chục.
- **Dấu hiệu "max của min":** tối ưu trực tiếp thì khó, nhưng câu hỏi **có/không** lại dễ: "có đặt được `m` bóng mà mọi cặp cách nhau ít nhất `d` không?".
- Câu hỏi này **đơn điệu**: nếu làm được với `d` thì cũng làm được với mọi `d` nhỏ hơn. Một hàm đơn điệu đúng/sai trên miền số nguyên là đất dụng võ của **tìm kiếm nhị phân trên đáp án**: tìm `d` lớn nhất còn trả lời "có".
- **Kiểm tra một `d` thế nào?** Sắp xếp vị trí, đặt quả đầu ở giỏ trái nhất, mỗi quả tiếp theo đặt vào giỏ **sớm nhất** cách quả trước ít nhất `d`. Tham lam này đúng vì đặt sớm hơn không bao giờ làm mất lựa chọn của các quả sau (lập luận "đổi chỗ": mọi lời giải hợp lệ có thể dịch các quả sang trái về đúng vị trí tham lam).

### Kiến thức cần có trước

- Tìm kiếm nhị phân, đặc biệt dạng "tìm giá trị lớn nhất thoả điều kiện" ([35. Search Insert Position](#p0035), [69. Sqrt(x)](#p0069)).
- Sắp xếp mảng.
- Ý tưởng tìm kiếm nhị phân trên đáp án như [875. Koko Eating Bananas](#p0875).

### Ý tưởng và sơ đồ

Khung tổng thể:

```mermaid
flowchart TD
    A["Sắp xếp vị trí<br/>lo = 1, hi = (max - min) / (m - 1)"] --> Q{"lo < hi?"}
    Q -- "Có" --> M["mid = (lo + hi + 1) / 2"]
    M --> F{"Đặt tham lam được m bóng<br/>với khoảng cách mid?"}
    F -- "Được" --> U["lo = mid"]
    F -- "Không" --> D["hi = mid - 1"]
    U --> Q
    D --> Q
    Q -- "Không" --> R(["Trả về lo"])
```

Phép kiểm tra tham lam với vị trí `[1, 2, 3, 4, 7]`, `m = 3`:

```mermaid
flowchart LR
    subgraph D3["d = 3: được"]
        A1["Bóng 1 ở 1"] --> A2["2, 3 quá gần<br/>bóng 2 ở 4"] --> A3["bóng 3 ở 7"]
    end
    subgraph D4["d = 4: không"]
        B1["Bóng 1 ở 1"] --> B2["2, 3, 4 quá gần<br/>bóng 2 ở 7"] --> B3["hết giỏ, chỉ 2 bóng"]
    end
```

Vậy đáp án là 3. Chú ý dùng `mid = (lo + hi + 1) / 2` (làm tròn lên): khi thành công ta gán `lo = mid`, làm tròn xuống sẽ khiến vòng lặp kẹt mãi khi `hi = lo + 1`.

### Các bước giải

1. Sắp xếp `position`.
2. Đặt `lo = 1`, `hi = (pos[n-1] - pos[0]) / (m - 1)` (không thể vượt quá khi chia đều).
3. Trong khi `lo < hi`: lấy `mid` làm tròn lên; nếu tham lam đặt đủ `m` bóng với khoảng cách `mid` thì `lo = mid`, ngược lại `hi = mid - 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log n) để sắp xếp cộng O(n log R) cho tìm kiếm nhị phân, với `R` là khoảng cách giữa giỏ xa nhất và gần nhất.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- **"Cực đại của cực tiểu"** hoặc **"cực tiểu của cực đại"** gần như luôn gợi ý tìm kiếm nhị phân trên đáp án.
- Cần hai thành phần: tính đơn điệu của câu hỏi có/không, và một phép kiểm tra nhanh (thường là tham lam O(n)).
- Khi tìm giá trị **lớn nhất** thoả điều kiện với `lo = mid`, phải lấy `mid` làm tròn lên để tránh vòng lặp vô hạn.
- Cận trên chặt giúp giảm số vòng, nhưng cận đúng mới là điều quan trọng.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): tìm kiếm nhị phân trên tốc độ, kiểm tra bằng một phép đếm.
- [1011. Capacity To Ship Packages Within D Days](#p1011): "cực tiểu của cực đại", kiểm tra tham lam theo ngày.
- [410. Split Array Largest Sum](#p0410): cùng khuôn, dạng khó hơn.
- [2517. Maximum Tastiness of Candy Basket](#p2517): gần như cùng bài, đổi bối cảnh sang giá kẹo.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Sorting)
- [436. Find Right Interval](#p0436) (Array, Binary Search, Sorting)

---

## <a id="p1648"></a>1648. Sell Diminishing-Valued Colored Balls

**Độ khó:** Trung bình · **Tag:** Array, Math, Binary Search, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/sell-diminishing-valued-colored-balls/) · [Lời giải 4 ngôn ngữ](../../medium/1648-sell-diminishing-valued-colored-balls/) · **[▶ Xem hoạt hình](../../medium/1648-sell-diminishing-valued-colored-balls/animation.html)**

### Bài toán hỏi gì

Mỗi màu có một số bóng trong kho, và một quả bóng bán được giá bằng số bóng cùng màu còn trong kho lúc bán. Cần bán đúng `orders` quả để tổng tiền lớn nhất, trả về theo modulo 1e9+7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxProfit(inventory: int[], orders: int) → int`

```text
inventory = [2, 5], orders = 4
→ 14

inventory = [3, 5], orders = 6
→ 19

inventory = [1], orders = 1
→ 1
```

### Giải thích ví dụ

Màu thứ hai có 5 quả, bán ba quả đầu được `5 + 4 + 3`. Lúc này mỗi màu còn 2 quả, bán thêm một quả bất kỳ được 2. Tổng tiền là `5 + 4 + 3 + 2 = 14`.

### Giới hạn

- `1 ≤ inventory.length ≤ 10⁵`
- `1 ≤ inventory[i] ≤ 10⁹`
- `1 ≤ orders ≤ min(sum(inventory[i]), 10⁹)`

### Cách nghĩ

- **Tham lam rõ ràng:** mỗi lần bán, chọn màu đang còn nhiều bóng nhất (giá cao nhất). Dùng heap, mỗi lần lấy ra một quả: đúng, nhưng `orders` có thể tới 1e9, quá chậm.
- **Nhìn hiệu ứng tổng thể:** bán theo tham lam giống như "gọt" các cột từ trên xuống. Sau khi bán xong, mọi cột cao hơn một mức `t` nào đó đều bị gọt xuống đúng `t`, còn vài quả ở mức `t` được bán thêm.
- **Câu hỏi then chốt:** mức `t` là bao nhiêu? Số quả bán được nếu gọt mọi cột xuống `t` là `sold(t) = Σ max(0, x - t)`. Hàm này **giảm dần** khi `t` tăng: đó là dấu hiệu của **tìm kiếm nhị phân trên đáp án**.
- Tìm `t` nhỏ nhất sao cho `sold(t) ≤ orders`. Phần bóng có giá trên `t` bán hết; mỗi cột là một **cấp số cộng** `t+1 + ... + x`, tính bằng công thức thay vì cộng từng quả.
- Số đơn còn lại `orders - sold(t)` bán với giá đúng `t`. Vì `t` là nhỏ nhất thỏa điều kiện, `sold(t - 1) > orders`, nghĩa là số cột có giá trị ít nhất `t` nhiều hơn số đơn còn lại: đủ bóng giá `t` để bán.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án với hàm đơn điệu.
- Tổng cấp số cộng: `a + ... + b = (a + b)(b - a + 1) / 2`.
- Số học modulo và tràn số 64 bit.
- Bài nền về heap/tham lam: [1642. Furthest Building You Can Reach](11-tham-lam.md#p1642).

### Ý tưởng và sơ đồ

Ví dụ `inventory = [2, 5]`, `orders = 4`. Tìm kiếm nhị phân cho `t = 2`, vì `sold(2) = 3 ≤ 4` còn `sold(1) = 5 > 4`:

```mermaid
flowchart TD
    A["Kho: [2, 5], orders = 4"] --> B["Gọt xuống t = 2:<br/>màu 2 bán 5, 4, 3 (3 quả)"]
    B --> C["Tiền: 5 + 4 + 3 = 12<br/>đã bán 3 quả"]
    C --> D["Còn 4 - 3 = 1 đơn<br/>bán với giá t = 2"]
    D --> R(["Tổng: 12 + 2 = 14"])
```

Tìm kiếm nhị phân trên `t`:

```mermaid
flowchart LR
    L["lo = 0, hi = max(inventory)"] --> M["mid = (lo + hi) / 2"]
    M --> Q{"sold(mid) ≤ orders?"}
    Q -- "Có: thử mức thấp hơn" --> H["hi = mid"]
    Q -- "Không: bán quá ít" --> LO["lo = mid + 1"]
    H --> C{"lo < hi?"}
    LO --> C
    C -- "Có" --> M
    C -- "Không" --> T(["t = lo"])
```

### Các bước giải

1. Tìm kiếm nhị phân `t` trong `[0, max]` để có `t` nhỏ nhất với `Σ max(0, x - t) ≤ orders`.
2. Với mỗi `x > t`: cộng `(x + t + 1)(x - t) / 2` vào tiền và cộng `x - t` vào số đã bán.
3. Cộng thêm `(orders - đã bán) · t`.
4. Trả về tổng modulo 1e9+7.

### Độ phức tạp

- **Thời gian:** O(n log M), với `M` là số bóng lớn nhất của một màu.
- **Bộ nhớ:** O(1) ngoài đầu vào.

### Sau bài này bạn nên biết

- Khi mô phỏng tham lam từng bước quá chậm, hãy hỏi: **trạng thái cuối cùng trông như thế nào?** Thường nó được mô tả bằng một tham số duy nhất có thể tìm nhị phân.
- Thay cộng dồn từng phần tử bằng **công thức cấp số cộng**.
- Tràn số: tích `(x + t + 1)(x - t)` có thể tới khoảng 1e18. C# dùng `long`; JavaScript phải dùng `BigInt` vì `Number` chỉ chính xác tới khoảng 9e15. Chỉ lấy modulo ở cuối mỗi phép cộng, **không** lấy modulo trước khi chia 2.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): tìm kiếm nhị phân trên đáp án với hàm đơn điệu, dạng nhập môn.
- [1482. Minimum Number of Days to Make m Bouquets](#p1482): cùng khuôn "đáp án đơn điệu, kiểm tra bằng một lần duyệt".
- [2233. Maximum Product After K Increments](17-sap-xep-heap-chia-de-tri.md#p2233): tham lam trên phần tử nhỏ nhất, có thể tăng tốc bằng ý tưởng "san phẳng mức".

### Bài liên quan (cùng tag)

- [1686. Stone Game VI](11-tham-lam.md#p1686) (Array, Greedy, Heap (Priority Queue), Math, Sorting)
- [2333. Minimum Sum of Squared Difference](11-tham-lam.md#p2333) (Array, Binary Search, Greedy, Heap (Priority Queue), Sorting)
- [2790. Maximum Number of Groups With Increasing Length](#p2790) (Array, Binary Search, Greedy, Math, Sorting)
- [2967. Minimum Cost to Make Array Equalindromic](#p2967) (Array, Binary Search, Greedy, Math, Sorting)
- [3296. Minimum Number of Seconds to Make Mountain Height Zero](#p3296) (Array, Binary Search, Greedy, Heap (Priority Queue), Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Math, Sorting)

---

## <a id="p1713"></a>1713. Minimum Operations to Make a Subsequence

**Độ khó:** Khó · **Tag:** Array, Hash Table, Binary Search, Greedy, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/) · [Lời giải 4 ngôn ngữ](../../hard/1713-minimum-operations-to-make-a-subsequence/) · **[▶ Xem hoạt hình](../../hard/1713-minimum-operations-to-make-a-subsequence/animation.html)**

### Bài toán hỏi gì

Cho mảng `target` gồm các số **đôi một khác nhau** và mảng `arr`. Ta được chèn số bất kỳ vào bất kỳ vị trí nào của `arr`. Hỏi cần ít nhất bao nhiêu lần chèn để `target` trở thành một dãy con (không cần liền nhau) của `arr`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(target: int[], arr: int[]) → int`

```text
target = [5, 1, 3], arr = [9, 4, 2, 3, 4]
→ 2

target = [6, 4, 8, 1, 3, 2], arr = [4, 7, 6, 2, 3, 8, 6, 1]
→ 3

target = [1, 2, 3], arr = [1, 2, 3]
→ 0
```

### Giải thích ví dụ

Trong ba số của `target`, `arr` chỉ có sẵn số 3. Chèn thêm 5 và 1 vào trước số 3, chẳng hạn thành `[5, 1, 9, 4, 2, 3, 4]`, thì `5, 1, 3` là dãy con. Vậy cần 2 lần chèn.

### Giới hạn

- `1 ≤ target.length, arr.length ≤ 10⁵`
- `1 ≤ target[i], arr[i] ≤ 10⁹`
- `target` không có phần tử trùng nhau

### Cách nghĩ

- **Đổi góc nhìn:** phần nào của `target` đã có sẵn trong `arr` theo đúng thứ tự thì giữ lại, phần còn lại phải chèn. Vậy đáp án là `len(target) - LCS(target, arr)`, với LCS là dãy con chung dài nhất.
- **Ngây thơ:** quy hoạch động LCS cổ điển mất O(n·m). Với cả hai mảng dài tới 10^5, đó là 10^10 phép tính, không thể chạy.
- **Câu hỏi then chốt:** *điều kiện "các số trong `target` khác nhau" cho ta thêm gì?* Mỗi giá trị của `arr` (nếu có trong `target`) ứng với **đúng một** chỉ số trong `target`. Thay mỗi phần tử của `arr` bằng chỉ số đó (bỏ các phần tử không có trong `target`).
- Một dãy con chung khi đó chính là một dãy chỉ số **tăng ngặt** trong mảng mới. LCS biến thành **LIS** (dãy con tăng dài nhất), và LIS có thuật toán O(m log n) bằng tìm kiếm nhị phân.
- Đây là mẫu đẹp: khi một trong hai dãy là một **hoán vị** (không lặp), LCS rút gọn về LIS.

### Kiến thức cần có trước

- Dãy con chung dài nhất (LCS) và vì sao nó tốn O(n·m).
- Dãy con tăng dài nhất (LIS) bằng mảng `tails` và tìm kiếm nhị phân (patience sorting).
- Bảng băm để ánh xạ giá trị sang chỉ số, xem [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Tìm kiếm nhị phân cận dưới (lower bound), xem [35. Search Insert Position](#p0035).

### Ý tưởng và sơ đồ

Quy trình chuyển bài toán:

```mermaid
flowchart LR
    A["Số lần chèn ít nhất"] --> B["len(target) - LCS"]
    B --> C{"target có giá trị lặp?"}
    C -- "Không" --> D["Đổi arr thành chỉ số trong target"]
    D --> E["LCS = LIS tăng ngặt<br/>O(m log n)"]
    C -- "Có" --> F["LCS tổng quát O(n·m)"]
```

Ví dụ `target = [6, 4, 8, 1, 3, 2]`, `arr = [4, 7, 6, 2, 3, 8, 6, 1]`. Ánh xạ: 6→0, 4→1, 8→2, 1→3, 3→4, 2→5. Bỏ số 7, ta được dãy chỉ số `[1, 0, 5, 4, 2, 0, 3]`. Theo dõi mảng `tails`:

```mermaid
flowchart TD
    S["tails = []"] --> A1["1: thêm → [1]"]
    A1 --> A2["0: thay tails[0] → [0]"]
    A2 --> A3["5: thêm → [0, 5]"]
    A3 --> A4["4: thay tails[1] → [0, 4]"]
    A4 --> A5["2: thay tails[1] → [0, 2]"]
    A5 --> A6["0: thay tails[0] → [0, 2]"]
    A6 --> A7["3: thêm → [0, 2, 3]"]
    A7 --> R(["LIS = 3, đáp án 6 - 3 = 3"])
```

`tails[L]` là chỉ số cuối **nhỏ nhất** có thể của một dãy tăng dài `L + 1`. Giữ đuôi càng nhỏ càng dễ nối thêm về sau, nên ta luôn thay phần tử đầu tiên `>= i` bằng `i`. Dùng cận dưới (`>=`) để dãy **tăng ngặt**: hai lần xuất hiện của cùng một giá trị không được tính hai lần.

### Các bước giải

1. Lập bảng băm `pos`: giá trị của `target` → chỉ số.
2. Duyệt `arr`, bỏ giá trị không có trong `pos`, còn lại lấy `i = pos[v]`.
3. Tìm nhị phân vị trí đầu tiên trong `tails` có giá trị `>= i`; thay ở đó, hoặc nối vào cuối nếu không có.
4. Trả về `len(target) - len(tails)`.

### Độ phức tạp

- **Thời gian:** O(n + m log n): lập bảng O(n), mỗi phần tử của `arr` một lần tìm nhị phân trên `tails` (dài tối đa n).
- **Bộ nhớ:** O(n) cho bảng băm và `tails`.

### Sau bài này bạn nên biết

- "Ít thao tác nhất để A thành dãy con của B" thường quy về **LCS**.
- **LCS với một dãy không lặp = LIS** sau khi đổi giá trị thành vị trí. Đây là cách duy nhất để vượt rào O(n·m) ở bài này.
- Phân biệt tăng ngặt (cận dưới, `bisect_left`) và không giảm (cận trên, `bisect_right`); chọn sai sẽ đếm trùng các giá trị lặp trong `arr`.
- Mảng `tails` **không** phải là một LIS thực sự, chỉ độ dài của nó là đúng.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): bài LIS gốc, luyện kỹ mảng `tails`.
- [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143): LCS tổng quát bằng quy hoạch động, để thấy vì sao bài này cần mẹo.
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): lại quy về LIS sau một bước sắp xếp khéo léo.
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671): dùng LIS từ hai phía để đếm số phần tử cần bỏ.

### Bài liên quan (cùng tag)

- [1488. Avoid Flood in The City](11-tham-lam.md#p1488) (Array, Binary Search, Greedy, Hash Table)
- [2554. Maximum Number of Integers to Choose From a Range I](11-tham-lam.md#p2554) (Array, Binary Search, Greedy, Hash Table)
- [2856. Minimum Array Length After Pair Removals](02-hai-con-tro.md#p2856) (Array, Binary Search, Greedy, Hash Table)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table)
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300) (Array, Binary Search, Longest Increasing Subsequence)
- [334. Increasing Triplet Subsequence](11-tham-lam.md#p0334) (Array, Greedy, Longest Increasing Subsequence)

---

## <a id="p1760"></a>1760. Minimum Limit of Balls in a Bag

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/) · [Lời giải 4 ngôn ngữ](../../medium/1760-minimum-limit-of-balls-in-a-bag/) · **[▶ Xem hoạt hình](../../medium/1760-minimum-limit-of-balls-in-a-bag/animation.html)**

### Bài toán hỏi gì

Có các túi bóng. Mỗi thao tác chia một túi thành hai túi khác rỗng. Được làm tối đa `maxOperations` thao tác; hãy làm cho **túi lớn nhất** nhỏ nhất có thể và trả về kích thước đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumSize(nums: int[], maxOperations: int) → int`

```text
nums = [9], maxOperations = 2
→ 3

nums = [2, 4, 8, 2], maxOperations = 4
→ 2

nums = [7, 17], maxOperations = 2
→ 7
```

### Giải thích ví dụ

Chia túi 9 thành 6 và 3, rồi chia túi 6 thành 3 và 3. Sau 2 thao tác có ba túi, mỗi túi 3 quả. Vì 9 quả nằm trong nhiều nhất ba túi nên túi lớn nhất không thể dưới 3.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ maxOperations, nums[i] ≤ 10⁹`

### Cách nghĩ

- **Tham lam trực tiếp:** mỗi lần chia đôi túi lớn nhất? Sai: túi 9 với 2 thao tác, chia đôi được `4, 5` rồi `5` thành `2, 3`, túi lớn nhất là 4; nhưng chia thành `3, 3, 3` thì được 3. Cách chia tối ưu phụ thuộc vào đích, mà đích lại là thứ ta đang tìm.
- **Câu hỏi mở khóa:** đảo câu hỏi. Thay vì "đáp án nhỏ nhất là bao nhiêu?", hãy hỏi "**nếu túi lớn nhất được phép là `c`, cần bao nhiêu thao tác?**".
- Câu hỏi này dễ: mỗi túi độc lập, túi `x` phải thành ít nhất `ceil(x / c)` túi, tức là cần `ceil(x / c) - 1 = (x - 1) // c` lần chia.
- **Đơn điệu:** `c` càng lớn thì số thao tác cần càng ít. Vậy tập các `c` khả thi có dạng `[đáp án, +∞)`, và ta **tìm kiếm nhị phân trên đáp án** trong khoảng `[1, max(nums)]`.

### Kiến thức cần có trước

- Tìm kiếm nhị phân tìm giá trị nhỏ nhất thỏa điều kiện đơn điệu: [35. Search Insert Position](#p0035), [278. First Bad Version](#p0278).
- Công thức chia làm tròn lên: `ceil(x / c) = (x + c - 1) // c`.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["lo = 1, hi = max(nums)"] --> C{"lo < hi?"}
    C -- "Có" --> M["cap = (lo + hi) / 2<br/>ops = tổng (x - 1) // cap"]
    M --> Q{"ops <= maxOperations?"}
    Q -- "Khả thi" --> H["hi = cap"] --> C
    Q -- "Không khả thi" --> L["lo = cap + 1"] --> C
    C -- "Không" --> R(["Trả về lo"])
```

Ví dụ `nums = [2, 4, 8, 2]`, `maxOperations = 4`:

```mermaid
flowchart LR
    A["[1, 8], cap 4<br/>ops = 0+0+1+0 = 1<br/>khả thi"] --> B["[1, 4], cap 2<br/>ops = 0+1+3+0 = 4<br/>khả thi"]
    B --> C["[1, 2], cap 1<br/>ops = 1+3+7+1 = 12<br/>không khả thi"]
    C --> D(["[2, 2]: đáp án 2"])
```

### Các bước giải

1. Đặt `lo = 1`, `hi = max(nums)` (với `hi` thì không cần chia lần nào).
2. Trong khi `lo < hi`: lấy `cap` ở giữa, tính `ops = Σ (x - 1) // cap`.
3. Nếu `ops ≤ maxOperations` thì `hi = cap`, ngược lại `lo = cap + 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log M) với M là túi lớn nhất: khoảng 30 vòng tìm nhị phân, mỗi vòng duyệt mảng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Dấu hiệu của **tìm kiếm nhị phân trên đáp án**: đề hỏi "giá trị lớn nhất nhỏ nhất" (hay ngược lại), và kiểm tra một đáp án cho trước thì dễ, đơn điệu.
- `(x - 1) // c` là số lần cắt để mọi phần không vượt `c`; nhớ trừ 1 kẻo đếm thừa một lần cắt khi `x` chia hết cho `c`.
- Tổng số thao tác có thể lớn (10^5 túi, mỗi túi tới 10^9 bóng, `cap = 1`): dùng `long` trong C#.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): cùng khung tìm nhị phân trên tốc độ, kiểm tra bằng tổng các phép chia làm tròn lên.
- [1011. Capacity To Ship Packages Within D Days](#p1011): tìm sức chứa nhỏ nhất, kiểm tra bằng tham lam.
- [410. Split Array Largest Sum](#p0410): "tổng lớn nhất nhỏ nhất" khi chia mảng thành các đoạn liên tiếp.
- [2064. Minimized Maximum of Products Distributed to Any Store](#p2064): gần như cùng phép kiểm tra `ceil(x / c)`.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p1802"></a>1802. Maximum Value at a Given Index in a Bounded Array

**Độ khó:** Trung bình · **Tag:** Math, Binary Search, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/) · [Lời giải 4 ngôn ngữ](../../medium/1802-maximum-value-at-a-given-index-in-a-bounded-array/) · **[▶ Xem hoạt hình](../../medium/1802-maximum-value-at-a-given-index-in-a-bounded-array/animation.html)**

### Bài toán hỏi gì

Dựng một mảng `n` số nguyên dương sao cho hai phần tử kề nhau chênh nhau không quá 1 và tổng toàn mảng không vượt `maxSum`. Hỏi giá trị tại vị trí `index` lớn nhất có thể là bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxValue(n: int, index: int, maxSum: int) → int`

```text
n = 4, index = 2, maxSum = 6
→ 2

n = 6, index = 1, maxSum = 10
→ 3

n = 1, index = 0, maxSum = 24
→ 24
```

### Giải thích ví dụ

Mảng `[1, 2, 2, 1]` có tổng đúng 6 và giá trị tại chỉ số 2 là 2. Muốn chỗ đó bằng 3 thì hai ô kề phải từ 2 trở lên và ô đầu ít nhất là 1, tổng tối thiểu là `1 + 2 + 3 + 2 = 8`, vượt quá 6.

### Giới hạn

- `1 ≤ n ≤ maxSum ≤ 10⁹`
- `0 ≤ index < n`

### Cách nghĩ

- **Ngây thơ:** thử từng giá trị đỉnh `v = 1, 2, 3, ...` và với mỗi `v` dựng mảng rẻ nhất rồi cộng tổng. `maxSum` tới 10^9 nên vừa thử tuần tự vừa cộng từng phần tử là quá chậm.
- **Câu hỏi đúng thứ nhất:** nếu đã chốt đỉnh là `v`, mảng **rẻ nhất** trông thế nào? Từ đỉnh đi sang hai bên, mỗi bước giảm đúng 1 (giảm nhiều hơn thì vi phạm điều kiện kề nhau, giảm ít hơn thì tốn hơn), chạm 1 thì nằm yên ở 1 vì mọi phần tử phải dương. Đây là một "ngọn núi" hình tam giác bị cắt đáy.
- **Câu hỏi đúng thứ hai:** chi phí tối thiểu của ngọn núi tăng theo `v`. Vậy câu hỏi "đỉnh có thể bằng `v` không?" có tính **đơn điệu**: đúng với `v` thì đúng với mọi giá trị nhỏ hơn. Đó là tín hiệu của **tìm kiếm nhị phân trên đáp án**.
- **Câu hỏi đúng thứ ba:** tính tổng ngọn núi trong O(1) thay vì cộng từng ô. Mỗi sườn là một **cấp số cộng** `v-1, v-2, ...`, có thể cộng thêm một dải số 1 nếu sườn dài hơn `v - 1`. Hai công thức nhỏ là đủ.
- Ghép lại: O(log maxSum) lần kiểm tra, mỗi lần O(1).

### Kiến thức cần có trước

- Tìm kiếm nhị phân, đặc biệt dạng "tìm giá trị lớn nhất thỏa điều kiện" ([35. Search Insert Position](#p0035), [69. Sqrt(x)](#p0069)).
- Tổng cấp số cộng: tổng các số từ `a` đến `b` là `(a + b) * (b - a + 1) / 2`.
- Ý thức về tràn số: tổng có thể tới cỡ 10^18, cần số nguyên 64 bit.

### Ý tưởng và sơ đồ

Gọi `side(v, cnt)` là tổng của `cnt` ô nằm cạnh đỉnh `v` về một phía:

- Nếu `v - 1 >= cnt`: các ô là `v-1, v-2, ..., v-cnt`, tổng `(v-1 + v-cnt) * cnt / 2`.
- Ngược lại: các ô là `v-1, ..., 1` (tổng `(v-1) * v / 2`), rồi thêm `cnt - (v-1)` số 1.

Ví dụ `n = 6`, `index = 1`, `maxSum = 10`. Với đỉnh `v = 3`, mảng rẻ nhất là `[2, 3, 2, 1, 1, 1]`, tổng 10, vừa khít. Với `v = 4` là `[3, 4, 3, 2, 1, 1]`, tổng 14, vượt.

```mermaid
flowchart LR
    A["lo = 1, hi = 10"] --> B["mid = 6: tổng 25 > 10<br/>hi = 5"]
    B --> C["mid = 3: tổng 10 ≤ 10<br/>lo = 3"]
    C --> D["mid = 4: tổng 14 > 10<br/>hi = 3"]
    D --> R(["lo = hi = 3"])
```

Hình dạng của một sườn quyết định công thức nào được dùng:

```mermaid
flowchart TD
    S["Sườn có cnt ô cạnh đỉnh v"] --> Q{"v - 1 >= cnt?"}
    Q -- "Có: sườn chưa chạm 1" --> F1["Cấp số cộng v-1 ... v-cnt<br/>(v-1 + v-cnt) * cnt / 2"]
    Q -- "Không: sườn chạm 1" --> F2["(v-1) * v / 2<br/>+ (cnt - (v-1)) số 1"]
```

### Các bước giải

1. Viết hàm `side(v, cnt)` theo hai trường hợp ở trên.
2. Tìm nhị phân `v` trên đoạn `[1, maxSum]`, lấy `mid` làm tròn lên để vòng lặp luôn tiến.
3. Nếu `mid + side(mid, index) + side(mid, n - index - 1) <= maxSum` thì `lo = mid`, ngược lại `hi = mid - 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(log maxSum), mỗi bước tìm kiếm tính tổng bằng công thức O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **tìm kiếm nhị phân trên đáp án**: khi trực tiếp tìm giá trị tối ưu thì khó, nhưng kiểm tra "giá trị `v` có khả thi không" thì dễ và kết quả đơn điệu theo `v`.
- Hàm kiểm tra thường dùng **chiến lược tham lam**: dựng cấu hình rẻ nhất cho `v` cố định (ở đây là ngọn núi giảm 1 mỗi bước).
- Thay vòng lặp cộng dồn bằng **công thức đóng** để hàm kiểm tra chạy O(1).
- Bẫy: tràn số khi nhân `v * cnt` (dùng `long`), và vòng lặp vô hạn nếu lấy `mid` làm tròn xuống khi cập nhật `lo = mid`.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): tìm nhị phân trên tốc độ, hàm kiểm tra là một vòng cộng đơn giản.
- [1011. Capacity To Ship Packages Within D Days](#p1011): cùng khuôn "giá trị khả thi nhỏ nhất", hàm kiểm tra tham lam.
- [1954. Minimum Garden Perimeter to Collect Enough Apples](05-toan-va-bit.md#p1954): tìm nhị phân kết hợp công thức tổng đóng, rất giống bài này.
- [2141. Maximum Running Time of N Computers](#p2141): tìm nhị phân trên đáp án với hàm kiểm tra tinh tế hơn.

### Bài liên quan (cùng tag)

- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Binary Search, Greedy, Math)
- [1739. Building Boxes](05-toan-va-bit.md#p1739) (Binary Search, Greedy, Math)
- [2358. Maximum Number of Groups Entering a Competition](05-toan-va-bit.md#p2358) (Binary Search, Greedy, Math)
- [2601. Prime Subtraction Operation](#p2601) (Binary Search, Greedy, Math)
- [2790. Maximum Number of Groups With Increasing Length](#p2790) (Binary Search, Greedy, Math)
- [2967. Minimum Cost to Make Array Equalindromic](#p2967) (Binary Search, Greedy, Math)

---

## <a id="p1818"></a>1818. Minimum Absolute Sum Difference

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sorting, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-absolute-sum-difference/) · [Lời giải 4 ngôn ngữ](../../medium/1818-minimum-absolute-sum-difference/) · **[▶ Xem hoạt hình](../../medium/1818-minimum-absolute-sum-difference/animation.html)**

### Bài toán hỏi gì

Cho hai mảng cùng độ dài; "tổng chênh lệch" là tổng `|nums1[i] - nums2[i]|` trên mọi vị trí. Được phép thay **tối đa một** phần tử của `nums1` bằng một giá trị bất kỳ đang có trong `nums1`. Hãy tìm tổng chênh lệch nhỏ nhất, lấy dư cho 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minAbsoluteSumDiff(nums1: int[], nums2: int[]) → int`

```text
nums1 = [1, 7, 5], nums2 = [2, 3, 5]
→ 3

nums1 = [2, 4, 6, 8, 10], nums2 = [2, 4, 6, 8, 10]
→ 0

nums1 = [1, 10, 4, 4, 2, 7], nums2 = [9, 3, 5, 1, 7, 4]
→ 20
```

### Giải thích ví dụ

Ban đầu tổng chênh lệch là `|1 - 2| + |7 - 3| + |5 - 5| = 5`. Thay số 7 bằng 5 (hoặc bằng 1) thì chênh lệch ở vị trí giữa còn 2, tổng thành `1 + 2 + 0 = 3`.

### Giới hạn

- `n = nums1.length`
- `n = nums2.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ nums1[i], nums2[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí `i` và mọi giá trị thay thế `v` trong `nums1`, mỗi lần tính lại tổng: O(n³), hoặc O(n²) nếu tính lại khéo. Với n = 10^5 vẫn quá chậm.
- **Chỉ một vị trí thay đổi**, nên tổng mới = `tổng cũ - lợi ích` tại vị trí được chọn. Bài toán trở thành: tìm vị trí cho **lợi ích lớn nhất**.
- Lợi ích tại `i` = `|nums1[i] - nums2[i]|` trừ đi chênh lệch tốt nhất có thể, mà chênh lệch tốt nhất là khoảng cách từ `nums2[i]` đến **giá trị gần nhất** trong `nums1`.
- "Giá trị gần nhất với x trong một tập" là câu hỏi kinh điển của **tìm kiếm nhị phân trên mảng đã sắp xếp**: ứng viên chỉ có thể là phần tử tại điểm chèn và phần tử ngay trước nó.
- Bẫy: **đừng lấy dư sớm**. So sánh lợi ích phải dùng giá trị thật; chỉ lấy dư ở kết quả cuối.

### Kiến thức cần có trước

- Sắp xếp và tìm kiếm nhị phân tìm điểm chèn, như [35. Search Insert Position](#p0035).
- Tư duy "tổng cũ trừ phần thay đổi" thay vì tính lại từ đầu.

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [1, 7, 5]`, `nums2 = [2, 3, 5]`. Tổng cũ = 1 + 4 + 0 = 5. Mảng sắp xếp: `[1, 5, 7]`.

```mermaid
flowchart TD
    I0["i = 0: |1-2| = 1<br/>gần 2 nhất: 1, khoảng cách 1<br/>lợi ích 0"]
    I1["i = 1: |7-3| = 4<br/>gần 3 nhất: 1 hoặc 5, khoảng cách 2<br/>lợi ích 2"]
    I2["i = 2: |5-5| = 0<br/>lợi ích 0"]
    I0 --> I1 --> I2 --> R(["5 - 2 = 3"])
```

Cách tìm giá trị gần nhất bằng điểm chèn:

```mermaid
flowchart LR
    B["Tìm nhị phân b<br/>trong sorted1"] --> P["lo = vị trí đầu tiên ≥ b"]
    P --> C1["Ứng viên sorted1[lo]<br/>(nếu lo < n)"]
    P --> C2["Ứng viên sorted1[lo - 1]<br/>(nếu lo > 0)"]
    C1 --> G["bestGain = max(bestGain,<br/>d - khoảng cách)"]
    C2 --> G
```

### Các bước giải

1. Sắp xếp một bản sao của `nums1`.
2. Với mỗi `i`: `d = |nums1[i] - nums2[i]|`, cộng vào `total`.
3. Tìm nhị phân `nums2[i]` trong bản sao; với hai ứng viên quanh điểm chèn, cập nhật `bestGain = max(bestGain, d - |ứng viên - nums2[i]|)`.
4. Trả về `(total - bestGain) mod (10^9 + 7)`.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp và n lần tìm nhị phân.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Khi chỉ được thay đổi **một** chỗ, hãy nghĩ theo "lợi ích" (delta) của từng chỗ rồi lấy max.
- Mẫu **"giá trị gần nhất"**: sắp xếp + tìm điểm chèn, xét hai láng giềng.
- Phép lấy dư phá vỡ thứ tự so sánh: chỉ lấy dư ở bước cuối. Tổng có thể tới 10^10, nên trong C# phải dùng `long`.

### Bài nâng cao gợi ý

- [35. Search Insert Position](#p0035): nền tảng tìm điểm chèn.
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658): mở rộng từ "một giá trị gần nhất" sang "k giá trị gần nhất".
- [1300. Sum of Mutated Array Closest to Target](#p1300): tìm nhị phân kết hợp tối ưu một tổng.
- [1755. Closest Subsequence Sum](10-quy-hoach-dong.md#p1755): tìm tổng gần mục tiêu nhất bằng chia đôi và tìm nhị phân.

### Bài liên quan (cùng tag)

- [1847. Closest Room](17-sap-xep-heap-chia-de-tri.md#p1847) (Array, Binary Search, Ordered Set, Sorting)
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Binary Search, Ordered Set, Sorting)
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251) (Array, Binary Search, Ordered Set, Sorting)
- [2659. Make Array Empty](18-mang-cong-don-va-cay-fenwick.md#p2659) (Array, Binary Search, Ordered Set, Sorting)
- [2713. Maximum Strictly Increasing Cells in a Matrix](14-do-thi-bfs-dfs.md#p2713) (Array, Binary Search, Ordered Set, Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Ordered Set, Sorting)

---

## <a id="p1870"></a>1870. Minimum Speed to Arrive on Time

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-speed-to-arrive-on-time/) · [Lời giải 4 ngôn ngữ](../../medium/1870-minimum-speed-to-arrive-on-time/) · **[▶ Xem hoạt hình](../../medium/1870-minimum-speed-to-arrive-on-time/animation.html)**

### Bài toán hỏi gì

Một hành trình gồm nhiều chặng tàu với độ dài cho trước, mọi chặng chạy cùng một vận tốc nguyên. Sau mỗi chặng (trừ chặng cuối) phải chờ đến **giờ tròn** kế tiếp mới có tàu mới. Tìm vận tốc nhỏ nhất để đến nơi trong số giờ cho phép (có thể là số thập phân), hoặc -1 nếu vận tốc nào đến 10^7 cũng không kịp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSpeedOnTime(dist: int[], hour: float) → int`

```text
dist = [1, 3, 2], hour = 6
→ 1

dist = [1, 3, 2], hour = 2.7
→ 3

dist = [1, 3, 2], hour = 1.9
→ -1
```

### Giải thích ví dụ

Ở ví dụ thứ hai, với vận tốc 3, chặng đầu mất 1/3 giờ rồi chờ đến giờ thứ 1, chặng hai mất đúng 1 giờ, chặng cuối mất 2/3 giờ, tổng khoảng 2,67 giờ, kịp hạn 2,7. Với vận tốc 2, hai chặng đầu đã chiếm `1 + 2 = 3` giờ tính cả thời gian chờ, nên không kịp.

### Giới hạn

- `n = dist.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ dist[i] ≤ 10⁵`
- `1 ≤ hour ≤ 10⁹`
- Phần thập phân của `hour` có tối đa hai chữ số

### Cách nghĩ

- **Ngây thơ:** thử `v = 1, 2, 3, ...` cho đến khi kịp giờ. Mỗi lần thử O(n), có thể phải thử tới 10^7 vận tốc: quá chậm.
- **Câu hỏi mở khóa:** nếu vận tốc `v` đã kịp, thì `v + 1` có kịp không? Chắc chắn có, vì mọi chặng đều nhanh hơn hoặc bằng. Câu trả lời "kịp/không kịp" là **đơn điệu**: sai sai ... sai đúng đúng ... đúng.
- Khi câu trả lời đơn điệu theo đáp án, ta **tìm kiếm nhị phân trên đáp án**: chỉ cần khoảng 24 lần kiểm tra cho miền `[1, 10^7]`.
- Việc kiểm tra một vận tốc rất dễ: các chặng đầu làm tròn lên số giờ nguyên `ceil(d / v)`, chặng cuối tính giờ chính xác `d / v`.
- **Cái bẫy số thực:** so sánh `tổng giờ <= hour` bằng số thực có thể sai ở chữ số cuối (ví dụ `2 + 0.01` với `2.01`). Vì `hour` có tối đa hai chữ số thập phân, ta đổi sang **đơn vị phần trăm giờ** (số nguyên) và so sánh phân số bằng nhân chéo: `last / v <= rem / 100` tương đương `last · 100 <= rem · v`.
- Nếu ngay cả `v = 10^7` cũng không kịp thì trả về -1 (xảy ra khi `hour` không lớn hơn `n - 1`, vì `n - 1` chặng đầu tốn ít nhất 1 giờ mỗi chặng).

### Kiến thức cần có trước

- Tìm kiếm nhị phân cơ bản, như [35. Search Insert Position](#p0035) (tìm vị trí chèn) và mẫu "tìm giá trị nhỏ nhất thỏa điều kiện".
- Làm tròn lên với số nguyên: `ceil(a / b) = (a + b - 1) / b`.
- Cẩn thận với số thực và tràn số (nhân chéo có thể tới 10^18, cần `long`).

### Ý tưởng và sơ đồ

Hàm kiểm tra là đơn điệu, nên tìm kiếm nhị phân thu hẹp về điểm chuyển từ "không kịp" sang "kịp":

```mermaid
flowchart LR
    A["v nhỏ:<br/>không kịp"] --> B["..."] --> C["v* - 1:<br/>không kịp"] --> D["v*:<br/>kịp đầu tiên"] --> E["v lớn hơn:<br/>vẫn kịp"]
```

Ví dụ `dist = [1, 3, 2]`, `hour = 2.7` (270 phần trăm giờ):

```mermaid
flowchart TD
    S["lo = 1, hi = 10^7"] --> M1["Thử v = 3:<br/>ceil(1/3)=1, ceil(3/3)=1 → 2 giờ<br/>còn 70; 2·100 ≤ 70·3? 200 ≤ 210: kịp"]
    M1 --> M2["Thử v = 2:<br/>ceil(1/2)=1, ceil(3/2)=2 → 3 giờ<br/>vượt 2.7: không kịp"]
    M2 --> R(["Đáp án 3"])
```

(Sơ đồ chỉ ghi hai lần thử quyết định; tìm kiếm nhị phân thật sẽ đi qua vài chục giá trị `mid` trước khi hội tụ.)

### Các bước giải

1. Đổi `limit = round(hour · 100)`.
2. `onTime(v)`: cộng `ceil(d / v)` cho mọi chặng trừ chặng cuối; dừng sớm, trả về `false` nếu tổng · 100 đã chạm `limit`. Gọi `rem = limit - tổng · 100`, trả về `last · 100 <= rem · v`.
3. Nếu `onTime(10^7)` sai, trả về -1.
4. Tìm kiếm nhị phân: `lo = 1`, `hi = 10^7`; nếu `onTime(mid)` thì `hi = mid`, ngược lại `lo = mid + 1`. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log M) với M = 10^7, khoảng 24 lượt kiểm tra, mỗi lượt O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tìm kiếm nhị phân trên đáp án**: khi hỏi "giá trị nhỏ nhất sao cho điều kiện đúng" và điều kiện đơn điệu, đừng tìm trên mảng mà tìm trên miền giá trị.
- Tránh so sánh số thực trực tiếp: đổi sang đơn vị nguyên (phần trăm, phần nghìn) và nhân chéo.
- Dừng sớm trong hàm kiểm tra vừa tăng tốc, vừa tránh tràn số khi tổng quá lớn.
- Chặng cuối không chờ giờ tròn: quên chi tiết này là lỗi hay gặp nhất.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): cùng khuôn "tốc độ nhỏ nhất để xong trong h giờ", cũng làm tròn lên.
- [1011. Capacity To Ship Packages Within D Days](#p1011): tìm nhị phân trên sức chứa, hàm kiểm tra là tham lam.
- [1482. Minimum Number of Days to Make m Bouquets](#p1482): tìm nhị phân trên số ngày với hàm kiểm tra đếm đoạn liên tiếp.
- [2187. Minimum Time to Complete Trips](#p2187): tìm nhị phân trên thời gian, chú ý cận trên và tràn số.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p1889"></a>1889. Minimum Space Wasted From Packaging

**Độ khó:** Khó · **Tag:** Array, Binary Search, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-space-wasted-from-packaging/) · [Lời giải 4 ngôn ngữ](../../hard/1889-minimum-space-wasted-from-packaging/) · **[▶ Xem hoạt hình](../../hard/1889-minimum-space-wasted-from-packaging/animation.html)**

### Bài toán hỏi gì

Có một danh sách kích thước kiện hàng và nhiều nhà cung cấp, mỗi nhà cung cấp bán một số cỡ hộp (mua bao nhiêu cũng được). Mỗi kiện cần một hộp không nhỏ hơn nó, và toàn bộ hộp phải lấy từ **một** nhà cung cấp. Tìm tổng khoảng trống nhỏ nhất (lấy modulo 1e9+7), hoặc -1 nếu không nhà cung cấp nào đóng gói được hết.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minWastedSpace(packages: int[], boxes: int[][]) → int`

```text
packages = [2, 3, 5], boxes = [[4, 8], [2, 8]]
→ 6

packages = [2, 3, 5], boxes = [[1, 4], [2, 3], [3, 4]]
→ -1

packages = [3, 5, 8, 10, 11, 12], boxes = [[12], [11, 9], [10, 5, 14]]
→ 9
```

### Giải thích ví dụ

Nhà cung cấp thứ nhất dùng hộp 4, 4, 8 cho các kiện 2, 3, 5, khoảng trống là `2 + 1 + 3 = 6`. Nhà thứ hai dùng hộp 2, 8, 8, khoảng trống là `0 + 5 + 3 = 8`. Chọn nhà thứ nhất, được 6.

### Giới hạn

- `n = packages.length`
- `m = boxes.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ m ≤ 10⁵`
- `1 ≤ packages[i] ≤ 10⁵`
- `1 ≤ boxes[j].length ≤ 10⁵`
- `1 ≤ boxes[j][k] ≤ 10⁵`
- `sum(boxes[j].length) ≤ 10⁵`
- Các phần tử trong `boxes[j]` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với mỗi nhà cung cấp, với mỗi kiện, dò tìm hộp nhỏ nhất vừa nó. Có tới 1e5 kiện và tổng 1e5 cỡ hộp, nên O(kiện × cỡ hộp) có thể lên 1e10: không chạy nổi.
- **Quan sát 1, đổi mục tiêu:** khoảng trống = (tổng cỡ hộp đã dùng) − (tổng kiện). Vế sau giống hệt cho mọi nhà cung cấp, nên chỉ cần **tối thiểu tổng cỡ hộp**. Bài toán gọn đi hẳn.
- **Quan sát 2, tham lam hiển nhiên:** với một nhà cung cấp cố định, mỗi kiện nên vào hộp nhỏ nhất vừa nó; không có lý do gì chọn hộp to hơn.
- **Quan sát 3, đổi góc nhìn từ kiện sang hộp:** nếu sắp xếp cả kiện lẫn cỡ hộp, thì một cỡ hộp `b` nhận đúng một **đoạn liên tiếp** các kiện: những kiện lớn hơn cỡ hộp trước đó và không vượt `b`. Ranh giới đoạn tìm bằng **tìm kiếm nhị phân**.
- Vậy chi phí xử lý một nhà cung cấp tỉ lệ với **số cỡ hộp của họ** (nhân log), không phụ thuộc số kiện. Tổng trên mọi nhà cung cấp là O(B log n) với B là tổng số cỡ hộp. Đây là mẹo "lặp trên phía nhỏ, tìm nhị phân trên phía lớn".
- Lọc sớm: nhà cung cấp có hộp lớn nhất nhỏ hơn kiện lớn nhất thì loại ngay.
- **Bẫy modulo:** phải so sánh các tổng **chính xác** (64 bit) rồi mới lấy modulo ở cuối. Lấy modulo trước khi so sánh sẽ chọn sai nhà cung cấp.

### Kiến thức cần có trước

- Sắp xếp và tìm kiếm nhị phân cận trên (upper bound): vị trí đầu tiên có giá trị lớn hơn `x`, xem [34. Find First and Last Position of Element in Sorted Array](#p0034).
- Ý niệm tổng tiền tố/tổng đoạn: ở đây số kiện trong đoạn nhân với cỡ hộp cho ra tổng cỡ hộp của đoạn.
- Tràn số: tổng có thể tới 1e10, cần kiểu 64 bit (C# `long`; số của JS vẫn chính xác dưới 2^53).

### Ý tưởng và sơ đồ

Ví dụ kiện đã sắp xếp `[3, 5, 8, 10, 11, 12]` (tổng 49), một nhà cung cấp có cỡ hộp `[5, 10, 14]`:

```mermaid
flowchart LR
    P["Kiện đã sắp xếp:<br/>3 5 | 8 10 | 11 12"] --> B5["Hộp 5 nhận đoạn [3, 5]<br/>2 × 5 = 10"]
    B5 --> B10["Hộp 10 nhận đoạn [8, 10]<br/>2 × 10 = 20"]
    B10 --> B14["Hộp 14 nhận đoạn [11, 12]<br/>2 × 14 = 28"]
    B14 --> T(["Tổng hộp 58<br/>trống = 58 − 49 = 9"])
```

Mỗi mũi tên là một lần tìm nhị phân, bắt đầu từ chỗ đoạn trước kết thúc. Toàn bộ thuật toán:

```mermaid
flowchart TD
    S["Sắp xếp kiện, tính tổng kiện"] --> L["Lấy nhà cung cấp kế tiếp, sắp xếp cỡ hộp"]
    L --> Q{"Hộp lớn nhất ≥ kiện lớn nhất?"}
    Q -- "Không" --> L
    Q -- "Có" --> W["Với mỗi cỡ b tăng dần:<br/>end = upper_bound(b, start)<br/>tổng += (end − start) × b"]
    W --> U["best = min(best, tổng)"]
    U --> L
    L -- "Hết nhà cung cấp" --> R(["best − tổng kiện, mod 1e9+7<br/>hoặc -1 nếu không có best"])
```

### Các bước giải

1. Sắp xếp `packages`, tính tổng các kiện.
2. Với mỗi nhà cung cấp: sắp xếp cỡ hộp; bỏ qua nếu hộp lớn nhất nhỏ hơn kiện lớn nhất.
3. Đặt `start = 0`. Với mỗi cỡ `b` tăng dần: tìm `end` là kiện đầu tiên lớn hơn `b` (tìm nhị phân từ `start`), cộng `(end − start) × b`, gán `start = end`; dừng khi đã đóng hết kiện.
4. Cập nhật tổng nhỏ nhất `best` (giữ chính xác, không modulo).
5. Trả về -1 nếu không có nhà cung cấp hợp lệ, ngược lại `(best − tổng kiện) mod 1e9+7`.

### Độ phức tạp

- **Thời gian:** O(n log n + B log B + B log n): sắp xếp kiện, sắp xếp các cỡ hộp, và mỗi cỡ hộp một lần tìm nhị phân.
- **Bộ nhớ:** O(1) ngoài chi phí sắp xếp.

### Sau bài này bạn nên biết

- **Bỏ phần hằng số khỏi hàm mục tiêu:** khi một đại lượng giống nhau cho mọi lựa chọn, tối ưu phần còn lại cho gọn.
- **Lặp trên phía ít phần tử, tìm nhị phân trên phía nhiều phần tử:** khi hai danh sách đều đã sắp xếp, mỗi phần tử của danh sách nhỏ ứng với một đoạn của danh sách lớn.
- **So sánh trước, modulo sau:** modulo phá vỡ thứ tự của các số; chỉ lấy modulo cho kết quả cuối cùng.
- Lọc sớm các lựa chọn bất khả thi (hộp lớn nhất quá nhỏ) để vừa đúng vừa nhanh.

### Bài nâng cao gợi ý

- [34. Find First and Last Position of Element in Sorted Array](#p0034): luyện chắc tìm cận dưới và cận trên trên mảng đã sắp xếp, công cụ chính của bài này.
- [2389. Longest Subsequence With Limited Sum](#p2389): sắp xếp, tổng tiền tố rồi tìm nhị phân cho từng truy vấn, cùng tinh thần "mỗi truy vấn một lần tìm nhị phân".
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251): sắp xếp hai danh sách mốc rồi đếm bằng tìm nhị phân cho từng người xem.
- [1300. Sum of Mutated Array Closest to Target](#p1300): kết hợp sắp xếp, tổng tiền tố và tìm kiếm trên giá trị.

### Bài liên quan (cùng tag)

- [1508. Range Sum of Sorted Subarray Sums](#p1508) (Array, Binary Search, Prefix Sum, Sorting)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Prefix Sum, Sorting)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Prefix Sum, Sorting)
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251) (Array, Binary Search, Prefix Sum, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Binary Search, Prefix Sum, Sorting)
- [2389. Longest Subsequence With Limited Sum](#p2389) (Array, Binary Search, Prefix Sum, Sorting)

---

## <a id="p1898"></a>1898. Maximum Number of Removable Characters

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, String, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-removable-characters/) · [Lời giải 4 ngôn ngữ](../../medium/1898-maximum-number-of-removable-characters/) · **[▶ Xem hoạt hình](../../medium/1898-maximum-number-of-removable-characters/animation.html)**

### Bài toán hỏi gì

Chuỗi `p` là dãy con của chuỗi `s`. Ta xóa các ký tự của `s` theo thứ tự vị trí cho trong mảng `removable`, luôn xóa một **tiền tố** của danh sách đó. Tìm số `k` lớn nhất sao cho sau khi xóa `k` vị trí đầu, `p` vẫn còn là dãy con của `s`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumRemovals(s: string, p: string, removable: int[]) → int`

```text
s = "abcacb", p = "ab", removable = [3, 1, 0]
→ 2

s = "abcbddddd", p = "abcd", removable = [3, 2, 1, 4, 5, 6]
→ 1

s = "abcab", p = "abc", removable = [0, 1, 2, 3, 4]
→ 0
```

### Giải thích ví dụ

Xóa hai vị trí 3 và 1 của `"abcacb"` còn lại `"accb"`, vẫn lấy được `a` rồi `b`. Xóa thêm vị trí 0 thì còn `"ccb"`, không còn chữ `a` nào, nên `k` lớn nhất là 2.

### Giới hạn

- `1 ≤ p.length ≤ s.length ≤ 10⁵`
- `0 ≤ removable.length < s.length`
- `0 ≤ removable[i] < s.length`
- `p` là dãy con của `s`
- `s` và `p` đều chỉ gồm chữ cái tiếng Anh viết thường
- Các phần tử trong `removable` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử `k = 1, 2, 3, ...`, mỗi lần kiểm tra dãy con mất O(n). Tổng O(n · r), với n và r tới 10^5 là 10^10: quá chậm.
- **Câu hỏi mở khóa:** câu trả lời "còn là dãy con không" thay đổi thế nào khi `k` tăng? Xóa thêm ký tự **chỉ có thể làm hỏng**, không bao giờ sửa được. Vậy kết quả có dạng `đúng, đúng, ..., đúng, sai, sai, ...`: **đơn điệu**.
- Tính đơn điệu là tín hiệu kinh điển của **tìm kiếm nhị phân trên đáp án**: ta tìm điểm chuyển từ đúng sang sai với chỉ O(log r) lần kiểm tra.
- Mỗi lần kiểm tra là bài [392. Is Subsequence](02-hai-con-tro.md#p0392) với hai con trỏ, chỉ cần bỏ qua các vị trí đã bị xóa.
- **Mẹo kiểm tra nhanh:** thay vì dựng lại tập vị trí bị xóa cho mỗi `k`, lưu `removedAt[i]` = thứ tự mà vị trí `i` bị xóa (vô cùng nếu không bao giờ). Với một `k`, vị trí `i` đã bị xóa khi và chỉ khi `removedAt[i] < k`. Một mảng dùng được cho mọi lần kiểm tra.

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ: [392. Is Subsequence](02-hai-con-tro.md#p0392).
- Tìm kiếm nhị phân trên đáp án (tìm giá trị lớn nhất thỏa một điều kiện đơn điệu), như [875. Koko Eating Bananas](#p0875).
- Cách làm tròn điểm giữa lên `(lo + hi + 1) / 2` khi tìm giá trị lớn nhất, để vòng lặp không kẹt.

### Ý tưởng và sơ đồ

Với `s = "abcacb"`, `p = "ab"`, `removable = [3, 1, 0]`: `removedAt = [2, 1, ∞, 0, ∞, ∞]`.

```mermaid
flowchart LR
    K0["k = 1: xóa vị trí 3<br/>còn a b c _ c b<br/>ab là dãy con: đúng"] --> K1["k = 2: xóa thêm 1<br/>còn a _ c _ c b<br/>ab là dãy con: đúng"]
    K1 --> K2["k = 3: xóa thêm 0<br/>còn _ _ c _ c b<br/>không còn a: sai"]
    K2 --> R(["Đáp án: 2"])
```

Kết quả theo `k` luôn có dạng một dãy "đúng" rồi một dãy "sai". Tìm kiếm nhị phân:

```mermaid
flowchart TD
    S["lo = 0, hi = len(removable)"] --> L{"lo < hi?"}
    L -- "Không" --> R(["Trả về lo"])
    L -- "Có" --> M["mid = (lo + hi + 1) / 2"]
    M --> C{"p vẫn là dãy con<br/>khi bỏ các i có removedAt[i] < mid?"}
    C -- "Đúng" --> U["lo = mid"] --> L
    C -- "Sai" --> D["hi = mid − 1"] --> L
```

### Các bước giải

1. Tạo `removedAt` dài `len(s)`, mặc định `len(removable)`; với mỗi bước `t`, gán `removedAt[removable[t]] = t`.
2. Hàm `check(k)`: duyệt `s` với con trỏ `j` trên `p`; bỏ qua `i` có `removedAt[i] < k`; khớp ký tự thì tăng `j`; đúng khi `j` chạy hết `p`.
3. Tìm nhị phân `k` lớn nhất trong `[0, len(removable)]` với `check(k)` đúng (`k = 0` luôn đúng theo đề).

### Độ phức tạp

- **Thời gian:** O(n log r): O(log r) lần kiểm tra, mỗi lần O(n).
- **Bộ nhớ:** O(n) cho `removedAt`.

### Sau bài này bạn nên biết

- **Nhận diện tính đơn điệu:** "làm nhiều hơn chỉ có thể tệ hơn" là dấu hiệu để tìm nhị phân trên đáp án.
- **Mã hóa thời điểm:** lưu "bước nào thì phần tử bị tác động" giúp một mảng phục vụ mọi giá trị `k`, tránh dựng lại tập hợp.
- Khi tìm giá trị **lớn nhất** thỏa điều kiện, làm tròn `mid` lên; khi tìm **nhỏ nhất**, làm tròn xuống. Sai chỗ này dễ gây vòng lặp vô hạn.

### Bài nâng cao gợi ý

- [392. Is Subsequence](02-hai-con-tro.md#p0392): phần kiểm tra cốt lõi, nên nắm vững trước.
- [875. Koko Eating Bananas](#p0875): tìm nhị phân trên đáp án với hàm kiểm tra tuyến tính, cùng khuôn mẫu.
- [1011. Capacity To Ship Packages Within D Days](#p1011): thêm một bài tìm nhị phân trên đáp án kinh điển.
- [2565. Subsequence With the Minimum Score](02-hai-con-tro.md#p2565): bài khó hơn về dãy con khi được xóa ký tự, kết hợp tiền tố/hậu tố khớp.

### Bài liên quan (cùng tag)

- [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167) (Array, Binary Search, Two Pointers)
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Binary Search, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Two Pointers)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Two Pointers)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, String, Two Pointers)

---

## <a id="p1901"></a>1901. Find a Peak Element II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/find-a-peak-element-ii/) · [Lời giải 4 ngôn ngữ](../../medium/1901-find-a-peak-element-ii/) · **[▶ Xem hoạt hình](../../medium/1901-find-a-peak-element-ii/animation.html)**

### Bài toán hỏi gì

Cho một ma trận mà hai ô kề nhau (trên, dưới, trái, phải) luôn khác giá trị. Hãy trả về toạ độ của một ô bất kỳ lớn hơn hẳn cả bốn ô kề nó; ô nằm ngoài lưới coi như nhỏ hơn mọi giá trị. Yêu cầu nhanh hơn việc duyệt toàn bộ ma trận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findPeakGrid(mat: int[][]) → int[]`

```text
mat = [[1, 4], [3, 2]]
→ [0, 1]

mat = [[10, 20, 15], [21, 30, 14], [7, 16, 32]]
→ [1, 1]

mat = [[5]]
→ [0, 0]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Ô `[0, 1]` chứa 4, lớn hơn hai ô kề nó là 1 (bên trái) và 2 (bên dưới), các phía còn lại nằm ngoài lưới. Ô `[1, 0]` chứa 3 cũng lớn hơn 1 và 2 nên là một đáp án hợp lệ khác.

### Giới hạn

- `m = mat.length`
- `n = mat[i].length`
- `1 ≤ m, n ≤ 500`
- `1 ≤ mat[i][j] ≤ 10⁵`
- Không có hai ô kề nhau nào bằng nhau

### Cách nghĩ

- **Ngây thơ:** duyệt mọi ô, so với bốn hàng xóm: O(m·n). Đúng nhưng không tận dụng được gì. Thậm chí chỉ cần lấy ô lớn nhất cả ma trận cũng là một đỉnh, nhưng vẫn tốn O(m·n).
- **Nhớ lại bài một chiều [162. Find Peak Element](#p0162):** ở mảng, ta so `a[mid]` với `a[mid + 1]` rồi đi về phía "dốc lên", vì đi lên mãi thì chắc chắn gặp đỉnh trước khi rơi khỏi mép. Câu hỏi mở khoá: **làm sao biến một hàng thành một "điểm" để áp dụng đúng phép thử độ dốc đó?**
- **Lấy giá trị lớn nhất của hàng giữa.** Ô `(mid, j)` là max của hàng nên đã thắng hai hàng xóm trái phải. Chỉ còn hướng dọc. Nếu ô bên dưới lớn hơn, ta leo xuống phía dưới: mỗi bước leo sang ô lớn hơn, và không bao giờ leo ngược lại vào hàng `mid` được, vì mọi ô của hàng `mid` đều ≤ max của nó, mà max đó đã nhỏ hơn ô ta vừa bước sang. Vậy nửa dưới chắc chắn chứa đỉnh. Ngược lại, nửa trên (tính cả hàng `mid`) chứa đỉnh.
- **Bất biến:** ô lớn nhất trong dải hàng `[lo, hi]` luôn lớn hơn mọi ô ngay sát bên ngoài dải. Khi dải còn một hàng, max của hàng đó chính là đỉnh.
- Mỗi vòng chỉ tốn một lần quét hàng, và số vòng là log của số hàng: O(n log m).

### Kiến thức cần có trước

- Binary search trên "độ dốc" thay vì trên mảng đã sắp xếp: [162. Find Peak Element](#p0162).
- Biết cách tìm vị trí phần tử lớn nhất của một mảng.
- Lập luận bằng bất biến (invariant) để chứng minh binary search đúng.

### Ý tưởng và sơ đồ

Ví dụ ma trận 3 x 3: hàng 0 `[10, 20, 15]`, hàng 1 `[21, 30, 14]`, hàng 2 `[7, 16, 32]`.

```mermaid
flowchart TD
    A["lo = 0, hi = 2"] --> B["mid = 1, max hàng 1 = 30 tại cột 1"]
    B --> C{"30 < ô dưới 16?"}
    C -- "Không" --> D["hi = mid = 1"]
    D --> E["mid = 0, max hàng 0 = 20 tại cột 1"]
    E --> F{"20 < ô dưới 30?"}
    F -- "Có" --> G["lo = 1"]
    G --> H(["lo = hi = 1: max hàng 1 là 30<br/>trả về [1, 1]"])
```

Vì sao đi xuống là an toàn khi ô dưới lớn hơn:

```mermaid
flowchart LR
    M["Max hàng mid<br/>(thắng trái, phải)"] -- "nhỏ hơn" --> D1["Ô dưới (mid+1, j)"]
    D1 -- "leo sang ô lớn hơn" --> D2["..."]
    D2 -- "không thể quay về hàng mid<br/>vì mọi ô ở đó ≤ max" --> P(["Gặp đỉnh trong nửa dưới"])
```

### Các bước giải

1. Đặt `lo = 0`, `hi = số hàng - 1`.
2. Khi `lo < hi`: lấy `mid = (lo + hi) / 2`, tìm cột `j` của giá trị lớn nhất hàng `mid`.
3. Nếu `mat[mid][j] < mat[mid + 1][j]` thì `lo = mid + 1`, ngược lại `hi = mid`.
4. Trả về `[lo, cột của giá trị lớn nhất hàng lo]`.

### Độ phức tạp

- **Thời gian:** O(n log m) với `m` hàng, `n` cột: log m vòng, mỗi vòng quét một hàng. (Nếu số cột lớn hơn nhiều, có thể binary search theo cột cho O(m log n).)
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Nén một chiều bằng phép lấy max:** khi một chiều "khó", chọn giá trị tốt nhất theo chiều đó để biến bài 2D về bài 1D quen thuộc.
- Binary search không cần dữ liệu sắp xếp; nó chỉ cần một phép thử chắc chắn loại được một nửa không gian.
- Điều kiện "hai ô kề khác nhau" là để mọi phép so sánh là chặt; thiếu nó thì có thể không tồn tại đỉnh chặt.
- Chỉ so với ô **dưới** (dùng `mid + 1`) là đủ, vì `mid < hi` nên ô dưới luôn tồn tại, không cần xét biên.
- Bài có nhiều đáp án, nên kiểm thử phải kiểm tra **tính chất đỉnh** chứ không so với một toạ độ cố định.

### Bài nâng cao gợi ý

- [162. Find Peak Element](#p0162): phiên bản một chiều, nền tảng của phép thử độ dốc.
- [852. Peak Index in a Mountain Array](#p0852): trường hợp chỉ có một đỉnh duy nhất.
- [1095. Find in Mountain Array](#p1095): tìm đỉnh rồi binary search tiếp trên hai sườn.
- [74. Search a 2D Matrix](#p0074): một kiểu binary search khác trên ma trận, coi cả lưới như một mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [74. Search a 2D Matrix](#p0074) (Array, Binary Search, Matrix)
- [240. Search a 2D Matrix II](#p0240) (Array, Binary Search, Matrix)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Matrix)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Matrix)
- [778. Swim in Rising Water](14-do-thi-bfs-dfs.md#p0778) (Array, Binary Search, Matrix)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Binary Search, Matrix)

---

## <a id="p1964"></a>1964. Find the Longest Valid Obstacle Course at Each Position

**Độ khó:** Khó · **Tag:** Array, Binary Search, Binary Indexed Tree, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/) · [Lời giải 4 ngôn ngữ](../../hard/1964-find-the-longest-valid-obstacle-course-at-each-position/) · **[▶ Xem hoạt hình](../../hard/1964-find-the-longest-valid-obstacle-course-at-each-position/animation.html)**

### Bài toán hỏi gì

Cho mảng độ cao chướng ngại vật. Với **mỗi** vị trí `i`, tìm độ dài dãy con dài nhất không giảm (các phần tử giữ nguyên thứ tự) mà **kết thúc đúng tại** `i`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestObstacleCourseAtEachPosition(obstacles: int[]) → int[]`

```text
obstacles = [1, 2, 3, 2]
→ [1, 2, 3, 3]

obstacles = [2, 2, 1]
→ [1, 2, 1]

obstacles = [3, 1, 5, 6, 4, 2]
→ [1, 1, 2, 3, 2, 2]
```

### Giải thích ví dụ

Ba vị trí đầu tăng dần nên dãy kết thúc tại đó dài 1, 2, 3. Ở vị trí cuối có độ cao 2, dãy phải bỏ qua số 3 đứng trước: chọn `1, 2, 2` (hai số 2 bằng nhau vẫn hợp lệ), dài 3.

### Giới hạn

- `n = obstacles.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ obstacles[i] ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** quy hoạch động `dp[i] = 1 + max(dp[j])` với mọi `j < i` mà `a[j] ≤ a[i]`. Mất O(n²), với n tới 10^5 là quá chậm.
- Nhận ra đây chính là **dãy con tăng dài nhất (LIS)** với hai thay đổi: cho phép **bằng nhau**, và cần đáp án **tại mọi vị trí kết thúc** chứ không chỉ một con số.
- **Câu hỏi mở khóa:** để nối thêm phần tử `h`, ta chỉ cần biết với mỗi độ dài `L`, **phần tử cuối nhỏ nhất** có thể của một dãy độ dài `L` là bao nhiêu. Gọi mảng đó là `tails`. Cuối càng nhỏ thì càng dễ nối tiếp.
- `tails` luôn không giảm, nên tìm "dãy dài nhất mà `h` nối được" là một **tìm kiếm nhị phân**: vị trí đầu tiên có `tails[i] > h`. Dãy kết thúc tại `h` dài `i + 1`, và `h` trở thành phần tử cuối mới (nhỏ hơn hoặc bằng) cho độ dài `i + 1`.
- Điểm tinh tế: dùng **upper bound** (`> h`), không phải lower bound (`≥ h`), vì hai độ cao bằng nhau được đứng liền nhau. Dùng nhầm lower bound sẽ ra LIS tăng ngặt.
- Cái hay của kỹ thuật này: chỉ số `i` tìm được ở mỗi bước **chính là** đáp án tại vị trí đó, nên bài "mọi vị trí" không tốn thêm gì.

### Kiến thức cần có trước

- LIS bằng quy hoạch động O(n²) và bằng mảng `tails` O(n log n): [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300).
- Tìm kiếm nhị phân lower bound / upper bound: [35. Search Insert Position](#p0035).

### Ý tưởng và sơ đồ

Theo dõi `tails` trên `obstacles = [3, 1, 5, 6, 4, 2]`:

```mermaid
flowchart TD
    A["h = 3: tails = [3]<br/>đáp án 1"] --> B["h = 1: thay tails[0]<br/>tails = [1], đáp án 1"]
    B --> C["h = 5: nối thêm<br/>tails = [1, 5], đáp án 2"]
    C --> D["h = 6: nối thêm<br/>tails = [1, 5, 6], đáp án 3"]
    D --> E["h = 4: phần tử đầu > 4 ở chỉ số 1<br/>tails = [1, 4, 6], đáp án 2"]
    E --> F["h = 2: phần tử đầu > 2 ở chỉ số 1<br/>tails = [1, 2, 6], đáp án 2"]
    F --> R(["Kết quả: [1, 1, 2, 3, 2, 2]"])
```

Quyết định cho mỗi phần tử:

```mermaid
flowchart LR
    H["Phần tử h"] --> BS["i = vị trí đầu tiên<br/>có tails[i] > h"]
    BS --> Q{"i = độ dài tails?"}
    Q -- "Có" --> APP["Nối h vào cuối tails"]
    Q -- "Không" --> REP["tails[i] = h"]
    APP --> ANS(["Ghi đáp án i + 1"])
    REP --> ANS
```

Lưu ý `tails` **không** phải một dãy con thật; nó chỉ lưu "phần tử cuối tốt nhất" cho từng độ dài.

### Các bước giải

1. Khởi tạo `tails` rỗng.
2. Với mỗi độ cao `h`: tìm nhị phân chỉ số `i` đầu tiên có `tails[i] > h`.
3. Nếu `i` bằng độ dài `tails` thì nối `h`, ngược lại gán `tails[i] = h`.
4. Ghi `i + 1` làm đáp án cho vị trí hiện tại.

### Độ phức tạp

- **Thời gian:** O(n log n), mỗi phần tử một lần tìm nhị phân.
- **Bộ nhớ:** O(n) cho `tails` và mảng kết quả.

### Sau bài này bạn nên biết

- Mảng `tails` (patience sorting) không chỉ cho độ dài LIS mà còn cho **độ dài dãy kết thúc tại từng vị trí**.
- **Tăng ngặt ↔ lower bound, không giảm ↔ upper bound.** Chọn sai là lỗi phổ biến nhất của dạng này.
- Cách khác: cây chỉ số nhị phân (Fenwick) trên giá trị đã nén, truy vấn max tiền tố. Chậm hơn chút nhưng tổng quát hơn (ví dụ khi cần đếm số dãy).

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): bài gốc, nên làm cả hai cách O(n²) và O(n log n).
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): LIS hai chiều, cần sắp xếp khéo trước khi chạy `tails`.
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671): cần LIS kết thúc tại mỗi vị trí từ cả hai phía, đúng như bài này.
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673): đếm số dãy dài nhất, dạng quy hoạch động mở rộng.

### Bài liên quan (cùng tag)

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300) (Array, Binary Search, Longest Increasing Subsequence)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Indexed Tree, Binary Search)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Indexed Tree, Binary Search)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Longest Increasing Subsequence)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search)
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673) (Array, Binary Indexed Tree, Longest Increasing Subsequence)

---

## <a id="p2040"></a>2040. Kth Smallest Product of Two Sorted Arrays

**Độ khó:** Khó · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-smallest-product-of-two-sorted-arrays/) · [Lời giải 4 ngôn ngữ](../../hard/2040-kth-smallest-product-of-two-sorted-arrays/) · **[▶ Xem hoạt hình](../../hard/2040-kth-smallest-product-of-two-sorted-arrays/animation.html)**

### Bài toán hỏi gì

Cho hai mảng số nguyên đã sắp xếp tăng dần (có thể chứa số âm và số 0). Mỗi cặp gồm một phần tử của mảng thứ nhất và một phần tử của mảng thứ hai cho ra một tích. Hãy tìm tích nhỏ thứ `k` trong tất cả các tích đó (đếm cả các giá trị trùng nhau).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kthSmallestProduct(nums1: int[], nums2: int[], k: int) → int`

```text
nums1 = [2, 5], nums2 = [3, 4], k = 2
→ 8

nums1 = [-4, -2, 0, 3], nums2 = [2, 4], k = 6
→ 0

nums1 = [-2, -1, 0, 1, 2], nums2 = [-3, -1, 2, 4, 5], k = 3
→ -6
```

### Giải thích ví dụ

Bốn tích là `2 * 3 = 6`, `2 * 4 = 8`, `5 * 3 = 15` và `5 * 4 = 20`. Xếp tăng dần, tích thứ 2 là 8.

### Giới hạn

- `1 ≤ nums1.length, nums2.length ≤ 5·10⁴`
- `-10⁵ ≤ nums1[i], nums2[j] ≤ 10⁵`
- `1 ≤ k ≤ nums1.length * nums2.length`
- `nums1` và `nums2` đã được sắp xếp

### Cách nghĩ

- **Ngây thơ:** sinh hết `n · m` tích rồi sắp xếp. Với hai mảng cỡ 5·10^4, đó là 2,5·10^9 tích: không thể chứa nổi, chứ đừng nói sắp xếp.
- **Đảo câu hỏi:** "tích nhỏ thứ `k` là bao nhiêu?" thì khó, nhưng "có **bao nhiêu** tích `<= x`?" lại dễ hơn nhiều. Và số đếm đó **không giảm** khi `x` tăng. Một hàm đơn điệu theo `x` là tín hiệu kinh điển của **tìm kiếm nhị phân trên đáp án**: tìm `x` nhỏ nhất sao cho số tích `<= x` đạt ít nhất `k`. Giá trị `x` đó chắc chắn là một tích thật (nếu không, giảm `x` xuống tích gần nhất bên dưới vẫn giữ nguyên số đếm, mâu thuẫn với "nhỏ nhất").
- **Đếm thế nào cho nhanh?** Cố định `a` trong mảng thứ nhất. Vì `nums2` đã sắp xếp:
  - nếu `a >= 0`, dãy `a · b` **không giảm** theo `b`, nên các tích `<= x` là một **tiền tố** của `nums2`;
  - nếu `a < 0`, nhân với số âm **đảo chiều** thứ tự, dãy `a · b` **không tăng**, nên các tích `<= x` là một **hậu tố**.
  Mỗi trường hợp chỉ cần một lần tìm kiếm nhị phân bên trong `nums2`.
- **Cái bẫy của bài là dấu.** Phần lớn lời giải sai đến từ việc quên rằng chia hoặc nhân với số âm đổi chiều bất đẳng thức, hoặc làm tròn sai khi chia số âm. Cách so sánh trực tiếp `a · b <= x` (như bản JS/TS/C#) tránh hẳn phép chia; bản Python dùng `bisect` với chia làm tròn xuống/lên cẩn thận.
- Phạm vi đáp án là `[-10^10, 10^10]`, nên vòng ngoài chỉ khoảng 35 bước.

### Kiến thức cần có trước

- Tìm kiếm nhị phân cơ bản và biến thể "vị trí đầu tiên thỏa điều kiện", xem [35. Search Insert Position](#p0035).
- Tìm kiếm nhị phân trên đáp án kèm hàm đếm, như [378. Kth Smallest Element in a Sorted Matrix](#p0378).
- Quy tắc dấu của bất đẳng thức khi nhân với số âm; số nguyên 64 bit.

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [-4, -2, 0, 3]`, `nums2 = [2, 4]`, `k = 6`. Mỗi hàng là các tích của một `a`:

```mermaid
flowchart LR
    R1["a = -4: tích -8, -16<br/>(giảm dần)"] --> C["Đếm tích <= 0"]
    R2["a = -2: tích -4, -8<br/>(giảm dần)"] --> C
    R3["a = 0: tích 0, 0"] --> C
    R4["a = 3: tích 6, 12<br/>(tăng dần)"] --> C
    C --> K["2 + 2 + 2 + 0 = 6 >= k<br/>nên đáp án <= 0"]
```

Với `x = -1` chỉ có 4 tích `<= -1` (chưa đủ 6), còn với `x = 0` đã đủ 6, nên đáp án là `0`. Vòng tìm kiếm nhị phân ngoài trông như sau:

```mermaid
flowchart TD
    S["lo = -10^10, hi = 10^10"] --> Q{"lo < hi?"}
    Q -- "Không" --> E(["Trả về lo"])
    Q -- "Có" --> M["mid = floor((lo + hi) / 2)"]
    M --> D{"count(mid) >= k?"}
    D -- "Có" --> H["hi = mid"] --> Q
    D -- "Không" --> L["lo = mid + 1"] --> Q
```

Bên trong `count(mid)`, mỗi `a` quyết định đếm tiền tố hay hậu tố của `nums2`:

```mermaid
flowchart TD
    A["Lấy a trong nums1"] --> SG{"a >= 0?"}
    SG -- "Có" --> P["Tìm nhị phân độ dài tiền tố<br/>có a * b <= x"]
    SG -- "Không" --> SU["Tìm nhị phân điểm bắt đầu hậu tố<br/>có a * b <= x"]
    P --> T["Cộng vào tổng"]
    SU --> T
```

### Các bước giải

1. Viết hàm `count(x)` đếm số cặp có tích `<= x`: duyệt từng `a`, nếu `a >= 0` thì tìm nhị phân độ dài tiền tố của `nums2` thỏa `a · b <= x`, nếu `a < 0` thì tìm nhị phân chỗ bắt đầu của hậu tố thỏa điều kiện và cộng độ dài hậu tố.
2. Tìm nhị phân `x` trong `[-10^10, 10^10]`: nếu `count(mid) >= k` thì `hi = mid`, ngược lại `lo = mid + 1`.
3. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n · log m · log R) với R = 2·10^10: khoảng 35 vòng ngoài, mỗi vòng duyệt `n` phần tử và tìm nhị phân trong `m`.
- **Bộ nhớ:** O(1) ngoài dữ liệu vào.

### Sau bài này bạn nên biết

- Khi đề hỏi "phần tử nhỏ thứ k" của một tập **quá lớn để liệt kê**, hãy nghĩ ngay đến cặp đôi: hàm đếm đơn điệu + tìm kiếm nhị phân trên giá trị.
- Ma trận tích `a · b` của hai dãy đã sắp xếp có các hàng đơn điệu, nhưng **chiều đơn điệu phụ thuộc dấu của `a`**. Luôn tách trường hợp âm, không, dương.
- Cẩn thận tràn số: tích có thể tới 10^10, vượt kiểu `int` 32 bit; trong C# phải ép sang `long` trước khi nhân.
- Tránh phép chia số âm nếu được: so sánh bằng phép nhân thì đúng trong mọi ngôn ngữ, còn chia nguyên thì mỗi ngôn ngữ làm tròn một kiểu.

### Bài nâng cao gợi ý

- [668. Kth Smallest Number in Multiplication Table](#p0668): cùng khung "đếm số tích <= x", nhưng chỉ có số dương nên dễ hơn, nên làm trước để luyện.
- [719. Find K-th Smallest Pair Distance](02-hai-con-tro.md#p0719): tìm kiếm nhị phân trên đáp án với hàm đếm bằng hai con trỏ.
- [786. K-th Smallest Prime Fraction](02-hai-con-tro.md#p0786): phiên bản với phân số, đếm bằng hai con trỏ trên tập có thứ tự.
- [4. Median of Two Sorted Arrays](#p0004): tìm phần tử thứ k của hai mảng đã sắp xếp, nhưng nhị phân theo vị trí thay vì theo giá trị.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p2064"></a>2064. Minimized Maximum of Products Distributed to Any Store

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/) · [Lời giải 4 ngôn ngữ](../../medium/2064-minimized-maximum-of-products-distributed-to-any-store/) · **[▶ Xem hoạt hình](../../medium/2064-minimized-maximum-of-products-distributed-to-any-store/animation.html)**

### Bài toán hỏi gì

Có `n` cửa hàng và nhiều loại sản phẩm, mỗi loại có một số lượng. Mỗi cửa hàng nhận tối đa một loại (có thể không nhận gì), và mọi sản phẩm phải được phân phát hết. Hãy chia sao cho lượng hàng lớn nhất mà một cửa hàng phải nhận là nhỏ nhất có thể, và trả về con số đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimizedMaximum(n: int, quantities: int[]) → int`

```text
n = 6, quantities = [11, 6]
→ 3

n = 7, quantities = [15, 10, 10]
→ 5

n = 1, quantities = [100000]
→ 100000
```

### Giải thích ví dụ

Chia 11 sản phẩm loại đầu cho bốn cửa hàng theo `3, 3, 3, 2` và 6 sản phẩm loại sau cho hai cửa hàng theo `3, 3`, vừa đủ 6 cửa hàng, nhiều nhất là 3. Nếu mỗi nơi chỉ nhận tối đa 2 thì cần `6 + 3 = 9` cửa hàng, không đủ.

### Giới hạn

- `m = quantities.length`
- `1 ≤ m ≤ n ≤ 10⁵`
- `1 ≤ quantities[i] ≤ 10⁵`

### Cách nghĩ

- **Hỏi ngược lại:** "chia thế nào cho tối ưu" rất khó trả lời trực tiếp. Nhưng nếu ta *đoán trước* một mức trần `x` (mỗi cửa hàng nhận tối đa `x`) thì câu hỏi "có làm được không?" lại rất dễ.
- Với mức trần `x`, loại có số lượng `q` cần ít nhất `ceil(q / x)` cửa hàng, và tham lam là đủ: đổ đầy từng cửa hàng tới `x`. Các loại không dùng chung cửa hàng, nên tổng số cửa hàng cần là tổng các `ceil(q / x)`. Làm được khi tổng này `≤ n`.
- **Tính đơn điệu:** nếu trần `x` làm được thì mọi trần lớn hơn cũng làm được (mỗi `ceil(q / x)` chỉ giảm hoặc giữ nguyên). Các giá trị `x` chia thành hai đoạn "không được | được", và ta cần điểm ranh giới: đúng là chỗ cho **tìm kiếm nhị phân trên đáp án**.
- Miền tìm: từ 1 tới `max(quantities)` (với trần bằng số lượng lớn nhất, mỗi loại chỉ cần một cửa hàng, và đề đảm bảo số loại không vượt quá `n`).

### Kiến thức cần có trước

- Tìm kiếm nhị phân, đặc biệt dạng "tìm giá trị nhỏ nhất thỏa điều kiện" với `lo < hi`.
- Phép chia làm tròn lên bằng số nguyên: `(q + x - 1) / x`.
- Tham khảo cùng mẫu ở [875. Koko Eating Bananas](#p0875).

### Ý tưởng và sơ đồ

Với `n = 6`, `quantities = [11, 6]`:

```mermaid
flowchart TD
    S["lo = 1, hi = 11"] --> M1["mid = 6<br/>cần 2 + 1 = 3 cửa hàng, 3 không vượt 6<br/>được, hi = 6"]
    M1 --> M2["mid = 3<br/>cần 4 + 2 = 6 cửa hàng<br/>được, hi = 3"]
    M2 --> M3["mid = 2<br/>cần 6 + 3 = 9 cửa hàng, vượt 6<br/>không được, lo = 3"]
    M3 --> R(["lo = hi = 3: đáp án 3"])
```

Bức tranh tổng quát: điều kiện kiểm tra là một hàm bậc thang theo `x`.

```mermaid
flowchart LR
    A["x nhỏ<br/>cần quá nhiều cửa hàng<br/>KHÔNG ĐƯỢC"] --> B["x = đáp án<br/>lần đầu đủ cửa hàng"] --> C["x lớn hơn<br/>vẫn ĐƯỢC"]
```

### Các bước giải

1. Đặt `lo = 1`, `hi = max(quantities)`.
2. Khi `lo < hi`: lấy `mid`, tính `need = Σ ceil(q / mid)`.
3. Nếu `need ≤ n` thì `hi = mid` (mid khả thi, thử nhỏ hơn); ngược lại `lo = mid + 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(m · log M), với `m` số loại và `M` số lượng lớn nhất; mỗi lần kiểm tra duyệt m loại.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Mẫu "minimize the maximum":** gần như luôn là tìm kiếm nhị phân trên đáp án kết hợp một hàm kiểm tra tham lam.
- Dấu hiệu nhận biết: đáp án nằm trong một miền số có thứ tự, và "đáp án x làm được" kéo theo "mọi giá trị lỏng hơn cũng làm được".
- Cẩn thận ranh giới: dùng `hi = mid` (không phải `mid - 1`) khi mid khả thi, để không bỏ lỡ đáp án.
- Tổng số cửa hàng cần có thể lớn; trong C# nên cộng dồn bằng `long` cho an toàn.

### Bài nâng cao gợi ý

- [1011. Capacity To Ship Packages Within D Days](#p1011): cùng khuôn, nhưng hàm kiểm tra phải chia mảng thành các đoạn liên tiếp.
- [1760. Minimum Limit of Balls in a Bag](#p1760): gần như cùng bài, số thao tác chia túi là `ceil(q / x) - 1`.
- [410. Split Array Largest Sum](#p0410): bản khó hơn của "cực tiểu hóa giá trị lớn nhất" trên các đoạn liên tiếp.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Greedy)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy)
- [1488. Avoid Flood in The City](11-tham-lam.md#p1488) (Array, Binary Search, Greedy)
- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy)
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671) (Array, Binary Search, Greedy)

---

## <a id="p2070"></a>2070. Most Beautiful Item for Each Query

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/most-beautiful-item-for-each-query/) · [Lời giải 4 ngôn ngữ](../../medium/2070-most-beautiful-item-for-each-query/) · **[▶ Xem hoạt hình](../../medium/2070-most-beautiful-item-for-each-query/animation.html)**

### Bài toán hỏi gì

Mỗi món hàng có giá và độ đẹp. Với mỗi truy vấn là một ngân sách, cho biết độ đẹp lớn nhất trong số các món có giá không vượt ngân sách đó (0 nếu không mua được món nào).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumBeauty(items: int[][], queries: int[]) → int[]`

```text
items = [[1, 2], [3, 2], [2, 4], [5, 6], [3, 5]]
queries = [1, 2, 3, 4, 5, 6]
→ [2, 4, 5, 5, 6, 6]

items = [[1, 2], [1, 2], [1, 3], [1, 4]], queries = [1]
→ [4]

items = [[10, 1000]], queries = [5]
→ [0]
```

### Giải thích ví dụ

Ngân sách 1 chỉ mua được món `[1, 2]`, độ đẹp 2. Ngân sách 2 mua thêm được món `[2, 4]` nên lên 4; ngân sách 3 và 4 có món `[3, 5]` nên là 5; ngân sách 5 và 6 mua được món `[5, 6]` nên là 6.

### Giới hạn

- `1 ≤ items.length, queries.length ≤ 10⁵`
- `items[i].length = 2`
- `1 ≤ price_i, beauty_i, queries[j] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn duyệt hết các món: O(n · q), tới 10^10 phép tính khi cả hai cỡ 10^5.
- **Câu hỏi then chốt:** tập món mua được với ngân sách `q` trông như thế nào? Nếu xếp các món theo giá tăng dần, tập đó luôn là một **tiền tố** của danh sách: mọi món rẻ hơn ngưỡng đứng trước mọi món đắt hơn.
- Truy vấn "giá trị lớn nhất trên một tiền tố" trả lời được bằng mảng **max tiền tố** tính sẵn: `best[i]` là độ đẹp lớn nhất trong `i + 1` món rẻ nhất.
- Còn lại chỉ là tìm độ dài tiền tố: số món có giá `≤ q`, chính là **cận trên (upper bound)** tìm bằng tìm kiếm nhị phân.
- Một cách tương đương là **xử lý offline**: sắp xếp cả truy vấn, dùng hai con trỏ quét song song. Tìm kiếm nhị phân thì không cần nhớ thứ tự ban đầu của truy vấn nên viết gọn hơn.

### Kiến thức cần có trước

- Sắp xếp mảng các cặp theo một khóa.
- Mảng max tiền tố (giống tổng tiền tố nhưng thay phép cộng bằng max).
- Tìm kiếm nhị phân dạng cận trên, như [35. Search Insert Position](#p0035) nhưng với `≤`.

### Ý tưởng và sơ đồ

Các món `[[1,2],[3,2],[2,4],[5,6],[3,5]]`, sau khi sắp xếp theo giá:

```mermaid
flowchart LR
    P1["giá 1, đẹp 2<br/>best = 2"] --> P2["giá 2, đẹp 4<br/>best = 4"]
    P2 --> P3["giá 3, đẹp 2<br/>best = 4"]
    P3 --> P4["giá 3, đẹp 5<br/>best = 5"]
    P4 --> P5["giá 5, đẹp 6<br/>best = 6"]
```

Trả lời một truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn q = 4"] --> U["Cận trên: số món có giá không vượt 4 là k = 4"]
    U --> K{"k = 0?"}
    K -- "Có" --> Z(["Trả 0"])
    K -- "Không" --> B(["Trả best[k - 1] = best[3] = 5"])
```

### Các bước giải

1. Sắp xếp các món theo giá tăng dần.
2. Tính `best[i] = max(best[i - 1], beauty[i])`.
3. Với mỗi truy vấn `q`, tìm `k` = vị trí đầu tiên có giá `> q` (bằng số món có giá `≤ q`).
4. Đáp án là `best[k - 1]` nếu `k > 0`, ngược lại 0.

### Độ phức tạp

- **Thời gian:** O((n + q) log n): sắp xếp O(n log n) và mỗi truy vấn một lần tìm kiếm nhị phân.
- **Bộ nhớ:** O(n) cho mảng đã sắp xếp và mảng `best`.

### Sau bài này bạn nên biết

- **"Mọi phần tử có khóa ≤ ngưỡng"** sau khi sắp xếp là một tiền tố, nên mọi thống kê trên nó (tổng, max, đếm) đều tính sẵn được.
- Phân biệt cận dưới và cận trên: ở đây cần cận trên vì món có giá **bằng** ngân sách vẫn mua được.
- Đừng quên trường hợp không có món nào đủ rẻ: trả 0, không truy cập `best[-1]`.
- Kỹ thuật xử lý truy vấn offline (sắp xếp truy vấn cùng dữ liệu) là phương án mạnh hơn khi điều kiện phức tạp hơn một ngưỡng đơn.

### Bài nâng cao gợi ý

- [2054. Two Best Non-Overlapping Events](17-sap-xep-heap-chia-de-tri.md#p2054): sắp xếp theo thời gian, max hậu tố và tìm kiếm nhị phân để ghép hai sự kiện.
- [1847. Closest Room](17-sap-xep-heap-chia-de-tri.md#p1847): truy vấn offline, sắp xếp truy vấn theo ngưỡng rồi thêm dần phần tử vào cấu trúc có thứ tự.
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251): trả lời nhiều truy vấn thời điểm bằng hai mảng đã sắp xếp và tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Sorting)
- [436. Find Right Interval](#p0436) (Array, Binary Search, Sorting)

---

## <a id="p2071"></a>2071. Maximum Number of Tasks You Can Assign

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Binary Search, Greedy, Queue, Sorting, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-tasks-you-can-assign/) · [Lời giải 4 ngôn ngữ](../../hard/2071-maximum-number-of-tasks-you-can-assign/) · **[▶ Xem hoạt hình](../../hard/2071-maximum-number-of-tasks-you-can-assign/animation.html)**

### Bài toán hỏi gì

Có các công việc, mỗi việc đòi một sức mạnh tối thiểu, và các công nhân với sức mạnh riêng; mỗi người làm tối đa một việc. Có một số viên thuốc, mỗi viên tăng thêm một lượng cố định cho đúng một người. Hỏi làm được nhiều nhất bao nhiêu việc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxTaskAssign(tasks: int[], workers: int[], pills: int, strength: int) → int`

```text
tasks = [3, 2, 1], workers = [0, 3, 3], pills = 1, strength = 1
→ 3

tasks = [5, 4], workers = [0, 0, 0], pills = 1, strength = 5
→ 1

tasks = [10, 15, 30]
workers = [0, 10, 10, 10, 10]
pills = 3
strength = 10
→ 2
```

### Giải thích ví dụ

Cho người có sức 0 uống viên thuốc duy nhất, sức thành `0 + 1 = 1`, đủ làm việc đòi 1. Hai người có sức 3 làm việc đòi 3 và việc đòi 2. Cả 3 việc đều xong.

### Giới hạn

- `n = tasks.length`
- `m = workers.length`
- `1 ≤ n, m ≤ 5·10⁴`
- `0 ≤ pills ≤ m`
- `0 ≤ tasks[i], workers[j], strength ≤ 10⁹`

### Cách nghĩ

- **Tối ưu trực tiếp rất rối:** ai uống thuốc, ai nhận việc nào, các lựa chọn đan xen nhau. Đây là bài ghép cặp, nhưng thuật toán ghép cặp tổng quát thì quá nặng.
- **Đổi câu hỏi "bao nhiêu" thành "có làm được k việc không?"** Nếu làm được k việc thì cách dễ nhất chắc chắn là làm **k việc dễ nhất** bằng **k người khỏe nhất** (đổi việc khó lấy việc dễ hơn, hay người yếu lấy người khỏe hơn, không bao giờ làm hỏng phương án). Và làm được k thì làm được k - 1. Có tính đơn điệu, nên **tìm kiếm nhị phân trên k**.
- **Kiểm tra một k cố định bằng tham lam.** Xét k người từ yếu đến khỏe. Với người `w`, gom vào một hàng đợi hai đầu (deque) mọi việc trong k việc dễ nhất mà `w` làm được *nếu có thuốc* (`việc ≤ w + strength`). Vì người sau khỏe hơn, deque chỉ được nối thêm ở cuối và luôn tăng dần.
  - Nếu việc dễ nhất trong deque **không cần thuốc** (`≤ w`): giao việc đó. Một người tự làm được thì nên nhận việc dễ nhất, vì mọi người sau đều khỏe hơn và sẽ xử lý được phần còn lại.
  - Nếu ngay việc dễ nhất cũng cần thuốc: buộc phải dùng một viên. Khi đã uống thuốc, hãy nhận **việc khó nhất** còn với tới (cuối deque), để dành việc dễ cho người sau.
  - Deque rỗng hoặc hết thuốc thì k không khả thi.
- Đây là lý do bài có cả tag "Monotonic Queue": deque luôn tăng dần và chỉ bị lấy ra ở hai đầu.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án (dạng tìm giá trị lớn nhất thỏa điều kiện, `mid = (lo + hi + 1) / 2`).
- Lập luận tham lam bằng "đổi chỗ" (exchange argument).
- Hàng đợi hai đầu và hai con trỏ trên mảng đã sắp xếp.

### Ý tưởng và sơ đồ

Khung tổng thể: tìm kiếm nhị phân bao ngoài, kiểm tra tham lam bên trong.

```mermaid
flowchart TD
    S["Sắp xếp tasks và workers"] --> BS["Tìm kiếm nhị phân k trong 0..min(n, m)"]
    BS --> C{"can(k)?<br/>k việc dễ nhất, k người khỏe nhất"}
    C -- "Được" --> UP["lo = k, thử lớn hơn"]
    C -- "Không" --> DN["hi = k - 1"]
    UP --> BS
    DN --> BS
```

Quyết định cho từng người trong hàm kiểm tra:

```mermaid
flowchart TD
    W["Người w (từ yếu đến khỏe)"] --> P["Thêm vào cuối deque mọi việc có độ khó không vượt w + strength"]
    P --> E{"Deque rỗng?"}
    E -- "Có" --> F(["k không khả thi"])
    E -- "Không" --> D{"Đầu deque không vượt w?"}
    D -- "Có" --> T1["Lấy ĐẦU: việc dễ nhất, không tốn thuốc"]
    D -- "Không" --> PL{"Còn thuốc?"}
    PL -- "Không" --> F
    PL -- "Có" --> T2["Dùng 1 viên, lấy CUỐI: việc khó nhất với tới"]
```

Ví dụ `tasks = [5, 9, 8, 5, 9]`, `workers = [1, 6, 4, 2, 6]`, 1 viên thuốc, strength 5. Thử k = 3: việc `[5, 5, 8]`, người `[4, 6, 6]`. Người 4 với tới cả ba việc, nhưng việc dễ nhất 5 vẫn cần thuốc, nên uống thuốc và lấy việc khó nhất 8. Hai người 6 lần lượt nhận hai việc 5. Khả thi. Thử k = 4 thì thất bại vì thiếu thuốc, nên đáp án là 3.

### Các bước giải

1. Sắp xếp `tasks` và `workers` tăng dần.
2. Tìm kiếm nhị phân `k` trong `[0, min(n, m)]`, giữ giá trị lớn nhất mà `can(k)` đúng.
3. `can(k)`: con trỏ `t` trên `tasks[0..k)`, deque rỗng, `left = pills`. Duyệt `w` trong `workers[m-k..m)`:
   - Đẩy `tasks[t]` vào cuối deque khi `t < k` và `tasks[t] ≤ w + strength`.
   - Deque rỗng thì trả false. Đầu deque `≤ w` thì bỏ đầu. Ngược lại nếu `left == 0` thì trả false, không thì `left--` và bỏ cuối.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log n + m log m) cho sắp xếp, cộng O((n + m) log min(n, m)) cho tìm kiếm nhị phân với mỗi lần kiểm tra tuyến tính.
- **Bộ nhớ:** O(n + m) cho bản sao đã sắp xếp và deque.

### Sau bài này bạn nên biết

- **"Tối đa bao nhiêu" thường đổi được thành "làm được k không"** khi có tính đơn điệu; khi đó chỉ cần chọn đúng k phần tử "dễ nhất" để kiểm tra.
- Tham lam hai nhánh rất đáng nhớ: không cần trợ giúp thì nhận việc dễ nhất, phải dùng trợ giúp thì nhận việc khó nhất có thể. Mỗi nhánh đều được chứng minh bằng lập luận đổi chỗ.
- Thử người theo thứ tự **từ yếu đến khỏe** là then chốt: người yếu có ít lựa chọn nhất nên phải được quyết định trước.
- Trong C#, `w + strength` có thể tới 2·10^9, vượt `int`; hãy cộng bằng `long`.

### Bài nâng cao gợi ý

- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826): ghép công nhân với việc sau khi sắp xếp, phiên bản không có thuốc.
- [881. Boats to Save People](02-hai-con-tro.md#p0881): tham lam hai con trỏ trên mảng đã sắp xếp, ghép phần tử nặng nhất với nhẹ nhất.
- [2141. Maximum Running Time of N Computers](#p2141): tìm kiếm nhị phân trên đáp án với hàm kiểm tra tham lam.
- [1011. Capacity To Ship Packages Within D Days](#p1011): bài nhập môn của mẫu tìm kiếm nhị phân trên đáp án.

### Bài liên quan (cùng tag)

- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2576. Find the Maximum Number of Marked Indices](11-tham-lam.md#p2576) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3534. Path Existence Queries in a Graph II](#p3534) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3633. Earliest Finish Time for Land and Water Rides I](02-hai-con-tro.md#p3633) (Array, Binary Search, Greedy, Sorting, Two Pointers)

---

## <a id="p2111"></a>2111. Minimum Operations to Make the Array K-Increasing

**Độ khó:** Khó · **Tag:** Array, Binary Search, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/) · [Lời giải 4 ngôn ngữ](../../hard/2111-minimum-operations-to-make-the-array-k-increasing/) · **[▶ Xem hoạt hình](../../hard/2111-minimum-operations-to-make-the-array-k-increasing/animation.html)**

### Bài toán hỏi gì

Một mảng gọi là "k-tăng" nếu mỗi phần tử không lớn hơn phần tử đứng sau nó `k` vị trí. Mỗi thao tác được thay một phần tử bằng số nguyên dương bất kỳ. Tìm số thao tác ít nhất để mảng thành k-tăng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kIncreasing(arr: int[], k: int) → int`

```text
arr = [5, 4, 3, 2, 1], k = 1
→ 4

arr = [4, 1, 5, 2, 6, 2], k = 2
→ 0

arr = [4, 1, 5, 2, 6, 2], k = 3
→ 2
```

### Giải thích ví dụ

Với `k = 1`, mảng phải không giảm. Dãy `5, 4, 3, 2, 1` giảm liên tục nên không thể giữ nguyên hai phần tử nào cùng lúc: giữ tối đa một số và thay 4 số còn lại, chẳng hạn thành `[5, 5, 5, 5, 5]`.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁵`
- `1 ≤ arr[i], k ≤ arr.length`

### Cách nghĩ

- **Bước 1, tách bài:** điều kiện chỉ nối các chỉ số cách nhau đúng `k`. Vậy mảng tách thành `k` **dãy độc lập**: chỉ số `r, r + k, r + 2k, ...` với mỗi `r < k`. Mỗi dãy phải thành **không giảm**, và việc sửa dãy này không ảnh hưởng dãy kia. Đáp án là tổng chi phí của từng dãy.
- **Bước 2, đổi "sửa ít nhất" thành "giữ nhiều nhất":** các phần tử không bị sửa phải tự chúng đã tạo thành một **dãy con không giảm**. Ngược lại, mọi dãy con không giảm đều giữ lại được, vì các phần tử bị sửa có thể gán giá trị kẹp giữa hai hàng xóm được giữ (đề cho phép số nguyên dương bất kỳ, và các giá trị bằng nhau được phép). Nên chi phí của một dãy = độ dài − **dãy con không giảm dài nhất**.
- **Bước 3, tính nhanh:** dãy con tăng dài nhất bằng DP O(m²) là quá chậm với n tới 10^5. Dùng kỹ thuật **patience sorting**: giữ mảng `tails`, `tails[L]` là giá trị cuối nhỏ nhất có thể của một dãy con độ dài `L + 1`; mỗi phần tử mới tìm chỗ bằng tìm kiếm nhị phân.
- **Bẫy:** vì cho phép **bằng nhau**, phải tìm vị trí đầu tiên có `tails` **lớn hơn ngặt** `x` (upper bound). Nếu dùng lower bound như bài tăng ngặt, dãy `[2, 2, 2]` sẽ chỉ được tính độ dài 1.

### Kiến thức cần có trước

- Dãy con tăng dài nhất bằng patience sorting, bài [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300).
- Tìm kiếm nhị phân lower bound và upper bound.
- Ý tưởng "tách bài toán thành các phần độc lập" khi ràng buộc chỉ nối một số chỉ số với nhau.

### Ý tưởng và sơ đồ

Ví dụ `arr = [4, 1, 5, 2, 6, 2]`, `k = 3`: ba dãy độc lập.

```mermaid
flowchart LR
    A["arr = 4 1 5 2 6 2"] --> C0["r=0: chỉ số 0, 3 → [4, 2]<br/>dài nhất 1, sửa 1"]
    A --> C1["r=1: chỉ số 1, 4 → [1, 6]<br/>dài nhất 2, sửa 0"]
    A --> C2["r=2: chỉ số 2, 5 → [5, 2]<br/>dài nhất 1, sửa 1"]
    C0 --> S(["Tổng: 2 thao tác"])
    C1 --> S
    C2 --> S
```

Cập nhật `tails` cho dãy `[2, 2, 1, 2, 2]` (k = 1):

```mermaid
flowchart TD
    A["x=2: tails = [2]"] --> B["x=2: upper bound = 1 → tails = [2, 2]"]
    B --> C["x=1: upper bound = 0 → tails = [1, 2]"]
    C --> D["x=2: upper bound = 2 → tails = [1, 2, 2]"]
    D --> E["x=2: upper bound = 3 → tails = [1, 2, 2, 2]"]
    E --> R(["dài nhất 4, sửa 5 − 4 = 1"])
```

### Các bước giải

1. Với mỗi `start` từ 0 đến `k − 1`, duyệt dãy `start, start + k, ...`.
2. Với mỗi giá trị `x`: tìm vị trí đầu tiên trong `tails` có giá trị `> x`; thay bằng `x`, hoặc nối `x` vào cuối nếu không có.
3. Cộng `độ dài dãy − len(tails)` vào đáp án.

### Độ phức tạp

- **Thời gian:** O(n log(n/k)): mỗi phần tử được đặt một lần với một lần tìm kiếm nhị phân trên dãy dài khoảng n/k.
- **Bộ nhớ:** O(n/k) cho `tails`.

### Sau bài này bạn nên biết

- Khi ràng buộc chỉ nối các chỉ số cách nhau cố định, hãy **tách thành các dãy con độc lập**.
- "Sửa ít nhất để có thứ tự" = độ dài − "giữ được nhiều nhất" = độ dài − dãy con có thứ tự dài nhất.
- Không giảm dùng **upper bound**, tăng ngặt dùng **lower bound**; nhầm hai cái là sai với phần tử trùng.
- `tails` không phải là một dãy con thực sự; nó chỉ cho đúng **độ dài**.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): nền tảng patience sorting.
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): LIS hai chiều, cần sắp xếp khéo để tránh phần tử bằng nhau.
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671): "xoá ít nhất" quy về LIS từ hai phía.
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673): đếm số dãy con dài nhất, cần DP thay cho patience sorting.

### Bài liên quan (cùng tag)

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300) (Array, Binary Search, Longest Increasing Subsequence)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Longest Increasing Subsequence)
- [1187. Make Array Strictly Increasing](10-quy-hoach-dong.md#p1187) (Array, Binary Search, Longest Increasing Subsequence)
- [1713. Minimum Operations to Make a Subsequence](#p1713) (Array, Binary Search, Longest Increasing Subsequence)
- [1964. Find the Longest Valid Obstacle Course at Each Position](#p1964) (Array, Binary Search, Longest Increasing Subsequence)
- [3288. Length of the Longest Increasing Path](#p3288) (Array, Binary Search, Longest Increasing Subsequence)

---

## <a id="p2141"></a>2141. Maximum Running Time of N Computers

**Độ khó:** Khó · **Tag:** Array, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-running-time-of-n-computers/) · [Lời giải 4 ngôn ngữ](../../hard/2141-maximum-running-time-of-n-computers/) · **[▶ Xem hoạt hình](../../hard/2141-maximum-running-time-of-n-computers/animation.html)**

### Bài toán hỏi gì

Có `n` máy tính và một số pin với dung lượng khác nhau. Mỗi phút, mỗi máy cần đúng một pin đang chạy; được tháo lắp pin giữa các máy tuỳ ý (không mất thời gian), nhưng một pin không thể chạy hai máy cùng lúc. Hỏi cả `n` máy chạy đồng thời được lâu nhất bao nhiêu phút.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxRunTime(n: int, batteries: int[]) → int`

```text
n = 2, batteries = [3, 3, 3]
→ 4

n = 2, batteries = [1, 1, 1, 1]
→ 2

n = 1, batteries = [5]
→ 5
```

### Giải thích ví dụ

Máy thứ nhất dùng pin A trong phút 1 đến 3 rồi pin C ở phút 4; máy thứ hai dùng pin C ở phút 1 rồi pin B trong phút 2 đến 4. Pin C chỉ chạy 2 phút, không lúc nào nuôi hai máy cùng lúc. Chạy 5 phút cần `2 × 5 = 10` đơn vị, vượt quá tổng dung lượng 9.

### Giới hạn

- `1 ≤ n ≤ batteries.length ≤ 10⁵`
- `1 ≤ batteries[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng phút, mỗi phút chọn `n` pin còn nhiều nhất. Đúng nhưng số phút có thể tới 10^14, quá chậm.
- **Câu hỏi đảo ngược:** thay vì hỏi "chạy được bao lâu", hỏi "**chạy được T phút không?**". Một pin dung lượng `b` đóng góp tối đa `min(b, T)` phút, vì nó không thể chạy hai máy cùng lúc. Có thể chứng minh: chạy được T phút khi và chỉ khi `sum(min(b, T)) >= n * T`. Điều kiện này đơn điệu theo T, nên tìm kiếm nhị phân được.
- **Nhìn sâu hơn, có lời giải tham lam:** nếu mọi pin đều nhỏ hơn hoặc bằng "phần chia đều" `total / n`, thì nhờ tháo lắp tự do ta gộp tất cả thành một bể năng lượng chung và đạt đúng `total / n`. Chỉ pin **quá to** mới gây lãng phí: phần vượt quá thời gian chạy là vô dụng. Pin to như vậy nên dành riêng cho một máy suốt cả thời gian; bỏ pin đó và máy đó ra, ta được bài toán nhỏ hơn cùng dạng.
- Vì phần chia đều chỉ giảm dần khi loại pin to, ta xét pin từ lớn xuống nhỏ, nên sắp xếp trước.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án, xem [875. Koko Eating Bananas](#p0875).
- Lập luận tham lam bằng "trao đổi": vì sao dành riêng pin to cho một máy không làm kết quả tệ đi.
- Tổng có thể tới 10^14: C# dùng `long`, JavaScript vẫn chính xác vì nhỏ hơn 2^53.

### Ý tưởng và sơ đồ

Vòng lặp tham lam:

```mermaid
flowchart TD
    S["Sắp xếp pin, total = tổng"] --> Q{"Pin lớn nhất > total / n ?"}
    Q -- "Có" --> R["Dành riêng cho 1 máy:<br/>total -= pin đó, n -= 1"]
    R --> Q
    Q -- "Không" --> A(["Đáp án = total / n"])
```

Lần vết với `n = 3`, pin `[3, 5, 10, 10]`:

```mermaid
flowchart LR
    A["total = 28, n = 3<br/>chia đều 9, pin 10 > 9"] --> B["total = 18, n = 2<br/>chia đều 9, pin 10 > 9"]
    B --> C["total = 8, n = 1<br/>chia đều 8, pin 5 ≤ 8"]
    C --> D(["Đáp án 8"])
```

Hai pin 10 mỗi pin nuôi một máy; máy thứ ba dùng pin 3 rồi pin 5, tổng 8 phút. Hai máy kia có thể chạy 10 phút nhưng cả ba chỉ cùng chạy được 8.

### Các bước giải

1. Sắp xếp pin tăng dần, tính `total`.
2. Trong khi pin lớn nhất còn lại lớn hơn `total / n` (chia nguyên): trừ nó khỏi `total`, giảm `n`, bỏ pin đó.
3. Trả về `total / n`.

### Độ phức tạp

- **Thời gian:** O(m log m) cho việc sắp xếp, vòng lặp chỉ O(m).
- **Bộ nhớ:** O(m) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- "Tìm giá trị lớn nhất thoả điều kiện đơn điệu" gợi ý ngay **tìm kiếm nhị phân trên đáp án**; hàm kiểm tra ở đây là `sum(min(b, T)) >= n * T`.
- Khi tài nguyên chia sẻ tự do, câu trả lời thường là **trung bình**, trừ khi có phần tử "ngoại lai" vượt trung bình; xử lý riêng các phần tử đó.
- Cẩn thận tràn số khi nhân `n * T` hoặc cộng dung lượng.

### Bài nâng cao gợi ý

- [1011. Capacity To Ship Packages Within D Days](#p1011): tìm kiếm nhị phân trên đáp án với hàm kiểm tra tham lam.
- [410. Split Array Largest Sum](#p0410): cùng khung tìm kiếm nhị phân, khó hơn ở chỗ phải chia đoạn liên tiếp.
- [2187. Minimum Time to Complete Trips](#p2187): kiểm tra một mốc thời gian bằng tổng đóng góp của từng phần tử.

### Bài liên quan (cùng tag)

- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy, Sorting)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Sorting)
- [2071. Maximum Number of Tasks You Can Assign](#p2071) (Array, Binary Search, Greedy, Sorting)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Sorting)

---

## <a id="p2187"></a>2187. Minimum Time to Complete Trips

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-complete-trips/) · [Lời giải 4 ngôn ngữ](../../medium/2187-minimum-time-to-complete-trips/) · **[▶ Xem hoạt hình](../../medium/2187-minimum-time-to-complete-trips/animation.html)**

### Bài toán hỏi gì

Mỗi xe buýt mất một khoảng thời gian cố định cho mỗi chuyến, các xe chạy song song và chạy liên tục. Tìm thời điểm sớm nhất mà **tổng số chuyến** cả đội xe hoàn thành đạt ít nhất một con số cho trước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumTime(time: int[], totalTrips: int) → int`

```text
time = [1, 2, 3], totalTrips = 5
→ 3

time = [2], totalTrips = 1
→ 2

time = [5, 10, 10], totalTrips = 9
→ 25
```

### Giải thích ví dụ

Đến thời điểm 3, xe thứ nhất chạy được 3 chuyến, xe thứ hai 1 chuyến, xe thứ ba 1 chuyến, vừa đủ 5. Ở thời điểm 2 mới có `2 + 1 + 0 = 3` chuyến, chưa đủ.

### Giới hạn

- `1 ≤ time.length ≤ 10⁵`
- `1 ≤ time[i], totalTrips ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** tăng thời gian từng đơn vị một cho đến khi đủ chuyến. Đáp án có thể lên tới 10¹⁴, không thể đếm từng giây.
- **Đảo câu hỏi:** thay vì "cần bao lâu?", hỏi "**cho trước thời gian `t`, có đủ chuyến không?**". Câu hỏi này dễ: xe `i` chạy được `t // time[i]` chuyến, cộng lại là xong, O(n).
- **Tính đơn điệu:** nếu đủ chuyến ở thời điểm `t` thì chắc chắn cũng đủ ở mọi thời điểm sau `t`. Câu trả lời có dạng `sai, sai, ..., sai, đúng, đúng, ...`. Đây chính xác là điều kiện để **tìm kiếm nhị phân trên đáp án**: tìm điểm chuyển từ sai sang đúng.
- **Chọn biên:** `lo = 1`; `hi = min(time) × totalTrips`, vì riêng chiếc xe nhanh nhất đã chạy đủ số chuyến trong thời gian đó, nên đáp án không thể lớn hơn.
- **Chi tiết tràn số:** tổng số chuyến ở thời điểm lớn có thể khổng lồ; dừng cộng ngay khi đã đạt `totalTrips`.

### Kiến thức cần có trước

- Tìm kiếm nhị phân dạng "tìm giá trị nhỏ nhất thỏa điều kiện" (xem [35. Search Insert Position](#p0035)).
- Chia nguyên để đếm số chuyến trong một khoảng thời gian.

### Ý tưởng và sơ đồ

Ví dụ `time = [1, 2, 3]`, cần 5 chuyến. Số chuyến theo thời gian:

```mermaid
flowchart LR
    T1["t = 1<br/>1 + 0 + 0 = 1<br/>thiếu"] --> T2["t = 2<br/>2 + 1 + 0 = 3<br/>thiếu"]
    T2 --> T3["t = 3<br/>3 + 1 + 1 = 5<br/>đủ"]
    T3 --> T4["t = 4<br/>4 + 2 + 1 = 7<br/>đủ"]
    T3 --> R(["Điểm chuyển: đáp án 3"])
```

Vòng tìm kiếm nhị phân:

```mermaid
flowchart TD
    S["lo = 1, hi = min(time) × totalTrips"] --> Q{"lo < hi?"}
    Q -- "Không" --> OUT(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi) // 2<br/>đếm chuyến, dừng sớm khi đủ"]
    M --> E{"Đủ chuyến tại mid?"}
    E -- "Đủ" --> H["hi = mid"] --> Q
    E -- "Thiếu" --> L["lo = mid + 1"] --> Q
```

### Các bước giải

1. Đặt `lo = 1`, `hi = min(time) * totalTrips`.
2. Trong khi `lo < hi`: lấy `mid`; nếu tổng `mid // time[i]` đạt `totalTrips` thì `hi = mid`, ngược lại `lo = mid + 1`.
3. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log(min(time) · totalTrips)), khoảng 47 vòng, mỗi vòng O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **tìm kiếm nhị phân trên đáp án**: khi "kiểm tra một đáp án" dễ hơn "tìm đáp án" và việc kiểm tra có tính đơn điệu.
- Biên trên nên là một đáp án **chắc chắn hợp lệ** mà dễ tính; biên càng chặt càng ít vòng nhưng đúng là quan trọng nhất.
- Cẩn thận tràn số: đáp án và tích ở biên trên cần `long` trong C#; dừng cộng sớm để tổng không phình to.
- Viết điều kiện vòng lặp `lo < hi` với `hi = mid` / `lo = mid + 1` để tránh lặp vô hạn.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): tìm tốc độ nhỏ nhất, kiểm tra bằng tổng các phép chia làm tròn lên.
- [1011. Capacity To Ship Packages Within D Days](#p1011): tìm sức chứa nhỏ nhất, kiểm tra bằng mô phỏng tham lam.
- [1482. Minimum Number of Days to Make m Bouquets](#p1482): tìm số ngày nhỏ nhất, kiểm tra bằng đếm đoạn liên tiếp.
- [2064. Minimized Maximum of Products Distributed to Any Store](#p2064): cùng khuôn mẫu, cực tiểu hóa giá trị lớn nhất.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p2226"></a>2226. Maximum Candies Allocated to K Children

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-candies-allocated-to-k-children/) · [Lời giải 4 ngôn ngữ](../../medium/2226-maximum-candies-allocated-to-k-children/) · **[▶ Xem hoạt hình](../../medium/2226-maximum-candies-allocated-to-k-children/animation.html)**

### Bài toán hỏi gì

Có nhiều đống kẹo; mỗi đống có thể chia nhỏ thành các đống con nhưng không được gộp hai đống. Phải phát cho `k` em mỗi em đúng một đống con có cùng số kẹo. Tìm số kẹo lớn nhất mỗi em có thể nhận (0 nếu không làm được).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumCandies(candies: int[], k: int) → int`

```text
candies = [5, 8, 6], k = 3
→ 5

candies = [2, 5], k = 11
→ 0

candies = [1], k = 1
→ 1
```

### Giải thích ví dụ

Giữ nguyên đống `5`, tách `8` thành `5 + 3` và `6` thành `5 + 1`: có đủ ba đống 5 viên cho ba em. Nếu mỗi em 6 viên thì chỉ đống `8` và đống `6` tạo được một phần, mới đủ cho 2 em.

### Giới hạn

- `1 ≤ candies.length ≤ 10⁵`
- `1 ≤ candies[i] ≤ 10⁷`
- `1 ≤ k ≤ 10¹²`

### Cách nghĩ

- **Ngây thơ:** thử mọi kích thước `x` từ lớn nhất xuống 1, mỗi lần kiểm tra đủ `k` phần không. Kích thước có thể tới 10⁷, nhân với n = 10⁵ đống: quá chậm.
- **Câu hỏi kiểm tra dễ:** nếu cố định kích thước `x`, đống `c` cho được `c / x` phần (chia nguyên). Vậy `x` khả thi khi và chỉ khi `Σ c / x ≥ k`. Kiểm tra mất O(n).
- **Tính đơn điệu:** khi `x` tăng, mỗi `c / x` chỉ giảm hoặc giữ nguyên, nên tổng số phần cũng giảm. Nếu `x` khả thi thì mọi kích thước nhỏ hơn cũng khả thi. Các giá trị khả thi tạo thành một đoạn `[0, đáp án]`.
- Đơn điệu + kiểm tra nhanh là dấu hiệu của **tìm kiếm nhị phân trên đáp án**: tìm giá trị khả thi lớn nhất trong `[0, max(candies)]`.
- Chú ý `k` tới 10¹², nên tổng số phần phải dùng số 64 bit, hoặc dừng sớm ngay khi đếm đủ `k`.

### Kiến thức cần có trước

- Tìm kiếm nhị phân, như [35. Search Insert Position](#p0035) hay [69. Sqrt(x)](#p0069).
- Mẫu "tìm giá trị lớn nhất thoả điều kiện đơn điệu" và cách tránh vòng lặp vô hạn khi làm tròn lên.

### Ý tưởng và sơ đồ

Ví dụ `candies = [5, 8, 6]`, `k = 3`:

```mermaid
flowchart TD
    S["lo = 0, hi = 8"] --> A["mid = 4: 1+2+1 = 4 ≥ 3<br/>khả thi → lo = 4"]
    A --> B["mid = 6: 0+1+1 = 2 < 3<br/>không → hi = 5"]
    B --> C["mid = 5: 1+1+1 = 3 ≥ 3<br/>khả thi → lo = 5"]
    C --> R(["lo = hi = 5"])
```

Vì sao tìm kiếm nhị phân dùng được:

```mermaid
flowchart LR
    X1["x = 1..5<br/>đủ k phần"] -- "ranh giới" --> X2["x = 6..8<br/>không đủ"]
```

### Các bước giải

1. `lo = 0`, `hi = max(candies)`.
2. Khi `lo < hi`: `mid = (lo + hi + 1) / 2` (làm tròn lên).
3. Đếm `Σ c / mid`; nếu `≥ k` thì `lo = mid`, ngược lại `hi = mid - 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log M), với `M` là đống lớn nhất.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Tìm giá trị lớn nhất/nhỏ nhất sao cho điều kiện thoả" + điều kiện đơn điệu ⇒ **tìm kiếm nhị phân trên đáp án**.
- Khi tìm giá trị khả thi **lớn nhất** với `lo = mid`, phải làm tròn `mid` lên, nếu không vòng lặp có thể kẹt.
- Bắt đầu `lo = 0` giúp tránh chia cho 0 (ta không bao giờ kiểm tra `mid = 0`) và tự xử lý trường hợp không đủ kẹo.
- Coi chừng tràn số khi cộng dồn với `k` cỡ 10¹².

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): tìm tốc độ nhỏ nhất, cùng kiểu kiểm tra bằng phép chia làm tròn.
- [1011. Capacity To Ship Packages Within D Days](#p1011): tìm sức chứa nhỏ nhất, kiểm tra bằng tham lam.
- [410. Split Array Largest Sum](#p0410): tối thiểu hoá tổng lớn nhất khi chia mảng, bản khó của mẫu này.
- [1482. Minimum Number of Days to Make m Bouquets](#p1482): tìm kiếm nhị phân theo ngày với kiểm tra đếm đoạn liên tiếp.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p2300"></a>2300. Successful Pairs of Spells and Potions

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/successful-pairs-of-spells-and-potions/) · [Lời giải 4 ngôn ngữ](../../medium/2300-successful-pairs-of-spells-and-potions/) · **[▶ Xem hoạt hình](../../medium/2300-successful-pairs-of-spells-and-potions/animation.html)**

### Bài toán hỏi gì

Có một danh sách sức mạnh câu thần chú và một danh sách sức mạnh lọ thuốc. Một cặp (thần chú, thuốc) thành công nếu tích hai sức mạnh đạt ít nhất `success`. Với mỗi câu thần chú, đếm số lọ thuốc ghép với nó thành công.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `successfulPairs(spells: int[], potions: int[], success: int) → int[]`

```text
spells = [5, 1, 3], potions = [1, 2, 3, 4, 5], success = 7
→ [4, 0, 3]

spells = [3, 1, 2], potions = [8, 5, 8], success = 16
→ [2, 0, 2]

spells = [1], potions = [1], success = 1
→ [1]
```

### Giải thích ví dụ

Thần chú `5` nhân với các lọ được `5, 10, 15, 20, 25`, có 4 tích đạt ít nhất 7. Thần chú `1` cho tích lớn nhất là 5 nên không có lọ nào. Thần chú `3` cho `3, 6, 9, 12, 15`, có 3 tích đạt.

### Giới hạn

- `n = spells.length`
- `m = potions.length`
- `1 ≤ n, m ≤ 10⁵`
- `1 ≤ spells[i], potions[i] ≤ 10⁵`
- `1 ≤ success ≤ 10¹⁰`

### Cách nghĩ

- **Ngây thơ:** với mỗi thần chú, duyệt mọi lọ thuốc: O(n·m), tới 10¹⁰ phép tính khi cả hai cỡ 10⁵. Quá chậm.
- **Quan sát đơn điệu:** cố định thần chú `s`, điều kiện `s · p ≥ success` **đơn điệu** theo `p`: một lọ đã đủ mạnh thì mọi lọ mạnh hơn cũng đủ. Vậy nếu **sắp xếp** các lọ thuốc, những lọ thành công luôn là một **đoạn cuối** của danh sách.
- Chỉ cần tìm **điểm bắt đầu** của đoạn cuối đó: lọ nhỏ nhất có `p ≥ ⌈success / s⌉`. Đây là bài toán **lower bound** kinh điển, giải bằng tìm kiếm nhị phân O(log m). Số lọ thành công là `m − chỉ số tìm được`.
- **Vì sao dùng ngưỡng thay vì tích?** `success` có thể tới 10¹⁰, vượt `int` 32 bit. Tính ngưỡng `(success + s − 1) / s` bằng số nguyên chỉ cần một phép chia, rồi so sánh với `p` nhỏ, tránh được cả tràn số lẫn sai số thực.
- **Cách khác:** sắp xếp cả thần chú, rồi dùng **hai con trỏ** (thần chú mạnh dần thì ngưỡng giảm dần). Cùng độ phức tạp, nhưng phải nhớ chỉ số gốc để trả kết quả đúng thứ tự.

### Kiến thức cần có trước

- Sắp xếp và tìm kiếm nhị phân dạng lower bound, như [35. Search Insert Position](#p0035) hay [34. Find First and Last Position of Element in Sorted Array](#p0034).
- Làm tròn lên khi chia số nguyên: `⌈a / b⌉ = (a + b − 1) // b` với `a, b > 0`.

### Ý tưởng và sơ đồ

Ví dụ `spells = [5, 1, 3]`, `potions = [1, 2, 3, 4, 5]` (đã sắp xếp), `success = 7`:

```mermaid
flowchart TD
    S5["s = 5: ngưỡng ⌈7/5⌉ = 2"] --> B5["lower bound của 2 → chỉ số 1"] --> R5(["5 − 1 = 4 lọ"])
    S1["s = 1: ngưỡng 7"] --> B1["không lọ nào ≥ 7 → chỉ số 5"] --> R1(["5 − 5 = 0 lọ"])
    S3["s = 3: ngưỡng ⌈7/3⌉ = 3"] --> B3["lower bound của 3 → chỉ số 2"] --> R3(["5 − 2 = 3 lọ"])
```

Tìm kiếm nhị phân lower bound (tìm chỉ số đầu tiên có `p[i] ≥ need`):

```mermaid
flowchart TD
    I["lo = 0, hi = m"] --> Q{"lo < hi?"}
    Q -- "Không" --> D(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi) / 2"]
    M --> C{"p[mid] < need?"}
    C -- "Có" --> U["lo = mid + 1"]
    C -- "Không" --> H["hi = mid"]
    U --> Q
    H --> Q
```

### Các bước giải

1. Sắp xếp `potions` (độ dài `m`).
2. Với mỗi thần chú `s`: `need = (success + s − 1) // s`.
3. Tìm kiếm nhị phân chỉ số đầu tiên có lọ thuốc `≥ need`; thêm `m − chỉ số` vào kết quả.
4. Trả về danh sách kết quả.

### Độ phức tạp

- **Thời gian:** O((n + m) log m): sắp xếp một lần, mỗi thần chú một lần tìm kiếm nhị phân.
- **Bộ nhớ:** O(m) cho bản sao đã sắp xếp (O(1) ngoài kết quả nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Điều kiện **đơn điệu** + dữ liệu **đã sắp xếp** = đếm bằng tìm kiếm nhị phân thay vì duyệt.
- Biến "tích ≥ ngưỡng" thành "phần tử ≥ ⌈ngưỡng / s⌉" để tránh tràn số; nhớ công thức làm tròn lên.
- Trong C#, `success` phải là `long`; trong JS số tới 10¹⁰ vẫn chính xác, nhưng dùng `Math.floor` khi chia.
- Lower bound (chỉ số đầu tiên `≥`) và upper bound (đầu tiên `>`) khác nhau đúng ở trường hợp bằng; ở đây tích **bằng** `success` vẫn tính là thành công.

### Bài nâng cao gợi ý

- [2389. Longest Subsequence With Limited Sum](#p2389): sắp xếp, tổng tiền tố rồi tìm kiếm nhị phân cho từng truy vấn.
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251): đếm bằng hai lần tìm kiếm nhị phân trên mảng đã sắp xếp.
- [1855. Maximum Distance Between a Pair of Values](02-hai-con-tro.md#p1855): hai con trỏ hoặc tìm kiếm nhị phân trên mảng đơn điệu.
- [1385. Find the Distance Value Between Two Arrays](#p1385): sắp xếp một mảng, tìm kiếm nhị phân cho từng phần tử mảng kia.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p2332"></a>2332. The Latest Time to Catch a Bus

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/the-latest-time-to-catch-a-bus/) · [Lời giải 4 ngôn ngữ](../../medium/2332-the-latest-time-to-catch-a-bus/) · **[▶ Xem hoạt hình](../../medium/2332-the-latest-time-to-catch-a-bus/animation.html)**

### Bài toán hỏi gì

Các xe buýt rời bến ở những thời điểm cho trước, mỗi xe chở tối đa `capacity` người; hành khách lên xe theo thứ tự đến, xe nhận người đến không muộn hơn giờ xe chạy cho tới khi đầy. Tìm thời điểm **muộn nhất** bạn có thể đến bến mà vẫn lên được một xe, với điều kiện không trùng thời điểm đến của bất kỳ hành khách nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `latestTimeCatchTheBus(buses: int[], passengers: int[], capacity: int) → int`

```text
buses = [10, 20], passengers = [2, 17, 18, 19], capacity = 2
→ 16

buses = [20, 30, 10]
passengers = [19, 13, 26, 4, 25, 11, 21]
capacity = 2
→ 20

buses = [3], passengers = [2, 4], capacity = 2
→ 3
```

### Giải thích ví dụ

Xe lúc 10 chở hành khách `2`. Xe lúc 20 có 2 chỗ: nếu bạn đến lúc 16 thì bạn và hành khách `17` lên xe. Các thời điểm 17, 18, 19 đều trùng với hành khách khác; đến lúc 20 thì hai người đến lúc 17 và 18 đã chiếm hết chỗ.

### Giới hạn

- `n = buses.length`
- `m = passengers.length`
- `1 ≤ n, m, capacity ≤ 10⁵`
- `2 ≤ buses[i], passengers[i] ≤ 10⁹`
- Các phần tử trong `buses` đôi một khác nhau
- Các phần tử trong `passengers` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử từng thời điểm `t` từ lớn xuống nhỏ, mỗi lần mô phỏng lại toàn bộ việc lên xe. Thời gian tới 10⁹ nên không thể thử hết.
- **Quan sát 1:** sau khi **sắp xếp**, việc lên xe là một mô phỏng tuyến tính với một con trỏ vào hàng hành khách. Ta biết chính xác ai lên xe nào.
- **Quan sát 2:** đến muộn nhất thì chỉ có thể là xe **cuối cùng**. Xét xe cuối:
  - Nếu xe cuối **còn chỗ**, đến đúng giờ xe chạy là lên được: ứng viên là giờ xe cuối.
  - Nếu xe cuối **đầy**, bạn phải chen trước người cuối cùng lên xe đó: đến đúng lúc người đó đến thì (nếu được phép) bạn đứng trước họ.
- **Quan sát 3:** ứng viên có thể trùng giờ của một hành khách. Khi đó lùi đi 1 đơn vị. Vì hành khách đã sắp xếp, các giờ trùng chỉ có thể là những người lên xe ngay trước đó trong hàng, nên chỉ cần lùi con trỏ song song. Đến sớm hơn chỉ giúp bạn đứng trước nhiều người hơn, nên giờ trống đầu tiên tìm được là hợp lệ.

### Kiến thức cần có trước

- Sắp xếp và mô phỏng với hai con trỏ (một chạy trên xe, một trên hành khách).
- Lập luận "chỉ xét trường hợp biên" (xe cuối) thay vì mọi khả năng.
- Bài tham lam xếp chỗ tương tự: [881. Boats to Save People](02-hai-con-tro.md#p0881).

### Ý tưởng và sơ đồ

Ví dụ `buses = [10, 20]`, `passengers = [2, 17, 18, 19]`, `capacity = 2`:

```mermaid
flowchart TD
    B1["Xe 10: nhận 2 → còn 1 chỗ<br/>17 đến muộn, dừng"] --> B2["Xe 20: nhận 17, 18 → đầy"]
    B2 --> C["Xe cuối đầy: ứng viên = giờ người cuối lên = 18"]
    C --> D1["18 trùng hành khách → lùi còn 17"]
    D1 --> D2["17 trùng hành khách → lùi còn 16"]
    D2 --> E(["16 trống → đáp án 16"])
```

Quyết định ứng viên và vòng lùi:

```mermaid
flowchart TD
    S["Mô phỏng xong, j = số người đã lên"] --> Q{"Xe cuối còn chỗ?"}
    Q -- "Có" --> A1["ans = giờ xe cuối"]
    Q -- "Không" --> A2["ans = passengers[j − 1]"]
    A1 --> L{"j > 0 và passengers[j − 1] == ans?"}
    A2 --> L
    L -- "Có" --> DEC["ans −= 1, j −= 1"] --> L
    L -- "Không" --> R(["Trả về ans"])
```

### Các bước giải

1. Sắp xếp `buses` và `passengers`.
2. Với mỗi xe, cho lên tối đa `capacity` người có giờ đến ≤ giờ xe chạy, tăng con trỏ `j`; ghi nhớ số chỗ còn trống của xe cuối.
3. Ứng viên: giờ xe cuối nếu còn chỗ, ngược lại `passengers[j − 1]`.
4. Trong khi `j > 0` và `passengers[j − 1]` bằng ứng viên: giảm ứng viên và `j`.
5. Trả về ứng viên.

### Độ phức tạp

- **Thời gian:** O(b log b + p log p) cho sắp xếp; mô phỏng và vòng lùi là tuyến tính.
- **Bộ nhớ:** O(1) bộ nhớ phụ ngoài sắp xếp tại chỗ.

### Sau bài này bạn nên biết

- Bài "muộn nhất / lớn nhất mà vẫn được" thường chỉ cần xét **trường hợp biên** (xe cuối, người cuối).
- Mô phỏng chính xác trước, rồi mới suy luận trên kết quả mô phỏng.
- Lỗi hay gặp: quên trường hợp xe cuối còn chỗ, hoặc quên rằng ứng viên có thể trùng **nhiều** hành khách liên tiếp.
- Hàng đợi theo thứ tự đến + sức chứa = hai con trỏ trên mảng đã sắp xếp.

### Bài nâng cao gợi ý

- [881. Boats to Save People](02-hai-con-tro.md#p0881): tham lam ghép người lên thuyền bằng hai con trỏ trên mảng đã sắp xếp.
- [2187. Minimum Time to Complete Trips](#p2187): tìm kiếm nhị phân trên thời gian, một cách khác để giải bài "thời điểm tối ưu".
- [1870. Minimum Speed to Arrive on Time](#p1870): tìm kiếm nhị phân trên đáp án kết hợp mô phỏng lịch trình.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p2389"></a>2389. Longest Subsequence With Limited Sum

**Độ khó:** Dễ · **Tag:** Array, Binary Search, Greedy, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-subsequence-with-limited-sum/) · [Lời giải 4 ngôn ngữ](../../easy/2389-longest-subsequence-with-limited-sum/) · **[▶ Xem hoạt hình](../../easy/2389-longest-subsequence-with-limited-sum/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên dương và nhiều truy vấn. Với mỗi truy vấn `q`, cần biết ta lấy được **nhiều phần tử nhất** là bao nhiêu (theo dạng dãy con) sao cho tổng các phần tử được lấy không vượt quá `q`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `answerQueries(nums: int[], queries: int[]) → int[]`

```text
nums = [4, 5, 2, 1], queries = [3, 10, 21]
→ [2, 3, 4]

nums = [2, 3, 4, 5], queries = [1]
→ [0]

nums = [3, 3, 3], queries = [2, 3, 5, 6, 9, 10]
→ [0, 1, 1, 2, 3, 3]
```

### Giải thích ví dụ

Với `q = 3` lấy được 2 phần tử `2 + 1 = 3`. Với `q = 10` lấy được 3 phần tử, ví dụ `4 + 2 + 1 = 7`; lấy cả bốn thì tổng là 12, vượt quá. Với `q = 21` thì lấy được cả 4 phần tử.

### Giới hạn

- `n = nums.length`
- `m = queries.length`
- `1 ≤ n, m ≤ 1000`
- `1 ≤ nums[i] ≤ 10⁶`, `0 ≤ queries[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, thử mọi tập con: O(2ⁿ). Hoàn toàn bất khả thi.
- **Quan sát 1: thứ tự không quan trọng.** Đề nói "dãy con", nhưng điều kiện chỉ dính tới **tổng**, mà tổng thì không phụ thuộc thứ tự. Vậy thực chất ta chọn một **tập con**, và được phép sắp xếp mảng thoải mái.
- **Quan sát 2: tham lam.** Muốn nhét được nhiều món nhất vào một "ngân sách", hãy lấy các món **rẻ nhất trước**. Nếu một lời giải tối ưu có chứa phần tử lớn `y` mà bỏ qua phần tử nhỏ hơn `x`, đổi `y` lấy `x` thì tổng giảm, số lượng giữ nguyên: không bao giờ tệ hơn.
- Vậy sau khi sắp xếp, lời giải tốt nhất gồm `k` phần tử luôn là `k` phần tử **đầu tiên**, có tổng là **tổng tiền tố** `prefix[k-1]`.
- **Quan sát 3: đơn điệu.** Các phần tử đều dương nên tổng tiền tố **tăng dần**. Câu hỏi "có bao nhiêu tổng tiền tố ≤ q" chính là **upper bound**, giải bằng tìm kiếm nhị phân O(log n) cho mỗi truy vấn.

### Kiến thức cần có trước

- Sắp xếp và tổng tiền tố.
- Tìm kiếm nhị phân dạng lower bound / upper bound, như [35. Search Insert Position](#p0035) hay [34. Find First and Last Position of Element in Sorted Array](#p0034).
- Lập luận tham lam bằng **đổi chỗ** (exchange argument).

### Ý tưởng và sơ đồ

Với `nums = [4, 5, 2, 1]`: sắp xếp thành `[1, 2, 4, 5]`, tổng tiền tố là `[1, 3, 7, 12]`.

```mermaid
flowchart LR
    A["nums = [4, 5, 2, 1]"] --> B["Sắp xếp<br/>[1, 2, 4, 5]"]
    B --> C["Tổng tiền tố<br/>[1, 3, 7, 12]"]
    C --> Q1["q = 3: tổng ≤ 3 là 1, 3<br/>→ 2 phần tử"]
    C --> Q2["q = 10: 1, 3, 7<br/>→ 3 phần tử"]
    C --> Q3["q = 21: cả bốn<br/>→ 4 phần tử"]
```

Tìm kiếm nhị phân upper bound: tìm chỉ số đầu tiên có tổng tiền tố **lớn hơn** `q`; chỉ số đó chính là số tổng tiền tố `≤ q`.

```mermaid
flowchart TD
    I["lo = 0, hi = n"] --> L{"lo < hi?"}
    L -- "Không" --> R(["Đáp án = lo"])
    L -- "Có" --> M["mid = (lo + hi) / 2"]
    M --> C{"prefix[mid] ≤ q?"}
    C -- "Có" --> U["lo = mid + 1"]
    C -- "Không" --> H["hi = mid"]
    U --> L
    H --> L
```

### Các bước giải

1. Sắp xếp `nums` tăng dần.
2. Dựng mảng tổng tiền tố `prefix[i] = nums[0] + ... + nums[i]`.
3. Với mỗi truy vấn `q`, tìm kiếm nhị phân chỉ số đầu tiên có `prefix[i] > q`; ghi chỉ số đó vào kết quả.
4. Trả về danh sách kết quả.

### Độ phức tạp

- **Thời gian:** O((n + m) log n): sắp xếp một lần, mỗi truy vấn một lần tìm kiếm nhị phân.
- **Bộ nhớ:** O(n) cho mảng tổng tiền tố.

### Sau bài này bạn nên biết

- Khi đề nói "dãy con" nhưng điều kiện chỉ phụ thuộc **tổng** (hay tích, max...), hãy tự hỏi: thứ tự có thật sự quan trọng không? Nếu không, cứ sắp xếp.
- Mẫu "**lấy nhiều nhất dưới một ngân sách**" → lấy rẻ nhất trước, rồi đếm bằng tổng tiền tố.
- Tổng tiền tố của số dương là dãy tăng: mọi câu hỏi "bao nhiêu phần đầu thỏa ngưỡng" đều trả lời được bằng tìm kiếm nhị phân.
- Phân biệt upper bound (`> q`) và lower bound (`≥ q`): ở đây tổng **bằng** `q` vẫn hợp lệ, nên dùng upper bound.
- Trong C#, tổng có thể tới 10⁹ (1000 phần tử × 10⁶), nên dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [2300. Successful Pairs of Spells and Potions](#p2300): cùng mẫu sắp xếp rồi tìm kiếm nhị phân cho từng truy vấn.
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838): sắp xếp, tổng tiền tố và cửa sổ trượt dưới một "ngân sách" thao tác.
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251): trả lời nhiều truy vấn bằng tìm kiếm nhị phân trên dữ liệu đã sắp xếp.

### Bài liên quan (cùng tag)

- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2448. Minimum Cost to Make Array Equal](#p2448) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [3413. Maximum Coins From K Consecutive Bags](03-cua-so-truot.md#p3413) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Greedy, Prefix Sum)

---

## <a id="p2439"></a>2439. Minimize Maximum of Array

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-maximum-of-array/) · [Lời giải 4 ngôn ngữ](../../medium/2439-minimize-maximum-of-array/) · **[▶ Xem hoạt hình](../../medium/2439-minimize-maximum-of-array/animation.html)**

### Bài toán hỏi gì

Có một mảng số nguyên không âm. Mỗi thao tác lấy một đơn vị từ một ô (không phải ô đầu) và chuyển sang ô ngay bên trái nó. Được làm bao nhiêu lần tùy ý; hãy làm cho **giá trị lớn nhất** của mảng nhỏ nhất có thể và trả về giá trị đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimizeArrayValue(nums: int[]) → int`

```text
nums = [3, 7, 1, 6]
→ 5

nums = [10, 1]
→ 10

nums = [0]
→ 0
```

### Giải thích ví dụ

Chuyển 2 đơn vị từ ô chứa 7 sang ô đầu được `[5, 5, 1, 6]`, rồi chuyển 1 đơn vị từ ô cuối sang trái được `[5, 5, 2, 5]`, lớn nhất là 5. Không thể thấp hơn, vì hai ô đầu có tổng 10 và đơn vị chỉ chuyển sang trái nên tổng này không giảm được.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng lần chuyển một đơn vị. Giá trị lên tới 10⁹ nên số thao tác khổng lồ, không khả thi.
- **Cách quen thuộc:** "làm cái lớn nhất nhỏ nhất" gợi ý **tìm kiếm nhị phân trên đáp án**: đoán ngưỡng `M`, rồi đi từ phải sang trái, đẩy phần vượt `M` sang ô bên trái; ô đầu tiên còn vượt thì `M` không đạt. Cách này đúng, O(n log max).
- **Câu hỏi then chốt:** đơn vị chỉ chạy **sang trái**. Vậy `i + 1` ô đầu tiên có thể nhận thêm, nhưng **không bao giờ mất** tổng `prefix[i]` của chúng. Dù làm gì, trong nhóm đó luôn có một ô chứa ít nhất `⌈prefix[i] / (i + 1)⌉`. Đây là một **cận dưới** cho mọi `i`.
- Cận dưới lớn nhất có đạt được không? Có: đi từ trái sang phải, ô nào vượt mức thì đẩy phần thừa sang trái, nơi các ô trước còn chỗ vì trung bình tiền tố của chúng không vượt mức. Do đó đáp án chính là **`max⌈prefix[i] / (i + 1)⌉`**, một lượt duyệt là xong.

### Kiến thức cần có trước

- Tổng tiền tố.
- Phép chia làm tròn lên với số nguyên: `⌈a / b⌉ = (a + b − 1) / b`.
- Tìm kiếm nhị phân trên đáp án (để so sánh), như [410. Split Array Largest Sum](#p0410).

### Ý tưởng và sơ đồ

Với `nums = [3, 7, 1, 6]`, tính trung bình làm tròn lên của từng tiền tố:

```mermaid
flowchart LR
    A["i = 0<br/>prefix = 3<br/>⌈3/1⌉ = 3"] --> B["i = 1<br/>prefix = 10<br/>⌈10/2⌉ = 5"]
    B --> C["i = 2<br/>prefix = 11<br/>⌈11/3⌉ = 4"]
    C --> D["i = 3<br/>prefix = 17<br/>⌈17/4⌉ = 5"]
    D --> R(["Đáp án = max = 5"])
```

Vì sao cận dưới cũng là đáp án: hình dung các ô như các cột nước chỉ được đổ sang trái.

```mermaid
flowchart TD
    P["Nhóm i + 1 ô đầu<br/>giữ nguyên tổng prefix[i]"] --> L["Có ô ≥ ⌈prefix[i] / (i+1)⌉<br/>→ cận dưới"]
    L --> M["M = max các cận dưới"]
    M --> G["Duyệt trái → phải:<br/>ô vượt M đẩy phần thừa sang trái"]
    G --> Q{"Các ô trước còn chỗ?"}
    Q -- "Có, vì trung bình tiền tố ≤ M" --> R(["M đạt được → đáp án"])
```

### Các bước giải

1. Đặt `prefix = 0` (kiểu 64-bit) và `best = 0`.
2. Với mỗi chỉ số `i`: cộng `nums[i]` vào `prefix`, cập nhật `best = max(best, (prefix + i) / (i + 1))`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi thao tác chỉ **chuyển** giá trị theo một chiều, tổng tiền tố (hoặc hậu tố) là **bất biến một phía**: nó chỉ tăng hoặc chỉ giảm. Đó là nguồn của các cận dưới.
- Mẫu "cận dưới + chứng minh đạt được" thường cho lời giải O(n), tốt hơn tìm nhị phân trên đáp án.
- Tổng tiền tố có thể tới 10¹⁴: dùng `long` trong C#; trong JS số thực vẫn chính xác tới 2⁵³.
- Làm tròn lên bằng `(a + i) / (i + 1)` với số nguyên, tránh sai số của phép chia thực.

### Bài nâng cao gợi ý

- [410. Split Array Largest Sum](#p0410): cực tiểu hóa giá trị lớn nhất bằng tìm nhị phân trên đáp án.
- [1011. Capacity To Ship Packages Within D Days](#p1011): cùng khuôn "đoán ngưỡng rồi kiểm tra tham lam".
- [875. Koko Eating Bananas](#p0875): tìm nhị phân trên đáp án với hàm kiểm tra dùng phép chia làm tròn lên.
- [1802. Maximum Value at a Given Index in a Bounded Array](#p1802): ước lượng tổng nhỏ nhất cần có để đạt một giá trị.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum)
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671) (Array, Binary Search, Dynamic Programming, Greedy)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Prefix Sum)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Prefix Sum)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Binary Search, Greedy, Prefix Sum)
- [2389. Longest Subsequence With Limited Sum](#p2389) (Array, Binary Search, Greedy, Prefix Sum)

---

## <a id="p2448"></a>2448. Minimum Cost to Make Array Equal

**Độ khó:** Khó · **Tag:** Array, Binary Search, Greedy, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-make-array-equal/) · [Lời giải 4 ngôn ngữ](../../hard/2448-minimum-cost-to-make-array-equal/) · **[▶ Xem hoạt hình](../../hard/2448-minimum-cost-to-make-array-equal/animation.html)**

### Bài toán hỏi gì

Mỗi phần tử của mảng có thể tăng hoặc giảm 1 bao nhiêu lần tùy ý, và mỗi lần thay đổi phần tử `i` tốn `cost[i]`. Tìm tổng chi phí nhỏ nhất để mọi phần tử bằng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(nums: int[], cost: int[]) → int`

```text
nums = [1, 3, 5, 2], cost = [2, 3, 1, 14]
→ 8

nums = [2, 2, 2, 2, 2], cost = [4, 2, 8, 1, 3]
→ 0

nums = [7], cost = [100]
→ 0
```

### Giải thích ví dụ

Đưa mọi phần tử về 2: số 1 tăng 1 lần tốn 2, số 3 giảm 1 lần tốn 3, số 5 giảm 3 lần tốn `3 * 1 = 3`, còn số 2 giữ nguyên. Tổng là `2 + 3 + 3 = 8`. Số 2 có chi phí đổi tới 14 mỗi lần nên dịch nó đi sẽ đắt hơn.

### Giới hạn

- `n = nums.length = cost.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ nums[i], cost[i] ≤ 10⁶`
- Dữ liệu được tạo sao cho kết quả không vượt quá `2⁵³ - 1`

### Cách nghĩ

- **Ngây thơ:** thử mọi giá trị đích `t` trong khoảng `[min, max]` (tới 10⁶ giá trị), mỗi lần tính chi phí O(n): 10¹¹ phép tính. Quá chậm.
- **Nhìn hàm chi phí:** `f(t) = Σ cost[i] · |nums[i] − t|`. Mỗi số hạng có dạng chữ V, nên `f` là **hàm lồi, tuyến tính từng khúc**, với các điểm gãy nằm đúng tại các giá trị của `nums`. Vậy đích tối ưu là một trong các `nums[i]`, và có thể **tìm nhị phân** trên hàm lồi.
- **Câu hỏi sâu hơn: độ dốc của `f` là bao nhiêu?** Dịch `t` sang phải một đơn vị, mọi phần tử bên trái `t` tốn thêm, mọi phần tử bên phải tiết kiệm. Độ dốc = (tổng trọng số bên trái) − (tổng trọng số bên phải).
- Độ dốc chuyển từ âm sang không âm đúng khi trọng số tích lũy từ trái đạt **một nửa tổng trọng số**. Điểm đó là **trung vị có trọng số**: như thể mỗi `nums[i]` được lặp lại `cost[i]` lần rồi lấy trung vị.
- Vậy: sắp xếp, cộng dồn trọng số đến khi vượt nửa tổng, lấy giá trị tại đó làm đích. Chỉ cần sắp xếp và hai lượt duyệt.

### Kiến thức cần có trước

- Trung vị tối thiểu hóa tổng khoảng cách tuyệt đối, như [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462).
- Hàm lồi và ý nghĩa của độ dốc.
- Sắp xếp theo khóa (sắp xếp chỉ số theo `nums`).

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 5, 2]`, `cost = [2, 3, 1, 14]`, tổng trọng số là 20. Sắp xếp theo giá trị rồi cộng dồn:

```mermaid
flowchart LR
    A["giá trị 1, trọng số 2<br/>tích lũy 2"] --> B["giá trị 2, trọng số 14<br/>tích lũy 16 ≥ 10"]
    B --> T(["Đích = 2"])
    T --> C["Chi phí:<br/>1·2 + 1·3 + 3·1 + 0·14 = 8"]
```

Vì sao trung vị có trọng số là tối ưu: theo dõi dấu của độ dốc.

```mermaid
flowchart TD
    S["Đích t nằm trong vùng giá trị"] --> Q{"Trọng số bên trái t<br/>so với bên phải?"}
    Q -- "Trái < Phải" --> R["Độ dốc âm<br/>dịch t sang phải có lợi"]
    Q -- "Trái > Phải" --> L["Độ dốc dương<br/>dịch t sang trái có lợi"]
    Q -- "Cân bằng (qua nửa tổng)" --> O(["t là trung vị có trọng số<br/>chi phí nhỏ nhất"])
```

### Các bước giải

1. Sắp xếp các chỉ số theo `nums`.
2. Tính `total = Σ cost`. Duyệt theo thứ tự đã sắp, cộng dồn `cost`; tại vị trí đầu tiên có `2 · acc ≥ total`, lấy giá trị đó làm đích.
3. Trả về `Σ |nums[i] − đích| · cost[i]`, dùng số nguyên 64-bit.

### Độ phức tạp

- **Thời gian:** O(n log n) cho bước sắp xếp; phần còn lại O(n).
- **Bộ nhớ:** O(n) cho mảng chỉ số đã sắp.

### Sau bài này bạn nên biết

- **Tổng khoảng cách tuyệt đối nhỏ nhất tại trung vị**; có trọng số thì tại **trung vị có trọng số**.
- Hàm tổng của các hàm lồi là lồi: có thể tìm nhị phân, tam phân, hoặc phân tích độ dốc.
- Điểm tối ưu của hàm tuyến tính từng khúc luôn nằm ở một điểm gãy, nên chỉ cần xét các giá trị có sẵn.
- Chi phí có thể tới cỡ 10¹⁶: dùng `long` trong C#; trong JS mỗi số hạng ≤ 10¹² vẫn chính xác, nhưng tổng quá 2⁵³ sẽ mất độ chính xác.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): phiên bản không trọng số, đích là trung vị.
- [2033. Minimum Operations to Make a Uni-Value Grid](11-tham-lam.md#p2033): trung vị kèm điều kiện cùng số dư.
- [2602. Minimum Operations to Make All Array Elements Equal](#p2602): nhiều truy vấn đích, dùng sắp xếp, tổng tiền tố và tìm nhị phân.
- [1478. Allocate Mailboxes](10-quy-hoach-dong.md#p1478): chia thành nhiều nhóm, mỗi nhóm dùng trung vị, kết hợp quy hoạch động.

### Bài liên quan (cùng tag)

- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2389. Longest Subsequence With Limited Sum](#p2389) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [3413. Maximum Coins From K Consecutive Bags](03-cua-so-truot.md#p3413) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Greedy, Prefix Sum)

---

## <a id="p2517"></a>2517. Maximum Tastiness of Candy Basket

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-tastiness-of-candy-basket/) · [Lời giải 4 ngôn ngữ](../../medium/2517-maximum-tastiness-of-candy-basket/) · **[▶ Xem hoạt hình](../../medium/2517-maximum-tastiness-of-candy-basket/animation.html)**

### Bài toán hỏi gì

Cho danh sách giá của các viên kẹo, chọn ra `k` viên khác nhau. Độ ngon của giỏ là **hiệu giá nhỏ nhất** giữa hai viên bất kỳ trong giỏ. Tìm độ ngon lớn nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumTastiness(price: int[], k: int) → int`

```text
price = [13, 5, 1, 8, 21, 2], k = 3
→ 8

price = [1, 3, 1], k = 2
→ 2

price = [7, 7, 7, 7], k = 2
→ 0
```

### Giải thích ví dụ

Chọn ba viên giá 5, 13, 21: hiệu giữa các viên là 8, 8 và 16, nhỏ nhất là 8. Không thể đạt 9, vì khi đó giá đắt nhất và rẻ nhất phải cách nhau ít nhất 18, buộc hai đầu là 1 hoặc 2 với 21, mà không có viên nào ở giữa cách cả hai đầu từ 9 trở lên.

### Giới hạn

- `2 ≤ k ≤ price.length ≤ 10⁵`
- `1 ≤ price[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập `k` viên, tính hiệu nhỏ nhất, lấy max. Số tập là tổ hợp chập `k` của `n`, không khả thi.
- **Quan sát 1: sắp xếp.** Sau khi sắp xếp, hiệu nhỏ nhất của một tập chính là khoảng cách nhỏ nhất giữa **hai phần tử kề nhau** trong tập đó. Bài toán thành: chọn `k` điểm trên trục số sao cho khoảng cách kề nhau nhỏ nhất là lớn nhất.
- **Quan sát 2: đổi câu hỏi tối ưu thành câu hỏi có/không.** "Có chọn được `k` viên với mọi khoảng cách kề nhau ≥ `d` không?" dễ trả lời hơn nhiều: chọn viên rẻ nhất, rồi luôn chọn viên **sớm nhất** cách viên vừa chọn ít nhất `d`. Chọn sớm không bao giờ thiệt vì nó để lại nhiều chỗ nhất cho các viên sau.
- **Quan sát 3: tính đơn điệu.** Nếu làm được với `d` thì làm được với mọi `d` nhỏ hơn. Vậy tìm kiếm nhị phân trên `d` để lấy giá trị lớn nhất còn khả thi.
- Cận trên: `k` viên chia đoạn `[min, max]` thành `k - 1` khoảng, nên `d ≤ (max - min) / (k - 1)`.

### Kiến thức cần có trước

- Sắp xếp và tìm kiếm nhị phân cơ bản: [35. Search Insert Position](#p0035).
- Tìm kiếm nhị phân trên đáp án (bài "tối đa hóa cực tiểu" hoặc "tối thiểu hóa cực đại").
- Lập luận tham lam "chọn sớm nhất có thể".

### Ý tưởng và sơ đồ

Ví dụ giá `[13, 5, 1, 8, 21, 2]`, `k = 3`. Sau sắp xếp: `[1, 2, 5, 8, 13, 21]`. Kiểm tra `d = 8`:

```mermaid
flowchart LR
    A(["chọn 1"]) -- "2, 5, 8 cách chưa đủ 8" --> B(["chọn 13<br/>(13 - 1 = 12 ≥ 8)"])
    B -- "21 - 13 = 8 ≥ 8" --> C(["chọn 21"])
    C --> OK["Đủ 3 viên: d = 8 khả thi"]
```

Với `d = 9`: chọn 1, rồi 13, nhưng 21 - 13 = 8 < 9 nên chỉ được 2 viên, không khả thi. Đáp án là 8.

Khung tìm kiếm nhị phân trên đáp án:

```mermaid
flowchart TD
    I["lo = 0, hi = (max - min) / (k - 1)"] --> L{"lo < hi?"}
    L -- "Có" --> M["mid = (lo + hi + 1) / 2"]
    M --> C{"Tham lam chọn được ≥ k viên<br/>với khoảng cách mid?"}
    C -- "Được" --> U["lo = mid"] --> L
    C -- "Không" --> D["hi = mid - 1"] --> L
    L -- "Không" --> R(["Trả về lo"])
```

Lưu ý làm tròn **lên** khi tính `mid` vì ta gán `lo = mid`; làm tròn xuống sẽ lặp vô hạn khi `hi = lo + 1`.

### Các bước giải

1. Sắp xếp mảng giá.
2. Đặt `lo = 0`, `hi = (max - min) / (k - 1)`.
3. Tìm kiếm nhị phân: với `mid`, duyệt mảng đã sắp xếp, đếm số viên chọn được theo tham lam; nếu đạt `k` thì `lo = mid`, ngược lại `hi = mid - 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log n) để sắp xếp, cộng O(n log R) cho tìm kiếm nhị phân với R là khoảng giá.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Mẫu **"tối đa hóa giá trị nhỏ nhất"**: đoán đáp án, kiểm tra bằng tham lam, tìm kiếm nhị phân trên đáp án.
- Hàm kiểm tra phải **đơn điệu**; hãy tự hỏi "nếu đạt được `d` thì có chắc đạt được `d - 1` không".
- Cẩn thận làm tròn `mid` cho đúng chiều để vòng lặp luôn thu hẹp.

### Bài nâng cao gợi ý

- [1552. Magnetic Force Between Two Balls](#p1552): gần như cùng bài, đặt bóng vào giỏ để khoảng cách nhỏ nhất lớn nhất.
- [875. Koko Eating Bananas](#p0875): tìm kiếm nhị phân trên đáp án với hàm kiểm tra đơn giản.
- [410. Split Array Largest Sum](#p0410): phiên bản "tối thiểu hóa cực đại" của cùng kỹ thuật.
- [2528. Maximize the Minimum Powered City](#p2528): cùng khung, nhưng hàm kiểm tra cần thêm mảng hiệu.

### Bài liên quan (cùng tag)

- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy, Sorting)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Sorting)
- [2071. Maximum Number of Tasks You Can Assign](#p2071) (Array, Binary Search, Greedy, Sorting)
- [2141. Maximum Running Time of N Computers](#p2141) (Array, Binary Search, Greedy, Sorting)

---

## <a id="p2528"></a>2528. Maximize the Minimum Powered City

**Độ khó:** Khó · **Tag:** Array, Binary Search, Greedy, Queue, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-the-minimum-powered-city/) · [Lời giải 4 ngôn ngữ](../../hard/2528-maximize-the-minimum-powered-city/) · **[▶ Xem hoạt hình](../../hard/2528-maximize-the-minimum-powered-city/animation.html)**

### Bài toán hỏi gì

Các thành phố nằm trên một hàng, mỗi thành phố có một số trạm điện. Một trạm phục vụ mọi thành phố cách nó không quá `r`; điện năng của một thành phố là số trạm phục vụ nó. Được xây thêm `k` trạm ở bất kỳ đâu. Tìm giá trị lớn nhất có thể của **điện năng thành phố yếu nhất**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxPower(stations: int[], r: int, k: int) → int`

```text
stations = [1, 2, 4, 5, 0], r = 1, k = 2
→ 5

stations = [4, 4, 4, 4], r = 0, k = 3
→ 4

stations = [0], r = 0, k = 0
→ 0
```

### Giải thích ví dụ

Ban đầu điện năng các thành phố là 3, 7, 11, 9, 5. Xây cả 2 trạm ở thành phố 1 thì dãy thành 5, 9, 13, 9, 5, yếu nhất là 5. Muốn đạt 6 thì thành phố đầu cần thêm 3 trạm quanh nó, vượt quá `k = 2`.

### Giới hạn

- `n = stations.length`
- `1 ≤ n ≤ 10⁵`
- `0 ≤ stations[i] ≤ 10⁵`
- `0 ≤ r ≤ n - 1`
- `0 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt `k` trạm. Số cách khổng lồ, và `k` tới 10^9.
- **Nhận dạng mẫu:** "tối đa hóa giá trị nhỏ nhất" + kiểm tra tính khả thi đơn điệu (đạt được mức `T` thì đạt được mọi mức thấp hơn) ⇒ **tìm kiếm nhị phân trên đáp án**. Câu hỏi còn lại: với mức `T` cho trước, kiểm tra thế nào trong O(n)?
- **Tham lam từ trái sang phải:** quét các thành phố theo thứ tự. Khi gặp thành phố `i` còn thiếu `need`, mọi thành phố bên trái đã đủ, nên trạm mới chỉ cần lo cho `i` và các thành phố bên phải. Trong các vị trí phủ được `i` (từ `i - r` tới `i + r`), vị trí **xa nhất bên phải** `i + r` phủ đoạn `[i, i + 2r]`, tức phủ nhiều thành phố phía trước nhất. Đặt chỗ khác không bao giờ tốt hơn.
- **Cập nhật nhanh:** đặt `need` trạm ở `i + r` làm tăng điện năng cả đoạn `[i, i + 2r]`. Cộng cả đoạn mỗi lần là O(n) và quá chậm; dùng **mảng hiệu**: tăng biến tích lũy `added` ngay, và ghi `-need` tại chỉ số `i + 2r + 1` để trừ đi khi ra khỏi vùng phủ.
- **Điện năng ban đầu** của mỗi thành phố là tổng một cửa sổ độ dài `2r + 1`: dùng **tổng tiền tố**.
- **Phạm vi tìm kiếm:** đáp án nằm trong `[min ban đầu, min ban đầu + k]`. Giá trị có thể tới khoảng `10^10`, cần số 64 bit.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án: [2517. Maximum Tastiness of Candy Basket](#p2517).
- Tổng tiền tố để tính tổng đoạn trong O(1).
- Mảng hiệu (difference array) để cộng một đoạn trong O(1): [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094).

### Ý tưởng và sơ đồ

Vì sao đặt trạm ở `i + r`:

```mermaid
flowchart LR
    L["Các thành phố bên trái i<br/>đã đủ điện"] --- I["Thành phố i<br/>thiếu need"]
    I --- P["Vị trí i + r<br/>(xa nhất vẫn phủ i)"]
    P --- C["Phủ đoạn i đến i + 2r<br/>giúp nhiều thành phố phía trước nhất"]
```

Hàm kiểm tra mức `T`:

```mermaid
flowchart TD
    S["i = 0, added = 0, còn lại = k"] --> A["added += extra[i]"]
    A --> Q{"power[i] + added < T?"}
    Q -- "Không" --> N["i tăng 1"]
    Q -- "Có" --> NEED["need = T - power[i] - added"]
    NEED --> E{"need > còn lại?"}
    E -- "Có" --> F(["Không khả thi"])
    E -- "Không" --> PUT["còn lại -= need, added += need<br/>extra[min(n, i + 2r + 1)] -= need"]
    PUT --> N
    N --> D{"Hết thành phố?"}
    D -- "Chưa" --> A
    D -- "Rồi" --> OK(["Khả thi"])
```

Ví dụ `stations = [1, 2, 4, 5, 0]`, `r = 1`, `k = 2`: điện năng ban đầu `[3, 7, 11, 9, 5]`. Kiểm tra `T = 5`: thành phố 0 thiếu 2, đặt 2 trạm ở vị trí 1, phủ thành phố 0 đến 2; các thành phố còn lại đã đủ. Khả thi. Kiểm tra `T = 6`: thành phố 0 thiếu 3 > 2 trạm, không khả thi. Đáp án 5.

### Các bước giải

1. Tính tổng tiền tố, rồi `power[i] = prefix[min(n, i + r + 1)] - prefix[max(0, i - r)]`.
2. `lo = min(power)`, `hi = lo + k`.
3. Tìm kiếm nhị phân (làm tròn `mid` lên): kiểm tra `mid` bằng tham lam với mảng hiệu như sơ đồ; khả thi thì `lo = mid`, ngược lại `hi = mid - 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log k): mỗi lần kiểm tra O(n), khoảng 31 lần lặp.
- **Bộ nhớ:** O(n) cho tổng tiền tố, điện năng và mảng hiệu.

### Sau bài này bạn nên biết

- Tổ hợp kinh điển: **tìm kiếm nhị phân trên đáp án + tham lam quét trái sang phải + mảng hiệu**.
- Trong tham lam quét một chiều, khi phải "vá" vị trí hiện tại, hãy đặt tài nguyên **càng xa về phía trước càng tốt** mà vẫn phủ được vị trí đó.
- Mảng hiệu cho phép "cộng cả đoạn" trong O(1) khi ta chỉ đọc các giá trị theo thứ tự tăng dần.
- Dùng 64 bit: tổng điện năng và `k` cộng lại có thể vượt 2^31.

### Bài nâng cao gợi ý

- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995): tham lam trái sang phải, buộc phải tác động khi gặp vị trí sai, theo dõi bằng mảng hiệu.
- [1482. Minimum Number of Days to Make m Bouquets](#p1482): tìm kiếm nhị phân trên đáp án với hàm kiểm tra tham lam.
- [410. Split Array Largest Sum](#p0410): một bài "tối thiểu hóa cực đại" kinh điển cùng khung.

### Bài liên quan (cùng tag)

- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862) (Array, Binary Search, Prefix Sum, Queue, Sliding Window)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window)
- [2398. Maximum Number of Robots Within Budget](03-cua-so-truot.md#p2398) (Array, Binary Search, Prefix Sum, Queue, Sliding Window)
- [3413. Maximum Coins From K Consecutive Bags](03-cua-so-truot.md#p3413) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window)
- [3956. Maximum Sum of M Non-Overlapping Subarrays I](10-quy-hoach-dong.md#p3956) (Array, Binary Search, Prefix Sum, Queue, Sliding Window)

---

## <a id="p2529"></a>2529. Maximum Count of Positive Integer and Negative Integer

**Độ khó:** Dễ · **Tag:** Array, Binary Search, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/) · [Lời giải 4 ngôn ngữ](../../easy/2529-maximum-count-of-positive-integer-and-negative-integer/) · **[▶ Xem hoạt hình](../../easy/2529-maximum-count-of-positive-integer-and-negative-integer/animation.html)**

### Bài toán hỏi gì

Cho một mảng **đã sắp xếp tăng dần** có thể chứa số âm, số 0 và số dương. Trả về giá trị lớn hơn giữa số lượng số âm và số lượng số dương (số 0 không thuộc loại nào).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumCount(nums: int[]) → int`

```text
nums = [-2, -1, -1, 1, 2, 3]
→ 3

nums = [-3, -2, -1, 0, 0, 1, 2]
→ 3

nums = [5, 20, 66, 1314]
→ 4
```

### Giải thích ví dụ

Có 3 số âm (`-2, -1, -1`) và 3 số dương (`1, 2, 3`). Hai số lượng bằng nhau nên giá trị lớn hơn cũng là 3.

### Giới hạn

- `1 ≤ nums.length ≤ 2000`
- `-2000 ≤ nums[i] ≤ 2000`
- `nums` được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ:** duyệt cả mảng và đếm, O(n). Hoàn toàn chấp nhận được, nhưng bỏ phí thông tin "đã sắp xếp".
- **Quan sát:** trong mảng tăng dần, các số âm tạo thành một **tiền tố**, các số dương tạo thành một **hậu tố**, số 0 (nếu có) nằm ở giữa. Chỉ cần tìm hai đường biên.
- Biên thứ nhất: vị trí đầu tiên có giá trị ≥ 0. Chỉ số này chính là **số lượng số âm**.
- Biên thứ hai: vị trí đầu tiên có giá trị ≥ 1. Số lượng số dương là `n` trừ chỉ số này.
- Cả hai đều là bài **lower bound** (tìm vị trí đầu tiên ≥ một giá trị), giải bằng tìm kiếm nhị phân trong O(log n). Với số nguyên, "≥ 1" tương đương "> 0".

### Kiến thức cần có trước

- Tìm kiếm nhị phân dạng lower bound: [35. Search Insert Position](#p0035).
- Tìm biên trái và biên phải của một giá trị: [34. Find First and Last Position of Element in Sorted Array](#p0034).

### Ý tưởng và sơ đồ

Ví dụ `nums = [-3, -2, -1, 0, 0, 1, 2]`:

```mermaid
flowchart LR
    N["Âm: -3, -2, -1<br/>chỉ số 0..2"] --> Z["Không: 0, 0<br/>chỉ số 3..4"]
    Z --> P["Dương: 1, 2<br/>chỉ số 5..6"]
    N -.- B1["lower_bound(0) = 3<br/>số âm = 3"]
    P -.- B2["lower_bound(1) = 5<br/>số dương = 7 - 5 = 2"]
```

Đáp án `max(3, 2) = 3`.

Vòng lặp lower bound trên nửa khoảng `[lo, hi)`:

```mermaid
flowchart TD
    I["lo = 0, hi = n"] --> Q{"lo < hi?"}
    Q -- "Có" --> M["mid = (lo + hi) / 2"]
    M --> C{"nums[mid] < target?"}
    C -- "Có" --> R["lo = mid + 1"] --> Q
    C -- "Không" --> L["hi = mid"] --> Q
    Q -- "Không" --> E(["Trả về lo"])
```

### Các bước giải

1. `neg = lowerBound(0)`: vị trí đầu tiên có giá trị ≥ 0.
2. `pos = n - lowerBound(1)`.
3. Trả về `max(neg, pos)`.

### Độ phức tạp

- **Thời gian:** O(log n), hai lần tìm kiếm nhị phân.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm số phần tử thỏa một điều kiện đơn điệu trong mảng đã sắp xếp = tìm **biên** bằng lower bound.
- Dùng nửa khoảng `[lo, hi)` với `hi = n` giúp xử lý gọn trường hợp không có phần tử nào thỏa (kết quả là `n`).
- Với số nguyên, "lớn hơn `x`" chính là "≥ `x + 1`": một lower bound là đủ cho cả hai biên.

### Bài nâng cao gợi ý

- [35. Search Insert Position](#p0035): lower bound cơ bản nhất.
- [34. Find First and Last Position of Element in Sorted Array](#p0034): tìm cả biên trái và biên phải của một giá trị.
- [1351. Count Negative Numbers in a Sorted Matrix](#p1351): đếm số âm trong ma trận sắp xếp theo hàng và cột.

### Bài liên quan (cùng tag)

- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Counting)
- [1862. Sum of Floored Pairs](18-mang-cong-don-va-cay-fenwick.md#p1862) (Array, Binary Search, Counting)
- [2856. Minimum Array Length After Pair Removals](02-hai-con-tro.md#p2856) (Array, Binary Search, Counting)
- [3186. Maximum Total Damage With Spell Casting](02-hai-con-tro.md#p3186) (Array, Binary Search, Counting)
- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Array, Binary Search, Counting)
- [3636. Threshold Majority Queries](15-thiet-ke-cau-truc-du-lieu.md#p3636) (Array, Binary Search, Counting)

---

## <a id="p2560"></a>2560. House Robber IV

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/house-robber-iv/) · [Lời giải 4 ngôn ngữ](../../medium/2560-house-robber-iv/) · **[▶ Xem hoạt hình](../../medium/2560-house-robber-iv/animation.html)**

### Bài toán hỏi gì

Trên một dãy nhà, chọn ít nhất `k` căn sao cho không có hai căn kề nhau. "Năng lực" của một cách chọn là giá trị lớn nhất trong các căn được chọn. Tìm năng lực nhỏ nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCapability(nums: int[], k: int) → int`

```text
nums = [2, 3, 5, 9], k = 2
→ 5

nums = [2, 7, 9, 3, 1], k = 2
→ 2

nums = [7], k = 1
→ 7
```

### Giải thích ví dụ

Có ba cách chọn 2 căn không kề nhau: `(2, 5)` với năng lực 5, `(2, 9)` và `(3, 9)` đều với năng lực 9. Nhỏ nhất là 5.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ (nums.length + 1)/2`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con không kề nhau có ít nhất `k` phần tử: số lượng bùng nổ theo hàm mũ. Thử DP theo kiểu [198. House Robber](10-quy-hoach-dong.md#p0198) với trạng thái "đã chọn bao nhiêu căn" thì tốn O(n · k), vẫn quá chậm khi cả hai cỡ 10^5.
- **Dấu hiệu nhận dạng:** đề yêu cầu **cực tiểu hóa một giá trị lớn nhất**. Đây là tín hiệu kinh điển cho **tìm kiếm nhị phân trên đáp án**.
- **Đổi câu hỏi:** thay vì "năng lực nhỏ nhất là bao nhiêu?", hãy hỏi "với ngưỡng `c`, có chọn được `k` căn không kề nhau, mỗi căn ≤ `c` không?". Nếu ngưỡng `c` làm được thì mọi ngưỡng lớn hơn cũng làm được: câu trả lời đơn điệu (sai, sai, ..., đúng, đúng), nên tìm nhị phân điểm chuyển được.
- **Kiểm tra bằng tham lam:** duyệt trái sang phải, gặp căn nào ≤ `c` thì lấy ngay và bỏ qua căn kế tiếp. Vì sao đúng? Lấy căn sớm nhất có thể chỉ chặn đúng một căn bên phải; nếu một lời giải tối ưu bắt đầu muộn hơn, ta luôn đổi căn đầu tiên của nó sang căn sớm hơn mà không mất số lượng.
- Đáp án luôn là một giá trị có trong mảng, nên chỉ cần tìm trong `[min, max]`.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên miền đáp án (dạng "nhỏ nhất thỏa điều kiện").
- Bài nền về nhà kề nhau: [198. House Robber](10-quy-hoach-dong.md#p0198).
- Lập luận "đổi chỗ" (exchange argument) để chứng minh tham lam.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, 5, 9]`, `k = 2`. Miền tìm kiếm là `[2, 9]`.

```mermaid
flowchart TD
    S["lo = 2, hi = 9"] --> M1["mid = 5: lấy 2, bỏ 3, lấy 5<br/>được 2 căn: đạt"]
    M1 --> S2["hi = 5"]
    S2 --> M2["mid = 3: lấy 2, bỏ 3<br/>5, 9 vượt ngưỡng: chỉ 1 căn"]
    M2 --> S3["lo = 4"]
    S3 --> M3["mid = 4: lấy 2, bỏ 3<br/>chỉ 1 căn: không đạt"]
    M3 --> S4["lo = 5 = hi"]
    S4 --> R(["Đáp án 5"])
```

Hàm kiểm tra tham lam cho một ngưỡng `c`:

```mermaid
flowchart LR
    I["Xét căn i"] --> Q{"nums[i] <= c?"}
    Q -- "Có" --> T["Lấy căn i<br/>bỏ qua căn i + 1"] --> K{"Đủ k căn?"}
    K -- "Rồi" --> Y(["Ngưỡng c đạt"])
    K -- "Chưa" --> I
    Q -- "Không" --> N["Sang căn i + 1"] --> I
```

Không cần biết **cách chọn** cụ thể, chỉ cần biết **có đạt hay không**: đó là sức mạnh của việc đổi bài toán tối ưu thành bài toán quyết định.

### Các bước giải

1. Đặt `lo = min(nums)`, `hi = max(nums)`.
2. Khi `lo < hi`: lấy `mid`; nếu tham lam với ngưỡng `mid` chọn được `k` căn thì `hi = mid`, ngược lại `lo = mid + 1`.
3. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log M), M là giá trị lớn nhất: khoảng 30 lần kiểm tra, mỗi lần O(n).
- **Bộ nhớ:** O(1) bộ nhớ phụ.

### Sau bài này bạn nên biết

- "Cực tiểu hóa giá trị lớn nhất" hoặc "cực đại hóa giá trị nhỏ nhất" gần như luôn gợi ý **tìm nhị phân đáp án**.
- Khi đã cố định ngưỡng, bài toán thường trở nên dễ tới mức giải được bằng tham lam.
- Viết đúng khuôn tìm nhị phân "giá trị nhỏ nhất thỏa điều kiện" (`hi = mid` / `lo = mid + 1`) để tránh lặp vô hạn.

### Bài nâng cao gợi ý

- [410. Split Array Largest Sum](#p0410): cực tiểu hóa tổng lớn nhất của các đoạn, cùng khuôn tìm nhị phân + tham lam.
- [2616. Minimize the Maximum Difference of Pairs](#p2616): rất giống: tìm nhị phân ngưỡng, tham lam ghép cặp kề nhau.
- [875. Koko Eating Bananas](#p0875): bài nhập môn về tìm nhị phân trên đáp án.
- [213. House Robber II](10-quy-hoach-dong.md#p0213): biến thể nhà xếp vòng tròn của bài cướp nhà gốc.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Dynamic Programming, Greedy)
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671) (Array, Binary Search, Dynamic Programming, Greedy)
- [2439. Minimize Maximum of Array](#p2439) (Array, Binary Search, Dynamic Programming, Greedy)
- [2616. Minimize the Maximum Difference of Pairs](#p2616) (Array, Binary Search, Dynamic Programming, Greedy)
- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Array, Binary Search, Dynamic Programming, Greedy)
- [3292. Minimum Number of Valid Strings to Form Target II](04-xu-ly-chuoi.md#p3292) (Array, Binary Search, Dynamic Programming, Greedy)

---

## <a id="p2563"></a>2563. Count the Number of Fair Pairs

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-fair-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/2563-count-the-number-of-fair-pairs/) · **[▶ Xem hoạt hình](../../medium/2563-count-the-number-of-fair-pairs/animation.html)**

### Bài toán hỏi gì

Đếm số cặp chỉ số `i < j` mà tổng hai phần tử nằm trong đoạn đóng `[lower, upper]`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countFairPairs(nums: int[], lower: int, upper: int) → int`

```text
nums = [0, 1, 7, 4, 4, 5], lower = 3, upper = 6
→ 6

nums = [1, 7, 9, 2, 5], lower = 11, upper = 11
→ 1

nums = [1, 1], lower = 2, upper = 2
→ 1
```

### Giải thích ví dụ

Sáu cặp có tổng từ 3 đến 6 là: số 0 với hai số 4 (tổng 4) và với 5 (tổng 5); số 1 với hai số 4 (tổng 5) và với 5 (tổng 6). Cặp `0 + 1 = 1` quá nhỏ, còn các cặp khác đều có tổng từ 7 trở lên.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `nums.length = n`
- `-10⁹ ≤ nums[i] ≤ 10⁹`
- `-10⁹ ≤ lower ≤ upper ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp: O(n²), quá chậm với `n` cỡ 10^5.
- **Quan sát 1: được phép sắp xếp.** Điều kiện `i < j` chỉ để mỗi cặp được đếm một lần; tập các cặp phần tử không đổi khi ta xáo trộn mảng. Vậy sắp xếp không làm thay đổi đáp án.
- **Quan sát 2: tách điều kiện hai phía thành hiệu hai điều kiện một phía.**
  `số cặp có tổng trong [lower, upper] = số cặp tổng ≤ upper − số cặp tổng ≤ lower − 1`.
  Đếm "tổng ≤ X" dễ hơn nhiều so với đếm trong một đoạn.
- **Đếm tổng ≤ X trên mảng đã sắp xếp bằng hai con trỏ:** `i` ở trái, `j` ở phải. Nếu `a[i] + a[j] ≤ X` thì `a[i]` ghép được với **mọi** chỉ số trong `(i, j]` (các phần tử đó không lớn hơn `a[j]`): cộng `j − i` rồi tăng `i`. Ngược lại `a[j]` quá lớn với mọi đối tác còn lại: giảm `j`.
- Có thể thay hai con trỏ bằng tìm nhị phân cho từng `i` (O(n log n)), nhưng hai con trỏ gọn hơn và chỉ O(n) sau khi sắp xếp.

### Kiến thức cần có trước

- Sắp xếp và lý do vì sao được phép sắp xếp.
- Hai con trỏ ngược chiều trên mảng đã sắp xếp: [15. 3Sum](02-hai-con-tro.md#p0015), [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167).
- Kỹ thuật "đếm trong đoạn = hiệu hai lần đếm một phía" (cùng tinh thần với tổng tiền tố).

### Ý tưởng và sơ đồ

Ví dụ `nums = [0, 1, 7, 4, 4, 5]`, `lower = 3`, `upper = 6`. Sau khi sắp xếp: `a = [0, 1, 4, 4, 5, 7]`.

Lượt quét `atMost(6)`:

```mermaid
flowchart TD
    S["i = 0, j = 5: 0 + 7 = 7 > 6<br/>giảm j"] --> A["i = 0, j = 4: 0 + 5 = 5 <= 6<br/>cộng j - i = 4, tăng i"]
    A --> B["i = 1, j = 4: 1 + 5 = 6 <= 6<br/>cộng 3, tăng i"]
    B --> C["i = 2, j = 4: 4 + 5 = 9 > 6<br/>giảm j"]
    C --> D["i = 2, j = 3: 4 + 4 = 8 > 6<br/>giảm j, i = j: dừng"]
    D --> R(["atMost(6) = 7"])
```

Ghép hai lần đếm một phía:

```mermaid
flowchart LR
    U["atMost(upper = 6) = 7"] --> H["7 - 1 = 6"]
    L["atMost(lower - 1 = 2) = 1<br/>(chỉ cặp 0 + 1)"] --> H
    H --> R(["6 cặp công bằng"])
```

### Các bước giải

1. Sắp xếp bản sao của mảng.
2. Viết hàm `atMost(X)` bằng hai con trỏ như trên.
3. Trả về `atMost(upper) - atMost(lower - 1)`.

Tổng hai phần tử có thể tới `2 · 10^9` và số cặp tới khoảng `5 · 10^9`, nên C# dùng `long`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, mỗi lượt quét O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi đáp án chỉ phụ thuộc **tập giá trị** chứ không phụ thuộc thứ tự, hãy sắp xếp trước.
- "Đếm trong đoạn `[L, R]`" = "đếm ≤ R" − "đếm ≤ L − 1": biến điều kiện hai phía thành hai bài một phía dễ hơn.
- Trong hai con trỏ đếm cặp, cộng cả khối `j − i` một lần thay vì đếm từng cặp.
- Coi chừng tràn số khi cộng hai số lớn và khi đếm số cặp.

### Bài nâng cao gợi ý

- [2824. Count Pairs Whose Sum is Less than Target](02-hai-con-tro.md#p2824): phiên bản một phía, đúng hàm `atMost`.
- [15. 3Sum](02-hai-con-tro.md#p0015): cố định một phần tử rồi dùng hai con trỏ cho phần còn lại.
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327): đếm tổng đoạn con nằm trong `[lower, upper]`, khó hơn hẳn (merge sort hoặc cây chỉ số).

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p2594"></a>2594. Minimum Time to Repair Cars

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-repair-cars/) · [Lời giải 4 ngôn ngữ](../../medium/2594-minimum-time-to-repair-cars/) · **[▶ Xem hoạt hình](../../medium/2594-minimum-time-to-repair-cars/animation.html)**

### Bài toán hỏi gì

Mỗi thợ có hạng `r`; sửa `k` chiếc xe tốn `r · k²` phút. Mọi thợ làm song song. Hỏi thời gian ít nhất để cả nhóm sửa xong tổng số xe cho trước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `repairCars(ranks: int[], cars: int) → int`

```text
ranks = [4, 2, 3, 1], cars = 10
→ 16

ranks = [5, 1, 8], cars = 6
→ 16

ranks = [1], cars = 1
→ 1
```

### Giải thích ví dụ

Giao cho các thợ hạng 4, 2, 3, 1 lần lượt 2, 2, 2, 4 xe, đủ 10 xe. Thời gian của họ là `4 · 2² = 16`, `2 · 2² = 8`, `3 · 2² = 12` và `1 · 4² = 16` phút, nên cả nhóm xong sau 16 phút. Nếu chỉ có 15 phút, họ sửa được nhiều nhất `1 + 2 + 2 + 3 = 8` xe.

### Giới hạn

- `1 ≤ ranks.length ≤ 10⁵`
- `1 ≤ ranks[i] ≤ 100`
- `1 ≤ cars ≤ 10⁶`

### Cách nghĩ

- **Hướng trực tiếp:** chia xe cho từng thợ sao cho người lâu nhất xong sớm nhất. Có thể dùng heap phân từng xe cho thợ "rảnh sớm nhất", nhưng số xe tới 10^6 và việc chia phức tạp.
- **Đảo câu hỏi:** thay vì hỏi "thời gian tối thiểu là bao nhiêu", hãy hỏi "**trong `t` phút, cả nhóm sửa được bao nhiêu xe?**". Câu này rất dễ: thợ hạng `r` sửa được `k` xe khi `r · k² ≤ t`, tức `k = ⌊√(t / r)⌋`. Cộng lại cho mọi thợ.
- Số xe sửa được **không giảm** khi `t` tăng. Một điều kiện đơn điệu "đủ hay chưa đủ" là dấu hiệu kinh điển của **tìm kiếm nhị phân trên đáp án**.
- Cận trên: để thợ giỏi nhất (hạng nhỏ nhất) làm một mình, mất `min(r) · cars²`, tới 10^14 nên phải dùng số 64 bit.
- Cạm bẫy: `sqrt` số thực có thể lệch 1 gần các số chính phương; cần hiệu chỉnh để có căn nguyên chính xác.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án (như [875. Koko Eating Bananas](#p0875)).
- Căn bậc hai nguyên và phép chia nguyên.
- Tràn số 32 bit.

### Ý tưởng và sơ đồ

Ví dụ `ranks = [4, 2, 3, 1]`, `cars = 10`. Ở `t = 16`: thợ hạng 4 sửa ⌊√4⌋ = 2, hạng 2 sửa ⌊√8⌋ = 2, hạng 3 sửa ⌊√5⌋ = 2, hạng 1 sửa ⌊√16⌋ = 4, tổng 10, vừa đủ. Ở `t = 15`: 1 + 2 + 2 + 3 = 8, chưa đủ. Vậy đáp án là 16.

```mermaid
flowchart TD
    S["lo = 1, hi = min(rank) · cars²"] --> Q{"lo < hi?"}
    Q -- "Không" --> R(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi) / 2<br/>đếm = tổng ⌊√(mid / r)⌋"]
    M --> C{"đếm ≥ cars?"}
    C -- "Có" --> H["hi = mid"] --> Q
    C -- "Không" --> L["lo = mid + 1"] --> Q
```

```mermaid
flowchart LR
    T15["t = 15<br/>1 + 2 + 2 + 3 = 8 xe<br/>chưa đủ"] --> T16["t = 16<br/>2 + 2 + 2 + 4 = 10 xe<br/>đủ"]
    T16 --> A(["Ranh giới: 16"])
```

### Các bước giải

1. Đặt `lo = 1`, `hi = min(ranks) · cars²`.
2. Trong khi `lo < hi`: lấy `mid`, tính tổng `isqrt(mid / r)` trên mọi thợ.
3. Nếu tổng ≥ `cars` thì `hi = mid`, ngược lại `lo = mid + 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n · log(min(rank) · cars²)), khoảng 47 vòng nhị phân, mỗi vòng duyệt n thợ.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi "tính đáp án" khó nhưng "kiểm tra một đáp án" dễ và đơn điệu, hãy **tìm kiếm nhị phân trên đáp án**.
- Chọn cận trên bằng một phương án khả thi đơn giản (một thợ giỏi nhất làm hết).
- Căn nguyên: dùng `isqrt` (Python) hoặc hiệu chỉnh `k` sau `Math.sqrt` để tránh lệch do số thực.
- Gom các thợ cùng hạng (hạng ≤ 100) có thể tăng tốc thêm, nhưng không bắt buộc.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): nhị phân trên tốc độ ăn với điều kiện đơn điệu.
- [1011. Capacity To Ship Packages Within D Days](#p1011): nhị phân trên tải trọng, kiểm tra bằng tham lam.
- [2187. Minimum Time to Complete Trips](#p2187): gần như cùng khuôn: trong `t` đơn vị thời gian, mỗi xe buýt chạy được bao nhiêu chuyến.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p2601"></a>2601. Prime Subtraction Operation

**Độ khó:** Trung bình · **Tag:** Array, Math, Binary Search, Greedy, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/prime-subtraction-operation/) · [Lời giải 4 ngôn ngữ](../../medium/2601-prime-subtraction-operation/) · **[▶ Xem hoạt hình](../../medium/2601-prime-subtraction-operation/animation.html)**

### Bài toán hỏi gì

Mỗi phần tử của mảng được phép trừ đi **tối đa một lần** một số nguyên tố nhỏ hơn hẳn nó. Hỏi có cách nào làm cho mảng trở thành **tăng nghiêm ngặt** hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `primeSubOperation(nums: int[]) → bool`

```text
nums = [4, 9, 6, 10]
→ true

nums = [6, 8, 11, 12]
→ true

nums = [5, 8, 3]
→ false
```

### Giải thích ví dụ

Trừ 3 khỏi `4` được `1`, trừ 7 khỏi `9` được `2`, giữ nguyên `6` và `10`. Mảng thành `[1, 2, 6, 10]`, tăng nghiêm ngặt. Ở ví dụ thứ ba, `3` chỉ hạ được xuống `1`, còn `8` trừ số nguyên tố lớn nhất là 7 cũng còn `1`, nên số đứng trước không thể nhỏ hơn số cuối đủ mức cần thiết.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ 1000`
- `nums.length = n`

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử thử mọi số nguyên tố (hoặc không trừ), rồi kiểm tra mọi tổ hợp. Số tổ hợp tăng theo cấp số nhân, không khả thi.
- **Câu hỏi đúng:** khi đi từ trái sang phải, phần tử hiện tại nên nhận giá trị nào? Ràng buộc duy nhất với các phần tử phía sau là "chúng phải lớn hơn phần tử này". Vậy phần tử này càng **nhỏ** thì càng để lại nhiều chỗ cho phía sau, không bao giờ thiệt.
- **Tham lam:** với phần tử `x` và phần tử trước đó đã chốt là `prev`, ta muốn `x - p` nhỏ nhất nhưng vẫn `> prev`, tức là `p < x - prev`. Số nguyên tố **lớn nhất** thỏa điều kiện đó cho kết quả tốt nhất.
- Không có số nguyên tố nào phù hợp thì giữ nguyên `x`. Nếu ngay cả khi giữ nguyên mà `x <= prev` thì không còn cách nào: trả về `false`.
- Giá trị không quá 1000, nên sàng Eratosthenes một lần rồi **tìm kiếm nhị phân** trên danh sách số nguyên tố là gọn và nhanh.

### Kiến thức cần có trước

- Sàng Eratosthenes để liệt kê số nguyên tố.
- Tìm kiếm nhị phân dạng lower bound, như trong [35. Search Insert Position](#p0035).
- Lập luận tham lam "giữ giá trị hiện tại nhỏ nhất có thể" (tương tự khi xây dãy tăng).

### Ý tưởng và sơ đồ

Ví dụ `nums = [4, 9, 6, 10]`:

```mermaid
flowchart LR
    A["x = 4, prev = 0<br/>cần p < 4 → p = 3<br/>4 - 3 = 1"] --> B["x = 9, prev = 1<br/>cần p < 8 → p = 7<br/>9 - 7 = 2"]
    B --> C["x = 6, prev = 2<br/>cần p < 4 → p = 3<br/>6 - 3 = 3"]
    C --> D["x = 10, prev = 3<br/>cần p < 7 → p = 5<br/>10 - 5 = 5"]
    D --> R(["Mảng [1, 2, 3, 5]: true"])
```

Quyết định cho từng phần tử:

```mermaid
flowchart TD
    X["Phần tử x, giá trị trước prev"] --> Q{"Có số nguyên tố p < x - prev?"}
    Q -- "Có" --> SUB["Lấy p lớn nhất<br/>x = x - p"]
    Q -- "Không" --> KEEP["Giữ nguyên x"]
    SUB --> C{"x > prev?"}
    KEEP --> C
    C -- "Có" --> NEXT["prev = x, sang phần tử sau"]
    C -- "Không" --> F(["Trả về false"])
```

Lưu ý: khi đã trừ số nguyên tố lớn nhất `p < x - prev` thì chắc chắn `x - p > prev`; nhánh kiểm tra chỉ có thể thất bại khi không trừ được gì.

### Các bước giải

1. Sàng các số nguyên tố đến `max(nums)`, lưu thành danh sách tăng dần.
2. Đặt `prev = 0`.
3. Với mỗi `x`: tìm nhị phân vị trí số nguyên tố đầu tiên `>= x - prev`, lùi một bước để được số lớn nhất `< x - prev`; nếu tồn tại thì trừ đi.
4. Nếu `x <= prev` trả về `false`; ngược lại `prev = x`.
5. Duyệt hết thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(M log log M + n log M) với `M = max(nums)`: sàng một lần, mỗi phần tử một lần tìm nhị phân.
- **Bộ nhớ:** O(M) cho mảng sàng.

### Sau bài này bạn nên biết

- Khi chỉ có ràng buộc "phần sau lớn hơn phần trước", hãy giữ phần trước **nhỏ nhất có thể**: đây là tham lam an toàn.
- Biến đổi điều kiện `x - p > prev` thành `p < x - prev` để đưa về bài tìm kiếm nhị phân quen thuộc.
- Cạm bẫy: số nguyên tố phải **nhỏ hơn hẳn** `x`; với `x - prev` nhỏ (≤ 2) không có số nguyên tố nào phù hợp.

### Bài nâng cao gợi ý

- [204. Count Primes](05-toan-va-bit.md#p0204): luyện kỹ sàng Eratosthenes.
- [2523. Closest Prime Numbers in Range](05-toan-va-bit.md#p2523): sàng rồi quét các số nguyên tố liên tiếp.
- [1827. Minimum Operations to Make the Array Increasing](11-tham-lam.md#p1827): cùng mẫu "giữ dãy tăng" bằng tham lam từ trái sang phải.
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): dãy tăng kết hợp tìm kiếm nhị phân ở mức khó hơn.

### Bài liên quan (cùng tag)

- [3605. Minimum Stability Factor of Array](#p3605) (Array, Binary Search, Greedy, Math, Number Theory)
- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy, Math)
- [2358. Maximum Number of Groups Entering a Competition](05-toan-va-bit.md#p2358) (Array, Binary Search, Greedy, Math)
- [2607. Make K-Subarray Sums Equal](11-tham-lam.md#p2607) (Array, Greedy, Math, Number Theory)
- [2790. Maximum Number of Groups With Increasing Length](#p2790) (Array, Binary Search, Greedy, Math)
- [2818. Apply Operations to Maximize Score](07-ngan-xep.md#p2818) (Array, Greedy, Math, Number Theory)

---

## <a id="p2602"></a>2602. Minimum Operations to Make All Array Elements Equal

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/) · [Lời giải 4 ngôn ngữ](../../medium/2602-minimum-operations-to-make-all-array-elements-equal/) · **[▶ Xem hoạt hình](../../medium/2602-minimum-operations-to-make-all-array-elements-equal/animation.html)**

### Bài toán hỏi gì

Cho một mảng và nhiều truy vấn. Với mỗi giá trị truy vấn `q`, tính tổng số bước tăng hoặc giảm 1 đơn vị cần để biến mọi phần tử thành `q`, tức là tổng `|x - q|` trên toàn mảng. Các truy vấn độc lập với nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[], queries: int[]) → int[]`

```text
nums = [3, 1, 6, 8], queries = [1, 5]
→ [14, 10]

nums = [2, 9, 6, 3], queries = [10]
→ [20]

nums = [5], queries = [5, 1, 1000000000]
→ [0, 4, 999999995]
```

### Giải thích ví dụ

Để mọi phần tử thành 1 cần `|3 - 1| + |1 - 1| + |6 - 1| + |8 - 1| = 2 + 0 + 5 + 7 = 14` bước. Để thành 5 cần `2 + 4 + 1 + 3 = 10` bước.

### Giới hạn

- `n = nums.length`
- `m = queries.length`
- `1 ≤ n, m ≤ 10⁵`
- `1 ≤ nums[i], queries[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn duyệt cả mảng, tốn O(n·m). Với n và m đến 10^5 thì quá chậm.
- **Quan sát:** dấu giá trị tuyệt đối gây khó. Nhưng nếu biết phần tử nào nhỏ hơn `q` và phần tử nào lớn hơn, thì `|x - q|` trở thành `q - x` hoặc `x - q`, đều là biểu thức tuyến tính, cộng dồn được.
- **Sắp xếp** mảng: các phần tử nhỏ hơn `q` tạo thành một **tiền tố**, phần còn lại là hậu tố. Vị trí ranh giới tìm bằng **tìm kiếm nhị phân**.
- Tổng của tiền tố và hậu tố lấy từ **mảng tổng tiền tố** trong O(1). Vậy mỗi truy vấn chỉ còn O(log n).

### Kiến thức cần có trước

- Sắp xếp và tìm kiếm nhị phân lower bound, như [35. Search Insert Position](#p0035).
- Mảng tổng tiền tố.
- Tràn số: kết quả có thể vượt 2^31, cần số nguyên 64 bit.

### Ý tưởng và sơ đồ

Với `i` là số phần tử nhỏ hơn `q`:

- phần bên trái cần tăng lên: `q·i - prefix[i]`
- phần bên phải cần giảm xuống: `(prefix[n] - prefix[i]) - q·(n - i)`

Ví dụ `nums = [3, 1, 6, 8]` sắp xếp thành `[1, 3, 6, 8]`, `prefix = [0, 1, 4, 10, 18]`, truy vấn `q = 5`:

```mermaid
flowchart LR
    S["Mảng đã sắp xếp<br/>[1, 3, 6, 8]"] --> B["Tìm nhị phân:<br/>i = 2 phần tử < 5"]
    B --> L["Trái: 5·2 - 4 = 6"]
    B --> R["Phải: (18 - 4) - 5·2 = 4"]
    L --> T(["Tổng = 10"])
    R --> T
```

Quy trình tổng thể:

```mermaid
flowchart TD
    A["Sắp xếp nums"] --> P["Dựng prefix[0..n]"]
    P --> Q["Lấy truy vấn q"]
    Q --> BS["i = lower_bound(nums, q)"]
    BS --> F["Đáp án = (q·i - prefix[i])<br/>+ (prefix[n] - prefix[i] - q·(n - i))"]
    F --> Q
```

### Các bước giải

1. Sao chép và sắp xếp `nums`; dựng `prefix` với `prefix[0] = 0`.
2. Với mỗi truy vấn `q`, tìm `i` = số phần tử nhỏ hơn `q`.
3. Tính phần trái và phần phải theo công thức trên, cộng lại, đưa vào kết quả.

### Độ phức tạp

- **Thời gian:** O((n + m) log n): sắp xếp một lần, mỗi truy vấn một lần tìm nhị phân.
- **Bộ nhớ:** O(n) cho bản sắp xếp và mảng tiền tố.

### Sau bài này bạn nên biết

- Mẫu **"tổng khoảng cách tuyệt đối tới một điểm"**: sắp xếp + tách tại điểm đó + tổng tiền tố.
- Nhiều truy vấn trên cùng một mảng tĩnh → tiền xử lý một lần (sắp xếp, tiền tố) rồi trả lời nhanh.
- Cạm bẫy: tích `q·i` có thể tràn kiểu `int`; trong C# phải ép sang `long` trước khi nhân.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): chọn điểm đích tốt nhất (trung vị) thay vì cho sẵn.
- [1685. Sum of Absolute Differences in a Sorted Array](18-mang-cong-don-va-cay-fenwick.md#p1685): cùng công thức tiền tố, tính cho từng phần tử.
- [2448. Minimum Cost to Make Array Equal](#p2448): có thêm trọng số, cần trung vị có trọng số.
- [2615. Sum of Distances](18-mang-cong-don-va-cay-fenwick.md#p2615): cùng công thức nhưng trên các nhóm chỉ số.

### Bài liên quan (cùng tag)

- [1508. Range Sum of Sorted Subarray Sums](#p1508) (Array, Binary Search, Prefix Sum, Sorting)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Prefix Sum, Sorting)
- [1889. Minimum Space Wasted From Packaging](#p1889) (Array, Binary Search, Prefix Sum, Sorting)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Prefix Sum, Sorting)
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251) (Array, Binary Search, Prefix Sum, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Binary Search, Prefix Sum, Sorting)

---

## <a id="p2616"></a>2616. Minimize the Maximum Difference of Pairs

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Dynamic Programming, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/2616-minimize-the-maximum-difference-of-pairs/) · **[▶ Xem hoạt hình](../../medium/2616-minimize-the-maximum-difference-of-pairs/animation.html)**

### Bài toán hỏi gì

Chọn ra `p` cặp chỉ số rời nhau (mỗi chỉ số dùng tối đa một lần) sao cho **độ chênh lớn nhất** trong các cặp là nhỏ nhất có thể, rồi trả về giá trị nhỏ nhất đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimizeMax(nums: int[], p: int) → int`

```text
nums = [10, 1, 2, 7, 1, 3], p = 2
→ 1

nums = [4, 2, 1, 2], p = 1
→ 0

nums = [5], p = 0
→ 0
```

### Giải thích ví dụ

Ghép hai số `1` (chỉ số 1 và 4) có độ chênh 0, rồi ghép `2` với `3` (chỉ số 2 và 5) có độ chênh 1, nên độ chênh lớn nhất là 1. Không thể đạt 0 cho cả hai cặp vì ngoài cặp số `1`, mảng không còn hai số nào bằng nhau.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`
- `0 ≤ p ≤ (nums.length)/2`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách ghép cặp, số cách bùng nổ theo cấp giai thừa. Ngay cả quy hoạch động trên bitmask cũng không chịu nổi n tới 10^5.
- **Câu hỏi đảo chiều:** thay vì hỏi "đáp án nhỏ nhất là bao nhiêu?", hãy hỏi "với ngưỡng `d` cho trước, có ghép được `p` cặp mà mọi cặp chênh không quá `d` không?". Câu trả lời có tính **đơn điệu**: nếu `d` được thì mọi `d' > d` cũng được. Đó là tín hiệu của **tìm kiếm nhị phân trên đáp án**.
- **Kiểm tra một ngưỡng thế nào?** Sắp xếp mảng. Một cặp tốt luôn có thể thay bằng hai phần tử **kề nhau** trong mảng đã sắp (cặp kề luôn chênh ít hơn hoặc bằng). Đi từ trái sang, gặp `a[i] - a[i-1] <= d` thì ghép ngay rồi nhảy hai bước.
- **Vì sao tham lam ghép sớm là đúng?** Phần tử `a[i-1]` chỉ còn có thể ghép với `a[i]` (bên trái đã xử lý xong). Nếu bỏ qua cặp này để dành `a[i]` cho `a[i+1]`, ta cũng chỉ được một cặp, không lợi hơn. Vậy ghép sớm không bao giờ làm số cặp giảm.

### Kiến thức cần có trước

- Sắp xếp và tính chất "phần tử gần nhau nhất nằm kề nhau" sau khi sắp.
- Tìm kiếm nhị phân cơ bản [704. Binary Search](#p0704) và dạng tìm biên trái.
- Lập luận tham lam bằng phép hoán đổi (exchange argument).

### Ý tưởng và sơ đồ

Ví dụ `nums = [10, 1, 2, 7, 1, 3]`, `p = 2`. Sau khi sắp: `[1, 1, 2, 3, 7, 10]`.

```mermaid
flowchart TD
    S["lo = 0, hi = 10 - 1 = 9"] --> M1["mid = 4: ghép (1,1), (2,3)<br/>2 cặp ≥ p → hi = 4"]
    M1 --> M2["mid = 2: ghép (1,1), (2,3)<br/>2 cặp → hi = 2"]
    M2 --> M3["mid = 1: ghép (1,1), (2,3)<br/>2 cặp → hi = 1"]
    M3 --> M4["mid = 0: chỉ ghép (1,1)<br/>1 cặp < p → lo = 1"]
    M4 --> R(["lo = hi = 1: trả về 1"])
```

Bên trong mỗi lần kiểm tra, con trỏ quét tham lam như sau:

```mermaid
flowchart LR
    I["i = 1"] --> Q{"a[i] - a[i-1] <= d?"}
    Q -- "Có" --> T["đếm += 1<br/>i += 2"]
    Q -- "Không" --> K["i += 1"]
    T --> C{"i < n?"}
    K --> C
    C -- "Có" --> Q
    C -- "Không" --> R(["so sánh đếm với p"])
```

### Các bước giải

1. Sắp xếp `nums`.
2. Đặt `lo = 0`, `hi = max - min`.
3. Khi `lo < hi`: lấy `mid`, đếm số cặp tham lam với ngưỡng `mid`.
4. Nếu đếm được ít nhất `p` cặp thì `hi = mid`, ngược lại `lo = mid + 1`.
5. Trả về `lo` (với `p = 0` đáp án tự nhiên là 0).

### Độ phức tạp

- **Thời gian:** O(n log n) để sắp xếp, cộng O(n log V) cho tìm nhị phân, V là khoảng giá trị.
- **Bộ nhớ:** O(n) cho bản sao đã sắp (hoặc O(1) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Dạng "**cực tiểu hoá giá trị lớn nhất**" (minimize the maximum) gần như luôn gợi ý tìm nhị phân trên đáp án kèm một hàm kiểm tra tham lam.
- Sau khi sắp xếp, ghép cặp tối ưu thường chỉ cần xét phần tử kề nhau.
- Viết hàm kiểm tra trả về **số lượng** (bao nhiêu cặp) thay vì chỉ đúng/sai giúp dễ suy luận tính đơn điệu.
- Cẩn thận trường hợp `p = 0` và mảng một phần tử: khoảng tìm kiếm là `[0, 0]`.

### Bài nâng cao gợi ý

- [410. Split Array Largest Sum](#p0410): cùng khuôn "cực tiểu hoá giá trị lớn nhất" bằng tìm nhị phân trên đáp án.
- [875. Koko Eating Bananas](#p0875): tìm nhị phân trên tốc độ với hàm kiểm tra đơn điệu.
- [1011. Capacity To Ship Packages Within D Days](#p1011): hàm kiểm tra tham lam theo thứ tự, rất giống bài này.
- [2560. House Robber IV](#p2560): tìm nhị phân trên đáp án kết hợp tham lam "không lấy hai phần tử kề nhau".

### Bài liên quan (cùng tag)

- [3534. Path Existence Queries in a Graph II](#p3534) (Array, Binary Search, Dynamic Programming, Greedy, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Dynamic Programming, Sorting)
- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Greedy, Sorting)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting)
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Dynamic Programming, Greedy, Sorting)

---

## <a id="p2790"></a>2790. Maximum Number of Groups With Increasing Length

**Độ khó:** Khó · **Tag:** Array, Math, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/) · [Lời giải 4 ngôn ngữ](../../hard/2790-maximum-number-of-groups-with-increasing-length/) · **[▶ Xem hoạt hình](../../hard/2790-maximum-number-of-groups-with-increasing-length/animation.html)**

### Bài toán hỏi gì

Số `i` được dùng trong tối đa `usageLimits[i]` nhóm. Mỗi nhóm gồm các số khác nhau, và mỗi nhóm phải **lớn hơn hẳn** nhóm trước về số phần tử. Tìm số nhóm nhiều nhất có thể tạo.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxIncreasingGroups(usageLimits: int[]) → int`

```text
usageLimits = [1, 2, 5]
→ 3

usageLimits = [2, 1, 2]
→ 2

usageLimits = [1, 1]
→ 1
```

### Giải thích ví dụ

Có thể tạo ba nhóm `{2}`, `{1, 2}`, `{0, 1, 2}` với kích thước 1, 2, 3. Số 0 dùng 1 lần, số 1 dùng 2 lần, số 2 dùng 3 lần, đều trong giới hạn `[1, 2, 5]`. Chỉ có 3 số khác nhau nên không có nhóm nào lớn hơn 3 phần tử, và 3 nhóm là tối đa.

### Giới hạn

- `1 ≤ usageLimits.length ≤ 10⁵`
- `1 ≤ usageLimits[i] ≤ 10⁹`

### Cách nghĩ

- **Đơn giản hóa kích thước:** nếu tạo được `k` nhóm thì cũng tạo được `k` nhóm với kích thước đúng `1, 2, ..., k` (bớt phần tử khỏi nhóm không phá ràng buộc nào). Vậy câu hỏi là: với `k` nào thì "cầu thang" `1, 2, ..., k` lấp được? Tổng số ô cần là `k(k+1)/2`.
- **Hình dung:** mỗi nhóm là một cột cao `1..k`; số `i` đóng góp tối đa `usageLimits[i]` ô, không bao giờ hai ô trong cùng một cột.
- **Cách 1, tìm kiếm nhị phân:** `k` khả thi thì `k - 1` cũng khả thi (tính đơn điệu), nên có thể tìm nhị phân trên `k` với một hàm kiểm tra. Đúng, nhưng cần viết hàm kiểm tra cẩn thận.
- **Cách 2, tham lam gọn hơn:** sắp các giới hạn tăng dần, cộng dồn vào `total`. Mỗi khi `total` chạm số tam giác kế tiếp `(k+1)(k+2)/2`, mở thêm nhóm thứ `k + 1`.
- **Vì sao tham lam đúng (trực giác):**
  - Mỗi số mới mở tối đa một nhóm, nên `k` không vượt quá số lượng số đã xét: không cột nào cần hai ô của cùng một số.
  - Phần dư chuyển tiếp được: số có giới hạn lớn đến sau có thể đổ phần dư vào các cột cao mà các số nhỏ không với tới. Vì đã sắp tăng dần, chỉ **tổng cộng dồn** là quan trọng.
- Lời giải trong repo được đối chiếu với một vét cạn bằng luồng cực đại (max-flow) trên nhiều bộ dữ liệu ngẫu nhiên nhỏ.

### Kiến thức cần có trước

- Sắp xếp và tổng tiền tố.
- Số tam giác `1 + 2 + ... + k = k(k+1)/2`.
- Tư duy tham lam và tìm kiếm nhị phân trên đáp án.
- Tràn số: tổng tới khoảng 10^14, dùng `long` trong C#.

### Ý tưởng và sơ đồ

Một bước của vòng lặp tham lam:

```mermaid
flowchart TD
    A["Lấy u kế tiếp (đã sắp tăng)"] --> B["total = total + u"]
    B --> Q{"total ≥ (k+1)(k+2)/2 ?"}
    Q -- "Có" --> C["k = k + 1<br/>(mở nhóm mới)"]
    Q -- "Không" --> D["Giữ k, phần dư để dành"]
    C --> N["Sang u tiếp theo"]
    D --> N
```

Lần theo `usageLimits = [1, 2, 5]`:

```mermaid
flowchart LR
    S["total = 0, k = 0"] --> A["u = 1: total = 1 ≥ 1<br/>k = 1"]
    A --> B["u = 2: total = 3 ≥ 3<br/>k = 2"]
    B --> C["u = 5: total = 8 ≥ 6<br/>k = 3"]
    C --> R(["3 nhóm: {2}, {1,2}, {0,1,2}"])
```

Với `[2, 1, 2]` (sắp thành `[1, 2, 2]`): `total` đi 1, 3, 5; lần cuối cần 6 nên chỉ được `k = 2`.

### Các bước giải

1. Sắp `usageLimits` tăng dần.
2. `total = 0`, `k = 0`.
3. Với mỗi `u`: `total += u`; nếu `total ≥ (k+1)(k+2)/2` thì tăng `k`.
4. Trả về `k`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp (O(1) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- **Chuẩn hóa đáp án:** nếu có đáp án tốt thì có đáp án ở dạng đơn giản nhất (kích thước `1..k`); bước này thu hẹp không gian tìm kiếm rất nhiều.
- So **tổng tiền tố của dãy đã sắp** với **số tam giác** là mẫu hay gặp trong các bài "phân phối tài nguyên thành bậc thang".
- Khi tham lam khó chứng minh, hãy viết một vét cạn nhỏ (ở đây là max-flow) để đối chiếu.
- Luôn kiểm tra kiểu số: `k(k+1)/2` và tổng các giới hạn đều vượt `int`.

### Bài nâng cao gợi ý

- [2358. Maximum Number of Groups Entering a Competition](05-toan-va-bit.md#p2358): bản dễ hơn, cũng là cầu thang kích thước tăng dần và số tam giác.
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838): sắp xếp và tổng tiền tố để kiểm tra khả thi.
- [2576. Find the Maximum Number of Marked Indices](11-tham-lam.md#p2576): tham lam sau khi sắp, kèm tìm kiếm nhị phân trên đáp án.

### Bài liên quan (cùng tag)

- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy, Math, Sorting)
- [2967. Minimum Cost to Make Array Equalindromic](#p2967) (Array, Binary Search, Greedy, Math, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Math, Sorting)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Binary Search, Math, Sorting)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting)

---

## <a id="p2812"></a>2812. Find the Safest Path in a Grid

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-safest-path-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../medium/2812-find-the-safest-path-in-a-grid/) · **[▶ Xem hoạt hình](../../medium/2812-find-the-safest-path-in-a-grid/animation.html)**

### Bài toán hỏi gì

Trên lưới n x n có một số ô chứa kẻ trộm. Độ an toàn của một đường đi (đi bốn hướng) từ góc trên trái tới góc dưới phải là khoảng cách Manhattan nhỏ nhất từ một ô trên đường tới một kẻ trộm bất kỳ. Tìm độ an toàn lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumSafenessFactor(grid: int[][]) → int`

```text
grid = [[1, 0, 0], [0, 0, 0], [0, 0, 1]]
→ 0

grid = [[0, 0, 1], [0, 0, 0], [0, 0, 0]]
→ 2

grid = [[0, 0, 0, 1], [0, 0, 0, 0], [0, 0, 0, 0], [1, 0, 0, 0]]
→ 2
```

### Giải thích ví dụ

Ô xuất phát `(0, 0)` chính là ô có kẻ trộm nên khoảng cách bằng 0, mọi đường đi đều có độ an toàn 0. Ở ví dụ thứ hai, kẻ trộm ở `(0, 2)`; đi dọc cột trái rồi theo hàng cuối thì các ô cách kẻ trộm `2, 3, 4, 3, 2`, nên độ an toàn là 2.

### Giới hạn

- `1 ≤ grid.length = n ≤ 400`
- `grid[i].length = n`
- `grid[i][j]` là `0` hoặc `1`
- Có ít nhất một kẻ trộm trong `grid`

### Cách nghĩ

- **Ngây thơ:** với mỗi ô, tính khoảng cách tới mọi kẻ trộm: O(n² × số kẻ trộm), có thể tới O(n⁴). Rồi còn phải chọn đường đi.
- **Bước 1, khoảng cách:** "khoảng cách tới nguồn gần nhất" là dấu hiệu của **BFS nhiều nguồn**: đưa mọi kẻ trộm vào hàng đợi cùng lúc với khoảng cách 0, mỗi ô được thăm đúng một lần. Trên lưới không vật cản, khoảng cách BFS bằng khoảng cách Manhattan tới kẻ trộm gần nhất.
- **Bước 2, đường đi:** giờ mỗi ô có giá trị `dist`, cần đường đi **cực đại hoá giá trị nhỏ nhất** trên đường (bài "nút cổ chai"). Có ba cách quen thuộc: tìm nhị phân trên đáp án rồi BFS, Dijkstra với hàng đợi ưu tiên cực đại, hoặc **mở ô theo thứ tự giảm dần** với union-find.
- Lời giải dùng cách thứ ba: mở dần các ô an toàn nhất, nối với hàng xóm đã mở. Khoảnh khắc hai góc thuộc cùng một tập, mọi ô trên con đường nối chúng đều có `dist` ít nhất bằng mức đang mở, và không thể tốt hơn vì ở mức cao hơn chúng chưa nối được.
- Vì `dist < 2n`, ta chia ô vào các **xô** theo khoảng cách, khỏi phải sắp xếp.

### Kiến thức cần có trước

- BFS trên lưới, BFS nhiều nguồn như [994. Rotting Oranges](14-do-thi-bfs-dfs.md#p0994) hay [542. 01 Matrix](14-do-thi-bfs-dfs.md#p0542).
- Cấu trúc union-find với nén đường đi.
- Ý tưởng đường đi nút cổ chai như [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631).

### Ý tưởng và sơ đồ

Hai pha của lời giải:

```mermaid
flowchart TD
    A["Đưa mọi kẻ trộm vào hàng đợi, dist = 0"] --> B["BFS: dist của mọi ô"]
    B --> C["Chia ô vào xô theo dist"]
    C --> D["d từ lớn xuống 0: mở các ô của xô d,<br/>union với hàng xóm đã mở"]
    D --> E{"Hai góc đã mở<br/>và cùng tập?"}
    E -- "Có" --> R(["Trả về d"])
    E -- "Không" --> D
```

Ví dụ lưới 3 x 3 có kẻ trộm ở góc trên phải, bảng `dist`:

```mermaid
flowchart LR
    R0["Hàng 0: 2 1 0"] --> R1["Hàng 1: 3 2 1"] --> R2["Hàng 2: 4 3 2"]
    R2 --> K["Mở dần từ 4 xuống:<br/>đến d = 2 thì hai góc nối được"]
    K --> Ans(["Đáp án 2"])
```

Góc trên trái có `dist = 2`, nên không đường nào an toàn hơn 2; đường đi xuống rồi sang phải dùng các ô 2, 3, 4, 3, 2.

### Các bước giải

1. Nếu một trong hai góc có kẻ trộm, trả về 0.
2. BFS nhiều nguồn từ mọi kẻ trộm để có `dist` của mọi ô.
3. Đặt mỗi ô vào xô `dist` của nó.
4. Với `d` từ lớn xuống 0: mở các ô trong xô `d`, union với hàng xóm đã mở; nếu hai góc đã mở và cùng gốc, trả về `d`.

### Độ phức tạp

- **Thời gian:** O(n² α(n²)): BFS và union-find mỗi cái chạm mỗi ô một số lần hằng số.
- **Bộ nhớ:** O(n²).

### Sau bài này bạn nên biết

- "Khoảng cách tới nguồn gần nhất" → BFS nhiều nguồn, không phải BFS từ từng nguồn.
- Bài "cực đại hoá giá trị nhỏ nhất trên đường đi" có ba lối giải: tìm nhị phân + BFS, Dijkstra biến thể, union-find theo thứ tự giá trị.
- Khi giá trị có miền nhỏ, sắp xếp đếm (chia xô) thay cho sắp xếp so sánh.

### Bài nâng cao gợi ý

- [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631): đường đi tối thiểu hoá chênh lệch lớn nhất, cùng họ nút cổ chai.
- [778. Swim in Rising Water](14-do-thi-bfs-dfs.md#p0778): mở ô theo mực nước tăng dần, union-find hoặc Dijkstra.
- [542. 01 Matrix](14-do-thi-bfs-dfs.md#p0542): BFS nhiều nguồn tính khoảng cách tới số 0 gần nhất.

### Bài liên quan (cùng tag)

- [778. Swim in Rising Water](14-do-thi-bfs-dfs.md#p0778) (Array, Binary Search, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631) (Array, Binary Search, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [1970. Last Day Where You Can Still Cross](14-do-thi-bfs-dfs.md#p1970) (Array, Binary Search, Breadth-First Search, Matrix, Union-Find)
- [2503. Maximum Number of Points From Grid Queries](14-do-thi-bfs-dfs.md#p2503) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [2617. Minimum Number of Visited Cells in a Grid](14-do-thi-bfs-dfs.md#p2617) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Breadth-First Search, Matrix, Union-Find)

---

## <a id="p2861"></a>2861. Maximum Number of Alloys

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-alloys/) · [Lời giải 4 ngôn ngữ](../../medium/2861-maximum-number-of-alloys/) · **[▶ Xem hoạt hình](../../medium/2861-maximum-number-of-alloys/animation.html)**

### Bài toán hỏi gì

Có nhiều máy, mỗi máy dùng một công thức cố định gồm `n` loại kim loại để tạo một hợp kim. Ta có sẵn một ít mỗi loại kim loại và được mua thêm theo đơn giá trong giới hạn ngân sách. Mọi hợp kim phải làm trên **cùng một máy**. Tìm số hợp kim nhiều nhất có thể tạo ra.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxNumberOfAlloys(n: int, k: int, budget: int, composition: int[][], stock: int[], cost: int[]) → int`

```text
n = 3
k = 2
budget = 15
composition = [[1, 1, 1], [1, 1, 10]]
stock = [0, 0, 0]
cost = [1, 2, 3]
→ 2

n = 3
k = 2
budget = 15
composition = [[1, 1, 1], [1, 1, 10]]
stock = [0, 0, 100]
cost = [1, 2, 3]
→ 5

n = 2
k = 3
budget = 10
composition = [[2, 1], [1, 2], [1, 1]]
stock = [1, 1]
cost = [5, 5]
→ 2
```

### Giải thích ví dụ

Dùng máy thứ nhất, mỗi hợp kim tốn `1 + 2 + 3 = 6` vì kho trống. Làm 2 hợp kim hết 12, còn 3 hợp kim hết 18, vượt ngân sách 15. Máy thứ hai cần `1 + 2 + 30 = 33` cho một hợp kim nên không làm được cái nào.

### Giới hạn

- `1 ≤ n, k ≤ 100`
- `0 ≤ budget ≤ 10⁸`
- `composition.length = k`
- `composition[i].length = n`
- `1 ≤ composition[i][j] ≤ 100`
- `stock.length = cost.length = n`
- `0 ≤ stock[i] ≤ 10⁸`
- `1 ≤ cost[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** với mỗi máy, thử `x = 1, 2, 3, ...` cho tới khi hết tiền. Nhưng `x` có thể lên tới khoảng 2·10⁸: quá chậm.
- **Quan sát đơn điệu:** nếu làm được `x` hợp kim thì chắc chắn làm được `x - 1`. Câu hỏi "làm được `x` không?" có câu trả lời dạng `đúng, đúng, ..., đúng, sai, sai, ...`. Đó là dấu hiệu của **tìm kiếm nhị phân trên đáp án**.
- **Kiểm tra một `x` rất dễ:** với từng kim loại, cần `comp[j] · x`, đã có `stock[j]`, phải mua `max(0, comp[j] · x - stock[j])` đơn vị. Cộng chi phí và so với ngân sách. Mất O(n).
- **Cận trên:** mỗi công thức dùng ít nhất 1 đơn vị mỗi loại, nên `x` không vượt quá `min(stock) + budget`.
- Ràng buộc "cùng một máy" nghĩa là ta làm nhị phân riêng cho từng máy rồi lấy max. Mẹo nhỏ: bắt đầu nhị phân từ đáp án tốt nhất hiện có, vì chỉ đáp án lớn hơn mới đáng quan tâm.
- **Cẩn thận tràn số:** `comp · x · cost` có thể lên tới khoảng 10¹⁴. C# dùng `long`; JS/TS dừng cộng ngay khi vượt ngân sách nên số vẫn chính xác.

### Kiến thức cần có trước

- Tìm kiếm nhị phân cơ bản, xem [35. Search Insert Position](#p0035).
- Tìm kiếm nhị phân trên đáp án (hàm kiểm tra đơn điệu).
- Ý thức về tràn số nguyên 32 bit.

### Ý tưởng và sơ đồ

Mô hình "tìm kiếm nhị phân trên đáp án":

```mermaid
flowchart TD
    S["lo = best, hi = min(stock) + budget"] --> Q{"lo < hi?"}
    Q -- "Không" --> E(["Đáp án máy này: lo"])
    Q -- "Có" --> M["mid = (lo + hi + 1) / 2"]
    M --> C{"Chi phí mua cho mid hợp kim<br/>không vượt ngân sách?"}
    C -- "Có" --> L["lo = mid"]
    C -- "Không" --> H["hi = mid - 1"]
    L --> Q
    H --> Q
```

Ví dụ 3 kim loại, ngân sách 15, kho rỗng, giá `[1, 2, 3]`. Máy 1 dùng `[1, 1, 1]`: mỗi hợp kim tốn 6, nên làm được 2 (tốn 12). Máy 2 dùng `[1, 1, 10]`: mỗi hợp kim tốn 33, không làm được cái nào.

```mermaid
flowchart LR
    A["Máy 1: x = 2<br/>chi phí 12 <= 15"] --> B["Máy 1: x = 3<br/>chi phí 18 > 15"]
    B --> C["Máy 1 cho 2"]
    D["Máy 2: x = 1<br/>chi phí 33 > 15"] --> F["Máy 2 cho 0"]
    C --> R(["Đáp án 2"])
    F --> R
```

### Các bước giải

1. Đặt `hi = min(stock) + budget`, `best = 0`.
2. Với mỗi máy, tìm nhị phân `x` lớn nhất trong `[best, hi]` sao cho tổng chi phí mua thêm không vượt `budget`.
3. Cập nhật `best` và trả về sau khi xét hết các máy.

### Độ phức tạp

- **Thời gian:** O(k · n · log(min(stock) + budget)), với k máy và n loại kim loại.
- **Bộ nhớ:** O(1) ngoài dữ liệu vào.

### Sau bài này bạn nên biết

- Câu hỏi "tối đa bao nhiêu" mà kiểm tra một con số cụ thể thì dễ: nghĩ ngay tới **nhị phân trên đáp án**.
- Viết `mid = (lo + hi + 1) / 2` khi tìm giá trị **lớn nhất** thỏa mãn để vòng lặp không kẹt.
- Luôn ước lượng độ lớn của chi phí: dừng sớm khi vượt ngân sách vừa nhanh vừa tránh tràn số.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): nhị phân trên tốc độ ăn, hàm kiểm tra tương tự.
- [1011. Capacity To Ship Packages Within D Days](#p1011): nhị phân trên sức chứa.
- [2226. Maximum Candies Allocated to K Children](#p2226): nhị phân tìm giá trị lớn nhất khả thi.
- [410. Split Array Largest Sum](#p0410): bài khó hơn cùng khuôn mẫu.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p2967"></a>2967. Minimum Cost to Make Array Equalindromic

**Độ khó:** Trung bình · **Tag:** Array, Math, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-make-array-equalindromic/) · [Lời giải 4 ngôn ngữ](../../medium/2967-minimum-cost-to-make-array-equalindromic/) · **[▶ Xem hoạt hình](../../medium/2967-minimum-cost-to-make-array-equalindromic/animation.html)**

### Bài toán hỏi gì

Đưa mọi phần tử của mảng về cùng một giá trị `y`, trong đó `y` phải là số nguyên dương đối xứng (palindrome) nhỏ hơn 10^9. Đổi `x` thành `y` tốn `|x - y|`. Tìm tổng chi phí nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumCost(nums: int[]) → int`

```text
nums = [1, 2, 3, 4, 5]
→ 6

nums = [10, 12, 13, 14, 15]
→ 11

nums = [22, 33, 22, 33, 22]
→ 22
```

### Giải thích ví dụ

Đưa tất cả về `y = 3`, vốn là số đối xứng vì chỉ có một chữ số. Chi phí là `2 + 1 + 0 + 1 + 2 = 6`. Chọn `y = 2` hay `y = 4` đều tốn 7, còn các giá trị xa hơn thì tốn hơn nữa.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Bỏ ràng buộc palindrome trước:** bài toán "chọn `y` để tổng `|x - y|` nhỏ nhất" có đáp án kinh điển là **trung vị**. Lý do: dịch `y` sang phải một đơn vị thì mỗi phần tử bên trái tốn thêm 1, mỗi phần tử bên phải bớt 1; tổng giảm khi còn nhiều phần tử bên phải hơn, và dừng giảm đúng ở trung vị.
- **Tính lồi:** hàm `f(y) = Σ|x - y|` giảm dần đến trung vị rồi tăng dần. Đây là điểm mấu chốt: nếu đáp án bắt buộc thuộc một tập con (các palindrome), thì ứng viên tốt nhất chỉ có thể là **palindrome gần nhất bên trái** hoặc **gần nhất bên phải** trung vị. Mọi palindrome xa hơn về cùng phía đều tốn ít nhất bằng.
- **Tìm palindrome gần nhất:** có thể dựng bằng cách lật nửa đầu chữ số, nhưng đơn giản hơn là bước từng số từ trung vị và kiểm tra. Các palindrome dưới 10^9 khá dày (khoảng cách giữa hai palindrome liên tiếp cỡ 10^4 trở xuống), nên việc bước là đủ nhanh.
- Vậy bài toán gồm ba mảnh quen thuộc: trung vị, tính lồi, và kiểm tra palindrome.

### Kiến thức cần có trước

- Trung vị tối thiểu tổng khoảng cách tuyệt đối.
- Hàm lồi: cực tiểu trên một tập con nằm ở hai phần tử kề cực tiểu toàn cục.
- [9. Palindrome Number](05-toan-va-bit.md#p0009): kiểm tra một số có đối xứng không.

### Ý tưởng và sơ đồ

Hình dạng của hàm chi phí và vị trí hai ứng viên:

```mermaid
flowchart LR
    A["y nhỏ:<br/>chi phí cao"] -- "giảm" --> L["lo = palindrome<br/>≤ trung vị"]
    L -- "giảm" --> M["trung vị<br/>(cực tiểu không ràng buộc)"]
    M -- "tăng" --> H["hi = palindrome<br/>≥ trung vị"]
    H -- "tăng" --> B["y lớn:<br/>chi phí cao"]
```

Ví dụ với `nums = [10, 12, 13, 14, 15]`: trung vị là 13.

```mermaid
flowchart TD
    S["Sắp xếp, trung vị = 13"] --> D["Bước xuống: 13, 12 → 11 là palindrome<br/>lo = 11"]
    S --> U["Bước lên: 13, ..., 21 → 22 là palindrome<br/>hi = 22"]
    D --> C1["cost(11) = 1+1+2+3+4 = 11"]
    U --> C2["cost(22) = 12+10+9+8+7 = 46"]
    C1 --> R(["Đáp án 11"])
    C2 --> R
```

### Các bước giải

1. Sắp xếp và lấy trung vị `m = arr[n / 2]`.
2. Từ `m` bước xuống đến palindrome đầu tiên `lo`; bước lên đến palindrome đầu tiên `hi`.
3. Tính `cost(y) = Σ|x - y|` cho `lo` và `hi`, trả về giá trị nhỏ hơn.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, cộng O(G · d) để tìm palindrome (G là khoảng cách giữa các palindrome, d là số chữ số), cộng O(n) cho hai lần tính chi phí.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- "Tổng khoảng cách tuyệt đối nhỏ nhất" gần như luôn dẫn tới trung vị.
- Khi đáp án bị giới hạn trong một tập con, dùng tính lồi để chỉ thử hai ứng viên kề cực tiểu toàn cục.
- Tổng chi phí có thể vượt 32 bit (n · 10^9), dùng kiểu 64 bit.
- Với mảng độ dài chẵn, mọi giá trị giữa hai phần tử giữa đều là trung vị; lấy một trong hai là đủ vì hàm phẳng trên đoạn đó.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): phiên bản không ràng buộc, trung vị thuần túy.
- [2448. Minimum Cost to Make Array Equal](#p2448): có trọng số, dùng trung vị có trọng số hoặc tìm kiếm nhị phân trên hàm lồi.
- [564. Find the Closest Palindrome](05-toan-va-bit.md#p0564): dựng palindrome gần nhất bằng cách lật nửa đầu, không bước từng số.

### Bài liên quan (cùng tag)

- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy, Math, Sorting)
- [2790. Maximum Number of Groups With Increasing Length](#p2790) (Array, Binary Search, Greedy, Math, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Math, Sorting)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Binary Search, Math, Sorting)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting)

---

## <a id="p3048"></a>3048. Earliest Second to Mark Indices I

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/earliest-second-to-mark-indices-i/) · [Lời giải 4 ngôn ngữ](../../medium/3048-earliest-second-to-mark-indices-i/) · **[▶ Xem hoạt hình](../../medium/3048-earliest-second-to-mark-indices-i/animation.html)**

### Bài toán hỏi gì

Có `n` chỉ số với giá trị ban đầu và một lịch `changeIndices` dài `m` giây. Mỗi giây ta được: giảm một giá trị bất kỳ đi 1, hoặc đánh dấu chỉ số mà lịch chỉ định ở giây đó nếu giá trị của nó đã về 0, hoặc không làm gì. Hỏi giây sớm nhất mà mọi chỉ số đều có thể được đánh dấu, hoặc -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `earliestSecondToMarkIndices(nums: int[], changeIndices: int[]) → int`

```text
nums = [2, 2, 0], changeIndices = [2, 2, 2, 2, 3, 2, 2, 1]
→ 8

nums = [1, 3], changeIndices = [1, 1, 1, 2, 1, 1, 1]
→ 6

nums = [0, 1], changeIndices = [2, 2, 2]
→ -1
```

### Giải thích ví dụ

Các chỉ số đánh từ 1. Giây 1 và 2 giảm chỉ số 1 về 0, giây 3 và 4 giảm chỉ số 2 về 0. Giây 5 đánh dấu chỉ số 3, giây 6 đánh dấu chỉ số 2, giây 7 không làm gì, giây 8 đánh dấu chỉ số 1. Lịch chỉ cho đánh dấu chỉ số 1 ở giây 8, nên không thể xong sớm hơn.

### Giới hạn

- `1 ≤ n = nums.length ≤ 2000`
- `0 ≤ nums[i] ≤ 10⁹`
- `1 ≤ m = changeIndices.length ≤ 2000`
- `1 ≤ changeIndices[i] ≤ n`

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi lựa chọn ở từng giây: bùng nổ tổ hợp.
- **Tính đơn điệu:** nếu làm được trong `t` giây thì cũng làm được trong `t + 1` giây (giây thừa cứ đứng yên). Câu hỏi "giây sớm nhất" với tính chất đơn điệu là dấu hiệu của **tìm kiếm nhị phân trên đáp án**. Việc còn lại là trả lời câu hỏi dễ hơn: *với `t` cố định, có làm được không?*
- **Đánh dấu lúc nào là tốt nhất?** Chỉ số `i` chỉ đánh dấu được vào các giây mà lịch gọi tên nó. Chọn **lần xuất hiện cuối cùng** trong `t` giây đầu là tốt nhất: trước đó có nhiều giây nhất để giảm giá trị của nó về 0. Nếu `i` không xuất hiện thì chắc chắn thất bại.
- **Kiểm tra tham lam:** đi xuôi theo thời gian. Mỗi giây không phải "giây đánh dấu" là một giây rảnh, cộng vào quỹ. Đến giây đánh dấu của `i`, quỹ phải có ít nhất `nums[i]` giây để trả cho các lần giảm; trừ đi rồi đi tiếp. Thứ tự giảm không quan trọng, chỉ cần quỹ đủ trước hạn chót, giống bài xếp lịch với hạn chót.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án (binary search on the answer), như [875. Koko Eating Bananas](#p0875).
- Lập luận tham lam với hạn chót: làm việc gần hạn trước, dồn công việc vào các khoảng rảnh trước hạn.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 2, 0]`, lịch `[2, 2, 2, 2, 3, 2, 2, 1]`, thử `t = 8`. Lần cuối: chỉ số 2 ở giây 7, chỉ số 3 ở giây 5, chỉ số 1 ở giây 8.

```mermaid
flowchart LR
    S1["Giây 1-4: rảnh<br/>quỹ = 4"] --> S5["Giây 5: đánh dấu chỉ số 3<br/>cần 0, quỹ = 4"]
    S5 --> S6["Giây 6: rảnh<br/>quỹ = 5"]
    S6 --> S7["Giây 7: đánh dấu chỉ số 2<br/>cần 2, quỹ = 3"]
    S7 --> S8["Giây 8: đánh dấu chỉ số 1<br/>cần 2, quỹ = 1"]
    S8 --> OK(["t = 8 làm được"])
```

Với `t = 7`, chỉ số 1 chưa xuất hiện nên thất bại; vì vậy đáp án là 8.

```mermaid
flowchart TD
    B["lo = n, hi = m + 1"] --> M["mid = (lo + hi) / 2"]
    M --> C{"can(mid)?"}
    C -- "Được" --> H["hi = mid"]
    C -- "Không" --> L["lo = mid + 1"]
    H --> Q{"lo nhỏ hơn hi?"}
    L --> Q
    Q -- "Còn" --> M
    Q -- "Hết" --> R(["lo nếu lo ≤ m, ngược lại -1"])
```

### Các bước giải

1. Tìm kiếm nhị phân `t` trong `[n, m]` (cần ít nhất `n` giây để đánh dấu `n` chỉ số).
2. Hàm `can(t)`: tính lần xuất hiện cuối của mỗi chỉ số trong `t` giây đầu; thiếu chỉ số nào thì trả về sai.
3. Duyệt giây 1..t với biến `free`: giây đánh dấu của `i` cần `free ≥ nums[i]` rồi trừ đi; giây khác làm `free` tăng 1.
4. Trả về `t` nhỏ nhất thỏa mãn, hoặc -1.

### Độ phức tạp

- **Thời gian:** O((m + n) log m): mỗi lần kiểm tra O(m + n), có O(log m) lần.
- **Bộ nhớ:** O(n) cho mảng lần xuất hiện cuối.

### Sau bài này bạn nên biết

- "Sớm nhất / nhỏ nhất mà vẫn làm được" + tính đơn điệu ⇒ tìm kiếm nhị phân, biến bài tối ưu thành bài kiểm tra.
- Trong bài có hạn chót, hãy dời hành động "chốt" (ở đây là đánh dấu) về muộn nhất có thể để có nhiều tài nguyên nhất.
- Cận dưới `n` của tìm kiếm là tự nhiên: mỗi lần đánh dấu tốn một giây.

### Bài nâng cao gợi ý

- [3049. Earliest Second to Mark Indices II](#p3049): phiên bản khó, có thêm thao tác đặt về 0, cần duyệt ngược và hàng đợi ưu tiên.
- [1011. Capacity To Ship Packages Within D Days](#p1011): tìm kiếm nhị phân trên đáp án với hàm kiểm tra tham lam.
- [1870. Minimum Speed to Arrive on Time](#p1870): cùng khung "tìm giá trị nhỏ nhất làm được".

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p3049"></a>3049. Earliest Second to Mark Indices II

**Độ khó:** Khó · **Tag:** Array, Binary Search, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/earliest-second-to-mark-indices-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3049-earliest-second-to-mark-indices-ii/) · **[▶ Xem hoạt hình](../../hard/3049-earliest-second-to-mark-indices-ii/animation.html)**

### Bài toán hỏi gì

Có các chỉ số `1..n`, chỉ số `i` mang giá trị `nums[i]`, và một lịch `changeIndices` dài `m` giây. Ở giây `s` ta được làm **một** trong các việc: giảm một giá trị bất kỳ đi 1; đặt ngay giá trị của chỉ số `changeIndices[s]` về một số không âm tùy ý (thực tế là về 0); đánh dấu một chỉ số **bất kỳ** đang có giá trị 0; hoặc không làm gì. Hỏi giây sớm nhất mà mọi chỉ số đều được đánh dấu, hoặc -1 nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `earliestSecondToMarkIndices(nums: int[], changeIndices: int[]) → int`

```text
nums = [3, 2, 3], changeIndices = [1, 3, 2, 2, 2, 2, 3]
→ 6

nums = [0, 0, 1, 2], changeIndices = [1, 2, 1, 2, 1, 2, 1, 2]
→ 7

nums = [1, 2, 3], changeIndices = [1, 2, 3]
→ -1
```

### Giải thích ví dụ

Ba giây đầu, lịch lần lượt chỉ vào các chỉ số 1, 3, 2, nên đặt được cả ba giá trị về 0. Ba giây tiếp theo đánh dấu từng chỉ số, xong ở giây 6. Cả ba giá trị đều dương nên mỗi chỉ số cần ít nhất một giây để về 0 và một giây để đánh dấu, tức là không thể ít hơn 6.

### Giới hạn

- `1 ≤ n = nums.length ≤ 5000`
- `0 ≤ nums[i] ≤ 10⁹`
- `1 ≤ m = changeIndices.length ≤ 5000`
- `1 ≤ changeIndices[i] ≤ n`

### Cách nghĩ

- **Vẫn đơn điệu**, nên vẫn tìm kiếm nhị phân trên `t`. Khó khăn nằm ở hàm kiểm tra.
- **Hai cách xử lý một chỉ số `i`:**
  - *Đường chậm:* giảm `nums[i]` lần rồi đánh dấu: tốn `nums[i] + 1` giây, giây nào cũng được.
  - *Đường nhanh (đặt về 0):* tốn 1 giây đặt về 0 (phải đúng giây lịch gọi tên `i`) và 1 giây đánh dấu **sau đó**: tốn 2 giây.
  - Đường nhanh chỉ có lợi khi `nums[i] > 1`. Và nên đặt về 0 ở **lần xuất hiện đầu tiên** của `i`: càng sớm thì càng nhiều giây phía sau để đánh dấu.
- **Ràng buộc then chốt:** mỗi lần đặt về 0 cần một giây rảnh **ở phía sau** để đánh dấu. Vì vậy ta duyệt **ngược** từ giây `t` về giây 1, đếm số giây rảnh `free` đã gặp (tức là nằm sau thời điểm hiện tại).
- **Khi hết giây rảnh phía sau:** ta không thể thêm một lần đặt về 0 nữa, nhưng có thể **đổi**: bỏ lần đặt về 0 có giá trị nhỏ nhất đã chọn (nó tiết kiệm ít nhất), trả lại hai giây (giây đặt và giây đánh dấu của nó), rồi dùng cho chỉ số hiện tại nếu giá trị hiện tại lớn hơn. Cần lấy nhanh phần tử nhỏ nhất ⇒ **min-heap**. Đây là mẫu "tham lam có hối hận" (regret greedy).
- **Kết luận:** sau khi duyệt xong, các chỉ số không đặt về 0 cần tổng `Σ(nums[i] + 1)` giây theo đường chậm; số giây rảnh còn lại phải đủ trả.

### Kiến thức cần có trước

- Bài [3048. Earliest Second to Mark Indices I](#p3048): khung tìm kiếm nhị phân và ý tưởng quỹ giây rảnh.
- Hàng đợi ưu tiên (min-heap).
- Tham lam có hối hận: chọn trước, gặp lựa chọn tốt hơn thì đổi lựa chọn tệ nhất ra, như [630. Course Schedule III](11-tham-lam.md#p0630).

### Ý tưởng và sơ đồ

Quyết định tại mỗi giây khi duyệt ngược:

```mermaid
flowchart TD
    S["Giây s (duyệt ngược), chỉ số i, v = nums[i]"] --> A{"s là lần đầu của i<br/>và v lớn hơn 1?"}
    A -- "Không" --> F["free += 1"]
    A -- "Có" --> B{"free lớn hơn 0?"}
    B -- "Có" --> R["Đặt i về 0 tại s:<br/>push v, free -= 1, need -= v + 1"]
    B -- "Không" --> C{"heap có min nhỏ hơn v?"}
    C -- "Không" --> F
    C -- "Có" --> D["Bỏ min: need += min + 1, free += 2"]
    D --> R
```

Ví dụ `nums = [3, 2, 3]`, lịch `[1, 3, 2, 2, 2, 2, 3]`, thử `t = 6` (duyệt từ giây 6 về 1). Ban đầu `need = 3 + 2 + 3 + 3 = 11`.

```mermaid
flowchart LR
    G6["Giây 6, 5: không phải lần đầu<br/>free = 2"] --> G4["Giây 4: không phải lần đầu<br/>free = 3"]
    G4 --> G3["Giây 3: lần đầu của 2, v = 2<br/>đặt về 0: free = 2, need = 8"]
    G3 --> G2["Giây 2: lần đầu của 3, v = 3<br/>đặt về 0: free = 1, need = 4"]
    G2 --> G1["Giây 1: lần đầu của 1, v = 3<br/>đặt về 0: free = 0, need = 0"]
    G1 --> OK(["free ≥ need: t = 6 làm được"])
```

Với `t = 5` thì số giây không đủ, nên đáp án là 6.

### Các bước giải

1. Tính `total = Σ nums + n` và lần xuất hiện đầu của mỗi chỉ số.
2. Tìm kiếm nhị phân `t` trong `[n, m]`.
3. Hàm kiểm tra: duyệt `s` từ `t` về 1 với `free = 0`, `need = total`, heap rỗng, theo sơ đồ trên.
4. Kết thúc duyệt, trả về `free ≥ need`.
5. Đáp án là `t` nhỏ nhất qua kiểm tra, hoặc -1.

### Độ phức tạp

- **Thời gian:** O(m log n · log m): mỗi lần kiểm tra O(m log n) vì thao tác heap, nhân với số bước tìm kiếm nhị phân.
- **Bộ nhớ:** O(n) cho heap và mảng lần xuất hiện đầu.

### Sau bài này bạn nên biết

- Khi một hành động cần tài nguyên **ở phía sau** nó, hãy duyệt ngược để biết chính xác còn bao nhiêu tài nguyên phía sau.
- Mẫu "tham lam có hối hận": giữ các lựa chọn đã nhận trong heap, khi bị giới hạn thì thay lựa chọn kém nhất bằng lựa chọn tốt hơn.
- So sánh chi phí hai đường (`nums[i] + 1` so với 2) để loại sớm các trường hợp không có lợi (`nums[i] ≤ 1`).
- Đã đối chiếu với lời giải duyệt toàn bộ trạng thái trên hàng nghìn bộ dữ liệu nhỏ.

### Bài nâng cao gợi ý

- [630. Course Schedule III](11-tham-lam.md#p0630): tham lam theo hạn chót, đổi khóa học dài nhất ra bằng heap.
- [871. Minimum Number of Refueling Stops](11-tham-lam.md#p0871): heap để "hối hận" chọn trạm xăng tốt nhất đã đi qua.
- [1642. Furthest Building You Can Reach](11-tham-lam.md#p1642): dùng thang cho các bước lớn nhất, đổi bằng min-heap.

### Bài liên quan (cùng tag)

- [1488. Avoid Flood in The City](11-tham-lam.md#p1488) (Array, Binary Search, Greedy, Heap (Priority Queue))
- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy, Heap (Priority Queue))
- [2333. Minimum Sum of Squared Difference](11-tham-lam.md#p2333) (Array, Binary Search, Greedy, Heap (Priority Queue))
- [3296. Minimum Number of Seconds to Make Mountain Height Zero](#p3296) (Array, Binary Search, Greedy, Heap (Priority Queue))
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Heap (Priority Queue))
- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Greedy)

---

## <a id="p3281"></a>3281. Maximize Score of Numbers in Ranges

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/) · [Lời giải 4 ngôn ngữ](../../medium/3281-maximize-score-of-numbers-in-ranges/) · **[▶ Xem hoạt hình](../../medium/3281-maximize-score-of-numbers-in-ranges/animation.html)**

### Bài toán hỏi gì

Mỗi `start[i]` cho một đoạn `[start[i], start[i] + d]`, mọi đoạn dài như nhau. Chọn trong mỗi đoạn đúng một số nguyên sao cho **hiệu nhỏ nhất** giữa hai số bất kỳ đã chọn là **lớn nhất** có thể. Trả về hiệu đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxPossibleScore(start: int[], d: int) → int`

```text
start = [6, 0, 3], d = 2
→ 4

start = [2, 6, 13, 13], d = 5
→ 5

start = [5, 5], d = 0
→ 0
```

### Giải thích ví dụ

Ba đoạn là `[6, 8]`, `[0, 2]` và `[3, 5]`. Chọn 8, 0 và 4 thì các hiệu là 4, 4 và 8, nhỏ nhất là 4. Số nhỏ nhất và lớn nhất cách nhau nhiều nhất 8, chia cho hai khoảng nên không thể vượt 4.

### Giới hạn

- `2 ≤ start.length ≤ 10⁵`
- `0 ≤ start[i] ≤ 10⁹`
- `0 ≤ d ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn số trong các đoạn: số khả năng là (d + 1)^n, bất khả thi.
- **Dấu hiệu nhận dạng:** "làm cho giá trị nhỏ nhất càng lớn càng tốt" (max-min) gợi ý **tìm kiếm nhị phân trên đáp án**. Thay vì hỏi "đáp án là bao nhiêu", ta hỏi câu dễ hơn: *với khoảng cách `g`, có chọn được các số cách nhau ít nhất `g` không?*
- **Tính đơn điệu:** nếu làm được với `g` thì cũng làm được với mọi `g' < g`. Vậy tập các `g` khả thi là một đoạn `[0, đáp án]`, đúng điều kiện để chặt nhị phân.
- **Kiểm tra `g` bằng tham lam:** vì các đoạn cùng độ dài, sắp xếp theo đầu đoạn cũng là sắp xếp theo cuối đoạn, nên các số chọn được có thể xếp theo đúng thứ tự đó. Đặt mỗi số **thấp nhất có thể**: `max(số trước + g, start[i])`. Đặt thấp chỉ để lại nhiều chỗ hơn cho các đoạn sau, nên nếu cách tham lam này vượt quá `start[i] + d` thì không cách nào làm được.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án: [875. Koko Eating Bananas](#p0875), [1011. Capacity To Ship Packages Within D Days](#p1011).
- Lập luận tham lam "đặt sớm nhất có thể".
- Sắp xếp.

### Ý tưởng và sơ đồ

Với `start = [6, 0, 3]`, `d = 2`: sau khi sắp xếp có các đoạn `[0,2]`, `[3,5]`, `[6,8]`. Kiểm tra `g = 4`:

```mermaid
flowchart LR
    A["Đoạn [0,2]<br/>chọn 0"] --> B["Đoạn [3,5]<br/>max(0 + 4, 3) = 4 ≤ 5<br/>chọn 4"]
    B --> C["Đoạn [6,8]<br/>max(4 + 4, 6) = 8 ≤ 8<br/>chọn 8"]
    C --> OK(["g = 4 khả thi"])
```

Thử `g = 5`: đoạn thứ hai cần `max(0 + 5, 3) = 5 ≤ 5`, đoạn thứ ba cần `max(10, 6) = 10 > 8`, thất bại. Vậy đáp án là 4.

Khung tìm kiếm nhị phân:

```mermaid
flowchart TD
    I["lo = 0, hi = (max + d - min) / (n - 1)"] --> Q{"lo < hi ?"}
    Q -- "Không" --> R(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi + 1) / 2"]
    M --> F{"feasible(mid)?"}
    F -- "Có" --> L["lo = mid"] --> Q
    F -- "Không" --> H["hi = mid - 1"] --> Q
```

Cận trên: `n` số nằm trong `[min, max + d]` nên có `n - 1` khoảng giữa chúng, khoảng nhỏ nhất không vượt quá trung bình.

### Các bước giải

1. Sắp xếp `start`.
2. Tìm kiếm nhị phân `g` trong `[0, (start[n-1] + d - start[0]) / (n - 1)]`, lấy `mid` làm tròn lên để vòng lặp luôn tiến.
3. Hàm kiểm tra: `cur = start[0]`; với mỗi `s` tiếp theo, `cur = max(cur + g, s)`; thất bại nếu `cur > s + d`.
4. Trả về `g` lớn nhất khả thi.

### Độ phức tạp

- **Thời gian:** O(n log n + n log R), với R là miền giá trị (khoảng 2·10^9, nên log R khoảng 31).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Mẫu **max-min / min-max → chặt nhị phân đáp án + kiểm tra tham lam**. Rất nhiều bài "đặt đồ vật cách xa nhau nhất" theo đúng khuôn này.
- Khi tìm giá trị lớn nhất thỏa mãn, dùng `mid = (lo + hi + 1) / 2` và `lo = mid`; nếu làm tròn xuống, vòng lặp có thể đứng yên mãi.
- Tràn số: `start[i] + d` và `cur + g` có thể vượt 2^31 - 1; dùng `long` trong C#.
- Điều kiện "các đoạn cùng độ dài" là thứ cho phép sắp xếp theo đầu đoạn; với độ dài khác nhau, cần lập luận cẩn thận hơn.

### Bài nâng cao gợi ý

- [1552. Magnetic Force Between Two Balls](#p1552): đặt các quả bóng vào vị trí cố định sao cho khoảng cách nhỏ nhất lớn nhất, cùng khuôn chặt nhị phân + tham lam.
- [2517. Maximum Tastiness of Candy Basket](#p2517): chọn k phần tử có hiệu nhỏ nhất lớn nhất.
- [1011. Capacity To Ship Packages Within D Days](#p1011): phiên bản min-max của cùng kỹ thuật.

### Bài liên quan (cùng tag)

- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy, Sorting)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Sorting)
- [2071. Maximum Number of Tasks You Can Assign](#p2071) (Array, Binary Search, Greedy, Sorting)
- [2141. Maximum Running Time of N Computers](#p2141) (Array, Binary Search, Greedy, Sorting)

---

## <a id="p3288"></a>3288. Length of the Longest Increasing Path

**Độ khó:** Khó · **Tag:** Array, Binary Search, Sorting, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/length-of-the-longest-increasing-path/) · [Lời giải 4 ngôn ngữ](../../hard/3288-length-of-the-longest-increasing-path/) · **[▶ Xem hoạt hình](../../hard/3288-length-of-the-longest-increasing-path/animation.html)**

### Bài toán hỏi gì

Có một tập điểm phân biệt trên mặt phẳng. Một đường đi là dãy điểm mà cả hoành độ lẫn tung độ đều tăng ngặt từ điểm này sang điểm kế. Tìm độ dài lớn nhất của một đường đi bắt buộc phải đi qua điểm có chỉ số `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxPathLength(coordinates: int[][], k: int) → int`

```text
coordinates = [[3, 1], [2, 2], [4, 1], [0, 0], [5, 3]], k = 1
→ 3

coordinates = [[2, 1], [7, 0], [5, 6]], k = 2
→ 2

coordinates = [[5, 5]], k = 0
→ 1
```

### Giải thích ví dụ

Điểm chỉ số 1 là `(2, 2)`. Đường đi `(0, 0)` → `(2, 2)` → `(5, 3)` tăng ngặt ở cả hai tọa độ và có 3 điểm. Hai điểm `(3, 1)` và `(4, 1)` có hoành độ lớn hơn nhưng tung độ nhỏ hơn 2, không thể đứng chung đường với `(2, 2)`.

### Giới hạn

- `1 ≤ n = coordinates.length ≤ 10⁵`
- `coordinates[i].length = 2`
- `0 ≤ coordinates[i][0], coordinates[i][1] ≤ 10⁹`
- Các phần tử trong `coordinates` đôi một khác nhau
- `0 ≤ k ≤ n - 1`

### Cách nghĩ

- **Ngây thơ:** dựng đồ thị "điểm A đi được tới điểm B", rồi quy hoạch động trên đồ thị có hướng không chu trình. Số cạnh có thể là O(n²) với `n` tới 10^5, quá chậm.
- **Điểm bắt buộc cắt bài toán làm đôi:** gọi `P = (xk, yk)`. Mọi điểm đứng trước `P` trên đường đi phải nằm **ngặt ở góc dưới trái** của `P`, mọi điểm đứng sau phải nằm **ngặt ở góc trên phải**. Hai nhóm này không liên quan nhau, nên đáp án = `1 + chuỗi dài nhất ở góc dưới trái + chuỗi dài nhất ở góc trên phải`. Những điểm còn lại (cùng hàng, cùng cột, hay ở hai góc kia) không bao giờ dùng được.
- **Chuỗi tăng ngặt theo hai chiều là LIS:** sắp xếp theo `x` rồi tìm dãy con tăng ngặt theo `y`. Cái bẫy là hai điểm cùng `x`: chúng không được nối với nhau. Mẹo kinh điển (giống bài phong bì búp bê Nga): khi `x` bằng nhau, sắp `y` **giảm dần**, để trong cùng một cột không thể chọn hai điểm vào một dãy tăng.
- LIS với mảng `tails` và tìm kiếm nhị phân cho O(n log n).

### Kiến thức cần có trước

- Dãy con tăng dài nhất O(n log n): [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300).
- Mẹo sắp xếp phụ giảm dần khi khoá chính bằng nhau: [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354).
- Tìm kiếm nhị phân cận dưới (lower bound).

### Ý tưởng và sơ đồ

Phân loại điểm quanh điểm bắt buộc:

```mermaid
flowchart TD
    P["Mỗi điểm Q"] --> A{"Q.x < xk và Q.y < yk?"}
    A -- "Có" --> L["Nhóm dưới trái<br/>có thể đứng trước P"]
    A -- "Không" --> B{"Q.x > xk và Q.y > yk?"}
    B -- "Có" --> R["Nhóm trên phải<br/>có thể đứng sau P"]
    B -- "Không" --> X["Không bao giờ dùng được"]
    L --> S(["Đáp án = LIS dưới trái + 1 + LIS trên phải"])
    R --> S
```

Ví dụ `[[3,1],[2,2],[4,1],[0,0],[5,3]]`, `k = 1` nên `P = (2, 2)`. Dưới trái chỉ có `(0, 0)`, trên phải chỉ có `(5, 3)`. Đáp án `1 + 1 + 1 = 3`: `(0,0) → (2,2) → (5,3)`.

Vì sao `y` giảm dần khi cùng `x`:

```mermaid
flowchart LR
    A["Cột x = 1: điểm y = 1, 2, 3"] --> B["Sắp y tăng: 1, 2, 3<br/>LIS sai = 3"]
    A --> C["Sắp y giảm: 3, 2, 1<br/>LIS đúng = 1"]
```

### Các bước giải

1. Lấy `xk, yk` của điểm thứ `k`.
2. Lọc hai nhóm: dưới trái và trên phải (so sánh ngặt cả hai toạ độ).
3. Với mỗi nhóm: sắp theo `x` tăng, `y` giảm; chạy LIS ngặt trên `y` bằng `tails` và cận dưới.
4. Trả về tổng hai độ dài cộng 1.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và LIS.
- **Bộ nhớ:** O(n) cho hai nhóm và mảng `tails`.

### Sau bài này bạn nên biết

- Một điểm **bắt buộc** trên đường đi thường tách bài toán thành hai bài con độc lập, trước và sau nó.
- Chuỗi tăng ngặt theo hai chiều quy về LIS sau khi sắp xếp; cặp khoá bằng nhau phải sắp ngược để không bị ghép nhầm.
- LIS **ngặt** dùng cận dưới (`bisect_left`), LIS không giảm dùng cận trên. Nhầm hai cái này là lỗi rất hay gặp.

### Bài nâng cao gợi ý

- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): cùng mẹo sắp xếp hai chiều rồi LIS, không có điểm bắt buộc.
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673): không chỉ độ dài mà còn đếm số dãy dài nhất.
- [1626. Best Team With No Conflicts](10-quy-hoach-dong.md#p1626): sắp theo một khoá rồi quy hoạch động kiểu LIS theo khoá còn lại.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Longest Increasing Subsequence, Sorting)
- [1187. Make Array Strictly Increasing](10-quy-hoach-dong.md#p1187) (Array, Binary Search, Longest Increasing Subsequence, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300) (Array, Binary Search, Longest Increasing Subsequence)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)

---

## <a id="p3296"></a>3296. Minimum Number of Seconds to Make Mountain Height Zero

**Độ khó:** Trung bình · **Tag:** Array, Math, Binary Search, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/) · [Lời giải 4 ngôn ngữ](../../medium/3296-minimum-number-of-seconds-to-make-mountain-height-zero/) · **[▶ Xem hoạt hình](../../medium/3296-minimum-number-of-seconds-to-make-mountain-height-zero/animation.html)**

### Bài toán hỏi gì

Nhiều công nhân cùng lúc hạ độ cao một ngọn núi. Công nhân có hệ số `t` muốn hạ thêm `x` đơn vị thì mất `t · (1 + 2 + ... + x)` giây. Tìm số giây ít nhất để các công nhân cùng nhau hạ hết độ cao của núi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minNumberOfSeconds(mountainHeight: int, workerTimes: int[]) → int`

```text
mountainHeight = 4, workerTimes = [2, 1, 1]
→ 3

mountainHeight = 10, workerTimes = [3, 2, 2, 4]
→ 12

mountainHeight = 5, workerTimes = [1]
→ 15
```

### Giải thích ví dụ

Công nhân đầu hạ 1 đơn vị mất 2 giây, người thứ hai hạ 2 đơn vị mất `1 + 2 = 3` giây, người thứ ba hạ 1 đơn vị mất 1 giây. Họ làm song song, hạ đủ 4 đơn vị sau 3 giây. Trong 2 giây mỗi người chỉ kịp hạ 1 đơn vị, tổng cộng 3, chưa đủ.

### Giới hạn

- `1 ≤ mountainHeight ≤ 10⁵`
- `1 ≤ workerTimes.length ≤ 10⁴`
- `1 ≤ workerTimes[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** chia việc từng đơn vị một: mỗi lần giao đơn vị tiếp theo cho công nhân sẽ xong sớm nhất (dùng heap). Cách này đúng nhưng tốn O(H log w), lại phải lý luận tham lam cẩn thận.
- **Câu hỏi đảo ngược:** thay vì hỏi "cần bao lâu?", hãy hỏi "**trong `T` giây có xong không?**". Câu hỏi này dễ trả lời: các công nhân làm song song và độc lập, nên mỗi người cứ làm được càng nhiều càng tốt trong `T` giây, rồi cộng lại so với `H`.
- **Tính đơn điệu:** nếu xong được trong `T` giây thì cũng xong được trong mọi thời gian lớn hơn. Đây là điều kiện để **tìm kiếm nhị phân trên đáp án**.
- **Một công nhân làm được bao nhiêu trong `T` giây?** Cần `x` lớn nhất với `t · x(x+1)/2 ≤ T`, tức `x(x+1)/2 ≤ c` với `c = floor(T / t)`. Giải phương trình bậc hai: `x = floor((sqrt(8c + 1) - 1) / 2)`, rồi chỉnh thêm một bước nếu sai số dấu phẩy động.
- **Cận trên:** công nhân nhanh nhất làm một mình: `min(t) · H(H+1)/2`.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án, như [875. Koko Eating Bananas](#p0875).
- Tổng cấp số cộng `1 + 2 + ... + x = x(x+1)/2` và giải bất phương trình bậc hai.
- Số nguyên 64 bit và giới hạn 2^53 của số trong JavaScript.

### Ý tưởng và sơ đồ

Khung tìm kiếm nhị phân:

```mermaid
flowchart TD
    A["lo = 1, hi = min(t)·H(H+1)/2"] --> B{"lo < hi?"}
    B -- "Không" --> R(["Trả về lo"])
    B -- "Có" --> M["mid = lo + (hi - lo) / 2"]
    M --> C["Tổng x của mọi công nhân trong mid giây"]
    C --> D{"Tổng >= H?"}
    D -- "Có" --> E["hi = mid"]
    D -- "Không" --> F["lo = mid + 1"]
    E --> B
    F --> B
```

Ví dụ `H = 4`, `workerTimes = [2, 1, 1]`, thử `T = 3`:

```mermaid
flowchart LR
    W1["t = 2: c = 1<br/>x = 1"] --> S["Tổng = 1 + 2 + 2 = 5 >= 4"]
    W2["t = 1: c = 3<br/>x = 2 vì 1 + 2 = 3"] --> S
    W3["t = 1: c = 3<br/>x = 2"] --> S
    S --> OK(["T = 3 đủ; T = 2 thì tổng chỉ 1 + 1 + 1 = 3"])
```

### Các bước giải

1. Đặt `lo = 1`, `hi = min(workerTimes) · H(H+1)/2`.
2. Với `mid`, cộng `x` lớn nhất của từng công nhân (dừng cộng sớm khi đã đủ `H`).
3. Đủ thì `hi = mid`, thiếu thì `lo = mid + 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(w · log(min(t) · H²)), với `w` là số công nhân; khoảng 50 vòng tìm kiếm.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đáp án là "thời gian ít nhất" và câu hỏi "có kịp trong `T` không" đơn điệu, nghĩ ngay tới **tìm kiếm nhị phân trên đáp án**.
- Kiểm tra khả thi thường dễ hơn tối ưu trực tiếp: ở đây các công nhân trở nên độc lập.
- Dùng căn bậc hai cho nhanh nhưng luôn **chỉnh lại bằng số nguyên** vì sai số dấu phẩy động.
- Cận trên tới khoảng 5·10^15: cần 64 bit, và trong JavaScript phải viết `lo + (hi - lo) / 2` vì `lo + hi` có thể vượt 2^53 làm vòng lặp không dừng.

### Bài nâng cao gợi ý

- [2594. Minimum Time to Repair Cars](#p2594): gần như cùng mô hình, thời gian tăng theo bình phương số xe sửa.
- [1011. Capacity To Ship Packages Within D Days](#p1011): tìm kiếm nhị phân trên đáp án với hàm kiểm tra tham lam.
- [875. Koko Eating Bananas](#p0875): bài nhập môn của mẫu này.

### Bài liên quan (cùng tag)

- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy, Heap (Priority Queue), Math)
- [1488. Avoid Flood in The City](11-tham-lam.md#p1488) (Array, Binary Search, Greedy, Heap (Priority Queue))
- [1686. Stone Game VI](11-tham-lam.md#p1686) (Array, Greedy, Heap (Priority Queue), Math)
- [2333. Minimum Sum of Squared Difference](11-tham-lam.md#p2333) (Array, Binary Search, Greedy, Heap (Priority Queue))
- [2358. Maximum Number of Groups Entering a Competition](05-toan-va-bit.md#p2358) (Array, Binary Search, Greedy, Math)
- [2601. Prime Subtraction Operation](#p2601) (Array, Binary Search, Greedy, Math)

---

## <a id="p3356"></a>3356. Zero Array Transformation II

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/zero-array-transformation-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3356-zero-array-transformation-ii/) · **[▶ Xem hoạt hình](../../medium/3356-zero-array-transformation-ii/animation.html)**

### Bài toán hỏi gì

Mỗi truy vấn `[l, r, val]` cho phép giảm mỗi chỉ số trong đoạn một lượng tùy ý từ 0 tới `val`, độc lập giữa các chỉ số. Tìm `k` nhỏ nhất sao cho chỉ dùng `k` truy vấn đầu tiên là đưa được mảng về toàn 0; nếu dùng hết vẫn không được thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minZeroArray(nums: int[], queries: int[][]) → int`

```text
nums = [2, 0, 2], queries = [[0, 2, 1], [0, 2, 1], [1, 1, 3]]
→ 2

nums = [4, 3, 2, 1], queries = [[1, 3, 2], [0, 2, 1]]
→ -1

nums = [0, 0], queries = [[0, 1, 5]]
→ 0
```

### Giải thích ví dụ

Truy vấn đầu giảm chỉ số 0 và 2 đi 1, mảng thành `[1, 0, 1]`. Truy vấn thứ hai làm như vậy lần nữa, mảng thành `[0, 0, 0]`. Chỉ một truy vấn thì chưa đủ vì các số 2 mới giảm còn 1, nên `k = 2`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 5·10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i].length = 3`
- `0 ≤ l_i ≤ r_i < nums.length`
- `1 ≤ val_i ≤ 5`

### Cách nghĩ

- Như bài [3355. Zero Array Transformation I](18-mang-cong-don-va-cay-fenwick.md#p3355), các chỉ số độc lập: với `k` truy vấn đầu, chỉ số `i` giảm được tối đa `power_k[i]` = tổng `val` của các truy vấn chứa `i`. Điều kiện: `power_k[i] >= nums[i]` với mọi `i`.
- **Hướng 1, tìm nhị phân theo `k`:** `power_k` chỉ tăng khi `k` tăng, nên tính chất "làm được" là đơn điệu. Mỗi lần kiểm tra dùng mảng hiệu O(n + k), tổng O((n + q) log q). Đã đủ tốt.
- **Hướng 2, quét một lần (đẹp hơn):** đi từ trái sang phải. Tại chỉ số `i`, nếu năng lực hiện có chưa đủ thì **buộc** phải lấy thêm truy vấn tiếp theo. Ta chỉ lấy khi bị buộc, nên số truy vấn đã lấy luôn là nhỏ nhất cho phần mảng đã đi qua.
  - Truy vấn mới lấy có thể nằm hẳn bên trái `i`: nó không còn giúp ai, chỉ được đếm vào `k`.
  - Nếu nó phủ `i`, phần từ `max(l, i)` tới `r` được ghi vào mảng hiệu; phần bên trái `i` không cần ghi vì đã xử lý xong.
- Hai con trỏ ở đây là `i` (chỉ số mảng) và `k` (truy vấn); cả hai chỉ tiến, nên tổng thời gian tuyến tính.

### Kiến thức cần có trước

- Mảng hiệu, xem [3355. Zero Array Transformation I](18-mang-cong-don-va-cay-fenwick.md#p3355).
- Tìm nhị phân trên đáp án khi điều kiện đơn điệu.
- Tư duy "chỉ lấy khi bị buộc" của các bài tham lam quét trái sang phải.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    I["Tới chỉ số i<br/>power += diff[i]"] --> Q{"power >= nums[i] ?"}
    Q -- "Có" --> N["Sang i + 1"]
    Q -- "Không" --> E{"Còn truy vấn?"}
    E -- "Không" --> F(["Trả về -1"])
    E -- "Có" --> T["Lấy truy vấn k, k += 1"]
    T --> C{"r >= i ?"}
    C -- "Không" --> Q
    C -- "Có" --> A["Cộng val vào power nếu l <= i,<br/>ngược lại ghi diff[l] += val;<br/>diff[r + 1] -= val"]
    A --> Q
```

Lần theo `nums = [2, 0, 2]`, truy vấn `[0,2,1]`, `[0,2,1]`, `[1,1,3]`:

```mermaid
flowchart LR
    A["i = 0: power 0 < 2<br/>lấy q0: power 1<br/>lấy q1: power 2"] --> B["i = 1: power 2 >= 0"]
    B --> C["i = 2: power 2 >= 2"]
    C --> R(["k = 2"])
```

### Các bước giải

1. `diff` dài `n + 1`, `power = 0`, `k = 0`.
2. Với mỗi `i`: `power += diff[i]`; trong khi `power < nums[i]`: nếu hết truy vấn trả về -1; lấy truy vấn `k` rồi tăng `k`; nếu `r >= i` thì áp dụng phần `[max(l, i), r]` của nó.
3. Trả về `k`.

### Độ phức tạp

- **Thời gian:** O(n + q), mỗi chỉ số và mỗi truy vấn được xét một lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi đáp án là "số tiền tố ít nhất" và điều kiện đơn điệu, luôn có lời giải tìm nhị phân; thường có thêm lời giải quét một lần nếu xử lý được theo thứ tự chỉ số.
- Mẹo "cắt phần đã qua": khi thêm đoạn muộn vào mảng hiệu, chỉ ghi từ vị trí hiện tại trở đi.
- Trường hợp `k = 0`: nếu mảng vốn toàn 0, vòng `while` không chạy lần nào.

### Bài nâng cao gợi ý

- [3355. Zero Array Transformation I](18-mang-cong-don-va-cay-fenwick.md#p3355): bản kiểm tra có hay không, nền tảng của bài này.
- [3362. Zero Array Transformation III](11-tham-lam.md#p3362): được chọn truy vấn tùy ý, dùng tham lam với heap.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): mảng hiệu trên các khoảng thời gian, so với sức chứa.

### Bài liên quan (cùng tag)

- [1508. Range Sum of Sorted Subarray Sums](#p1508) (Array, Binary Search, Prefix Sum, Two Pointers)
- [1712. Ways to Split Array Into Three Subarrays](18-mang-cong-don-va-cay-fenwick.md#p1712) (Array, Binary Search, Prefix Sum, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Prefix Sum, Two Pointers)
- [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167) (Array, Binary Search, Two Pointers)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Binary Search, Two Pointers)

---

## <a id="p3357"></a>3357. Minimize the Maximum Adjacent Element Difference

**Độ khó:** Khó · **Tag:** Array, Binary Search, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/) · [Lời giải 4 ngôn ngữ](../../hard/3357-minimize-the-maximum-adjacent-element-difference/) · **[▶ Xem hoạt hình](../../hard/3357-minimize-the-maximum-adjacent-element-difference/animation.html)**

### Bài toán hỏi gì

Mảng có một số ô bị thiếu (ghi `-1`). Ta chọn **một lần** một cặp số nguyên dương `(x, y)` rồi điền mỗi ô thiếu bằng `x` hoặc `y`. Hãy làm cho chênh lệch tuyệt đối lớn nhất giữa hai phần tử kề nhau nhỏ nhất có thể, và trả về giá trị đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDifference(nums: int[]) → int`

```text
nums = [1, 2, -1, 10, 8]
→ 4

nums = [-1, -1, -1]
→ 0

nums = [-1, 10, -1, 8]
→ 1
```

### Giải thích ví dụ

Ô thiếu nằm giữa 2 và 10. Điền 6 thì hai chênh lệch quanh nó là 4 và 4, các cặp khác chênh 1 và 2, nên giá trị lớn nhất là 4. Số khác 6 sẽ cách xa 2 hoặc 10 hơn 4.

### Giới hạn

- `2 ≤ nums.length ≤ 10⁵`
- `nums[i]` là -1 hoặc nằm trong khoảng `[1, 10⁹]`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(x, y)` và mọi cách điền. Miền giá trị tới 10^9, số ô thiếu tới 10^5: hoàn toàn bất khả.
- **Bước 1, đổi câu hỏi:** "nhỏ nhất của lớn nhất" gợi ý **tìm nhị phân trên đáp án**. Thay vì tối ưu, ta hỏi: *với ngưỡng `d`, có điền được để mọi chênh lệch kề nhau không vượt `d` không?* Nếu `d` làm được thì mọi `d' > d` cũng làm được.
- **Bước 2, cố định cặp số:** mỗi giá trị đã biết đứng cạnh một ô thiếu phải nằm trong khoảng `d` của `x` hoặc của `y`. Gọi `m` là giá trị nhỏ nhất, `M` là giá trị lớn nhất trong số đó. Có thể chứng minh luôn được phép chọn `x = m + d` và `y = M - d`:
  - giá trị nào được `x` phục vụ đều nằm trong `[m, x + d]`; đẩy `x` lên `m + d` vẫn phục vụ được chúng, và kéo `x`, `y` lại gần nhau hơn (có lợi khi một đoạn thiếu dùng cả hai số);
  - lập luận đối xứng cho `y`.
  Nhờ vậy mỗi lần kiểm tra không còn phải đoán `x`, `y`.
- **Bước 3, kiểm tra từng đoạn `-1` độc lập:**
  - đoạn chạm biên mảng: giá trị đã biết duy nhất bên cạnh phải gần `x` hoặc `y`;
  - đoạn dài 1 kẹp giữa `a` và `b`: cần **một** số trong `{x, y}` gần cả `a` lẫn `b`;
  - đoạn dài từ 2: có thể đặt số gần `a` ở đầu đoạn, số gần `b` ở cuối đoạn, miễn hai số đó cách nhau không quá `d`.
- Các cặp giá trị đã biết đứng cạnh nhau cho một cận dưới cố định của đáp án.

### Kiến thức cần có trước

- Tìm nhị phân trên đáp án với hàm kiểm tra đơn điệu, như [1552. Magnetic Force Between Two Balls](#p1552).
- Lập luận "đẩy về cực biên" (exchange argument) để cố định tham số.
- Chia mảng thành các đoạn liên tiếp cùng tính chất.

### Ý tưởng và sơ đồ

Khung tổng thể:

```mermaid
flowchart TD
    S["Quét một lượt:<br/>base = chênh lệch lớn nhất giữa hai số đã biết kề nhau<br/>m, M = min, max các số đã biết cạnh ô -1"] --> B["Tìm nhị phân d trong [base, M - m]"]
    B --> F["feasible(d): x = m + d, y = M - d"]
    F --> R["Kiểm tra từng đoạn -1"]
    R -- "Mọi đoạn ổn" --> H["Thu hẹp sang trái"]
    R -- "Có đoạn hỏng" --> L["Thu hẹp sang phải"]
```

Kiểm tra một đoạn `-1` kẹp giữa `a` và `b`:

```mermaid
flowchart TD
    G["Đoạn -1 giữa a và b"] --> Q{"Độ dài đoạn = 1 ?"}
    Q -- "Có" --> O["Cần z trong {x, y}<br/>với |a - z| <= d và |b - z| <= d"]
    Q -- "Không" --> T["Cần z1, z2 trong {x, y}<br/>|a - z1| <= d, |b - z2| <= d, |z1 - z2| <= d"]
```

Ví dụ `[1, 2, -1, 10, 8]`: `base = max(1, 2) = 2`, `m = 2`, `M = 10`. Với `d = 4`: `x = 6`, `y = 6`, ô thiếu điền 6, chênh lệch 4 và 4. Với `d = 3`: `x = 5`, `y = 7`, đoạn dài 1 cần một số cách cả 2 và 10 không quá 3, không có. Đáp án 4.

### Các bước giải

1. Quét các cặp kề nhau: cặp toàn số đã biết cập nhật `base`; cặp có đúng một `-1` cập nhật `m`, `M`.
2. Nếu không có số đã biết nào cạnh `-1` (mảng không có `-1` hoặc toàn `-1`), trả về `base`.
3. Ghi lại các đoạn `-1`: giá trị trái (hoặc không có), giá trị phải (hoặc không có), độ dài.
4. Tìm nhị phân `d` trên `[base, max(base, M - m)]` với hàm `feasible` như trên.

### Độ phức tạp

- **Thời gian:** O(n log V), V là khoảng giá trị.
- **Bộ nhớ:** O(n) cho danh sách đoạn.

### Sau bài này bạn nên biết

- "Tối thiểu hóa giá trị lớn nhất" gần như luôn gợi ý tìm nhị phân trên đáp án.
- Khi hàm kiểm tra có tham số tự do (`x`, `y`), hãy tìm lập luận đẩy tham số về biên để cố định nó theo `d`.
- Phân biệt đoạn thiếu dài 1 và dài từ 2: chỉ đoạn dài mới cho phép "chuyển" từ `x` sang `y`.
- Trong C# nên dùng `long` cho `m + d` để không phải lo tràn khi giá trị gần 10^9.

### Bài nâng cao gợi ý

- [1552. Magnetic Force Between Two Balls](#p1552): tìm nhị phân trên khoảng cách với kiểm tra tham lam.
- [2616. Minimize the Maximum Difference of Pairs](#p2616): "nhỏ nhất của lớn nhất" với kiểm tra tham lam trên mảng đã sắp xếp.
- [410. Split Array Largest Sum](#p0410): bài kinh điển của tìm nhị phân trên đáp án.
- [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631): tối thiểu hóa chênh lệch lớn nhất trên đường đi, giải được bằng tìm nhị phân và BFS.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Greedy)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy)
- [1488. Avoid Flood in The City](11-tham-lam.md#p1488) (Array, Binary Search, Greedy)
- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy)
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671) (Array, Binary Search, Greedy)

---

## <a id="p3398"></a>3398. Smallest Substring With Identical Characters I

**Độ khó:** Khó · **Tag:** Array, Binary Search, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-substring-with-identical-characters-i/) · [Lời giải 4 ngôn ngữ](../../hard/3398-smallest-substring-with-identical-characters-i/) · **[▶ Xem hoạt hình](../../hard/3398-smallest-substring-with-identical-characters-i/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi nhị phân độ dài tối đa 1000 và được lật (0 thành 1 hoặc ngược lại) nhiều nhất `numOps` ký tự. Hãy làm cho khối ký tự giống nhau liên tiếp dài nhất trở nên ngắn nhất có thể, và trả về độ dài đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minLength(s: string, numOps: int) → int`

```text
s = "000001", numOps = 1
→ 2

s = "0000", numOps = 2
→ 1

s = "0101", numOps = 0
→ 1
```

### Giải thích ví dụ

Lật ký tự ở chỉ số 2 được `"001001"`, khối dài nhất là `00`, dài 2. Để không còn hai ký tự nào giống nhau đứng cạnh, chuỗi phải là `"010101"` hoặc `"101010"`, cần nhiều hơn một lần lật, nên không thể xuống 1.

### Giới hạn

- `1 ≤ n = s.length ≤ 1000`
- `s` chỉ gồm `'0'` và `'1'`
- `0 ≤ numOps ≤ n`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập vị trí để lật: số tổ hợp khổng lồ.
- **Đảo câu hỏi:** thay vì "lật sao cho khối dài nhất nhỏ nhất", hỏi "**muốn mọi khối ≤ m thì cần ít nhất bao nhiêu lần lật?**". Nếu đạt được `m` thì cũng đạt được mọi giá trị lớn hơn, nên đáp án có tính **đơn điệu**: tìm kiếm nhị phân trên `m`.
- **Đếm số lần lật cho một `m >= 2`:** các khối tối đại (run) xử lý độc lập. Một run dài `L` cần `floor(L / (m+1))` lần lật: lật ký tự thứ `m+1`, `2(m+1)`, ... Mỗi lần lật "chặt" run thành các mảnh ≤ m. Khi `m >= 2` luôn có thể đặt các vị trí lật **bên trong** run (nếu lần lật cuối rơi đúng mép, dịch nó sang trái một bước), nên ký tự bị lật không nhập vào run bên cạnh.
- **Trường hợp đặc biệt `m = 1`:** công thức trên sai. Ví dụ run `"00"` cần `floor(2/2) = 1` lần lật, nhưng lật ký tự thứ hai sẽ dính vào run kế tiếp (vốn là `1`). Thực ra `m = 1` nghĩa là chuỗi **xen kẽ hoàn toàn**: chỉ có hai đích `0101...` và `1010...`; chi phí là số vị trí khác đích, lấy đích rẻ hơn.
- Với n ≤ 1000, ngay cả thử mọi `m` từ 1 đến n (O(n²)) cũng chạy kịp; nhưng tìm kiếm nhị phân cho lời giải dùng được luôn cho phiên bản II.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án (binary search on answer) với hàm kiểm tra đơn điệu.
- Tách chuỗi thành các run ký tự giống nhau.
- Bài chuỗi xen kẽ: [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758).

### Ý tưởng và sơ đồ

Chặt một run `"0000000"` (L = 7) với `m = 2`: cần `floor(7/3) = 2` lần lật:

```mermaid
flowchart LR
    A["00"] --> F1["lật: 1"] --> B["00"] --> F2["lật: 1"] --> C["0"]
    C --> R(["Mảnh dài nhất 2, dùng 2 lần lật"])
```

Tìm kiếm nhị phân với hàm kiểm tra:

```mermaid
flowchart TD
    S["lo = 1, hi = n"] --> Q{"lo < hi ?"}
    Q -- "Có" --> M["mid = (lo + hi) / 2"]
    M --> C{"mid == 1 ?"}
    C -- "Có" --> A["cost = min(lệch so với 0101..., lệch so với 1010...)"]
    C -- "Không" --> B["cost = tổng floor(L / (mid+1)) trên các run"]
    A --> K{"cost <= numOps ?"}
    B --> K
    K -- "Có" --> H["hi = mid"] --> Q
    K -- "Không" --> L["lo = mid + 1"] --> Q
    Q -- "Không" --> R(["Trả về lo"])
```

Ví dụ `s = "000001"`, `numOps = 1`: run `[5, 1]`. Với `m = 1`: lệch so với `010101` là 2, so với `101010` là 4, cần 2 > 1. Với `m = 2`: `floor(5/3) + floor(1/3) = 1` ≤ 1, đạt. Đáp án 2.

### Các bước giải

1. Tách `s` thành danh sách độ dài run.
2. Tìm kiếm nhị phân `m` trên `[1, n]`.
3. Hàm kiểm tra: `m = 1` thì so với hai chuỗi xen kẽ; `m >= 2` thì cộng `floor(L / (m+1))` trên các run.
4. Trả về `m` nhỏ nhất đạt yêu cầu.

### Độ phức tạp

- **Thời gian:** O(n log n): log n lần kiểm tra, mỗi lần O(n).
- **Bộ nhớ:** O(n) cho danh sách run.

### Sau bài này bạn nên biết

- "Tối thiểu hóa giá trị lớn nhất" gần như luôn gợi ý **tìm kiếm nhị phân trên đáp án**.
- Công thức chặt một đoạn dài `L` thành các mảnh ≤ m bằng các "vách ngăn" chiếm chỗ: `floor(L / (m+1))`.
- Luôn kiểm tra trường hợp biên của công thức (ở đây `m = 1`), nơi giả thiết "vách ngăn không ảnh hưởng hàng xóm" bị phá vỡ.

### Bài nâng cao gợi ý

- [3399. Smallest Substring With Identical Characters II](#p3399): cùng bài với n tới 10^5; lời giải này dùng nguyên vẹn.
- [1760. Minimum Limit of Balls in a Bag](#p1760): tìm kiếm nhị phân trên đáp án, chi phí chia mỗi túi cũng là phép chia làm tròn.
- [424. Longest Repeating Character Replacement](03-cua-so-truot.md#p0424): thay đổi tối đa k ký tự, nhưng tối đa hóa khối giống nhau thay vì tối thiểu hóa.
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): phiên bản nhị phân của bài trên, cửa sổ trượt.

### Bài liên quan (cùng tag)

- [1862. Sum of Floored Pairs](18-mang-cong-don-va-cay-fenwick.md#p1862) (Array, Binary Search, Enumeration)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Enumeration)
- [2970. Count the Number of Incremovable Subarrays I](02-hai-con-tro.md#p2970) (Array, Binary Search, Enumeration)
- [3825. Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND](#p3825) (Array, Binary Search, Enumeration)
- [4056. Number of Intersecting Interval Pairs I](#p4056) (Array, Binary Search, Enumeration)
- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)

---

## <a id="p3399"></a>3399. Smallest Substring With Identical Characters II

**Độ khó:** Khó · **Tag:** String, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-substring-with-identical-characters-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3399-smallest-substring-with-identical-characters-ii/) · **[▶ Xem hoạt hình](../../hard/3399-smallest-substring-with-identical-characters-ii/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi nhị phân độ dài tối đa 10^5 và được lật (0 thành 1 hoặc ngược lại) nhiều nhất `numOps` ký tự. Hãy làm cho khối ký tự giống nhau liên tiếp dài nhất trở nên ngắn nhất có thể, và trả về độ dài đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minLength(s: string, numOps: int) → int`

```text
s = "000001", numOps = 1
→ 2

s = "0000", numOps = 2
→ 1

s = "0101", numOps = 0
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ hai, lật hai ký tự ở chỉ số 1 và 3 của `"0000"` được `"0101"`. Không còn hai ký tự liền nhau nào giống nhau, nên khối dài nhất chỉ dài 1, là giá trị nhỏ nhất có thể.

### Giới hạn

- `1 ≤ n = s.length ≤ 10⁵`
- `s` chỉ gồm `'0'` và `'1'`
- `0 ≤ numOps ≤ n`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập vị trí để lật: số tổ hợp khổng lồ.
- **Đảo câu hỏi:** thay vì "lật sao cho khối dài nhất nhỏ nhất", hỏi "**muốn mọi khối ≤ m thì cần ít nhất bao nhiêu lần lật?**". Nếu đạt được `m` thì cũng đạt được mọi giá trị lớn hơn, nên đáp án có tính **đơn điệu**: tìm kiếm nhị phân trên `m`.
- **Đếm số lần lật cho một `m >= 2`:** các khối tối đại (run) xử lý độc lập. Một run dài `L` cần `floor(L / (m+1))` lần lật: lật ký tự thứ `m+1`, `2(m+1)`, ... Mỗi lần lật "chặt" run thành các mảnh ≤ m. Khi `m >= 2` luôn có thể đặt các vị trí lật **bên trong** run (nếu lần lật cuối rơi đúng mép, dịch nó sang trái một bước), nên ký tự bị lật không nhập vào run bên cạnh.
- **Trường hợp đặc biệt `m = 1`:** công thức trên sai. Ví dụ run `"00"` cần `floor(2/2) = 1` lần lật, nhưng lật ký tự thứ hai sẽ dính vào run kế tiếp (vốn là `1`). Thực ra `m = 1` nghĩa là chuỗi **xen kẽ hoàn toàn**: chỉ có hai đích `0101...` và `1010...`; chi phí là số vị trí khác đích, lấy đích rẻ hơn.
- Với n tới 10^5, thử tuyến tính mọi `m` (O(n²)) là quá chậm; tìm kiếm nhị phân đưa về O(n log n). Đây chính là khác biệt với phiên bản I.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án (binary search on answer) với hàm kiểm tra đơn điệu.
- Tách chuỗi thành các run ký tự giống nhau.
- Bài chuỗi xen kẽ: [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758).

### Ý tưởng và sơ đồ

Chặt một run `"0000000"` (L = 7) với `m = 2`: cần `floor(7/3) = 2` lần lật:

```mermaid
flowchart LR
    A["00"] --> F1["lật: 1"] --> B["00"] --> F2["lật: 1"] --> C["0"]
    C --> R(["Mảnh dài nhất 2, dùng 2 lần lật"])
```

Tìm kiếm nhị phân với hàm kiểm tra:

```mermaid
flowchart TD
    S["lo = 1, hi = n"] --> Q{"lo < hi ?"}
    Q -- "Có" --> M["mid = (lo + hi) / 2"]
    M --> C{"mid == 1 ?"}
    C -- "Có" --> A["cost = min(lệch so với 0101..., lệch so với 1010...)"]
    C -- "Không" --> B["cost = tổng floor(L / (mid+1)) trên các run"]
    A --> K{"cost <= numOps ?"}
    B --> K
    K -- "Có" --> H["hi = mid"] --> Q
    K -- "Không" --> L["lo = mid + 1"] --> Q
    Q -- "Không" --> R(["Trả về lo"])
```

Ví dụ `s = "000001"`, `numOps = 1`: run `[5, 1]`. Với `m = 1`: lệch so với `010101` là 2, so với `101010` là 4, cần 2 > 1. Với `m = 2`: `floor(5/3) + floor(1/3) = 1` ≤ 1, đạt. Đáp án 2.

### Các bước giải

1. Tách `s` thành danh sách độ dài run.
2. Tìm kiếm nhị phân `m` trên `[1, n]`.
3. Hàm kiểm tra: `m = 1` thì so với hai chuỗi xen kẽ; `m >= 2` thì cộng `floor(L / (m+1))` trên các run.
4. Trả về `m` nhỏ nhất đạt yêu cầu.

### Độ phức tạp

- **Thời gian:** O(n log n): log n lần kiểm tra, mỗi lần O(n).
- **Bộ nhớ:** O(n) cho danh sách run.

### Sau bài này bạn nên biết

- "Tối thiểu hóa giá trị lớn nhất" gần như luôn gợi ý **tìm kiếm nhị phân trên đáp án**.
- Công thức chặt một đoạn dài `L` thành các mảnh ≤ m bằng các "vách ngăn" chiếm chỗ: `floor(L / (m+1))`.
- Luôn kiểm tra trường hợp biên của công thức (ở đây `m = 1`), nơi giả thiết "vách ngăn không ảnh hưởng hàng xóm" bị phá vỡ.

### Bài nâng cao gợi ý

- [3398. Smallest Substring With Identical Characters I](#p3398): cùng bài với n nhỏ; có thể thử mọi `m` tuyến tính.
- [1760. Minimum Limit of Balls in a Bag](#p1760): tìm kiếm nhị phân trên đáp án, chi phí chia mỗi túi cũng là phép chia làm tròn.
- [424. Longest Repeating Character Replacement](03-cua-so-truot.md#p0424): thay đổi tối đa k ký tự, nhưng tối đa hóa khối giống nhau thay vì tối thiểu hóa.
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): phiên bản nhị phân của bài trên, cửa sổ trượt.

### Bài liên quan (cùng tag)

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Binary Search, String)
- [902. Numbers At Most N Given Digit Set](05-toan-va-bit.md#p0902) (Binary Search, String)
- [981. Time Based Key-Value Store](#p0981) (Binary Search, String)
- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044) (Binary Search, String)
- [1170. Compare Strings by Frequency of the Smallest Character](#p1170) (Binary Search, String)
- [1208. Get Equal Substrings Within Budget](03-cua-so-truot.md#p1208) (Binary Search, String)

---

## <a id="p3449"></a>3449. Maximize the Minimum Game Score

**Độ khó:** Khó · **Tag:** Array, Binary Search, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-the-minimum-game-score/) · [Lời giải 4 ngôn ngữ](../../hard/3449-maximize-the-minimum-game-score/) · **[▶ Xem hoạt hình](../../hard/3449-maximize-the-minimum-game-score/animation.html)**

### Bài toán hỏi gì

Một quân cờ đứng ngay bên trái chỉ số 0. Mỗi nước đi nó dịch sang trái hoặc phải một ô (nước đầu tiên vào ô 0, sau đó không được ra ngoài mảng) và cộng `points[i]` vào điểm của ô vừa đến. Với tối đa `m` nước đi, hãy làm cho **điểm nhỏ nhất** trong các ô lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxScore(points: int[], m: int) → int`

```text
points = [2, 4], m = 3
→ 4

points = [1, 2, 3], m = 5
→ 2

points = [1, 1], m = 1
→ 0
```

### Giải thích ví dụ

Với 3 nước đi, quân cờ đi `0 → 1 → 0`. Ô 0 được đến hai lần nên có `2 + 2 = 4` điểm, ô 1 được đến một lần nên có `4` điểm. Điểm nhỏ nhất là `4`; nếu chỉ ghé ô 0 một lần thì điểm nhỏ nhất chỉ là `2`.

### Giới hạn

- `2 ≤ n = points.length ≤ 5·10⁴`
- `1 ≤ points[i] ≤ 10⁶`
- `1 ≤ m ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi đường đi, số lượng là 2^m.
- **Tín hiệu "max của min":** đặt câu hỏi ngược: "có thể làm cho **mọi** ô đạt ít nhất `X` không?". Nếu làm được với `X` thì cũng làm được với mọi `X` nhỏ hơn: tính đơn điệu, nên **tìm kiếm nhị phân trên đáp án**.
- **Với `X` cố định:** ô `i` cần ít nhất `need[i] = ceil(X / points[i])` lần ghé. Bài toán thành: đi ít nước nhất để ghé mỗi ô đủ số lần.
- **Tham lam từ trái sang phải:** ô 0 chỉ có thể được ghé thêm bằng cách đi qua lại với ô 1. Tổng quát, khi đứng ở ô `i` mà còn thiếu `k` lần, ta đi lại `i → i+1 → i` thêm `k - 1` lần: tốn `2k - 1` nước (tính cả nước bước vào `i`), và ô `i+1` được tặng sẵn `k - 1` lần ghé. Bù thiếu hụt bằng ô bên phải là có lợi nhất, vì ô bên phải đằng nào cũng phải đi qua.
- **Ngoại lệ ở ô cuối:** nếu các lần được tặng đã đủ, ta không cần bước vào ô cuối. Với các ô khác, dù đã đủ, vẫn phải bước qua (1 nước) để đi tiếp.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án: [875. Koko Eating Bananas](#p0875), [1011. Capacity To Ship Packages Within D Days](#p1011).
- Lập luận tham lam "xử lý thiếu hụt sớm nhất bằng phần tử kế tiếp".
- Kiểu 64 bit: đáp án có thể tới khoảng 5·10^14.

### Ý tưởng và sơ đồ

Hàm kiểm tra `check(X)` với biến `carry` là số lần ghé ô hiện tại đã nhận được nhờ đi qua lại ở ô trước:

```mermaid
flowchart TD
    S["i = 0, moves = m, carry = 0"] --> N["need = ceil(X / points[i]) - carry"]
    N --> Q1{"i là ô cuối và need ≤ 0?"}
    Q1 -- "Có" --> OK(["Khả thi"])
    Q1 -- "Không" --> K["need = max(need, 1)<br/>moves -= 2·need - 1<br/>carry = need - 1"]
    K --> Q2{"moves < 0?"}
    Q2 -- "Có" --> NO(["Không khả thi"])
    Q2 -- "Không" --> NX["i += 1"]
    NX --> Q3{"Hết mảng?"}
    Q3 -- "Có" --> OK
    Q3 -- "Không" --> N
```

Ví dụ `points = [2, 4]`, `m = 3`, thử `X = 4`:

```mermaid
flowchart LR
    A["Ô 0: cần ceil(4/2) = 2<br/>tốn 2·2 - 1 = 3 nước<br/>carry = 1"] --> B["Ô 1 (cuối): cần ceil(4/4) - 1 = 0<br/>không cần bước vào"]
    B --> C(["3 ≤ 3: khả thi"])
```

Đường đi tương ứng: vào ô 0, sang ô 1, về ô 0. Điểm là `[4, 4]`. Thử `X = 5` thì ô 0 cần 3 lần, tốn 5 nước > 3, nên đáp án là 4.

### Các bước giải

1. Cận dưới `lo = 0` (luôn khả thi), cận trên `hi = ceil(m / 2) · min(points)`.
2. Tìm kiếm nhị phân: `mid = (lo + hi + 1) / 2`; nếu `check(mid)` đúng thì `lo = mid`, ngược lại `hi = mid - 1`.
3. `check(X)` chạy tham lam như sơ đồ trên.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n · log(m · max(points))).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Tối đa hóa giá trị nhỏ nhất" gần như luôn gợi ý **tìm kiếm nhị phân trên đáp án** cộng một hàm kiểm tra tham lam.
- Mô hình đi qua lại: mỗi vòng `i → i+1 → i` tốn 2 nước và cho **cả hai** ô một lần ghé; tận dụng phần được tặng cho ô kế tiếp.
- Cẩn thận trường hợp biên: ô cuối có thể không cần ghé; số rất lớn cần 64 bit; `ceil` với số nguyên viết là `(X + p - 1) / p`.

### Bài nâng cao gợi ý

- [410. Split Array Largest Sum](#p0410): tìm kiếm nhị phân trên đáp án với hàm kiểm tra tham lam.
- [2528. Maximize the Minimum Powered City](#p2528): "max của min" với tham lam đặt thêm tài nguyên từ trái sang phải.
- [1011. Capacity To Ship Packages Within D Days](#p1011): mẫu nhị phân đáp án cơ bản.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Greedy)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy)
- [1488. Avoid Flood in The City](11-tham-lam.md#p1488) (Array, Binary Search, Greedy)
- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy)
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671) (Array, Binary Search, Greedy)

---

## <a id="p3453"></a>3453. Separate Squares I

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/separate-squares-i/) · [Lời giải 4 ngôn ngữ](../../medium/3453-separate-squares-i/) · **[▶ Xem hoạt hình](../../medium/3453-separate-squares-i/animation.html)**

### Bài toán hỏi gì

Có nhiều hình vuông nằm ngang trên mặt phẳng, mỗi hình cho bởi góc dưới-trái và cạnh. Tìm đường thẳng nằm ngang **thấp nhất** sao cho tổng diện tích các hình vuông nằm dưới nó bằng tổng diện tích nằm trên nó (phần chồng lấn tính riêng cho từng hình).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `separateSquares(squares: int[][]) → float`

```text
squares = [[0, 0, 1], [2, 2, 1]]
→ 1.0

squares = [[0, 0, 2], [1, 1, 1]]
→ 1.1666666666666667

squares = [[0, 0, 4]]
→ 2.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Ở ví dụ thứ hai, tổng diện tích là `4 + 1 = 5`, mỗi phía cần `2.5`. Tại `y = 7/6`, hình lớn có phần dưới `2 · 7/6 = 7/3`, hình nhỏ (bắt đầu từ `y = 1`) có phần dưới `1/6`, cộng lại đúng `2.5`. Vậy đáp án là `7/6 ≈ 1.1667`.

### Giới hạn

- `1 ≤ squares.length ≤ 5·10⁴`
- `squares[i] = [x_i, y_i, l_i]`
- `squares[i].length = 3`
- `0 ≤ x_i, y_i ≤ 10⁹`
- `1 ≤ l_i ≤ 10⁹`
- Tổng diện tích của tất cả hình vuông không vượt quá `10¹²`

### Cách nghĩ

- **Hàm diện tích phía dưới:** gọi `below(Y)` là tổng diện tích nằm dưới đường `y = Y`. Mỗi hình vuông góp `l · clamp(Y - y, 0, l)`. Hàm này **không giảm** theo `Y`, nên có thể tìm kiếm nhị phân trên số thực cho tới khi `below(Y)` chạm một nửa tổng.
- **Nhìn kỹ hơn:** `below(Y)` là hàm **tuyến tính từng khúc**. Độ dốc tại mỗi độ cao bằng tổng cạnh của các hình vuông mà đường thẳng đang cắt qua. Độ dốc chỉ thay đổi tại đáy (`+l`) và đỉnh (`-l`) của mỗi hình.
- **Quét đường thẳng (sweep line):** sắp xếp các mốc theo `y`, đi từ dưới lên, cộng dồn diện tích. Ở đoạn đầu tiên mà diện tích sẽ vượt hoặc chạm một nửa, giải phương trình bậc nhất ngay trong đoạn đó. Vì dừng ở lần chạm **đầu tiên**, đường thẳng tìm được là thấp nhất (kể cả khi phía trên có khoảng trống không có hình nào).
- **Độ chính xác:** giữ diện tích là số nguyên và so sánh `2 · area` với tổng, chỉ chia số thực ở bước cuối. Cách này chính xác hơn tìm kiếm nhị phân.

### Kiến thức cần có trước

- Kỹ thuật sweep line với các sự kiện mở/đóng.
- Hàm tuyến tính từng khúc và cách giải trên một khúc.
- Tìm kiếm nhị phân trên số thực (phương án thay thế), như [875. Koko Eating Bananas](#p0875) nhưng trên miền liên tục.

### Ý tưởng và sơ đồ

Ví dụ hai hình vuông `[0,0,2]` và `[1,1,1]`, tổng diện tích 5, một nửa là 2.5:

```mermaid
flowchart LR
    E0["y = 0: hình 1 bắt đầu<br/>độ dốc = 2"] --> E1["y = 1: diện tích 2 < 2.5<br/>hình 2 bắt đầu, độ dốc = 3"]
    E1 --> E2["y = 2: diện tích sẽ là 5 ≥ 2.5<br/>dừng trong đoạn [1, 2]"]
    E2 --> R(["Y = 1 + 0.5 / 3 ≈ 1.16667"])
```

Xử lý mỗi sự kiện khi quét:

```mermaid
flowchart TD
    S["Sự kiện tại y, đoạn từ prev đến y"] --> G["gained = width · (y - prev)"]
    G --> Q{"width > 0 và<br/>2·(area + gained) ≥ total?"}
    Q -- "Có" --> A(["Trả về prev + (total - 2·area) / (2·width)"])
    Q -- "Không" --> U["area += gained<br/>width += thay đổi của sự kiện<br/>prev = y"]
    U --> S
```

Điều kiện `width > 0` quan trọng: trong khoảng trống giữa các hình, diện tích không tăng nên không thể chạm một nửa ở đó lần đầu.

### Các bước giải

1. Tạo sự kiện `(y, +l)` và `(y + l, -l)` cho mỗi hình; tính `total = Σ l²`.
2. Sắp xếp sự kiện theo `y`.
3. Quét: tính diện tích thu thêm trên đoạn hiện tại; nếu đủ một nửa thì giải tuyến tính và trả về; ngược lại cập nhật diện tích, độ dốc và `prev`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, quét O(n).
- **Bộ nhớ:** O(n) cho danh sách sự kiện.

### Sau bài này bạn nên biết

- Hàm đơn điệu theo một tham số liên tục: có thể **tìm kiếm nhị phân trên số thực**; nếu hàm tuyến tính từng khúc thì **sweep line** cho đáp án chính xác.
- Biểu diễn mỗi đối tượng thành hai sự kiện (bắt đầu, kết thúc) và theo dõi một đại lượng cộng dồn là mẫu chung của rất nhiều bài hình học.
- Tránh chia sớm: giữ số nguyên càng lâu càng tốt, chia ở bước cuối.

### Bài nâng cao gợi ý

- [3454. Separate Squares II](18-mang-cong-don-va-cay-fenwick.md#p3454): phần chồng lấn chỉ tính một lần, cần cây phân đoạn để tính độ phủ.
- [850. Rectangle Area II](18-mang-cong-don-va-cay-fenwick.md#p0850): sweep line tính diện tích hợp của các hình chữ nhật.
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218): sweep line với các sự kiện mở/đóng của tòa nhà.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p3464"></a>3464. Maximize the Distance Between Points on a Square

**Độ khó:** Khó · **Tag:** Array, Math, Binary Search, Geometry, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/) · [Lời giải 4 ngôn ngữ](../../hard/3464-maximize-the-distance-between-points-on-a-square/) · **[▶ Xem hoạt hình](../../hard/3464-maximize-the-distance-between-points-on-a-square/animation.html)**

### Bài toán hỏi gì

Các điểm nằm trên **cạnh** của một hình vuông cạnh `side` (góc ở gốc tọa độ và `(side, side)`). Chọn `k` điểm (`k ≥ 4`) sao cho khoảng cách Manhattan nhỏ nhất giữa hai điểm được chọn là lớn nhất; trả về giá trị đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxDistance(side: int, points: int[][], k: int) → int`

```text
side = 2, points = [[0, 2], [2, 0], [2, 2], [0, 0]], k = 4
→ 2

side = 2, points = [[0, 0], [1, 2], [2, 0], [2, 2], [2, 1]], k = 4
→ 1

side = 2
points = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 0], [2, 2], [2, 1]]
k = 5
→ 1
```

### Giải thích ví dụ

Có 4 điểm và phải chọn đủ 4, tức là chọn cả bốn góc của hình vuông cạnh 2. Hai góc kề nhau cách nhau `2`, hai góc đối diện cách nhau `2 + 2 = 4`, nên khoảng cách nhỏ nhất là `2`.

### Giới hạn

- `1 ≤ side ≤ 10⁹`
- `4 ≤ points.length ≤ min(4 * side, 15·10³)`
- `points[i] = [x_i, y_i]`
- Dữ liệu vào được tạo sao cho các điều kiện sau thỏa mãn: `points[i]` nằm trên cạnh của hình vuông; Các điểm `points[i]` đôi một khác nhau
- `4 ≤ k ≤ min(25, points.length)`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập `k` điểm, tổ hợp khổng lồ.
- **Dấu hiệu tìm nhị phân:** "làm cho giá trị nhỏ nhất lớn nhất" (max-min). Nếu chọn được `k` điểm cách nhau ít nhất `d` thì cũng chọn được với mọi `d' < d`. Vậy tìm nhị phân trên `d`, việc còn lại là **kiểm tra** một `d` cho trước.
- **Trải phẳng biên:** đi dọc chu vi, mỗi điểm có một tọa độ trong `[0, 4·side)`; các điểm nằm trên một **vòng tròn** độ dài `4·side`.
- **Quan sát quan trọng:** với `k ≥ 4`, đáp án không vượt `side` (k khoảng trống quanh vòng cộng lại bằng `4·side`). Với `d ≤ side`, hai điểm có khoảng cách Manhattan ≥ `d` khi và chỉ khi khoảng cách theo chu vi (chiều ngắn) ≥ `d`: cùng cạnh hoặc hai cạnh kề thì hai khoảng cách bằng nhau; hai cạnh đối thì cả hai đều ≥ `side`. Bài toán thành: chọn `k` điểm trên vòng tròn sao cho mọi khoảng trống liên tiếp ≥ `d`.
- **Kiểm tra trên vòng:** cố định điểm đầu, nhảy tham lam tới điểm sớm nhất cách ≥ `d`, lặp `k - 1` lần, rồi kiểm tra khoảng trống quay vòng về điểm đầu. Bảng `nxt[i]` (điểm đầu tiên cách `i` ít nhất `d`) tính một lần bằng hai con trỏ.
- **Cắt tỉa:** nếu từ điểm đầu `i` các bước nhảy đã chạy ra khỏi mảng, mọi điểm đầu sau `i` cũng vậy (các lựa chọn chỉ dịch sang phải), nên dừng sớm.

### Kiến thức cần có trước

- Tìm nhị phân trên đáp án: [1552. Magnetic Force Between Two Balls](#p1552).
- Khoảng cách Manhattan và trải phẳng chu vi hình vuông.
- Hai con trỏ trên mảng đã sắp xếp.

### Ý tưởng và sơ đồ

Trải phẳng chu vi theo thứ tự cạnh trái, cạnh trên, cạnh phải, cạnh dưới:

```mermaid
flowchart LR
    L["Cạnh trái x = 0<br/>t = y"] --> T["Cạnh trên y = side<br/>t = side + x"]
    T --> R["Cạnh phải x = side<br/>t = 3·side - y"]
    R --> B["Cạnh dưới y = 0<br/>t = 4·side - x"]
    B -- "quay vòng" --> L
```

Hàm kiểm tra một giá trị `d`:

```mermaid
flowchart TD
    A["Tính nxt[i] bằng hai con trỏ"] --> S["Chọn điểm đầu start"]
    S --> J["Nhảy cur = nxt[cur] đủ k - 1 lần"]
    J --> Q{"Chạy ra ngoài mảng?"}
    Q -- "Có" --> F(["Không khả thi"])
    Q -- "Không" --> W{"pos[start] + 4·side - pos[cur] >= d ?"}
    W -- "Có" --> OK(["Khả thi"])
    W -- "Không" --> S
```

Ví dụ `side = 2`, bốn góc: tọa độ chu vi là 0, 2, 4, 6. Với `d = 2` các khoảng trống đều bằng 2, quay vòng `0 + 8 - 6 = 2`: khả thi; `d = 3` không khả thi. Đáp án 2.

### Các bước giải

1. Đổi mỗi điểm thành tọa độ chu vi, sắp xếp.
2. Tìm nhị phân `d` trong `[1, side]`, lấy giá trị lớn nhất khả thi.
3. Kiểm tra `d` như sơ đồ: tính `nxt`, thử từng điểm đầu, dừng sớm khi nhảy ra ngoài.

### Độ phức tạp

- **Thời gian:** O(n·k·log side) trong trường hợp xấu, thường nhanh hơn nhờ dừng sớm.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Max-min gần như luôn là **tìm nhị phân trên đáp án + kiểm tra tham lam**.
- Điểm trên biên một đa giác có thể trải thành tọa độ một chiều trên vòng tròn.
- Biến bài vòng tròn thành bài đường thẳng bằng cách cố định điểm đầu và kiểm tra khoảng trống quay vòng.
- Chu vi tới 4·10⁹: dùng `long` trong ngôn ngữ có kiểu 32 bit.

### Bài nâng cao gợi ý

- [1552. Magnetic Force Between Two Balls](#p1552): phiên bản trên đường thẳng của cùng kỹ thuật.
- [2616. Minimize the Maximum Difference of Pairs](#p2616): tìm nhị phân trên đáp án với kiểm tra tham lam.
- [410. Split Array Largest Sum](#p0410): bài kinh điển về tìm nhị phân trên đáp án.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Math, Sorting)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Binary Search, Math, Sorting)
- [939. Minimum Area Rectangle](05-toan-va-bit.md#p0939) (Array, Geometry, Math, Sorting)
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Geometry, Math, Sorting)
- [1030. Matrix Cells in Distance Order](12-ma-tran-khoang-mo-phong.md#p1030) (Array, Geometry, Math, Sorting)
- [1610. Maximum Number of Visible Points](05-toan-va-bit.md#p1610) (Array, Geometry, Math, Sorting)

---

## <a id="p3488"></a>3488. Closest Equal Element Queries

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/closest-equal-element-queries/) · [Lời giải 4 ngôn ngữ](../../medium/3488-closest-equal-element-queries/) · **[▶ Xem hoạt hình](../../medium/3488-closest-equal-element-queries/animation.html)**

### Bài toán hỏi gì

Mảng `nums` được xem là **vòng tròn** (phần tử cuối kề phần tử đầu). Với mỗi chỉ số trong `queries`, cần tìm khoảng cách vòng ngắn nhất tới một chỉ số **khác** có cùng giá trị; nếu giá trị đó chỉ xuất hiện một lần thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `solveQueries(nums: int[], queries: int[]) → int[]`

```text
nums = [1, 3, 1, 4, 1, 3, 2], queries = [0, 3, 5]
→ [2, -1, 3]

nums = [1, 2, 3, 4], queries = [0, 1, 2, 3]
→ [-1, -1, -1, -1]

nums = [7], queries = [0]
→ [-1]
```

### Giải thích ví dụ

Chỉ số 0 có giá trị `1`, giá trị này còn ở chỉ số 2 (cách 2) và 4 (cách vòng 3), nên gần nhất là `2`. Chỉ số 3 có giá trị `4` xuất hiện một lần nên là `-1`. Chỉ số 5 có giá trị `3`, cũng gặp ở chỉ số 1: đi thẳng cách 4, đi vòng qua cuối mảng chỉ `7 - 4 = 3`.

### Giới hạn

- `1 ≤ queries.length ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁶`
- `0 ≤ queries[i] < nums.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, quét cả mảng tìm các vị trí cùng giá trị: O(n) mỗi truy vấn, tổng O(n·q), tới 10^10 phép tính khi cả hai cỡ 10^5.
- **Câu hỏi then chốt:** trong tất cả các vị trí cùng giá trị với `i`, ứng viên gần nhất nằm ở đâu? Nếu xếp các vị trí cùng giá trị theo thứ tự tăng dần thành danh sách `idx`, thì vị trí gần nhất của `idx[p]` **luôn là một trong hai hàng xóm** `idx[p-1]` hoặc `idx[p+1]` trong danh sách. Các vị trí xa hơn trong danh sách thì cũng xa hơn trên mảng, theo cả hai chiều đi vòng.
- **Điểm tinh tế của vòng tròn:** danh sách cũng phải được coi là vòng: hàng xóm "trước" của phần tử đầu là phần tử cuối, vì đi vòng qua mép mảng có thể ngắn hơn. Khoảng cách giữa hai chỉ số trên vòng dài `n` là `min(|i-j|, n-|i-j|)`.
- Vì đáp án của mỗi chỉ số không phụ thuộc truy vấn, ta **tính trước cho mọi chỉ số** rồi trả lời mỗi truy vấn bằng một lần tra bảng. Thẻ "Binary Search" gợi ý cách khác (tìm vị trí của `i` trong danh sách bằng tìm kiếm nhị phân), nhưng tính trước tất cả còn đơn giản hơn.

### Kiến thức cần có trước

- Bảng băm gom nhóm chỉ số theo giá trị (như [1. Two Sum](01-mang-va-bang-bam.md#p0001) Two Sum).
- Khoảng cách trên mảng vòng, phép lấy chỉ số modulo.
- Mảng vòng nói chung: [503. Next Greater Element II](07-ngan-xep.md#p0503).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1,3,1,4,1,3,2]` (n = 7). Giá trị `1` có danh sách `[0, 2, 4]`, giá trị `3` có `[1, 5]`.

```mermaid
flowchart LR
    A["idx[0] = 0"] -- "khoảng cách 2" --> B["idx[1] = 2"]
    B -- "khoảng cách 2" --> C["idx[2] = 4"]
    C -- "đi vòng: min(4, 7-4) = 3" --> A
```

Chỉ số 0 có hai hàng xóm là 2 (cách 2) và 4 (cách vòng 3), nên đáp án là 2. Với giá trị `3`: chỉ số 1 và 5 cách nhau `min(4, 3) = 3`. Giá trị `4` và `2` chỉ có một vị trí nên giữ `-1`.

Luồng xử lý cho mỗi nhóm:

```mermaid
flowchart TD
    S["Danh sách idx của một giá trị"] --> Q{"Độ dài = 1 ?"}
    Q -- "Có" --> N["Giữ best = -1"]
    Q -- "Không" --> L["Với mỗi p: xét idx[p-1] và idx[p+1] (vòng)"]
    L --> D["d = min(|i-j|, n-|i-j|)"]
    D --> U["best[i] = min(best[i], d)"]
    U --> R(["Trả lời truy vấn: best[q]"])
    N --> R
```

### Các bước giải

1. Duyệt mảng, gom chỉ số theo giá trị vào bảng băm (danh sách tự động tăng dần).
2. Khởi tạo `best` toàn `-1`.
3. Với mỗi danh sách có ít nhất 2 phần tử, xét hai hàng xóm vòng của từng phần tử, cập nhật khoảng cách vòng nhỏ nhất.
4. Trả về `best[q]` cho mỗi truy vấn.

### Độ phức tạp

- **Thời gian:** O(n + q): mỗi chỉ số chỉ xét đúng hai hàng xóm.
- **Bộ nhớ:** O(n) cho bảng băm và mảng `best`.

### Sau bài này bạn nên biết

- Khi cần "phần tử gần nhất cùng loại", hãy gom theo loại rồi sắp xếp: phần tử gần nhất luôn là **hàng xóm trong danh sách đã sắp xếp**.
- Với mảng vòng, nhớ xử lý cả cặp đầu-cuối của danh sách và dùng `min(d, n-d)`.
- Khi truy vấn chỉ là "tra một chỉ số", tính sẵn đáp án cho mọi chỉ số thường gọn hơn xử lý từng truy vấn.
- Cẩn thận với nhóm có đúng 2 phần tử: hai hàng xóm "trước" và "sau" là cùng một chỉ số, không sao cả.

### Bài nâng cao gợi ý

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219): kiểm tra hai phần tử bằng nhau cách nhau không quá k, cùng ý tưởng ghi nhớ vị trí gần nhất.
- [2121. Intervals Between Identical Elements](01-mang-va-bang-bam.md#p2121): thay vì khoảng cách nhỏ nhất, cần tổng khoảng cách tới mọi vị trí cùng giá trị; dùng tổng tiền tố trên từng nhóm.
- [503. Next Greater Element II](07-ngan-xep.md#p0503): một bài kinh điển khác trên mảng vòng.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Hash Table)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Binary Search, Hash Table)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Hash Table)

---

## <a id="p3508"></a>3508. Implement Router

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Design, Queue, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-router/) · [Lời giải 4 ngôn ngữ](../../medium/3508-implement-router/) · **[▶ Xem hoạt hình](../../medium/3508-implement-router/animation.html)**

### Bài toán hỏi gì

Thiết kế một bộ định tuyến có bộ nhớ giới hạn. Nó lưu các gói tin `(nguồn, đích, thời điểm)` theo thứ tự đến, từ chối gói trùng hệt một gói đang lưu, khi đầy thì bỏ gói cũ nhất, có thao tác chuyển tiếp (lấy ra và trả về) gói cũ nhất, và đếm số gói đang lưu gửi tới một đích với thời điểm nằm trong một khoảng. Các gói đến với thời điểm không giảm.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Router(memoryLimit: int)
addPacket(source: int, destination: int, timestamp: int) → bool
forwardPacket() → int[]
getCount(destination: int, startTime: int, endTime: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Router(3)
addPacket(1, 4, 90) → true
addPacket(2, 5, 90) → true
addPacket(1, 4, 90) → false
addPacket(3, 5, 95) → true
addPacket(4, 5, 105) → true
forwardPacket() → [2, 5, 90]
addPacket(5, 2, 110) → true
getCount(5, 100, 110) → 1
```

### Giải thích ví dụ

Lần thêm `(1, 4, 90)` thứ hai trùng gói đang lưu nên trả về `false`. Khi thêm `(4, 5, 105)` bộ nhớ đã đủ 3 gói nên gói cũ nhất `(1, 4, 90)` bị bỏ, vì vậy `forwardPacket()` trả về `[2, 5, 90]`. Cuối cùng, trong hai gói gửi tới đích 5 chỉ gói có thời điểm 105 nằm trong `[100, 110]` (gói kia là 95), nên đếm được 1.

### Giới hạn

- `2 ≤ memoryLimit ≤ 10⁵`
- `1 ≤ source, destination ≤ 2·10⁵`
- `1 ≤ timestamp ≤ 10⁹`
- `1 ≤ startTime ≤ endTime ≤ 10⁹`
- Tổng cộng có tối đa `10⁵` lệnh gọi các phương thức `addPacket`, `forwardPacket` và `getCount`
- Các lệnh gọi `addPacket` có `timestamp` không giảm

### Cách nghĩ

- **Ba yêu cầu, ba cấu trúc:**
  - "Cũ nhất ra trước" ở cả chuyển tiếp lẫn tràn bộ nhớ ⇒ **hàng đợi FIFO**.
  - "Gói trùng hệt" ⇒ **tập băm** chứa bộ ba `(nguồn, đích, thời điểm)` đang lưu.
  - "Đếm theo đích trong khoảng thời gian" ⇒ cần, với mỗi đích, danh sách thời điểm **đã sắp xếp** để tìm kiếm nhị phân.
- **Câu hỏi then chốt:** làm sao xóa khỏi danh sách theo đích mà không tốn O(m)? Quan sát: gói rời đi luôn là gói cũ nhất **toàn cục**, nên cũng là gói cũ nhất **trong đích của nó**. Các thời điểm của một đích được thêm vào theo thứ tự không giảm, và bị xóa từ đầu. Vậy chỉ cần một danh sách chỉ-thêm (append-only) và một **con trỏ đầu**: xóa = tăng con trỏ.
- Nhờ thời điểm không giảm, danh sách tự nhiên đã sắp xếp, không cần cây cân bằng. Đây là chỗ đề "cho không" một giả thiết quan trọng; hãy luôn tìm xem giả thiết nào làm bài dễ đi.

### Kiến thức cần có trước

- Hàng đợi, tập băm với khóa là bộ ba.
- Tìm kiếm nhị phân cận dưới/cận trên (`bisect_left`, `bisect_right`): [35. Search Insert Position](#p0035).
- Bài thiết kế với hàng đợi theo thời gian: [933. Number of Recent Calls](15-thiet-ke-cau-truc-du-lieu.md#p0933).

### Ý tưởng và sơ đồ

Các cấu trúc và cách chúng liên kết:

```mermaid
flowchart LR
    Q["Hàng đợi FIFO<br/>(gói theo thứ tự đến)"] --- S["Tập băm<br/>(bộ ba đang lưu)"]
    Q --- D["Mỗi đích: danh sách thời điểm<br/>+ con trỏ đầu"]
    D --> B["getCount: 2 lần<br/>tìm kiếm nhị phân"]
```

Luồng của `addPacket`:

```mermaid
flowchart TD
    A["addPacket(src, dst, ts)"] --> Q1{"Bộ ba đã có<br/>trong tập?"}
    Q1 -- "Có" --> F(["false"])
    Q1 -- "Không" --> Q2{"Hàng đợi đầy?"}
    Q2 -- "Có" --> P["Bỏ gói cũ nhất:<br/>pop hàng đợi, xóa khỏi tập,<br/>tăng con trỏ của đích nó"]
    Q2 -- "Không" --> ADD
    P --> ADD["Thêm vào hàng đợi, tập,<br/>và danh sách của dst"]
    ADD --> T(["true"])
```

Ví dụ: bộ nhớ 3, thêm `(1,4,90)`, `(2,5,90)`, lại `(1,4,90)` (trùng, false), `(3,5,95)`, `(4,5,105)` (đầy nên `(1,4,90)` bị bỏ). Chuyển tiếp trả về `(2,5,90)`. Thêm `(5,2,110)`. Đếm đích 5 trong `[100, 110]`: danh sách đích 5 là `[90, 95, 105]` với con trỏ ở vị trí 1, chỉ `105` nằm trong khoảng, kết quả 1.

### Các bước giải

1. `addPacket`: kiểm tra trùng bằng tập; nếu đầy thì bỏ gói cũ nhất; thêm vào ba cấu trúc.
2. Bỏ gói cũ nhất: lấy đầu hàng đợi, xóa khỏi tập, tăng con trỏ đầu của đích.
3. `forwardPacket`: hàng đợi rỗng thì trả `[]`, ngược lại bỏ gói cũ nhất và trả về nó.
4. `getCount`: trong phần `[con trỏ, cuối]` của danh sách đích, lấy (vị trí đầu tiên `> endTime`) trừ (vị trí đầu tiên `>= startTime`).

### Độ phức tạp

- **Thời gian:** `addPacket`, `forwardPacket` O(1) trung bình; `getCount` O(log m).
- **Bộ nhớ:** O(tổng số gói đã thêm) vì các danh sách theo đích chỉ thêm, không thu hồi.

### Sau bài này bạn nên biết

- Trong bài thiết kế, hãy liệt kê từng thao tác rồi chọn cấu trúc phục vụ nó; một đối tượng có thể nằm trong nhiều cấu trúc cùng lúc.
- **Xóa lười bằng con trỏ đầu** thay cho xóa thật khi phần tử luôn rời đi từ đầu.
- Dữ liệu đến theo thời gian không giảm ⇒ danh sách đã sắp xếp miễn phí, tìm kiếm nhị phân trực tiếp.
- Cẩn thận biên: khoảng thời gian là đóng hai đầu nên dùng `>= startTime` và `> endTime`.

### Bài nâng cao gợi ý

- [981. Time Based Key-Value Store](#p0981): mỗi khóa giữ danh sách thời điểm tăng dần và tìm kiếm nhị phân.
- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146): thiết kế bộ nhớ đệm có loại bỏ phần tử cũ, kết hợp bảng băm và danh sách.
- [2034. Stock Price Fluctuation](15-thiet-ke-cau-truc-du-lieu.md#p2034): thiết kế với dữ liệu theo thời điểm và cập nhật lười.
- [933. Number of Recent Calls](15-thiet-ke-cau-truc-du-lieu.md#p0933): hàng đợi bỏ phần tử quá hạn.

### Bài liên quan (cùng tag)

- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Binary Search, Design, Hash Table, Ordered Set)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Binary Search, Design, Ordered Set)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Binary Search, Design, Ordered Set)
- [911. Online Election](#p0911) (Array, Binary Search, Design, Hash Table)
- [1146. Snapshot Array](15-thiet-ke-cau-truc-du-lieu.md#p1146) (Array, Binary Search, Design, Hash Table)
- [1348. Tweet Counts Per Frequency](15-thiet-ke-cau-truc-du-lieu.md#p1348) (Binary Search, Design, Hash Table, Ordered Set)

---

## <a id="p3532"></a>3532. Path Existence Queries in a Graph I

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/path-existence-queries-in-a-graph-i/) · [Lời giải 4 ngôn ngữ](../../medium/3532-path-existence-queries-in-a-graph-i/) · **[▶ Xem hoạt hình](../../medium/3532-path-existence-queries-in-a-graph-i/animation.html)**

### Bài toán hỏi gì

Đỉnh `i` mang giá trị `nums[i]`, và mảng giá trị đã được sắp xếp không giảm. Hai đỉnh có cạnh nối khi giá trị của chúng chênh nhau không quá `maxDiff`. Với mỗi truy vấn `(u, v)`, cho biết hai đỉnh có liên thông không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pathExistenceQueries(n: int, nums: int[], maxDiff: int, queries: int[][]) → bool[]`

```text
n = 2, nums = [1, 3], maxDiff = 1, queries = [[0, 0], [0, 1]]
→ [true, false]

n = 4
nums = [2, 5, 6, 8]
maxDiff = 2
queries = [[0, 1], [0, 2], [1, 3], [2, 3]]
→ [false, false, true, true]

n = 1, nums = [7], maxDiff = 0, queries = [[0, 0]]
→ [true]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `2` và `5` chênh nhau 3, vượt `maxDiff = 2`, nên đỉnh 0 bị tách khỏi phần còn lại: hai truy vấn đầu là `false`. Các đỉnh có giá trị `5, 6, 8` nối liền nhau vì chênh lệch lần lượt là 1 và 2, nên hai truy vấn sau là `true`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁵`
- `nums` được sắp xếp không giảm
- `0 ≤ maxDiff ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i < n`

### Cách nghĩ

- **Ngây thơ:** dựng mọi cạnh rồi dùng DSU hoặc BFS. Số cạnh có thể tới O(n²) (ví dụ mọi giá trị bằng nhau), quá nhiều.
- **Tận dụng mảng đã sắp xếp:** xét hai phần tử kề nhau `i-1` và `i`.
  - Nếu `nums[i] - nums[i-1] ≤ maxDiff`, chúng nối trực tiếp.
  - Nếu khoảng cách lớn hơn `maxDiff`, thì **không cạnh nào vượt qua được khe này**: mọi cặp một bên trái, một bên phải còn chênh nhau nhiều hơn nữa.
- Vậy các thành phần liên thông chính là các **đoạn liên tiếp** bị chia cắt bởi những khe lớn. Gán nhãn thành phần trong một lượt, mỗi truy vấn chỉ là so sánh hai nhãn.
- Đây là ví dụ đẹp của việc "cấu trúc đặc biệt của đồ thị cho phép bỏ qua thuật toán đồ thị tổng quát".

### Kiến thức cần có trước

- Thành phần liên thông, DSU: [547. Number of Provinces](14-do-thi-bfs-dfs.md#p0547).
- Tính chất của mảng đã sắp xếp: hiệu giữa hai phần tử xa luôn không nhỏ hơn hiệu giữa các phần tử gần hơn.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 5, 6, 8]`, `maxDiff = 2`:

```mermaid
flowchart LR
    A["2 (nhãn 0)"] -- "khe 3, lớn hơn 2: cắt" --> B["5 (nhãn 1)"]
    B -- "khe 1: nối" --> C["6 (nhãn 1)"]
    C -- "khe 2: nối" --> D["8 (nhãn 1)"]
```

Truy vấn `(1, 3)` cùng nhãn 1 nên liên thông; `(0, 2)` khác nhãn nên không.

Quy tắc gán nhãn:

```mermaid
flowchart TD
    I["Xét i từ 1 đến n-1"] --> Q{"nums[i] - nums[i-1]<br/>lớn hơn maxDiff?"}
    Q -- "Có" --> N["comp[i] = comp[i-1] + 1"]
    Q -- "Không" --> S["comp[i] = comp[i-1]"]
```

### Các bước giải

1. `comp[0] = 0`.
2. Với `i ≥ 1`: tăng nhãn nếu khe `nums[i] - nums[i-1]` vượt `maxDiff`, ngược lại giữ nhãn.
3. Trả lời mỗi truy vấn bằng `comp[u] == comp[v]`.

### Độ phức tạp

- **Thời gian:** O(n + q).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Đồ thị "nối nếu giá trị gần nhau" trên dữ liệu đã sắp xếp có thành phần liên thông là các **đoạn liên tiếp**: chỉ cần xét cặp kề nhau.
- Trước khi dựng đồ thị, hãy hỏi cấu trúc đặc biệt có cho phép trả lời trực tiếp không.
- Nếu mảng chưa sắp xếp, sắp xếp chỉ số theo giá trị rồi làm y hệt.

### Bài nâng cao gợi ý

- [3534. Path Existence Queries in a Graph II](#p3534): cùng đồ thị nhưng hỏi đường đi ngắn nhất, cần tham lam và nâng nhị phân.
- [1697. Checking Existence of Edge Length Limited Paths](14-do-thi-bfs-dfs.md#p1697): truy vấn liên thông với giới hạn trọng số, xử lý offline bằng DSU.
- [1971. Find if Path Exists in Graph](14-do-thi-bfs-dfs.md#p1971): bài liên thông cơ bản bằng BFS/DSU.

### Bài liên quan (cùng tag)

- [924. Minimize Malware Spread](14-do-thi-bfs-dfs.md#p0924) (Array, Graph Theory, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](14-do-thi-bfs-dfs.md#p0928) (Array, Graph Theory, Hash Table, Union-Find)
- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Graph Theory, Hash Table)
- [2368. Reachable Nodes With Restrictions](14-do-thi-bfs-dfs.md#p2368) (Array, Graph Theory, Hash Table, Union-Find)
- [2421. Number of Good Paths](14-do-thi-bfs-dfs.md#p2421) (Array, Graph Theory, Hash Table, Union-Find)
- [3493. Properties Graph](14-do-thi-bfs-dfs.md#p3493) (Array, Graph Theory, Hash Table, Union-Find)

---

## <a id="p3534"></a>3534. Path Existence Queries in a Graph II

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Binary Search, Dynamic Programming, Greedy, Bit Manipulation, Graph Theory, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/path-existence-queries-in-a-graph-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3534-path-existence-queries-in-a-graph-ii/) · **[▶ Xem hoạt hình](../../hard/3534-path-existence-queries-in-a-graph-ii/animation.html)**

### Bài toán hỏi gì

Đỉnh `i` có giá trị `nums[i]` (lần này mảng **chưa** sắp xếp); hai đỉnh nối nhau khi giá trị chênh không quá `maxDiff`. Với mỗi truy vấn `(u, v)`, trả về độ dài đường đi ngắn nhất (số cạnh) giữa hai đỉnh, hoặc −1 nếu không liên thông.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pathExistenceQueries(n: int, nums: int[], maxDiff: int, queries: int[][]) → int[]`

```text
n = 5, nums = [1, 8, 3, 4, 2], maxDiff = 3, queries = [[0, 3], [2, 4]]
→ [1, 1]

n = 5
nums = [5, 3, 1, 9, 10]
maxDiff = 2
queries = [[0, 1], [0, 2], [2, 3], [4, 3]]
→ [1, 2, -1, 1]

n = 3
nums = [3, 6, 1]
maxDiff = 1
queries = [[0, 0], [0, 1], [1, 2]]
→ [0, -1, -1]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, đỉnh 0 và 1 (giá trị `5` và `3`) nối trực tiếp nên cách nhau 1. Đỉnh 0 và 2 (giá trị `5` và `1`) chênh 4, phải đi qua đỉnh 1 nên cách nhau 2. Từ giá trị `1` không có cách nào tới `9` nên là `-1`, còn `10` và `9` nối trực tiếp nên là 1.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁵`
- `0 ≤ maxDiff ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i < n`

### Cách nghĩ

- **Ngây thơ:** BFS cho từng truy vấn trên đồ thị có thể O(n²) cạnh: quá chậm với n và q tới 10^5.
- **Bước 1: sắp xếp.** Theo giá trị tăng dần, các đỉnh nằm trên một đường thẳng. Từ vị trí `p`, một cạnh đi được tới mọi vị trí có giá trị trong khoảng `maxDiff`; xa nhất về bên phải là `reach[p]`, tính cho mọi `p` bằng **hai con trỏ**.
- **Bước 2: tham lam là tối ưu.** Đi từ vị trí `a` tới `b > a`: mỗi bước nhảy tới `reach[cur]` xa nhất. Vì `reach` không giảm, đứng càng xa thì bước sau cũng với được càng xa, nên sau cùng số bước, đường tham lam không bao giờ bị tụt lại phía sau bất kỳ đường nào khác. Đây chính là lập luận của bài Jump Game II.
- **Bước 3: tăng tốc.** Đi tham lam từng bước có thể tốn O(n) mỗi truy vấn. Vì bước nhảy là một **hàm cố định** `p → reach[p]`, ta dùng **nâng nhị phân (binary lifting)**: `up[k][p]` là vị trí sau `2^k` bước. Một truy vấn ghép các lũy thừa của 2, như tìm tổ tiên thứ k trên cây.
- **Cách đếm:** nhảy các bước lớn nhất mà vẫn còn **dừng trước** `b`, cộng số bước; cuối cùng cần một cạnh nữa chạm tới `b`. Nếu `reach[cur] < b`, đường đi bị kẹt ở một khe lớn: trả về −1.

### Kiến thức cần có trước

- Phiên bản I với cùng đồ thị: [3532. Path Existence Queries in a Graph I](#p3532).
- Tham lam nhảy xa nhất: [45. Jump Game II](11-tham-lam.md#p0045).
- Hai con trỏ trên mảng đã sắp xếp.
- Nâng nhị phân: [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483).

### Ý tưởng và sơ đồ

Ví dụ `nums = [5, 3, 1, 9, 10]`, `maxDiff = 2`. Sau sắp xếp: giá trị `1, 3, 5, 9, 10` ở vị trí 0..4, `reach = [1, 2, 2, 4, 4]`.

```mermaid
flowchart LR
    P0["vị trí 0: giá trị 1"] -- "1 bước" --> P1["vị trí 1: giá trị 3"]
    P1 -- "1 bước" --> P2["vị trí 2: giá trị 5"]
    P2 -. "khe 4, lớn hơn 2" .-> P3["vị trí 3: giá trị 9"]
    P3 -- "1 bước" --> P4["vị trí 4: giá trị 10"]
```

Truy vấn đỉnh 2 (giá trị 1) và đỉnh 0 (giá trị 5): từ vị trí 0 tới vị trí 2 cần 2 bước. Truy vấn đỉnh 2 và đỉnh 3: bị kẹt ở khe giữa 5 và 9, trả về −1.

Trả lời một truy vấn với bảng nâng nhị phân:

```mermaid
flowchart TD
    S["a = pos[u], b = pos[v], hoán đổi để a ≤ b"] --> Z{"a bằng b?"}
    Z -- "Có" --> R0(["0"])
    Z -- "Không" --> L["cur = a, steps = 0<br/>k từ cao xuống thấp"]
    L --> Q{"up[k][cur] nhỏ hơn b?"}
    Q -- "Có" --> J["cur = up[k][cur], steps += 2^k"]
    Q -- "Không" --> K["giữ nguyên"]
    J --> F{"reach[cur] lớn hơn hoặc bằng b?<br/>(sau khi xét hết k)"}
    K --> F
    F -- "Có" --> R1(["steps + 1"])
    F -- "Không" --> R2(["-1"])
```

### Các bước giải

1. Sắp xếp chỉ số theo giá trị; ghi `pos[i]` (vị trí sau sắp xếp) và mảng giá trị đã sắp.
2. Hai con trỏ: `reach[p]` = vị trí lớn nhất `q` với `vals[q] - vals[p] ≤ maxDiff`.
3. `up[0] = reach`, `up[k][p] = up[k-1][up[k-1][p]]` cho `k` tới khoảng `log2 n`.
4. Mỗi truy vấn: đổi sang `a ≤ b`; nếu bằng nhau trả 0. Ngược lại nhảy theo `k` giảm dần khi `up[k][cur] < b`, cộng `2^k`. Trả về `steps + 1` nếu `reach[cur] ≥ b`, ngược lại −1.

### Độ phức tạp

- **Thời gian:** O((n + q)·log n).
- **Bộ nhớ:** O(n·log n) cho bảng nhảy.

### Sau bài này bạn nên biết

- Đồ thị "giá trị gần nhau thì nối" trở thành bài trên **đường thẳng** sau khi sắp xếp; đường ngắn nhất là tham lam nhảy xa nhất.
- Bất cứ khi nào có một hàm bước cố định và cần "đi k bước" hay "đi tới khi vượt mốc" nhiều lần, hãy nghĩ tới **nâng nhị phân**.
- Mẫu đếm "nhảy khi còn dừng trước mốc, rồi cộng 1" tránh được lỗi lệch một ở bước cuối.
- Hai đỉnh khác nhau có cùng giá trị nằm kề nhau sau sắp xếp và cách nhau đúng 1 cạnh.

### Bài nâng cao gợi ý

- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483): nâng nhị phân cơ bản trên cây.
- [2836. Maximize Value of Function in a Ball Passing Game](10-quy-hoach-dong.md#p2836): nâng nhị phân trên hàm bước, kèm cộng dồn giá trị.
- [45. Jump Game II](11-tham-lam.md#p0045): tham lam nhảy xa nhất, lập luận tối ưu giống hệt.
- [3532. Path Existence Queries in a Graph I](#p3532): phiên bản chỉ hỏi liên thông.

### Bài liên quan (cùng tag)

- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Binary Search, Bit Manipulation, Dynamic Programming, Sorting, Two Pointers)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [1755. Closest Subsequence Sum](10-quy-hoach-dong.md#p1755) (Array, Bit Manipulation, Dynamic Programming, Sorting, Two Pointers)
- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Graph Theory, Sorting, Two Pointers)
- [2071. Maximum Number of Tasks You Can Assign](#p2071) (Array, Binary Search, Greedy, Sorting, Two Pointers)

---

## <a id="p3605"></a>3605. Minimum Stability Factor of Array

**Độ khó:** Khó · **Tag:** Array, Math, Binary Search, Greedy, Segment Tree, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-stability-factor-of-array/) · [Lời giải 4 ngôn ngữ](../../hard/3605-minimum-stability-factor-of-array/) · **[▶ Xem hoạt hình](../../hard/3605-minimum-stability-factor-of-array/animation.html)**

### Bài toán hỏi gì

Một đoạn con gọi là ổn định nếu ước chung lớn nhất (GCD) của nó ít nhất bằng 2; hệ số ổn định của mảng là độ dài đoạn con ổn định dài nhất. Được sửa tối đa `maxC` phần tử thành số tùy ý, hãy làm hệ số ổn định nhỏ nhất có thể và trả về giá trị đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minStable(nums: int[], maxC: int) → int`

```text
nums = [3, 5, 10], maxC = 1
→ 1

nums = [2, 6, 8], maxC = 2
→ 1

nums = [2, 4, 9, 6], maxC = 1
→ 2
```

### Giải thích ví dụ

Ban đầu đoạn `[5, 10]` có GCD bằng 5 nên ổn định và dài 2. Sửa `5` thành `1` thì mảng là `[3, 1, 10]`, không còn đoạn ổn định nào dài hơn một phần tử. Riêng `[3]` hay `[10]` vẫn ổn định nên hệ số là `1`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `0 ≤ maxC ≤ n`

### Cách nghĩ

- **"Tối thiểu hóa giá trị lớn nhất"** gợi ý tìm kiếm nhị phân trên đáp án. Nếu làm được hệ số `≤ L` thì cũng làm được `≤ L + 1`, nên câu hỏi có/không "đạt được `L` với tối đa `maxC` lần sửa không?" là đơn điệu.
- **Thu hẹp điều cần kiểm tra:** GCD của một đoạn con là bội của GCD đoạn lớn chứa nó. Nên mọi đoạn ổn định dài hơn `L` đều chứa một **cửa sổ ổn định độ dài đúng `L + 1`**. Chỉ cần phá hết các cửa sổ độ dài `L + 1`.
- **Sửa thành gì?** Sửa thành `1` là tốt nhất: mọi đoạn chứa số 1 đều có GCD bằng 1. Vậy mỗi lần sửa "đâm thủng" mọi cửa sổ chứa vị trí đó.
- Đến đây là bài **đâm thủng khoảng** kinh điển: mỗi cửa sổ ổn định là một khoảng cần ít nhất một điểm. Quét trái sang phải, gặp cửa sổ ổn định chưa bị đâm thì đâm vào **phần tử cuối** của nó, vì điểm đó phủ được nhiều cửa sổ phía sau nhất. Tham lam này cho số lần sửa nhỏ nhất.
- **GCD một cửa sổ trong O(1):** GCD có tính lũy đẳng (`gcd(x, x) = x`) nên bảng thưa (sparse table) trả lời bằng hai khối chồng nhau, như truy vấn min.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án: [410. Split Array Largest Sum](#p0410).
- Tham lam đâm thủng khoảng: [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452).
- Sparse table cho phép toán lũy đẳng (min, max, gcd).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 4, 9, 6]`, `maxC = 1`.

```mermaid
flowchart TD
    A["Thử L = 1: cửa sổ độ dài 2"] --> B["[2,4] gcd 2: sửa vị trí 1 thành 1"]
    B --> C["[4,9] chứa vị trí đã sửa: bỏ qua"]
    C --> D["[9,6] gcd 3: sửa vị trí 3"]
    D --> E["Cần 2 lần sửa > 1: L = 1 không đạt"]
    F["Thử L = 2: cửa sổ độ dài 3"] --> G["[2,4,9] gcd 1, [4,9,6] gcd 1"]
    G --> H["Cần 0 lần sửa: đạt"]
    E --> R(["Đáp án 2"])
    H --> R
```

Khung tìm kiếm nhị phân:

```mermaid
flowchart LR
    S["lo = 0, hi = n"] --> Q{"lo < hi?"}
    Q -- "Không" --> O(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi) / 2<br/>đếm số sửa cho cửa sổ mid + 1"]
    M --> C{"Số sửa ≤ maxC?"}
    C -- "Có" --> H["hi = mid"] --> Q
    C -- "Không" --> L["lo = mid + 1"] --> Q
```

### Các bước giải

1. Dựng bảng thưa GCD: `table[k][i] = gcd(nums[i .. i + 2^k − 1])`.
2. Hàm `need(len)`: `last = −1`; với mỗi cửa sổ `[l, r]` độ dài `len`, nếu `l > last` và GCD của nó ≥ 2 thì tăng đếm và đặt `last = r`.
3. Tìm kiếm nhị phân `L` nhỏ nhất trong `[0, n]` sao cho `need(L + 1) ≤ maxC` (`L = n` luôn đạt).

### Độ phức tạp

- **Thời gian:** O(n log n · log V): dựng bảng, cộng O(n) phép GCD cho mỗi bước tìm kiếm nhị phân.
- **Bộ nhớ:** O(n log n) cho bảng thưa.

### Sau bài này bạn nên biết

- Biến "đoạn dài nhất có tính chất P" thành "phá mọi cửa sổ độ dài cố định" khi P đóng với việc lấy đoạn con.
- Tham lam đâm thủng khoảng: luôn chọn điểm ở **đầu mút phải** của khoảng chưa bị phủ.
- Sparse table dùng được cho GCD vì GCD lũy đẳng; với phép tổng thì không.

### Bài nâng cao gợi ý

- [2447. Number of Subarrays With GCD Equal to K](05-toan-va-bit.md#p2447): làm quen với GCD của đoạn con.
- [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452): bài gốc của tham lam đâm thủng khoảng.
- [1011. Capacity To Ship Packages Within D Days](#p1011): thêm một ví dụ tìm kiếm nhị phân trên đáp án với hàm kiểm tra tham lam.

### Bài liên quan (cùng tag)

- [2601. Prime Subtraction Operation](#p2601) (Array, Binary Search, Greedy, Math, Number Theory)
- [1648. Sell Diminishing-Valued Colored Balls](#p1648) (Array, Binary Search, Greedy, Math)
- [2358. Maximum Number of Groups Entering a Competition](05-toan-va-bit.md#p2358) (Array, Binary Search, Greedy, Math)
- [2607. Make K-Subarray Sums Equal](11-tham-lam.md#p2607) (Array, Greedy, Math, Number Theory)
- [2659. Make Array Empty](18-mang-cong-don-va-cay-fenwick.md#p2659) (Array, Binary Search, Greedy, Segment Tree)
- [2790. Maximum Number of Groups With Increasing Length](#p2790) (Array, Binary Search, Greedy, Math)

---

## <a id="p3639"></a>3639. Minimum Time to Activate String

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-activate-string/) · [Lời giải 4 ngôn ngữ](../../medium/3639-minimum-time-to-activate-string/) · **[▶ Xem hoạt hình](../../medium/3639-minimum-time-to-activate-string/animation.html)**

### Bài toán hỏi gì

Mỗi giây, một vị trí của chuỗi (theo một thứ tự cho trước) bị thay bằng dấu `*`. Tìm giây sớm nhất mà số chuỗi con chứa ít nhất một dấu `*` đạt tối thiểu `k`; nếu không bao giờ đạt thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minTime(s: string, order: int[], k: int) → int`

```text
s = "abc", order = [1, 0, 2], k = 2
→ 0

s = "cat", order = [0, 2, 1], k = 6
→ 2

s = "xy", order = [0, 1], k = 4
→ -1
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `"cat"` có tổng cộng 6 chuỗi con nên `k = 6` đòi hỏi mọi chuỗi con đều chứa `*`. Sau giây 1, chuỗi là `"*a*"` và riêng chuỗi con `"a"` vẫn chưa có dấu `*`. Tới giây 2, chuỗi thành `"***"` nên đáp án là `2`.

### Giới hạn

- `1 ≤ n = s.length ≤ 10⁵`
- `order.length = n`
- `0 ≤ order[i] ≤ n - 1`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `order` là một hoán vị của các số nguyên từ 0 đến `n - 1`
- `1 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng giây và đếm lại mọi chuỗi con: O(n²) mỗi giây, O(n³) tổng cộng. Không khả thi.
- **Tính đơn điệu:** dấu `*` chỉ được thêm vào, không bao giờ mất. Vậy số chuỗi con "hợp lệ" **không giảm theo thời gian**. Câu hỏi "thời điểm sớm nhất đạt ngưỡng" trên một hàm đơn điệu chính là dấu hiệu của **tìm kiếm nhị phân trên đáp án**.
- **Đếm nhanh tại một thời điểm:** đếm phần bù dễ hơn. Chuỗi con **không** chứa `*` phải nằm trọn trong một khối liền các vị trí chưa bị thay. Một khối dài `L` có `L(L+1)/2` chuỗi con. Lấy tổng `n(n+1)/2` trừ đi là xong, O(n).
- **Trường hợp không bao giờ đạt:** ngay cả khi mọi vị trí là `*`, số chuỗi con cũng chỉ là `n(n+1)/2`. Nếu nhỏ hơn `k` thì trả `-1` ngay.
- Nội dung ký tự của chuỗi hoàn toàn không ảnh hưởng.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án với vị từ đơn điệu: [1482. Minimum Number of Days to Make m Bouquets](#p1482).
- Đếm chuỗi con trong một khối dài `L`: `L(L+1)/2`.

### Ý tưởng và sơ đồ

Ví dụ `s = "cat"`, `order = [0, 2, 1]`, `k = 6` (tổng số chuỗi con là 6):

```mermaid
flowchart LR
    T0["t = 0: '*at'<br/>khối trống dài 2: 3 chuỗi<br/>hợp lệ = 6 - 3 = 3"] --> T1["t = 1: '*a*'<br/>khối dài 1: 1 chuỗi<br/>hợp lệ = 5"]
    T1 --> T2["t = 2: '***'<br/>hợp lệ = 6 ≥ 6"]
    T2 --> R(["Đáp án 2"])
```

Khung tìm kiếm nhị phân:

```mermaid
flowchart TD
    A{"n(n+1)/2 < k?"} -- "Có" --> NO(["-1"])
    A -- "Không" --> B["lo = 0, hi = n - 1"]
    B --> C{"lo < hi?"}
    C -- "Có" --> M["mid = (lo + hi) / 2<br/>đếm hợp lệ tại mid"]
    M --> D{"đếm ≥ k?"}
    D -- "Có" --> H["hi = mid"] --> C
    D -- "Không" --> L["lo = mid + 1"] --> C
    C -- "Không" --> R(["Trả về lo"])
```

### Các bước giải

1. Nếu `n(n+1)/2 < k`, trả về `-1`.
2. Tìm nhị phân `t` trong `[0, n−1]`.
3. Với mỗi `t`: đánh dấu `order[0..t]`, cộng `L(L+1)/2` của các khối chưa đánh dấu (cộng dồn độ dài chạy), lấy tổng trừ đi.
4. Nếu kết quả ≥ `k` thì thu hẹp về nửa trái, ngược lại sang nửa phải.

### Độ phức tạp

- **Thời gian:** O(n log n): log n lần kiểm tra, mỗi lần O(n).
- **Bộ nhớ:** O(n) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- "Sớm nhất thỏa điều kiện" + "điều kiện đơn điệu theo thời gian" = tìm kiếm nhị phân trên thời gian.
- **Đếm phần bù** khi điều kiện "chứa ít nhất một" khó đếm trực tiếp.
- Cộng dồn `run` khi duyệt cho đúng `L(L+1)/2` mà không cần công thức riêng.
- Tổng số chuỗi con có thể vượt 32 bit (n = 10⁵ cho khoảng 5·10⁹), dùng số 64 bit.
- Cách khác: duyệt ngược thời gian, gỡ dần dấu `*` và gộp khối bằng danh sách liên kết hoặc DSU, đạt O(n).

### Bài nâng cao gợi ý

- [1482. Minimum Number of Days to Make m Bouquets](#p1482): tìm ngày sớm nhất bằng tìm kiếm nhị phân, đếm theo khối liên tiếp.
- [1513. Number of Substrings With Only 1s](05-toan-va-bit.md#p1513): luyện công thức `L(L+1)/2` cho các khối liên tiếp.
- [2262. Total Appeal of A String](10-quy-hoach-dong.md#p2262): đếm đóng góp của từng vị trí vào mọi chuỗi con.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p3661"></a>3661. Maximum Walls Destroyed by Robots

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-walls-destroyed-by-robots/) · [Lời giải 4 ngôn ngữ](../../hard/3661-maximum-walls-destroyed-by-robots/) · **[▶ Xem hoạt hình](../../hard/3661-maximum-walls-destroyed-by-robots/animation.html)**

### Bài toán hỏi gì

Các robot đứng ở những vị trí khác nhau trên một trục, mỗi robot có tầm bắn riêng. Mỗi robot bắn đúng một phát, sang trái hoặc sang phải; viên đạn phá mọi bức tường trong tầm nhưng dừng lại khi gặp robot kế bên. Hãy chọn hướng bắn để phá được nhiều bức tường khác nhau nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxWalls(robots: int[], distance: int[], walls: int[]) → int`

```text
robots = [4], distance = [3], walls = [1, 10]
→ 1

robots = [10, 2], distance = [5, 1], walls = [5, 2, 7]
→ 3

robots = [1, 2], distance = [100, 1], walls = [10]
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, robot ở `10` bắn sang trái với tầm 5, phá các tường ở `5` và `7`. Robot ở `2` bắn hướng nào cũng phá được tường ở đúng vị trí `2` của nó. Cả `3` bức tường đều bị phá.

### Giới hạn

- `1 ≤ robots.length = distance.length ≤ 10⁵`
- `1 ≤ walls.length ≤ 10⁵`
- `1 ≤ robots[i], walls[j] ≤ 10⁹`
- `1 ≤ distance[i] ≤ 10⁵`
- Các giá trị trong `robots` đôi một khác nhau
- Các giá trị trong `walls` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi tổ hợp hướng, 2ⁿ khả năng. Không khả thi.
- **Quan sát 1, tường trên robot:** bức tường nằm đúng vị trí một robot luôn bị phá (robot bắn từ chính chỗ đó), bất kể hướng. Đếm riêng chúng.
- **Quan sát 2, đạn không xuyên robot:** sau khi sắp xếp robot, mỗi bức tường còn lại nằm trong một **khe** giữa hai robot liền kề (hoặc ngoài hai đầu). Khe giữa robot `i−1` và `i` chỉ có thể bị phá bởi `i−1` bắn phải (phủ một **đoạn đầu** của khe) hoặc `i` bắn trái (phủ một **đoạn cuối** của khe).
- Vậy đóng góp của mỗi khe chỉ phụ thuộc hướng của **hai robot hai bên**. Đây là cấu trúc chuỗi, hợp với **quy hoạch động** có trạng thái là hướng của robot hiện tại, giống House Robber.
- Khi cả hai cùng bắn vào khe, hai đoạn có thể chồng nhau; đếm hợp bằng `|A| + |B| − |A ∩ B|`.
- Đếm số tường trong một đoạn bằng hai lần tìm kiếm nhị phân trên mảng tường đã sắp xếp.

### Kiến thức cần có trước

- Sắp xếp kèm chỉ số, tìm kiếm nhị phân `lower_bound`/`upper_bound`.
- Quy hoạch động trên chuỗi với trạng thái nhỏ: [198. House Robber](10-quy-hoach-dong.md#p0198).
- Nguyên lý bao hàm loại trừ cho hai tập.

### Ý tưởng và sơ đồ

Phạm vi bắn đã cắt theo robot kề bên (không tính vị trí robot):
- trái: `[max(p − d, p_trước + 1), p − 1]`
- phải: `[p + 1, min(p + d, p_sau − 1)]`

Chuyển trạng thái giữa robot `i−1` và `i` qua khe chung:

```mermaid
stateDiagram-v2
    direction LR
    L1: i-1 bắn trái
    R1: i-1 bắn phải
    L2: i bắn trái
    R2: i bắn phải
    L1 --> L2: cộng tường trong trái(i)
    R1 --> L2: cộng hợp phải(i-1) và trái(i)
    L1 --> R2: khe không bị bắn
    R1 --> R2: cộng tường trong phải(i-1)
```

Ví dụ robot ở 2 (tầm 1) và 10 (tầm 5), tường ở 2, 5, 7:

```mermaid
flowchart TD
    W["Tường 2 trùng robot: luôn bị phá, +1"] --> A["Robot 2: trái [1,1] có 0 tường<br/>phải [3,3] có 0 tường"]
    A --> B["Robot 10 bắn trái: [5,9] có 2 tường<br/>bắn phải: [11,15] có 0 tường"]
    B --> C["Tốt nhất: robot 10 bắn trái, +2"]
    C --> R(["Tổng 3"])
```

### Các bước giải

1. Sắp xếp robot theo vị trí (giữ tầm bắn tương ứng), sắp xếp tường.
2. Đếm tường trùng vị trí robot.
3. Tính đoạn bắn trái và phải đã cắt cho từng robot.
4. Khởi tạo `L = đếm(trái của robot 0)`, `R = 0`.
5. Với `i = 1..n−1`: `L' = max(L + đếm(trái_i), R + đếm(phải_{i−1} ∪ trái_i))`, `R' = max(L, R + đếm(phải_{i−1}))`.
6. Trả về `max(L, R + đếm(phải của robot cuối)) + số tường trùng robot`.

### Độ phức tạp

- **Thời gian:** O((n + w)·log(n + w)) cho sắp xếp và tìm kiếm nhị phân.
- **Bộ nhớ:** O(n + w).

### Sau bài này bạn nên biết

- Khi các lựa chọn chỉ tương tác qua **phần tử kề bên**, hãy sắp xếp rồi làm quy hoạch động với trạng thái là lựa chọn của phần tử cuối.
- Tách riêng các trường hợp "luôn xảy ra" (tường trùng robot) để quy hoạch động gọn hơn.
- Bẫy: đếm trùng khi hai phát bắn chồng nhau trong cùng một khe; dùng bao hàm loại trừ. Cũng cẩn thận biên khi robot ở rìa không có hàng xóm.

### Bài nâng cao gợi ý

- [198. House Robber](10-quy-hoach-dong.md#p0198): quy hoạch động chuỗi với lựa chọn phụ thuộc phần tử kề, nền tảng của bài này.
- [1235. Maximum Profit in Job Scheduling](10-quy-hoach-dong.md#p1235): sắp xếp, tìm kiếm nhị phân và quy hoạch động kết hợp.
- [2054. Two Best Non-Overlapping Events](17-sap-xep-heap-chia-de-tri.md#p2054): sắp xếp theo vị trí và tìm kiếm nhị phân để ghép lựa chọn.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Dynamic Programming, Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Sorting)
- [1187. Make Array Strictly Increasing](10-quy-hoach-dong.md#p1187) (Array, Binary Search, Dynamic Programming, Sorting)
- [1235. Maximum Profit in Job Scheduling](10-quy-hoach-dong.md#p1235) (Array, Binary Search, Dynamic Programming, Sorting)
- [1751. Maximum Number of Events That Can Be Attended II](10-quy-hoach-dong.md#p1751) (Array, Binary Search, Dynamic Programming, Sorting)
- [2008. Maximum Earnings From Taxi](10-quy-hoach-dong.md#p2008) (Array, Binary Search, Dynamic Programming, Sorting)

---

## <a id="p3710"></a>3710. Maximum Partition Factor

**Độ khó:** Khó · **Tag:** Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-partition-factor/) · [Lời giải 4 ngôn ngữ](../../hard/3710-maximum-partition-factor/) · **[▶ Xem hoạt hình](../../hard/3710-maximum-partition-factor/animation.html)**

### Bài toán hỏi gì

Chia một tập điểm trên mặt phẳng thành hai nhóm khác rỗng. Chất lượng của cách chia là khoảng cách Manhattan nhỏ nhất giữa hai điểm **cùng nhóm**. Tìm chất lượng lớn nhất có thể; riêng trường hợp chỉ có hai điểm (mỗi nhóm một điểm, không có cặp cùng nhóm) thì đáp án quy ước là `0`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxPartitionFactor(points: int[][]) → int`

```text
points = [[0, 0], [0, 2], [2, 0], [2, 2]]
→ 4

points = [[0, 0], [0, 1], [10, 0]]
→ 11

points = [[1, 1], [5, 5]]
→ 0
```

### Giải thích ví dụ

Bốn điểm là bốn đỉnh của hình vuông cạnh 2. Ghép các đỉnh đối diện: nhóm `(0,0)`, `(2,2)` và nhóm `(0,2)`, `(2,0)`, cả hai cặp đều cách nhau `2 + 2 = 4`. Mọi cách chia khác đều có hai đỉnh kề nhau chung nhóm, chỉ cách nhau 2, nên đáp án là `4`.

### Giới hạn

- `2 ≤ points.length ≤ 500`
- `points[i] = [x_i, y_i]`
- `-10⁸ ≤ x_i, y_i ≤ 10⁸`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia là 2^n, vô vọng với n tới 500.
- **"Tối đa hóa giá trị nhỏ nhất"** là tín hiệu của **tìm kiếm nhị phân trên đáp án**. Thay vì hỏi "tốt nhất là bao nhiêu", hỏi câu có/không: *có cách chia nào để mọi cặp cùng nhóm cách nhau ít nhất `d` không?*
- **Dịch câu hỏi sang đồ thị:** "mọi cặp cùng nhóm cách nhau ≥ d" nghĩa là **mọi cặp gần hơn `d` phải khác nhóm**. Nối cạnh giữa mọi cặp điểm có khoảng cách `< d`; câu hỏi trở thành *đồ thị này có tô được bằng hai màu sao cho hai đầu mỗi cạnh khác màu không*, tức **đồ thị hai phía** (bipartite). Kiểm tra bằng DFS/BFS tô màu trong O(n²).
- **Tính đơn điệu:** `d` nhỏ hơn thì ít cạnh hơn, đồ thị con của một đồ thị hai phía vẫn hai phía. Nên tập `d` khả thi là một đoạn đầu, tìm kiếm nhị phân được.
- **Ứng viên đáp án:** đáp án luôn là một khoảng cách giữa hai điểm, nên chỉ tìm trên danh sách các khoảng cách khác nhau đã sắp xếp. Ứng viên nhỏ nhất luôn khả thi (không có cạnh nào).
- **Hai nhóm khác rỗng:** với n ≥ 3, nếu cách tô dồn hết vào một màu, chuyển một điểm sang nhóm kia chỉ làm chất lượng tăng, nên kiểm tra hai phía là đủ.

### Kiến thức cần có trước

- Kiểm tra đồ thị hai phía bằng tô màu: [785. Is Graph Bipartite?](14-do-thi-bfs-dfs.md#p0785).
- Tìm kiếm nhị phân trên đáp án với hàm kiểm tra đơn điệu.
- Khoảng cách Manhattan `|x1 − x2| + |y1 − y2|`.

### Ý tưởng và sơ đồ

Ví dụ `[(0,0), (0,1), (10,0)]`. Các khoảng cách: `1` (A–B), `10` (A–C), `11` (B–C). Thử `d = 11`: cạnh là các cặp gần hơn 11, tức A–B và A–C.

```mermaid
flowchart LR
    A["A (0,0)<br/>màu 0"] -- "1 nhỏ hơn 11" --- B["B (0,1)<br/>màu 1"]
    A -- "10 nhỏ hơn 11" --- C["C (10,0)<br/>màu 1"]
    B -. "11: không phải cạnh" .- C
```

Tô được hai màu: nhóm `{A}` và `{B, C}`, chất lượng 11. Không còn ứng viên lớn hơn, nên đáp án là 11.

Vòng tìm kiếm nhị phân:

```mermaid
flowchart TD
    S["Sắp xếp các khoảng cách khác nhau: cands"] --> M["mid giữa lo và hi"]
    M --> G["Dựng đồ thị: cạnh nếu khoảng cách nhỏ hơn cands[mid]"]
    G --> Q{"Tô được hai màu ?"}
    Q -- "Có" --> L["lo = mid (thử lớn hơn)"]
    Q -- "Không" --> H["hi = mid - 1"]
    L --> C{"lo = hi ?"}
    H --> C
    C -- "Chưa" --> M
    C -- "Rồi" --> R(["Trả về cands[lo]"])
```

Không cần dựng danh sách kề: duyệt thẳng hàng `dist[u]` của ma trận khoảng cách và bỏ qua các ô `≥ d`.

### Các bước giải

1. Nếu chỉ có hai điểm, trả về 0.
2. Tính ma trận khoảng cách Manhattan, lấy các giá trị khác nhau và sắp xếp thành `cands`.
3. Tìm kiếm nhị phân chỉ số lớn nhất `lo` sao cho đồ thị "khoảng cách < cands[lo]" là hai phía (tô màu bằng DFS dùng ngăn xếp).
4. Trả về `cands[lo]`.

### Độ phức tạp

- **Thời gian:** O(n² log n): mỗi lần kiểm tra O(n²), khoảng log(n²) lần, cộng chi phí sắp xếp O(n²) khoảng cách.
- **Bộ nhớ:** O(n²) cho ma trận khoảng cách.

### Sau bài này bạn nên biết

- "Max của min" về khoảng cách giữa các phần tử cùng nhóm: tìm kiếm nhị phân + điều kiện "các cặp gần phải tách nhóm".
- "Chia thành hai nhóm sao cho một số cặp phải khác nhóm" chính là bài đồ thị hai phía.
- Khi đáp án chắc chắn nằm trong một tập giá trị hữu hạn, tìm kiếm nhị phân trên tập đó thay vì trên khoảng số nguyên.

### Bài nâng cao gợi ý

- [886. Possible Bipartition](14-do-thi-bfs-dfs.md#p0886): chia hai nhóm với danh sách cặp "không ưa nhau", kiểm tra hai phía trực tiếp.
- [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631): tìm kiếm nhị phân trên đáp án kết hợp kiểm tra trên đồ thị.
- [1584. Min Cost to Connect All Points](14-do-thi-bfs-dfs.md#p1584): đồ thị đầy đủ theo khoảng cách Manhattan giữa các điểm.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](14-do-thi-bfs-dfs.md#p0399) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [778. Swim in Rising Water](14-do-thi-bfs-dfs.md#p0778) (Array, Binary Search, Breadth-First Search, Depth-First Search, Union-Find)
- [924. Minimize Malware Spread](14-do-thi-bfs-dfs.md#p0924) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [928. Minimize Malware Spread II](14-do-thi-bfs-dfs.md#p0928) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631) (Array, Binary Search, Breadth-First Search, Depth-First Search, Union-Find)
- [1970. Last Day Where You Can Still Cross](14-do-thi-bfs-dfs.md#p1970) (Array, Binary Search, Breadth-First Search, Depth-First Search, Union-Find)

---

## <a id="p3748"></a>3748. Count Stable Subarrays

**Độ khó:** Khó · **Tag:** Array, Binary Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-stable-subarrays/) · [Lời giải 4 ngôn ngữ](../../hard/3748-count-stable-subarrays/) · **[▶ Xem hoạt hình](../../hard/3748-count-stable-subarrays/animation.html)**

### Bài toán hỏi gì

Một mảng con gọi là "ổn định" nếu nó không chứa nghịch thế, tức là không giảm. Với mỗi truy vấn `[l, r]`, đếm số mảng con ổn định nằm trọn trong đoạn `nums[l..r]`. Có tới 10^5 phần tử và 10^5 truy vấn, đáp án có thể vượt 32 bit.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countStableSubarrays(nums: int[], queries: int[][]) → int[]`

```text
nums = [3, 1, 2], queries = [[0, 1], [1, 2], [0, 2]]
→ [2, 3, 4]

nums = [2, 2], queries = [[0, 1], [0, 0]]
→ [3, 1]

nums = [5], queries = [[0, 0]]
→ [1]
```

### Giải thích ví dụ

Truy vấn `[0, 1]` chỉ có `[3]` và `[1]` ổn định vì `[3, 1]` giảm, được 2. Truy vấn `[1, 2]` có `[1]`, `[2]`, `[1, 2]`, được 3. Truy vấn `[0, 2]` có ba đoạn một phần tử và thêm `[1, 2]`, được 4.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i] = [l_i, r_i]`
- `0 ≤ l_i ≤ r_i ≤ nums.length - 1`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn duyệt đoạn và đếm theo các khúc không giảm, O(n) mỗi truy vấn, tổng O(n·q) = 10^10. Quá chậm, cần trả lời mỗi truy vấn trong O(1) hoặc O(log n).
- **Cấu trúc của mảng con ổn định:** một mảng con không giảm khi và chỉ khi nó nằm gọn trong **một khúc không giảm tối đại** (run). Cắt mảng thành các run một lần là xong phần cấu trúc.
- **Đếm theo đầu phải:** số mảng con ổn định kết thúc tại `j` (trong cả mảng) là `j − start[j] + 1`, với `start[j]` là đầu run chứa `j`. Cộng dồn thành mảng tiền tố `pre`.
- **Biên của truy vấn ảnh hưởng gì?** Đầu phải `r` không gây sai, vì ta đếm theo đầu phải. Đầu trái `l` chỉ "cắt cụt" **đúng một run**: run chứa `l`. Mọi run sau nó bắt đầu sau `l` nên được tính nguyên vẹn.
- Vậy: run chứa `l` bị cắt còn khúc `l..m` với `m = min(r, end[l])`, đóng góp `len·(len+1)/2`; phần còn lại `m+1..r` lấy từ tổng tiền tố. Mỗi truy vấn O(1). (Có thể tìm `m` bằng tìm kiếm nhị phân trên danh sách run, nhưng mảng `end` cho thẳng O(1).)

### Kiến thức cần có trước

- Đếm mảng con theo đầu phải: một khúc độ dài `L` có `L·(L+1)/2` mảng con ([413. Arithmetic Slices](10-quy-hoach-dong.md#p0413), [2110. Number of Smooth Descent Periods of a Stock](01-mang-va-bang-bam.md#p2110)).
- Tổng tiền tố cho truy vấn đoạn: [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 2, 3, 1, 4, 5, 0]`: các run là `[1,2,2,3]`, `[1,4,5]`, `[0]`.

```mermaid
flowchart LR
    R1["Run 1: chỉ số 0..3<br/>đóng góp 1,2,3,4"] --> R2["Run 2: chỉ số 4..6<br/>đóng góp 1,2,3"]
    R2 --> R3["Run 3: chỉ số 7<br/>đóng góp 1"]
```

Truy vấn `[2, 5]`:

```mermaid
flowchart TD
    Q["Truy vấn l = 2, r = 5"] --> M["Run chứa l kết thúc tại 3<br/>m = min(5, 3) = 3"]
    M --> A["Khúc bị cắt 2..3: len = 2<br/>2·3/2 = 3"]
    M --> B["Phần sau 4..5 từ tiền tố:<br/>1 + 2 = 3"]
    A --> R(["Đáp án 3 + 3 = 6"])
    B --> R
```

### Các bước giải

1. Tính `start[j]` từ trái sang (`start[j] = start[j−1]` nếu `nums[j−1] ≤ nums[j]`, ngược lại `j`) và `end[j]` từ phải sang.
2. `pre[j+1] = pre[j] + (j − start[j] + 1)`.
3. Với mỗi truy vấn: `m = min(r, end[l])`, `len = m − l + 1`, đáp án `len·(len+1)/2 + pre[r+1] − pre[m+1]`.

### Độ phức tạp

- **Thời gian:** O(n + q).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Đếm mảng con thỏa tính chất "di truyền" (đoạn con của đoạn tốt cũng tốt) thường quy về các khúc tối đại.
- Đếm theo đầu phải giúp chỉ một phía biên truy vấn cần sửa.
- Truy vấn đoạn trên đại lượng cộng được: tiền tố + xử lý riêng phần biên.
- Dùng 64 bit cho tổng và cho `len·(len+1)/2`.

### Bài nâng cao gợi ý

- [2110. Number of Smooth Descent Periods of a Stock](01-mang-va-bang-bam.md#p2110): đếm mảng con theo khúc, không có truy vấn.
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413): cùng mẫu đếm theo khúc với điều kiện cấp số cộng.
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303): nền tảng tổng tiền tố cho truy vấn đoạn.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Prefix Sum)
- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Binary Search, Prefix Sum)
- [713. Subarray Product Less Than K](03-cua-so-truot.md#p0713) (Array, Binary Search, Prefix Sum)

---

## <a id="p3759"></a>3759. Count Elements With at Least K Greater Values

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Divide and Conquer, Sorting, Quickselect · [Đề bài trên LeetCode](https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/) · [Lời giải 4 ngôn ngữ](../../medium/3759-count-elements-with-at-least-k-greater-values/) · **[▶ Xem hoạt hình](../../medium/3759-count-elements-with-at-least-k-greater-values/animation.html)**

### Bài toán hỏi gì

Đếm số phần tử của mảng mà có ít nhất `k` phần tử khác **lớn hơn hẳn** nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countElements(nums: int[], k: int) → int`

```text
nums = [3, 1, 2], k = 1
→ 2

nums = [5, 5, 5], k = 2
→ 0

nums = [1], k = 0
→ 1
```

### Giải thích ví dụ

Số 1 có 2 và 3 lớn hơn nó, số 2 có 3 lớn hơn nó, đều đủ ít nhất 1 phần tử. Số 3 là lớn nhất nên không có phần tử nào lớn hơn. Đáp án là 2.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `0 ≤ k < n`

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, đếm số phần tử lớn hơn: O(n²).
- **Sắp xếp giúp gì:** sau khi sắp tăng, "số phần tử lớn hơn `x`" chỉ phụ thuộc vào vị trí của `x`, nên có thể đếm bằng tìm kiếm nhị phân. Nhưng còn có cách nhìn gọn hơn.
- **Câu hỏi then chốt:** ranh giới giữa "đủ điều kiện" và "không đủ" nằm ở đâu? Gọi `p` là **giá trị lớn thứ k**.
  - Nếu `x < p`: cả `k` phần tử lớn nhất đều `≥ p > x`, nên `x` đủ điều kiện.
  - Nếu `x ≥ p`: mọi giá trị lớn hơn hẳn `x` cũng lớn hơn hẳn `p`, mà chỉ có tối đa `k − 1` giá trị như vậy (vì `p` đứng thứ `k` từ trên xuống). Nên `x` không đủ điều kiện.
- Vậy đáp án = **số phần tử nhỏ hơn hẳn giá trị lớn thứ k**. Cách này tự xử lý các giá trị trùng nhau.
- Trường hợp `k = 0`: mọi phần tử đều thỏa.

### Kiến thức cần có trước

- Sắp xếp và chỉ số của phần tử lớn thứ k: [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215).
- Xử lý giá trị trùng: phân biệt "lớn hơn hẳn" với "lớn hơn hoặc bằng".

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A{"k = 0?"} -- "Có" --> N(["Trả về n"])
    A -- "Không" --> S["Sắp tăng a<br/>p = a[n - k]"]
    S --> C["Đếm x < p"]
    C --> R(["Đáp án"])
```

Ví dụ `nums = [4, 4, 1, 1, 2]`, `k = 2`: sắp xếp được `[1, 1, 2, 4, 4]`, giá trị lớn thứ 2 là `4`.

```mermaid
flowchart LR
    A["1, 1, 2<br/>đều < 4: đủ điều kiện"] --> R(["Đáp án 3"])
    B["4, 4<br/>không < 4: loại<br/>(chỉ có 0 số lớn hơn)"] --> R
```

Nếu `k = 3` thì `p = 2`, chỉ hai số `1` đủ điều kiện: mỗi số có ba số `2, 4, 4` lớn hơn.

### Các bước giải

1. Nếu `k = 0`, trả về `n`.
2. Sắp xếp bản sao của mảng, lấy `p = a[n − k]`.
3. Đếm số phần tử nhỏ hơn hẳn `p`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp; dùng quickselect để tìm `p` thì trung bình O(n).
- **Bộ nhớ:** O(n) cho bản sao (hoặc O(1) nếu được sắp trực tiếp).

### Sau bài này bạn nên biết

- Nhiều câu hỏi "có ít nhất k phần tử lớn hơn" quy về một **ngưỡng** duy nhất: giá trị lớn thứ k.
- Phân biệt "lớn hơn hẳn" với "lớn hơn hoặc bằng" để không sai khi có giá trị trùng.
- Thẻ "Quickselect" gợi ý rằng không cần sắp xếp toàn bộ, chỉ cần phần tử thứ k.

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): tìm phần tử lớn thứ k bằng quickselect hoặc heap.
- [1985. Find the Kth Largest Integer in the Array](04-xu-ly-chuoi.md#p1985): cùng ý tưởng nhưng so sánh số dạng chuỗi.
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): chọn k phần tử đứng đầu theo tần suất.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Divide and Conquer, Quickselect, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Divide and Conquer, Quickselect, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Divide and Conquer, Quickselect, Sorting)
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Divide and Conquer, Quickselect, Sorting)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Divide and Conquer, Quickselect, Sorting)
- [1985. Find the Kth Largest Integer in the Array](04-xu-ly-chuoi.md#p1985) (Array, Divide and Conquer, Quickselect, Sorting)

---

## <a id="p3766"></a>3766. Minimum Operations to Make Binary Palindrome

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/) · [Lời giải 4 ngôn ngữ](../../medium/3766-minimum-operations-to-make-binary-palindrome/) · **[▶ Xem hoạt hình](../../medium/3766-minimum-operations-to-make-binary-palindrome/animation.html)**

### Bài toán hỏi gì

Với mỗi số trong mảng, tìm số bước tăng hoặc giảm 1 ít nhất để biến nó thành một số có biểu diễn nhị phân (không có số 0 đứng đầu) đọc xuôi ngược như nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[]) → int[]`

```text
nums = [1, 2, 4]
→ [0, 1, 1]

nums = [6, 7, 12]
→ [1, 0, 3]

nums = [3, 5, 9, 15, 17]
→ [0, 0, 0, 0, 0]
```

### Giải thích ví dụ

Số 1 viết nhị phân là `1`, đã đối xứng. Số 2 là `10`, giảm 1 thành `1` hoặc tăng 1 thành `11` đều được, tốn 1 bước. Số 4 là `100`, giảm 1 thành `11` hoặc tăng 1 thành `101`, cũng tốn 1 bước.

### Giới hạn

- `1 ≤ nums.length ≤ 5000`
- `1 ≤ nums[i] ≤ 5000`

### Cách nghĩ

- **Ngây thơ:** từ `x` đi ra hai phía, thử `x, x±1, x±2, ...` cho đến khi gặp số đối xứng nhị phân. Khoảng cách tới số đối xứng gần nhất có thể khá lớn (với số `L` bit, các số đối xứng cách nhau cỡ `2^(L/2)`), nên mỗi truy vấn có thể tốn nhiều bước.
- **Quan sát then chốt:** số đối xứng nhị phân rất **hiếm**. Một số đối xứng `L` bit được xác định hoàn toàn bởi nửa đầu của nó, nên chỉ có khoảng `2^(L/2)` số như vậy. Dưới 2^32 chỉ có khoảng 1,3·10^5 số.
- Vậy **sinh trước** toàn bộ, theo thứ tự tăng dần (theo độ dài, rồi theo nửa đầu). Với mỗi `x`, đáp án là khoảng cách tới số đối xứng gần nhất bên trên hoặc bên dưới, tìm bằng **tìm kiếm nhị phân**.
- **Cách sinh:** với độ dài `L`, nửa đầu `h` có `⌈L/2⌉` bit và bắt đầu bằng 1; ghép `h` với phần đảo của nó (bỏ bit cuối của `h` khi `L` lẻ).

### Kiến thức cần có trước

- Biểu diễn nhị phân và phép dịch bit: [190. Reverse Bits](05-toan-va-bit.md#p0190).
- Sinh số đối xứng từ nửa đầu: [2217. Find Palindrome With Fixed Length](05-toan-va-bit.md#p2217).
- Tìm kiếm nhị phân "phần tử đầu tiên ≥ x".

### Ý tưởng và sơ đồ

Sinh số đối xứng độ dài 4 và 5 từ nửa đầu:

```mermaid
flowchart LR
    H1["L = 4, h = 10"] --> P1["10 + 01 = 1001 (9)"]
    H2["L = 4, h = 11"] --> P2["11 + 11 = 1111 (15)"]
    H3["L = 5, h = 100"] --> P3["100 + 01 = 10001 (17)"]
    H4["L = 5, h = 101"] --> P4["101 + 01 = 10101 (21)"]
```

Trả lời một truy vấn, ví dụ `x = 12` (nhị phân `1100`):

```mermaid
flowchart TD
    X["x = 12"] --> B["Tìm kiếm nhị phân:<br/>số đối xứng đầu tiên ≥ 12 là 15"]
    B --> U["Trên: 15 - 12 = 3"]
    B --> D["Dưới: số liền trước là 9<br/>12 - 9 = 3"]
    U --> R(["min = 3"])
    D --> R
```

### Các bước giải

1. Sinh mọi số đối xứng nhị phân dưới 2^32 (kèm 0) bằng cách phản chiếu nửa đầu, theo thứ tự tăng.
2. Với mỗi `x`, tìm kiếm nhị phân vị trí số đối xứng đầu tiên `≥ x`.
3. Đáp án là min của khoảng cách tới số đó và tới số ngay trước nó.

### Độ phức tạp

- **Thời gian:** O(P + q·log P), với P ≈ 1,3·10^5 số đối xứng và q truy vấn.
- **Bộ nhớ:** O(P) cho danh sách.

### Sau bài này bạn nên biết

- Khi các đối tượng "đẹp" (đối xứng, lũy thừa...) thưa thớt, hãy **liệt kê hết** rồi tìm kiếm thay vì dò từng giá trị.
- Số đối xứng sinh từ nửa đầu: thứ tự tăng của nửa đầu cho thứ tự tăng của số đối xứng cùng độ dài.
- Kiểm tra cả hai phía (trên và dưới) khi tìm giá trị gần nhất.

### Bài nâng cao gợi ý

- [2217. Find Palindrome With Fixed Length](05-toan-va-bit.md#p2217): sinh số đối xứng thập phân thứ k từ nửa đầu.
- [564. Find the Closest Palindrome](05-toan-va-bit.md#p0564): tìm số đối xứng thập phân gần nhất, cần xét các ứng viên quanh nửa đầu.
- [866. Prime Palindrome](05-toan-va-bit.md#p0866): duyệt số đối xứng theo thứ tự thay vì duyệt mọi số.

### Bài liên quan (cùng tag)

- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Binary Search, Bit Manipulation, Two Pointers)
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Binary Search, Bit Manipulation, Two Pointers)
- [3534. Path Existence Queries in a Graph II](#p3534) (Array, Binary Search, Bit Manipulation, Two Pointers)
- [3801. Minimum Cost to Merge Sorted Lists](10-quy-hoach-dong.md#p3801) (Array, Binary Search, Bit Manipulation, Two Pointers)
- [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167) (Array, Binary Search, Two Pointers)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Bit Manipulation)

---

## <a id="p3771"></a>3771. Total Score of Dungeon Runs

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/total-score-of-dungeon-runs/) · [Lời giải 4 ngôn ngữ](../../medium/3771-total-score-of-dungeon-runs/) · **[▶ Xem hoạt hình](../../medium/3771-total-score-of-dungeon-runs/animation.html)**

### Bài toán hỏi gì

Một người chơi có `hp` máu, có thể bắt đầu ở bất kỳ phòng `i` nào rồi đi lần lượt qua các phòng `i..n-1`. Vào phòng `j` bị trừ `damage[j]` máu; nếu máu còn lại ít nhất `requirement[j]` thì phòng đó cho 1 điểm. Tính tổng điểm của mọi điểm xuất phát.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `totalScore(hp: int, damage: int[], requirement: int[]) → int`

```text
hp = 11, damage = [3, 6, 7], requirement = [4, 2, 5]
→ 3

hp = 2, damage = [10000, 1], requirement = [1, 1]
→ 1

hp = 1, damage = [1], requirement = [1]
→ 0
```

### Giải thích ví dụ

Bắt đầu ở phòng 0, máu lần lượt là 8, 2, -5, so với yêu cầu 4, 2, 5 thì được 2 điểm. Bắt đầu ở phòng 1, máu là 5 rồi -2, được 1 điểm. Bắt đầu ở phòng 2, máu là 4, thấp hơn 5, được 0 điểm. Tổng là 3.

### Giới hạn

- `1 ≤ hp ≤ 10⁹`
- `1 ≤ n = damage.length = requirement.length ≤ 10⁵`
- `1 ≤ damage[i], requirement[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng điểm xuất phát, mỗi lần đi tới cuối: O(n²), quá chậm với `n` cỡ 10^5.
- **Đổi góc nhìn:** thay vì hỏi "xuất phát ở `i` được bao nhiêu điểm", hãy hỏi "**phòng `j` được tính điểm bởi bao nhiêu điểm xuất phát**". Tổng hai cách đếm là như nhau (đếm cặp `(i, j)` theo cột thay vì theo hàng).
- Với tổng tiền tố `pre`, máu sau phòng `j` khi xuất phát ở `i` là `hp - (pre[j+1] - pre[i])`. Điều kiện ghi điểm biến đổi thành:
  `pre[i] ≥ pre[j+1] + requirement[j] - hp`.
  Vế phải chỉ phụ thuộc `j`: một **ngưỡng** cố định.
- Sát thương luôn dương nên `pre` **tăng dần**. Các `i ≤ j` thỏa ngưỡng vì thế là một **đoạn cuối** của `0..j`, tìm điểm bắt đầu bằng **tìm kiếm nhị phân**.

### Kiến thức cần có trước

- Tổng tiền tố: tổng một đoạn là hiệu hai giá trị tiền tố.
- Tìm kiếm nhị phân "vị trí đầu tiên ≥ ngưỡng" (lower bound).
- Kỹ thuật đổi thứ tự tổng: đếm theo phần tử bị đóng góp thay vì theo phần tử đóng góp.

### Ý tưởng và sơ đồ

Ví dụ `hp = 11`, `damage = [3, 6, 7]`, `requirement = [4, 2, 5]`, `pre = [0, 3, 9, 16]`:

```mermaid
flowchart TD
    J0["Phòng 0: ngưỡng = 3 + 4 - 11 = -4<br/>pre[0] = 0 ≥ -4: 1 điểm xuất phát"]
    J1["Phòng 1: ngưỡng = 9 + 2 - 11 = 0<br/>pre[0..1] = 0, 3 đều ≥ 0: 2"]
    J2["Phòng 2: ngưỡng = 16 + 5 - 11 = 10<br/>pre[0..2] = 0, 3, 9 đều < 10: 0"]
    J0 --> J1 --> J2 --> R(["Tổng = 1 + 2 + 0 = 3"])
```

Vì `pre` tăng, các điểm xuất phát hợp lệ cho phòng `j` luôn nằm dồn về phía phải:

```mermaid
flowchart LR
    A["pre[0] ... pre[p-1]<br/>nhỏ hơn ngưỡng"] -- "tìm nhị phân p" --> B["pre[p] ... pre[j]<br/>≥ ngưỡng: j + 1 - p điểm"]
```

### Các bước giải

1. Dựng `pre` với `pre[0] = 0`, `pre[i+1] = pre[i] + damage[i]`.
2. Với mỗi phòng `j`, tính ngưỡng `pre[j+1] + requirement[j] - hp`.
3. Tìm nhị phân chỉ số đầu tiên `p` trong `0..j` có `pre[p] ≥` ngưỡng; cộng `j + 1 - p`.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n): một lần tìm nhị phân cho mỗi phòng.
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- **Đếm theo chiều ngược lại** thường biến O(n²) thành bài toán "với mỗi `j`, có bao nhiêu `i` thỏa", rất hợp với tiền tố và tìm nhị phân.
- Tách điều kiện thành "phần chỉ theo `i`" và "phần chỉ theo `j`" là bước then chốt.
- Đáp án có thể tới khoảng n²/2 ≈ 5·10^9: dùng `long` trong C#.
- Tính đơn điệu của `pre` dựa trên sát thương dương; nếu sát thương có thể âm thì cần cấu trúc khác (ví dụ BIT trên giá trị).

### Bài nâng cao gợi ý

- [2602. Minimum Operations to Make All Array Elements Equal](#p2602): tiền tố kết hợp tìm nhị phân để trả lời nhiều truy vấn.
- [2563. Count the Number of Fair Pairs](#p2563): đếm cặp thỏa ngưỡng bằng sắp xếp và tìm nhị phân.
- [174. Dungeon Game](10-quy-hoach-dong.md#p0174): cũng là bài "đi qua hầm ngục với máu", nhưng giải bằng quy hoạch động ngược.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Prefix Sum)
- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Binary Search, Prefix Sum)
- [713. Subarray Product Less Than K](03-cua-so-truot.md#p0713) (Array, Binary Search, Prefix Sum)

---

## <a id="p3824"></a>3824. Minimum K to Reduce Array Within Limit

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/) · [Lời giải 4 ngôn ngữ](../../medium/3824-minimum-k-to-reduce-array-within-limit/) · **[▶ Xem hoạt hình](../../medium/3824-minimum-k-to-reduce-array-within-limit/animation.html)**

### Bài toán hỏi gì

Với bước trừ `k`, đưa một số dương `x` về không dương cần `ceil(x / k)` lần trừ. Tìm `k` nhỏ nhất sao cho tổng số lần trừ trên cả mảng không vượt quá `k²`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumK(nums: int[]) → int`

```text
nums = [3, 7, 5]
→ 3

nums = [1]
→ 1

nums = [100000]
→ 47
```

### Giải thích ví dụ

Với `k = 3`, các số 3, 7, 5 cần lần lượt 1, 3, 2 lần trừ, tổng 6, không vượt `3² = 9`. Với `k = 2` cần `2 + 4 + 3 = 9` lần, vượt `2² = 4`; với `k = 1` cần 15 lần, vượt 1. Vậy nhỏ nhất là 3.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử `k = 1, 2, 3, ...`, mỗi lần tính tổng `ceil(x / k)` mất O(n). Đáp án có thể vài trăm (hoặc lớn hơn), nên O(n·đáp án) tạm được, nhưng có cách chắc chắn hơn.
- **Câu hỏi mở khóa:** điều kiện thay đổi thế nào khi `k` tăng? Gọi `ops(k) = Σ ceil(x / k)`.
  - `ops(k)` **không tăng** khi `k` tăng (bước lớn hơn thì cần ít lần hơn).
  - `k²` **tăng**.
  - Vậy `ops(k) ≤ k²` sai với `k` nhỏ và một khi đã đúng thì đúng mãi. Đây là hình dạng "F F F T T T" của **tìm kiếm nhị phân trên đáp án**.
- **Cận trên:** với `k = 10^5 ≥ max(nums)`, mỗi phần tử cần đúng 1 lần, `ops = n ≤ 10^5 ≤ k²`. Vậy đáp án nằm trong `[1, 10^5]`.
- Mỗi lần kiểm tra là một lượt O(n), tổng O(n log 10^5).

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên miền đáp án với vị từ đơn điệu: [875. Koko Eating Bananas](#p0875).
- Chia lấy trần với số nguyên: `ceil(x / k) = (x + k - 1) / k`.
- Tràn số: `ops(1)` có thể tới 10^10, cần 64-bit.

### Ý tưởng và sơ đồ

Hai đường cong cắt nhau: `ops(k)` đi xuống, `k²` đi lên. Ví dụ `nums = [3, 7, 5]`:

```mermaid
flowchart LR
    K1["k = 1<br/>ops = 15 > 1<br/>sai"] --> K2["k = 2<br/>ops = 2 + 4 + 3 = 9 > 4<br/>sai"]
    K2 --> K3["k = 3<br/>ops = 1 + 3 + 2 = 6 ≤ 9<br/>đúng"]
    K3 --> K4["k = 4<br/>ops = 5 ≤ 16<br/>đúng"]
    K3 --> R(["Đáp án: 3"])
```

Khung tìm kiếm nhị phân:

```mermaid
flowchart TD
    S["lo = 1, hi = 100000"] --> Q{"lo < hi?"}
    Q -- "Không" --> R(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi) / 2<br/>tính ops(mid)"]
    M --> C{"ops(mid) ≤ mid²?"}
    C -- "Đúng" --> H["hi = mid"] --> Q
    C -- "Sai" --> L["lo = mid + 1"] --> Q
```

### Các bước giải

1. Viết `ok(k)`: cộng `(x + k - 1) / k` cho mọi `x`, so với `k·k` (dùng 64-bit).
2. `lo = 1`, `hi = 100000`.
3. Lặp: `mid = (lo + hi) / 2`; nếu `ok(mid)` thì `hi = mid`, ngược lại `lo = mid + 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log M) với M = 10^5.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đề hỏi "giá trị nhỏ nhất sao cho điều kiện đúng", hãy kiểm tra điều kiện có **đơn điệu** theo giá trị đó không. Nếu có, tìm kiếm nhị phân trên đáp án.
- Điều kiện gồm hai vế thay đổi ngược chiều (một vế giảm, một vế tăng) vẫn đơn điệu.
- Luôn chứng minh một cận trên an toàn trước khi tìm kiếm.
- Viết `lo + (hi - lo) / 2` để tránh tràn ở các ngôn ngữ số nguyên cố định.

### Bài nâng cao gợi ý

- [875. Koko Eating Bananas](#p0875): gần như cùng hàm `Σ ceil(x / k)` với ngưỡng cố định.
- [1283. Find the Smallest Divisor Given a Threshold](#p1283): tìm số chia nhỏ nhất để tổng các thương làm tròn lên không vượt ngưỡng.
- [1011. Capacity To Ship Packages Within D Days](#p1011): tìm kiếm nhị phân trên đáp án với hàm kiểm tra tham lam.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p3825"></a>3825. Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Bit Manipulation, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/) · [Lời giải 4 ngôn ngữ](../../medium/3825-longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/) · **[▶ Xem hoạt hình](../../medium/3825-longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/animation.html)**

### Bài toán hỏi gì

Tìm độ dài lớn nhất của một dãy con tăng ngặt sao cho phép AND bit của mọi phần tử trong dãy khác 0. Nếu không chọn được phần tử nào (mảng toàn số 0), trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSubsequence(nums: int[]) → int`

```text
nums = [5, 4, 7]
→ 2

nums = [2, 3, 6]
→ 3

nums = [0, 1]
→ 1
```

### Giải thích ví dụ

Dãy con `[5, 7]` tăng ngặt và `5 AND 7 = 5`, khác 0, nên đạt độ dài 2. Không thể lấy cả ba số vì 5 đứng trước 4, không tăng.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** DP dãy con tăng O(n²) kèm theo giá trị AND hiện tại làm trạng thái. Trạng thái AND có thể rất nhiều, và n = 10^5 thì O(n²) đã quá chậm.
- **Câu hỏi mở khóa:** khi nào AND của một tập số khác 0? Khi và chỉ khi có **ít nhất một bit được bật ở mọi số** trong tập.
- Điều kiện "tồn tại một bit chung" gợi ý **liệt kê bit**: chỉ có 30 bit (giá trị < 2^30). Với mỗi bit `b`, giữ lại các phần tử có bit `b`; mọi dãy con tăng của dãy đã lọc đều tự động có AND khác 0 (bit `b` vẫn còn).
- Ngược lại, dãy tối ưu có một bit chung nào đó, nên nó xuất hiện trong dãy lọc theo bit đó. Vậy đáp án = **max theo b của LIS của dãy lọc theo b**.
- Mỗi LIS giải bằng mảng `tails` + tìm kiếm nhị phân trong O(m log m).

### Kiến thức cần có trước

- Dãy con tăng dài nhất bằng "patience sorting": [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300).
- Tính chất bit của phép AND.
- Phân biệt tăng ngặt (dùng lower bound) và không giảm (dùng upper bound).

### Ý tưởng và sơ đồ

Phân rã bài toán theo bit:

```mermaid
flowchart TD
    A["nums"] --> B0["Lọc bit 0"] --> L0["LIS₀"]
    A --> B1["Lọc bit 1"] --> L1["LIS₁"]
    A --> BD["..."] --> LD["..."]
    A --> B29["Lọc bit 29"] --> L29["LIS₂₉"]
    L0 --> M(["Đáp án = max"])
    L1 --> M
    LD --> M
    L29 --> M
```

Ví dụ `nums = [2, 3, 6]` (nhị phân 010, 011, 110):

```mermaid
flowchart LR
    B0["bit 0: [3]<br/>LIS = 1"] --> R(["max = 3"])
    B1["bit 1: [2, 3, 6]<br/>LIS = 3"] --> R
    B2["bit 2: [6]<br/>LIS = 1"] --> R
```

Cập nhật `tails` cho dãy tăng ngặt: phần tử `x` thay vào vị trí đầu tiên có `tails[i] ≥ x`; nếu không có thì nối vào cuối. Độ dài `tails` là LIS.

### Các bước giải

1. `best = 0`.
2. Với mỗi bit `b` từ 0 tới 29:
   1. `tails` rỗng.
   2. Với mỗi `x` có bit `b`: tìm `i` = vị trí đầu tiên có `tails[i] ≥ x`, đặt `tails[i] = x` (hoặc nối thêm).
   3. `best = max(best, len(tails))`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(30 · n log n).
- **Bộ nhớ:** O(n) cho `tails`.

### Sau bài này bạn nên biết

- "AND khác 0" ⇔ "có một bit chung". Điều kiện tồn tại trên một miền nhỏ (30 bit) → **liệt kê rồi lấy max**.
- Tách một ràng buộc phức tạp thành nhiều bài con đơn giản, mỗi bài là một thuật toán quen thuộc.
- LIS tăng ngặt dùng lower bound; nếu dùng upper bound sẽ cho phép phần tử bằng nhau (sai với đề này).
- Số 0 không có bit nào nên không bao giờ được chọn: đáp án 0 khi mảng toàn 0.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): bài gốc của kỹ thuật `tails`.
- [2275. Largest Combination With Bitwise AND Greater Than Zero](05-toan-va-bit.md#p2275): cùng nhận xét "có bit chung", chỉ cần đếm theo từng bit.
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): LIS kết hợp sắp xếp khéo để xử lý hai chiều.
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673): mở rộng LIS sang đếm số dãy tối ưu.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Bit Manipulation)
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Binary Search, Bit Manipulation)
- [1521. Find a Value of a Mysterious Function Closest to Target](05-toan-va-bit.md#p1521) (Array, Binary Search, Bit Manipulation)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Bit Manipulation, Enumeration)
- [1862. Sum of Floored Pairs](18-mang-cong-don-va-cay-fenwick.md#p1862) (Array, Binary Search, Enumeration)
- [1863. Sum of All Subset XOR Totals](05-toan-va-bit.md#p1863) (Array, Bit Manipulation, Enumeration)

---

## <a id="p3911"></a>3911. K-th Smallest Remaining Even Integer in Subarray Queries

**Độ khó:** Khó · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/) · [Lời giải 4 ngôn ngữ](../../hard/3911-k-th-smallest-remaining-even-integer-in-subarray-queries/) · **[▶ Xem hoạt hình](../../hard/3911-k-th-smallest-remaining-even-integer-in-subarray-queries/animation.html)**

### Bài toán hỏi gì

Mảng `nums` tăng ngặt. Mỗi truy vấn chọn đoạn `nums[l..r]` và số `k`: từ dãy số chẵn dương `2, 4, 6, ...`, xóa những số có mặt trong đoạn, rồi cho biết số nhỏ thứ `k` còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kthRemainingInteger(nums: int[], queries: int[][]) → int[]`

```text
nums = [1, 4, 7], queries = [[0, 2, 1], [1, 1, 2], [0, 0, 3]]
→ [2, 6, 6]

nums = [2, 5, 8], queries = [[0, 1, 2], [1, 2, 1], [0, 2, 4]]
→ [6, 2, 12]

nums = [3, 6], queries = [[0, 1, 1], [1, 1, 3]]
→ [2, 8]
```

### Giải thích ví dụ

Truy vấn đầu xóa số 4, còn `2, 6, 8, ...`, số nhỏ nhất là 2. Truy vấn thứ hai cũng xóa 4, số nhỏ thứ hai là 6. Truy vấn thứ ba chọn đoạn `[1]` không có số chẵn nào để xóa, nên số thứ ba trong `2, 4, 6` là 6.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `nums` tăng nghiêm ngặt
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i] = [l_i, r_i, k_i]`
- `0 ≤ l_i ≤ r_i < nums.length`
- `1 ≤ k_i ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, đi dọc dãy số chẵn và đếm. `k` tới 10^9 và có 10^5 truy vấn: không thể.
- **Bước 1, đơn giản hóa:** số lẻ trong đoạn không xóa gì cả. Chia đôi mọi số chẵn: `2t` thành `t`. Câu hỏi trở thành "số nguyên dương thứ `k` **không** nằm trong một tập đã bị xóa", tức bài kinh điển *số thiếu thứ k*.
- **Bước 2, tập bị xóa có dạng đẹp:** vì `nums` tăng ngặt, danh sách nửa của các số chẵn (theo thứ tự chỉ số) cũng tăng ngặt. Các số chẵn của đoạn `nums[l..r]` là một **đoạn liên tiếp** `halves[a..b)` của danh sách này, với `a`, `b` lấy từ mảng đếm tiền tố số chẵn.
- **Bước 3, đếm số thiếu:** trong dãy tăng ngặt các số nguyên dương, trước phần tử thứ `j` (tính từ 0) có đúng `halves[a + j] - (j + 1)` số bị thiếu. Đại lượng này không giảm theo `j`, nên **tìm nhị phân** được: tìm `j` nhỏ nhất mà số thiếu ≥ `k`. Khi đó đúng `j` phần tử bị xóa nằm dưới đáp án, đáp án (đơn vị nửa) là `k + j`, nhân đôi để ra số chẵn.

### Kiến thức cần có trước

- Số thiếu thứ k trong mảng tăng: [1539. Kth Missing Positive Number](#p1539).
- Mảng đếm tiền tố để biến "các phần tử thỏa điều kiện trong đoạn" thành một đoạn chỉ số.
- Tìm nhị phân trên điều kiện đơn điệu (dạng lower bound).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 5, 8]`, truy vấn `[0, 2, 4]`: số chẵn trong đoạn là 2 và 8, nửa của chúng là `[1, 4]`.

```mermaid
flowchart LR
    A["Số chẵn bị xóa: 2, 8<br/>nửa: [1, 4]"] --> B["j = 0: trước 1 thiếu 1 - 1 = 0 số"]
    B --> C["j = 1: trước 4 thiếu 4 - 2 = 2 số"]
    C --> D["Cả hai đều < k = 4<br/>j = 2 (hết danh sách)"]
    D --> R(["Đáp án 2 · (4 + 2) = 12"])
```

Kiểm tra: còn lại `4, 6, 10, 12, ...`, số thứ tư là 12.

Toàn bộ quy trình:

```mermaid
flowchart TD
    P["Tiền xử lý: halves = nửa các số chẵn<br/>before[i] = số số chẵn trong nums[0..i-1]"] --> Q["Truy vấn (l, r, k)"]
    Q --> AB["a = before[l], b = before[r + 1]"]
    AB --> BS{"Tìm j nhỏ nhất trong [0, b - a]<br/>với halves[a + j] - (j + 1) ≥ k"}
    BS --> ANS(["Trả về 2 · (k + j)"])
```

### Các bước giải

1. Duyệt `nums`: mỗi số chẵn thêm `v / 2` vào `halves`; `before[i + 1]` = độ dài hiện tại của `halves`.
2. Với truy vấn `(l, r, k)`: `a = before[l]`, `b = before[r + 1]`.
3. Tìm nhị phân `j` trong `[0, b - a]`: nếu `halves[a + mid] - (mid + 1) ≥ k` thì thu hẹp về trái, ngược lại sang phải.
4. Ghi `2 · (k + j)` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n + q log n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Biến đổi đề (bỏ số lẻ, chia đôi) để đưa về một bài quen thuộc là kỹ năng quan trọng nhất ở đây.
- "Phần tử thứ k còn lại sau khi xóa một tập đã sắp xếp" giải bằng tìm nhị phân trên số lượng phần tử thiếu.
- Mảng tiền tố đếm giúp lấy đúng phần của danh sách thuộc về một đoạn chỉ số trong O(1).
- Đáp án lớn nhất khoảng 2·(10^9 + 10^5), vẫn vừa số nguyên 32-bit có dấu, nhưng tính trung gian bằng 64-bit cho an toàn.

### Bài nâng cao gợi ý

- [1539. Kth Missing Positive Number](#p1539): bài gốc của kỹ thuật số thiếu thứ k.
- [2861. Maximum Number of Alloys](#p2861): tìm nhị phân trên đáp án với hàm đếm đơn điệu.
- [2559. Count Vowel Strings in Ranges](18-mang-cong-don-va-cay-fenwick.md#p2559): mảng đếm tiền tố để trả lời truy vấn đoạn.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p3920"></a>3920. Maximize Fixed Points After Deletions

**Độ khó:** Khó · **Tag:** Array, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-fixed-points-after-deletions/) · [Lời giải 4 ngôn ngữ](../../hard/3920-maximize-fixed-points-after-deletions/) · **[▶ Xem hoạt hình](../../hard/3920-maximize-fixed-points-after-deletions/animation.html)**

### Bài toán hỏi gì

Được xóa tùy ý các phần tử của mảng (phần còn lại dồn sang trái). Một vị trí là "điểm cố định" nếu giá trị bằng chỉ số. Tìm số điểm cố định lớn nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxFixedPoints(nums: int[]) → int`

```text
nums = [0, 2, 1]
→ 2

nums = [3, 1, 2]
→ 2

nums = [1, 0, 1, 2]
→ 3
```

### Giải thích ví dụ

Xóa số 2 thì mảng còn `[0, 1]`: số 0 ở vị trí 0 và số 1 ở vị trí 1, hai điểm cố định. Nếu giữ cả ba số thì chỉ có số 0 ở đúng vị trí của nó.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập phần tử giữ lại: 2^n khả năng, chỉ dùng được để kiểm chứng.
- **Đổi góc nhìn:** thay vì chọn phần tử để xóa, hãy chọn những phần tử **sẽ trở thành điểm cố định**. Phần tử giá trị `v` ở chỉ số gốc `i` phải về đúng chỉ số `v`, tức trước nó còn đúng `v` phần tử. Điều đó cần `v ≤ i`, và ta phải xóa `d = i - v` phần tử đứng trước nó.
- **Hai phần tử được chọn liên tiếp** `(i1, v1)` rồi `(i2, v2)`:
  - chỉ số cuối phải tăng nên `v1 < v2`;
  - giữa chúng phải giữ đúng `v2 - v1 - 1` trong số `i2 - i1 - 1` phần tử có sẵn, làm được khi và chỉ khi `i2 - v2 ≥ i1 - v1`, tức **`d` không giảm**.
- Các phần tử không được chọn thì giữ hay xóa tùy ý để lấp khoảng. Vậy bài toán trở thành: chọn dãy dài nhất có `d` không giảm và `v` tăng nghiêm ngặt. Đây là **LIS hai chiều**, giống bài xếp phong bì: sắp theo một chiều rồi tìm dãy tăng theo chiều kia.
- **Điểm tinh tế khi hòa:** hai phần tử cùng `d` và khác `v` ghép được với nhau. Vì thế sắp theo `(d, v)` tăng dần (khác với bài phong bì, nơi phải sắp chiều thứ hai giảm dần), rồi lấy LIS **tăng nghiêm ngặt** theo `v`.

### Kiến thức cần có trước

- Dãy con tăng dài nhất O(n log n) bằng mảng "đuôi nhỏ nhất": [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300).
- Kỹ thuật sắp xếp một chiều rồi LIS chiều kia: [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 0, 1, 2]`:

```mermaid
flowchart LR
    A["i=0, v=1<br/>v > i: loại"] --> B["i=1, v=0<br/>d = 1"]
    B --> C["i=2, v=1<br/>d = 1"]
    C --> D["i=3, v=2<br/>d = 1"]
    D --> S["Sắp theo (d, v):<br/>(1,0) (1,1) (1,2)"]
    S --> R(["LIS theo v: 0,1,2<br/>đáp án 3"])
```

Vì sao điều kiện `d` không giảm là đủ:

```mermaid
flowchart TD
    P["Chọn (i1, v1) rồi (i2, v2)"] --> Q1{"v1 < v2 ?"}
    Q1 -- "Không" --> X["Không thể: chỉ số đích phải tăng"]
    Q1 -- "Có" --> Q2{"Có đủ phần tử để giữ lại giữa chúng?<br/>i2 - i1 - 1 ≥ v2 - v1 - 1"}
    Q2 -- "Tương đương" --> Q3["i2 - v2 ≥ i1 - v1<br/>(d không giảm)"]
    Q3 --> OK(["Ghép được"])
```

### Các bước giải

1. Giữ các chỉ số có `nums[i] ≤ i`, tạo cặp `(d, v) = (i - nums[i], nums[i])`.
2. Sắp các cặp tăng dần theo `d` rồi theo `v`.
3. Chạy LIS tăng nghiêm ngặt theo `v` bằng tìm kiếm nhị phân cận dưới.
4. Độ dài LIS là đáp án.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và LIS.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Mẫu "chọn các phần tử giữ vai trò đặc biệt" thay vì "chọn phần tử để xóa" thường làm điều kiện hiện rõ.
- Ràng buộc giữa hai phần tử liên tiếp thường quy về **hai đại lượng cùng đơn điệu**, tức một bài LIS hai chiều.
- Cách sắp khi hòa quyết định tính đúng: cùng `d` thì sắp `v` tăng vì chúng được phép đi cùng nhau; nếu không được phép thì phải sắp giảm.
- Đừng quên lọc `v ≤ i` trước (phần tử có `v > i` không bao giờ thành điểm cố định).

### Bài nâng cao gợi ý

- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): LIS hai chiều với cách sắp ngược khi hòa.
- [1964. Find the Longest Valid Obstacle Course at Each Position](#p1964): LIS không giảm, trả về độ dài tại từng vị trí.
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): nền tảng của kỹ thuật mảng đuôi.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Sorting)
- [436. Find Right Interval](#p0436) (Array, Binary Search, Sorting)

---

## <a id="p3924"></a>3924. Minimum Threshold Path With Limited Heavy Edges

**Độ khó:** Khó · **Tag:** Binary Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-threshold-path-with-limited-heavy-edges/) · [Lời giải 4 ngôn ngữ](../../hard/3924-minimum-threshold-path-with-limited-heavy-edges/) · **[▶ Xem hoạt hình](../../hard/3924-minimum-threshold-path-with-limited-heavy-edges/animation.html)**

### Bài toán hỏi gì

Cho đồ thị vô hướng có trọng số. Một ngưỡng chia cạnh thành "nhẹ" (trọng số không vượt ngưỡng) và "nặng". Tìm ngưỡng nhỏ nhất sao cho có đường đi từ `source` tới `target` dùng không quá `k` cạnh nặng; trả `-1` nếu không thể tới `target`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumThreshold(n: int, edges: int[][], source: int, target: int, k: int) → int`

```text
n = 6
edges = [[0, 1, 5], [1, 2, 3], [3, 4, 4], [4, 5, 1], [1, 4, 2]]
source = 0
target = 3
k = 1
→ 4

n = 6
edges = [[0, 1, 3], [1, 2, 4], [3, 4, 5], [4, 5, 6]]
source = 0
target = 4
k = 1
→ -1

n = 4
edges = [[0, 1, 2], [1, 2, 2], [2, 3, 2], [3, 0, 2]]
source = 0
target = 0
k = 0
→ 0
```

### Giải thích ví dụ

Đường đi `0, 1, 4, 3` có các trọng số 5, 2, 4. Với ngưỡng 4, chỉ cạnh nặng 5 vượt ngưỡng, vừa đủ `k = 1`. Hạ ngưỡng xuống dưới 4 thì cạnh trọng số 4 cũng thành nặng, tức 2 cạnh nặng, và đó là đường duy nhất tới đỉnh 3.

### Giới hạn

- `1 ≤ n ≤ 10³`
- `0 ≤ edges.length ≤ 10³`
- `edges[i] = [u_i, v_i, w_i]`
- `0 ≤ u_i, v_i ≤ n - 1`
- `1 ≤ w_i ≤ 10⁹`
- `0 ≤ source, target ≤ n - 1`
- `0 ≤ k ≤ edges.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi ngưỡng có thể (tới 10^9) và kiểm tra từng ngưỡng: quá nhiều.
- **Tính đơn điệu:** tăng ngưỡng chỉ biến cạnh nặng thành cạnh nhẹ, nên nếu ngưỡng `t` thỏa thì mọi ngưỡng lớn hơn cũng thỏa. Đây là tín hiệu của **tìm kiếm nhị phân trên đáp án**.
- **Ứng viên rời rạc:** việc thỏa hay không chỉ đổi khi ngưỡng đi qua một trọng số cạnh. Vậy đáp án là 0 hoặc đúng một trọng số nào đó; chỉ cần tìm nhị phân trên tập `{0} ∪ trọng số` đã sắp xếp.
- **Kiểm tra một ngưỡng:** "ít cạnh nặng nhất trên đường đi" là đường đi ngắn nhất với cạnh nhẹ giá 0 và cạnh nặng giá 1. Trọng số chỉ gồm 0 và 1 thì **BFS 0-1** với hàng đợi hai đầu cho thời gian tuyến tính, khỏi cần Dijkstra.
- Trường hợp biên: `source == target` thì không cần cạnh nào, đáp án 0. Nếu với ngưỡng lớn nhất (mọi cạnh đều nhẹ) vẫn không tới được thì trả `-1`.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án với hàm kiểm tra đơn điệu: [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631).
- BFS 0-1: cạnh giá 0 đẩy vào đầu hàng đợi, cạnh giá 1 đẩy vào cuối: [2290. Minimum Obstacle Removal to Reach Corner](14-do-thi-bfs-dfs.md#p2290).

### Ý tưởng và sơ đồ

Ví dụ 1 (`k = 1`, từ 0 tới 3): các trọng số ứng viên `0, 1, 2, 3, 4, 5`.

```mermaid
flowchart LR
    T2["ngưỡng 2:<br/>cần 2 cạnh nặng (5 và 4)<br/>> k"] --> T3["ngưỡng 3:<br/>vẫn cần 2<br/>> k"]
    T3 --> T4["ngưỡng 4:<br/>0 → 1 → 4 → 3<br/>chỉ cạnh 5 nặng: 1 ≤ k"]
    T4 --> R(["Đáp án 4"])
```

Khung tổng thể:

```mermaid
flowchart TD
    A{"source = target?"} -- "Có" --> Z(["0"])
    A -- "Không" --> B["Ứng viên = sắp xếp {0} ∪ trọng số"]
    B --> C{"BFS 0-1 với ngưỡng lớn nhất<br/>có tới target?"}
    C -- "Không" --> N(["-1"])
    C -- "Có" --> D["Tìm nhị phân ứng viên đầu tiên<br/>có số cạnh nặng ≤ k"]
    D --> OK(["Trả về ứng viên đó"])
```

### Các bước giải

1. Xử lý `source == target`, dựng danh sách kề.
2. Viết `heavyNeeded(t)`: BFS 0-1 từ `source`, cạnh có trọng số lớn hơn `t` tốn 1, còn lại tốn 0.
3. Tạo danh sách ứng viên đã sắp xếp; nếu `heavyNeeded(max) > k` thì trả `-1`.
4. Tìm nhị phân ứng viên nhỏ nhất có `heavyNeeded ≤ k`.

### Độ phức tạp

- **Thời gian:** O((n + m) log m): mỗi lần kiểm tra tuyến tính, có O(log m) lần.
- **Bộ nhớ:** O(n + m).

### Sau bài này bạn nên biết

- "Ngưỡng nhỏ nhất sao cho..." + tính đơn điệu ⇒ tìm nhị phân trên đáp án.
- Thu hẹp miền tìm kiếm về **các giá trị xuất hiện trong dữ liệu** thay vì cả khoảng số.
- Đồ thị trọng số 0/1 ⇒ BFS 0-1, nhanh hơn Dijkstra.
- Một cách khác: sắp cạnh giảm dần và nghĩ theo "số cạnh nặng", nhưng tìm nhị phân là gọn nhất.

### Bài nâng cao gợi ý

- [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631): tìm nhị phân ngưỡng chênh lệch độ cao trên lưới.
- [2290. Minimum Obstacle Removal to Reach Corner](14-do-thi-bfs-dfs.md#p2290): BFS 0-1 kinh điển trên lưới.
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](14-do-thi-bfs-dfs.md#p1368): BFS 0-1 với cạnh "đổi hướng" giá 1.
- [787. Cheapest Flights Within K Stops](14-do-thi-bfs-dfs.md#p0787): đường đi với giới hạn số bước.

### Bài liên quan (cùng tag)

- [3419. Minimize the Maximum Edge Weight of Graph](14-do-thi-bfs-dfs.md#p3419) (Binary Search, Breadth-First Search, Graph Theory)
- [3710. Maximum Partition Factor](#p3710) (Binary Search, Breadth-First Search, Graph Theory)
- [133. Clone Graph](14-do-thi-bfs-dfs.md#p0133) (Breadth-First Search, Graph Theory)
- [207. Course Schedule](14-do-thi-bfs-dfs.md#p0207) (Breadth-First Search, Graph Theory)
- [210. Course Schedule II](14-do-thi-bfs-dfs.md#p0210) (Breadth-First Search, Graph Theory)
- [310. Minimum Height Trees](14-do-thi-bfs-dfs.md#p0310) (Breadth-First Search, Graph Theory)

---

## <a id="p3985"></a>3985. Palindromic Subarray Sum

**Độ khó:** Khó · **Tag:** Array, Binary Search, Hash Function, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/palindromic-subarray-sum/) · [Lời giải 4 ngôn ngữ](../../hard/3985-palindromic-subarray-sum/) · **[▶ Xem hoạt hình](../../hard/3985-palindromic-subarray-sum/animation.html)**

### Bài toán hỏi gì

Cho mảng số nguyên dương, tìm tổng lớn nhất của một đoạn liên tiếp mà đọc xuôi hay ngược đều giống nhau (đoạn đối xứng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getSum(nums: int[]) → int`

```text
nums = [10, 10]
→ 20

nums = [1, 2, 3, 2, 1, 5, 6]
→ 9

nums = [7, 1, 2, 1, 7, 3, 4, 3, 4]
→ 18
```

### Giải thích ví dụ

Ở ví dụ thứ hai, đoạn `[1, 2, 3, 2, 1]` đọc xuôi hay ngược đều như nhau và có tổng `1 + 2 + 3 + 2 + 1 = 9`. Các đoạn đối xứng còn lại như `[2, 3, 2]` (tổng 7) hay riêng số `6` đều nhỏ hơn.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn và kiểm tra đối xứng: O(n³), hoặc O(n²) nếu mở rộng từ mỗi tâm. Với n = 10^5 vẫn quá chậm.
- **Quan sát quan trọng:** mọi giá trị đều **dương**. Một đoạn đối xứng có tâm cố định, nếu mở rộng được thêm hai đầu mà vẫn đối xứng thì tổng chỉ tăng. Vậy với mỗi tâm, chỉ cần quan tâm đến **đoạn đối xứng dài nhất** quanh tâm đó.
- Câu hỏi trở thành: tính bán kính đối xứng lớn nhất tại mọi tâm (2n - 1 tâm, cả độ dài lẻ và chẵn). Đây chính xác là việc thuật toán **Manacher** làm trong O(n).
- Mẹo chèn phần tử ngăn cách (ở đây là `-1`, không bao giờ trùng giá trị thật) giúp tâm chẵn và tâm lẻ được xử lý chung.
- Có bán kính rồi, tổng tiền tố cho tổng của đoạn trong O(1).

### Kiến thức cần có trước

- Đoạn đối xứng dài nhất bằng cách mở rộng từ tâm: [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005).
- Thuật toán Manacher: dùng lại bán kính của điểm đối xứng bên trong đoạn đối xứng xa nhất bên phải.
- Tổng tiền tố.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 2, 1, 5, 6]`, mảng sau khi chèn ngăn cách là `t = [-1, 1, -1, 2, -1, 3, -1, 2, -1, 1, -1, 5, -1, 6, -1]`. Tâm ở phần tử `3` (chỉ số 5 trong `t`) có bán kính 5:

```mermaid
flowchart LR
    C["Tâm t[5] = 3"] --> R1["mở rộng: 2 ... 2"]
    R1 --> R2["mở rộng: 1 ... 1"]
    R2 --> STOP["gặp ranh giới mảng<br/>bán kính r = 5"]
    STOP --> MAP["phần tử gốc từ (5-5)/2 = 0<br/>đến (5+5)/2 - 1 = 4"]
    MAP --> SUM(["tổng = 1+2+3+2+1 = 9"])
```

Vòng lặp chính của Manacher:

```mermaid
flowchart TD
    I["Xét vị trí i"] --> IN{"i nằm trong đoạn đối xứng<br/>xa nhất [center, right]?"}
    IN -- "Có" --> M["r[i] = min(right - i, r[đối xứng của i])"]
    IN -- "Không" --> Z["r[i] = 0"]
    M --> E["Mở rộng khi hai bên còn bằng nhau"]
    Z --> E
    E --> UP{"i + r[i] > right?"}
    UP -- "Có" --> SET["center = i, right = i + r[i]"]
    UP -- "Không" --> NEXT["Sang i + 1"]
    SET --> NEXT
```

Vì `right` chỉ tăng, tổng số lần mở rộng là O(n).

### Các bước giải

1. Tạo `t` gồm các phần tử xen kẽ với `-1`, hai đầu cũng là `-1`.
2. Chạy Manacher để có `r[i]` cho mọi vị trí của `t`.
3. Tính tổng tiền tố `prefix` của `nums`.
4. Với mỗi `i`, tổng đoạn là `prefix[(i + r)/2] - prefix[(i - r)/2]`; lấy lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n), Manacher tuyến tính và mỗi tâm tính tổng O(1).
- **Bộ nhớ:** O(n) cho mảng `t`, bán kính và tổng tiền tố.

### Sau bài này bạn nên biết

- Điều kiện "mọi giá trị dương" biến bài tối ưu thành bài "tìm cấu trúc lớn nhất": hãy luôn để ý dấu của dữ liệu.
- Manacher không chỉ dành cho chuỗi; nó chạy trên bất kỳ dãy nào có phép so sánh bằng.
- Công thức đổi chỉ số từ mảng đã chèn ngăn cách về mảng gốc: `(i - r)/2` đến `(i + r)/2 - 1`.
- Tổng có thể tới 10^14: dùng `long` (hoặc số thực đủ chính xác trong JS).

### Bài nâng cao gợi ý

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005): bài gốc về đoạn đối xứng dài nhất, nơi Manacher được dùng nhiều nhất.
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647): đếm mọi đoạn đối xứng, tổng các bán kính của Manacher.
- [1960. Maximum Product of the Length of Two Palindromic Substrings](04-xu-ly-chuoi.md#p1960): kết hợp Manacher với tiền tố và hậu tố tốt nhất.
- [214. Shortest Palindrome](04-xu-ly-chuoi.md#p0214): một ứng dụng khác của so khớp đối xứng trong thời gian tuyến tính.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Prefix Sum)
- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Binary Search, Prefix Sum)
- [713. Subarray Product Less Than K](03-cua-so-truot.md#p0713) (Array, Binary Search, Prefix Sum)

---

## <a id="p4008"></a>4008. Minimum Initial Strength to Defeat All Monsters

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Greedy, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/) · [Lời giải 4 ngôn ngữ](../../medium/4008-minimum-initial-strength-to-defeat-all-monsters/) · **[▶ Xem hoạt hình](../../medium/4008-minimum-initial-strength-to-defeat-all-monsters/animation.html)**

### Bài toán hỏi gì

Đánh các quái vật từ trái sang phải. Các "tăng lực" theo đoạn cho thêm một **phần thưởng tạm thời** chỉ dùng để xét có thắng được quái hay không. Thắng quái `i` khi `sức mạnh + bonus[i] ≥ monsters[i]`, sau đó sức mạnh giảm đi `monsters[i]` (không xuống dưới 0). Tìm sức mạnh ban đầu nhỏ nhất để thắng hết.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minInitialStrength(monsters: int[], boosts: int[][]) → int`

```text
monsters = [5, 10, 15], boosts = [[1, 1, 10]]
→ 30

monsters = [5, 10, 15], boosts = [[1, 2, 10], [1, 2, 5]]
→ 5

monsters = [7], boosts = []
→ 7
```

### Giải thích ví dụ

Bắt đầu với 30: thắng quái 5 còn 25, thắng quái 10 còn 15, và 15 vừa đủ thắng quái cuối. Phần thưởng 10 chỉ giúp xét thắng ở quái thứ hai, không làm sức mạnh tăng thật. Nếu bắt đầu với 29 thì tới quái cuối chỉ còn 14, không đủ.

### Giới hạn

- `1 ≤ monsters.length ≤ 5·10⁴`
- `1 ≤ monsters[i] ≤ 10⁹`
- `0 ≤ boosts.length ≤ 5·10⁴`
- `boosts[i] = [l_i, r_i, v_i]`
- `0 ≤ l_i ≤ r_i < monsters.length`
- `1 ≤ v_i ≤ 10⁹`

### Cách nghĩ

- **Bước 1, phần thưởng:** mỗi tăng lực cộng `v` cho cả đoạn `[l, r]`. Cộng từng phần tử là O(n · số tăng lực); dùng **mảng hiệu** (difference array) thì chỉ O(1) mỗi đoạn và một lần cộng dồn.
- **Bước 2, ngây thơ:** sức mạnh ban đầu càng lớn thì ở mọi thời điểm sức mạnh càng lớn (hoặc bằng), nên khả năng thắng là **đơn điệu**. Có thể tìm nhị phân đáp án, mỗi lần mô phỏng O(n). Được, nhưng còn cách gọn hơn.
- **Nghĩ ngược từ cuối:** gọi `need` là sức mạnh tối thiểu phải có khi gặp quái `i` để thắng phần còn lại. Sau quái cuối, `need = 0`.
  - Để thắng quái `i`: cần `S ≥ monsters[i] - bonus[i]`.
  - Sau trận, còn `max(0, S - monsters[i])`. Nếu `need` kế tiếp là 0 thì việc chặn ở 0 đã đủ. Nếu `need` kế tiếp dương thì phép chặn không giúp gì, buộc `S ≥ need_kế + monsters[i]`.
- Lấy max các điều kiện là xong; chú ý điều kiện thứ hai **chỉ áp dụng khi `need_kế > 0`**: đó là chỗ phép "chặn ở 0" làm bài toán khác một phép trừ thông thường.

### Kiến thức cần có trước

- Mảng hiệu cho cập nhật theo đoạn: [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109).
- Suy luận ngược từ đích, như trong [174. Dungeon Game](10-quy-hoach-dong.md#p0174).
- Tìm nhị phân trên đáp án (cách làm thay thế).

### Ý tưởng và sơ đồ

Với `monsters = [5, 10, 15]`, `boosts = [[1,1,10]]` ⇒ `bonus = [0, 10, 0]`:

```mermaid
flowchart RL
    Z["Sau quái 2<br/>need = 0"] --> C["Quái 2: cần 15 - 0 = 15<br/>need_kế = 0 nên bỏ qua<br/>need = 15"]
    C --> B["Quái 1: cần 10 - 10 = 0<br/>need_kế = 15 nên cần 15 + 10<br/>need = 25"]
    B --> A["Quái 0: cần 5<br/>need_kế = 25 nên cần 25 + 5<br/>need = 30"]
    A --> R(["Đáp án 30"])
```

Công thức cho một bước lùi:

```mermaid
flowchart TD
    S["Biết need_kế cho quái i + 1"] --> Q{"need_kế > 0?"}
    Q -- "Có" --> K["c2 = need_kế + monsters[i]"]
    Q -- "Không" --> Z["c2 = 0 (phép chặn ở 0 đã đủ)"]
    K --> M["need = max(0, monsters[i] - bonus[i], c2)"]
    Z --> M
```

### Các bước giải

1. Dựng `diff`: `diff[l] += v`, `diff[r + 1] -= v`; cộng dồn ra `bonus`.
2. `need = 0`.
3. Duyệt `i` từ `n - 1` về `0`, cập nhật `need` theo công thức.
4. Trả về `need` (kiểu 64 bit, có thể tới khoảng `5 · 10^13`).

### Độ phức tạp

- **Thời gian:** O(n + b), `b` là số tăng lực.
- **Bộ nhớ:** O(n) cho mảng phần thưởng.

### Sau bài này bạn nên biết

- Nhiều cập nhật cộng theo đoạn rồi mới đọc ⇒ mảng hiệu.
- Bài "giá trị ban đầu nhỏ nhất để đi hết" thường giải được bằng **đi ngược** với một biến yêu cầu, gọn hơn tìm nhị phân.
- Phép `max(0, ...)` phá tính tuyến tính: phải tách trường hợp yêu cầu phía sau bằng 0 hay dương.
- Tổng phần thưởng và sức mạnh vượt `int` 32 bit.

### Bài nâng cao gợi ý

- [174. Dungeon Game](10-quy-hoach-dong.md#p0174): Dungeon Game, máu tối thiểu ban đầu, cũng giải bằng cách đi ngược từ đích.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): mảng hiệu trên các mốc thời gian.
- [1011. Capacity To Ship Packages Within D Days](#p1011): tìm nhị phân trên đáp án nhờ tính đơn điệu, đúng cách làm thay thế đã nêu ở phần Cách nghĩ.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Greedy, Prefix Sum)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Prefix Sum)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Prefix Sum)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Binary Search, Greedy, Prefix Sum)
- [2389. Longest Subsequence With Limited Sum](#p2389) (Array, Binary Search, Greedy, Prefix Sum)
- [2439. Minimize Maximum of Array](#p2439) (Array, Binary Search, Greedy, Prefix Sum)

---

## <a id="p4012"></a>4012. Count of Unfinished Tasks After Each Shift

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/) · [Lời giải 4 ngôn ngữ](../../medium/4012-count-of-unfinished-tasks-after-each-shift/) · **[▶ Xem hoạt hình](../../medium/4012-count-of-unfinished-tasks-after-each-shift/animation.html)**

### Bài toán hỏi gì

Các công việc có thời lượng cho trước được làm lần lượt qua từng ca. Việc làm dở được làm tiếp ở ca sau. Khi một ca làm xong công việc cuối cùng, phần thời gian còn lại của ca bị bỏ, và ca tiếp theo bắt đầu lại từ công việc đầu tiên. Sau mỗi ca, cho biết còn bao nhiêu công việc chưa xong hẳn (việc đang làm dở cũng tính là chưa xong).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countTasks(tasks: int[], shifts: int[]) → int[]`

```text
tasks = [1, 4, 4], shifts = [9, 1, 4]
→ [0, 2, 1]

tasks = [2, 3, 4], shifts = [20, 4, 5]
→ [0, 2, 0]

tasks = [4, 2], shifts = [3, 6, 1]
→ [2, 0, 2]
```

### Giải thích ví dụ

Ca đầu dài 9, vừa đủ `1 + 4 + 4`, nên còn 0 việc. Ca thứ hai bắt đầu lại từ đầu, dài 1 nên chỉ xong việc thứ nhất, còn 2. Ca thứ ba dài 4, làm xong việc thứ hai, còn 1.

### Giới hạn

- `1 ≤ tasks.length ≤ 10⁵`
- `1 ≤ shifts.length ≤ 10⁵`
- `1 ≤ tasks[i] ≤ 10⁹`
- `1 ≤ shifts[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng công việc trong mỗi ca. Một ca có thể dài tới `10^9` và bao trùm rất nhiều công việc, nên tổng số bước có thể là `n · m = 10^10`.
- **Câu hỏi then chốt:** trạng thái của cả quá trình gồm những gì? Chỉ một con số: `done`, tổng lượng công việc đã làm kể từ lần bắt đầu lại gần nhất. Biết `done` là biết hết: công việc nào đã xong, công việc nào đang dở.
- **Từ `done` ra số việc đã xong:** việc thứ `k` xong khi tổng thời lượng của `k` việc đầu `≤ done`. Mảng tiền tố tăng dần nên đếm số tiền tố `≤ done` bằng **tìm nhị phân**.
- **Xử lý lần làm lại:** nếu `done + s` đạt tới tổng toàn bộ, mọi việc xong, đáp án 0 và `done` về 0 (phần thừa bị bỏ, không chuyển sang vòng sau).

### Kiến thức cần có trước

- Mảng tổng tiền tố.
- Tìm nhị phân "số phần tử ≤ x" trên mảng tăng (upper bound).
- Mô phỏng có vòng lặp lại: [1894. Find the Student that Will Replace the Chalk](11-tham-lam.md#p1894).

### Ý tưởng và sơ đồ

Với `tasks = [2,3,4]` (tiền tố `[2, 5, 9]`, tổng 9) và `shifts = [20, 4, 5]`:

```mermaid
flowchart LR
    A["Ca 0: done 0 + 20 ≥ 9<br/>xong hết → 0<br/>done = 0"] --> B["Ca 1: done = 4<br/>tiền tố ≤ 4: {2} → 1 việc xong<br/>còn 2"]
    B --> C["Ca 2: 4 + 5 = 9 ≥ 9<br/>xong hết → 0<br/>done = 0"]
```

Quyết định cho mỗi ca:

```mermaid
flowchart TD
    S["Ca dài s"] --> Q{"done + s ≥ tổng?"}
    Q -- "Có" --> A["Ghi 0<br/>done = 0 (bỏ thời gian thừa)"]
    Q -- "Không" --> B["done += s"]
    B --> C["k = số tiền tố ≤ done<br/>(tìm nhị phân)"]
    C --> D["Ghi n - k"]
```

### Các bước giải

1. Dựng mảng tiền tố của `tasks` (kiểu 64 bit, tổng tới `10^14`), lấy `total`.
2. `done = 0`.
3. Với mỗi ca `s`: nếu `done + s ≥ total` thì ghi 0 và đặt `done = 0`; ngược lại `done += s`, ghi `n - upper_bound(prefix, done)`.
4. Trả về danh sách.

### Độ phức tạp

- **Thời gian:** O(n + m log n), `n` công việc và `m` ca.
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- Tìm **biến trạng thái tối thiểu** của một quá trình mô phỏng; thường là một tổng tích lũy.
- "Đã đi qua bao nhiêu mốc với tổng lũy kế này?" ⇒ tiền tố + tìm nhị phân.
- Phân biệt `≤` và `<` khi tìm nhị phân: việc vừa đúng xong (tiền tố bằng `done`) là việc đã hoàn thành.
- Thời gian thừa bị **bỏ**, không cộng dồn: đây là chỗ khác với phép lấy dư `done mod total`.

### Bài nâng cao gợi ý

- [1894. Find the Student that Will Replace the Chalk](11-tham-lam.md#p1894): vòng lặp lại theo chu kỳ với tiền tố và tìm nhị phân.
- [1011. Capacity To Ship Packages Within D Days](#p1011): chia dãy công việc theo sức chứa, tư duy về tổng lũy kế.
- [2589. Minimum Time to Complete All Tasks](11-tham-lam.md#p2589): lập lịch công việc theo thời gian, khó hơn.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Prefix Sum)
- [410. Split Array Largest Sum](#p0410) (Array, Binary Search, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Binary Search, Prefix Sum)
- [713. Subarray Product Less Than K](03-cua-so-truot.md#p0713) (Array, Binary Search, Prefix Sum)

---

## <a id="p4031"></a>4031. Find All Numbers Disappeared in an Array II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/) · [Lời giải 4 ngôn ngữ](../../medium/4031-find-all-numbers-disappeared-in-an-array-ii/) · **[▶ Xem hoạt hình](../../medium/4031-find-all-numbers-disappeared-in-an-array-ii/animation.html)**

### Bài toán hỏi gì

Cho mảng số và đoạn `[lower, upper]`. Liệt kê các đoạn liên tiếp các số trong `[lower, upper]` không xuất hiện trong mảng, dưới dạng cặp `[đầu, cuối]` theo thứ tự tăng dần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findDisappearedNumbers(nums: int[], lower: int, upper: int) → int[][]`

```text
nums = [3, 9, 7], lower = 1, upper = 12
→ [[1, 2], [4, 6], [8, 8], [10, 12]]

nums = [1, 1], lower = 5, upper = 7
→ [[5, 7]]

nums = [2, 3, 5], lower = 2, upper = 3
→ []
```

### Giải thích ví dụ

Trong các số từ 1 đến 12, mảng chỉ có `3, 7, 9`. Ba số này tách phần còn thiếu thành bốn đoạn: `[1, 2]`, `[4, 6]`, `[8, 8]` và `[10, 12]`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ lower ≤ upper ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi số trong đoạn, tìm trong mảng: O(n · độ dài đoạn), quá chậm.
- Giá trị chỉ tới 10^5, nên dùng **bảng đánh dấu** có mặt/vắng mặt: tra cứu O(1), không cần sắp xếp.
- Sau đó quét `x` từ `lower` tới `upper`: gặp số vắng mặt thì mở một đoạn mới, kéo dài khi số tiếp theo còn vắng, rồi đóng đoạn. Số ngoài đoạn và số trùng lặp không ảnh hưởng.
- Cách khác là sắp xếp và xét khoảng trống giữa các phần tử liên tiếp (O(n log n)), cũng đúng nhưng phải cẩn thận với trùng lặp và biên.

### Kiến thức cần có trước

- Mảng đánh dấu / đếm theo giá trị: [448. Find All Numbers Disappeared in an Array](01-mang-va-bang-bam.md#p0448).
- Gom các phần tử liên tiếp thành đoạn: [228. Summary Ranges](01-mang-va-bang-bam.md#p0228).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 9, 7]`, đoạn `[1, 12]`:

```mermaid
flowchart LR
    A["1, 2 vắng"] --> B["3 có"]
    B --> C["4, 5, 6 vắng"]
    C --> D["7 có"]
    D --> E["8 vắng"]
    E --> F["9 có"]
    F --> G["10, 11, 12 vắng"]
    G --> R(["[1,2] [4,6] [8,8] [10,12]"])
```

```mermaid
flowchart TD
    S["x = lower"] --> Q{"x ≤ upper?"}
    Q -- "Không" --> O(["trả kết quả"])
    Q -- "Có" --> P{"present[x]?"}
    P -- "Có" --> N["x++"]
    N --> Q
    P -- "Không" --> K["begin = x<br/>tăng x khi còn vắng"]
    K --> W["thêm [begin, x - 1]"]
    W --> Q
```

### Các bước giải

1. Tạo bảng `present` cỡ `upper + 2`, đánh dấu các giá trị của `nums` không vượt `upper`.
2. Duyệt `x` từ `lower`; bỏ qua số có mặt.
3. Gặp số vắng: ghi `begin`, tăng `x` tới hết dãy vắng, thêm `[begin, x - 1]`.

### Độ phức tạp

- **Thời gian:** O(n + upper).
- **Bộ nhớ:** O(upper).

### Sau bài này bạn nên biết

- Khi miền giá trị nhỏ, bảng đánh dấu thay được tập băm và sắp xếp.
- Mẫu "mở đoạn, kéo dài, đóng đoạn" dùng cho mọi bài gom phần tử liên tiếp.
- Bảng cỡ `upper + 2` giúp vòng kéo dài không bao giờ đọc ra ngoài mảng.

### Bài nâng cao gợi ý

- [448. Find All Numbers Disappeared in an Array](01-mang-va-bang-bam.md#p0448): phiên bản gốc, có thể làm với bộ nhớ O(1) bằng đánh dấu âm.
- [228. Summary Ranges](01-mang-va-bang-bam.md#p0228): gom các số có mặt thành đoạn, ngược lại với bài này.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Sorting)
- [436. Find Right Interval](#p0436) (Array, Binary Search, Sorting)

---

## <a id="p4053"></a>4053. Minimum Operations to Make Every Element Palindromic

**Độ khó:** Trung bình · **Tag:** Array, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/) · [Lời giải 4 ngôn ngữ](../../medium/4053-minimum-operations-to-make-every-element-palindromic/) · **[▶ Xem hoạt hình](../../medium/4053-minimum-operations-to-make-every-element-palindromic/animation.html)**

### Bài toán hỏi gì

Mỗi thao tác cộng 2 hoặc trừ 2 vào một phần tử. Tìm số thao tác ít nhất để mọi phần tử đều trở thành **số dương đối xứng** (đọc xuôi ngược như nhau); các phần tử được phép thành những số đối xứng khác nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[]) → int`

```text
nums = [10, 12, 14, 16]
→ 9

nums = [9, 10, 11, 10]
→ 2

nums = [125]
→ 2
```

### Giải thích ví dụ

Cộng trừ 2 không đổi tính chẵn lẻ, nên các số này chỉ có thể thành số đối xứng chẵn, gần nhất là `8` và `22`. Đưa `10, 12, 14` về 8 tốn `1, 2, 3` thao tác, đưa `16` lên 22 tốn 3. Tổng là `1 + 2 + 3 + 3 = 9`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Tách bài:** các phần tử độc lập với nhau, nên đáp án là tổng chi phí của từng phần tử.
- **Bất biến chẵn lẻ:** cộng/trừ 2 không đổi tính chẵn lẻ. Số lẻ chỉ tới được số đối xứng lẻ, số chẵn chỉ tới số đối xứng chẵn. Chi phí đi từ `x` tới `p` là `|x - p| / 2`.
- Vậy với mỗi `x`, cần số đối xứng **cùng chẵn lẻ gần nhất**, ở ngay dưới hoặc ngay trên `x`.
- **Ngây thơ:** dò từng số `x, x ± 2, x ± 4, ...` cho tới khi gặp số đối xứng. Khoảng cách có thể rất lớn: với `x = 10^9` (chẵn), số đối xứng chẵn gần nhất là 899999998, cách hơn 10^8. Quá chậm.
- **Quan sát then chốt:** số đối xứng rất **thưa**: chỉ khoảng 2·10^5 số có tối đa 10 chữ số. Ta liệt kê hết một lần, chia theo chẵn lẻ, rồi **tìm kiếm nhị phân** cho mỗi phần tử.
- 10 chữ số là đủ: phía trên mọi `x ≤ 10^9` luôn có 1000000001 (lẻ) và 2000000002 (chẵn); phía dưới luôn có 1 và 2.

### Kiến thức cần có trước

- Sinh số đối xứng từ **nửa đầu**: viết nửa đầu rồi nối phần đảo ngược (bỏ chữ số giữa nếu độ dài lẻ).
- Tìm kiếm nhị phân lower bound.
- Kiểm tra số đối xứng ([9. Palindrome Number](05-toan-va-bit.md#p0009)).

### Ý tưởng và sơ đồ

Sinh số đối xứng theo độ dài, nửa đầu tăng dần nên danh sách tự động được sắp xếp:

```mermaid
flowchart LR
    H1["nửa đầu 12<br/>độ dài 3"] --> P1["121"]
    H2["nửa đầu 12<br/>độ dài 4"] --> P2["1221"]
    H3["nửa đầu 23<br/>độ dài 3"] --> P3["232"]
    P1 -- "chữ số cuối lẻ" --> O["danh sách lẻ"]
    P2 -- "chữ số cuối lẻ" --> O
    P3 -- "chữ số cuối chẵn" --> E["danh sách chẵn"]
```

Xử lý một phần tử, ví dụ `x = 125`:

```mermaid
flowchart TD
    A["x = 125, lẻ"] --> B["Tìm trong danh sách số đối xứng lẻ"]
    B --> C["Số đầu tiên ≥ 125: 131<br/>Số ngay trước: 121"]
    C --> D["min(131 - 125, 125 - 121) = 4"]
    D --> R(["Chi phí 4 / 2 = 2"])
```

### Các bước giải

1. Một lần duy nhất: với mỗi độ dài 1..10 và mỗi nửa đầu, tạo số đối xứng; đưa vào danh sách chẵn hoặc lẻ (cả hai đã sắp xếp).
2. Với mỗi `x`, chọn danh sách cùng chẵn lẻ, tìm chỉ số đầu tiên có giá trị `≥ x`.
3. Lấy khoảng cách nhỏ nhất tới phần tử đó và phần tử ngay trước, chia 2, cộng vào tổng (64 bit).

### Độ phức tạp

- **Thời gian:** O(P + n log P) với P ≈ 2·10^5 số đối xứng sinh một lần.
- **Bộ nhớ:** O(P).

### Sau bài này bạn nên biết

- Tìm **bất biến** của thao tác (ở đây là chẵn lẻ) để thu hẹp tập đích.
- Khi tập đích thưa và có cấu trúc (số đối xứng, lũy thừa, số chính phương), hãy **liệt kê trước** rồi tìm kiếm nhị phân thay vì dò từng bước.
- Cẩn thận biên: số đối xứng phải dương và phía trên `10^9` cần tới số 10 chữ số; tổng chi phí cần 64 bit.

### Bài nâng cao gợi ý

- [564. Find the Closest Palindrome](05-toan-va-bit.md#p0564): tìm số đối xứng gần nhất cho số rất lớn, phải xây ứng viên từ nửa đầu thay vì liệt kê.
- [2967. Minimum Cost to Make Array Equalindromic](#p2967): đưa cả mảng về cùng một số đối xứng, kết hợp trung vị với tìm số đối xứng gần nhất.
- [906. Super Palindromes](05-toan-va-bit.md#p0906): liệt kê số đối xứng từ nửa đầu để đếm trong một khoảng lớn.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](#p0034) (Array, Binary Search)
- [35. Search Insert Position](#p0035) (Array, Binary Search)
- [74. Search a 2D Matrix](#p0074) (Array, Binary Search)
- [81. Search in Rotated Sorted Array II](#p0081) (Array, Binary Search)

---

## <a id="p4056"></a>4056. Number of Intersecting Interval Pairs I

**Độ khó:** Dễ · **Tag:** Array, Binary Search, Sorting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/) · [Lời giải 4 ngôn ngữ](../../easy/4056-number-of-intersecting-interval-pairs-i/) · **[▶ Xem hoạt hình](../../easy/4056-number-of-intersecting-interval-pairs-i/animation.html)**

### Bài toán hỏi gì

Cho tối đa 100 đoạn đóng trên trục số, đếm số cặp đoạn có ít nhất một điểm chung (chạm nhau ở đầu mút cũng tính).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countIntersectingIntervals(intervals: int[][]) → int`

```text
intervals = [[1, 2], [2, 3], [3, 4]]
→ 2

intervals = [[1, 5], [2, 4], [3, 6]]
→ 3

intervals = [[1, 2], [3, 4], [5, 6]]
→ 0
```

### Giải thích ví dụ

Đoạn `[1, 2]` và `[2, 3]` chung điểm 2, đoạn `[2, 3]` và `[3, 4]` chung điểm 3, nên cả hai cặp đều được tính. Còn `[1, 2]` và `[3, 4]` không có điểm chung. Kết quả là 2.

### Giới hạn

- `2 ≤ n = intervals.length ≤ 100`
- `intervals[i] = [start_i, end_i]`
- `0 ≤ start_i ≤ end_i ≤ 100`

### Cách nghĩ

- Với n ≤ 100, chỉ có tối đa 4950 cặp: **thử mọi cặp** là đủ nhanh. Phần đáng học là cách kiểm tra hai đoạn giao nhau cho gọn và đúng.
- **Câu hỏi đúng:** khi nào hai đoạn `[a, b]` và `[c, d]` có điểm chung? Phần giao (nếu có) là `[max(a, c), min(b, d)]`. Phần giao khác rỗng khi và chỉ khi `max(a, c) ≤ min(b, d)`.
- Một công thức duy nhất bao trùm mọi trường hợp: lồng nhau, chồng một phần, chạm đầu mút, không thứ tự trước sau. Không cần tách nhiều nhánh `if`.
- Dấu `≤` (không phải `<`) là vì đoạn **đóng**: chạm nhau tại một điểm vẫn tính là giao.

### Kiến thức cần có trước

- Đoạn đóng và phần giao của hai đoạn.
- Hai vòng lặp lồng nhau duyệt mọi cặp `i < j`.

### Ý tưởng và sơ đồ

Kiểm tra một cặp:

```mermaid
flowchart TD
    A["Hai đoạn [a, b] và [c, d]"] --> B["lo = max(a, c), hi = min(b, d)"]
    B --> Q{"lo ≤ hi ?"}
    Q -- "Có" --> Y(["Giao nhau: đếm"])
    Q -- "Không" --> N(["Rời nhau"])
```

Với `[[1, 2], [2, 3], [3, 4]]`: cặp đầu có `lo = hi = 2`, cặp thứ hai `lo = hi = 3` (chạm nhau), còn `[1, 2]` và `[3, 4]` có `lo = 3 > hi = 2` nên rời nhau. Đáp án 2.

### Các bước giải

1. Duyệt mọi cặp `i < j`.
2. Nếu `max(start_i, start_j) ≤ min(end_i, end_j)` thì tăng biến đếm.
3. Trả về biến đếm.

### Độ phức tạp

- **Thời gian:** O(n²), tối đa khoảng 5000 phép kiểm tra.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Công thức **giao hai đoạn**: `[max của đầu, min của cuối]`, khác rỗng khi đầu ≤ cuối. Dùng lại được ở rất nhiều bài về khoảng.
- Đoạn đóng dùng `≤`, đoạn nửa mở `[a, b)` dùng `<`: đọc đề kỹ chỗ này.
- Khi giới hạn nhỏ, lời giải trực tiếp là lựa chọn tốt; phiên bản giới hạn lớn cần ý tưởng khác (đếm phần bù).

### Bài nâng cao gợi ý

- [4057. Number of Intersecting Interval Pairs II](#p4057): cùng câu hỏi với 10^5 đoạn, đếm cặp rời nhau bằng sắp xếp và tìm kiếm nhị phân.
- [986. Interval List Intersections](02-hai-con-tro.md#p0986): dùng đúng công thức giao hai đoạn để liệt kê phần giao của hai danh sách.
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp các đoạn chồng nhau sau khi sắp xếp theo đầu mút trái.

### Bài liên quan (cùng tag)

- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Enumeration, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Sorting)

---

## <a id="p4057"></a>4057. Number of Intersecting Interval Pairs II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/) · [Lời giải 4 ngôn ngữ](../../medium/4057-number-of-intersecting-interval-pairs-ii/) · **[▶ Xem hoạt hình](../../medium/4057-number-of-intersecting-interval-pairs-ii/animation.html)**

### Bài toán hỏi gì

Giống phần I: đếm số cặp đoạn đóng có điểm chung (chạm nhau cũng tính), nhưng có tới 10^5 đoạn nên không thể thử mọi cặp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countIntersectingIntervals(intervals: int[][]) → int`

```text
intervals = [[1, 2], [2, 3], [3, 4]]
→ 2

intervals = [[1, 5], [2, 4], [3, 6]]
→ 3

intervals = [[1, 2], [3, 4], [5, 6]]
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, cả ba đoạn `[1, 5]`, `[2, 4]`, `[3, 6]` đều chứa điểm 3, nên hai đoạn bất kỳ đều có điểm chung. Ba đoạn tạo thành 3 cặp, tất cả đều được tính.

### Giới hạn

- `2 ≤ n = intervals.length ≤ 10⁵`
- `intervals[i] = [start_i, end_i]`
- `0 ≤ start_i ≤ end_i ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp như phần I, khoảng 5·10^9 phép: quá chậm.
- **Đếm phần bù:** "giao nhau" có nhiều hình dạng (lồng, chồng, chạm), nhưng "rời nhau" chỉ có một: **một đoạn kết thúc trước khi đoạn kia bắt đầu** (`end_x < start_y`). Đếm cặp rời nhau rồi lấy tổng số cặp `n(n-1)/2` trừ đi.
- **Đếm mỗi cặp rời nhau đúng một lần:** trong cặp rời nhau, đúng một đoạn kết thúc trước. Cho mỗi đoạn `x` đếm các đoạn `y` có `start_y > end_x`; cặp chỉ được đếm từ phía đoạn kết thúc trước. Đoạn `x` không tự đếm chính nó vì `start_x ≤ end_x`.
- "Có bao nhiêu điểm đầu lớn hơn `e`?" trên mảng điểm đầu đã sắp xếp chỉ là một lần **tìm kiếm nhị phân** (upper bound).

### Kiến thức cần có trước

- Công thức giao hai đoạn ([4056. Number of Intersecting Interval Pairs I](#p4056)).
- Sắp xếp và tìm kiếm nhị phân upper bound.
- Tư duy đếm phần bù: tổng trừ phần không thỏa.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Tổng số cặp: n(n-1)/2"] --> C["Đáp án = tổng - rời nhau"]
    B["Sắp xếp các điểm đầu"] --> D["Với mỗi đoạn có cuối e:<br/>đếm điểm đầu > e"]
    D --> E["rời nhau = tổng các số đếm"]
    E --> C
```

Ví dụ `[[1, 2], [2, 3], [3, 4]]`, điểm đầu sắp xếp `[1, 2, 3]`:

```mermaid
flowchart LR
    X1["[1, 2]: đầu > 2 → {3}<br/>1 cặp rời"] --> S["rời nhau = 1"]
    X2["[2, 3]: đầu > 3 → không có"] --> S
    X3["[3, 4]: đầu > 4 → không có"] --> S
    S --> R(["3 - 1 = 2"])
```

Cặp rời nhau duy nhất `([1, 2], [3, 4])` được đếm từ phía `[1, 2]`, đoạn kết thúc trước.

### Các bước giải

1. Lấy mảng các điểm đầu và sắp xếp.
2. Với mỗi đoạn có điểm cuối `e`, cộng `n - upper_bound(starts, e)` vào `disjoint`.
3. Trả về `n(n-1)/2 - disjoint` (64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và n lần tìm kiếm nhị phân.
- **Bộ nhớ:** O(n) cho mảng điểm đầu.

### Sau bài này bạn nên biết

- Khi điều kiện "thỏa" có nhiều dạng mà điều kiện "không thỏa" chỉ có một dạng, hãy **đếm phần bù**.
- Đếm cặp không thứ tự cần cách gán mỗi cặp cho đúng một phần tử (ở đây: đoạn kết thúc trước) để không đếm trùng.
- Với 10^5 đoạn, số cặp tới khoảng 5·10^9: cần kiểu 64 bit.

### Bài nâng cao gợi ý

- [4056. Number of Intersecting Interval Pairs I](#p4056): phiên bản nhỏ, thử mọi cặp.
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251): đếm đoạn chứa một điểm bằng hai mảng đầu/cuối đã sắp xếp và tìm kiếm nhị phân.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): tham lam theo điểm cuối để giữ nhiều đoạn rời nhau nhất.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](#p0378) (Array, Binary Search, Sorting)
- [436. Find Right Interval](#p0436) (Array, Binary Search, Sorting)
