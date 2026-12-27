# Chương 18. Mảng cộng dồn, cây Fenwick và cây phân đoạn

Rất nhiều câu hỏi trên mảng có dạng "tổng (hoặc số lượng) của đoạn từ `i` đến `j` là bao nhiêu?". Cộng lại từng phần tử mỗi lần hỏi tốn O(n). Chương này trình bày hai công cụ để trả lời nhanh hơn: **mảng cộng dồn** (prefix sum) khi dữ liệu không đổi, và **cây Fenwick** (Binary Indexed Tree) khi dữ liệu vừa bị hỏi vừa bị sửa.

Ý tưởng chung: **tính trước một ít thông tin trung gian** để mỗi câu hỏi chỉ cần ghép vài con số. Mảng cộng dồn ghép đúng hai số. Cây Fenwick ghép O(log n) số, đổi lại cho phép sửa một phần tử cũng trong O(log n).

## Kiến thức nền

- **Mảng cộng dồn:** `P[0] = 0`, `P[i+1] = P[i] + a[i]`. Tổng đoạn `[i, j]` bằng `P[j+1] - P[i]`. Dùng thêm một phần tử đầu bằng 0 giúp không phải xét riêng trường hợp `i = 0` ([303. Range Sum Query - Immutable](#p0303)).
- **Cộng dồn hai chiều và bao hàm loại trừ:** tổng hình chữ nhật = toàn khối trừ hai dải rồi cộng lại góc bị trừ hai lần ([304. Range Sum Query 2D - Immutable](#p0304)).
- **Bit thấp nhất `i & -i`:** cây Fenwick dùng nó để biết mỗi ô phụ trách bao nhiêu phần tử, nhảy lên khi cập nhật và nhảy xuống khi tính tổng.
- **Nén giá trị:** khi giá trị lớn hoặc âm, sắp xếp các giá trị khác nhau rồi thay mỗi giá trị bằng thứ hạng của nó, để dùng làm chỉ số trong cây Fenwick ([315. Count of Smaller Numbers After Self](#p0315)).
- **Cây phân đoạn (segment tree):** mỗi nút giữ thông tin (tổng, lớn nhất...) của một đoạn, hai con chia đôi đoạn đó. Hỏi và sửa một đoạn đều O(log n). Khi cần gán cả một đoạn, dùng thêm nhãn "lười" (lazy) để chỉ đẩy xuống khi thật sự cần ([699. Falling Squares](#p0699)).
- **Trộn trong merge sort để đếm cặp:** khi hai nửa đã có thứ tự, có thể đếm các cặp (một bên trái, một bên phải) thỏa điều kiện bằng hai con trỏ ([327. Count of Range Sum](#p0327)).

## Các mẫu tư duy thường gặp

1. **Biến tổng đoạn thành hiệu hai tiền tố:** mọi câu hỏi về đoạn quy về câu hỏi về hai điểm ([303. Range Sum Query - Immutable](#p0303), [304. Range Sum Query 2D - Immutable](#p0304)).
2. **Có sửa thì dùng Fenwick:** cập nhật một điểm và hỏi tổng tiền tố, cả hai O(log n) ([307. Range Sum Query - Mutable](#p0307)).
3. **Đếm "bao nhiêu phần tử đứng sau và nhỏ hơn":** duyệt từ phải sang trái, hỏi cây Fenwick số giá trị nhỏ hơn đã thấy, rồi thêm phần tử hiện tại vào cây ([315. Count of Smaller Numbers After Self](#p0315)).
4. **Đếm đoạn có tổng trong khoảng:** đổi sang tiền tố, rồi đếm các cặp `P[j] - P[i]` nằm trong `[lower, upper]` bằng merge sort hoặc Fenwick ([327. Count of Range Sum](#p0327)).
5. **Tiền tố kết hợp bảng băm:** đếm đoạn có tổng đúng bằng k bằng cách ghi số lần mỗi tổng tiền tố đã xuất hiện ([560. Subarray Sum Equals K](#p0560)).
6. **Cần lớn nhất hoặc gán cả đoạn thì dùng cây phân đoạn:** Fenwick chỉ hợp với phép có nghịch đảo như cộng. Với "lớn nhất trên đoạn" kèm "gán đoạn", cây phân đoạn có nhãn lười là công cụ tự nhiên, thường đi cùng nén tọa độ ([699. Falling Squares](#p0699)).

```mermaid
flowchart TD
  A{"Câu hỏi về tổng hoặc<br/>số lượng trên một đoạn"} --> B{"Mảng có bị sửa<br/>giữa các câu hỏi?"}
  B -- "Không" --> C["Mảng cộng dồn,<br/>mỗi câu hỏi O(1)"]
  B -- "Có, sửa từng điểm" --> D["Cây Fenwick,<br/>sửa và hỏi O(log n)"]
  A --> E{"Cần đếm cặp i < j<br/>thỏa điều kiện?"}
  E -- "So sánh giá trị" --> F["Nén giá trị + Fenwick,<br/>duyệt một chiều"]
  E -- "So sánh tổng tiền tố" --> G["Merge sort trên mảng tiền tố,<br/>đếm khi trộn"]
  B -- "Có, sửa cả đoạn<br/>hoặc hỏi lớn nhất" --> H["Cây phân đoạn<br/>có nhãn lười"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 303 | [Range Sum Query - Immutable](#p0303) · [▶ Hoạt hình](../../easy/0303-range-sum-query-immutable/animation.html) | Dễ | Prefix sums; a range is a difference of two prefixes |
| 304 | [Range Sum Query 2D - Immutable](#p0304) · [▶ Hoạt hình](../../medium/0304-range-sum-query-2d-immutable/animation.html) | Trung bình | 2D prefix sums with inclusion-exclusion |
| 307 | [Range Sum Query - Mutable](#p0307) · [▶ Hoạt hình](../../medium/0307-range-sum-query-mutable/animation.html) | Trung bình | Fenwick tree (binary indexed tree) for point update and prefix sum |
| 315 | [Count of Smaller Numbers After Self](#p0315) · [▶ Hoạt hình](../../hard/0315-count-of-smaller-numbers-after-self/animation.html) | Khó | Right-to-left scan with a Fenwick tree over compressed values |
| 327 | [Count of Range Sum](#p0327) · [▶ Hoạt hình](../../hard/0327-count-of-range-sum/animation.html) | Khó | Merge sort on prefix sums, counting across halves |
| 523 | [Continuous Subarray Sum](#p0523) · [▶ Hoạt hình](../../medium/0523-continuous-subarray-sum/animation.html) | Trung bình | Prefix sums modulo k with the earliest index per remainder |
| 525 | [Contiguous Array](#p0525) · [▶ Hoạt hình](../../medium/0525-contiguous-array/animation.html) | Trung bình | Map 0 to -1, earliest index of each prefix sum |
| 560 | [Subarray Sum Equals K](#p0560) · [▶ Hoạt hình](../../medium/0560-subarray-sum-equals-k/animation.html) | Trung bình | Prefix sum with a hash map of counts |
| 699 | [Falling Squares](#p0699) · [▶ Hoạt hình](../../hard/0699-falling-squares/animation.html) | Khó | Coordinate compression + segment tree with range assign / range max |
| 724 | [Find Pivot Index](#p0724) · [▶ Hoạt hình](../../easy/0724-find-pivot-index/animation.html) | Dễ | Prefix sum against the total |
| 732 | [My Calendar III](#p0732) · [▶ Hoạt hình](../../hard/0732-my-calendar-iii/animation.html) | Khó | Sweep line over a sorted map of +1/-1 events |
| 798 | [Smallest Rotation with Highest Score](#p0798) · [▶ Hoạt hình](../../hard/0798-smallest-rotation-with-highest-score/animation.html) | Khó | Difference array over rotations (each element scores on a cyclic range of k) |
| 848 | [Shifting Letters](#p0848) · [▶ Hoạt hình](../../medium/0848-shifting-letters/animation.html) | Trung bình | Suffix sum of shifts, kept modulo 26 |
| 850 | [Rectangle Area II](#p0850) · [▶ Hoạt hình](../../hard/0850-rectangle-area-ii/animation.html) | Khó | Sweep line over x with coordinate-compressed y coverage counts |
| 915 | [Partition Array into Disjoint Intervals](#p0915) · [▶ Hoạt hình](../../medium/0915-partition-array-into-disjoint-intervals/animation.html) | Trung bình | One pass tracking left-part max and running max |
| 974 | [Subarray Sums Divisible by K](#p0974) · [▶ Hoạt hình](../../medium/0974-subarray-sums-divisible-by-k/animation.html) | Trung bình | Prefix sums counted by remainder mod k |
| 1074 | [Number of Submatrices That Sum to Target](#p1074) · [▶ Hoạt hình](../../hard/1074-number-of-submatrices-that-sum-to-target/animation.html) | Khó | Fix a row band, then count 1D subarray sums with prefix sums and a hash map |
| 1094 | [Car Pooling](#p1094) · [▶ Hoạt hình](../../medium/1094-car-pooling/animation.html) | Trung bình | Difference array over positions, then a running prefix sum |
| 1109 | [Corporate Flight Bookings](#p1109) · [▶ Hoạt hình](../../medium/1109-corporate-flight-bookings/animation.html) | Trung bình | Difference array, then a running prefix sum |
| 1124 | [Longest Well-Performing Interval](#p1124) · [▶ Hoạt hình](../../medium/1124-longest-well-performing-interval/animation.html) | Trung bình | +1/-1 prefix sums with a map of first occurrences |
| 1157 | [Online Majority Element In Subarray](#p1157) · [▶ Hoạt hình](../../hard/1157-online-majority-element-in-subarray/animation.html) | Khó | Segment tree of Boyer-Moore votes + binary search on positions |
| 1292 | [Maximum Side Length of a Square with Sum Less than or Equal to Threshold](#p1292) · [▶ Hoạt hình](../../medium/1292-maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/animation.html) | Trung bình | 2D prefix sums, grow the best side by one |
| 1310 | [XOR Queries of a Subarray](#p1310) · [▶ Hoạt hình](../../medium/1310-xor-queries-of-a-subarray/animation.html) | Trung bình | Prefix XOR: range XOR = prefix[r+1] ^ prefix[l] |
| 1314 | [Matrix Block Sum](#p1314) · [▶ Hoạt hình](../../medium/1314-matrix-block-sum/animation.html) | Trung bình | 2D prefix sums with clamped rectangle bounds |
| 1371 | [Find the Longest Substring Containing Vowels in Even Counts](#p1371) · [▶ Hoạt hình](../../medium/1371-find-the-longest-substring-containing-vowels-in-even-counts/animation.html) | Trung bình | Prefix parity bitmask with first-occurrence table |
| 1395 | [Count Number of Teams](#p1395) · [▶ Hoạt hình](../../medium/1395-count-number-of-teams/animation.html) | Trung bình | Fix the middle element and count both sides |
| 1409 | [Queries on a Permutation With Key](#p1409) · [▶ Hoạt hình](../../medium/1409-queries-on-a-permutation-with-key/animation.html) | Trung bình | Fenwick tree over slots with free space reserved at the front |
| 1413 | [Minimum Value to Get Positive Step by Step Sum](#p1413) · [▶ Hoạt hình](../../easy/1413-minimum-value-to-get-positive-step-by-step-sum/animation.html) | Dễ | Minimum prefix sum |
| 1524 | [Number of Sub-arrays With Odd Sum](#p1524) · [▶ Hoạt hình](../../medium/1524-number-of-sub-arrays-with-odd-sum/animation.html) | Trung bình | Count prefix sums by parity |
| 1546 | [Maximum Number of Non-Overlapping Subarrays With Sum Equals Target](#p1546) · [▶ Hoạt hình](../../medium/1546-maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/animation.html) | Trung bình | Greedy earliest end with a resettable prefix-sum set |
| 1577 | [Number of Ways Where Square of Number Is Equal to Product of Two Numbers](#p1577) · [▶ Hoạt hình](../../medium/1577-number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/animation.html) | Trung bình | Frequency map of the other array, pair counting |
| 1589 | [Maximum Sum Obtained of Any Permutation](#p1589) · [▶ Hoạt hình](../../medium/1589-maximum-sum-obtained-of-any-permutation/animation.html) | Trung bình | Difference array for index frequencies, then pair sorted values with sorted frequencies |
| 1590 | [Make Sum Divisible by P](#p1590) · [▶ Hoạt hình](../../medium/1590-make-sum-divisible-by-p/animation.html) | Trung bình | Prefix remainders in a hash map (latest index per remainder) |
| 1649 | [Create Sorted Array through Instructions](#p1649) · [▶ Hoạt hình](../../hard/1649-create-sorted-array-through-instructions/animation.html) | Khó | Fenwick tree counting smaller and larger values |
| 1664 | [Ways to Make a Fair Array](#p1664) · [▶ Hoạt hình](../../medium/1664-ways-to-make-a-fair-array/animation.html) | Trung bình | Prefix sums by index parity; suffix parity flips |
| 1685 | [Sum of Absolute Differences in a Sorted Array](#p1685) · [▶ Hoạt hình](../../medium/1685-sum-of-absolute-differences-in-a-sorted-array/animation.html) | Trung bình | Prefix sums on a sorted array |
| 1712 | [Ways to Split Array Into Three Subarrays](#p1712) · [▶ Hoạt hình](../../medium/1712-ways-to-split-array-into-three-subarrays/animation.html) | Trung bình | Prefix sums with two monotonic pointers bounding the second cut |
| 1737 | [Change Minimum Characters to Satisfy One of Three Conditions](#p1737) · [▶ Hoạt hình](../../medium/1737-change-minimum-characters-to-satisfy-one-of-three-conditions/animation.html) | Trung bình | Letter counts with prefix sums over every split letter |
| 1744 | [Can You Eat Your Favorite Candy on Your Favorite Day?](#p1744) · [▶ Hoạt hình](../../medium/1744-can-you-eat-your-favorite-candy-on-your-favorite-day/animation.html) | Trung bình | Prefix sums and interval overlap |
| 1749 | [Maximum Absolute Sum of Any Subarray](#p1749) · [▶ Hoạt hình](../../medium/1749-maximum-absolute-sum-of-any-subarray/animation.html) | Trung bình | Prefix sums: largest prefix minus smallest prefix |
| 1769 | [Minimum Number of Operations to Move All Balls to Each Box](#p1769) · [▶ Hoạt hình](../../medium/1769-minimum-number-of-operations-to-move-all-balls-to-each-box/animation.html) | Trung bình | Two sweeps carrying ball count and running cost |
| 1854 | [Maximum Population Year](#p1854) · [▶ Hoạt hình](../../easy/1854-maximum-population-year/animation.html) | Dễ | Difference array over years |
| 1862 | [Sum of Floored Pairs](#p1862) · [▶ Hoạt hình](../../hard/1862-sum-of-floored-pairs/animation.html) | Khó | Counting with prefix sums over multiples |
| 1893 | [Check if All the Integers in a Range Are Covered](#p1893) · [▶ Hoạt hình](../../easy/1893-check-if-all-the-integers-in-a-range-are-covered/animation.html) | Dễ | Difference array with a running prefix sum |
| 1906 | [Minimum Absolute Difference Queries](#p1906) · [▶ Hoạt hình](../../medium/1906-minimum-absolute-difference-queries/animation.html) | Trung bình | Prefix counts per value over a small value range |
| 1943 | [Describe the Painting](#p1943) · [▶ Hoạt hình](../../medium/1943-describe-the-painting/animation.html) | Trung bình | Sweep line over a difference map, keeping every endpoint as a boundary |
| 1991 | [Find the Middle Index in Array](#p1991) · [▶ Hoạt hình](../../easy/1991-find-the-middle-index-in-array/animation.html) | Dễ | Running prefix sum compared with total minus prefix |
| 2012 | [Sum of Beauty in the Array](#p2012) · [▶ Hoạt hình](../../medium/2012-sum-of-beauty-in-the-array/animation.html) | Trung bình | Prefix maximum and suffix minimum arrays |
| 2025 | [Maximum Number of Ways to Partition an Array](#p2025) · [▶ Hoạt hình](../../hard/2025-maximum-number-of-ways-to-partition-an-array/animation.html) | Khó | Prefix-sum gaps in two hash maps, split by the changed index |
| 2055 | [Plates Between Candles](#p2055) · [▶ Hoạt hình](../../medium/2055-plates-between-candles/animation.html) | Trung bình | Prefix sums plus nearest-candle arrays |
| 2100 | [Find Good Days to Rob the Bank](#p2100) · [▶ Hoạt hình](../../medium/2100-find-good-days-to-rob-the-bank/animation.html) | Trung bình | Run lengths from both sides (prefix/suffix DP) |
| 2148 | [Count Elements With Strictly Smaller and Greater Elements](#p2148) · [▶ Hoạt hình](../../easy/2148-count-elements-with-strictly-smaller-and-greater-elements/animation.html) | Dễ | Count values strictly between the minimum and maximum |
| 2155 | [All Divisions With the Highest Score of a Binary Array](#p2155) · [▶ Hoạt hình](../../medium/2155-all-divisions-with-the-highest-score-of-a-binary-array/animation.html) | Trung bình | Running score updated one split at a time |
| 2179 | [Count Good Triplets in an Array](#p2179) · [▶ Hoạt hình](../../hard/2179-count-good-triplets-in-an-array/animation.html) | Khó | Fix the middle element, count both sides with a Fenwick tree |
| 2213 | [Longest Substring of One Repeating Character](#p2213) · [▶ Hoạt hình](../../hard/2213-longest-substring-of-one-repeating-character/animation.html) | Khó | Segment tree storing prefix, suffix and best run per node |
| 2250 | [Count Number of Rectangles Containing Each Point](#p2250) · [▶ Hoạt hình](../../medium/2250-count-number-of-rectangles-containing-each-point/animation.html) | Trung bình | Bucket rectangles by height; binary search sorted lengths per bucket |
| 2251 | [Number of Flowers in Full Bloom](#p2251) · [▶ Hoạt hình](../../hard/2251-number-of-flowers-in-full-bloom/animation.html) | Khó | Sort starts and ends separately; started minus finished via binary search |
| 2256 | [Minimum Average Difference](#p2256) · [▶ Hoạt hình](../../medium/2256-minimum-average-difference/animation.html) | Trung bình | Running prefix sum against the total |
| 2270 | [Number of Ways to Split Array](#p2270) · [▶ Hoạt hình](../../medium/2270-number-of-ways-to-split-array/animation.html) | Trung bình | Running prefix sum against the total |
| 2286 | [Booking Concert Tickets in Groups](#p2286) · [▶ Hoạt hình](../../hard/2286-booking-concert-tickets-in-groups/animation.html) | Khó | Segment tree of max and sum of free seats per row, with a first-non-full-row pointer |
| 2381 | [Shifting Letters II](#p2381) · [▶ Hoạt hình](../../medium/2381-shifting-letters-ii/animation.html) | Trung bình | Difference array of range shifts, then prefix sum |
| 2382 | [Maximum Segment Sum After Removals](#p2382) · [▶ Hoạt hình](../../hard/2382-maximum-segment-sum-after-removals/animation.html) | Khó | Reverse the removals and merge segments with union-find |
| 2391 | [Minimum Amount of Time to Collect Garbage](#p2391) · [▶ Hoạt hình](../../medium/2391-minimum-amount-of-time-to-collect-garbage/animation.html) | Trung bình | Count units plus prefix travel to each kind's last house |
| 2407 | [Longest Increasing Subsequence II](#p2407) · [▶ Hoạt hình](../../hard/2407-longest-increasing-subsequence-ii/animation.html) | Khó | DP over values with a max segment tree |
| 2426 | [Number of Pairs Satisfying Inequality](#p2426) · [▶ Hoạt hình](../../hard/2426-number-of-pairs-satisfying-inequality/animation.html) | Khó | Rewrite as d[i] <= d[j] + diff, count with a Fenwick tree |
| 2438 | [Range Product Queries of Powers](#p2438) · [▶ Hoạt hình](../../medium/2438-range-product-queries-of-powers/animation.html) | Trung bình | Prefix sums of exponents of the set bits |
| 2483 | [Minimum Penalty for a Shop](#p2483) · [▶ Hoạt hình](../../medium/2483-minimum-penalty-for-a-shop/animation.html) | Trung bình | One-pass running balance (prefix sum of +1/-1) |
| 2536 | [Increment Submatrices by One](#p2536) · [▶ Hoạt hình](../../medium/2536-increment-submatrices-by-one/animation.html) | Trung bình | 2D difference array plus 2D prefix sum |
| 2559 | [Count Vowel Strings in Ranges](#p2559) · [▶ Hoạt hình](../../medium/2559-count-vowel-strings-in-ranges/animation.html) | Trung bình | Prefix sum over a 0/1 flag |
| 2569 | [Handling Sum Queries After Update](#p2569) · [▶ Hoạt hình](../../hard/2569-handling-sum-queries-after-update/animation.html) | Khó | Segment tree with lazy range flip counting ones |
| 2574 | [Left and Right Sum Differences](#p2574) · [▶ Hoạt hình](../../easy/2574-left-and-right-sum-differences/animation.html) | Dễ | Running left sum and remaining right sum |
| 2588 | [Count the Number of Beautiful Subarrays](#p2588) · [▶ Hoạt hình](../../medium/2588-count-the-number-of-beautiful-subarrays/animation.html) | Trung bình | Prefix XOR with a hash map of counts |
| 2615 | [Sum of Distances](#p2615) · [▶ Hoạt hình](../../medium/2615-sum-of-distances/animation.html) | Trung bình | Group indices by value, prefix sums of indices |
| 2640 | [Find the Score of All Prefixes of an Array](#p2640) · [▶ Hoạt hình](../../medium/2640-find-the-score-of-all-prefixes-of-an-array/animation.html) | Trung bình | Running prefix maximum and running sum |
| 2659 | [Make Array Empty](#p2659) · [▶ Hoạt hình](../../hard/2659-make-array-empty/animation.html) | Khó | Sort positions by value; count wrap-arounds |
| 2681 | [Power of Heroes](#p2681) · [▶ Hoạt hình](../../hard/2681-power-of-heroes/animation.html) | Khó | Sort, fix the maximum, running weighted sum of minima |
| 2772 | [Apply Operations to Make All Array Elements Equal to Zero](#p2772) · [▶ Hoạt hình](../../medium/2772-apply-operations-to-make-all-array-elements-equal-to-zero/animation.html) | Trung bình | Greedy with a difference array |
| 2817 | [Minimum Absolute Difference Between Elements With Constraint](#p2817) · [▶ Hoạt hình](../../medium/2817-minimum-absolute-difference-between-elements-with-constraint/animation.html) | Trung bình | Ordered set (Fenwick tree over ranks) with predecessor/successor queries |
| 2845 | [Count of Interesting Subarrays](#p2845) · [▶ Hoạt hình](../../medium/2845-count-of-interesting-subarrays/animation.html) | Trung bình | Prefix count modulo with a hash map |
| 2873 | [Maximum Value of an Ordered Triplet I](#p2873) · [▶ Hoạt hình](../../easy/2873-maximum-value-of-an-ordered-triplet-i/animation.html) | Dễ | One pass tracking best prefix max and best difference |
| 2874 | [Maximum Value of an Ordered Triplet II](#p2874) · [▶ Hoạt hình](../../medium/2874-maximum-value-of-an-ordered-triplet-ii/animation.html) | Trung bình | One pass tracking best prefix max and best difference |
| 2909 | [Minimum Sum of Mountain Triplets II](#p2909) · [▶ Hoạt hình](../../medium/2909-minimum-sum-of-mountain-triplets-ii/animation.html) | Trung bình | Prefix and suffix minimums around each peak |
| 2913 | [Subarrays Distinct Element Sum of Squares I](#p2913) · [▶ Hoạt hình](../../easy/2913-subarrays-distinct-element-sum-of-squares-i/animation.html) | Dễ | Brute force over all subarrays with a set |
| 2916 | [Subarrays Distinct Element Sum of Squares II](#p2916) · [▶ Hoạt hình](../../hard/2916-subarrays-distinct-element-sum-of-squares-ii/animation.html) | Khó | Sweep the right end with range-add range-sum Fenwick trees |
| 2926 | [Maximum Balanced Subsequence Sum](#p2926) · [▶ Hoạt hình](../../hard/2926-maximum-balanced-subsequence-sum/animation.html) | Khó | DP on nums[i] - i with a Fenwick tree of prefix maxima |
| 3026 | [Maximum Good Subarray Sum](#p3026) · [▶ Hoạt hình](../../medium/3026-maximum-good-subarray-sum/animation.html) | Trung bình | Prefix sums with a hash map of the smallest prefix before each value |
| 3070 | [Count Submatrices with Top-Left Element and Sum Less Than k](#p3070) · [▶ Hoạt hình](../../medium/3070-count-submatrices-with-top-left-element-and-sum-less-than-k/animation.html) | Trung bình | Running column sums over prefix rectangles |
| 3072 | [Distribute Elements Into Two Arrays II](#p3072) · [▶ Hoạt hình](../../hard/3072-distribute-elements-into-two-arrays-ii/animation.html) | Khó | Simulation with Fenwick trees over compressed values |
| 3096 | [Minimum Levels to Gain More Points](#p3096) · [▶ Hoạt hình](../../medium/3096-minimum-levels-to-gain-more-points/animation.html) | Trung bình | Prefix sum against the total |
| 3152 | [Special Array II](#p3152) · [▶ Hoạt hình](../../medium/3152-special-array-ii/animation.html) | Trung bình | Prefix count of same-parity neighbours |
| 3161 | [Block Placement Queries](#p3161) · [▶ Hoạt hình](../../hard/3161-block-placement-queries/animation.html) | Khó | Offline reverse with max segment tree and union-find |
| 3169 | [Count Days Without Meetings](#p3169) · [▶ Hoạt hình](../../medium/3169-count-days-without-meetings/animation.html) | Trung bình | Sort and merge intervals |
| 3187 | [Peaks in Array](#p3187) · [▶ Hoạt hình](../../hard/3187-peaks-in-array/animation.html) | Khó | Fenwick tree over peak flags |
| 3212 | [Count Submatrices With Equal Frequency of X and Y](#p3212) · [▶ Hoạt hình](../../medium/3212-count-submatrices-with-equal-frequency-of-x-and-y/animation.html) | Trung bình | 2D prefix sums of X minus Y and of X |
| 3245 | [Alternating Groups III](#p3245) · [▶ Hoạt hình](../../hard/3245-alternating-groups-iii/animation.html) | Khó | Fenwick trees over break positions and over run lengths |
| 3354 | [Make Array Elements Equal to Zero](#p3354) · [▶ Hoạt hình](../../easy/3354-make-array-elements-equal-to-zero/animation.html) | Dễ | Prefix sums: compare the totals on both sides of each zero |
| 3355 | [Zero Array Transformation I](#p3355) · [▶ Hoạt hình](../../medium/3355-zero-array-transformation-i/animation.html) | Trung bình | Difference array of query coverage |
| 3361 | [Shift Distance Between Two Strings](#p3361) · [▶ Hoạt hình](../../medium/3361-shift-distance-between-two-strings/animation.html) | Trung bình | Circular prefix sums of shift costs |
| 3381 | [Maximum Subarray Sum With Length Divisible by K](#p3381) · [▶ Hoạt hình](../../medium/3381-maximum-subarray-sum-with-length-divisible-by-k/animation.html) | Trung bình | Prefix sums with minimum per index remainder |
| 3427 | [Sum of Variable Length Subarrays](#p3427) · [▶ Hoạt hình](../../easy/3427-sum-of-variable-length-subarrays/animation.html) | Dễ | Prefix sums |
| 3432 | [Count Partitions with Even Sum Difference](#p3432) · [▶ Hoạt hình](../../easy/3432-count-partitions-with-even-sum-difference/animation.html) | Dễ | Parity of the total sum |
| 3454 | [Separate Squares II](#p3454) · [▶ Hoạt hình](../../hard/3454-separate-squares-ii/animation.html) | Khó | Sweep line with a segment tree over x, then interpolate inside one strip |
| 3477 | [Fruits Into Baskets II](#p3477) · [▶ Hoạt hình](../../easy/3477-fruits-into-baskets-ii/animation.html) | Dễ | Simulation with a used-basket scan |
| 3479 | [Fruits Into Baskets III](#p3479) · [▶ Hoạt hình](../../medium/3479-fruits-into-baskets-iii/animation.html) | Trung bình | Max segment tree descent for leftmost fit |
| 3480 | [Maximize Subarrays After Removing One Conflicting Pair](#p3480) · [▶ Hoạt hình](../../hard/3480-maximize-subarrays-after-removing-one-conflicting-pair/animation.html) | Khó | Sweep right ends tracking two largest left bounds |
| 3501 | [Maximize Active Section with Trade II](#p3501) · [▶ Hoạt hình](../../hard/3501-maximize-active-section-with-trade-ii/animation.html) | Khó | Zero runs + binary search + sparse table on adjacent pair sums |
| 3515 | [Shortest Path in a Weighted Tree](#p3515) · [▶ Hoạt hình](../../hard/3515-shortest-path-in-a-weighted-tree/animation.html) | Khó | Euler tour + Fenwick tree (range add, point query) |
| 3525 | [Find X Value of Array II](#p3525) · [▶ Hoạt hình](../../hard/3525-find-x-value-of-array-ii/animation.html) | Khó | Segment tree storing prefix-product remainder counts |
| 3569 | [Maximize Count of Distinct Primes After Split](#p3569) · [▶ Hoạt hình](../../hard/3569-maximize-count-of-distinct-primes-after-split/animation.html) | Khó | Segment tree with range add over split points, lazy heaps per prime |
| 3624 | [Number of Integers With Popcount-Depth Equal to K II](#p3624) · [▶ Hoạt hình](../../hard/3624-number-of-integers-with-popcount-depth-equal-to-k-ii/animation.html) | Khó | Precomputed depths + one Fenwick tree per depth |
| 3653 | [XOR After Range Multiplication Queries I](#p3653) · [▶ Hoạt hình](../../medium/3653-xor-after-range-multiplication-queries-i/animation.html) | Trung bình | Direct simulation |
| 3655 | [XOR After Range Multiplication Queries II](#p3655) · [▶ Hoạt hình](../../hard/3655-xor-after-range-multiplication-queries-ii/animation.html) | Khó | Square-root decomposition with multiplicative difference arrays |
| 3671 | [Sum of Beautiful Subsequences](#p3671) · [▶ Hoạt hình](../../hard/3671-sum-of-beautiful-subsequences/animation.html) | Khó | Count per divisor with a Fenwick tree, then inclusion-exclusion over multiples |
| 3691 | [Maximum Total Subarray Value II](#p3691) · [▶ Hoạt hình](../../hard/3691-maximum-total-subarray-value-ii/animation.html) | Khó | Max-heap over sorted lists per left end with sparse tables |
| 3719 | [Longest Balanced Subarray I](#p3719) · [▶ Hoạt hình](../../medium/3719-longest-balanced-subarray-i/animation.html) | Trung bình | Enumerate start with distinct-value sets |
| 3721 | [Longest Balanced Subarray II](#p3721) · [▶ Hoạt hình](../../hard/3721-longest-balanced-subarray-ii/animation.html) | Khó | Segment tree over left ends with range add and leftmost-zero search |
| 3728 | [Stable Subarrays With Equal Boundary and Interior Sum](#p3728) · [▶ Hoạt hình](../../medium/3728-stable-subarrays-with-equal-boundary-and-interior-sum/animation.html) | Trung bình | Prefix sums with a hash map keyed by (value, needed prefix) |
| 3729 | [Count Distinct Subarrays Divisible by K in Sorted Array](#p3729) · [▶ Hoạt hình](../../hard/3729-count-distinct-subarrays-divisible-by-k-in-sorted-array/animation.html) | Khó | Prefix-sum remainders minus duplicates from equal-value runs |
| 3737 | [Count Subarrays With Majority Element I](#p3737) · [▶ Hoạt hình](../../medium/3737-count-subarrays-with-majority-element-i/animation.html) | Trung bình | Enumerate subarrays with a running count |
| 3739 | [Count Subarrays With Majority Element II](#p3739) · [▶ Hoạt hình](../../hard/3739-count-subarrays-with-majority-element-ii/animation.html) | Khó | Prefix balance with incremental counting |
| 3762 | [Minimum Operations to Equalize Subarrays](#p3762) · [▶ Hoạt hình](../../hard/3762-minimum-operations-to-equalize-subarrays/animation.html) | Khó | Persistent segment tree for range median |
| 3768 | [Minimum Inversion Count in Subarrays of Fixed Length](#p3768) · [▶ Hoạt hình](../../hard/3768-minimum-inversion-count-in-subarrays-of-fixed-length/animation.html) | Khó | Sliding window with a Fenwick tree over value ranks |
| 3777 | [Minimum Deletions to Make Alternating Substring](#p3777) · [▶ Hoạt hình](../../hard/3777-minimum-deletions-to-make-alternating-substring/animation.html) | Khó | Fenwick tree over equal adjacent pairs |
| 3862 | [Find the Smallest Balanced Index](#p3862) · [▶ Hoạt hình](../../medium/3862-find-the-smallest-balanced-index/animation.html) | Trung bình | Prefix sum against a clamped suffix product |
| 3903 | [Smallest Stable Index I](#p3903) · [▶ Hoạt hình](../../easy/3903-smallest-stable-index-i/animation.html) | Dễ | Prefix maximum and suffix minimum |
| 3904 | [Smallest Stable Index II](#p3904) · [▶ Hoạt hình](../../medium/3904-smallest-stable-index-ii/animation.html) | Trung bình | Prefix maximum and suffix minimum |
| 3943 | [Number of Pairs After Increment](#p3943) · [▶ Hoạt hình](../../hard/3943-number-of-pairs-after-increment/animation.html) | Khó | Sqrt decomposition with per-block hash counts and lazy add |
| 4011 | [Count Subarrays With Even Odd Ratio I](#p4011) · [▶ Hoạt hình](../../medium/4011-count-subarrays-with-even-odd-ratio-i/animation.html) | Trung bình | Weighted prefix sums, count non-increasing pairs with a Fenwick tree |
| 4013 | [Count Subarrays With Even Odd Ratio II](#p4013) · [▶ Hoạt hình](../../hard/4013-count-subarrays-with-even-odd-ratio-ii/animation.html) | Khó | Weighted prefix sums, count non-increasing pairs with a Fenwick tree |
| 4017 | [Peaks in Array II](#p4017) · [▶ Hoạt hình](../../hard/4017-peaks-in-array-ii/animation.html) | Khó | Segment tree with pair-count merge |
| 4033 | [Valid K-Unique Subarrays I](#p4033) · [▶ Hoạt hình](../../hard/4033-valid-k-unique-subarrays-i/animation.html) | Khó | Offline BIT distinct count plus XOR-hash parity check |
| 4051 | [Count Subarrays with Distant Sums](#p4051) · [▶ Hoạt hình](../../hard/4051-count-subarrays-with-distant-sums/animation.html) | Khó | Prefix sums with a Fenwick tree over ranks |
| 4063 | [Longest Subarray Divisible by K with At Most One Negation I](#p4063) · [▶ Hoạt hình](../../medium/4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i/animation.html) | Trung bình | Prefix sums with a set of doubled residues |
| 4064 | [Longest Subarray Divisible by K with At Most One Negation II](#p4064) · [▶ Hoạt hình](../../hard/4064-longest-subarray-divisible-by-k-with-at-most-one-negation-ii/animation.html) | Khó | Prefix residues: first/last occurrence plus next-position search |
| 4128 | [Weighted Range Sum Queries](#p4128) · [▶ Hoạt hình](../../hard/4128-weighted-range-sum-queries/animation.html) | Khó | Two Fenwick trees: sum of a[i] and sum of i * a[i] |

---

## <a id="p0303"></a>303. Range Sum Query - Immutable

**Độ khó:** Dễ · **Tag:** Array, Design, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/range-sum-query-immutable/) · [Lời giải 4 ngôn ngữ](../../easy/0303-range-sum-query-immutable/) · **[▶ Xem hoạt hình](../../easy/0303-range-sum-query-immutable/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp bọc quanh một mảng **không đổi**, trả lời thật nhanh rất nhiều câu hỏi dạng: tổng các phần tử từ vị trí `left` đến `right` (tính cả hai đầu) là bao nhiêu?

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
NumArray(nums: int[])
sumRange(left: int, right: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
NumArray([-2, 0, 3, -5, 2, -1])
sumRange(0, 2) → 1
sumRange(2, 5) → -1
sumRange(0, 5) → -3
```

### Giải thích ví dụ

`sumRange(0, 2)` cộng ba phần tử đầu: `-2 + 0 + 3 = 1`. `sumRange(2, 5)` là `3 - 5 + 2 - 1 = -1`. `sumRange(0, 5)` lấy cả mảng: `-2 + 0 + 3 - 5 + 2 - 1 = -3`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-10⁵ ≤ nums[i] ≤ 10⁵`
- `0 ≤ left ≤ right < nums.length`
- Có tối đa `10⁴` lệnh gọi `sumRange`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn cộng lại từ `left` đến `right`, mất O(n). Với rất nhiều truy vấn, tổng chi phí là O(n · q).
- **Câu hỏi mở khóa:** mảng không bao giờ đổi, vậy *có phần việc nào làm một lần mà dùng lại cho mọi truy vấn không?*
- Có: tổng một đoạn = (tổng từ đầu đến `right`) − (tổng từ đầu đến trước `left`). Nếu lưu sẵn mọi "tổng từ đầu", mỗi truy vấn chỉ còn một phép trừ.
- Đây là **tổng tiền tố** (prefix sum), một trong những kỹ thuật được dùng nhiều nhất trên LeetCode.
- Mẹo nhỏ nhưng quan trọng: cho mảng `prefix` dài `n + 1` với `prefix[0] = 0`. Khi đó công thức `prefix[right + 1] - prefix[left]` đúng cả khi `left = 0`, không cần xét riêng.

### Kiến thức cần có trước

- Mảng và vòng lặp tích lũy.
- Thiết kế lớp: khởi tạo một lần, gọi phương thức nhiều lần (như [155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155)).

### Ý tưởng và sơ đồ

Với `nums = [-2, 0, 3, -5, 2, -1]`, mảng tiền tố là `[0, -2, -2, 1, -4, -2, -3]`. Truy vấn `(2, 5)`:

```mermaid
flowchart LR
    P6["prefix[6] = -3<br/>tổng 6 phần tử đầu"] --> M["-3 - (-2) = -1"]
    P2["prefix[2] = -2<br/>tổng 2 phần tử đầu"] --> M
    M --> R(["sumRange(2, 5) = -1"])
```

Ý nghĩa: đoạn `[2..5]` chính là "6 phần tử đầu" bỏ đi "2 phần tử đầu".

### Các bước giải

1. Trong hàm khởi tạo, tạo `prefix` độ dài `n + 1`, `prefix[0] = 0`.
2. Với mỗi `i`: `prefix[i + 1] = prefix[i] + nums[i]`.
3. `sumRange(left, right)` trả về `prefix[right + 1] - prefix[left]`.

### Độ phức tạp

- **Thời gian:** O(n) để dựng, O(1) mỗi truy vấn.
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- **Tiền xử lý một lần, trả lời nhiều lần**: dấu hiệu là đề có "nhiều truy vấn" trên dữ liệu không đổi.
- Thêm phần tử 0 ở đầu mảng tiền tố để tránh lỗi lệch một (off-by-one) và trường hợp đặc biệt.
- Tổng tiền tố biến "tổng một đoạn" thành "hiệu hai điểm", ý tưởng này còn mở ra mẫu "tiền tố + bảng băm" để đếm đoạn con.
- Nếu mảng **có thể thay đổi**, tiền tố mất tác dụng (một lần sửa làm hỏng O(n) giá trị): cần cây Fenwick hoặc cây phân đoạn.

### Bài nâng cao gợi ý

- [304. Range Sum Query 2D - Immutable](#p0304): đưa tiền tố lên hai chiều với bao hàm loại trừ.
- [307. Range Sum Query - Mutable](#p0307): mảng được cập nhật, cần cây Fenwick.
- [560. Subarray Sum Equals K](#p0560): đếm đoạn con có tổng k bằng tiền tố và bảng băm.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): cùng tư duy tích lũy tiền tố và hậu tố, nhưng với phép nhân.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Design, Prefix Sum)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Design, Prefix Sum)
- [1352. Product of the Last K Numbers](15-thiet-ke-cau-truc-du-lieu.md#p1352) (Array, Design, Prefix Sum)
- [3709. Design Exam Scores Tracker](15-thiet-ke-cau-truc-du-lieu.md#p3709) (Array, Design, Prefix Sum)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)

---

## <a id="p0304"></a>304. Range Sum Query 2D - Immutable

**Độ khó:** Trung bình · **Tag:** Array, Design, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/range-sum-query-2d-immutable/) · [Lời giải 4 ngôn ngữ](../../medium/0304-range-sum-query-2d-immutable/) · **[▶ Xem hoạt hình](../../medium/0304-range-sum-query-2d-immutable/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp bọc quanh một ma trận số nguyên **không đổi**, trả lời nhanh nhiều truy vấn: tổng các ô trong hình chữ nhật có góc trên trái `(row1, col1)` và góc dưới phải `(row2, col2)`.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
NumMatrix(matrix: int[][])
sumRegion(row1: int, col1: int, row2: int, col2: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
NumMatrix([[3, 0, 1, 4, 2], [5, 6, 3, 2, 1], [1, 2, 0, 1, 5], [4, 1, 0, 1, 7], [1, 0, 3, 0, 5]])
sumRegion(2, 1, 4, 3) → 8
sumRegion(1, 1, 2, 2) → 11
sumRegion(1, 2, 2, 4) → 12
```

### Giải thích ví dụ

`sumRegion(2, 1, 4, 3)` lấy hàng 2 đến 4, cột 1 đến 3 (đếm từ 0): `(2+0+1) + (1+0+1) + (0+3+0) = 8`. `sumRegion(1, 1, 2, 2)` là `6 + 3 + 2 + 0 = 11`, còn `sumRegion(1, 2, 2, 4)` là `(3+2+1) + (0+1+5) = 12`.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ m, n ≤ 200`
- `-10⁴ ≤ matrix[i][j] ≤ 10⁴`
- `0 ≤ row1 ≤ row2 < m`
- `0 ≤ col1 ≤ col2 < n`
- Có tối đa `10⁴` lệnh gọi `sumRegion`

### Cách nghĩ

- **Ngây thơ:** cộng từng ô của hình chữ nhật, O(rows · cols) mỗi truy vấn.
- **Bước tiến đầu tiên:** dùng tiền tố một chiều cho từng hàng ([303. Range Sum Query - Immutable](#p0303)), mỗi truy vấn còn O(rows). Tốt hơn, nhưng vẫn chưa phải O(1).
- **Câu hỏi mở khóa:** *có thể mô tả mọi hình chữ nhật bằng vài hình chữ nhật "neo ở góc trên trái" không?*
- Gọi `pre[r][c]` là tổng của hình chữ nhật gồm `r` hàng đầu và `c` cột đầu. Hình cần tính = hình lớn neo đến góc dưới phải, trừ dải phía trên, trừ dải bên trái, và **cộng lại** góc trên trái vì nó bị trừ hai lần. Đó là nguyên lý **bao hàm loại trừ**.
- Chính công thức đó, đọc ngược, cho cách dựng bảng trong một lượt: `pre[r+1][c+1] = ô hiện tại + pre[r][c+1] + pre[r+1][c] - pre[r][c]`.
- Thêm một hàng 0 và một cột 0 ở đầu bảng để mọi công thức không phải xét biên.

### Kiến thức cần có trước

- Tổng tiền tố một chiều ([303. Range Sum Query - Immutable](#p0303)).
- Duyệt ma trận hai chiều và chỉ số hàng/cột.
- Nguyên lý bao hàm loại trừ cho hai tập.

### Ý tưởng và sơ đồ

Bốn hình chữ nhật neo ở góc trên trái ghép thành hình cần tính:

```mermaid
flowchart LR
    A["pre[r2+1][c2+1]<br/>hình lớn đến góc dưới phải"] -- "trừ" --> B["pre[r1][c2+1]<br/>dải phía trên"]
    B -- "trừ" --> C["pre[r2+1][c1]<br/>dải bên trái"]
    C -- "cộng lại" --> D["pre[r1][c1]<br/>góc bị trừ hai lần"]
    D --> R(["Tổng hình chữ nhật cần tìm"])
```

Khi dựng bảng, mỗi ô chỉ phụ thuộc ba ô đã tính: trên, trái và chéo trên trái.

```mermaid
flowchart TD
    U["pre[r][c+1] (ô trên)"] --> X["pre[r+1][c+1]"]
    L["pre[r+1][c] (ô trái)"] --> X
    D["pre[r][c] (ô chéo), bị trừ"] --> X
    M["matrix[r][c]"] --> X
```

Với ma trận mẫu, truy vấn `(2, 1, 4, 3)` cho 8: bảng cho phép lấy kết quả chỉ bằng 4 lần tra.

### Các bước giải

1. Tạo `pre` kích thước `(rows + 1) x (cols + 1)`, toàn số 0.
2. Duyệt mọi ô `(r, c)`: `pre[r+1][c+1] = matrix[r][c] + pre[r][c+1] + pre[r+1][c] - pre[r][c]`.
3. `sumRegion(r1, c1, r2, c2) = pre[r2+1][c2+1] - pre[r1][c2+1] - pre[r2+1][c1] + pre[r1][c1]`.

### Độ phức tạp

- **Thời gian:** O(rows · cols) để dựng, O(1) mỗi truy vấn.
- **Bộ nhớ:** O(rows · cols) cho bảng tiền tố.

### Sau bài này bạn nên biết

- Tiền tố mở rộng tự nhiên lên nhiều chiều; ở chiều d, mỗi truy vấn cần 2^d lần tra theo bao hàm loại trừ.
- Hàng và cột đệm bằng 0 giúp tránh hàng loạt điều kiện biên.
- Lỗi hay gặp: nhầm `row` với `col`, hoặc quên `+1` khi đổi từ chỉ số ô sang chỉ số bảng tiền tố.
- Bảng tiền tố 2D còn dùng để tính nhanh tổng của mọi khối k × k, hoặc kiểm tra một vùng có toàn số 0 hay không.

### Bài nâng cao gợi ý

- [1314. Matrix Block Sum](#p1314): áp dụng trực tiếp bảng tiền tố 2D cho mọi ô.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): DP trên ma trận với cùng kiểu phụ thuộc trên, trái, chéo.
- [307. Range Sum Query - Mutable](#p0307): khi dữ liệu thay đổi, chuyển sang cây Fenwick (và có thể mở rộng lên 2D).
- [85. Maximal Rectangle](07-ngan-xep.md#p0085): hình chữ nhật lớn nhất toàn số 1, kết hợp tích lũy theo hàng với ngăn xếp.

### Bài liên quan (cùng tag)

- [303. Range Sum Query - Immutable](#p0303) (Array, Design, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Matrix, Prefix Sum)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Design, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](#p1314) (Array, Matrix, Prefix Sum)

---

## <a id="p0307"></a>307. Range Sum Query - Mutable

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Design, Binary Indexed Tree, Segment Tree, Sqrt Decomposition · [Đề bài trên LeetCode](https://leetcode.com/problems/range-sum-query-mutable/) · [Lời giải 4 ngôn ngữ](../../medium/0307-range-sum-query-mutable/) · **[▶ Xem hoạt hình](../../medium/0307-range-sum-query-mutable/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp bọc quanh một mảng số nguyên hỗ trợ hai thao tác xen kẽ nhau: **gán lại** một phần tử, và tính **tổng một đoạn** `[left, right]`. Cả hai đều phải nhanh.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
NumArray(nums: int[])
update(index: int, val: int)
sumRange(left: int, right: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
NumArray([1, 3, 5])
sumRange(0, 2) → 9
update(1, 2)
sumRange(0, 2) → 8
```

### Giải thích ví dụ

Ban đầu tổng cả mảng là `1 + 3 + 5 = 9`. Lệnh `update(1, 2)` đổi số `3` ở vị trí 1 thành `2`, mảng còn `[1, 2, 5]`, nên lần hỏi sau cho `1 + 2 + 5 = 8`.

### Giới hạn

- `1 ≤ nums.length ≤ 3·10⁴`
- `-100 ≤ nums[i] ≤ 100`
- `0 ≤ index < nums.length`
- `-100 ≤ val ≤ 100`
- `0 ≤ left ≤ right < nums.length`
- Có tối đa `3·10⁴` lệnh gọi `update` và `sumRange`

### Cách nghĩ

- **Hai thái cực:**
  - giữ nguyên mảng: cập nhật O(1) nhưng truy vấn O(n);
  - giữ tổng tiền tố như [303. Range Sum Query - Immutable](#p0303): truy vấn O(1) nhưng mỗi lần cập nhật phải sửa O(n) tiền tố.
  Khi số cập nhật và truy vấn đều lớn, cả hai đều là O(n) mỗi thao tác.
- **Câu hỏi mở khóa:** *có cách chia mảng thành các khối sao cho mỗi tiền tố ghép từ ít khối, và mỗi phần tử chỉ nằm trong ít khối không?* Nếu cả hai con số đều là O(log n), cả hai thao tác đều là O(log n).
- **Cây Fenwick** (Binary Indexed Tree) làm đúng điều đó bằng biểu diễn nhị phân của chỉ số (đánh số từ 1): ô `i` lưu tổng của `i & -i` phần tử kết thúc tại `i` (`i & -i` là bit 1 thấp nhất của `i`).
  - **Tính tiền tố đến `i`:** cộng `tree[i]`, rồi bỏ bit thấp nhất `i -= i & -i`; mỗi bước xóa một bit 1, nên tối đa log n bước.
  - **Cập nhật vị trí `i`:** cộng vào `tree[i]`, rồi `i += i & -i` để đi lên các ô có khối chứa `i`.
- Đề yêu cầu **gán** giá trị, còn Fenwick hỗ trợ **cộng thêm**; nên giữ một bản sao mảng để tính `delta = val - cũ`.
- Cây phân đoạn (segment tree) cũng giải được với cùng độ phức tạp; Fenwick ngắn gọn hơn khi chỉ cần tổng.

### Kiến thức cần có trước

- Tổng tiền tố và công thức "tổng đoạn = hiệu hai tiền tố" ([303. Range Sum Query - Immutable](#p0303)).
- Biểu diễn nhị phân và mẹo `i & -i` lấy bit thấp nhất (xem chương Toán và bit, ví dụ [191. Number of 1 Bits](05-toan-va-bit.md#p0191)).

### Ý tưởng và sơ đồ

Với n = 8, mỗi ô Fenwick phụ trách một khối (đánh số từ 1). Truy vấn tiền tố đến 7 đi xuống: `7 → 6 → 4 → 0`, cộng ba khối `[7]`, `[5..6]`, `[1..4]`:

```mermaid
flowchart LR
    Q7["tree[7]<br/>khối [7..7]"] -- "7 - 1 = 6" --> Q6["tree[6]<br/>khối [5..6]"]
    Q6 -- "6 - 2 = 4" --> Q4["tree[4]<br/>khối [1..4]"]
    Q4 -- "4 - 4 = 0" --> D(["Tiền tố 7 = tổng ba khối"])
```

Cập nhật vị trí 3 đi lên: `3 → 4 → 8`, vì chỉ các khối `[3..3]`, `[1..4]`, `[1..8]` chứa vị trí 3:

```mermaid
flowchart LR
    U3["tree[3] += delta"] -- "3 + 1 = 4" --> U4["tree[4] += delta"]
    U4 -- "4 + 4 = 8" --> U8["tree[8] += delta"]
    U8 -- "16 > n" --> S(["Dừng"])
```

### Các bước giải

1. Sao chép `nums`; tạo `tree` dài `n + 1` toàn 0.
2. Dựng trong O(n): với mỗi `j` từ 1 đến n, `tree[j] += nums[j-1]`, rồi cộng `tree[j]` vào ô cha `j + (j & -j)` nếu ô cha còn trong mảng.
3. `prefix(i)`: cộng `tree[i]` rồi `i -= i & -i` cho đến khi `i = 0`.
4. `update(index, val)`: `delta = val - nums[index]`, lưu `val`; từ `i = index + 1`, cộng `delta` vào `tree[i]` rồi `i += i & -i` khi `i <= n`.
5. `sumRange(left, right) = prefix(right + 1) - prefix(left)`.

### Độ phức tạp

- **Thời gian:** O(n) để dựng, O(log n) cho mỗi cập nhật và mỗi truy vấn.
- **Bộ nhớ:** O(n) cho cây và bản sao mảng.

### Sau bài này bạn nên biết

- Cây Fenwick: "cập nhật điểm, truy vấn tiền tố" trong O(log n) với chưa đến 15 dòng code.
- Fenwick dùng chỉ số **từ 1**; quên đổi chỉ số là lỗi kinh điển (với `i = 0`, vòng lặp cập nhật chạy mãi vì `0 & -0 = 0`).
- Fenwick cộng dồn; muốn "gán" thì giữ mảng gốc để tính phần chênh lệch.
- Nhận diện bài: dữ liệu **thay đổi** xen kẽ **truy vấn đoạn** → nghĩ tới Fenwick hoặc cây phân đoạn.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](#p0315): dùng Fenwick để **đếm** thay vì cộng tổng, kèm nén tọa độ.
- [327. Count of Range Sum](#p0327): đếm đoạn con có tổng trong khoảng, Fenwick hoặc merge sort trên tổng tiền tố.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp nghịch thế có điều kiện, cùng họ với bài 315.

### Bài liên quan (cùng tag)

- [1157. Online Majority Element In Subarray](#p1157) (Array, Binary Indexed Tree, Design, Segment Tree, Sqrt Decomposition)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)

---

## <a id="p0315"></a>315. Count of Smaller Numbers After Self

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap · [Đề bài trên LeetCode](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) · [Lời giải 4 ngôn ngữ](../../hard/0315-count-of-smaller-numbers-after-self/) · **[▶ Xem hoạt hình](../../hard/0315-count-of-smaller-numbers-after-self/animation.html)**

### Bài toán hỏi gì

Với mỗi vị trí trong một mảng số nguyên, đếm xem có bao nhiêu phần tử **ở bên phải** nó mà **nhỏ hơn hẳn** nó. Trả về mảng các số đếm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countSmaller(nums: int[]) → int[]`

```text
nums = [5, 2, 6, 1]
→ [2, 1, 1, 0]

nums = [-1]
→ [0]

nums = [-1, -1]
→ [0, 0]
```

### Giải thích ví dụ

Bên phải `5` có `2` và `1` nhỏ hơn nó, nên đếm được 2. Bên phải `2` chỉ có `1` nhỏ hơn, bên phải `6` cũng chỉ có `1`, mỗi vị trí đếm được 1. Số `1` đứng cuối nên đếm được 0.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁴ ≤ nums[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, quét hết bên phải, O(n²). Với n đến 10⁵, quá chậm.
- **Đổi góc nhìn:** đi từ **phải sang trái**. Khi đứng ở `i`, những phần tử đã đi qua chính xác là các phần tử bên phải `i`. Câu hỏi trở thành: *trong tập các giá trị đã thấy, có bao nhiêu giá trị nhỏ hơn `x`?* rồi *thêm `x` vào tập*.
- Hai thao tác "đếm số phần tử nhỏ hơn" và "thêm một phần tử" chính là **truy vấn tiền tố** và **cập nhật điểm** nếu ta đánh chỉ số theo **giá trị**: ô `v` đếm số lần đã thấy giá trị `v`. **Cây Fenwick** làm cả hai trong O(log n).
- Giá trị có thể âm và trải rộng, nên **nén tọa độ**: sắp xếp các giá trị khác nhau, gán hạng 1..m. Chỉ thứ tự là quan trọng, độ lớn thật không quan trọng.
- Đếm **nhỏ hơn hẳn** nên truy vấn đến hạng `rank(x) - 1`, bỏ qua các phần tử bằng `x`.
- Cách khác cùng O(n log n): **merge sort đếm nghịch thế**. Khi trộn, mỗi phần tử bên trái đếm bao nhiêu phần tử bên phải đã "chen lên" trước nó.

### Kiến thức cần có trước

- Cây Fenwick: cập nhật điểm, truy vấn tiền tố ([307. Range Sum Query - Mutable](#p0307)).
- Nén tọa độ bằng sắp xếp và bảng băm.
- Merge sort ([148. Sort List](06-danh-sach-lien-ket.md#p0148)) cho lời giải thay thế.

### Ý tưởng và sơ đồ

Mỗi bước khi đi từ phải sang trái gồm hai thao tác trên Fenwick:

```mermaid
flowchart LR
    X["Phần tử x tại i<br/>(đi từ phải sang)"] --> Q["Đếm số giá trị đã thấy<br/>có hạng < rank(x)"]
    Q --> W["result[i] = số đếm"]
    W --> A["Thêm 1 tại rank(x)"]
    A --> N["Sang i - 1"]
```

Với `nums = [5, 2, 6, 1]` (hạng: 1→1, 2→2, 5→3, 6→4):

```mermaid
flowchart TD
    S3["i = 3, x = 1<br/>đã thấy: rỗng<br/>đếm = 0"] --> S2["i = 2, x = 6<br/>đã thấy: 1<br/>đếm = 1"]
    S2 --> S1["i = 1, x = 2<br/>đã thấy: 1, 6<br/>đếm = 1"]
    S1 --> S0["i = 0, x = 5<br/>đã thấy: 1, 6, 2<br/>đếm = 2"]
    S0 --> R(["Kết quả [2, 1, 1, 0]"])
```

### Các bước giải

1. Sắp xếp các giá trị khác nhau, gán hạng 1..m.
2. Tạo cây Fenwick độ dài `m + 1` toàn 0.
3. Với `i` từ `n - 1` về 0: `result[i]` = tổng tiền tố đến `rank(nums[i]) - 1`; rồi cộng 1 tại `rank(nums[i])`.
4. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và n thao tác Fenwick.
- **Bộ nhớ:** O(n) cho bảng hạng, cây và kết quả.

### Sau bài này bạn nên biết

- **Duyệt theo thứ tự khéo léo** biến "đếm trên phần còn lại" thành "đếm trên những gì đã thấy".
- **Fenwick theo giá trị + nén tọa độ** là bộ đôi chuẩn cho các bài đếm cặp có thứ tự.
- Phân biệt "nhỏ hơn hẳn" (`rank - 1`) và "nhỏ hơn hoặc bằng" (`rank`); phần tử trùng là chỗ hay sai.
- Merge sort đếm nghịch thế là lựa chọn thay thế không cần cấu trúc dữ liệu riêng.

### Bài nâng cao gợi ý

- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp `i < j` với `nums[i] > 2 * nums[j]`, cùng kỹ thuật merge sort hoặc Fenwick.
- [327. Count of Range Sum](#p0327): Fenwick hoặc merge sort trên tổng tiền tố.
- [1649. Create Sorted Array through Instructions](#p1649): đếm phần tử nhỏ hơn và lớn hơn khi chèn, Fenwick trực tiếp.

### Bài liên quan (cùng tag)

- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2179. Count Good Triplets in an Array](#p2179) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2426. Number of Pairs Satisfying Inequality](#p2426) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)

---

## <a id="p0327"></a>327. Count of Range Sum

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap · [Đề bài trên LeetCode](https://leetcode.com/problems/count-of-range-sum/) · [Lời giải 4 ngôn ngữ](../../hard/0327-count-of-range-sum/) · **[▶ Xem hoạt hình](../../hard/0327-count-of-range-sum/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con liên tiếp có tổng nằm trong đoạn đóng `[lower, upper]`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countRangeSum(nums: int[], lower: int, upper: int) → int`

```text
nums = [-2, 5, -1], lower = -2, upper = 2
→ 3

nums = [0], lower = 0, upper = 0
→ 1

nums = [5], lower = -1, upper = 4
→ 0
```

### Giải thích ví dụ

Mảng có 6 mảng con, với các tổng: `[-2]` là -2, `[5]` là 5, `[-1]` là -1, `[-2, 5]` là 3, `[5, -1]` là 4, và cả mảng là 2. Chỉ ba tổng `-2`, `-1`, `2` nằm trong đoạn `[-2, 2]`, nên kết quả là `3`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-2³¹ ≤ nums[i] ≤ 2³¹ - 1`
- `-10⁵ ≤ lower ≤ upper ≤ 10⁵`
- Đáp án chắc chắn vừa trong số nguyên 32 bit

### Cách nghĩ

- **Vét cạn:** duyệt mọi cặp đầu cuối, O(n²) mảng con (kể cả khi dùng tổng tiền tố để tính tổng trong O(1)). Quá chậm với n cỡ 10⁵.
- **Đổi bài toán:** đặt `P[0] = 0`, `P[j]` là tổng `j` phần tử đầu. Tổng của đoạn `nums[i..j-1]` là `P[j] - P[i]`. Bài toán trở thành: **đếm số cặp `i < j` sao cho `lower <= P[j] - P[i] <= upper`**. Không còn chữ "mảng con" nào nữa, chỉ còn đếm cặp trên một mảng số.
- **Câu hỏi mở khóa:** *"Đếm cặp `i < j` thỏa một điều kiện về giá trị, như bài đếm nghịch thế, thì làm thế nào?"* Dùng **merge sort**. Chia mảng `P` làm đôi. Các cặp nằm gọn trong một nửa được đếm đệ quy. Các cặp **vắt ngang** luôn có `i` ở nửa trái, `j` ở nửa phải, nên điều kiện `i < j` tự động thỏa, và ta được tự do **sắp xếp** từng nửa.
- Khi hai nửa đã sắp xếp: với mỗi `P[i]` bên trái theo thứ tự tăng, các `P[j]` bên phải thỏa điều kiện tạo thành **một cửa sổ liên tiếp** `[a, b)`, và cả `a` lẫn `b` chỉ tiến về phía trước khi `P[i]` tăng. Đếm cặp vắt ngang chỉ mất thời gian tuyến tính.
- Các cách khác: cây chỉ số nhị phân (Fenwick) hoặc cây phân đoạn trên tổng tiền tố đã nén tọa độ, cũng O(n log n).

### Kiến thức cần có trước

- Tổng tiền tố.
- Merge sort và bước trộn hai mảng đã sắp xếp ([88. Merge Sorted Array](02-hai-con-tro.md#p0088), [148. Sort List](06-danh-sach-lien-ket.md#p0148)).
- Hai con trỏ trên mảng đã sắp xếp.

### Ý tưởng và sơ đồ

Sơ đồ chia để trị:

```mermaid
flowchart TD
    A["sortCount(P[lo..hi))"] --> L["Đệ quy nửa trái<br/>đếm cặp bên trong, sắp xếp"]
    A --> R["Đệ quy nửa phải<br/>đếm cặp bên trong, sắp xếp"]
    L --> X["Đếm cặp vắt ngang<br/>cửa sổ trượt [a, b) bên phải"]
    R --> X
    X --> M["Trộn hai nửa"]
    M --> O(["Trả về tổng số cặp"])
```

Ví dụ `nums = [-2, 5, -1]`, đoạn `[-2, 2]`: `P = [0, -2, 3, 2]`. Ở tầng trên cùng, nửa trái đã sắp xếp là `[-2, 0]`, nửa phải là `[2, 3]`:

```mermaid
flowchart LR
    I1["P[i] = -2<br/>cần P[j] trong [-4, 0]"] --> W1["cửa sổ rỗng: 0 cặp"]
    I2["P[i] = 0<br/>cần P[j] trong [-2, 2]"] --> W2["chỉ có 2: 1 cặp"]
    W1 --> S(["Vắt ngang: 1 cặp<br/>cộng 2 cặp bên trong = 3"])
    W2 --> S
```

Hai cặp bên trong là `(0, -2)` ở nửa trái (đoạn `[-2]`) và `(3, 2)` ở nửa phải (đoạn `[-1]`).

### Các bước giải

1. Tính mảng tổng tiền tố độ dài `n + 1` (dùng số 64 bit nếu ngôn ngữ cần).
2. Hàm `sortCount(lo, hi)`: nếu đoạn có không quá một phần tử thì trả về 0.
3. Đệ quy hai nửa và cộng kết quả.
4. Với `a = b = mid`, duyệt `i` ở nửa trái: đẩy `a` qua các giá trị nhỏ hơn `P[i] + lower`, đẩy `b` qua các giá trị không vượt `P[i] + upper`, cộng `b - a`.
5. Trộn hai nửa đã sắp xếp, trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n): log n tầng, mỗi tầng tuyến tính.
- **Bộ nhớ:** O(n) cho tổng tiền tố và mảng tạm khi trộn.

### Sau bài này bạn nên biết

- **Tổng mảng con = hiệu hai tổng tiền tố**: biến bài "mảng con" thành bài "cặp chỉ số".
- Mẫu **merge sort đếm cặp**: khi điều kiện là `i < j` cộng một điều kiện giá trị, phần vắt ngang có thể đếm sau khi sắp xếp từng nửa.
- Tổng tiền tố có thể **tràn 32 bit**: dùng `long` trong C#; trong JS số vẫn chính xác vì nhỏ hơn 2⁵³.
- Điều kiện hai đầu đoạn: `a` dừng ở giá trị đầu tiên `>= P[i] + lower`, `b` dừng ở giá trị đầu tiên `> P[i] + upper`.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](#p0315): cùng kỹ thuật merge sort đếm cặp, kết quả theo từng phần tử.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp với điều kiện `nums[i] > 2 · nums[j]`, khuôn mẫu gần như y hệt.
- [560. Subarray Sum Equals K](#p0560): phiên bản "bằng đúng k", chỉ cần bảng băm trên tổng tiền tố.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree, Treap)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2179. Count Good Triplets in an Array](#p2179) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2426. Number of Pairs Satisfying Inequality](#p2426) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)

---

## <a id="p0523"></a>523. Continuous Subarray Sum

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Prefix Sum, Pigeonhole Principle · [Đề bài trên LeetCode](https://leetcode.com/problems/continuous-subarray-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0523-continuous-subarray-sum/) · **[▶ Xem hoạt hình](../../medium/0523-continuous-subarray-sum/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên không âm và số `k`. Hỏi có tồn tại một đoạn **liên tiếp** gồm ít nhất hai phần tử mà tổng là bội của `k` hay không (tổng bằng 0 cũng tính là bội).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkSubarraySum(nums: int[], k: int) → bool`

```text
nums = [23, 2, 4, 6, 7], k = 6
→ true

nums = [23, 2, 6, 4, 7], k = 6
→ true

nums = [23, 2, 6, 4, 7], k = 13
→ false
```

### Giải thích ví dụ

Đoạn `[2, 4]` gồm hai phần tử liền nhau, có tổng `2 + 4 = 6` là bội của `k = 6`, nên kết quả là `true`. Riêng số `6` đứng một mình không được tính vì đoạn phải có ít nhất hai phần tử.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`
- `0 ≤ sum(nums[i]) ≤ 2³¹ - 1`
- `1 ≤ k ≤ 2³¹ - 1`

### Cách nghĩ

- **Vét cạn:** thử mọi đoạn `[j, i]`, tính tổng bằng tổng tiền tố: O(n²). Với n đến 10⁵ thì quá chậm.
- **Biến đổi điều kiện:** tổng đoạn `nums[j..i-1]` bằng `P[i] - P[j]` (với `P` là tổng tiền tố). Tổng này chia hết cho `k` khi và chỉ khi `P[i] % k == P[j] % k`.
- Câu hỏi mở khóa: *"Phần dư hiện tại đã từng xuất hiện ở một tiền tố trước đó chưa, và ở đâu?"* Đây chính là mẫu **"đã gặp chưa"** của bảng băm, giống [1. Two Sum](01-mang-va-bang-bam.md#p0001), chỉ khác là ta băm **phần dư** của tổng tiền tố.
- **Điều kiện độ dài ≥ 2:** cần `i - j >= 2`. Để có khoảng cách lớn nhất, ta chỉ lưu **lần xuất hiện sớm nhất** của mỗi phần dư, và không bao giờ ghi đè.
- **Khởi tạo `{0: 0}`:** tiền tố rỗng có phần dư 0 ở vị trí 0. Nhờ đó, một đoạn bắt đầu từ đầu mảng cũng được phát hiện.
- **Nguyên lý chuồng bồ câu** (vì sao bài có thẻ này): chỉ có `k` phần dư khác nhau, nên nếu mảng dài hơn `k` thì chắc chắn có hai tiền tố trùng phần dư. Kích thước bảng băm vì thế không vượt quá `min(n, k)`.

### Kiến thức cần có trước

- Tổng tiền tố và cách tính tổng đoạn bằng hiệu hai tiền tố.
- Tính chất đồng dư: `(a - b) % k == 0` khi và chỉ khi `a % k == b % k`.
- Bảng băm "đã gặp chưa" như [1. Two Sum](01-mang-va-bang-bam.md#p0001).

### Ý tưởng và sơ đồ

Với `nums = [23, 2, 4, 6, 7]`, `k = 6`:

```mermaid
flowchart LR
    S["Vị trí 0<br/>dư 0<br/>lưu 0 → 0"] --> A["+23 → vị trí 1<br/>dư 5, lưu 5 → 1"]
    A --> B["+2 → vị trí 2<br/>dư 1, lưu 1 → 2"]
    B --> C["+4 → vị trí 3<br/>dư 5: đã có ở 1<br/>3 - 1 = 2 ≥ 2"]
    C --> R(["Đúng: đoạn gồm 2 và 4, tổng 6"])
```

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    A["rem = (rem + x) % k tại vị trí i"] --> Q{"rem đã có trong first?"}
    Q -- "Có, tại j" --> D{"i - j >= 2?"}
    D -- "Có" --> T(["Trả về đúng"])
    D -- "Không" --> N["Giữ nguyên first[rem]"]
    Q -- "Chưa" --> S["first[rem] = i"]
    N --> NX["Sang phần tử tiếp"]
    S --> NX
```

Chú ý nhánh "Không": ta **không** cập nhật `first[rem]`, vì vị trí cũ cho đoạn dài hơn về sau.

### Các bước giải

1. `first = {0: 0}`, `rem = 0`.
2. Với `i` từ 1 đến n: `rem = (rem + nums[i-1]) % k`.
3. Nếu `rem` đã có ở vị trí `j` và `i - j >= 2`, trả về đúng.
4. Nếu `rem` chưa có, lưu `first[rem] = i`.
5. Hết vòng lặp, trả về sai.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử một lần tra bảng băm.
- **Bộ nhớ:** O(min(n, k)) cho các phần dư.

### Sau bài này bạn nên biết

- Mẫu **tổng tiền tố + bảng băm**: "tổng đoạn thỏa điều kiện" thành "hai tiền tố có quan hệ gì", rồi tra bảng băm.
- Điều kiện **chia hết** biến thành **cùng phần dư**.
- Muốn đoạn **dài nhất** (hoặc dài ít nhất), lưu vị trí **sớm nhất**; muốn **đếm** số đoạn, lưu **số lần** xuất hiện.
- Hai bẫy: quên khởi tạo `{0: 0}`, và ghi đè vị trí sớm nhất. Trong C#, cộng bằng `long` trước khi lấy dư để tránh tràn.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](#p0560): cùng mẫu, nhưng đếm số đoạn có tổng đúng bằng k.
- [974. Subarray Sums Divisible by K](#p0974): đếm số đoạn chia hết cho k; cần xử lý phần dư âm.
- [525. Contiguous Array](#p0525): đoạn dài nhất có tổng 0 sau khi đổi 0 thành -1.

### Bài liên quan (cùng tag)

- [1248. Count Number of Nice Subarrays](03-cua-so-truot.md#p1248) (Array, Hash Table, Math, Prefix Sum)
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442) (Array, Hash Table, Math, Prefix Sum)
- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Array, Hash Table, Math, Prefix Sum)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Hash Table, Math)

---

## <a id="p0525"></a>525. Contiguous Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/contiguous-array/) · [Lời giải 4 ngôn ngữ](../../medium/0525-contiguous-array/) · **[▶ Xem hoạt hình](../../medium/0525-contiguous-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng chỉ gồm 0 và 1. Tìm độ dài đoạn **liên tiếp** dài nhất có số chữ 0 bằng số chữ 1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMaxLength(nums: int[]) → int`

```text
nums = [0, 1]
→ 2

nums = [0, 1, 0]
→ 2

nums = [0, 1, 1, 1, 1, 1, 0, 0, 0]
→ 6
```

### Giải thích ví dụ

Ở ví dụ thứ ba, sáu phần tử cuối `[1, 1, 1, 0, 0, 0]` có ba số 1 và ba số 0. Không có đoạn cân bằng nào dài hơn: cả mảng chỉ có 4 số 0, muốn dài 8 phải lấy đủ cả 4, tức là lấy trọn mảng 9 phần tử với 5 số 1.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `nums[i]` là `0` hoặc `1`

### Cách nghĩ

- **Vét cạn:** thử mọi đoạn và đếm 0, 1: O(n²) kể cả khi dùng tổng tiền tố. Quá chậm với n đến 10⁵.
- **Đổi góc nhìn:** "số 0 bằng số 1" nghe như so sánh hai đại lượng. Biến nó thành **một** đại lượng: thay mỗi 0 bằng -1. Khi đó đoạn cân bằng khi và chỉ khi **tổng đoạn bằng 0**.
- Tổng đoạn bằng 0 nghĩa là **tổng tiền tố ở hai đầu bằng nhau**. Câu hỏi mở khóa: *"Giá trị tổng tiền tố hiện tại đã gặp lần đầu ở đâu?"*
- Để đoạn **dài nhất**, ghép vị trí hiện tại với lần xuất hiện **sớm nhất** của cùng giá trị. Lưu lần đầu, không ghi đè.
- Khởi tạo tổng 0 ở vị trí 0 (tiền tố rỗng) để bắt được các đoạn bắt đầu từ đầu mảng.
- **Tối ưu nhỏ:** tổng tiền tố luôn nằm trong `[-n, n]`, nên có thể dùng mảng kích thước `2n + 1` (chỉ số `tổng + n`) thay cho bảng băm. Cùng thuật toán, nhanh hơn một chút.

### Kiến thức cần có trước

- Tổng tiền tố.
- Mẫu "vị trí sớm nhất của mỗi giá trị" như ở [523. Continuous Subarray Sum](#p0523).

### Ý tưởng và sơ đồ

Biến đổi bài toán:

```mermaid
flowchart LR
    A["Đoạn có số 0 = số 1"] --> B["Đổi 0 thành -1:<br/>tổng đoạn = 0"]
    B --> C["Hai tổng tiền tố<br/>ở hai đầu bằng nhau"]
    C --> D(["Tra vị trí sớm nhất<br/>của mỗi tổng"])
```

Với `nums = [0, 1, 1, 1, 1, 1, 0, 0, 0]` (tổng tiền tố sau mỗi phần tử):

```mermaid
flowchart TD
    P0["vị trí 0: tổng 0 (lưu)"] --> P1["vị trí 1: -1 (lưu)"]
    P1 --> P2["vị trí 2: 0, đã gặp ở 0 → dài 2"]
    P2 --> P3["vị trí 3..6: 1, 2, 3, 4 (lưu lần đầu)"]
    P3 --> P7["vị trí 7: 3, đã gặp ở 5 → dài 2"]
    P7 --> P8["vị trí 8: 2, đã gặp ở 4 → dài 4"]
    P8 --> P9["vị trí 9: 1, đã gặp ở 3 → dài 6"]
    P9 --> R(["Đáp án 6"])
```

### Các bước giải

1. Mảng `first` kích thước `2n + 1`, mọi ô là -1; `first[n] = 0` (tổng 0 ở vị trí 0).
2. Duyệt `i` từ 1 đến n: cộng +1 nếu gặp 1, -1 nếu gặp 0.
3. Nếu tổng đã có vị trí `j`, cập nhật `best = max(best, i - j)`; nếu chưa, lưu `first[tổng + n] = i`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng vị trí.

### Sau bài này bạn nên biết

- Mẹo **đổi 0 thành -1** biến bài "cân bằng hai loại" thành bài "tổng bằng 0", rất hay gặp.
- Mẫu **tổng tiền tố + vị trí sớm nhất** cho đoạn dài nhất; **tổng tiền tố + số lần** cho bài đếm.
- Khi miền giá trị của khóa nhỏ và biết trước, một mảng có dịch chỉ số thay được bảng băm.
- Đừng quên tiền tố rỗng.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](#p0560): đếm số đoạn có tổng k bằng tổng tiền tố và bảng đếm.
- [523. Continuous Subarray Sum](#p0523): cùng mẫu vị trí sớm nhất, áp dụng trên phần dư.
- [1124. Longest Well-Performing Interval](#p1124): cũng đổi thành +1/-1, nhưng cần tổng dương thay vì bằng 0.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)
- [1124. Longest Well-Performing Interval](#p1124) (Array, Hash Table, Prefix Sum)

---

## <a id="p0560"></a>560. Subarray Sum Equals K

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/subarray-sum-equals-k/) · [Lời giải 4 ngôn ngữ](../../medium/0560-subarray-sum-equals-k/) · **[▶ Xem hoạt hình](../../medium/0560-subarray-sum-equals-k/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên (có thể có số âm) và số `k`, đếm số **mảng con liên tiếp, khác rỗng** có tổng đúng bằng `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subarraySum(nums: int[], k: int) → int`

```text
nums = [1, 1, 1], k = 2
→ 2

nums = [1, 2, 3], k = 3
→ 2

nums = [1], k = 0
→ 0
```

### Giải thích ví dụ

Hai mảng con có tổng 2 là hai phần tử đầu và hai phần tử cuối. Chúng cùng có dạng `[1, 1]` nhưng nằm ở vị trí khác nhau nên được tính riêng, cho kết quả `2`.

### Giới hạn

- `1 ≤ nums.length ≤ 2·10⁴`
- `-1000 ≤ nums[i] ≤ 1000`
- `-10⁷ ≤ k ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp đầu-cuối `(i, j)` và tính tổng, O(n²) nếu cộng dồn khéo, O(n³) nếu không. Chậm với n cỡ chục nghìn.
- **Cửa sổ trượt có dùng được không?** Không. Cửa sổ trượt cần tổng **tăng khi mở rộng** và **giảm khi thu hẹp**, điều chỉ đúng khi mọi số không âm. Ở đây có số âm nên không biết nên co hay giãn.
- **Câu hỏi then chốt:** viết tổng đoạn dưới dạng hiệu hai tổng tiền tố: `sum(i..j) = P[j+1] - P[i]`. Đoạn có tổng `k` khi `P[i] = P[j+1] - k`.
- Vậy khi đang đứng ở cuối đoạn, câu hỏi trở thành: *có bao nhiêu tiền tố trước đó bằng `P - k`?* Đây đúng là mẫu "phần bù" của [1. Two Sum](01-mang-va-bang-bam.md#p0001), chỉ khác là ta **đếm** số lần xuất hiện thay vì lưu chỉ số.
- Ghi sẵn `{0: 1}` cho tiền tố rỗng, để các đoạn bắt đầu từ vị trí 0 cũng được đếm.

### Kiến thức cần có trước

- Tổng tiền tố.
- Bảng băm đếm tần suất.
- Mẫu "phần bù" của [1. Two Sum](01-mang-va-bang-bam.md#p0001).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3]`, `k = 3`:

```mermaid
flowchart LR
    S["seen = {0:1}<br/>P = 0, count = 0"] --> A["x = 1: P = 1<br/>tìm P-k = -2: 0 lần<br/>seen = {0:1, 1:1}"]
    A --> B["x = 2: P = 3<br/>tìm 0: 1 lần → count = 1<br/>(đoạn [1,2])"]
    B --> C["x = 3: P = 6<br/>tìm 3: 1 lần → count = 2<br/>(đoạn [3])"]
    C --> R(["Trả về 2"])
```

Vì sao phải **đếm** thay vì chỉ đánh dấu "đã gặp"? Với số âm hoặc số 0, cùng một giá trị tiền tố có thể xuất hiện nhiều lần, và mỗi lần ứng với một điểm bắt đầu khác nhau:

```mermaid
flowchart TD
    Z["nums = [0, 0, 0], k = 0"] --> P["Tiền tố: 0, 0, 0, 0<br/>(kể cả tiền tố rỗng)"]
    P --> C["Mọi cặp hai tiền tố bằng nhau<br/>là một đoạn tổng 0"]
    C --> R(["C(4,2) = 6 đoạn"])
```

### Các bước giải

1. Khởi tạo `seen = {0: 1}`, `prefix = 0`, `count = 0`.
2. Với mỗi `x`: `prefix += x`.
3. Cộng vào `count` số lần `prefix - k` đã xuất hiện trong `seen`.
4. Sau đó mới tăng `seen[prefix]` lên 1.
5. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt với thao tác bảng băm trung bình O(1).
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Mẫu **tổng tiền tố + bảng băm**: biến "đếm đoạn có tính chất X" thành "đếm cặp tiền tố có quan hệ Y".
- Biết khi nào **cửa sổ trượt thất bại**: dữ liệu có số âm phá vỡ tính đơn điệu.
- **Tra trước, thêm sau** để không ghép một tiền tố với chính nó (sẽ thành đoạn rỗng).
- Đừng quên tiền tố rỗng `{0: 1}`; thiếu nó sẽ bỏ sót các đoạn bắt đầu từ đầu mảng.

### Bài nâng cao gợi ý

- [523. Continuous Subarray Sum](#p0523): cùng mẫu nhưng khóa là tiền tố modulo k.
- [525. Contiguous Array](#p0525): đổi 0 thành -1 rồi tìm đoạn tổng 0 dài nhất bằng tiền tố.
- [974. Subarray Sums Divisible by K](#p0974): đếm đoạn có tổng chia hết cho k, cần chuẩn hóa số dư âm.
- [437. Path Sum III](13-cay-nhi-phan.md#p0437): đưa cùng mẫu tiền tố + bảng băm lên đường đi trong cây.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)
- [1124. Longest Well-Performing Interval](#p1124) (Array, Hash Table, Prefix Sum)

---

## <a id="p0699"></a>699. Falling Squares

**Độ khó:** Khó · **Tag:** Array, Segment Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/falling-squares/) · [Lời giải 4 ngôn ngữ](../../hard/0699-falling-squares/) · **[▶ Xem hoạt hình](../../hard/0699-falling-squares/animation.html)**

### Bài toán hỏi gì

Các hình vuông lần lượt được thả xuống trục số, mỗi hình cho bởi mép trái và độ dài cạnh. Một hình rơi thẳng xuống cho tới khi chạm đất hoặc chạm đỉnh một hình trước đó mà nó chồng lên (chỉ chạm mép thì không tính). Sau mỗi lần thả, cho biết chiều cao của chồng cao nhất từ trước tới giờ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `fallingSquares(positions: int[][]) → int[]`

```text
positions = [[1, 2], [2, 3], [6, 1]]
→ [2, 5, 5]

positions = [[100, 100], [200, 100]]
→ [100, 100]

positions = [[5, 3]]
→ [3]
```

### Giải thích ví dụ

Hình đầu nằm trên đoạn từ 1 đến 3, cao 2. Hình thứ hai trải từ 2 đến 5, chồng lên hình đầu nên đỉnh ở độ cao `2 + 3 = 5`. Hình thứ ba từ 6 đến 7 rơi xuống đất, chỉ cao 1, nên chồng cao nhất vẫn là 5.

### Giới hạn

- `1 ≤ positions.length ≤ 1000`
- `1 ≤ left_i ≤ 10⁸`
- `1 ≤ sideLength_i ≤ 10⁶`

### Cách nghĩ

- **Mô hình hóa:** coi mặt đất là một "hồ sơ độ cao" trên các ô nguyên. Hình vuông phủ các ô `left .. left + side - 1`. Nó dừng ở độ cao **lớn nhất** đang có trên các ô đó, và sau khi dừng thì **mọi** ô ấy có độ cao `đáy + side`.
- Vậy mỗi lần thả cần hai thao tác trên một đoạn: **hỏi max trên đoạn** và **gán cùng một giá trị cho cả đoạn**.
- **Ngây thơ:** lưu danh sách các hình đã rơi; hình mới so với từng hình cũ xem có chồng lên không, lấy đỉnh cao nhất. O(n²), với n tới 1000 thì vẫn qua. Đây là lời giải nên nghĩ ra đầu tiên.
- **Câu hỏi mở khóa cho lời giải tổng quát:** *cấu trúc nào làm cả "max đoạn" lẫn "gán đoạn" trong O(log n)?* Đó là **cây phân đoạn với cập nhật lười** (lazy propagation): nút giữ max của đoạn mình, và một nhãn "cả đoạn này vừa bị gán thành h" chưa đẩy xuống con.
- **Trở ngại:** tọa độ lên tới cỡ 10⁸, không dựng cây trên từng ô được. Ta **nén tọa độ**: chỉ giữ ô đầu và ô cuối của mỗi hình. Hai đoạn ô đóng giao nhau khi và chỉ khi các chỉ số nén của chúng giao nhau, nên câu trả lời không đổi, và chỉ còn tối đa 2n điểm.
- Để ý: dùng ô cuối `left + side - 1` (không phải `left + side`) chính là cách xử lý chi tiết "chạm mép không tính".

### Kiến thức cần có trước

- Cây phân đoạn: truy vấn và cập nhật đoạn, xem [307. Range Sum Query - Mutable](#p0307).
- Cập nhật lười (lazy propagation): ghi nhãn ở nút cha, chỉ đẩy xuống khi cần đi sâu hơn.
- Nén tọa độ: sắp xếp, loại trùng, ánh xạ giá trị sang chỉ số.
- Kiểm tra hai đoạn giao nhau, như trong [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).

### Ý tưởng và sơ đồ

Thả ba hình `[1, 2]`, `[2, 3]`, `[6, 1]`. Các ô đầu/cuối là 1, 2, 2, 4, 6, 6; nén thành `[1, 2, 4, 6]` với chỉ số 0..3:

```mermaid
flowchart TD
    A["Hình 1: ô 1..2 → chỉ số 0..1<br/>max đoạn = 0, cao = 0 + 2 = 2<br/>gán 0..1 = 2, best = 2"] --> B["Hình 2: ô 2..4 → chỉ số 1..2<br/>max đoạn = 2 (ô 2 thuộc hình 1)<br/>cao = 2 + 3 = 5, gán 1..2 = 5, best = 5"]
    B --> C["Hình 3: ô 6..6 → chỉ số 3..3<br/>max đoạn = 0, cao = 1<br/>gán 3..3 = 1, best = 5"]
    C --> R(["Kết quả: [2, 5, 5]"])
```

Mỗi lần gọi hàm trên cây phân đoạn quyết định theo vị trí của đoạn nút so với đoạn cần xử lý:

```mermaid
flowchart TD
    N["Nút phụ trách đoạn lo..hi"] --> Q1{"Rời hẳn đoạn l..r?"}
    Q1 -- "Có" --> Z(["query trả 0, assign bỏ qua"])
    Q1 -- "Không" --> Q2{"Nằm trọn trong l..r?"}
    Q2 -- "Có" --> W(["query trả top<br/>assign: top = lazy = h"])
    Q2 -- "Không" --> P["Đẩy nhãn lazy xuống hai con"]
    P --> C2["Gọi đệ quy hai con<br/>assign: top = max của hai con"]
```

Vì sao gán được thay vì "lấy max"? Độ cao mới `h` bằng max trên đoạn cộng `side`, nên `h` lớn hơn mọi giá trị đang có trong đoạn: gán đè là đúng. Nhãn lazy bằng 0 nghĩa là "không có gì", an toàn vì mọi độ cao được gán đều dương.

### Các bước giải

1. Gom `left` và `left + side - 1` của mọi hình, sắp xếp, loại trùng, ánh xạ sang chỉ số.
2. Tạo cây phân đoạn trên `m` chỉ số với hai mảng `top` (max đoạn) và `lazy` (giá trị gán đang chờ).
3. Với mỗi hình, lấy đoạn nén `[l, r]`: `h = query(l, r) + side`, rồi `assign(l, r, h)`.
4. Cập nhật `best = max(best, h)` và thêm `best` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp tọa độ, rồi mỗi hình một truy vấn và một lần gán O(log n).
- **Bộ nhớ:** O(n) cho tọa độ nén và cây phân đoạn (4m phần tử).

### Sau bài này bạn nên biết

- Nhận diện cặp thao tác **"cập nhật đoạn + truy vấn đoạn"**: đó là tín hiệu của cây phân đoạn có lazy.
- **Nén tọa độ** khi tọa độ lớn mà số điểm thật sự quan trọng ít; cẩn thận với ranh giới mở/đóng (ở đây là ô cuối `left + side - 1`).
- Khi n nhỏ, lời giải O(n²) đơn giản là lựa chọn hợp lý; cây phân đoạn là công cụ cho n lớn hoặc nhiều truy vấn.
- Đừng quên **đẩy nhãn lazy** trước khi đi xuống con, và **cập nhật lại nút cha** sau khi sửa con.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): cây phân đoạn cơ bản, nên nắm trước.
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218): cũng là "hồ sơ độ cao" của các hình chữ nhật, giải bằng quét đường và heap.
- [732. My Calendar III](#p0732): đếm chồng chéo lớn nhất của các đoạn, giải được bằng cây phân đoạn động hoặc mảng hiệu.
- [715. Range Module](12-ma-tran-khoang-mo-phong.md#p0715): thêm, xóa và hỏi các đoạn, một bài cập nhật đoạn khó hơn.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Ordered Set, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Ordered Set, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Ordered Set, Segment Tree)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Ordered Set, Segment Tree)

---

## <a id="p0724"></a>724. Find Pivot Index

**Độ khó:** Dễ · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/find-pivot-index/) · [Lời giải 4 ngôn ngữ](../../easy/0724-find-pivot-index/) · **[▶ Xem hoạt hình](../../easy/0724-find-pivot-index/animation.html)**

### Bài toán hỏi gì

Tìm vị trí đầu tiên (từ trái sang) trong mảng sao cho tổng các phần tử bên trái nó bằng tổng các phần tử bên phải nó; phía nào không có phần tử thì tổng bằng 0. Không có vị trí như vậy thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pivotIndex(nums: int[]) → int`

```text
nums = [1, 7, 3, 6, 5, 6]
→ 3

nums = [1, 2, 3]
→ -1

nums = [2, 1, -1]
→ 0
```

### Giải thích ví dụ

Tại chỉ số 3 (số `6`), tổng bên trái là `1 + 7 + 3 = 11` và tổng bên phải là `5 + 6 = 11`, bằng nhau. Các chỉ số trước đó đều không cân, vì tổng bên trái chỉ là 0, 1 và 8, còn bên phải là 27, 20 và 17.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-1000 ≤ nums[i] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí, cộng lại toàn bộ bên trái và bên phải: O(n²).
- **Câu hỏi then chốt:** khi đi từ trái sang, tổng bên trái chỉ cần **cộng dồn**. Còn tổng bên phải thì sao? Nếu biết **tổng cả mảng** `total`, thì bên phải tại `i` chính là `total - left - nums[i]`. Không cần mảng phụ nào.
- Đây là ứng dụng đơn giản nhất của **tổng tiền tố**: một đại lượng của "phần còn lại" suy ra được từ tổng toàn cục trừ đi phần đã đi qua.
- Chú ý mảng có thể có số âm, nên không thể dùng hai con trỏ kiểu "bên nào nhỏ thì tiến"; tổng không đơn điệu.

### Kiến thức cần có trước

- Duyệt mảng, cộng dồn.
- Ý niệm tổng tiền tố ([303. Range Sum Query - Immutable](#p0303)).

### Ý tưởng và sơ đồ

Với `nums = [1, 7, 3, 6, 5, 6]`, `total = 28`:

```mermaid
flowchart LR
    A["i = 0<br/>left 0, right 27"] --> B["i = 1<br/>left 1, right 20"]
    B --> C["i = 2<br/>left 8, right 17"]
    C --> D["i = 3<br/>left 11, right 11"]
    D --> R(["Bằng nhau: trả về 3"])
```

Quy tắc kiểm tra tại mỗi bước:

```mermaid
flowchart TD
    X["Xét nums[i], left = tổng trước i"] --> Q{"left == total - left - nums[i]?"}
    Q -- "Có" --> OK(["Trả về i"])
    Q -- "Không" --> U["left += nums[i]"] --> X
```

### Các bước giải

1. Tính `total` của cả mảng.
2. `left = 0`; duyệt `i` từ 0: nếu `left == total - left - nums[i]` thì trả về `i`.
3. Ngược lại cộng `nums[i]` vào `left`.
4. Hết mảng mà chưa tìm thấy thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẹo "**phần bên phải = tổng - phần bên trái - phần tử hiện tại**" giúp tránh mảng hậu tố.
- Kiểm tra **trước** khi cộng phần tử hiện tại vào `left`, vì phần tử trục không thuộc bên nào.
- Vị trí 0 và vị trí cuối vẫn có thể là đáp án (một bên rỗng có tổng 0), ví dụ `[2, 1, -1]` trả về 0.

### Bài nâng cao gợi ý

- [1991. Find the Middle Index in Array](#p1991): cùng bài với cách phát biểu khác.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): tích tiền tố và hậu tố thay cho tổng.
- [560. Subarray Sum Equals K](#p0560): tổng tiền tố kết hợp bảng băm để đếm mảng con.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p0732"></a>732. My Calendar III

**Độ khó:** Khó · **Tag:** Binary Search, Design, Segment Tree, Prefix Sum, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/my-calendar-iii/) · [Lời giải 4 ngôn ngữ](../../hard/0732-my-calendar-iii/) · **[▶ Xem hoạt hình](../../hard/0732-my-calendar-iii/animation.html)**

### Bài toán hỏi gì

Mọi lượt đặt `[start, end)` đều được nhận. Sau mỗi lượt, cho biết số lượt lớn nhất cùng phủ một thời điểm tính đến lúc đó (độ chồng lấn lớn nhất).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyCalendarThree()
book(startTime: int, endTime: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyCalendarThree()
book(10, 20) → 1
book(50, 60) → 1
book(10, 40) → 2
book(5, 15) → 3
book(5, 10) → 3
book(25, 55) → 3
```

### Giải thích ví dụ

Hai lượt đầu tách rời nhau nên độ chồng lấn là 1. Lượt `[10, 40)` phủ lên `[10, 20)` nên thành 2. Lượt `[5, 15)` phủ thêm phần từ 10 đến 15, nơi đã có hai lượt, nên thành 3. Hai lượt cuối không tạo ra chỗ nào có tới 4 lượt nên kết quả vẫn là 3.

### Giới hạn

- `0 ≤ startTime < endTime ≤ 10⁹`
- Có tối đa `400` lệnh gọi `book`

### Cách nghĩ

- **Ngây thơ:** sau mỗi lượt, với từng đầu mút đã xuất hiện, đếm xem có bao nhiêu lượt phủ nó. O(n²) mỗi lần, O(n³) tổng; với 400 lượt gọi là quá chậm một cách không cần thiết.
- **Đổi góc nhìn: quét đường.** Thay mỗi lượt bằng hai **sự kiện**: `+1` tại `start` và `-1` tại `end`. Đi qua các mốc thời gian theo thứ tự tăng dần và cộng dồn, ta có đúng số lượt đang phủ đoạn giữa hai mốc liên tiếp. Độ chồng lấn lớn nhất là giá trị cộng dồn lớn nhất.
- Đây chính là **mảng hiệu** (difference array) quen thuộc, chỉ khác là toạ độ tới `10^9` nên ta dùng một **bản đồ có thứ tự** (thời điểm → thay đổi) thay cho mảng.
- **Khoảng nửa mở được xử lý tự nhiên:** tại cùng một thời điểm, `-1` của lượt kết thúc và `+1` của lượt bắt đầu nằm chung một mục trong bản đồ và triệt tiêu nhau trước khi cộng dồn, nên hai lượt chỉ chạm nhau không bị tính là chồng.
- **Khi nào cần mạnh hơn:** nếu số lượt gọi lớn, mỗi lần quét lại O(n) trở thành nút thắt; khi đó dùng **cây phân đoạn động** với "cộng đoạn lười + max", mỗi lượt O(log C). Với giới hạn của bài, quét lại là đủ và dễ đúng hơn nhiều.

### Kiến thức cần có trước

- Tổng tiền tố và mảng hiệu ([303. Range Sum Query - Immutable](#p0303)).
- Bản đồ có thứ tự (`SortedDictionary` trong C#), hoặc mảng đã sắp cộng tìm kiếm nhị phân để chèn.
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729), [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731): các phiên bản trước của cùng bài.

### Ý tưởng và sơ đồ

Mẫu của đề, sau khi đã đặt đủ sáu lượt `[10, 20)`, `[50, 60)`, `[10, 40)`, `[5, 15)`, `[5, 10)`, `[25, 55)`, bản đồ sự kiện và giá trị cộng dồn là:

```mermaid
flowchart LR
    T5["t = 5<br/>+2 → 2"] --> T10["t = 10<br/>+2 - 1 → 3"]
    T10 --> T15["t = 15<br/>-1 → 2"] --> T20["t = 20<br/>-1 → 1"]
    T20 --> T25["t = 25<br/>+1 → 2"] --> T40["t = 40<br/>-1 → 1"]
    T40 --> T50["t = 50<br/>+1 → 2"] --> T55["t = 55<br/>-1 → 1"] --> T60["t = 60<br/>-1 → 0"]
```

Giá trị lớn nhất là 3 (trên đoạn `[10, 15)`), khớp với đáp án cuối `3`. Chuỗi đáp án sau từng lượt là `1, 1, 2, 3, 3, 3`.

Mỗi lần `book`:

```mermaid
flowchart TD
    B["book(s, e)"] --> U["delta[s] += 1<br/>delta[e] -= 1"]
    U --> W["duyệt các mốc theo thứ tự<br/>running += delta[t]"]
    W --> M["best = max(best, running)"]
    M --> R(["trả best"])
```

### Các bước giải

1. Giữ bản đồ có thứ tự `delta` (thời điểm → thay đổi số lượt).
2. `book(s, e)`: `delta[s] += 1`, `delta[e] -= 1`.
3. Duyệt `delta` theo thời điểm tăng dần, cộng dồn và ghi lại giá trị lớn nhất.
4. Trả giá trị lớn nhất đó.

### Độ phức tạp

- **Thời gian:** O(n) mỗi lần gọi (chèn O(log n) với bản đồ cây, hoặc O(n) với mảng; quét O(n)), O(n²) tổng.
- **Bộ nhớ:** O(n) cho bản đồ sự kiện.

### Sau bài này bạn nên biết

- **Quét đường + sự kiện `+1/-1`** là công cụ chuẩn cho mọi câu hỏi "tại một thời điểm có bao nhiêu khoảng đang mở".
- Khi toạ độ lớn và thưa, thay mảng hiệu bằng bản đồ có thứ tự (nén toạ độ ngầm).
- Gộp sự kiện cùng thời điểm vào một mục để khoảng nửa mở được xử lý đúng mà không cần quy tắc ưu tiên riêng.
- Nhận ra lúc nào cần nâng lên cây phân đoạn động: khi số truy vấn lớn và mỗi truy vấn cần max trên đoạn.

### Bài nâng cao gợi ý

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218): quét đường với các sự kiện, cần thêm heap để biết chiều cao lớn nhất.
- [1094. Car Pooling](#p1094): mảng hiệu trên toạ độ nhỏ, kiểm tra sức chứa.
- [699. Falling Squares](#p0699): max trên đoạn với cập nhật, cây phân đoạn có nén toạ độ.
- [715. Range Module](12-ma-tran-khoang-mo-phong.md#p0715): duy trì tập khoảng rời nhau với thêm, xóa và truy vấn.

### Bài liên quan (cùng tag)

- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Binary Search, Design, Ordered Set, Prefix Sum, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Binary Search, Design, Ordered Set, Segment Tree)
- [2424. Longest Uploaded Prefix](15-thiet-ke-cau-truc-du-lieu.md#p2424) (Binary Search, Design, Ordered Set, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Binary Search, Ordered Set, Segment Tree)
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Binary Search, Design, Ordered Set)

---

## <a id="p0798"></a>798. Smallest Rotation with Highest Score

**Độ khó:** Khó · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-rotation-with-highest-score/) · [Lời giải 4 ngôn ngữ](../../hard/0798-smallest-rotation-with-highest-score/) · **[▶ Xem hoạt hình](../../hard/0798-smallest-rotation-with-highest-score/animation.html)**

### Bài toán hỏi gì

Xoay trái mảng `k` bước (phần tử `nums[k]` lên đầu). Sau khi xoay, mỗi phần tử có giá trị **không lớn hơn chỉ số mới** của nó được 1 điểm. Tìm `k` cho tổng điểm cao nhất; nếu hòa, chọn `k` nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `bestRotation(nums: int[]) → int`

```text
nums = [2, 3, 1, 4, 0]
→ 3

nums = [1, 3, 0, 2, 4]
→ 0

nums = [0]
→ 0
```

### Giải thích ví dụ

Xoay `k = 3` bước được `[4, 0, 2, 3, 1]`: các số 0, 2, 3, 1 đứng ở chỉ số 1, 2, 3, 4 nên đều được điểm, chỉ số 4 ở chỉ số 0 là không, tổng 4 điểm. Các cách khác kém hơn: `k = 0` được 2 điểm, còn `k = 1`, `k = 2` và `k = 4` đều được 3 điểm.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] < nums.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi `k`, chấm điểm lại cả mảng: O(n²), với n = 10⁵ là quá chậm.
- **Lật góc nhìn:** thay vì hỏi "với mỗi `k`, có bao nhiêu phần tử được điểm?", hãy hỏi "**với mỗi phần tử, những `k` nào cho nó điểm?**". Nếu tập đó có cấu trúc đẹp (một đoạn), ta cộng dồn được cho mọi `k` cùng lúc.
- **Tính tập `k` cho phần tử ở chỉ số `i`, giá trị `v`:** sau khi xoay trái `k`, nó nằm ở chỉ số `(i - k) mod n`. Nó được điểm khi chỉ số mới `j` thuộc `v, v+1, ..., n-1`. Ngược lại, `k = (i - j) mod n`. Khi `j` chạy từ `n - 1` lùi về `v`, `k` chạy liên tục từ `(i + 1) mod n` tới `(i - v) mod n`. Đó là **một đoạn vòng** gồm đúng `n - v` giá trị của `k`.
- **Cộng 1 trên một đoạn cho n phần tử** là việc của **mảng hiệu (difference array)**: mỗi đoạn tốn O(1), cuối cùng lấy tổng tiền tố ra điểm của từng `k`. Đoạn vòng bị "quấn" qua `n - 1` thì tách làm hai đoạn thường.
- Duyệt `k` tăng dần, chỉ cập nhật khi **lớn hơn hẳn** để tự động chọn `k` nhỏ nhất khi hòa.

### Kiến thức cần có trước

- Mảng hiệu: cộng một giá trị lên đoạn `[a, b]` bằng `diff[a] += 1`, `diff[b+1] -= 1`, rồi lấy tổng tiền tố.
- Số học modulo cho chỉ số vòng tròn (cẩn thận số âm trong JS, C#).
- Bài xoay mảng cơ bản: [189. Rotate Array](02-hai-con-tro.md#p0189).

### Ý tưởng và sơ đồ

Phần tử nào cho điểm ở những `k` nào, ví dụ `nums = [2, 3, 1, 4, 0]` (n = 5):

```mermaid
flowchart TD
    E0["i = 0, v = 2<br/>k từ 1 tới 3"] --> D["Mảng hiệu<br/>cộng 1 trên từng đoạn"]
    E1["i = 1, v = 3<br/>k từ 2 tới 3"] --> D
    E2["i = 2, v = 1<br/>k từ 3 tới 1 (quấn: 3..4 và 0..1)"] --> D
    E3["i = 3, v = 4<br/>k từ 4 tới 4"] --> D
    E4["i = 4, v = 0<br/>k từ 0 tới 4 (mọi k)"] --> D
    D --> P["Tổng tiền tố: điểm theo k<br/>[2, 3, 3, 4, 3]"]
    P --> R(["k tốt nhất = 3"])
```

Cách đổi một đoạn vòng thành thao tác trên mảng hiệu:

```mermaid
flowchart TD
    S["lo = (i + 1) mod n<br/>hi = (i - v) mod n"] --> Q{"lo ≤ hi?"}
    Q -- "Có" --> A["Cộng 1 trên [lo, hi]"]
    Q -- "Không (quấn vòng)" --> B["Cộng 1 trên [lo, n - 1]<br/>và trên [0, hi]"]
```

### Các bước giải

1. Tạo `diff` dài `n + 1`, toàn số 0.
2. Với mỗi `i`, giá trị `v`: tính `lo = (i + 1) mod n`, `hi = (i - v) mod n` (lấy modulo không âm); cộng 1 trên đoạn vòng `[lo, hi]` như sơ đồ.
3. Cộng dồn `diff` theo `k = 0 .. n-1`; giữ `k` đầu tiên có điểm lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n): mỗi phần tử cập nhật O(1), thêm một lượt tổng tiền tố.
- **Bộ nhớ:** O(n) cho mảng hiệu.

### Sau bài này bạn nên biết

- Mẫu **"đổi vai trò vòng lặp"**: từ "mỗi truy vấn đếm phần tử" sang "mỗi phần tử đóng góp cho một đoạn truy vấn", rồi dùng mảng hiệu.
- Đoạn trên vòng tròn: tách thành hai đoạn khi quấn qua cuối.
- Trong JS và C#, `%` có thể trả số âm; dùng `((a % n) + n) % n`.
- Kiểm chứng nhanh bằng lời giải O(n²) trên mảng nhỏ: lỗi lệch một ở biên đoạn rất dễ xảy ra.

### Bài nâng cao gợi ý

- [1094. Car Pooling](#p1094): mảng hiệu trên trục thời gian để kiểm tra sức chứa.
- [1109. Corporate Flight Bookings](#p1109): cộng giá trị trên nhiều đoạn, bài mảng hiệu kinh điển.
- [2381. Shifting Letters II](#p2381): mảng hiệu kết hợp phép dịch vòng chữ cái.
- [1674. Minimum Moves to Make Array Complementary](12-ma-tran-khoang-mo-phong.md#p1674): mảng hiệu trên miền đáp án, cùng tư duy "mỗi phần tử đóng góp cho một đoạn".

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p0848"></a>848. Shifting Letters

**Độ khó:** Trung bình · **Tag:** Array, String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/shifting-letters/) · [Lời giải 4 ngôn ngữ](../../medium/0848-shifting-letters/) · **[▶ Xem hoạt hình](../../medium/0848-shifting-letters/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ thường và một mảng số dịch. Số dịch thứ `i` đẩy **mỗi** chữ trong `i + 1` chữ đầu tiên tiến lên trong bảng chữ cái từng ấy bước (quá `z` thì quay về `a`). Trả về chuỗi sau khi áp dụng hết các lần dịch.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shiftingLetters(s: string, shifts: int[]) → string`

```text
s = "abc", shifts = [3, 5, 9]
→ "rpl"

s = "aaa", shifts = [1, 2, 3]
→ "gfd"

s = "z", shifts = [1]
→ "a"
```

### Giải thích ví dụ

Chữ `a` chịu cả ba lần dịch, tổng `3 + 5 + 9 = 17` bước, thành `r`. Chữ `b` chịu hai lần dịch sau, `5 + 9 = 14` bước, thành `p`. Chữ `c` chỉ chịu lần cuối, 9 bước, thành `l`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `shifts.length = s.length`
- `0 ≤ shifts[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** áp dụng từng lần dịch lên tiền tố tương ứng: lần thứ `i` sửa `i + 1` chữ, tổng O(n²). Với n tới 10⁵ là quá chậm.
- **Đổi góc nhìn:** thay vì hỏi "lần dịch này ảnh hưởng chữ nào", hãy hỏi ngược lại: **chữ thứ `i` bị dịch tổng cộng bao nhiêu?** Nó nằm trong tiền tố của mọi lần dịch `j ≥ i`, nên tổng dịch là `shifts[i] + shifts[i+1] + ... + shifts[n-1]`, tức một **tổng hậu tố**.
- Tổng hậu tố tính được trong một lượt từ phải sang trái, mỗi bước cộng thêm một phần tử.
- **Chỉ cần phần dư 26:** dịch 26 bước là quay về chỗ cũ. Lấy `mod 26` sau mỗi lần cộng giữ biến tổng luôn nhỏ, tránh tràn số khi mỗi số dịch tới 10⁹ và có 10⁵ số (tổng tới 10¹⁴, vượt `int` 32 bit).

### Kiến thức cần có trước

- Tổng tiền tố / hậu tố, như trong [303. Range Sum Query - Immutable](#p0303).
- Số học đồng dư: `(a + b) mod m = ((a mod m) + (b mod m)) mod m`.
- Chuyển chữ cái sang số: `c - 'a'` và ngược lại.

### Ý tưởng và sơ đồ

Lần theo `s = "abc"`, `shifts = [3, 5, 9]`, đi từ phải sang trái:

```mermaid
flowchart RL
    C["i = 2: total = 9<br/>c + 9 = l"] --> B["i = 1: total = 9 + 5 = 14<br/>b + 14 = p"]
    B --> A["i = 0: total = 14 + 3 = 17<br/>a + 17 = r"]
    A --> R(["'rpl'"])
```

Vì sao tổng hậu tố đúng: mỗi lần dịch phủ một tiền tố.

```mermaid
flowchart TD
    S0["shifts[0] = 3 phủ chữ 0"] --> X0["chữ 0 nhận 3 + 5 + 9"]
    S1["shifts[1] = 5 phủ chữ 0..1"] --> X0
    S1 --> X1["chữ 1 nhận 5 + 9"]
    S2["shifts[2] = 9 phủ chữ 0..2"] --> X0
    S2 --> X1
    S2 --> X2["chữ 2 nhận 9"]
```

### Các bước giải

1. `total = 0`; duyệt `i` từ `n - 1` về 0.
2. `total = (total + shifts[i]) mod 26`.
3. Chữ mới tại `i` là `(s[i] - 'a' + total) mod 26 + 'a'`.
4. Ghép các chữ lại thành chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho chuỗi kết quả (O(1) phụ trợ).

### Sau bài này bạn nên biết

- Mẫu **"đảo chiều đóng góp"**: thay vì phát mỗi thao tác tới nhiều phần tử, hãy để mỗi phần tử gom tổng các thao tác chạm tới nó.
- Thao tác trên **tiền tố** → tổng **hậu tố**; thao tác trên **đoạn bất kỳ** → mảng hiệu (difference array).
- Bẫy tràn số: trong C#/Java, cộng dồn 10⁵ số cỡ 10⁹ sẽ tràn `int`; lấy mod ngay khi cộng.

### Bài nâng cao gợi ý

- [2381. Shifting Letters II](#p2381): mỗi lần dịch phủ một đoạn bất kỳ và có thể dịch lùi, cần mảng hiệu.
- [1109. Corporate Flight Bookings](#p1109): cộng giá trị lên nhiều đoạn, cùng kỹ thuật mảng hiệu.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): kết hợp tích tiền tố và tích hậu tố.

### Bài liên quan (cùng tag)

- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Prefix Sum, String)
- [1769. Minimum Number of Operations to Move All Balls to Each Box](#p1769) (Array, Prefix Sum, String)
- [2055. Plates Between Candles](#p2055) (Array, Prefix Sum, String)
- [2381. Shifting Letters II](#p2381) (Array, Prefix Sum, String)
- [2391. Minimum Amount of Time to Collect Garbage](#p2391) (Array, Prefix Sum, String)
- [2559. Count Vowel Strings in Ranges](#p2559) (Array, Prefix Sum, String)

---

## <a id="p0850"></a>850. Rectangle Area II

**Độ khó:** Khó · **Tag:** Array, Segment Tree, Sweep Line, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/rectangle-area-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0850-rectangle-area-ii/) · **[▶ Xem hoạt hình](../../hard/0850-rectangle-area-ii/animation.html)**

### Bài toán hỏi gì

Cho tối đa 200 hình chữ nhật song song với trục, tọa độ tới 10⁹, có thể chồng lên nhau. Tính diện tích phần hợp của chúng (mỗi điểm bị phủ chỉ tính một lần), lấy phần dư khi chia cho 10⁹ + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rectangleArea(rectangles: int[][]) → int`

```text
rectangles = [[0, 0, 2, 2], [1, 0, 2, 3], [1, 0, 3, 1]]
→ 6

rectangles = [[0, 0, 1000000000, 1000000000]]
→ 49

rectangles = [[0, 0, 1, 1], [2, 2, 3, 3]]
→ 2
```

### Giải thích ví dụ

Hình thứ nhất có diện tích 4. Hình thứ hai chỉ góp thêm phần nhô lên trên từ độ cao 2 tới 3, diện tích 1. Hình thứ ba chỉ góp thêm ô vuông từ hoành độ 2 tới 3, diện tích 1. Tổng phần hợp là `4 + 1 + 1 = 6`.

### Giới hạn

- `1 ≤ rectangles.length ≤ 200`
- `rectangles[i].length = 4`
- `0 ≤ x_i1, y_i1, x_i2, y_i2 ≤ 10⁹`
- `x_i1 ≤ x_i2`
- `y_i1 ≤ y_i2`
- Mọi hình chữ nhật đều có diện tích khác 0

### Cách nghĩ

- **Ngây thơ 1:** tô từng ô vuông đơn vị: tọa độ tới 10⁹ nên không thể.
- **Ngây thơ 2:** bao hàm - loại trừ (cộng từng hình, trừ giao từng cặp, cộng giao từng bộ ba...): có 2ⁿ số hạng, không khả thi với n = 200.
- **Quan sát then chốt 1 (nén tọa độ):** chỉ có tối đa 400 giá trị x và 400 giá trị y "quan trọng" (các cạnh). Giữa hai giá trị liên tiếp, không có gì thay đổi. Vậy mặt phẳng được chia thành lưới tối đa 400 × 400 ô không đều, mỗi ô hoặc bị phủ hoàn toàn hoặc không.
- **Quan sát then chốt 2 (đường quét):** cho một đường thẳng đứng quét từ trái sang phải. Giữa hai sự kiện x liên tiếp (cạnh trái hoặc cạnh phải của hình nào đó), tập hình cắt đường quét không đổi, nên phần bị phủ là một **dải** rộng `dx` và cao bằng **tổng độ dài bị phủ trên đường quét**. Diện tích hợp = tổng `độ dài phủ × dx` qua các dải.
- **Duy trì độ dài phủ:** các giá trị y chia đường quét thành các đoạn sơ cấp; với mỗi đoạn giữ `cover[i]` = số hình đang mở phủ nó. Cạnh trái cộng 1, cạnh phải trừ 1. Độ dài phủ = tổng độ dài các đoạn có `cover > 0`. Với n = 200, cập nhật và cộng lại O(n) mỗi sự kiện là đủ nhanh; cây phân đoạn sẽ đưa xuống O(log n).
- **Bẫy tràn số:** độ dài phủ và `dx` đều có thể tới 10⁹, tích tới 10¹⁸. C# `long` chứa được (tối đa ~9,2 · 10¹⁸) nhưng số thực của JavaScript chỉ chính xác tới 2⁵³ ≈ 9 · 10¹⁵, nên JS/TS phải nhân bằng `BigInt`. Lấy mod sau mỗi lần cộng.

### Kiến thức cần có trước

- Nén tọa độ: sắp xếp giá trị phân biệt, ánh xạ giá trị sang chỉ số.
- Kỹ thuật đường quét với sự kiện mở/đóng, như trong [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218).
- Số học modulo và giới hạn của kiểu số (int32, int64, double).

### Ý tưởng và sơ đồ

Ví dụ ba hình `[0,0,2,2]`, `[1,0,2,3]`, `[1,0,3,1]`. Sự kiện x: 0, 1, 2, 3. Các giá trị y: 0, 1, 2, 3.

```mermaid
flowchart LR
    A["x = 0: mở hình 1<br/>phủ y 0..2, dài 2"] -- "dải x 0..1<br/>2 × 1 = 2" --> B["x = 1: mở hình 2, 3<br/>phủ y 0..3, dài 3"]
    B -- "dải x 1..2<br/>3 × 1 = 3" --> C["x = 2: đóng hình 1, 2<br/>còn hình 3: y 0..1, dài 1"]
    C -- "dải x 2..3<br/>1 × 1 = 1" --> D["x = 3: đóng hình 3"]
    D --> R(["Tổng 2 + 3 + 1 = 6"])
```

Xử lý một sự kiện:

```mermaid
flowchart TD
    E["Sự kiện (x, delta, y1, y2)"] --> ADD["area += covered × (x - prevX)<br/>(nhân 64 bit / BigInt, rồi mod)"]
    ADD --> UP["prevX = x<br/>cover[i] += delta với mọi đoạn trong [y1, y2)"]
    UP --> RE["covered = tổng độ dài đoạn có cover > 0"]
    RE --> N["Sự kiện tiếp theo"]
```

Chú ý thứ tự: **cộng diện tích trước, cập nhật sau**, vì dải bên trái `x` thuộc về trạng thái cũ.

### Các bước giải

1. Gom và sắp xếp các giá trị y phân biệt; lập bảng giá trị → chỉ số.
2. Mỗi hình tạo hai sự kiện `(x1, +1, y1, y2)` và `(x2, -1, y1, y2)`; sắp xếp theo x.
3. Duyệt sự kiện: cộng `covered × (x - prevX)` vào đáp án (mod 10⁹ + 7), đặt `prevX = x`.
4. Cộng `delta` vào `cover[i]` cho các đoạn từ chỉ số của `y1` tới trước chỉ số của `y2`; tính lại `covered`.
5. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n²): 2n sự kiện, mỗi sự kiện cập nhật và cộng lại O(n) đoạn. Dùng cây phân đoạn thì còn O(n log n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- **Nén tọa độ + đường quét** là bộ đôi chuẩn cho bài hình học trên trục song song với tọa độ lớn.
- Bài hai chiều thường quy về một chuỗi bài **một chiều** trên đường quét (ở đây: độ dài hợp các đoạn).
- Luôn ước lượng độ lớn trung gian: 10⁹ × 10⁹ vượt độ chính xác của `double`. Trong JS dùng `BigInt` hoặc tách phép nhân.
- Muốn nhanh hơn: cây phân đoạn lưu "số lần phủ" và "độ dài phủ" của mỗi nút, không cần đẩy lười.

### Bài nâng cao gợi ý

- [223. Rectangle Area](05-toan-va-bit.md#p0223): chỉ hai hình chữ nhật, tính bằng công thức giao.
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218): đường quét với sự kiện mở/đóng và đống ưu tiên.
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391): kiểm tra các hình có ghép khít thành một hình lớn không.
- [732. My Calendar III](#p0732): đường quét một chiều đếm độ chồng lấn lớn nhất.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Ordered Set, Segment Tree, Sweep Line)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Ordered Set, Segment Tree)
- [699. Falling Squares](#p0699) (Array, Ordered Set, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Ordered Set, Segment Tree)

---

## <a id="p0915"></a>915. Partition Array into Disjoint Intervals

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-array-into-disjoint-intervals/) · [Lời giải 4 ngôn ngữ](../../medium/0915-partition-array-into-disjoint-intervals/) · **[▶ Xem hoạt hình](../../medium/0915-partition-array-into-disjoint-intervals/animation.html)**

### Bài toán hỏi gì

Cắt mảng thành hai phần liền nhau, đều khác rỗng, sao cho mọi phần tử bên trái đều không lớn hơn mọi phần tử bên phải. Trả về độ dài nhỏ nhất có thể của phần trái (đề đảm bảo luôn cắt được).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `partitionDisjoint(nums: int[]) → int`

```text
nums = [5, 0, 3, 8, 6]
→ 3

nums = [1, 1, 1, 0, 6, 12]
→ 4

nums = [1, 1]
→ 1
```

### Giải thích ví dụ

Cắt thành `[5, 0, 3]` và `[8, 6]`: số lớn nhất bên trái là 5, số nhỏ nhất bên phải là 6. Phần trái ngắn hơn thì không được, vì số 5 luôn nằm bên trái còn số 3 hoặc số 0 sẽ rơi sang bên phải.

### Giới hạn

- `2 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁶`
- Có ít nhất một đáp án hợp lệ với dữ liệu đã cho

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí cắt `k`, tính `max(trái)` và `min(phải)` bằng cách quét lại, mất O(n²).
- **Điều kiện cắt hợp lệ** chỉ là một bất đẳng thức: `max(nums[0..k-1]) <= min(nums[k..n-1])`. Tính trước mảng **min hậu tố** và **max tiền tố** là có O(n) thời gian, O(n) bộ nhớ. Đã đủ tốt.
- **Câu hỏi để bỏ mảng phụ:** thay vì kiểm tra từng điểm cắt, hãy để phần trái **tự lớn lên khi bị ép**. Giữ `leftMax` là max của phần trái hiện tại. Gặp một số `x < leftMax` thì `x` không thể nằm bên phải (nó nhỏ hơn một phần tử bên trái), nên phần trái **bắt buộc** phải kéo dài tới `x`. Khi đó mọi thứ trước `x` đều thuộc phần trái, nên `leftMax` mới bằng max của **toàn bộ những gì đã thấy**.
- Vì vậy chỉ cần thêm một biến `seenMax` chạy song song. Phần trái chỉ mở rộng khi bị buộc, nên độ dài cuối cùng là nhỏ nhất.

### Kiến thức cần có trước

- Max tiền tố, min hậu tố.
- Tư duy "bất biến" khi duyệt một lượt: biến nào mô tả trạng thái nào.
- Bài cùng mẫu tiền tố/hậu tố: [42. Trapping Rain Water](02-hai-con-tro.md#p0042).

### Ý tưởng và sơ đồ

Quy tắc ở mỗi bước:

```mermaid
flowchart TD
    A["Đọc x = nums[i]<br/>seenMax = max(seenMax, x)"] --> Q{"x < leftMax?"}
    Q -- "Có" --> B["x buộc phải ở bên trái<br/>length = i + 1<br/>leftMax = seenMax"]
    Q -- "Không" --> C["Giữ nguyên điểm cắt"]
    B --> N["Sang i + 1"]
    C --> N
```

Lần theo `nums = [5, 0, 3, 8, 6]`:

```mermaid
flowchart LR
    S["Khởi đầu<br/>leftMax = 5, seenMax = 5<br/>length = 1"] --> A["x = 0 nhỏ hơn 5<br/>length = 2, leftMax = 5"]
    A --> B["x = 3 nhỏ hơn 5<br/>length = 3, leftMax = 5"]
    B --> C["x = 8<br/>seenMax = 8, không đổi"]
    C --> D["x = 6, không nhỏ hơn 5<br/>seenMax = 8, không đổi"]
    D --> R(["Đáp án 3: [5,0,3] | [8,6]"])
```

Chú ý: `seenMax` đã lên 8 nhưng `leftMax` vẫn là 5. Nếu sau đó gặp số 4, phần trái phải kéo tới số 4 và lúc đó `leftMax` mới nhảy lên 8, vì số 8 cũng bị kéo vào trái.

### Các bước giải

1. `leftMax = seenMax = nums[0]`, `length = 1`.
2. Với mỗi `i` từ 1: cập nhật `seenMax = max(seenMax, nums[i])`.
3. Nếu `nums[i] < leftMax`: `length = i + 1`, `leftMax = seenMax`.
4. Trả về `length`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ vài biến.

### Sau bài này bạn nên biết

- Điều kiện "mọi phần tử trái ≤ mọi phần tử phải" rút gọn thành **max trái ≤ min phải**.
- Mẹo "**mở rộng khi bị ép**": giữ một biên và chỉ đẩy nó khi có phần tử vi phạm, đồng thời giữ thêm max của mọi thứ đã thấy để cập nhật biên.
- Phải dùng **nhỏ hơn hẳn** (`<`): số bằng `leftMax` vẫn được nằm bên phải; dùng `<=` sẽ cho phần trái dài hơn cần thiết.
- Nếu chưa nghĩ ra cách O(1), phương án hai mảng tiền tố/hậu tố vẫn đúng và an toàn.

### Bài nâng cao gợi ý

- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): đếm số đoạn cắt được, cùng điều kiện max tiền tố so với phần còn lại.
- [768. Max Chunks To Make Sorted II](07-ngan-xep.md#p0768): bản có phần tử lặp, cần so max tiền tố với min hậu tố.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): dùng max tiền tố và max hậu tố để tính lượng nước đọng.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0974"></a>974. Subarray Sums Divisible by K

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/subarray-sums-divisible-by-k/) · [Lời giải 4 ngôn ngữ](../../medium/0974-subarray-sums-divisible-by-k/) · **[▶ Xem hoạt hình](../../medium/0974-subarray-sums-divisible-by-k/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con liên tiếp, khác rỗng, có tổng chia hết cho `k`. Mảng có thể chứa số âm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subarraysDivByK(nums: int[], k: int) → int`

```text
nums = [4, 5, 0, -2, -3, 1], k = 5
→ 7

nums = [5], k = 9
→ 0

nums = [-1, 2, 9], k = 2
→ 2
```

### Giải thích ví dụ

Bảy mảng con có tổng chia hết cho 5 là `[5]`, `[0]`, `[5, 0]`, `[-2, -3]`, `[0, -2, -3]`, `[5, 0, -2, -3]` và cả mảng `[4, 5, 0, -2, -3, 1]` (tổng 5).

### Giới hạn

- `1 ≤ nums.length ≤ 3·10⁴`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- `2 ≤ k ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu–cuối, tính tổng bằng tổng tiền tố: O(n²). Với n tới 3·10⁴ là quá chậm.
- **Biến đổi điều kiện:** gọi `P[i]` là tổng `i` phần tử đầu (`P[0] = 0`). Tổng đoạn `nums[i..j]` là `P[j+1] - P[i]`. Hiệu này chia hết cho `k` **khi và chỉ khi** `P[j+1]` và `P[i]` có **cùng số dư** khi chia cho `k`.
- Vậy bài toán thật ra là: *có bao nhiêu cặp tiền tố cùng số dư?* Không cần nhìn vào đoạn nào cả.
- Khi đi tới tiền tố mới có số dư `r`, nó ghép được với **mọi** tiền tố trước đó có số dư `r`. Chỉ cần một bảng đếm `count[r]`, và vì số dư nằm trong `0..k-1` nên bảng đếm là một mảng kích thước `k`, không cần bảng băm.
- **Bẫy số âm:** trong JS/TS/C#, `-7 % 5 = -2`, không phải `3`. Hai số dư `-2` và `3` thực chất cùng lớp nhưng sẽ bị đếm vào hai ô khác nhau. Phải chuẩn hóa: `((x % k) + k) % k`. Python thì `%` đã cho kết quả không âm.

### Kiến thức cần có trước

- Tổng tiền tố ([560. Subarray Sum Equals K](#p0560) là bài cùng khuôn).
- Đồng dư: `a ≡ b (mod k)` khi `a - b` chia hết cho `k`.
- Cách `%` hoạt động với số âm trong từng ngôn ngữ.

### Ý tưởng và sơ đồ

Mẫu tư duy: **đếm cặp có cùng "dấu vân tay"**. Dấu vân tay ở đây là số dư của tiền tố.

```mermaid
flowchart LR
    A["Tổng đoạn i..j<br/>= P[j+1] - P[i]"] --> B{"Chia hết cho k?"}
    B --> C["P[j+1] mod k<br/>= P[i] mod k"]
    C --> D["Đếm cặp tiền tố<br/>cùng số dư"]
```

Ví dụ `nums = [4, 5, 0, -2, -3, 1]`, `k = 5`. Số dư các tiền tố (kể cả tiền tố rỗng):

```mermaid
flowchart LR
    S["P0 = 0<br/>dư 0<br/>count[0] = 1"] --> A["+4: dư 4<br/>cộng count[4] = 0"]
    A --> B["+5: dư 4<br/>cộng 1"]
    B --> C["+0: dư 4<br/>cộng 2"]
    C --> D["-2: dư 2<br/>cộng 0"]
    D --> E["-3: dư 4<br/>cộng 3"]
    E --> F["+1: dư 0<br/>cộng 1"]
    F --> R(["Tổng = 7"])
```

Lớp dư 4 có 4 tiền tố, cho C(4, 2) = 6 cặp; lớp dư 0 có 2 tiền tố, cho 1 cặp: tổng 7.

### Các bước giải

1. Tạo mảng `count` kích thước `k`, đặt `count[0] = 1` (tiền tố rỗng).
2. Duyệt mảng, cập nhật `prefix = (prefix + x) mod k`, chuẩn hóa về không âm.
3. Cộng `count[prefix]` vào đáp án, rồi tăng `count[prefix]`.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n + k), một lượt duyệt cộng khởi tạo mảng đếm.
- **Bộ nhớ:** O(k).

### Sau bài này bạn nên biết

- "Tổng đoạn chia hết cho k" ⇔ "hai tiền tố cùng số dư". Đây là mẫu chung cho mọi điều kiện dạng `P[j] - P[i] ∈ một lớp`.
- **Khởi tạo `count[0] = 1`** để đếm cả các đoạn bắt đầu từ đầu mảng; quên dòng này là lỗi kinh điển.
- Luôn chuẩn hóa số dư khi có số âm (trừ Python).
- Khi khóa bị chặn trong một khoảng nhỏ, dùng mảng thay cho bảng băm.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](#p0560): cùng ý tưởng nhưng điều kiện là tổng bằng đúng `k`, khóa là chính tổng tiền tố.
- [523. Continuous Subarray Sum](#p0523): thêm ràng buộc độ dài ít nhất 2, cần lưu vị trí xuất hiện đầu tiên của mỗi số dư.
- [1590. Make Sum Divisible by P](#p1590): tìm đoạn ngắn nhất cần bỏ để tổng còn lại chia hết, kết hợp số dư và vị trí gần nhất.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)
- [1124. Longest Well-Performing Interval](#p1124) (Array, Hash Table, Prefix Sum)

---

## <a id="p1074"></a>1074. Number of Submatrices That Sum to Target

**Độ khó:** Khó · **Tag:** Array, Hash Table, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/) · [Lời giải 4 ngôn ngữ](../../hard/1074-number-of-submatrices-that-sum-to-target/) · **[▶ Xem hoạt hình](../../hard/1074-number-of-submatrices-that-sum-to-target/animation.html)**

### Bài toán hỏi gì

Cho một ma trận số nguyên (có thể âm) và một giá trị đích. Đếm số ma trận con hình chữ nhật, khác rỗng, có tổng các phần tử bằng đúng giá trị đích. Hai hình chữ nhật ở vị trí khác nhau được tính riêng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numSubmatrixSumTarget(matrix: int[][], target: int) → int`

```text
matrix = [[0, 1, 0], [1, 1, 1], [0, 1, 0]], target = 0
→ 4

matrix = [[1, -1], [-1, 1]], target = 0
→ 5

matrix = [[904]], target = 0
→ 0
```

### Giải thích ví dụ

Bốn ô ở bốn góc đều bằng 0, mỗi ô là một ma trận con `1 x 1` có tổng 0. Mọi hình chữ nhật lớn hơn đều chứa ít nhất một số 1 và không có số âm để bù, nên tổng khác 0. Vậy có 4 ma trận con.

### Giới hạn

- `1 ≤ matrix.length ≤ 100`
- `1 ≤ matrix[0].length ≤ 100`
- `-1000 ≤ matrix[i][j] ≤ 1000`
- `-10⁸ ≤ target ≤ 10⁸`

### Cách nghĩ

- **Ngây thơ:** một hình chữ nhật xác định bởi 4 biên (trên, dưới, trái, phải). Duyệt mọi bộ 4 biên và tính tổng nhanh bằng tổng tiền tố 2D vẫn mất O(R² · C²), khoảng 2,5 · 10⁷ phép cho ma trận 100 × 100, còn nếu cộng từng ô thì tệ hơn nhiều.
- **Câu hỏi then chốt: có thể giảm một chiều không?** Hãy **cố định hai biên trên và dưới**. Trong dải hàng đó, mỗi cột góp đúng một con số: tổng các ô của cột nằm trong dải. Một hình chữ nhật trong dải chỉ là **một đoạn cột liên tiếp**.
- Vậy với mỗi dải hàng, bài toán 2D trở thành bài 1D quen thuộc: **đếm số mảng con có tổng bằng target** ([560. Subarray Sum Equals K](#p0560)). Bài đó giải O(C) bằng tổng tiền tố + bảng băm: đoạn kết thúc tại cột `c` có tổng bằng target khi và chỉ khi có một tiền tố trước đó bằng `prefix(c) - target`.
- **Tại sao không dùng cửa sổ trượt?** Vì có số âm, tổng không đơn điệu khi mở rộng đoạn. Tổng tiền tố + bảng băm không cần tính đơn điệu.
- **Cập nhật dải nhanh:** khi kéo biên dưới xuống một hàng, tổng cột của dải mới = tổng cột cũ + hàng mới, chỉ O(C). Tổng cộng O(R² · C).

### Kiến thức cần có trước

- Tổng tiền tố và mẫu "đếm cặp tiền tố có hiệu bằng k" ([560. Subarray Sum Equals K](#p0560)).
- Bảng băm đếm tần suất.
- Tổng tiền tố 2D ([304. Range Sum Query 2D - Immutable](#p0304)) để hiểu lời giải ngây thơ.

### Ý tưởng và sơ đồ

Quy bài toán 2D về nhiều bài toán 1D:

```mermaid
flowchart TD
    A["Ma trận R × C"] --> B["Chọn hàng trên top"]
    B --> C["Kéo hàng dưới bottom từ top xuống"]
    C --> D["Cộng hàng bottom vào mảng colSum"]
    D --> E["Bài 1D: đếm đoạn của colSum<br/>có tổng = target"]
    E --> F["Tiền tố + bảng băm, O(C)"]
    F --> C
```

Ví dụ `[[1, -1], [-1, 1]]`, `target = 0`. Ba dải hàng:

```mermaid
flowchart LR
    D1["Dải hàng 0<br/>colSum = [1, -1]<br/>tiền tố 0, 1, 0<br/>1 đoạn"] --> D2["Dải hàng 0..1<br/>colSum = [0, 0]<br/>tiền tố 0, 0, 0<br/>3 đoạn"]
    D2 --> D3["Dải hàng 1<br/>colSum = [-1, 1]<br/>tiền tố 0, -1, 0<br/>1 đoạn"]
    D3 --> R(["Tổng 5"])
```

Trong dải `0..1`, mỗi cặp tiền tố bằng nhau ứng với một đoạn tổng 0: ba tiền tố `0` cho C(3, 2) = 3 đoạn (cột 0, cột 1, cả hai cột).

### Các bước giải

1. Với mỗi hàng `top`, tạo mảng `colSum` toàn 0.
2. Với mỗi `bottom` từ `top` đến hàng cuối: cộng hàng `bottom` vào `colSum`.
3. Duyệt `colSum` với tổng tiền tố chạy và bảng băm `{0: 1}`: với mỗi tiền tố, cộng `seen[prefix - target]` vào đáp án, rồi tăng `seen[prefix]`.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(R² · C). Nếu số hàng lớn hơn số cột, cố định hai cột thay vì hai hàng để được O(min(R, C)² · max(R, C)).
- **Bộ nhớ:** O(C) cho `colSum` và bảng băm.

### Sau bài này bạn nên biết

- **Giảm chiều:** bài 2D về hình chữ nhật thường giải được bằng cách cố định hai biên của một chiều rồi chạy thuật toán 1D trên chiều còn lại.
- Tổng tiền tố + bảng băm đếm được các đoạn có tổng bằng `k`, kể cả khi có số âm, điều mà cửa sổ trượt không làm được.
- Nhớ khởi tạo `seen = {0: 1}` để đếm các đoạn bắt đầu từ cột đầu tiên.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](#p0560): phiên bản 1D, chính là lõi của bài này.
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363): cùng kỹ thuật cố định hai biên, nhưng bài 1D cần tập có thứ tự để tìm tiền tố gần nhất.
- [85. Maximal Rectangle](07-ngan-xep.md#p0085): cũng cố định từng hàng làm đáy để quy về bài 1D (hình chữ nhật lớn nhất trong biểu đồ cột).

### Bài liên quan (cùng tag)

- [3548. Equal Sum Grid Partition II](12-ma-tran-khoang-mo-phong.md#p3548) (Array, Hash Table, Matrix, Prefix Sum)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073) (Array, Hash Table, Matrix)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Matrix, Prefix Sum)

---

## <a id="p1094"></a>1094. Car Pooling

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Heap (Priority Queue), Simulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/car-pooling/) · [Lời giải 4 ngôn ngữ](../../medium/1094-car-pooling/) · **[▶ Xem hoạt hình](../../medium/1094-car-pooling/animation.html)**

### Bài toán hỏi gì

Một chiếc xe chỉ chạy về một hướng và có số ghế cố định. Mỗi chuyến cho biết số khách lên xe ở vị trí `from` và xuống ở vị trí `to` (xa hơn). Hỏi có chở được tất cả các chuyến mà không lúc nào vượt quá số ghế không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `carPooling(trips: int[][], capacity: int) → bool`

```text
trips = [[2, 1, 5], [3, 3, 7]], capacity = 4
→ false

trips = [[2, 1, 5], [3, 3, 7]], capacity = 5
→ true

trips = [[2, 1, 5], [3, 5, 7]], capacity = 3
→ true
```

### Giải thích ví dụ

Từ vị trí 3 đến 5, cả hai nhóm khách cùng ở trên xe, tổng là `2 + 3 = 5` người. Xe chỉ có 4 ghế nên không chở được, trả về `false`. Ở ví dụ thứ hai có 5 ghế thì vừa đủ.

### Giới hạn

- `1 ≤ trips.length ≤ 1000`
- `trips[i].length = 3`
- `1 ≤ numPassengers_i ≤ 100`
- `0 ≤ from_i < to_i ≤ 1000`
- `1 ≤ capacity ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi chuyến, cộng số khách vào **mọi** vị trí từ `from` tới `to - 1`, rồi kiểm tra mảng tải. Mỗi chuyến tốn O(độ dài đoạn), tổng O(n · P) với P là số vị trí.
- **Quan sát:** tải chỉ **thay đổi** tại hai điểm của mỗi chuyến: tăng ở `from`, giảm ở `to`. Giữa hai điểm thay đổi, tải không đổi. Vậy chỉ cần ghi lại các điểm thay đổi, rồi một lượt cộng dồn sẽ khôi phục tải tại mọi vị trí. Đó là **mảng hiệu (difference array)**, phép ngược của tổng tiền tố.
- **Chi tiết đầu mút:** khách xuống ở `to` thì tại `to` ghế đã trống, khách mới lên ở `to` không bị tính chồng. Vì thế ta trừ ở chính `to`, không phải `to + 1`; đoạn chiếm ghế là nửa mở `[from, to)`.
- **Khi tọa độ lớn:** nếu vị trí có thể tới 10⁹, mảng hiệu không dùng được trực tiếp. Khi đó biến mỗi chuyến thành hai sự kiện `(from, +people)` và `(to, -people)`, sắp xếp theo vị trí (sự kiện xuống trước sự kiện lên ở cùng vị trí) rồi quét. Cùng một ý tưởng, chỉ khác cách lưu.

### Kiến thức cần có trước

- Tổng tiền tố và phép ngược của nó (mảng hiệu).
- Đoạn nửa mở `[from, to)`.
- Kỹ thuật quét sự kiện theo thứ tự (sweep line), gần với [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).

### Ý tưởng và sơ đồ

Ví dụ `trips = [[2, 1, 5], [3, 3, 7]]`, `capacity = 4`:

```mermaid
flowchart LR
    T1["Chuyến 1: +2 tại 1, -2 tại 5"] --> D["change[1] = +2<br/>change[3] = +3<br/>change[5] = -2<br/>change[7] = -3"]
    T2["Chuyến 2: +3 tại 3, -3 tại 7"] --> D
    D --> P["Cộng dồn: tải 2 tại 1..2,<br/>5 tại 3..4, 3 tại 5..6, 0 từ 7"]
    P --> R(["5 > 4 tại vị trí 3 → false"])
```

Nếu `capacity = 5` thì tải lớn nhất bằng 5, vẫn được: đáp án `true`.

So sánh hai cách cập nhật một chuyến:

```mermaid
flowchart TD
    A["Một chuyến [p, from, to)"] --> N["Cách ngây thơ:<br/>cộng p vào từng ô from..to-1<br/>O(độ dài)"]
    A --> F["Mảng hiệu:<br/>change[from] += p, change[to] -= p<br/>O(1)"]
    F --> S["Một lượt cộng dồn cuối cùng<br/>O(P) cho mọi chuyến"]
```

### Các bước giải

1. Tạo `change` gồm 1002 số 0 (vị trí tối đa 1000).
2. Với mỗi chuyến `[people, from, to]`: `change[from] += people`, `change[to] -= people`.
3. Duyệt `change` với biến `load` cộng dồn; nếu `load > capacity` ở bất kỳ đâu thì trả `false`.
4. Trả `true`.

### Độ phức tạp

- **Thời gian:** O(n + P), P = 1001 vị trí.
- **Bộ nhớ:** O(P).

### Sau bài này bạn nên biết

- **Nhiều cập nhật cộng trên đoạn, một lần đọc cuối** là dấu hiệu của mảng hiệu.
- Xác định rõ đoạn đóng hay nửa mở; ở đây khách xuống tại `to` nên trừ tại `to`.
- Tọa độ lớn thì chuyển sang sắp xếp sự kiện, và nhớ thứ tự xử lý các sự kiện cùng vị trí.

### Bài nâng cao gợi ý

- [1109. Corporate Flight Bookings](#p1109): đúng kỹ thuật mảng hiệu, trả về cả mảng tải.
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp khoảng, nền tảng của tư duy quét theo đầu mút.
- [732. My Calendar III](#p0732): đếm độ chồng lấn lớn nhất khi các khoảng đến dần.

### Bài liên quan (cùng tag)

- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Heap (Priority Queue), Prefix Sum, Sorting)
- [1878. Get Biggest Three Rhombus Sums in a Grid](12-ma-tran-khoang-mo-phong.md#p1878) (Array, Heap (Priority Queue), Prefix Sum, Sorting)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Heap (Priority Queue), Simulation, Sorting)
- [2402. Meeting Rooms III](17-sap-xep-heap-chia-de-tri.md#p2402) (Array, Heap (Priority Queue), Simulation, Sorting)
- [2406. Divide Intervals Into Minimum Number of Groups](17-sap-xep-heap-chia-de-tri.md#p2406) (Array, Heap (Priority Queue), Prefix Sum, Sorting)
- [2500. Delete Greatest Value in Each Row](17-sap-xep-heap-chia-de-tri.md#p2500) (Array, Heap (Priority Queue), Simulation, Sorting)

---

## <a id="p1109"></a>1109. Corporate Flight Bookings

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/corporate-flight-bookings/) · [Lời giải 4 ngôn ngữ](../../medium/1109-corporate-flight-bookings/) · **[▶ Xem hoạt hình](../../medium/1109-corporate-flight-bookings/animation.html)**

### Bài toán hỏi gì

Có `n` chuyến bay đánh số từ 1 tới `n`. Mỗi lượt đặt chỗ giữ cùng một số ghế trên **mọi** chuyến trong một đoạn liên tiếp `[first, last]`. Hãy cho biết tổng số ghế đã đặt trên từng chuyến bay.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `corpFlightBookings(bookings: int[][], n: int) → int[]`

```text
bookings = [[1, 2, 10], [2, 3, 20], [2, 5, 25]], n = 5
→ [10, 55, 45, 25, 25]

bookings = [[1, 2, 10], [2, 2, 15]], n = 2
→ [10, 25]

bookings = [[1, 1, 7]], n = 1
→ [7]
```

### Giải thích ví dụ

Chuyến 1 chỉ có lượt đặt đầu, 10 ghế. Chuyến 2 nằm trong cả ba lượt: `10 + 20 + 25 = 55`. Chuyến 3 có `20 + 25 = 45`. Chuyến 4 và 5 chỉ thuộc lượt cuối nên mỗi chuyến 25 ghế.

### Giới hạn

- `1 ≤ n ≤ 2·10⁴`
- `1 ≤ bookings.length ≤ 2·10⁴`
- `bookings[i].length = 3`
- `1 ≤ first_i ≤ last_i ≤ n`
- `1 ≤ seats_i ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi lượt đặt, cộng số ghế vào từng chuyến từ `first` tới `last`. Mỗi lượt tốn O(độ dài đoạn), tổng có thể lên O(n · số lượt) = 2 · 10⁴ · 2 · 10⁴ = 4 · 10⁸ phép tính, quá chậm.
- **Câu hỏi then chốt:** một lượt đặt làm số ghế **thay đổi** ở đâu? Nếu đi lần lượt từ chuyến 1 tới chuyến `n`, lượt đặt đó chỉ tạo ra hai "bước nhảy": tăng thêm `seats` khi bước vào chuyến `first`, và giảm `seats` khi bước qua chuyến `last` (tức tại `last + 1`). Giữa hai điểm đó không có gì thay đổi.
- Vậy chỉ cần ghi lại các bước nhảy vào một **mảng hiệu** `diff`, mỗi lượt đặt O(1). Cuối cùng một lượt **cộng dồn** (tổng tiền tố) trên `diff` sẽ khôi phục số ghế của mọi chuyến.
- Mảng hiệu và tổng tiền tố là hai phép **ngược nhau**: tổng tiền tố biến "thay đổi" thành "giá trị", mảng hiệu làm điều ngược lại. Nhận ra cặp đôi này là chìa khóa của cả một họ bài toán "cập nhật đoạn nhiều lần, đọc một lần".

### Kiến thức cần có trước

- Tổng tiền tố: [303. Range Sum Query - Immutable](#p0303).
- Mảng hiệu cho các khoảng, như ở [1094. Car Pooling](#p1094).
- Chuyển chỉ số 1-based của đề sang 0-based của mảng.

### Ý tưởng và sơ đồ

Ví dụ ba lượt đặt `[1, 2, 10]`, `[2, 3, 20]`, `[2, 5, 25]` với `n = 5`:

```mermaid
flowchart LR
    B1["[1, 2, 10]<br/>diff[0] += 10, diff[2] -= 10"] --> D["diff = [10, 45, -10, -20, 0, -25]"]
    B2["[2, 3, 20]<br/>diff[1] += 20, diff[3] -= 20"] --> D
    B3["[2, 5, 25]<br/>diff[1] += 25, diff[5] -= 25"] --> D
    D --> P["Cộng dồn 5 ô đầu:<br/>10, 55, 45, 25, 25"]
```

So sánh hai cách cập nhật một lượt đặt:

```mermaid
flowchart TD
    A["Một lượt đặt [first, last, seats]"] --> N["Ngây thơ: cộng seats vào<br/>từng chuyến first..last<br/>O(độ dài đoạn)"]
    A --> F["Mảng hiệu: diff[first-1] += seats<br/>diff[last] -= seats<br/>O(1)"]
    F --> S["Một lượt cộng dồn cuối<br/>O(n) cho tất cả lượt đặt"]
```

Ô thừa `diff[n]` giúp lượt đặt có `last = n` không cần xử lý riêng; ta chỉ đọc `n` ô đầu.

### Các bước giải

1. Tạo `diff` gồm `n + 1` số 0.
2. Với mỗi lượt đặt `[first, last, seats]`: `diff[first - 1] += seats`, `diff[last] -= seats`.
3. Duyệt `i` từ 0 tới `n - 1`, cộng dồn `running += diff[i]`, gán `answer[i] = running`.
4. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n + số lượt đặt).
- **Bộ nhớ:** O(n) cho mảng hiệu (và mảng kết quả).

### Sau bài này bạn nên biết

- **Nhiều phép cộng trên đoạn, đọc kết quả một lần** → mảng hiệu + tổng tiền tố.
- Xác định chính xác đoạn đóng hay nửa mở: ở đây `last` vẫn được tính, nên trừ ở vị trí ngay sau `last`.
- Cấp phát thêm một ô để khỏi kiểm tra biên.
- Nếu cần xen kẽ cập nhật và truy vấn thì mảng hiệu không đủ; khi đó cần cây Fenwick hoặc cây phân đoạn.

### Bài nâng cao gợi ý

- [1094. Car Pooling](#p1094): cùng kỹ thuật, kiểm tra tải lớn nhất không vượt sức chứa.
- [1854. Maximum Population Year](#p1854): mảng hiệu theo năm để tìm năm đông dân nhất.
- [2381. Shifting Letters II](#p2381): mảng hiệu trên chuỗi, mỗi đoạn dịch chữ tiến hoặc lùi.
- [732. My Calendar III](#p0732): đếm độ chồng lấn lớn nhất khi các khoảng đến dần, cần cấu trúc động hơn.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p1124"></a>1124. Longest Well-Performing Interval

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Stack, Monotonic Stack, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-well-performing-interval/) · [Lời giải 4 ngôn ngữ](../../medium/1124-longest-well-performing-interval/) · **[▶ Xem hoạt hình](../../medium/1124-longest-well-performing-interval/animation.html)**

### Bài toán hỏi gì

Mỗi ngày có một số giờ làm việc; ngày nào làm hơn 8 giờ là ngày "mệt". Tìm độ dài đoạn ngày liên tiếp dài nhất mà số ngày mệt **nhiều hơn hẳn** số ngày không mệt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestWPI(hours: int[]) → int`

```text
hours = [9, 9, 6, 0, 6, 6, 9]
→ 3

hours = [6, 6, 6]
→ 0

hours = [9]
→ 1
```

### Giải thích ví dụ

Ba ngày đầu `[9, 9, 6]` có 2 ngày mệt và 1 ngày không mệt, nên thoả mãn. Kéo dài thành `[9, 9, 6, 0]` thì hoà 2 với 2, còn cả tuần chỉ có 3 ngày mệt so với 4 ngày không mệt, nên không có đoạn nào dài hơn 3.

### Giới hạn

- `1 ≤ hours.length ≤ 10⁴`
- `0 ≤ hours[i] ≤ 16`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]`, đếm ngày mệt và không mệt; với tổng tiền tố thì mỗi đoạn kiểm tra O(1), nhưng vẫn O(n²) đoạn.
- **Đổi bài toán:** gán ngày mệt là `+1`, ngày không mệt là `-1`. "Mệt nhiều hơn" trở thành "tổng đoạn **dương**". Với tổng tiền tố `P` (có `P[-1] = 0`), đoạn `(j, i]` tốt khi và chỉ khi `P[i] > P[j]`.
- **Với mỗi điểm cuối `i`,** ta muốn `j` sớm nhất có `P[j] < P[i]`:
  - nếu `P[i] > 0` thì cả tiền tố từ đầu tới `i` đã tốt, đó là đoạn dài nhất kết thúc ở `i`;
  - nếu không, câu hỏi là "tiền tố nhỏ hơn `P[i]` xuất hiện sớm nhất ở đâu?".
- **Quan sát then chốt:** tổng tiền tố bắt đầu từ 0 và mỗi bước chỉ đổi đúng 1 đơn vị. Muốn xuống tới `P[i] - 2` thì trước đó bắt buộc đã đi qua `P[i] - 1`. Vậy vị trí sớm nhất có giá trị nhỏ hơn `P[i]` chính là **lần xuất hiện đầu tiên của `P[i] - 1`**. Chỉ cần một bảng băm "giá trị tiền tố → chỉ số đầu tiên".
- Nếu các phần tử là số bất kỳ (không phải ±1), quan sát trên không còn đúng; khi đó dùng ngăn xếp đơn điệu giảm như bài [962. Maximum Width Ramp](07-ngan-xep.md#p0962).

### Kiến thức cần có trước

- Tổng tiền tố và cách biểu diễn tổng đoạn bằng hiệu hai tiền tố.
- Bảng băm lưu lần xuất hiện **đầu tiên** của mỗi giá trị, như trong [525. Contiguous Array](#p0525).
- Mẹo đổi dữ liệu nhị phân thành `+1 / -1` để so sánh "nhiều hơn" thành "tổng dương".

### Ý tưởng và sơ đồ

Ví dụ `hours = [9, 9, 6, 0, 6, 6, 9]`, đổi thành `[+1, +1, -1, -1, -1, -1, +1]`:

```mermaid
flowchart LR
    A["i=0: P=1 > 0<br/>best = 1"] --> B["i=1: P=2 > 0<br/>best = 2"]
    B --> C["i=2: P=1 > 0<br/>best = 3"]
    C --> D["i=3: P=0<br/>cần P=-1: chưa có"]
    D --> E["i=4: P=-1, lưu first[-1]=4<br/>cần P=-2: chưa có"]
    E --> F["i=5: P=-2<br/>cần P=-3: chưa có"]
    F --> G["i=6: P=-1<br/>cần P=-2 tại 5 → dài 1"]
    G --> R(["Đáp án 3"])
```

Vì sao chỉ cần tra `P[i] - 1`:

```mermaid
flowchart TD
    S["Tiền tố bắt đầu từ 0,<br/>mỗi bước +1 hoặc -1"] --> Q{"P[i] > 0?"}
    Q -- "Có" --> W(["Cả đoạn [0, i] đều tốt"])
    Q -- "Không" --> T["Mọi giá trị nhỏ hơn P[i]<br/>chỉ đạt được sau khi đi qua P[i] - 1"]
    T --> U(["Chỉ số sớm nhất cần tìm<br/>= first[P[i] - 1]"])
```

### Các bước giải

1. Khởi tạo `score = 0`, `best = 0`, bảng băm `first` rỗng.
2. Duyệt từng ngày, cộng `+1` nếu giờ làm > 8, ngược lại `-1`.
3. Nếu `score > 0`, đặt `best = i + 1`.
4. Ngược lại, nếu `score - 1` có trong `first` tại `j`, cập nhật `best = max(best, i - j)`.
5. Nếu `score` chưa có trong `first`, lưu `first[score] = i` (chỉ lưu lần đầu để đoạn dài nhất).

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt với thao tác bảng băm O(1).
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Mẹo **±1**: so sánh hai loại phần tử trong một đoạn trở thành xét dấu của tổng đoạn.
- Muốn đoạn **dài nhất** thì lưu chỉ số **đầu tiên** của mỗi tiền tố; muốn ngắn nhất thì lưu chỉ số gần nhất.
- Tính chất "bước nhảy đúng 1" của tiền tố là chìa khóa; khi giá trị tùy ý, phải dùng ngăn xếp đơn điệu hoặc tìm kiếm nhị phân.
- Cẩn thận ngưỡng: đúng 8 giờ **không** tính là mệt.

### Bài nâng cao gợi ý

- [525. Contiguous Array](#p0525): đoạn dài nhất có số 0 và số 1 bằng nhau, cùng mẹo ±1 và lần xuất hiện đầu tiên.
- [560. Subarray Sum Equals K](#p0560): đếm đoạn có tổng bằng k bằng tổng tiền tố và bảng băm.
- [962. Maximum Width Ramp](07-ngan-xep.md#p0962): dạng tổng quát "cặp `j < i` xa nhất có `a[j] <= a[i]`", giải bằng ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [496. Next Greater Element I](07-ngan-xep.md#p0496) (Array, Hash Table, Monotonic Stack, Stack)
- [1856. Maximum Subarray Min-Product](07-ngan-xep.md#p1856) (Array, Monotonic Stack, Prefix Sum, Stack)
- [2281. Sum of Total Strength of Wizards](07-ngan-xep.md#p2281) (Array, Monotonic Stack, Prefix Sum, Stack)
- [2945. Find Maximum Non-decreasing Array Length](07-ngan-xep.md#p2945) (Array, Monotonic Stack, Prefix Sum, Stack)
- [3542. Minimum Operations to Convert All Elements to Zero](07-ngan-xep.md#p3542) (Array, Hash Table, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)

---

## <a id="p1157"></a>1157. Online Majority Element In Subarray

**Độ khó:** Khó · **Tag:** Array, Binary Search, Design, Binary Indexed Tree, Segment Tree, Sqrt Decomposition, Boyer–Moore Majority Vote Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/online-majority-element-in-subarray/) · [Lời giải 4 ngôn ngữ](../../hard/1157-online-majority-element-in-subarray/) · **[▶ Xem hoạt hình](../../hard/1157-online-majority-element-in-subarray/animation.html)**

### Bài toán hỏi gì

Thiết kế một cấu trúc dữ liệu dựng sẵn trên một mảng cố định, rồi trả lời rất nhiều truy vấn: trong đoạn `[left, right]`, có giá trị nào xuất hiện ít nhất `threshold` lần không, với `threshold` luôn lớn hơn một nửa độ dài đoạn. Có thì trả giá trị đó, không thì trả `-1`.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MajorityChecker(arr: int[])
query(left: int, right: int, threshold: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MajorityChecker([1, 1, 2, 2, 1, 1])
query(0, 5, 4) → 1
query(0, 3, 3) → -1
query(2, 3, 2) → 2
```

### Giải thích ví dụ

Trong cả mảng, giá trị 1 xuất hiện 4 lần nên đạt ngưỡng 4. Đoạn từ 0 đến 3 là `[1, 1, 2, 2]`, mỗi giá trị chỉ có 2 lần, không đủ 3, nên trả về `-1`. Đoạn từ 2 đến 3 là `[2, 2]`, giá trị 2 xuất hiện đủ 2 lần.

### Giới hạn

- `1 ≤ arr.length ≤ 2·10⁴`
- `1 ≤ arr[i] ≤ 2·10⁴`
- `0 ≤ left ≤ right < arr.length`
- `threshold ≤ right - left + 1`
- `2 * threshold > right - left + 1`
- Có tối đa `10⁴` lệnh gọi `query`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn đếm tần suất trong đoạn bằng bảng băm, O(độ dài đoạn). Với hàng chục nghìn truy vấn trên mảng dài hàng chục nghìn phần tử, tổng cộng có thể tới 10^8–10^9 phép tính.
- **Tách bài toán làm hai câu hỏi:** (1) *ai có thể là phần tử đa số?* và (2) *nó có thực sự đủ số lần không?* Câu (2) dễ: lưu danh sách vị trí đã sắp xếp của mỗi giá trị, hai lần tìm nhị phân cho ra số lần xuất hiện trong đoạn.
- **Câu (1) mới là cái khó.** Vì `threshold` > nửa đoạn nên chỉ có tối đa **một** ứng viên. Thuật toán bỏ phiếu Boyer-Moore ([169. Majority Element](01-mang-va-bang-bam.md#p0169)) tìm được ứng viên đó trong một lượt, nhưng một lượt là O(độ dài đoạn), vẫn chậm.
- **Câu hỏi mở khóa:** kết quả bỏ phiếu của hai đoạn liền nhau có **ghép lại** được không? Có! Tóm tắt mỗi đoạn bằng cặp `(ứng viên, số phiếu dư)`. Hai cặp cùng ứng viên thì cộng phiếu; khác ứng viên thì "triệt tiêu": bên nhiều phiếu hơn giữ ứng viên, phiếu dư là hiệu. Đây là phép gộp có tính kết hợp, nên đúng là thứ **cây phân đoạn** (segment tree) cần.
- Ghép lại: cây phân đoạn đưa ra ứng viên trong O(log n), danh sách vị trí kiểm tra trong O(log n). Phải kiểm tra vì khi đoạn không có đa số, lá phiếu vẫn trả về *một* ứng viên nào đó, có thể sai.

### Kiến thức cần có trước

- Thuật toán bỏ phiếu Boyer-Moore: [169. Majority Element](01-mang-va-bang-bam.md#p0169).
- Cây phân đoạn: dựng cây, truy vấn đoạn bằng cách gộp các nút con ([307. Range Sum Query - Mutable](#p0307)).
- Tìm nhị phân cận dưới (`lower_bound`) để đếm phần tử trong khoảng: [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034).
- Bài thiết kế: khởi tạo một lần, truy vấn nhiều lần.

### Ý tưởng và sơ đồ

Phép gộp hai cặp phiếu, ví dụ `arr = [1, 1, 2, 2, 1, 1]`:

```mermaid
flowchart TD
    R["[0..5]: (1, 2)"] --> L["[0..2]: (1, 1)"]
    R --> RR["[3..5]: (1, 1)"]
    L --> L1["[0..1]: (1, 2)"]
    L --> L2["[2]: (2, 1)"]
    RR --> R1["[3..4]: (2, 0)"]
    RR --> R2["[5]: (1, 1)"]
    L1 -.- A["(1,1) + (1,1)<br/>cùng ứng viên: cộng"]
    R1 -.- B["(2,1) + (1,1)<br/>khác ứng viên: triệt tiêu"]
```

Nút `[0..2]` gộp `(1, 2)` với `(2, 1)`: khác ứng viên, bên trái nhiều phiếu hơn nên còn `(1, 1)`. Gốc gộp `(1, 1)` với `(1, 1)` thành `(1, 2)`.

Luồng xử lý một truy vấn:

```mermaid
flowchart LR
    Q["query(left, right, threshold)"] --> S["Gộp O(log n) nút phủ đoạn<br/>→ ứng viên c"]
    S --> C["Đếm c trong đoạn:<br/>lowerBound(pos[c], right+1)<br/>- lowerBound(pos[c], left)"]
    C --> D{"đếm ≥ threshold?"}
    D -- "Có" --> Y(["trả c"])
    D -- "Không" --> N(["trả -1"])
```

Ví dụ truy vấn `(0, 3, 3)` trên mảng trên: đoạn `[1, 1, 2, 2]` cho ứng viên nào đó, nhưng không giá trị nào đạt 3 lần, nên bước kiểm tra trả `-1`. Đó là lý do không được tin mù quáng vào lá phiếu.

### Các bước giải

1. Duyệt mảng, ghi vị trí của mỗi giá trị vào `pos[giá trị]` (tự nhiên đã sắp xếp tăng).
2. Dựng cây phân đoạn: lá là `(arr[i], 1)`, nút trong là phép gộp của hai con.
3. Truy vấn: đi xuống cây, gộp kết quả các nút nằm gọn trong `[left, right]` để lấy ứng viên `c`.
4. Đếm `c` trong đoạn bằng hai lần tìm nhị phân trên `pos[c]`.
5. So với `threshold` để trả `c` hoặc `-1`.

### Độ phức tạp

- **Thời gian:** dựng O(n); mỗi truy vấn O(log n) cho cây cộng O(log n) cho hai lần tìm nhị phân.
- **Bộ nhớ:** O(n) cho cây (4n nút) và các danh sách vị trí.

### Sau bài này bạn nên biết

- **Tìm ứng viên rồi kiểm chứng:** khi kiểm tra rẻ hơn tìm kiếm, hãy dùng một phương pháp nhanh nhưng "có thể sai" để thu hẹp, rồi kiểm tra chính xác.
- **Bất cứ phép tóm tắt nào có tính kết hợp** (tổng, min, gcd, cặp phiếu Boyer-Moore...) đều đặt được lên cây phân đoạn.
- Mẹo đếm số lần xuất hiện trong đoạn: danh sách vị trí + hai lần tìm nhị phân, không cần mảng tiền tố cho từng giá trị.
- Cách khác: chọn ngẫu nhiên khoảng 20 vị trí trong đoạn làm ứng viên (xác suất trượt cực nhỏ vì đa số chiếm hơn nửa), nhưng kết quả không tất định; lời giải ở đây tất định.

### Bài nâng cao gợi ý

- [169. Majority Element](01-mang-va-bang-bam.md#p0169): nền tảng của phép bỏ phiếu dùng ở đây.
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229): mở rộng bỏ phiếu cho ngưỡng n/3, giữ hai ứng viên.
- [307. Range Sum Query - Mutable](#p0307): cây phân đoạn cơ bản có cập nhật điểm.
- [315. Count of Smaller Numbers After Self](#p0315): thêm một bài dùng cây chỉ số/cây phân đoạn để trả lời truy vấn đếm.

### Bài liên quan (cùng tag)

- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Design, Segment Tree, Sqrt Decomposition)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Binary Search, Design, Segment Tree)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Binary Search, Design, Segment Tree)

---

## <a id="p1292"></a>1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/) · [Lời giải 4 ngôn ngữ](../../medium/1292-maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/) · **[▶ Xem hoạt hình](../../medium/1292-maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/animation.html)**

### Bài toán hỏi gì

Cho một ma trận số nguyên không âm và một ngưỡng. Tìm cạnh `k` lớn nhất sao cho tồn tại một hình vuông con `k x k` có tổng không vượt quá ngưỡng; nếu không có ô nào đủ nhỏ thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSideLength(mat: int[][], threshold: int) → int`

```text
mat = [[1, 1, 3, 2, 4, 3, 2],
       [1, 1, 3, 2, 4, 3, 2],
       [1, 1, 3, 2, 4, 3, 2]]
threshold = 4
→ 2

mat = [[2, 2, 2, 2, 2],
       [2, 2, 2, 2, 2],
       [2, 2, 2, 2, 2],
       [2, 2, 2, 2, 2],
       [2, 2, 2, 2, 2]]
threshold = 1
→ 0

mat = [[5]], threshold = 5
→ 1
```

### Giải thích ví dụ

Hình vuông `2 x 2` ở hai cột đầu gồm bốn số 1, có tổng 4, đúng bằng ngưỡng. Hình vuông `3 x 3` nhỏ nhất, ở ba cột đầu, có tổng `3 * (1 + 1 + 3) = 15`, vượt ngưỡng, nên cạnh lớn nhất là 2.

### Giới hạn

- `m = mat.length`
- `n = mat[i].length`
- `1 ≤ m, n ≤ 300`
- `0 ≤ mat[i][j] ≤ 10⁴`
- `0 ≤ threshold ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi góc và mỗi cạnh, cộng lại toàn bộ hình vuông: O(m·n·min(m,n)³). Quá chậm.
- **Bước 1, bỏ phép cộng lặp lại:** với **tổng tiền tố 2 chiều**, tổng của bất kỳ hình chữ nhật nào chỉ cần 4 lần tra bảng, O(1). Vẫn còn O(m·n·min(m,n)) nếu thử mọi cạnh tại mọi góc.
- **Bước 2, khai thác tính đơn điệu:** các giá trị **không âm**, nên nếu một hình vuông cạnh `s` thỏa ngưỡng thì mọi hình vuông nhỏ hơn nằm bên trong nó cũng thỏa. Đáp án "có hình vuông cạnh `s`" là một tính chất đơn điệu theo `s`. Từ đây có hai hướng:
  - Tìm kiếm nhị phân trên `s`, mỗi lần kiểm tra mất O(m·n): tổng O(m·n·log).
  - Tinh tế hơn: duyệt các ô theo hàng, coi ô hiện tại là góc dưới phải, và **chỉ hỏi "có vượt được kỷ lục thêm 1 không?"**, tức thử đúng cạnh `best + 1`. Đủ vì đáp án tăng tối đa 1 tại mỗi ô (giải thích ở sơ đồ dưới). Tổng O(m·n).

### Kiến thức cần có trước

- Tổng tiền tố 1 chiều và 2 chiều, như trong [304. Range Sum Query 2D - Immutable](#p0304).
- Nguyên lý bù trừ (inclusion-exclusion) khi tính tổng hình chữ nhật.
- Ý tưởng tìm kiếm nhị phân trên đáp án khi tính chất là đơn điệu.

### Ý tưởng và sơ đồ

Với `pre[i][j]` là tổng khối `i x j` góc trên trái, tổng hình vuông cạnh `k` có góc dưới phải tại `(i, j)` (đánh số từ 1):

```mermaid
flowchart LR
    A["pre[i][j]<br/>cả khối lớn"] --> M["trừ pre[i-k][j]<br/>dải phía trên"]
    M --> N["trừ pre[i][j-k]<br/>dải bên trái"]
    N --> P["cộng lại pre[i-k][j-k]<br/>góc bị trừ hai lần"]
    P --> S(["Tổng hình vuông k x k"])
```

Vì sao chỉ cần thử `best + 1`? Giả sử tại ô `(i, j)` có hình vuông cạnh `s` thỏa ngưỡng. Hình vuông cạnh `s - 1` kết thúc tại ô chéo trước đó `(i-1, j-1)` nằm gọn bên trong nên cũng thỏa, và ô đó đã được duyệt trước. Do đó khi tới `(i, j)` thì `best ≥ s - 1`, chỉ cần một lần thử cạnh `best + 1`:

```mermaid
flowchart TD
    C["Ô (i, j) là góc dưới phải"] --> K["k = best + 1"]
    K --> F{"Hình vuông cạnh k<br/>nằm trong lưới?"}
    F -- "Không" --> NX["Sang ô tiếp theo"]
    F -- "Có" --> T{"Tổng ≤ ngưỡng?"}
    T -- "Có" --> U["best = k"]
    T -- "Không" --> NX
    U --> NX
```

Ví dụ ba hàng `1 1 3 2 4 3 2`, ngưỡng 4: tại ô `(2, 2)` hình vuông `[[1,1],[1,1]]` có tổng 4, `best` lên 2; mọi hình vuông cạnh 3 đều có tổng vượt 4 nên đáp án là 2.

### Các bước giải

1. Tạo bảng `pre` kích thước `(m+1) x (n+1)` toàn 0; đặt `best = 0`.
2. Duyệt `i` từ 1 đến `m`, `j` từ 1 đến `n`: tính `pre[i][j] = mat[i-1][j-1] + pre[i-1][j] + pre[i][j-1] - pre[i-1][j-1]`.
3. Đặt `k = best + 1`; nếu `i ≥ k` và `j ≥ k` và tổng hình vuông cạnh `k` tại đây không vượt ngưỡng thì `best = k`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô làm một số phép tính cố định.
- **Bộ nhớ:** O(m·n) cho bảng tiền tố.

### Sau bài này bạn nên biết

- Tổng tiền tố 2 chiều: công thức xây và công thức truy vấn đều là bù trừ 4 ô. Thêm một hàng và một cột 0 ở đầu để khỏi xét biên.
- **Giá trị không âm** là điều kiện then chốt tạo ra tính đơn điệu. Nếu có số âm, hình vuông nhỏ bên trong có thể lớn hơn, và cả hai mẹo (nhị phân, tăng từng bước) đều sai.
- Mẹo "chỉ thử vượt kỷ lục thêm 1" là một dạng tối ưu khi biết đáp án tăng chậm; gặp lại trong bài hình vuông lớn nhất toàn số 1.
- Tổng có thể lên tới 300·300·10⁴ = 9·10⁸, vẫn vừa `int` 32 bit, nhưng nên kiểm tra giới hạn trước khi chọn kiểu.

### Bài nâng cao gợi ý

- [221. Maximal Square](10-quy-hoach-dong.md#p0221): hình vuông lớn nhất toàn số 1, quy hoạch động với nhận xét "tăng tối đa 1" tương tự.
- [1277. Count Square Submatrices with All Ones](10-quy-hoach-dong.md#p1277): đếm mọi hình vuông toàn 1, cùng bảng quy hoạch động.
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363): hình chữ nhật bất kỳ và có số âm, cần tổng tiền tố kết hợp tập có thứ tự.

### Bài liên quan (cùng tag)

- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Matrix, Prefix Sum)
- [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074) (Array, Binary Search, Matrix)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [240. Search a 2D Matrix II](08-tim-kiem-nhi-phan.md#p0240) (Array, Binary Search, Matrix)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Matrix, Prefix Sum)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Matrix)

---

## <a id="p1310"></a>1310. XOR Queries of a Subarray

**Độ khó:** Trung bình · **Tag:** Array, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/xor-queries-of-a-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/1310-xor-queries-of-a-subarray/) · **[▶ Xem hoạt hình](../../medium/1310-xor-queries-of-a-subarray/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên dương và nhiều truy vấn `[l, r]`. Với mỗi truy vấn, trả về XOR của mọi phần tử từ chỉ số `l` đến `r` (tính cả hai đầu).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `xorQueries(arr: int[], queries: int[][]) → int[]`

```text
arr = [1, 3, 4, 8], queries = [[0, 1], [1, 2], [0, 3], [3, 3]]
→ [2, 7, 14, 8]

arr = [4, 8, 2, 10], queries = [[2, 3], [1, 3], [0, 0], [0, 3]]
→ [8, 0, 4, 4]

arr = [7], queries = [[0, 0]]
→ [7]
```

### Giải thích ví dụ

Bốn truy vấn cho `1 XOR 3 = 2`, `3 XOR 4 = 7`, `1 XOR 3 XOR 4 XOR 8 = 14`, và truy vấn cuối chỉ gồm phần tử 8 nên kết quả là 8.

### Giới hạn

- `1 ≤ arr.length, queries.length ≤ 3·10⁴`
- `1 ≤ arr[i] ≤ 10⁹`
- `queries[i].length = 2`
- `0 ≤ left_i ≤ right_i < arr.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, XOR lần lượt các phần tử trong đoạn. Mỗi truy vấn tốn tới O(n), tổng O(n · q); với n và q cỡ 3 · 10⁴ là gần 10⁹ phép tính.
- **Câu hỏi đúng:** với **tổng** đoạn, ta đã biết mẹo tổng tiền tố: `sum(l..r) = prefix[r + 1] - prefix[l]`. Mẹo đó dựa trên việc phép cộng có **phép ngược** là phép trừ. XOR có phép ngược không?
- **Có, và nó chính là XOR:** `x ^ x = 0` và `x ^ 0 = x`. Nên nếu `prefix[i]` là XOR của `i` phần tử đầu thì `prefix[r + 1] ^ prefix[l]` sẽ triệt tiêu phần chung `0..l-1`, còn lại đúng đoạn `l..r`.
- Một lượt O(n) dựng mảng tiền tố, sau đó mỗi truy vấn chỉ là một phép XOR.

### Kiến thức cần có trước

- Tổng tiền tố cho truy vấn đoạn, như [303. Range Sum Query - Immutable](#p0303).
- Tính chất của XOR: giao hoán, kết hợp, `x ^ x = 0`, `x ^ 0 = x`; xem [136. Single Number](05-toan-va-bit.md#p0136).

### Ý tưởng và sơ đồ

Với `arr = [1, 3, 4, 8]`, mảng tiền tố có độ dài `n + 1`:

```mermaid
flowchart LR
    P0["prefix[0] = 0"] -- "^ 1" --> P1["prefix[1] = 1"]
    P1 -- "^ 3" --> P2["prefix[2] = 2"]
    P2 -- "^ 4" --> P3["prefix[3] = 6"]
    P3 -- "^ 8" --> P4["prefix[4] = 14"]
```

Vì sao `prefix[r + 1] ^ prefix[l]` đúng, minh họa cho truy vấn `[1, 2]`:

```mermaid
flowchart TD
    A["prefix[3] = a0 ^ a1 ^ a2"] --> X["XOR hai giá trị"]
    B["prefix[1] = a0"] --> X
    X --> C["a0 ^ a0 bị triệt tiêu thành 0"]
    C --> R(["Còn lại a1 ^ a2 = 3 ^ 4 = 7"])
```

Các truy vấn của ví dụ: `[0, 1]` cho `2 ^ 0 = 2`, `[1, 2]` cho `6 ^ 1 = 7`, `[0, 3]` cho `14 ^ 0 = 14`, `[3, 3]` cho `14 ^ 6 = 8`.

### Các bước giải

1. Tạo `prefix` độ dài `n + 1`, `prefix[0] = 0`, `prefix[i + 1] = prefix[i] ^ arr[i]`.
2. Với mỗi truy vấn `[l, r]`, kết quả là `prefix[r + 1] ^ prefix[l]`.

### Độ phức tạp

- **Thời gian:** O(n + q): một lượt dựng tiền tố, mỗi truy vấn O(1).
- **Bộ nhớ:** O(n) cho mảng tiền tố (chưa tính kết quả).

### Sau bài này bạn nên biết

- Mẫu tiền tố áp dụng cho **mọi phép toán có tính kết hợp và có phép ngược** (cộng/trừ, XOR/XOR, nhân/chia khi không có số 0). Với `min`/`max` không có phép ngược, cần cấu trúc khác như sparse table hay segment tree.
- Dùng mảng độ dài `n + 1` với `prefix[0]` là phần tử trung hòa để công thức không cần xử lý riêng `l = 0`.
- XOR của hai số nguyên không vượt quá phạm vi bit của chúng, nên không lo tràn số như với tổng.
- Tiền tố XOR còn dùng để đếm đoạn có XOR bằng giá trị cho trước, kết hợp với bảng băm như mẫu "phần bù".

### Bài nâng cao gợi ý

- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442): hai đoạn có XOR bằng nhau tương đương `prefix[i] == prefix[k + 1]`.
- [560. Subarray Sum Equals K](#p0560): cùng mẫu tiền tố kết hợp bảng băm, nhưng với tổng.
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738): tiền tố XOR trên ma trận hai chiều.
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421): tối ưu XOR, cần trie theo bit.

### Bài liên quan (cùng tag)

- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995) (Array, Bit Manipulation, Prefix Sum)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Bit Manipulation, Prefix Sum)
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442) (Array, Bit Manipulation, Prefix Sum)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Bit Manipulation, Prefix Sum)
- [1829. Maximum XOR for Each Query](05-toan-va-bit.md#p1829) (Array, Bit Manipulation, Prefix Sum)
- [2438. Range Product Queries of Powers](#p2438) (Array, Bit Manipulation, Prefix Sum)

---

## <a id="p1314"></a>1314. Matrix Block Sum

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/matrix-block-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1314-matrix-block-sum/) · **[▶ Xem hoạt hình](../../medium/1314-matrix-block-sum/animation.html)**

### Bài toán hỏi gì

Cho một ma trận số và số `k`. Với mỗi ô, cần tính tổng tất cả các ô nằm trong hình vuông "bán kính" `k` quanh nó (lệch tối đa `k` hàng và `k` cột), phần nào tràn ra ngoài lưới thì bỏ đi. Kết quả là một ma trận cùng kích thước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `matrixBlockSum(mat: int[][], k: int) → int[][]`

```text
mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], k = 1
→ [[12, 21, 16], [27, 45, 33], [24, 39, 28]]

mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], k = 2
→ [[45, 45, 45], [45, 45, 45], [45, 45, 45]]

mat = [[7]], k = 1
→ [[7]]
```

### Giải thích ví dụ

Với `k = 1`, ô góc trên trái chỉ còn bốn ô nằm trong lưới: `1 + 2 + 4 + 5 = 12`. Ô chính giữa phủ trọn cả ma trận nên có tổng `1 + 2 + ... + 9 = 45`.

### Giới hạn

- `m = mat.length`
- `n = mat[i].length`
- `1 ≤ m, n, k ≤ 100`
- `1 ≤ mat[i][j] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** với mỗi ô, cộng lại toàn bộ khối quanh nó. Mỗi khối có tới `(2k + 1)²` ô, nên tổng chi phí là O(m · n · k²). Với lưới 100 × 100 và `k` lớn, con số này lên tới hàng trăm triệu phép cộng.
- **Câu hỏi đúng:** mỗi đáp án chỉ là **tổng của một hình chữ nhật**. Ta đang tính đi tính lại những vùng chồng lên nhau rất nhiều. Có cách nào trả lời "tổng hình chữ nhật bất kỳ" trong O(1) không?
- Có: **tổng tiền tố hai chiều**. Gọi `pre[i][j]` là tổng khối góc trên trái gồm `i` hàng đầu và `j` cột đầu. Khi đó tổng của một hình chữ nhật bất kỳ là tổ hợp của đúng 4 giá trị `pre`, theo nguyên lý bao hàm - loại trừ.
- Phần còn lại chỉ là **kẹp biên**: hàng từ `max(0, i - k)` đến `min(m, i + k + 1)` (không tính đầu mút phải), cột tương tự. Nhờ dùng bảng kích thước `(m + 1) × (n + 1)` với hàng/cột 0 toàn số 0, ta không phải xử lý riêng các trường hợp sát mép.

### Kiến thức cần có trước

- Tổng tiền tố một chiều: tổng đoạn `[l, r)` bằng `pre[r] - pre[l]`.
- Nguyên lý bao hàm - loại trừ cho hai tập chồng nhau.
- Duyệt ma trận hai vòng lặp và chỉ số hàng/cột.

### Ý tưởng và sơ đồ

Xây bảng theo công thức: ô mới = giá trị hiện tại + khối phía trên + khối bên trái − phần góc bị cộng hai lần.

```mermaid
flowchart LR
    A["pre[i][j+1]<br/>khối phía trên"] --> S["pre[i+1][j+1]"]
    B["pre[i+1][j]<br/>khối bên trái"] --> S
    C["mat[i][j]<br/>ô hiện tại"] --> S
    D["pre[i][j]<br/>góc bị cộng 2 lần"] -- "trừ đi" --> S
```

Truy vấn hình chữ nhật hàng `[r1, r2)`, cột `[c1, c2)` làm ngược lại:

```mermaid
flowchart TD
    T["Lấy pre[r2][c2]<br/>toàn bộ khối tới góc dưới phải"] --> U["Trừ pre[r1][c2]<br/>dải phía trên"]
    U --> V["Trừ pre[r2][c1]<br/>dải bên trái"]
    V --> W["Cộng lại pre[r1][c1]<br/>góc trên trái bị trừ hai lần"]
    W --> R(["Tổng của hình chữ nhật"])
```

Ví dụ ma trận 3 × 3 các số 1..9 với `k = 1`: ô giữa lấy cả lưới nên được 45; ô góc trên trái chỉ lấy khối 2 × 2 `{1, 2, 4, 5}` nên được 12. Cả hai đều chỉ tốn 4 lần tra bảng.

### Các bước giải

1. Tạo `pre` kích thước `(m + 1) × (n + 1)`, toàn 0.
2. Với mỗi ô `(i, j)`: `pre[i+1][j+1] = mat[i][j] + pre[i][j+1] + pre[i+1][j] - pre[i][j]`.
3. Với mỗi ô `(i, j)`, tính `r1 = max(0, i - k)`, `r2 = min(m, i + k + 1)`, `c1 = max(0, j - k)`, `c2 = min(n, j + k + 1)`.
4. Đáp án ô đó là `pre[r2][c2] - pre[r1][c2] - pre[r2][c1] + pre[r1][c1]`.

### Độ phức tạp

- **Thời gian:** O(m · n): một lượt dựng bảng, một lượt trả lời, mỗi ô O(1) bất kể `k`.
- **Bộ nhớ:** O(m · n) cho bảng tiền tố (chưa kể ma trận kết quả).

### Sau bài này bạn nên biết

- Mẫu **"nhiều truy vấn tổng hình chữ nhật"** gần như luôn dẫn tới tổng tiền tố 2D: tiền xử lý O(m · n), mỗi truy vấn O(1).
- Thêm một hàng và một cột 0 ở đầu bảng giúp loại bỏ mọi `if` ở biên.
- Dùng khoảng nửa mở `[r1, r2)` giúp công thức gọn và tránh lỗi lệch một (off-by-one).
- Khi `k` lớn hơn kích thước lưới, phép kẹp tự động biến khối thành cả lưới, không cần xử lý riêng.

### Bài nâng cao gợi ý

- [304. Range Sum Query 2D - Immutable](#p0304): đúng công thức này nhưng dưới dạng lớp nhận nhiều truy vấn.
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](#p1292): tổng tiền tố 2D kết hợp tìm kiếm nhị phân trên cạnh hình vuông.
- [1074. Number of Submatrices That Sum to Target](#p1074): cố định cặp hàng, đưa về bài tổng đoạn bằng `k` với bảng băm.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](#p1292) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Matrix, Prefix Sum)

---

## <a id="p1371"></a>1371. Find the Longest Substring Containing Vowels in Even Counts

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/) · [Lời giải 4 ngôn ngữ](../../medium/1371-find-the-longest-substring-containing-vowels-in-even-counts/) · **[▶ Xem hoạt hình](../../medium/1371-find-the-longest-substring-containing-vowels-in-even-counts/animation.html)**

### Bài toán hỏi gì

Tìm độ dài chuỗi con liên tiếp dài nhất trong đó mỗi nguyên âm `a, e, i, o, u` xuất hiện một số **chẵn** lần (0 lần cũng là chẵn).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findTheLongestSubstring(s: string) → int`

```text
s = "eleetminicoworoep"
→ 13

s = "leetcodeisgreat"
→ 5

s = "bcbcbc"
→ 6
```

### Giải thích ví dụ

Chuỗi con `"leetminicowor"` dài 13 có hai chữ `e`, hai chữ `i`, hai chữ `o`, còn `a` và `u` không xuất hiện, nên mọi nguyên âm đều có số lần chẵn. Không có chuỗi con thỏa mãn nào dài hơn.

### Giới hạn

- `1 ≤ s.length ≤ 5·10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi con và đếm nguyên âm: O(n²) chuỗi con, mỗi chuỗi kiểm tra thêm chi phí. Với n tới 5 · 10⁵ thì không được.
- **Chỉ tính chẵn lẻ:** ta không cần biết mỗi nguyên âm xuất hiện bao nhiêu lần, chỉ cần biết **chẵn hay lẻ**. Năm nguyên âm, mỗi cái một bit chẵn/lẻ, gói vào **một số 5 bit** (`mask`), có 32 giá trị.
- **Tiền tố:** gọi `mask(i)` là trạng thái chẵn lẻ của `i` ký tự đầu. Đọc thêm một nguyên âm thì **lật** bit của nó (phép XOR); phụ âm không đổi gì.
- **Câu hỏi then chốt:** chuỗi con từ vị trí `j` tới `i` có mọi nguyên âm chẵn khi nào? Khi số lần xuất hiện trong đoạn đó chẵn, tức là chẵn lẻ ở hai đầu **bằng nhau**: `mask(i) == mask(j)`. XOR "trừ" hai tiền tố giống như phép trừ trong tổng tiền tố.
- **Muốn dài nhất:** với mỗi `i`, cần `j` **sớm nhất** có cùng `mask`. Chỉ có 32 mask, nên một mảng `first[mask]` ghi lại lần đầu mỗi mask xuất hiện là đủ. Đặt `first[0] = 0` cho tiền tố rỗng, để chuỗi con bắt đầu từ đầu chuỗi cũng được tính.
- Đây chính là mẫu "đoạn con dài nhất có tổng bằng 0" ([525. Contiguous Array](#p0525)), chỉ thay phép cộng bằng phép XOR.

### Kiến thức cần có trước

- Tổng tiền tố và mẹo "hai tiền tố bằng nhau ⇒ đoạn giữa có tổng 0", như [560. Subarray Sum Equals K](#p0560).
- Phép XOR và mặt nạ bit (phần mở đầu chương Toán và bit).
- Bảng ghi "lần đầu xuất hiện" để tối đa độ dài.

### Ý tưởng và sơ đồ

Gán bit: `a = 1, e = 2, i = 4, o = 8, u = 16`. Với `s = "xaeiouaeioux"`, mask sau mỗi ký tự:

```mermaid
flowchart LR
    P0["tiền tố rỗng<br/>mask 0, first[0] = 0"] --> P1["'x'<br/>mask 0, dài 1"]
    P1 --> P2["'aeiou'<br/>mask lật dần<br/>1, 3, 7, 15, 31"]
    P2 --> P3["'aeiou'<br/>lật lại<br/>30, 28, 24, 16, 0"]
    P3 --> P4["'x' cuối<br/>mask 0, i = 12<br/>dài 12 - 0 = 12"]
```

Mask 0 xuất hiện ở tiền tố rỗng và ở cuối chuỗi, nên toàn bộ chuỗi (độ dài 12) có mọi nguyên âm chẵn.

Xử lý từng ký tự:

```mermaid
flowchart TD
    C["Đọc ký tự thứ i"] --> V{"Là nguyên âm?"}
    V -- "Có" --> X["mask ^= bit của nó"]
    V -- "Không" --> F
    X --> F{"first[mask] đã có?"}
    F -- "Chưa" --> S["first[mask] = i"]
    F -- "Rồi" --> B["best = max(best, i - first[mask])"]
```

### Các bước giải

1. Tạo `first` gồm 32 ô giá trị -1, đặt `first[0] = 0`; `mask = 0`, `best = 0`.
2. Với `i` từ 1 tới `n`: nếu `s[i - 1]` là nguyên âm thì lật bit tương ứng của `mask`.
3. Nếu `first[mask]` chưa có, gán `first[mask] = i`; nếu có rồi, cập nhật `best = max(best, i - first[mask])`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ 32 ô cho bảng `first`.

### Sau bài này bạn nên biết

- Điều kiện "chẵn/lẻ" → nghĩ tới **XOR** và **mặt nạ bit**. Nhiều điều kiện chẵn lẻ gói được vào một số nguyên.
- Mẫu **"tiền tố + bảng lần đầu xuất hiện"** áp dụng cho mọi phép toán "trừ được": cộng (tổng bằng k), XOR (chẵn lẻ), cộng ±1 (cân bằng 0/1).
- Nhớ khởi tạo trạng thái của **tiền tố rỗng**; quên nó sẽ bỏ sót các đoạn bắt đầu từ đầu chuỗi.
- Không gian trạng thái nhỏ (32) cho phép dùng mảng thay bảng băm.

### Bài nâng cao gợi ý

- [525. Contiguous Array](#p0525): cùng mẫu, với phép cộng ±1 thay cho XOR.
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915): đếm chuỗi con có tối đa một chữ cái lẻ; mask 10 bit và thử lật từng bit.
- [1542. Find Longest Awesome Substring](10-quy-hoach-dong.md#p1542): chuỗi con dài nhất hoán vị được thành chuỗi đối xứng; mask chẵn lẻ của 10 chữ số.

### Bài liên quan (cùng tag)

- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1930. Unique Length-3 Palindromic Subsequences](02-hai-con-tro.md#p1930) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Table, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Bit Manipulation, Hash Table, String)

---

## <a id="p1395"></a>1395. Count Number of Teams

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-teams/) · [Lời giải 4 ngôn ngữ](../../medium/1395-count-number-of-teams/) · **[▶ Xem hoạt hình](../../medium/1395-count-number-of-teams/animation.html)**

### Bài toán hỏi gì

Cho điểm đánh giá (đôi một khác nhau) của những người đứng thành hàng. Đếm số bộ ba vị trí `i < j < k` mà điểm của họ **tăng dần ngặt** hoặc **giảm dần ngặt**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numTeams(rating: int[]) → int`

```text
rating = [2, 5, 3, 4, 1]
→ 3

rating = [2, 1, 3]
→ 0

rating = [1, 2, 3, 4]
→ 4
```

### Giải thích ví dụ

Có ba bộ hợp lệ: `(2, 3, 4)` tăng dần, `(5, 4, 1)` và `(5, 3, 1)` giảm dần. Các bộ khác như `(2, 5, 3)` đều có lúc lên lúc xuống.

### Giới hạn

- `n = rating.length`
- `3 ≤ n ≤ 1000`
- `1 ≤ rating[i] ≤ 10⁵`
- Mọi số nguyên trong `rating` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba, ba vòng lặp lồng nhau, O(n³). Với n = 1000 là khoảng 1,7 · 10⁸ bộ, chậm.
- **Câu hỏi đúng:** trong một bộ ba, phần tử nào "kiểm soát" điều kiện? Chính là **phần tử giữa** `j`: nó phải lớn hơn bên trái và nhỏ hơn bên phải (tăng), hoặc ngược lại (giảm).
- **Cố định phần tử giữa.** Khi `j` đã cố định, việc chọn người bên trái và người bên phải **độc lập** với nhau, nên số cách là tích:
  - tăng dần: `lessLeft · greaterRight`;
  - giảm dần: `greaterLeft · lessRight`.
- Vì điểm đôi một khác nhau, `greaterLeft = j - lessLeft` và `greaterRight = (n - 1 - j) - lessRight`. Chỉ cần đếm hai đại lượng.
- Đếm bằng cách quét hai bên mất O(n) cho mỗi `j`, tổng O(n²), đủ nhanh cho n ≤ 1000.
- Muốn nhanh hơn (n lớn), thay việc quét bằng **cây Fenwick** trên thứ hạng của điểm để đếm "bao nhiêu số nhỏ hơn đã gặp" trong O(log n), tổng O(n log n).

### Kiến thức cần có trước

- Nguyên lý nhân trong tổ hợp: hai lựa chọn độc lập thì nhân số cách.
- Kỹ thuật "cố định một phần tử" để giảm số vòng lặp, như trong [15. 3Sum](02-hai-con-tro.md#p0015).
- (Nâng cao) Cây Fenwick cho truy vấn đếm tiền tố.

### Ý tưởng và sơ đồ

Với `rating = [2, 5, 3, 4, 1]`, xét từng vị trí giữa:

```mermaid
flowchart TD
    J1["j = 1, giá trị 5<br/>trái: nhỏ hơn 1, lớn hơn 0<br/>phải: nhỏ hơn 3, lớn hơn 0"] --> V1["1·0 + 0·3 = 0"]
    J2["j = 2, giá trị 3<br/>trái: nhỏ hơn 1, lớn hơn 1<br/>phải: nhỏ hơn 1, lớn hơn 1"] --> V2["1·1 + 1·1 = 2"]
    J3["j = 3, giá trị 4<br/>trái: nhỏ hơn 2, lớn hơn 1<br/>phải: nhỏ hơn 1, lớn hơn 0"] --> V3["2·0 + 1·1 = 1"]
    V1 --> T(["Tổng = 3"])
    V2 --> T
    V3 --> T
```

Ba đội là `(2, 3, 4)`, `(5, 3, 1)` và `(5, 4, 1)`.

Bức tranh tổng quát của việc ghép hai phía:

```mermaid
flowchart LR
    L1["Bên trái nhỏ hơn"] --> M["Phần tử giữa j"]
    M --> R1["Bên phải lớn hơn"]
    L2["Bên trái lớn hơn"] --> M
    M --> R2["Bên phải nhỏ hơn"]
```

Một cặp (trái nhỏ hơn, phải lớn hơn) cho đội tăng; (trái lớn hơn, phải nhỏ hơn) cho đội giảm. Không có cách ghép nào khác hợp lệ.

### Các bước giải

1. Với mỗi `j` từ 1 đến `n - 2`:
2. Đếm `lessLeft` (bên trái nhỏ hơn) và `lessRight` (bên phải nhỏ hơn).
3. Suy ra `greaterLeft = j - lessLeft`, `greaterRight = n - 1 - j - lessRight`.
4. Cộng `lessLeft · greaterRight + greaterLeft · lessRight` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n²).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm bộ ba (hay bộ k) có cấu trúc: **cố định phần tử giữa** rồi nhân số lựa chọn hai bên.
- Đếm "bao nhiêu phần tử bên trái nhỏ hơn" là bài toán kinh điển của cây Fenwick / cây phân đoạn, gắn với đếm nghịch thế.
- Kết quả tối đa là C(1000, 3) ≈ 1,66 · 10⁸, vẫn vừa số nguyên 32 bit; với n lớn hơn phải dùng 64 bit.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](#p0315): đếm số nhỏ hơn bên phải cho từng vị trí bằng Fenwick hoặc merge sort.
- [334. Increasing Triplet Subsequence](11-tham-lam.md#p0334): chỉ cần biết có tồn tại bộ ba tăng, giải O(n) với hai biến.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp thỏa bất đẳng thức, cùng họ kỹ thuật đếm bằng cây Fenwick.

### Bài liên quan (cùng tag)

- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673) (Array, Binary Indexed Tree, Dynamic Programming, Segment Tree)
- [2407. Longest Increasing Subsequence II](#p2407) (Array, Binary Indexed Tree, Dynamic Programming, Segment Tree)
- [2926. Maximum Balanced Subsequence Sum](#p2926) (Array, Binary Indexed Tree, Dynamic Programming, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Segment Tree)

---

## <a id="p1409"></a>1409. Queries on a Permutation With Key

**Độ khó:** Trung bình · **Tag:** Array, Binary Indexed Tree, Simulation, Sqrt Decomposition · [Đề bài trên LeetCode](https://leetcode.com/problems/queries-on-a-permutation-with-key/) · [Lời giải 4 ngôn ngữ](../../medium/1409-queries-on-a-permutation-with-key/) · **[▶ Xem hoạt hình](../../medium/1409-queries-on-a-permutation-with-key/animation.html)**

### Bài toán hỏi gì

Bắt đầu với dãy `1, 2, ..., m`. Với mỗi truy vấn là một giá trị, ghi lại **vị trí hiện tại** của giá trị đó trong dãy rồi **đưa nó lên đầu**. Trả về các vị trí đã ghi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `processQueries(queries: int[], m: int) → int[]`

```text
queries = [3, 1, 2, 1], m = 5
→ [2, 1, 2, 1]

queries = [4, 1, 2, 2], m = 4
→ [3, 1, 2, 0]

queries = [7, 5, 5, 8, 3], m = 8
→ [6, 5, 0, 7, 5]
```

### Giải thích ví dụ

Dãy ban đầu `1, 2, 3, 4, 5`, số 3 ở vị trí 2, đưa lên đầu thành `3, 1, 2, 4, 5`. Số 1 ở vị trí 1, dãy thành `1, 3, 2, 4, 5`. Số 2 ở vị trí 2, dãy thành `2, 1, 3, 4, 5`. Cuối cùng số 1 lại ở vị trí 1.

### Giới hạn

- `1 ≤ m ≤ 10³`
- `1 ≤ queries.length ≤ m`
- `1 ≤ queries[i] ≤ m`

### Cách nghĩ

- **Ngây thơ:** mô phỏng thẳng: tìm vị trí (O(m)), xóa, chèn lên đầu (O(m)). Tổng O(n · m). Với giới hạn của đề (m ≤ 1000) cách này vẫn qua, nhưng nó không mở rộng được.
- **Câu hỏi đúng:** "vị trí của `v`" thực chất là gì? Đó là **số phần tử đang đứng trước `v`**. Câu hỏi "có bao nhiêu phần tử trước tôi" là một **truy vấn tổng tiền tố** trên các ô có người.
- **Vướng mắc:** đưa lên đầu thì mọi phần tử khác dịch sang phải, sửa chỉ số của cả dãy. Làm sao tránh?
- **Mẹo chừa chỗ trống:** đặt các phần tử lên một trục dài `n + m` ô. Chừa sẵn `n` ô trống ở đầu (mỗi truy vấn cần một ô), đặt giá trị `v` ở ô `n + v`. "Đưa lên đầu" = **dời sang ô trống ngay bên trái mọi người**: ô `n`, rồi `n - 1`, ... Không ai khác phải dịch chuyển.
- Giờ mỗi truy vấn chỉ là: đếm số ô có người trước `pos[v]`, xóa đánh dấu ô cũ, đánh dấu ô mới. **Cây Fenwick (BIT)** làm cả hai việc trong O(log).

### Kiến thức cần có trước

- Tổng tiền tố và cây Fenwick: cập nhật điểm, truy vấn tiền tố O(log N).
- Bài nền Fenwick: [307. Range Sum Query - Mutable](#p0307).
- Ý tưởng "thay vì dịch cả mảng, đổi tọa độ của một phần tử".

### Ý tưởng và sơ đồ

Với `queries = [3, 1, 2, 1]`, `m = 5`, ta có `n = 4` ô trống (1..4), giá trị 1..5 nằm ở ô 5..9:

```mermaid
flowchart LR
    S["Ô 5..9 chứa 1..5<br/>front = 4"] --> A["q = 3 ở ô 7<br/>trước nó 2 ô có người: 2<br/>dời 3 sang ô 4"]
    A --> B["q = 1 ở ô 5<br/>trước nó chỉ có ô 4: 1<br/>dời 1 sang ô 3"]
    B --> C["q = 2 ở ô 6<br/>trước nó ô 3, 4: 2<br/>dời 2 sang ô 2"]
    C --> D["q = 1 ở ô 3<br/>trước nó ô 2: 1<br/>dời 1 sang ô 1"]
    D --> R(["[2, 1, 2, 1]"])
```

Mỗi truy vấn là ba thao tác trên Fenwick:

```mermaid
flowchart TD
    Q["Truy vấn giá trị q"] --> P["ans = prefix(pos[q]) - 1"]
    P --> U1["add(pos[q], -1): bỏ ô cũ"]
    U1 --> U2["pos[q] = front; add(front, +1)"]
    U2 --> F["front giảm 1"]
    F --> N(["Sang truy vấn tiếp theo"])
```

### Các bước giải

1. Tạo cây Fenwick kích thước `n + m`; với mỗi `v` từ 1 tới `m`, đặt `pos[v] = n + v` và đánh dấu ô đó.
2. Gán `front = n`.
3. Với mỗi truy vấn `q`: ghi `prefix(pos[q]) - 1`; bỏ đánh dấu `pos[q]`; đặt `pos[q] = front`, đánh dấu ô mới; giảm `front`.
4. Trả về danh sách đã ghi.

### Độ phức tạp

- **Thời gian:** O((n + m) log(n + m)): khởi tạo và mỗi truy vấn đều là vài thao tác Fenwick.
- **Bộ nhớ:** O(n + m) cho cây và mảng `pos`.

### Sau bài này bạn nên biết

- "Vị trí trong danh sách động" = **đếm số phần tử đứng trước**, một truy vấn tiền tố.
- Mẹo **chừa trước ô trống** biến thao tác "chèn lên đầu" thành cập nhật điểm, không phải dịch chuyển cả dãy. Mẹo này gặp lại khi mô phỏng hàng đợi, danh sách phát nhạc, bộ nhớ đệm LRU có đếm thứ hạng.
- Chú ý `prefix` đếm cả chính ô của `q`, nên phải trừ 1.
- Khi giới hạn nhỏ, mô phỏng thẳng cũng là lời giải hợp lệ; Fenwick là bước để hiểu cách mở rộng.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): luyện cây Fenwick hoặc cây phân đoạn cơ bản.
- [315. Count of Smaller Numbers After Self](#p0315): đếm bằng Fenwick trên giá trị, cùng kiểu câu hỏi "có bao nhiêu phần tử thỏa điều kiện đứng trước".
- [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146): LRU Cache, cũng là "đưa phần tử vừa dùng lên đầu", nhưng dùng danh sách liên kết kép và bảng băm.

### Bài liên quan (cùng tag)

- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Sqrt Decomposition)
- [1157. Online Majority Element In Subarray](#p1157) (Array, Binary Indexed Tree, Sqrt Decomposition)
- [3072. Distribute Elements Into Two Arrays II](#p3072) (Array, Binary Indexed Tree, Simulation)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)

---

## <a id="p1413"></a>1413. Minimum Value to Get Positive Step by Step Sum

**Độ khó:** Dễ · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/) · [Lời giải 4 ngôn ngữ](../../easy/1413-minimum-value-to-get-positive-step-by-step-sum/) · **[▶ Xem hoạt hình](../../easy/1413-minimum-value-to-get-positive-step-by-step-sum/animation.html)**

### Bài toán hỏi gì

Tìm giá trị khởi đầu **dương nhỏ nhất** sao cho khi lần lượt cộng các phần tử của mảng vào nó, tổng đang chạy **không bao giờ nhỏ hơn 1**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minStartValue(nums: int[]) → int`

```text
nums = [-3, 2, -3, 4, 2]
→ 5

nums = [1, 2]
→ 1

nums = [1, -2, -3]
→ 5
```

### Giải thích ví dụ

Bắt đầu từ 5, tổng chạy lần lượt là `2, 4, 1, 5, 7`, không lúc nào dưới 1. Nếu bắt đầu từ 4, sau ba phần tử đầu tổng sẽ là `4 - 3 + 2 - 3 = 0`, không đạt.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `-100 ≤ nums[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** thử `s = 1, 2, 3, ...`, mỗi lần mô phỏng cả mảng. Đáp án có thể lên tới hàng chục nghìn, nên tốn O(n · đáp án).
- **Câu hỏi đúng:** với giá trị khởi đầu `s`, tổng đang chạy sau `i` bước là gì? Là `s + P[i]` với `P[i]` là **tổng tiền tố**. Điều kiện "mọi tổng đang chạy ≥ 1" tương đương với **tổng nhỏ nhất ≥ 1**, tức `s + min(P) ≥ 1`.
- Vậy chỉ có **một** điểm nguy hiểm: tiền tố nhỏ nhất. `s = 1 - min(P)`.
- Đề còn yêu cầu `s ≥ 1`. Mẹo gọn: tính `min` có kèm tiền tố rỗng bằng 0, khi đó `1 - min ≥ 1` tự động.

### Kiến thức cần có trước

- Tổng tiền tố (running sum).
- Biến đổi điều kiện "với mọi i" thành điều kiện trên giá trị nhỏ nhất.

### Ý tưởng và sơ đồ

Với `nums = [-3, 2, -3, 4, 2]`:

```mermaid
flowchart LR
    P0["P = 0"] --> P1["-3: P = -3"]
    P1 --> P2["+2: P = -1"]
    P2 --> P3["-3: P = -4<br/>(nhỏ nhất)"]
    P3 --> P4["+4: P = 0"]
    P4 --> P5["+2: P = 2"]
    P5 --> R(["s = 1 - (-4) = 5"])
```

Với `s = 5`, tổng đang chạy là 2, 4, 1, 5, 7: thấp nhất đúng bằng 1 tại chỗ tiền tố nhỏ nhất.

```mermaid
flowchart TD
    A["Mọi i: s + P[i] ≥ 1"] --> B["s + min(P) ≥ 1"]
    B --> C["s ≥ 1 - min(P)"]
    C --> D(["Đáp án: 1 - min(0, P1, ..., Pn)"])
```

### Các bước giải

1. Đặt `running = 0`, `lowest = 0`.
2. Duyệt mảng: cộng phần tử vào `running`, cập nhật `lowest = min(lowest, running)`.
3. Trả về `1 - lowest`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Điều kiện "tại mọi thời điểm" thường quy về **giá trị cực trị** của tổng tiền tố.
- Đưa **tiền tố rỗng (0)** vào phép tính min/max là mẹo gọn để xử lý điều kiện ngay từ đầu.
- Mẫu này xuất hiện trong các bài "số dư tài khoản không âm", "nhiên liệu không cạn", "độ cao không xuống dưới mực nước".

### Bài nâng cao gợi ý

- [1480. Running Sum of 1d Array](01-mang-va-bang-bam.md#p1480): bài khởi động về tổng tiền tố.
- [134. Gas Station](11-tham-lam.md#p0134): Gas Station, dùng tiền tố nhỏ nhất để chọn điểm xuất phát trên vòng tròn.
- [724. Find Pivot Index](#p0724): so sánh tổng tiền tố bên trái và bên phải.
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tổng đoạn con lớn nhất, có thể nhìn như "tiền tố hiện tại trừ tiền tố nhỏ nhất trước đó".

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p1524"></a>1524. Number of Sub-arrays With Odd Sum

**Độ khó:** Trung bình · **Tag:** Array, Math, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1524-number-of-sub-arrays-with-odd-sum/) · **[▶ Xem hoạt hình](../../medium/1524-number-of-sub-arrays-with-odd-sum/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên dương, đếm số đoạn con liên tiếp có tổng là số lẻ. Kết quả lấy modulo 10⁹ + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numOfSubarrays(arr: int[]) → int`

```text
arr = [1, 3, 5]
→ 4

arr = [2, 4, 6]
→ 0

arr = [1, 2, 3, 4, 5, 6, 7]
→ 16
```

### Giải thích ví dụ

Các đoạn có tổng lẻ là `[1]`, `[3]`, `[5]` và `[1, 3, 5]` với tổng 9. Hai đoạn `[1, 3]` và `[3, 5]` có tổng 4 và 8 đều chẵn, nên đáp án là 4.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁵`
- `1 ≤ arr[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi cặp (đầu, cuối), cộng dồn tổng: O(n²). Với n tới 10⁵ là khoảng 5·10⁹ đoạn, quá chậm.
- **Chuyển về tiền tố:** gọi `P[k]` là tổng `k` phần tử đầu (`P[0] = 0`). Tổng đoạn `(i, j]` là `P[j] − P[i]`. Bài đếm đoạn con trở thành bài **đếm cặp tiền tố**.
- **Câu hỏi mấu chốt:** khi nào `P[j] − P[i]` lẻ? Đúng khi `P[j]` và `P[i]` **khác tính chẵn lẻ**. Ta không cần giá trị tổng, chỉ cần tính chẵn lẻ của nó.
- **Đếm khi đi:** đi từ trái sang phải, giữ hai bộ đếm: bao nhiêu tiền tố chẵn và bao nhiêu tiền tố lẻ đã gặp (tiền tố rỗng là chẵn). Tiền tố mới lẻ thì ghép được với mọi tiền tố chẵn trước đó, và ngược lại.
- Đây đúng là mẫu "tổng tiền tố + bảng đếm" của [560. Subarray Sum Equals K](#p0560), chỉ là bảng băm thu gọn còn hai ô.

### Kiến thức cần có trước

- Tổng tiền tố: tổng đoạn bằng hiệu hai tiền tố.
- Tính chẵn lẻ: hiệu hai số lẻ khi và chỉ khi chúng khác tính chẵn lẻ; `x & 1` cho bit chẵn lẻ.
- Đếm cặp bằng bảng đếm khi duyệt ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).

### Ý tưởng và sơ đồ

Với `arr = [1, 3, 5]`, tính chẵn lẻ tiền tố là 0 (rỗng), 1, 0, 1:

```mermaid
flowchart LR
    S["Rỗng: chẵn<br/>even = 1, odd = 0"] --> A["+1 → lẻ<br/>ghép với 1 chẵn<br/>total = 1, odd = 1"]
    A --> B["+3 → chẵn<br/>ghép với 1 lẻ<br/>total = 2, even = 2"]
    B --> C["+5 → lẻ<br/>ghép với 2 chẵn<br/>total = 4, odd = 2"]
    C --> R(["Đáp án 4"])
```

Bốn đoạn có tổng lẻ là `[1]`, `[3]`, `[5]`, `[1, 3, 5]`.

```mermaid
flowchart TD
    X["Đọc x, parity ^= x & 1"] --> Q{"parity lẻ?"}
    Q -- "Có" --> O["total += even<br/>odd += 1"]
    Q -- "Không" --> E["total += odd<br/>even += 1"]
    O --> N["Phần tử tiếp theo"]
    E --> N
```

### Các bước giải

1. `even = 1` (tiền tố rỗng), `odd = 0`, `parity = 0`, `total = 0`.
2. Với mỗi `x`: `parity ^= x & 1`.
3. Nếu `parity` lẻ: `total += even`, `odd += 1`; ngược lại `total += odd`, `even += 1`.
4. Trả về `total mod (10⁹ + 7)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ vài biến đếm.

### Sau bài này bạn nên biết

- **Đếm đoạn con theo tính chất của tổng** → đổi sang **đếm cặp tiền tố**; khi tính chất chỉ phụ thuộc phần dư (chẵn lẻ, modulo k) thì bảng đếm chỉ cần k ô.
- Đừng quên **tiền tố rỗng** (khởi tạo `even = 1`), nếu không sẽ thiếu các đoạn bắt đầu từ đầu mảng.
- Tổng có thể vượt 2³¹: dùng `long` trong C#, hoặc lấy modulo trong lúc cộng (JS/TS).

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](#p0560): tổng tiền tố + bảng băm đếm, dạng tổng quát của bài này.
- [974. Subarray Sums Divisible by K](#p0974): thay chẵn lẻ bằng phần dư modulo k, bảng đếm k ô.
- [1248. Count Number of Nice Subarrays](03-cua-so-truot.md#p1248): đếm đoạn có đúng k số lẻ, cũng quy về tiền tố.
- [523. Continuous Subarray Sum](#p0523): phần dư tiền tố kết hợp ràng buộc độ dài đoạn.

### Bài liên quan (cùng tag)

- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Dynamic Programming, Math, Prefix Sum)
- [1872. Stone Game VIII](10-quy-hoach-dong.md#p1872) (Array, Dynamic Programming, Math, Prefix Sum)
- [2681. Power of Heroes](#p2681) (Array, Dynamic Programming, Math, Prefix Sum)
- [3250. Find the Count of Monotonic Pairs I](10-quy-hoach-dong.md#p3250) (Array, Dynamic Programming, Math, Prefix Sum)
- [3251. Find the Count of Monotonic Pairs II](10-quy-hoach-dong.md#p3251) (Array, Dynamic Programming, Math, Prefix Sum)
- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313) (Array, Dynamic Programming, Math)

---

## <a id="p1546"></a>1546. Maximum Number of Non-Overlapping Subarrays With Sum Equals Target

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/) · [Lời giải 4 ngôn ngữ](../../medium/1546-maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/) · **[▶ Xem hoạt hình](../../medium/1546-maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên (có thể âm) và một giá trị đích, chọn được nhiều nhất bao nhiêu đoạn con liên tiếp, không đoạn nào dùng chung phần tử, sao cho mỗi đoạn có tổng đúng bằng giá trị đích.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxNonOverlapping(nums: int[], target: int) → int`

```text
nums = [1, 1, 1, 1, 1], target = 2
→ 2

nums = [-1, 3, 5, 1, 4, 2, -9], target = 6
→ 2

nums = [5], target = 5
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ hai, hai đoạn `[5, 1]` và `[4, 2]` đứng liền nhau, không chung phần tử và đều có tổng 6. Không chọn được ba đoạn rời nhau như vậy, nên đáp án là 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- `0 ≤ target ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đoạn có tổng bằng đích (O(n²) đoạn), rồi chọn tập không chồng nhau lớn nhất bằng DP. Quá chậm và rườm rà.
- **Nhìn ra bài toán quen:** mỗi đoạn hợp lệ là một **khoảng** `[l, r]`; ta muốn chọn nhiều khoảng rời nhau nhất. Đó là bài **lập lịch khoảng** cổ điển, và chiến lược tham lam đúng là: luôn chọn khoảng **kết thúc sớm nhất**, vì nó chừa lại nhiều chỗ nhất cho phần sau.
- **Làm sao biết "có đoạn kết thúc tại `i`"?** Dùng tổng tiền tố như [560. Subarray Sum Equals K](#p0560): tồn tại đoạn kết thúc tại `i` có tổng bằng đích khi và chỉ khi đã có tiền tố trước đó bằng `prefix - target`.
- **Ràng buộc không chồng nhau:** đoạn mới phải bắt đầu sau đoạn đã chọn. Nên khi vừa chọn một đoạn, ta **xoá sạch** tập tiền tố đã thấy, chỉ giữ lại tiền tố hiện tại làm mốc mới. Duyệt từ trái sang phải, lần đầu tiên tìm thấy đoạn hợp lệ chính là đoạn kết thúc sớm nhất, nên tham lam và tiền tố khớp nhau hoàn hảo.

### Kiến thức cần có trước

- Tổng tiền tố và mẫu "phần bù trong bảng băm" ([1. Two Sum](01-mang-va-bang-bam.md#p0001), [560. Subarray Sum Equals K](#p0560)).
- Tham lam chọn khoảng kết thúc sớm nhất ([435. Non-overlapping Intervals](11-tham-lam.md#p0435)).
- Tập băm (`set`, `Set`, `HashSet`).

### Ý tưởng và sơ đồ

Vòng lặp chính:

```mermaid
flowchart TD
    A["prefix += x"] --> Q{"prefix - target<br/>có trong seen?"}
    Q -- "Có" --> T["count += 1<br/>seen = {prefix}<br/>(bắt đầu lại sau đoạn vừa chọn)"]
    Q -- "Không" --> S["Thêm prefix vào seen"]
    T --> N["Phần tử tiếp theo"]
    S --> N
```

Lần theo `nums = [-1, 3, 5, 1, 4, 2, -9]`, `target = 6`:

```mermaid
flowchart LR
    I0["seen = {0}"] -- "-1" --> I1["prefix -1<br/>cần -7: không"]
    I1 -- "3" --> I2["prefix 2<br/>cần -4: không"]
    I2 -- "5" --> I3["prefix 7<br/>cần 1: không"]
    I3 -- "1" --> I4["prefix 8<br/>cần 2: CÓ, count 1<br/>seen = {8}"]
    I4 -- "4" --> I5["prefix 12<br/>cần 6: không"]
    I5 -- "2" --> I6["prefix 14<br/>cần 8: CÓ, count 2<br/>seen = {14}"]
    I6 -- "-9" --> I7(["prefix 5<br/>cần -1: không<br/>đáp án 2"])
```

Đoạn thứ nhất là `[5, 1]`, đoạn thứ hai `[4, 2]`. Đoạn `[3, 5, 1, 4, 2, -9]` cũng có tổng 6 nhưng chồng lên chúng, và thuật toán đã "quên" tiền tố 0 nên không đếm nhầm.

### Các bước giải

1. `seen = {0}`, `prefix = 0`, `count = 0`.
2. Duyệt từng phần tử, cộng vào `prefix`.
3. Nếu `prefix - target` có trong `seen`: tăng `count`, đặt lại `seen = {prefix}`.
4. Ngược lại thêm `prefix` vào `seen`.
5. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n) trung bình, mỗi phần tử một lần tra và thêm vào tập băm.
- **Bộ nhớ:** O(n) cho tập tiền tố trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- "Chọn nhiều đoạn rời nhau nhất" gần như luôn là **tham lam theo điểm kết thúc sớm nhất**.
- Tổng tiền tố + bảng băm phát hiện đoạn có tổng cho trước kết thúc tại mỗi vị trí, kể cả khi có số âm (khi đó cửa sổ trượt không dùng được).
- Mẹo **đặt lại trạng thái** sau mỗi lần chọn giúp ép ràng buộc "không chồng nhau" mà không cần lưu khoảng.
- Đừng quên giữ tiền tố hiện tại khi đặt lại, nếu không đoạn kế tiếp bắt đầu ngay sau sẽ bị bỏ sót.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](#p0560): đếm mọi đoạn có tổng bằng `k`, nền tảng của kỹ thuật tiền tố + bảng băm.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): bài gốc của tham lam chọn khoảng kết thúc sớm nhất.
- [1477. Find Two Non-overlapping Sub-arrays Each With Target Sum](10-quy-hoach-dong.md#p1477): hai đoạn rời nhau có tổng bằng đích, tối ưu tổng độ dài.
- [974. Subarray Sums Divisible by K](#p0974): biến thể tiền tố với phần dư thay cho hiệu.

### Bài liên quan (cùng tag)

- [3434. Maximum Frequency After Subarray Operation](10-quy-hoach-dong.md#p3434) (Array, Greedy, Hash Table, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Greedy, Prefix Sum)
- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Hash Table)

---

## <a id="p1577"></a>1577. Number of Ways Where Square of Number Is Equal to Product of Two Numbers

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/1577-number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/) · **[▶ Xem hoạt hình](../../medium/1577-number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/animation.html)**

### Bài toán hỏi gì

Cho hai mảng số nguyên dương. Đếm số bộ ba chỉ số mà **bình phương** của một phần tử ở mảng này bằng **tích** của hai phần tử ở hai vị trí khác nhau `j < k` của mảng kia. Tính theo cả hai chiều: bình phương lấy từ mảng thứ nhất và cặp lấy từ mảng thứ hai, rồi ngược lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numTriplets(nums1: int[], nums2: int[]) → int`

```text
nums1 = [7, 4], nums2 = [5, 2, 8, 9]
→ 1

nums1 = [1, 1], nums2 = [1, 1, 1]
→ 9

nums1 = [7, 7, 8, 3], nums2 = [1, 2, 9, 7]
→ 2
```

### Giải thích ví dụ

Số 4 trong `nums1` có bình phương 16, đúng bằng `2 * 8` với 2 và 8 nằm trong `nums2`. Số 7 có bình phương 49 không phải tích của cặp nào trong `nums2`; chiều ngược lại, `7 * 4 = 28` không là bình phương của số nào trong `nums2`. Vậy chỉ có 1 bộ.

### Giới hạn

- `1 ≤ nums1.length, nums2.length ≤ 1000`
- `1 ≤ nums1[i], nums2[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử `x`, thử mọi cặp `(j, k)` của mảng kia: O(n · m²) mỗi chiều, cỡ 1e9 phép với n = m = 1000. Quá chậm.
- **Quan sát 1: hai chiều là cùng một bài toán** với hai mảng đổi chỗ. Viết một hàm `count(bìnhPhương, thừaSố)` rồi gọi hai lần.
- **Câu hỏi mở khóa:** với `t = x²` cố định, cần đếm cặp có tích bằng `t`. Đây là bài **Two Sum phiên bản nhân**: với mỗi giá trị `a`, phần bù là `b = t / a` (chỉ khi `a` chia hết `t`). Gom mảng kia thành **bảng tần suất** để trả lời "có bao nhiêu `b`" trong O(1).
- **Đếm cặp không trùng:** duyệt theo giá trị phân biệt `a` trong bảng tần suất.
  - Nếu `b = a`: chọn 2 trong `c_a` bản sao, `c_a (c_a - 1) / 2` cách.
  - Nếu `b > a`: mọi bản sao của `a` ghép với mọi bản sao của `b`, `c_a · c_b` cách. Điều kiện `b > a` đảm bảo mỗi cặp giá trị chỉ đếm một lần.
- Một cách khác: sắp xếp mảng kia rồi dùng hai con trỏ cho mỗi `t`, độ phức tạp tương tự.

### Kiến thức cần có trước

- Mẫu "phần bù" của [1. Two Sum](01-mang-va-bang-bam.md#p0001), ở đây là phần bù theo phép nhân.
- Bảng băm đếm tần suất.
- Đếm cặp trong nhóm bằng `C(c, 2)`; tránh đếm trùng bằng thứ tự `a < b`.
- Tràn số: `x²` có thể tới 1e10, cần kiểu 64 bit trong C#.

### Ý tưởng và sơ đồ

Với `x = 4` (`t = 16`) và mảng kia `[1, 4, 16, 64, 2, 32]`, bảng tần suất mỗi giá trị xuất hiện 1 lần:

```mermaid
flowchart TD
    T["t = 16"] --> A1["a = 1: b = 16 có, 1 · 1 = 1"]
    T --> A2["a = 2: b = 8 không có"]
    T --> A4["a = 4: b = 4 = a, C(1, 2) = 0"]
    T --> A16["a = 16: b = 1 < a, bỏ qua (đã đếm)"]
    T --> A64["a = 64, 32: không chia hết 16"]
    A1 --> R(["Cặp có tích 16: 1"])
```

Cấu trúc tổng thể:

```mermaid
flowchart LR
    N1["nums1"] -- "bình phương" --> C1["count(nums1, nums2)"]
    N2["nums2"] -- "bảng tần suất" --> C1
    N2 -- "bình phương" --> C2["count(nums2, nums1)"]
    N1 -- "bảng tần suất" --> C2
    C1 --> S(["Tổng hai chiều"])
    C2 --> S
```

### Các bước giải

1. Viết `count(squares, factors)`: dựng bảng tần suất của `factors`.
2. Với mỗi `x` trong `squares`, đặt `t = x · x` (64 bit). Duyệt mỗi giá trị phân biệt `a` với tần suất `c_a`:
   - bỏ qua nếu `t % a ≠ 0`;
   - `b = t / a`; nếu `b = a` cộng `c_a (c_a - 1) / 2`; nếu `b > a` và `b` có trong bảng, cộng `c_a · c_b`.
3. Trả về `count(nums1, nums2) + count(nums2, nums1)`.

### Độ phức tạp

- **Thời gian:** O(n · m): mỗi phần tử của một mảng duyệt các giá trị phân biệt của mảng kia.
- **Bộ nhớ:** O(n + m) cho bảng tần suất.

### Sau bài này bạn nên biết

- Mẫu phần bù áp dụng được cho **phép nhân** (thêm kiểm tra chia hết), không chỉ phép cộng.
- Đếm cặp theo **giá trị phân biệt** thay vì theo chỉ số giúp xử lý phần tử trùng lặp gọn gàng: cùng giá trị dùng `C(c, 2)`, khác giá trị dùng tích tần suất.
- Khi bài có tính đối xứng ("cả hai chiều"), viết một hàm và gọi hai lần với tham số đổi chỗ.
- Cạm bẫy: tràn số khi bình phương; đếm trùng nếu cộng cả `(a, b)` lẫn `(b, a)`.

### Bài nâng cao gợi ý

- [1. Two Sum](01-mang-va-bang-bam.md#p0001): phiên bản cộng gốc của mẫu phần bù.
- [1010. Pairs of Songs With Total Durations Divisible by 60](01-mang-va-bang-bam.md#p1010): đếm cặp bằng bảng tần suất phần dư.
- [1711. Count Good Meals](01-mang-va-bang-bam.md#p1711): đếm cặp có tổng là lũy thừa của 2, thử nhiều "đích" cho mỗi phần tử.
- [1726. Tuple with Same Product](01-mang-va-bang-bam.md#p1726): đếm bộ bốn có tích bằng nhau, gom theo tích.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math, Two Pointers)
- [202. Happy Number](05-toan-va-bit.md#p0202) (Hash Table, Math, Two Pointers)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Hash Table, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Hash Table, Two Pointers)

---

## <a id="p1589"></a>1589. Maximum Sum Obtained of Any Permutation

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/) · [Lời giải 4 ngôn ngữ](../../medium/1589-maximum-sum-obtained-of-any-permutation/) · **[▶ Xem hoạt hình](../../medium/1589-maximum-sum-obtained-of-any-permutation/animation.html)**

### Bài toán hỏi gì

Cho mảng `nums` và danh sách truy vấn, mỗi truy vấn là một đoạn chỉ số `[start, end]` (tính cả hai đầu); tổng điểm là tổng các phần tử trong mọi đoạn được hỏi. Ta được hoán vị `nums` tùy ý trước khi tính. Hãy trả về tổng điểm lớn nhất, lấy modulo 10⁹ + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSumRangeQuery(nums: int[], requests: int[][]) → int`

```text
nums = [1, 2, 3, 4, 5], requests = [[1, 3], [0, 1]]
→ 19

nums = [1, 2, 3, 4, 5, 6], requests = [[0, 1]]
→ 11

nums = [1, 2, 3, 4, 5, 10], requests = [[0, 2], [1, 3], [1, 1]]
→ 47
```

### Giải thích ví dụ

Vị trí 1 nằm trong cả hai đoạn, các vị trí 0, 2, 3 nằm trong một đoạn, vị trí 4 không được hỏi tới. Xếp `nums` thành `[2, 5, 3, 4, 1]` thì đoạn `[1, 3]` cho `5 + 3 + 4 = 12`, đoạn `[0, 1]` cho `2 + 5 = 7`, tổng là 19.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁵`
- `1 ≤ requests.length ≤ 10⁵`
- `requests[i].length = 2`
- `0 ≤ start_i ≤ end_i < n`

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị, n! cách, bất khả.
- **Đổi thứ tự cộng:** tổng của mọi truy vấn = Σ theo chỉ số `i` của `nums[i] × freq[i]`, trong đó `freq[i]` là số truy vấn phủ chỉ số `i`. Câu hỏi giờ chỉ còn: **đặt số nào vào chỉ số nào**, khi các trọng số `freq` đã cố định.
- **Bất đẳng thức hoán vị (rearrangement inequality):** tổng tích lớn nhất khi ghép số lớn nhất với trọng số lớn nhất, số lớn thứ hai với trọng số lớn thứ hai, ... Trực giác: nếu một số lớn đang nằm ở chỉ số ít được hỏi trong khi một số nhỏ hơn nằm ở chỉ số được hỏi nhiều hơn, đổi chỗ chúng chỉ làm tổng tăng. Vậy chỉ cần **sắp xếp cả hai rồi nhân theo cặp**.
- **Đếm `freq` nhanh:** cộng 1 cho từng chỉ số trong mỗi đoạn tốn O(tổng độ dài đoạn), có thể tới 10¹⁰. Dùng **mảng hiệu (difference array)**: `diff[start] += 1`, `diff[end + 1] -= 1`, rồi cộng dồn sẽ ra `freq` trong O(n + q).

### Kiến thức cần có trước

- Mảng hiệu và tổng tiền tố: cập nhật đoạn trong O(1), khôi phục giá trị bằng cộng dồn ([1109. Corporate Flight Bookings](#p1109)).
- Sắp xếp và lập luận tham lam bằng đổi chỗ (exchange argument).
- Lấy modulo, nhân bằng số nguyên 64 bit.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 3, 4, 5]`, truy vấn `[1, 3]` và `[0, 1]`:

```mermaid
flowchart TD
    A["diff ban đầu: [0, 0, 0, 0, 0, 0]"] --> B["[1,3]: diff[1] += 1, diff[4] -= 1<br/>[0, 1, 0, 0, -1, 0]"]
    B --> C["[0,1]: diff[0] += 1, diff[2] -= 1<br/>[1, 1, -1, 0, -1, 0]"]
    C --> D["Cộng dồn: freq = [1, 2, 1, 1, 0]"]
    D --> E["Sắp xếp freq: [0, 1, 1, 1, 2]<br/>nums: [1, 2, 3, 4, 5]"]
    E --> R(["0·1 + 1·2 + 1·3 + 1·4 + 2·5 = 19"])
```

Toàn bộ lời giải là một đường ống ba bước:

```mermaid
flowchart LR
    Q["Các truy vấn"] -- "mảng hiệu" --> F["freq[i] = số lần chỉ số i được hỏi"]
    F -- "sắp tăng dần" --> S["freq đã sắp"]
    N["nums"] -- "sắp tăng dần" --> M["nums đã sắp"]
    S --> P["Nhân theo cặp, cộng modulo"]
    M --> P
```

### Các bước giải

1. Tạo `diff` độ dài `n + 1`; với mỗi truy vấn `[s, e]`: `diff[s] += 1`, `diff[e + 1] -= 1`.
2. Cộng dồn `diff` để được `freq[0..n-1]`.
3. Sắp xếp `nums` và `freq` tăng dần.
4. Cộng `nums[i] * freq[i]` theo modulo 10⁹ + 7 (C# dùng `long` cho tích).
5. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n + q), hai lần sắp xếp và một lượt qua các truy vấn.
- **Bộ nhớ:** O(n) cho mảng hiệu và `freq`.

### Sau bài này bạn nên biết

- Khi được tự do sắp đặt, hãy **tách phần cố định (trọng số) khỏi phần chọn được (giá trị)**; thường dẫn tới "sắp xếp rồi ghép cặp".
- **Bất đẳng thức hoán vị:** tổng tích lớn nhất khi hai dãy cùng chiều, nhỏ nhất khi ngược chiều.
- **Mảng hiệu** là công cụ chuẩn cho "cộng một hằng số trên nhiều đoạn rồi hỏi giá trị từng điểm".
- Tích có thể tới 10¹⁰ và tổng tới 10¹⁵: lấy modulo sau mỗi phép cộng; trong JS tích ≤ 10¹⁰ vẫn chính xác với số thực 64 bit.

### Bài nâng cao gợi ý

- [1109. Corporate Flight Bookings](#p1109): mảng hiệu ở dạng thuần nhất.
- [1094. Car Pooling](#p1094): mảng hiệu để kiểm tra sức chứa theo thời gian.
- [561. Array Partition](05-toan-va-bit.md#p0561): một bài "sắp xếp rồi ghép cặp" khác, chứng minh bằng đổi chỗ.
- [2251. Number of Flowers in Full Bloom](#p2251): đếm số đoạn phủ một điểm, giải bằng sự kiện đã sắp hoặc tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Greedy, Prefix Sum, Sorting)
- [2171. Removing Minimum Number of Magic Beans](11-tham-lam.md#p2171) (Array, Greedy, Prefix Sum, Sorting)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Greedy, Prefix Sum, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Greedy, Prefix Sum, Sorting)
- [2389. Longest Subsequence With Limited Sum](08-tim-kiem-nhi-phan.md#p2389) (Array, Greedy, Prefix Sum, Sorting)
- [2406. Divide Intervals Into Minimum Number of Groups](17-sap-xep-heap-chia-de-tri.md#p2406) (Array, Greedy, Prefix Sum, Sorting)

---

## <a id="p1590"></a>1590. Make Sum Divisible by P

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/make-sum-divisible-by-p/) · [Lời giải 4 ngôn ngữ](../../medium/1590-make-sum-divisible-by-p/) · **[▶ Xem hoạt hình](../../medium/1590-make-sum-divisible-by-p/animation.html)**

### Bài toán hỏi gì

Cho mảng số nguyên dương và số `p`. Hãy bỏ đi một mảng con liên tiếp **ngắn nhất** (có thể rỗng, nhưng không được bỏ cả mảng) để tổng phần còn lại chia hết cho `p`. Trả về độ dài đoạn bỏ đi, hoặc `-1` nếu không làm được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSubarray(nums: int[], p: int) → int`

```text
nums = [3, 1, 4, 2], p = 6
→ 1

nums = [6, 3, 5, 2], p = 9
→ 2

nums = [1, 2, 3], p = 3
→ 0
```

### Giải thích ví dụ

Tổng cả mảng là 10, không chia hết cho 6 nên phải bỏ ít nhất một phần tử. Bỏ riêng số 4 thì phần còn lại có tổng `3 + 1 + 2 = 6`, chia hết cho 6, vậy đoạn ngắn nhất dài 1.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ p ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `(j, i]`, dùng tổng tiền tố để tính tổng mỗi đoạn trong O(1): O(n²), quá chậm với n = 10⁵.
- **Chuyển sang số dư:** gọi `need = tổng mod p`. Nếu `need = 0`, không cần bỏ gì. Ngược lại, đoạn bị bỏ phải có tổng đồng dư với `need` theo modulo `p`.
- **Viết theo tiền tố:** tổng đoạn `(j, i]` là `prefix[i] - prefix[j]`, nên điều kiện thành `prefix[j] ≡ prefix[i] - need (mod p)`. Khi đứng ở `i`, câu hỏi là: *số dư `(prefix[i] - need) mod p` đã xuất hiện ở tiền tố nào trước đó?* Đây đúng là câu hỏi của **bảng băm**, giống hệt mẫu "phần bù" trong Two Sum, chỉ khác là làm trên số dư của tổng tiền tố.
- **Muốn ngắn nhất** thì `j` càng gần `i` càng tốt, nên bảng băm lưu **chỉ số gần nhất** của mỗi số dư (ghi đè mỗi lần gặp lại).
- **Ràng buộc "không bỏ cả mảng":** đoạn dài `n` không hợp lệ, nên nếu kết quả tốt nhất vẫn là `n` thì trả về `-1`.
- Giữ tiền tố luôn ở dạng đã lấy modulo để số không tràn.

### Kiến thức cần có trước

- Tổng tiền tố và cách viết tổng một đoạn thành hiệu hai tiền tố.
- Số học đồng dư: `(a - b) mod p`, xử lý số âm bằng cách cộng thêm `p`.
- Mẫu "tổng tiền tố + bảng băm" ([560. Subarray Sum Equals K](#p0560), [974. Subarray Sums Divisible by K](#p0974)).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 1, 4, 2]`, `p = 6`: tổng 10, `need = 4`.

```mermaid
flowchart TD
    S["last = {0: -1}, best = 4"] --> A["i = 0: prefix = 3<br/>cần (3 - 4) mod 6 = 5: chưa có<br/>last[3] = 0"]
    A --> B["i = 1: prefix = 4<br/>cần 0: có tại -1, độ dài 2<br/>best = 2, last[4] = 1"]
    B --> C["i = 2: prefix = 8 mod 6 = 2<br/>cần 4: có tại 1, độ dài 1<br/>best = 1, last[2] = 2"]
    C --> D["i = 3: prefix = 4<br/>cần 0: có tại -1, độ dài 4<br/>best giữ 1, last[4] = 3"]
    D --> R(["best = 1 < 4, trả về 1 (bỏ phần tử 4)"])
```

Quy tắc ở mỗi bước:

```mermaid
flowchart LR
    X["prefix = (prefix + nums[i]) mod p"] --> W["want = (prefix - need + p) mod p"]
    W --> Q{"want có trong last?"}
    Q -- "Có, tại j" --> U["best = min(best, i - j)"]
    Q -- "Không" --> V["bỏ qua"]
    U --> L["last[prefix] = i"]
    V --> L
```

Lưu ý thứ tự: tra cứu trước, ghi `last[prefix] = i` sau, để không ghép tiền tố với chính nó (đoạn rỗng đã được xử lý bằng trường hợp `need = 0`).

### Các bước giải

1. Tính `need = (tổng nums) mod p`; nếu bằng 0 trả về 0.
2. Khởi tạo `last = {0: -1}`, `prefix = 0`, `best = n`.
3. Với mỗi `i`: cập nhật `prefix`; tính `want = (prefix - need + p) mod p`; nếu `want` có trong `last` tại `j` thì `best = min(best, i - j)`; rồi gán `last[prefix] = i`.
4. Trả về `best` nếu `best < n`, ngược lại `-1`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt với thao tác bảng băm trung bình O(1).
- **Bộ nhớ:** O(min(n, p)) cho bảng băm.

### Sau bài này bạn nên biết

- Mẫu **tiền tố + bảng băm** mở rộng tự nhiên sang **số dư**: "tổng đoạn ≡ r (mod p)" ⇔ "hai tiền tố có hiệu số dư là r".
- Muốn đoạn **ngắn nhất** thì lưu chỉ số **gần nhất**; muốn đoạn **dài nhất** thì lưu chỉ số **đầu tiên**.
- Khởi tạo `{0: -1}` để đại diện tiền tố rỗng, cho phép đoạn bắt đầu từ chỉ số 0.
- Cẩn thận phép mod với số âm (JS, C# trả về số âm); luôn cộng `p` trước khi mod.
- Đừng quên ràng buộc phụ của đề (không bỏ cả mảng).

### Bài nâng cao gợi ý

- [974. Subarray Sums Divisible by K](#p0974): đếm số đoạn có tổng chia hết, cùng kỹ thuật số dư tiền tố.
- [523. Continuous Subarray Sum](#p0523): tìm đoạn dài ít nhất 2 có tổng là bội của k, lưu chỉ số đầu tiên của mỗi số dư.
- [560. Subarray Sum Equals K](#p0560): mẫu gốc tổng tiền tố + bảng băm.
- [1658. Minimum Operations to Reduce X to Zero](03-cua-so-truot.md#p1658): bỏ phần đầu và phần cuối, đưa về tìm đoạn giữa dài nhất có tổng cho trước.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p1649"></a>1649. Create Sorted Array through Instructions

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/create-sorted-array-through-instructions/) · [Lời giải 4 ngôn ngữ](../../hard/1649-create-sorted-array-through-instructions/) · **[▶ Xem hoạt hình](../../hard/1649-create-sorted-array-through-instructions/animation.html)**

### Bài toán hỏi gì

Chèn lần lượt các số vào một dãy luôn được giữ sắp xếp. Mỗi lần chèn tốn chi phí bằng số nhỏ hơn trong hai đại lượng: số phần tử đã có **nhỏ hơn hẳn** số mới, và số phần tử đã có **lớn hơn hẳn** số mới. Tính tổng chi phí theo modulo 1e9+7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `createSortedArray(instructions: int[]) → int`

```text
instructions = [1, 5, 6, 2]
→ 1

instructions = [1, 2, 3, 6, 5, 4]
→ 3

instructions = [1, 3, 3, 3, 2, 4, 2, 1, 2]
→ 4
```

### Giải thích ví dụ

Chèn 1, 5, 6 đều đặt vào cuối dãy, không có số nào lớn hơn nên chi phí là 0. Khi chèn 2 vào `[1, 5, 6]`, có một số nhỏ hơn và hai số lớn hơn, chi phí là `min(1, 2) = 1`. Tổng chi phí là 1.

### Giới hạn

- `1 ≤ instructions.length ≤ 10⁵`
- `1 ≤ instructions[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** giữ một mảng sắp xếp thật, tìm vị trí chèn bằng tìm kiếm nhị phân rồi chèn. Tìm thì nhanh nhưng **chèn** vào giữa mảng tốn O(n), tổng O(n²) với n = 1e5: quá chậm.
- **Câu hỏi đúng:** ta có cần dãy sắp xếp thật không? Không, ta chỉ cần **hai con số đếm**. Và cả hai đều quy về một câu hỏi: "đã chèn bao nhiêu số **≤ v**?"
  - `less = count(≤ x - 1)`
  - `greater = (số đã chèn) - count(≤ x)`
- Đó là **truy vấn tổng tiền tố** trên mảng đếm theo giá trị, xen kẽ với **cập nhật điểm** (tăng ô `x` thêm 1). Giá trị nhỏ (≤ 1e5), nên lập chỉ mục trực tiếp theo giá trị.
- Cấu trúc làm cả hai việc trong O(log M) là **cây Fenwick** (Binary Indexed Tree). Cây phân đoạn cũng được, nhưng Fenwick ngắn gọn hơn.

### Kiến thức cần có trước

- Tổng tiền tố: [303. Range Sum Query - Immutable](#p0303).
- Cây Fenwick hoặc cây phân đoạn: [307. Range Sum Query - Mutable](#p0307).
- Thủ thuật bit `i & -i` lấy bit thấp nhất.

### Ý tưởng và sơ đồ

Mỗi lần chèn là một truy vấn và một cập nhật:

```mermaid
flowchart TD
    X["Số thứ i: x<br/>(đã có i số)"] --> L["less = prefix(x - 1)"]
    X --> G["greater = i - prefix(x)"]
    L --> C["cost += min(less, greater)"]
    G --> C
    C --> A["add(x): ô x tăng 1"]
    A --> N["Sang số tiếp theo"]
```

Vết với `[1, 5, 6, 2]`:

```mermaid
flowchart LR
    A["Chèn 1: đã có 0 số<br/>less 0, greater 0, +0"] --> B["Chèn 5: có {1}<br/>less 1, greater 0, +0"]
    B --> C["Chèn 6: có {1, 5}<br/>less 2, greater 0, +0"]
    C --> D["Chèn 2: có {1, 5, 6}<br/>less 1, greater 2, +1"]
    D --> R(["Tổng chi phí: 1"])
```

Chú ý các số **bằng** `x` không tính vào bên nào: vì thế `greater` dùng `prefix(x)` chứ không phải `prefix(x - 1)`.

### Các bước giải

1. Tạo cây Fenwick kích thước `max(instructions)`.
2. Với số thứ `i` (đếm từ 0) có giá trị `x`: tính `less = prefix(x - 1)`, `greater = i - prefix(x)`, cộng `min(less, greater)` vào tổng (lấy modulo).
3. Gọi `add(x)`.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log M), mỗi số một truy vấn và một cập nhật.
- **Bộ nhớ:** O(M) cho cây, `M` là giá trị lớn nhất.

### Sau bài này bạn nên biết

- Câu hỏi "có bao nhiêu phần tử **đã xuất hiện** nhỏ hơn / lớn hơn x" gần như luôn là **Fenwick trên giá trị** (nén tọa độ nếu giá trị lớn).
- Đếm "lớn hơn" bằng phần bù: tổng số trừ đi số `≤ x`.
- Phân biệt "nhỏ hơn hẳn" và "nhỏ hơn hoặc bằng" khi có phần tử trùng.
- Các lời giải thay thế: merge sort đếm nghịch thế, hoặc cấu trúc tập có thứ tự.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](#p0315): cùng câu hỏi đếm, duyệt từ phải sang trái và cần nén tọa độ.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp với điều kiện `a > 2b`, luyện Fenwick hoặc merge sort.
- [327. Count of Range Sum](#p0327): đếm trên tổng tiền tố, khó hơn một bậc.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2179. Count Good Triplets in an Array](#p2179) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2426. Number of Pairs Satisfying Inequality](#p2426) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)

---

## <a id="p1664"></a>1664. Ways to Make a Fair Array

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/ways-to-make-a-fair-array/) · [Lời giải 4 ngôn ngữ](../../medium/1664-ways-to-make-a-fair-array/) · **[▶ Xem hoạt hình](../../medium/1664-ways-to-make-a-fair-array/animation.html)**

### Bài toán hỏi gì

Đếm xem có bao nhiêu chỉ số mà khi xóa phần tử tại đó, mảng còn lại (đánh số lại từ 0) có tổng các phần tử ở vị trí chẵn bằng tổng các phần tử ở vị trí lẻ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `waysToMakeFair(nums: int[]) → int`

```text
nums = [2, 1, 6, 4]
→ 1

nums = [1, 1, 1]
→ 3

nums = [1, 2, 3]
→ 0
```

### Giải thích ví dụ

Xóa phần tử ở chỉ số 1 thì còn `[2, 6, 4]`: vị trí chẵn có `2 + 4 = 6`, vị trí lẻ có 6, bằng nhau. Xóa ở các chỉ số 0, 2, 3 lần lượt cho hai tổng `5` và `6`, `6` và `1`, `8` và `1`, đều lệch. Vậy chỉ có 1 chỉ số.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi chỉ số, xóa thử rồi tính lại hai tổng: O(n) mỗi lần, tổng O(n²). Với n tới 10^5 là quá chậm.
- **Câu hỏi then chốt: xóa phần tử i ảnh hưởng tới ai?**
  - Các phần tử **trước i** giữ nguyên vị trí, nên giữ nguyên tính chẵn lẻ.
  - Các phần tử **sau i** lùi một bước, nên **đổi tính chẵn lẻ**: phần tử từng ở vị trí chẵn giờ ở vị trí lẻ và ngược lại.
- Vậy tổng chẵn mới = (tổng chẵn bên trái i) + (tổng **lẻ** bên phải i), và tổng lẻ mới = (tổng lẻ bên trái i) + (tổng **chẵn** bên phải i).
- Bốn đại lượng này đều lấy được trong O(1) nếu biết **tổng chẵn, tổng lẻ của cả mảng** và **tổng tiền tố theo tính chẵn lẻ**. Đây là tổng tiền tố "tách hai luồng".

### Kiến thức cần có trước

- Tổng tiền tố và ý tưởng "trái + phải = toàn bộ" (xem [724. Find Pivot Index](#p0724)).
- Chỉ số chẵn/lẻ và phép `i % 2`.

### Ý tưởng và sơ đồ

Công thức tại chỉ số `i`:

```mermaid
flowchart LR
    LE["chẵn bên trái"] --> NE["tổng chẵn mới"]
    RO["lẻ bên phải"] --> NE
    LO["lẻ bên trái"] --> NO["tổng lẻ mới"]
    RE["chẵn bên phải"] --> NO
    NE --> Q{"bằng nhau?"}
    NO --> Q
    Q -- "Có" --> C(["đếm i"])
```

Ví dụ `nums = [2, 1, 6, 4]`: tổng chẵn = 2 + 6 = 8, tổng lẻ = 1 + 4 = 5.

```mermaid
flowchart TD
    I0["i = 0: trái (0,0), phải chẵn 6, lẻ 5<br/>mới: 0+5 vs 0+6 → không"] --> I1["i = 1: trái chẵn 2, lẻ 0; phải chẵn 6, lẻ 4<br/>mới: 2+4 vs 0+6 → bằng nhau"]
    I1 --> I2["i = 2: trái chẵn 2, lẻ 1; phải chẵn 0, lẻ 4<br/>mới: 2+4 vs 1+0 → không"]
    I2 --> I3["i = 3: trái chẵn 8, lẻ 1; phải 0, 0<br/>mới: 8 vs 1 → không"]
    I3 --> R(["đáp án 1"])
```

Phần "bên phải" tính bằng: tổng toàn bộ cùng tính chẵn lẻ, trừ phần bên trái, trừ chính `nums[i]` nếu nó thuộc tính chẵn lẻ đó.

### Các bước giải

1. Tính `evenTotal` và `oddTotal` trên toàn mảng.
2. Duyệt `i`, giữ `leftEven`, `leftOdd` là tổng chẵn/lẻ **trước** i.
3. `rightEven = evenTotal - leftEven - (i chẵn ? nums[i] : 0)`; `rightOdd` tương tự.
4. Nếu `leftEven + rightOdd == leftOdd + rightEven` thì tăng đếm.
5. Cộng `nums[i]` vào `leftEven` hoặc `leftOdd` rồi sang chỉ số tiếp theo.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1), chỉ vài biến tổng.

### Sau bài này bạn nên biết

- Khi xóa hoặc chèn một phần tử làm **dịch chỉ số**, hãy hỏi tính chất nào của phần bị dịch thay đổi (ở đây là tính chẵn lẻ).
- Tổng tiền tố có thể tách theo **nhóm** (chẵn/lẻ, theo màu, theo lớp đồng dư) chứ không chỉ một luồng.
- Không cần mảng tiền tố đầy đủ: một biến chạy cho phần trái cộng tổng toàn bộ là đủ suy ra phần phải.
- Cẩn thận tràn số ở ngôn ngữ dùng số nguyên 32 bit khi tổng lớn; trong bài này tối đa khoảng 10^9 vẫn vừa, nhưng dùng 64 bit cho an toàn.

### Bài nâng cao gợi ý

- [724. Find Pivot Index](#p0724): cùng mẫu "tổng trái so với tổng phải" ở dạng đơn giản nhất.
- [1991. Find the Middle Index in Array](#p1991): biến thể gần như giống hệt 724, luyện lại công thức trái/phải.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): tiền tố và hậu tố kết hợp, nhưng với phép nhân.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p1685"></a>1685. Sum of Absolute Differences in a Sorted Array

**Độ khó:** Trung bình · **Tag:** Array, Math, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/) · [Lời giải 4 ngôn ngữ](../../medium/1685-sum-of-absolute-differences-in-a-sorted-array/) · **[▶ Xem hoạt hình](../../medium/1685-sum-of-absolute-differences-in-a-sorted-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng đã sắp xếp không giảm. Với mỗi vị trí, tính tổng khoảng cách tuyệt đối từ phần tử đó tới tất cả các phần tử còn lại, và trả về mảng kết quả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getSumAbsoluteDifferences(nums: int[]) → int[]`

```text
nums = [2, 3, 5]
→ [4, 3, 5]

nums = [1, 4, 6, 8, 10]
→ [24, 15, 13, 15, 21]

nums = [3, 3, 3]
→ [0, 0, 0]
```

### Giải thích ví dụ

Số 2 cách 3 và 5 lần lượt 1 và 3, tổng 4. Số 3 cách 2 và 5 lần lượt 1 và 2, tổng 3. Số 5 cách 2 và 3 lần lượt 3 và 2, tổng 5. Vậy kết quả là `[4, 3, 5]`.

### Giới hạn

- `2 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ nums[i + 1] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, cộng `|nums[i] - nums[j]|` cho mọi `j`: O(n²), quá chậm với n = 10⁵.
- **Câu hỏi then chốt:** dấu giá trị tuyệt đối gây khó, nhưng mảng **đã sắp xếp** nói cho ta biết dấu của từng hiệu. Mọi phần tử bên trái `i` đều `≤ nums[i]`, mọi phần tử bên phải đều `≥ nums[i]`. Vậy:
  - phần bên trái đóng góp `nums[i]·i - (tổng bên trái)`,
  - phần bên phải đóng góp `(tổng bên phải) - nums[i]·(n - 1 - i)`.
- Bài toán thu về việc biết **tổng một đoạn** thật nhanh, và đó chính là việc của **tổng tiền tố**. Chỉ cần một biến `left` cộng dồn và tổng toàn mảng `total`, vì tổng bên phải = `total - left - nums[i]`.
- Hình dung hình học: các điểm trên trục số; khoảng cách tới các điểm bên trái là "diện tích" giữa cột cao `nums[i]` và các cột thấp hơn.

### Kiến thức cần có trước

- Tổng tiền tố (xem [303. Range Sum Query - Immutable](#p0303)).
- Bỏ dấu giá trị tuyệt đối khi biết thứ tự hai số.
- Đại số đơn giản: tách tổng theo hai phía.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 4, 6, 8, 10]`, `total = 29`. Xét `i = 2` (giá trị 6):

```mermaid
flowchart LR
    L["Bên trái: 1, 4<br/>tổng = 5, có 2 số"] --> CL["6·2 - 5 = 7"]
    R["Bên phải: 8, 10<br/>tổng = 18, có 2 số"] --> CR["18 - 6·2 = 6"]
    CL --> A(["Kết quả tại i = 2: 7 + 6 = 13"])
    CR --> A
```

Toàn bộ lượt duyệt, `left` cộng dồn:

```mermaid
flowchart TD
    S["left = 0, total = 29"] --> I0["i = 0, x = 1: right = 28<br/>0 - 0 + 28 - 1·4 = 24"]
    I0 --> I1["i = 1, x = 4: left = 1, right = 24<br/>4 - 1 + 24 - 12 = 15"]
    I1 --> I2["i = 2, x = 6: left = 5, right = 18<br/>12 - 5 + 18 - 12 = 13"]
    I2 --> I3["i = 3, x = 8: left = 11, right = 10<br/>24 - 11 + 10 - 8 = 15"]
    I3 --> I4["i = 4, x = 10: left = 19, right = 0<br/>40 - 19 + 0 - 0 = 21"]
    I4 --> R(["[24, 15, 13, 15, 21]"])
```

### Các bước giải

1. Tính `total = sum(nums)`, đặt `left = 0`.
2. Với mỗi `i`, `x = nums[i]`: `right = total - left - x`.
3. Kết quả tại `i` là `x·i - left + right - x·(n - 1 - i)`.
4. Cộng `x` vào `left`, sang phần tử tiếp theo.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- **Sắp xếp xóa được dấu giá trị tuyệt đối**: khi biết thứ tự, `|a - b|` thành `a - b` hoặc `b - a`, và tổng tách thành "số lượng × giá trị" trừ "tổng đoạn".
- Mẫu "đóng góp của trái và phải" kết hợp với tổng tiền tố xuất hiện rất nhiều trong các bài tổng khoảng cách.
- Nếu mảng chưa sắp xếp, cứ sắp xếp trước (O(n log n)) rồi áp dụng cùng công thức, nhớ giữ chỉ số gốc.
- Kiểm tra tràn số: tổng có thể tới 10⁵ · 10⁴ = 10⁹, vẫn vừa `int` 32 bit nhưng sát giới hạn; trong C# lời giải dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [1769. Minimum Number of Operations to Move All Balls to Each Box](#p1769): cùng ý "đóng góp trái + phải", tính bằng hai lượt quét.
- [2615. Sum of Distances](#p2615): áp dụng công thức này cho từng nhóm chỉ số có cùng giá trị.
- [2602. Minimum Operations to Make All Array Elements Equal](08-tim-kiem-nhi-phan.md#p2602): sắp xếp + tìm kiếm nhị phân + tổng tiền tố, trả lời nhiều truy vấn.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): tổng khoảng cách tới một điểm nhỏ nhất khi điểm đó là trung vị.

### Bài liên quan (cùng tag)

- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Math, Prefix Sum)
- [523. Continuous Subarray Sum](#p0523) (Array, Math, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Math, Prefix Sum)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Math, Prefix Sum)
- [1248. Count Number of Nice Subarrays](03-cua-so-truot.md#p1248) (Array, Math, Prefix Sum)
- [1352. Product of the Last K Numbers](15-thiet-ke-cau-truc-du-lieu.md#p1352) (Array, Math, Prefix Sum)

---

## <a id="p1712"></a>1712. Ways to Split Array Into Three Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/1712-ways-to-split-array-into-three-subarrays/) · **[▶ Xem hoạt hình](../../medium/1712-ways-to-split-array-into-three-subarrays/animation.html)**

### Bài toán hỏi gì

Cắt một mảng số nguyên không âm thành ba đoạn liên tiếp, không rỗng, sao cho tổng đoạn trái ≤ tổng đoạn giữa ≤ tổng đoạn phải. Đếm số cách cắt, lấy phần dư khi chia cho `10^9 + 7`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `waysToSplit(nums: int[]) → int`

```text
nums = [1, 1, 1]
→ 1

nums = [1, 2, 2, 2, 5, 0]
→ 3

nums = [3, 2, 1]
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai có ba cách cắt: `[1] | [2] | [2, 2, 5, 0]` với tổng 1, 2, 9; `[1] | [2, 2] | [2, 5, 0]` với tổng 1, 4, 7; và `[1, 2] | [2, 2] | [5, 0]` với tổng 3, 4, 5. Cả ba đều có tổng không giảm từ trái sang phải.

### Giới hạn

- `3 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp vị trí cắt `(i, j)` và tính tổng ba đoạn: O(n²) ngay cả khi dùng tổng tiền tố, quá chậm với `n` tới `10^5`.
- **Biến điều kiện thành bất đẳng thức trên tổng tiền tố:** với `pre[i]` là tổng `i` phần tử đầu, ba đoạn là `pre[i]`, `pre[j] - pre[i]`, `total - pre[j]`. Cố định `i`, hai điều kiện trở thành:
  - giữa ≥ trái: `pre[j] >= 2·pre[i]`;
  - giữa ≤ phải: `2·pre[j] <= total + pre[i]`.
- **Câu hỏi then chốt:** tập các `j` hợp lệ trông như thế nào? Vì các số **không âm**, `pre` không giảm. Vậy mỗi điều kiện cắt ra một khoảng liên tục, và các `j` hợp lệ là **một đoạn liền** `[lo, hi)`. Chỉ cần đếm độ dài đoạn đó, không cần duyệt từng `j`.
- Tìm `lo`, `hi` cho mỗi `i` bằng tìm kiếm nhị phân là được O(n log n). Tốt hơn: khi `i` tăng, cả hai cận đều chỉ **tăng**, nên dùng **hai con trỏ** chỉ tiến về phía trước, tổng cộng O(n).
- Dừng sớm khi `3·pre[i] > total`: đoạn trái đã lớn hơn một phần ba tổng, không thể có đoạn giữa và phải lớn hơn nó.

### Kiến thức cần có trước

- Tổng tiền tố: [303. Range Sum Query - Immutable](#p0303).
- Tìm kiếm nhị phân trên mảng không giảm: [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034).
- Hai con trỏ đơn điệu (chỉ di chuyển một chiều).

### Ý tưởng và sơ đồ

Với mỗi vị trí cắt thứ nhất `i`, hai con trỏ đánh dấu đoạn các vị trí cắt thứ hai hợp lệ:

```mermaid
flowchart TD
    I["Cắt thứ nhất tại i"] --> S{"3·pre[i] > total?"}
    S -- "Có" --> STOP(["Dừng"])
    S -- "Không" --> L["lo = max(lo, i+1)<br/>tiến lo khi pre[lo] < 2·pre[i]"]
    L --> H["hi = max(hi, lo)<br/>tiến hi khi 2·pre[hi] <= total + pre[i]"]
    H --> A["ways += hi - lo"]
    A --> N["i + 1"] --> I
```

Lần theo `nums = [1, 2, 2, 2, 5, 0]`, `pre = [0, 1, 3, 5, 7, 12, 12]`, `total = 12`:

```mermaid
flowchart LR
    A["i=1, trái=1<br/>cần pre[j] >= 2 và 2·pre[j] <= 13<br/>j thuộc {2, 3}: 2 cách"] --> B["i=2, trái=3<br/>cần pre[j] >= 6 và 2·pre[j] <= 15<br/>j = 4: 1 cách"]
    B --> C["i=3, trái=5<br/>3·5 = 15 > 12: dừng"]
    C --> R(["Tổng 3 cách"])
```

### Các bước giải

1. Dựng tổng tiền tố `pre`, đặt `total = pre[n]`.
2. Với `i` từ 1 tới `n - 2`, dừng khi `3·pre[i] > total`:
   - đưa `lo` lên ít nhất `i + 1`, tiến `lo` khi `pre[lo] < 2·pre[i]`;
   - đưa `hi` lên ít nhất `lo`, tiến `hi` khi `hi < n` và `2·pre[hi] <= total + pre[i]`;
   - cộng `hi - lo` vào kết quả.
3. Trả về kết quả chia lấy dư `10^9 + 7`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ tiến tối đa `n` bước.
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- **Cố định một biến, biến các điều kiện còn lại thành khoảng** cho biến kia, rồi đếm độ dài khoảng.
- Tính **không âm** của dữ liệu là điều kiện để tổng tiền tố đơn điệu; thiếu nó, tìm kiếm nhị phân và hai con trỏ đều sai.
- Khi cả hai cận chỉ tăng theo biến ngoài, thay tìm kiếm nhị phân bằng hai con trỏ để được O(n).
- Số cách có thể vượt 32 bit (mảng toàn số 0 cho khoảng `5·10^9` cách): dùng biến 64 bit rồi lấy phần dư.

### Bài nâng cao gợi ý

- [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013): chia ba phần bằng nhau, bản dễ hơn của bài này.
- [2270. Number of Ways to Split Array](#p2270): đếm cách chia hai phần với tổng tiền tố.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): chia mảng thành nhiều đoạn, tìm kiếm nhị phân trên đáp án.

### Bài liên quan (cùng tag)

- [1508. Range Sum of Sorted Subarray Sums](08-tim-kiem-nhi-phan.md#p1508) (Array, Binary Search, Prefix Sum, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Prefix Sum, Two Pointers)
- [3356. Zero Array Transformation II](08-tim-kiem-nhi-phan.md#p3356) (Array, Binary Search, Prefix Sum, Two Pointers)
- [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167) (Array, Binary Search, Two Pointers)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Binary Search, Two Pointers)

---

## <a id="p1737"></a>1737. Change Minimum Characters to Satisfy One of Three Conditions

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Counting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/change-minimum-characters-to-satisfy-one-of-three-conditions/) · [Lời giải 4 ngôn ngữ](../../medium/1737-change-minimum-characters-to-satisfy-one-of-three-conditions/) · **[▶ Xem hoạt hình](../../medium/1737-change-minimum-characters-to-satisfy-one-of-three-conditions/animation.html)**

### Bài toán hỏi gì

Có hai chuỗi chữ thường; mỗi thao tác đổi một ký tự bất kỳ thành chữ khác. Tìm số thao tác ít nhất để đạt **một trong ba** trạng thái: mọi chữ của chuỗi thứ nhất nhỏ hơn mọi chữ của chuỗi thứ hai, hoặc ngược lại, hoặc cả hai chuỗi chỉ gồm đúng một chữ cái chung.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCharacters(a: string, b: string) → int`

```text
a = "aba", b = "caa"
→ 2

a = "dabadd", b = "cda"
→ 3

a = "a", b = "a"
→ 0
```

### Giải thích ví dụ

Đổi chữ `b` của `a` thành `a` và chữ `c` của `b` thành `a`, cả hai chuỗi đều thành `"aaa"`, tốn 2 thao tác. Cũng có thể đổi `"caa"` thành `"ccc"` để mọi chữ của `"aba"` nhỏ hơn `c`, cũng tốn 2 thao tác.

### Giới hạn

- `1 ≤ a.length, b.length ≤ 10⁵`
- `a` và `b` chỉ gồm chữ cái viết thường

### Cách nghĩ

- **Ngây thơ:** thử đổi từng ký tự sang từng chữ cái rồi kiểm tra điều kiện: bùng nổ tổ hợp, không khả thi.
- **Quan sát 1: vị trí không quan trọng.** Điều kiện nào cũng chỉ nói về *tập chữ cái* xuất hiện, nên chỉ cần **đếm tần suất** 26 chữ của mỗi chuỗi.
- **Quan sát 2: "mọi chữ của a nhỏ hơn mọi chữ của b"** tương đương với: tồn tại một **chữ ranh giới** `i` sao cho `a` chỉ dùng chữ `<= i` và `b` chỉ dùng chữ `> i`. Có 25 ranh giới (từ `a` đến `y`; không thể có chữ lớn hơn `z`).
- Với một ranh giới cố định, chi phí rất rõ: phải đổi mọi chữ của `a` nằm **trên** ranh giới, và mọi chữ của `b` nằm **ở hoặc dưới** ranh giới. Hai đại lượng này là **tổng tiền tố** trên mảng đếm, cập nhật O(1) khi dời ranh giới.
- **Điều kiện 3** là bài "giữ lại nhiều nhất": chọn chữ `c` xuất hiện nhiều nhất trong cả hai chuỗi, phần còn lại phải đổi.

Vậy bài toán biến thành: duyệt 25 ranh giới × 2 chiều + 26 lựa chọn cho điều kiện 3, lấy nhỏ nhất.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử (như [242. Valid Anagram](01-mang-va-bang-bam.md#p0242)).
- Tổng tiền tố: cộng dồn khi quét để biết "có bao nhiêu phần tử nhỏ hơn hoặc bằng `i`".
- Tư duy "chi phí = tổng − phần được giữ lại".

### Ý tưởng và sơ đồ

Ba điều kiện là ba nhánh độc lập; đáp án là nhánh rẻ nhất:

```mermaid
flowchart TD
    C["Đếm ca[26], cb[26]"] --> K1["Điều kiện 1: a nhỏ hơn b<br/>ranh giới i: (m - pa) + pb"]
    C --> K2["Điều kiện 2: b nhỏ hơn a<br/>ranh giới i: (n - pb) + pa"]
    C --> K3["Điều kiện 3: một chữ chung<br/>m + n - max(ca[c] + cb[c])"]
    K1 --> MIN(["Lấy giá trị nhỏ nhất"])
    K2 --> MIN
    K3 --> MIN
```

Ở đây `pa`, `pb` là số chữ của `a`, `b` có giá trị `<= i`. Lấy ví dụ `a = "aba"`, `b = "caa"` (m = n = 3):

```mermaid
flowchart LR
    I0["i = 'a'<br/>pa = 2, pb = 2<br/>đk1: 1 + 2 = 3<br/>đk2: 1 + 2 = 3"] --> I1["i = 'b'<br/>pa = 3, pb = 2<br/>đk1: 0 + 2 = 2<br/>đk2: 1 + 3 = 4"]
    I1 --> I2["i = 'c'<br/>pa = 3, pb = 3<br/>đk1: 0 + 3 = 3<br/>đk2: 0 + 3 = 3"]
    I2 --> R(["Tốt nhất: 2<br/>đk3 cho 6 - 4 = 2, cũng bằng 2"])
```

Tại ranh giới `'b'`, `a` đã thỏa sẵn (toàn chữ `<= b`), chỉ cần đổi hai chữ `'a'` của `b` thành chữ lớn hơn `'b'`.

### Các bước giải

1. Đếm `ca`, `cb` cho 26 chữ cái.
2. `best = m + n - max_c(ca[c] + cb[c])` (điều kiện 3).
3. Với `i` từ 0 đến 24: cộng `pa += ca[i]`, `pb += cb[i]`.
4. Cập nhật `best` với `(m - pa) + pb` và `(n - pb) + pa`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(m + n + 26): đếm một lượt, quét 25 ranh giới.
- **Bộ nhớ:** O(26) cho hai mảng đếm.

### Sau bài này bạn nên biết

- Khi điều kiện chỉ phụ thuộc **tập giá trị**, hãy bỏ thứ tự và làm việc trên **mảng đếm**.
- "Mọi phần tử của A nhỏ hơn mọi phần tử của B" = "có một ngưỡng tách đôi". Liệt kê ngưỡng thay vì liệt kê cách đổi.
- Bẫy biên: ranh giới chỉ chạy đến `'y'`; cho phép `'z'` sẽ đếm một trường hợp không thể (`b` phải lớn hơn `'z'`).
- Đừng quên điều kiện "dễ" (cả hai thành một chữ); có lúc nó là đáp án tốt nhất.

### Bài nâng cao gợi ý

- [1347. Minimum Number of Steps to Make Two Strings Anagram](01-mang-va-bang-bam.md#p1347): cũng đếm tần suất để biết phải đổi bao nhiêu ký tự.
- [1657. Determine if Two Strings Are Close](01-mang-va-bang-bam.md#p1657): so sánh hai chuỗi chỉ qua tập chữ cái và tập tần suất.
- [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758): liệt kê vài "dạng đích" khả dĩ và tính chi phí từng dạng.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p1744"></a>1744. Can You Eat Your Favorite Candy on Your Favorite Day?

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/) · [Lời giải 4 ngôn ngữ](../../medium/1744-can-you-eat-your-favorite-candy-on-your-favorite-day/) · **[▶ Xem hoạt hình](../../medium/1744-can-you-eat-your-favorite-candy-on-your-favorite-day/animation.html)**

### Bài toán hỏi gì

Kẹo được ăn lần lượt theo loại: phải hết loại 0 mới được sang loại 1, v.v. Mỗi ngày (bắt đầu từ ngày 0) ăn ít nhất 1 và nhiều nhất `cap` viên. Với mỗi truy vấn (loại, ngày, cap), hỏi có cách ăn nào để vào đúng ngày đó ăn được một viên thuộc loại đó không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canEat(candiesCount: int[], queries: int[][]) → bool[]`

```text
candiesCount = [7, 4, 5, 3, 8]
queries = [[0, 2, 2], [4, 2, 4], [2, 13, 1000000000]]
→ [true, false, true]

candiesCount = [5, 2, 6, 4, 1]
queries = [[3, 1, 2], [4, 10, 3], [3, 10, 100], [4, 100, 30], [1, 3, 1]]
→ [false, true, true, false, false]

candiesCount = [1], queries = [[0, 0, 1], [0, 1, 1]]
→ [true, false]
```

### Giải thích ví dụ

Truy vấn đầu: ăn mỗi ngày 1 viên thì ngày 2 vẫn đang ăn kẹo loại 0. Truy vấn hai: trước loại 4 có `7 + 4 + 5 + 3 = 19` viên, mà đến hết ngày 2 ăn nhiều nhất `3 * 4 = 12` viên nên không kịp. Truy vấn ba: ăn mỗi ngày 1 viên thì ngày 13 là viên thứ 14, thuộc loại 2 (từ viên 12 tới viên 16).

### Giới hạn

- `1 ≤ candiesCount.length ≤ 10⁵`
- `1 ≤ candiesCount[i] ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i].length = 3`
- `0 ≤ favoriteType_i < candiesCount.length`
- `0 ≤ favoriteDay_i ≤ 10⁹`
- `1 ≤ dailyCap_i ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng ngày với mọi chiến lược ăn: số ngày lên tới 10^9, không thể.
- **Đổi góc nhìn: đếm kẹo thay vì đếm ngày.** Xếp mọi viên kẹo thành một hàng theo thứ tự ăn. Loại `t` chiếm các vị trí từ `pre[t] + 1` đến `pre[t+1]`, với `pre` là tổng tiền tố số kẹo.
- Đến hết ngày `d`, số viên đã ăn có thể là **bất kỳ** số nào trong đoạn `[d + 1, (d + 1)·cap]`: chậm nhất mỗi ngày 1 viên, nhanh nhất mỗi ngày `cap` viên, và mọi giá trị ở giữa đều đạt được.
- Ngày `d` ăn được kẹo loại `t` khi và chỉ khi **hai đoạn giao nhau**: đoạn vị trí của loại `t` và đoạn số viên có thể đã ăn.
- Hai đoạn `[a1, b1]` và `[a2, b2]` giao nhau khi `a1 <= b2` và `a2 <= b1`. Ở đây đó là: `d + 1 <= pre[t+1]` (đi chậm nhất vẫn chưa ăn hết loại `t`) và `(d + 1)·cap > pre[t]` (đi nhanh nhất đã chạm tới loại `t`).

### Kiến thức cần có trước

- Tổng tiền tố, như [303. Range Sum Query - Immutable](#p0303).
- Điều kiện giao nhau của hai đoạn số.
- Kiểu số 64 bit: `pre` lên tới khoảng 10^10, `(d + 1)·cap` lên tới khoảng 10^18.

### Ý tưởng và sơ đồ

Hai đoạn trên cùng một trục "số thứ tự viên kẹo":

```mermaid
flowchart LR
    P["Loại t chiếm<br/>vị trí pre[t]+1 .. pre[t+1]"] --- OV{"Hai đoạn<br/>giao nhau?"}
    E["Đến hết ngày d đã ăn<br/>d+1 .. (d+1)·cap viên"] --- OV
    OV -- "Có" --> T(["true"])
    OV -- "Không" --> F(["false"])
```

Ví dụ `candiesCount = [7, 4, 5, 3, 8]`, `pre = [0, 7, 11, 16, 19, 27]`, truy vấn `(4, 2, 4)`:

```mermaid
flowchart TD
    A["Loại 4: vị trí 20..27"] --> C{"3 <= 27 và 12 > 19?"}
    B["Ngày 2, cap 4: đã ăn 3..12 viên"] --> C
    C -- "12 > 19 sai" --> R(["false: ăn nhanh nhất cũng chưa tới loại 4"])
```

### Các bước giải

1. Dựng `pre` với `pre[0] = 0`, `pre[t+1] = pre[t] + candiesCount[t]` (kiểu 64 bit).
2. Với mỗi truy vấn `(t, d, cap)`: trả lời `d + 1 <= pre[t+1]` và `(d + 1)·cap > pre[t]`.

### Độ phức tạp

- **Thời gian:** O(n + q): dựng tiền tố một lượt, mỗi truy vấn O(1).
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- Khi đề có "thời gian" và "số lượng", hãy thử **quy về cùng một trục** (ở đây là số thứ tự viên kẹo) để thấy cấu trúc đoạn.
- Một tập trạng thái liên tục (mọi số từ min đến max đều đạt được) cho phép thay mô phỏng bằng **so sánh hai đầu mút**.
- Bẫy lệch một: ngày đánh số từ 0 nên đến hết ngày `d` là `d + 1` ngày.
- Bẫy tràn số: `(d + 1)·cap` vượt 32 bit; trong C# dùng `long`. Trong JavaScript, số này vượt 2^53 nhưng chỉ đem so với `pre` cỡ 10^10, nên sai số làm tròn không đổi kết quả so sánh.

### Bài nâng cao gợi ý

- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp các đoạn chồng nhau, luyện điều kiện giao đoạn.
- [986. Interval List Intersections](02-hai-con-tro.md#p0986): tìm phần giao của hai danh sách đoạn.
- [1094. Car Pooling](#p1094): tổng tiền tố trên trục thời gian để kiểm tra sức chứa.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p1749"></a>1749. Maximum Absolute Sum of Any Subarray

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/1749-maximum-absolute-sum-of-any-subarray/) · **[▶ Xem hoạt hình](../../medium/1749-maximum-absolute-sum-of-any-subarray/animation.html)**

### Bài toán hỏi gì

Trong mọi mảng con liên tiếp (kể cả mảng rỗng), tìm giá trị tuyệt đối lớn nhất của tổng các phần tử.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxAbsoluteSum(nums: int[]) → int`

```text
nums = [1, -3, 2, 3, -4]
→ 5

nums = [2, -5, 1, -4, 3, -2]
→ 8

nums = [0]
→ 0
```

### Giải thích ví dụ

Mảng con `[2, 3]` có tổng 5, giá trị tuyệt đối 5. Ở ví dụ thứ hai, mảng con `[-5, 1, -4]` có tổng -8, giá trị tuyệt đối 8, cho thấy tổng âm cũng có thể cho đáp án.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁴ ≤ nums[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu cuối, tính tổng bằng tiền tố: O(n²). Với `n = 10^5` là quá chậm.
- **Hướng 1, Kadane hai lần:** trị tuyệt đối lớn nhất thì hoặc là tổng **lớn nhất**, hoặc là đối của tổng **nhỏ nhất**. Chạy Kadane cho cả hai rồi lấy giá trị tuyệt đối lớn hơn. Đúng và O(n).
- **Hướng 2, gọn hơn với tổng tiền tố:** gọi `pre[k]` là tổng `k` phần tử đầu, `pre[0] = 0`. Mọi tổng mảng con là `pre[j] - pre[i]`, nên trị tuyệt đối của nó là **khoảng cách giữa hai tiền tố**. Khoảng cách lớn nhất giữa hai số trong một tập là `max - min`.
- Điều tuyệt vời: không cần quan tâm `max` đứng trước hay sau `min`. Nếu `max` đứng trước, mảng con giữa chúng có tổng âm, nhưng trị tuyệt đối vẫn là `max - min`. Vậy chỉ cần một lượt theo dõi tiền tố lớn nhất và nhỏ nhất.

### Kiến thức cần có trước

- Tổng tiền tố và quan hệ "tổng đoạn = hiệu hai tiền tố".
- Thuật toán Kadane ở [53. Maximum Subarray](10-quy-hoach-dong.md#p0053).
- Ý tưởng "mua thấp bán cao" của [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): cũng là hiệu giữa hai điểm trên một đường cộng dồn.

### Ý tưởng và sơ đồ

Với `nums = [2, -5, 1, -4, 3, -2]`, các tiền tố là `0, 2, -3, -2, -6, -3, -5`:

```mermaid
flowchart LR
    P0["pre = 0"] --> P1["2<br/>(max)"]
    P1 --> P2["-3"]
    P2 --> P3["-2"]
    P3 --> P4["-6<br/>(min)"]
    P4 --> P5["-3"]
    P5 --> P6["-5"]
    P6 --> R(["max - min = 2 - (-6) = 8<br/>mảng con [-5, 1, -4]"])
```

Mảng con `[-5, 1, -4]` có tổng `-8`, trị tuyệt đối 8, chính là đoạn nằm giữa tiền tố lớn nhất và tiền tố nhỏ nhất.

So sánh hai hướng giải:

```mermaid
flowchart TD
    Q["Trị tuyệt đối lớn nhất của tổng đoạn"] --> K["Kadane hai lần:<br/>max(maxSum, -minSum)"]
    Q --> T["Tổng tiền tố:<br/>max(pre) - min(pre)"]
    K --> O(["Cùng đáp án, O(n), O(1) bộ nhớ"])
    T --> O
```

### Các bước giải

1. Khởi tạo `hi = lo = cur = 0` (tiền tố rỗng).
2. Với mỗi phần tử: `cur += x`, `hi = max(hi, cur)`, `lo = min(lo, cur)`.
3. Trả về `hi - lo`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt duyệt.
- **Bộ nhớ:** O(1): chỉ ba biến.

### Sau bài này bạn nên biết

- "Tổng đoạn" gần như luôn có thể viết thành **hiệu hai tiền tố**; câu hỏi về đoạn trở thành câu hỏi về cặp điểm.
- Bỏ được ràng buộc thứ tự (nhờ trị tuyệt đối) thì bài toán cặp điểm suy biến thành `max - min`.
- Đừng quên tiền tố rỗng `0`: thiếu nó thì mảng toàn dương sẽ bị trả lời sai.
- Kadane và tổng tiền tố là hai góc nhìn của cùng một hiện tượng.

### Bài nâng cao gợi ý

- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tổng đoạn con lớn nhất, nền tảng của Kadane.
- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): tích đoạn con lớn nhất, phải theo dõi đồng thời cực đại và cực tiểu như bài này.
- [918. Maximum Sum Circular Subarray](10-quy-hoach-dong.md#p0918): kết hợp tổng lớn nhất và tổng nhỏ nhất để xử lý mảng vòng.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064) (Array, Dynamic Programming)

---

## <a id="p1769"></a>1769. Minimum Number of Operations to Move All Balls to Each Box

**Độ khó:** Trung bình · **Tag:** Array, String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/) · [Lời giải 4 ngôn ngữ](../../medium/1769-minimum-number-of-operations-to-move-all-balls-to-each-box/) · **[▶ Xem hoạt hình](../../medium/1769-minimum-number-of-operations-to-move-all-balls-to-each-box/animation.html)**

### Bài toán hỏi gì

Một dãy hộp, mỗi hộp chứa 0 hoặc 1 quả bóng; mỗi lần dời một quả bóng sang hộp kề bên tốn một thao tác. Với **mỗi** hộp, tính tổng số thao tác để dồn tất cả bóng về hộp đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(boxes: string) → int[]`

```text
boxes = "110"
→ [1, 1, 3]

boxes = "001011"
→ [11, 8, 5, 4, 3, 4]

boxes = "0"
→ [0]
```

### Giải thích ví dụ

Bóng nằm ở hộp 0 và hộp 1. Dồn về hộp 0 chỉ cần dời quả ở hộp 1 một bước, dồn về hộp 1 cũng tốn 1 bước. Dồn về hộp 2 thì hai quả đi `2 + 1 = 3` bước.

### Giới hạn

- `n = boxes.length`
- `1 ≤ n ≤ 2000`
- `boxes[i]` là `'0'` hoặc `'1'`

### Cách nghĩ

- **Ngây thơ:** với mỗi hộp `i`, cộng `|i - j|` cho mọi hộp `j` có bóng. O(n²): chạy được với n ≤ 2000, nhưng có cách tuyến tính đẹp hơn nhiều.
- **Tách bài toán:** chi phí của hộp `i` = chi phí kéo các bóng **bên trái** về `i` + chi phí kéo các bóng **bên phải** về `i`. Hai phần này tính riêng được.
- **Câu hỏi then chốt:** khi chuyển từ hộp `i` sang hộp `i + 1`, chi phí bên trái thay đổi thế nào? Mọi quả bóng ở vị trí `≤ i` đều xa thêm đúng 1 bước. Vậy chi phí tăng thêm đúng **số bóng đã gặp**.
- Từ đó chỉ cần mang theo hai biến khi quét: `balls` (số bóng đã đi qua) và `cost` (chi phí hiện tại). Quét ngược lại từ phải cho phần bên phải.
- Đây là mẫu **"tổng tiền tố của tổng tiền tố"**: `cost` là tổng dồn của `balls`, mà `balls` lại là tổng dồn của mảng bóng.

### Kiến thức cần có trước

- Tổng tiền tố và cách cập nhật tăng dần khi dịch chuyển một vị trí.
- Mẫu quét hai chiều (trái sang phải rồi phải sang trái) như trong [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).

### Ý tưởng và sơ đồ

Với `boxes = "110"`:

```mermaid
flowchart LR
    subgraph T["Quét trái sang phải"]
        L0["i=0: ghi 0<br/>balls=1, cost=1"] --> L1["i=1: ghi 1<br/>balls=2, cost=3"] --> L2["i=2: ghi 3<br/>balls=2, cost=5"]
    end
    subgraph P["Quét phải sang trái"]
        R2["i=2: cộng 0<br/>balls=0, cost=0"] --> R1["i=1: cộng 0<br/>balls=1, cost=1"] --> R0["i=0: cộng 1<br/>balls=2, cost=3"]
    end
    T --> P --> A(["Kết quả [1, 1, 3]"])
```

Thứ tự trong mỗi bước rất quan trọng: **ghi chi phí trước**, rồi mới tính bóng của hộp hiện tại, vì bóng nằm ngay tại hộp `i` không tốn gì để về `i`.

```mermaid
flowchart TD
    A["Đứng ở hộp i"] --> B["ans[i] += cost"]
    B --> C{"hộp i có bóng?"}
    C -- "Có" --> D["balls += 1"] --> E["cost += balls"]
    C -- "Không" --> E
    E --> F["sang hộp kế tiếp"]
```

### Các bước giải

1. Khởi tạo `ans` toàn 0, `balls = cost = 0`.
2. Duyệt `i` từ trái sang phải: `ans[i] = cost`; nếu hộp `i` có bóng thì `balls += 1`; rồi `cost += balls`.
3. Đặt lại `balls = cost = 0`, duyệt `i` từ phải sang trái với cùng quy tắc nhưng `ans[i] += cost`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Tổng khoảng cách tới một tập điểm có thể cập nhật **tăng dần** khi điểm gốc dịch đi một bước: thay đổi bằng (số điểm bên trái) trừ (số điểm bên phải).
- Mẫu **quét hai chiều**: mỗi vị trí nhận đóng góp từ bên trái và bên phải, tính riêng rồi cộng lại.
- Cẩn thận thứ tự "ghi rồi mới cập nhật" để không tính nhầm phần tử tại chính vị trí đó.

### Bài nâng cao gợi ý

- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): cùng kỹ thuật quét trái và quét phải rồi ghép.
- [1685. Sum of Absolute Differences in a Sorted Array](#p1685): tổng khoảng cách tới mọi phần tử, giải bằng tổng tiền tố.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): chọn điểm gom tốt nhất; trung vị làm tổng khoảng cách nhỏ nhất.

### Bài liên quan (cùng tag)

- [848. Shifting Letters](#p0848) (Array, Prefix Sum, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Prefix Sum, String)
- [2055. Plates Between Candles](#p2055) (Array, Prefix Sum, String)
- [2381. Shifting Letters II](#p2381) (Array, Prefix Sum, String)
- [2391. Minimum Amount of Time to Collect Garbage](#p2391) (Array, Prefix Sum, String)
- [2559. Count Vowel Strings in Ranges](#p2559) (Array, Prefix Sum, String)

---

## <a id="p1854"></a>1854. Maximum Population Year

**Độ khó:** Dễ · **Tag:** Array, Counting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-population-year/) · [Lời giải 4 ngôn ngữ](../../easy/1854-maximum-population-year/) · **[▶ Xem hoạt hình](../../easy/1854-maximum-population-year/animation.html)**

### Bài toán hỏi gì

Mỗi người có một năm sinh và một năm mất; họ được tính là còn sống từ năm sinh đến **trước** năm mất. Hãy tìm năm sớm nhất mà số người đang sống là nhiều nhất. Các năm đều nằm trong khoảng 1950 đến 2050.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumPopulation(logs: int[][]) → int`

```text
logs = [[1993, 1999], [2000, 2010]]
→ 1993

logs = [[1950, 1961], [1960, 1971], [1970, 1981]]
→ 1960

logs = [[1950, 2050]]
→ 1950
```

### Giải thích ví dụ

Người thứ nhất sống trong các năm 1993 đến 1998, người thứ hai từ 2000 đến 2009, hai quãng không giao nhau nên năm đông nhất cũng chỉ có 1 người. Năm sớm nhất đạt con số đó là 1993.

### Giới hạn

- `1 ≤ logs.length ≤ 100`
- `1950 ≤ birth_i < death_i ≤ 2050`

### Cách nghĩ

- **Ngây thơ:** với mỗi người, cộng 1 vào từng năm họ còn sống. Mỗi người tốn tới 100 bước, tổng O(n · 100). Với dữ liệu nhỏ thì vẫn chạy, nhưng đây là thói quen xấu khi khoảng năm lớn lên.
- **Đặt câu hỏi đúng:** dân số chỉ **thay đổi** ở hai thời điểm: năm có người sinh (+1) và năm có người mất (-1). Giữa hai mốc đó, dân số đứng yên.
- Vậy chỉ cần ghi lại các **thay đổi** vào một mảng hiệu (difference array), rồi cộng dồn từ trái sang phải để khôi phục dân số từng năm. Đây chính là kỹ thuật "quét đường thẳng" (sweep line) trên miền rời rạc nhỏ.
- Muốn lấy **năm sớm nhất** khi hòa: chỉ cập nhật khi dân số **lớn hơn hẳn** kỷ lục cũ.
- Chi tiết dễ sai: người mất trong năm `death` **không** được tính ở năm đó, nên -1 đặt đúng tại `death`, không phải `death + 1`.

### Kiến thức cần có trước

- Mảng và chỉ số; dịch chỉ số `year - 1950` để mảng bắt đầu từ 0.
- Tổng tiền tố (prefix sum): mảng hiệu là "đạo hàm", cộng dồn là "tích phân" trở lại.

### Ý tưởng và sơ đồ

Ví dụ ba người `[1950, 1961]`, `[1960, 1971]`, `[1970, 1981]`. Mảng hiệu chỉ có vài ô khác 0; cộng dồn cho ra dân số:

```mermaid
flowchart LR
    A["1950: +1<br/>sống = 1, kỷ lục 1950"] --> B["1960: +1<br/>sống = 2, kỷ lục 1960"]
    B --> C["1961: -1<br/>sống = 1"]
    C --> D["1970: +1 -1<br/>sống = 1"]
    D --> E["1971: -1 ... 1981: -1"]
    E --> R(["Trả về 1960"])
```

Tại 1970 có một người sinh và một người mất cùng năm, hai thay đổi triệt tiêu nhau. Đó là lý do ta gom thay đổi vào cùng một ô rồi mới cộng dồn, thay vì xử lý từng sự kiện riêng lẻ.

```mermaid
flowchart TD
    L["Mỗi log [b, d]"] --> P["delta[b] += 1<br/>delta[d] -= 1"]
    P --> S["Duyệt năm i = 0..100<br/>alive += delta[i]"]
    S --> Q{"alive > best?"}
    Q -- "Có" --> U["best = alive<br/>year = 1950 + i"]
    Q -- "Không (kể cả bằng)" --> S
    U --> S
```

### Các bước giải

1. Tạo mảng `delta` 101 phần tử, chỉ số là `năm - 1950`.
2. Với mỗi `[birth, death]`: `delta[birth] += 1`, `delta[death] -= 1`.
3. Duyệt các năm theo thứ tự, cộng dồn vào `alive`.
4. Nếu `alive` lớn hơn hẳn kỷ lục, ghi nhận năm hiện tại.
5. Trả về năm đã ghi nhận.

### Độ phức tạp

- **Thời gian:** O(n + R) với R = 101 năm: mỗi log hai thao tác, rồi một lượt cộng dồn.
- **Bộ nhớ:** O(R) cho mảng hiệu.

### Sau bài này bạn nên biết

- **Mảng hiệu:** khi nhiều đoạn cùng "cộng 1 trên khoảng", chỉ đánh dấu hai đầu rồi cộng dồn một lần.
- Cẩn thận với **đầu mút mở/đóng**: ở đây năm mất không tính, nên -1 đặt tại `death`. Nếu đầu mút phải là đóng thì -1 phải đặt tại `death + 1`.
- Muốn lấy kết quả **sớm nhất** khi hòa thì so sánh `>`; muốn lấy **muộn nhất** thì `>=`.
- Khi miền giá trị lớn (ví dụ 10^9), thay mảng bằng danh sách sự kiện đã sắp xếp hoặc bảng băm có thứ tự.

### Bài nâng cao gợi ý

- [1094. Car Pooling](#p1094): cùng mảng hiệu, nhưng kiểm tra sức chứa thay vì tìm cực đại.
- [1109. Corporate Flight Bookings](#p1109): cộng một lượng tùy ý trên nhiều đoạn, trả về cả mảng kết quả.
- [732. My Calendar III](#p0732): đếm độ chồng lấp lớn nhất khi các đoạn đến dần, cần cấu trúc động.

### Bài liên quan (cùng tag)

- [1862. Sum of Floored Pairs](#p1862) (Array, Counting, Prefix Sum)
- [2025. Maximum Number of Ways to Partition an Array](#p2025) (Array, Counting, Prefix Sum)
- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Array, Counting, Prefix Sum)
- [3636. Threshold Majority Queries](15-thiet-ke-cau-truc-du-lieu.md#p3636) (Array, Counting, Prefix Sum)
- [3737. Count Subarrays With Majority Element I](#p3737) (Array, Counting, Prefix Sum)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting)

---

## <a id="p1862"></a>1862. Sum of Floored Pairs

**Độ khó:** Khó · **Tag:** Array, Math, Binary Search, Counting, Enumeration, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-floored-pairs/) · [Lời giải 4 ngôn ngữ](../../hard/1862-sum-of-floored-pairs/) · **[▶ Xem hoạt hình](../../hard/1862-sum-of-floored-pairs/animation.html)**

### Bài toán hỏi gì

Với mọi cặp có thứ tự `(i, j)` trong một mảng số nguyên dương (kể cả `i = j`), lấy phần nguyên của phép chia `nums[i] / nums[j]`. Hãy trả về tổng tất cả các giá trị đó theo modulo 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumOfFlooredPairs(nums: int[]) → int`

```text
nums = [2, 5, 9]
→ 10

nums = [7, 7, 7, 7, 7, 7, 7]
→ 49

nums = [1]
→ 1
```

### Giải thích ví dụ

Chia cho 2 được `2/2 = 1`, `5/2 → 2`, `9/2 → 4`; chia cho 5 được 0, 1, 1; chia cho 9 được 0, 0, 1. Cộng cả chín giá trị: `(1 + 2 + 4) + (0 + 1 + 1) + (0 + 0 + 1) = 10`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi cặp, O(n²) = 10^10 phép tính với n = 10^5. Quá chậm.
- **Cải tiến nhỏ:** sắp xếp rồi, với mỗi mẫu số, tìm kiếm nhị phân các khoảng thương. Vẫn cần ý tưởng gom nhóm bên dưới.
- **Đổi vai trò:** thay vì hỏi "tử số `x` chia cho từng mẫu số ra bao nhiêu", hãy **cố định mẫu số `d`** và hỏi "những tử số nào cho cùng một thương `k`?". Câu trả lời: mọi `x` trong khối `[k·d, (k+1)·d - 1]`. Cả khối đóng góp `k × (số phần tử rơi vào khối)`.
- "Bao nhiêu phần tử rơi vào khoảng `[lo, hi]`" được trả lời O(1) bằng **đếm tần suất + tổng tiền tố** trên miền giá trị (tối đa 10^5).
- **Vì sao đủ nhanh?** Với mẫu số `d` có `max / d` khối. Cộng trên mọi `d`: `max · (1 + 1/2 + 1/3 + ...)` ≈ `max · ln(max)`, chuỗi điều hòa. Khoảng 1,2 · 10^6 bước với max = 10^5.
- Các mẫu số trùng nhau xử lý một lần rồi nhân với số lần xuất hiện `count[d]`. Thương bằng 0 (tử nhỏ hơn mẫu) không đóng góp gì nên khối bắt đầu từ `k = 1`.

### Kiến thức cần có trước

- Mảng đếm tần suất và tổng tiền tố trên miền giá trị.
- Chuỗi điều hòa: `n/1 + n/2 + ... + n/n = O(n log n)`, cùng lập luận với sàng Eratosthenes ([204. Count Primes](05-toan-va-bit.md#p0204)).
- Lấy modulo trong quá trình cộng dồn.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 5, 9]`, `top = 9`, tiền tố đếm `prefix[v]` = số phần tử `≤ v`:

```mermaid
flowchart TD
    D2["Mẫu d = 2"] --> K1["k=1: [2,3] có 1 số (2)<br/>+1"]
    D2 --> K2["k=2: [4,5] có 1 số (5)<br/>+2"]
    D2 --> K3["k=3: [6,7] có 0 số"]
    D2 --> K4["k=4: [8,9] có 1 số (9)<br/>+4"]
    D5["Mẫu d = 5"] --> K5["k=1: [5,9] có 2 số (5, 9)<br/>+2"]
    D9["Mẫu d = 9"] --> K9["k=1: [9,9] có 1 số<br/>+1"]
    K1 --> T(["Tổng = 1+2+4+2+1 = 10"])
    K2 --> T
    K4 --> T
    K5 --> T
    K9 --> T
```

Sơ đồ chung cho mỗi mẫu số:

```mermaid
flowchart LR
    S["d có count[d] > 0"] --> K["k = 1"]
    K --> Q{"k·d ≤ top?"}
    Q -- "Có" --> B["lo = k·d<br/>hi = min((k+1)·d - 1, top)"]
    B --> A["total += count[d] · k · (prefix[hi] - prefix[lo-1])"]
    A --> N["k += 1"] --> Q
    Q -- "Không" --> X(["Sang d tiếp theo"])
```

### Các bước giải

1. `top = max(nums)`; đếm `count[v]` và dựng `prefix[v]` = số phần tử `≤ v`.
2. Với mỗi `d` từ 1 đến `top` mà `count[d] > 0`, duyệt `k = 1, 2, ...` khi `k·d ≤ top`.
3. Mỗi khối `[k·d, min((k+1)·d - 1, top)]` cộng `count[d] · k · (số phần tử trong khối)` vào tổng, lấy modulo.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n + M log M), M là giá trị lớn nhất, nhờ chuỗi điều hòa.
- **Bộ nhớ:** O(M) cho mảng đếm và tiền tố.

### Sau bài này bạn nên biết

- Mẫu **"cố định mẫu số, gom tử số theo thương"**: các hàm như `floor(x / d)` là hằng trên từng khối dài `d`.
- Duyệt **bội số** của mọi `d` tốn O(M log M), không phải O(M²): nhận ra chuỗi điều hòa là chìa khóa.
- Khi giá trị bị giới hạn nhỏ (10^5) mà số phần tử lớn, hãy nghĩ đến **làm việc trên miền giá trị** thay vì trên chỉ số.
- Kiểm tra tràn số: `count[d] · k · (số trong khối)` tối đa khoảng 10^10, cần `long` (C#) hoặc vẫn an toàn với số thực 64-bit trong JS.

### Bài nâng cao gợi ý

- [204. Count Primes](05-toan-va-bit.md#p0204): sàng trên bội số, cùng chi phí chuỗi điều hòa.
- [1819. Number of Different Subsequences GCDs](05-toan-va-bit.md#p1819): duyệt mọi `d` và các bội số của nó trên miền giá trị.
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183): đếm cặp dựa trên ước và bội, gom nhóm theo giá trị thay vì theo cặp.

### Bài liên quan (cùng tag)

- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Array, Binary Search, Counting, Math, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Math, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Binary Search, Math, Prefix Sum)
- [2025. Maximum Number of Ways to Partition an Array](#p2025) (Array, Counting, Enumeration, Prefix Sum)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Enumeration, Prefix Sum)
- [3044. Most Frequent Prime](01-mang-va-bang-bam.md#p3044) (Array, Counting, Enumeration, Math)

---

## <a id="p1893"></a>1893. Check if All the Integers in a Range Are Covered

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/) · [Lời giải 4 ngôn ngữ](../../easy/1893-check-if-all-the-integers-in-a-range-are-covered/) · **[▶ Xem hoạt hình](../../easy/1893-check-if-all-the-integers-in-a-range-are-covered/animation.html)**

### Bài toán hỏi gì

Cho một số đoạn số nguyên đóng `[a, b]` và một khoảng `[left, right]`. Hỏi mọi số nguyên trong `[left, right]` có đều nằm trong ít nhất một đoạn hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isCovered(ranges: int[][], left: int, right: int) → bool`

```text
ranges = [[1, 2], [3, 4], [5, 6]], left = 2, right = 5
→ true

ranges = [[1, 10], [10, 20]], left = 21, right = 21
→ false

ranges = [[1, 50]], left = 1, right = 50
→ true
```

### Giải thích ví dụ

Cần phủ các số 2, 3, 4, 5. Số 2 nằm trong `[1, 2]`, số 3 và 4 nằm trong `[3, 4]`, số 5 nằm trong `[5, 6]`, không số nào bị bỏ sót nên trả về `true`.

### Giới hạn

- `1 ≤ ranges.length ≤ 50`
- `1 ≤ start_i ≤ end_i ≤ 50`
- `1 ≤ left ≤ right ≤ 50`

### Cách nghĩ

- **Ngây thơ:** với mỗi số `x` trong `[left, right]`, duyệt mọi đoạn xem có chứa `x` không. Giá trị chỉ tới 50 nên cách này vẫn chạy, nhưng nó không mở rộng được khi miền giá trị lớn.
- **Cách đánh dấu trực tiếp:** với mỗi đoạn, đánh dấu từng số trong nó. Đúng, nhưng mỗi đoạn tốn chi phí bằng độ dài của nó.
- **Câu hỏi mở khóa:** thay vì ghi "số này được phủ", hãy chỉ ghi **nơi độ phủ thay đổi**. Một đoạn `[a, b]` làm độ phủ tăng 1 tại `a` và giảm 1 ngay sau `b`, tức tại `b + 1`.
- Đó là **mảng hiệu (difference array)**: mỗi đoạn chỉ tốn O(1) để ghi. Cộng dồn (tổng tiền tố) mảng hiệu từ trái sang phải sẽ khôi phục số đoạn phủ mỗi vị trí.
- Khi đã có độ phủ tại từng `x`, chỉ cần kiểm tra không có `x` nào trong `[left, right]` có độ phủ bằng 0.

### Kiến thức cần có trước

- Tổng tiền tố: `prefix[x] = prefix[x-1] + a[x]`.
- Mảng hiệu là "phép ngược" của tổng tiền tố: cập nhật cả đoạn bằng hai điểm.
- Bài trộn đoạn [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) để quen tư duy về đoạn số.

### Ý tưởng và sơ đồ

Với các đoạn `[1, 2]`, `[3, 4]`, `[5, 6]` và cần kiểm tra `[2, 5]`:

```mermaid
flowchart LR
    D["Mảng hiệu:<br/>+1 tại 1, −1 tại 3<br/>+1 tại 3, −1 tại 5<br/>+1 tại 5, −1 tại 7"] --> C["Cộng dồn x = 1..6:<br/>1 1 1 1 1 1"]
    C --> K{"Có x trong [2, 5]<br/>với độ phủ 0?"}
    K -- "Không" --> T(["true"])
```

Tại `x = 3`, đoạn đầu kết thúc (−1) và đoạn hai bắt đầu (+1) cùng lúc, nên độ phủ vẫn là 1. Vòng kiểm tra:

```mermaid
flowchart TD
    S["cover = 0, x = 1"] --> A["cover += diff[x]"]
    A --> Q{"x ≥ left và cover = 0?"}
    Q -- "Có" --> F(["false"])
    Q -- "Không" --> N{"x = right?"}
    N -- "Chưa" --> I["x += 1"] --> A
    N -- "Rồi" --> T(["true"])
```

### Các bước giải

1. Tạo mảng hiệu `diff` đủ lớn (tới chỉ số 51).
2. Với mỗi đoạn `[a, b]`: `diff[a] += 1`, `diff[b + 1] -= 1`.
3. Duyệt `x` từ 1 tới `right`, cộng dồn `cover += diff[x]`.
4. Nếu `x ≥ left` mà `cover = 0` thì trả về false.
5. Hết vòng lặp thì trả về true.

### Độ phức tạp

- **Thời gian:** O(n + V) với n là số đoạn và V = 50 là miền giá trị.
- **Bộ nhớ:** O(V) cho mảng hiệu.

### Sau bài này bạn nên biết

- **Mảng hiệu:** cộng một giá trị lên cả đoạn bằng hai thao tác điểm, rồi cộng dồn một lần để đọc kết quả. Rất hợp khi có nhiều cập nhật đoạn và chỉ đọc một lần ở cuối.
- **Lỗi lệch một:** đoạn đóng `[a, b]` thì điểm trừ là `b + 1`, nên mảng cần dư một ô.
- Phải bắt đầu cộng dồn từ đầu miền giá trị (không phải từ `left`), vì các đoạn bắt đầu trước `left` vẫn phủ tới `left`.
- Khi miền giá trị rất lớn, thay mảng bằng cách sắp xếp các mốc (sweep line).

### Bài nâng cao gợi ý

- [1109. Corporate Flight Bookings](#p1109): mảng hiệu ở dạng thuần nhất, cộng số ghế cho cả đoạn chuyến bay.
- [1094. Car Pooling](#p1094): mảng hiệu theo thời gian, kiểm tra sức chứa không bị vượt.
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): trộn các đoạn chồng nhau bằng sắp xếp, một cách khác để trả lời câu hỏi "có bị hở không".
- [2406. Divide Intervals Into Minimum Number of Groups](17-sap-xep-heap-chia-de-tri.md#p2406): độ phủ lớn nhất của các đoạn chính là số nhóm cần, giải bằng quét mốc.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p1906"></a>1906. Minimum Absolute Difference Queries

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-absolute-difference-queries/) · [Lời giải 4 ngôn ngữ](../../medium/1906-minimum-absolute-difference-queries/) · **[▶ Xem hoạt hình](../../medium/1906-minimum-absolute-difference-queries/animation.html)**

### Bài toán hỏi gì

Cho một mảng có giá trị trong khoảng 1 đến 100 và nhiều truy vấn `[l, r]`. Với mỗi truy vấn, tìm hiệu tuyệt đối nhỏ nhất giữa hai giá trị **khác nhau** cùng xuất hiện trong đoạn `nums[l..r]`; nếu đoạn chỉ có một giá trị phân biệt, trả về −1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDifference(nums: int[], queries: int[][]) → int[]`

```text
nums = [1, 3, 4, 8], queries = [[0, 1], [1, 2], [2, 3], [0, 3]]
→ [2, 1, 4, 1]

nums = [4, 5, 2, 2, 7, 10], queries = [[2, 3], [0, 2], [0, 5], [3, 5]]
→ [-1, 1, 1, 3]

nums = [5, 5], queries = [[0, 1], [0, 0], [1, 1]]
→ [-1, -1, -1]
```

### Giải thích ví dụ

Đoạn `[0, 1]` gồm 1 và 3, hiệu 2; đoạn `[1, 2]` gồm 3 và 4, hiệu 1; đoạn `[2, 3]` gồm 4 và 8, hiệu 4. Truy vấn cuối xét cả mảng, cặp gần nhau nhất vẫn là 3 và 4, nên hiệu là 1.

### Giới hạn

- `2 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 100`
- `1 ≤ queries.length ≤ 2·10⁴`
- `0 ≤ l_i < r_i < nums.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, sao chép đoạn, sắp xếp, bỏ trùng rồi lấy hiệu nhỏ nhất giữa hai phần tử kề nhau. Mỗi truy vấn tốn O(k log k); với n và số truy vấn tới 10^5 thì tổng là quá lớn.
- **Câu hỏi mở khóa:** với câu hỏi này, ta thực sự cần biết gì về đoạn `[l, r]`? Không cần thứ tự, không cần số lần lặp, chỉ cần **tập giá trị nào có mặt**. Và giá trị chỉ có **100 khả năng**.
- Với 100 khả năng, có thể trả lời "giá trị `v` có trong đoạn không?" trong O(1) bằng **tổng tiền tố đếm theo giá trị**: `pre[i][v]` = số lần `v` xuất hiện trong `i` phần tử đầu. Giá trị `v` có trong đoạn khi `pre[r + 1][v] − pre[l][v] > 0`.
- Duyệt `v` từ 1 đến 100 chính là duyệt các giá trị có mặt **theo thứ tự tăng dần**, tức là đã "sắp xếp miễn phí". Hiệu nhỏ nhất luôn nằm giữa hai giá trị có mặt liên tiếp.
- Mẫu tư duy: **giá trị nhỏ thì đếm theo giá trị** thay vì sắp xếp.

### Kiến thức cần có trước

- Tổng tiền tố: tổng (hay số lần đếm) của đoạn = hiệu hai tiền tố, như [303. Range Sum Query - Immutable](#p0303).
- Hiệu nhỏ nhất trong một tập số đã sắp xếp nằm giữa hai phần tử kề nhau.
- Đếm theo giá trị (counting sort) khi miền giá trị nhỏ.

### Ý tưởng và sơ đồ

Bảng tiền tố cho `nums = [1, 3, 4, 8]` (chỉ hiện các cột có giá trị):

| i | v = 1 | v = 3 | v = 4 | v = 8 |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 2 | 1 | 1 | 0 | 0 |
| 3 | 1 | 1 | 1 | 0 |
| 4 | 1 | 1 | 1 | 1 |

Truy vấn `[1, 2]` lấy hàng 3 trừ hàng 1: có mặt 3 và 4, hiệu nhỏ nhất là 1.

```mermaid
flowchart LR
    Q["Truy vấn [1, 2]"] --> D["pre[3] − pre[1]<br/>v = 3: 1, v = 4: 1<br/>các v khác: 0"]
    D --> S["Duyệt v = 1..100<br/>gặp 3 rồi 4"]
    S --> R(["best = 4 − 3 = 1"])
```

Xử lý một truy vấn:

```mermaid
flowchart TD
    A["last = −1, best = ∞, v = 1"] --> B{"v ≤ 100?"}
    B -- "Không" --> E(["best nếu đã cập nhật, ngược lại −1"])
    B -- "Có" --> C{"pre[r+1][v] − pre[l][v] > 0?"}
    C -- "Không" --> N["v = v + 1"]
    C -- "Có" --> U["Nếu last ≠ −1:<br/>best = min(best, v − last)<br/>last = v"]
    U --> N
    N --> B
```

### Các bước giải

1. Tạo bảng `pre` kích thước `(n + 1) × 101`; hàng `i + 1` sao chép hàng `i` rồi tăng cột `nums[i]`.
2. Với mỗi truy vấn `[l, r]`: duyệt `v` từ 1 đến 100, giữ `last` là giá trị có mặt gần nhất trước đó, cập nhật `best`.
3. Trả về `best`, hoặc −1 nếu không tìm được cặp nào.

### Độ phức tạp

- **Thời gian:** O((n + q) · 100), với q là số truy vấn.
- **Bộ nhớ:** O(n · 100) cho bảng tiền tố.

### Sau bài này bạn nên biết

- Khi **miền giá trị nhỏ**, đổi góc nhìn: thay vì xử lý phần tử, hãy xử lý **từng giá trị** và đếm.
- Tổng tiền tố không chỉ dùng cho tổng: có thể làm tiền tố cho **số lần xuất hiện** của từng giá trị.
- Lưu ý "hai giá trị **khác nhau**": các bản sao của cùng một giá trị không tạo hiệu 0. Duyệt theo giá trị tự động bỏ trùng.
- Với C# và JS, dùng mảng phẳng `pre[i · 101 + v]` thay vì mảng lồng để tiết kiệm bộ nhớ và nhanh hơn.

### Bài nâng cao gợi ý

- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177): tiền tố đếm theo 26 chữ cái để trả lời truy vấn trên đoạn.
- [1310. XOR Queries of a Subarray](#p1310): tiền tố với phép XOR thay cho phép cộng.
- [1200. Minimum Absolute Difference](17-sap-xep-heap-chia-de-tri.md#p1200): phiên bản không truy vấn, sắp xếp rồi so sánh phần tử kề nhau.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p1943"></a>1943. Describe the Painting

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/describe-the-painting/) · [Lời giải 4 ngôn ngữ](../../medium/1943-describe-the-painting/) · **[▶ Xem hoạt hình](../../medium/1943-describe-the-painting/animation.html)**

### Bài toán hỏi gì

Một trục số được tô bởi nhiều đoạn nửa mở `[đầu, cuối)`, mỗi đoạn một màu mang giá trị riêng biệt. Hãy mô tả bức tranh thành các mảnh không chồng nhau `[trái, phải, tổng]`, mỗi mảnh được phủ bởi đúng một tập màu cố định và `tổng` là tổng giá trị các màu đó. Bỏ qua khoảng không được tô; thứ tự các mảnh tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `splitPainting(segments: int[][]) → int[][]`

```text
segments = [[1, 4, 5], [4, 7, 7], [1, 7, 9]]
→ [[1, 4, 14], [4, 7, 16]]

segments = [[1, 7, 9], [6, 8, 15], [8, 10, 7]]
→ [[1, 6, 9], [6, 7, 24], [7, 8, 15], [8, 10, 7]]

segments = [[1, 4, 5], [1, 4, 7], [4, 7, 1], [4, 7, 11]]
→ [[1, 4, 12], [4, 7, 12]]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Đoạn `[1, 7)` màu 9 phủ toàn bộ, còn màu 5 phủ `[1, 4)` và màu 7 phủ `[4, 7)`. Vì vậy bức tranh gồm hai mảnh: `[1, 4)` có tổng `5 + 9 = 14` và `[4, 7)` có tổng `7 + 9 = 16`.

### Giới hạn

- `1 ≤ segments.length ≤ 2·10⁴`
- `segments[i].length = 3`
- `1 ≤ start_i < end_i ≤ 10⁵`
- `1 ≤ color_i ≤ 10⁹`
- Các giá trị `color_i` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với mỗi khoảng giữa hai điểm mốc liên tiếp, cộng lại mọi đoạn phủ nó: O(n²) với 2·10^4 đoạn, quá chậm.
- **Nhận ra mẫu:** "cộng một giá trị lên cả một đoạn" rồi "đọc giá trị trên từng khúc" chính là **mảng hiệu (difference array)**: cộng `color` tại điểm đầu, trừ `color` tại điểm cuối, rồi lấy tổng dồn.
- **Cái bẫy:** đề yêu cầu tách mảnh theo **tập màu**, không phải theo tổng. Ở một điểm mà một đoạn kết thúc và một đoạn khác bắt đầu với cùng giá trị tổng, hiệu ròng bằng 0, tổng không đổi, nhưng tập màu đã khác nên vẫn phải cắt ở đó.
- Vì vậy **mọi điểm đầu mút đều phải là ranh giới**, kể cả khi hiệu ròng tại đó bằng 0. Dùng bảng băm (hoặc cây có thứ tự) với khóa là điểm: khóa vẫn tồn tại dù giá trị bằng 0. Đây là điểm khác biệt quyết định so với mảng hiệu thông thường.
- Các màu phân biệt nên tập màu chỉ đổi tại đầu mút; giữa hai đầu mút liên tiếp, tập màu không đổi. Đầu mút vì thế là **đúng và đủ** các ranh giới cần thiết.

### Kiến thức cần có trước

- Mảng hiệu và tổng tiền tố trên tọa độ.
- Bảng băm và sắp xếp khóa; hoặc `SortedDictionary` trong C#.
- Kiểu `long` khi tổng có thể vượt 2^31 (tới khoảng 10^14).
- Bài quét đầu mút tương tự: [1094. Car Pooling](#p1094), [1854. Maximum Population Year](#p1854).

### Ý tưởng và sơ đồ

Ví dụ có bẫy: `[[1,4,5],[1,4,7],[4,7,1],[4,7,11]]`. Tại điểm 4, hai màu 5 và 7 kết thúc, hai màu 1 và 11 bắt đầu, hiệu ròng `-12 + 12 = 0`.

```mermaid
flowchart LR
    P1["Điểm 1<br/>delta +12<br/>tổng: 0 → 12"] --> P4["Điểm 4<br/>delta 0 (vẫn là ranh giới)<br/>xuất [1, 4, 12]"]
    P4 --> P7["Điểm 7<br/>delta -12<br/>xuất [4, 7, 12]"]
```

Nếu bỏ qua điểm 4 vì delta bằng 0, ta sẽ trả về sai `[1, 7, 12]`.

Quy trình quét chung:

```mermaid
flowchart TD
    A["Với mỗi đoạn: delta[đầu] += màu<br/>delta[cuối] -= màu"] --> B["Sắp xếp các điểm"]
    B --> C["Duyệt điểm p theo thứ tự"]
    C --> D{"tổng hiện tại > 0?"}
    D -- "Có" --> E["Xuất [prev, p, tổng]"]
    D -- "Không" --> F["Bỏ qua (khoảng trống)"]
    E --> G["tổng += delta[p]; prev = p"]
    F --> G
    G --> C
```

### Các bước giải

1. Với mỗi đoạn `[a, b, c]`: `delta[a] += c`, `delta[b] -= c` (tạo khóa nếu chưa có).
2. Sắp xếp các khóa tăng dần, khởi tạo `total = 0`, `prev = 0`.
3. Tại mỗi điểm `p`: nếu `total > 0` thì thêm `[prev, p, total]`; sau đó `total += delta[p]` và `prev = p`.
4. Trả về danh sách mảnh.

### Độ phức tạp

- **Thời gian:** O(n log n) để sắp xếp tối đa `2n` điểm mốc.
- **Bộ nhớ:** O(n) cho bảng hiệu và kết quả.

### Sau bài này bạn nên biết

- Mảng hiệu cho biết **tổng**, nhưng ranh giới phải lấy từ **sự kiện**; đừng gộp hai khúc chỉ vì tổng bằng nhau.
- Khi tọa độ thưa hoặc lớn, dùng bảng băm + sắp xếp thay cho mảng dài.
- Giá trị màu tới 10^9 cộng dồn trên 2·10^4 đoạn có thể tới khoảng 10^14: cần `long` (JS vẫn chính xác vì nhỏ hơn 2^53).
- Khoảng có tổng 0 là khoảng không được tô và không xuất ra.

### Bài nâng cao gợi ý

- [1094. Car Pooling](#p1094): mảng hiệu trên thời gian để kiểm tra sức chứa.
- [1854. Maximum Population Year](#p1854): quét đầu mút để tìm thời điểm đông nhất.
- [732. My Calendar III](#p0732): quét đầu mút động, mỗi lần thêm một đoạn lại hỏi độ chồng lớn nhất.
- [2381. Shifting Letters II](#p2381): mảng hiệu áp lên chuỗi ký tự.

### Bài liên quan (cùng tag)

- [2251. Number of Flowers in Full Bloom](#p2251) (Array, Hash Table, Prefix Sum, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](01-mang-va-bang-bam.md#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Sorting)

---

## <a id="p1991"></a>1991. Find the Middle Index in Array

**Độ khó:** Dễ · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-middle-index-in-array/) · [Lời giải 4 ngôn ngữ](../../easy/1991-find-the-middle-index-in-array/) · **[▶ Xem hoạt hình](../../easy/1991-find-the-middle-index-in-array/animation.html)**

### Bài toán hỏi gì

Tìm chỉ số **nhỏ nhất** sao cho tổng các phần tử bên trái nó bằng tổng các phần tử bên phải nó (bản thân phần tử đó không thuộc bên nào; một bên rỗng có tổng 0). Không có thì trả về `−1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMiddleIndex(nums: int[]) → int`

```text
nums = [2, 3, -1, 8, 4]
→ 3

nums = [1, -1, 4]
→ 2

nums = [2, 5]
→ -1
```

### Giải thích ví dụ

Tại chỉ số 3 (giá trị 8), bên trái có tổng `2 + 3 - 1 = 4`, bên phải chỉ có số 4, hai bên bằng nhau. Các chỉ số 0, 1, 2 cho tổng trái và phải lần lượt là 0 và 14, 2 và 11, 5 và 12, đều lệch.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `-1000 ≤ nums[i] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** với mỗi chỉ số, cộng lại hai bên: O(n) mỗi chỉ số, tổng O(n²).
- **Câu hỏi mở khóa:** khi đi từ trái sang phải, tổng bên trái chỉ cần **cộng dồn**. Còn tổng bên phải? Nếu biết **tổng toàn mảng**, thì bên phải = tổng − bên trái − phần tử hiện tại. Không cần cộng lại gì cả.
- Duyệt từ trái sang phải nên chỉ số đầu tiên thỏa mãn chính là chỉ số nhỏ nhất, dừng ngay.

### Kiến thức cần có trước

- Tổng tiền tố (prefix sum) và cách suy ra tổng một đoạn từ tổng toàn bộ.
- Bài giống hệt: [724. Find Pivot Index](#p0724).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, −1, 8, 4]`, tổng = 16:

```mermaid
flowchart LR
    I0["i = 0, trái = 0<br/>phải = 16 − 0 − 2 = 14"] --> I1["i = 1, trái = 2<br/>phải = 16 − 2 − 3 = 11"]
    I1 --> I2["i = 2, trái = 5<br/>phải = 16 − 5 + 1 = 12"]
    I2 --> I3["i = 3, trái = 4<br/>phải = 16 − 4 − 8 = 4"]
    I3 --> R(["Bằng nhau: trả về 3"])
```

Vòng lặp tổng quát:

```mermaid
flowchart TD
    S["total = tổng mảng, left = 0, i = 0"] --> Q{"left = total − left − nums[i]?"}
    Q -- "Có" --> R(["Trả về i"])
    Q -- "Không" --> U["left += nums[i], i += 1"]
    U --> C{"i < n?"}
    C -- "Có" --> Q
    C -- "Không" --> F(["Trả về −1"])
```

### Các bước giải

1. Tính `total` = tổng mảng, đặt `left = 0`.
2. Với mỗi chỉ số `i`: nếu `left == total − left − nums[i]` thì trả về `i`.
3. Ngược lại cộng `nums[i]` vào `left` và đi tiếp.
4. Hết mảng mà không tìm thấy thì trả về `−1`.

### Độ phức tạp

- **Thời gian:** O(n), một lần tính tổng và một lần duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"tổng toàn bộ trừ tổng tiền tố"** cho tổng bên phải mà không cần mảng tổng hậu tố.
- Cập nhật `left` **sau** khi kiểm tra, vì phần tử hiện tại không thuộc bên trái của chính nó.
- Số âm không phá vỡ cách làm này (khác với cửa sổ trượt, vốn cần số không âm).

### Bài nâng cao gợi ý

- [724. Find Pivot Index](#p0724): bài giống hệt, nên làm cùng để củng cố.
- [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013): chia mảng thành ba phần có tổng bằng nhau, cùng ý tưởng tổng tiền tố so với tổng toàn bộ.
- [303. Range Sum Query - Immutable](#p0303): dùng mảng tổng tiền tố để trả lời tổng đoạn bất kỳ trong O(1).
- [560. Subarray Sum Equals K](#p0560): tổng tiền tố kết hợp bảng băm để đếm mảng con.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2012"></a>2012. Sum of Beauty in the Array

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-beauty-in-the-array/) · [Lời giải 4 ngôn ngữ](../../medium/2012-sum-of-beauty-in-the-array/) · **[▶ Xem hoạt hình](../../medium/2012-sum-of-beauty-in-the-array/animation.html)**

### Bài toán hỏi gì

Mỗi phần tử bên trong mảng (trừ hai đầu) được chấm điểm: 2 nếu nó lớn hơn hẳn **mọi** phần tử bên trái và nhỏ hơn hẳn **mọi** phần tử bên phải; nếu không thì 1 nếu nó nằm hẳn giữa hai hàng xóm; còn lại 0. Tính tổng điểm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumOfBeauties(nums: int[]) → int`

```text
nums = [1, 2, 3]
→ 2

nums = [2, 4, 6, 4]
→ 1

nums = [3, 2, 1]
→ 0
```

### Giải thích ví dụ

Chỉ có phần tử 2 ở giữa được chấm. Nó lớn hơn mọi phần tử bên trái (là 1) và nhỏ hơn mọi phần tử bên phải (là 3), nên được 2 điểm.

### Giới hạn

- `3 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, quét toàn bộ bên trái và bên phải, O(n²).
- **Quan sát then chốt:** "lớn hơn mọi phần tử bên trái" tương đương "lớn hơn **phần tử lớn nhất** bên trái". Tương tự, "nhỏ hơn mọi phần tử bên phải" là "nhỏ hơn **phần tử nhỏ nhất** bên phải". Một điều kiện "với mọi" biến thành một phép so sánh với một con số tổng hợp.
- Các con số tổng hợp đó là **max tiền tố** và **min hậu tố**, tính trước được trong O(n). Max tiền tố còn có thể mang theo khi duyệt từ trái sang, chỉ min hậu tố cần một mảng.
- Điều kiện 1 điểm chỉ nhìn hai hàng xóm, đã là O(1).
- Chú ý thứ tự: kiểm tra điều kiện 2 điểm **trước**, vì mọi phần tử đạt 2 điểm cũng thỏa điều kiện 1 điểm.

### Kiến thức cần có trước

- Mảng tiền tố/hậu tố (prefix/suffix), như [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).
- Ý tưởng max trái/max phải trong [42. Trapping Rain Water](02-hai-con-tro.md#p0042).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 4]`:

```mermaid
flowchart LR
    subgraph T["Bảng phụ"]
        P["maxTrái: -, 1, 2, -"]
        S["minPhải: -, 3, 4, -"]
    end
    A["i = 1, giá trị 2<br/>1 < 2 < 3 → +2"] --> B["i = 2, giá trị 3<br/>2 < 3 < 4 → +2"]
    B --> R(["Tổng 4"])
```

Cây quyết định cho từng `i`:

```mermaid
flowchart TD
    I["Phần tử nums[i]"] --> Q1{"maxTrái < nums[i] < minPhải?"}
    Q1 -- "Có" --> T2(["+2"])
    Q1 -- "Không" --> Q2{"nums[i-1] < nums[i] < nums[i+1]?"}
    Q2 -- "Có" --> T1(["+1"])
    Q2 -- "Không" --> T0(["+0"])
```

### Các bước giải

1. Tính `suffixMin[i] = min(nums[i..n-1])` bằng một lượt từ phải sang trái.
2. Đặt `prefixMax = nums[0]`, duyệt `i` từ 1 đến `n - 2`.
3. Nếu `prefixMax < nums[i] < suffixMin[i + 1]` cộng 2; ngược lại nếu `nums[i-1] < nums[i] < nums[i+1]` cộng 1.
4. Cập nhật `prefixMax = max(prefixMax, nums[i])`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng min hậu tố.

### Sau bài này bạn nên biết

- Điều kiện **"với mọi phần tử bên trái/phải"** gần như luôn quy về max/min tiền tố hoặc hậu tố.
- Một phía có thể tính "trực tuyến" khi duyệt, phía còn lại tính trước bằng một mảng.
- Chú ý dấu **nhỏ hơn hẳn**: phần tử bằng nhau không được tính.

### Bài nâng cao gợi ý

- [915. Partition Array into Disjoint Intervals](#p0915): tìm điểm cắt mà max bên trái ≤ min bên phải, cùng cặp mảng tiền tố/hậu tố.
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): đếm điểm cắt dựa trên max tiền tố.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): dùng max trái và max phải để tính lượng nước đọng tại mỗi cột.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2025"></a>2025. Maximum Number of Ways to Partition an Array

**Độ khó:** Khó · **Tag:** Array, Hash Table, Counting, Enumeration, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/) · [Lời giải 4 ngôn ngữ](../../hard/2025-maximum-number-of-ways-to-partition-an-array/) · **[▶ Xem hoạt hình](../../hard/2025-maximum-number-of-ways-to-partition-an-array/animation.html)**

### Bài toán hỏi gì

Một điểm chia (pivot) cắt mảng thành phần trái và phần phải, cả hai khác rỗng; điểm chia là "tốt" nếu hai phần có tổng bằng nhau. Bạn được đổi **tối đa một** phần tử thành giá trị `k`. Tìm số điểm chia tốt lớn nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `waysToPartition(nums: int[], k: int) → int`

```text
nums = [2, -1, 2], k = 3
→ 1

nums = [0, 0, 0], k = 1
→ 2

nums = [22, 4, -25, -20, -15, 15, -16, 7, 19, -10, 0, -13, -14]
k = -33
→ 4
```

### Giải thích ví dụ

Đổi phần tử đầu thành 3, mảng là `[3, -1, 2]`. Cắt trước phần tử cuối thì hai bên là `3 + (-1) = 2` và 2, bằng nhau, nên có 1 điểm chia tốt. Để nguyên mảng thì hai chỗ cắt cho 2 và 1, rồi 1 và 2, đều lệch.

### Giới hạn

- `n = nums.length`
- `2 ≤ n ≤ 10⁵`
- `-10⁵ ≤ k, nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử đổi từng vị trí `j` (và trường hợp không đổi), mỗi lần tính lại tổng tiền tố và đếm điểm chia tốt: O(n²). Với `n` tới 10^5 thì quá chậm.
- **Mô tả mỗi điểm chia bằng một con số:** gọi **độ lệch** của điểm chia trước chỉ số `p` là `trái - phải = 2 · prefix(p) - total`. Điểm chia tốt khi độ lệch bằng 0. Không đổi gì thì đáp án là số độ lệch bằng 0.
- **Câu hỏi then chốt: đổi `nums[j]` ảnh hưởng thế nào tới từng độ lệch?** Đặt `d = k - nums[j]`.
  - Điểm chia nằm **sau** `j` (`j` thuộc phần trái): tổng trái tăng `d`, độ lệch thành `gap + d`. Tốt khi `gap == -d`.
  - Điểm chia nằm **trước hoặc tại** `j` (`j` thuộc phần phải): tổng phải tăng `d`, độ lệch thành `gap - d`. Tốt khi `gap == d`.
- Vậy với mỗi `j` chỉ cần **hai phép đếm**: bao nhiêu điểm chia bên trái `j` có độ lệch `d`, và bao nhiêu điểm chia bên phải có độ lệch `-d`. Hai bảng băm tần suất `before` / `after` trả lời trong O(1), và khi `j` dịch sang phải, đúng một điểm chia chuyển từ `after` sang `before`.

### Kiến thức cần có trước

- Tổng tiền tố và cách tính tổng trái / phải tại một điểm chia, như [724. Find Pivot Index](#p0724).
- Bảng băm đếm tần suất.
- Kỹ thuật "quét và chuyển phần tử giữa hai cấu trúc" (trái / phải của con trỏ quét).

### Ý tưởng và sơ đồ

Khi quét tới vị trí `j`, các điểm chia được chia làm hai nhóm, mỗi nhóm cần một điều kiện khác nhau:

```mermaid
flowchart LR
    subgraph BEFORE["before: điểm chia p ≤ j"]
        B1["j nằm ở phần phải<br/>cần gap == d"]
    end
    subgraph AFTER["after: điểm chia p > j"]
        A1["j nằm ở phần trái<br/>cần gap == -d"]
    end
    J["Đổi nums[j] thành k<br/>d = k - nums[j]"] --> B1
    J --> A1
    B1 --> SUM["ứng viên = before[d] + after[-d]"]
    A1 --> SUM
```

Trace với `nums = [2, -1, 2]`, `k = 3`: `total = 3`, hai điểm chia có độ lệch `2·2 - 3 = 1` và `2·1 - 3 = -1`. Không đổi gì: 0 điểm chia tốt.

```mermaid
flowchart TD
    J0["j = 0: d = 1<br/>before rỗng, after có gap -1: 1<br/>ứng viên 1"] --> M1["chuyển gap 1 sang before"]
    M1 --> J1["j = 1: d = 4<br/>before[4] = 0, after[-4] = 0<br/>ứng viên 0"]
    J1 --> M2["chuyển gap -1 sang before"]
    M2 --> J2["j = 2: d = 1<br/>before[1] = 1, after rỗng<br/>ứng viên 1"]
    J2 --> R(["Đáp án 1"])
```

Kiểm chứng: đổi `nums[0]` thành 3 được `[3, -1, 2]`. Chia sau phần tử đầu cho 3 và 1, không bằng; chia sau phần tử thứ hai cho 3 + (-1) = 2 và 2, bằng nhau. Đúng một điểm chia tốt.

### Các bước giải

1. Tính `total` và độ lệch của `n - 1` điểm chia bằng tổng tiền tố chạy.
2. `best` = số độ lệch bằng 0 (phương án không đổi).
3. Đưa mọi độ lệch vào `after`; `before` rỗng.
4. Với `j` từ 0 tới `n - 1`: `d = k - nums[j]`; `best = max(best, before[d] + after[-d])`; rồi chuyển độ lệch của điểm chia `j + 1` (nếu có) từ `after` sang `before`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt tính độ lệch và một lượt quét, mỗi thao tác bảng băm O(1) trung bình.
- **Bộ nhớ:** O(n) cho mảng độ lệch và hai bảng băm.

### Sau bài này bạn nên biết

- Biểu diễn mỗi điểm chia bằng **một đại lượng** (độ lệch) biến câu hỏi "có cân bằng không" thành "đại lượng có bằng một giá trị không", và một thay đổi cục bộ thành một **phép dịch** đại lượng đó.
- Khi một thay đổi tác động **khác nhau** lên hai phía của vị trí thay đổi, hãy tách dữ liệu thành hai bảng (trước / sau) và chuyển dần khi quét.
- Tổng có thể tới khoảng 10^10, vượt 32 bit: dùng `long` trong C#.
- Đừng quên phương án **không đổi gì**; nó có thể tốt hơn mọi phương án đổi.

### Bài nâng cao gợi ý

- [724. Find Pivot Index](#p0724): tìm điểm chia cân bằng, nền tảng của bài này.
- [2270. Number of Ways to Split Array](#p2270): đếm điểm chia theo so sánh tổng trái và tổng phải.
- [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013): chia thành ba phần bằng tổng tiền tố.
- [560. Subarray Sum Equals K](#p0560): bảng băm tần suất của tổng tiền tố để đếm đoạn con.

### Bài liên quan (cùng tag)

- [1862. Sum of Floored Pairs](#p1862) (Array, Counting, Enumeration, Prefix Sum)
- [3044. Most Frequent Prime](01-mang-va-bang-bam.md#p3044) (Array, Counting, Enumeration, Hash Table)
- [3265. Count Almost Equal Pairs I](01-mang-va-bang-bam.md#p3265) (Array, Counting, Enumeration, Hash Table)
- [3267. Count Almost Equal Pairs II](01-mang-va-bang-bam.md#p3267) (Array, Counting, Enumeration, Hash Table)
- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Array, Counting, Hash Table, Prefix Sum)
- [3371. Identify the Largest Outlier in an Array](01-mang-va-bang-bam.md#p3371) (Array, Counting, Enumeration, Hash Table)

---

## <a id="p2055"></a>2055. Plates Between Candles

**Độ khó:** Trung bình · **Tag:** Array, String, Binary Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/plates-between-candles/) · [Lời giải 4 ngôn ngữ](../../medium/2055-plates-between-candles/) · **[▶ Xem hoạt hình](../../medium/2055-plates-between-candles/animation.html)**

### Bài toán hỏi gì

Một chuỗi gồm đĩa `*` và nến `|`. Với mỗi truy vấn là một đoạn chỉ số, đếm số đĩa nằm trong đoạn mà có nến ở bên trái **và** nến ở bên phải, cả hai nến cũng phải nằm trong đoạn đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `platesBetweenCandles(s: string, queries: int[][]) → int[]`

```text
s = "**|**|***|", queries = [[2, 5], [5, 9]]
→ [2, 3]

s = "***|**|*****|**||**|*"
queries = [[1, 17], [4, 5], [14, 17], [5, 11], [15, 16]]
→ [9, 0, 0, 0, 0]

s = "|*|", queries = [[0, 2], [0, 1], [1, 2]]
→ [1, 0, 0]
```

### Giải thích ví dụ

Nến nằm ở các chỉ số 2, 5 và 9. Đoạn `[2, 5]` có nến ở hai đầu và kẹp hai đĩa ở chỉ số 3, 4. Đoạn `[5, 9]` có nến ở hai đầu và kẹp ba đĩa ở chỉ số 6, 7, 8.

### Giới hạn

- `3 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm các ký tự `'*'` và `'|'`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i].length = 2`
- `0 ≤ left_i ≤ right_i < s.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, quét cả đoạn để tìm đĩa bị kẹp giữa hai nến: O(n) mỗi truy vấn, tổng O(n · q). Với n và q đều đến 10^5 thì quá chậm.
- **Nhìn lại định nghĩa:** một đĩa được tính khi và chỉ khi nó nằm giữa **nến trái nhất** và **nến phải nhất** của đoạn. Mọi đĩa ở ngoài hai nến đó đều thiếu một phía; mọi đĩa ở giữa đều có đủ hai phía.
- Vậy mỗi truy vấn chỉ cần ba thông tin:
  1. nến đầu tiên ở vị trí `>= left`,
  2. nến cuối cùng ở vị trí `<= right`,
  3. số đĩa giữa hai vị trí đó.
- Cả ba đều **tính trước được** trong O(n): hai mảng "nến gần nhất" (quét trái sang phải và phải sang trái) và một mảng tổng tiền tố đếm đĩa. Mỗi truy vấn trở thành O(1).
- Có thể thay hai mảng nến gần nhất bằng danh sách vị trí nến và tìm kiếm nhị phân; cùng ý tưởng, thêm hệ số log.

### Kiến thức cần có trước

- Tổng tiền tố: số phần tử thỏa điều kiện trong `[a, b)` là `prefix[b] - prefix[a]`.
- Mảng "phần tử gần nhất bên trái/phải" xây bằng một lượt quét.

### Ý tưởng và sơ đồ

Với `s = "**|**|***|"`, truy vấn `[2, 5]`:

```mermaid
flowchart LR
    Q["Truy vấn [2, 5]"] --> A["right[2] = 2<br/>nến đầu tiên từ 2 trở đi"]
    Q --> B["left[5] = 5<br/>nến cuối cùng tới 5"]
    A --> C{"2 nhỏ hơn 5?"}
    B --> C
    C -- "Có" --> D["plates[5] - plates[2]<br/>= 4 - 2 = 2"]
    D --> R(["Đáp án 2"])
```

Ba mảng tính trước, đọc theo từng chỉ số:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| s[i] | đĩa | đĩa | nến | đĩa | đĩa | nến | đĩa | đĩa | đĩa | nến |
| plates[i] (đĩa trước i) | 0 | 1 | 2 | 2 | 3 | 4 | 4 | 5 | 6 | 7 |
| left[i] | -1 | -1 | 2 | 2 | 2 | 5 | 5 | 5 | 5 | 9 |
| right[i] | 2 | 2 | 2 | 5 | 5 | 5 | 9 | 9 | 9 | 9 |

Trường hợp đoạn không có đủ hai nến: `right[lo]` khi đó sẽ vượt qua `left[hi]` (hoặc bằng nhau nếu chỉ có một nến), nên điều kiện `a < b` tự loại bỏ.

```mermaid
flowchart TD
    S["a = right[lo], b = left[hi]"] --> Q{"a nhỏ hơn b?"}
    Q -- "Có: ít nhất hai nến trong đoạn" --> Y(["plates[b] - plates[a]"])
    Q -- "Không: không có hoặc chỉ một nến" --> N(["0"])
```

### Các bước giải

1. Xây `plates` dài `n + 1`: `plates[i + 1] = plates[i] + (s[i] == '*')`.
2. Quét trái sang phải, ghi `left[i]` = vị trí nến gần nhất tại hoặc trước `i` (mặc định -1).
3. Quét phải sang trái, ghi `right[i]` = vị trí nến gần nhất tại hoặc sau `i` (mặc định n).
4. Với truy vấn `[lo, hi]`: `a = right[lo]`, `b = left[hi]`; nếu `a < b` thì đáp án là `plates[b] - plates[a]`, ngược lại là 0.

### Độ phức tạp

- **Thời gian:** O(n + q): ba lượt quét chuỗi và O(1) cho mỗi truy vấn.
- **Bộ nhớ:** O(n) cho ba mảng phụ.

### Sau bài này bạn nên biết

- **Nhiều truy vấn trên cùng dữ liệu tĩnh:** tính trước để mỗi truy vấn còn O(1) hoặc O(log n).
- **Thu hẹp đoạn về "mốc" gần nhất** rồi dùng tổng tiền tố là mẫu rất phổ biến.
- Mảng "gần nhất bên trái/phải" là phiên bản đơn giản của ngăn xếp đơn điệu (ở đây điều kiện chỉ là "là nến", không cần so sánh).
- Cẩn thận lệch một: `plates[b] - plates[a]` đếm đĩa trong `[a, b)`, và vì `a`, `b` là nến nên không đếm thừa.

### Bài nâng cao gợi ý

- [303. Range Sum Query - Immutable](#p0303): bài nền của tổng tiền tố cho truy vấn đoạn.
- [821. Shortest Distance to a Character](02-hai-con-tro.md#p0821): cùng kỹ thuật hai lượt quét tìm vị trí gần nhất bên trái và bên phải.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): Trapping Rain Water, cũng cần thông tin "tốt nhất bên trái/phải" của mỗi vị trí.
- [2100. Find Good Days to Rob the Bank](#p2100): mảng tiền tố và hậu tố trả lời điều kiện ở hai phía của mỗi chỉ số.

### Bài liên quan (cùng tag)

- [3261. Count Substrings That Satisfy K-Constraint II](03-cua-so-truot.md#p3261) (Array, Binary Search, Prefix Sum, String)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Binary Search, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Binary Search, Prefix Sum)

---

## <a id="p2100"></a>2100. Find Good Days to Rob the Bank

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/find-good-days-to-rob-the-bank/) · [Lời giải 4 ngôn ngữ](../../medium/2100-find-good-days-to-rob-the-bank/) · **[▶ Xem hoạt hình](../../medium/2100-find-good-days-to-rob-the-bank/animation.html)**

### Bài toán hỏi gì

Cho số lượng bảo vệ trực mỗi ngày và một số `time`. Một ngày `i` là "tốt" nếu trong `time` ngày dẫn tới `i` số bảo vệ không hề tăng, và trong `time` ngày sau `i` số bảo vệ không hề giảm (cả hai khoảng phải nằm trong mảng). Trả về tất cả các ngày tốt, thứ tự tuỳ ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `goodDaysToRobBank(security: int[], time: int) → int[]`

```text
security = [5, 3, 3, 3, 5, 6, 2], time = 2
→ [2, 3]

security = [1, 1, 1, 1, 1], time = 0
→ [0, 1, 2, 3, 4]

security = [1, 2, 3, 4, 5, 6], time = 2
→ []
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Ngày 2 tốt vì hai ngày dẫn tới nó là `5, 3, 3` (không tăng) và hai ngày sau là `3, 3, 5` (không giảm). Ngày 3 cũng tốt với `3, 3, 3` và `3, 5, 6`. Ngày 4 hỏng vì `3, 3, 5` có đoạn tăng, còn các ngày 0, 1, 5, 6 không đủ hai ngày ở một phía.

### Giới hạn

- `1 ≤ security.length ≤ 10⁵`
- `0 ≤ security[i], time ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi ngày, kiểm tra `time` bước bên trái và `time` bước bên phải: O(n · time), tới 10^10 khi cả hai lớn.
- **Quan sát:** điều kiện "không tăng suốt `time` bước trước `i`" chỉ phụ thuộc vào **chuỗi không tăng liên tiếp dài nhất kết thúc ở `i`**. Nếu chuỗi đó dài ít nhất `time` bước thì thoả.
- Độ dài chuỗi đó tính được bằng một công thức truy hồi đơn giản: `down[i] = down[i-1] + 1` nếu `security[i] ≤ security[i-1]`, ngược lại `0`. Tương tự từ phải sang cho chuỗi không giảm: `up[i] = up[i+1] + 1` nếu `security[i] ≤ security[i+1]`.
- Đây là mẫu **tiền xử lý hai phía** (giống [42. Trapping Rain Water](02-hai-con-tro.md#p0042) hay [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238)): mỗi vị trí cần thông tin bên trái và bên phải, ta tính sẵn hai mảng rồi kết hợp.
- Điều kiện "khoảng phải nằm trong mảng" tự động được đảm bảo: `down[i] ≥ time` nghĩa là có ít nhất `time` ngày trước `i`.

### Kiến thức cần có trước

- Quy hoạch động một chiều kiểu "độ dài chuỗi liên tiếp kết thúc tại i".
- Mẫu mảng tiền tố/hậu tố như [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).
- Phân biệt "không tăng" (≤) với "giảm ngặt" (<): ngày bằng nhau vẫn được tính.

### Ý tưởng và sơ đồ

Ví dụ `security = [5, 3, 3, 3, 5, 6, 2]`, `time = 2`:

```mermaid
flowchart LR
    S["security: 5 3 3 3 5 6 2"] --> D["down: 0 1 2 3 0 0 1"]
    S --> U["up:   0 4 3 2 1 0 0"]
    D --> K["cần down ≥ 2 và up ≥ 2"]
    U --> K
    K --> R(["ngày 2 (2, 3) và ngày 3 (3, 2)"])
```

Cách tính mỗi mảng:

```mermaid
flowchart TD
    A["Duyệt trái sang phải"] --> Q{"security[i] ≤ security[i-1]?"}
    Q -- "Có" --> I["down[i] = down[i-1] + 1"]
    Q -- "Không" --> Z["down[i] = 0"]
    B["Duyệt phải sang trái"] --> Q2{"security[i] ≤ security[i+1]?"}
    Q2 -- "Có" --> I2["up[i] = up[i+1] + 1"]
    Q2 -- "Không" --> Z2["up[i] = 0"]
```

### Các bước giải

1. Tạo `down` và `up` độ dài `n`, toàn 0.
2. Duyệt từ trái sang phải để điền `down`; duyệt từ phải sang trái để điền `up`.
3. Thu mọi `i` có `down[i] ≥ time` và `up[i] ≥ time`.

### Độ phức tạp

- **Thời gian:** O(n): ba lượt duyệt tuyến tính.
- **Bộ nhớ:** O(n) cho hai mảng.

### Sau bài này bạn nên biết

- Điều kiện "suốt k bước liên tiếp" thường quy về **độ dài chuỗi liên tiếp** tính bằng DP một chiều.
- **Tiền xử lý từ hai phía** biến kiểm tra O(k) mỗi vị trí thành O(1).
- Chú ý dấu `≤` so với `<`: đề cho phép bằng nhau.
- `time = 0` làm mọi ngày đều tốt; công thức xử lý tự nhiên vì mọi độ dài đều ≥ 0.

### Bài nâng cao gợi ý

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): tính sẵn giá trị lớn nhất bên trái và bên phải của mỗi vị trí.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): mẫu tiền tố/hậu tố kinh điển.
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845): chuỗi tăng rồi giảm, kết hợp độ dài lên và xuống tại đỉnh.
- [941. Valid Mountain Array](02-hai-con-tro.md#p0941): phiên bản đơn giản kiểm tra hình núi.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Prefix Sum)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](03-cua-so-truot.md#p0689) (Array, Dynamic Programming, Prefix Sum)
- [813. Largest Sum of Averages](10-quy-hoach-dong.md#p0813) (Array, Dynamic Programming, Prefix Sum)
- [1000. Minimum Cost to Merge Stones](10-quy-hoach-dong.md#p1000) (Array, Dynamic Programming, Prefix Sum)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Dynamic Programming, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Dynamic Programming, Prefix Sum)

---

## <a id="p2148"></a>2148. Count Elements With Strictly Smaller and Greater Elements

**Độ khó:** Dễ · **Tag:** Array, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-elements-with-strictly-smaller-and-greater-elements/) · [Lời giải 4 ngôn ngữ](../../easy/2148-count-elements-with-strictly-smaller-and-greater-elements/) · **[▶ Xem hoạt hình](../../easy/2148-count-elements-with-strictly-smaller-and-greater-elements/animation.html)**

### Bài toán hỏi gì

Đếm số phần tử của mảng mà trong mảng có ít nhất một giá trị nhỏ hơn hẳn nó và ít nhất một giá trị lớn hơn hẳn nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countElements(nums: int[]) → int`

```text
nums = [11, 7, 2, 15]
→ 2

nums = [-3, 3, 3, 90]
→ 2

nums = [5]
→ 0
```

### Giải thích ví dụ

Số `7` có `2` nhỏ hơn và `11` lớn hơn; số `11` có `7` nhỏ hơn và `15` lớn hơn. Riêng `2` là nhỏ nhất và `15` là lớn nhất nên không được tính, còn lại 2 phần tử.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `-10⁵ ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, quét cả mảng tìm một số nhỏ hơn và một số lớn hơn: O(n²).
- **Đặt câu hỏi đúng:** khi nào **không** có số nào nhỏ hơn `x`? Chính là khi `x` là giá trị nhỏ nhất. Tương tự, không có số nào lớn hơn khi `x` là giá trị lớn nhất.
- Vậy phần tử được đếm khi và chỉ khi `min < x < max`. Chỉ cần biết hai con số min và max, không cần sắp xếp.
- Các bản sao của min hoặc max đều bị loại; nếu mọi phần tử bằng nhau thì đáp án là 0.

### Kiến thức cần có trước

- Tìm min và max trong một lượt duyệt.
- Phân biệt so sánh "nhỏ hơn hẳn" (`<`) với "nhỏ hơn hoặc bằng" (`<=`).

### Ý tưởng và sơ đồ

Với `[-3, 3, 3, 90]`: min là -3, max là 90.

```mermaid
flowchart LR
    A["-3: bằng min, loại"] --> B["3: nằm giữa, đếm"]
    B --> C["3: nằm giữa, đếm"]
    C --> D["90: bằng max, loại"]
    D --> R(["Đáp án 2"])
```

Quyết định cho mỗi phần tử:

```mermaid
flowchart TD
    X["Phần tử x"] --> Q{"min < x < max ?"}
    Q -- "Có" --> Y["count += 1"]
    Q -- "Không" --> N["Bỏ qua"]
```

### Các bước giải

1. Duyệt một lượt tìm `lo = min`, `hi = max`.
2. Duyệt lần hai, đếm phần tử thoả `lo < x < hi`.
3. Trả về số đếm.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhiều câu hỏi "tồn tại phần tử nào nhỏ hơn / lớn hơn" chỉ cần **giá trị cực trị**, không cần so từng cặp.
- Dù thẻ ghi "Sorting", không phải lúc nào cũng cần sắp xếp; tìm min/max là O(n).
- Cẩn thận với phần tử trùng nhau ở hai đầu.

### Bài nâng cao gợi ý

- [414. Third Maximum Number](01-mang-va-bang-bam.md#p0414): theo dõi nhiều cực trị phân biệt trong một lượt.
- [1491. Average Salary Excluding the Minimum and Maximum Salary](01-mang-va-bang-bam.md#p1491): cũng loại min và max, rồi tính trung bình.
- [2089. Find Target Indices After Sorting Array](01-mang-va-bang-bam.md#p2089): đếm số phần tử nhỏ hơn để biết vị trí mà không cần sắp xếp.

### Bài liên quan (cùng tag)

- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Sorting)
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229) (Array, Counting, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Sorting)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Counting, Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Counting, Sorting)

---

## <a id="p2155"></a>2155. All Divisions With the Highest Score of a Binary Array

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/) · [Lời giải 4 ngôn ngữ](../../medium/2155-all-divisions-with-the-highest-score-of-a-binary-array/) · **[▶ Xem hoạt hình](../../medium/2155-all-divisions-with-the-highest-score-of-a-binary-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng chỉ gồm 0 và 1, có `n + 1` vị trí cắt (trước phần tử đầu, giữa hai phần tử, sau phần tử cuối). Điểm của một vị trí cắt là số số 0 ở phần bên trái cộng số số 1 ở phần bên phải. Trả về tất cả vị trí cắt đạt điểm cao nhất, thứ tự tuỳ ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxScoreIndices(nums: int[]) → int[]`

```text
nums = [0, 0, 1, 0]
→ [2, 4]

nums = [0, 0, 0]
→ [3]

nums = [1, 1]
→ [0]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Cắt ở vị trí 2: bên trái `[0, 0]` có 2 số 0, bên phải `[1, 0]` có 1 số 1, được 3 điểm. Cắt ở vị trí 4: bên trái có 3 số 0, bên phải rỗng, cũng được 3 điểm. Các vị trí 0, 1, 3 chỉ được 1, 2, 2 điểm.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 10⁵`
- `nums[i]` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí cắt, đếm lại số 0 bên trái và số 1 bên phải: O(n) mỗi vị trí, tổng O(n²).
- **Cách tốt hơn quen thuộc:** dùng mảng tiền tố đếm số 0 và hậu tố đếm số 1, mỗi điểm tính O(1). Đã là O(n) nhưng tốn O(n) bộ nhớ.
- **Câu hỏi then chốt:** *khi dời vị trí cắt sang phải một bước, điều gì thay đổi?* Chỉ đúng một phần tử `nums[i]` chuyển từ phần phải sang phần trái.
  - Nếu nó là 0: bây giờ nó được tính ở bên trái → điểm **tăng 1**.
  - Nếu nó là 1: nó không còn được tính ở bên phải → điểm **giảm 1**.
- Vậy chỉ cần điểm của vị trí 0 (bằng tổng số số 1) rồi cập nhật dần, O(1) mỗi bước, không cần mảng phụ. Đây là mẫu **"điểm chạy" (running score)**: thay vì tính lại từ đầu, chỉ tính phần chênh lệch.
- Vì cần **tất cả** vị trí đạt max, ta giữ danh sách kết quả: gặp điểm cao hơn thì làm mới danh sách, gặp điểm bằng thì thêm vào.

### Kiến thức cần có trước

- Tổng tiền tố và ý tưởng tính phần trái/phải của một điểm chia, như [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).
- Mẫu "theo dõi max kèm danh sách các vị trí đạt max".

### Ý tưởng và sơ đồ

Với `nums = [0, 0, 1, 0]`: điểm ở vị trí 0 bằng số số 1 = 1.

```mermaid
flowchart LR
    D0["cắt 0<br/>điểm 1"] -- "nums[0]=0: +1" --> D1["cắt 1<br/>điểm 2"]
    D1 -- "nums[1]=0: +1" --> D2["cắt 2<br/>điểm 3"]
    D2 -- "nums[2]=1: -1" --> D3["cắt 3<br/>điểm 2"]
    D3 -- "nums[3]=0: +1" --> D4["cắt 4<br/>điểm 3"]
    D4 --> R(["max = 3 tại [2, 4]"])
```

Cập nhật danh sách kết quả ở mỗi bước:

```mermaid
flowchart TD
    A["score mới của vị trí i + 1"] --> Q{"score so với best?"}
    Q -- "lớn hơn" --> N["best = score<br/>result = [i + 1]"]
    Q -- "bằng" --> E["thêm i + 1 vào result"]
    Q -- "nhỏ hơn" --> K["bỏ qua"]
```

### Các bước giải

1. `score` = tổng số số 1 (điểm của vị trí cắt 0); `best = score`, `result = [0]`.
2. Duyệt `i` từ 0 đến `n - 1`: nếu `nums[i] == 0` thì `score += 1`, ngược lại `score -= 1`.
3. So `score` với `best`: lớn hơn thì đặt lại `result = [i + 1]`; bằng thì thêm `i + 1`.
4. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt đếm số 1 và một lượt cập nhật.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Khi duyệt qua các điểm chia liên tiếp, hãy hỏi "dời một bước thì thay đổi gì?"; thường chỉ là một phần tử, nên cập nhật O(1).
- Có `n + 1` vị trí cắt chứ không phải `n`: đừng quên vị trí cuối (toàn bộ mảng ở bên trái).
- Khi cần tất cả vị trí đạt cực trị, "làm mới khi lớn hơn, thêm khi bằng" là mẫu chuẩn, tránh phải duyệt hai lượt.

### Bài nâng cao gợi ý

- [1422. Maximum Score After Splitting a String](04-xu-ly-chuoi.md#p1422): gần như cùng bài, nhưng mỗi phần phải khác rỗng.
- [2483. Minimum Penalty for a Shop](#p2483): cùng kỹ thuật điểm chạy qua các vị trí cắt, tìm cực tiểu thay vì cực đại.
- [724. Find Pivot Index](#p0724): so sánh tổng trái và tổng phải tại mỗi vị trí bằng một tổng chạy.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2179"></a>2179. Count Good Triplets in an Array

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/count-good-triplets-in-an-array/) · [Lời giải 4 ngôn ngữ](../../hard/2179-count-good-triplets-in-an-array/) · **[▶ Xem hoạt hình](../../hard/2179-count-good-triplets-in-an-array/animation.html)**

### Bài toán hỏi gì

Hai mảng cùng chứa một hoán vị của `0..n-1` nhưng xếp theo thứ tự khác nhau. Hãy đếm số bộ ba giá trị mà thứ tự xuất hiện của chúng **giống nhau ở cả hai mảng**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `goodTriplets(nums1: int[], nums2: int[]) → int`

```text
nums1 = [2, 0, 1, 3], nums2 = [0, 1, 2, 3]
→ 1

nums1 = [4, 0, 1, 3, 2], nums2 = [4, 1, 0, 2, 3]
→ 4

nums1 = [0, 1, 2], nums2 = [0, 1, 2]
→ 1
```

### Giải thích ví dụ

Bộ ba `0, 1, 3` xuất hiện theo đúng thứ tự đó ở cả hai mảng. Ba bộ còn lại đều chứa số `2`: trong `nums1` nó đứng trước 0 và 1, còn trong `nums2` nó đứng sau cả hai, nên thứ tự không khớp. Vậy chỉ có 1 bộ ba.

### Giới hạn

- `n = nums1.length = nums2.length`
- `3 ≤ n ≤ 10⁵`
- `0 ≤ nums1[i], nums2[i] ≤ n - 1`
- `nums1` và `nums2` là các hoán vị của `[0, 1, ..., n - 1]`

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba, O(n³); với n lên tới 10⁵ thì không thể. Thử mọi cặp rồi đếm phần còn lại cũng vẫn O(n²).
- **Đổi về một mảng:** gọi `p = vị trí trong nums2` của từng giá trị khi đi theo thứ tự của `nums1`. Một bộ ba "tốt" chính là một **dãy con tăng độ dài 3** trong mảng vị trí này. Bài toán hai mảng trở thành bài toán đếm trên một mảng.
- **Câu hỏi mở khóa:** đếm bộ ba thì nên cố định phần tử nào? Cố định phần tử **ở giữa**. Khi đã chọn phần tử giữa `v`, phần tử đầu chỉ cần "đứng trước `v` ở cả hai mảng", phần tử cuối chỉ cần "đứng sau `v` ở cả hai mảng", và hai lựa chọn này **độc lập** với nhau. Vậy `v` đóng góp đúng `trái × phải` bộ ba.
- Còn lại là đếm `trái` cho nhanh: khi đi trong `nums1` từ trái sang phải, các giá trị đã đi qua chính là những giá trị đứng trước trong `nums1`. Trong số đó, bao nhiêu cái có vị trí trong `nums2` nhỏ hơn `p`? Đây là truy vấn "đếm số phần tử nhỏ hơn" trên một tập đang lớn dần, việc của **cây Fenwick (BIT)**.
- `phải` thì không cần truy vấn thêm: có `n - 1 - p` giá trị đứng sau `p` trong `nums2`; trong đó `j - trái` giá trị đã đi qua (đứng trước trong `nums1`), nên `phải = (n - 1 - p) - (j - trái)`.

### Kiến thức cần có trước

- Mảng vị trí (đảo ngược hoán vị): `pos2[giá trị] = chỉ số`.
- Cây Fenwick: cập nhật điểm và truy vấn tổng tiền tố trong O(log n).
- Mẹo đếm bộ ba bằng cách cố định phần tử giữa (giống bài đếm đội ba người có xếp hạng tăng dần).

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [4, 0, 1, 3, 2]`, `nums2 = [4, 1, 0, 2, 3]`. Đổi sang vị trí trong `nums2`: `p = [0, 2, 1, 4, 3]`. Đếm, với mỗi `j`, số phần tử trước nhỏ hơn (`trái`) và số phần tử sau lớn hơn (`phải`):

```mermaid
flowchart LR
    A["j=0, p=0<br/>trái 0, phải 4<br/>góp 0"] --> B["j=1, p=2<br/>trái 1, phải 2<br/>góp 2"]
    B --> C["j=2, p=1<br/>trái 1, phải 2<br/>góp 2"]
    C --> D["j=3, p=4<br/>trái 3, phải 0<br/>góp 0"]
    D --> E["j=4, p=3<br/>trái 3, phải 0<br/>góp 0"]
    E --> R(["Tổng = 4"])
```

Mỗi bước là một truy vấn rồi một cập nhật trên cây Fenwick:

```mermaid
flowchart TD
    S["Lấy giá trị nums1[j], p = pos2[giá trị]"] --> Q["trái = số vị trí đã đánh dấu nhỏ hơn p<br/>(truy vấn tiền tố trên BIT)"]
    Q --> P["phải = (n - 1 - p) - (j - trái)"]
    P --> ADD["Cộng trái × phải vào đáp án"]
    ADD --> M["Đánh dấu p trên BIT"]
    M --> N{"Còn phần tử?"}
    N -- "Còn" --> S
    N -- "Hết" --> OUT(["Trả về đáp án"])
```

### Các bước giải

1. Lập `pos2[v]` = chỉ số của `v` trong `nums2`.
2. Khởi tạo cây Fenwick kích thước `n`, đáp án `total = 0`.
3. Với `j` từ 0 đến `n - 1`: `p = pos2[nums1[j]]`, `trái = prefix(p)`, `phải = (n - 1 - p) - (j - trái)`; cộng `trái * phải` vào `total`; đánh dấu `p`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n log n), mỗi phần tử một truy vấn và một cập nhật trên cây Fenwick.
- **Bộ nhớ:** O(n) cho mảng vị trí và cây.

### Sau bài này bạn nên biết

- **Đếm bộ ba → cố định phần tử giữa**: khi hai đầu độc lập nhau, đáp án là tổng các tích `trái × phải`, chỉ cần O(n) lần đếm thay vì liệt kê.
- **Hai hoán vị → một mảng**: so sánh thứ tự giữa hai hoán vị bằng cách thay giá trị bằng vị trí của nó ở hoán vị kia; bài toán trở thành đếm dãy con tăng.
- Đại lượng thứ hai thường **suy ra được** từ đại lượng thứ nhất bằng phép trừ, tránh phải dựng thêm cấu trúc dữ liệu.
- Đáp án có thể vượt 32 bit (cỡ n³/6): dùng `long` trong C#.

### Bài nâng cao gợi ý

- [1395. Count Number of Teams](#p1395): đếm bộ ba tăng hoặc giảm trên một mảng, đúng mẹo cố định phần tử giữa, bản dễ hơn.
- [315. Count of Smaller Numbers After Self](#p0315): truy vấn "bao nhiêu phần tử nhỏ hơn" bằng cây Fenwick hoặc sắp xếp trộn.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp theo điều kiện so sánh, luyện chia để trị và cây Fenwick.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2426. Number of Pairs Satisfying Inequality](#p2426) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)

---

## <a id="p2213"></a>2213. Longest Substring of One Repeating Character

**Độ khó:** Khó · **Tag:** Array, String, Segment Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-substring-of-one-repeating-character/) · [Lời giải 4 ngôn ngữ](../../hard/2213-longest-substring-of-one-repeating-character/) · **[▶ Xem hoạt hình](../../hard/2213-longest-substring-of-one-repeating-character/animation.html)**

### Bài toán hỏi gì

Một chuỗi nhận lần lượt nhiều thao tác cập nhật: đặt ký tự tại vị trí `i` thành `c`. Sau mỗi thao tác, cho biết độ dài của đoạn liên tiếp dài nhất gồm toàn một ký tự lặp lại trong cả chuỗi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestRepeating(s: string, queryCharacters: string, queryIndices: int[]) → int[]`

```text
s = "babacc", queryCharacters = "bcb", queryIndices = [1, 3, 3]
→ [3, 3, 4]

s = "abyzz", queryCharacters = "aa", queryIndices = [2, 1]
→ [2, 3]

s = "a", queryCharacters = "bba", queryIndices = [0, 0, 0]
→ [1, 1, 1]
```

### Giải thích ví dụ

Đặt vị trí 1 thành `b` được `bbbacc`, đoạn dài nhất là `bbb`, dài 3. Đặt vị trí 3 thành `c` được `bbbccc`, dài nhất vẫn là 3. Đặt vị trí 3 thành `b` được `bbbbcc`, dài nhất là 4.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `k = queryCharacters.length = queryIndices.length`
- `1 ≤ k ≤ 10⁵`
- `queryCharacters` chỉ gồm chữ cái tiếng Anh viết thường
- `0 ≤ queryIndices[i] < s.length`

### Cách nghĩ

- **Ngây thơ:** sau mỗi cập nhật quét lại cả chuỗi để tìm đoạn dài nhất: O(n) mỗi lần, tổng O(n · k), tới 10^10 khi n, k = 10^5. Quá chậm.
- **Câu hỏi mấu chốt:** đáp án cho cả chuỗi có thể **ghép từ hai nửa** không? Đoạn dài nhất của chuỗi `A + B` hoặc nằm gọn trong `A`, hoặc nằm gọn trong `B`, hoặc **vắt qua chỗ nối**: là phần đuôi của `A` nối với phần đầu của `B` (khi ký tự cuối của `A` bằng ký tự đầu của `B`).
- Một đại lượng ghép được từ hai nửa, trên mảng có **cập nhật điểm**, là dấu hiệu kinh điển của **cây phân đoạn (segment tree)**. Cập nhật một lá chỉ làm thay đổi O(log n) tổ tiên của nó.
- **Mỗi nút cần lưu gì để ghép được?** Phải đủ để trả lời ba khả năng trên:
  - `len`: độ dài đoạn;
  - `pre`: đoạn lặp dài nhất bắt đầu ở mép trái;
  - `suf`: đoạn lặp dài nhất kết thúc ở mép phải;
  - `best`: đoạn lặp dài nhất bên trong;
  - ký tự đầu và ký tự cuối.
- Đây chính là cùng ý tưởng ghép "tiền tố, hậu tố, tốt nhất" như khi giải [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) bằng chia để trị.

### Kiến thức cần có trước

- Cây phân đoạn với cập nhật điểm, như [307. Range Sum Query - Mutable](#p0307).
- Tư duy chia để trị: thông tin nào cần lưu để ghép hai nửa.
- Cài cây phân đoạn dạng mảng: con của nút `v` là `2v` và `2v + 1`, lá ở `size + i`.

### Ý tưởng và sơ đồ

Quy tắc ghép hai nút con `A` (trái) và `B` (phải):

```mermaid
flowchart TD
    J{"Ký tự cuối của A<br/>== ký tự đầu của B?"}
    J -- "Không" --> N["pre = A.pre<br/>suf = B.suf<br/>best = max(A.best, B.best)"]
    J -- "Có" --> Y1["pre = A.pre + B.pre nếu A toàn một ký tự<br/>ngược lại A.pre"]
    Y1 --> Y2["suf = B.suf + A.suf nếu B toàn một ký tự<br/>ngược lại B.suf"]
    Y2 --> Y3["best = max(A.best, B.best, A.suf + B.pre)"]
```

Ví dụ `s = "babacc"`, cập nhật vị trí 1 thành `'b'` cho `"bbbacc"`. Chỉ đường từ lá 1 lên gốc được tính lại (sơ đồ chia đôi theo kiểu đệ quy cho dễ nhìn; bản cài đặt dùng cây kích thước lũy thừa của 2 nhưng quy tắc ghép y hệt):

```mermaid
flowchart TD
    R["Gốc 'bbbacc'<br/>pre 3, suf 2, best 3"] --> L["'bbb'<br/>pre 3, suf 3, best 3"]
    R --> RR["'acc'<br/>pre 1, suf 2, best 2"]
    L --> L1["'bb'<br/>pre 2, suf 2"]
    L --> L2["'b'"]
    L1 --> A["'b'"]
    L1 --> B["'b' (vừa cập nhật)"]
```

Nút `'bbb'` được ghép từ `'bb'` và `'b'`: ký tự nối trùng nhau và `'bb'` toàn một ký tự, nên `pre = 2 + 1 = 3`. Đáp án sau cập nhật là `best` của gốc, bằng 3.

Khi kích thước cây làm tròn lên lũy thừa của 2, các lá đệm có `len = 0` và không bao giờ được ghép, nên không ảnh hưởng kết quả.

### Các bước giải

1. Chọn `size` là lũy thừa của 2 không nhỏ hơn `n`; mỗi lá thật là một đoạn dài 1 (`pre = suf = best = 1`).
2. Dựng các nút cha từ dưới lên bằng quy tắc ghép.
3. Với mỗi truy vấn: ghi đè lá `i`, rồi đi lên tính lại từng tổ tiên tới gốc.
4. Ghi lại `best` của gốc vào mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(n + k log n): dựng cây O(n), mỗi truy vấn O(log n).
- **Bộ nhớ:** O(n) cho các mảng của cây.

### Sau bài này bạn nên biết

- Mẫu **"tiền tố / hậu tố / tốt nhất"** cho mọi bài "đoạn liên tiếp dài nhất (hoặc tổng lớn nhất) thoả điều kiện" trên mảng có cập nhật.
- Để thiết kế nút cây phân đoạn, hãy hỏi: *khi ghép hai nửa, đáp án có thể nằm ở đâu, và cần biết gì về mỗi nửa?*
- Điều kiện "nửa trái toàn một ký tự" (`pre == len`) là chi tiết dễ quên khi ghép.
- Cách khác: lưu các đoạn lặp tối đại trong một tập có thứ tự, tách và gộp đoạn khi cập nhật. Cũng O(log n) mỗi truy vấn nhưng nhiều trường hợp biên hơn.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): cây phân đoạn cơ bản với cập nhật điểm và truy vấn khoảng.
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tổng đoạn con lớn nhất; lời giải chia để trị dùng đúng bộ "tiền tố, hậu tố, tốt nhất".
- [699. Falling Squares](#p0699): cây phân đoạn với cập nhật khoảng, theo dõi chiều cao lớn nhất.
- [2407. Longest Increasing Subsequence II](#p2407): cây phân đoạn trên miền giá trị để tối ưu quy hoạch động.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Ordered Set, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Ordered Set, Segment Tree)
- [699. Falling Squares](#p0699) (Array, Ordered Set, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Ordered Set, Segment Tree)

---

## <a id="p2250"></a>2250. Count Number of Rectangles Containing Each Point

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Binary Indexed Tree, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/) · [Lời giải 4 ngôn ngữ](../../medium/2250-count-number-of-rectangles-containing-each-point/) · **[▶ Xem hoạt hình](../../medium/2250-count-number-of-rectangles-containing-each-point/animation.html)**

### Bài toán hỏi gì

Mỗi hình chữ nhật có góc dưới trái ở gốc toạ độ, cho bởi chiều dài và chiều cao. Với mỗi điểm truy vấn, đếm số hình chữ nhật chứa điểm đó (tính cả biên).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countRectangles(rectangles: int[][], points: int[][]) → int[]`

```text
rectangles = [[1, 2], [2, 3], [2, 5]], points = [[2, 1], [1, 4]]
→ [2, 1]

rectangles = [[1, 1], [2, 2], [3, 3]], points = [[1, 3], [1, 1]]
→ [1, 3]

rectangles = [[5, 5]], points = [[5, 5], [6, 5], [5, 6]]
→ [1, 0, 0]
```

### Giải thích ví dụ

Điểm `(2, 1)` cần chiều dài ít nhất 2 và chiều cao ít nhất 1: `[2, 3]` và `[2, 5]` thoả mãn, được 2 hình. Điểm `(1, 4)` cần chiều cao ít nhất 4 nên chỉ `[2, 5]` chứa nó.

### Giới hạn

- `1 ≤ rectangles.length, points.length ≤ 5·10⁴`
- `rectangles[i].length = points[j].length = 2`
- `1 ≤ l_i, x_j ≤ 10⁹`
- `1 ≤ h_i, y_j ≤ 100`
- Các hình chữ nhật trong `rectangles` đôi một khác nhau
- Các điểm trong `points` đôi một khác nhau

### Cách nghĩ

- **Điều kiện chứa:** hình `(l, h)` chứa điểm `(x, y)` khi và chỉ khi `x ≤ l` **và** `y ≤ h`. Đây là bài đếm **trội hai chiều** (dominance counting).
- **Ngây thơ:** với mỗi điểm duyệt mọi hình, O(R·P), tới 2,5·10^9 phép, quá chậm.
- **Cách tổng quát:** sắp xếp offline theo một chiều và dùng cây Fenwick cho chiều kia. Làm được nhưng cồng kềnh.
- **Câu hỏi then chốt: hai chiều có cân bằng không?** Chiều dài tới 10^9 nhưng chiều cao **chỉ tới 100**. Chiều nhỏ có thể duyệt thẳng! Gom hình theo chiều cao vào 101 "xô", sắp xếp chiều dài trong mỗi xô. Với điểm `(x, y)`, chỉ các xô có chiều cao `≥ y` là hợp lệ (tối đa 100 xô), và trong mỗi xô, **tìm kiếm nhị phân** đếm số chiều dài `≥ x`.
- Bài học: luôn nhìn ràng buộc từng chiều riêng; một chiều nhỏ thường biến bài 2D thành "duyệt chiều nhỏ + cấu trúc 1D cho chiều lớn".

### Kiến thức cần có trước

- Tìm kiếm nhị phân cận dưới (lower bound), như [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Phân nhóm (bucket) theo khoá có miền nhỏ.
- Khái niệm đếm trội hai chiều; cách tổng quát dùng cây Fenwick như [315. Count of Smaller Numbers After Self](#p0315).

### Ý tưởng và sơ đồ

Ví dụ `rectangles = [[1,2],[2,3],[2,5]]`, `points = [[2,1],[1,4]]`:

```mermaid
flowchart LR
    R["hình chữ nhật"] --> B2["xô h=2: [1]"]
    R --> B3["xô h=3: [2]"]
    R --> B5["xô h=5: [2]"]
    P1["điểm (2,1): xét xô h ≥ 1"] --> C1["xô 2: số l ≥ 2 là 0<br/>xô 3: 1<br/>xô 5: 1"]
    C1 --> A1(["2"])
    P2["điểm (1,4): xét xô h ≥ 4"] --> C2["xô 5: số l ≥ 1 là 1"]
    C2 --> A2(["1"])
```

Trong một xô đã sắp xếp, số phần tử `≥ x` bằng kích thước trừ vị trí cận dưới của `x`:

```mermaid
flowchart TD
    S["xô đã sắp: [1, 3, 3, 7, 9]<br/>x = 3"] --> L["lower_bound(3) = 1"]
    L --> K["số l ≥ 3 = 5 - 1 = 4"]
```

### Các bước giải

1. Tạo 101 xô; bỏ chiều dài của mỗi hình vào xô theo chiều cao của nó.
2. Sắp xếp từng xô.
3. Với mỗi điểm `(x, y)`: cộng, với mọi `h` từ `y` đến 100, `len(xô h) - lower_bound(xô h, x)`.
4. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(R log R + P·H·log R), với H = 100.
- **Bộ nhớ:** O(R) cho các xô.

### Sau bài này bạn nên biết

- Bài toán 2D với **một chiều có miền rất nhỏ**: duyệt thẳng chiều đó, dùng tìm kiếm nhị phân cho chiều còn lại.
- "Đếm số phần tử `≥ x` trong mảng đã sắp" = độ dài trừ cận dưới; "`> x`" thì dùng cận trên. Nhầm hai loại là lỗi biên phổ biến.
- Khi cả hai chiều đều lớn, chuyển sang sắp xếp offline + cây Fenwick.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](#p0315): đếm trội bằng cây Fenwick, cách tổng quát.
- [1851. Minimum Interval to Include Each Query](17-sap-xep-heap-chia-de-tri.md#p1851): xử lý truy vấn offline với sắp xếp và hàng đợi ưu tiên.
- [2251. Number of Flowers in Full Bloom](#p2251): đếm bằng hai lần tìm kiếm nhị phân trên mảng đã sắp.
- [850. Rectangle Area II](#p0850): hình chữ nhật trên mặt phẳng, khó hơn nhiều.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Sorting)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Hash Table, Sorting)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Binary Search, Hash Table, Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Hash Table, Sorting)

---

## <a id="p2251"></a>2251. Number of Flowers in Full Bloom

**Độ khó:** Khó · **Tag:** Array, Hash Table, Binary Search, Sorting, Prefix Sum, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-flowers-in-full-bloom/) · [Lời giải 4 ngôn ngữ](../../hard/2251-number-of-flowers-in-full-bloom/) · **[▶ Xem hoạt hình](../../hard/2251-number-of-flowers-in-full-bloom/animation.html)**

### Bài toán hỏi gì

Mỗi bông hoa nở trong một đoạn thời gian (tính cả hai đầu). Mỗi người đến vào một thời điểm. Với từng người, cho biết lúc đó có bao nhiêu bông hoa đang nở.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `fullBloomFlowers(flowers: int[][], people: int[]) → int[]`

```text
flowers = [[1, 6], [3, 7], [9, 12], [4, 13]], people = [2, 3, 7, 11]
→ [1, 2, 2, 2]

flowers = [[1, 10], [3, 3]], people = [3, 3, 2]
→ [2, 2, 1]

flowers = [[5, 5]], people = [4, 5, 6]
→ [0, 1, 0]
```

### Giải thích ví dụ

Lúc 2 chỉ có hoa `[1, 6]` đang nở. Lúc 3 có `[1, 6]` và `[3, 7]`. Lúc 7 có `[3, 7]` (nở nốt ngày cuối) và `[4, 13]`. Lúc 11 có `[9, 12]` và `[4, 13]`. Vì vậy kết quả là `[1, 2, 2, 2]`.

### Giới hạn

- `1 ≤ flowers.length ≤ 5·10⁴`
- `flowers[i].length = 2`
- `1 ≤ start_i ≤ end_i ≤ 10⁹`
- `1 ≤ people.length ≤ 5·10⁴`
- `1 ≤ people[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi người duyệt mọi bông hoa, O(n·p) tới 2,5·10^9, không qua.
- **Mảng hiệu (sweep line):** đánh dấu `+1` tại `start`, `-1` tại `end + 1`, sắp xếp các sự kiện cùng thời điểm người đến rồi quét. Làm được, nhưng phải sắp xếp người và trả lại theo thứ tự gốc.
- **Nhận xét then chốt:** hoa nở tại `t` khi đã bắt đầu (`start ≤ t`) và chưa tàn (`end ≥ t`). Mọi bông đã tàn trước `t` (`end < t`) chắc chắn cũng đã bắt đầu trước `t`. Do đó:

  `số hoa nở tại t = #(start ≤ t) − #(end < t)`.

- Hai số đếm này **không cần biết start nào đi với end nào**. Vậy có thể tách thành hai mảng độc lập, sắp xếp riêng, và mỗi số đếm chỉ là một lần tìm kiếm nhị phân. Người được trả lời theo đúng thứ tự gốc, không cần sắp xếp người.
- Cẩn thận biên: `start ≤ t` dùng **cận trên** (vị trí đầu tiên `> t`); `end < t` dùng **cận dưới** (vị trí đầu tiên `≥ t`). Đó là cách mô tả đúng "đoạn đóng".

### Kiến thức cần có trước

- Tìm kiếm nhị phân cận dưới và cận trên, như [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034) và [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Mảng hiệu / quét đường thẳng trên các khoảng, như [1094. Car Pooling](#p1094).
- Đếm bằng phép trừ: "đang hoạt động = đã bắt đầu − đã kết thúc".

### Ý tưởng và sơ đồ

Ví dụ `flowers = [[1,6],[3,7],[9,12],[4,13]]`, `people = [2,3,7,11]`.
`starts = [1,3,4,9]`, `ends = [6,7,12,13]`.

```mermaid
flowchart TD
    P2["t = 2"] --> A2["start ≤ 2: 1<br/>end < 2: 0"] --> R2(["1"])
    P3["t = 3"] --> A3["start ≤ 3: 2<br/>end < 3: 0"] --> R3(["2"])
    P7["t = 7"] --> A7["start ≤ 7: 3<br/>end < 7: 1"] --> R7(["2"])
    P11["t = 11"] --> A11["start ≤ 11: 4<br/>end < 11: 2"] --> R11(["2"])
```

Tại sao tách được hai mảng:

```mermaid
flowchart LR
    F["mọi bông hoa"] --> S["đã bắt đầu<br/>start ≤ t"]
    S --> E["trong đó đã tàn<br/>end < t"]
    S --> B["còn lại: đang nở"]
    E -. "trừ đi" .-> B
```

### Các bước giải

1. Tách `starts` và `ends` thành hai mảng, sắp xếp cả hai.
2. Với mỗi thời điểm `t`:
   - `a` = cận trên của `t` trong `starts` (số start `≤ t`);
   - `b` = cận dưới của `t` trong `ends` (số end `< t`);
   - kết quả là `a − b`.
3. Trả về kết quả theo thứ tự người ban đầu.

### Độ phức tạp

- **Thời gian:** O((n + p) log n): sắp xếp hai mảng và hai lần tìm kiếm nhị phân cho mỗi người.
- **Bộ nhớ:** O(n) cho hai mảng đã sắp (không kể đầu ra).

### Sau bài này bạn nên biết

- Số khoảng chứa một điểm = số khoảng đã mở − số khoảng đã đóng; hai tập đầu mút **sắp xếp độc lập** được.
- Phân biệt cận dưới và cận trên để xử lý đúng đoạn đóng `[start, end]`.
- Khi truy vấn chỉ cần một con số đếm, tìm kiếm nhị phân trên mảng đã sắp thường gọn hơn quét đường thẳng offline.

### Bài nâng cao gợi ý

- [1094. Car Pooling](#p1094): mảng hiệu trên các khoảng thời gian.
- [1851. Minimum Interval to Include Each Query](17-sap-xep-heap-chia-de-tri.md#p1851): truy vấn điểm trên khoảng, cần thêm hàng đợi ưu tiên.
- [732. My Calendar III](#p0732): số khoảng chồng nhau lớn nhất khi thêm dần khoảng.
- [2250. Count Number of Rectangles Containing Each Point](#p2250): đếm bằng tìm kiếm nhị phân trên dữ liệu đã nhóm.

### Bài liên quan (cùng tag)

- [2713. Maximum Strictly Increasing Cells in a Matrix](14-do-thi-bfs-dfs.md#p2713) (Array, Binary Search, Hash Table, Ordered Set, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Sorting)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Ordered Set, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Ordered Set, Prefix Sum)

---

## <a id="p2256"></a>2256. Minimum Average Difference

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-average-difference/) · [Lời giải 4 ngôn ngữ](../../medium/2256-minimum-average-difference/) · **[▶ Xem hoạt hình](../../medium/2256-minimum-average-difference/animation.html)**

### Bài toán hỏi gì

Với mỗi vị trí cắt `i`, ta so sánh trung bình (làm tròn xuống) của phần đầu `nums[0..i]` với trung bình của phần còn lại (phần còn lại rỗng thì coi trung bình là 0). Cần tìm chỉ số nhỏ nhất mà độ chênh giữa hai trung bình này nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumAverageDifference(nums: int[]) → int`

```text
nums = [2, 5, 3, 9, 5, 3]
→ 3

nums = [0]
→ 0

nums = [4, 2, 0]
→ 2
```

### Giải thích ví dụ

Cắt ở chỉ số 3: phần đầu có tổng `2 + 5 + 3 + 9 = 19`, trung bình `19 / 4` làm tròn xuống là 4; phần sau có tổng `5 + 3 = 8`, trung bình 4. Độ chênh là 0. Các chỉ số trước đó đều chênh ít nhất 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, cộng lại phần đầu và phần sau từ đầu. Mỗi lần mất O(n), tổng O(n²), quá chậm với n tới 10^5.
- **Câu hỏi then chốt:** một trung bình chỉ cần **tổng** và **số phần tử**. Số phần tử thì biết ngay (`i + 1` và `n - i - 1`). Còn tổng? Tổng phần đầu tăng dần khi `i` tăng, chỉ cần cộng thêm một số; tổng phần sau là `total - prefix`.
- Vậy chỉ cần **một biến tổng tiền tố chạy** cùng với tổng toàn mảng là có mọi thứ trong O(1) cho mỗi `i`. Không cần cả mảng tiền tố.
- Hai chi tiết dễ sai: phần sau rỗng ở chỉ số cuối (không được chia cho 0), và khi hoà thì giữ chỉ số **nhỏ hơn**, tức chỉ cập nhật khi chênh lệch **nhỏ hơn hẳn**.

### Kiến thức cần có trước

- Tổng tiền tố: tổng một đoạn bằng hiệu hai tổng tiền tố, xem [303. Range Sum Query - Immutable](#p0303).
- Phép chia nguyên làm tròn xuống trong từng ngôn ngữ (ở đây mọi số không âm nên không lo chia số âm).
- Tràn số: tổng có thể tới 10^10, C# phải dùng `long`.

### Ý tưởng và sơ đồ

Mỗi vị trí cắt chia mảng thành hai phần; phần trái lấy từ tổng chạy, phần phải lấy bằng phép trừ:

```mermaid
flowchart LR
    T["total = tổng cả mảng"] --> P["prefix += nums[i]"]
    P --> L["trái = prefix / (i + 1)"]
    P --> R{"i là chỉ số cuối?"}
    R -- "Có" --> R0["phải = 0"]
    R -- "Không" --> R1["phải = (total - prefix) / (n - i - 1)"]
    L --> D["diff = |trái - phải|"]
    R0 --> D
    R1 --> D
    D --> U{"diff < best?"}
    U -- "Có" --> S["best = diff, ans = i"]
```

Lần vết với `nums = [2, 5, 3, 9, 5, 3]`, `total = 27`:

```mermaid
flowchart TD
    A["i = 0: 2/1 = 2, 25/5 = 5, chênh 3"] --> B["i = 1: 7/2 = 3, 20/4 = 5, chênh 2"]
    B --> C["i = 2: 10/3 = 3, 17/3 = 5, chênh 2"]
    C --> D["i = 3: 19/4 = 4, 8/2 = 4, chênh 0"]
    D --> E["i = 4: 24/5 = 4, 3/1 = 3, chênh 1"]
    E --> F["i = 5: 27/6 = 4, rỗng = 0, chênh 4"]
    F --> G(["Đáp án: chỉ số 3"])
```

### Các bước giải

1. Tính `total` của cả mảng.
2. Duyệt `i` từ 0 đến `n - 1`, cộng `nums[i]` vào `prefix`.
3. Tính trung bình trái `prefix / (i + 1)` và trung bình phải `(total - prefix) / (n - i - 1)` (hoặc 0 ở chỉ số cuối).
4. Nếu chênh lệch nhỏ hơn hẳn kết quả tốt nhất hiện có thì ghi nhận `i`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt tính tổng, một lượt duyệt.
- **Bộ nhớ:** O(1): chỉ vài biến.

### Sau bài này bạn nên biết

- Mẫu **"tổng trái chạy, tổng phải = total - trái"** giải gọn mọi bài so sánh hai phía của một điểm cắt, không cần mảng tiền tố riêng.
- Luôn kiểm tra trường hợp một phía **rỗng** trước khi chia.
- Quy tắc hoà ("chỉ số nhỏ nhất") quyết định dùng `<` hay `<=`.

### Bài nâng cao gợi ý

- [724. Find Pivot Index](#p0724): cũng so sánh tổng hai phía của một điểm, cùng mẫu tổng chạy.
- [2270. Number of Ways to Split Array](#p2270): đếm điểm cắt thoả điều kiện tổng trái và tổng phải.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): ý tưởng "trái nhân phải" thay cho tổng, với hai lượt quét.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2270"></a>2270. Number of Ways to Split Array

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-split-array/) · [Lời giải 4 ngôn ngữ](../../medium/2270-number-of-ways-to-split-array/) · **[▶ Xem hoạt hình](../../medium/2270-number-of-ways-to-split-array/animation.html)**

### Bài toán hỏi gì

Đếm số vị trí cắt chia mảng thành phần trái và phần phải đều khác rỗng, sao cho tổng phần trái lớn hơn hoặc bằng tổng phần phải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `waysToSplitArray(nums: int[]) → int`

```text
nums = [10, 4, -8, 7]
→ 2

nums = [2, 3, 1, 0]
→ 2

nums = [1, 1]
→ 1
```

### Giải thích ví dụ

Cắt sau số đầu: `10` so với `4 - 8 + 7 = 3`, đạt. Cắt sau số thứ hai: `14` so với `-8 + 7 = -1`, đạt. Cắt sau số thứ ba: `10 + 4 - 8 = 6` so với `7`, không đạt. Vậy có 2 vị trí.

### Giới hạn

- `2 ≤ nums.length ≤ 10⁵`
- `-10⁵ ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí cắt, cộng lại hai phần: O(n) cho mỗi vị trí, tổng O(n²). Với n = 10^5 là quá chậm.
- **Quan sát:** hai phần luôn ghép lại thành cả mảng, nên `tổng phải = tổng toàn bộ - tổng trái`. Chỉ cần biết tổng toàn bộ một lần, rồi vừa đi vừa cộng dồn tổng trái.
- Đây là ứng dụng đơn giản nhất của **tổng tiền tố**: không cần lưu cả mảng tiền tố, chỉ cần một biến chạy.
- Hai bẫy: vị trí cắt cuối cùng là `n - 2` (phần phải phải còn ít nhất một phần tử), và tổng có thể tới 10^10, vượt kiểu `int` 32 bit.

### Kiến thức cần có trước

- Tổng tiền tố và cách tính tổng một đoạn từ tổng tiền tố ([303. Range Sum Query - Immutable](#p0303)).
- Kiểu số nguyên 64 bit (`long` trong C#).

### Ý tưởng và sơ đồ

Với `nums = [10, 4, -8, 7]`, tổng toàn bộ là 13:

```mermaid
flowchart LR
    T["total = 13"] --> C0["cắt sau i = 0<br/>trái 10, phải 3<br/>10 ≥ 3: đếm"]
    C0 --> C1["cắt sau i = 1<br/>trái 14, phải -1<br/>14 ≥ -1: đếm"]
    C1 --> C2["cắt sau i = 2<br/>trái 6, phải 7<br/>6 < 7: bỏ"]
    C2 --> R(["Trả về 2"])
```

Mối quan hệ giữa ba đại lượng:

```mermaid
flowchart TD
    A["Mảng nums"] --> L["left = nums[0] + ... + nums[i]"]
    A --> TOT["total = tổng toàn bộ"]
    L --> RT["right = total - left"]
    TOT --> RT
    RT --> Q{"left ≥ right?"}
    Q -- "Có" --> W["ways + 1"]
    Q -- "Không" --> N["bỏ qua"]
```

### Các bước giải

1. Tính `total`.
2. Duyệt `i` từ 0 đến `n - 2`, cộng `nums[i]` vào `left`.
3. Nếu `left >= total - left` thì tăng `ways`.
4. Trả về `ways`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một đại lượng là "phần còn lại", hãy suy ra nó từ tổng toàn bộ thay vì tính lại.
- Có thể viết `2 · left >= total` để chỉ còn một phép so sánh, nhưng nhớ rằng nhân đôi cũng cần 64 bit.
- Đọc kỹ điều kiện "khác rỗng" ở hai đầu để đặt đúng giới hạn vòng lặp.

### Bài nâng cao gợi ý

- [724. Find Pivot Index](#p0724): tìm vị trí mà tổng hai bên bằng nhau, cùng kỹ thuật tổng trái và tổng toàn bộ.
- [1991. Find the Middle Index in Array](#p1991): biến thể gần như giống hệt của bài trên.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): tiền tố và hậu tố, nhưng với phép nhân.
- [1712. Ways to Split Array Into Three Subarrays](#p1712): chia thành ba phần, cần thêm tìm kiếm nhị phân hoặc hai con trỏ trên tổng tiền tố.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2286"></a>2286. Booking Concert Tickets in Groups

**Độ khó:** Khó · **Tag:** Binary Search, Design, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/booking-concert-tickets-in-groups/) · [Lời giải 4 ngôn ngữ](../../hard/2286-booking-concert-tickets-in-groups/) · **[▶ Xem hoạt hình](../../hard/2286-booking-concert-tickets-in-groups/animation.html)**

### Bài toán hỏi gì

Thiết kế hệ thống bán vé cho khán phòng `n` hàng, mỗi hàng `m` ghế, mỗi hàng luôn được lấp từ ghế 0 trở đi. Yêu cầu `gather` cần `k` ghế liền nhau trong cùng một hàng có số hiệu không quá `maxRow`, chọn hàng thấp nhất có thể; yêu cầu `scatter` cần `k` ghế bất kỳ trong các hàng `0..maxRow`, lấy từ hàng và ghế thấp nhất, và chỉ thành công nếu đủ cả `k` ghế.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
BookMyShow(n: int, m: int)
gather(k: int, maxRow: int) → int[]
scatter(k: int, maxRow: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
BookMyShow(2, 5)
gather(4, 0) → [0, 0]
gather(2, 0) → []
scatter(5, 1) → true
scatter(5, 1) → false
```

### Giải thích ví dụ

`gather(4, 0)` lấy ghế 0 đến 3 của hàng 0. Hàng 0 chỉ còn 1 ghế nên `gather(2, 0)` thất bại, trả về `[]`. `scatter(5, 1)` lấy ghế còn lại của hàng 0 và 4 ghế đầu của hàng 1, đủ 5. Sau đó cả khán phòng chỉ còn 1 ghế nên lần `scatter(5, 1)` tiếp theo trả về `false`.

### Giới hạn

- `1 ≤ n ≤ 5·10⁴`
- `1 ≤ m, k ≤ 10⁹`
- `0 ≤ maxRow ≤ n - 1`
- Có tối đa `5·10⁴` lệnh gọi tính chung cho `gather` và `scatter`

### Cách nghĩ

- **Rút gọn trạng thái:** vì mỗi hàng được lấp từ trái sang, các ghế trống của một hàng luôn là một khối liền ở cuối. Vậy mỗi hàng chỉ cần một con số: `free[row]`, số ghế còn trống. Ghế đầu tiên còn trống là `m - free[row]`.
- **Ngây thơ:** `gather` quét từ hàng 0 tới `maxRow` tìm hàng có `free >= k`; `scatter` cộng `free` của các hàng `0..maxRow`. Mỗi lệnh O(n), với 5·10^4 hàng và 5·10^4 lệnh là khoảng 2,5·10^9 phép: quá chậm.
- **Nhận ra hai truy vấn trên đoạn tiền tố `[0, maxRow]`:**
  - `gather`: "hàng **đầu tiên** trong `[0, maxRow]` có `free >= k`". Đây là truy vấn "tìm vị trí đầu tiên có giá trị ≥ k", giải bằng **cây phân đoạn lưu max**: đi từ gốc xuống, nếu nửa trái có max đủ lớn (và nằm trong `maxRow`) thì rẽ trái, không thì rẽ phải.
  - `scatter`: "tổng `free` trên `[0, maxRow]`". Cùng cây đó lưu thêm **tổng** là trả lời được.
- **Thực hiện `scatter`:** khi đã biết đủ ghế, lấp từ hàng thấp nhất chưa đầy. Giữ một con trỏ `first` tới hàng đầu tiên chưa đầy; mỗi hàng bị lấp đầy chỉ một lần trong suốt quá trình, nên tổng số lần lặp của mọi lệnh `scatter` là O(n + số lệnh). Đây lại là một phân tích khấu hao.
- Vì sao không dùng cây Fenwick (BIT)? BIT trả lời tổng tiền tố rất gọn, nhưng truy vấn "max tiền tố + tìm vị trí đầu tiên" khi giá trị giảm thì cây phân đoạn tự nhiên hơn. Dùng một cây cho cả hai đại lượng giúp code thống nhất.
- **Tràn số:** tổng ghế trống có thể tới `n·m = 5·10^13`, vượt `int`; C# dùng `long` cho mảng tổng. Số `double` của JS vẫn biểu diễn chính xác giá trị này.

### Kiến thức cần có trước

- Cây phân đoạn: cập nhật điểm, truy vấn tổng đoạn, và kỹ thuật "đi xuống tìm vị trí đầu tiên thoả điều kiện".
- Tổng tiền tố có cập nhật: [307. Range Sum Query - Mutable](#p0307).
- Phân tích khấu hao với con trỏ chỉ tiến (giống [2276. Count Integers in Intervals](12-ma-tran-khoang-mo-phong.md#p2276)).

### Ý tưởng và sơ đồ

Cây phân đoạn với 4 hàng, `m = 5`, sau vài lệnh `free = [0, 3, 5, 1]`. Mỗi nút lưu (max, tổng):

```mermaid
flowchart TD
    R["Hàng 0..3<br/>max 5, tổng 9"] --> L["Hàng 0..1<br/>max 3, tổng 3"]
    R --> RR["Hàng 2..3<br/>max 5, tổng 6"]
    L --> A["Hàng 0: 0"]
    L --> B["Hàng 1: 3"]
    RR --> C["Hàng 2: 5"]
    RR --> D["Hàng 3: 1"]
```

`gather(k = 4, maxRow = 3)`: tại gốc, nửa trái có max 3 < 4 nên rẽ phải; ở nút hàng 2..3, nửa trái (hàng 2) có 5 ≥ 4: chọn hàng 2, ghế đầu tiên `5 - 5 = 0`. Trả về `[2, 0]`, rồi cập nhật `free[2] = 1`.

Luồng xử lý hai loại yêu cầu:

```mermaid
flowchart TD
    G["gather(k, maxRow)"] --> F{"Có hàng nào trong [0, maxRow]<br/>với free >= k?"}
    F -- "Không" --> E1(["Trả về rỗng"])
    F -- "Có: hàng thấp nhất r" --> U1["Ghế = m - free[r]<br/>free[r] -= k, cập nhật cây"] --> O1(["[r, ghế]"])
    S["scatter(k, maxRow)"] --> SUM{"Tổng free trên [0, maxRow] >= k?"}
    SUM -- "Không" --> O2(["false"])
    SUM -- "Có" --> LOOP["Lấy ghế từ hàng first<br/>hàng đầy thì first += 1<br/>lặp tới khi k = 0"] --> O3(["true"])
```

### Các bước giải

1. Khởi tạo `free[row] = m` cho mọi hàng, dựng cây phân đoạn lưu max và tổng của `free`, đặt `first = 0`.
2. `gather(k, maxRow)`: đi xuống cây tìm hàng nhỏ nhất `<= maxRow` có `free >= k`. Không có thì trả về rỗng; có thì ghi lại ghế `m - free[row]`, trừ `k`, cập nhật cây, trả về `[row, ghế]`.
3. `scatter(k, maxRow)`: nếu tổng `free` trên `[0, maxRow]` nhỏ hơn `k` thì trả về `false`. Ngược lại, lặp: lấy `min(k, free[first])` ghế ở hàng `first`, cập nhật cây, nếu hàng đầy thì tăng `first`; dừng khi `k = 0`, trả về `true`.

### Độ phức tạp

- **Thời gian:** `gather` O(log n); `scatter` O(log n) cộng O(log n) cho mỗi hàng nó lấp đầy, mà tổng cộng chỉ có tối đa `n` hàng bị lấp đầy.
- **Bộ nhớ:** O(n) cho cây và mảng `free`.

### Sau bài này bạn nên biết

- **Nén trạng thái** trước khi chọn cấu trúc dữ liệu: ở đây cả một hàng ghế thu gọn thành một số.
- Cây phân đoạn không chỉ trả lời tổng/max trên đoạn mà còn **tìm vị trí đầu tiên** thoả điều kiện trong O(log n) bằng cách đi xuống.
- Một nút có thể lưu **nhiều đại lượng** cùng lúc (max và tổng) để phục vụ nhiều loại truy vấn.
- Con trỏ chỉ tiến cho phân tích khấu hao, biến vòng lặp có vẻ dài thành tổng tuyến tính.
- Cẩn thận tràn số khi cộng dồn nhiều giá trị lớn.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): bài nhập môn cây phân đoạn / Fenwick với cập nhật điểm.
- [2276. Count Integers in Intervals](12-ma-tran-khoang-mo-phong.md#p2276): một bài thiết kế khác dựa trên đoạn và phân tích khấu hao.
- [715. Range Module](12-ma-tran-khoang-mo-phong.md#p0715): quản lý đoạn với thêm, xoá, truy vấn; có thể giải bằng cây phân đoạn động.
- [699. Falling Squares](#p0699): cây phân đoạn với cập nhật và truy vấn max trên đoạn.

### Bài liên quan (cùng tag)

- [1157. Online Majority Element In Subarray](#p1157) (Binary Indexed Tree, Binary Search, Design, Segment Tree)
- [2424. Longest Uploaded Prefix](15-thiet-ke-cau-truc-du-lieu.md#p2424) (Binary Indexed Tree, Binary Search, Design, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Binary Indexed Tree, Design, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Binary Indexed Tree, Binary Search, Segment Tree)
- [327. Count of Range Sum](#p0327) (Binary Indexed Tree, Binary Search, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Binary Indexed Tree, Binary Search, Segment Tree)

---

## <a id="p2381"></a>2381. Shifting Letters II

**Độ khó:** Trung bình · **Tag:** Array, String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/shifting-letters-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2381-shifting-letters-ii/) · **[▶ Xem hoạt hình](../../medium/2381-shifting-letters-ii/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ thường và một danh sách thao tác, mỗi thao tác dịch mọi chữ cái trong một đoạn chỉ số tiến hoặc lùi một bước trong bảng chữ cái (vòng tròn: sau `z` là `a`). Trả về chuỗi sau khi áp dụng tất cả thao tác.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shiftingLetters(s: string, shifts: int[][]) → string`

```text
s = "abc", shifts = [[0, 1, 0], [1, 2, 1], [0, 2, 1]]
→ "ace"

s = "dztz", shifts = [[0, 0, 0], [1, 1, 1]]
→ "catz"

s = "a", shifts = [[0, 0, 0]]
→ "z"
```

### Giải thích ví dụ

Thao tác đầu lùi hai chữ `a`, `b` một bước, được `"zac"`. Thao tác thứ hai tiến hai chữ cuối, được `"zbd"`. Thao tác thứ ba tiến cả chuỗi, chữ `z` vòng lại thành `a`, kết quả là `"ace"`.

### Giới hạn

- `1 ≤ s.length, shifts.length ≤ 5·10⁴`
- `shifts[i].length = 3`
- `0 ≤ start_i ≤ end_i < s.length`
- `0 ≤ direction_i ≤ 1`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** với mỗi thao tác, duyệt cả đoạn và dịch từng ký tự: O(n·m), tới 2,5·10⁹ phép khi cả hai cỡ 5·10⁴. Quá chậm.
- **Quan sát:** các thao tác **cộng dồn và giao hoán** được: kết quả ở vị trí `i` chỉ phụ thuộc **tổng số bước dịch** đi qua `i`, không phụ thuộc thứ tự. Vậy chỉ cần biết tổng dịch của từng vị trí.
- **Câu hỏi then chốt:** làm sao cộng một hằng số vào cả một đoạn trong O(1)? Đó chính là **mảng hiệu (difference array)**: cộng `delta` ở `start`, trừ `delta` ở `end + 1`. Tổng tiền tố của mảng hiệu cho ra giá trị thật ở từng vị trí.
- Cuối cùng lấy modulo 26. Chú ý tổng có thể âm (dịch lùi nhiều), nên phải chuẩn hóa về đoạn 0..25: trong JS/TS/C# phép `%` giữ dấu âm, cần `((x % 26) + 26) % 26`; Python thì `%` đã trả về số không âm.

### Kiến thức cần có trước

- Tổng tiền tố, như ở [303. Range Sum Query - Immutable](#p0303).
- Mảng hiệu: phép toán ngược của tổng tiền tố.
- Số học modulo với số âm.

### Ý tưởng và sơ đồ

Ví dụ `s = "abc"`, thao tác `[0,1,lùi]`, `[1,2,tiến]`, `[0,2,tiến]`:

```mermaid
flowchart TD
    O1["[0,1] lùi: diff[0] −1, diff[2] +1"] --> O2["[1,2] tiến: diff[1] +1, diff[3] −1"]
    O2 --> O3["[0,2] tiến: diff[0] +1, diff[3] −1"]
    O3 --> D["diff = [0, 1, 1, −2]"]
    D --> P["Tổng tiền tố: [0, 1, 2]"]
    P --> R(["a+0 = a, b+1 = c, c+2 = e<br/>kết quả 'ace'"])
```

Vì sao mảng hiệu đúng: khi chạy tổng tiền tố từ trái sang, `+delta` ở `start` "bật" phần cộng thêm, và `−delta` ở `end + 1` "tắt" nó, nên chỉ các vị trí trong `[start, end]` nhận `delta`.

```mermaid
flowchart LR
    A["vị trí < start<br/>chưa nhận"] --> B["start..end<br/>nhận delta"] --> C["> end<br/>+delta − delta = 0"]
```

### Các bước giải

1. Tạo `diff` độ dài `n + 1`, toàn 0.
2. Với mỗi thao tác `[start, end, direction]`: `delta = +1` nếu tiến, `−1` nếu lùi; `diff[start] += delta`, `diff[end + 1] −= delta`.
3. Duyệt `i` từ 0 đến `n − 1` với biến cộng dồn `run += diff[i]`; ký tự mới là `(s[i] − 'a' + run) mod 26` (chuẩn hóa không âm).
4. Ghép lại thành chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(n + m): mỗi thao tác O(1), một lượt tổng tiền tố.
- **Bộ nhớ:** O(n) cho mảng hiệu và chuỗi kết quả.

### Sau bài này bạn nên biết

- **Nhiều cập nhật đoạn, một lần đọc cuối** là tín hiệu của mảng hiệu. Nếu phải đọc xen giữa các cập nhật thì cần cây Fenwick hoặc cây phân đoạn.
- Mảng hiệu cần thêm một ô (`n + 1`) để ghi `end + 1` mà không tràn chỉ số.
- Modulo của số âm khác nhau giữa các ngôn ngữ; luôn chuẩn hóa khi có thể âm.

### Bài nâng cao gợi ý

- [848. Shifting Letters](#p0848): bản đầu tiên, mỗi thao tác là một tiền tố, giải bằng tổng hậu tố.
- [1109. Corporate Flight Bookings](#p1109): mảng hiệu thuần túy trên các đoạn đặt chỗ.
- [1094. Car Pooling](#p1094): mảng hiệu theo thời gian để kiểm tra sức chứa.
- [2406. Divide Intervals Into Minimum Number of Groups](17-sap-xep-heap-chia-de-tri.md#p2406): dùng mảng hiệu (quét sự kiện) để tìm số đoạn chồng nhau nhiều nhất.

### Bài liên quan (cùng tag)

- [848. Shifting Letters](#p0848) (Array, Prefix Sum, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Prefix Sum, String)
- [1769. Minimum Number of Operations to Move All Balls to Each Box](#p1769) (Array, Prefix Sum, String)
- [2055. Plates Between Candles](#p2055) (Array, Prefix Sum, String)
- [2391. Minimum Amount of Time to Collect Garbage](#p2391) (Array, Prefix Sum, String)
- [2559. Count Vowel Strings in Ranges](#p2559) (Array, Prefix Sum, String)

---

## <a id="p2382"></a>2382. Maximum Segment Sum After Removals

**Độ khó:** Khó · **Tag:** Array, Union-Find, Prefix Sum, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-segment-sum-after-removals/) · [Lời giải 4 ngôn ngữ](../../hard/2382-maximum-segment-sum-after-removals/) · **[▶ Xem hoạt hình](../../hard/2382-maximum-segment-sum-after-removals/animation.html)**

### Bài toán hỏi gì

Cho một mảng số **dương** và một thứ tự xóa các vị trí. Sau mỗi lần xóa, các vị trí còn lại tạo thành những đoạn liên tiếp; cần báo **tổng lớn nhất** của một đoạn như vậy (bằng 0 khi không còn gì).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumSegmentSum(nums: int[], removeQueries: int[]) → int[]`

```text
nums = [1, 2, 5, 6, 1], removeQueries = [0, 3, 2, 4, 1]
→ [14, 7, 2, 2, 0]

nums = [3, 2, 11, 1], removeQueries = [3, 2, 1, 0]
→ [16, 5, 3, 0]

nums = [5], removeQueries = [0]
→ [0]
```

### Giải thích ví dụ

Xóa vị trí 0 còn đoạn `[2, 5, 6, 1]` tổng 14. Xóa vị trí 3 (số 6) còn `[2, 5]` và `[1]`, lớn nhất là 7. Xóa vị trí 2 còn `[2]` và `[1]`, lớn nhất 2; xóa vị trí 4 vẫn còn `[2]`; xóa nốt vị trí 1 thì không còn gì nên là 0.

### Giới hạn

- `n = nums.length = removeQueries.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `0 ≤ removeQueries[i] < n`
- Các giá trị trong `removeQueries` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** sau mỗi lần xóa, quét lại cả mảng để tính tổng các đoạn: O(n²), quá chậm với n = 10⁵.
- **Hướng xuôi:** xóa một vị trí **chia** một đoạn thành hai. Muốn biết đoạn lớn nhất sau khi chia, ta cần một cấu trúc có thứ tự: tập các điểm đã xóa (để tìm hai đầu đoạn) cộng một multiset tổng các đoạn (để xóa tổng cũ, thêm hai tổng mới, lấy max). Làm được, nhưng phức tạp.
- **Câu hỏi then chốt:** nếu **chạy ngược thời gian** thì sao? Xóa trở thành **thêm lại**, và thêm một vị trí chỉ có thể **gộp** nó với đoạn bên trái và đoạn bên phải. Gộp là việc sở trường của **Union-Find (DSU)**: mỗi gốc lưu tổng của đoạn mình.
- **Điểm tinh tế thứ hai:** vì mọi số đều dương, khi thêm vị trí vào thì tổng các đoạn chỉ **tăng**. Tổng lớn nhất toàn cục vì vậy không bao giờ giảm theo chiều ngược, nên chỉ cần **một biến `best`** thay vì một multiset.
- **Ghép đáp án:** đáp án cho lần xóa thứ `i` là trạng thái sau khi đã xóa `i + 1` vị trí đầu. Khi chạy ngược, đó chính là giá trị `best` **ngay trước khi** thêm lại `removeQueries[i]`.

### Kiến thức cần có trước

- Union-Find với nén đường đi, như ở [547. Number of Provinces](14-do-thi-bfs-dfs.md#p0547).
- Kỹ thuật "xử lý ngoại tuyến theo thứ tự ngược" để biến thao tác xóa thành thao tác thêm.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 5, 6, 1]`, thứ tự xóa `[0, 3, 2, 4, 1]`. Chạy ngược:

```mermaid
flowchart TD
    S["Bắt đầu: mảng trống, best = 0"] --> A["i = 4: ghi ans[4] = 0<br/>thêm vị trí 1 (giá trị 2)<br/>best = 2"]
    A --> B["i = 3: ghi ans[3] = 2<br/>thêm vị trí 4 (1), không có hàng xóm<br/>best = 2"]
    B --> C["i = 2: ghi ans[2] = 2<br/>thêm vị trí 2 (5), gộp với vị trí 1<br/>đoạn [1..2] = 7, best = 7"]
    C --> D["i = 1: ghi ans[1] = 7<br/>thêm vị trí 3 (6), gộp hai bên<br/>đoạn [1..4] = 14, best = 14"]
    D --> E["i = 0: ghi ans[0] = 14<br/>thêm vị trí 0"]
    E --> R(["ans = [14, 7, 2, 2, 0]"])
```

Mỗi lần thêm lại vị trí `p`:

```mermaid
flowchart TD
    P["Kích hoạt p, sum[p] = nums[p]"] --> L{"p − 1 đang hoạt động?"}
    L -- "Có" --> UL["union(p − 1, p), cộng tổng vào gốc"] --> RQ
    L -- "Không" --> RQ{"p + 1 đang hoạt động?"}
    RQ -- "Có" --> UR["union với p + 1"] --> B
    RQ -- "Không" --> B["best = max(best, sum[gốc của p])"]
```

### Các bước giải

1. Khởi tạo DSU `n` phần tử, mảng `active` toàn `false`, `best = 0`.
2. Duyệt `i` từ `n − 1` về 0: gán `answer[i] = best`.
3. Kích hoạt `p = removeQueries[i]` với tổng `nums[p]`; nếu hàng xóm trái/phải đang hoạt động thì hợp nhất, cộng tổng vào gốc mới.
4. Cập nhật `best` bằng tổng của đoạn chứa `p`.
5. Trả về `answer`. Dùng số nguyên 64 bit vì tổng có thể tới 10¹⁴.

### Độ phức tạp

- **Thời gian:** O(n·α(n)), gần như tuyến tính.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- **Xóa khó, thêm dễ:** khi tất cả truy vấn biết trước, đảo ngược thứ tự để biến "chia" thành "gộp" và dùng DSU.
- DSU có thể mang **dữ liệu kèm theo gốc** (tổng, kích thước, min, max); nhớ cộng dữ liệu khi hợp nhất.
- Tính đơn điệu (số dương nên tổng chỉ tăng) cho phép thay cấu trúc phức tạp bằng một biến max. Nếu có số âm, lập luận này hỏng.
- Cẩn thận lệch chỉ số khi ghép đáp án: ghi `best` **trước** khi thêm lại.

### Bài nâng cao gợi ý

- [1970. Last Day Where You Can Still Cross](14-do-thi-bfs-dfs.md#p1970): đảo ngược thời gian, thêm ô đất và dùng DSU để kiểm tra kết nối.
- [1562. Find Latest Group of Size M](12-ma-tran-khoang-mo-phong.md#p1562): thêm dần từng vị trí, gộp đoạn liền kề và theo dõi độ dài.
- [2421. Number of Good Paths](14-do-thi-bfs-dfs.md#p2421): thêm đỉnh theo thứ tự giá trị và gộp bằng DSU.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): đoạn liên tiếp dài nhất, cũng có thể giải bằng DSU gộp các số kề nhau.

### Bài liên quan (cùng tag)

- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Ordered Set, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Ordered Set, Prefix Sum)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Ordered Set, Prefix Sum)
- [2251. Number of Flowers in Full Bloom](#p2251) (Array, Ordered Set, Prefix Sum)
- [2612. Minimum Reverse Operations](14-do-thi-bfs-dfs.md#p2612) (Array, Ordered Set, Union-Find)
- [3607. Power Grid Maintenance](14-do-thi-bfs-dfs.md#p3607) (Array, Ordered Set, Union-Find)

---

## <a id="p2391"></a>2391. Minimum Amount of Time to Collect Garbage

**Độ khó:** Trung bình · **Tag:** Array, String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/) · [Lời giải 4 ngôn ngữ](../../medium/2391-minimum-amount-of-time-to-collect-garbage/) · **[▶ Xem hoạt hình](../../medium/2391-minimum-amount-of-time-to-collect-garbage/animation.html)**

### Bài toán hỏi gì

Các căn nhà xếp thành một hàng, mỗi nhà có một số đơn vị rác kim loại (`M`), giấy (`P`) và thủy tinh (`G`). Có ba xe rác, mỗi xe chỉ gom một loại, cùng xuất phát từ nhà đầu tiên và chỉ đi về phía trước. Gom một đơn vị rác mất 1 phút, đi giữa hai nhà kề nhau mất thời gian cho trong mảng `travel`. Tính tổng số phút cả ba xe cần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `garbageCollection(garbage: string[], travel: int[]) → int`

```text
garbage = ["G", "P", "GP", "GG"], travel = [2, 4, 3]
→ 21

garbage = ["MMM", "PGM", "GP"], travel = [3, 10]
→ 37

garbage = ["G", "G"], travel = [100]
→ 102
```

### Giải thích ví dụ

Xe thủy tinh gom `1 + 1 + 2 = 4` đơn vị và phải đi tới nhà cuối, mất `4 + (2 + 4 + 3) = 13` phút. Xe giấy gom 2 đơn vị và chỉ cần đi tới nhà thứ ba, mất `2 + (2 + 4) = 8` phút. Không có rác kim loại nên xe kim loại không tốn phút nào, tổng là `13 + 8 = 21`.

### Giới hạn

- `2 ≤ garbage.length ≤ 10⁵`
- `garbage[i]` chỉ gồm các chữ cái `'M'`, `'P'` và `'G'`
- `0 ≤ garbage[i].length ≤ 10`
- `travel.length = garbage.length - 1`
- `1 ≤ travel[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng xe: với mỗi loại rác, đi từng nhà, gom, cộng thời gian đi đường. Cách này đúng và cũng chỉ O(3·n), nhưng dễ mắc lỗi "xe đi thừa" tới cuối hàng dù phía sau không còn rác loại đó.
- **Tách bài toán làm hai phần độc lập:**
  - **Thời gian gom:** mỗi đơn vị rác tốn đúng 1 phút, bất kể xe nào gom hay đi đường ra sao. Vậy tổng thời gian gom = **tổng số ký tự** của mọi chuỗi.
  - **Thời gian đi đường:** xe loại `X` phải đi tới **nhà cuối cùng có rác loại `X`**, không cần đi xa hơn, và không thể bỏ qua đoạn nào trước đó. Vậy chi phí đi = tổng `travel` từ nhà 0 tới nhà đó.
- "Tổng `travel` từ đầu tới vị trí `i`" là **tổng tiền tố**: tính một lần, tra O(1) cho cả ba xe.
- Đây là bài học về **phân rã chi phí**: thay vì mô phỏng toàn bộ quá trình, hãy hỏi mỗi thành phần chi phí phụ thuộc vào điều gì.

### Kiến thức cần có trước

- Tổng tiền tố: `prefix[i] = travel[0] + ... + travel[i-1]`.
- Duyệt chuỗi và ghi nhớ vị trí xuất hiện cuối cùng của mỗi ký tự.

### Ý tưởng và sơ đồ

Ví dụ `garbage = ["G", "P", "GP", "GG"]`, `travel = [2, 4, 3]`. Tổng tiền tố đường đi: `[0, 2, 6, 9]`.

```mermaid
flowchart TD
    G["Tổng ký tự = 1 + 1 + 2 + 2 = 6<br/>(thời gian gom)"]
    L["Nhà cuối có rác:<br/>G → 3, P → 2, M → 0"]
    P["prefix = [0, 2, 6, 9]"]
    L --> T["Đi đường: G 9 + P 6 + M 0 = 15"]
    P --> T
    G --> S(["Tổng = 6 + 15 = 21"])
    T --> S
```

Hành trình của từng xe chỉ kéo dài tới nhà cuối có loại rác của nó:

```mermaid
flowchart LR
    H0["Nhà 0<br/>G"] -- "2" --> H1["Nhà 1<br/>P"]
    H1 -- "4" --> H2["Nhà 2<br/>G, P"]
    H2 -- "3" --> H3["Nhà 3<br/>G, G"]
    H2 -.- PS(["Xe P dừng ở nhà 2"])
    H3 -.- GS(["Xe G dừng ở nhà 3"])
    H0 -.- MS(["Xe M không cần đi"])
```

### Các bước giải

1. Duyệt các nhà: cộng độ dài chuỗi vào đáp án, đồng thời ghi `last[loại] = i` cho mỗi ký tự gặp được (mặc định 0).
2. Dựng tổng tiền tố `prefix` của `travel`, với `prefix[0] = 0`.
3. Cộng `prefix[last['M']] + prefix[last['P']] + prefix[last['G']]` vào đáp án.

### Độ phức tạp

- **Thời gian:** O(n + tổng độ dài các chuỗi).
- **Bộ nhớ:** O(n) cho tổng tiền tố (có thể giảm về O(1) bằng cách cộng dồn `travel` khi duyệt).

### Sau bài này bạn nên biết

- **Phân rã chi phí** thành các phần độc lập thường biến một bài mô phỏng thành vài phép cộng.
- Mẫu "**đi tới vị trí cuối cùng cần thiết**": ghi nhớ lần xuất hiện cuối thay vì mô phỏng từng bước.
- Tổng tiền tố cho phép hỏi "tổng đoạn đầu tới `i`" trong O(1).
- Cẩn thận chỉ số: `travel` có `n − 1` phần tử, `travel[i]` là đoạn giữa nhà `i` và `i + 1`, nên `prefix[i + 1] = prefix[i] + travel[i]`.

### Bài nâng cao gợi ý

- [1480. Running Sum of 1d Array](01-mang-va-bang-bam.md#p1480): bài khởi động về tổng tiền tố.
- [134. Gas Station](11-tham-lam.md#p0134): tổng tiền tố trên đường đi vòng tròn, quyết định điểm xuất phát.
- [2483. Minimum Penalty for a Shop](#p2483): tách chi phí thành hai phía và dùng tổng tiền tố để thử mọi điểm cắt.

### Bài liên quan (cùng tag)

- [848. Shifting Letters](#p0848) (Array, Prefix Sum, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Prefix Sum, String)
- [1769. Minimum Number of Operations to Move All Balls to Each Box](#p1769) (Array, Prefix Sum, String)
- [2055. Plates Between Candles](#p2055) (Array, Prefix Sum, String)
- [2381. Shifting Letters II](#p2381) (Array, Prefix Sum, String)
- [2559. Count Vowel Strings in Ranges](#p2559) (Array, Prefix Sum, String)

---

## <a id="p2407"></a>2407. Longest Increasing Subsequence II

**Độ khó:** Khó · **Tag:** Array, Divide and Conquer, Dynamic Programming, Binary Indexed Tree, Segment Tree, Queue, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-increasing-subsequence-ii/) · [Lời giải 4 ngôn ngữ](../../hard/2407-longest-increasing-subsequence-ii/) · **[▶ Xem hoạt hình](../../hard/2407-longest-increasing-subsequence-ii/animation.html)**

### Bài toán hỏi gì

Tìm độ dài dãy con **tăng chặt** dài nhất, với ràng buộc thêm: hai phần tử liền nhau trong dãy con chênh nhau **không quá `k`**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lengthOfLIS(nums: int[], k: int) → int`

```text
nums = [4, 2, 1, 4, 3, 4, 5, 8, 15], k = 3
→ 5

nums = [7, 4, 5, 1, 8, 12, 4, 7], k = 5
→ 4

nums = [1, 5], k = 1
→ 1
```

### Giải thích ví dụ

Dãy con `[1, 3, 4, 5, 8]` tăng chặt và các bước chênh nhau 2, 1, 1, 3, đều không quá 3, nên có độ dài 5. Không nối thêm 15 được vì `15 - 8 = 7` vượt quá `k`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i], k ≤ 10⁵`

### Cách nghĩ

- **Quy hoạch động cổ điển:** `dp[i]` = độ dài dãy tốt nhất kết thúc tại `i`, lấy max qua mọi `j < i` với `nums[i] - k ≤ nums[j] < nums[i]`. Đúng, nhưng O(n²) với n = 10⁵ là quá chậm.
- **Mẹo LIS bằng tìm kiếm nhị phân** (mảng `tails` của [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300)) không dùng được nữa: nó chỉ giữ phần tử cuối nhỏ nhất cho mỗi độ dài, mà ràng buộc `k` có thể khiến phần tử cuối nhỏ nhất lại quá xa so với giá trị mới.
- **Đổi chỉ mục của DP: từ vị trí sang giá trị.** Gọi `best[v]` = độ dài dãy dài nhất đã thấy kết thúc bằng giá trị `v`. Khi gặp `v`, phần tử đứng trước phải có giá trị trong `[v - k, v - 1]`. Vậy `best[v] = 1 + max(best[v-k .. v-1])`.
- Điều kiện "đứng trước theo vị trí" được bảo đảm tự động vì ta xử lý mảng từ trái sang phải: lúc xét `v`, bảng chỉ chứa các phần tử đứng trước.
- Mỗi bước cần **truy vấn max trên một đoạn giá trị** rồi **cập nhật một điểm**. Đây đúng là việc của **cây phân đoạn (segment tree)**: cả hai thao tác O(log M), với M là giá trị lớn nhất.

### Kiến thức cần có trước

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): dạng DP gốc O(n²) và O(n log n).
- Cây phân đoạn cho truy vấn max trên đoạn và cập nhật điểm (bản lặp, không đệ quy).
- Ý tưởng DP "theo giá trị" thay vì "theo vị trí".

### Ý tưởng và sơ đồ

Mỗi phần tử tạo ra một truy vấn và một cập nhật:

```mermaid
flowchart LR
    V["Đọc v"] --> Q["Truy vấn max trên<br/>giá trị [v - k, v - 1]"]
    Q --> C["cur = max + 1"]
    C --> U["Cập nhật lá v:<br/>best[v] = max(best[v], cur)"]
    U --> A["Cập nhật đáp án"]
```

Vết chạy với `nums = [4, 2, 1, 4, 3, 4, 5, 8, 15]`, `k = 3`:

```mermaid
flowchart TD
    A["4: đoạn [1,3] trống → best[4] = 1"] --> B["2: → best[2] = 1"]
    B --> C["1: → best[1] = 1"]
    C --> D["4: max [1,3] = 1 → best[4] = 2"]
    D --> E["3: max [0,2] = 1 → best[3] = 2"]
    E --> F["4: max [1,3] = 2 → best[4] = 3"]
    F --> G["5: max [2,4] = 3 → best[5] = 4"]
    G --> H["8: max [5,7] = 4 → best[8] = 5"]
    H --> I["15: max [12,14] = 0 → best[15] = 1"]
    I --> R(["Đáp án 5: 1, 3, 4, 5, 8"])
```

Chú ý bước `8`: phần tử trước nó phải trong `[5, 7]`, nên chỉ có `5` là hợp lệ; dãy `1, 3, 4, 5, 8` thỏa mọi bước nhảy ≤ 3.

### Các bước giải

1. Dựng cây phân đoạn max trên các giá trị `0..max(nums)`, mọi lá bằng 0.
2. Với mỗi `v` theo thứ tự: `cur = 1 + query(max(0, v - k), v - 1)`.
3. Nếu `cur` lớn hơn giá trị ở lá `v`, gán và cập nhật các nút tổ tiên.
4. Ghi nhận `cur` lớn nhất làm đáp án.

### Độ phức tạp

- **Thời gian:** O(n log M), mỗi phần tử một truy vấn và một cập nhật.
- **Bộ nhớ:** O(M) cho cây phân đoạn.

### Sau bài này bạn nên biết

- Khi chuyển trạng thái DP là "max trên một **dải giá trị**", hãy đổi chỉ mục sang giá trị và dùng cấu trúc truy vấn đoạn.
- Cây phân đoạn bản lặp (mảng kích thước 2·size) ngắn gọn và nhanh hơn bản đệ quy.
- Cẩn thận biên: đoạn `[v - k, v - 1]` có thể chạm giá trị 0 hoặc rỗng khi `v = 1`; kẹp đầu trái về 0 để tránh chỉ số âm.
- Cây Fenwick chỉ hỗ trợ max trên **tiền tố** thuận tiện; ở đây cần max trên đoạn bất kỳ nên cây phân đoạn phù hợp hơn.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): bài gốc, nên nắm cả hai lời giải.
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673): vừa độ dài vừa số cách, có thể làm bằng cây trên giá trị.
- [1626. Best Team With No Conflicts](10-quy-hoach-dong.md#p1626): sắp xếp rồi làm DP dạng LIS có trọng số.
- [315. Count of Smaller Numbers After Self](#p0315): một bài khác dùng cây trên miền giá trị.

### Bài liên quan (cùng tag)

- [918. Maximum Sum Circular Subarray](10-quy-hoach-dong.md#p0918) (Array, Divide and Conquer, Dynamic Programming, Monotonic Queue, Queue)
- [1687. Delivering Boxes from Storage to Ports](10-quy-hoach-dong.md#p1687) (Array, Dynamic Programming, Monotonic Queue, Queue, Segment Tree)
- [3826. Minimum Partition Score](10-quy-hoach-dong.md#p3826) (Array, Divide and Conquer, Dynamic Programming, Monotonic Queue, Queue)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)

---

## <a id="p2426"></a>2426. Number of Pairs Satisfying Inequality

**Độ khó:** Khó · **Tag:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-pairs-satisfying-inequality/) · [Lời giải 4 ngôn ngữ](../../hard/2426-number-of-pairs-satisfying-inequality/) · **[▶ Xem hoạt hình](../../hard/2426-number-of-pairs-satisfying-inequality/animation.html)**

### Bài toán hỏi gì

Cho hai mảng cùng độ dài và một số nguyên `diff`. Đếm số cặp chỉ số `i < j` thỏa `nums1[i] - nums1[j] ≤ nums2[i] - nums2[j] + diff`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfPairs(nums1: int[], nums2: int[], diff: int) → int`

```text
nums1 = [3, 2, 5], nums2 = [2, 2, 1], diff = 1
→ 3

nums1 = [3, -1], nums2 = [-2, 2], diff = -1
→ 0

nums1 = [10000, -10000], nums2 = [-10000, 10000], diff = -10000
→ 0
```

### Giải thích ví dụ

Cả ba cặp đều thỏa. Cặp `(0, 1)`: `3 - 2 = 1` và `2 - 2 + 1 = 1`, đúng vì `1 ≤ 1`. Cặp `(0, 2)`: `3 - 5 = -2` không vượt `2 - 1 + 1 = 2`. Cặp `(1, 2)`: `2 - 5 = -3` không vượt `2 - 1 + 1 = 2`.

### Giới hạn

- `n = nums1.length = nums2.length`
- `2 ≤ n ≤ 10⁵`
- `-10⁴ ≤ nums1[i], nums2[i] ≤ 10⁴`
- `-10⁴ ≤ diff ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `i < j`: O(n²), với n tới 10^5 là khoảng 5 · 10^9 phép so sánh. Quá chậm.
- **Câu hỏi then chốt:** bất đẳng thức đang trộn lẫn chỉ số `i` và `j` ở cả hai vế. Có thể **gom theo chỉ số** không? Chuyển vế:
  - `nums1[i] - nums2[i] ≤ nums1[j] - nums2[j] + diff`.
- Đặt `d[k] = nums1[k] - nums2[k]`. Điều kiện trở thành **`d[i] ≤ d[j] + diff`** với `i < j`. Hai mảng gộp thành một!
- Bài toán giờ là mẫu kinh điển: **với mỗi `j`, đếm bao nhiêu phần tử đứng trước có giá trị ≤ một ngưỡng**. Đây cùng họ với đếm nghịch thế ([493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493), [315. Count of Smaller Numbers After Self](#p0315)).
- Công cụ: duyệt `j` từ trái sang phải, giữ một cấu trúc chứa các `d` đã gặp, hỏi "bao nhiêu giá trị ≤ `d[j] + diff`", rồi thêm `d[j]` vào. Vì `|d| ≤ 2 · 10^4`, miền giá trị nhỏ nên dùng thẳng **cây Fenwick (BIT)** đánh chỉ số theo giá trị, không cần nén tọa độ.
- Lựa chọn khác: sắp xếp trộn (merge sort) đếm cặp chéo, hoặc danh sách có thứ tự với tìm kiếm nhị phân.
- **Bẫy tràn số:** số cặp có thể tới khoảng 5 · 10^9, vượt `int` 32 bit. Trả về `long` trong C#.

### Kiến thức cần có trước

- Biến đổi đại số bất đẳng thức để tách biến.
- Cây Fenwick: cập nhật điểm và truy vấn tổng tiền tố trong O(log V) ([307. Range Sum Query - Mutable](#p0307)).
- Bài đếm cặp kiểu nghịch thế ([315. Count of Smaller Numbers After Self](#p0315)).

### Ý tưởng và sơ đồ

Biến đổi bài toán:

```mermaid
flowchart TD
    A["nums1[i] - nums1[j] ≤ nums2[i] - nums2[j] + diff"] --> B["Chuyển vế: gom i một bên, j một bên"]
    B --> C["d[i] ≤ d[j] + diff<br/>với d[k] = nums1[k] - nums2[k]"]
    C --> D["Với mỗi j: đếm các i < j<br/>có d[i] ≤ d[j] + diff"]
    D --> E(["Cây Fenwick theo giá trị"])
```

Lần theo `nums1 = [3, 2, 5]`, `nums2 = [2, 2, 1]`, `diff = 1`, nên `d = [1, 0, 4]`:

```mermaid
flowchart LR
    J0["j = 0, d = 1<br/>ngưỡng 2, cây rỗng: +0<br/>thêm 1"] --> J1["j = 1, d = 0<br/>ngưỡng 1, có {1}: +1<br/>thêm 0"]
    J1 --> J2["j = 2, d = 4<br/>ngưỡng 5, có {1, 0}: +2<br/>thêm 4"]
    J2 --> R(["Tổng = 3"])
```

Ngưỡng `d[j] + diff` có thể vượt ra ngoài miền `[-20000, 20000]`: kẹp về `20000` nếu lớn hơn, và trả về 0 nếu nhỏ hơn `-20000`.

### Các bước giải

1. Tạo cây Fenwick cho các giá trị `-20000..20000` (cộng thêm `20001` để có chỉ số từ 1).
2. Với mỗi `j`: tính `d = nums1[j] - nums2[j]` và `q = min(d + diff, 20000)`.
3. Nếu `q ≥ -20000`, cộng vào đáp án tổng tiền tố đến `q`.
4. Thêm `d` vào cây (tăng 1 tại vị trí của `d`).
5. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n log V) với V = 40001 giá trị có thể.
- **Bộ nhớ:** O(V) cho cây Fenwick.

### Sau bài này bạn nên biết

- Khi điều kiện trên cặp `(i, j)` trộn lẫn hai chỉ số, hãy thử **chuyển vế để mỗi vế chỉ phụ thuộc một chỉ số**. Thường bài toán quy về một mảng duy nhất.
- "Đếm phần tử phía trước thỏa ngưỡng" là việc của Fenwick, cây phân đoạn, hoặc merge sort.
- Miền giá trị nhỏ thì đánh chỉ số trực tiếp; miền lớn thì nén tọa độ trước.
- Luôn ước lượng độ lớn của đáp án đếm cặp để chọn kiểu số đủ rộng, và kẹp ngưỡng truy vấn vào miền của cây.

### Bài nâng cao gợi ý

- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp `i < j` với `nums[i] > 2 · nums[j]`, cùng khuôn đếm cặp có ngưỡng.
- [315. Count of Smaller Numbers After Self](#p0315): đếm cho từng vị trí thay vì tổng.
- [327. Count of Range Sum](#p0327): tổng tiền tố cộng đếm cặp trong một khoảng giá trị.
- [2179. Count Good Triplets in an Array](#p2179): mở rộng sang bộ ba, dùng Fenwick hai lần.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [2179. Count Good Triplets in an Array](#p2179) (Array, Binary Indexed Tree, Binary Search, Divide and Conquer, Merge Sort, Ordered Set, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Ordered Set, Segment Tree)

---

## <a id="p2438"></a>2438. Range Product Queries of Powers

**Độ khó:** Trung bình · **Tag:** Array, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/range-product-queries-of-powers/) · [Lời giải 4 ngôn ngữ](../../medium/2438-range-product-queries-of-powers/) · **[▶ Xem hoạt hình](../../medium/2438-range-product-queries-of-powers/animation.html)**

### Bài toán hỏi gì

Viết `n` thành tổng của ít lũy thừa của 2 nhất, sắp xếp tăng dần thành mảng `powers`. Với mỗi truy vấn `[l, r]`, trả về tích các phần tử từ `l` đến `r` của mảng đó, lấy modulo 10⁹ + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `productQueries(n: int, queries: int[][]) → int[]`

```text
n = 15, queries = [[0, 1], [2, 2], [0, 3]]
→ [2, 4, 64]

n = 2, queries = [[0, 0]]
→ [2]

n = 1, queries = [[0, 0]]
→ [1]
```

### Giải thích ví dụ

`15 = 1 + 2 + 4 + 8` nên `powers = [1, 2, 4, 8]`. Truy vấn `[0, 1]` cho `1 * 2 = 2`, truy vấn `[2, 2]` cho 4, truy vấn `[0, 3]` cho `1 * 2 * 4 * 8 = 64`.

### Giới hạn

- `1 ≤ n ≤ 10⁹`
- `1 ≤ queries.length ≤ 10⁵`
- `0 ≤ start_i ≤ end_i < powers.length`

### Cách nghĩ

- **Mảng `powers` là gì?** Cách ít số hạng nhất để viết `n` thành tổng lũy thừa của 2 chính là **biểu diễn nhị phân**: mỗi bit 1 ở vị trí `b` cho một số hạng `2ᵇ`. Với `n ≤ 10⁹`, mảng có tối đa 30 phần tử.
- **Ngây thơ:** mỗi truy vấn nhân trực tiếp các phần tử, tối đa 30 phép nhân. Với 10⁵ truy vấn vẫn chấp nhận được, nhưng còn một cái bẫy: trong JS, nhân hai số dư cỡ 10⁹ cho kết quả cỡ 10¹⁸, vượt quá độ chính xác của số thực 64 bit (2⁵³).
- **Câu hỏi then chốt:** tích các lũy thừa của 2 có dạng gì? `2ᵃ · 2ᵇ = 2ᵃ⁺ᵇ`. Vậy **tích biến thành tổng số mũ**. Truy vấn tích trên đoạn trở thành truy vấn **tổng trên đoạn** của mảng số mũ: dùng tổng tiền tố.
- Tổng số mũ lớn nhất là `0 + 1 + ... + 29 = 435` (hoặc 465 nếu cho phép bit 30). Ta lập sẵn bảng `pow2[e] = 2ᵉ mod p` bằng cách nhân đôi liên tiếp: mỗi bước chỉ nhân với 2, không bao giờ tràn.
- Mỗi truy vấn còn O(1): một phép trừ tổng tiền tố và một lần tra bảng.

### Kiến thức cần có trước

- Biểu diễn nhị phân, kiểm tra bit `(n >> b) & 1`.
- Tính chất lũy thừa: `2ᵃ · 2ᵇ = 2ᵃ⁺ᵇ`.
- Tổng tiền tố cho truy vấn đoạn, như [303. Range Sum Query - Immutable](#p0303).
- Lũy thừa modulo, như [50. Pow(x, n)](05-toan-va-bit.md#p0050).

### Ý tưởng và sơ đồ

Biến đổi từ tích sang tổng, ví dụ `n = 15 = 1111₂`:

```mermaid
flowchart LR
    N["n = 15 = 1111₂"] --> P["powers = [1, 2, 4, 8]"]
    P --> E["số mũ = [0, 1, 2, 3]"]
    E --> PS["prefix = [0, 0, 1, 3, 6]"]
    PS --> Q["Truy vấn [0, 3]:<br/>prefix[4] − prefix[0] = 6"]
    Q --> R(["2⁶ = 64"])
```

Luồng trả lời một truy vấn:

```mermaid
flowchart TD
    A["Truy vấn [l, r]"] --> B["e = prefix[r + 1] − prefix[l]"]
    B --> C["Tra pow2[e]<br/>(lập sẵn bằng nhân đôi, mod p)"]
    C --> D(["Đáp án"])
```

Kiểm tra lại: `1 · 2 · 4 · 8 = 64 = 2⁰⁺¹⁺²⁺³`.

### Các bước giải

1. Duyệt bit `b` từ 0 đến 30; nếu bit `b` của `n` bật, nối `prefix` thêm `prefix[cuối] + b`.
2. Lập `pow2[0] = 1`, `pow2[e] = pow2[e − 1] · 2 mod (10⁹ + 7)` cho `e` đến tổng số mũ lớn nhất.
3. Với mỗi truy vấn `[l, r]`, trả lời `pow2[prefix[r + 1] − prefix[l]]`.

### Độ phức tạp

- **Thời gian:** O(log n + q): tiền xử lý theo số bit, mỗi truy vấn O(1).
- **Bộ nhớ:** O(log² n) cho bảng lũy thừa (vài trăm phần tử), cộng mảng kết quả.

### Sau bài này bạn nên biết

- "Tổng ít lũy thừa của 2 nhất" chính là **các bit 1** của số.
- **Logarit hóa:** tích của lũy thừa cùng cơ số đổi thành tổng số mũ, từ đó dùng được mọi công cụ của tổng (tiền tố, cửa sổ trượt...).
- Trong JS, tránh nhân hai số dư lớn; hoặc dùng BigInt, hoặc biến đổi để chỉ nhân với số nhỏ như ở đây.
- Tổng tiền tố dùng mảng dài `len + 1` với `prefix[0] = 0` để công thức đoạn không cần xử lý riêng `l = 0`.

### Bài nâng cao gợi ý

- [231. Power of Two](05-toan-va-bit.md#p0231): nhận diện lũy thừa của 2 bằng phép bit.
- [1310. XOR Queries of a Subarray](#p1310): cùng mẫu tiền tố cho truy vấn đoạn, với phép XOR.
- [1352. Product of the Last K Numbers](15-thiet-ke-cau-truc-du-lieu.md#p1352): truy vấn tích trên đoạn bằng tích tiền tố, phải xử lý riêng số 0.

### Bài liên quan (cùng tag)

- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995) (Array, Bit Manipulation, Prefix Sum)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Bit Manipulation, Prefix Sum)
- [1310. XOR Queries of a Subarray](#p1310) (Array, Bit Manipulation, Prefix Sum)
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442) (Array, Bit Manipulation, Prefix Sum)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Bit Manipulation, Prefix Sum)
- [1829. Maximum XOR for Each Query](05-toan-va-bit.md#p1829) (Array, Bit Manipulation, Prefix Sum)

---

## <a id="p2483"></a>2483. Minimum Penalty for a Shop

**Độ khó:** Trung bình · **Tag:** String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-penalty-for-a-shop/) · [Lời giải 4 ngôn ngữ](../../medium/2483-minimum-penalty-for-a-shop/) · **[▶ Xem hoạt hình](../../medium/2483-minimum-penalty-for-a-shop/animation.html)**

### Bài toán hỏi gì

Một chuỗi ghi lại, theo từng giờ, có khách đến (`Y`) hay không (`N`). Nếu đóng cửa từ giờ `j`, mỗi giờ mở cửa mà không có khách bị phạt 1 điểm, và mỗi giờ đã đóng cửa mà có khách cũng bị phạt 1 điểm. Tìm giờ đóng cửa **sớm nhất** có tổng phạt nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `bestClosingTime(customers: string) → int`

```text
customers = "YYNY"
→ 2

customers = "NNNNN"
→ 0

customers = "YYYY"
→ 4
```

### Giải thích ví dụ

Đóng cửa từ giờ 2 thì hai giờ đầu mở cửa đều có khách, chỉ bị phạt 1 điểm vì bỏ lỡ khách ở giờ 3. Đóng cửa ở giờ 4 cũng bị phạt 1 điểm (giờ 2 mở mà vắng khách), nhưng giờ 2 sớm hơn nên được chọn. Các giờ đóng cửa khác đều bị phạt ít nhất 2 điểm.

### Giới hạn

- `1 ≤ customers.length ≤ 10⁵`
- `customers` chỉ gồm các ký tự `'Y'` và `'N'`

### Cách nghĩ

- **Ngây thơ:** với mỗi `j` từ 0 đến `n`, đếm lại số `N` trước `j` và số `Y` từ `j` trở đi: O(n²).
- **Cải tiến bằng tổng tiền tố:** đếm trước số `N` của tiền tố và số `Y` của hậu tố, mỗi `j` là O(1). Được O(n), nhưng còn gọn hơn được nữa.
- **Câu hỏi mở khóa:** dời giờ đóng cửa **thêm một giờ**, từ `j` sang `j + 1`, thì phạt thay đổi thế nào? Chỉ giờ `j` đổi trạng thái từ "đóng" sang "mở":
  - giờ `j` có khách (`Y`): trước bị phạt vì đóng cửa, giờ được phục vụ, phạt **giảm 1**;
  - giờ `j` không khách (`N`): trước không bị phạt, giờ mở cửa vô ích, phạt **tăng 1**.
- Vậy so với đóng cửa ở giờ 0, "tiền tiết kiệm" khi đóng ở giờ `j` là một **tổng chạy** với `+1` cho mỗi `Y` và `−1` cho mỗi `N`. Giờ tốt nhất là nơi tổng chạy này **lớn nhất**, lấy lần đầu tiên đạt cực đại. Không cần biết giá trị phạt tuyệt đối.

### Kiến thức cần có trước

- Tổng tiền tố và ý tưởng "chênh lệch khi dịch một bước".
- Tìm cực đại của một dãy trong một lượt, như [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) hay [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121).

### Ý tưởng và sơ đồ

Ví dụ `customers = "YYNY"`. Tổng chạy `gain` sau mỗi giờ:

```mermaid
flowchart LR
    S["j = 0<br/>gain = 0"] -- "Y: +1" --> A["j = 1<br/>gain = 1"]
    A -- "Y: +1" --> B["j = 2<br/>gain = 2 (cực đại)"]
    B -- "N: −1" --> C["j = 3<br/>gain = 1"]
    C -- "Y: +1" --> D["j = 4<br/>gain = 2 (bằng, không lấy)"]
```

Cực đại 2 xuất hiện lần đầu ở `j = 2`, nên đáp án là 2. Ở `j = 4` cũng đạt 2 nhưng ta cần giờ **sớm nhất**, vì vậy chỉ cập nhật khi **lớn hơn hẳn**.

```mermaid
flowchart TD
    I["gain = 0, best = 0, bestHour = 0"] --> L["Đọc giờ i"]
    L --> Q{"customers[i] = 'Y'?"}
    Q -- "Có" --> P["gain += 1"]
    Q -- "Không" --> M["gain −= 1"]
    P --> U{"gain > best?"}
    M --> U
    U -- "Có" --> W["best = gain<br/>bestHour = i + 1"]
    U -- "Không" --> L
    W --> L
    L -- "hết chuỗi" --> R(["Trả về bestHour"])
```

### Các bước giải

1. Khởi tạo `gain = 0`, `best = 0`, `bestHour = 0` (tương ứng đóng cửa ngay giờ 0).
2. Duyệt từng giờ `i`: cộng `+1` nếu là `Y`, `−1` nếu là `N` vào `gain`.
3. Nếu `gain > best` thì cập nhật `best = gain`, `bestHour = i + 1`.
4. Trả về `bestHour`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi phải chọn một "điểm chia" tối ưu, hãy hỏi: **dịch điểm chia một bước thì chi phí đổi bao nhiêu?** Thường câu trả lời chỉ phụ thuộc phần tử vừa đi qua.
- Không cần giá trị tuyệt đối của hàm mục tiêu, chỉ cần so sánh tương đối với một mốc (ở đây là giờ 0).
- Yêu cầu "sớm nhất khi hòa" ↔ so sánh **nghiêm ngặt** `>`; yêu cầu "muộn nhất" ↔ `>=`. Đây là lỗi off-by-one rất hay gặp.

### Bài nâng cao gợi ý

- [1422. Maximum Score After Splitting a String](04-xu-ly-chuoi.md#p1422): chọn điểm chia chuỗi nhị phân, cùng mẫu chênh lệch khi dịch điểm chia.
- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): theo dõi cực trị trong một lượt, nền tảng cho mẫu "tổng chạy và cực đại".
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tìm đoạn con có tổng lớn nhất, họ hàng gần của việc tìm cực đại tổng tiền tố.
- [2222. Number of Ways to Select Buildings](10-quy-hoach-dong.md#p2222): đếm dựa trên thông tin tiền tố và hậu tố của chuỗi nhị phân.

### Bài liên quan (cùng tag)

- [848. Shifting Letters](#p0848) (Prefix Sum, String)
- [903. Valid Permutations for DI Sequence](10-quy-hoach-dong.md#p0903) (Prefix Sum, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Prefix Sum, String)
- [1208. Get Equal Substrings Within Budget](03-cua-so-truot.md#p1208) (Prefix Sum, String)
- [1371. Find the Longest Substring Containing Vowels in Even Counts](#p1371) (Prefix Sum, String)
- [1422. Maximum Score After Splitting a String](04-xu-ly-chuoi.md#p1422) (Prefix Sum, String)

---

## <a id="p2536"></a>2536. Increment Submatrices by One

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/increment-submatrices-by-one/) · [Lời giải 4 ngôn ngữ](../../medium/2536-increment-submatrices-by-one/) · **[▶ Xem hoạt hình](../../medium/2536-increment-submatrices-by-one/animation.html)**

### Bài toán hỏi gì

Bắt đầu với một ma trận vuông `n × n` toàn số 0. Mỗi truy vấn cho một hình chữ nhật (góc trên trái và góc dưới phải), mọi ô trong đó tăng thêm 1. Trả về ma trận sau khi xử lý hết truy vấn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rangeAddQueries(n: int, queries: int[][]) → int[][]`

```text
n = 3, queries = [[1, 1, 2, 2], [0, 0, 1, 1]]
→ [[1, 1, 0], [1, 2, 1], [0, 1, 1]]

n = 2, queries = [[0, 0, 1, 1]]
→ [[1, 1], [1, 1]]

n = 1, queries = [[0, 0, 0, 0], [0, 0, 0, 0]]
→ [[2]]
```

### Giải thích ví dụ

Truy vấn đầu tăng khối 2 × 2 ở góc dưới bên phải, truy vấn sau tăng khối 2 × 2 ở góc trên bên trái. Hai khối chồng nhau đúng ở ô chính giữa `(1, 1)` nên ô này bằng 2; ô `(0, 2)` và `(2, 0)` không thuộc khối nào nên vẫn là 0.

### Giới hạn

- `1 ≤ n ≤ 500`
- `1 ≤ queries.length ≤ 10⁴`
- `0 ≤ row1_i ≤ row2_i < n`
- `0 ≤ col1_i ≤ col2_i < n`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, cộng 1 vào từng ô của hình chữ nhật: O(n²) mỗi truy vấn, tổng O(q · n²). Với `n = 500` và `q = 10^4` là khoảng 2,5 tỉ phép tính.
- **Nhớ lại bản 1 chiều:** để cộng 1 vào đoạn `[l, r]` của mảng, ta chỉ đánh dấu `+1` tại `l` và `-1` tại `r + 1`, cuối cùng lấy tổng tiền tố. Đó là **mảng hiệu (difference array)**.
- **Mở rộng sang 2 chiều:** tổng tiền tố 2D tại ô `(i, j)` cộng mọi dấu ở phía trên bên trái. Một dấu `+1` tại góc trên trái sẽ "lan" sang phải và xuống dưới vô hạn. Muốn nó dừng đúng ở biên hình chữ nhật, đặt `-1` ngay bên phải cạnh phải và `-1` ngay bên dưới cạnh dưới. Vùng góc dưới phải bị trừ hai lần, nên cộng bù `+1` ở góc chéo. Đây chính là nguyên lý **bao hàm - loại trừ**.
- Vậy mỗi truy vấn tốn O(1), và chỉ cần một lần tổng tiền tố O(n²) ở cuối.

### Kiến thức cần có trước

- Tổng tiền tố 1D và mảng hiệu 1D.
- Tổng tiền tố 2D: `P[i][j] = a[i][j] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]`.
- Bao hàm - loại trừ trên hình chữ nhật.

### Ý tưởng và sơ đồ

Bốn dấu cho truy vấn `(r1, c1, r2, c2)`:

```mermaid
flowchart LR
    A["diff[r1][c1] += 1<br/>bắt đầu vùng"] --> B["diff[r1][c2+1] -= 1<br/>cắt phía phải"]
    B --> C["diff[r2+1][c1] -= 1<br/>cắt phía dưới"]
    C --> D["diff[r2+1][c2+1] += 1<br/>bù vùng bị trừ hai lần"]
```

Quy trình tổng thể:

```mermaid
flowchart TD
    Q["Danh sách truy vấn"] --> M["Mỗi truy vấn: 4 dấu O(1)<br/>trên lưới (n+1) x (n+1)"]
    M --> P["Tổng tiền tố 2D<br/>mat = diff + trên + trái - chéo"]
    P --> R(["Ma trận kết quả n x n"])
```

Ví dụ `n = 3`, truy vấn `[1,1,2,2]` và `[0,0,1,1]`: sau tổng tiền tố, ô `(1,1)` nằm trong cả hai hình nên bằng 2, kết quả `[[1,1,0],[1,2,1],[0,1,1]]`.

### Các bước giải

1. Tạo lưới hiệu `(n + 1) × (n + 1)` để các dấu ở `r2 + 1`, `c2 + 1` không tràn chỉ số.
2. Với mỗi truy vấn, đặt bốn dấu như trên.
3. Duyệt `i`, `j` từ 0 đến `n - 1`: `mat[i][j] = diff[i][j] + mat[i-1][j] + mat[i][j-1] - mat[i-1][j-1]` (số hạng ngoài lưới coi là 0).
4. Trả về `mat`.

### Độ phức tạp

- **Thời gian:** O(n² + q).
- **Bộ nhớ:** O(n²).

### Sau bài này bạn nên biết

- **Mảng hiệu** là "nghịch đảo" của tổng tiền tố: cập nhật đoạn nhanh, đọc kết quả một lần ở cuối.
- Bản 2D cần **bốn** dấu, và dấu thứ tư là do bao hàm - loại trừ.
- Cấp thêm một hàng, một cột để khỏi phải kiểm tra biên khi đặt dấu.
- Kỹ thuật này chỉ hợp khi mọi cập nhật xong rồi mới đọc; nếu cập nhật và truy vấn xen kẽ, cần cây Fenwick 2D.

### Bài nâng cao gợi ý

- [1109. Corporate Flight Bookings](#p1109): mảng hiệu bản 1 chiều, nền tảng của bài này.
- [304. Range Sum Query 2D - Immutable](#p0304): tổng tiền tố 2D để truy vấn tổng hình chữ nhật.
- [2132. Stamping the Grid](12-ma-tran-khoang-mo-phong.md#p2132): kết hợp tổng tiền tố 2D và mảng hiệu 2D trong cùng một bài.
- [1094. Car Pooling](#p1094): mảng hiệu 1D trên trục thời gian.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](#p1314) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)

---

## <a id="p2559"></a>2559. Count Vowel Strings in Ranges

**Độ khó:** Trung bình · **Tag:** Array, String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-vowel-strings-in-ranges/) · [Lời giải 4 ngôn ngữ](../../medium/2559-count-vowel-strings-in-ranges/) · **[▶ Xem hoạt hình](../../medium/2559-count-vowel-strings-in-ranges/animation.html)**

### Bài toán hỏi gì

Một từ được gọi là "đẹp" nếu chữ cái đầu và chữ cái cuối đều là nguyên âm. Cho danh sách từ và nhiều truy vấn, mỗi truy vấn là một đoạn chỉ số `[l, r]`; với mỗi truy vấn hãy đếm số từ đẹp nằm trong đoạn đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `vowelStrings(words: string[], queries: int[][]) → int[]`

```text
words = ["aba", "bcb", "ece", "aa", "e"]
queries = [[0, 2], [1, 4], [1, 1]]
→ [2, 3, 0]

words = ["a", "e", "i"], queries = [[0, 2], [0, 1], [2, 2]]
→ [3, 2, 1]

words = ["b"], queries = [[0, 0]]
→ [0]
```

### Giải thích ví dụ

Các từ đẹp là `"aba"`, `"ece"`, `"aa"`, `"e"` ở chỉ số 0, 2, 3, 4; chỉ có `"bcb"` là không. Đoạn `[0, 2]` chứa 2 từ đẹp, đoạn `[1, 4]` chứa 3 từ, đoạn `[1, 1]` chỉ có `"bcb"` nên là 0.

### Giới hạn

- `1 ≤ words.length ≤ 10⁵`
- `1 ≤ words[i].length ≤ 40`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường
- `sum(words[i].length) ≤ 3·10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `0 ≤ l_i ≤ r_i < words.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn duyệt lại từ `l` đến `r`: O(n) mỗi truy vấn, tổng O(n · q). Khi cả `n` lẫn `q` cỡ 10^5 thì quá chậm.
- **Quan sát:** tính chất "đẹp" của từng từ **không phụ thuộc vào truy vấn**. Ta có thể tính trước một lần, đổi mỗi từ thành cờ 0/1.
- Khi đó "đếm số từ đẹp trong đoạn" chính là "**tổng một đoạn** của mảng 0/1". Mảng không đổi, nhiều truy vấn tổng đoạn: đây đúng là chỗ của **mảng tổng tiền tố**.
- Với `prefix[i]` = số từ đẹp trong `words[0..i-1]`, tổng đoạn `[l, r]` bằng `prefix[r + 1] - prefix[l]`, chỉ O(1).

### Kiến thức cần có trước

- Mảng tổng tiền tố và công thức hiệu hai tiền tố.
- Kiểm tra ký tự có thuộc một tập hợp nhỏ (tập nguyên âm).
- Bài nền: [1. Two Sum](01-mang-va-bang-bam.md#p0001) cho tư duy "tính trước để tra cứu nhanh".

### Ý tưởng và sơ đồ

Ví dụ `words = ["aba", "bcb", "ece", "aa", "e"]`. Cờ là `[1, 0, 1, 1, 1]`, tiền tố là `[0, 1, 1, 2, 3, 4]`.

```mermaid
flowchart LR
    W["words:<br/>aba, bcb, ece, aa, e"] --> F["Cờ đẹp:<br/>1, 0, 1, 1, 1"]
    F --> P["prefix:<br/>0, 1, 1, 2, 3, 4"]
    P --> Q1["Truy vấn [0, 2]:<br/>prefix[3] - prefix[0] = 2"]
    P --> Q2["Truy vấn [1, 4]:<br/>prefix[5] - prefix[1] = 3"]
    P --> Q3["Truy vấn [1, 1]:<br/>prefix[2] - prefix[1] = 0"]
```

Hiệu hai tiền tố "cắt" đúng phần giữa:

```mermaid
flowchart TD
    A["prefix[r + 1]: đếm từ 0 đến r"] --> C["Hiệu = đếm từ l đến r"]
    B["prefix[l]: đếm từ 0 đến l - 1"] --> C
```

Mảng tiền tố có độ dài `n + 1` với `prefix[0] = 0` để truy vấn bắt đầu từ chỉ số 0 không cần xử lý riêng.

### Các bước giải

1. Tạo `prefix` độ dài `n + 1`, `prefix[0] = 0`.
2. Với mỗi từ `words[i]`, `prefix[i + 1] = prefix[i] + (1 nếu từ đẹp, ngược lại 0)`.
3. Với mỗi truy vấn `[l, r]`, kết quả là `prefix[r + 1] - prefix[l]`.

### Độ phức tạp

- **Thời gian:** O(n + q): một lượt dựng tiền tố, mỗi truy vấn O(1).
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- Mẫu "**đổi điều kiện thành cờ 0/1 rồi lấy tổng tiền tố**" dùng để đếm số phần tử thỏa điều kiện trong mọi đoạn.
- Quy ước `prefix` dài `n + 1` giúp tránh lỗi lệch một (off-by-one) ở biên trái.
- Tách phần "không phụ thuộc truy vấn" ra tính trước là chìa khóa của mọi bài nhiều truy vấn.

### Bài nâng cao gợi ý

- [303. Range Sum Query - Immutable](#p0303): bài gốc về tổng đoạn bằng tiền tố.
- [2055. Plates Between Candles](#p2055): tiền tố kết hợp với tìm vị trí gần nhất, khó hơn một bậc.
- [1310. XOR Queries of a Subarray](#p1310): cùng ý tưởng nhưng với phép XOR thay cho phép cộng.

### Bài liên quan (cùng tag)

- [848. Shifting Letters](#p0848) (Array, Prefix Sum, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Prefix Sum, String)
- [1769. Minimum Number of Operations to Move All Balls to Each Box](#p1769) (Array, Prefix Sum, String)
- [2055. Plates Between Candles](#p2055) (Array, Prefix Sum, String)
- [2381. Shifting Letters II](#p2381) (Array, Prefix Sum, String)
- [2391. Minimum Amount of Time to Collect Garbage](#p2391) (Array, Prefix Sum, String)

---

## <a id="p2569"></a>2569. Handling Sum Queries After Update

**Độ khó:** Khó · **Tag:** Array, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/handling-sum-queries-after-update/) · [Lời giải 4 ngôn ngữ](../../hard/2569-handling-sum-queries-after-update/) · **[▶ Xem hoạt hình](../../hard/2569-handling-sum-queries-after-update/animation.html)**

### Bài toán hỏi gì

Có một mảng 0/1 và một mảng số. Các truy vấn gồm ba loại: đảo toàn bộ bit trong một đoạn của mảng thứ nhất; cộng `p` lần giá trị mảng thứ nhất vào từng vị trí tương ứng của mảng thứ hai; và hỏi tổng mảng thứ hai. Trả về kết quả của các truy vấn hỏi tổng theo thứ tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `handleQuery(nums1: int[], nums2: int[], queries: int[][]) → int[]`

```text
nums1 = [1, 0, 1]
nums2 = [0, 0, 0]
queries = [[1, 1, 1], [2, 1, 0], [3, 0, 0]]
→ [3]

nums1 = [1], nums2 = [5], queries = [[2, 0, 0], [3, 0, 0]]
→ [5]

nums1 = [0]
nums2 = [7]
queries = [[2, 4, 0], [3, 0, 0], [1, 0, 0], [2, 4, 0], [3, 0, 0]]
→ [7, 11]
```

### Giải thích ví dụ

Truy vấn đầu đảo bit ở vị trí 1, `nums1` thành `[1, 1, 1]`. Truy vấn thứ hai có `p = 1` nên cộng 1 vào mỗi vị trí, `nums2` thành `[1, 1, 1]`. Truy vấn thứ ba hỏi tổng, được 3.

### Giới hạn

- `1 ≤ nums1.length,nums2.length ≤ 10⁵`
- `nums1.length = nums2.length`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i].length = 3`
- `0 ≤ l ≤ r ≤ nums1.length - 1`
- `0 ≤ p ≤ 10⁶`
- `0 ≤ nums1[i] ≤ 1`
- `0 ≤ nums2[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** làm đúng như mô tả, mỗi truy vấn đảo bit hay cộng đều duyệt cả đoạn, O(n) mỗi lần, tổng O(n·q) tới 10^10 phép tính. Quá chậm.
- **Quan sát 1: không cần từng phần tử của `nums2`.** Ta chỉ bao giờ hỏi **tổng** của nó. Truy vấn loại 2 cộng `p` vào đúng những vị trí mà `nums1[i] = 1`, nên tổng tăng thêm `p × (số bit 1 trong nums1)`. Vậy `nums2` co lại thành một biến `total`.
- **Quan sát 2: bài toán còn lại là đếm số bit 1 dưới các phép đảo đoạn.** Đây là bài kinh điển của **cây phân đoạn với lan truyền lười (lazy propagation)**. Mấu chốt: một đoạn dài `len` có `c` bit 1, sau khi đảo sẽ có `len - c` bit 1, tính được ngay mà không cần đi xuống con. Đảo hai lần thì như không đảo, nên cờ lười chỉ là một bit bật/tắt.
- Sau hai quan sát, một bài "Hard" trở thành: một cây phân đoạn chuẩn + một dòng cộng dồn.
- Lưu ý tràn số: `total` có thể vượt 2^31 (thậm chí lớn hơn nhiều), cần số nguyên 64 bit.

### Kiến thức cần có trước

- Cây phân đoạn (segment tree): dựng cây, cập nhật đoạn, truy vấn gốc.
- Lan truyền lười: lưu thao tác chưa đẩy xuống con, đẩy khi cần đi sâu hơn.
- Ý tưởng tổng tiền tố/tổng tích lũy: chỉ giữ thứ được hỏi.

### Ý tưởng và sơ đồ

Rút gọn bài toán:

```mermaid
flowchart TD
    Q["Truy vấn"] --> T{"Loại?"}
    T -- "1: đảo đoạn l..r" --> U["Cây phân đoạn: đảo lười<br/>ones = len - ones"]
    T -- "2: hệ số p" --> S["total += p × ones(gốc)"]
    T -- "3: hỏi tổng" --> O(["Ghi total vào kết quả"])
```

Cập nhật lười tại một nút: nếu đoạn của nút nằm trọn trong `[l, r]` thì đảo ngay và đặt cờ; nếu chỉ giao một phần thì đẩy cờ xuống hai con rồi đi tiếp.

```mermaid
flowchart TD
    N["Nút phủ đoạn lo..hi"] --> A{"lo..hi và l..r<br/>không giao nhau?"}
    A -- "Đúng" --> R1(["Bỏ qua"])
    A -- "Sai" --> B{"lo..hi nằm trọn<br/>trong l..r?"}
    B -- "Đúng" --> C["ones = (hi - lo + 1) - ones<br/>đảo cờ lười"]
    B -- "Sai" --> D["Đẩy cờ xuống hai con nếu có"]
    D --> E["Đệ quy hai con"]
    E --> F["ones = ones(trái) + ones(phải)"]
```

Ví dụ `nums1 = [1, 0, 1]`, `nums2 = [0, 0, 0]`: đảo vị trí 1 cho `[1, 1, 1]`, có 3 bit 1; truy vấn `p = 1` làm `total = 0 + 1 × 3 = 3`; truy vấn hỏi trả về 3.

### Các bước giải

1. Dựng cây phân đoạn trên `nums1`, mỗi nút lưu số bit 1 trong đoạn của nó.
2. Đặt `total = sum(nums2)` bằng số nguyên 64 bit.
3. Truy vấn `[1, l, r]`: cập nhật đảo đoạn có lan truyền lười.
4. Truy vấn `[2, p, 0]`: `total += p × ones[gốc]`.
5. Truy vấn `[3, 0, 0]`: thêm `total` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n + q log n): dựng cây O(n), mỗi phép đảo O(log n), mỗi phép cộng và hỏi O(1).
- **Bộ nhớ:** O(n) cho mảng cây kích thước 4n và mảng cờ.

### Sau bài này bạn nên biết

- **Chỉ giữ thứ được hỏi:** khi đề chỉ hỏi tổng, đừng duy trì từng phần tử. Rất nhiều bài "Hard" trở nên dễ nhờ bước rút gọn này.
- **Lazy flip:** thao tác đảo có hai tính chất đẹp: tính được kết quả mới của cả đoạn từ thông tin tổng hợp (`len - ones`), và tự triệt tiêu khi áp hai lần (cờ dùng XOR).
- **Nhớ đẩy cờ trước khi đi xuống** và cập nhật lại nút cha sau khi đi lên; quên một trong hai là lỗi phổ biến nhất của cây phân đoạn lười.
- Dùng 64 bit cho `total`; trong JavaScript, số thường chính xác tới 2^53.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): cây phân đoạn (hoặc cây Fenwick) cơ bản với cập nhật điểm.
- [715. Range Module](12-ma-tran-khoang-mo-phong.md#p0715): cập nhật cả đoạn kèm lan truyền lười trên các khoảng.
- [699. Falling Squares](#p0699): cây phân đoạn với gán đoạn và truy vấn cực đại.
- [2286. Booking Concert Tickets in Groups](#p2286): cây phân đoạn kết hợp tìm kiếm trên cây.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Segment Tree)
- [406. Queue Reconstruction by Height](11-tham-lam.md#p0406) (Array, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Segment Tree)

---

## <a id="p2574"></a>2574. Left and Right Sum Differences

**Độ khó:** Dễ · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/left-and-right-sum-differences/) · [Lời giải 4 ngôn ngữ](../../easy/2574-left-and-right-sum-differences/) · **[▶ Xem hoạt hình](../../easy/2574-left-and-right-sum-differences/animation.html)**

### Bài toán hỏi gì

Với mỗi vị trí trong mảng, lấy tổng các phần tử nằm hẳn bên trái nó và tổng các phần tử nằm hẳn bên phải nó, rồi ghi lại trị tuyệt đối của hiệu hai tổng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `leftRightDifference(nums: int[]) → int[]`

```text
nums = [10, 4, 8, 3]
→ [15, 1, 11, 22]

nums = [1]
→ [0]

nums = [5, 5]
→ [5, 5]
```

### Giải thích ví dụ

Vị trí 0: trái là 0, phải là `4 + 8 + 3 = 15`, hiệu 15. Vị trí 1: trái 10, phải 11, hiệu 1. Vị trí 2: trái 14, phải 3, hiệu 11. Vị trí 3: trái 22, phải 0, hiệu 22.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí, cộng lại cả bên trái và bên phải: O(n²). Với mảng nhỏ vẫn chạy, nhưng lặp lại cùng một phép cộng rất nhiều lần.
- **Quan sát:** khi đi từ vị trí `i` sang `i + 1`, tổng trái chỉ **thêm** `nums[i]`, tổng phải chỉ **bớt** `nums[i + 1]`. Không cần tính lại từ đầu.
- Vậy chỉ cần hai biến chạy: `left` bắt đầu từ 0, `right` bắt đầu từ tổng cả mảng. Ở mỗi vị trí, trước tiên bớt phần tử hiện tại khỏi `right` (nó không nằm bên phải chính nó), ghi `|left - right|`, rồi mới cộng phần tử vào `left`.
- Thứ tự "bớt, ghi, cộng" là chỗ dễ sai nhất; đặt sai một bước là lệch một phần tử.

### Kiến thức cần có trước

- Tổng tiền tố (prefix sum).
- Hiểu quan hệ `tổng phải = tổng toàn bộ - tổng trái - phần tử hiện tại`.

### Ý tưởng và sơ đồ

Ví dụ `nums = [10, 4, 8, 3]`, tổng 25:

```mermaid
flowchart LR
    A["i=0: left=0, right=15<br/>ghi 15"] --> B["i=1: left=10, right=11<br/>ghi 1"]
    B --> C["i=2: left=14, right=3<br/>ghi 11"]
    C --> D["i=3: left=22, right=0<br/>ghi 22"]
```

Thứ tự thao tác trong vòng lặp:

```mermaid
flowchart TD
    S["Lấy x = nums[i]"] --> R["right -= x"]
    R --> W["Ghi |left - right|"]
    W --> L["left += x"]
    L --> S
```

### Các bước giải

1. `right = tổng của mảng`, `left = 0`.
2. Với mỗi phần tử `x` theo thứ tự: `right -= x`; thêm `|left - right|` vào kết quả; `left += x`.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n): một lượt tính tổng, một lượt duyệt.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- **Hai tổng chạy ngược chiều** (trái tăng, phải giảm) thay cho hai mảng tiền tố/hậu tố, tiết kiệm bộ nhớ.
- Mẫu "trái của i và phải của i, không tính chính i" xuất hiện rất nhiều: điểm cân bằng, tích trừ chính nó, chia mảng làm hai.
- Luôn tự hỏi phần tử hiện tại thuộc về bên nào để tránh lệch một (off-by-one).

### Bài nâng cao gợi ý

- [724. Find Pivot Index](#p0724): tìm vị trí mà tổng trái bằng tổng phải, cùng kỹ thuật.
- [1991. Find the Middle Index in Array](#p1991): gần như giống bài trên, luyện lại mẫu.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): thay tổng bằng tích, cần tiền tố và hậu tố.
- [2270. Number of Ways to Split Array](#p2270): so sánh tổng trái và tổng phải tại mỗi điểm cắt.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2588"></a>2588. Count the Number of Beautiful Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/2588-count-the-number-of-beautiful-subarrays/) · **[▶ Xem hoạt hình](../../medium/2588-count-the-number-of-beautiful-subarrays/animation.html)**

### Bài toán hỏi gì

Một thao tác chọn hai vị trí khác nhau trong mảng con cùng một bit đang bật ở cả hai, rồi tắt bit đó ở cả hai vị trí. Mảng con "đẹp" nếu có thể dùng các thao tác đưa mọi phần tử về 0. Đếm số mảng con đẹp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `beautifulSubarrays(nums: int[]) → int`

```text
nums = [4, 3, 1, 2, 4]
→ 2

nums = [1, 10, 4]
→ 0

nums = [0]
→ 1
```

### Giải thích ví dụ

Mảng con `[3, 1, 2]` đẹp: tắt bit 0 ở `3` và `1`, rồi tắt bit 1 ở `2` (vốn là 3) và `2`, tất cả về 0. Cả mảng `[4, 3, 1, 2, 4]` cũng đẹp vì chỉ cần tắt thêm bit 2 ở hai số `4`. Các mảng con khác đều có một bit xuất hiện số lần lẻ nên không xóa hết được.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** xét mọi mảng con O(n²), với mỗi mảng con mô phỏng các thao tác: quá chậm, và mô phỏng cũng rắc rối.
- **Đặt câu hỏi đúng:** thao tác làm gì với **từng bit riêng lẻ**? Nó xóa đúng **hai** lần xuất hiện của một bit, và các bit không ảnh hưởng nhau. Vậy bit `b` xóa hết được khi và chỉ khi nó bật ở **số chẵn** phần tử.
- "Mọi bit đều bật số chẵn lần" chính là "**XOR của mảng con bằng 0**". Điều kiện thao tác phức tạp đã biến thành một điều kiện số học gọn gàng.
- Mảng con `(i, j]` có XOR bằng `prefix[j] ^ prefix[i]`, bằng 0 khi và chỉ khi `prefix[i] == prefix[j]`. Bài toán thành: **đếm số cặp tiền tố XOR bằng nhau**.
- Đây đúng là mẫu của [560. Subarray Sum Equals K](#p0560) (tổng tiền tố + bảng băm đếm), chỉ thay phép cộng bằng XOR. Khởi tạo bảng với `{0: 1}` cho tiền tố rỗng.

### Kiến thức cần có trước

- Phép XOR: `a ^ a = 0`, `a ^ 0 = a`, giao hoán, kết hợp.
- Tổng tiền tố và mẹo đếm cặp bằng bảng băm như [560. Subarray Sum Equals K](#p0560).
- Tư duy theo từng bit độc lập.

### Ý tưởng và sơ đồ

Từ điều kiện thao tác tới bài đếm cặp:

```mermaid
flowchart TD
    A["Mỗi thao tác xóa 2 lần xuất hiện<br/>của cùng một bit"] --> B["Bit b xóa hết được<br/>⇔ bật ở số chẵn phần tử"]
    B --> C["Mảng con đẹp<br/>⇔ XOR mảng con = 0"]
    C --> D["⇔ prefix[i] = prefix[j]"]
    D --> E(["Đếm cặp tiền tố XOR bằng nhau<br/>bằng bảng băm"])
```

Ví dụ `nums = [4, 3, 1, 2, 4]`:

```mermaid
flowchart LR
    S["seen = {0:1}"] --> A["x=4<br/>prefix=4<br/>+0"] --> B["x=3<br/>prefix=7<br/>+0"] --> C["x=1<br/>prefix=6<br/>+0"] --> D["x=2<br/>prefix=4<br/>+1 (gặp 4)"] --> E["x=4<br/>prefix=0<br/>+1 (gặp 0)"]
    E --> R(["count = 2"])
```

Hai mảng con đẹp tương ứng là `[3, 1, 2]` (giữa hai lần prefix = 4) và cả mảng (giữa prefix rỗng và prefix cuối, đều bằng 0).

### Các bước giải

1. `seen = {0: 1}`, `prefix = 0`, `count = 0`.
2. Với mỗi `x`: `prefix ^= x`; cộng `seen[prefix]` (0 nếu chưa có) vào `count`; tăng `seen[prefix]`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n) trung bình nhờ bảng băm.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Khi thao tác tác động lên bit, hãy xét **từng bit riêng**: thường sẽ lộ ra điều kiện chẵn lẻ, tức là XOR.
- Mẫu "tiền tố + bảng băm" dùng được cho mọi phép toán có phần tử nghịch đảo: cộng (tổng), XOR (chính nó là nghịch đảo), lấy dư.
- Nhớ khởi tạo `{0: 1}`, nếu không sẽ bỏ sót các mảng con bắt đầu từ chỉ số 0.
- Số mảng con có thể tới khoảng 5·10^9, vượt `int`: C# trả về `long`.

### Bài nâng cao gợi ý

- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442): cũng quy về hai tiền tố XOR bằng nhau, nhưng đếm có trọng số theo độ dài.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](#p1371): chẵn lẻ của nhiều đại lượng gói thành mặt nạ bit, rồi tìm hai tiền tố bằng nhau.
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915): đếm chuỗi con theo mặt nạ chẵn lẻ, cho phép lệch một bit.
- [974. Subarray Sums Divisible by K](#p0974): cùng mẫu đếm cặp tiền tố, với phép lấy dư.

### Bài liên quan (cùng tag)

- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Bit Manipulation, Hash Table, Prefix Sum)
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442) (Array, Bit Manipulation, Hash Table, Prefix Sum)
- [3755. Find Maximum Balanced XOR Subarray Length](05-toan-va-bit.md#p3755) (Array, Bit Manipulation, Hash Table, Prefix Sum)
- [4033. Valid K-Unique Subarrays I](#p4033) (Array, Bit Manipulation, Hash Table, Prefix Sum)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation, Hash Table)
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421) (Array, Bit Manipulation, Hash Table)

---

## <a id="p2615"></a>2615. Sum of Distances

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-distances/) · [Lời giải 4 ngôn ngữ](../../medium/2615-sum-of-distances/) · **[▶ Xem hoạt hình](../../medium/2615-sum-of-distances/animation.html)**

### Bài toán hỏi gì

Với mỗi chỉ số `i` của mảng, tính tổng khoảng cách `|i - j|` tới mọi chỉ số `j` khác có cùng giá trị với `nums[i]`. Trả về mảng các tổng đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `distance(nums: int[]) → int[]`

```text
nums = [1, 3, 1, 1, 2]
→ [5, 0, 3, 4, 0]

nums = [0, 5, 3]
→ [0, 0, 0]

nums = [7]
→ [0]
```

### Giải thích ví dụ

Giá trị `1` nằm ở các chỉ số 0, 2, 3. Tổng khoảng cách của chúng lần lượt là `2 + 3 = 5`, `2 + 1 = 3` và `3 + 1 = 4`. Số `3` và số `2` chỉ xuất hiện một lần nên nhận 0.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, duyệt cả mảng tìm các `j` cùng giá trị: O(n²). Nếu cả mảng cùng một giá trị thì đúng là n² cặp.
- **Bước 1, tách bài:** chỉ các chỉ số cùng giá trị mới ảnh hưởng nhau. **Gom chỉ số theo giá trị** bằng bảng băm; mỗi nhóm tự nhiên đã được sắp xếp tăng dần.
- **Bước 2, khử giá trị tuyệt đối:** trong một nhóm đã sắp xếp `idx[0] < idx[1] < ... < idx[m-1]`, phần tử ở vị trí `t` lớn hơn `t` chỉ số đứng trước và nhỏ hơn `m - t - 1` chỉ số đứng sau. Khi đã biết ai đứng trước ai, `|i - j|` thành hiệu thông thường, và tổng tính được bằng **tổng tiền tố**.
- Với `L` là tổng các chỉ số đứng trước, `T` là tổng cả nhóm:
  - phần trái: `idx[t]·t - L`
  - phần phải: `(T - L - idx[t]) - idx[t]·(m - t - 1)`

### Kiến thức cần có trước

- Bảng băm gom nhóm theo khóa.
- Mẫu tổng khoảng cách tuyệt đối với tổng tiền tố, như [2602. Minimum Operations to Make All Array Elements Equal](08-tim-kiem-nhi-phan.md#p2602).
- Số nguyên 64 bit: tổng có thể vượt 2^31.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, 1, 1, 2]`: nhóm của giá trị 1 là các chỉ số `[0, 2, 3]`, `T = 5`.

```mermaid
flowchart LR
    G["Nhóm giá trị 1:<br/>chỉ số [0, 2, 3], T = 5"] --> A["t = 0, chỉ số 0, L = 0<br/>trái 0, phải 5 - 0 = 5<br/>→ 5"]
    A --> B["t = 1, chỉ số 2, L = 0<br/>trái 2, phải 3 - 2 = 1<br/>→ 3"]
    B --> C["t = 2, chỉ số 3, L = 2<br/>trái 6 - 2 = 4, phải 0<br/>→ 4"]
```

Giá trị 3 và 2 chỉ xuất hiện một lần nên đáp án tại đó là 0; kết quả `[5, 0, 3, 4, 0]`.

Quy trình:

```mermaid
flowchart TD
    S["Gom chỉ số theo giá trị"] --> N["Lấy một nhóm, tính T"]
    N --> W["Duyệt t = 0..m-1 với L đang cộng dồn"]
    W --> F["ans[idx[t]] = trái + phải"]
    F --> L2["L += idx[t]"] --> W
    W -- "hết nhóm" --> N
```

### Các bước giải

1. Dùng bảng băm ánh xạ mỗi giá trị tới danh sách chỉ số của nó.
2. Với mỗi danh sách: tính tổng `T`, đặt `L = 0`.
3. Duyệt `t` từ 0: tính phần trái và phần phải theo công thức, ghi vào `ans[idx[t]]`, rồi cộng `idx[t]` vào `L`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số được thêm vào nhóm một lần và xử lý một lần.
- **Bộ nhớ:** O(n) cho các nhóm.

### Sau bài này bạn nên biết

- **Gom nhóm trước, tính sau**: khi chỉ các phần tử "cùng loại" tương tác, hãy tách bài toán theo nhóm.
- Tổng `|a - b|` trên dãy đã sắp xếp luôn khử được dấu tuyệt đối nhờ tổng tiền tố.
- Cạm bẫy: tràn số (cả mảng cùng giá trị, n = 10^5 cho tổng cỡ 5·10^9); nhầm `L` có hay không tính chính phần tử hiện tại.

### Bài nâng cao gợi ý

- [2121. Intervals Between Identical Elements](01-mang-va-bang-bam.md#p2121): gần như cùng bài, luyện lại công thức.
- [1685. Sum of Absolute Differences in a Sorted Array](#p1685): công thức tiền tố trên một dãy đã sắp xếp.
- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834): tổng khoảng cách trên cây, dùng kỹ thuật đổi gốc.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p2640"></a>2640. Find the Score of All Prefixes of an Array

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/2640-find-the-score-of-all-prefixes-of-an-array/) · **[▶ Xem hoạt hình](../../medium/2640-find-the-score-of-all-prefixes-of-an-array/animation.html)**

### Bài toán hỏi gì

Mỗi phần tử được "biến đổi" bằng cách cộng thêm giá trị lớn nhất xuất hiện từ đầu mảng tới chính nó. Điểm của một tiền tố là tổng các phần tử đã biến đổi trong tiền tố đó; cần trả về điểm của **mọi** tiền tố.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findPrefixScore(nums: int[]) → int[]`

```text
nums = [2, 3, 7, 5, 10]
→ [4, 10, 24, 36, 56]

nums = [1, 1, 2, 4, 8, 16]
→ [2, 4, 8, 16, 32, 64]

nums = [1]
→ [2]
```

### Giải thích ví dụ

Giá trị lớn nhất tính tới từng vị trí là `2, 3, 7, 7, 10`, nên mảng sau biến đổi là `[4, 6, 14, 12, 20]`. Cộng dồn từ trái sang phải được `4, 10, 24, 36, 56`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi tiền tố, tính lại từng giá trị biến đổi và cộng lại: O(n²), hoặc tệ hơn nếu tính lại cả giá trị lớn nhất.
- **Quan sát 1:** giá trị biến đổi của phần tử thứ `i` chỉ phụ thuộc vào `max(nums[0..i])`, và đại lượng này cập nhật được trong O(1) khi đi từ `i - 1` sang `i`.
- **Quan sát 2:** điểm của tiền tố `i` bằng điểm của tiền tố `i - 1` cộng **một** giá trị biến đổi mới. Đây chính là **tổng tiền tố** của dãy giá trị biến đổi.
- Hai đại lượng chạy song song (cực đại chạy và tổng chạy) cho ra mọi đáp án trong một lượt.
- **Bẫy:** tổng có thể tới khoảng 2 · 10^14, vượt kiểu `int` 32 bit. Dùng `long` trong C#; trong JS số thực vẫn biểu diễn chính xác tới 2^53.

### Kiến thức cần có trước

- Tổng tiền tố [1480. Running Sum of 1d Array](01-mang-va-bang-bam.md#p1480).
- Mẫu "cực đại chạy" khi duyệt mảng.
- Ý thức về tràn số khi cộng dồn.

### Ý tưởng và sơ đồ

Với `nums = [2, 3, 7, 5, 10]`:

```mermaid
flowchart LR
    A["x = 2<br/>max = 2, đổi = 4<br/>tổng = 4"] --> B["x = 3<br/>max = 3, đổi = 6<br/>tổng = 10"]
    B --> C["x = 7<br/>max = 7, đổi = 14<br/>tổng = 24"]
    C --> D["x = 5<br/>max = 7, đổi = 12<br/>tổng = 36"]
    D --> E["x = 10<br/>max = 10, đổi = 20<br/>tổng = 56"]
```

```mermaid
flowchart TD
    X["Đọc phần tử x"] --> M["best = max(best, x)"]
    M --> T["total += x + best"]
    T --> P["ghi total vào kết quả"]
    P --> X
```

### Các bước giải

1. Khởi tạo `best = 0`, `total = 0` (kiểu 64 bit).
2. Với mỗi `x`: cập nhật `best = max(best, x)`.
3. Cộng `x + best` vào `total` và ghi `total` vào mảng kết quả.
4. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Khi đáp án cho tiền tố `i` chỉ thêm "một mẩu" so với tiền tố `i - 1`, hãy duy trì đại lượng chạy thay vì tính lại.
- Có thể ghép nhiều đại lượng chạy (max, min, tổng) trong cùng một vòng lặp.
- Luôn ước lượng độ lớn của tổng để chọn kiểu dữ liệu: n · 2 · 10^9 ở đây vượt `int`.

### Bài nâng cao gợi ý

- [1480. Running Sum of 1d Array](01-mang-va-bang-bam.md#p1480): tổng tiền tố ở dạng đơn giản nhất.
- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): dùng cực tiểu chạy để tính lợi nhuận tốt nhất, cùng tư duy "đại lượng chạy".
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tổng chạy kèm quyết định bắt đầu lại, bước tiếp theo của mẫu này.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2659"></a>2659. Make Array Empty

**Độ khó:** Khó · **Tag:** Array, Binary Search, Greedy, Binary Indexed Tree, Segment Tree, Sorting, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/make-array-empty/) · [Lời giải 4 ngôn ngữ](../../hard/2659-make-array-empty/) · **[▶ Xem hoạt hình](../../hard/2659-make-array-empty/animation.html)**

### Bài toán hỏi gì

Các số nguyên phân biệt xếp thành hàng. Mỗi bước: nếu phần tử đầu hàng là nhỏ nhất trong số còn lại thì bỏ nó đi, ngược lại chuyển nó xuống cuối hàng. Đếm số bước cho tới khi hàng rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countOperationsToEmptyArray(nums: int[]) → int`

```text
nums = [3, 4, -1]
→ 5

nums = [1, 2, 4, 3]
→ 5

nums = [1, 2, 3]
→ 3
```

### Giải thích ví dụ

Hàng là `[3, 4, -1]`: `3` và `4` chưa phải nhỏ nhất nên lần lượt bị chuyển xuống cuối (2 bước), rồi `-1` ở đầu hàng được bỏ. Hàng còn `[3, 4]`, bỏ `3` rồi bỏ `4`. Tổng cộng `2 + 3 = 5` bước.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`
- Các giá trị trong `nums` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** mô phỏng bằng hàng đợi. Mỗi lần xoay có thể đi gần hết hàng, tổng có thể tới O(n²) bước, quá chậm với n = 10⁵.
- **Đổi góc nhìn:** việc chuyển đầu hàng xuống cuối giống như một **con trỏ quét vòng tròn** trên mảng ban đầu; phần tử bị xóa thì biến mất khỏi vòng. Các phần tử bị xóa theo **thứ tự tăng dần của giá trị**.
- Gọi `pos[0], pos[1], ...` là vị trí ban đầu của các phần tử theo thứ tự giá trị tăng dần. Con trỏ đang đứng ngay sau `pos[i-1]` và phải đi tới `pos[i]`.
  - Nếu `pos[i] > pos[i-1]`: con trỏ đi thẳng tới, không vòng lại.
  - Nếu `pos[i] < pos[i-1]`: con trỏ phải **đi hết một vòng**. Sau khi đã xóa `i` phần tử, vòng còn `n - i` phần tử.
- **Mẹo đếm:** thay vì đếm từng đoạn đường, đếm theo vòng. Mỗi bước (xoay hay xóa) là một lần con trỏ đi qua một phần tử, và trong một vòng quét, mỗi phần tử còn sống được đi qua đúng một lần. Vòng đầu tiên đi qua cả `n` phần tử: `n` bước. Mỗi lần vị trí giảm (`pos[i] < pos[i-1]`) là một vòng mới, đi qua `n - i` phần tử còn lại: thêm `n - i` bước. Ta được công thức gọn:

  `ops = n + Σ (n - i)` với mọi `i` mà `pos[i] < pos[i-1]`.
- Chỉ cần sắp xếp chỉ số theo giá trị: O(n log n). (Lời giải khác dùng cây Fenwick để đếm số phần tử còn lại giữa hai vị trí; cùng ý tưởng, nhiều code hơn.)

### Kiến thức cần có trước

- Sắp xếp chỉ số theo khóa (argsort).
- Mô hình hàng đợi vòng tròn.
- Tư duy "đếm đóng góp" thay vì mô phỏng.

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 4, -1]`. Thứ tự giá trị: -1 (vị trí 2), 3 (vị trí 0), 4 (vị trí 1). Vậy `pos = [2, 0, 1]`.

```mermaid
flowchart LR
    S["ops = n = 3"] --> A["i = 1: pos 0 < pos 2<br/>vòng lại, còn 2 phần tử<br/>ops = 5"]
    A --> B["i = 2: pos 1 > pos 0<br/>đi thẳng, ops = 5"]
    B --> R(["5"])
```

Đối chiếu mô phỏng: `[3,4,-1]` → xoay 3 → xoay 4 → xóa -1 → `[3,4]` → xóa 3 → xóa 4: 5 bước.

```mermaid
flowchart TD
    P["Sắp xếp chỉ số theo giá trị → pos"] --> I["ops = n, i = 1"]
    I --> Q{"pos[i] < pos[i-1]?"}
    Q -- "Có" --> W["ops += n - i<br/>(một vòng qua phần tử còn lại)"]
    Q -- "Không" --> K["Không tốn thêm"]
    W --> N["i += 1"]
    K --> N
    N --> Q
```

### Các bước giải

1. Tạo mảng chỉ số `0..n-1`, sắp xếp theo `nums`.
2. `ops = n`.
3. Với `i` từ 1 đến `n - 1`: nếu `pos[i] < pos[i - 1]` thì `ops += n - i`.
4. Trả về `ops` (kiểu 64 bit vì có thể vượt 2³¹).

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho mảng chỉ số.

### Sau bài này bạn nên biết

- Thao tác "xoay đầu xuống cuối" trên hàng đợi tương đương một con trỏ quét vòng; hãy suy nghĩ trên **vị trí ban đầu**.
- Khi thứ tự xử lý được quyết định bởi giá trị, sắp xếp chỉ số theo giá trị là bước đầu tiên tự nhiên.
- Đếm theo "mỗi vòng đóng góp bao nhiêu" thường gọn hơn đếm từng khoảng cách.
- Đáp án cỡ n²/2: nhớ dùng `long` trong C#.

### Bài nâng cao gợi ý

- [950. Reveal Cards In Increasing Order](12-ma-tran-khoang-mo-phong.md#p0950): mô phỏng hàng đợi xoay vòng ngược chiều.
- [2073. Time Needed to Buy Tickets](12-ma-tran-khoang-mo-phong.md#p2073): hàng đợi xoay vòng, đếm bằng công thức thay vì mô phỏng.
- [315. Count of Smaller Numbers After Self](#p0315): cây Fenwick đếm phần tử theo vị trí, công cụ của lời giải thay thế.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Ordered Set, Segment Tree, Sorting)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [2179. Count Good Triplets in an Array](#p2179) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)

---

## <a id="p2681"></a>2681. Power of Heroes

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/power-of-heroes/) · [Lời giải 4 ngôn ngữ](../../hard/2681-power-of-heroes/) · **[▶ Xem hoạt hình](../../hard/2681-power-of-heroes/animation.html)**

### Bài toán hỏi gì

Mỗi nhóm khác rỗng các phần tử của mảng có "sức mạnh" bằng (phần tử lớn nhất)² nhân (phần tử nhỏ nhất). Hãy tính tổng sức mạnh của tất cả các nhóm có thể chọn, lấy modulo 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumOfPower(nums: int[]) → int`

```text
nums = [2, 1, 4]
→ 141

nums = [1, 1, 1]
→ 7

nums = [5]
→ 125
```

### Giải thích ví dụ

Các nhóm một phần tử `{1}`, `{2}`, `{4}` có sức mạnh `1, 8, 64`. Nhóm `{1, 2}` được `2² · 1 = 4`, `{2, 4}` được `4² · 2 = 32`, còn `{1, 4}` và `{1, 2, 4}` đều được `4² · 1 = 16`. Tổng là `1 + 8 + 64 + 4 + 32 + 16 + 16 = 141`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi tập con, tìm max và min rồi cộng. Có 2^n tập con, với `n` tới 10^5 thì không thể.
- **Quan sát 1:** sức mạnh của một nhóm chỉ phụ thuộc vào **max** và **min**, không phụ thuộc vị trí trong mảng. Vậy được phép **sắp xếp** mảng mà đáp án không đổi.
- **Quan sát 2 (đóng góp):** thay vì duyệt từng nhóm, hãy **cố định phần tử lớn nhất**. Sau khi sắp tăng dần, xét `nums[i]` là max (với các giá trị bằng nhau, coi phần tử ở chỉ số lớn nhất là max để không đếm trùng). Khi đó:
  - Nhóm chỉ gồm `{nums[i]}`: đóng góp `nums[i]² · nums[i]`.
  - Nhóm có min là `nums[j]` với `j < i`: các phần tử nằm giữa `j` và `i` tuỳ ý có hoặc không, tức `2^(i-j-1)` nhóm, mỗi nhóm đóng góp `nums[i]² · nums[j]`.
- Gộp lại: đóng góp của `nums[i]` là `nums[i]² · (nums[i] + s_i)` với `s_i = Σ_{j<i} nums[j] · 2^(i-j-1)`.
- **Quan sát 3 (cập nhật O(1)):** khi chuyển từ `i` sang `i + 1`, mọi số mũ tăng thêm 1 (nhân đôi) và có thêm số hạng `nums[i] · 2^0`. Vậy `s_{i+1} = 2 · s_i + nums[i]`. Cả bài chỉ còn một vòng lặp.

### Kiến thức cần có trước

- Kỹ thuật **đếm đóng góp**: cố định một vai trò (max, min) rồi đếm số tập con nhận phần tử đó ở vai trò ấy.
- Số tập con của `m` phần tử là `2^m`.
- Số học modulo: nhân hai số dưới 10^9 + 7 có thể tới 10^18, cần `long` (C#) hoặc `BigInt` (JS/TS).

### Ý tưởng và sơ đồ

Mảng `[2, 1, 4]` sau khi sắp là `[1, 2, 4]`. Lần theo từng phần tử làm max:

```mermaid
flowchart TD
    A["x = 1, s = 0<br/>đóng góp 1² · (0 + 1) = 1<br/>tổng = 1, s = 2·0 + 1 = 1"] --> B["x = 2, s = 1<br/>đóng góp 2² · (1 + 2) = 12<br/>tổng = 13, s = 2·1 + 2 = 4"]
    B --> C["x = 4, s = 4<br/>đóng góp 4² · (4 + 4) = 128<br/>tổng = 141, s = 2·4 + 4 = 12"]
    C --> R(["Đáp án 141"])
```

Vì sao `s = 4` khi `x = 4`? Hãy liệt kê các nhóm có max là 4 và min đứng trước:

```mermaid
flowchart LR
    M["max = 4"] --> J1["min = 1<br/>phần tử giữa: {2} chọn hoặc bỏ<br/>2 nhóm: {1,4}, {1,2,4}<br/>góp 1 · 2 = 2"]
    M --> J2["min = 2<br/>không có phần tử giữa<br/>1 nhóm: {2,4}<br/>góp 2 · 1 = 2"]
    J1 --> S["s = 2 + 2 = 4"]
    J2 --> S
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Khởi tạo `s = 0`, `total = 0`.
3. Với mỗi `x` theo thứ tự: `total += x² · (s + x)`, rồi `s = 2 · s + x`, tất cả lấy modulo 10^9 + 7.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, vòng lặp chính O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp (O(1) thêm nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Khi đề cộng một đại lượng trên **mọi tập con** mà đại lượng chỉ phụ thuộc max/min, hãy **sắp xếp** rồi **cố định max** (hoặc min) và đếm đóng góp.
- Tổng có trọng số luỹ thừa 2 như `Σ a_j · 2^(i-j-1)` có công thức truy hồi `s = 2s + a`, tương tự cách đọc số nhị phân từ trái sang phải.
- Giá trị bằng nhau không gây đếm trùng nếu quy ước rõ "max là phần tử có chỉ số lớn nhất trong nhóm" sau khi sắp.
- Luôn lấy modulo sau **mỗi** phép nhân; trong JS số thực chỉ chính xác tới 2^53.

### Bài nâng cao gợi ý

- [891. Sum of Subsequence Widths](05-toan-va-bit.md#p0891): cùng ý tưởng sắp xếp và đếm số tập con nhận một phần tử làm max hoặc min.
- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): đếm đóng góp của từng phần tử làm min, nhưng cho mảng con liên tục (dùng ngăn xếp đơn điệu).
- [2104. Sum of Subarray Ranges](07-ngan-xep.md#p2104): kết hợp đóng góp của max và min trên mọi mảng con.
- [1863. Sum of All Subset XOR Totals](05-toan-va-bit.md#p1863): tổng trên mọi tập con, giải bằng nhận xét theo từng bit.

### Bài liên quan (cùng tag)

- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Dynamic Programming, Math, Sorting)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Dynamic Programming, Math, Prefix Sum)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Dynamic Programming, Math, Sorting)
- [1478. Allocate Mailboxes](10-quy-hoach-dong.md#p1478) (Array, Dynamic Programming, Math, Sorting)
- [1524. Number of Sub-arrays With Odd Sum](#p1524) (Array, Dynamic Programming, Math, Prefix Sum)
- [1872. Stone Game VIII](10-quy-hoach-dong.md#p1872) (Array, Dynamic Programming, Math, Prefix Sum)

---

## <a id="p2772"></a>2772. Apply Operations to Make All Array Elements Equal to Zero

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/) · [Lời giải 4 ngôn ngữ](../../medium/2772-apply-operations-to-make-all-array-elements-equal-to-zero/) · **[▶ Xem hoạt hình](../../medium/2772-apply-operations-to-make-all-array-elements-equal-to-zero/animation.html)**

### Bài toán hỏi gì

Mỗi thao tác chọn một đoạn liên tiếp dài đúng `k` và giảm mọi phần tử trong đoạn đi 1. Hỏi có thể đưa toàn bộ mảng về 0 hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkArray(nums: int[], k: int) → bool`

```text
nums = [2, 2, 3, 1, 1, 0], k = 3
→ true

nums = [1, 3, 1, 1], k = 2
→ false

nums = [0], k = 1
→ true
```

### Giải thích ví dụ

Giảm đoạn ba phần tử đầu hai lần thì mảng thành `[0, 0, 1, 1, 1, 0]`, rồi giảm đoạn từ chỉ số 2 đến 4 một lần là toàn bộ về 0. Ở ví dụ thứ hai, muốn `1` ở đầu về 0 phải giảm đoạn `[1, 3]` đúng một lần, còn `[0, 2, 1, 1]`; giảm tiếp để số `2` về 0 thì số bên cạnh thành âm.

### Giới hạn

- `1 ≤ k ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** mô phỏng: tại mỗi vị trí, trừ trực tiếp `k` phần tử phía sau. Mỗi lần trừ tốn O(k), tổng O(n·k), có thể tới 10^10.
- **Quan sát tham lam (bị ép buộc):** nhìn phần tử **trái nhất** chưa bằng 0. Những đoạn bắt đầu bên trái nó đã được quyết định xong; chỉ còn các đoạn **bắt đầu đúng tại nó** mới giảm được nó. Nếu nó còn giá trị `v`, thì phải có đúng `v` đoạn bắt đầu tại đây: ít hơn thì nó còn dương, nhiều hơn thì nó âm. Không có lựa chọn nào khác, nên tham lam là đúng.
- **Hai cách thất bại:** giá trị hiện tại đã âm (bị trừ quá tay bởi các đoạn trước), hoặc cần mở đoạn nhưng không đủ chỗ (`i + k > n`).
- **Tăng tốc phép trừ hàng loạt:** "trừ `v` cho k phần tử tiếp theo" là cộng trên một đoạn. Dùng **mảng hiệu**: giữ biến `active` là tổng lượng đang bị trừ tại vị trí hiện tại; khi mở `v` đoạn tại `i` thì `active += v` và ghi `diff[i + k] -= v` để tới đó tự hết hiệu lực. Mỗi vị trí O(1).

### Kiến thức cần có trước

- Mảng hiệu (difference array) để cộng trên đoạn trong O(1).
- Lập luận tham lam "phần tử trái nhất bị ép buộc", giống bài lật bit theo cửa sổ.
- Tổng tiền tố, nền tảng của mảng hiệu.

### Ý tưởng và sơ đồ

Quyết định tại mỗi vị trí:

```mermaid
flowchart TD
    I["Vị trí i"] --> A["active += diff[i]"]
    A --> N["need = nums[i] - active"]
    N --> Q1{"need < 0?"}
    Q1 -- "Có" --> F1(["false: bị trừ quá tay"])
    Q1 -- "Không" --> Q2{"need > 0?"}
    Q2 -- "Không" --> NX["Sang i + 1"]
    Q2 -- "Có" --> Q3{"i + k > n?"}
    Q3 -- "Có" --> F2(["false: không đủ chỗ mở đoạn"])
    Q3 -- "Không" --> O["active += need<br/>diff[i+k] -= need"]
    O --> NX
```

Ví dụ `nums = [2, 2, 3, 1, 1, 0]`, `k = 3`:

```mermaid
flowchart LR
    S0["i0: need 2<br/>mở 2 đoạn, active 2<br/>diff[3] = -2"] --> S1["i1: need 0"]
    S1 --> S2["i2: need 1<br/>mở 1 đoạn, active 3<br/>diff[5] = -1"]
    S2 --> S3["i3: active 1<br/>need 0"]
    S3 --> S4["i4: need 0"]
    S4 --> S5["i5: active 0<br/>need 0"]
    S5 --> R(["true"])
```

### Các bước giải

1. Tạo `diff` dài `n + 1` toàn 0, `active = 0`.
2. Với mỗi `i`:
   - `active += diff[i]`.
   - `need = nums[i] - active`; nếu âm, trả về false.
   - Nếu `need > 0`: nếu `i + k > n` trả về false; ngược lại `active += need`, `diff[i + k] -= need`.
3. Trả về true.

### Độ phức tạp

- **Thời gian:** O(n), mỗi vị trí làm việc hằng số.
- **Bộ nhớ:** O(n) cho mảng hiệu.

### Sau bài này bạn nên biết

- Khi thao tác là "một cửa sổ cố định", phần tử trái nhất thường **bị ép** phải xử lý bởi cửa sổ bắt đầu tại nó: tham lam từ trái sang phải.
- Mảng hiệu biến "cộng trên đoạn" thành hai thao tác điểm; kết hợp với biến chạy để đọc giá trị hiện tại.
- Kiểm tra cả hai hướng sai: thiếu (không đủ chỗ) và thừa (âm).

### Bài nâng cao gợi ý

- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995): cùng lập luận tham lam + mảng hiệu, nhưng thao tác là lật bit.
- [1109. Corporate Flight Bookings](#p1109): luyện mảng hiệu cơ bản.
- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526): thao tác trên đoạn có độ dài tự do, tham lam theo chênh lệch liền kề.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2817"></a>2817. Minimum Absolute Difference Between Elements With Constraint

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-absolute-difference-between-elements-with-constraint/) · [Lời giải 4 ngôn ngữ](../../medium/2817-minimum-absolute-difference-between-elements-with-constraint/) · **[▶ Xem hoạt hình](../../medium/2817-minimum-absolute-difference-between-elements-with-constraint/animation.html)**

### Bài toán hỏi gì

Tìm hiệu tuyệt đối nhỏ nhất giữa hai giá trị trong mảng sao cho vị trí của chúng cách nhau ít nhất `x`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minAbsoluteDifference(nums: int[], x: int) → int`

```text
nums = [4, 3, 2, 4], x = 2
→ 0

nums = [5, 3, 2, 10, 15], x = 1
→ 1

nums = [1, 2, 3, 4], x = 3
→ 3
```

### Giải thích ví dụ

Hai số `4` ở chỉ số 0 và 3 cách nhau 3 vị trí, không ít hơn `x = 2`, và hiệu của chúng bằng 0. Hiệu tuyệt đối không thể nhỏ hơn 0 nên đây là đáp án.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `0 ≤ x < nums.length`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp `(i, j)` với `|i - j| >= x`: O(n²), quá chậm với n = 10⁵.
- **Cố định một đầu:** duyệt `j` từ `x` tới cuối. Các đối tác hợp lệ ở bên trái `j` là chỉ số `0..j-x`, và tập này **chỉ lớn dần** khi `j` tăng: mỗi bước chỉ thêm đúng `nums[j - x]`. (Cặp có đối tác bên phải được xét khi `j` là đầu bên phải.)
- **Trong tập đó, đối tác tốt nhất** của `nums[j]` là giá trị gần nó nhất: phần tử lớn nhất `<= nums[j]` (tiền nhiệm) hoặc nhỏ nhất `> nums[j]` (kế nhiệm). Đây là truy vấn kinh điển của **tập có thứ tự**.
- C# có `SortedSet`, nhưng Python, JavaScript và TypeScript không có sẵn. Để cả bốn ngôn ngữ dùng cùng một thuật toán, ta tự dựng tập có thứ tự bằng **nén toạ độ + cây Fenwick** đếm số phần tử theo hạng: tổng tiền tố cho biết có bao nhiêu phần tử `<= nums[j]`, và truy vấn "phần tử nhỏ thứ k" (nhảy nhị phân trên cây Fenwick) biến con số đó thành tiền nhiệm và kế nhiệm.
- Với `x = 0`, một phần tử được ghép với chính nó, nên đáp án là 0.

### Kiến thức cần có trước

- Nén toạ độ: sắp xếp giá trị phân biệt và đánh hạng.
- Cây Fenwick (BIT): cập nhật điểm, tổng tiền tố, tìm phần tử thứ k, như trong [315. Count of Smaller Numbers After Self](#p0315).
- Tìm nhị phân tiền nhiệm/kế nhiệm trên tập đã sắp xếp.

### Ý tưởng và sơ đồ

Một bước của vòng quét:

```mermaid
flowchart TD
    A["Thêm hạng của nums[j - x] vào cây Fenwick"] --> B["below = số phần tử <= nums[j]"]
    B --> C{"below > 0?"}
    C -- "Có" --> P["Tiền nhiệm = phần tử thứ below<br/>cập nhật nums[j] - tiền nhiệm"]
    C -- "Không" --> D
    P --> D{"below < size?"}
    D -- "Có" --> S["Kế nhiệm = phần tử thứ below + 1<br/>cập nhật kế nhiệm - nums[j]"]
    D -- "Không" --> N["j = j + 1"]
    S --> N
```

Lần theo `nums = [5, 3, 2, 10, 15]`, `x = 1`:

```mermaid
flowchart LR
    J1["j = 1: tập {5}<br/>so 3 với 5: 2"] --> J2["j = 2: tập {3, 5}<br/>so 2 với 3: 1"]
    J2 --> J3["j = 3: tập {2, 3, 5}<br/>so 10 với 5: 5"]
    J3 --> J4["j = 4: tập {2, 3, 5, 10}<br/>so 15 với 10: 5"]
    J4 --> R(["Đáp án 1"])
```

### Các bước giải

1. Nếu `x == 0`, trả về 0.
2. Sắp xếp các giá trị phân biệt, gán hạng `1..m`.
3. Với `j = x .. n-1`: thêm hạng của `nums[j - x]` vào cây; `below = prefix(hạng của nums[j])`.
4. Nếu `below > 0`, tiền nhiệm là phần tử thứ `below`; nếu `below < size`, kế nhiệm là phần tử thứ `below + 1`; cập nhật đáp án.
5. Dừng sớm nếu đáp án bằng 0; trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp, và mỗi thao tác Fenwick O(log n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Ràng buộc "cách nhau ít nhất `x`" biến thành **cửa sổ chỉ lớn dần**: thêm `nums[j - x]` trước khi xét `j`.
- "Giá trị gần nhất trong tập động" = tiền nhiệm/kế nhiệm trong tập có thứ tự.
- Khi ngôn ngữ thiếu cây cân bằng, Fenwick trên hạng đã nén là cách thay thế gọn: tổng tiền tố + tìm phần tử thứ k.
- Hiệu có thể tới gần 1e9, vẫn vừa `int`, nhưng tính bằng `long` cho an toàn khi trừ.

### Bài nâng cao gợi ý

- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): tìm cặp gần giá trị trong cửa sổ chỉ số, dùng tập có thứ tự hoặc chia xô.
- [315. Count of Smaller Numbers After Self](#p0315): Fenwick trên hạng nén, luyện đúng công cụ của bài này.
- [1818. Minimum Absolute Sum Difference](08-tim-kiem-nhi-phan.md#p1818): tìm giá trị gần nhất bằng tìm nhị phân trên mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Search, Ordered Set)
- [327. Count of Range Sum](#p0327) (Array, Binary Search, Ordered Set)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Ordered Set)
- [456. 132 Pattern](07-ngan-xep.md#p0456) (Array, Binary Search, Ordered Set)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Ordered Set)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Ordered Set)

---

## <a id="p2845"></a>2845. Count of Interesting Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-of-interesting-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/2845-count-of-interesting-subarrays/) · **[▶ Xem hoạt hình](../../medium/2845-count-of-interesting-subarrays/animation.html)**

### Bài toán hỏi gì

Gọi một phần tử là "được đánh dấu" nếu nó chia cho `modulo` dư `k`. Đếm số mảng con liên tiếp mà số phần tử được đánh dấu, lấy dư cho `modulo`, cũng bằng `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countInterestingSubarrays(nums: int[], modulo: int, k: int) → int`

```text
nums = [3, 2, 4], modulo = 2, k = 1
→ 3

nums = [3, 1, 9, 6], modulo = 3, k = 0
→ 2

nums = [5], modulo = 5, k = 0
→ 0
```

### Giải thích ví dụ

Chỉ có `3` chia 2 dư 1 nên là phần tử được đánh dấu duy nhất. Các mảng con chứa nó là `[3]`, `[3, 2]` và `[3, 2, 4]`, mỗi mảng có đúng 1 phần tử được đánh dấu và `1` chia 2 dư 1. Các mảng con khác có 0 phần tử được đánh dấu nên không đạt.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ modulo ≤ 10⁹`
- `0 ≤ k < modulo`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi cặp đầu–cuối và đếm phần tử được đánh dấu, O(n²) (có tổng tiền tố) với `n` tới 10⁵, quá chậm.
- **Bước đơn giản hóa:** thay mỗi phần tử bằng 1 nếu được đánh dấu, 0 nếu không. Giá trị cụ thể của phần tử không còn quan trọng; bài toán thành đếm mảng con có **tổng** thỏa điều kiện.
- **Tổng tiền tố:** gọi `P[i]` là số phần tử được đánh dấu trong `i` phần tử đầu. Mảng con `(l, r]` có tổng `P[r] - P[l]`. Điều kiện `(P[r] - P[l]) mod modulo = k` tương đương `P[l] ≡ P[r] - k (mod modulo)`.
- Đây chính là mẫu **"phần bù trên tổng tiền tố"** như bài đếm mảng con có tổng bằng K: khi đứng ở `r`, hỏi "đã có bao nhiêu tiền tố trước đó có số dư bằng `(P[r] - k) mod modulo`?". Bảng băm trả lời trong O(1).
- Lưu tiền tố theo modulo để giá trị nhỏ, và nhớ chuẩn hóa số dư âm (C#, JS, TS có `%` trả về số âm).

### Kiến thức cần có trước

- Tổng tiền tố và mẫu "phần bù" của [1. Two Sum](01-mang-va-bang-bam.md#p0001), [560. Subarray Sum Equals K](#p0560).
- Số học đồng dư: `(a - b) mod m = k` tương đương `b ≡ a - k (mod m)`.
- Lấy dư không âm: `((x % m) + m) % m`.

### Ý tưởng và sơ đồ

Một bước của vòng lặp:

```mermaid
flowchart TD
    A["Đọc x"] --> M{"x mod modulo = k?"}
    M -- "có" --> I["prefix = (prefix + 1) mod modulo"]
    M -- "không" --> L
    I --> L["ans += seen[(prefix - k) mod modulo]"]
    L --> S["seen[prefix] += 1"]
```

Lần theo `nums = [3, 2, 4]`, `modulo = 2`, `k = 1` (chỉ 3 được đánh dấu):

```mermaid
flowchart LR
    S0["Khởi đầu: seen = {0: 1}"] --> A["x = 3: prefix = 1<br/>cần 0: +1"]
    A --> B["x = 2: prefix = 1<br/>cần 0: +1"]
    B --> C["x = 4: prefix = 1<br/>cần 0: +1"]
    C --> R(["Đáp án = 3"])
```

Ba mảng con thỏa là `[3]`, `[3, 2]`, `[3, 2, 4]`, mỗi cái đều bắt đầu từ tiền tố rỗng (`P = 0`).

### Các bước giải

1. `seen = {0: 1}` cho tiền tố rỗng, `prefix = 0`, `ans = 0`.
2. Với mỗi phần tử: nếu được đánh dấu, `prefix = (prefix + 1) mod modulo`.
3. Cộng `seen[(prefix - k) mod modulo]` (chuẩn hóa không âm) vào `ans`.
4. Tăng `seen[prefix]`.
5. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử một lần tra và một lần cập nhật bảng băm.
- **Bộ nhớ:** O(min(n, modulo)) cho bảng băm.

### Sau bài này bạn nên biết

- Biến điều kiện về dạng **0/1** rồi đếm bằng tổng tiền tố là một bước đơn giản hóa rất mạnh.
- Mẫu "tra trước, lưu sau" với `seen = {0: 1}` để tính cả mảng con bắt đầu từ đầu mảng.
- Đáp án có thể tới khoảng `n²/2`, cần kiểu 64 bit trong C#. Trường hợp `modulo = 1` khiến mọi mảng con đều thỏa.

### Bài nâng cao gợi ý

- [974. Subarray Sums Divisible by K](#p0974): cùng mẫu tổng tiền tố theo modulo.
- [1248. Count Number of Nice Subarrays](03-cua-so-truot.md#p1248): cũng là đếm phần tử "được đánh dấu" (số lẻ) trong mảng con.
- [523. Continuous Subarray Sum](#p0523): tổng tiền tố theo modulo kèm điều kiện độ dài.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p2873"></a>2873. Maximum Value of an Ordered Triplet I

**Độ khó:** Dễ · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-i/) · [Lời giải 4 ngôn ngữ](../../easy/2873-maximum-value-of-an-ordered-triplet-i/) · **[▶ Xem hoạt hình](../../easy/2873-maximum-value-of-an-ordered-triplet-i/animation.html)**

### Bài toán hỏi gì

Với ba chỉ số `i < j < k`, giá trị của bộ ba là `(nums[i] - nums[j]) * nums[k]`. Tìm giá trị lớn nhất, hoặc 0 nếu mọi bộ ba đều cho số âm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumTripletValue(nums: int[]) → int`

```text
nums = [12, 6, 1, 2, 7]
→ 77

nums = [1, 10, 3, 4, 19]
→ 133

nums = [1, 2, 3]
→ 0
```

### Giải thích ví dụ

Chọn các chỉ số `(0, 2, 4)`, giá trị là `(12 - 1) * 7 = 77`. Đây là hiệu lớn nhất có thể nhân với số lớn nhất đứng sau. Ở ví dụ thứ ba, mảng tăng dần nên hiệu `1 - 2` âm, kết quả là 0.

### Giới hạn

- `3 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** ba vòng lặp, O(n³). Với bản dễ này (n nhỏ) vẫn chạy được, nhưng hãy tìm cách tốt hơn vì bản khó [2874. Maximum Value of an Ordered Triplet II](#p2874) cần nó.
- **Cố định phần tử cuối:** khi `k` cố định, `nums[k]` dương, nên ta muốn `nums[i] - nums[j]` lớn nhất với `i < j < k`. Đây là một đại lượng chỉ phụ thuộc vào **tiền tố** trước `k`.
- **Lặp lại ý đó một tầng nữa:** khi `j` cố định, `nums[i] - nums[j]` lớn nhất khi `nums[i]` là giá trị lớn nhất trước `j`.
- Vậy khi quét trái sang phải, chỉ cần giữ hai con số: `maxI` (giá trị lớn nhất đã gặp) và `maxDiff` (hiệu lớn nhất `nums[i] - nums[j]` đã gặp). Mỗi phần tử mới lần lượt đóng vai `k`, rồi `j`, rồi `i`. Thứ tự cập nhật này đảm bảo `i < j < k`.
- Vì đáp án tối thiểu là 0, khởi tạo mọi thứ bằng 0 là đủ.

### Kiến thức cần có trước

- Mẫu "giữ giá trị tốt nhất của tiền tố", như trong [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121).
- Tư duy "cố định phần tử bên phải, hỏi điều tốt nhất bên trái".

### Ý tưởng và sơ đồ

Mỗi phần tử `x` được dùng theo ba vai, theo đúng thứ tự:

```mermaid
flowchart LR
    X["Phần tử x"] --> K["Vai k:<br/>best = max(best, maxDiff * x)"]
    K --> J["Vai j:<br/>maxDiff = max(maxDiff, maxI - x)"]
    J --> I["Vai i:<br/>maxI = max(maxI, x)"]
```

Lần theo `nums = [12, 6, 1, 2, 7]`:

```mermaid
flowchart TD
    A["x = 12: best 0, maxDiff 0, maxI 12"] --> B["x = 6: best 0, maxDiff 6, maxI 12"]
    B --> C["x = 1: best 6, maxDiff 11, maxI 12"]
    C --> D["x = 2: best 22, maxDiff 11, maxI 12"]
    D --> E["x = 7: best 77, maxDiff 11, maxI 12"]
    E --> R(["Đáp án 77 = (12 - 1) * 7"])
```

### Các bước giải

1. `best = maxI = maxDiff = 0`.
2. Với mỗi `x`: cập nhật `best` bằng `maxDiff * x`, rồi `maxDiff` bằng `maxI - x`, rồi `maxI` bằng `x`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài nhiều chỉ số có thứ tự `i < j < k` thường giải bằng cách **giữ "tốt nhất của tiền tố" cho từng tầng**, cập nhật từ tầng ngoài vào trong.
- Thứ tự cập nhật trong vòng lặp chính là cách giữ ràng buộc chỉ số; đảo thứ tự sẽ cho phép `i = j` hoặc `j = k`.
- Tích có thể tới 10^12 ở bản khó: dùng kiểu `long` trong C#.

### Bài nâng cao gợi ý

- [2874. Maximum Value of an Ordered Triplet II](#p2874): cùng bài với n lớn, chỉ lời giải O(n) mới qua.
- [1014. Best Sightseeing Pair](10-quy-hoach-dong.md#p1014): cặp chỉ số, giữ giá trị tốt nhất của tiền tố đã cộng bù chỉ số.
- [334. Increasing Triplet Subsequence](11-tham-lam.md#p0334): bộ ba có thứ tự, cũng chỉ cần giữ vài giá trị khi quét.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2874"></a>2874. Maximum Value of an Ordered Triplet II

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2874-maximum-value-of-an-ordered-triplet-ii/) · **[▶ Xem hoạt hình](../../medium/2874-maximum-value-of-an-ordered-triplet-ii/animation.html)**

### Bài toán hỏi gì

Giống [2873. Maximum Value of an Ordered Triplet I](#p2873): với `i < j < k`, giá trị bộ ba là `(nums[i] - nums[j]) * nums[k]`, tìm giá trị lớn nhất (hoặc 0). Khác biệt là mảng dài tới 10^5 phần tử, nên lời giải phải gần tuyến tính.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumTripletValue(nums: int[]) → int`

```text
nums = [12, 6, 1, 2, 7]
→ 77

nums = [1, 10, 3, 4, 19]
→ 133

nums = [1, 2, 3]
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, chọn các chỉ số `(1, 2, 4)`: `(10 - 3) * 19 = 133`. Số `10` lớn nhất trong các số đứng trước, `3` nhỏ nhất trong các số sau nó và trước `19`, còn `19` là số nhân lớn nhất.

### Giới hạn

- `3 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** O(n³) là 10^15 phép tính; kể cả O(n²) với cách cố định `j` rồi tìm max hai bên cũng là 10^10. Cả hai đều quá chậm.
- **Tách ba chỉ số thành các câu hỏi độc lập:** cố định `j` ở giữa. Vì `nums[k] > 0` và ta muốn tích lớn, với `j` cố định cần `nums[i]` **lớn nhất bên trái** và `nums[k]` **lớn nhất bên phải**. Hai giá trị này là max tiền tố và max hậu tố, tính trước được trong O(n). Đây là lời giải O(n) với O(n) bộ nhớ.
- **Gọn hơn nữa:** cố định `k` thay vì `j`. Khi đó cần `max(nums[i] - nums[j])` trên tiền tố, và đại lượng này tự nó cũng cập nhật được từ max tiền tố. Ta giữ hai biến `maxI`, `maxDiff` khi quét, không cần mảng phụ: O(n) thời gian, O(1) bộ nhớ.
- Cả hai cách đều dựa trên cùng một ý: **cố định một chỉ số, mọi thứ còn lại là "tốt nhất của tiền tố/hậu tố"**.

### Kiến thức cần có trước

- Lời giải của [2873. Maximum Value of an Ordered Triplet I](#p2873).
- Mảng max tiền tố / max hậu tố.
- Tràn số: tích tới 10^12 vượt `int` 32 bit.

### Ý tưởng và sơ đồ

Hai lời giải O(n) đặt cạnh nhau:

```mermaid
flowchart TD
    P["Cố định một chỉ số"] --> J["Cố định j ở giữa"]
    P --> K["Cố định k ở cuối"]
    J --> J1["Cần max bên trái và max bên phải<br/>mảng prefixMax, suffixMax<br/>O(n) bộ nhớ"]
    K --> K1["Cần max(nums[i] - nums[j]) bên trái<br/>giữ maxI và maxDiff khi quét<br/>O(1) bộ nhớ"]
```

Lời giải của repo đi theo nhánh "cố định `k`". Lần theo `nums = [1, 10, 3, 4, 19]`:

```mermaid
flowchart LR
    A["x = 1<br/>maxI 1"] --> B["x = 10<br/>maxI 10"]
    B --> C["x = 3<br/>maxDiff 7"]
    C --> D["x = 4<br/>best 28"]
    D --> E["x = 19<br/>best 133"]
```

Đáp án 133 = (10 - 3) * 19.

### Các bước giải

1. `best = maxI = maxDiff = 0` (dùng số nguyên 64 bit cho `best`).
2. Với mỗi `x`, theo thứ tự: `best = max(best, maxDiff * x)`, `maxDiff = max(maxDiff, maxI - x)`, `maxI = max(maxI, x)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài nhiều chỉ số có thứ tự, hãy hỏi: **cố định chỉ số nào** thì phần còn lại tách thành các đại lượng tiền tố/hậu tố đơn giản?
- Mảng tiền tố/hậu tố là bước trung gian dễ nghĩ; thường có thể nén về vài biến khi chỉ cần một chiều quét.
- Luôn kiểm tra giới hạn tích; trong C# đây là `long`, trong JS số thực vẫn chính xác tới 2^53.

### Bài nâng cao gợi ý

- [2909. Minimum Sum of Mountain Triplets II](#p2909): cố định đỉnh giữa, dùng min tiền tố và min hậu tố.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): max tiền tố và max hậu tố quyết định lượng nước ở mỗi cột.
- [1014. Best Sightseeing Pair](10-quy-hoach-dong.md#p1014): phiên bản hai chỉ số của cùng mẫu quét.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2909"></a>2909. Minimum Sum of Mountain Triplets II

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-sum-of-mountain-triplets-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2909-minimum-sum-of-mountain-triplets-ii/) · **[▶ Xem hoạt hình](../../medium/2909-minimum-sum-of-mountain-triplets-ii/animation.html)**

### Bài toán hỏi gì

Giống bản I: chọn `i < j < k` với giá trị giữa lớn hơn hẳn hai giá trị hai bên, tổng ba giá trị nhỏ nhất, hoặc `-1` nếu không có. Khác biệt là mảng có thể dài tới 10⁵ phần tử, nên cách quét O(n²) không còn đủ nhanh.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumSum(nums: int[]) → int`

```text
nums = [8, 6, 1, 5, 3]
→ 9

nums = [5, 4, 8, 7, 10, 2]
→ 13

nums = [6, 5, 4, 3, 4, 5]
→ -1
```

### Giải thích ví dụ

Ở ví dụ thứ hai, chọn các vị trí 1, 3, 5 với giá trị `4, 7, 2`: `7` lớn hơn cả hai bên, tổng là 13. Hai số bên là nhỏ nhất có thể, còn nếu lấy đỉnh là `8` hoặc `10` thì tổng tăng lên 14 hoặc 16.

### Giới hạn

- `3 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁸`

### Cách nghĩ

- Ý tưởng từ [2908. Minimum Sum of Mountain Triplets I](01-mang-va-bang-bam.md#p2908) vẫn đúng: **cố định đỉnh `j`**, bên trái lấy min trước `j`, bên phải lấy min sau `j`.
- Chỗ chậm là mỗi đỉnh lại quét lại hai bên. Nhưng "min của mọi phần tử trước `j`" chỉ là **min tiền tố**: đi từ trái sang, mỗi bước gộp thêm một phần tử. Tương tự "min sau `j`" là **min hậu tố**, tính một lần từ phải sang.
- Sau khi có hai thông tin này, mỗi đỉnh kiểm tra O(1). Đây là mẫu chung "tiền tố/hậu tố cho mọi điểm chia", giống cách [42. Trapping Rain Water](02-hai-con-tro.md#p0042) dùng max hai phía.
- Tổng ba số có thể tới 3·10⁸, vẫn vừa `int`, nhưng giữ kiểu `long` cho phép cộng trong C# là thói quen an toàn.

### Kiến thức cần có trước

- Tiền tố/hậu tố cho phép toán min/max (không chỉ tổng).
- Bài bản dễ [2908. Minimum Sum of Mountain Triplets I](01-mang-va-bang-bam.md#p2908).
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): mỗi vị trí cần thông tin từ cả hai phía.

### Ý tưởng và sơ đồ

Với `nums = [5, 4, 8, 7, 10, 2]`:

```mermaid
flowchart LR
    subgraph SUF["Min hậu tố (từ phải)"]
    H["suffixMin = [2, 2, 2, 2, 2, 2]"]
    end
    subgraph SWP["Quét đỉnh (từ trái)"]
    A["j=1, đỉnh 4, trái 5: loại"] --> B["j=2, đỉnh 8, trái 4, phải 2: 14"]
    B --> C["j=3, đỉnh 7, trái 4, phải 2: 13"]
    C --> D["j=4, đỉnh 10, trái 4, phải 2: 16"]
    end
    H --> A
    D --> R(["Đáp án 13"])
```

Luồng xử lý:

```mermaid
flowchart TD
    S["Tính suffixMin từ phải sang"] --> I["prefixMin = nums[0], best = vô cùng"]
    I --> L["j chạy từ 1 đến n-2"]
    L --> Q{"prefixMin < nums[j] và suffixMin[j+1] < nums[j]?"}
    Q -- "Có" --> U["best = min(best, tổng ba số)"]
    Q -- "Không" --> P["giữ nguyên"]
    U --> M["prefixMin = min(prefixMin, nums[j])"]
    P --> M
    M --> L
```

### Các bước giải

1. Tính `suffixMin[i] = min(nums[i..n-1])` bằng một lượt từ phải sang.
2. Quét `j` từ 1 đến `n - 2`, giữ `prefixMin = min(nums[0..j-1])`.
3. Nếu `prefixMin < nums[j]` và `suffixMin[j+1] < nums[j]`, cập nhật đáp án.
4. Gộp `nums[j]` vào `prefixMin`; cuối cùng trả về đáp án hoặc `-1`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt tuyến tính.
- **Bộ nhớ:** O(n) cho mảng min hậu tố (min tiền tố chỉ cần một biến).

### Sau bài này bạn nên biết

- Khi bản O(n²) có dạng "với mỗi điểm, tính gì đó trên toàn bộ bên trái/bên phải", hãy nghĩ tới **mảng tiền tố/hậu tố**.
- Chỉ cần lưu một phía thành mảng; phía còn lại có thể cập nhật bằng một biến chạy.
- Cập nhật `prefixMin` **sau** khi xét đỉnh `j`, để đỉnh không tự so với chính nó.

### Bài nâng cao gợi ý

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): max tiền tố và hậu tố quyết định lượng nước tại mỗi cột.
- [1395. Count Number of Teams](#p1395): đếm bộ ba theo thứ tự bằng cách cố định phần tử giữa.
- [456. 132 Pattern](07-ngan-xep.md#p0456): bộ ba có ràng buộc thứ tự, dùng min tiền tố kết hợp ngăn xếp đơn điệu.
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671): núi trên toàn dãy, LIS từ hai phía.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2913"></a>2913. Subarrays Distinct Element Sum of Squares I

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-i/) · [Lời giải 4 ngôn ngữ](../../easy/2913-subarrays-distinct-element-sum-of-squares-i/) · **[▶ Xem hoạt hình](../../easy/2913-subarrays-distinct-element-sum-of-squares-i/animation.html)**

### Bài toán hỏi gì

Với mỗi mảng con liên tiếp, đếm số giá trị khác nhau trong nó rồi bình phương lên. Trả về tổng các bình phương đó trên mọi mảng con.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumCounts(nums: int[]) → int`

```text
nums = [1, 2, 1]
→ 15

nums = [1, 1]
→ 3

nums = [7]
→ 1
```

### Giải thích ví dụ

Ba mảng con một phần tử đều có 1 giá trị, đóng góp `1 + 1 + 1 = 3`. Các mảng con `[1, 2]`, `[2, 1]` và `[1, 2, 1]` đều có 2 giá trị khác nhau, đóng góp `4 + 4 + 4 = 12`. Tổng là 15.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 100`

### Cách nghĩ

- Mảng chỉ có tối đa 100 phần tử, tức khoảng 5.000 mảng con: quá ít để phải nghĩ phức tạp.
- **Ngây thơ thật sự:** với mỗi mảng con, dựng một tập hợp từ đầu để đếm: O(n³). Vẫn chạy, nhưng có một cải tiến miễn phí.
- **Mở rộng dần:** cố định đầu trái `i`, rồi đẩy đầu phải `j` từng bước. Mảng con `[i..j]` chỉ khác `[i..j-1]` đúng một phần tử, nên ta **giữ nguyên tập hợp** và thêm `nums[j]` vào. Kích thước tập chính là số giá trị khác nhau. Mỗi mảng con giờ tốn O(1).
- Khi `n` lên tới 10⁵ (bài [2916. Subarrays Distinct Element Sum of Squares II](#p2916)), O(n²) không còn đủ: phải đảo góc nhìn, theo dõi đồng thời mọi đầu trái bằng cây Fenwick.

### Kiến thức cần có trước

- Tập hợp (`set`, `Set`, `HashSet`) để đếm giá trị khác nhau.
- Duyệt mọi mảng con bằng hai vòng lặp, mở rộng đầu phải.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 1]`:

```mermaid
flowchart TD
    I0["i = 0"] --> A["[1]: 1 giá trị, +1"]
    A --> B["[1,2]: 2 giá trị, +4"]
    B --> C["[1,2,1]: 2 giá trị, +4"]
    I1["i = 1"] --> D["[2]: +1"]
    D --> E["[2,1]: +4"]
    I2["i = 2"] --> F["[1]: +1"]
    C --> T(["Tổng 1+4+4+1+4+1 = 15"])
    E --> T
    F --> T
```

### Các bước giải

1. Với mỗi `i` từ 0 tới `n - 1`, tạo tập rỗng.
2. Với mỗi `j` từ `i` tới `n - 1`: thêm `nums[j]` vào tập, cộng `size²` vào tổng.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n²) phép thêm vào tập băm.
- **Bộ nhớ:** O(n) cho tập hợp.

### Sau bài này bạn nên biết

- Khi duyệt mọi mảng con, hãy **tái sử dụng trạng thái** khi mở rộng đầu phải thay vì tính lại từ đầu: O(n³) thành O(n²).
- Với giới hạn nhỏ, lời giải đơn giản và đúng có giá trị hơn lời giải thông minh dễ sai.
- Bài này còn là "máy kiểm chứng" tốt: dùng nó để sinh đáp án cho các test của bản khó.

### Bài nâng cao gợi ý

- [2916. Subarrays Distinct Element Sum of Squares II](#p2916): cùng đại lượng với `n` tới 10⁵, cần cập nhật đoạn và tổng đoạn.
- [828. Count Unique Characters of All Substrings of a Given String](10-quy-hoach-dong.md#p0828): tổng trên mọi chuỗi con, tính theo đóng góp từng vị trí.
- [2262. Total Appeal of A String](10-quy-hoach-dong.md#p2262): tổng số ký tự khác nhau trên mọi chuỗi con, dùng vị trí xuất hiện trước đó.

### Bài liên quan (cùng tag)

- [2916. Subarrays Distinct Element Sum of Squares II](#p2916) (Array, Binary Indexed Tree, Hash Table, Segment Tree)
- [4033. Valid K-Unique Subarrays I](#p4033) (Array, Binary Indexed Tree, Hash Table, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Segment Tree)

---

## <a id="p2916"></a>2916. Subarrays Distinct Element Sum of Squares II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/) · [Lời giải 4 ngôn ngữ](../../hard/2916-subarrays-distinct-element-sum-of-squares-ii/) · **[▶ Xem hoạt hình](../../hard/2916-subarrays-distinct-element-sum-of-squares-ii/animation.html)**

### Bài toán hỏi gì

Giống bản I: tính tổng, trên mọi mảng con liên tiếp, của bình phương số giá trị khác nhau trong mảng con đó (lấy modulo `10^9 + 7`). Nhưng mảng dài tới 10⁵, nên duyệt từng mảng con O(n²) không còn khả thi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumCounts(nums: int[]) → int`

```text
nums = [1, 2, 1]
→ 15

nums = [1, 1]
→ 3

nums = [7]
→ 1
```

### Giải thích ví dụ

Ba mảng con một phần tử đóng góp `1 + 1 + 1 = 3`. Các mảng con `[1, 2]`, `[2, 1]` và `[1, 2, 1]` đều có đúng 2 giá trị khác nhau nên mỗi mảng góp `2² = 4`. Tổng là `3 + 12 = 15`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- Có khoảng 5·10⁹ mảng con: không thể đụng vào từng cái. Ta cần **cập nhật hàng loạt**.
- **Đổi góc nhìn:** quét đầu phải `r` từ trái sang. Với mỗi đầu trái `l ≤ r`, gọi `cnt[l]` là số giá trị khác nhau trong `nums[l..r]`. Đóng góp của mọi mảng con kết thúc tại `r` là `Σ cnt[l]²`.
- **Khi thêm `nums[r]`, `cnt` thay đổi thế nào?** Gọi `p` là lần xuất hiện trước của cùng giá trị. Với `l ≤ p`, giá trị này đã có trong mảng con: `cnt[l]` không đổi. Với `p < l ≤ r`, nó là giá trị mới: `cnt[l]` tăng 1. Vậy chỉ có **một đoạn liên tiếp** `[p+1, r]` được cộng 1.
- **Tổng bình phương thay đổi ra sao?** `(c+1)² - c² = 2c + 1`. Cộng trên cả đoạn: tổng bình phương tăng `2 · Σ cnt[p+1..r] + (r - p)`. Như vậy chỉ cần biết **tổng `cnt` trên một đoạn** trước khi cộng.
- Hai thao tác cần: **cộng 1 trên đoạn** và **tính tổng đoạn**. Cây phân đoạn lười hoặc cặp hai cây Fenwick làm cả hai trong O(log n).

### Kiến thức cần có trước

- Cây Fenwick (BIT), ví dụ [307. Range Sum Query - Mutable](#p0307); mẹo dùng **hai BIT** cho "cộng đoạn, tổng đoạn".
- Lời giải bản dễ [2913. Subarrays Distinct Element Sum of Squares I](#p2913).
- Kỹ thuật "lần xuất hiện trước" để tính đóng góp, như [2262. Total Appeal of A String](10-quy-hoach-dong.md#p2262).

### Ý tưởng và sơ đồ

Mỗi bước quét:

```mermaid
flowchart TD
    A["Đọc x = nums[r], p = vị trí trước của x (0 nếu chưa có)"] --> B["S = tổng cnt[p+1..r] (trước khi cộng)"]
    B --> C["squares += 2·S + (r - p)"]
    C --> D["cộng 1 vào cnt[p+1..r]"]
    D --> E["ans += squares, last[x] = r"]
```

Vết chạy với `nums = [1, 2, 1]` (chỉ số từ 1):

```mermaid
flowchart LR
    R1["r=1, x=1, p=0<br/>S=0, squares=1<br/>cnt=[1], ans=1"] --> R2["r=2, x=2, p=0<br/>S=1, squares=1+2+2=5<br/>cnt=[2,1], ans=6"]
    R2 --> R3["r=3, x=1, p=1<br/>S=cnt[2..3]=1, squares=5+2+2=9<br/>cnt=[2,2,1], ans=15"]
```

Kiểm tra: `2² + 2² + 1² = 9`, khớp với `squares` sau bước 3.

### Các bước giải

1. Chuẩn bị hai cây Fenwick `b1`, `b2` (cộng đoạn, tổng đoạn trên `cnt`, chỉ số từ 1), bảng `last`, `squares = 0`, `ans = 0`.
2. Với `r = 1..n`, `x = nums[r]`, `p = last[x]` (0 nếu chưa gặp):
   - `S = prefix(r) - prefix(p)`;
   - `squares = (squares + 2·S + (r - p)) mod M`;
   - cộng 1 vào đoạn `[p+1, r]`;
   - `last[x] = r`, `ans = (ans + squares) mod M`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi bước vài thao tác Fenwick.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Bài "tổng trên mọi mảng con" thường giải bằng **quét đầu phải và duy trì thông tin cho mọi đầu trái cùng lúc**.
- Thêm một phần tử chỉ ảnh hưởng các đầu trái **sau lần xuất hiện trước** của nó: mẫu "previous occurrence" rất hay gặp.
- Để duy trì tổng bình phương dưới phép cộng đoạn, chỉ cần tổng bậc nhất: `(c+1)² - c² = 2c + 1`.
- Tràn số: tổng `cnt` trên đoạn có thể tới n²/2 ≈ 5·10⁹; dùng `long` trong C#, còn JS vẫn chính xác vì dưới 2⁵³. Lấy modulo cho `squares` và `ans`.

### Bài nâng cao gợi ý

- [2262. Total Appeal of A String](10-quy-hoach-dong.md#p2262): cùng ý quét đầu phải với lần xuất hiện trước, nhưng chỉ cần tổng bậc nhất.
- [828. Count Unique Characters of All Substrings of a Given String](10-quy-hoach-dong.md#p0828): tính đóng góp của từng vị trí qua lần xuất hiện trước và sau.
- [307. Range Sum Query - Mutable](#p0307): nền tảng cây Fenwick/cây phân đoạn.
- [2763. Sum of Imbalance Numbers of All Subarrays](01-mang-va-bang-bam.md#p2763): một đại lượng khác cộng trên mọi mảng con, cũng xử lý bằng cách mở rộng đầu phải.

### Bài liên quan (cùng tag)

- [2913. Subarrays Distinct Element Sum of Squares I](#p2913) (Array, Binary Indexed Tree, Hash Table, Segment Tree)
- [4033. Valid K-Unique Subarrays I](#p4033) (Array, Binary Indexed Tree, Hash Table, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Segment Tree)

---

## <a id="p2926"></a>2926. Maximum Balanced Subsequence Sum

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-balanced-subsequence-sum/) · [Lời giải 4 ngôn ngữ](../../hard/2926-maximum-balanced-subsequence-sum/) · **[▶ Xem hoạt hình](../../hard/2926-maximum-balanced-subsequence-sum/animation.html)**

### Bài toán hỏi gì

Chọn một dãy con khác rỗng của mảng. Với mỗi hai phần tử được chọn liền nhau ở chỉ số `i < j`, giá trị phải tăng ít nhất bằng khoảng cách chỉ số: `nums[j] - nums[i] ≥ j - i`. Tìm tổng lớn nhất của dãy con như vậy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxBalancedSubsequenceSum(nums: int[]) → int`

```text
nums = [3, 3, 5, 6]
→ 14

nums = [5, -1, -3, 8]
→ 13

nums = [-2, -1]
→ -1
```

### Giải thích ví dụ

Chọn các chỉ số `0, 2, 3` với giá trị `3, 5, 6`: `5 - 3 = 2 ≥ 2 - 0` và `6 - 5 = 1 ≥ 3 - 2`, nên hợp lệ và có tổng 14. Không thể lấy cả hai số 3 đầu mảng, vì hiệu của chúng là 0, nhỏ hơn khoảng cách chỉ số 1.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** vét mọi dãy con là `2^n`; quy hoạch động `dp[i] = nums[i] + max dp[j]` trên mọi `j < i` thỏa điều kiện là O(n²), vẫn quá chậm với `n = 10^5`.
- **Bước biến đổi then chốt:** điều kiện trộn lẫn giá trị và chỉ số của hai phần tử. Hãy **gom mỗi phần tử về một phía**: `nums[i] - i ≤ nums[j] - j`. Đặt `key[i] = nums[i] - i`, điều kiện chỉ còn là "khóa không giảm".
- Vậy bài toán trở thành **dãy con không giảm theo khóa có tổng trọng số lớn nhất**, họ hàng của bài dãy con tăng dài nhất (LIS), chỉ khác là tối đa tổng thay vì độ dài.
- Truy vấn cần thiết ở mỗi bước: "trong các `j` đã duyệt có `key[j] ≤ key[i]`, `dp[j]` lớn nhất là bao nhiêu?". Đây là **truy vấn max tiền tố** trên trục khóa, cập nhật điểm chỉ làm tăng giá trị: đúng sở trường của cây Fenwick (BIT). Khóa có thể rất lớn hoặc âm, nên cần **nén tọa độ** trước.
- Thêm `max(0, ...)`: nếu chuỗi phía trước có tổng âm thì bỏ nó, bắt đầu mới từ `nums[i]`.

### Kiến thức cần có trước

- Quy hoạch động dãy con tăng, như [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300).
- Cây Fenwick cho truy vấn tiền tố (ở đây là max thay vì tổng), như trong [307. Range Sum Query - Mutable](#p0307).
- Nén tọa độ bằng sắp xếp và tìm kiếm nhị phân.

### Ý tưởng và sơ đồ

Công thức: `dp[i] = nums[i] + max(0, max{ dp[j] : j < i, key[j] ≤ key[i] })`, đáp án là `max dp[i]`.

```mermaid
flowchart LR
    A["nums[i] - i ≤ nums[j] - j"] --> B["key[i] = nums[i] - i"]
    B --> C["dãy con có key không giảm"]
    C --> D["dp[i] = nums[i] + max(0, max tiền tố theo key)"]
    D --> E["cây Fenwick lưu max<br/>trên thứ hạng của key"]
```

Lần theo `nums = [3, 3, 5, 6]`: khóa là `[3, 2, 3, 3]`.

```mermaid
flowchart TD
    S0["i=0, key 3: tiền tố trống<br/>dp = 3"] --> S1["i=1, key 2: tiền tố trống<br/>dp = 3"]
    S1 --> S2["i=2, key 3: max(key ≤ 3) = 3<br/>dp = 5 + 3 = 8"]
    S2 --> S3["i=3, key 3: max(key ≤ 3) = 8<br/>dp = 6 + 8 = 14"]
    S3 --> R(["đáp án 14: chọn 3, 5, 6"])
```

### Các bước giải

1. Tính `key[i] = nums[i] - i`, sắp xếp các khóa khác nhau và gán thứ hạng `1..m`.
2. Khởi tạo cây Fenwick độ dài `m` với giá trị âm vô cùng.
3. Duyệt `i` từ trái sang phải: hỏi max tiền tố tới thứ hạng của `key[i]`, tính `cur = nums[i] + max(0, kết quả)`, cập nhật cây tại thứ hạng đó bằng `cur`, cập nhật đáp án.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và `n` lần truy vấn / cập nhật Fenwick.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Điều kiện dạng `a[j] - a[i] ≥ j - i` gần như luôn biến đổi được thành `a[i] - i ≤ a[j] - j`: **tách biến theo chỉ số** là phản xạ cần có.
- Cây Fenwick làm được max tiền tố khi giá trị tại mỗi vị trí chỉ tăng; nếu cần giảm hay max trên đoạn bất kỳ thì dùng cây phân đoạn.
- Khi mọi số đều âm, đáp án là phần tử lớn nhất; `max(0, ...)` cùng với khởi tạo âm vô cùng xử lý tự nhiên trường hợp này, đừng khởi tạo đáp án bằng 0.
- Tổng có thể tới `10^14`, dùng số nguyên 64 bit.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): bài gốc, có cả lời giải O(n log n) bằng tìm kiếm nhị phân.
- [1626. Best Team With No Conflicts](10-quy-hoach-dong.md#p1626): sắp xếp rồi tìm dãy con không xung đột có tổng điểm lớn nhất, cùng khung DP.
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673): LIS kèm đếm số cách, có thể làm bằng Fenwick.
- [2407. Longest Increasing Subsequence II](#p2407): LIS với giới hạn bước nhảy, cần cây phân đoạn truy vấn max trên đoạn.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673) (Array, Binary Indexed Tree, Dynamic Programming, Segment Tree)
- [1157. Online Majority Element In Subarray](#p1157) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [1395. Count Number of Teams](#p1395) (Array, Binary Indexed Tree, Dynamic Programming, Segment Tree)

---

## <a id="p3026"></a>3026. Maximum Good Subarray Sum

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-good-subarray-sum/) · [Lời giải 4 ngôn ngữ](../../medium/3026-maximum-good-subarray-sum/) · **[▶ Xem hoạt hình](../../medium/3026-maximum-good-subarray-sum/animation.html)**

### Bài toán hỏi gì

Một mảng con được gọi là "tốt" nếu phần tử đầu và phần tử cuối của nó chênh nhau đúng `k` (theo trị tuyệt đối). Tìm tổng lớn nhất của một mảng con tốt; nếu không có mảng con tốt nào thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumSubarraySum(nums: int[], k: int) → int`

```text
nums = [1, 2, 3, 4, 5, 6], k = 1
→ 11

nums = [-1, 3, 2, 4, 5], k = 3
→ 11

nums = [-1, -2, -3, -4], k = 2
→ -6
```

### Giải thích ví dụ

Ở ví dụ thứ hai với `k = 3`, mảng con `[2, 4, 5]` có hai đầu là 2 và 5, chênh nhau đúng 3, tổng 11. Mảng con tốt còn lại là `[-1, 3, 2]` có tổng 4, nên đáp án là 11.

### Giới hạn

- `2 ≤ nums.length ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu `i`, cuối `j`, tính tổng bằng tổng tiền tố: O(n²), quá chậm với `n = 10^5`.
- **Tổng tiền tố:** tổng `nums[i..j] = prefix[j+1] - prefix[i]`. Cố định đầu cuối `j`, muốn tổng lớn nhất thì cần `prefix[i]` **nhỏ nhất**.
- **Câu hỏi đúng:** `i` nào được phép? Chỉ những vị trí có `nums[i] = nums[j] - k` hoặc `nums[j] + k`. Vậy với mỗi **giá trị** `v`, ta chỉ cần nhớ một con số: tổng tiền tố nhỏ nhất ngay trước một vị trí mang giá trị `v`.
- Đây là mẫu "phần bù trong bảng băm" của [1. Two Sum](01-mang-va-bang-bam.md#p0001), nhưng thay vì nhớ chỉ số, ta nhớ **tiền tố nhỏ nhất** cho mỗi giá trị.
- Bẫy: đáp án có thể âm, nên không thể khởi tạo bằng 0; phải phân biệt "chưa tìm thấy" và "tìm thấy tổng âm".

### Kiến thức cần có trước

- Tổng tiền tố và tổng đoạn con ([560. Subarray Sum Equals K](#p0560)).
- Bảng băm tra phần bù ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).

### Ý tưởng và sơ đồ

Ví dụ `nums = [-1, 3, 2, 4, 5]`, `k = 3`. Mảng con tốt có tổng lớn nhất là `[2, 4, 5]` (2 và 5 chênh 3), tổng 11.

```mermaid
flowchart LR
    A["j=0, v=-1<br/>minBefore[-1]=0<br/>prefix=-1"] --> B["j=1, v=3<br/>minBefore[3]=-1<br/>prefix=2"]
    B --> C["j=2, v=2<br/>minBefore[2]=2<br/>prefix=4<br/>tìm 5, -1: có -1<br/>4 - 0 = 4"]
    C --> D["j=3, v=4<br/>minBefore[4]=4, prefix=8<br/>tìm 1, 7: không có"]
    D --> E["j=4, v=5<br/>minBefore[5]=8, prefix=13<br/>tìm 2: 13 - 2 = 11"]
    E --> R(["Đáp án 11"])
```

Thứ tự thao tác cho mỗi phần tử:

```mermaid
flowchart TD
    S["Phần tử v tại j, prefix = tổng trước j"] --> U["minBefore[v] = min(minBefore[v], prefix)"]
    U --> P["prefix += v"]
    P --> Q{"v - k hoặc v + k<br/>có trong minBefore?"}
    Q -- "Có" --> C["Ứng viên = prefix - minBefore[...]<br/>cập nhật đáp án"]
    Q -- "Không" --> N["Sang phần tử tiếp"]
```

Ghi `minBefore[v]` trước khi tra không gây lỗi ghép `i = j` vì `k ≥ 1`, một giá trị không bao giờ là phần bù của chính nó.

### Các bước giải

1. `minBefore = {}`, `prefix = 0`, `best = chưa có`.
2. Với mỗi `v`: cập nhật `minBefore[v]` bằng `prefix` nếu nhỏ hơn; rồi `prefix += v`.
3. Với `start` là `v - k` và `v + k`: nếu có trong bảng, thử `prefix - minBefore[start]`.
4. Trả về `best`, hoặc 0 nếu chưa có ứng viên nào.

### Độ phức tạp

- **Thời gian:** O(n) trung bình.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- "Tổng đoạn lớn nhất với điều kiện ở hai đầu" = tổng tiền tố + bảng băm lưu **tiền tố tốt nhất** theo khóa của đầu trái.
- Khi đáp án có thể âm, dùng một cờ hoặc giá trị âm vô cực thay cho 0.
- Tổng có thể tới 10^14: dùng 64 bit trong C#.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](#p0560): mẫu tổng tiền tố + bảng băm kinh điển, đếm thay vì tối đa.
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tổng đoạn con lớn nhất không điều kiện, cũng nhìn được như "tiền tố trừ tiền tố nhỏ nhất".
- [2461. Maximum Sum of Distinct Subarrays With Length K](03-cua-so-truot.md#p2461): tổng đoạn lớn nhất với điều kiện khác, giải bằng cửa sổ trượt.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p3070"></a>3070. Count Submatrices with Top-Left Element and Sum Less Than k

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/) · [Lời giải 4 ngôn ngữ](../../medium/3070-count-submatrices-with-top-left-element-and-sum-less-than-k/) · **[▶ Xem hoạt hình](../../medium/3070-count-submatrices-with-top-left-element-and-sum-less-than-k/animation.html)**

### Bài toán hỏi gì

Cho lưới số không âm và số `k`, đếm số ma trận con **chứa ô góc trên trái** của lưới mà tổng các phần tử không vượt quá `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countSubmatrices(grid: int[][], k: int) → int`

```text
grid = [[7, 6, 3], [6, 6, 1]], k = 18
→ 4

grid = [[7, 2, 9], [1, 5, 0], [2, 6, 6]], k = 20
→ 6

grid = [[5]], k = 4
→ 0
```

### Giải thích ví dụ

Các ma trận con phải bắt đầu từ ô góc `7`. Ba ma trận ở hàng đầu có tổng `7`, `13`, `16`, và ma trận gồm hai ô đầu của cột 0 có tổng `13`, đều không vượt 18. Khối `2 × 2` có tổng 25 và cả lưới có tổng 29 thì vượt, nên có 4 ma trận.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ n, m ≤ 1000`
- `0 ≤ grid[i][j] ≤ 1000`
- `1 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Nhận diện:** ma trận con chứa góc trên trái được xác định hoàn toàn bởi ô góc dưới phải `(i, j)`. Vậy có đúng `rows × cols` ứng viên, và tổng của mỗi ứng viên chính là **tổng tiền tố 2 chiều** `P[i][j]`.
- **Ngây thơ:** tính tổng từng ứng viên bằng hai vòng lặp: O((rows · cols)²), quá chậm với lưới 1000 × 1000.
- **Tiền tố 2D:** `P[i][j] = P[i-1][j] + P[i][j-1] - P[i-1][j-1] + grid[i][j]`. Hoặc gọn hơn: giữ tổng theo cột `colsum[j]` của các hàng đã đi qua; đi trên hàng `i` từ trái sang phải và cộng dồn `colsum[j]` là ra `P[i][j]`. Chỉ cần O(cols) bộ nhớ.
- **Cắt sớm:** mọi giá trị không âm nên `P[i][j]` tăng khi đi sang phải hoặc đi xuống. Khi `P[i][j] > k`, mọi ô bên phải trên hàng này cũng vượt; các hàng sau cũng dừng ở cột `j` hoặc sớm hơn, nên các cột phía sau không bao giờ cần tới nữa.

### Kiến thức cần có trước

- Tổng tiền tố 1 chiều và 2 chiều, như [304. Range Sum Query 2D - Immutable](#p0304).
- Tính đơn điệu của tổng khi các phần tử không âm.

### Ý tưởng và sơ đồ

Với `grid = [[7, 6, 3], [6, 6, 1]]`, `k = 18`, bảng tổng tiền tố:

```mermaid
flowchart LR
    subgraph H0["Hàng 0"]
        A["P = 7 ≤ 18"] --> B["P = 13 ≤ 18"] --> C["P = 16 ≤ 18"]
    end
    subgraph H1["Hàng 1"]
        D["P = 13 ≤ 18"] --> E["P = 25: dừng hàng"]
    end
    H0 --> H1
    H1 --> R(["Đếm được 4"])
```

Cách một ô nhận giá trị từ các ô trước:

```mermaid
flowchart TD
    G["grid[i][j]"] --> CS["colsum[j] += grid[i][j]<br/>(tổng cột j từ hàng 0 tới i)"]
    CS --> PR["prefix += colsum[j]<br/>(tổng hình chữ nhật tới (i, j))"]
    PR --> Q{"prefix ≤ k?"}
    Q -- "Có" --> CNT["count += 1, sang cột j + 1"]
    Q -- "Không" --> BR(["Dừng hàng i"])
```

### Các bước giải

1. Khởi tạo `colsum` toàn 0, `count = 0`.
2. Với mỗi hàng: `prefix = 0`; với mỗi cột `j`: cộng phần tử vào `colsum[j]`, cộng `colsum[j]` vào `prefix`.
3. Nếu `prefix > k` thì dừng hàng; ngược lại tăng `count`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(rows · cols) trong trường hợp xấu nhất.
- **Bộ nhớ:** O(cols) cho `colsum`.

### Sau bài này bạn nên biết

- "Ma trận con chứa góc trên trái" chính là tổng tiền tố 2D tại một ô.
- Kỹ thuật giữ tổng cột chạy để tính tiền tố 2D với một mảng 1 chiều.
- Khi dừng sớm, hãy chắc chắn trạng thái bị bỏ qua (ở đây là `colsum` các cột phía sau) không bao giờ được dùng lại.

### Bài nâng cao gợi ý

- [304. Range Sum Query 2D - Immutable](#p0304): tổng tiền tố 2D cho mọi hình chữ nhật con.
- [1314. Matrix Block Sum](#p1314): áp dụng tiền tố 2D cho các khối quanh mỗi ô.
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](#p1292): tiền tố 2D kết hợp tìm kiếm nhị phân hoặc hai con trỏ.
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363): hình chữ nhật bất kỳ với tổng không vượt `k`, khó hơn nhiều.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](#p1314) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)

---

## <a id="p3072"></a>3072. Distribute Elements Into Two Arrays II

**Độ khó:** Khó · **Tag:** Array, Binary Indexed Tree, Segment Tree, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/distribute-elements-into-two-arrays-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3072-distribute-elements-into-two-arrays-ii/) · **[▶ Xem hoạt hình](../../hard/3072-distribute-elements-into-two-arrays-ii/animation.html)**

### Bài toán hỏi gì

Chia mảng thành hai danh sách: phần tử đầu vào danh sách 1, phần tử thứ hai vào danh sách 2. Mỗi phần tử `x` sau đó vào danh sách có **nhiều phần tử lớn hơn `x` hơn**; nếu bằng nhau thì vào danh sách ngắn hơn; nếu vẫn bằng thì vào danh sách 1. Trả về hai danh sách nối liền.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `resultArray(nums: int[]) → int[]`

```text
nums = [2, 1, 3, 3]
→ [2, 3, 1, 3]

nums = [5, 14, 3, 1, 2]
→ [5, 3, 1, 2, 14]

nums = [3, 3, 3, 3]
→ [3, 3, 3, 3]
```

### Giải thích ví dụ

Bắt đầu với `[2]` và `[1]`. Số 3 thứ nhất: không danh sách nào có số lớn hơn 3, độ dài cũng bằng nhau, nên vào danh sách 1. Số 3 thứ hai: vẫn không có số nào lớn hơn, nhưng danh sách 2 ngắn hơn nên vào danh sách 2. Nối `[2, 3]` với `[1, 3]` được `[2, 3, 1, 3]`.

### Giới hạn

- `3 ≤ n ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Mô phỏng thì bắt buộc**, vì lựa chọn mỗi bước phụ thuộc vào toàn bộ lịch sử. Câu hỏi là làm sao trả lời nhanh: *trong danh sách này có bao nhiêu phần tử lớn hơn `x`?*
- **Ngây thơ:** đếm bằng vòng lặp: O(n) mỗi bước, O(n²) tổng, quá chậm với n = 10^5.
- **Đổi câu hỏi:** "số phần tử lớn hơn `x`" = "kích thước" − "số phần tử ≤ `x`". Đếm số phần tử ≤ `x` trong một tập **được thêm dần** là bài toán tổng tiền tố có cập nhật điểm: đúng sở trường của **cây Fenwick (BIT)**, O(log n) cho cả thêm và truy vấn.
- **Nén tọa độ:** giá trị tới 10^9 nên không thể làm chỉ số trực tiếp. Sắp xếp các giá trị khác nhau, gán hạng 1..m, rồi dùng hạng làm chỉ số trong BIT.
- Mỗi danh sách có một BIT riêng: `bit1`, `bit2`.

### Kiến thức cần có trước

- Bài [3069. Distribute Elements Into Two Arrays I](01-mang-va-bang-bam.md#p3069): khung mô phỏng.
- Cây Fenwick: cập nhật điểm và tổng tiền tố trong O(log n), như [307. Range Sum Query - Mutable](#p0307).
- Nén tọa độ (coordinate compression).

### Ý tưởng và sơ đồ

Quyết định cho một phần tử `x` có hạng `r`:

```mermaid
flowchart TD
    X["x, hạng r"] --> G["g1 = len(arr1) - bit1.prefix(r)<br/>g2 = len(arr2) - bit2.prefix(r)"]
    G --> Q1{"g1 lớn hơn g2?"}
    Q1 -- "Có" --> A1["Vào arr1, bit1.add(r)"]
    Q1 -- "Không" --> Q2{"g1 nhỏ hơn g2?"}
    Q2 -- "Có" --> A2["Vào arr2, bit2.add(r)"]
    Q2 -- "Không, bằng" --> Q3{"len(arr1) ≤ len(arr2)?"}
    Q3 -- "Có" --> A1
    Q3 -- "Không" --> A2
```

Ví dụ `nums = [5, 14, 3, 1, 2]`:

```mermaid
flowchart LR
    S["arr1 = [5]<br/>arr2 = [14]"] -- "3: g1 = 1, g2 = 1, bằng độ dài" --> A["arr1 = [5, 3]"]
    A -- "1: g1 = 2, g2 = 1" --> B["arr1 = [5, 3, 1]"]
    B -- "2: g1 = 2, g2 = 1" --> C["arr1 = [5, 3, 1, 2]"]
    C --> R(["[5, 3, 1, 2, 14]"])
```

### Các bước giải

1. Nén giá trị: sắp xếp các giá trị khác nhau, gán hạng từ 1.
2. Tạo hai BIT kích thước m; đưa `nums[0]` vào `arr1`/`bit1`, `nums[1]` vào `arr2`/`bit2`.
3. Với mỗi phần tử tiếp theo, tính `g1`, `g2` bằng truy vấn tiền tố và chọn danh sách theo luật.
4. Thêm vào danh sách được chọn và cập nhật BIT tương ứng.
5. Trả về `arr1 + arr2`.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp để nén, và mỗi bước hai truy vấn, một cập nhật O(log n).
- **Bộ nhớ:** O(n) cho bảng hạng, hai BIT và kết quả.

### Sau bài này bạn nên biết

- "Đếm số phần tử lớn hơn/nhỏ hơn `x` trong tập đang lớn dần" ⇒ BIT (hoặc cây phân đoạn) trên hạng đã nén.
- Đổi "lớn hơn" thành "tổng − tiền tố" để dùng truy vấn tiền tố quen thuộc.
- Luật hòa nhiều tầng: viết điều kiện thành một biểu thức rõ ràng (`g1 > g2 || (g1 == g2 && len1 <= len2)`).
- Đã đối chiếu với mô phỏng O(n²) trên hàng trăm mảng ngẫu nhiên.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](#p0315): đếm số phần tử nhỏ hơn bên phải bằng BIT và nén tọa độ.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp với điều kiện so sánh, BIT hoặc trộn sắp xếp.
- [307. Range Sum Query - Mutable](#p0307): luyện cài đặt cây Fenwick cơ bản.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Segment Tree)
- [406. Queue Reconstruction by Height](11-tham-lam.md#p0406) (Array, Binary Indexed Tree, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Segment Tree)

---

## <a id="p3096"></a>3096. Minimum Levels to Gain More Points

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-levels-to-gain-more-points/) · [Lời giải 4 ngôn ngữ](../../medium/3096-minimum-levels-to-gain-more-points/) · **[▶ Xem hoạt hình](../../medium/3096-minimum-levels-to-gain-more-points/animation.html)**

### Bài toán hỏi gì

Các màn chơi được chơi theo thứ tự; màn ghi `1` cho +1 điểm, màn ghi `0` cho -1 điểm. Alice chơi một đoạn đầu, Bob chơi phần còn lại, mỗi người ít nhất một màn. Tìm độ dài đoạn đầu ngắn nhất để Alice được **nhiều điểm hơn hẳn** Bob, hoặc `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumLevels(possible: int[]) → int`

```text
possible = [1, 0, 1, 0]
→ 1

possible = [1, 1, 1, 1, 1]
→ 3

possible = [0, 0]
→ -1
```

### Giải thích ví dụ

Alice chỉ chơi màn đầu và được `+1`. Bob chơi ba màn `0, 1, 0`, được `-1 + 1 - 1 = -1`. Alice đã hơn Bob, mà cô phải chơi ít nhất một màn, nên đáp án là 1.

### Giới hạn

- `2 ≤ n = possible.length ≤ 10⁵`
- `possible[i]` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** với mỗi điểm cắt, tính lại điểm hai bên: O(n²).
- **Quan sát:** điểm của Bob không cần tính riêng. Nếu tổng điểm cả mảng là `T` và Alice được `A`, thì Bob được `T - A`.
- Vậy chỉ cần **tổng tiền tố** chạy dần: tăng độ dài đoạn của Alice từ 1 tới `n - 1`, so `A` với `T - A`, dừng ở lần đầu tiên thỏa.
- Chú ý ràng buộc "mỗi người ít nhất một màn": điểm cắt chỉ chạy tới `n - 1`.

### Kiến thức cần có trước

- Tổng tiền tố.
- Đổi dữ liệu 0/1 thành -1/+1 để biến bài đếm thành bài tổng.

### Ý tưởng và sơ đồ

Với `possible = [1, 0, 1, 0]`, điểm từng màn là `+1, -1, +1, -1`, tổng `T = 0`:

```mermaid
flowchart LR
    S["T = 0"] --> C1["Alice chơi 1 màn<br/>A = 1, Bob = T - A = -1"]
    C1 --> Q{"1 lớn hơn -1?"}
    Q -- "Có" --> R(["Trả về 1"])
```

Luồng tổng quát:

```mermaid
flowchart TD
    I["i = 1, A = 0"] --> ADD["A += điểm của màn i - 1"]
    ADD --> Q{"A lớn hơn T - A?"}
    Q -- "Có" --> R(["Trả về i"])
    Q -- "Không" --> N{"i + 1 nhỏ hơn n?"}
    N -- "Có" --> INC["i = i + 1"] --> ADD
    N -- "Không" --> F(["Trả về -1"])
```

### Các bước giải

1. Tính `T` = tổng các giá trị `+1` / `-1`.
2. Với `i = 1 .. n - 1`, cộng điểm màn `i - 1` vào `A`; nếu `A > T - A` thì trả về `i`.
3. Hết vòng lặp mà không thỏa thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"phần còn lại = tổng - phần đã đi"** giúp tránh tính lại hậu tố.
- Ánh xạ 0/1 sang -1/+1 là mẹo quen thuộc khi điều kiện nói về "nhiều hơn / ít hơn".
- Kiểm tra kỹ ràng buộc biên: ở đây Bob phải chơi ít nhất một màn.

### Bài nâng cao gợi ý

- [2270. Number of Ways to Split Array](#p2270): cùng mẫu so tổng tiền tố với tổng phần còn lại, nhưng đếm số điểm cắt.
- [724. Find Pivot Index](#p0724): tìm vị trí mà tổng trái bằng tổng phải.
- [1991. Find the Middle Index in Array](#p1991): biến thể của bài trên với cùng kỹ thuật.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p3152"></a>3152. Special Array II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/special-array-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3152-special-array-ii/) · **[▶ Xem hoạt hình](../../medium/3152-special-array-ii/animation.html)**

### Bài toán hỏi gì

Một đoạn con được gọi là "đặc biệt" khi mọi cặp phần tử kề nhau trong đoạn đó khác tính chẵn lẻ. Với mỗi truy vấn `[from, to]`, trả lời đoạn `nums[from..to]` có đặc biệt hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isArraySpecial(nums: int[], queries: int[][]) → bool[]`

```text
nums = [3, 4, 1, 2, 6], queries = [[0, 4]]
→ [false]

nums = [4, 3, 1, 6], queries = [[0, 2], [2, 3]]
→ [false, true]

nums = [7], queries = [[0, 0]]
→ [true]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, đoạn `[4, 3, 1]` có `3` và `1` kề nhau cùng lẻ nên không đặc biệt. Đoạn `[1, 6]` gồm một số lẻ và một số chẵn nên đặc biệt. Vì vậy kết quả là `[false, true]`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i].length = 2`
- `0 ≤ queries[i][0] ≤ queries[i][1] ≤ nums.length - 1`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, duyệt đoạn và kiểm tra từng cặp kề nhau. Mỗi truy vấn tốn O(độ dài đoạn), tổng cộng có thể O(n · q), quá chậm khi cả hai cỡ 10^5.
- **Đổi góc nhìn:** đừng nghĩ về "đoạn tốt", hãy nghĩ về **chỗ hỏng**. Gọi vị trí `j` là "xấu" nếu `nums[j-1]` và `nums[j]` cùng tính chẵn lẻ. Một đoạn hỏng khi và chỉ khi nó chứa trọn một cặp xấu, tức có `j` xấu với `from < j <= to`.
- Câu hỏi "trong khoảng này có bao nhiêu điểm thỏa điều kiện?" là dấu hiệu kinh điển của **tổng tiền tố**: đếm sẵn `bad[i]` = số vị trí xấu trong `1..i`, mỗi truy vấn chỉ là một phép trừ.
- Cẩn thận ranh giới: cặp xấu kết thúc tại `from` gồm `from-1` và `from`, nó **nằm ngoài** đoạn. Vì thế ta so `bad[to]` với `bad[from]`, không phải `bad[from-1]`.

### Kiến thức cần có trước

- Mảng tiền tố và truy vấn tổng đoạn trong O(1), như [303. Range Sum Query - Immutable](#p0303).
- Kiểm tra tính chẵn lẻ bằng bit: `(a ^ b) & 1 == 0` nghĩa là `a`, `b` cùng chẵn lẻ.

### Ý tưởng và sơ đồ

Với `nums = [4, 3, 1, 6]`: cặp (3, 1) cùng lẻ nên vị trí 2 là xấu.

```mermaid
flowchart LR
    A["i = 0<br/>bad = 0"] --> B["i = 1: 4 và 3 khác<br/>bad = 0"]
    B --> C["i = 2: 3 và 1 cùng lẻ<br/>bad = 1"]
    C --> D["i = 3: 1 và 6 khác<br/>bad = 1"]
```

Trả lời truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn [from, to]"] --> S{"bad[to] == bad[from]?"}
    S -- "Có: không có cặp xấu bên trong" --> T(["true"])
    S -- "Không" --> F(["false"])
```

`[0, 2]`: `bad[2] - bad[0] = 1`, có một cặp xấu, nên `false`. `[2, 3]`: `bad[3] - bad[2] = 0`, nên `true` (cặp xấu ở vị trí 2 chạm vào `from` nhưng nằm ngoài đoạn).

### Các bước giải

1. Tạo `bad[0] = 0`.
2. Với `i` từ 1 đến `n-1`: `bad[i] = bad[i-1] + 1` nếu `nums[i]` và `nums[i-1]` cùng chẵn lẻ, ngược lại giữ nguyên.
3. Với mỗi truy vấn `[from, to]`, trả về `bad[to] == bad[from]`.

### Độ phức tạp

- **Thời gian:** O(n + q): một lượt dựng tiền tố, mỗi truy vấn O(1).
- **Bộ nhớ:** O(n) cho mảng `bad`.

### Sau bài này bạn nên biết

- Mẫu **"đếm chỗ hỏng"**: thay vì kiểm tra cả đoạn có tốt không, đếm số vi phạm trong đoạn bằng tiền tố; đoạn tốt khi số vi phạm bằng 0.
- Khi vi phạm gắn với **cặp kề nhau**, hãy gắn nó vào phần tử bên phải của cặp và chú ý ranh giới trái: cặp chạm biên trái không thuộc đoạn.
- Một cách khác: lưu với mỗi vị trí điểm bắt đầu xa nhất của đoạn đặc biệt kết thúc tại đó, rồi so với `from`. Cùng O(1) mỗi truy vấn.

### Bài nâng cao gợi ý

- [3151. Special Array I](01-mang-va-bang-bam.md#p3151): phiên bản một truy vấn cho cả mảng, nền tảng của bài này.
- [303. Range Sum Query - Immutable](#p0303): tổng tiền tố cơ bản cho truy vấn đoạn.
- [1310. XOR Queries of a Subarray](#p1310): cùng kỹ thuật tiền tố nhưng với phép XOR.
- [560. Subarray Sum Equals K](#p0560): tiền tố kết hợp bảng băm, bước tiếp theo khi câu hỏi phức tạp hơn.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Binary Search, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Binary Search, Prefix Sum)
- [713. Subarray Product Less Than K](03-cua-so-truot.md#p0713) (Array, Binary Search, Prefix Sum)

---

## <a id="p3161"></a>3161. Block Placement Queries

**Độ khó:** Khó · **Tag:** Array, Binary Search, Binary Indexed Tree, Segment Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/block-placement-queries/) · [Lời giải 4 ngôn ngữ](../../hard/3161-block-placement-queries/) · **[▶ Xem hoạt hình](../../hard/3161-block-placement-queries/animation.html)**

### Bài toán hỏi gì

Trên trục số bắt đầu từ 0, có hai loại truy vấn: đặt một vật cản tại điểm `x`, hoặc hỏi xem một khối dài `sz` có đặt vừa đâu đó trong đoạn `[0, x]` mà không có vật cản nào nằm **bên trong** khối hay không (chạm vào vật cản ở hai đầu thì được). Trả lời các câu hỏi theo thứ tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getResults(queries: int[][]) → bool[]`

```text
queries = [[1, 2], [2, 3, 3], [2, 3, 1], [2, 2, 2]]
→ [false, true, true]

queries = [[1, 7], [2, 7, 6], [1, 2], [2, 7, 5], [2, 7, 6]]
→ [true, true, false]

queries = [[2, 1, 1], [2, 1, 2]]
→ [true, false]
```

### Giải thích ví dụ

Vật cản được đặt ở điểm 2. Khối dài 3 trong đoạn `[0, 3]` phải chiếm trọn đoạn và có vật cản nằm bên trong, nên `false`. Khối dài 1 đặt được ở `[0, 1]`, nên `true`. Khối dài 2 trong `[0, 2]` chỉ chạm vật cản ở đầu mút, nên cũng `true`.

### Giới hạn

- `1 ≤ queries.length ≤ 15·10⁴`
- `2 ≤ queries[i].length ≤ 3`
- `1 ≤ queries[i][0] ≤ 2`
- `1 ≤ x, sz ≤ min(5·10⁴, 3 * queries.length)`
- Dữ liệu bảo đảm với mỗi truy vấn loại 1, tại điểm `x` chưa có vật cản nào vào lúc truy vấn
- Dữ liệu bảo đảm có ít nhất một truy vấn loại 2

### Cách nghĩ

- **Ngây thơ:** với mỗi câu hỏi, lấy danh sách vật cản đã sắp xếp, duyệt các khoảng trống trong `[0, x]` và tìm khoảng lớn nhất. Mỗi câu hỏi O(số vật cản), tổng O(q²) với q tới 1,5 · 10^5.
- **Mô hình hóa:** coi 0 là một vật cản ảo. Các khoảng trống trong `[0, x]` là các **khe giữa hai vật cản liên tiếp** nằm trong `[0, x]`, cộng thêm **đoạn đuôi** từ vật cản cuối cùng `p <= x` tới `x`. Khối vừa khi và chỉ khi khoảng lớn nhất `>= sz`.
- **Lưu khe ở đâu?** Gắn mỗi khe vào **vật cản bên phải** của nó: tại vị trí `p` lưu giá trị `p - (vật cản liền trước)`. Khi đó "khe lớn nhất trong `[0, p]`" là **max trên đoạn `[0, p]`** của mảng này, đúng việc của **cây phân đoạn** (segment tree).
- **Vướng mắc:** thêm vật cản thì một khe bị **tách đôi**, cần biết vật cản liền trước và liền sau, tức cần tập hợp có thứ tự. Không phải ngôn ngữ nào cũng có sẵn.
- **Ý then chốt, làm ngược thời gian:** đọc truy vấn từ cuối lên đầu thì "thêm vật cản" thành "**xóa** vật cản", và xóa thì dễ: hai khe hai bên **gộp lại**. Ban đầu đặt sẵn mọi vật cản, nối chúng bằng danh sách liên kết đôi; xóa một nút là O(1).
- Còn câu hỏi "vật cản cuối cùng `<= x`" khi các vật cản chỉ bị xóa dần: dùng **union-find hướng trái**. Điểm trống trỏ sang `p - 1`, vật cản trỏ chính nó; xóa vật cản `p` thì cho nó trỏ sang `p - 1`. `find(x)` trả về vật cản còn sống gần nhất bên trái.

### Kiến thức cần có trước

- Cây phân đoạn cập nhật điểm, truy vấn max trên đoạn, như [307. Range Sum Query - Mutable](#p0307) (đổi tổng thành max).
- Union-find với nén đường đi.
- Danh sách liên kết đôi trên mảng (`prev[]`, `next[]`).
- Kỹ thuật xử lý **ngoại tuyến** (offline) đảo ngược thời gian.

### Ý tưởng và sơ đồ

Ví dụ: đặt vật cản 7, hỏi `(7, 6)`, đặt vật cản 2, hỏi `(7, 5)`, hỏi `(7, 6)`. Trạng thái cuối có vật cản {0, 2, 7}; khe tại 2 là 2, khe tại 7 là 5. Đi ngược:

```mermaid
flowchart TD
    S["Bắt đầu ngược: vật cản 0, 2, 7<br/>khe: tại 2 là 2, tại 7 là 5"] --> Q5["Hỏi (7, 6): find(7) = 7<br/>max khe = 5, đuôi = 0<br/>5 nhỏ hơn 6: false"]
    Q5 --> Q4["Hỏi (7, 5): như trên<br/>5 >= 5: true"]
    Q4 --> R3["Hoàn tác đặt 2: xóa nút 2<br/>khe tại 7 thành 7 - 0 = 7"]
    R3 --> Q2["Hỏi (7, 6): max khe = 7<br/>7 >= 6: true"]
    Q2 --> R1["Hoàn tác đặt 7"]
    R1 --> A(["Đảo kết quả: true, true, false"])
```

Trả lời một câu hỏi `(x, sz)`:

```mermaid
flowchart LR
    X["x"] --> F["p = find(x)<br/>vật cản gần nhất bên trái"]
    F --> G["g1 = max khe trên [0, p]<br/>(cây phân đoạn)"]
    F --> H["g2 = x - p<br/>(đoạn đuôi)"]
    G --> C{"max(g1, g2) >= sz?"}
    H --> C
```

Khi xóa vật cản `p` có hàng xóm `a` (trái) và `b` (phải): đặt giá trị tại `p` về 0, giá trị tại `b` thành `b - a`, nối `a` với `b`, và `parent[p] = p - 1`.

### Các bước giải

1. Đánh dấu mọi vị trí có vật cản (từ truy vấn loại 1) và vị trí 0. Kích thước mảng là `max x + 1`.
2. Nối các vật cản theo thứ tự tăng dần bằng `prev`, `next`. Dựng cây max với giá trị `p - prev[p]` tại mỗi vật cản `p > 0`.
3. Khởi tạo `parent[p] = p` nếu `p` là vật cản, ngược lại `p - 1`.
4. Duyệt truy vấn từ cuối lên:
   - Loại 1 tại `p`: gộp khe như trên, cập nhật cây, `parent[p] = p - 1`.
   - Loại 2 `(x, sz)`: `p = find(x)`, ghi `max(query(0, p), x - p) >= sz`.
5. Đảo ngược danh sách kết quả.

### Độ phức tạp

- **Thời gian:** O(X + q log X), X là tọa độ lớn nhất; union-find gần như hằng số khấu hao.
- **Bộ nhớ:** O(X) cho cây, danh sách liên kết và union-find.

### Sau bài này bạn nên biết

- **Đảo ngược thời gian** biến thao tác "thêm và tách" khó thành "xóa và gộp" dễ, khi được biết trước mọi truy vấn.
- **Union-find hướng trái/phải** là cách rẻ để tìm "phần tử còn sống gần nhất" khi chỉ có xóa.
- Gắn đại lượng của một khoảng vào **một đầu mút** để biến câu hỏi về khoảng thành truy vấn trên đoạn chỉ số.
- Đừng quên **đoạn đuôi** `x - p`: khe kết thúc ở `x` không có vật cản bên phải nên không nằm trong cây.

### Bài nâng cao gợi ý

- [2382. Maximum Segment Sum After Removals](#p2382): đảo ngược thứ tự xóa thành thêm và gộp đoạn, cùng tinh thần.
- [1562. Find Latest Group of Size M](12-ma-tran-khoang-mo-phong.md#p1562): theo dõi độ dài các đoạn liên tục khi gộp dần.
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352): duy trì các khoảng rời nhau khi thêm điểm.
- [715. Range Module](12-ma-tran-khoang-mo-phong.md#p0715): quản lý tập khoảng với thêm, xóa và truy vấn.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [2179. Count Good Triplets in an Array](#p2179) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)
- [2426. Number of Pairs Satisfying Inequality](#p2426) (Array, Binary Indexed Tree, Binary Search, Ordered Set, Segment Tree)

---

## <a id="p3169"></a>3169. Count Days Without Meetings

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-days-without-meetings/) · [Lời giải 4 ngôn ngữ](../../medium/3169-count-days-without-meetings/) · **[▶ Xem hoạt hình](../../medium/3169-count-days-without-meetings/animation.html)**

### Bài toán hỏi gì

Các ngày được đánh số từ `1` đến `days`. Mỗi cuộc họp chiếm một đoạn ngày liên tiếp (tính cả hai đầu), và các cuộc họp có thể chồng lên nhau. Hãy đếm số ngày không có cuộc họp nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countDays(days: int, meetings: int[][]) → int`

```text
days = 10, meetings = [[5, 7], [1, 3], [9, 10]]
→ 2

days = 5, meetings = [[2, 4], [1, 3]]
→ 1

days = 6, meetings = [[1, 6]]
→ 0
```

### Giải thích ví dụ

Các cuộc họp chiếm ngày `1..3`, `5..7` và `9..10`. Trong 10 ngày chỉ còn ngày 4 và ngày 8 là trống, nên kết quả là 2.

### Giới hạn

- `1 ≤ days ≤ 10⁹`
- `1 ≤ meetings.length ≤ 10⁵`
- `meetings[i].length = 2`
- `1 ≤ meetings[i][0] ≤ meetings[i][1] ≤ days`

### Cách nghĩ

- **Ngây thơ:** tạo mảng đánh dấu `days` phần tử rồi tô từng đoạn. Nhưng `days` có thể tới 10^9, vừa tốn bộ nhớ vừa chậm. Ngay cả khi `days` nhỏ, tô từng ngày của từng cuộc họp cũng có thể là O(m · days).
- **Đảo câu hỏi:** đếm ngày rảnh khó, nhưng đếm ngày **bận** thì dễ nếu các đoạn không chồng nhau. Đáp án là `days - số ngày bận`.
- **Câu hỏi mở khóa:** làm sao để các đoạn không còn chồng nhau? Đó chính là bài **gộp khoảng** (Merge Intervals): sắp xếp theo ngày bắt đầu, rồi quét một lượt, đoạn nào bắt đầu không quá điểm kết thúc của khối hiện tại thì nối vào khối đó.
- Sau khi gộp, mỗi khối là một tập ngày rời nhau, cộng độ dài từng khối là ra số ngày bận. Độ phức tạp chỉ phụ thuộc số cuộc họp, không phụ thuộc `days`.

### Kiến thức cần có trước

- Sắp xếp mảng các cặp theo phần tử đầu.
- Mẫu gộp khoảng của [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).
- Đếm phần bù: tổng trừ đi phần đã biết.

### Ý tưởng và sơ đồ

Ví dụ `days = 10`, các cuộc họp `[5,7], [1,3], [9,10]`. Sau khi sắp xếp: `[1,3], [5,7], [9,10]`, không đoạn nào chồng nhau, tổng ngày bận là 3 + 3 + 2 = 8, nên còn 2 ngày rảnh (ngày 4 và ngày 8).

```mermaid
flowchart LR
    A["Sắp xếp:<br/>[1,3] [5,7] [9,10]"] --> B["Khối [1,3]<br/>bận 3"]
    B --> C["5 lớn hơn 3: đóng khối<br/>mở khối [5,7], bận 3"]
    C --> D["9 lớn hơn 7: đóng khối<br/>mở khối [9,10], bận 2"]
    D --> R(["Bận 8, rảnh 10 - 8 = 2"])
```

Quyết định tại mỗi cuộc họp chỉ có hai nhánh: chồng lên khối hiện tại thì kéo dài khối, không chồng thì chốt khối cũ.

```mermaid
flowchart TD
    M["Cuộc họp [s, e]"] --> Q{"s lớn hơn curEnd?"}
    Q -- "Có" --> CLOSE["covered += curEnd - curStart + 1<br/>khối mới = [s, e]"]
    Q -- "Không" --> EXT["curEnd = max(curEnd, e)"]
    CLOSE --> N["Cuộc họp tiếp theo"]
    EXT --> N
```

Mẹo nhỏ: khởi tạo khối rỗng với `curStart = 0`, `curEnd = -1` để độ dài ban đầu là 0, nhờ vậy không cần xử lý riêng cuộc họp đầu tiên.

### Các bước giải

1. Sắp xếp các cuộc họp theo ngày bắt đầu.
2. Đặt `covered = 0`, khối hiện tại rỗng (`curStart = 0`, `curEnd = -1`).
3. Với mỗi cuộc họp `[s, e]`: nếu `s > curEnd` thì cộng độ dài khối cũ vào `covered` và mở khối mới `[s, e]`; ngược lại cập nhật `curEnd = max(curEnd, e)`.
4. Cộng độ dài khối cuối cùng, trả về `days - covered`.

### Độ phức tạp

- **Thời gian:** O(m log m) do sắp xếp `m` cuộc họp; phần quét chỉ O(m).
- **Bộ nhớ:** O(1) ngoài bộ nhớ của việc sắp xếp.

### Sau bài này bạn nên biết

- Khi miền giá trị khổng lồ (10^9) nhưng số đoạn ít, hãy làm việc với **đầu mút đoạn** chứ đừng làm việc với từng điểm.
- Gộp khoảng là kỹ thuật nền cho rất nhiều bài lịch, đặt phòng, phủ đoạn.
- Cẩn thận với đoạn **đóng hai đầu**: độ dài là `e - s + 1`, và hai đoạn `[1,3]`, `[4,5]` không chồng nhau nhưng nằm sát nhau; gộp hay không gộp đều cho cùng tổng ngày bận.
- Một cách khác là mảng hiệu trên các điểm đã nén tọa độ, nhưng sắp xếp rồi gộp là gọn nhất.

### Bài nâng cao gợi ý

- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): bài gốc của kỹ thuật gộp khoảng.
- [57. Insert Interval](12-ma-tran-khoang-mo-phong.md#p0057): chèn một đoạn mới vào danh sách đoạn đã gộp sẵn.
- [1288. Remove Covered Intervals](11-tham-lam.md#p1288): sắp xếp khéo để phát hiện đoạn bị bao trọn.
- [986. Interval List Intersections](02-hai-con-tro.md#p0986): hai con trỏ trên hai danh sách đoạn đã sắp xếp.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p3187"></a>3187. Peaks in Array

**Độ khó:** Khó · **Tag:** Array, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/peaks-in-array/) · [Lời giải 4 ngôn ngữ](../../hard/3187-peaks-in-array/) · **[▶ Xem hoạt hình](../../hard/3187-peaks-in-array/animation.html)**

### Bài toán hỏi gì

Một phần tử là **đỉnh** nếu nó lớn hơn hẳn cả hai phần tử kề. Ta phải xử lý lần lượt hai loại truy vấn: đếm số đỉnh trong đoạn `[l, r]` (hai phần tử ở hai đầu đoạn không được tính vì thiếu hàng xóm trong đoạn), và gán một giá trị mới cho một vị trí. Trả về kết quả của các truy vấn đếm theo thứ tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countOfPeaks(nums: int[], queries: int[][]) → int[]`

```text
nums = [3, 1, 4, 2, 5], queries = [[2, 3, 4], [1, 0, 4]]
→ [0]

nums = [4, 1, 4, 2, 1, 5], queries = [[2, 2, 4], [1, 0, 2], [1, 0, 4]]
→ [0, 1]

nums = [1, 3, 1, 3, 1]
queries = [[1, 0, 4], [1, 1, 3], [1, 0, 1], [2, 2, 5], [1, 0, 4]]
→ [2, 0, 0, 1]
```

### Giải thích ví dụ

Ban đầu số 4 ở chỉ số 2 là đỉnh vì lớn hơn 1 và 2. Truy vấn đầu gán `nums[3] = 4`, mảng thành `[3, 1, 4, 4, 5]`: số 4 ở chỉ số 2 không còn lớn hơn hẳn hàng xóm bên phải. Đếm trên đoạn `[0, 4]` không thấy đỉnh nào, nên kết quả là `[0]`.

### Giới hạn

- `3 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i][0] = 1` hoặc `queries[i][0] = 2`
- Nếu `queries[i][0] = 1`: `0 ≤ queries[i][1] ≤ queries[i][2] ≤ nums.length - 1`
- Nếu `queries[i][0] = 2`: `0 ≤ queries[i][1] ≤ nums.length - 1`, `1 ≤ queries[i][2] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn đếm quét cả đoạn, O(n) một truy vấn, tổng O(n · q). Với n và q tới 10^5 là quá chậm.
- **Quan sát 1:** trong đoạn `[l, r]`, chỉ các chỉ số `l+1 .. r-1` có thể là đỉnh. Với những chỉ số này, cả hai hàng xóm đều nằm trong đoạn, nên "là đỉnh trong đoạn" **trùng hẳn** với "là đỉnh trong cả mảng". Vậy ta gắn cho mỗi chỉ số một cờ 0/1 (có phải đỉnh của cả mảng không), và truy vấn đếm trở thành **tổng đoạn** của các cờ.
- **Quan sát 2:** đổi `nums[i]` chỉ có thể làm thay đổi cờ của `i - 1`, `i`, `i + 1`, vì tính chất đỉnh chỉ nhìn vào hàng xóm ngay cạnh. Vậy một cập nhật giá trị = tối đa ba cập nhật điểm trên mảng cờ.
- "Tổng đoạn + cập nhật điểm" là đúng sở trường của **cây Fenwick** (Binary Indexed Tree): cả hai thao tác O(log n), code ngắn. Cây phân đoạn cũng được nhưng dài hơn.

### Kiến thức cần có trước

- Khái niệm đỉnh cục bộ ([162. Find Peak Element](08-tim-kiem-nhi-phan.md#p0162)).
- Tổng tiền tố và lý do nó không chịu được cập nhật.
- Cây Fenwick: `add(i, delta)` và `prefix(i)`; xem [307. Range Sum Query - Mutable](#p0307).

### Ý tưởng và sơ đồ

Biến bài toán về mảng cờ: với `nums = [4, 1, 4, 2, 1, 5]`, cờ là `[0, 0, 1, 0, 0, 0]` (chỉ `4` ở chỉ số 2 là đỉnh).

```mermaid
flowchart LR
    Q["Truy vấn đếm [0, 4]"] --> T["Bỏ hai đầu:<br/>xét chỉ số 1..3"]
    T --> S["Tổng cờ[1..3]<br/>= prefix(4) - prefix(1)"]
    S --> R(["= 1 - 0 = 1"])
```

Khi cập nhật `nums[i] = v`, chỉ ba cờ quanh `i` có thể đổi:

```mermaid
flowchart TD
    U["Gán nums[i] = v"] --> L["Duyệt k = i-1, i, i+1<br/>(bỏ chỉ số ngoài mảng)"]
    L --> C["Tính lại cờ mới của k"]
    C --> D{"Cờ mới khác cờ cũ?"}
    D -- "Có" --> F["Fenwick: add(k, mới - cũ)<br/>lưu cờ mới"]
    D -- "Không" --> N["Bỏ qua"]
```

Lưu ý: đoạn có độ dài 1 hoặc 2 (`r - l < 2`) không có chỉ số bên trong nên trả về 0 ngay, tránh gọi `prefix` với khoảng ngược.

### Các bước giải

1. Tính cờ đỉnh cho mọi chỉ số, nạp vào cây Fenwick.
2. Truy vấn `[1, l, r]`: nếu `r - l < 2` thì 0, ngược lại `prefix(r) - prefix(l + 1)` (tổng cờ trên `l+1 .. r-1`).
3. Truy vấn `[2, i, v]`: gán `nums[i] = v`, tính lại cờ của `i-1, i, i+1`, cộng phần chênh lệch vào cây khi cờ đổi.

### Độ phức tạp

- **Thời gian:** O((n + q) log n).
- **Bộ nhớ:** O(n) cho mảng cờ và cây.

### Sau bài này bạn nên biết

- Mẹo **đổi bài toán về mảng chỉ báo**: thuộc tính cục bộ (đỉnh, cặp bằng nhau, chỗ đổi dấu...) thành cờ 0/1, rồi đếm bằng tổng đoạn.
- Một cập nhật giá trị chỉ ảnh hưởng tới những cờ "nhìn thấy" vị trí đó; xác định đúng vùng ảnh hưởng là chìa khóa.
- Cẩn thận biên: phần tử đầu và cuối của đoạn truy vấn không bao giờ là đỉnh, kể cả khi chúng là đỉnh của cả mảng.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): bài nền tảng cho cây Fenwick / cây phân đoạn.
- [315. Count of Smaller Numbers After Self](#p0315): dùng Fenwick để đếm, ở dạng khó hơn.
- [2213. Longest Substring of One Repeating Character](#p2213): cập nhật điểm và truy vấn trên cây phân đoạn với thông tin phức tạp hơn tổng.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Segment Tree)
- [406. Queue Reconstruction by Height](11-tham-lam.md#p0406) (Array, Binary Indexed Tree, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Segment Tree)

---

## <a id="p3212"></a>3212. Count Submatrices With Equal Frequency of X and Y

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-submatrices-with-equal-frequency-of-x-and-y/) · [Lời giải 4 ngôn ngữ](../../medium/3212-count-submatrices-with-equal-frequency-of-x-and-y/) · **[▶ Xem hoạt hình](../../medium/3212-count-submatrices-with-equal-frequency-of-x-and-y/animation.html)**

### Bài toán hỏi gì

Một lưới chứa các ký tự `'X'`, `'Y'` và `'.'`. Đếm số ma trận con **chứa ô góc trên trái** `(0, 0)`, có số `X` bằng số `Y`, và có ít nhất một `X`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfSubmatrices(grid: string[][]) → int`

```text
grid = [["X", "Y", "."], ["Y", ".", "."]]
→ 3

grid = [["X", "X"], ["X", "Y"]]
→ 0

grid = [[".", "."], [".", "."]]
→ 0
```

### Giải thích ví dụ

Ba ma trận con đạt yêu cầu là hàng đầu lấy 2 cột (`X`, `Y`), hàng đầu lấy cả 3 cột (`X`, `Y`, `.`) và cột đầu lấy 2 hàng (`X`, `Y`); mỗi cái có 1 `X` và 1 `Y`. Ô `(0, 0)` đứng một mình không có `Y`, còn khi lấy 2 hàng và từ 2 cột trở lên thì có tới 2 `Y`.

### Giới hạn

- `1 ≤ grid.length, grid[i].length ≤ 1000`
- `grid[i][j]` là `'X'`, `'Y'` hoặc `'.'`

### Cách nghĩ

- **Đọc kỹ điều kiện:** "chứa ô `(0, 0)`" nghĩa là góc trên trái của ma trận con bị cố định. Ma trận con chỉ còn phụ thuộc vào **góc dưới phải** `(i, j)`. Vậy chỉ có `rows × cols` ứng viên, không phải O(rows² · cols²).
- **Ngây thơ:** với mỗi góc dưới phải, đếm lại mọi ô bên trong: O((rows · cols)²), quá chậm với lưới 1000 × 1000.
- **Mỗi ứng viên là một hình chữ nhật tiền tố**, đúng chỗ của **tổng tiền tố 2D**.
- **Mẹo gộp hai điều kiện:** gán `X = +1`, `Y = -1`, `. = 0`. Số `X` bằng số `Y` khi và chỉ khi tổng bằng 0. Thêm một tổng tiền tố thứ hai đếm `X` để đảm bảo có ít nhất một `X`.
- **Tiết kiệm bộ nhớ:** không cần cả bảng 2D. Duyệt từng hàng, giữ tổng theo cột `colBal[j]` (qua các hàng đã duyệt), rồi cộng dồn dọc theo hàng: giá trị cộng dồn tại cột `j` chính là tổng hình chữ nhật `(0,0)..(i,j)`.

### Kiến thức cần có trước

- Tổng tiền tố 2D: [304. Range Sum Query 2D - Immutable](#p0304).
- Mẹo "số A bằng số B ⇔ tổng ±1 bằng 0", như ở [525. Contiguous Array](#p0525).

### Ý tưởng và sơ đồ

Cách xây tổng hình chữ nhật tiền tố bằng tổng cột cộng dồn theo hàng:

```mermaid
flowchart TD
    H["Duyệt hàng i"] --> C["Cập nhật colBal[j], colX[j]<br/>bằng ô (i, j)"]
    C --> S["Quét j từ trái sang<br/>bal += colBal[j], xs += colX[j]"]
    S --> Q{"bal == 0 và xs > 0?"}
    Q -- "Có" --> P["count += 1"]
    Q -- "Không" --> N["Sang cột tiếp theo"]
    P --> N
```

Ví dụ lưới hai hàng `X Y .` và `Y . .`. Bảng `bal` (X trừ Y) của hình chữ nhật tiền tố tại mỗi góc, kèm `xs`:

```mermaid
flowchart LR
    A["(0,0): bal 1, xs 1"] --> B["(0,1): bal 0, xs 1<br/>đếm"]
    B --> C["(0,2): bal 0, xs 1<br/>đếm"]
    D["(1,0): bal 0, xs 1<br/>đếm"] --> E["(1,1): bal -1, xs 1"]
    E --> F["(1,2): bal -1, xs 1"]
    A --> D
```

Có 3 góc thỏa mãn, nên đáp án là 3. Lưới toàn dấu `.` cho `bal = 0` khắp nơi nhưng `xs = 0`, nên không góc nào được đếm: đó là lý do cần tổng thứ hai.

### Các bước giải

1. Tạo `colBal` và `colX` dài `cols`, toàn 0.
2. Với mỗi hàng: đặt `bal = xs = 0`; với mỗi cột `j`, cập nhật `colBal[j]` (+1 cho `X`, -1 cho `Y`) và `colX[j]` (+1 cho `X`).
3. Cộng `bal += colBal[j]`, `xs += colX[j]`; nếu `bal == 0` và `xs > 0`, tăng đáp án.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(rows · cols), mỗi ô xử lý một lần.
- **Bộ nhớ:** O(cols) cho hai mảng tổng cột.

### Sau bài này bạn nên biết

- Đọc kỹ ràng buộc "chứa ô góc": nó biến bài đếm ma trận con O(n⁴) thành bài đếm góc O(n²).
- Mẫu "hai loại bằng nhau" chuyển thành "tổng ±1 bằng 0" dùng được cả 1D lẫn 2D.
- Tổng hình chữ nhật tiền tố có thể tính dần với O(cols) bộ nhớ: tổng cột qua các hàng, cộng dồn theo hàng.
- Điều kiện phụ ("ít nhất một X") cần một đại lượng riêng; đừng quên trường hợp toàn ô trống.

### Bài nâng cao gợi ý

- [3070. Count Submatrices with Top-Left Element and Sum Less Than k](#p3070): cùng dạng ma trận con chứa góc trên trái, điều kiện là tổng nhỏ hơn k.
- [1074. Number of Submatrices That Sum to Target](#p1074): ma trận con bất kỳ, cần cố định cặp hàng rồi dùng bảng băm tổng tiền tố.
- [525. Contiguous Array](#p0525): phiên bản 1D của "số 0 bằng số 1" với đoạn con bất kỳ.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](#p1314) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)

---

## <a id="p3245"></a>3245. Alternating Groups III

**Độ khó:** Khó · **Tag:** Array, Binary Indexed Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/alternating-groups-iii/) · [Lời giải 4 ngôn ngữ](../../hard/3245-alternating-groups-iii/) · **[▶ Xem hoạt hình](../../hard/3245-alternating-groups-iii/animation.html)**

### Bài toán hỏi gì

Các viên gạch xếp thành **vòng tròn**, mỗi viên màu 0 hoặc 1. Có hai loại truy vấn: đếm số nhóm liên tiếp có kích thước cho trước mà màu **xen kẽ** nhau, và đổi màu một viên gạch.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfAlternatingGroups(colors: int[], queries: int[][]) → int[]`

```text
colors = [0, 1, 1, 0, 1], queries = [[2, 1, 0], [1, 4]]
→ [2]

colors = [0, 0, 1, 0, 1, 1], queries = [[1, 3], [2, 3, 0], [1, 5]]
→ [2, 0]

colors = [0, 1, 0, 1]
queries = [[1, 3], [2, 0, 0], [1, 3], [2, 0, 1], [1, 3]]
→ [4, 4, 1]
```

### Giải thích ví dụ

Truy vấn đầu đổi viên ở chỉ số 1 thành 0, vòng gạch thành `[0, 0, 1, 0, 1]`. Các nhóm 4 viên xen kẽ là nhóm bắt đầu từ chỉ số 1 (`0, 1, 0, 1`) và từ chỉ số 2 (`1, 0, 1, 0`, viên cuối vòng về chỉ số 0). Mọi nhóm khác đều chứa hai viên 0 kề nhau ở đầu, nên kết quả là 2.

### Giới hạn

- `4 ≤ colors.length ≤ 5·10⁴`
- `0 ≤ colors[i] ≤ 1`
- `1 ≤ queries.length ≤ 5·10⁴`
- `queries[i][0] = 1` hoặc `queries[i][0] = 2`
- Nếu `queries[i][0] = 1`: `queries[i].length = 2`, `3 ≤ queries[i][1] ≤ colors.length - 1`
- Nếu `queries[i][0] = 2`: `queries[i].length = 3`, `0 ≤ queries[i][1] ≤ colors.length - 1`, `0 ≤ queries[i][2] ≤ 1`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn đếm, thử mọi điểm bắt đầu và kiểm tra cửa sổ: O(n·size). Với 5·10^4 viên và 5·10^4 truy vấn là quá chậm.
- **Đổi góc nhìn sang "chỗ gãy":** gọi vị trí `i` là **chỗ gãy** nếu viên `i` và viên `i + 1` (theo vòng) cùng màu. Một nhóm xen kẽ là một cửa sổ **không chứa chỗ gãy nào bên trong**. Các chỗ gãy chia vòng tròn thành những **đoạn xen kẽ tối đại**.
- Một đoạn xen kẽ độ dài `L` chứa đúng `L - size + 1` nhóm kích thước `size` (nếu `L ≥ size`). Vậy:
  - đáp án = (tổng `L`) − (size − 1) × (số đoạn), lấy trên các đoạn có `L ≥ size`;
  - nếu không có chỗ gãy nào, cả vòng xen kẽ và mọi điểm trong `n` điểm bắt đầu đều hợp lệ: đáp án `n`.
- Phép "tổng và số lượng các đoạn có độ dài ≥ size" là truy vấn hậu tố trên **mảng đếm theo độ dài**: dùng **hai cây Fenwick** (một đếm số đoạn, một cộng tổng độ dài), mỗi truy vấn O(log n).
- **Đổi màu** viên `i` chỉ ảnh hưởng tới hai chỗ gãy tiềm năng: `i - 1` và `i`. Thêm một chỗ gãy `p` nằm giữa hai chỗ gãy `q` và `r` thì đoạn `q..r` tách thành `q..p` và `p..r`; bỏ chỗ gãy thì ngược lại. Để tìm `q` và `r` (chỗ gãy liền trước, liền sau, có quay vòng) ta cần một tập có thứ tự; ở đây dùng **cây Fenwick thứ ba** trên vị trí chỗ gãy cùng phép tìm phần tử thứ k.

### Kiến thức cần có trước

- Cây Fenwick (Binary Indexed Tree): cộng điểm, tổng tiền tố, tìm phần tử thứ k ([307. Range Sum Query - Mutable](#p0307)).
- Xử lý chỉ số quay vòng bằng phép lấy dư.
- Bài nền [3208. Alternating Groups II](03-cua-so-truot.md#p3208): đếm nhóm xen kẽ không có truy vấn sửa.

### Ý tưởng và sơ đồ

Ví dụ vòng `[0, 0, 1, 0, 1, 1]`. Xét từng cặp kề nhau (cặp cuối nối viên 5 với viên 0): chỉ viên 0 và 1 (cùng màu 0) và viên 4 và 5 (cùng màu 1) trùng màu, nên có hai chỗ gãy ở vị trí 0 và 4:

```mermaid
flowchart LR
    B0["Gãy tại 0"] --> R1["Đoạn viên 1..4<br/>màu 0,1,0,1<br/>L = 4"]
    R1 --> B4["Gãy tại 4"]
    B4 --> R2["Đoạn viên 5, 0<br/>màu 1,0<br/>L = 2"]
    R2 --> B0
```

Hỏi `size = 3`: chỉ đoạn `L = 4` đủ dài, cho `4 - 3 + 1 = 2` nhóm.

Cập nhật khi thêm một chỗ gãy `p`:

```mermaid
flowchart TD
    A["Thêm chỗ gãy p"] --> Q{"Đang có chỗ gãy nào?"}
    Q -- "Không" --> F["Thêm đoạn độ dài n"]
    Q -- "Có" --> N["Tìm q (gãy liền trước) và r (gãy liền sau)<br/>bằng Fenwick vị trí, có quay vòng"]
    N --> S["Bỏ đoạn gap(q, r)<br/>thêm đoạn gap(q, p) và gap(p, r)"]
    F --> M(["Đánh dấu p trong Fenwick vị trí"])
    S --> M
```

Ở đây `gap(a, b) = (b - a) mod n`, và bằng `n` khi kết quả là 0 (chỉ có một chỗ gãy, đoạn vòng cả vòng tròn).

### Các bước giải

1. Tìm mọi chỗ gãy ban đầu và thêm lần lượt bằng thủ tục "thêm chỗ gãy".
2. Truy vấn đếm `size`: nếu không có chỗ gãy trả về `n`; ngược lại lấy `cnt` và `sum` của các đoạn có độ dài ≥ `size` từ hai Fenwick theo độ dài, trả về `sum - (size - 1) * cnt`.
3. Truy vấn đổi màu viên `i`: nếu màu không đổi thì bỏ qua. Ngược lại bỏ các chỗ gãy ở `i - 1` và `i` (nếu có), đổi màu, rồi thêm lại những vị trí trong hai vị trí đó còn là chỗ gãy.
4. Thủ tục "bỏ chỗ gãy" làm ngược với "thêm": gộp hai đoạn kề thành một; bỏ chỗ gãy cuối cùng thì xóa đoạn độ dài `n`.

### Độ phức tạp

- **Thời gian:** O((n + q) log n): mỗi thêm/bỏ chỗ gãy và mỗi truy vấn đếm là một số hằng phép Fenwick.
- **Bộ nhớ:** O(n) cho ba cây Fenwick.

### Sau bài này bạn nên biết

- Đếm "cửa sổ thỏa điều kiện" thường quy về **các đoạn tối đại**: đoạn dài `L` cho `L - k + 1` cửa sổ dài `k`.
- Thay vì lưu đoạn, hãy lưu **ranh giới** (chỗ gãy); cập nhật một điểm chỉ chạm vào ranh giới quanh nó.
- "Số lượng và tổng các phần tử ≥ x" với thêm/xóa động: hai Fenwick đánh chỉ số theo giá trị.
- Fenwick cũng làm được tập có thứ tự (tìm phần tử thứ k), hữu ích khi ngôn ngữ không có sẵn cây cân bằng.
- Vòng tròn: trường hợp không có chỗ gãy và có đúng một chỗ gãy cần xử lý cẩn thận.

### Bài nâng cao gợi ý

- [3206. Alternating Groups I](03-cua-so-truot.md#p3206): nhóm xen kẽ kích thước 3 trên vòng, bài khởi động.
- [3208. Alternating Groups II](03-cua-so-truot.md#p3208): kích thước bất kỳ, không có truy vấn sửa; cửa sổ trượt trên vòng.
- [307. Range Sum Query - Mutable](#p0307): bài nền về cây Fenwick hoặc cây phân đoạn.
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352): duy trì tập các đoạn khi thêm điểm, cùng tư duy tách/gộp đoạn.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Ordered Set)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Ordered Set)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Ordered Set)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Ordered Set)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Ordered Set)
- [2179. Count Good Triplets in an Array](#p2179) (Array, Binary Indexed Tree, Ordered Set)

---

## <a id="p3354"></a>3354. Make Array Elements Equal to Zero

**Độ khó:** Dễ · **Tag:** Array, Simulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/make-array-elements-equal-to-zero/) · [Lời giải 4 ngôn ngữ](../../easy/3354-make-array-elements-equal-to-zero/) · **[▶ Xem hoạt hình](../../easy/3354-make-array-elements-equal-to-zero/animation.html)**

### Bài toán hỏi gì

Chọn một vị trí đang chứa 0 làm điểm xuất phát và chọn hướng trái hoặc phải. Con trỏ đi từng bước: gặp số 0 thì đi tiếp, gặp số dương thì giảm nó đi 1 rồi quay đầu. Khi con trỏ ra khỏi mảng thì dừng. Đếm số cách chọn (điểm xuất phát, hướng) để cuối cùng mọi phần tử đều bằng 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countValidSelections(nums: int[]) → int`

```text
nums = [1, 0, 2, 0, 3]
→ 2

nums = [2, 3, 4, 0, 4, 1, 0]
→ 0

nums = [0]
→ 2
```

### Giải thích ví dụ

Xuất phát ở chỉ số 3, tổng bên trái là `1 + 0 + 2 = 3` và bên phải cũng là 3. Con trỏ bật qua bật lại, mỗi bên giảm luân phiên và cả hai cùng về 0, nên cả hai hướng đều đạt. Nếu xuất phát ở chỉ số 1 thì bên trái chỉ có 1, con trỏ thoát ra ngoài khi bên phải vẫn còn số dương. Vậy có 2 cách.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `0 ≤ nums[i] ≤ 100`
- Có ít nhất một chỉ số `i` mà `nums[i] = 0`

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi lựa chọn. Mỗi lần mô phỏng có thể dài tới tổng các giá trị nhân độ dài mảng. Với đề nhỏ thì vẫn chạy, nhưng ta muốn hiểu bản chất.
- **Quan sát hành vi:** xuất phát từ một số 0, con trỏ đi về một phía cho tới khi gặp số dương, trừ 1 rồi quay đầu. Nó băng qua vùng số 0 ở giữa, sang phía bên kia, trừ 1 rồi lại quay đầu. Như vậy con trỏ **lần lượt lấy 1 đơn vị từ bên trái, rồi bên phải, rồi bên trái...** (bắt đầu từ phía mình hướng tới trước).
- Câu hỏi chỉ còn là: hai phía có cạn **cùng lúc** không? Gọi `left` là tổng bên trái, `right` là tổng bên phải điểm xuất phát.
  - `left == right`: luân phiên lấy thì hai bên cạn đúng lúc, đi hướng nào cũng được, cộng 2.
  - Chênh nhau đúng 1: phải đi về phía **lớn hơn** trước, cộng 1.
  - Chênh từ 2 trở lên: khi một bên cạn, con trỏ chạy ra khỏi mảng ở phía đó trong khi bên kia còn dư.
- Vậy chỉ cần tổng tiền tố, không cần mô phỏng.

### Kiến thức cần có trước

- Tổng tiền tố: tổng bên phải = tổng toàn mảng trừ tổng bên trái.
- Kỹ năng "mô phỏng trong đầu" vài bước để tìm quy luật, giống [724. Find Pivot Index](#p0724).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    Z["Vị trí i có nums[i] = 0"] --> LR["left = tổng trước i<br/>right = tổng sau i"]
    LR --> Q{"So sánh left và right"}
    Q -- "Bằng nhau" --> T2["Cả hai hướng đều được: +2"]
    Q -- "Chênh đúng 1" --> T1["Chỉ hướng về phía lớn hơn: +1"]
    Q -- "Chênh từ 2" --> T0["Không hướng nào: +0"]
```

Lần theo `nums = [1, 0, 2, 0, 3]`, tổng là 6:

```mermaid
flowchart LR
    A["i = 1: left = 1, right = 5<br/>chênh 4: +0"] --> B["i = 3: left = 3, right = 3<br/>bằng nhau: +2"]
    B --> R(["Đáp án 2"])
```

### Các bước giải

1. Tính tổng `total`.
2. Duyệt mảng với tổng tiền tố `left`; tại mỗi số 0, `right = total - left`.
3. Cộng 2 nếu `left == right`, cộng 1 nếu `|left - right| == 1`.
4. Cộng phần tử hiện tại vào `left` rồi đi tiếp.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhiều bài "mô phỏng" thực ra có bất biến đơn giản. Hãy chạy tay vài bước và hỏi: *đại lượng nào thay đổi đều đặn?* Ở đây là hai tổng giảm luân phiên.
- Mẫu "tổng bên trái / tổng bên phải" với tổng tiền tố giúp xét mọi điểm chia trong O(n).
- Đừng quên trường hợp mảng toàn số 0: mỗi số 0 đóng góp 2.

### Bài nâng cao gợi ý

- [724. Find Pivot Index](#p0724): tìm điểm mà tổng hai bên bằng nhau, cùng kỹ thuật tổng tiền tố.
- [1991. Find the Middle Index in Array](#p1991): biến thể gần như giống hệt của bài trên.
- [3355. Zero Array Transformation I](#p3355): một bài khác cũng hỏi "có đưa mảng về toàn 0 được không", dùng mảng hiệu.

### Bài liên quan (cùng tag)

- [1094. Car Pooling](#p1094) (Array, Prefix Sum, Simulation)
- [1894. Find the Student that Will Replace the Chalk](11-tham-lam.md#p1894) (Array, Prefix Sum, Simulation)
- [3028. Ant on the Boundary](01-mang-va-bang-bam.md#p3028) (Array, Prefix Sum, Simulation)
- [3179. Find the N-th Value After K Seconds](05-toan-va-bit.md#p3179) (Array, Prefix Sum, Simulation)
- [3494. Find the Minimum Amount of Time to Brew Potions](12-ma-tran-khoang-mo-phong.md#p3494) (Array, Prefix Sum, Simulation)
- [3653. XOR After Range Multiplication Queries I](#p3653) (Array, Prefix Sum, Simulation)

---

## <a id="p3355"></a>3355. Zero Array Transformation I

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/zero-array-transformation-i/) · [Lời giải 4 ngôn ngữ](../../medium/3355-zero-array-transformation-i/) · **[▶ Xem hoạt hình](../../medium/3355-zero-array-transformation-i/animation.html)**

### Bài toán hỏi gì

Mỗi truy vấn là một đoạn `[l, r]`; khi áp dụng nó, ta được chọn tùy ý một số chỉ số trong đoạn và giảm mỗi chỉ số đó đi 1. Áp dụng lần lượt mọi truy vấn, hỏi có thể đưa mảng về toàn 0 hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isZeroArray(nums: int[], queries: int[][]) → bool`

```text
nums = [1, 0, 1], queries = [[0, 2]]
→ true

nums = [4, 3, 2, 1], queries = [[1, 3], [0, 2]]
→ false

nums = [0], queries = [[0, 0]]
→ true
```

### Giải thích ví dụ

Truy vấn `[0, 2]` cho phép chọn chỉ số 0 và 2 để giảm mỗi số 1 đơn vị, mảng thành `[0, 0, 0]`. Ở ví dụ thứ hai, số 4 ở chỉ số 0 chỉ được truy vấn `[0, 2]` phủ tới nên giảm được nhiều nhất 1, kết quả là `false`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i].length = 2`
- `0 ≤ l_i ≤ r_i < nums.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, duyệt cả đoạn để tăng bộ đếm. Mất O(n · q), có thể tới 10^10.
- **Quan sát 1:** các chỉ số **độc lập** với nhau. Chỉ số `i` giảm được tối đa bằng số truy vấn chứa nó, và giảm ít hơn cũng được (chỉ cần không chọn nó). Vậy điều kiện cần và đủ: với mọi `i`, `nums[i] <= cover[i]`, trong đó `cover[i]` là số truy vấn chứa `i`.
- **Quan sát 2:** tính `cover` cho mọi `i` là bài "cộng 1 trên nhiều đoạn" kinh điển. **Mảng hiệu** biến mỗi đoạn thành hai thao tác điểm: `+1` tại `l`, `-1` tại `r + 1`. Cộng dồn từ trái sang phải sẽ ra `cover[i]`.
- Câu hỏi "có thể hay không" được thay bằng phép so sánh từng điểm, nhờ nhận ra không có ràng buộc nào giữa các chỉ số.

### Kiến thức cần có trước

- Tổng tiền tố và **mảng hiệu** (difference array).
- Bài cộng giá trị trên nhiều đoạn như [1109. Corporate Flight Bookings](#p1109).

### Ý tưởng và sơ đồ

```mermaid
flowchart LR
    Q["Truy vấn [l, r]"] --> D["diff[l] += 1<br/>diff[r + 1] -= 1"]
    D --> P["Cộng dồn diff<br/>ra cover[i]"]
    P --> C{"cover[i] >= nums[i]<br/>với mọi i?"}
    C -- "Có" --> T(["true"])
    C -- "Không" --> F(["false"])
```

Lần theo `nums = [4, 3, 2, 1]`, truy vấn `[1, 3]` và `[0, 2]`:

```mermaid
flowchart TD
    A["diff sau hai truy vấn:<br/>[+1, +1, 0, -1, -1]"] --> B["cover = [1, 2, 2, 1]"]
    B --> C["i = 0: cover 1 < nums 4"]
    C --> R(["false"])
```

### Các bước giải

1. Tạo `diff` dài `n + 1`; với mỗi truy vấn `diff[l] += 1`, `diff[r + 1] -= 1`.
2. Duyệt `i` từ 0, giữ `cover += diff[i]`.
3. Nếu `cover < nums[i]` thì trả về false.
4. Duyệt xong thì trả về true.

### Độ phức tạp

- **Thời gian:** O(n + q).
- **Bộ nhớ:** O(n) cho mảng hiệu.

### Sau bài này bạn nên biết

- Mảng hiệu là công cụ chuẩn cho "nhiều cập nhật đoạn, đọc sau một lần". Nhớ cấp phát dư một ô cho `r + 1`.
- Trước khi giải "có làm được không", hãy hỏi: các phần tử có ràng buộc lẫn nhau không? Nếu không, bài toán tách thành n kiểm tra độc lập.
- Bài này mở đầu chuỗi ba bài: phiên bản II hỏi số truy vấn ít nhất, phiên bản III hỏi bỏ được nhiều truy vấn nhất.

### Bài nâng cao gợi ý

- [1109. Corporate Flight Bookings](#p1109): mảng hiệu ở dạng thuần nhất.
- [2381. Shifting Letters II](#p2381): mảng hiệu trên các phép dịch chữ cái.
- [3356. Zero Array Transformation II](08-tim-kiem-nhi-phan.md#p3356): thêm giá trị giảm cho mỗi truy vấn và hỏi số truy vấn đầu tiên ít nhất.
- [3362. Zero Array Transformation III](11-tham-lam.md#p3362): chọn giữ ít truy vấn nhất bằng tham lam với heap.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p3361"></a>3361. Shift Distance Between Two Strings

**Độ khó:** Trung bình · **Tag:** Array, String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/shift-distance-between-two-strings/) · [Lời giải 4 ngôn ngữ](../../medium/3361-shift-distance-between-two-strings/) · **[▶ Xem hoạt hình](../../medium/3361-shift-distance-between-two-strings/animation.html)**

### Bài toán hỏi gì

Mỗi ký tự của `s` phải biến thành ký tự cùng vị trí của `t`. Mỗi bước có thể dịch ký tự lên chữ cái kế tiếp (z quay về a) với chi phí phụ thuộc chữ cái đang rời đi, hoặc lùi về chữ cái trước (a quay về z) với chi phí khác, cũng phụ thuộc chữ cái đang rời đi. Tìm tổng chi phí nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shiftDistance(s: string, t: string, nextCost: int[], previousCost: int[]) → int`

```text
s = "abab"
t = "baba"
nextCost = [100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
previousCost = [1, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
→ 2

s = "leet"
t = "code"
nextCost = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
previousCost = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
→ 31

s = "a"
t = "a"
nextCost = [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]
previousCost = [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]
→ 0
```

### Giải thích ví dụ

Đổi `a` thành `b`: đi tới tốn 100, nhưng lùi từ `a` về `z` tốn 1 rồi lùi tiếp tới `b` đều tốn 0, tổng là 1. Đổi `b` thành `a`: đi tới từ `b` qua `z` rồi về `a` không tốn gì. Có hai chữ `a` cần đổi nên tổng chi phí là 2.

### Giới hạn

- `1 ≤ s.length = t.length ≤ 10⁵`
- `s` và `t` chỉ gồm chữ cái tiếng Anh viết thường
- `nextCost.length = previousCost.length = 26`
- `0 ≤ nextCost[i], previousCost[i] ≤ 10⁹`

### Cách nghĩ

- **Tách bài:** các vị trí độc lập, nên tổng nhỏ nhất bằng tổng chi phí nhỏ nhất của từng vị trí.
- **Một vị trí:** đi từ chữ `x` tới chữ `y` trên một vòng tròn 26 điểm. Đi lòng vòng hay đổi hướng giữa chừng chỉ lặp lại chữ đã qua, chi phí không âm nên không bao giờ có lợi. Vậy chỉ có hai ứng viên: **đi tiến hẳn** hoặc **đi lùi hẳn**.
  - Tiến: trả `nextCost[x] + nextCost[x+1] + ... + nextCost[y-1]` (theo vòng).
  - Lùi: trả `previousCost[x] + previousCost[x-1] + ... + previousCost[y+1]` (theo vòng).
- Tính trực tiếp mỗi tổng mất tới 26 bước; với chuỗi dài 10^5 vẫn ổn, nhưng **tổng tiền tố** gọn hơn và tránh lỗi.
- **Mẹo vòng tròn:** viết bảng chữ cái hai lần (52 ô). Một đoạn quấn qua z sẽ thành một đoạn liền trên mảng nhân đôi, chỉ cần một phép trừ tiền tố.

### Kiến thức cần có trước

- Tổng tiền tố trên mảng.
- Kỹ thuật **nhân đôi mảng** để xử lý cấu trúc vòng, như trong các bài mảng vòng.
- Bài dịch chữ cái như [848. Shifting Letters](#p0848).

### Ý tưởng và sơ đồ

```mermaid
flowchart LR
    X["Chữ x"] -- "tiến: nextCost[x .. y-1]" --> Y["Chữ y"]
    X -- "lùi: previousCost[y+1 .. x]" --> Y
    Y --> M(["Chọn chi phí nhỏ hơn"])
```

Với tiền tố `nxt[i]` = tổng `nextCost[j mod 26]` với `j < i`, và tương tự `prv`:

```mermaid
flowchart TD
    A["Tiến: y' = y + 26 nếu y < x<br/>cost = nxt[y'] - nxt[x]"] --> C["min(tiến, lùi)"]
    B["Lùi: x' = x + 26 nếu x < y<br/>cost = prv[x' + 1] - prv[y + 1]"] --> C
    C --> S["Cộng vào tổng (64 bit)"]
```

Ví dụ: `s = "abab"`, `t = "baba"`, `nextCost[a] = 100`, `previousCost[a] = 1`, `previousCost[b] = 100`, các chi phí khác bằng 0. Biến `a` thành `b`: tiến tốn 100, lùi đi `a → z → ... → b` tốn `previousCost[a] = 1` cộng các chữ ở giữa (bằng 0), tổng 1. Biến `b` thành `a`: tiến đi `b → c → ... → z → a` tốn 0, lùi tốn 100. Bốn vị trí cho tổng 1 + 0 + 1 + 0 = 2.

### Các bước giải

1. Dựng `nxt` và `prv` dài 53 trên chỉ số 0..51, chỉ số `i` dùng chi phí của chữ `i mod 26`.
2. Với từng vị trí, tính chi phí tiến và lùi bằng công thức trên.
3. Cộng chi phí nhỏ hơn vào tổng, trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n + 26).
- **Bộ nhớ:** O(1) (hai mảng 53 phần tử).

### Sau bài này bạn nên biết

- Trên vòng tròn với chi phí không âm, đường ngắn nhất giữa hai điểm chỉ đi một chiều.
- Nhân đôi mảng biến đoạn quấn vòng thành đoạn liền, rất tiện cho tổng tiền tố.
- Để ý ai trả phí: ở đây phí tính theo chữ **đang rời đi**, nên khoảng chỉ số của tiến và lùi lệch nhau một ô. Đây là chỗ dễ sai off-by-one nhất.
- Tổng có thể tới cỡ 10^15: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [848. Shifting Letters](#p0848): dịch chữ cái theo vòng với tổng hậu tố.
- [2381. Shifting Letters II](#p2381): nhiều phép dịch trên đoạn, kết hợp mảng hiệu.
- [3355. Zero Array Transformation I](#p3355): một bài khác dùng tổng tiền tố để gom chi phí của nhiều đoạn.

### Bài liên quan (cùng tag)

- [848. Shifting Letters](#p0848) (Array, Prefix Sum, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Prefix Sum, String)
- [1769. Minimum Number of Operations to Move All Balls to Each Box](#p1769) (Array, Prefix Sum, String)
- [2055. Plates Between Candles](#p2055) (Array, Prefix Sum, String)
- [2381. Shifting Letters II](#p2381) (Array, Prefix Sum, String)
- [2391. Minimum Amount of Time to Collect Garbage](#p2391) (Array, Prefix Sum, String)

---

## <a id="p3381"></a>3381. Maximum Subarray Sum With Length Divisible by K

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/) · [Lời giải 4 ngôn ngữ](../../medium/3381-maximum-subarray-sum-with-length-divisible-by-k/) · **[▶ Xem hoạt hình](../../medium/3381-maximum-subarray-sum-with-length-divisible-by-k/animation.html)**

### Bài toán hỏi gì

Tìm tổng lớn nhất của một mảng con liên tiếp có **độ dài chia hết cho `k`**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSubarraySum(nums: int[], k: int) → int`

```text
nums = [1, 2], k = 1
→ 3

nums = [-1, -2, -3, -4, -5], k = 4
→ -10

nums = [-5, 1, 2, -3, 4], k = 2
→ 4
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `k = 4` nên chỉ xét các mảng con dài 4. Có hai mảng: `[-1, -2, -3, -4]` tổng -10 và `[-2, -3, -4, -5]` tổng -14, lớn hơn là -10. Ở ví dụ đầu, `k = 1` nên mọi độ dài đều được, lấy cả mảng có tổng 3.

### Giới hạn

- `1 ≤ k ≤ nums.length ≤ 2·10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn có độ dài là bội của `k`, O(n²/k) đoạn; với k = 1 là O(n²), quá chậm.
- **Công cụ quen thuộc:** với tổng tiền tố `P`, đoạn `(i, j]` có tổng `P[j] - P[i]` và độ dài `j - i`. Muốn tổng lớn nhất khi cố định `j`, ta cần `P[i]` **nhỏ nhất** trong các `i` hợp lệ, giống hệt bài mua bán cổ phiếu [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121).
- **Câu hỏi then chốt:** `i` nào hợp lệ? Độ dài `j - i` chia hết cho `k` **khi và chỉ khi `i ≡ j (mod k)`**. Vậy các vị trí tiền tố chia thành `k` "nhóm dư", và đoạn hợp lệ chỉ nối hai vị trí trong **cùng nhóm**.
- Lời giải: duyệt `j`, giữ `minPre[r]` là tiền tố nhỏ nhất đã thấy ở nhóm dư `r`. Mỗi bước tra đúng nhóm `j mod k`.
- Khởi tạo: tiền tố rỗng `P[0] = 0` thuộc nhóm 0; các nhóm khác chưa có ai (vô cực).
- Tổng có thể tới 2·10^5 · 10^9, cần số nguyên 64 bit.

### Kiến thức cần có trước

- Tổng tiền tố: tổng đoạn bằng hiệu hai tiền tố.
- Mẫu "giữ giá trị nhỏ nhất đã gặp" trong [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121).
- Đồng dư: `j - i` chia hết cho `k` khi `i mod k == j mod k`.

### Ý tưởng và sơ đồ

Với `nums = [-5, 1, 2, -3, 4]`, `k = 2`. Tiền tố `P = [0, -5, -4, -2, -5, -1]`:

```mermaid
flowchart LR
    J2["j = 2 (dư 0): P = -4<br/>min dư 0 = 0, ứng viên -4"] --> J3["j = 3 (dư 1): P = -2<br/>min dư 1 = -5, ứng viên 3"]
    J3 --> J4["j = 4 (dư 0): P = -5<br/>min dư 0 = -4, ứng viên -1"]
    J4 --> J5["j = 5 (dư 1): P = -1<br/>min dư 1 = -5, ứng viên 4"]
    J5 --> R(["Đáp án 4: đoạn [1, 2, -3, 4]"])
```

Các nhóm dư tách biệt nhau:

```mermaid
flowchart TD
    P["Các vị trí tiền tố 0..n"] --> G0["Nhóm dư 0: 0, k, 2k, ..."]
    P --> G1["Nhóm dư 1: 1, k+1, ..."]
    P --> GK["... nhóm dư k-1"]
    G0 --> T["Đoạn hợp lệ chỉ nối hai vị trí cùng nhóm<br/>nên mỗi nhóm giữ một min riêng"]
    G1 --> T
    GK --> T
```

### Các bước giải

1. Tạo `minPre` gồm `k` ô vô cực; đặt `minPre[0] = 0`.
2. Duyệt `j = 1..n`, cộng dồn `pre += nums[j-1]`, đặt `r = j mod k`.
3. Nếu `minPre[r]` đã có giá trị, cập nhật đáp án bằng `pre - minPre[r]`.
4. Cập nhật `minPre[r] = min(minPre[r], pre)`.
5. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(k) cho mảng `minPre`.

### Sau bài này bạn nên biết

- Ràng buộc "độ dài chia hết cho `k`" chuyển thành "hai đầu tiền tố **cùng số dư** theo `k`".
- Mẫu tổng quát: tổng tiền tố + bảng tra theo một khóa (số dư, giá trị, ...) giải được rất nhiều bài về mảng con.
- Thứ tự quan trọng: **tra trước, cập nhật sau**, để không dùng đoạn rỗng tại chính `j`.
- Đáp án có thể âm (mọi phần tử âm); đừng khởi tạo đáp án bằng 0.

### Bài nâng cao gợi ý

- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tổng mảng con lớn nhất không ràng buộc độ dài.
- [974. Subarray Sums Divisible by K](#p0974): đếm đoạn theo số dư của **tổng** thay vì độ dài.
- [523. Continuous Subarray Sum](#p0523): tổng tiền tố kết hợp số dư và độ dài tối thiểu.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p3427"></a>3427. Sum of Variable Length Subarrays

**Độ khó:** Dễ · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-variable-length-subarrays/) · [Lời giải 4 ngôn ngữ](../../easy/3427-sum-of-variable-length-subarrays/) · **[▶ Xem hoạt hình](../../easy/3427-sum-of-variable-length-subarrays/animation.html)**

### Bài toán hỏi gì

Mỗi chỉ số `i` xác định một đoạn kết thúc tại `i` và lùi về trước `nums[i]` bước (không vượt qua đầu mảng). Cộng tổng các phần tử của tất cả những đoạn đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subarraySum(nums: int[]) → int`

```text
nums = [2, 3, 1]
→ 11

nums = [3, 1, 1, 2]
→ 13

nums = [1]
→ 1
```

### Giải thích ví dụ

Tại `i = 0` đoạn là `[2]`, tổng 2. Tại `i = 1` lùi 3 bước nhưng chỉ tới đầu mảng, đoạn `[2, 3]` có tổng 5. Tại `i = 2` lùi 1 bước, đoạn `[3, 1]` có tổng 4. Cộng lại được `2 + 5 + 4 = 11`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, cộng tay các phần tử từ `max(0, i - nums[i])` đến `i`: O(n²). Với n ≤ 100 vẫn chạy, nhưng có cách gọn hơn.
- **Câu hỏi:** "tổng một đoạn liên tiếp" là gì? Là hiệu hai **tổng tiền tố**. Có `prefix[j]` = tổng `j` phần tử đầu thì tổng đoạn `[s, i]` là `prefix[i+1] - prefix[s]`, O(1) mỗi truy vấn.
- Vậy chỉ cần một lần dựng tổng tiền tố và một lần duyệt.

### Kiến thức cần có trước

- Tổng tiền tố: [303. Range Sum Query - Immutable](#p0303).
- Cẩn thận chặn chỉ số đầu ở 0.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, 1]`, `prefix = [0, 2, 5, 6]`:

```mermaid
flowchart LR
    A["i = 0: start = max(0, 0-2) = 0<br/>prefix[1] - prefix[0] = 2"] --> B["i = 1: start = max(0, 1-3) = 0<br/>prefix[2] - prefix[0] = 5"]
    B --> C["i = 2: start = max(0, 2-1) = 1<br/>prefix[3] - prefix[1] = 4"]
    C --> R(["Tổng 2 + 5 + 4 = 11"])
```

### Các bước giải

1. Dựng `prefix` với `prefix[0] = 0`, `prefix[j+1] = prefix[j] + nums[j]`.
2. Với mỗi `i`: `start = max(0, i - nums[i])`, cộng `prefix[i+1] - prefix[start]`.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- Mọi câu hỏi "tổng đoạn liên tiếp" trên mảng tĩnh: nghĩ ngay tới tổng tiền tố.
- Quy ước `prefix` dài `n + 1` với `prefix[0] = 0` giúp tránh trường hợp đặc biệt ở đầu mảng.

### Bài nâng cao gợi ý

- [1480. Running Sum of 1d Array](01-mang-va-bang-bam.md#p1480): bài tổng tiền tố cơ bản nhất.
- [560. Subarray Sum Equals K](#p0560): tổng tiền tố kết hợp bảng băm để đếm đoạn.
- [1314. Matrix Block Sum](#p1314): tổng tiền tố hai chiều.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p3432"></a>3432. Count Partitions with Even Sum Difference

**Độ khó:** Dễ · **Tag:** Array, Math, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-partitions-with-even-sum-difference/) · [Lời giải 4 ngôn ngữ](../../easy/3432-count-partitions-with-even-sum-difference/) · **[▶ Xem hoạt hình](../../easy/3432-count-partitions-with-even-sum-difference/animation.html)**

### Bài toán hỏi gì

Cắt mảng tại một trong `n - 1` vị trí bên trong thành phần trái và phần phải, cả hai khác rỗng. Đếm số cách cắt mà hiệu tổng hai phần là số chẵn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countPartitions(nums: int[]) → int`

```text
nums = [10, 10, 3, 7, 6]
→ 4

nums = [1, 2, 2]
→ 0

nums = [2, 4, 6, 8]
→ 3
```

### Giải thích ví dụ

Bốn cách cắt cho tổng hai phần là (10, 26), (20, 16), (23, 13) và (30, 6). Các hiệu có độ lớn 16, 4, 10, 24, đều chẵn, nên cả 4 cách đều được tính.

### Giới hạn

- `2 ≤ n = nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 100`

### Cách nghĩ

- **Cách thẳng:** dùng tổng tiền tố, thử từng vị trí cắt và kiểm tra tính chẵn lẻ của hiệu: O(n). Đã đủ nhanh, nhưng có một quan sát đẹp hơn.
- **Viết hiệu bằng tổng toàn mảng:** gọi `L` là tổng trái, `T` là tổng cả mảng. Hiệu là `L - (T - L) = 2L - T`.
- `2L` luôn chẵn, nên tính chẵn lẻ của hiệu **chỉ phụ thuộc vào `T`**, không phụ thuộc vị trí cắt.
- Kết luận: tổng chẵn thì mọi cách cắt đều hợp lệ (`n - 1`), tổng lẻ thì không cách nào (`0`).

### Kiến thức cần có trước

- Tính chẵn lẻ: chẵn ± chẵn là chẵn, `2x` luôn chẵn.
- Tổng tiền tố cho bài chia mảng: [724. Find Pivot Index](#p0724).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Hiệu = L - (T - L) = 2L - T"] --> B["2L luôn chẵn"]
    B --> C{"T chẵn?"}
    C -- "Có" --> D(["Mọi vị trí cắt đều được: n - 1"])
    C -- "Không" --> E(["Không vị trí nào: 0"])
```

Ví dụ `[10, 10, 3, 7, 6]`: tổng 36 chẵn, đáp án 4. Ví dụ `[1, 2, 2]`: tổng 5 lẻ, đáp án 0.

### Các bước giải

1. Tính tổng `T`.
2. Trả về `n - 1` nếu `T` chẵn, ngược lại `0`.

### Độ phức tạp

- **Thời gian:** O(n) để tính tổng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Biểu diễn đại lượng cần xét theo một bất biến (ở đây là tổng toàn mảng) thường làm bài toán sụp đổ thành một phép kiểm tra.
- Hiệu và tổng của hai số luôn cùng tính chẵn lẻ.

### Bài nâng cao gợi ý

- [2270. Number of Ways to Split Array](#p2270): đếm cách cắt với điều kiện so sánh tổng, cần tổng tiền tố thật sự.
- [2574. Left and Right Sum Differences](#p2574): tính hiệu tổng trái phải tại mọi vị trí.
- [1991. Find the Middle Index in Array](#p1991): tìm vị trí cân bằng tổng hai phía.

### Bài liên quan (cùng tag)

- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Math, Prefix Sum)
- [523. Continuous Subarray Sum](#p0523) (Array, Math, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Math, Prefix Sum)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Math, Prefix Sum)
- [1248. Count Number of Nice Subarrays](03-cua-so-truot.md#p1248) (Array, Math, Prefix Sum)
- [1352. Product of the Last K Numbers](15-thiet-ke-cau-truc-du-lieu.md#p1352) (Array, Math, Prefix Sum)

---

## <a id="p3454"></a>3454. Separate Squares II

**Độ khó:** Khó · **Tag:** Array, Binary Search, Segment Tree, Sweep Line · [Đề bài trên LeetCode](https://leetcode.com/problems/separate-squares-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3454-separate-squares-ii/) · **[▶ Xem hoạt hình](../../hard/3454-separate-squares-ii/animation.html)**

### Bài toán hỏi gì

Cho nhiều hình vuông (có thể chồng lên nhau) trên mặt phẳng. Tìm đường thẳng nằm ngang **thấp nhất** sao cho diện tích phần hợp của các hình vuông ở phía trên bằng diện tích phần hợp ở phía dưới; vùng chồng nhau chỉ tính một lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `separateSquares(squares: int[][]) → float`

```text
squares = [[0, 0, 1], [2, 2, 1]]
→ 1.0

squares = [[0, 0, 2], [1, 1, 1]]
→ 1.0

squares = [[0, 0, 4]]
→ 2.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Ở ví dụ thứ hai, hình vuông cạnh 1 đặt tại `(1, 1)` nằm trọn trong hình vuông cạnh 2 nên không thêm diện tích, phần hợp chỉ là `4`. Đường `y = 1` chia nó thành hai nửa, mỗi nửa có diện tích `2`.

### Giới hạn

- `1 ≤ squares.length ≤ 5·10⁴`
- `squares[i] = [x_i, y_i, l_i]`
- `squares[i].length = 3`
- `0 ≤ x_i, y_i ≤ 10⁹`
- `1 ≤ l_i ≤ 10⁹`
- Tổng diện tích của tất cả hình vuông không vượt quá `10¹⁵`

### Cách nghĩ

- **Khác bản I:** ở [3453. Separate Squares I](08-tim-kiem-nhi-phan.md#p3453) phần chồng nhau được tính nhiều lần, nên diện tích dưới một đường `y` chỉ là tổng của từng hình. Ở đây phải tính **diện tích hợp**, đó là bài toán kinh điển "diện tích hợp các hình chữ nhật".
- **Ngây thơ:** chia lưới theo mọi tọa độ `x` và `y` rồi đánh dấu từng ô, mất O(n²) ô và O(n³) thời gian. Quá chậm với 5·10⁴ hình.
- **Quan sát then chốt:** quét một đường ngang từ dưới lên. Giữa hai cạnh ngang liên tiếp, tập hình vuông cắt đường quét không đổi, nên phần hợp trong khoảng đó là một **dải** có bề rộng phủ cố định. Diện tích dải = bề rộng phủ × chiều cao.
- **Câu hỏi còn lại:** làm sao biết bề rộng phủ khi các đoạn `[x, x+l]` được thêm/bớt liên tục? Dùng **cây phân đoạn trên tọa độ x đã nén**: mỗi nút lưu số lần bị phủ trọn và độ dài đang được phủ. Nút có `cover > 0` thì phủ toàn bộ, ngược lại lấy tổng hai con. Không cần lan truyền lười.
- **Tìm đường chia đôi:** sau khi có danh sách dải và tổng diện tích `T`, đi lại từ dưới lên, cộng dồn. Dải đầu tiên làm tổng vượt `T/2` chứa đáp án; bên trong dải diện tích tăng tuyến tính nên nội suy được ngay: `y = đáy + (T/2 - acc) / bề rộng`.
- Bỏ qua dải có bề rộng 0 (khoảng trống giữa các hình) để đường tìm được là thấp nhất.

### Kiến thức cần có trước

- Nén tọa độ và cây phân đoạn (segment tree).
- Kỹ thuật quét đường (sweep line) theo sự kiện.
- Bản dễ hơn: [3453. Separate Squares I](08-tim-kiem-nhi-phan.md#p3453).

### Ý tưởng và sơ đồ

Ví dụ hai hình `[0,0,2]` và `[1,0,2]` (cùng đáy, lệch nhau 1 theo x). Hợp của chúng là hình chữ nhật rộng 3, cao 2.

```mermaid
flowchart LR
    E1["y = 0: thêm [0,2] và [1,3]<br/>bề rộng phủ = 3"] --> S1["Dải y từ 0 đến 2<br/>diện tích 3 × 2 = 6"]
    S1 --> E2["y = 2: bớt cả hai<br/>bề rộng phủ = 0"]
    E2 --> H["T = 6, T/2 = 3"]
    H --> R(["y = 0 + 3/3 = 1"])
```

Cây phân đoạn cập nhật độ dài phủ của một nút như sau:

```mermaid
flowchart TD
    U["Cập nhật đoạn [a, b) với +1 hoặc -1"] --> Q{"Nút nằm trọn trong [a, b) ?"}
    Q -- "Có" --> C["cover += delta"]
    Q -- "Không" --> K["Đệ quy xuống hai con"]
    C --> L{"cover > 0 ?"}
    K --> L
    L -- "Có" --> F["len = xs[hi] - xs[lo]"]
    L -- "Không, là lá" --> Z["len = 0"]
    L -- "Không, nút trong" --> S["len = len(trái) + len(phải)"]
```

Gốc cây luôn cho bề rộng phủ của cả đường quét.

### Các bước giải

1. Gom và sắp xếp mọi `x` và `x + l`, nén thành chỉ số.
2. Mỗi hình tạo hai sự kiện: `(y, +1, [x, x+l])` và `(y + l, -1, [x, x+l])`; sắp theo `y`.
3. Quét: trước khi áp dụng các sự kiện ở độ cao mới, ghi lại dải từ độ cao trước với bề rộng phủ hiện tại, cộng diện tích vào `T`.
4. Duyệt các dải, cộng dồn `acc`; ở dải đầu tiên có bề rộng dương và `acc + rộng × cao >= T/2`, trả về `đáy + (T/2 - acc) / rộng`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và 2n lần cập nhật cây.
- **Bộ nhớ:** O(n) cho tọa độ, cây và danh sách dải.

### Sau bài này bạn nên biết

- "Diện tích hợp" gần như luôn là **quét đường + cây phân đoạn đếm phủ**; mẹo `cover > 0` thì phủ trọn giúp tránh lan truyền lười.
- Tách bài thành hai lượt: lượt một tính hàm tích lũy theo từng dải, lượt hai tìm vị trí đạt nửa tổng. Hàm tích lũy tuyến tính từng khúc nên nội suy chính xác, không cần tìm nhị phân số thực.
- Tọa độ tới 2·10⁹ và diện tích còn lớn hơn: dùng `long` cho bề rộng, số thực cho diện tích.
- Muốn đường **thấp nhất**, đừng trả về trong dải rộng 0.

### Bài nâng cao gợi ý

- [850. Rectangle Area II](#p0850): bài gốc về diện tích hợp các hình chữ nhật, cùng cây phân đoạn.
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218): quét đường theo x với cấu trúc lưu chiều cao.
- [3453. Separate Squares I](08-tim-kiem-nhi-phan.md#p3453): bản không gộp vùng chồng, tìm nhị phân hoặc nội suy trực tiếp.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Segment Tree, Sweep Line)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Search, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Search, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Binary Search, Segment Tree)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Binary Search, Segment Tree)

---

## <a id="p3477"></a>3477. Fruits Into Baskets II

**Độ khó:** Dễ · **Tag:** Array, Binary Search, Segment Tree, Simulation, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/fruits-into-baskets-ii/) · [Lời giải 4 ngôn ngữ](../../easy/3477-fruits-into-baskets-ii/) · **[▶ Xem hoạt hình](../../easy/3477-fruits-into-baskets-ii/animation.html)**

### Bài toán hỏi gì

Các loại trái cây được xếp lần lượt; mỗi loại phải vào giỏ **còn trống nằm bên trái nhất** có sức chứa đủ lớn. Hãy đếm số loại trái cây không tìm được giỏ nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numOfUnplacedFruits(fruits: int[], baskets: int[]) → int`

```text
fruits = [4, 2, 5], baskets = [3, 5, 4]
→ 1

fruits = [3, 6, 1], baskets = [6, 4, 7]
→ 0

fruits = [1], baskets = [1]
→ 0
```

### Giải thích ví dụ

Loại `4` không vừa giỏ `3` nên vào giỏ `5`. Loại `2` vào giỏ `3`. Loại `5` chỉ còn giỏ `4` trống, không đủ sức chứa, nên có đúng `1` loại không xếp được.

### Giới hạn

- `n = fruits.length = baskets.length`
- `1 ≤ n ≤ 100`
- `1 ≤ fruits[i], baskets[i] ≤ 1000`

### Cách nghĩ

- Đây là bài **mô phỏng**: luật chơi đã chỉ rõ từng bước, không có lựa chọn nào để tối ưu. Việc của ta chỉ là làm đúng luật.
- Với mỗi trái cây, quét giỏ từ trái sang phải, bỏ qua giỏ đã dùng, dừng ở giỏ đầu tiên đủ chỗ. Không có giỏ nào thì tăng bộ đếm.
- **Có nên tham lam khác đi không?** Ví dụ đặt trái cây vào giỏ "vừa khít nhất" để tiết kiệm giỏ lớn? Không: đề quy định giỏ bên trái nhất, nên mọi cải tiến kiểu đó đều sai luật. Trước khi tối ưu, hãy đọc kỹ xem bài có cho phép lựa chọn không.
- Kích thước nhỏ (khoảng 100) nên O(n²) hoàn toàn ổn. Khi kích thước lên tới 10^5, cùng luật này cần cây phân đoạn, xem [3479. Fruits Into Baskets III](#p3479).

### Kiến thức cần có trước

- Vòng lặp lồng nhau và cờ đánh dấu phần tử đã dùng.
- Đọc đề để phân biệt bài **mô phỏng** (làm theo luật) với bài **tối ưu** (tìm cách tốt nhất).

### Ý tưởng và sơ đồ

Ví dụ `fruits = [4, 2, 5]`, `baskets = [3, 5, 4]`:

```mermaid
flowchart TD
    F1["Trái 4: giỏ 3 nhỏ, giỏ 5 đủ"] --> U1["Dùng giỏ 1 (5)"]
    U1 --> F2["Trái 2: giỏ 3 đủ"]
    F2 --> U2["Dùng giỏ 0 (3)"]
    U2 --> F3["Trái 5: giỏ 0, 1 đã dùng, giỏ 4 nhỏ"]
    F3 --> X["Không xếp được: đếm 1"]
    X --> R(["Kết quả: 1"])
```

Luồng xử lý cho một trái cây:

```mermaid
flowchart LR
    S["Trái cây f"] --> L["j = 0"]
    L --> Q{"Giỏ j chưa dùng<br/>và sức chứa ≥ f?"}
    Q -- "Có" --> U(["Đánh dấu giỏ j"])
    Q -- "Không" --> N{"Còn giỏ?"}
    N -- "Có" --> L2["j = j + 1"] --> Q
    N -- "Không" --> C(["Tăng số trái bị bỏ"])
```

### Các bước giải

1. Tạo mảng `used` cho các giỏ, ban đầu toàn `false`.
2. Với mỗi trái cây `f`, duyệt `j` từ 0: gặp giỏ chưa dùng có sức chứa `≥ f` thì đánh dấu và dừng.
3. Nếu duyệt hết mà không có giỏ nào, tăng `unplaced`.
4. Trả về `unplaced`.

### Độ phức tạp

- **Thời gian:** O(n²) trong trường hợp xấu nhất.
- **Bộ nhớ:** O(n) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- Bài mô phỏng: làm đúng luật trước, tối ưu sau, và chỉ tối ưu khi kích thước đòi hỏi.
- Thao tác cốt lõi ở đây là "tìm vị trí trái nhất thỏa điều kiện rồi xóa nó". Khi cần làm nhanh, đó chính là bài toán của cây phân đoạn lưu max.
- Đừng nhầm "trái nhất" với "vừa khít nhất": hai luật cho kết quả khác nhau.

### Bài nâng cao gợi ý

- [3479. Fruits Into Baskets III](#p3479): cùng luật với dữ liệu lớn, dùng cây phân đoạn max.
- [2286. Booking Concert Tickets in Groups](#p2286): tìm hàng ghế trái nhất còn đủ chỗ, cũng là cây phân đoạn.
- [699. Falling Squares](#p0699): mô phỏng xếp chồng, từ cách làm O(n²) tới cây phân đoạn.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Search, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Ordered Set, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Binary Search, Ordered Set, Segment Tree)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Binary Search, Ordered Set, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Search, Ordered Set, Segment Tree)

---

## <a id="p3479"></a>3479. Fruits Into Baskets III

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Segment Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/fruits-into-baskets-iii/) · [Lời giải 4 ngôn ngữ](../../medium/3479-fruits-into-baskets-iii/) · **[▶ Xem hoạt hình](../../medium/3479-fruits-into-baskets-iii/animation.html)**

### Bài toán hỏi gì

Cùng luật với phần II: lần lượt từng loại trái cây vào giỏ còn trống bên trái nhất đủ sức chứa, đếm số trái cây không có giỏ. Khác biệt duy nhất: số lượng lên tới 10^5, nên quét O(n²) quá chậm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numOfUnplacedFruits(fruits: int[], baskets: int[]) → int`

```text
fruits = [4, 2, 5], baskets = [3, 5, 4]
→ 1

fruits = [3, 6, 1], baskets = [6, 4, 7]
→ 0

fruits = [1], baskets = [1]
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, loại `3` vào ngay giỏ `6`. Loại `6` không vừa giỏ `4` nên vào giỏ `7`. Loại `1` vào giỏ `4` còn trống. Mọi loại đều có giỏ nên kết quả là `0`.

### Giới hạn

- `n = fruits.length = baskets.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ fruits[i], baskets[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mô phỏng như [3477. Fruits Into Baskets II](#p3477), mỗi trái cây quét lại toàn bộ giỏ: 10^10 thao tác, quá chậm.
- **Phát biểu lại thao tác cốt lõi:** "tìm chỉ số **nhỏ nhất** có giá trị `≥ f`, rồi **xóa** chỉ số đó". Hai yêu cầu cùng lúc: truy vấn theo vị trí (trái nhất) và cập nhật động.
- Sắp xếp giỏ theo sức chứa không giúp được, vì luật phụ thuộc **vị trí** chứ không phụ thuộc kích thước. Tìm kiếm nhị phân trên mảng gốc cũng không được vì mảng không đơn điệu.
- **Cây phân đoạn lưu max** giải quyết gọn: mỗi nút biết sức chứa lớn nhất trong đoạn của nó. Từ gốc, nếu nhánh trái có max `≥ f` thì đáp án chắc chắn nằm bên trái (vì ta muốn trái nhất), ngược lại sang phải. Đi xuống tới lá mất O(log n).
- "Xóa" giỏ = đặt lá về 0 rồi cập nhật lại max trên đường đi lên gốc, cũng O(log n).
- Nếu max ở gốc đã nhỏ hơn `f`, không có giỏ nào đủ, khỏi cần đi xuống.

### Kiến thức cần có trước

- Cây phân đoạn (segment tree) dạng mảng: nút `v` có con `2v` và `2v+1`.
- Kỹ thuật "đi xuống cây" (tree descent) để tìm vị trí đầu tiên thỏa điều kiện, thay vì tìm kiếm nhị phân bên ngoài với truy vấn đoạn (O(log² n)).
- Bài mô phỏng gốc [3477. Fruits Into Baskets II](#p3477).

### Ý tưởng và sơ đồ

Với `baskets = [3, 5, 4]` (đệm thành 4 lá), cây max:

```mermaid
flowchart TD
    R["nút 1: max 5"] --> L["nút 2: max 5<br/>(giỏ 0, 1)"]
    R --> RR["nút 3: max 4<br/>(giỏ 2, đệm)"]
    L --> A["lá: 3"]
    L --> B["lá: 5"]
    RR --> C["lá: 4"]
    RR --> D["lá: 0 (đệm)"]
```

Tìm chỗ cho trái cây `4`: nút 1 có max 5 ≥ 4; con trái (nút 2) max 5 ≥ 4 nên rẽ trái; trong nút 2, lá đầu là 3 < 4 nên rẽ phải tới lá 5. Đặt lá đó về 0 và cập nhật lên gốc.

```mermaid
flowchart TD
    S["Trái cây f"] --> Q0{"max ở gốc ≥ f?"}
    Q0 -- "Không" --> X(["Đếm 1 trái bị bỏ"])
    Q0 -- "Có" --> V["v = gốc"]
    V --> Q{"v là lá?"}
    Q -- "Chưa" --> Q2{"max(con trái) ≥ f?"}
    Q2 -- "Có" --> GL["v = con trái"] --> Q
    Q2 -- "Không" --> GR["v = con phải"] --> Q
    Q -- "Rồi" --> Z["Đặt lá = 0, cập nhật max lên gốc"]
```

### Các bước giải

1. Chọn `size` là lũy thừa của 2 không nhỏ hơn `n`; đặt sức chứa vào các lá, lá đệm bằng 0.
2. Dựng các nút trong: `tree[v] = max(tree[2v], tree[2v+1])`.
3. Với mỗi trái cây `f`: nếu `tree[1] < f` thì tăng `unplaced`.
4. Ngược lại đi xuống: ưu tiên con trái nếu max của nó `≥ f`; tới lá thì đặt về 0 và cập nhật ngược lên gốc.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi trái cây một lần đi xuống và một lần đi lên.
- **Bộ nhớ:** O(n) cho cây.

### Sau bài này bạn nên biết

- Mẫu **"trái nhất có giá trị ≥ x, rồi xóa"** là ứng dụng kinh điển của cây phân đoạn max với đi xuống cây.
- Đi xuống cây cho O(log n), tốt hơn tìm kiếm nhị phân lồng truy vấn đoạn (O(log² n)).
- Lá đệm phải mang giá trị trung tính (0, vì sức chứa luôn dương) để không bao giờ được chọn.
- Một bài Easy và một bài Medium có cùng luật: dấu hiệu kích thước dữ liệu quyết định cấu trúc dữ liệu.

### Bài nâng cao gợi ý

- [2286. Booking Concert Tickets in Groups](#p2286): cây phân đoạn vừa lưu max vừa lưu tổng, tìm hàng trái nhất đủ ghế.
- [307. Range Sum Query - Mutable](#p0307): bài nhập môn cây phân đoạn với cập nhật điểm.
- [699. Falling Squares](#p0699): cây phân đoạn max trên tọa độ đã nén.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Search, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Ordered Set, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Binary Search, Ordered Set, Segment Tree)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Binary Search, Ordered Set, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Search, Ordered Set, Segment Tree)

---

## <a id="p3480"></a>3480. Maximize Subarrays After Removing One Conflicting Pair

**Độ khó:** Khó · **Tag:** Array, Segment Tree, Enumeration, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/) · [Lời giải 4 ngôn ngữ](../../hard/3480-maximize-subarrays-after-removing-one-conflicting-pair/) · **[▶ Xem hoạt hình](../../hard/3480-maximize-subarrays-after-removing-one-conflicting-pair/animation.html)**

### Bài toán hỏi gì

Các số `1..n` xếp thành một hàng, và có một danh sách cặp số "xung đột". Phải bỏ **đúng một** cặp khỏi danh sách; sau đó đếm các đoạn con không chứa trọn vẹn cặp xung đột nào còn lại. Hãy chọn cặp bỏ đi để số đoạn con hợp lệ là lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSubarrays(n: int, conflictingPairs: int[][]) → int`

```text
n = 4, conflictingPairs = [[2, 3], [1, 4]]
→ 9

n = 5, conflictingPairs = [[1, 2], [2, 5], [3, 5]]
→ 12

n = 2, conflictingPairs = [[1, 2]]
→ 3
```

### Giải thích ví dụ

Hàng `1..4` có tất cả 10 đoạn con. Bỏ cặp `[2, 3]` thì chỉ còn cặp `[1, 4]`, và chỉ đoạn `[1, 2, 3, 4]` chứa trọn cặp này, nên còn `10 - 1 = 9` đoạn hợp lệ. Nếu bỏ `[1, 4]` thì có 4 đoạn chứa cả 2 và 3, chỉ còn 6.

### Giới hạn

- `2 ≤ n ≤ 10⁵`
- `1 ≤ conflictingPairs.length ≤ 2 * n`
- `conflictingPairs[i].length = 2`
- `1 ≤ conflictingPairs[i][j] ≤ n`
- `conflictingPairs[i][0] ≠ conflictingPairs[i][1]`

### Cách nghĩ

- **Ngây thơ:** thử bỏ từng cặp (tới 2n cặp), mỗi lần đếm lại các đoạn hợp lệ trong O(n) bằng hai con trỏ: tổng O(n²), quá chậm với n = 10^5.
- **Cố định đầu phải.** Với đoạn kết thúc tại `r`, một cặp `(a, b)` (sắp xếp `a < b`) chỉ có tác dụng nếu `b ≤ r`; khi đó mọi điểm bắt đầu `≤ a` đều bị cấm. Vậy chỉ cặp có `a` **lớn nhất** (gọi là `top1`) quyết định: các điểm bắt đầu hợp lệ là `top1 + 1 .. r`, tức có `r - top1` đoạn.
- **Bỏ một cặp ảnh hưởng gì?** Tại đầu phải `r`, bỏ một cặp chỉ thay đổi kết quả nếu đó đúng là cặp đang giữ `top1`. Khi đó giới hạn tụt xuống `top2` (giá trị lớn thứ hai), được thêm `top1 - top2` đoạn. Bỏ bất kỳ cặp nào khác: không đổi gì.
- Vậy chỉ cần **một lượt quét** `r` từ 1 tới n, duy trì hai giá trị lớn nhất của `a`, cộng `r - top1` vào tổng cơ sở, và **ghi công** `top1 - top2` cho cặp đang giữ `top1`. Đáp án = tổng cơ sở + công lớn nhất.
- Đây là mẫu "**đóng góp**": thay vì thử từng lựa chọn rồi tính lại, hãy tính mỗi lựa chọn đóng góp thêm bao nhiêu vào từng vị trí, rồi cộng dồn.

### Kiến thức cần có trước

- Đếm đoạn con theo đầu phải: số đoạn hợp lệ kết thúc tại `r` là `r - (giới hạn trái)`.
- Theo dõi hai giá trị lớn nhất trong một luồng dữ liệu.
- Bài đếm đoạn con kiểu [2444. Count Subarrays With Fixed Bounds](03-cua-so-truot.md#p2444).

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, cặp `[1,2], [2,5], [3,5]`. Gom cặp theo đầu lớn `b`:

```mermaid
flowchart LR
    R1["r=1: top1=0<br/>+1 đoạn"] --> R2["r=2: thêm a=1<br/>top1=1 (cặp 0), top2=0<br/>+1 đoạn, công cặp 0 += 1"]
    R2 --> R3["r=3: +2 đoạn<br/>công cặp 0 += 1"]
    R3 --> R4["r=4: +3 đoạn<br/>công cặp 0 += 1"]
    R4 --> R5["r=5: thêm a=2, a=3<br/>top1=3 (cặp 2), top2=2<br/>+2 đoạn, công cặp 2 += 1"]
```

Tổng cơ sở `1+1+2+3+2 = 9`, công lớn nhất là 3 (cặp `[1,2]`), đáp án `12`.

Quy tắc cập nhật hai giá trị lớn nhất khi thêm `a`:

```mermaid
flowchart TD
    A["Thêm cặp có đầu nhỏ a"] --> Q1{"a > top1?"}
    Q1 -- "Có" --> U1["top2 = top1<br/>top1 = a, ghi chỉ số cặp"]
    Q1 -- "Không" --> Q2{"a > top2?"}
    Q2 -- "Có" --> U2["top2 = a"]
    Q2 -- "Không" --> K["Giữ nguyên"]
```

Nếu hai cặp có cùng `a` lớn nhất (kể cả cặp trùng lặp), `top2 = top1` nên công bằng 0: bỏ một cặp vẫn còn cặp kia chặn, đúng như thực tế.

### Các bước giải

1. Chuẩn hóa mỗi cặp thành `a < b`, gom vào danh sách theo `b`.
2. Quét `r = 1..n`; thêm các cặp có `b = r` vào bộ theo dõi `(top1, chỉ số của top1, top2)`.
3. Cộng `r - top1` vào tổng cơ sở; nếu đã có cặp giữ `top1`, cộng `top1 - top2` vào công của cặp đó.
4. Trả về tổng cơ sở cộng công lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n + p) với `p` là số cặp.
- **Bộ nhớ:** O(n + p) cho các danh sách và mảng công.

### Sau bài này bạn nên biết

- Đếm đoạn con: cố định đầu phải, tìm giới hạn trái chặt nhất.
- "Bỏ đúng một phần tử" thường chỉ cần **giá trị lớn nhất và lớn thứ hai**: bỏ phần tử khác phần tử lớn nhất thì không đổi gì.
- Mẫu **ghi công/đóng góp** tránh việc tính lại từ đầu cho mỗi lựa chọn.
- Kết quả cỡ n²/2 ≈ 5·10^9: cần số nguyên 64 bit.

### Bài nâng cao gợi ý

- [2444. Count Subarrays With Fixed Bounds](03-cua-so-truot.md#p2444): cố định đầu phải, theo dõi vị trí gần nhất của các mốc.
- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): mẫu đóng góp của từng phần tử vào tổng trên mọi đoạn con.
- [2302. Count Subarrays With Score Less Than K](03-cua-so-truot.md#p2302): đếm đoạn con theo đầu phải với giới hạn trái di động.

### Bài liên quan (cùng tag)

- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Prefix Sum, Segment Tree)
- [1687. Delivering Boxes from Storage to Ports](10-quy-hoach-dong.md#p1687) (Array, Prefix Sum, Segment Tree)
- [1862. Sum of Floored Pairs](#p1862) (Array, Enumeration, Prefix Sum)
- [2025. Maximum Number of Ways to Partition an Array](#p2025) (Array, Enumeration, Prefix Sum)
- [2171. Removing Minimum Number of Magic Beans](11-tham-lam.md#p2171) (Array, Enumeration, Prefix Sum)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Enumeration, Prefix Sum)

---

## <a id="p3501"></a>3501. Maximize Active Section with Trade II

**Độ khó:** Khó · **Tag:** Array, String, Binary Search, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-active-section-with-trade-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3501-maximize-active-section-with-trade-ii/) · **[▶ Xem hoạt hình](../../hard/3501-maximize-active-section-with-trade-ii/animation.html)**

### Bài toán hỏi gì

Giống phiên bản I (xóa một khối `'1'` bị `'0'` bao quanh, rồi lấp một khối `'0'` bị `'1'` bao quanh), nhưng giờ có nhiều truy vấn `[l, r]`: phép trao đổi chỉ được làm trong đoạn `s[l..r]`, coi như có thêm `'1'` ngay ngoài hai đầu đoạn. Với mỗi truy vấn, trả về số `'1'` của **toàn bộ chuỗi** sau phép trao đổi tốt nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxActiveSectionsAfterTrade(s: string, queries: int[][]) → int[]`

```text
s = "01", queries = [[0, 1]]
→ [1]

s = "0100", queries = [[0, 3], [0, 2], [1, 3], [2, 3]]
→ [4, 3, 1, 1]

s = "1000100", queries = [[1, 5], [0, 6], [0, 4]]
→ [6, 7, 2]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, truy vấn `[0, 3]` đổi được cả `"0100"` thành `"1111"`, có 4 số 1. Truy vấn `[0, 2]` chỉ đổi được `"010"` thành `"111"`, có 3 số 1. Hai đoạn `"100"` và `"00"` không có số 1 nào bị `0` kẹp hai bên nên giữ nguyên 1 số 1 ban đầu.

### Giới hạn

- `1 ≤ n = s.length ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `s[i]` là `'0'` hoặc `'1'`
- `queries[i] = [l_i, r_i]`
- `0 ≤ l_i ≤ r_i < n`

### Cách nghĩ

- **Từ phiên bản I:** lợi nhuận tốt nhất trên một chuỗi là **tổng lớn nhất của hai khối `'0'` liên tiếp**, bằng 0 nếu có ít hơn hai khối. Vậy mỗi truy vấn chỉ hỏi: trong đoạn `[l, r]`, cặp khối `'0'` kề nhau nào có tổng lớn nhất?
- **Ngây thơ:** quét đoạn cho mỗi truy vấn: O(n) mỗi truy vấn, tổng 10^10. Quá chậm.
- **Quan sát:** các khối `'0'` trong đoạn chính là các khối của **cả chuỗi** giao với `[l, r]`. Chỉ có khối đầu tiên và khối cuối cùng có thể bị **cắt cụt** bởi mép đoạn; các khối ở giữa giữ nguyên độ dài.
- **Tách ba loại cặp:**
  1. Cặp chứa khối đầu (bị cắt) và khối kế tiếp.
  2. Cặp chứa khối cuối (bị cắt) và khối liền trước.
  3. Các cặp nằm hoàn toàn bên trong: dùng mảng `pair[i] = len[i] + len[i+1]` tính sẵn và **truy vấn max trên đoạn** bằng bảng thưa (sparse table) trong O(1).
- Tìm khối đầu `a` và khối cuối `b` bằng **tìm kiếm nhị phân** trên mảng điểm kết thúc và điểm bắt đầu của các khối.
- Trường hợp đặc biệt: nếu `b = a + 1` thì chỉ có một cặp, và cả hai khối đều có thể bị cắt.

### Kiến thức cần có trước

- Kết quả của [3499. Maximize Active Section with Trade I](04-xu-ly-chuoi.md#p3499).
- Tìm kiếm nhị phân (lower bound) trên mảng đã sắp xếp.
- Bảng thưa (sparse table) cho truy vấn max trên đoạn tĩnh; hoặc cây phân đoạn như [307. Range Sum Query - Mutable](#p0307).

### Ý tưởng và sơ đồ

Ví dụ `s = "0010001100000101"`, truy vấn `[3, 9]`. Các khối `'0'` của cả chuỗi: `[0..1]`, `[3..5]`, `[8..12]`, `[14..14]`.

```mermaid
flowchart LR
    A["Khối [3..5]<br/>dài 3, nằm trọn"] --> B["Khối [8..12]<br/>cắt còn [8..9], dài 2"]
    B --> C(["Cặp duy nhất: 3 + 2 = 5"])
```

Chuỗi có 5 ký tự `'1'`, lợi nhuận 5, đáp án 10. Khối `[0..1]` kết thúc trước `l = 3` nên bị loại; khối `[14..14]` bắt đầu sau `r = 9` nên cũng bị loại.

Xử lý một truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn [l, r]"] --> A["a = khối đầu tiên có end >= l"]
    A --> B["b = khối cuối cùng có start <= r"]
    B --> C{"b - a >= 1 ?"}
    C -- "Không" --> Z["gain = 0"]
    C -- "Có" --> D["lenA = end[a] - max(start[a], l) + 1<br/>lenB = min(end[b], r) - start[b] + 1"]
    D --> E{"b = a + 1 ?"}
    E -- "Có" --> F["gain = lenA + lenB"]
    E -- "Không" --> G["gain = max(lenA + len[a+1], len[b-1] + lenB, maxPair(a+1, b-2))"]
    F --> R(["ones + gain"])
    G --> R
    Z --> R
```

### Các bước giải

1. Quét `s`, lưu các khối `'0'` (điểm đầu, điểm cuối, độ dài) và đếm số `'1'`.
2. Tạo `pair[i] = len[i] + len[i+1]` và bảng thưa cho max.
3. Với mỗi truy vấn: tìm `a`, `b` bằng tìm kiếm nhị phân; nếu ít hơn hai khối thì lợi nhuận 0; ngược lại cắt hai khối biên và lấy max của ba loại cặp.
4. Đáp án mỗi truy vấn là `ones + gain`.

### Độ phức tạp

- **Thời gian:** O((n + q) log n): dựng bảng thưa O(n log n), mỗi truy vấn hai lần tìm kiếm nhị phân và một truy vấn O(1).
- **Bộ nhớ:** O(n log n) cho bảng thưa.

### Sau bài này bạn nên biết

- Bài truy vấn trên đoạn con thường là: giải bài toàn chuỗi, rồi xem **chỉ phần biên** của đoạn bị ảnh hưởng thế nào; phần giữa dùng cấu trúc tính sẵn.
- Bảng thưa là lựa chọn gọn nhất cho max/min trên mảng **không đổi**.
- Cẩn thận các trường hợp biên: đoạn không chứa khối nào, chỉ chứa một khối, hai khối kề nhau đều bị cắt.
- Đếm số `'1'` trên **toàn chuỗi** chứ không phải trong đoạn: đọc kỹ đề.

### Bài nâng cao gợi ý

- [3499. Maximize Active Section with Trade I](04-xu-ly-chuoi.md#p3499): bài nền tảng, một truy vấn trên cả chuỗi.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): max trên các cửa sổ, cách tiếp cận bằng hàng đợi hai đầu.
- [307. Range Sum Query - Mutable](#p0307): cây phân đoạn, khi mảng có thể thay đổi.

### Bài liên quan (cùng tag)

- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Array, Binary Search, Segment Tree, String)
- [3292. Minimum Number of Valid Strings to Form Target II](04-xu-ly-chuoi.md#p3292) (Array, Binary Search, Segment Tree, String)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Search, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Search, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Binary Search, Segment Tree)

---

## <a id="p3515"></a>3515. Shortest Path in a Weighted Tree

**Độ khó:** Khó · **Tag:** Array, Tree, Depth-First Search, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-path-in-a-weighted-tree/) · [Lời giải 4 ngôn ngữ](../../hard/3515-shortest-path-in-a-weighted-tree/) · **[▶ Xem hoạt hình](../../hard/3515-shortest-path-in-a-weighted-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây có trọng số trên cạnh, gốc tại đỉnh 1. Có hai loại truy vấn: đổi trọng số của một cạnh, và hỏi khoảng cách từ gốc tới một đỉnh. Trả về kết quả của các truy vấn hỏi theo thứ tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `treeQueries(n: int, edges: int[][], queries: int[][]) → int[]`

```text
n = 2, edges = [[1, 2, 7]], queries = [[2, 2], [1, 1, 2, 4], [2, 2]]
→ [7, 4]

n = 3
edges = [[1, 2, 2], [1, 3, 4]]
queries = [[2, 1], [2, 3], [1, 1, 3, 7], [2, 2], [2, 3]]
→ [0, 4, 2, 7]

n = 4
edges = [[1, 2, 2], [2, 3, 1], [3, 4, 5]]
queries = [[2, 4], [2, 3], [1, 2, 3, 3], [2, 2], [2, 3]]
→ [8, 3, 2, 5]
```

### Giải thích ví dụ

Ban đầu cạnh `1 - 2` nặng 7 nên khoảng cách từ gốc tới đỉnh 2 là `7`. Truy vấn `[1, 1, 2, 4]` đổi trọng số cạnh này thành 4, nên lần hỏi sau cho `4`. Truy vấn đổi trọng số không sinh kết quả, vì vậy chỉ có hai số trong đáp án.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i, w_i]`
- `1 ≤ u_i, v_i ≤ n`
- `1 ≤ w_i ≤ 10⁴`
- Dữ liệu đảm bảo `edges` tạo thành một cây hợp lệ
- `1 ≤ queries.length = q ≤ 10⁵`
- `queries[i].length = 2` hoặc `4`
- `queries[i] = [1, u, v, w']` hoặc
- `queries[i] = [2, x]`
- `1 ≤ u, v, x ≤ n`
- `(u, v)` luôn là một cạnh có trong `edges`
- `1 ≤ w' ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn hỏi đi từ đỉnh lên gốc cộng trọng số: O(độ sâu), tệ nhất O(n), nhân với 10^5 truy vấn là quá chậm. Hoặc lưu sẵn khoảng cách, nhưng mỗi lần đổi một cạnh phải cập nhật cả cây con: cũng O(n).
- **Đổi góc nhìn:** đổi cạnh `(cha, con)` thêm `delta` làm thay đổi khoảng cách của **đúng các đỉnh trong cây con của `con`**, và tất cả đều thay đổi cùng một lượng `delta`. Vậy truy vấn cập nhật là "cộng `delta` cho một cây con", truy vấn hỏi là "đọc giá trị một đỉnh".
- **Biến cây con thành đoạn liên tiếp:** duyệt DFS và ghi thời điểm vào `tin` và thời điểm ra `tout` (Euler tour). Cây con của `v` chính là các đỉnh có `tin` trong `[tin[v], tout[v]]`: một đoạn liên tiếp.
- Bài toán thành "cộng một đoạn, đọc một điểm" trên mảng: **cây Fenwick trên mảng hiệu**. Cộng `delta` tại `tin[v]`, trừ `delta` tại `tout[v] + 1`; giá trị một điểm là tổng tiền tố. Cả hai O(log n).
- Khởi tạo: mỗi cạnh được "cộng cho cây con" một lần với trọng số ban đầu. Khi cập nhật, cần biết đầu nào của cạnh là con: đó là đỉnh có cha là đầu còn lại.

### Kiến thức cần có trước

- DFS lặp (không đệ quy) để tránh tràn ngăn xếp với n = 10^5.
- Euler tour: `tin`/`tout` để cây con thành đoạn.
- Cây Fenwick, mảng hiệu (cộng đoạn, truy vấn điểm): [307. Range Sum Query - Mutable](#p0307), [1109. Corporate Flight Bookings](#p1109).

### Ý tưởng và sơ đồ

Cây nhỏ và thời điểm vào/ra:

```mermaid
flowchart TD
    N1["1<br/>tin 1, tout 4"] -- "2" --> N2["2<br/>tin 2, tout 3"]
    N2 -- "1" --> N3["3<br/>tin 3, tout 3"]
    N1 -- "4" --> N4["4<br/>tin 4, tout 4"]
```

Cây con của đỉnh 2 là đoạn `[2, 3]`. Đổi cạnh `(1, 2)` từ 2 thành 5 nghĩa là cộng 3 cho đoạn `[2, 3]`: khoảng cách của đỉnh 2 và 3 cùng tăng 3, đỉnh 4 không đổi.

Xử lý một truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn"] --> T{"Loại?"}
    T -- "1: đổi cạnh (u, v) thành w" --> C["con = v nếu parent[v] == u, ngược lại u"]
    C --> D["delta = w - weight[con]"]
    D --> F["Fenwick: +delta tại tin[con],<br/>-delta tại tout[con] + 1"]
    F --> W["weight[con] = w"]
    T -- "2: hỏi đỉnh x" --> P(["Tổng tiền tố tại tin[x]"])
```

### Các bước giải

1. Dựng danh sách kề; DFS lặp từ đỉnh 1, ghi `tin`, `tout`, `parent`, và `weight[v]` là trọng số cạnh nối `v` lên cha.
2. Với mỗi đỉnh `v ≠ 1`, cộng `weight[v]` cho đoạn `[tin[v], tout[v]]`.
3. Truy vấn loại 1: tìm đầu con của cạnh, cộng chênh lệch cho đoạn của nó, lưu trọng số mới.
4. Truy vấn loại 2: trả tổng tiền tố tại `tin[x]`.

### Độ phức tạp

- **Thời gian:** O((n + q) log n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- "Thay đổi một cạnh ảnh hưởng cả cây con" ⇒ **Euler tour** để cây con thành đoạn.
- **Cộng đoạn + hỏi điểm** = Fenwick trên mảng hiệu; **cộng điểm + hỏi đoạn** = Fenwick thường. Đây là hai mặt của cùng một công cụ.
- Lưu trọng số hiện tại của từng cạnh (gắn vào đỉnh con) để tính chênh lệch khi cập nhật.
- Đầu vào cạnh có thể ghi `(u, v)` theo bất kỳ chiều nào: xác định đỉnh con bằng mảng `parent`.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): cây Fenwick cơ bản, cập nhật điểm và hỏi đoạn.
- [2322. Minimum Score After Removals on a Tree](14-do-thi-bfs-dfs.md#p2322): dùng `tin`/`tout` để kiểm tra quan hệ tổ tiên và XOR cây con.
- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483): truy vấn nhanh trên cây bằng nhảy nhị phân.

### Bài liên quan (cùng tag)

- [3841. Palindromic Path Queries in a Tree](13-cay-nhi-phan.md#p3841) (Array, Binary Indexed Tree, Depth-First Search, Segment Tree, Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Segment Tree)
- [406. Queue Reconstruction by Height](11-tham-lam.md#p0406) (Array, Binary Indexed Tree, Segment Tree)

---

## <a id="p3525"></a>3525. Find X Value of Array II

**Độ khó:** Khó · **Tag:** Array, Math, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/find-x-value-of-array-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3525-find-x-value-of-array-ii/) · **[▶ Xem hoạt hình](../../hard/3525-find-x-value-of-array-ii/animation.html)**

### Bài toán hỏi gì

Mảng nhận các phép cập nhật một phần tử (có hiệu lực lâu dài). Sau mỗi cập nhật, truy vấn cho chỉ số bắt đầu `start` và số dư `x`: đếm số tiền tố khác rỗng của đoạn `nums[start..]` có tích chia `k` dư `x` (với `k ≤ 5`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `resultArray(nums: int[], k: int, queries: int[][]) → int[]`

```text
nums = [1, 2, 3, 4, 5]
k = 3
queries = [[2, 2, 0, 2], [3, 3, 3, 0], [0, 1, 1, 0]]
→ [2, 2, 2]

nums = [1, 2, 4, 8, 16, 32]
k = 4
queries = [[0, 2, 0, 2], [0, 2, 0, 1]]
→ [1, 0]

nums = [1, 1, 2, 1, 1], k = 2, queries = [[2, 1, 0, 1]]
→ [5]
```

### Giải thích ví dụ

Truy vấn đầu đổi `nums[2]` thành 2, mảng là `[1, 2, 2, 4, 5]`. Các tiền tố từ chỉ số 0 có tích `1, 2, 4, 16, 80`, chia 3 dư `1, 2, 1, 1, 2`, nên có 2 tiền tố dư 2. Truy vấn thứ hai đổi `nums[3]` thành 3, các tiền tố từ chỉ số 3 có tích `3` và `15`, đều chia hết cho 3, nên cũng đếm được 2.

### Giới hạn

- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ k ≤ 5`
- `1 ≤ queries.length ≤ 2·10⁴`
- `queries[i] = [index_i, value_i, start_i, x_i]`
- `0 ≤ index_i ≤ nums.length - 1`
- `1 ≤ value_i ≤ 10⁹`
- `0 ≤ start_i ≤ nums.length - 1`
- `0 ≤ x_i ≤ k - 1`

### Cách nghĩ

- **Ngây thơ:** sau mỗi cập nhật, duyệt từ `start` tới cuối, nhân dồn và đếm: O(n) mỗi truy vấn, tổng O(n·q) quá chậm khi cả hai tới 10^5.
- **Đặc trưng của truy vấn:** "đếm tiền tố của một đoạn theo số dư" và "mảng thay đổi giữa các truy vấn". Cập nhật điểm + truy vấn đoạn là dấu hiệu của **cây phân đoạn**, với điều kiện ta tìm được thông tin của nút có thể **ghép** từ hai nút con.
- **Nút cần lưu gì?** Thử ghép đoạn `A` (bên trái) với `B` (bên phải). Các tiền tố của `A·B` gồm: tiền tố của `A`, và toàn bộ `A` nối với một tiền tố của `B`. Tiền tố loại hai có tích `prod(A)·p`. Vậy mỗi nút cần:
  - `prod`: tích cả đoạn modulo `k`;
  - `cnt[r]`: số tiền tố của đoạn có tích dư `r`.
- Phép ghép: `cnt` bắt đầu bằng `A.cnt`, rồi mỗi `B.cnt[r]` cộng vào ô `prod(A)·r mod k`; `prod = prod(A)·prod(B)`. Chỉ tốn O(k).
- **Cẩn thận:** phép ghép **không giao hoán** (thứ tự trái phải quan trọng), nên khi truy vấn phải gom các nút theo đúng thứ tự từ trái sang phải.

### Kiến thức cần có trước

- Cây phân đoạn với cập nhật điểm: [307. Range Sum Query - Mutable](#p0307).
- Bài phiên bản I và ý tưởng gom theo số dư: [3524. Find X Value of Array I](10-quy-hoach-dong.md#p3524).
- Thiết kế "thông tin ghép được" (monoid) cho nút của cây phân đoạn.

### Ý tưởng và sơ đồ

Ghép hai nút con thành nút cha:

```mermaid
flowchart TD
    A["Nút trái A<br/>prod(A), cnt_A"] --> M["Ghép"]
    B["Nút phải B<br/>prod(B), cnt_B"] --> M
    M --> P["prod = prod(A)·prod(B) mod k"]
    M --> C1["cnt[r] += cnt_A[r]<br/>(tiền tố nằm trong A)"]
    M --> C2["cnt[prod(A)·r mod k] += cnt_B[r]<br/>(A nối tiền tố của B)"]
```

Xử lý một truy vấn:

```mermaid
flowchart LR
    U["Gán lá index = value<br/>cập nhật các tổ tiên"] --> G["Lấy các nút phủ [start, n-1]<br/>theo thứ tự trái sang phải"]
    G --> F["Ghép lần lượt từ phần tử đơn vị<br/>prod = 1, cnt = 0"]
    F --> R(["Trả về cnt[x]"])
```

### Các bước giải

1. Dựng cây phân đoạn lặp; lá giá trị `v` có `prod = v mod k` và `cnt[v mod k] = 1`.
2. Mỗi truy vấn: thay lá tại `index`, tính lại các nút tổ tiên bằng phép ghép.
3. Thu các nút phủ đoạn `[start, n-1]`: các nút bên trái theo thứ tự gặp, các nút bên phải đảo ngược lại.
4. Ghép chúng từ trái sang phải, trả về `cnt[x]` của kết quả.

### Độ phức tạp

- **Thời gian:** O((n + q)·k·log n).
- **Bộ nhớ:** O(n·k) cho cây.

### Sau bài này bạn nên biết

- Chìa khóa của mọi bài cây phân đoạn "lạ": tìm **thông tin tối thiểu** để ghép hai đoạn kề nhau. Hãy tự hỏi "đoạn ghép có những đối tượng nào, và mỗi loại tính từ đâu?".
- Phép ghép không giao hoán thì truy vấn phải giữ thứ tự; cây lặp (bottom-up) cần gom riêng nút trái và nút phải.
- Luôn lấy `value mod k` trước khi nhân để không tràn số.

### Bài nâng cao gợi ý

- [2213. Longest Substring of One Repeating Character](#p2213): nút lưu tiền tố, hậu tố và đoạn dài nhất; ghép không giao hoán tương tự.
- [307. Range Sum Query - Mutable](#p0307): cây phân đoạn cơ bản để luyện khung cập nhật và truy vấn.
- [3524. Find X Value of Array I](10-quy-hoach-dong.md#p3524): phiên bản tĩnh, giải bằng DP theo điểm kết thúc.

### Bài liên quan (cùng tag)

- [3380. Maximum Area Rectangle With Point Constraints I](05-toan-va-bit.md#p3380) (Array, Math, Segment Tree)
- [3382. Maximum Area Rectangle With Point Constraints II](05-toan-va-bit.md#p3382) (Array, Math, Segment Tree)
- [3569. Maximize Count of Distinct Primes After Split](#p3569) (Array, Math, Segment Tree)
- [3605. Minimum Stability Factor of Array](08-tim-kiem-nhi-phan.md#p3605) (Array, Math, Segment Tree)
- [3762. Minimum Operations to Equalize Subarrays](#p3762) (Array, Math, Segment Tree)
- [3901. Good Subsequence Queries](05-toan-va-bit.md#p3901) (Array, Math, Segment Tree)

---

## <a id="p3569"></a>3569. Maximize Count of Distinct Primes After Split

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Segment Tree, Number Theory, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/) · [Lời giải 4 ngôn ngữ](../../hard/3569-maximize-count-of-distinct-primes-after-split/) · **[▶ Xem hoạt hình](../../hard/3569-maximize-count-of-distinct-primes-after-split/animation.html)**

### Bài toán hỏi gì

Có một mảng và một loạt truy vấn, mỗi truy vấn gán lại một phần tử. Sau mỗi truy vấn, cắt mảng thành tiền tố và hậu tố đều khác rỗng sao cho (số số nguyên tố phân biệt trong tiền tố) + (số số nguyên tố phân biệt trong hậu tố) lớn nhất, và báo con số đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumCount(nums: int[], queries: int[][]) → int[]`

```text
nums = [2, 1, 3, 1, 2], queries = [[1, 2], [3, 3]]
→ [3, 4]

nums = [2, 1, 4], queries = [[0, 1]]
→ [0]

nums = [2, 3], queries = [[0, 3], [1, 2], [0, 2]]
→ [2, 2, 2]
```

### Giải thích ví dụ

Sau truy vấn đầu, mảng là `[2, 2, 3, 1, 2]`; cắt thành `[2, 2]` (một số nguyên tố là 2) và `[3, 1, 2]` (hai số là 2 và 3), tổng `3`. Sau truy vấn thứ hai, mảng là `[2, 2, 3, 3, 2]`; cắt thành `[2, 2, 3]` và `[3, 2]`, mỗi phần có đủ 2 và 3, tổng `4`.

### Giới hạn

- `2 ≤ n = nums.length ≤ 5·10⁴`
- `1 ≤ queries.length ≤ 5·10⁴`
- `1 ≤ nums[i] ≤ 10⁵`
- `0 ≤ queries[i][0] < nums.length`
- `1 ≤ queries[i][1] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** sau mỗi truy vấn thử mọi vị trí cắt, đếm lại số nguyên tố hai bên: O(n) hoặc O(n²) mỗi truy vấn, với n, q tới 5·10^4 là quá chậm.
- **Đổi góc nhìn: đếm theo từng số nguyên tố** thay vì theo từng vị trí cắt. Một số nguyên tố `p` có mặt trong mảng luôn được tính **ít nhất một lần** dù cắt ở đâu. Nó được tính **hai lần** khi và chỉ khi tiền tố chứa một lần xuất hiện và hậu tố chứa một lần khác, tức là vị trí cắt `k` (độ dài tiền tố) thỏa `first(p) < k ≤ last(p)`.
- Vậy đáp án = **(số nguyên tố phân biệt)** + **max theo k của (số p có first < k ≤ last)**.
- Phần thứ hai: mỗi số nguyên tố cộng +1 lên một **đoạn liên tiếp** các vị trí cắt, rồi hỏi max toàn cục. Đó chính là **cây phân đoạn cộng đoạn, lấy max**.
- Một truy vấn chỉ làm thay đổi `first/last` của tối đa hai số nguyên tố (giá trị cũ và mới): gỡ đoạn cũ, cập nhật, cộng đoạn mới.
- Còn lại: duy trì `first(p)` và `last(p)` khi vị trí bị thêm/bớt. Dùng một min-heap và một max-heap vị trí cho mỗi `p`, **xóa lười**: đỉnh heap chỉ hợp lệ khi mảng hiện tại vẫn chứa `p` ở chỉ số đó; không hợp lệ thì bỏ đi.

### Kiến thức cần có trước

- Sàng Eratosthenes: [204. Count Primes](05-toan-va-bit.md#p0204).
- Cây phân đoạn với cập nhật đoạn và truy vấn max: [732. My Calendar III](#p0732), [307. Range Sum Query - Mutable](#p0307).
- Heap và kỹ thuật xóa lười (lazy deletion).

### Ý tưởng và sơ đồ

Mảng `[2, 2, 3, 3, 2]`, các vị trí cắt `k = 1..4`. Số 2 có first = 0, last = 4 → cộng +1 cho k ∈ [1, 4]. Số 3 có first = 2, last = 3 → cộng +1 cho k = 3.

```mermaid
flowchart LR
    P2["p = 2: first 0, last 4<br/>+1 cho k = 1..4"] --> T["Mảng đóng góp theo k:<br/>k=1: 1, k=2: 1, k=3: 2, k=4: 1"]
    P3["p = 3: first 2, last 3<br/>+1 cho k = 3"] --> T
    T --> A(["Đáp án = 2 nguyên tố + max 2 = 4"])
```

Xử lý một truy vấn `(i, val)`:

```mermaid
flowchart TD
    Q["Truy vấn (i, val)"] --> S{"giá trị cũ == val ?"}
    S -- "Có" --> OUT["Ghi đáp án hiện tại"]
    S -- "Không" --> O{"giá trị cũ là nguyên tố ?"}
    O -- "Có" --> O1["Gỡ đoạn [first+1, last] của nó<br/>bỏ i, giảm đếm<br/>còn xuất hiện thì cộng đoạn mới"]
    O -- "Không" --> V
    O1 --> V{"val là nguyên tố ?"}
    V -- "Có" --> V1["Gỡ đoạn cũ của val (nếu có)<br/>thêm i vào hai heap<br/>cộng đoạn mới"]
    V -- "Không" --> W["Gán nums[i] = val"]
    V1 --> W
    W --> OUT
    OUT --> R(["distinct + max của cây"])
```

Mẹo cài đặt: trong lúc gỡ `i` khỏi giá trị cũ, đặt tạm `nums[i]` thành một giá trị canh (sentinel) để mọi heap đều coi chỉ số `i` là không còn hợp lệ.

### Các bước giải

1. Sàng nguyên tố tới giá trị lớn nhất xuất hiện.
2. Với mỗi vị trí chứa số nguyên tố `p`: đẩy chỉ số vào min-heap và max-heap của `p`, tăng đếm.
3. Với mỗi `p`, nếu `first < last` thì cộng +1 trên các vị trí cắt `[first+1, last]` (trong cây, chỉ số `k-1`).
4. Xử lý từng truy vấn như sơ đồ trên.
5. Đáp án mỗi truy vấn: số nguyên tố phân biệt + giá trị ở gốc cây.

### Độ phức tạp

- **Thời gian:** O((n + q) log n) cộng O(V log log V) cho sàng; mỗi phần tử heap được đẩy một lần, lấy ra tối đa một lần.
- **Bộ nhớ:** O(n + q + V).

### Sau bài này bạn nên biết

- **Đếm theo đóng góp**: thay vì tính đáp án cho từng vị trí, hỏi "mỗi phần tử đóng góp vào những vị trí nào" — thường là một đoạn liên tiếp.
- "Cộng lên đoạn, hỏi max" → cây phân đoạn; dạng không đẩy lười (lưu `lz` tại nút, `mx = max(con) + lz`) rất gọn khi chỉ cần max toàn cục.
- Heap + xóa lười thay cho tập có thứ tự khi ngôn ngữ thiếu `SortedSet`.
- Cẩn thận với truy vấn gán lại đúng giá trị cũ và thứ tự gỡ/thêm.

### Bài nâng cao gợi ý

- [732. My Calendar III](#p0732): cộng +1 lên đoạn, hỏi max toàn cục — cùng loại cây.
- [307. Range Sum Query - Mutable](#p0307): nhập môn cây phân đoạn với cập nhật điểm.
- [204. Count Primes](05-toan-va-bit.md#p0204): sàng Eratosthenes dùng ở bước đầu.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Hash Table, Math, Number Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Hash Table, Math, Number Theory)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Hash Table, Math, Number Theory)
- [2001. Number of Pairs of Interchangeable Rectangles](01-mang-va-bang-bam.md#p2001) (Array, Hash Table, Math, Number Theory)
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Hash Table, Math, Number Theory)
- [2521. Distinct Prime Factors of Product of Array](05-toan-va-bit.md#p2521) (Array, Hash Table, Math, Number Theory)

---

## <a id="p3624"></a>3624. Number of Integers With Popcount-Depth Equal to K II

**Độ khó:** Khó · **Tag:** Array, Divide and Conquer, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3624-number-of-integers-with-popcount-depth-equal-to-k-ii/) · **[▶ Xem hoạt hình](../../hard/3624-number-of-integers-with-popcount-depth-equal-to-k-ii/animation.html)**

### Bài toán hỏi gì

Mỗi số trong mảng có một **độ sâu popcount** (số lần thay số bằng số bit 1 của nó cho tới khi được 1). Cần xử lý xen kẽ hai loại truy vấn: đếm trong đoạn `[l, r]` có bao nhiêu vị trí có độ sâu bằng `k`, và gán lại giá trị tại một vị trí.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `popcountDepth(nums: int[], queries: int[][]) → int[]`

```text
nums = [2, 4], queries = [[1, 0, 1, 1], [2, 1, 1], [1, 0, 1, 0]]
→ [2, 1]

nums = [3, 5, 6]
queries = [[1, 0, 2, 2], [2, 1, 4], [1, 1, 2, 1], [1, 0, 1, 0]]
→ [3, 1, 0]

nums = [1, 2]
queries = [[1, 0, 1, 1], [2, 0, 3], [1, 0, 0, 1], [1, 0, 0, 2]]
→ [1, 0, 1]
```

### Giải thích ví dụ

Cả `2` và `4` đều chỉ có một bit 1 nên có độ sâu 1, truy vấn đầu đếm được `2`. Sau khi gán `nums[1] = 1`, mảng là `[2, 1]`; số `1` có độ sâu 0 nên truy vấn cuối (với `k = 0`) đếm được `1`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10¹⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i].length = 3` hoặc `4`
- `queries[i] = [1, l, r, k]` hoặc
- `queries[i] = [2, idx, val]`
- `0 ≤ l ≤ r ≤ n - 1`
- `0 ≤ k ≤ 5`
- `0 ≤ idx ≤ n - 1`
- `1 ≤ val ≤ 10¹⁵`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn đếm duyệt cả đoạn, O(n) mỗi lần; với 10^5 truy vấn là 10^10. Quá chậm.
- **Quan sát 1:** độ sâu chỉ phụ thuộc vào giá trị, và với giá trị tới 10^15 thì độ sâu **không quá 5**: sau một bước số chỉ còn ≤ 50, và mọi số ≤ 50 về 1 trong tối đa 4 bước nữa. Vậy mỗi phần tử chỉ mang một **nhãn nhỏ** trong {0, 1, ..., 5}.
- **Quan sát 2:** bài trở thành "đếm số phần tử mang nhãn `k` trong một đoạn, có cập nhật điểm". Với số nhãn nhỏ, cách gọn nhất là **một cây Fenwick cho mỗi nhãn**: cây thứ `d` có giá trị 1 tại vị trí `i` nếu `nums[i]` có độ sâu `d`.
- **Truy vấn đếm** = hiệu hai tổng tiền tố trên cây `k`. **Cập nhật** = rút vị trí khỏi cây của độ sâu cũ, thêm vào cây của độ sâu mới (bỏ qua nếu độ sâu không đổi).
- Cây phân đoạn lưu mảng đếm 6 phần tử ở mỗi nút cũng làm được, nhưng sáu cây Fenwick ngắn hơn nhiều.

### Kiến thức cần có trước

- Cây Fenwick (BIT): cộng điểm và tổng tiền tố O(log n): [307. Range Sum Query - Mutable](#p0307).
- Độ sâu popcount: [3621. Number of Integers With Popcount-Depth Equal to K I](05-toan-va-bit.md#p3621).

### Ý tưởng và sơ đồ

Cấu trúc dữ liệu: sáu cây, mỗi vị trí nằm trong đúng một cây.

```mermaid
flowchart TD
    V["nums[i]"] -- "depth(nums[i]) = d" --> T["Cây Fenwick số d<br/>cộng 1 tại i"]
    Q1["Truy vấn [1, l, r, k]"] --> S["prefix_k(r + 1) − prefix_k(l)"]
    Q2["Truy vấn [2, i, val]"] --> U{"depth(val) khác depth cũ?"}
    U -- "Có" --> M["Cây cũ: −1 tại i<br/>Cây mới: +1 tại i"]
    U -- "Không" --> K["Không làm gì"]
```

Lần theo ví dụ `nums = [3, 5, 6]` (độ sâu đều là 2):

```mermaid
flowchart LR
    A["Ban đầu: cây 2 có 1 ở cả 3 vị trí"] --> B["Đếm [0, 2], k = 2<br/>kết quả 3"]
    B --> C["Gán nums[1] = 4 (độ sâu 1)<br/>cây 2: −1 tại 1; cây 1: +1 tại 1"]
    C --> D["Đếm [1, 2], k = 1<br/>kết quả 1"]
    D --> E["Đếm [0, 1], k = 0<br/>kết quả 0"]
```

### Các bước giải

1. Viết hàm `depth(x)`: lặp `x = popcount(x)` tới khi `x == 1`, đếm số bước.
2. Tạo 6 cây Fenwick kích thước `n`; với mỗi `i`, cộng 1 tại `i` vào cây `depth(nums[i])`; lưu `cur[i]`.
3. Truy vấn loại 1: nếu `k > 5` trả 0, ngược lại trả hiệu hai tổng tiền tố trên cây `k`.
4. Truy vấn loại 2: tính độ sâu mới; nếu khác `cur[i]` thì chuyển vị trí giữa hai cây và cập nhật `cur[i]`.

### Độ phức tạp

- **Thời gian:** O((n + q)·log n), cộng chi phí tính độ sâu gần như hằng số cho mỗi giá trị.
- **Bộ nhớ:** O(n) cho sáu cây.

### Sau bài này bạn nên biết

- Khi thuộc tính của phần tử chỉ có **ít giá trị khả dĩ**, hãy dùng một cấu trúc đếm riêng cho mỗi giá trị.
- Cập nhật điểm "đổi nhãn" = trừ ở cấu trúc cũ, cộng ở cấu trúc mới.
- Giá trị tới 10^15 vượt 32 bit: JavaScript phải đếm bit bằng phép chia thay cho toán tử bit; C# dùng `long`.
- Đừng quên trường hợp `k` lớn hơn mọi độ sâu có thể: trả về 0 thay vì truy cập ngoài mảng.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): nền tảng cộng điểm và truy vấn đoạn.
- [3187. Peaks in Array](#p3187): đếm phần tử có tính chất trong đoạn, với cập nhật điểm làm đổi tính chất.
- [3621. Number of Integers With Popcount-Depth Equal to K I](05-toan-va-bit.md#p3621): cùng khái niệm độ sâu, đếm trên đoạn [1, n] bằng tổ hợp.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)

---

## <a id="p3653"></a>3653. XOR After Range Multiplication Queries I

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Simulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/xor-after-range-multiplication-queries-i/) · [Lời giải 4 ngôn ngữ](../../medium/3653-xor-after-range-multiplication-queries-i/) · **[▶ Xem hoạt hình](../../medium/3653-xor-after-range-multiplication-queries-i/animation.html)**

### Bài toán hỏi gì

Mỗi truy vấn nhân các phần tử cách đều nhau một bước `k` trong một đoạn (bắt đầu từ đầu trái của đoạn) với `v`, lấy modulo 1e9+7. Sau khi áp dụng hết các truy vấn, trả về XOR của toàn bộ mảng. Ở phiên bản này kích thước nhỏ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `xorAfterQueries(nums: int[], queries: int[][]) → int`

```text
nums = [1, 1, 1], queries = [[0, 2, 1, 4]]
→ 4

nums = [2, 3, 1, 5, 4], queries = [[1, 4, 2, 3], [0, 2, 1, 2]]
→ 31

nums = [7], queries = [[0, 0, 1, 1]]
→ 7
```

### Giải thích ví dụ

Ở ví dụ thứ hai, truy vấn đầu nhân chỉ số 1 và 3 với 3, được `[2, 9, 1, 15, 4]`. Truy vấn sau nhân chỉ số 0, 1, 2 với 2, được `[4, 18, 2, 15, 4]`. XOR của cả mảng là `4 ^ 18 ^ 2 ^ 15 ^ 4 = 31`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10³`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ q = queries.length ≤ 10³`
- `queries[i] = [l_i, r_i, k_i, v_i]`
- `0 ≤ l_i ≤ r_i < n`
- `1 ≤ k_i ≤ n`
- `1 ≤ v_i ≤ 10⁵`

### Cách nghĩ

- **Đọc ràng buộc trước khi nghĩ thuật toán:** n và số truy vấn chỉ cỡ một nghìn. Mỗi truy vấn chạm tối đa n phần tử, nên làm đúng như mô tả tốn cỡ 10⁶ phép tính, hoàn toàn ổn.
- Vì vậy cách tốt nhất ở đây là **mô phỏng trực tiếp**, viết cẩn thận: đi `idx = l, l+k, ...` cho đến khi vượt `r`.
- Điểm cần để ý là số học: tích trước khi lấy modulo có thể lớn. Trong Python không sao; trong JS, giá trị nhỏ hơn 2³⁰ nhân với `v ≤ 10⁵` vẫn dưới 2⁵³ nên vẫn chính xác; trong C# dùng `long`.
- Một quan sát quan trọng cho bài nâng cao: phép nhân modulo **giao hoán**, nên thứ tự áp dụng truy vấn không ảnh hưởng kết quả cuối. Đây là chìa khóa để tăng tốc ở phiên bản II.

### Kiến thức cần có trước

- Vòng lặp với bước nhảy `k`.
- Số học modulo: `(a·b) mod p` và nguy cơ tràn số.
- XOR và tính chất kết hợp, giao hoán của nó.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, 1, 5, 4]`, truy vấn `[1, 4, 2, 3]` rồi `[0, 2, 1, 2]`:

```mermaid
flowchart TD
    A["Ban đầu: [2, 3, 1, 5, 4]"] --> B["Truy vấn 1: chỉ số 1, 3 nhân 3<br/>[2, 9, 1, 15, 4]"]
    B --> C["Truy vấn 2: chỉ số 0, 1, 2 nhân 2<br/>[4, 18, 2, 15, 4]"]
    C --> D(["XOR = 4 ^ 18 ^ 2 ^ 15 ^ 4 = 31"])
```

Vòng lặp cho một truy vấn:

```mermaid
flowchart LR
    S["idx = l"] --> Q{"idx <= r?"}
    Q -- "Có" --> M["nums[idx] = nums[idx]·v mod p"] --> N["idx += k"] --> Q
    Q -- "Không" --> E(["Xong truy vấn"])
```

### Các bước giải

1. Sao chép `nums` (không sửa dữ liệu đầu vào).
2. Với mỗi truy vấn `[l, r, k, v]`, nhân từng `nums[idx]` với `v` modulo p cho `idx = l, l+k, ...` không vượt `r`.
3. XOR tất cả phần tử và trả về.

### Độ phức tạp

- **Thời gian:** O(q·n) trong trường hợp xấu nhất (bước k = 1).
- **Bộ nhớ:** O(n) cho bản sao.

### Sau bài này bạn nên biết

- Luôn đọc ràng buộc: nhiều bài "phiên bản I" cố ý cho phép mô phỏng trực tiếp.
- Kiểm tra tràn số theo từng ngôn ngữ, đặc biệt JS với số thực 53 bit.
- Phép nhân modulo giao hoán và kết hợp, nên có thể gom và sắp xếp lại các truy vấn tùy ý.

### Bài nâng cao gợi ý

- [3655. XOR After Range Multiplication Queries II](#p3655): cùng bài nhưng n, q tới 10⁵, cần chia căn và mảng hiệu nhân.
- [1109. Corporate Flight Bookings](#p1109): cập nhật nhiều đoạn bằng mảng hiệu, ý tưởng nền cho phiên bản II.
- [1480. Running Sum of 1d Array](01-mang-va-bang-bam.md#p1480): tổng tiền tố cơ bản, nền của kỹ thuật mảng hiệu.

### Bài liên quan (cùng tag)

- [1094. Car Pooling](#p1094) (Array, Prefix Sum, Simulation)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Divide and Conquer, Prefix Sum)
- [1894. Find the Student that Will Replace the Chalk](11-tham-lam.md#p1894) (Array, Prefix Sum, Simulation)
- [3028. Ant on the Boundary](01-mang-va-bang-bam.md#p3028) (Array, Prefix Sum, Simulation)
- [3179. Find the N-th Value After K Seconds](05-toan-va-bit.md#p3179) (Array, Prefix Sum, Simulation)
- [3354. Make Array Elements Equal to Zero](#p3354) (Array, Prefix Sum, Simulation)

---

## <a id="p3655"></a>3655. XOR After Range Multiplication Queries II

**Độ khó:** Khó · **Tag:** Array, Divide and Conquer, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3655-xor-after-range-multiplication-queries-ii/) · **[▶ Xem hoạt hình](../../hard/3655-xor-after-range-multiplication-queries-ii/animation.html)**

### Bài toán hỏi gì

Giống phiên bản I: mỗi truy vấn nhân các phần tử cách nhau bước `k` trong đoạn `[l, r]` (bắt đầu từ `l`) với `v` modulo 1e9+7, cuối cùng trả về XOR của mảng. Khác biệt: n và số truy vấn đều tới 10⁵, nên mô phỏng trực tiếp có thể quá chậm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `xorAfterQueries(nums: int[], queries: int[][]) → int`

```text
nums = [1, 1, 1], queries = [[0, 2, 1, 4]]
→ 4

nums = [2, 3, 1, 5, 4], queries = [[1, 4, 2, 3], [0, 2, 1, 2]]
→ 31

nums = [7], queries = [[0, 0, 1, 1]]
→ 7
```

### Giải thích ví dụ

Truy vấn `[0, 2, 1, 4]` có bước 1 nên nhân cả ba phần tử với 4, mảng thành `[4, 4, 4]`. Hai số 4 triệt tiêu nhau khi XOR, còn lại `4 ^ 4 ^ 4 = 4`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ q = queries.length ≤ 10⁵`
- `queries[i] = [l_i, r_i, k_i, v_i]`
- `0 ≤ l_i ≤ r_i < n`
- `1 ≤ k_i ≤ n`
- `1 ≤ v_i ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** mô phỏng như phiên bản I tốn O(n/k) cho mỗi truy vấn. Với `k` lớn thì rẻ, nhưng `k = 1` khiến mỗi truy vấn tốn O(n), tổng O(n·q) = 10¹⁰.
- **Nhận xét 1, chi phí phụ thuộc k:** truy vấn có bước lớn chỉ chạm ít phần tử; truy vấn có bước nhỏ chạm nhiều phần tử nhưng **chỉ có ít giá trị k nhỏ khác nhau**. Hai trường hợp yếu ở hai phía ngược nhau, gợi ý ngay **chia căn (sqrt decomposition)** với ngưỡng `B ≈ √n`.
- **Nhận xét 2, mảng hiệu cho phép nhân:** với một `k` cố định, các chỉ số `i, i+k, i+2k, ...` tạo thành một "chuỗi". Một truy vấn là một **đoạn liên tiếp** trên chuỗi đó. Cập nhật đoạn bằng mảng hiệu cổ điển dùng cộng/trừ; ở đây dùng **nhân và nghịch đảo modulo**: nhân `diff[l]` với `v`, nhân `diff[last + k]` với `v⁻¹`, rồi lấy tích tiền tố theo bước `k`.
- `v ≥ 1` và modulo là số nguyên tố nên luôn có nghịch đảo (định lý Fermat nhỏ: `v⁻¹ = v^(p−2)`).
- Phép nhân giao hoán, nên áp dụng nhóm "bước lớn" trước hay sau nhóm "bước nhỏ" đều cho cùng kết quả.

### Kiến thức cần có trước

- Phiên bản đơn giản: [3653. XOR After Range Multiplication Queries I](#p3653).
- Mảng hiệu cho cập nhật đoạn: [1109. Corporate Flight Bookings](#p1109).
- Lũy thừa nhanh và nghịch đảo modulo theo định lý Fermat nhỏ.

### Ý tưởng và sơ đồ

Phân loại truy vấn theo ngưỡng `B`:

```mermaid
flowchart TD
    Q["Truy vấn [l, r, k, v]"] --> C{"k >= B?"}
    C -- "Có" --> BF["Mô phỏng trực tiếp<br/>tối đa n/B bước"]
    C -- "Không" --> G["Gom vào nhóm theo k"]
    G --> D["Với mỗi k: mảng hiệu nhân<br/>diff[l] *= v<br/>diff[last + k] *= nghịch đảo v"]
    D --> P["Tích tiền tố bước k:<br/>diff[i] *= diff[i - k]"]
    P --> A["nums[i] *= diff[i]"]
    BF --> X(["XOR toàn mảng"])
    A --> X
```

Mảng hiệu nhân trên một chuỗi với `k = 2`, truy vấn `[0, 4, 2, 3]` trên `n = 7` (chạm chỉ số 0, 2, 4, phần tử cuối là 4):

```mermaid
flowchart LR
    I0["Ghi: diff[0] = 3<br/>diff[6] = nghịch đảo 3"] --> I2["Tích bước 2:<br/>diff[2] = 1 · diff[0] = 3"]
    I2 --> I4["diff[4] = 1 · diff[2] = 3"]
    I4 --> I6["diff[6] = nghịch đảo 3 · diff[4] = 1"]
```

Sau tích tiền tố bước 2, chỉ các chỉ số 0, 2, 4 có hệ số 3; từ chỉ số 6 trở đi hệ số trở về 1. Chuỗi lẻ (1, 3, 5) không bị ảnh hưởng.

### Các bước giải

1. `B = max(1, ⌊√n⌋)`.
2. Duyệt truy vấn: nếu `k ≥ B` thì mô phỏng; ngược lại lưu `(l, r, v)` vào nhóm của `k`.
3. Với mỗi `k` trong nhóm: tạo `diff` toàn số 1; với mỗi truy vấn tính `last = l + ⌊(r−l)/k⌋·k`, nhân `diff[l]` với `v` và, nếu `last + k < n`, nhân `diff[last + k]` với `v⁻¹`.
4. Chạy `diff[i] *= diff[i − k]` với `i ≥ k`, rồi nhân `nums[i]` với `diff[i]`.
5. XOR tất cả và trả về.

### Độ phức tạp

- **Thời gian:** O((n + q)·√n + q·log p): mỗi truy vấn bước lớn tốn O(√n), mỗi giá trị `k` nhỏ tốn O(n) và có ít hơn √n giá trị như vậy.
- **Bộ nhớ:** O(n + q).

### Sau bài này bạn nên biết

- **Chia căn theo tham số:** khi một tham số làm thuật toán A nhanh lúc lớn và thuật toán B nhanh lúc nhỏ, cắt tại √n để cả hai cùng bị chặn.
- **Mảng hiệu tổng quát hóa** cho mọi phép toán có nghịch đảo: cộng/trừ, XOR/XOR, nhân/nghịch đảo modulo.
- Bẫy: JS cần nhân modulo an toàn (tách số thành hai nửa 16 bit) vì tích hai số gần 10⁹ vượt 2⁵³.

### Bài nâng cao gợi ý

- [3653. XOR After Range Multiplication Queries I](#p3653): phiên bản mô phỏng để kiểm tra lời giải.
- [1109. Corporate Flight Bookings](#p1109): mảng hiệu cộng cơ bản cho nhiều đoạn.
- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526): tư duy mảng hiệu theo chiều ngược lại.

### Bài liên quan (cùng tag)

- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Divide and Conquer, Prefix Sum)
- [3410. Maximize Subarray Sum After Removing All Occurrences of One Element](10-quy-hoach-dong.md#p3410) (Array, Divide and Conquer, Prefix Sum)
- [3636. Threshold Majority Queries](15-thiet-ke-cau-truc-du-lieu.md#p3636) (Array, Divide and Conquer, Prefix Sum)
- [3653. XOR After Range Multiplication Queries I](#p3653) (Array, Divide and Conquer, Prefix Sum)
- [3719. Longest Balanced Subarray I](#p3719) (Array, Divide and Conquer, Prefix Sum)
- [3721. Longest Balanced Subarray II](#p3721) (Array, Divide and Conquer, Prefix Sum)

---

## <a id="p3671"></a>3671. Sum of Beautiful Subsequences

**Độ khó:** Khó · **Tag:** Array, Math, Binary Indexed Tree, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-beautiful-subsequences/) · [Lời giải 4 ngôn ngữ](../../hard/3671-sum-of-beautiful-subsequences/) · **[▶ Xem hoạt hình](../../hard/3671-sum-of-beautiful-subsequences/animation.html)**

### Bài toán hỏi gì

Xét mọi dãy con **tăng ngặt** khác rỗng của mảng. Mỗi dãy con đóng góp đúng bằng ước chung lớn nhất (GCD) của nó. Tính tổng mọi đóng góp đó, lấy theo modulo 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `totalBeauty(nums: int[]) → int`

```text
nums = [1, 2, 3]
→ 10

nums = [4, 6]
→ 12

nums = [7]
→ 7
```

### Giải thích ví dụ

Ba dãy con một phần tử đóng góp `1 + 2 + 3 = 6`. Bốn dãy còn lại `[1, 2]`, `[1, 3]`, `[2, 3]`, `[1, 2, 3]` đều tăng ngặt và có GCD bằng 1, đóng góp thêm `4`. Tổng là `10`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁴`
- `1 ≤ nums[i] ≤ 7·10⁴`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi dãy con tăng: số lượng có thể là hàm mũ. Không khả thi.
- Gom theo GCD: tổng cần tính là `Σ g · (số dãy con tăng có GCD đúng bằng g)`. Đếm "GCD **đúng bằng** g" rất khó trực tiếp.
- **Câu hỏi mở khóa:** đếm "GCD là **bội** của d" thì sao? Một dãy có GCD chia hết cho `d` khi và chỉ khi **mọi** phần tử chia hết cho `d`. Vậy chỉ cần lọc ra các phần tử chia hết cho `d` (giữ nguyên thứ tự) và đếm số dãy con tăng ngặt của dãy đã lọc.
- Đếm số dãy con tăng là bài quen thuộc: số dãy kết thúc tại giá trị `w` bằng `1 +` tổng số dãy kết thúc tại các giá trị nhỏ hơn đã gặp. Tổng tiền tố theo giá trị, có cập nhật, chính là **cây Fenwick (BIT)**.
- Từ "bội của d" về "đúng bằng d": **bao hàm - loại trừ** từ lớn xuống nhỏ, `exact[d] = cnt[d] - Σ exact[k·d]` với k ≥ 2.
- Chi phí có ổn không? Mỗi phần tử chỉ xuất hiện trong dãy lọc của các **ước** của nó, với giá trị tới 7·10^4 thì mỗi số có không quá khoảng một trăm ước. Chia giá trị cho `d` trước khi đưa vào cây giúp cây chỉ cần kích thước `max / d`.

### Kiến thức cần có trước

- Cây Fenwick: cộng điểm, truy vấn tổng tiền tố trong O(log n).
- Đếm dãy con tăng bằng DP: liên hệ [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300).
- GCD, ước số, nguyên lý bao hàm - loại trừ trên bội số (ý tưởng gần với hàm Möbius).

### Ý tưởng và sơ đồ

Với `nums = [4, 6]`: dãy con tăng là `[4]`, `[6]`, `[4, 6]` với GCD lần lượt 4, 6, 2, tổng 12.

```mermaid
flowchart TD
    N["nums = [4, 6]"] --> D1["d = 1: dãy lọc [4, 6]<br/>cnt[1] = 3"]
    N --> D2["d = 2: dãy lọc [2, 3] (đã chia 2)<br/>cnt[2] = 3"]
    N --> D3["d = 3: [2] → cnt[3] = 1<br/>d = 4: [1] → cnt[4] = 1<br/>d = 6: [1] → cnt[6] = 1"]
    D3 --> E["Từ trên xuống:<br/>exact[6]=1, exact[4]=1, exact[3]=1-1=0<br/>exact[2]=3-1-1=1, exact[1]=3-1-0-1-1=0"]
    D1 --> E
    D2 --> E
    E --> R(["Tổng d · exact[d] = 6 + 4 + 2 = 12"])
```

Đếm số dãy con tăng ngặt của một dãy lọc bằng Fenwick, ví dụ dãy `[2, 1, 3]`:

```mermaid
flowchart LR
    A["w = 2<br/>c = 1 + tổng(≤1) = 1"] --> B["w = 1<br/>c = 1 + tổng(≤0) = 1"]
    B --> C["w = 3<br/>c = 1 + tổng(≤2) = 1 + 1 + 1 = 3"]
    C --> T(["cnt = 1 + 1 + 3 = 5"])
```

Truy vấn dùng `w - 1` (chứ không phải `w`) để giữ điều kiện **tăng ngặt**: hai giá trị bằng nhau không được nối với nhau.

### Các bước giải

1. Tìm các ước của mỗi giá trị phân biệt (thử chia tới căn bậc hai).
2. Duyệt mảng theo thứ tự; với mỗi ước `d` của phần tử `v`, thêm `v / d` vào `seq[d]`.
3. Với mỗi `d` có `seq[d]` khác rỗng: dùng Fenwick kích thước `max / d` để đếm số dãy con tăng ngặt, được `cnt[d]`.
4. Duyệt `d` từ `max` xuống 1: `exact[d] = cnt[d] - Σ exact[bội của d lớn hơn d]`; cộng `d · exact[d]` vào đáp án (mọi phép tính theo modulo).

### Độ phức tạp

- **Thời gian:** O(n · D · log M + M log M), với D là số ước tối đa của một giá trị và M là giá trị lớn nhất.
- **Bộ nhớ:** O(n · D + M) cho các dãy lọc và mảng đếm.

### Sau bài này bạn nên biết

- Mẫu **"đếm theo bội rồi bao hàm - loại trừ"**: khi điều kiện "GCD đúng bằng g" khó, hãy đếm "GCD chia hết cho g" rồi trừ dần từ lớn xuống.
- Đếm dãy con tăng ngặt = DP + Fenwick theo giá trị; truy vấn `w - 1` để loại phần tử bằng nhau.
- Chia giá trị cho `d` để thu nhỏ miền giá trị, giúp tổng kích thước các cây chỉ là O(M log M).
- Phép trừ theo modulo phải cộng lại MOD để không ra số âm.

### Bài nâng cao gợi ý

- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673): đếm dãy con tăng kèm điều kiện độ dài.
- [1819. Number of Different Subsequences GCDs](05-toan-va-bit.md#p1819): lập luận theo bội số để biết GCD nào đạt được.
- [315. Count of Smaller Numbers After Self](#p0315): luyện cây Fenwick trên giá trị.
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994): đếm tập con với ràng buộc số học, cũng cần tư duy theo ước.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Math, Number Theory)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Math, Number Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Math, Number Theory)
- [1250. Check If It Is a Good Array](05-toan-va-bit.md#p1250) (Array, Math, Number Theory)
- [1627. Graph Connectivity With Threshold](14-do-thi-bfs-dfs.md#p1627) (Array, Math, Number Theory)
- [1735. Count Ways to Make Array With Product](05-toan-va-bit.md#p1735) (Array, Math, Number Theory)

---

## <a id="p3691"></a>3691. Maximum Total Subarray Value II

**Độ khó:** Khó · **Tag:** Array, Greedy, Segment Tree, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-total-subarray-value-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3691-maximum-total-subarray-value-ii/) · **[▶ Xem hoạt hình](../../hard/3691-maximum-total-subarray-value-ii/animation.html)**

### Bài toán hỏi gì

Giá trị của một mảng con là phần tử lớn nhất trừ phần tử nhỏ nhất. Chọn đúng `k` mảng con **khác nhau** (khác điểm đầu hoặc điểm cuối) để tổng giá trị lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxTotalValue(nums: int[], k: int) → int`

```text
nums = [1, 3, 2], k = 2
→ 4

nums = [4, 2, 5, 1], k = 3
→ 12

nums = [7], k = 1
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, ba mảng con khác nhau `[5, 1]`, `[2, 5, 1]` và `[4, 2, 5, 1]` đều có phần tử lớn nhất `5` và nhỏ nhất `1`, nên mỗi mảng có giá trị `4`. Tổng là `4 · 3 = 12`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 5·10⁴`
- `0 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ min(10⁵, n * (n + 1) / 2)`

### Cách nghĩ

- **So với phiên bản I:** không được chọn lặp nữa, nên đáp án là tổng của `k` giá trị lớn nhất trong số mọi mảng con. Bài toán trở thành **"tìm k phần tử lớn nhất trong một tập rất lớn"**.
- **Ngây thơ:** liệt kê đủ n(n+1)/2 mảng con rồi sắp xếp, O(n² log n), quá chậm với n tới 5·10⁴.
- **Câu hỏi then chốt:** tập giá trị này có cấu trúc gì? Cố định điểm đầu `l`. Khi điểm cuối lùi từ `n − 1` về `l`, max chỉ có thể giảm và min chỉ có thể tăng, nên giá trị **không tăng**. Vậy với mỗi `l`, dãy giá trị của `[l, n−1], [l, n−2], ..., [l, l]` đã **sắp xếp giảm dần sẵn**.
- Ta có `n` danh sách đã sắp xếp và cần `k` phần tử lớn nhất của hợp chúng: đây đúng là bài **trộn k danh sách bằng heap**. Đặt phần tử đầu của mỗi danh sách vào max-heap; mỗi lần lấy ra phần tử lớn nhất `(l, r)`, ta đẩy phần tử kế tiếp trong cùng danh sách là `(l, r − 1)`.
- Để tính giá trị một đoạn trong O(1), dùng **bảng thưa (sparse table)** cho max và min trên đoạn: mảng không đổi nên tiền xử lý O(n log n) là đủ.

### Kiến thức cần có trước

- Heap (hàng đợi ưu tiên) và kỹ thuật trộn nhiều danh sách đã sắp xếp: [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373).
- Bảng thưa: truy vấn max/min trên đoạn trong O(1) nhờ hai khối lũy thừa 2 chồng lên nhau.
- Phiên bản dễ: [3689. Maximum Total Subarray Value I](11-tham-lam.md#p3689).

### Ý tưởng và sơ đồ

Coi mỗi điểm đầu `l` là một hàng của một "ma trận" mà mỗi hàng giảm dần từ trái sang phải (từ đoạn dài nhất đến đoạn ngắn nhất):

```mermaid
flowchart LR
    subgraph L0["l = 0"]
        A1["[0..3] = 4"] --> A2["[0..2] = 3"] --> A3["[0..1] = 2"] --> A4["[0..0] = 0"]
    end
    subgraph L1["l = 1"]
        B1["[1..3] = 4"] --> B2["[1..2] = 3"] --> B3["[1..1] = 0"]
    end
    subgraph L2["l = 2"]
        C1["[2..3] = 4"] --> C2["[2..2] = 0"]
    end
```

(ví dụ `nums = [4, 2, 5, 1]`). Heap luôn giữ "đầu hàng" của mỗi hàng; lấy `k = 3` lần:

```mermaid
flowchart TD
    H0["Heap: 4 (l=0), 4 (l=1), 4 (l=2), 0 (l=3)"] --> P1["Lấy 4 (l=0, r=3)<br/>đẩy [0..2] = 3"]
    P1 --> P2["Lấy 4 (l=1, r=3)<br/>đẩy [1..2] = 3"]
    P2 --> P3["Lấy 4 (l=2, r=3)<br/>đẩy [2..2] = 0"]
    P3 --> R(["Tổng = 12"])
```

Bảng thưa: `hi[j][i]` là max của đoạn dài `2^j` bắt đầu tại `i`. Một đoạn `[l, r]` dài `len` được phủ bởi hai khối dài `2^b` với `b = floor(log2(len))`, một khối bắt đầu tại `l`, một khối kết thúc tại `r`.

### Các bước giải

1. Dựng hai bảng thưa cho max và min.
2. Đẩy `(giá trị(l, n−1), l, n−1)` vào max-heap cho mọi `l`.
3. Lặp `k` lần: lấy đỉnh heap, cộng giá trị; nếu `r > l` thì đẩy `(giá trị(l, r−1), l, r−1)`.
4. Trả về tổng (số 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n + k log n): dựng bảng, rồi `k` lần lấy/đẩy heap.
- **Bộ nhớ:** O(n log n) cho bảng thưa, O(n) cho heap.

### Sau bài này bạn nên biết

- Mẫu **"k phần tử lớn nhất của một tập có cấu trúc"**: tìm cách chia tập thành nhiều dãy đã sắp xếp rồi trộn bằng heap, chỉ sinh phần tử khi cần.
- Tính đơn điệu của max/min khi thu hẹp đoạn là chìa khóa để thấy các dãy đã sắp xếp.
- Bảng thưa phù hợp khi mảng không đổi và cần rất nhiều truy vấn max/min; nếu mảng thay đổi thì dùng cây phân đoạn.
- Mỗi cặp `(l, r)` được sinh đúng một lần, nên không lo chọn trùng mảng con.

### Bài nâng cao gợi ý

- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): cùng mẫu trộn các hàng đã sắp xếp bằng heap.
- [1508. Range Sum of Sorted Subarray Sums](08-tim-kiem-nhi-phan.md#p1508): lấy các tổng mảng con theo thứ tự, có thể dùng heap theo điểm đầu.
- [2386. Find the K-Sum of an Array](17-sap-xep-heap-chia-de-tri.md#p2386): k tổng lớn nhất của dãy con, sinh trạng thái lần lượt bằng heap.
- [2104. Sum of Subarray Ranges](07-ngan-xep.md#p2104): tổng `max − min` của mọi mảng con bằng ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Heap (Priority Queue), Segment Tree)
- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](11-tham-lam.md#p0630) (Array, Greedy, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p3719"></a>3719. Longest Balanced Subarray I

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Divide and Conquer, Segment Tree, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-balanced-subarray-i/) · [Lời giải 4 ngôn ngữ](../../medium/3719-longest-balanced-subarray-i/) · **[▶ Xem hoạt hình](../../medium/3719-longest-balanced-subarray-i/animation.html)**

### Bài toán hỏi gì

Một đoạn con liên tiếp được gọi là cân bằng nếu số giá trị chẵn **khác nhau** trong nó bằng số giá trị lẻ **khác nhau**. Tìm độ dài đoạn cân bằng dài nhất (0 nếu không có). Mảng dài tối đa khoảng 1500.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestBalanced(nums: int[]) → int`

```text
nums = [2, 5, 4, 3]
→ 4

nums = [3, 2, 2, 5, 4]
→ 5

nums = [1, 2, 3, 2]
→ 3
```

### Giải thích ví dụ

Lấy cả mảng `[2, 5, 4, 3]`: có hai giá trị chẵn khác nhau là 2 và 4, hai giá trị lẻ khác nhau là 5 và 3. Hai số lượng bằng nhau nên cả mảng là đoạn cân bằng, dài 4.

### Giới hạn

- `1 ≤ nums.length ≤ 1500`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Phản xạ đầu tiên** với "đoạn dài nhất có số chẵn bằng số lẻ" là tổng tiền tố với +1/−1, như bài số 0 bằng số 1. Nhưng chữ **"khác nhau"** phá vỡ cách đó: một giá trị lặp lại không được tính lần thứ hai, mà "đã xuất hiện trong đoạn chưa" lại phụ thuộc vào điểm đầu của đoạn.
- **Ràng buộc nhỏ** (n ≈ 1500) cho phép duyệt O(n²) đoạn, khoảng một triệu đoạn, miễn mỗi bước kéo dài là O(1).
- **Cố định điểm đầu `i`, kéo dài `j`:** giữ một tập hợp các giá trị đã có trong đoạn và một số `diff` = (số chẵn khác nhau) − (số lẻ khác nhau). Một giá trị chỉ thay đổi `diff` **lần đầu tiên** nó vào đoạn: +1 nếu chẵn, −1 nếu lẻ. Đoạn cân bằng khi `diff = 0`.
- Phiên bản lớn hơn của bài (mảng tới 10^5) cần cây phân đoạn trên các điểm đầu; ở đây vòng lặp đôi là đủ.

### Kiến thức cần có trước

- Tập hợp băm để kiểm tra "đã gặp chưa".
- Mẹo +1/−1 cho bài "số lượng hai loại bằng nhau": [525. Contiguous Array](#p0525).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 2, 2, 5, 4]`, điểm đầu `i = 0`:

```mermaid
flowchart LR
    A["3 lẻ, mới<br/>diff = -1"] --> B["2 chẵn, mới<br/>diff = 0 ✓ dài 2"]
    B --> C["2 đã có<br/>diff = 0 ✓ dài 3"]
    C --> D["5 lẻ, mới<br/>diff = -1"]
    D --> E["4 chẵn, mới<br/>diff = 0 ✓ dài 5"]
```

Đáp án 5: hai số chẵn `{2, 4}` và hai số lẻ `{3, 5}`. Chú ý số `2` lặp lại không làm `diff` thay đổi.

Một bước kéo dài:

```mermaid
flowchart TD
    S["Thêm nums[j]"] --> Q{"Đã có trong tập ?"}
    Q -- "Có" --> K["diff giữ nguyên"]
    Q -- "Chưa" --> P{"Chẵn ?"}
    P -- "Có" --> U["diff += 1"]
    P -- "Không" --> V["diff -= 1"]
    U --> Z{"diff = 0 ?"}
    V --> Z
    K --> Z
    Z -- "Có" --> R(["Cập nhật đáp án j - i + 1"])
```

### Các bước giải

1. Với mỗi điểm đầu `i`: tập hợp rỗng, `diff = 0`.
2. Với mỗi `j ≥ i`: nếu `nums[j]` mới, thêm vào tập và cộng +1 (chẵn) hoặc −1 (lẻ) vào `diff`.
3. Nếu `diff = 0`, cập nhật đáp án bằng `j − i + 1`.

### Độ phức tạp

- **Thời gian:** O(n²) trung bình (thao tác tập hợp băm O(1)).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Chữ "khác nhau" thường làm hỏng mẹo tổng tiền tố, vì đóng góp của một phần tử phụ thuộc điểm đầu đoạn.
- Khi n nhỏ, cố định một đầu và cập nhật tăng dần là lời giải đơn giản và chắc chắn.
- Gộp hai bộ đếm thành một hiệu số `diff` giúp điều kiện "bằng nhau" thành "bằng 0".

### Bài nâng cao gợi ý

- [992. Subarrays with K Different Integers](03-cua-so-truot.md#p0992): đếm đoạn theo số giá trị khác nhau bằng hai con trỏ.
- [2461. Maximum Sum of Distinct Subarrays With Length K](03-cua-so-truot.md#p2461): cửa sổ trượt với ràng buộc các giá trị khác nhau.
- [3713. Longest Balanced Substring I](04-xu-ly-chuoi.md#p3713): cùng kiểu cố định điểm đầu, kiểm tra cân bằng O(1) khi kéo dài.

### Bài liên quan (cùng tag)

- [3410. Maximize Subarray Sum After Removing All Occurrences of One Element](10-quy-hoach-dong.md#p3410) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3721. Longest Balanced Subarray II](#p3721) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3737. Count Subarrays With Majority Element I](#p3737) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3739. Count Subarrays With Majority Element II](#p3739) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3636. Threshold Majority Queries](15-thiet-ke-cau-truc-du-lieu.md#p3636) (Array, Divide and Conquer, Hash Table, Prefix Sum)
- [4011. Count Subarrays With Even Odd Ratio I](#p4011) (Array, Divide and Conquer, Prefix Sum, Segment Tree)

---

## <a id="p3721"></a>3721. Longest Balanced Subarray II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Divide and Conquer, Segment Tree, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-balanced-subarray-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3721-longest-balanced-subarray-ii/) · **[▶ Xem hoạt hình](../../hard/3721-longest-balanced-subarray-ii/animation.html)**

### Bài toán hỏi gì

Tìm đoạn con liên tiếp dài nhất mà số **giá trị chẵn khác nhau** bằng số **giá trị lẻ khác nhau** trong đoạn đó. Không có đoạn nào như vậy thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestBalanced(nums: int[]) → int`

```text
nums = [2, 5, 4, 3]
→ 4

nums = [3, 2, 2, 5, 4]
→ 5

nums = [1, 2, 3, 2]
→ 3
```

### Giải thích ví dụ

Ở ví dụ thứ hai, cả mảng `[3, 2, 2, 5, 4]` có các giá trị chẵn khác nhau là 2 và 4 (số 2 lặp lại chỉ tính một lần), các giá trị lẻ khác nhau là 3 và 5. Mỗi bên có 2 giá trị nên đoạn dài nhất là toàn bộ 5 phần tử.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi đầu trái, mở rộng sang phải và đếm số giá trị chẵn/lẻ khác nhau bằng một tập hợp. Mất O(n²), đủ cho phiên bản I nhưng quá chậm với n = 10^5.
- **Đổi góc nhìn:** cố định đầu phải `r` và xét **mọi đầu trái cùng lúc**. Gọi `f[l]` = (số giá trị chẵn khác nhau) − (số giá trị lẻ khác nhau) trong `nums[l..r]`. Ta cần `l` nhỏ nhất với `f[l] = 0`.
- **Câu hỏi then chốt:** khi `r` tiến thêm một bước tới giá trị `x`, những `f[l]` nào thay đổi? Gọi `p` là lần xuất hiện trước đó của `x`. Với `l ≤ p`, `x` đã có trong đoạn nên không đổi gì; với `l` trong `(p, r]`, `x` là giá trị mới. Vậy chỉ cần **cộng +1 (x chẵn) hoặc −1 (x lẻ) trên một khoảng**: đúng sở trường của cây phân đoạn lười (lazy segment tree).
- **Tìm số 0 trái nhất:** cây phân đoạn thường chỉ tìm được min/max, không tìm được "giá trị bằng 0". Mấu chốt là tính **liên tục**: đi từ `l+1` sang `l` chỉ thêm một phần tử, nên `f` thay đổi tối đa 1 đơn vị. Một dãy nhảy từng bước ±1 không thể "nhảy qua" số 0, nên một nút nằm gọn trong `[0, r]` chứa số 0 **khi và chỉ khi** `min ≤ 0 ≤ max`. Nhờ đó ta đi xuống cây như tìm kiếm nhị phân.

### Kiến thức cần có trước

- Cây phân đoạn với cập nhật khoảng và lan truyền lười.
- Kỹ thuật "lần xuất hiện trước" khi đếm giá trị khác nhau: [2262. Total Appeal of A String](10-quy-hoach-dong.md#p2262).
- Biến bài "cân bằng" thành "hiệu bằng 0": [525. Contiguous Array](#p0525).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 2, 2, 5, 4]`. Mảng `f` sau mỗi bước (chỉ xét `l ≤ r`):

```mermaid
flowchart TD
    A["r = 0, x = 3 lẻ, p = -1<br/>cộng -1 trên [0,0]<br/>f = [-1]"] --> B["r = 1, x = 2 chẵn, p = -1<br/>cộng +1 trên [0,1]<br/>f = [0, 1] → l = 0, dài 2"]
    B --> C["r = 2, x = 2, p = 1<br/>cộng +1 trên [2,2]<br/>f = [0, 1, 1] → dài 3"]
    C --> D["r = 3, x = 5 lẻ, p = -1<br/>cộng -1 trên [0,3]<br/>f = [-1, 0, 0, -1] → l = 1, dài 3"]
    D --> E["r = 4, x = 4 chẵn, p = -1<br/>cộng +1 trên [0,4]<br/>f = [0, 1, 1, 0, 1] → l = 0, dài 5"]
```

Cách đi xuống cây để tìm số 0 trái nhất:

```mermaid
flowchart TD
    N{"Nút [lo, hi]"} -- "lo > r" --> X(["Bỏ qua"])
    N -- "hi ≤ r và 0 ngoài [min, max]" --> X
    N -- "lo = hi" --> L(["Trả về lo"])
    N -- "còn lại" --> T["Đẩy lazy xuống,<br/>thử con trái trước"]
    T -- "con trái không có" --> P["Thử con phải"]
```

Những nút vắt qua `r` không cắt tỉa được (phần sau `r` toàn số 0 giả), nhưng chỉ có O(log n) nút như vậy, nên mỗi truy vấn vẫn O(log n).

### Các bước giải

1. Tạo cây phân đoạn kích thước `n` lưu `min`, `max`, `lazy`, ban đầu toàn 0.
2. Duyệt `r` từ 0 đến `n−1`: lấy `p` = vị trí cũ của `nums[r]` (hoặc −1), cập nhật vị trí mới.
3. Cộng `+1` nếu `nums[r]` chẵn, `−1` nếu lẻ, trên khoảng `[p+1, r]`.
4. Tìm `l` trái nhất trong `[0, r]` có `f[l] = 0`; nếu có, cập nhật đáp án bằng `r − l + 1`.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi bước một cập nhật khoảng và một lần tìm kiếm, đều O(log n).
- **Bộ nhớ:** O(n) cho cây và bảng vị trí cuối.

### Sau bài này bạn nên biết

- "Cố định đầu phải, duy trì đại lượng cho mọi đầu trái" là khuôn mẫu mạnh cho các bài đếm giá trị khác nhau trên đoạn con.
- Một giá trị mới chỉ ảnh hưởng tới các đầu trái nằm sau lần xuất hiện trước của nó.
- Hàm thay đổi từng bước ±1 có tính "giá trị trung gian": `min ≤ 0 ≤ max` bảo đảm có số 0, nhờ đó cây min/max trả lời được câu hỏi "tìm giá trị bằng 0".
- Cẩn thận phần chưa dùng của cây (sau `r`) mang giá trị 0 giả, phải loại khỏi truy vấn.

### Bài nâng cao gợi ý

- [3719. Longest Balanced Subarray I](#p3719): cùng định nghĩa với ràng buộc nhỏ, giải bằng O(n²).
- [525. Contiguous Array](#p0525): phiên bản đơn giản khi đếm phần tử chứ không đếm giá trị khác nhau, chỉ cần tổng tiền tố và bảng băm.
- [2262. Total Appeal of A String](10-quy-hoach-dong.md#p2262): đếm giá trị khác nhau trên mọi đoạn con bằng vị trí xuất hiện trước.
- [2916. Subarrays Distinct Element Sum of Squares II](#p2916): cây phân đoạn cộng khoảng theo lần xuất hiện trước, khó hơn.

### Bài liên quan (cùng tag)

- [3410. Maximize Subarray Sum After Removing All Occurrences of One Element](10-quy-hoach-dong.md#p3410) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3719. Longest Balanced Subarray I](#p3719) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3737. Count Subarrays With Majority Element I](#p3737) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3739. Count Subarrays With Majority Element II](#p3739) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3636. Threshold Majority Queries](15-thiet-ke-cau-truc-du-lieu.md#p3636) (Array, Divide and Conquer, Hash Table, Prefix Sum)
- [4011. Count Subarrays With Even Odd Ratio I](#p4011) (Array, Divide and Conquer, Prefix Sum, Segment Tree)

---

## <a id="p3728"></a>3728. Stable Subarrays With Equal Boundary and Interior Sum

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/) · [Lời giải 4 ngôn ngữ](../../medium/3728-stable-subarrays-with-equal-boundary-and-interior-sum/) · **[▶ Xem hoạt hình](../../medium/3728-stable-subarrays-with-equal-boundary-and-interior-sum/animation.html)**

### Bài toán hỏi gì

Đếm số đoạn con dài ít nhất 3 mà phần tử đầu bằng phần tử cuối, và cả hai cùng bằng tổng các phần tử nằm giữa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countStableSubarrays(nums: int[]) → int`

```text
nums = [9, 3, 3, 3, 9]
→ 2

nums = [1, 2, 3, 4, 5]
→ 0

nums = [-4, 4, 0, 0, -8, -4]
→ 1
```

### Giải thích ví dụ

Đoạn `[3, 3, 3]` ở giữa có hai đầu bằng 3 và phần giữa cũng bằng 3. Cả mảng `[9, 3, 3, 3, 9]` có hai đầu bằng 9 và phần giữa `3 + 3 + 3 = 9`. Không còn đoạn nào khác thỏa mãn, nên đáp án là 2.

### Giới hạn

- `3 ≤ nums.length ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(l, r)` và tính tổng phần giữa, O(n²) ngay cả khi dùng tổng tiền tố. Quá chậm với n = 10^5.
- **Viết điều kiện bằng tổng tiền tố:** với `pre[i]` là tổng `i` phần tử đầu, tổng phần giữa của `nums[l..r]` là `pre[r] − pre[l+1]`. Điều kiện thành:
  - `nums[r] = nums[l]`, và
  - `pre[r] = pre[l+1] + nums[l]`.
- **Tách biến:** vế trái chỉ phụ thuộc `r`, vế phải chỉ phụ thuộc `l`. Mỗi đầu trái `l` được mô tả bằng cặp khóa `(nums[l], pre[l+1] + nums[l])`; đầu phải `r` khớp với mọi `l` trước đó có khóa đúng bằng `(nums[r], pre[r])`. Đây là khuôn "đếm cặp bằng bảng băm" giống bài tổng đoạn con bằng k.
- **Độ dài ≥ 3:** chỉ thêm `l = r − 2` vào bảng ngay trước khi xử lý `r`, nên mọi `l` trong bảng đều thỏa `l ≤ r − 2`.

### Kiến thức cần có trước

- Tổng tiền tố và tổng một đoạn bằng hiệu hai tổng tiền tố.
- Đếm cặp chỉ số bằng bảng băm: [560. Subarray Sum Equals K](#p0560).

### Ý tưởng và sơ đồ

Ví dụ `nums = [9, 3, 3, 3, 9]`, `pre = [0, 9, 12, 15, 18, 27]`:

```mermaid
flowchart TD
    A["r = 2: thêm khóa của l=0: (9, 18)<br/>tra (3, 12): 0"] --> B["r = 3: thêm l=1: (3, 15)<br/>tra (3, 15): 1"]
    B --> C["r = 4: thêm l=2: (3, 18)<br/>tra (9, 18): 1"]
    C --> R(["Tổng 2: [3,3,3] và [9,3,3,3,9]"])
```

Từ điều kiện tới khóa băm:

```mermaid
flowchart LR
    E["nums[l] = nums[r] = pre[r] − pre[l+1]"] --> F["Khóa của l:<br/>(nums[l], pre[l+1] + nums[l])"]
    E --> G["Khóa của r:<br/>(nums[r], pre[r])"]
    F --> H{"Hai khóa bằng nhau?"}
    G --> H
    H -- "có" --> I(["Một đoạn ổn định"])
```

### Các bước giải

1. Tính `pre`.
2. Với `r` từ 2 đến `n − 1`: tăng đếm cho khóa của `l = r − 2`, rồi cộng vào đáp án số đếm của khóa `(nums[r], pre[r])`.
3. Trả về đáp án (số nguyên 64 bit, vì mảng toàn 0 cho khoảng n²/2 đoạn).

### Độ phức tạp

- **Thời gian:** O(n) trung bình.
- **Bộ nhớ:** O(n) cho tổng tiền tố và bảng băm.

### Sau bài này bạn nên biết

- Biến đổi điều kiện về dạng `F(r) = G(l)` rồi đếm bằng bảng băm là kỹ thuật cốt lõi của các bài đếm đoạn con.
- Ràng buộc độ dài tối thiểu được xử lý bằng cách **trì hoãn** việc thêm đầu trái vào bảng.
- Khóa gồm hai thành phần: dùng tuple (Python, C#) hoặc ghép chuỗi (JS/TS).
- Giá trị âm và số 0 không gây vấn đề vì ta so sánh đẳng thức, không dùng tính đơn điệu.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](#p0560): khuôn mẫu gốc của tổng tiền tố cộng bảng băm.
- [974. Subarray Sums Divisible by K](#p0974): cùng ý tưởng, khóa là phần dư.
- [3026. Maximum Good Subarray Sum](#p3026): điều kiện trên hai phần tử đầu mút kết hợp tổng tiền tố trong bảng băm.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p3729"></a>3729. Count Distinct Subarrays Divisible by K in Sorted Array

**Độ khó:** Khó · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/) · [Lời giải 4 ngôn ngữ](../../hard/3729-count-distinct-subarrays-divisible-by-k-in-sorted-array/) · **[▶ Xem hoạt hình](../../hard/3729-count-distinct-subarrays-divisible-by-k-in-sorted-array/animation.html)**

### Bài toán hỏi gì

Cho mảng đã sắp xếp không giảm và số `k`. Đếm số **dãy giá trị khác nhau** trong các đoạn con có tổng chia hết cho `k`: hai đoạn ở vị trí khác nhau nhưng giống hệt nhau về giá trị chỉ tính một lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numGoodSubarrays(nums: int[], k: int) → int`

```text
nums = [1, 2, 2, 3], k = 3
→ 2

nums = [2, 2, 2, 2, 2, 2], k = 6
→ 2

nums = [1, 1, 1], k = 1
→ 3
```

### Giải thích ví dụ

Ở ví dụ thứ hai, đoạn gồm 3 số 2 có tổng 6 và đoạn gồm 6 số 2 có tổng 12, đều chia hết cho 6. Dù `[2, 2, 2]` nằm được ở 4 vị trí khác nhau, nó chỉ tính một lần vì các giá trị giống hệt nhau, nên đáp án là 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `nums` được sắp xếp không giảm
- `1 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Bước 1, quen thuộc:** đếm mọi đoạn con có tổng chia hết cho `k` theo vị trí. Hai tổng tiền tố cùng phần dư modulo `k` cho một đoạn tốt, nên đếm số cặp tiền tố cùng phần dư.
- **Bước 2, câu hỏi then chốt:** khi nào hai đoạn ở vị trí khác nhau lại giống hệt nhau? Mảng đã sắp xếp nên mỗi giá trị chiếm **một khối liên tiếp**. Một đoạn chứa ít nhất hai giá trị khác nhau phải bắt đầu ở cuối khối của giá trị đầu và kết thúc ở đầu khối của giá trị cuối, các khối giữa bị lấy trọn. Vị trí của nó bị dãy giá trị xác định duy nhất.
- Vậy trùng lặp chỉ đến từ các đoạn **toàn một giá trị** `v` lặp `L` lần. Trong một khối `c` phần tử, dãy đó xuất hiện `c − L + 1` lần nhưng chỉ được tính 1, nên trừ đi `c − L` nếu `v · L` chia hết cho `k`.
- Tổng số phép kiểm tra ở bước 2 bằng tổng kích thước các khối, tức O(n).

### Kiến thức cần có trước

- Đếm đoạn con có tổng chia hết cho `k`: [974. Subarray Sums Divisible by K](#p0974).
- Tách mảng đã sắp xếp thành các khối giá trị bằng nhau.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 2, 2, 2, 2, 2]`, `k = 6`:

```mermaid
flowchart TD
    A["Phần dư tiền tố: 0, 2, 4, 0, 2, 4, 0"] --> B["Cặp cùng dư: 3 + 1 + 1 = 5 đoạn theo vị trí"]
    B --> C["Một khối v = 2, c = 6"]
    C --> D["L = 3: 2·3 = 6 chia hết, trừ 6 − 3 = 3"]
    C --> E["L = 6: 12 chia hết, trừ 0"]
    D --> R(["5 − 3 = 2 dãy khác nhau"])
    E --> R
```

Vì sao chỉ khối một giá trị mới gây trùng:

```mermaid
flowchart LR
    Q{"Đoạn có ≥ 2 giá trị khác nhau?"} -- "có" --> U["Đầu đoạn dính cuối khối đầu,<br/>cuối đoạn dính đầu khối cuối<br/>→ vị trí duy nhất"]
    Q -- "không" --> V["Dãy v lặp L lần<br/>xuất hiện c − L + 1 lần<br/>→ trừ c − L"]
```

### Các bước giải

1. Duyệt mảng, giữ `pre = tổng tiền tố mod k` và bảng đếm phần dư (khởi tạo phần dư 0 một lần); cộng số lần gặp trước đó của `pre` vào đáp án.
2. Tách mảng thành các khối giá trị bằng nhau.
3. Với khối giá trị `v`, kích thước `c`: với mỗi `L` từ 1 đến `c`, nếu `(v · L) mod k = 0` thì trừ `c − L`.
4. Trả về đáp án (số nguyên 64 bit).

### Độ phức tạp

- **Thời gian:** O(n) trung bình.
- **Bộ nhớ:** O(n) cho bảng phần dư.

### Sau bài này bạn nên biết

- Đếm "khác nhau" thường làm theo hai bước: đếm theo vị trí, rồi trừ phần trùng. Cái khó là chỉ ra chính xác trùng xảy ra ở đâu.
- Tính sắp xếp của mảng làm cấu trúc đoạn con trở nên cứng nhắc, rất có ích cho lập luận duy nhất.
- `v · L` có thể tới 10^14: dùng số nguyên 64 bit (trong JS vẫn chính xác vì nhỏ hơn 2^53).

### Bài nâng cao gợi ý

- [974. Subarray Sums Divisible by K](#p0974): phần đếm theo vị trí.
- [2261. K Divisible Elements Subarrays](16-cay-tien-to-trie.md#p2261): đếm đoạn con khác nhau theo giá trị khi mảng không sắp xếp, cần băm hoặc trie.
- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044): phát hiện đoạn trùng lặp tổng quát bằng băm và tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p3737"></a>3737. Count Subarrays With Majority Element I

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Divide and Conquer, Segment Tree, Merge Sort, Counting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-majority-element-i/) · [Lời giải 4 ngôn ngữ](../../medium/3737-count-subarrays-with-majority-element-i/) · **[▶ Xem hoạt hình](../../medium/3737-count-subarrays-with-majority-element-i/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con liên tiếp mà giá trị `target` chiếm **quá nửa** số phần tử (nhiều hơn một nửa, không tính trường hợp đúng một nửa).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countMajoritySubarrays(nums: int[], target: int) → int`

```text
nums = [1, 2, 2, 3], target = 2
→ 5

nums = [1, 1, 1, 1], target = 1
→ 10

nums = [1, 2, 3], target = 4
→ 0
```

### Giải thích ví dụ

Năm mảng con hợp lệ là `[2]`, `[2]` (hai vị trí khác nhau), `[2, 2]`, `[1, 2, 2]` và `[2, 2, 3]`. Cả mảng `[1, 2, 2, 3]` có số 2 chiếm đúng một nửa, tức 2 trên 4, nên không được tính.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ target ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ nhất:** liệt kê mọi mảng con rồi đếm lại `target` trong từng mảng con: O(n³).
- **Cải tiến tự nhiên:** cố định đầu trái `i`, kéo đầu phải `j` từng bước và **cộng dồn** số lần gặp `target`. Mỗi mảng con kiểm tra trong O(1), tổng O(n²).
- Với n ≤ 1000, O(n²) khoảng 500 nghìn phép kiểm tra là quá đủ. Biết dừng đúng lúc cũng là một kỹ năng: ràng buộc nhỏ cho phép lời giải đơn giản, dễ đúng.
- **Điều kiện "quá nửa"** viết bằng số nguyên: `2·hits > độ dài`, tránh chia và tránh nhầm khi độ dài lẻ.
- Bản II (n tới 10^5) sẽ cần ý tưởng khác: đổi phần tử thành ±1 và đếm cặp tổng tiền tố.

### Kiến thức cần có trước

- Duyệt mọi mảng con bằng hai vòng lặp và cộng dồn.
- Khái niệm phần tử đa số (majority), như [169. Majority Element](01-mang-va-bang-bam.md#p0169).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 2, 3]`, `target = 2`, các mảng con thỏa mãn:

```mermaid
flowchart TD
    R["Mảng con hợp lệ"] --> A["[2] tại 1"]
    R --> B["[2] tại 2"]
    R --> C["[2, 2]"]
    R --> D["[1, 2, 2]: 2 trên 3"]
    R --> E["[2, 2, 3]: 2 trên 3"]
    X["[1, 2, 2, 3]: 2 trên 4<br/>không quá nửa"]
```

Vòng lặp với đầu trái cố định:

```mermaid
flowchart LR
    I["Cố định i, hits = 0"] --> J["Tăng j"]
    J --> U["Nếu nums[j] == target: hits++"]
    U --> Q{"2·hits > j − i + 1?"}
    Q -- "Có" --> C["Đếm +1"] --> J
    Q -- "Không" --> J
```

### Các bước giải

1. Với mỗi `i`, đặt `hits = 0`.
2. Với mỗi `j ≥ i`, cập nhật `hits`, nếu `2·hits > j − i + 1` thì tăng đáp án.
3. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n²).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu "cố định đầu trái, kéo đầu phải, cộng dồn" giảm một bậc so với đếm lại từ đầu.
- Luôn viết điều kiện "quá nửa" bằng nhân thay vì chia.
- Đọc ràng buộc để chọn mức độ phức tạp phù hợp; bản I và bản II của cùng một bài thường chỉ khác nhau ở đó.

### Bài nâng cao gợi ý

- [3739. Count Subarrays With Majority Element II](#p3739): cùng bài, n tới 10^5, cần tổng tiền tố ±1.
- [169. Majority Element](01-mang-va-bang-bam.md#p0169): tìm phần tử đa số của cả mảng bằng thuật toán bỏ phiếu Boyer-Moore.
- [525. Contiguous Array](#p0525): đổi 0/1 thành ±1 và dùng tổng tiền tố, bước đệm cho bản II.

### Bài liên quan (cùng tag)

- [3739. Count Subarrays With Majority Element II](#p3739) (Array, Divide and Conquer, Hash Table, Merge Sort, Prefix Sum, Segment Tree)
- [3410. Maximize Subarray Sum After Removing All Occurrences of One Element](10-quy-hoach-dong.md#p3410) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3636. Threshold Majority Queries](15-thiet-ke-cau-truc-du-lieu.md#p3636) (Array, Counting, Divide and Conquer, Hash Table, Prefix Sum)
- [3719. Longest Balanced Subarray I](#p3719) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3721. Longest Balanced Subarray II](#p3721) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [4011. Count Subarrays With Even Odd Ratio I](#p4011) (Array, Divide and Conquer, Merge Sort, Prefix Sum, Segment Tree)

---

## <a id="p3739"></a>3739. Count Subarrays With Majority Element II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Divide and Conquer, Segment Tree, Merge Sort, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-majority-element-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3739-count-subarrays-with-majority-element-ii/) · **[▶ Xem hoạt hình](../../hard/3739-count-subarrays-with-majority-element-ii/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con mà `target` chiếm quá nửa số phần tử, với mảng dài tới 10^5 nên đáp án có thể vượt 32 bit.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countMajoritySubarrays(nums: int[], target: int) → int`

```text
nums = [1, 2, 2, 3], target = 2
→ 5

nums = [1, 1, 1, 1], target = 1
→ 10

nums = [1, 2, 3], target = 4
→ 0
```

### Giải thích ví dụ

Xét theo độ dài: dài 1 có hai đoạn `[2]`; dài 2 có `[2, 2]`, còn `[1, 2]` và `[2, 3]` chỉ đạt đúng một nửa; dài 3 có `[1, 2, 2]` và `[2, 2, 3]` với 2 trên 3 phần tử; dài 4 không đạt vì chỉ có 2 trên 4. Tổng là `2 + 1 + 2 = 5`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ target ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** O(n²) như bản I, khoảng 5·10^9 phép tính, quá chậm.
- **Đổi góc nhìn:** thay mỗi phần tử bằng `+1` nếu là `target`, `−1` nếu không. "Target chiếm quá nửa" ⇔ **tổng mảng con > 0**.
- **Tổng tiền tố:** với `P[0] = 0, P[1], ..., P[n]`, mảng con `(i, j]` hợp lệ ⇔ `P[j] > P[i]`. Bài thành: với mỗi `j`, đếm số `i < j` có `P[i] < P[j]`, tức đếm "cặp nghịch thế ngược", làm được bằng cây Fenwick hoặc sắp xếp trộn trong O(n log n).
- **Quan sát mạnh hơn:** hai tiền tố liên tiếp chỉ chênh nhau **đúng 1**. Nên số tiền tố "nhỏ hơn số dư hiện tại" (gọi là `below`) thay đổi rất ít mỗi bước:
  - đi lên từ `b` lên `b+1`: những tiền tố bằng `b` giờ trở thành nhỏ hơn, `below += cnt[b]`;
  - đi xuống từ `b` xuống `b−1`: những tiền tố bằng `b−1` không còn nhỏ hơn, `below −= cnt[b−1]`.
- Nhờ vậy cả bài chạy O(n) chỉ với một mảng đếm.

### Kiến thức cần có trước

- Tổng tiền tố và mẹo đổi phần tử thành ±1 ([525. Contiguous Array](#p0525)).
- Đếm cặp `P[i] < P[j]` bằng Fenwick hoặc merge sort ([315. Count of Smaller Numbers After Self](#p0315)).
- Lời giải O(n²) của [3737. Count Subarrays With Majority Element I](#p3737).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 2, 3]`, `target = 2`, dãy ±1 là `[−1, +1, +1, −1]`:

```mermaid
flowchart LR
    P0["P = 0<br/>below = 0"] --> P1["−1: P = −1<br/>below = 0<br/>cộng 0"]
    P1 --> P2["+1: P = 0<br/>below += cnt[−1] = 1<br/>cộng 1"]
    P2 --> P3["+1: P = 1<br/>below += cnt[0] = 2 → 3<br/>cộng 3"]
    P3 --> P4["−1: P = 0<br/>below −= cnt[0] = 2 → 1<br/>cộng 1"]
    P4 --> R(["Tổng 0 + 1 + 3 + 1 = 5"])
```

Quy tắc cập nhật `below` khi số dư thay đổi đúng một đơn vị:

```mermaid
flowchart TD
    X["Phần tử mới"] --> Q{"Là target?"}
    Q -- "Có: đi lên" --> U["below += cnt[bal]<br/>bal = bal + 1"]
    Q -- "Không: đi xuống" --> D["bal = bal − 1<br/>below −= cnt[bal]"]
    U --> A["ans += below<br/>cnt[bal]++"]
    D --> A
```

### Các bước giải

1. Mảng `cnt` kích thước `2n + 2`, dịch chỉ số thêm `n` vì số dư nằm trong `[−n, n]`; `cnt[0] = 1` cho tiền tố rỗng.
2. Duyệt phần tử, cập nhật `bal` và `below` theo quy tắc trên.
3. Cộng `below` vào đáp án, rồi tăng `cnt[bal]`.
4. Trả về đáp án kiểu 64 bit.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho mảng đếm.

### Sau bài này bạn nên biết

- "Phần tử chiếm đa số trong đoạn" ⇔ "tổng ±1 dương": một phép biến đổi rất hay gặp.
- Đếm cặp tiền tố `P[i] < P[j]` tổng quát cần Fenwick/merge sort; nhưng khi tiền tố **chỉ thay đổi ±1**, có thể cập nhật số đếm trong O(1).
- Nhớ dùng kiểu 64 bit cho đáp án (tới khoảng 5·10^9) và dịch chỉ số cho giá trị âm.

### Bài nâng cao gợi ý

- [525. Contiguous Array](#p0525): tổng ±1 bằng 0, dùng bảng băm vị trí đầu tiên.
- [560. Subarray Sum Equals K](#p0560): đếm mảng con theo tổng tiền tố với bảng băm.
- [327. Count of Range Sum](#p0327): đếm tổng đoạn trong một khoảng, cần merge sort hoặc Fenwick.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp theo bất đẳng thức, luyện kỹ thuật chia để trị.

### Bài liên quan (cùng tag)

- [3737. Count Subarrays With Majority Element I](#p3737) (Array, Divide and Conquer, Hash Table, Merge Sort, Prefix Sum, Segment Tree)
- [3410. Maximize Subarray Sum After Removing All Occurrences of One Element](10-quy-hoach-dong.md#p3410) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3719. Longest Balanced Subarray I](#p3719) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [3721. Longest Balanced Subarray II](#p3721) (Array, Divide and Conquer, Hash Table, Prefix Sum, Segment Tree)
- [4011. Count Subarrays With Even Odd Ratio I](#p4011) (Array, Divide and Conquer, Merge Sort, Prefix Sum, Segment Tree)
- [4013. Count Subarrays With Even Odd Ratio II](#p4013) (Array, Divide and Conquer, Merge Sort, Prefix Sum, Segment Tree)

---

## <a id="p3762"></a>3762. Minimum Operations to Equalize Subarrays

**Độ khó:** Khó · **Tag:** Array, Math, Binary Search, Binary Indexed Tree, Segment Tree, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/) · [Lời giải 4 ngôn ngữ](../../hard/3762-minimum-operations-to-equalize-subarrays/) · **[▶ Xem hoạt hình](../../hard/3762-minimum-operations-to-equalize-subarrays/animation.html)**

### Bài toán hỏi gì

Mỗi thao tác cộng hoặc trừ `k` vào một phần tử. Với mỗi truy vấn `[l, r]`, cho biết số thao tác ít nhất để mọi phần tử của `nums[l..r]` bằng nhau, hoặc `−1` nếu không làm được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[], k: int, queries: int[][]) → int[]`

```text
nums = [1, 4, 7], k = 3, queries = [[0, 1], [0, 2]]
→ [1, 2]

nums = [1, 2, 4], k = 2, queries = [[0, 2], [0, 0], [1, 2]]
→ [-1, 0, 1]

nums = [5], k = 7, queries = [[0, 0]]
→ [0]
```

### Giải thích ví dụ

Với đoạn `[1, 4]`, cộng 3 vào số 1 là hai số bằng nhau, tốn 1 thao tác. Với `[1, 4, 7]`, đưa tất cả về 4: số 1 cộng 3 và số 7 trừ 3, tốn 2 thao tác.

### Giới hạn

- `1 ≤ n = nums.length ≤ 4·10⁴`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ 10⁹`
- `1 ≤ queries.length ≤ 4·10⁴`
- `queries[i] = [l_i, r_i]`
- `0 ≤ l_i ≤ r_i ≤ n - 1`

### Cách nghĩ

- **Khả thi hay không:** cộng/trừ `k` không đổi số dư modulo `k`. Mọi phần tử trong đoạn phải **cùng số dư**; nếu không, đáp án là `−1`. Đếm tiền tố số cặp kề nhau khác số dư cho phép kiểm tra trong O(1).
- **Chi phí khi khả thi:** đưa `x` về `t` tốn `|x − t| / k` thao tác. Bài toán trở thành: tối thiểu hóa tổng khoảng cách tuyệt đối, đáp án kinh điển là chọn `t` = **trung vị** (xem [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462)).
- **Khó khăn thật sự:** cần trung vị và tổng hai phía của nó trên **đoạn bất kỳ**, với nhiều truy vấn. Sắp xếp lại mỗi đoạn là O(n log n) mỗi truy vấn, quá chậm.
- **Ý tưởng then chốt:** cây phân đoạn **bền vững** (persistent segment tree) trên thứ hạng giá trị. Phiên bản `i` chứa `i` phần tử đầu. Hiệu của phiên bản `r+1` và `l` mô tả đúng tập giá trị của đoạn, nên có thể đi xuống đồng thời hai cây để tìm phần tử nhỏ thứ `size/2` và cộng dồn số lượng, tổng của các giá trị nhỏ hơn nó.
- Công thức chi phí: `(med·cntDưới − sumDưới) + (sumTrên − med·cntTrên)`, rồi chia cho `k` (chia hết vì cùng số dư).

### Kiến thức cần có trước

- Trung vị tối thiểu hóa tổng khoảng cách tuyệt đối: [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462), [2033. Minimum Operations to Make a Uni-Value Grid](11-tham-lam.md#p2033).
- Cây phân đoạn, nén tọa độ.
- Cây phân đoạn bền vững: mỗi lần chèn chỉ tạo O(log n) nút mới, chia sẻ phần còn lại.

### Ý tưởng và sơ đồ

Quy trình xử lý một truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn [l, r]"] --> M{"brk[r] - brk[l] > 0?<br/>(có hai phần tử khác số dư)"}
    M -- "Có" --> N(["-1"])
    M -- "Không" --> W["Đi xuống hai phiên bản<br/>roots[r+1] và roots[l]"]
    W --> MED["Tìm trung vị, cộng dồn<br/>cntDưới, sumDưới"]
    MED --> C["chi phí = (med·cntDưới - sumDưới)<br/>+ (sumTrên - med·cntTrên)"]
    C --> R(["chi phí / k"])
```

Một bước đi xuống: so sánh số phần tử của đoạn trong cây con trái với vị trí cần tìm.

```mermaid
flowchart LR
    S["Nút hiện tại<br/>cần phần tử thứ want"] --> Q{"want < c?<br/>c = cnt trái(r+1) - cnt trái(l)"}
    Q -- "Có" --> L["Sang con trái"]
    Q -- "Không" --> R["want -= c<br/>cộng c và tổng trái vào phần dưới<br/>sang con phải"]
```

Ví dụ `nums = [1, 4, 7]`, `k = 3`, truy vấn `[0, 2]`: cùng số dư 1, trung vị 4, chi phí `(4 − 1) + (7 − 4) = 6`, chia 3 được **2** thao tác.

### Các bước giải

1. Tính `brk[i]`: số cặp kề `(j−1, j)` với `j ≤ i` có số dư khác nhau.
2. Nén giá trị, xây cây phân đoạn bền vững với mỗi phiên bản thêm một phần tử; mỗi nút lưu số lượng và tổng.
3. Với truy vấn không khả thi, trả về `−1`.
4. Ngược lại, tìm trung vị và phần dưới bằng cách đi xuống hai phiên bản; tính chi phí rồi chia `k`.

### Độ phức tạp

- **Thời gian:** O((n + q) log n): mỗi lần chèn và mỗi truy vấn đi một đường từ gốc tới lá.
- **Bộ nhớ:** O(n log n) cho các nút của cây bền vững.

### Sau bài này bạn nên biết

- Thao tác "cộng/trừ k" giữ nguyên số dư modulo k: luôn kiểm tra **bất biến** trước.
- Tổng khoảng cách tuyệt đối nhỏ nhất đạt tại trung vị; tính nhanh nhờ số lượng và tổng của phần dưới.
- Cây bền vững cho phép truy vấn "phần tử nhỏ thứ k trong đoạn" bằng **hiệu hai phiên bản**, giống tổng tiền tố.
- Tổng có thể tới 4·10^13: dùng số nguyên 64 bit.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): phiên bản một mảng, nền tảng trung vị.
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448): có trọng số, trung vị có trọng số.
- [480. Sliding Window Median](03-cua-so-truot.md#p0480): trung vị trên cửa sổ trượt bằng hai heap.
- [2602. Minimum Operations to Make All Array Elements Equal](08-tim-kiem-nhi-phan.md#p2602): nhiều truy vấn đích, dùng sắp xếp và tổng tiền tố.

### Bài liên quan (cùng tag)

- [2659. Make Array Empty](#p2659) (Array, Binary Indexed Tree, Binary Search, Segment Tree, Sorting)
- [2736. Maximum Sum Queries](07-ngan-xep.md#p2736) (Array, Binary Indexed Tree, Binary Search, Segment Tree, Sorting)
- [3380. Maximum Area Rectangle With Point Constraints I](05-toan-va-bit.md#p3380) (Array, Binary Indexed Tree, Math, Segment Tree, Sorting)
- [3382. Maximum Area Rectangle With Point Constraints II](05-toan-va-bit.md#p3382) (Array, Binary Indexed Tree, Math, Segment Tree, Sorting)
- [4055. Count Shadow Pairs II](17-sap-xep-heap-chia-de-tri.md#p4055) (Array, Binary Indexed Tree, Binary Search, Segment Tree, Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree, Sorting)

---

## <a id="p3768"></a>3768. Minimum Inversion Count in Subarrays of Fixed Length

**Độ khó:** Khó · **Tag:** Array, Segment Tree, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/) · [Lời giải 4 ngôn ngữ](../../hard/3768-minimum-inversion-count-in-subarrays-of-fixed-length/) · **[▶ Xem hoạt hình](../../hard/3768-minimum-inversion-count-in-subarrays-of-fixed-length/animation.html)**

### Bài toán hỏi gì

Cho một mảng và độ dài `k`. Trong tất cả các đoạn con liên tiếp dài đúng `k`, tìm đoạn có ít **nghịch thế** nhất (cặp vị trí `i < j` mà phần tử đứng trước lớn hơn phần tử đứng sau) và trả về số nghịch thế đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minInversionCount(nums: int[], k: int) → int`

```text
nums = [3, 1, 2, 5, 4], k = 3
→ 0

nums = [5, 3, 2, 1], k = 4
→ 6

nums = [2, 1], k = 1
→ 0
```

### Giải thích ví dụ

Các đoạn dài 3 là `[3, 1, 2]` với 2 nghịch thế (3 đứng trước 1 và 2), `[1, 2, 5]` không có nghịch thế nào, và `[2, 5, 4]` với 1 nghịch thế. Nhỏ nhất là `0`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ n`

### Cách nghĩ

- **Ngây thơ:** với mỗi cửa sổ, đếm lại nghịch thế bằng hai vòng lặp (O(k²)) hoặc sắp xếp trộn (O(k log k)). Có `n - k + 1` cửa sổ nên tổng cộng quá chậm khi `n` tới 10^5.
- **Câu hỏi then chốt:** hai cửa sổ liền nhau chỉ khác nhau **một phần tử ra** ở bên trái và **một phần tử vào** ở bên phải. Vậy số nghịch thế thay đổi thế nào khi chỉ một phần tử rời đi và một phần tử đến?
  - Phần tử `x` rời đi ở đầu cửa sổ: nó là phần tử *đứng trước* mọi phần tử còn lại, nên nó chỉ góp các cặp `(x, y)` với `y < x`. Mất đúng **số phần tử nhỏ hơn `x`** trong cửa sổ.
  - Phần tử `y` đi vào ở cuối: nó *đứng sau* mọi phần tử, nên tạo thêm đúng **số phần tử lớn hơn `y`** trong cửa sổ.
- Cả hai câu hỏi đều là "có bao nhiêu giá trị trong tập hiện tại nhỏ hơn / lớn hơn v", tức **đếm theo thứ hạng** trên một tập có thêm và xóa. Đó là việc của **cây Fenwick (BIT)** đánh chỉ số theo giá trị.
- Giá trị lên tới 10^9 nên phải **nén tọa độ** về thứ hạng `1..m` trước.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định: [239. Sliding Window Maximum](03-cua-so-truot.md#p0239).
- Cây Fenwick: cập nhật điểm và truy vấn tổng tiền tố trong O(log n).
- Nén tọa độ (sắp xếp giá trị khác nhau, ánh xạ sang thứ hạng).
- Đếm nghịch thế bằng BIT: [315. Count of Smaller Numbers After Self](#p0315).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 1, 2, 5, 4]`, `k = 3`:

```mermaid
flowchart LR
    W1["Cửa sổ [3, 1, 2]<br/>nghịch thế = 2"] -- "3 ra: mất 2 cặp<br/>(1 và 2 nhỏ hơn 3)<br/>5 vào: thêm 0 cặp" --> W2["Cửa sổ [1, 2, 5]<br/>nghịch thế = 0"]
    W2 -- "1 ra: mất 0 cặp<br/>4 vào: thêm 1 cặp (5 > 4)" --> W3["Cửa sổ [2, 5, 4]<br/>nghịch thế = 1"]
    W3 --> R(["Nhỏ nhất = 0"])
```

Mỗi bước trượt chỉ cần hai truy vấn trên BIT:

```mermaid
flowchart TD
    S["Bước j: x = a[j - k] ra, y = a[j] vào"] --> A["Xóa x khỏi BIT"]
    A --> B["inv -= số phần tử có hạng < x<br/>(query(x - 1))"]
    B --> C["inv += (k - 1) - số phần tử có hạng ≤ y"]
    C --> D["Thêm y vào BIT"]
    D --> E["best = min(best, inv)"]
```

Lưu ý thứ tự: xóa `x` **trước** khi đếm, để `x` không tự đếm chính nó; đếm "lớn hơn `y`" bằng cách lấy `k - 1` (số phần tử còn lại) trừ số phần tử `≤ y`, nên các giá trị bằng nhau không bị tính là nghịch thế.

### Các bước giải

1. Nén giá trị về thứ hạng `1..m`.
2. Thêm lần lượt `k` phần tử đầu vào BIT; mỗi phần tử mới cộng thêm số phần tử đã có lớn hơn nó.
3. Với mỗi `j` từ `k` đến `n - 1`: xóa phần tử ra, trừ số phần tử nhỏ hơn nó; cộng số phần tử lớn hơn phần tử vào, rồi thêm nó vào BIT.
4. Ghi nhận giá trị nhỏ nhất qua mọi cửa sổ.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp để nén, mỗi bước trượt vài thao tác BIT.
- **Bộ nhớ:** O(n) cho thứ hạng và cây.

### Sau bài này bạn nên biết

- **Cập nhật gia số khi trượt cửa sổ:** đừng tính lại từ đầu; hỏi "phần tử ra mất gì, phần tử vào thêm gì".
- Vị trí của phần tử ra/vào (đầu hay cuối cửa sổ) quyết định nó đóng vai trò "đứng trước" hay "đứng sau" trong mọi cặp.
- Số nghịch thế có thể tới khoảng k²/2 ≈ 5·10^9: cần số nguyên 64 bit trong C#.
- Cẩn thận với giá trị bằng nhau: chúng không phải nghịch thế.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](#p0315): đếm phần tử nhỏ hơn ở bên phải bằng BIT, nền tảng của bài này.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp với điều kiện `a[i] > 2·a[j]`, luyện BIT hoặc sắp xếp trộn.
- [480. Sliding Window Median](03-cua-so-truot.md#p0480): một thống kê khác trên cửa sổ trượt, cần cấu trúc dữ liệu có thêm/xóa.

### Bài liên quan (cùng tag)

- [3420. Count Non-Decreasing Subarrays After K Operations](07-ngan-xep.md#p3420) (Array, Segment Tree, Sliding Window)
- [4033. Valid K-Unique Subarrays I](#p4033) (Array, Segment Tree, Sliding Window)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Sliding Window)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Segment Tree)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220) (Array, Sliding Window)

---

## <a id="p3777"></a>3777. Minimum Deletions to Make Alternating Substring

**Độ khó:** Khó · **Tag:** String, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/) · [Lời giải 4 ngôn ngữ](../../hard/3777-minimum-deletions-to-make-alternating-substring/) · **[▶ Xem hoạt hình](../../hard/3777-minimum-deletions-to-make-alternating-substring/animation.html)**

### Bài toán hỏi gì

Cho chuỗi chỉ gồm `A` và `B`, cùng hai loại truy vấn: đổi chữ tại một vị trí (`A` thành `B` và ngược lại), hoặc hỏi cần xóa ít nhất bao nhiêu ký tự để đoạn con `[l, r]` trở thành xen kẽ (không có hai ký tự kề nhau giống nhau).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDeletions(s: string, queries: int[][]) → int[]`

```text
s = "ABA", queries = [[2, 1, 2], [1, 1], [2, 0, 2]]
→ [0, 2]

s = "ABB", queries = [[2, 0, 2], [1, 2], [2, 0, 2]]
→ [1, 0]

s = "BABA", queries = [[2, 0, 3], [1, 1], [2, 0, 3]]
→ [0, 2]
```

### Giải thích ví dụ

Truy vấn đầu hỏi đoạn `[1, 2]` của `"ABA"`, tức `"BA"`, đã xen kẽ nên cần xóa 0. Truy vấn thứ hai đổi `B` ở vị trí 1 thành `A`, chuỗi thành `"AAA"`. Truy vấn cuối hỏi cả chuỗi, phải xóa 2 ký tự để chỉ còn một chữ `A`.

### Giới hạn

- `1 ≤ n = s.length ≤ 10⁵`
- `s[i]` là `'A'` hoặc `'B'`
- `1 ≤ q = queries.length ≤ 10⁵`
- `queries[i].length = 2` hoặc `3`
- `queries[i] = [1, j]`, hoặc
- `queries[i] = [2, l, r]`
- `0 ≤ j ≤ n - 1`
- `0 ≤ l ≤ r ≤ n - 1`

### Cách nghĩ

- **Trước hết giải một truy vấn tĩnh:** chuỗi xen kẽ nghĩa là mọi "khối" ký tự giống nhau chỉ còn một ký tự. Một khối dài `t` phải xóa đúng `t - 1` ký tự, và xóa như vậy là đủ.
- Cộng trên mọi khối: số ký tự cần xóa = **số cặp kề nhau bằng nhau** `(i, i+1)` nằm trọn trong đoạn. Bài toán trở thành **đếm trên đoạn**.
- Đặt `bad[i] = 1` nếu `s[i] = s[i+1]`. Truy vấn hỏi là tổng `bad[l..r-1]`.
- **Thêm cập nhật:** đổi chữ ở `j` chỉ ảnh hưởng hai cặp `(j-1, j)` và `(j, j+1)`, tức chỉ `bad[j-1]` và `bad[j]`. Cập nhật điểm + tổng đoạn là việc của **cây Fenwick** (hoặc cây phân đoạn).
- Ngây thơ đếm lại mỗi truy vấn tốn O(n), với 10^5 truy vấn là quá chậm; Fenwick đưa mỗi thao tác về O(log n).

### Kiến thức cần có trước

- Cây Fenwick: cập nhật điểm, tổng tiền tố.
- Biến đổi bài toán về mảng chỉ thị trên các cặp kề nhau.
- [307. Range Sum Query - Mutable](#p0307): khuôn mẫu cập nhật điểm và tổng đoạn.

### Ý tưởng và sơ đồ

Ví dụ `s = "AAAA"`:

```mermaid
flowchart LR
    S["AAAA<br/>bad = [1, 1, 1]"] -- "hỏi [0, 3]" --> Q1(["3"])
    S -- "đổi vị trí 1" --> T["ABAA<br/>bad = [0, 0, 1]"]
    T -- "hỏi [0, 3]" --> Q2(["1"])
    T -- "hỏi [1, 1]: đoạn một ký tự" --> Q3(["0"])
```

Xử lý một truy vấn:

```mermaid
flowchart TD
    Q{"Loại truy vấn?"} -- "1: đổi j" --> A["Ghi lại bad[j-1], bad[j] cũ"]
    A --> B["Đổi chữ s[j]"]
    B --> C["Tính lại bad[j-1], bad[j]<br/>cập nhật BIT theo độ chênh"]
    Q -- "2: hỏi [l, r]" --> D["Trả về prefix(r) - prefix(l)<br/>(tổng bad[l..r-1])"]
```

### Các bước giải

1. Dựng `bad[i]` cho `0 ≤ i < n - 1` và nạp vào cây Fenwick.
2. Truy vấn đổi `j`: lưu giá trị cũ của `bad[j-1]` và `bad[j]` (nếu tồn tại), đổi chữ, tính lại, cập nhật cây bằng độ chênh.
3. Truy vấn hỏi `[l, r]`: trả về tổng `bad[l..r-1]` (bằng `0` khi `l = r`).
4. Gom các đáp án loại 2 theo thứ tự.

### Độ phức tạp

- **Thời gian:** O((n + q) log n).
- **Bộ nhớ:** O(n) cho cây và mảng ký tự.

### Sau bài này bạn nên biết

- Nhiều câu hỏi về chuỗi "xen kẽ", "khối", "đoạn đồng nhất" quy về **đếm cặp kề nhau bằng nhau**.
- Khi một thao tác chỉ làm thay đổi vài phần tử của mảng chỉ thị, cập nhật **theo độ chênh** thay vì dựng lại.
- Cẩn thận biên: `bad` chỉ có `n - 1` phần tử; `j - 1` có thể âm, `j` có thể là vị trí cuối.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): cấu trúc Fenwick/cây phân đoạn nền tảng.
- [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758): biến thể tĩnh, đổi thay vì xóa.
- [2213. Longest Substring of One Repeating Character](#p2213): cập nhật ký tự và hỏi về khối, cần cây phân đoạn lưu nhiều thông tin hơn.

### Bài liên quan (cùng tag)

- [1505. Minimum Possible Integer After at Most K Adjacent Swaps On Digits](11-tham-lam.md#p1505) (Segment Tree, String)
- [2213. Longest Substring of One Repeating Character](#p2213) (Segment Tree, String)
- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Segment Tree, String)
- [3292. Minimum Number of Valid Strings to Form Target II](04-xu-ly-chuoi.md#p3292) (Segment Tree, String)
- [3501. Maximize Active Section with Trade II](#p3501) (Segment Tree, String)
- [3841. Palindromic Path Queries in a Tree](13-cay-nhi-phan.md#p3841) (Segment Tree, String)

---

## <a id="p3862"></a>3862. Find the Smallest Balanced Index

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-smallest-balanced-index/) · [Lời giải 4 ngôn ngữ](../../medium/3862-find-the-smallest-balanced-index/) · **[▶ Xem hoạt hình](../../medium/3862-find-the-smallest-balanced-index/animation.html)**

### Bài toán hỏi gì

Một chỉ số là "cân bằng" khi tổng các phần tử bên trái nó bằng tích các phần tử bên phải nó (bên trái rỗng có tổng 0, bên phải rỗng có tích 1). Trả về chỉ số cân bằng nhỏ nhất, hoặc `-1`. Mọi phần tử đều dương.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestBalancedIndex(nums: int[]) → int`

```text
nums = [2, 1, 2]
→ 1

nums = [2, 8, 2, 2, 5]
→ 2

nums = [1]
→ -1
```

### Giải thích ví dụ

Tại chỉ số 1, tổng bên trái là 2 và tích bên phải cũng là 2, nên cân bằng. Tại chỉ số 0, tổng bên trái là 0 trong khi tích bên phải là `1 * 2 = 2`, không bằng nhau. Vậy chỉ số nhỏ nhất là 1.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi chỉ số, tính lại tổng trái và tích phải: O(n²).
- **Mẫu quen thuộc:** đại lượng "bên trái" và "bên phải" của mỗi chỉ số được tính trước bằng **tiền tố** và **hậu tố**. Tổng trái tăng dần khi đi từ trái; tích phải tính trước từ phải sang.
- **Vấn đề thật sự là độ lớn:** tích của tới 10^5 số cỡ 10^9 là một số khổng lồ, tràn mọi kiểu số nguyên.
- **Câu hỏi mở khóa:** ta có cần biết tích chính xác không? Tổng trái không bao giờ vượt `10^5 · 10^9 = 10^14`. Một tích lớn hơn ngưỡng đó **không thể** bằng tổng trái. Vậy chỉ cần biết tích chính xác khi nó nhỏ, còn lớn thì chỉ cần biết "lớn quá".
- **Kẹp giá trị (clamp):** chọn `CAP = 10^15`; khi tích sắp vượt `CAP` thì lưu `CAP + 1`. Vì mọi phần tử ≥ 1, tích hậu tố chỉ tăng khi đi sang trái, nên một khi đã "quá lớn" thì mọi chỉ số bên trái cũng vậy. Kiểm tra `suffix > CAP / nums[i]` **trước khi nhân** để tránh tràn số (C#) và mất chính xác (JavaScript, giới hạn 2^53).

### Kiến thức cần có trước

- Mảng tiền tố và hậu tố, như [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).
- Bài chỉ số cân bằng theo tổng: [724. Find Pivot Index](#p0724).
- Giới hạn số nguyên: 64-bit trong C#, số an toàn 2^53 trong JavaScript.

### Ý tưởng và sơ đồ

Với `nums = [2, 8, 2, 2, 5]`: tích hậu tố `suffix[i+1]` (tích các phần tử sau `i`) và tổng trái tại mỗi chỉ số.

```mermaid
flowchart LR
    I0["i = 0<br/>trái 0, phải 160"] --> I1["i = 1<br/>trái 2, phải 20"]
    I1 --> I2["i = 2<br/>trái 10, phải 10"]
    I2 --> R(["Bằng nhau: trả về 2"])
```

Cách tính tích hậu tố có kẹp:

```mermaid
flowchart TD
    S["suffix[n] = 1, i = n - 1"] --> Q{"suffix[i+1] > CAP / nums[i]?"}
    Q -- "Có" --> C["suffix[i] = CAP + 1<br/>(quá lớn, không thể khớp)"]
    Q -- "Không" --> M["suffix[i] = suffix[i+1] · nums[i]"]
    C --> N["i = i - 1"]
    M --> N
    N --> S2{"i >= 0?"}
    S2 -- "Có" --> Q
    S2 -- "Không" --> D(["Xong, quét tổng trái từ đầu"])
```

### Các bước giải

1. Tính `suffix[i]` từ phải sang trái, kẹp ở `CAP + 1` khi sắp vượt `CAP`.
2. `left = 0`; duyệt `i` từ 0: nếu `left == suffix[i + 1]` thì trả về `i`; ngược lại `left += nums[i]`.
3. Không tìm thấy thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng hậu tố.

### Sau bài này bạn nên biết

- Khi một đại lượng có thể bùng nổ, hỏi "ta có cần giá trị chính xác không?". Thường chỉ cần biết nó vượt một ngưỡng nào đó.
- Kẹp giá trị chỉ đúng khi đại lượng **đơn điệu** theo hướng duyệt; ở đây nhờ mọi phần tử ≥ 1.
- Luôn kiểm tra tràn số **trước** phép nhân bằng phép chia ngược, không phải sau.
- Chú ý quy ước rỗng: tổng rỗng là 0, tích rỗng là 1; mảng một phần tử cho `0 ≠ 1` nên trả về `-1`.

### Bài nâng cao gợi ý

- [724. Find Pivot Index](#p0724): chỉ số cân bằng với tổng hai phía, bản cơ bản của bài này.
- [1991. Find the Middle Index in Array](#p1991): cùng ý tưởng tổng trái bằng tổng phải.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): kết hợp tích tiền tố và tích hậu tố.
- [2270. Number of Ways to Split Array](#p2270): so sánh tổng tiền tố với tổng hậu tố, chú ý tràn số.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p3903"></a>3903. Smallest Stable Index I

**Độ khó:** Dễ · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-stable-index-i/) · [Lời giải 4 ngôn ngữ](../../easy/3903-smallest-stable-index-i/) · **[▶ Xem hoạt hình](../../easy/3903-smallest-stable-index-i/animation.html)**

### Bài toán hỏi gì

Với mỗi chỉ số `i`, lấy giá trị lớn nhất của đoạn từ đầu mảng đến `i` trừ đi giá trị nhỏ nhất của đoạn từ `i` đến cuối mảng. Tìm chỉ số đầu tiên mà hiệu này không vượt quá `k`, nếu không có thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `firstStableIndex(nums: int[], k: int) → int`

```text
nums = [5, 0, 1, 4], k = 3
→ 3

nums = [3, 2, 1], k = 1
→ -1

nums = [0], k = 0
→ 0
```

### Giải thích ví dụ

Với các chỉ số 0, 1, 2, giá trị lớn nhất từ đầu đều là 5, còn giá trị nhỏ nhất đến cuối là 0, 0, 1, nên hiệu là 5, 5, 4, đều vượt `k = 3`. Tại chỉ số 3, hiệu là `5 - 4 = 1`, đạt, nên đáp án là 3.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `0 ≤ nums[i] ≤ 10⁹`
- `0 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, quét lại cả phần bên trái để tìm max và cả phần bên phải để tìm min. Mỗi chỉ số tốn O(n), tổng O(n²). Với n ≤ 100 thì vẫn chạy được, nhưng đây là dịp tốt để học cách làm chuẩn.
- **Câu hỏi mở khóa:** khi `i` dịch sang phải một bước, max của tiền tố thay đổi thế nào? Nó chỉ có thể giữ nguyên hoặc tăng lên bằng `nums[i]`. Vậy ta **mang theo** max khi đi, không cần quét lại.
- Min của hậu tố thì "đi ngược chiều": nó dễ tính khi đi từ phải sang trái. Ta tính trước toàn bộ `suffixMin[i]` bằng một lượt quét ngược, rồi lượt quét xuôi chỉ việc tra.
- Đây là mẫu **tiền tố / hậu tố**: mọi đại lượng kiểu "max/min/tổng của mọi thứ bên trái (hoặc bên phải)" đều tính được trong O(n) cho tất cả các vị trí.

### Kiến thức cần có trước

- Mảng, vòng lặp xuôi và ngược.
- Ý tưởng mảng tiền tố (prefix): [42. Trapping Rain Water](02-hai-con-tro.md#p0042) dùng đúng cặp "max bên trái, max bên phải".

### Ý tưởng và sơ đồ

Với `nums = [5, 0, 1, 4]`, `k = 3`:

```mermaid
flowchart LR
    A["i = 0<br/>max trái 5, min phải 0<br/>hiệu 5 > 3"] --> B["i = 1<br/>5 - 0 = 5 > 3"]
    B --> C["i = 2<br/>5 - 1 = 4 > 3"]
    C --> D["i = 3<br/>5 - 4 = 1 ≤ 3"]
    D --> R(["Trả về 3"])
```

Hai lượt quét chạy theo hai chiều ngược nhau:

```mermaid
flowchart TD
    S["Mảng nums"] --> P1["Lượt 1: phải → trái<br/>suffixMin[i] = min(nums[i], suffixMin[i+1])"]
    P1 --> P2["Lượt 2: trái → phải<br/>prefixMax = max(prefixMax, nums[i])"]
    P2 --> Q{"prefixMax - suffixMin[i] ≤ k?"}
    Q -- "Có" --> R(["Trả về i"])
    Q -- "Không" --> P2
```

### Các bước giải

1. Quét từ phải sang trái, lưu `suffixMin[i]` là giá trị nhỏ nhất của `nums[i..n-1]`.
2. Quét từ trái sang phải, giữ `prefixMax` là giá trị lớn nhất của `nums[0..i]`.
3. Gặp chỉ số đầu tiên có `prefixMax - suffixMin[i] ≤ k` thì trả về nó.
4. Hết vòng lặp mà không gặp thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét.
- **Bộ nhớ:** O(n) cho mảng `suffixMin`.

### Sau bài này bạn nên biết

- Max/min của tiền tố và hậu tố là công cụ cơ bản để trả lời "so với mọi thứ bên trái/bên phải" trong O(1) mỗi vị trí.
- Đại lượng tiền tố tính "trong lúc đi", đại lượng hậu tố tính trước bằng lượt ngược.
- Chú ý cả hai đoạn đều **chứa** `nums[i]`, nên hiệu luôn ≥ 0.
- Bài phiên bản lớn hơn [3904. Smallest Stable Index II](#p3904) dùng y hệt lời giải này, vì nó vốn đã O(n).

### Bài nâng cao gợi ý

- [3904. Smallest Stable Index II](#p3904): cùng bài với n tới 10^5, buộc phải dùng cách O(n).
- [915. Partition Array into Disjoint Intervals](#p0915): so max bên trái với min bên phải để tìm điểm cắt.
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): đếm các điểm cắt mà max bên trái không vượt min bên phải.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): kết hợp max tiền tố và max hậu tố để tính lượng nước.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p3904"></a>3904. Smallest Stable Index II

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-stable-index-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3904-smallest-stable-index-ii/) · **[▶ Xem hoạt hình](../../medium/3904-smallest-stable-index-ii/animation.html)**

### Bài toán hỏi gì

Giống hệt [3903. Smallest Stable Index I](#p3903) nhưng mảng dài tới 10^5 phần tử: với mỗi chỉ số `i`, lấy max của `nums[0..i]` trừ min của `nums[i..n-1]`, tìm chỉ số nhỏ nhất có hiệu không vượt quá `k`, hoặc `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `firstStableIndex(nums: int[], k: int) → int`

```text
nums = [5, 0, 1, 4], k = 3
→ 3

nums = [3, 2, 1], k = 1
→ -1

nums = [0], k = 0
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, dãy `[3, 2, 1]` có giá trị lớn nhất từ đầu luôn là 3 và giá trị nhỏ nhất đến cuối luôn là 1. Hiệu ở mọi chỉ số đều là 2, vượt `k = 1`, nên trả về -1.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`
- `0 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ O(n²)** (quét lại hai phía cho mỗi `i`) giờ cần khoảng 10^10 phép tính, quá chậm.
- **Quan sát:** khi đi từ trái sang phải, max của tiền tố chỉ tăng hoặc giữ nguyên, nên cập nhật được trong O(1). Min của hậu tố thì dễ cập nhật khi đi từ phải sang trái, nên ta tính trước cho mọi vị trí.
- Vậy chỉ cần hai lượt quét, mỗi lượt O(n). Đây là ví dụ điển hình cho việc "phiên bản II" của một bài Easy chỉ khác ở giới hạn, và lời giải tiền tố/hậu tố đã đủ cho cả hai.
- Một câu hỏi tự nhiên: có thể dừng sớm hoặc tìm nhị phân không? Hiệu `prefixMax - suffixMin[i]` **không đơn điệu** theo `i` (max trái tăng, min phải cũng tăng), nên không tìm nhị phân được; nhưng quét tuyến tính đã là tối ưu.

### Kiến thức cần có trước

- Mảng max tiền tố, min hậu tố: [3903. Smallest Stable Index I](#p3903).
- Kỹ năng ước lượng độ phức tạp theo giới hạn đầu vào (n = 10^5 thì cần O(n) hoặc O(n log n)).

### Ý tưởng và sơ đồ

Với `nums = [3, 2, 1]`, `k = 1`: min hậu tố là `[1, 1, 1]`, max tiền tố là `[3, 3, 3]`, hiệu luôn là 2.

```mermaid
flowchart LR
    A["suffixMin = [1, 1, 1]"] --> B["i = 0: 3 - 1 = 2"]
    B --> C["i = 1: 3 - 1 = 2"]
    C --> D["i = 2: 3 - 1 = 2"]
    D --> R(["Không có chỉ số nào ≤ 1<br/>trả về -1"])
```

Vì sao không tìm nhị phân được: cả hai đại lượng cùng tăng theo `i`, hiệu của chúng có thể lên xuống tùy ý.

```mermaid
flowchart TD
    I["i tăng"] --> M["prefixMax không giảm"]
    I --> N["suffixMin không giảm"]
    M --> H{"Hiệu = prefixMax - suffixMin"}
    N --> H
    H --> X["Có thể tăng hoặc giảm<br/>không đơn điệu"]
    X --> L["Quét tuyến tính O(n)"]
```

### Các bước giải

1. Lượt ngược: `suffixMin[i] = min(nums[i], suffixMin[i+1])`.
2. Lượt xuôi: cập nhật `prefixMax`, kiểm tra `prefixMax - suffixMin[i] ≤ k`.
3. Trả về chỉ số đầu tiên thỏa, hoặc `-1`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho `suffixMin` (có thể bỏ nếu chấp nhận dùng thêm cấu trúc khác, nhưng không cần).

### Sau bài này bạn nên biết

- Đọc giới hạn trước khi chọn thuật toán: cùng một đề, n = 100 cho phép O(n²), n = 10^5 thì không.
- Trước khi nghĩ tới tìm nhị phân, hãy kiểm tra đại lượng có đơn điệu không.
- Giá trị tới 10^9 nên hiệu vẫn nằm trong `int`, nhưng trong C# so sánh qua `long` cho an toàn là thói quen tốt.

### Bài nâng cao gợi ý

- [768. Max Chunks To Make Sorted II](07-ngan-xep.md#p0768): max tiền tố so với min hậu tố khi có giá trị trùng.
- [2909. Minimum Sum of Mountain Triplets II](#p2909): min tiền tố và min hậu tố để chọn bộ ba tốt nhất.
- [2420. Find All Good Indices](10-quy-hoach-dong.md#p2420): tiền tố/hậu tố của độ dài đoạn đơn điệu.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p3943"></a>3943. Number of Pairs After Increment

**Độ khó:** Khó · **Tag:** Array, Hash Table, Divide and Conquer, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-pairs-after-increment/) · [Lời giải 4 ngôn ngữ](../../hard/3943-number-of-pairs-after-increment/) · **[▶ Xem hoạt hình](../../hard/3943-number-of-pairs-after-increment/animation.html)**

### Bài toán hỏi gì

Có mảng `nums1` rất ngắn (tối đa 5 phần tử) và mảng `nums2` dài. Xử lý lần lượt hai loại truy vấn: cộng một giá trị vào mọi phần tử của một đoạn trong `nums2`, hoặc đếm số cặp chỉ số `(j, k)` với `nums1[j] + nums2[k]` bằng một tổng cho trước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfPairs(nums1: int[], nums2: int[], queries: int[][]) → int[]`

```text
nums1 = [1, 2]
nums2 = [3, 4]
queries = [[2, 5], [1, 0, 0, 2], [2, 5]]
→ [2, 1]

nums1 = [1, 1]
nums2 = [2, 2, 3]
queries = [[2, 4], [1, 0, 1, 1], [2, 4]]
→ [2, 6]

nums1 = [2, 5, 8, 4]
nums2 = [1, 3, 8]
queries = [[2, 9], [1, 1, 2, 1], [2, 10]]
→ [1, 0]
```

### Giải thích ví dụ

Lúc đầu, tổng 5 có hai cặp: `1 + 4` và `2 + 3`. Truy vấn `[1, 0, 0, 2]` cộng 2 vào phần tử đầu của `nums2`, biến nó thành `[5, 4]`. Khi đó các tổng là `6, 5, 7, 6`, chỉ còn cặp `1 + 4` bằng 5, nên kết quả là `[2, 1]`.

### Giới hạn

- `1 ≤ nums1.length ≤ 5`
- `1 ≤ nums2.length ≤ 5·10⁴`
- `1 ≤ nums1[i], nums2[i] ≤ 10⁵`
- `1 ≤ queries.length ≤ 5·10⁴`
- `queries[i]` là `[1, x, y, val]` hoặc `[2, tot]`
- `0 ≤ x ≤ y < nums2.length`
- `1 ≤ val ≤ 10⁵`
- `1 ≤ tot ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** cập nhật từng phần tử và đếm bằng cách duyệt cả `nums2` mỗi truy vấn: O(n·q) = 2.5·10^9, quá chậm.
- **Tận dụng `nums1` nhỏ:** truy vấn đếm chỉ là hỏi "trong `nums2` có bao nhiêu phần tử bằng `tot - a`?" cho tối đa 5 giá trị `a` (nhân với số lần `a` xuất hiện). Vậy cần một cấu trúc trên `nums2` hỗ trợ: **cộng trên đoạn** và **đếm số phần tử bằng một giá trị**.
- **Cây phân đoạn không hợp:** thông tin "đếm phần tử bằng x" không gộp được khi cả đoạn bị cộng thêm (mọi khóa đều dịch chuyển).
- **Chia căn (sqrt decomposition):** chia mảng thành các khối khoảng `sqrt(n)` phần tử. Mỗi khối giữ một **giá trị cộng dồn lười** `lazy` và một **bảng băm đếm** các giá trị đã lưu (giá trị thật = giá trị lưu + `lazy`).
  - Cập nhật: khối nằm trọn trong đoạn chỉ cần `lazy += val`, O(1). Tối đa hai khối bị cắt dở thì sửa từng phần tử, chuyển nó từ khóa cũ sang khóa mới trong bảng băm.
  - Đếm giá trị `v`: ở khối `b` tra `v - lazy[b]` trong bảng băm, O(1).
- Giá trị chỉ tăng và có thể vượt 2^31 sau nhiều lần cộng, nên C# dùng `long`.

### Kiến thức cần có trước

- Bảng băm đếm tần suất, và mẹo "đếm cặp có tổng cho trước": [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Ý tưởng cập nhật lười (lazy) trên đoạn.
- Chia căn: chia dữ liệu thành khối để cân bằng chi phí cập nhật và truy vấn.

### Ý tưởng và sơ đồ

Cấu trúc khối và cách xử lý một truy vấn cộng:

```mermaid
flowchart LR
    U["Cộng val vào đoạn x..y"] --> P1["Khối chứa x<br/>(cắt dở): sửa từng phần tử"]
    U --> W["Các khối nằm trọn<br/>bên trong: lazy += val"]
    U --> P2["Khối chứa y<br/>(cắt dở): sửa từng phần tử"]
```

Truy vấn đếm:

```mermaid
flowchart TD
    Q["Đếm với tổng tot"] --> L["Duyệt từng khối b"]
    L --> A["Với mỗi giá trị a khác nhau của nums1<br/>(trọng số w)"]
    A --> F["cộng w x cnt_b[tot - a - lazy_b]"]
    F --> L
    L --> R(["Tổng là đáp án"])
```

Ví dụ 1: `nums1 = [1, 2]`, `nums2 = [3, 4]`. Truy vấn đếm 5: cần phần tử bằng 4 (cho `a = 1`) và bằng 3 (cho `a = 2`), mỗi loại một phần tử, được 2. Sau khi cộng 2 vào `nums2[0]` thì `nums2 = [5, 4]`, chỉ còn phần tử 4 khớp, được 1.

### Các bước giải

1. Chọn kích thước khối `size = max(1, floor(sqrt(n)))`, dựng bảng băm cho từng khối, `lazy = 0`.
2. Gom `nums1` thành các cặp (giá trị, số lần).
3. Truy vấn `[1, x, y, val]`: sửa từng phần tử ở hai khối biên, cộng `lazy` cho các khối ở giữa (nếu `x` và `y` cùng khối thì chỉ sửa từng phần tử).
4. Truy vấn `[2, tot]`: tổng trên các khối và các giá trị `a` của `w(a) · cnt_b(tot - a - lazy_b)`.

### Độ phức tạp

- **Thời gian:** O(n + q·sqrt(n)·d) với `d <= 5` số giá trị khác nhau của `nums1`.
- **Bộ nhớ:** O(n) cho các bảng băm.

### Sau bài này bạn nên biết

- Khi một mảng rất nhỏ, hãy **lặp trên mảng nhỏ** và đặt cấu trúc dữ liệu lên mảng lớn.
- **Chia căn** là lựa chọn tự nhiên cho "cập nhật đoạn + hỏi đếm theo giá trị", những thứ cây phân đoạn khó gộp.
- Mẹo `lazy` của khối: lưu giá trị "tương đối" và dịch khóa tra cứu thay vì dịch toàn bộ dữ liệu.
- Khi xóa khóa có đếm bằng 0 khỏi bảng băm, bảng không phình to vô ích.
- Chú ý tràn số: giá trị có thể tăng tới khoảng 5·10^9.

### Bài nâng cao gợi ý

- [1865. Finding Pairs With a Certain Sum](15-thiet-ke-cau-truc-du-lieu.md#p1865): phiên bản đơn giản hơn (cập nhật từng phần tử), cùng ý tưởng lặp trên mảng nhỏ và tra bảng băm của mảng lớn.
- [307. Range Sum Query - Mutable](#p0307): cấu trúc dữ liệu cho cập nhật và truy vấn, có thể giải bằng chia căn.
- [1. Two Sum](01-mang-va-bang-bam.md#p0001): nền tảng của việc đếm cặp có tổng cho trước bằng bảng băm.

### Bài liên quan (cùng tag)

- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Divide and Conquer, Hash Table)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Divide and Conquer, Hash Table)
- [3636. Threshold Majority Queries](15-thiet-ke-cau-truc-du-lieu.md#p3636) (Array, Counting, Divide and Conquer, Hash Table)
- [3737. Count Subarrays With Majority Element I](#p3737) (Array, Counting, Divide and Conquer, Hash Table)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105) (Array, Divide and Conquer, Hash Table)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](13-cay-nhi-phan.md#p0106) (Array, Divide and Conquer, Hash Table)

---

## <a id="p4011"></a>4011. Count Subarrays With Even Odd Ratio I

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/) · [Lời giải 4 ngôn ngữ](../../medium/4011-count-subarrays-with-even-odd-ratio-i/) · **[▶ Xem hoạt hình](../../medium/4011-count-subarrays-with-even-odd-ratio-i/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con có chứa ít nhất một số lẻ và có tỉ lệ (số phần tử chẵn) / (số phần tử lẻ) không vượt quá `a / b`, so sánh chính xác như phân số.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countRatioSubarrays(nums: int[], a: int, b: int) → int`

```text
nums = [1, 2, 1, 2], a = 3, b = 2
→ 7

nums = [2, 2, 1], a = 2, b = 1
→ 3

nums = [2, 2, 2], a = 1, b = 1
→ 0
```

### Giải thích ví dụ

Mảng có 10 mảng con. Hai mảng con `[2]` không có số lẻ nên bị loại. Mảng con `[2, 1, 2]` có tỉ lệ `2 / 1 = 2`, lớn hơn `3 / 2`, cũng bị loại. Bảy mảng con còn lại đều có tỉ lệ 0, `1 / 2` hoặc 1 nên được tính.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ 1000`
- `1 ≤ a, b ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi mảng con, đếm chẵn/lẻ tăng dần khi mở rộng đầu phải, so sánh phân số. Với `n ≤ 1000` cách này O(n^2) là chạy được, nhưng ta muốn hiểu cấu trúc thật của bài (bản II có `n` tới `10^5`).
- **Khử phân số:** với `x` số chẵn và `y > 0` số lẻ, `x / y ≤ a / b` tương đương `b · x - a · y ≤ 0` (nhân hai vế với `b · y > 0`). Không còn số thực, không lo sai số.
- **Biến điều kiện thành tổng:** `b · x - a · y` chính là tổng của mảng con nếu gán cho mỗi phần tử chẵn trọng số `+b`, mỗi phần tử lẻ trọng số `-a`.
- **Điều kiện "có số lẻ" tự biến mất:** mảng con toàn chẵn có tổng `b · x > 0`, nên không bao giờ thỏa "tổng ≤ 0".
- **Tổng đoạn con ⇒ tổng tiền tố:** đoạn `(i, j]` hợp lệ khi `P[j] - P[i] ≤ 0`, tức `P[i] ≥ P[j]` với `i < j`. Bài toán trở thành **đếm cặp "nghịch thế không chặt"** trên mảng tiền tố: duyệt `j`, hỏi "bao nhiêu tiền tố trước đó ≥ P[j]?" bằng cây Fenwick (BIT) trên thứ hạng đã nén.

### Kiến thức cần có trước

- Tổng tiền tố cho tổng đoạn con: [560. Subarray Sum Equals K](#p0560).
- Đổi điều kiện tỉ lệ thành tổng có trọng số ±: [525. Contiguous Array](#p0525).
- Cây Fenwick và nén tọa độ: [315. Count of Smaller Numbers After Self](#p0315).

### Ý tưởng và sơ đồ

Chuỗi biến đổi điều kiện:

```mermaid
flowchart LR
    A["x / y ≤ a / b, y > 0"] --> B["b·x - a·y ≤ 0"]
    B --> C["Chẵn: +b, lẻ: -a<br/>tổng đoạn ≤ 0"]
    C --> D["P[j] ≤ P[i] với i < j"]
    D --> E(["Đếm cặp bằng BIT"])
```

Ví dụ `nums = [1,2,1,2]`, `a = 3`, `b = 2`: trọng số `[-3, +2, -3, +2]`, tiền tố `P = [0, -3, -1, -4, -2]`.

```mermaid
flowchart TD
    J1["j = 1, P = -3<br/>trước đó ≥ -3: {0} → 1"] --> J2["j = 2, P = -1<br/>trước đó ≥ -1: {0} → 1"]
    J2 --> J3["j = 3, P = -4<br/>trước đó ≥ -4: {0, -3, -1} → 3"]
    J3 --> J4["j = 4, P = -2<br/>trước đó ≥ -2: {0, -1} → 2"]
    J4 --> R(["Tổng 1 + 1 + 3 + 2 = 7"])
```

### Các bước giải

1. Dựng tiền tố `P[0..n]` với trọng số `+b` cho số chẵn, `-a` cho số lẻ.
2. Nén các giá trị tiền tố khác nhau thành thứ hạng.
3. Duyệt `P[j]` theo thứ tự: cộng vào đáp án (số đã chèn) trừ (số đã chèn nhỏ hơn hẳn `P[j]`), rồi chèn `P[j]` vào BIT.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và các thao tác BIT.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- So sánh tỉ lệ ⇒ nhân chéo để khử phân số (khi mẫu dương).
- "Tỉ lệ giữa hai loại phần tử trong đoạn" ⇒ gán trọng số cho từng loại và xét tổng đoạn.
- "Tổng đoạn ≤ 0" ⇒ cặp tiền tố có thứ tự ⇒ đếm nghịch thế bằng BIT hoặc merge sort.
- Cẩn thận dấu bằng: ở đây cần `P[i] ≥ P[j]` (có bằng), nên đếm "đã chèn trừ số nhỏ hơn hẳn".

### Bài nâng cao gợi ý

- [4013. Count Subarrays With Even Odd Ratio II](#p4013): cùng bài với `n` tới `10^5` và giá trị lớn, buộc phải dùng cách O(n log n) và số 64 bit.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp `i < j` thỏa một bất đẳng thức, bằng merge sort hoặc BIT.
- [327. Count of Range Sum](#p0327): đếm đoạn con có tổng trong một khoảng, tổng quát hơn "≤ 0".

### Bài liên quan (cùng tag)

- [4013. Count Subarrays With Even Odd Ratio II](#p4013) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Prefix Sum, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [2179. Count Good Triplets in an Array](#p2179) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)

---

## <a id="p4013"></a>4013. Count Subarrays With Even Odd Ratio II

**Độ khó:** Khó · **Tag:** Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/) · [Lời giải 4 ngôn ngữ](../../hard/4013-count-subarrays-with-even-odd-ratio-ii/) · **[▶ Xem hoạt hình](../../hard/4013-count-subarrays-with-even-odd-ratio-ii/animation.html)**

### Bài toán hỏi gì

Giống [4011. Count Subarrays With Even Odd Ratio I](#p4011): đếm số mảng con có ít nhất một số lẻ và tỉ lệ (số chẵn) / (số lẻ) không vượt quá `a / b`. Khác biệt là mảng dài tới `10^5` phần tử, còn `a`, `b` tới `10^9`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countRatioSubarrays(nums: int[], a: int, b: int) → int`

```text
nums = [1, 2, 1, 2], a = 3, b = 2
→ 7

nums = [2, 2, 1], a = 2, b = 1
→ 3

nums = [2, 2, 2], a = 1, b = 1
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, tỉ lệ cho phép là `2 / 1 = 2`. Ba mảng con có chứa số lẻ là `[1]`, `[2, 1]` và `[2, 2, 1]`, với tỉ lệ `0`, `1` và `2`, đều không vượt quá 2. Các mảng con `[2]`, `[2]`, `[2, 2]` không có số lẻ nên không được tính.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ a, b ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** O(n^2) mảng con là `5 · 10^9` phép, không thể chạy kịp. Cần cấu trúc.
- **Khử phân số và đổi thành tổng:** `x / y ≤ a / b` với `y > 0` ⇔ `b · x - a · y ≤ 0`. Gán số chẵn trọng số `+b`, số lẻ `-a`, điều kiện là tổng đoạn `≤ 0`. Mảng con toàn chẵn có tổng dương nên tự bị loại, không cần xử lý riêng "có ít nhất một số lẻ".
- **Đoạn con ⇒ cặp tiền tố:** đoạn `(i, j]` hợp lệ ⇔ `P[i] ≥ P[j]`. Bài toán thành đếm cặp có thứ tự giữa các tiền tố, kinh điển cho cây Fenwick (hoặc merge sort).
- **Những gì bản II đòi hỏi thêm:**
  - Giá trị tiền tố tới khoảng `10^5 · 10^9 = 10^14` về trị tuyệt đối ⇒ không thể làm mảng đếm trực tiếp theo giá trị; phải **nén tọa độ** (sắp xếp các giá trị khác nhau, dùng thứ hạng).
  - Số tiền tố là `10^14` ⇒ cần kiểu 64 bit (trong JS, số thực vẫn biểu diễn chính xác vì nhỏ hơn `2^53`).
  - Đáp án có thể tới `n(n+1)/2 ≈ 5 · 10^9` > `2^31` ⇒ trả về `long`.
- Lưu ý: `a` lớn cùng một số lẻ có thể "gánh" rất nhiều số chẵn; công thức tổng xử lý tự nhiên, không cần suy luận đặc biệt.

### Kiến thức cần có trước

- Lời giải bản I: [4011. Count Subarrays With Even Odd Ratio I](#p4011).
- Cây Fenwick, nén tọa độ: [315. Count of Smaller Numbers After Self](#p0315).
- Tổng tiền tố: [560. Subarray Sum Equals K](#p0560).

### Ý tưởng và sơ đồ

Luồng xử lý chính và các điểm cần số 64 bit:

```mermaid
flowchart TD
    A["Trọng số: chẵn +b, lẻ -a<br/>(tới 10^9)"] --> B["Tiền tố P[0..n]<br/>tới 10^14: cần 64 bit"]
    B --> C["Nén: sắp xếp giá trị khác nhau<br/>P → thứ hạng 0..m-1"]
    C --> D["Duyệt j: đếm i < j với P[i] ≥ P[j]<br/>bằng BIT"]
    D --> E(["Đáp án tới 5·10^9: trả về long"])
```

Một bước của vòng lặp BIT:

```mermaid
flowchart LR
    S["P[j], thứ hạng r"] --> L["less = BIT.sum(hạng < r)"]
    L --> T["ans += đã chèn - less"]
    T --> I["BIT.add(r, 1)<br/>đã chèn += 1"]
```

Ví dụ `nums = [2,2,1]`, `a = 2`, `b = 1`: trọng số `[+1, +1, -2]`, tiền tố `[0, 1, 2, 0]`. Chỉ `j = 3` (P = 0) có các tiền tố trước đó ≥ 0 là `{0, 1, 2}`, cho 3 mảng con hợp lệ.

### Các bước giải

1. Tính tiền tố 64 bit với trọng số `+b` / `-a`.
2. Nén giá trị tiền tố thành thứ hạng.
3. Với mỗi tiền tố theo thứ tự: cộng (số đã chèn − số đã chèn có hạng nhỏ hơn) vào đáp án, rồi chèn nó vào BIT.
4. Trả về đáp án kiểu `long`.

### Độ phức tạp

- **Thời gian:** O(n log n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi ràng buộc tăng từ `10^3` lên `10^5`, hãy tìm phép biến đổi đưa bài về một bài kinh điển có lời giải O(n log n).
- Giá trị lớn nhưng số lượng ít ⇒ nén tọa độ trước khi dùng BIT.
- Ước lượng độ lớn của **cả** giá trị trung gian lẫn đáp án để chọn kiểu dữ liệu.
- Có thể thay BIT bằng merge sort đếm nghịch thế, cùng độ phức tạp.

### Bài nâng cao gợi ý

- [327. Count of Range Sum](#p0327): đếm đoạn con có tổng nằm trong `[lower, upper]`, cần hai lần truy vấn BIT.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp với bất đẳng thức có hệ số, luyện merge sort đếm.
- [315. Count of Smaller Numbers After Self](#p0315): bài nền của mẫu "duyệt và hỏi BIT".

### Bài liên quan (cùng tag)

- [4011. Count Subarrays With Even Odd Ratio I](#p4011) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Prefix Sum, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)
- [2179. Count Good Triplets in an Array](#p2179) (Array, Binary Indexed Tree, Divide and Conquer, Merge Sort, Segment Tree)

---

## <a id="p4017"></a>4017. Peaks in Array II

**Độ khó:** Khó · **Tag:** Array, Divide and Conquer, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/peaks-in-array-ii/) · [Lời giải 4 ngôn ngữ](../../hard/4017-peaks-in-array-ii/) · **[▶ Xem hoạt hình](../../hard/4017-peaks-in-array-ii/animation.html)**

### Bài toán hỏi gì

Có mảng `nums` với hai loại truy vấn: cập nhật một phần tử, và hỏi trong đoạn `[l, r]` có bao nhiêu mảng con (dài ít nhất 3) chứa một chỉ số **nằm hẳn bên trong** lớn hơn cả hai hàng xóm của nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countOfPeaks(nums: int[], queries: int[][]) → int[]`

```text
nums = [1, 3, 2, 4], queries = [[1, 0, 3], [2, 1, 1], [1, 0, 3]]
→ [2, 0]

nums = [9, 8, 9, 8], queries = [[1, 1, 3], [2, 2, 1], [1, 0, 2]]
→ [1, 0]

nums = [3, 6, 2, 7, 1], queries = [[1, 1, 3], [2, 3, 0], [1, 0, 4]]
→ [0, 3]
```

### Giải thích ví dụ

Số `3` ở chỉ số 1 lớn hơn cả `1` và `2`. Trong đoạn `[0, 3]`, hai mảng con `[1, 3, 2]` và `[1, 3, 2, 4]` chứa nó nằm hẳn bên trong; còn `[3, 2, 4]` có `3` ở mép nên không tính. Sau khi đổi `nums[1]` thành 1, mảng là `[1, 1, 2, 4]`, không còn đỉnh nào nên kết quả là 0.

### Giới hạn

- `3 ≤ n = nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i] = [1, l_i, r_i]` hoặc `queries[i] = [2, index_i, val_i]`
- `0 ≤ l_i < r_i ≤ n - 1`
- `0 ≤ index_i ≤ n - 1`
- `0 ≤ val_i ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn duyệt mọi cặp `(i, j)` trong đoạn: O(n²) mỗi lần, quá chậm với 10^5 truy vấn.
- **Đổi góc nhìn:** đánh dấu vị trí `k` là "đỉnh" nếu `nums[k]` lớn hơn hai hàng xóm. Mảng con `[i, j]` hợp lệ khi có đỉnh `k` với `i < k < j`. Đỉnh ở đúng `l` hoặc `r` không bao giờ nằm hẳn bên trong mảng con của `[l, r]`, nên dùng luôn dấu đỉnh toàn cục, không cần cắt.
- **Câu hỏi then chốt:** đếm cặp `(i, j)` tốt có **gộp được** từ hai nửa không? Cặp nằm trong một nửa đã đếm sẵn. Cặp "vắt qua" (i ở nửa trái A, j ở nửa phải B) chỉ **xấu** khi không có đỉnh trong `(i, cuối A]` và không có đỉnh trong `[đầu B, j)`. Các `i` xấu là từ đỉnh cuối của A trở đi (cả A nếu A không có đỉnh); các `j` xấu là từ đầu B tới đỉnh đầu của B. Vậy số cặp tốt vắt qua = `|A|·|B| - xấuI·xấuJ`.
- Mỗi nút cây phân đoạn chỉ cần lưu: số cặp tốt, đỉnh đầu, đỉnh cuối. Cập nhật một phần tử chỉ đổi trạng thái đỉnh của 3 vị trí `index-1, index, index+1`.

### Kiến thức cần có trước

- Cây phân đoạn với cập nhật điểm và truy vấn đoạn: [307. Range Sum Query - Mutable](#p0307).
- Kỹ thuật "đếm phần bù": tổng số cặp trừ số cặp xấu.
- Bài phiên bản trước: [3187. Peaks in Array](#p3187).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, 2, 4]`: chỉ vị trí 1 là đỉnh. Truy vấn `[0, 3]`, chia A = `[0, 1]`, B = `[2, 3]`:

```mermaid
flowchart TD
    A["A = [0..1], đỉnh cuối = 1<br/>cặp tốt bên trong = 0"] --> M["Gộp"]
    B["B = [2..3], không đỉnh<br/>cặp tốt bên trong = 0"] --> M
    M --> X["|A|·|B| = 4<br/>xấuI = 1 (chỉ i = 1)<br/>xấuJ = 2 (cả B)"]
    X --> R(["4 - 1·2 = 2 cặp tốt"])
```

Hai cặp tốt là `[0..2]` và `[0..3]`, đều chứa đỉnh 1 ở bên trong.

```mermaid
flowchart LR
    U["cập nhật nums[x]"] --> P1["làm mới lá x-1"]
    U --> P2["làm mới lá x"]
    U --> P3["làm mới lá x+1"]
    P1 --> G["gộp lại theo đường lên gốc"]
    P2 --> G
    P3 --> G
```

### Các bước giải

1. Xây cây phân đoạn; lá `i` lưu `(0, i, i)` nếu `i` là đỉnh, ngược lại `(0, -1, -1)`.
2. Nút cha = gộp hai con bằng công thức vắt qua; đỉnh đầu lấy từ trái nếu có, đỉnh cuối lấy từ phải nếu có.
3. Truy vấn loại 1: gộp các nút phủ `[l, r]` theo thứ tự trái sang phải, trả về số cặp tốt.
4. Truy vấn loại 2: gán giá trị mới, làm mới ba lá lân cận.

### Độ phức tạp

- **Thời gian:** O((n + q) log n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Muốn dùng cây phân đoạn, hãy hỏi: thông tin của đoạn có gộp được từ hai nửa với **ít trạng thái** không? Ở đây chỉ cần đỉnh đầu, đỉnh cuối và độ dài.
- Đếm cặp vắt qua bằng phần bù thường gọn hơn đếm trực tiếp.
- Cập nhật một phần tử có thể ảnh hưởng tới thuộc tính của hàng xóm: nhớ làm mới cả chúng.
- Kết quả có thể vượt 32 bit (cỡ n²/2), dùng `long`.

### Bài nâng cao gợi ý

- [3187. Peaks in Array](#p3187): đếm số đỉnh trong đoạn có cập nhật, bước đệm của bài này.
- [307. Range Sum Query - Mutable](#p0307): cây phân đoạn cơ bản.
- [162. Find Peak Element](08-tim-kiem-nhi-phan.md#p0162): khái niệm đỉnh trong mảng.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Divide and Conquer, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Divide and Conquer, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Divide and Conquer, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Divide and Conquer, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Divide and Conquer, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Divide and Conquer, Segment Tree)

---

## <a id="p4033"></a>4033. Valid K-Unique Subarrays I

**Độ khó:** Khó · **Tag:** Array, Hash Table, Bit Manipulation, Binary Indexed Tree, Segment Tree, Sliding Window, Hash Function, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-k-unique-subarrays-i/) · [Lời giải 4 ngôn ngữ](../../hard/4033-valid-k-unique-subarrays-i/) · **[▶ Xem hoạt hình](../../hard/4033-valid-k-unique-subarrays-i/animation.html)**

### Bài toán hỏi gì

Cho một mảng và nhiều truy vấn đoạn `[l, r]`. Với mỗi đoạn, kiểm tra hai điều cùng lúc: đoạn có **đúng `k` giá trị khác nhau**, và **mọi giá trị** trong đoạn xuất hiện một số **chẵn** lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validSubarrays(nums: int[], k: int, queries: int[][]) → bool[]`

```text
nums = [1, 2, 2, 1], k = 2, queries = [[0, 1], [0, 3], [1, 2]]
→ [false, true, false]

nums = [3, 3, 3], k = 1, queries = [[1, 2], [0, 2]]
→ [true, false]

nums = [1, 1], k = 1, queries = [[0, 1]]
→ [true]
```

### Giải thích ví dụ

Đoạn `[0, 1]` là `1, 2`: đủ 2 giá trị khác nhau nhưng mỗi giá trị chỉ xuất hiện 1 lần, là số lẻ. Đoạn `[0, 3]` có hai số 1 và hai số 2 nên thỏa cả hai điều kiện. Đoạn `[1, 2]` là `2, 2`, chỉ có một giá trị trong khi `k = 2`.

### Giới hạn

- `2 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ n`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i] = [l_i, r_i]`
- `0 ≤ l_i < r_i ≤ n - 1`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, đếm tần suất bằng bảng băm. Mỗi truy vấn O(n), tổng O(n·q) = 10^10 khi cả hai bằng 10^5. Quá chậm.
- **Tách điều kiện:** hai yêu cầu độc lập với nhau, nên hãy tìm cho mỗi yêu cầu một công cụ trả lời nhanh, rồi ghép kết quả bằng phép "và".
- **Điều kiện "mọi tần suất chẵn":** chỉ cần **tính chẵn lẻ** của số lần xuất hiện. Chẵn lẻ chính là phép XOR: XOR một nhãn hai lần thì triệt tiêu. Nếu gán cho mỗi giá trị một nhãn 64 bit "ngẫu nhiên", thì XOR của các nhãn trong đoạn bằng 0 khi mọi giá trị xuất hiện chẵn lần (và gần như chắc chắn khác 0 nếu có giá trị lẻ lần). Với tiền tố XOR `pref`, điều kiện thành `pref[l] == pref[r + 1]`: một phép so sánh O(1).
- **Điều kiện "đúng k giá trị khác nhau":** đây là bài kinh điển "đếm số phần tử phân biệt trong đoạn". Mẹo offline: sắp truy vấn theo đầu phải `r`, quét `r` từ trái sang phải, và chỉ giữ dấu `1` tại **lần xuất hiện gần nhất** của mỗi giá trị. Khi đó, số giá trị phân biệt trong `[l, r]` đúng bằng tổng các dấu trong `[l, r]`, tính bằng cây Fenwick (BIT).
- Vì sao mẹo đó đúng: một giá trị có mặt trong `[l, r]` thì lần xuất hiện cuối cùng của nó (tính tới `r`) nằm trong đoạn, và chỉ lần đó mang dấu `1`.

### Kiến thức cần có trước

- Tiền tố XOR và tính chất `a ^ a = 0`, như trong [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915).
- Băm (hashing) và xác suất đụng độ khi dùng nhãn 64 bit.
- Cây Fenwick: cộng điểm và tính tổng tiền tố trong O(log n).
- Xử lý truy vấn **offline**: được phép sắp xếp lại truy vấn rồi trả lời theo thứ tự ban đầu.

### Ý tưởng và sơ đồ

Hai "bộ lọc" chạy song song cho mỗi truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn [l, r]"] --> H{"pref[l] == pref[r+1]?<br/>(mọi tần suất chẵn)"}
    H -- "Không" --> F(["false"])
    H -- "Có" --> D["Đếm phân biệt = tổng BIT trên [l, r]"]
    D --> K{"bằng k?"}
    K -- "Có" --> T(["true"])
    K -- "Không" --> F
```

Quét đầu phải trên `nums = [1, 2, 2, 1]`, dấu `1` luôn nằm ở lần xuất hiện mới nhất:

```mermaid
flowchart LR
    A["r = 0: dấu ở 0<br/>(giá trị 1)"] --> B["r = 1: dấu ở 0, 1"]
    B --> C["r = 2: giá trị 2 lặp<br/>bỏ dấu ở 1, đặt ở 2"]
    C --> D["r = 3: giá trị 1 lặp<br/>bỏ dấu ở 0, đặt ở 3"]
    D --> E["Đoạn [0, 3]: tổng = 2"]
```

Truy vấn `[0, 3]` có 2 giá trị phân biệt và tiền tố XOR ở hai đầu bằng nhau (mỗi giá trị xuất hiện 2 lần), nên đáp án là `true` khi `k = 2`.

### Các bước giải

1. Gán nhãn 64 bit cho mỗi giá trị bằng một hàm trộn số nguyên cố định; tính `pref[i + 1] = pref[i] ^ nhãn(nums[i])`.
2. Sắp chỉ số truy vấn theo `r` tăng dần.
3. Quét `r`: khi thêm vị trí `i`, nếu giá trị đã gặp ở `last`, cộng `-1` tại `last`; đặt `+1` tại `i` và cập nhật `last`.
4. Với truy vấn `[l, r]`: nếu `pref[l] != pref[r + 1]` thì `false`; ngược lại so sánh tổng BIT trên `[l, r]` với `k`.

### Độ phức tạp

- **Thời gian:** O((n + q) log n): sắp xếp truy vấn và mỗi thao tác BIT đều là log.
- **Bộ nhớ:** O(n + q) cho mảng tiền tố, cây Fenwick và đáp án.

### Sau bài này bạn nên biết

- **Chẵn lẻ của tần suất** ⇔ XOR của nhãn ngẫu nhiên. Nhãn phải "ngẫu nhiên", nếu dùng chính giá trị thì `1 ^ 2 ^ 3 = 0` sẽ cho kết quả sai.
- Đếm phân biệt trên đoạn: mẹo "chỉ giữ lần xuất hiện cuối" + BIT + truy vấn offline theo đầu phải.
- Khi một truy vấn có nhiều điều kiện, hãy kiểm tra điều kiện rẻ nhất trước để cắt sớm.
- Băm là lời giải xác suất: xác suất sai với 64 bit cực nhỏ, nhưng nên ghi rõ giả định này.

### Bài nâng cao gợi ý

- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915): tiền tố XOR biểu diễn chẵn lẻ của từng chữ cái bằng bitmask.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](#p1371): cùng ý "tiền tố chẵn lẻ bằng nhau ⇒ đoạn giữa toàn chẵn".
- [2588. Count the Number of Beautiful Subarrays](#p2588): đếm đoạn có XOR bằng 0 bằng bảng băm trên tiền tố.

### Bài liên quan (cùng tag)

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Function, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum, Sliding Window)
- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995) (Array, Bit Manipulation, Prefix Sum, Sliding Window)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Bit Manipulation, Hash Table, Prefix Sum)
- [1248. Count Number of Nice Subarrays](03-cua-so-truot.md#p1248) (Array, Hash Table, Prefix Sum, Sliding Window)
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442) (Array, Bit Manipulation, Hash Table, Prefix Sum)

---

## <a id="p4051"></a>4051. Count Subarrays with Distant Sums

**Độ khó:** Khó · **Tag:** Array, Binary Search, Binary Indexed Tree, Segment Tree, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-distant-sums/) · [Lời giải 4 ngôn ngữ](../../hard/4051-count-subarrays-with-distant-sums/) · **[▶ Xem hoạt hình](../../hard/4051-count-subarrays-with-distant-sums/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con khác rỗng có tổng cách `goal` ít nhất `k` (tức `|tổng - goal| ≥ k`). Mảng có thể chứa số âm và dài tới 10^5.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `distantSubarrays(nums: int[], goal: int, k: int) → int`

```text
nums = [1, 2, 1], goal = 4, k = 1
→ 5

nums = [2, -1, 3], goal = 2, k = 2
→ 2

nums = [-3, 1, 2], goal = 0, k = 3
→ 2
```

### Giải thích ví dụ

Sáu mảng con có tổng là `1, 2, 1, 3, 3, 4`. Chỉ cả mảng có tổng 4, trùng đúng `goal` nên khoảng cách là 0, nhỏ hơn `k = 1`. Năm mảng con còn lại đều cách 4 ít nhất 1.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`
- `-10⁹ ≤ goal ≤ 10⁹`
- `0 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi mảng con, O(n²) = 10^10: quá chậm.
- **Tổng tiền tố:** mảng con `(i, j]` có tổng `P[j] - P[i]`. Bài toán thành đếm cặp `i < j` thỏa một bất đẳng thức giữa hai tiền tố.
- **Tách trị tuyệt đối:** `|P[j] - P[i] - goal| ≥ k` đúng khi
  - `P[j] - P[i] ≥ goal + k`, tức `P[i] ≤ P[j] - (goal + k)`, hoặc
  - `P[j] - P[i] ≤ goal - k`, tức `P[i] ≥ P[j] - (goal - k)`.
  Khi `k > 0` hai trường hợp rời nhau nên cộng được. Khi `k = 0` mọi mảng con đều thỏa: đáp án là `n(n+1)/2` (nếu cộng hai trường hợp, các mảng có tổng đúng bằng `goal` bị đếm hai lần).
- **Vì sao không dùng hai con trỏ?** Có số âm nên dãy tiền tố không đơn điệu; cửa sổ trượt không còn đúng.
- **Câu hỏi còn lại:** khi đứng ở `j`, có bao nhiêu tiền tố *trước đó* nhỏ hơn (hoặc lớn hơn) một ngưỡng? Đó là truy vấn "đếm phần tử ≤ x trong tập đang lớn dần", việc của **cây Fenwick** trên thứ hạng (nén tọa độ).

### Kiến thức cần có trước

- Tổng tiền tố cho mảng con ([560. Subarray Sum Equals K](#p0560)).
- Nén tọa độ và tìm kiếm nhị phân (`bisect`, lower/upper bound).
- Cây Fenwick (BIT): cộng một điểm và đếm tiền tố trong O(log n) ([315. Count of Smaller Numbers After Self](#p0315)).

### Ý tưởng và sơ đồ

Quy trình với mỗi tiền tố `p = P[j]` theo thứ tự:

```mermaid
flowchart TD
    A["Lấy tiền tố p = P[j]"] --> B["Đếm tiền tố đã lưu ≤ p - goal - k<br/>(mảng con có tổng quá lớn)"]
    B --> C["Đếm tiền tố đã lưu ≥ p - goal + k<br/>(mảng con có tổng quá nhỏ)"]
    C --> D["Cộng cả hai vào đáp án"]
    D --> E["Thêm p vào Fenwick"]
    E --> A
```

Ví dụ `nums = [2, -1, 3]`, `goal = 2`, `k = 2`: tiền tố `P = [0, 2, 1, 4]`, cần `P[i] ≤ P[j] - 4` hoặc `P[i] ≥ P[j]`:

```mermaid
flowchart LR
    P0["P = 0: chưa có gì"] --> P1["P = 2: cần ≤ -2 hoặc ≥ 2<br/>trong {0}: 0 cặp"]
    P1 --> P2["P = 1: cần ≤ -3 hoặc ≥ 1<br/>trong {0, 2}: 1 cặp"]
    P2 --> P3["P = 4: cần ≤ 0 hoặc ≥ 4<br/>trong {0, 2, 1}: 1 cặp"]
    P3 --> R(["Đáp án 2"])
```

Cặp đầu là mảng con `[-1]` (tổng -1), cặp sau là cả mảng (tổng 4).

### Các bước giải

1. Nếu `k = 0`, trả về `n(n+1)/2`.
2. Tính tiền tố `P[0..n]` bằng số 64 bit, sắp xếp và khử trùng để có bảng thứ hạng.
3. Duyệt `P` theo thứ tự. Với mỗi `p`: cộng số tiền tố đã lưu `≤ p - goal - k` (upper bound rồi đếm tiền tố Fenwick), cộng số tiền tố đã lưu `≥ p - goal + k` (tổng đã lưu trừ số `<` ngưỡng).
4. Thêm thứ hạng của `p` vào Fenwick.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, tìm kiếm nhị phân và Fenwick.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Mẫu **"đếm cặp tiền tố thỏa bất đẳng thức"**: duyệt `j`, hỏi về các `i < j` bằng cấu trúc dữ liệu đếm.
- Trị tuyệt đối `|x| ≥ k` tách thành hai bất đẳng thức một chiều; nhớ trường hợp biên `k = 0` khi hai phần chồng lên nhau.
- Tổng có thể tới 10^14: dùng `long` trong C#; JavaScript vẫn an toàn vì dưới 2^53.

### Bài nâng cao gợi ý

- [327. Count of Range Sum](#p0327): đếm mảng con có tổng nằm *trong* một đoạn, phần bù của bài này, giải bằng merge sort hoặc Fenwick.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp thỏa bất đẳng thức giữa hai phần tử, cùng kỹ thuật.
- [315. Count of Smaller Numbers After Self](#p0315): bài nhập môn Fenwick trên thứ hạng.

### Bài liên quan (cùng tag)

- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Binary Search, Prefix Sum, Segment Tree)
- [1157. Online Majority Element In Subarray](#p1157) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [1649. Create Sorted Array through Instructions](#p1649) (Array, Binary Indexed Tree, Binary Search, Segment Tree)

---

## <a id="p4063"></a>4063. Longest Subarray Divisible by K with At Most One Negation I

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/) · [Lời giải 4 ngôn ngữ](../../medium/4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i/) · **[▶ Xem hoạt hình](../../medium/4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i/animation.html)**

### Bài toán hỏi gì

Tìm độ dài lớn nhất của một mảng con mà tổng của nó chia hết cho `k`, hoặc trở nên chia hết cho `k` sau khi đổi dấu đúng một phần tử nằm trong mảng con đó. Nếu không có mảng con nào như vậy thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSubarray(nums: int[], k: int) → int`

```text
nums = [4, 1, 2], k = 3
→ 3

nums = [5, 3, 4], k = 7
→ 2

nums = [2, 2, 5], k = 6
→ 2
```

### Giải thích ví dụ

Tổng cả mảng là 7, chưa chia hết cho 3. Đổi dấu số `2` thì tổng thành `4 + 1 - 2 = 3`, chia hết cho 3. Vậy lấy được cả mảng, độ dài 3.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `-10⁵ ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi mảng con (O(n^2)), thử đổi dấu từng phần tử (O(n)) và tính lại tổng: O(n^3) hoặc O(n^4), quá chậm dù `n ≤ 1000`.
- **Đổi dấu làm gì với tổng?** Đổi `x` thành `-x` làm tổng `S` thành `S - 2x`. Vậy mảng con hợp lệ khi `S mod k = 0` hoặc `S mod k = 2x mod k` với một `x` nào đó **bên trong**.
- **Biến điều kiện thành tra cứu O(1):** cố định đầu trái, mở rộng đầu phải từng bước. Giữ tổng đang chạy và một **tập các số dư `2x mod k`** của những phần tử đã gặp. Mỗi bước chỉ cần hỏi: `S mod k` có bằng 0 hoặc nằm trong tập không?
- Với `n ≤ 1000`, O(n^2) thao tác tập hợp là đủ nhanh. (Bản II với `n` tới 10^5 cần ý tưởng khác, xem [4064. Longest Subarray Divisible by K with At Most One Negation II](#p4064).)

### Kiến thức cần có trước

- Số học đồng dư, và cách lấy số dư **không âm** khi giá trị có thể âm: `((x % k) + k) % k`.
- Duyệt mọi mảng con bằng hai vòng lặp, cập nhật tăng dần thay vì tính lại.
- Bảng băm / tập hợp ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).

### Ý tưởng và sơ đồ

Ví dụ `nums = [4, 1, 2]`, `k = 3`, đầu trái cố định ở 0:

```mermaid
flowchart LR
    A["thêm 4<br/>S = 4, dư 1<br/>tập {2}"] --> B["thêm 1<br/>S = 5, dư 2<br/>tập {2}: có 2"]
    B --> C["thêm 2<br/>S = 7, dư 1<br/>tập {2, 1}: có 1"]
    C --> R(["độ dài 3 hợp lệ"])
```

Quyết định tại mỗi bước mở rộng:

```mermaid
flowchart TD
    S["Thêm nums[r]: S += nums[r],<br/>tập += 2·nums[r] mod k"] --> Q{"S mod k == 0<br/>hoặc S mod k thuộc tập?"}
    Q -- "Có" --> U["best = max(best, r - l + 1)"]
    Q -- "Không" --> N["bỏ qua"]
    U --> S
    N --> S
```

### Các bước giải

1. Với mỗi đầu trái `l`: đặt `S = 0`, tập rỗng.
2. Với mỗi `r` từ `l`: cộng `nums[r]` vào `S`, thêm `2·nums[r] mod k` vào tập.
3. Nếu `S mod k` bằng 0 hoặc có trong tập, cập nhật đáp án bằng `r - l + 1`.
4. Trả về đáp án (0 nếu không có).

### Độ phức tạp

- **Thời gian:** O(n^2) thao tác tập hợp trung bình O(1).
- **Bộ nhớ:** O(n) cho tập.

### Sau bài này bạn nên biết

- "Đổi dấu một phần tử" = "trừ đi 2 lần phần tử đó": luôn viết lại thao tác thành thay đổi của tổng.
- Điều kiện "tồn tại phần tử bên trong thỏa X" thường được duy trì bằng một tập các giá trị đã thấy khi mở rộng cửa sổ.
- Cẩn thận phép `%` với số âm trong JS/C#/Java: kết quả có thể âm.

### Bài nâng cao gợi ý

- [974. Subarray Sums Divisible by K](#p0974): đếm mảng con có tổng chia hết cho k bằng số dư tiền tố.
- [523. Continuous Subarray Sum](#p0523): mảng con dài ít nhất 2 có tổng là bội của k.
- [1590. Make Sum Divisible by P](#p1590): bỏ một mảng con ngắn nhất để tổng chia hết, dùng số dư tiền tố.
- [4064. Longest Subarray Divisible by K with At Most One Negation II](#p4064): cùng bài với n lớn, cần số dư tiền tố.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p4064"></a>4064. Longest Subarray Divisible by K with At Most One Negation II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Binary Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/) · [Lời giải 4 ngôn ngữ](../../hard/4064-longest-subarray-divisible-by-k-with-at-most-one-negation-ii/) · **[▶ Xem hoạt hình](../../hard/4064-longest-subarray-divisible-by-k-with-at-most-one-negation-ii/animation.html)**

### Bài toán hỏi gì

Giống bản I: tìm mảng con dài nhất có tổng chia hết cho `k`, có thể sau khi đổi dấu một phần tử bên trong nó. Lần này `n` tới 10^5 nhưng `k` chỉ tới 3000.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSubarray(nums: int[], k: int) → int`

```text
nums = [4, 1, 2], k = 3
→ 3

nums = [5, 3, 4], k = 7
→ 2

nums = [2, 2, 5], k = 6
→ 2
```

### Giải thích ví dụ

Ở ví dụ thứ hai, mảng con `[3, 4]` có tổng 7, chia hết cho 7. Cả mảng có tổng 12, còn khi đổi dấu số `5`, `3` hoặc `4` thì tổng lần lượt là `2`, `6`, `4`, đều không chia hết cho 7, nên độ dài lớn nhất là 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁵ ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ 3000`

### Cách nghĩ

- **Ngây thơ:** cách O(n^2) của bản I cần 10^10 bước, không được.
- **Viết lại bằng tiền tố.** Gọi `P[i]` là số dư của tổng `i` phần tử đầu. Mảng con gồm các phần tử `l..r-1` có tổng `P[r] - P[l]`. Đổi dấu phần tử `m` (với `l ≤ m < r`) trừ thêm `c = 2·nums[m] mod k`. Vậy cần: **`P[r] - P[l] ≡ c` với `c` là số dư của một phần tử nằm giữa hai điểm cắt**.
- **Không đổi dấu:** hai điểm cắt cùng số dư; tốt nhất là lần xuất hiện **đầu tiên** và **cuối cùng** của mỗi số dư, như [525. Contiguous Array](#p0525).
- **Có đổi dấu, cố định `c`.** Gọi `M_c` là danh sách vị trí các phần tử có `2x mod k = c`. Với cặp số dư `(v, v + c)`, ta chỉ cần xét điểm cắt trái `first[v]` và điểm cắt phải `last[v + c]`. Lý do: **nới rộng cửa sổ chỉ làm dễ hơn** việc chứa một vị trí của `M_c`, và cũng làm cửa sổ dài hơn. Đây là quan sát then chốt: bài toán ba chỉ số (`l`, `m`, `r`) rút về "với mỗi `v`, phần tử đầu tiên của `M_c` từ `first[v]` trở đi có nằm trước `last[v + c]` không?".
- **Chi phí.** Số giá trị `c` khác nhau ≤ `k`, số giá trị `v` ≤ `k`: tổng O(k^2) = 9·10^6 kiểm tra, ổn. Thay vì tìm nhị phân trong `M_c` cho từng `v`, ta sắp các số dư theo `first[v]` rồi dùng **một con trỏ** đi dọc `M_c`.
- Cắt tỉa: khi `n - first[v]` không còn vượt được đáp án hiện tại thì dừng sớm.

### Kiến thức cần có trước

- Số dư tiền tố và mẹo "lần đầu / lần cuối xuất hiện" để tìm mảng con dài nhất ([974. Subarray Sums Divisible by K](#p0974), [525. Contiguous Array](#p0525)).
- Bản dễ hơn: [4063. Longest Subarray Divisible by K with At Most One Negation I](#p4063).
- Lập luận **trội** (dominance): chỉ giữ ứng viên không bị ứng viên khác vượt mặt.
- Gộp hai danh sách đã sắp xếp bằng con trỏ thay cho tìm nhị phân.

### Ý tưởng và sơ đồ

Mô hình ba điểm: điểm cắt trái, phần tử bị đổi dấu, điểm cắt phải.

```mermaid
flowchart LR
    L["điểm cắt trái<br/>P = v<br/>chọn first[v]"] --> M["phần tử m bị đổi dấu<br/>2·nums[m] ≡ c<br/>m nhỏ nhất ≥ first[v]"]
    M --> R["điểm cắt phải<br/>P = v + c<br/>chọn last[v + c]"]
    R --> K{"last[v + c] > m?"}
    K -- "Có" --> A(["ứng viên: last - first"])
    K -- "Không" --> B(["bỏ cặp này"])
```

Ví dụ `nums = [4, 1, 2]`, `k = 3`: các tiền tố `0, 4, 5, 7` có số dư `0, 1, 2, 1`. Phần tử `2` (vị trí 2) cho `c = 4 mod 3 = 1`. Với `v = 0`: `first[0] = 0`, cần `last[1] = 3`; `M_1` chứa vị trí 2 ≥ 0 và 2 < 3, nên cửa sổ dài 3.

```mermaid
flowchart TD
    A["Tính P, first[v], last[v]"] --> B["best = max(last[v] - first[v])"]
    B --> C["Nhóm vị trí theo c = 2·nums[i] mod k"]
    C --> D["Sắp các số dư v theo first[v]"]
    D --> E["Với mỗi nhóm c: duyệt v theo thứ tự,<br/>con trỏ j tới M_c[j] ≥ first[v]"]
    E --> F{"last[v + c] > M_c[j]?"}
    F -- "Có" --> G["best = max(best, last[v + c] - first[v])"]
    F -- "Không" --> E
    G --> E
```

### Các bước giải

1. Tính số dư tiền tố `P[0..n]` (`P[0] = 0`), lưu `first[v]` và `last[v]`.
2. Khởi tạo đáp án bằng `max(last[v] - first[v])` (không đổi dấu).
3. Nhóm chỉ số phần tử theo `c = 2·nums[i] mod k`.
4. Sắp các số dư có mặt theo `first`. Với mỗi nhóm `c`, duyệt chúng; con trỏ `j` tiến tới phần tử đầu tiên của nhóm có vị trí ≥ `first[v]`; nếu `last[(v + c) mod k]` lớn hơn vị trí đó thì cập nhật đáp án.
5. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(k^2 + n + k log k): mỗi nhóm tốn O(k + |M_c|).
- **Bộ nhớ:** O(n + k).

### Sau bài này bạn nên biết

- Khi ràng buộc có `k` nhỏ (vài nghìn), một thuật toán O(k^2) độc lập với `n` thường là lời giải mong đợi.
- Bài toán "ba chỉ số" thường rút gọn được nhờ lập luận trội: đầu mút tối ưu là cực trị (lần đầu, lần cuối).
- Duyệt theo thứ tự đã sắp + con trỏ đơn điệu thay thế được nhiều lần tìm nhị phân.
- Luôn lấy số dư không âm khi phần tử có thể âm.

### Bài nâng cao gợi ý

- [525. Contiguous Array](#p0525): mẫu "lần đầu xuất hiện của tiền tố" cho mảng con dài nhất.
- [1590. Make Sum Divisible by P](#p1590): bỏ một mảng con để tổng chia hết, kết hợp số dư tiền tố và bảng băm.
- [523. Continuous Subarray Sum](#p0523): điều kiện độ dài tối thiểu kèm số dư tiền tố.

### Bài liên quan (cùng tag)

- [1658. Minimum Operations to Reduce X to Zero](03-cua-so-truot.md#p1658) (Array, Binary Search, Hash Table, Prefix Sum)
- [2251. Number of Flowers in Full Bloom](#p2251) (Array, Binary Search, Hash Table, Prefix Sum)
- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Array, Binary Search, Hash Table, Prefix Sum)
- [3636. Threshold Majority Queries](15-thiet-ke-cau-truc-du-lieu.md#p3636) (Array, Binary Search, Hash Table, Prefix Sum)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table)

---

## <a id="p4128"></a>4128. Weighted Range Sum Queries

**Độ khó:** Khó · **Tag:** Array, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/weighted-range-sum-queries/) · [Lời giải 4 ngôn ngữ](../../hard/4128-weighted-range-sum-queries/) · **[▶ Xem hoạt hình](../../hard/4128-weighted-range-sum-queries/animation.html)**

### Bài toán hỏi gì

Xử lý lần lượt hai loại truy vấn trên một mảng: gán lại giá trị tại một vị trí, và tính tổng có trọng số trên đoạn `[l, r]` trong đó phần tử thứ nhất của đoạn nhân 1, phần tử thứ hai nhân 2, và cứ thế. Trả về kết quả của các truy vấn tính tổng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rangeWeightedSum(nums: int[], queries: int[][]) → int[]`

```text
nums = [1, 2, 3, 4, 5]
queries = [[2, 0, 2], [1, 2, 6], [2, 1, 3], [2, 3, 4]]
→ [14, 26, 14]

nums = [10, 20], queries = [[1, 0, 5], [1, 1, 15]]
→ []

nums = [2, 3, 3, 6]
queries = [[2, 0, 3], [2, 3, 3], [1, 3, 4], [2, 0, 3], [2, 1, 3]]
→ [41, 6, 33, 21]
```

### Giải thích ví dụ

Truy vấn đầu tính `1·1 + 2·2 + 3·3 = 14`. Sau khi gán chỉ số 2 thành 6, mảng là `[1, 2, 6, 4, 5]`. Đoạn từ 1 đến 3 cho `2·1 + 6·2 + 4·3 = 26`, đoạn từ 3 đến 4 cho `4·1 + 5·2 = 14`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i] = [1, idx_i, val_i]` hoặc `queries[i] = [2, l_i, r_i]`
- `0 ≤ idx_i ≤ n - 1`
- `1 ≤ val_i ≤ 10⁵`
- `0 ≤ l_i ≤ r_i ≤ n - 1`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn tổng duyệt cả đoạn: O(n) mỗi truy vấn, tổng O(n · q) = 10^10. Quá chậm.
- **Nếu không có trọng số**, đây là bài kinh điển "cập nhật điểm, tính tổng đoạn": cây Fenwick (BIT) hoặc cây phân đoạn, O(log n) mỗi thao tác.
- **Khó khăn:** trọng số của `nums[i]` là `i − l + 1`, phụ thuộc vào `l` của từng truy vấn, nên không thể lưu sẵn một mảng "đã nhân trọng số".
- **Mấu chốt: tách trọng số thành phần chỉ phụ thuộc `i` và phần chỉ phụ thuộc `l`.**
  `Σ (i − l + 1) · nums[i] = Σ i · nums[i] − (l − 1) · Σ nums[i]`.
  Cả hai tổng đều là tổng đoạn thông thường của hai mảng cố định: `nums[i]` và `i · nums[i]`.
- Vậy chỉ cần **hai cây Fenwick**, mỗi truy vấn gán cập nhật cả hai cây, mỗi truy vấn tổng đọc cả hai cây.

### Kiến thức cần có trước

- Cây Fenwick: cập nhật điểm và tổng tiền tố trong O(log n) ([307. Range Sum Query - Mutable](#p0307)).
- Tổng đoạn bằng hiệu hai tổng tiền tố ([303. Range Sum Query - Immutable](#p0303)).
- Biến đổi đại số để "tách biến" trong tổng.

### Ý tưởng và sơ đồ

Phân rã công thức:

```mermaid
flowchart TD
    Q["Truy vấn tổng có trọng số trên [l, r]"] --> A["W = tổng i · nums[i] trên [l, r]<br/>(cây Fenwick thứ hai)"]
    Q --> B["S = tổng nums[i] trên [l, r]<br/>(cây Fenwick thứ nhất)"]
    A --> R(["Kết quả = W − (l − 1) · S"])
    B --> R
```

Kiểm tra với mảng `[1, 2, 6, 4, 5]` (sau khi gán `nums[2] = 6`) và truy vấn `[2, 3, 4]`: đoạn là `4, 5`, kết quả mong đợi `1·4 + 2·5 = 14`.

```mermaid
flowchart LR
    W["W = 3·4 + 4·5 = 32<br/>(nhân theo chỉ số gốc)"] --> R["W − (l − 1) · S<br/>= 32 − 2 · 9"]
    S["S = 4 + 5 = 9"] --> R
    R --> A(["= 14, khớp với tính tay"])
```

Chỉ số trong `W` là chỉ số gốc của mảng (3 và 4), không phải vị trí trong đoạn; phần "thừa" `(l − 1) · S` được trừ đi sau.

Truy vấn gán `[1, idx, val]` biến thành cập nhật chênh lệch:

```mermaid
flowchart TD
    U["Gán nums[idx] = val"] --> D["delta = val − giá trị cũ"]
    D --> T1["Cây 1: cộng delta tại idx"]
    D --> T2["Cây 2: cộng idx · delta tại idx"]
```

### Các bước giải

1. Dựng hai cây Fenwick trên `nums[i]` và `i · nums[i]`; giữ một bản sao giá trị hiện tại.
2. Với `[1, idx, val]`: `delta = val − a[idx]`, gán `a[idx] = val`, cộng `delta` vào cây 1 và `idx · delta` vào cây 2 tại `idx`.
3. Với `[2, l, r]`: tính `S` và `W` bằng hiệu tổng tiền tố; thêm `W − (l − 1) · S` vào kết quả.

### Độ phức tạp

- **Thời gian:** O((n + q) log n).
- **Bộ nhớ:** O(n) cho hai cây.

### Sau bài này bạn nên biết

- Mẹo **tách trọng số tuyến tính**: `(i − l + 1)` = phần theo `i` trừ phần theo `l`, biến một truy vấn "lạ" thành hai truy vấn tổng chuẩn. Cùng mẹo dùng cho cập nhật đoạn + tổng đoạn bằng hai BIT.
- Gán giá trị trên BIT = cộng chênh lệch, nên phải lưu giá trị hiện tại.
- Độ lớn: `Σ i · nums[i]` có thể tới 10^15, cần `long` trong C#; trong JS/TS vẫn dưới 2^53 nên còn chính xác.

### Bài nâng cao gợi ý

- [307. Range Sum Query - Mutable](#p0307): bài gốc cập nhật điểm và tổng đoạn.
- [315. Count of Smaller Numbers After Self](#p0315): dùng BIT để đếm, một ứng dụng khác của cùng cấu trúc.
- [1649. Create Sorted Array through Instructions](#p1649): BIT trên miền giá trị, cập nhật và truy vấn xen kẽ.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree)
- [307. Range Sum Query - Mutable](#p0307) (Array, Binary Indexed Tree, Segment Tree)
- [315. Count of Smaller Numbers After Self](#p0315) (Array, Binary Indexed Tree, Segment Tree)
- [327. Count of Range Sum](#p0327) (Array, Binary Indexed Tree, Segment Tree)
- [406. Queue Reconstruction by Height](11-tham-lam.md#p0406) (Array, Binary Indexed Tree, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Segment Tree)
