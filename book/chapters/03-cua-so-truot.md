# Chương 3. Cửa sổ trượt

Cửa sổ trượt (sliding window) là kỹ thuật cho các bài hỏi về **đoạn con liên tiếp** của một mảng hoặc chuỗi: đoạn dài nhất, ngắn nhất, hay mọi đoạn thỏa một điều kiện. Thay vì xét lại từ đầu mọi cặp `(trái, phải)`, ta giữ một "cửa sổ" `[left, right]` và chỉ **trượt hai mép về một hướng**. Mỗi phần tử vào cửa sổ một lần và ra khỏi cửa sổ nhiều nhất một lần, nên tổng công việc là O(n) thay vì O(n²).

## Kiến thức nền

- **Đoạn con liên tiếp:** một chuỗi độ dài n có khoảng n²/2 đoạn con. Duyệt hết là O(n²) hoặc tệ hơn nếu kiểm tra mỗi đoạn mất thêm thời gian.
- **Tính đơn điệu của điều kiện:** cửa sổ trượt chỉ đúng khi điều kiện có dạng "nếu đoạn `[l, r]` hỏng thì mọi đoạn rộng hơn chứa nó cũng hỏng" (hoặc ngược lại "nếu đoạn đã đủ thì mở rộng vẫn đủ"). Nhờ vậy, mép trái không bao giờ phải lùi lại.
- **Trạng thái cửa sổ:** thứ cần cập nhật O(1) khi thêm hoặc bớt một phần tử, thường là bảng đếm tần suất (`dict`/`Map`/`Dictionary`, hoặc mảng 128 ô cho ký tự ASCII) và vài biến đếm tổng hợp.
- **Phân tích khấu hao (amortized):** vòng `while` thu mép trái nằm trong vòng `for` mở mép phải, nhưng tổng số lần chạy của nó vẫn không quá n, vì `left` chỉ tăng.

## Các mẫu tư duy thường gặp

1. **Cửa sổ dài nhất hợp lệ:** mở rộng mép phải; khi cửa sổ vi phạm điều kiện, thu mép trái tới khi hợp lệ lại; cập nhật đáp án sau mỗi bước. Ví dụ: chuỗi con dài nhất không lặp ký tự [3. Longest Substring Without Repeating Characters](#p0003).
2. **Cửa sổ ngắn nhất đủ điều kiện:** mở rộng mép phải tới khi cửa sổ "đủ"; rồi thu mép trái **chừng nào vẫn còn đủ**, ghi nhận đáp án ở mỗi trạng thái đủ. Ví dụ: cửa sổ nhỏ nhất chứa mọi ký tự của chuỗi khác [76. Minimum Window Substring](#p0076).
3. **Nhảy mép trái thay vì bước từng ô:** nếu biết chính xác vị trí gây lỗi (như lần xuất hiện trước của ký tự trùng), đặt `left` thẳng tới sau vị trí đó.
4. **Bộ đếm "còn thiếu":** thay vì so sánh cả bảng đếm (O(kích thước bảng chữ cái)), giữ một số nguyên `missing` cho biết còn thiếu bao nhiêu; cửa sổ hợp lệ khi `missing == 0`.
5. **Cửa sổ trên "token":** khi đơn vị không phải một ký tự mà là một khối độ dài cố định (một từ), hãy cắt chuỗi thành các "làn" theo độ lệch `offset` và chạy cửa sổ trượt trên từng làn [30. Substring with Concatenation of All Words](#p0030).

```mermaid
flowchart TD
    P["Bài hỏi về đoạn con liên tiếp"] --> Q0{"Điều kiện có đơn điệu?<br/>(mở rộng thì chỉ tệ hơn,<br/>hoặc chỉ tốt hơn)"}
    Q0 -- "Không" --> O["Xem tổng tiền tố + bảng băm,<br/>hoặc quy hoạch động"]
    Q0 -- "Có" --> Q1{"Độ dài cửa sổ cố định?"}
    Q1 -- "Có" --> F["Cửa sổ cố định:<br/>thêm phần tử mới, bỏ phần tử cũ"]
    Q1 -- "Không" --> Q2{"Tìm dài nhất hay ngắn nhất?"}
    Q2 -- "Dài nhất hợp lệ" --> L["Mở phải; vi phạm thì thu trái<br/>(hoặc nhảy trái tới vị trí lỗi)"]
    Q2 -- "Ngắn nhất đủ" --> S["Mở phải tới khi đủ;<br/>thu trái chừng nào còn đủ"]
    L --> T{"Đơn vị là khối độ dài L?"}
    S --> T
    T -- "Có" --> K["Chạy L lần, mỗi offset một làn,<br/>mỗi khối là một token"]
    T -- "Không" --> C["Một lượt duy nhất trên chuỗi"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 3 | [Longest Substring Without Repeating Characters](#p0003) · [▶ Hoạt hình](../../medium/0003-longest-substring-without-repeating-characters/animation.html) | Trung bình | Sliding window with a last-seen index map |
| 30 | [Substring with Concatenation of All Words](#p0030) · [▶ Hoạt hình](../../hard/0030-substring-with-concatenation-of-all-words/animation.html) | Khó | Word-sized sliding window with count maps, one pass per offset |
| 76 | [Minimum Window Substring](#p0076) · [▶ Hoạt hình](../../hard/0076-minimum-window-substring/animation.html) | Khó | Sliding window with a need-count table and a missing counter |
| 209 | [Minimum Size Subarray Sum](#p0209) · [▶ Hoạt hình](../../medium/0209-minimum-size-subarray-sum/animation.html) | Trung bình | Variable-size sliding window |
| 220 | [Contains Duplicate III](#p0220) · [▶ Hoạt hình](../../hard/0220-contains-duplicate-iii/animation.html) | Khó | Sliding window of value buckets of width valueDiff + 1 |
| 239 | [Sliding Window Maximum](#p0239) · [▶ Hoạt hình](../../hard/0239-sliding-window-maximum/animation.html) | Khó | Monotonic deque of indices with decreasing values |
| 424 | [Longest Repeating Character Replacement](#p0424) · [▶ Hoạt hình](../../medium/0424-longest-repeating-character-replacement/animation.html) | Trung bình | Sliding window that never shrinks, tracking the top letter count |
| 438 | [Find All Anagrams in a String](#p0438) · [▶ Hoạt hình](../../medium/0438-find-all-anagrams-in-a-string/animation.html) | Trung bình | Fixed-size sliding window with a count of matched letters |
| 480 | [Sliding Window Median](#p0480) · [▶ Hoạt hình](../../hard/0480-sliding-window-median/animation.html) | Khó | Two heaps with lazy deletion |
| 567 | [Permutation in String](#p0567) · [▶ Hoạt hình](../../medium/0567-permutation-in-string/animation.html) | Trung bình | Fixed-size sliding window with letter counts |
| 632 | [Smallest Range Covering Elements from K Lists](#p0632) · [▶ Hoạt hình](../../hard/0632-smallest-range-covering-elements-from-k-lists/animation.html) | Khó | K-way merge with a min-heap and a running maximum |
| 643 | [Maximum Average Subarray I](#p0643) · [▶ Hoạt hình](../../easy/0643-maximum-average-subarray-i/animation.html) | Dễ | Fixed-size sliding window sum |
| 689 | [Maximum Sum of 3 Non-Overlapping Subarrays](#p0689) · [▶ Hoạt hình](../../hard/0689-maximum-sum-of-3-non-overlapping-subarrays/animation.html) | Khó | Window sums with best-left and best-right arrays |
| 713 | [Subarray Product Less Than K](#p0713) · [▶ Hoạt hình](../../medium/0713-subarray-product-less-than-k/animation.html) | Trung bình | Variable-size sliding window on the product |
| 718 | [Maximum Length of Repeated Subarray](#p0718) · [▶ Hoạt hình](../../medium/0718-maximum-length-of-repeated-subarray/animation.html) | Trung bình | Longest common substring DP, one row filled right to left |
| 862 | [Shortest Subarray with Sum at Least K](#p0862) · [▶ Hoạt hình](../../hard/0862-shortest-subarray-with-sum-at-least-k/animation.html) | Khó | Prefix sums with a monotonic deque of increasing prefix values |
| 904 | [Fruit Into Baskets](#p0904) · [▶ Hoạt hình](../../medium/0904-fruit-into-baskets/animation.html) | Trung bình | Sliding window holding at most two fruit types |
| 930 | [Binary Subarrays With Sum](#p0930) · [▶ Hoạt hình](../../medium/0930-binary-subarrays-with-sum/animation.html) | Trung bình | Prefix sums with a count of earlier prefixes |
| 978 | [Longest Turbulent Subarray](#p0978) · [▶ Hoạt hình](../../medium/0978-longest-turbulent-subarray/animation.html) | Trung bình | DP with two states: last step up or last step down |
| 992 | [Subarrays with K Different Integers](#p0992) · [▶ Hoạt hình](../../hard/0992-subarrays-with-k-different-integers/animation.html) | Khó | Sliding window: atMost(k) - atMost(k - 1) |
| 995 | [Minimum Number of K Consecutive Bit Flips](#p0995) · [▶ Hoạt hình](../../hard/0995-minimum-number-of-k-consecutive-bit-flips/animation.html) | Khó | Greedy left-to-right flips with a difference array of active flips |
| 1004 | [Max Consecutive Ones III](#p1004) · [▶ Hoạt hình](../../medium/1004-max-consecutive-ones-iii/animation.html) | Trung bình | Sliding window with at most k zeros |
| 1031 | [Maximum Sum of Two Non-Overlapping Subarrays](#p1031) · [▶ Hoạt hình](../../medium/1031-maximum-sum-of-two-non-overlapping-subarrays/animation.html) | Trung bình | Prefix sums with best-window-so-far, both orders |
| 1040 | [Moving Stones Until Consecutive II](#p1040) · [▶ Hoạt hình](../../medium/1040-moving-stones-until-consecutive-ii/animation.html) | Trung bình | Sort, sliding window of width n for the minimum, gap counting for the maximum |
| 1052 | [Grumpy Bookstore Owner](#p1052) · [▶ Hoạt hình](../../medium/1052-grumpy-bookstore-owner/animation.html) | Trung bình | Fixed-size sliding window over the customers lost to grumpiness |
| 1208 | [Get Equal Substrings Within Budget](#p1208) · [▶ Hoạt hình](../../medium/1208-get-equal-substrings-within-budget/animation.html) | Trung bình | Sliding window over per-position costs |
| 1234 | [Replace the Substring for Balanced String](#p1234) · [▶ Hoạt hình](../../medium/1234-replace-the-substring-for-balanced-string/animation.html) | Trung bình | Shortest window whose outside stays within quota |
| 1248 | [Count Number of Nice Subarrays](#p1248) · [▶ Hoạt hình](../../medium/1248-count-number-of-nice-subarrays/animation.html) | Trung bình | Prefix counts of odd numbers |
| 1297 | [Maximum Number of Occurrences of a Substring](#p1297) · [▶ Hoạt hình](../../medium/1297-maximum-number-of-occurrences-of-a-substring/animation.html) | Trung bình | Fixed window of minSize plus a substring count map |
| 1343 | [Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold](#p1343) · [▶ Hoạt hình](../../medium/1343-number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/animation.html) | Trung bình | Fixed-size sliding window sum |
| 1358 | [Number of Substrings Containing All Three Characters](#p1358) · [▶ Hoạt hình](../../medium/1358-number-of-substrings-containing-all-three-characters/animation.html) | Trung bình | Count by right end using the last position of each letter |
| 1423 | [Maximum Points You Can Obtain from Cards](#p1423) · [▶ Hoạt hình](../../medium/1423-maximum-points-you-can-obtain-from-cards/animation.html) | Trung bình | Complement: minimum-sum sliding window of the n - k cards left behind |
| 1438 | [Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438) · [▶ Hoạt hình](../../medium/1438-longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/animation.html) | Trung bình | Sliding window with monotonic max and min deques |
| 1456 | [Maximum Number of Vowels in a Substring of Given Length](#p1456) · [▶ Hoạt hình](../../medium/1456-maximum-number-of-vowels-in-a-substring-of-given-length/animation.html) | Trung bình | Fixed-size sliding window |
| 1493 | [Longest Subarray of 1's After Deleting One Element](#p1493) · [▶ Hoạt hình](../../medium/1493-longest-subarray-of-1s-after-deleting-one-element/animation.html) | Trung bình | Sliding window holding at most one zero |
| 1499 | [Max Value of Equation](#p1499) · [▶ Hoạt hình](../../hard/1499-max-value-of-equation/animation.html) | Khó | Monotonic deque of y - x over a window of width k |
| 1566 | [Detect Pattern of Length M Repeated K or More Times](#p1566) · [▶ Hoạt hình](../../easy/1566-detect-pattern-of-length-m-repeated-k-or-more-times/animation.html) | Dễ | Count a run of arr[i] == arr[i + m] reaching m * (k - 1) |
| 1658 | [Minimum Operations to Reduce X to Zero](#p1658) · [▶ Hoạt hình](../../medium/1658-minimum-operations-to-reduce-x-to-zero/animation.html) | Trung bình | Longest middle window with sum total - x |
| 1695 | [Maximum Erasure Value](#p1695) · [▶ Hoạt hình](../../medium/1695-maximum-erasure-value/animation.html) | Trung bình | Sliding window with a hash set and running sum |
| 1703 | [Minimum Adjacent Swaps for K Consecutive Ones](#p1703) · [▶ Hoạt hình](../../hard/1703-minimum-adjacent-swaps-for-k-consecutive-ones/animation.html) | Khó | Shift positions by index, then sliding window to the median with prefix sums |
| 1838 | [Frequency of the Most Frequent Element](#p1838) · [▶ Hoạt hình](../../medium/1838-frequency-of-the-most-frequent-element/animation.html) | Trung bình | Sort and sliding window on raise cost |
| 1839 | [Longest Substring Of All Vowels in Order](#p1839) · [▶ Hoạt hình](../../medium/1839-longest-substring-of-all-vowels-in-order/animation.html) | Trung bình | One pass over non-decreasing runs, counting vowel kinds |
| 1876 | [Substrings of Size Three with Distinct Characters](#p1876) · [▶ Hoạt hình](../../easy/1876-substrings-of-size-three-with-distinct-characters/animation.html) | Dễ | Fixed-size sliding window |
| 1888 | [Minimum Number of Flips to Make the Binary String Alternating](#p1888) · [▶ Hoạt hình](../../medium/1888-minimum-number-of-flips-to-make-the-binary-string-alternating/animation.html) | Trung bình | Sliding window of length n over s + s |
| 1984 | [Minimum Difference Between Highest and Lowest of K Scores](#p1984) · [▶ Hoạt hình](../../easy/1984-minimum-difference-between-highest-and-lowest-of-k-scores/animation.html) | Dễ | Sort, then slide a window of k consecutive values |
| 2009 | [Minimum Number of Operations to Make Array Continuous](#p2009) · [▶ Hoạt hình](../../hard/2009-minimum-number-of-operations-to-make-array-continuous/animation.html) | Khó | Sort unique values and slide a window of width n |
| 2024 | [Maximize the Confusion of an Exam](#p2024) · [▶ Hoạt hình](../../medium/2024-maximize-the-confusion-of-an-exam/animation.html) | Trung bình | Sliding window while the rarer letter count stays at most k |
| 2062 | [Count Vowel Substrings of a String](#p2062) · [▶ Hoạt hình](../../easy/2062-count-vowel-substrings-of-a-string/animation.html) | Dễ | One pass tracking the last index of each vowel and of the last consonant |
| 2090 | [K Radius Subarray Averages](#p2090) · [▶ Hoạt hình](../../medium/2090-k-radius-subarray-averages/animation.html) | Trung bình | Fixed-size sliding window sum |
| 2106 | [Maximum Fruits Harvested After at Most K Steps](#p2106) · [▶ Hoạt hình](../../hard/2106-maximum-fruits-harvested-after-at-most-k-steps/animation.html) | Khó | Sliding window over positions with a turn-once step cost |
| 2134 | [Minimum Swaps to Group All 1's Together II](#p2134) · [▶ Hoạt hình](../../medium/2134-minimum-swaps-to-group-all-1s-together-ii/animation.html) | Trung bình | Fixed-size sliding window on a circular array |
| 2156 | [Find Substring With Given Hash Value](#p2156) · [▶ Hoạt hình](../../hard/2156-find-substring-with-given-hash-value/animation.html) | Khó | Rolling hash slid from right to left |
| 2200 | [Find All K-Distant Indices in an Array](#p2200) · [▶ Hoạt hình](../../easy/2200-find-all-k-distant-indices-in-an-array/animation.html) | Dễ | Merge the windows around each key with a moving pointer |
| 2269 | [Find the K-Beauty of a Number](#p2269) · [▶ Hoạt hình](../../easy/2269-find-the-k-beauty-of-a-number/animation.html) | Dễ | Fixed-size window over the decimal digits |
| 2271 | [Maximum White Tiles Covered by a Carpet](#p2271) · [▶ Hoạt hình](../../medium/2271-maximum-white-tiles-covered-by-a-carpet/animation.html) | Trung bình | Sort, then sliding window with the carpet starting at a tile |
| 2302 | [Count Subarrays With Score Less Than K](#p2302) · [▶ Hoạt hình](../../hard/2302-count-subarrays-with-score-less-than-k/animation.html) | Khó | Variable-size sliding window counting subarrays per right end |
| 2379 | [Minimum Recolors to Get K Consecutive Black Blocks](#p2379) · [▶ Hoạt hình](../../easy/2379-minimum-recolors-to-get-k-consecutive-black-blocks/animation.html) | Dễ | Fixed-size sliding window counting white blocks |
| 2398 | [Maximum Number of Robots Within Budget](#p2398) · [▶ Hoạt hình](../../hard/2398-maximum-number-of-robots-within-budget/animation.html) | Khó | Sliding window with a monotonic deque for the maximum |
| 2401 | [Longest Nice Subarray](#p2401) · [▶ Hoạt hình](../../medium/2401-longest-nice-subarray/animation.html) | Trung bình | Sliding window with an OR mask of used bits |
| 2444 | [Count Subarrays With Fixed Bounds](#p2444) · [▶ Hoạt hình](../../hard/2444-count-subarrays-with-fixed-bounds/animation.html) | Khó | Last-seen positions |
| 2461 | [Maximum Sum of Distinct Subarrays With Length K](#p2461) · [▶ Hoạt hình](../../medium/2461-maximum-sum-of-distinct-subarrays-with-length-k/animation.html) | Trung bình | Fixed-size sliding window with a count map |
| 2516 | [Take K of Each Character From Left and Right](#p2516) · [▶ Hoạt hình](../../medium/2516-take-k-of-each-character-from-left-and-right/animation.html) | Trung bình | Complement: longest middle window to leave untaken |
| 2537 | [Count the Number of Good Subarrays](#p2537) · [▶ Hoạt hình](../../medium/2537-count-the-number-of-good-subarrays/animation.html) | Trung bình | Sliding window counting equal pairs |
| 2555 | [Maximize Win From Two Segments](#p2555) · [▶ Hoạt hình](../../medium/2555-maximize-win-from-two-segments/animation.html) | Trung bình | Sliding window + prefix best |
| 2653 | [Sliding Subarray Beauty](#p2653) · [▶ Hoạt hình](../../medium/2653-sliding-subarray-beauty/animation.html) | Trung bình | Sliding window with a counting array over the small value range |
| 2730 | [Find the Longest Semi-Repetitive Substring](#p2730) · [▶ Hoạt hình](../../medium/2730-find-the-longest-semi-repetitive-substring/animation.html) | Trung bình | Sliding window allowing one equal adjacent pair |
| 2747 | [Count Zero Request Servers](#p2747) · [▶ Hoạt hình](../../medium/2747-count-zero-request-servers/animation.html) | Trung bình | Offline queries with a sliding time window |
| 2760 | [Longest Even Odd Subarray With Threshold](#p2760) · [▶ Hoạt hình](../../easy/2760-longest-even-odd-subarray-with-threshold/animation.html) | Dễ | One pass tracking the valid run ending here |
| 2762 | [Continuous Subarrays](#p2762) · [▶ Hoạt hình](../../medium/2762-continuous-subarrays/animation.html) | Trung bình | Sliding window with monotonic max and min deques |
| 2779 | [Maximum Beauty of an Array After Applying Operation](#p2779) · [▶ Hoạt hình](../../medium/2779-maximum-beauty-of-an-array-after-applying-operation/animation.html) | Trung bình | Sort and sliding window of width 2k |
| 2781 | [Length of the Longest Valid Substring](#p2781) · [▶ Hoạt hình](../../hard/2781-length-of-the-longest-valid-substring/animation.html) | Khó | Sliding window with a hash set of short suffixes |
| 2799 | [Count Complete Subarrays in an Array](#p2799) · [▶ Hoạt hình](../../medium/2799-count-complete-subarrays-in-an-array/animation.html) | Trung bình | Sliding window counting valid start positions |
| 2831 | [Find the Longest Equal Subarray](#p2831) · [▶ Hoạt hình](../../medium/2831-find-the-longest-equal-subarray/animation.html) | Trung bình | Sliding window over each value's index list |
| 2841 | [Maximum Sum of Almost Unique Subarray](#p2841) · [▶ Hoạt hình](../../medium/2841-maximum-sum-of-almost-unique-subarray/animation.html) | Trung bình | Fixed-size sliding window with a count map |
| 2875 | [Minimum Size Subarray in Infinite Array](#p2875) · [▶ Hoạt hình](../../medium/2875-minimum-size-subarray-in-infinite-array/animation.html) | Trung bình | Whole copies plus a sliding window over the doubled array |
| 2904 | [Shortest and Lexicographically Smallest Beautiful String](#p2904) · [▶ Hoạt hình](../../medium/2904-shortest-and-lexicographically-smallest-beautiful-string/animation.html) | Trung bình | Sliding window trimmed to start at a one |
| 2953 | [Count Complete Substrings](#p2953) · [▶ Hoạt hình](../../hard/2953-count-complete-substrings/animation.html) | Khó | Split on big jumps, sliding window for each count of distinct letters |
| 2958 | [Length of Longest Subarray With at Most K Frequency](#p2958) · [▶ Hoạt hình](../../medium/2958-length-of-longest-subarray-with-at-most-k-frequency/animation.html) | Trung bình | Sliding window with a frequency map |
| 2962 | [Count Subarrays Where Max Element Appears at Least K Times](#p2962) · [▶ Hoạt hình](../../medium/2962-count-subarrays-where-max-element-appears-at-least-k-times/animation.html) | Trung bình | Sliding window counting valid start positions |
| 2968 | [Apply Operations to Maximize Frequency Score](#p2968) · [▶ Hoạt hình](../../hard/2968-apply-operations-to-maximize-frequency-score/animation.html) | Khó | Sort, then sliding window with median cost from prefix sums |
| 2981 | [Find Longest Special Substring That Occurs Thrice I](#p2981) · [▶ Hoạt hình](../../medium/2981-find-longest-special-substring-that-occurs-thrice-i/animation.html) | Trung bình | Three longest runs per letter |
| 2982 | [Find Longest Special Substring That Occurs Thrice II](#p2982) · [▶ Hoạt hình](../../medium/2982-find-longest-special-substring-that-occurs-thrice-ii/animation.html) | Trung bình | Three longest runs per letter |
| 3013 | [Divide an Array Into Subarrays With Minimum Cost II](#p3013) · [▶ Hoạt hình](../../hard/3013-divide-an-array-into-subarrays-with-minimum-cost-ii/animation.html) | Khó | Sliding window with Fenwick-tree order statistics |
| 3086 | [Minimum Moves to Pick K Ones](#p3086) · [▶ Hoạt hình](../../hard/3086-minimum-moves-to-pick-k-ones/animation.html) | Khó | Greedy cases plus sliding median window |
| 3095 | [Shortest Subarray With OR at Least K I](#p3095) · [▶ Hoạt hình](../../easy/3095-shortest-subarray-with-or-at-least-k-i/animation.html) | Dễ | Extend each start until the OR reaches k |
| 3097 | [Shortest Subarray With OR at Least K II](#p3097) · [▶ Hoạt hình](../../medium/3097-shortest-subarray-with-or-at-least-k-ii/animation.html) | Trung bình | Sliding window with per-bit counts |
| 3134 | [Find the Median of the Uniqueness Array](#p3134) · [▶ Hoạt hình](../../hard/3134-find-the-median-of-the-uniqueness-array/animation.html) | Khó | Binary search on the answer with a sliding-window count |
| 3171 | [Find Subarray With Bitwise OR Closest to K](#p3171) · [▶ Hoạt hình](../../hard/3171-find-subarray-with-bitwise-or-closest-to-k/animation.html) | Khó | Distinct OR values of subarrays ending at each index |
| 3206 | [Alternating Groups I](#p3206) · [▶ Hoạt hình](../../easy/3206-alternating-groups-i/animation.html) | Dễ | Check each tile against its circular neighbours |
| 3208 | [Alternating Groups II](#p3208) · [▶ Hoạt hình](../../medium/3208-alternating-groups-ii/animation.html) | Trung bình | Alternating run length over the doubled circle |
| 3254 | [Find the Power of K-Size Subarrays I](#p3254) · [▶ Hoạt hình](../../medium/3254-find-the-power-of-k-size-subarrays-i/animation.html) | Trung bình | Track the length of the current run of +1 steps |
| 3255 | [Find the Power of K-Size Subarrays II](#p3255) · [▶ Hoạt hình](../../medium/3255-find-the-power-of-k-size-subarrays-ii/animation.html) | Trung bình | Track the length of the current run of +1 steps |
| 3258 | [Count Substrings That Satisfy K-Constraint I](#p3258) · [▶ Hoạt hình](../../easy/3258-count-substrings-that-satisfy-k-constraint-i/animation.html) | Dễ | Sliding window counting valid starts per end |
| 3261 | [Count Substrings That Satisfy K-Constraint II](#p3261) · [▶ Hoạt hình](../../hard/3261-count-substrings-that-satisfy-k-constraint-ii/animation.html) | Khó | Sliding window bounds plus prefix sums per query |
| 3297 | [Count Substrings That Can Be Rearranged to Contain a String I](#p3297) · [▶ Hoạt hình](../../medium/3297-count-substrings-that-can-be-rearranged-to-contain-a-string-i/animation.html) | Trung bình | Sliding window with a missing-letter counter |
| 3298 | [Count Substrings That Can Be Rearranged to Contain a String II](#p3298) · [▶ Hoạt hình](../../hard/3298-count-substrings-that-can-be-rearranged-to-contain-a-string-ii/animation.html) | Khó | Sliding window with a missing-letter counter |
| 3305 | [Count of Substrings Containing Every Vowel and K Consonants I](#p3305) · [▶ Hoạt hình](../../medium/3305-count-of-substrings-containing-every-vowel-and-k-consonants-i/animation.html) | Trung bình | Sliding window: at least k minus at least k + 1 |
| 3306 | [Count of Substrings Containing Every Vowel and K Consonants II](#p3306) · [▶ Hoạt hình](../../medium/3306-count-of-substrings-containing-every-vowel-and-k-consonants-ii/animation.html) | Trung bình | Sliding window: at least k minus at least k + 1 |
| 3318 | [Find X-Sum of All K-Long Subarrays I](#p3318) · [▶ Hoạt hình](../../easy/3318-find-x-sum-of-all-k-long-subarrays-i/animation.html) | Dễ | Brute-force frequency count per window |
| 3321 | [Find X-Sum of All K-Long Subarrays II](#p3321) · [▶ Hoạt hình](../../hard/3321-find-x-sum-of-all-k-long-subarrays-ii/animation.html) | Khó | Sliding window with an offline-compressed Fenwick tree |
| 3325 | [Count Substrings With K-Frequency Characters I](#p3325) · [▶ Hoạt hình](../../medium/3325-count-substrings-with-k-frequency-characters-i/animation.html) | Trung bình | Sliding window |
| 3346 | [Maximum Frequency of an Element After Performing Operations I](#p3346) · [▶ Hoạt hình](../../medium/3346-maximum-frequency-of-an-element-after-performing-operations-i/animation.html) | Trung bình | Sorting, binary search and sliding window |
| 3347 | [Maximum Frequency of an Element After Performing Operations II](#p3347) · [▶ Hoạt hình](../../hard/3347-maximum-frequency-of-an-element-after-performing-operations-ii/animation.html) | Khó | Sorting, binary search and sliding window |
| 3364 | [Minimum Positive Sum Subarray](#p3364) · [▶ Hoạt hình](../../easy/3364-minimum-positive-sum-subarray/animation.html) | Dễ | Enumerate all subarrays with running sums |
| 3411 | [Maximum Subarray With Equal Products](#p3411) · [▶ Hoạt hình](../../easy/3411-maximum-subarray-with-equal-products/animation.html) | Dễ | Enumerate subarrays with running gcd, lcm and product, stop when the product is too big |
| 3413 | [Maximum Coins From K Consecutive Bags](#p3413) · [▶ Hoạt hình](../../medium/3413-maximum-coins-from-k-consecutive-bags/animation.html) | Trung bình | Sliding window anchored at segment ends, run on the line and its mirror |
| 3439 | [Reschedule Meetings for Maximum Free Time I](#p3439) · [▶ Hoạt hình](../../medium/3439-reschedule-meetings-for-maximum-free-time-i/animation.html) | Trung bình | Sliding window over gaps |
| 3445 | [Maximum Difference Between Even and Odd Frequency II](#p3445) · [▶ Hoạt hình](../../hard/3445-maximum-difference-between-even-and-odd-frequency-ii/animation.html) | Khó | Prefix sums with parity states and two pointers |
| 3578 | [Count Partitions With Max-Min Difference at Most K](#p3578) · [▶ Hoạt hình](../../medium/3578-count-partitions-with-max-min-difference-at-most-k/animation.html) | Trung bình | Prefix-sum DP with monotonic deques |
| 3589 | [Count Prime-Gap Balanced Subarrays](#p3589) · [▶ Hoạt hình](../../medium/3589-count-prime-gap-balanced-subarrays/animation.html) | Trung bình | Sieve plus sliding window with monotonic deques |
| 3634 | [Minimum Removals to Balance Array](#p3634) · [▶ Hoạt hình](../../medium/3634-minimum-removals-to-balance-array/animation.html) | Trung bình | Sort + sliding window |
| 3652 | [Best Time to Buy and Sell Stock using Strategy](#p3652) · [▶ Hoạt hình](../../medium/3652-best-time-to-buy-and-sell-stock-using-strategy/animation.html) | Trung bình | Prefix sums over every fixed-size window |
| 3679 | [Minimum Discards to Balance Inventory](#p3679) · [▶ Hoạt hình](../../medium/3679-minimum-discards-to-balance-inventory/animation.html) | Trung bình | Greedy sliding window over kept items |
| 3694 | [Distinct Points Reachable After Substring Removal](#p3694) · [▶ Hoạt hình](../../medium/3694-distinct-points-reachable-after-substring-removal/animation.html) | Trung bình | Fixed-size sliding window with a set of displacements |
| 3795 | [Minimum Subarray Length With Distinct Sum At Least K](#p3795) · [▶ Hoạt hình](../../medium/3795-minimum-subarray-length-with-distinct-sum-at-least-k/animation.html) | Trung bình | Sliding window with value counts |
| 3835 | [Count Subarrays With Cost Less Than or Equal to K](#p3835) · [▶ Hoạt hình](../../medium/3835-count-subarrays-with-cost-less-than-or-equal-to-k/animation.html) | Trung bình | Sliding window with monotonic max and min deques |
| 3859 | [Count Subarrays With K Distinct Integers](#p3859) · [▶ Hoạt hình](../../hard/3859-count-subarrays-with-k-distinct-integers/animation.html) | Khó | Two sliding windows for exactly k distinct plus a lazy min-heap of m-th-last positions |
| 3969 | [Valid Subarrays With Matching Sum Digits I](#p3969) · [▶ Hoạt hình](../../medium/3969-valid-subarrays-with-matching-sum-digits-i/animation.html) | Trung bình | Enumerate all subarrays with running sums |
| 4032 | [Longest Subarray With at Most K Distinct Prime Factors](#p4032) · [▶ Hoạt hình](../../medium/4032-longest-subarray-with-at-most-k-distinct-prime-factors/animation.html) | Trung bình | Sliding window + SPF sieve |
| 4043 | [Count Rotations With Exactly K Equal Adjacent Pairs](#p4043) · [▶ Hoạt hình](../../easy/4043-count-rotations-with-exactly-k-equal-adjacent-pairs/animation.html) | Dễ | Cyclic equal-pair count minus the cut pair |
| 4044 | [Count Good Cyclic Rotations](#p4044) · [▶ Hoạt hình](../../medium/4044-count-good-cyclic-rotations/animation.html) | Trung bình | Sliding window over the circular array |
| 4067 | [Longest Subarray With Restricted Pair Sums](#p4067) · [▶ Hoạt hình](../../medium/4067-longest-subarray-with-restricted-pair-sums/animation.html) | Trung bình | Sliding window with an incremental count of bad value pairs |

---

## <a id="p0003"></a>3. Longest Substring Without Repeating Characters

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/) · [Lời giải 4 ngôn ngữ](../../medium/0003-longest-substring-without-repeating-characters/) · **[▶ Xem hoạt hình](../../medium/0003-longest-substring-without-repeating-characters/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi, tìm độ dài của đoạn con liên tiếp dài nhất mà trong đó không có ký tự nào xuất hiện hai lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lengthOfLongestSubstring(s: string) → int`

```text
s = "abcabcbb"
→ 3

s = "bbbbb"
→ 1

s = "pwwkew"
→ 3
```

### Giải thích ví dụ

Đoạn `"abc"` gồm ba ký tự khác nhau, nên độ dài 3 đạt được. Chuỗi chỉ có ba loại ký tự `a`, `b`, `c`, vì vậy đoạn dài từ 4 trở lên chắc chắn có ký tự lặp lại.

### Giới hạn

- `0 ≤ s.length ≤ 10⁵`
- `s` gồm chữ cái tiếng Anh, chữ số, ký hiệu và dấu cách

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn `s[i..j]` và kiểm tra có ký tự trùng không. Có O(n²) đoạn, mỗi đoạn kiểm tra mất O(n) (hoặc O(1) nếu mở rộng dần với một tập hợp), tổng O(n²) đến O(n³).
- **Quan sát then chốt:** nếu `s[i..j]` đã có ký tự trùng, thì mọi đoạn `s[i..j']` với `j' > j` cũng trùng. Ngược lại, nếu `s[i..j]` không trùng thì mọi đoạn con của nó cũng không trùng. Điều kiện "không trùng" là **đơn điệu**, đúng dấu hiệu của cửa sổ trượt.
- Vậy với mỗi mép phải `right`, ta chỉ cần biết mép trái **nhỏ nhất** còn hợp lệ. Khi `right` tăng, mép trái đó chỉ có thể đứng yên hoặc tiến lên, không bao giờ lùi.
- **Câu hỏi đúng tiếp theo:** khi ký tự mới `ch` bị trùng, mép trái phải đi tới đâu? Tới ngay sau lần xuất hiện trước của `ch`. Nếu ta nhớ **chỉ số cuối cùng** của mỗi ký tự trong một bảng băm, ta nhảy thẳng tới đó trong O(1) thay vì bước từng ô.
- Bẫy nhỏ nhưng quan trọng: lần xuất hiện trước có thể đã nằm **bên trái cửa sổ** (đã bị loại từ trước). Khi đó không được kéo `left` lùi lại. Chuỗi `"abba"` là ví dụ kinh điển.

### Kiến thức cần có trước

- Bảng băm ánh xạ ký tự → chỉ số, như mẫu "ghi nhớ những gì đã thấy" ở [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Khái niệm đoạn con liên tiếp và chỉ số hai mép `left`, `right`.

### Ý tưởng và sơ đồ

Cửa sổ `[left, right]` luôn không có ký tự trùng. Với `s = "abba"`:

```mermaid
flowchart LR
    A["right=0, 'a'<br/>last: a→0<br/>cửa sổ 'a', dài 1"] --> B["right=1, 'b'<br/>last: b→1<br/>cửa sổ 'ab', dài 2"]
    B --> C["right=2, 'b' trùng<br/>last[b]=1 ≥ left=0<br/>left = 2, cửa sổ 'b'"]
    C --> D["right=3, 'a'<br/>last[a]=0 nhỏ hơn left=2<br/>KHÔNG lùi left<br/>cửa sổ 'ba', dài 2"]
    D --> R(["Đáp án 2"])
```

Nếu ở bước cuối ta quên điều kiện `last[ch] >= left` và đặt `left = 0 + 1 = 1`, cửa sổ thành `"bba"`, chứa ký tự trùng và cho đáp án sai là 3.

```mermaid
flowchart TD
    X["Đọc ký tự ch tại right"] --> Q{"ch đã gặp và<br/>last[ch] ≥ left?"}
    Q -- "Có (trùng trong cửa sổ)" --> J["left = last[ch] + 1"]
    Q -- "Không" --> U["Giữ nguyên left"]
    J --> W["last[ch] = right"]
    U --> W
    W --> B["best = max(best, right - left + 1)"]
    B --> X
```

### Các bước giải

1. Tạo bảng `last` rỗng (ký tự → chỉ số gần nhất), `left = 0`, `best = 0`.
2. Duyệt `right` từ 0 tới cuối chuỗi, ký tự `ch = s[right]`.
3. Nếu `ch` có trong `last` và `last[ch] >= left`, đặt `left = last[ch] + 1`.
4. Ghi `last[ch] = right`.
5. Cập nhật `best = max(best, right - left + 1)`.
6. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xử lý đúng một lần, mép trái chỉ nhảy tới, không lặp lại.
- **Bộ nhớ:** O(k) với k là số ký tự khác nhau (tối đa cỡ bảng chữ cái).

### Sau bài này bạn nên biết

- Mẫu **cửa sổ dài nhất hợp lệ**: mở phải, vi phạm thì thu trái, cập nhật đáp án sau mỗi bước.
- Khi biết chính xác vị trí gây lỗi, hãy **nhảy** mép trái thay vì thu từng bước bằng vòng `while`. Cả hai đều O(n), nhưng bản nhảy gọn hơn.
- Luôn kiểm tra thông tin cũ trong bảng băm còn "nằm trong cửa sổ" không. Dữ liệu cũ không bị xóa khỏi bảng, nên phải so với `left`.
- Có thể thay bảng băm bằng mảng 128 hoặc 256 ô khi biết bảng chữ cái là ASCII, nhanh hơn trong thực tế.

### Bài nâng cao gợi ý

- [424. Longest Repeating Character Replacement](#p0424): cửa sổ dài nhất nhưng điều kiện hợp lệ phức tạp hơn (được đổi tối đa k ký tự).
- [904. Fruit Into Baskets](#p0904): cửa sổ dài nhất chứa tối đa hai loại phần tử, cần bảng đếm thay vì chỉ số cuối.
- [992. Subarrays with K Different Integers](#p0992): đếm số đoạn có đúng K giá trị khác nhau bằng mẹo "tối đa K trừ tối đa K-1".
- [76. Minimum Window Substring](#p0076): chiều ngược lại, tìm cửa sổ **ngắn nhất** thỏa điều kiện.

### Bài liên quan (cùng tag)

- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)
- [438. Find All Anagrams in a String](#p0438) (Hash Table, Sliding Window, String)

---

## <a id="p0030"></a>30. Substring with Concatenation of All Words

**Độ khó:** Khó · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/substring-with-concatenation-of-all-words/) · [Lời giải 4 ngôn ngữ](../../hard/0030-substring-with-concatenation-of-all-words/) · **[▶ Xem hoạt hình](../../hard/0030-substring-with-concatenation-of-all-words/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi `s` và một danh sách từ có cùng độ dài. Tìm mọi vị trí bắt đầu trong `s` mà từ đó đọc ra được một khối gồm tất cả các từ nối liền nhau, mỗi từ dùng đúng số lần nó có trong danh sách, theo thứ tự bất kỳ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findSubstring(s: string, words: string[]) → int[]`

```text
s = "barfoothefoobarman", words = ["foo", "bar"]
→ [0, 9]

s = "wordgoodgoodgoodbestword"
words = ["word", "good", "best", "word"]
→ []

s = "barfoofoobarthefoobarman", words = ["bar", "foo", "the"]
→ [6, 9, 12]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Khối cần tìm dài 6 ký tự, là `"foobar"` hoặc `"barfoo"`. Từ vị trí 0 đọc được `"barfoo"`, từ vị trí 9 đọc được `"foobar"`, ngoài ra không còn chỗ nào khác, nên kết quả là `[0, 9]`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁴`
- `1 ≤ words.length ≤ 5000`
- `1 ≤ words[i].length ≤ 30`
- `s` và `words[i]` gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu `i`, cắt `n` khối độ dài `L` liên tiếp và so bảng đếm với danh sách từ. Có khoảng `|s|` vị trí, mỗi vị trí tốn O(n · L), tổng O(|s| · n · L). Nhiều phần việc bị lặp: hai vị trí cách nhau đúng `L` chia sẻ gần như toàn bộ các khối.
- **Quan sát 1:** vì mọi từ dài đúng `L`, một kết quả hợp lệ luôn được tạo bởi các khối bắt đầu tại `start, start + L, start + 2L, ...`. Các vị trí có cùng `start % L` nằm trên cùng một **làn** (track). Chỉ có `L` làn khác nhau.
- **Quan sát 2:** trên một làn, nếu coi mỗi khối dài `L` là một **token**, bài toán trở thành: tìm mọi cửa sổ gồm đúng `n` token liên tiếp có bảng đếm bằng bảng đếm của danh sách từ. Đó là cửa sổ trượt quen thuộc, chỉ khác là mỗi bước trượt `L` ký tự.
- **Điều kiện đơn điệu:** nếu cửa sổ có một từ xuất hiện **nhiều hơn** mức cần, mở rộng thêm không bao giờ sửa được, chỉ thu mép trái mới sửa được. Nếu gặp một khối **không phải từ nào**, mọi cửa sổ chứa nó đều hỏng, nên xóa sạch cửa sổ và bắt đầu lại ngay sau nó.
- Kết hợp lại: chạy `L` lượt (mỗi offset một lượt), mỗi lượt là một cửa sổ trượt tuyến tính trên các token.

### Kiến thức cần có trước

- Cửa sổ trượt với bảng đếm, như ở [3. Longest Substring Without Repeating Characters](#p0003).
- Đếm tần suất bằng bảng băm và so sánh hai "túi" phần tử (mẫu đếm tần suất ở [49. Group Anagrams](01-mang-va-bang-bam.md#p0049)).
- Cắt chuỗi con và chi phí của nó (cắt một khối dài `L` tốn O(L)).

### Ý tưởng và sơ đồ

Ví dụ `s = "barfoothefoobarman"`, từ `["foo", "bar"]`, `L = 3`. Có 3 làn: offset 0, 1, 2. Làn offset 0 cắt thành các token:

```mermaid
flowchart LR
    T0["0: bar"] --> T1["3: foo"] --> T2["6: the"] --> T3["9: foo"] --> T4["12: bar"] --> T5["15: man"]
```

Cửa sổ trượt trên làn này:

```mermaid
flowchart TD
    A["right=0 'bar': window {bar:1}, count 1"] --> B["right=3 'foo': window {bar:1, foo:1}<br/>count 2 = n → ghi nhận left = 0<br/>bỏ token trái, left = 3"]
    B --> C["right=6 'the': không phải từ<br/>xóa cửa sổ, left = 9"]
    C --> D["right=9 'foo': count 1"]
    D --> E["right=12 'bar': count 2 = n<br/>ghi nhận left = 9"]
    E --> F["right=15 'man': không phải từ, xóa"]
    F --> R(["Kết quả trên làn 0: [0, 9]"])
```

Các làn offset 1 và 2 không tìm thấy gì. Đáp án `[0, 9]`.

Xử lý khi một từ bị thừa: giả sử cần `{foo:1, bar:1}` mà cửa sổ đang là `foo bar foo`. Token `foo` thứ hai làm `window[foo] = 2 > 1`, ta thu trái từng token cho tới khi `foo` cũ bị loại; cửa sổ còn `bar foo` và vẫn tiếp tục được.

### Các bước giải

1. Tạo bảng `need` đếm số lần mỗi từ; `L` là độ dài một từ, `n` là số từ.
2. Với mỗi `offset` từ 0 tới `L - 1`: đặt `left = offset`, `count = 0`, `window` rỗng.
3. Cho `right` chạy `offset, offset + L, ...` khi còn đủ một khối; lấy `w = s[right : right + L]`.
4. Nếu `w` không có trong `need`: xóa `window`, `count = 0`, `left = right + L`, sang khối tiếp.
5. Ngược lại tăng `window[w]` và `count`; chừng nào `window[w] > need[w]`, bỏ khối tại `left`, `left += L`, giảm `count`.
6. Nếu `count == n`: ghi nhận `left`, rồi bỏ khối tại `left` để cửa sổ trượt tiếp.
7. Trả về danh sách vị trí đã ghi nhận.

### Độ phức tạp

- **Thời gian:** O(|s| · L). Có `L` làn, mỗi làn khoảng `|s| / L` token, mỗi token vào và ra cửa sổ tối đa một lần, mỗi lần cắt/băm tốn O(L).
- **Bộ nhớ:** O(n · L) cho hai bảng đếm.

### Sau bài này bạn nên biết

- Khi đơn vị dữ liệu là **khối độ dài cố định**, hãy tách thành `L` làn theo `index % L`, rồi áp dụng kỹ thuật quen thuộc trên từng làn.
- Một phần tử "không thể nằm trong đáp án" là **điểm cắt**: xóa sạch trạng thái và khởi động lại ngay sau nó.
- Biến `count` (số token trong cửa sổ) giúp kiểm tra "đủ chưa" trong O(1), không phải so cả hai bảng đếm.
- Danh sách từ có thể có từ **trùng nhau**, nên phải dùng bảng đếm chứ không phải tập hợp.
- Cẩn thận điều kiện dừng: chỉ xử lý khi còn đủ `L` ký tự (`right + L <= |s|`).

### Bài nâng cao gợi ý

- [438. Find All Anagrams in a String](#p0438): cùng ý tưởng nhưng token là một ký tự và cửa sổ có độ dài cố định.
- [567. Permutation in String](#p0567): phiên bản "có tồn tại không" của bài trên.
- [76. Minimum Window Substring](#p0076): cửa sổ ngắn nhất chứa đủ các ký tự cần, dùng bộ đếm "còn thiếu".

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)
- [438. Find All Anagrams in a String](#p0438) (Hash Table, Sliding Window, String)

---

## <a id="p0076"></a>76. Minimum Window Substring

**Độ khó:** Khó · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-window-substring/) · [Lời giải 4 ngôn ngữ](../../hard/0076-minimum-window-substring/) · **[▶ Xem hoạt hình](../../hard/0076-minimum-window-substring/animation.html)**

### Bài toán hỏi gì

Cho hai chuỗi `s` và `t`, tìm đoạn con liên tiếp ngắn nhất của `s` chứa đủ mọi ký tự của `t`, tính cả số lần lặp (nếu `t` có hai chữ `a` thì đoạn đó cần ít nhất hai chữ `a`). Nếu không có đoạn nào như vậy, trả về chuỗi rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minWindow(s: string, t: string) → string`

```text
s = "ADOBECODEBANC", t = "ABC"
→ "BANC"

s = "a", t = "a"
→ "a"

s = "a", t = "aa"
→ ""
```

### Giải thích ví dụ

Đoạn cuối `"BANC"` có đủ `A`, `B`, `C` và dài 4. Đoạn đầu `"ADOBEC"` cũng đủ ba chữ nhưng dài 6, và không có đoạn 3 ký tự nào gồm đúng ba chữ này. Ở ví dụ thứ ba, `t` cần hai chữ `a` mà `s` chỉ có một nên trả về chuỗi rỗng.

### Giới hạn

- `m = s.length`
- `n = t.length`
- `1 ≤ m, n ≤ 10⁵`
- `s` và `t` gồm chữ cái tiếng Anh viết hoa và viết thường

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn `s[i..j]`, đếm ký tự và so với `t`. O(|s|²) đoạn, mỗi lần so mất thêm thời gian; quá chậm với `|s|` cỡ 10⁵.
- **Quan sát đơn điệu:** nếu `s[i..j]` đã chứa đủ `t`, thì mọi đoạn rộng hơn cũng chứa đủ. Nếu `s[i..j]` chưa đủ, mọi đoạn con của nó cũng chưa đủ. Vậy với mỗi mép phải, ta chỉ quan tâm mép trái **xa nhất** mà cửa sổ vẫn đủ, và mép trái đó chỉ tiến lên khi mép phải tiến lên.
- Đây là mẫu **cửa sổ ngắn nhất đủ điều kiện**: mở rộng phải tới khi đủ, rồi thu trái chừng nào còn đủ, ghi nhận mỗi trạng thái đủ.
- **Câu hỏi khó hơn:** làm sao biết "cửa sổ đã đủ chưa" trong O(1)? So hai bảng đếm mỗi bước tốn O(cỡ bảng chữ cái). Mẹo: giữ `need[c]` là **số bản `c` cửa sổ còn thiếu** (âm nghĩa là thừa) và một số nguyên `missing` là tổng số ký tự còn thiếu. `missing` chỉ giảm khi cửa sổ nhận một ký tự mà `need` của nó còn dương, tức là ký tự đó thực sự có ích. Cửa sổ đủ khi và chỉ khi `missing == 0`.
- Khi thu trái: ký tự có `need < 0` là **thừa**, bỏ đi không ảnh hưởng. Gặp ký tự đầu tiên có `need == 0` thì dừng: bỏ nó là thiếu.

### Kiến thức cần có trước

- Cửa sổ trượt cơ bản ở [3. Longest Substring Without Repeating Characters](#p0003).
- Đếm tần suất bằng mảng 128 ô (ký tự ASCII) hoặc bảng băm.
- Ý tưởng "giữ một tổng hợp thay vì so cả cấu trúc" để kiểm tra điều kiện trong O(1).

### Ý tưởng và sơ đồ

Vòng đời của cửa sổ là luân phiên giữa hai trạng thái:

```mermaid
stateDiagram-v2
    [*] --> ChuaDu
    ChuaDu: Chưa đủ (missing lớn hơn 0)
    Du: Đủ (missing = 0)
    ChuaDu --> ChuaDu: mở phải, ký tự không giúp
    ChuaDu --> Du: mở phải, missing về 0
    Du --> Du: thu trái, bỏ ký tự thừa (need âm)
    Du --> ChuaDu: ghi nhận đáp án, bỏ thêm một ký tự cần
```

Ví dụ `s = "ADOBECODEBANC"`, `t = "ABC"`:

```mermaid
flowchart TD
    A["Mở phải tới right=5 'C'<br/>cửa sổ ADOBEC, missing = 0"] --> B["Không có ký tự thừa ở trái<br/>ghi nhận ADOBEC, dài 6"]
    B --> C["Bỏ 'A', missing = 1, left = 1"]
    C --> D["Mở phải tới right=10 'A'<br/>cửa sổ DOBECODEBA, missing = 0"]
    D --> E["Thu trái bỏ D, O, B, E (đều thừa)<br/>dừng ở 'C' vì need[C] = 0<br/>cửa sổ CODEBA, dài 6"]
    E --> F["Bỏ 'C', missing = 1"]
    F --> G["Mở phải tới right=12 'C', missing = 0<br/>thu trái tới 'B': cửa sổ BANC, dài 4"]
    G --> R(["Đáp án BANC"])
```

(Ở bước thu trái thứ hai, `B` đầu tiên là thừa vì cửa sổ có hai chữ `B`, nên bị bỏ; vòng thu dừng ở ký tự đầu tiên mà `need` bằng 0.)

### Các bước giải

1. Đếm `need[c]` cho mọi ký tự của `t`; `missing = len(t)`; `left = 0`; đáp án tốt nhất chưa có.
2. Duyệt `right` qua `s`, ký tự `c = s[right]`:
   - nếu `need[c] > 0` thì giảm `missing`; sau đó giảm `need[c]` (có thể xuống âm).
3. Khi `missing == 0`:
   - chừng nào `need[s[left]] < 0`: tăng `need[s[left]]`, tăng `left` (bỏ ký tự thừa);
   - so `right - left + 1` với đáp án tốt nhất, ghi nhận nếu ngắn hơn;
   - tăng `need[s[left]]`, tăng `missing`, tăng `left` (cố ý phá cửa sổ để tìm cửa sổ tiếp theo).
4. Trả về đoạn tốt nhất, hoặc `""` nếu chưa ghi nhận lần nào.

### Độ phức tạp

- **Thời gian:** O(|s| + |t|), mỗi chỉ số vào và ra khỏi cửa sổ tối đa một lần.
- **Bộ nhớ:** O(1), một mảng cố định 128 bộ đếm.

### Sau bài này bạn nên biết

- Mẫu **cửa sổ ngắn nhất**: điều kiện "đủ" được ghi nhận **bên trong** vòng thu trái, khác với mẫu dài nhất ghi nhận sau khi đã sửa cho hợp lệ.
- Kỹ thuật **bộ đếm còn thiếu** (`missing`) biến phép so hai bảng đếm thành phép so một số nguyên.
- Cho phép `need` âm để biểu diễn "thừa" giúp gộp hai bảng (cần và đang có) thành một.
- Lưu vị trí và độ dài đáp án, chỉ cắt chuỗi một lần ở cuối, tránh tạo chuỗi con ở mỗi bước.
- Bẫy: ký tự lặp trong `t` (phải đếm, không dùng tập hợp), và trường hợp `t` dài hơn `s`.

### Bài nâng cao gợi ý

- [209. Minimum Size Subarray Sum](#p0209): cùng mẫu cửa sổ ngắn nhất, điều kiện "đủ" là tổng không nhỏ hơn đích.
- [567. Permutation in String](#p0567): cửa sổ độ dài cố định với bảng đếm, kiểm tra hoán vị.
- [632. Smallest Range Covering Elements from K Lists](#p0632): cửa sổ ngắn nhất phủ đủ K nhóm, sau khi trộn và sắp xếp.
- [239. Sliding Window Maximum](#p0239): cửa sổ cố định nhưng trạng thái là giá trị lớn nhất, cần hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)
- [438. Find All Anagrams in a String](#p0438) (Hash Table, Sliding Window, String)

---

## <a id="p0209"></a>209. Minimum Size Subarray Sum

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-size-subarray-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0209-minimum-size-subarray-sum/) · **[▶ Xem hoạt hình](../../medium/0209-minimum-size-subarray-sum/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên **dương** và một ngưỡng `target`. Tìm độ dài ngắn nhất của một đoạn con liên tiếp có tổng **không nhỏ hơn** `target`; nếu không đoạn nào đạt, trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSubArrayLen(target: int, nums: int[]) → int`

```text
target = 7, nums = [2, 3, 1, 2, 4, 3]
→ 2

target = 4, nums = [1, 4, 4]
→ 1

target = 11, nums = [1, 1, 1, 1, 1, 1, 1, 1]
→ 0
```

### Giải thích ví dụ

Đoạn `[4, 3]` ở cuối có tổng 7, vừa đạt ngưỡng với 2 phần tử. Không phần tử nào tự nó đạt 7 nên không thể ngắn hơn. Ở ví dụ thứ ba, cộng cả tám số 1 cũng chỉ được 8, chưa tới 11, nên trả về 0.

### Giới hạn

- `1 ≤ target ≤ 10⁹`
- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm đầu `i`, cộng dần sang phải đến khi đủ ngưỡng: O(n²). Với tổng tiền tố cũng chỉ giúp tính tổng mỗi đoạn nhanh hơn, số đoạn vẫn là O(n²).
- **Quan sát then chốt:** mọi phần tử đều dương. Hệ quả là tổng của một đoạn có tính **đơn điệu**: kéo dài đoạn sang phải thì tổng tăng, cắt bớt đầu bên trái thì tổng giảm. Vậy nếu đoạn `[left, right]` đã đủ ngưỡng thì mọi đoạn dài hơn có cùng `right` cũng đủ, nhưng chúng không thể ngắn hơn, nên không cần xét.
- Câu hỏi đúng cho mỗi `right` là: *điểm đầu xa nhất về bên phải mà đoạn vẫn đủ ngưỡng là đâu?* Khi `right` tăng, điểm đầu đó **không bao giờ lùi lại** (thêm phần tử chỉ làm tổng lớn hơn). Đây đúng là điều kiện để dùng **cửa sổ trượt co giãn**: hai con trỏ cùng chạy một chiều, mỗi con trỏ đi tối đa `n` bước.
- **Lưu ý về điều kiện "dương":** nếu mảng có số âm, tính đơn điệu biến mất và cửa sổ trượt sai; khi đó cần tổng tiền tố kết hợp hàng đợi đơn điệu (xem bài nâng cao 862).
- Cách thứ hai (tag Binary Search): tổng tiền tố tăng ngặt, nên với mỗi `i` có thể tìm nhị phân điểm cuối nhỏ nhất, được O(n log n). Đáng biết, nhưng cửa sổ trượt vừa nhanh hơn vừa gọn hơn.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ cùng chiều ([3. Longest Substring Without Repeating Characters](#p0003) là ví dụ cửa sổ trượt kinh điển).
- Tổng tiền tố và tìm kiếm nhị phân, nếu muốn tự cài cách O(n log n).

### Ý tưởng và sơ đồ

Mỗi bước: mở rộng phải một ô, rồi co trái chừng nào tổng vẫn đủ ngưỡng. Quy tắc này gói trong một vòng lặp:

```mermaid
flowchart TD
    A["right tiến 1 ô<br/>window += nums[right]"] --> Q{"window >= target?"}
    Q -- "Có" --> U["best = min(best, right - left + 1)<br/>window -= nums[left], left tiến 1"]
    U --> Q
    Q -- "Không" --> N{"Còn phần tử?"}
    N -- "Có" --> A
    N -- "Không" --> R(["best nếu đã cập nhật, ngược lại 0"])
```

Vết chạy với `nums = [2, 3, 1, 2, 4, 3]`, `target = 7`:

```mermaid
flowchart LR
    S1["[2,3,1,2]<br/>tổng 8, dài 4"] --> S2["co: [3,1,2]<br/>tổng 6"]
    S2 --> S3["thêm 4: [3,1,2,4]<br/>tổng 10, dài 4"]
    S3 --> S4["co: [1,2,4]<br/>tổng 7, dài 3"]
    S4 --> S5["co: [2,4] tổng 6<br/>thêm 3: [2,4,3] tổng 9"]
    S5 --> S6["co: [4,3]<br/>tổng 7, dài 2"]
    S6 --> S7(["best = 2"])
```

### Các bước giải

1. `left = 0`, `window = 0`, `best = n + 1` (giá trị "chưa tìm thấy").
2. Với mỗi `right`, cộng `nums[right]` vào `window`.
3. Trong khi `window >= target`: cập nhật `best`, trừ `nums[left]`, tăng `left`.
4. Trả về `best` nếu `best <= n`, ngược lại trả về 0.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được thêm vào và bỏ ra khỏi cửa sổ nhiều nhất một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Cửa sổ trượt chỉ đúng khi điều kiện **đơn điệu theo độ dài cửa sổ**; với mảng toàn số dương, "tổng ≥ ngưỡng" thỏa điều đó.
- Mẫu "tìm cửa sổ **ngắn nhất** thỏa điều kiện": cập nhật đáp án **bên trong** vòng co trái. Ngược lại, "tìm cửa sổ **dài nhất**": co cho đến khi hợp lệ rồi cập nhật bên ngoài.
- Dùng giá trị canh `n + 1` thay vì vô cực để tránh trường hợp đặc biệt khi trả về 0.
- Trong C#, cộng dồn có thể dùng `long` cho an toàn khi ràng buộc lớn hơn.

### Bài nâng cao gợi ý

- [76. Minimum Window Substring](#p0076): cửa sổ ngắn nhất chứa đủ các ký tự, cùng khuôn co–giãn nhưng điều kiện phức tạp hơn.
- [862. Shortest Subarray with Sum at Least K](#p0862): cùng câu hỏi nhưng có số âm, cần tổng tiền tố và hàng đợi đơn điệu.
- [713. Subarray Product Less Than K](#p0713): cửa sổ trượt với tích, đếm số đoạn thay vì tìm độ dài.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): tổng đúng bằng K và có số âm, chuyển sang tổng tiền tố với bảng băm.

### Bài liên quan (cùng tag)

- [713. Subarray Product Less Than K](#p0713) (Array, Binary Search, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1004. Max Consecutive Ones III](#p1004) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Prefix Sum, Sliding Window)
- [2106. Maximum Fruits Harvested After at Most K Steps](#p2106) (Array, Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p0220"></a>220. Contains Duplicate III

**Độ khó:** Khó · **Tag:** Array, Sliding Window, Sorting, Bucket Sort, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/contains-duplicate-iii/) · [Lời giải 4 ngôn ngữ](../../hard/0220-contains-duplicate-iii/) · **[▶ Xem hoạt hình](../../hard/0220-contains-duplicate-iii/animation.html)**

### Bài toán hỏi gì

Kiểm tra xem trong mảng có hai vị trí khác nhau cách nhau không quá `indexDiff` chỉ số, đồng thời giá trị chênh nhau không quá `valueDiff` hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `containsNearbyAlmostDuplicate(nums: int[], indexDiff: int, valueDiff: int) → bool`

```text
nums = [1, 2, 3, 1], indexDiff = 3, valueDiff = 0
→ true

nums = [1, 5, 9, 1, 5, 9], indexDiff = 2, valueDiff = 3
→ false

nums = [1, 3], indexDiff = 1, valueDiff = 1
→ false
```

### Giải thích ví dụ

`valueDiff = 0` đòi hai giá trị bằng nhau: hai số 1 ở chỉ số 0 và 3 cách nhau đúng 3 nên thỏa. Ở ví dụ thứ hai, hai vị trí cách nhau không quá 2 luôn có giá trị chênh ít nhất 4, vượt quá 3, nên kết quả là `false`.

### Giới hạn

- `2 ≤ nums.length ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`
- `1 ≤ indexDiff ≤ nums.length`
- `0 ≤ valueDiff ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** so mỗi phần tử với `indexDiff` phần tử trước nó: O(n·indexDiff), tức O(n²) khi `indexDiff` lớn.
- **Tách hai điều kiện.** Điều kiện chỉ số là một **cửa sổ trượt**: đứng ở `i`, chỉ `indexDiff` giá trị ngay trước có ý nghĩa (như [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219)). Điều kiện giá trị biến câu hỏi thành: *trong cửa sổ, có giá trị nào nằm trong đoạn `[x - valueDiff, x + valueDiff]` không?*
- **Cách thứ nhất, tập hợp có thứ tự:** giữ cửa sổ trong một cây cân bằng, tìm phần tử nhỏ nhất `≥ x - valueDiff` rồi xem nó có `≤ x + valueDiff` không. Mỗi bước O(log k). Tốt, nhưng Python và JS không có sẵn cấu trúc này.
- **Câu hỏi then chốt:** ta không cần **thứ tự đầy đủ**, chỉ cần biết "có ai đủ gần không". Hãy **chia trục số thành các xô** rộng `w = valueDiff + 1`, xô của `x` là `floor(x / w)`:
  - Hai giá trị **cùng xô** luôn chênh nhau tối đa `valueDiff` → gặp xô đã có người là có đáp án ngay. Hệ quả: mỗi xô trong cửa sổ chứa **nhiều nhất một** giá trị, nên bảng băm `xô → giá trị` là đủ.
  - Giá trị đủ gần cũng có thể nằm ở **xô kề bên** (`b - 1` hoặc `b + 1`), phải so trực tiếp.
  - Xô xa hơn thì chắc chắn chênh nhau hơn `valueDiff`, bỏ qua.
- Đây là nguyên lý chuồng bồ câu áp dụng cho khoảng giá trị: chọn độ rộng xô sao cho "cùng xô" đồng nghĩa "đủ gần".

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định ([219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219)).
- Bảng băm ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Phép chia lấy phần nguyên **làm tròn xuống** với số âm (khác với chia làm tròn về 0).

### Ý tưởng và sơ đồ

Các xô với `valueDiff = 3` (độ rộng `w = 4`):

```mermaid
flowchart LR
    BM1["xô -1<br/>-4 … -1"] --- B0["xô 0<br/>0 … 3"] --- B1["xô 1<br/>4 … 7"] --- B2["xô 2<br/>8 … 11"]
```

Một giá trị `x = 5` (xô 1) có thể gần một giá trị ở xô 0 (ví dụ 3, chênh 2) hoặc xô 2 (ví dụ 8, chênh 3), nhưng không bao giờ gần giá trị ở xô -1 hay xô 3. Quy trình cho mỗi phần tử:

```mermaid
flowchart TD
    X["x = nums[i], b = floor(x / w)"] --> S{"xô b đã có giá trị?"}
    S -- "Có" --> T(["true"])
    S -- "Không" --> L{"xô b-1 có giá trị y<br/>với x - y ≤ valueDiff?"}
    L -- "Có" --> T
    L -- "Không" --> R{"xô b+1 có giá trị y<br/>với y - x ≤ valueDiff?"}
    R -- "Có" --> T
    R -- "Không" --> P["buckets[b] = x"]
    P --> O{"i ≥ indexDiff?"}
    O -- "Có" --> D["xóa xô của nums[i - indexDiff]<br/>(ra khỏi cửa sổ)"]
    O -- "Không" --> NX["sang i + 1"]
    D --> NX
```

### Các bước giải

1. Đặt `w = valueDiff + 1`, bảng băm rỗng `buckets` (mã xô → giá trị).
2. Với mỗi `i`, `x = nums[i]`, `b = floor(x / w)`:
   - xô `b` đã có → trả về true;
   - xô `b - 1` hoặc `b + 1` có giá trị chênh với `x` không quá `valueDiff` → trả về true;
   - lưu `buckets[b] = x`;
   - nếu `i >= indexDiff`, xóa xô của `nums[i - indexDiff]`.
3. Trả về false.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử chỉ tra cứu ba xô và xóa một xô.
- **Bộ nhớ:** O(min(n, indexDiff)), mỗi giá trị trong cửa sổ chiếm một xô.

### Sau bài này bạn nên biết

- **Chia xô** (bucketing) thay thế cho tập hợp có thứ tự khi câu hỏi chỉ là "có phần tử nào trong khoảng ±d không".
- Chọn độ rộng `valueDiff + 1`, không phải `valueDiff`: với `valueDiff = 0`, độ rộng 0 sẽ gây chia cho 0, còn độ rộng 1 biến bài thành [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219).
- **Số âm:** dùng chia làm tròn xuống. Trong C# phép `/` làm tròn về 0, nên `-1 / 2` và `1 / 2` cùng ra 0, gộp sai hai giá trị chênh nhau 2 vào một xô; cần hàm `floor` riêng. Python `//` và `Math.floor` trong JS đã đúng.
- **Tràn số:** `valueDiff + 1` và hiệu hai giá trị có thể vượt int 32 bit; dùng `long` trong C#.
- Xóa phần tử ra khỏi cửa sổ **sau** khi xét phần tử hiện tại, để cửa sổ luôn chứa đúng `indexDiff` giá trị trước `i`.

### Bài nâng cao gợi ý

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219): phiên bản `valueDiff = 0`, chỉ cần bảng băm.
- [164. Maximum Gap](17-sap-xep-heap-chia-de-tri.md#p0164): tìm khoảng cách lớn nhất giữa hai phần tử liên tiếp sau khi sắp xếp, cũng dùng chia xô và nguyên lý chuồng bồ câu để đạt O(n).
- [239. Sliding Window Maximum](#p0239): một bài cửa sổ trượt khác, cần hàng đợi hai đầu đơn điệu để lấy max trong O(1).

### Bài liên quan (cùng tag)

- [164. Maximum Gap](17-sap-xep-heap-chia-de-tri.md#p0164) (Array, Bucket Sort, Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Ordered Set, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Bucket Sort, Sorting)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Sliding Window, Sorting)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Sliding Window, Sorting)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Sliding Window, Sorting)

---

## <a id="p0239"></a>239. Sliding Window Maximum

**Độ khó:** Khó · **Tag:** Array, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue, Range Minimum/Maximum Query · [Đề bài trên LeetCode](https://leetcode.com/problems/sliding-window-maximum/) · [Lời giải 4 ngôn ngữ](../../hard/0239-sliding-window-maximum/) · **[▶ Xem hoạt hình](../../hard/0239-sliding-window-maximum/animation.html)**

### Bài toán hỏi gì

Một cửa sổ độ rộng cố định `k` trượt trên mảng số nguyên từ trái sang phải, mỗi lần một bước. Với mỗi vị trí của cửa sổ, cho biết giá trị lớn nhất nằm trong nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSlidingWindow(nums: int[], k: int) → int[]`

```text
nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3
→ [3, 3, 5, 5, 6, 7]

nums = [1], k = 1
→ [1]

nums = [4, -2, 7], k = 1
→ [4, -2, 7]
```

### Giải thích ví dụ

Cửa sổ rộng 3 có sáu vị trí. Hai cửa sổ đầu `[1, 3, -1]` và `[3, -1, -3]` đều có số lớn nhất là `3`, hai cửa sổ tiếp theo `[-1, -3, 5]` và `[-3, 5, 3]` là `5`, rồi `[5, 3, 6]` là `6` và `[3, 6, 7]` là `7`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- `1 ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi cửa sổ, quét `k` phần tử để tìm max: O(n·k). Với `n` và `k` cùng cỡ 10^5 thì quá chậm.
- **Cải tiến thứ nhất: heap.** Giữ một max-heap các cặp (giá trị, chỉ số). Đỉnh heap là ứng viên; nếu chỉ số của đỉnh đã rời cửa sổ thì bỏ đi ("xóa lười"). Được O(n log n), đã chấp nhận được, nhưng heap đang lưu rất nhiều phần tử **vô dụng**.
- **Câu hỏi then chốt:** phần tử nào chắc chắn **không bao giờ** là max nữa? Giả sử `y` nằm trước `x` và `y <= x`. Mọi cửa sổ còn chứa `y` trong tương lai đều chứa `x` (vì `x` rời cửa sổ sau `y`). Vậy `y` không bao giờ thắng được `x`: **`y` có thể bị loại ngay** khi `x` xuất hiện.
- Sau khi loại hết những phần tử "bị lấn át" như vậy, các phần tử còn lại có giá trị **giảm dần nghiêm ngặt** theo thứ tự xuất hiện. Phần tử đầu tiên là lớn nhất, chính là đáp án của cửa sổ.
- Cấu trúc phù hợp là **hàng đợi hai đầu (deque) đơn điệu** chứa chỉ số:
  - thêm ở **cuối**: trước khi thêm `x`, bỏ khỏi cuối mọi phần tử `<= x`;
  - bỏ ở **đầu**: khi chỉ số đầu đã trượt ra khỏi cửa sổ.
- Mỗi chỉ số vào deque một lần và ra tối đa một lần, nên tổng công việc là O(n) dù có vòng `while` lồng bên trong.

### Kiến thức cần có trước

- Cửa sổ trượt cơ bản: [3. Longest Substring Without Repeating Characters](#p0003), [209. Minimum Size Subarray Sum](#p0209).
- Hàng đợi hai đầu (deque): thêm/bớt ở cả hai đầu trong O(1).
- Ngăn xếp đơn điệu (monotonic stack): [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084) dùng cùng ý tưởng "loại phần tử bị lấn át".
- Phân tích khấu hao (amortized): vòng lặp lồng nhưng tổng số thao tác vẫn tuyến tính.

### Ý tưởng và sơ đồ

Theo dõi deque (ghi giá trị cho dễ đọc, thực tế lưu chỉ số) với `nums = [1, 3, -1, -3, 5, 3, 6, 7]`, `k = 3`:

```mermaid
flowchart TD
    A["i=0, x=1<br/>deque: [1]"] --> B["i=1, x=3: bỏ 1<br/>deque: [3]"]
    B --> C["i=2, x=-1<br/>deque: [3, -1]<br/>max = 3"]
    C --> D["i=3, x=-3<br/>deque: [3, -1, -3]<br/>max = 3"]
    D --> E["i=4, x=5: bỏ -3, -1, 3<br/>deque: [5]<br/>max = 5"]
    E --> F["i=5, x=3<br/>deque: [5, 3]<br/>max = 5"]
    F --> G["i=6, x=6: bỏ 3, 5<br/>deque: [6]<br/>max = 6"]
    G --> H["i=7, x=7: bỏ 6<br/>deque: [7]<br/>max = 7"]
```

Kết quả: `[3, 3, 5, 5, 6, 7]`. Để ý ở `i = 4`, số 3 đầu deque vừa bị loại vì nhỏ hơn 5 (và đằng nào nó cũng sắp rời cửa sổ).

Xử lý một phần tử mới:

```mermaid
flowchart TD
    S["Phần tử mới nums[i]"] --> Q1{"Cuối deque có giá trị <= nums[i]?"}
    Q1 -- "Có" --> P["Bỏ phần tử cuối"] --> Q1
    Q1 -- "Không" --> PU["Thêm i vào cuối"]
    PU --> Q2{"Chỉ số đầu <= i - k?"}
    Q2 -- "Có" --> PF["Bỏ phần tử đầu"] --> Q3
    Q2 -- "Không" --> Q3{"i >= k - 1?"}
    Q3 -- "Có" --> OUT["Ghi nums[đầu deque] vào kết quả"]
    Q3 -- "Không" --> NX(["Sang i tiếp theo"])
    OUT --> NX
```

### Các bước giải

1. Tạo deque rỗng chứa chỉ số và mảng kết quả.
2. Với mỗi `i`:
   1. Khi deque khác rỗng và `nums[cuối] <= nums[i]`, bỏ phần tử cuối.
   2. Thêm `i` vào cuối.
   3. Nếu chỉ số đầu `<= i - k`, bỏ phần tử đầu.
   4. Nếu `i >= k - 1`, ghi `nums[đầu]` vào kết quả.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được thêm và bỏ tối đa một lần.
- **Bộ nhớ:** O(k) cho deque (bản JS/TS/C# dùng mảng có con trỏ đầu nên chiếm O(n)), cộng mảng kết quả.

### Sau bài này bạn nên biết

- **Loại phần tử bị lấn át** là ý tưởng chung của ngăn xếp và hàng đợi đơn điệu: phần tử cũ hơn và "yếu hơn" không bao giờ là đáp án nữa.
- Lưu **chỉ số** thay vì giá trị để biết khi nào phần tử rời cửa sổ.
- Chọn `<=` (chứ không phải `<`) khi loại giúp deque gọn hơn; cả hai đều đúng nếu xử lý hết hạn theo chỉ số.
- Đổi chiều so sánh để có **min** trên cửa sổ trượt. Hai deque (một tăng, một giảm) cho cả min và max cùng lúc.
- Trong JavaScript, `Array.shift()` là O(n); hãy dùng con trỏ đầu thay vì `shift`.

### Bài nâng cao gợi ý

- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438): cửa sổ co giãn với hai deque đơn điệu cho min và max.
- [862. Shortest Subarray with Sum at Least K](#p0862): deque đơn điệu trên tổng tiền tố, khi có số âm.
- [1696. Jump Game VI](07-ngan-xep.md#p1696): quy hoạch động mà mỗi bước cần max của `k` trạng thái trước, tối ưu bằng deque đơn điệu.
- [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084): ngăn xếp đơn điệu, người anh em của deque đơn điệu.

### Bài liên quan (cùng tag)

- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1499. Max Value of Equation](#p1499) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [2398. Maximum Number of Robots Within Budget](#p2398) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [2762. Continuous Subarrays](#p2762) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)

---

## <a id="p0424"></a>424. Longest Repeating Character Replacement

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-repeating-character-replacement/) · [Lời giải 4 ngôn ngữ](../../medium/0424-longest-repeating-character-replacement/) · **[▶ Xem hoạt hình](../../medium/0424-longest-repeating-character-replacement/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ hoa và số `k`. Được đổi tối đa `k` ký tự thành bất kỳ chữ nào, hãy tìm độ dài lớn nhất của một đoạn con liên tiếp có thể biến thành toàn một chữ cái.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `characterReplacement(s: string, k: int) → int`

```text
s = "ABAB", k = 2
→ 4

s = "AABABBA", k = 1
→ 4

s = "A", k = 0
→ 1
```

### Giải thích ví dụ

Đổi hai chữ `B` thành `A` (hoặc ngược lại) thì cả chuỗi thành `"AAAA"`, dài 4. Ở ví dụ thứ hai chỉ được đổi 1 ký tự: đoạn đầu `"AABA"` thành `"AAAA"` cũng dài 4, còn mọi đoạn dài 5 đều cần đổi ít nhất 2 ký tự.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết hoa
- `0 ≤ k ≤ s.length`

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn con, đếm chữ cái nhiều nhất, kiểm tra phần còn lại có ≤ k không. O(n²) đoạn.
- **Điều kiện của một đoạn tốt:** giữ nguyên chữ cái xuất hiện nhiều nhất, đổi hết phần còn lại. Đoạn hợp lệ khi `độ dài − maxFreq ≤ k`. Nếu một đoạn hợp lệ thì mọi đoạn con của nó cũng hợp lệ: điều kiện **đơn điệu**, nên dùng được cửa sổ trượt.
- **Mẹo làm bài này đẹp:** ta chỉ quan tâm cửa sổ **dài hơn** kỷ lục hiện tại. Vậy khi cửa sổ vi phạm, không cần thu nhỏ hẳn; chỉ cần **trượt** cả hai mép đi một bước, giữ nguyên độ dài. Cửa sổ không bao giờ co lại, và độ dài cuối cùng chính là đáp án.
- Hệ quả bất ngờ: `maxFreq` không cần giảm khi bỏ ký tự ở mép trái. Giá trị cũ (có thể lỗi thời) chỉ khiến ta không mở rộng cửa sổ, mà để mở rộng thật sự thì cần một tần suất mới **lớn hơn** kỷ lục, và lúc đó `maxFreq` sẽ được cập nhật đúng.

### Kiến thức cần có trước

- Cửa sổ trượt cơ bản ở [3. Longest Substring Without Repeating Characters](#p0003).
- Đếm tần suất bằng mảng 26 phần tử.

### Ý tưởng và sơ đồ

Với `s = "AABABBA"`, `k = 1`:

```mermaid
flowchart LR
    A["r=0..3: 'AABA'<br/>maxFreq A=3<br/>4−3=1 ≤ k, dài 4"] --> B["r=4: 'AABAB'<br/>5−3=2 vượt k<br/>trượt: bỏ 'A', left=1"]
    B --> C["r=5: 'ABABB'<br/>B=3, maxFreq 3<br/>5−3=2 vượt k, left=2"]
    C --> D["r=6: 'BABBA'<br/>B=3, 5−3=2 vượt k<br/>left=3"]
    D --> R(["n − left = 7 − 3 = 4"])
```

Quy tắc ở mỗi bước:

```mermaid
flowchart TD
    X["Thêm s[right], cập nhật maxFreq"] --> Q{"dài − maxFreq vượt k?"}
    Q -- "Có" --> S["Bỏ s[left], left += 1<br/>(độ dài giữ nguyên)"]
    Q -- "Không" --> G["Cửa sổ dài thêm 1"]
    S --> X
    G --> X
```

### Các bước giải

1. Mảng đếm `count[26]`, `left = 0`, `maxFreq = 0`.
2. Với mỗi `right`: tăng `count[s[right]]`, cập nhật `maxFreq`.
3. Nếu `right − left + 1 − maxFreq > k`: giảm `count[s[left]]`, tăng `left` một lần.
4. Trả về `n − left`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), 26 bộ đếm.

### Sau bài này bạn nên biết

- Dạng "đoạn dài nhất sao cho số phần tử cần sửa ≤ k" là cửa sổ trượt với điều kiện `độ dài − phần giữ lại ≤ k`.
- Kỹ thuật **cửa sổ không co**: chỉ cần trượt khi vi phạm, vì ta tìm cực đại.
- Bẫy: nếu viết theo kiểu co cửa sổ bằng `while`, phải tính lại `maxFreq` cho đúng; kiểu trượt một bước thì không cần.

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](#p1004): cùng khuôn mẫu, mảng nhị phân, đổi tối đa k số 0.
- [2024. Maximize the Confusion of an Exam](#p2024): gần như y hệt bài này với hai ký tự T/F.
- [76. Minimum Window Substring](#p0076): cửa sổ trượt tìm đoạn ngắn nhất, điều kiện phức tạp hơn.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [438. Find All Anagrams in a String](#p0438) (Hash Table, Sliding Window, String)

---

## <a id="p0438"></a>438. Find All Anagrams in a String

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-anagrams-in-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/0438-find-all-anagrams-in-a-string/) · **[▶ Xem hoạt hình](../../medium/0438-find-all-anagrams-in-a-string/animation.html)**

### Bài toán hỏi gì

Cho hai chuỗi chữ thường `s` và `p`, tìm tất cả các vị trí bắt đầu trong `s` mà đoạn con dài `len(p)` tại đó là một hoán vị (anagram) của `p`. Trả về các vị trí theo thứ tự tăng dần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findAnagrams(s: string, p: string) → int[]`

```text
s = "cbaebabacd", p = "abc"
→ [0, 6]

s = "abab", p = "ab"
→ [0, 1, 2]

s = "a", p = "ab"
→ []
```

### Giải thích ví dụ

Tại vị trí 0, đoạn dài 3 là `"cba"`; tại vị trí 6 là `"bac"`. Cả hai đều gồm đúng một chữ `a`, một `b`, một `c`. Các đoạn khác đều thiếu chữ, ví dụ `"bab"` ở vị trí 4 không có `c`.

### Giới hạn

- `1 ≤ s.length, p.length ≤ 3·10⁴`
- `s` và `p` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí, cắt đoạn con rồi sắp xếp hoặc đếm lại từ đầu để so với `p`: O(n·m).
- **Quan sát 1:** hai chuỗi là anagram khi và chỉ khi **bảng đếm ký tự** giống nhau (như [242. Valid Anagram](01-mang-va-bang-bam.md#p0242)).
- **Quan sát 2:** mọi đoạn cần xét có **cùng độ dài** `m`. Hai đoạn liên tiếp chỉ khác nhau một ký tự ở đầu và một ký tự ở cuối. Đây là **cửa sổ trượt cố định kích thước**: thêm một ký tự bên phải, bỏ một ký tự bên trái, cập nhật bảng đếm trong O(1).
- **Tối ưu so sánh:** so sánh hai bảng 26 ô mỗi bước tốn O(26), vẫn chấp nhận được. Gọn hơn nữa: giữ biến `matched` là số chữ cái có số đếm trong cửa sổ **bằng đúng** số cần. Mỗi lần một ô thay đổi 1 đơn vị, `matched` thay đổi tối đa 1. Cửa sổ là anagram khi `matched == 26`.

### Kiến thức cần có trước

- Bảng tần suất 26 ký tự, như [242. Valid Anagram](01-mang-va-bang-bam.md#p0242).
- Cửa sổ trượt cơ bản ở [3. Longest Substring Without Repeating Characters](#p0003).

### Ý tưởng và sơ đồ

Với `s = "cbaebabacd"`, `p = "abc"` (cửa sổ dài 3):

```mermaid
flowchart LR
    W0["0: 'cba'<br/>khớp → ghi 0"] --> W1["1: 'bae'<br/>không"] --> W2["2: 'aeb'<br/>không"] --> W3["3: 'eba'<br/>không"]
    W3 --> W4["4: 'bab'<br/>không"] --> W5["5: 'aba'<br/>không"] --> W6["6: 'bac'<br/>khớp → ghi 6"] --> W7["7: 'acd'<br/>không"]
```

Cập nhật `matched` khi một ô thay đổi:

```mermaid
flowchart TD
    A["Thêm ký tự c: window[c] += 1"] --> Q1{"window[c] so với need[c]?"}
    Q1 -- "vừa bằng" --> P1["matched += 1"]
    Q1 -- "vừa vượt 1" --> M1["matched −= 1"]
    R["Bỏ ký tự d: window[d] −= 1"] --> Q2{"window[d] so với need[d]?"}
    Q2 -- "vừa bằng" --> P2["matched += 1"]
    Q2 -- "vừa thiếu 1" --> M2["matched −= 1"]
```

### Các bước giải

1. Nếu `len(p) > len(s)`, trả về rỗng.
2. Đếm `p` vào `need`; `matched` khởi đầu bằng số chữ cái có `need = 0`.
3. Duyệt `right`: thêm `s[right]` vào cửa sổ, cập nhật `matched`.
4. Nếu cửa sổ dài hơn `m`, bỏ `s[right − m]`, cập nhật `matched`.
5. Khi `matched == 26`, ghi vị trí `right − m + 1`.

### Độ phức tạp

- **Thời gian:** O(n + m).
- **Bộ nhớ:** O(1), hai mảng 26 phần tử.

### Sau bài này bạn nên biết

- "Mọi đoạn con dài đúng m có tính chất X" → **cửa sổ trượt cố định**.
- Biến đếm `matched` biến phép so sánh hai bảng thành O(1); mẫu này dùng lại ở [76. Minimum Window Substring](#p0076).
- Bẫy: cập nhật `matched` phải xét cả hai chiều (vừa bằng, vừa lệch khỏi bằng), nếu không sẽ đếm sai khi một chữ cái xuất hiện quá nhiều.

### Bài nâng cao gợi ý

- [567. Permutation in String](#p0567): gần như cùng bài, chỉ hỏi có tồn tại hay không.
- [76. Minimum Window Substring](#p0076): cửa sổ co giãn, tìm đoạn ngắn nhất chứa đủ ký tự cần.
- [30. Substring with Concatenation of All Words](#p0030): cửa sổ trượt trên đơn vị là từ thay vì ký tự.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p0480"></a>480. Sliding Window Median

**Độ khó:** Khó · **Tag:** Array, Hash Table, Sliding Window, Heap (Priority Queue), Treap · [Đề bài trên LeetCode](https://leetcode.com/problems/sliding-window-median/) · [Lời giải 4 ngôn ngữ](../../hard/0480-sliding-window-median/) · **[▶ Xem hoạt hình](../../hard/0480-sliding-window-median/animation.html)**

### Bài toán hỏi gì

Trượt một cửa sổ kích thước `k` qua mảng, mỗi lần dịch một ô, và báo trung vị của mọi vị trí cửa sổ (với `k` chẵn, trung vị là trung bình của hai giá trị giữa).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `medianSlidingWindow(nums: int[], k: int) → float[]`

```text
nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3
→ [1.0, -1.0, -1.0, 3.0, 5.0, 6.0]

nums = [1, 2, 3, 4, 2, 3, 1, 4, 2], k = 3
→ [2.0, 3.0, 3.0, 3.0, 2.0, 3.0, 2.0]

nums = [5], k = 1
→ [5.0]
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Cửa sổ đầu `[1, 3, -1]` xếp lại thành `-1, 1, 3`, số giữa là `1`. Tiếp theo `[3, -1, -3]` và `[-1, -3, 5]` đều có trung vị `-1`, `[-3, 5, 3]` là `3`, `[5, 3, 6]` là `5`, `[3, 6, 7]` là `6`.

### Giới hạn

- `1 ≤ k ≤ nums.length ≤ 10⁵`
- `-2³¹ ≤ nums[i] ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí, sao chép cửa sổ và sắp xếp: O(n · k log k). Với n, k tới 10⁵ thì quá chậm.
- **Câu hỏi đúng:** ta cần một cấu trúc hỗ trợ ba thao tác: **thêm** một giá trị, **xóa** một giá trị bất kỳ, **đọc giá trị giữa**. Mỗi bước trượt chỉ thêm một và xóa một.
- **Hai heap** (như bài trung vị của luồng dữ liệu): heap max `low` giữ nửa nhỏ, heap min `high` giữ nửa lớn, `low` có bằng hoặc hơn `high` một phần tử. Trung vị nằm ở đỉnh: `low.top` hoặc trung bình hai đỉnh. Thêm và đọc đều nhanh.
- **Vướng mắc:** heap không xóa được phần tử ở giữa. **Giải pháp: xóa lười (lazy deletion).** Khi một giá trị rời cửa sổ, chỉ ghi nó vào bảng `delayed` và giảm **kích thước thật** của nửa chứa nó (nó ở `low` nếu `<= low.top`, ngược lại ở `high`). Bản sao cũ vẫn nằm trong heap, nhưng nó chỉ gây hại khi nằm ở **đỉnh**, nên ta dọn nó đúng lúc nó nổi lên đỉnh.
- Sau mỗi lần thêm/xóa: **cân bằng lại theo kích thước thật**, và dọn đỉnh của heap vừa mất phần tử. Nhờ vậy đỉnh hai heap luôn là giá trị còn sống.
- Một hướng khác là dùng cây cân bằng có thứ tự (multiset, treap) để xóa trực tiếp; ý tưởng hai nửa vẫn y hệt.

### Kiến thức cần có trước

- Heap/hàng đợi ưu tiên; heap max bằng cách đổi dấu khóa.
- Bài [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): hai heap cho trung vị khi chỉ thêm, không xóa.
- Bảng băm để đếm số bản sao chờ xóa.

### Ý tưởng và sơ đồ

Một bước trượt:

```mermaid
flowchart TD
    A["Thêm nums[i]:<br/>≤ low.top → low, ngược lại → high"] --> B["Cân bằng theo kích thước thật"]
    B --> C{"i ≥ k?"}
    C -- "Có" --> D["Xóa lười nums[i − k]:<br/>delayed[x] += 1, giảm kích thước nửa chứa x"]
    D --> E{"x đang ở đỉnh heap của nó?"}
    E -- "Có" --> F["Dọn đỉnh: bỏ mọi giá trị<br/>đang chờ xóa ở đỉnh"]
    E -- "Không" --> G["Để đó, dọn sau"]
    F --> H["Cân bằng lại"]
    G --> H
    C -- "Không" --> M
    H --> M{"i ≥ k − 1?"}
    M -- "Có" --> OUT(["Ghi trung vị từ hai đỉnh"])
```

Ví dụ `nums = [1, 3, -1, -3, 5]`, `k = 3`:

```mermaid
flowchart LR
    W1["[1, 3, −1]<br/>low {1, −1}, high {3}<br/>trung vị 1"] --> W2["Thêm −3, xóa 1<br/>low {−1, −3}, high {3}<br/>trung vị −1"]
    W2 --> W3["Thêm 5, xóa 3<br/>low {−1, −3}, high {5}<br/>trung vị −1"]
```

Ở bước hai, thêm −3 làm `low` dư phần tử nên đỉnh 1 được chuyển sang `high`. Khi 1 rời cửa sổ, nó đang là đỉnh của `high` nên được dọn ngay; nếu nó nằm sâu bên trong heap, nó sẽ ở lại cho tới khi nổi lên đỉnh.

### Các bước giải

1. Với mỗi chỉ số `i`, thêm `nums[i]` vào nửa phù hợp rồi cân bằng.
2. Nếu `i >= k`, xóa lười `nums[i − k]` rồi cân bằng.
3. Cân bằng: nếu `low` sống nhiều hơn `high` từ 2 trở lên, chuyển đỉnh `low` sang `high`; nếu `low` sống ít hơn `high`, chuyển ngược lại. Sau khi chuyển, dọn đỉnh heap vừa mất phần tử.
4. Nếu `i >= k − 1`, ghi trung vị.

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi giá trị được đẩy vào và lấy ra khỏi heap một số lần không đổi.
- **Bộ nhớ:** O(n) trong trường hợp xấu nhất, vì giá trị chờ xóa có thể nằm lại trong heap.

### Sau bài này bạn nên biết

- **Xóa lười:** khi cấu trúc dữ liệu không hỗ trợ xóa ở giữa, hãy đánh dấu và chỉ dọn ở nơi gây ảnh hưởng (đỉnh).
- Khi xóa lười, phải theo dõi **kích thước thật** riêng, không dùng kích thước của heap.
- **Tràn số:** trung bình của hai số gần 2³¹ phải tính bằng số thực hoặc 64 bit; trong C# đổi dấu `int.MinValue` để làm heap max cũng tràn, nên dùng khóa `long`.
- Giá trị trùng nhau không gây rắc rối: các bản sao bằng nhau hoán đổi được cho nhau, nên phân loại theo giá trị là đủ.

### Bài nâng cao gợi ý

- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): hai heap khi chỉ thêm, bước nền tảng.
- [239. Sliding Window Maximum](#p0239): cửa sổ trượt với giá trị lớn nhất, giải bằng hàng đợi đơn điệu.
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004): trung vị của hai mảng đã sắp xếp, cách tiếp cận bằng tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3013. Divide an Array Into Subarrays With Minimum Cost II](#p3013) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3318. Find X-Sum of All K-Long Subarrays I](#p3318) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3321. Find X-Sum of All K-Long Subarrays II](#p3321) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3505. Minimum Operations to Make Elements Within K Subarrays Equal](10-quy-hoach-dong.md#p3505) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p0567"></a>567. Permutation in String

**Độ khó:** Trung bình · **Tag:** Hash Table, Two Pointers, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/permutation-in-string/) · [Lời giải 4 ngôn ngữ](../../medium/0567-permutation-in-string/) · **[▶ Xem hoạt hình](../../medium/0567-permutation-in-string/animation.html)**

### Bài toán hỏi gì

Cho hai chuỗi chữ thường `s1` và `s2`. Kiểm tra xem `s2` có chứa một **đoạn liên tiếp** là một cách sắp xếp lại các chữ của `s1` hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkInclusion(s1: string, s2: string) → bool`

```text
s1 = "ab", s2 = "eidbaooo"
→ true

s1 = "ab", s2 = "eidboaoo"
→ false

s1 = "abc", s2 = "ab"
→ false
```

### Giải thích ví dụ

Trong `"eidbaooo"` có đoạn liên tiếp `"ba"`, chính là các chữ của `"ab"` xếp lại, nên kết quả là `true`. Ở ví dụ thứ hai, `b` và `a` bị chữ `o` ngăn cách nên không có đoạn nào như vậy.

### Giới hạn

- `1 ≤ s1.length, s2.length ≤ 10⁴`
- `s1` và `s2` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị của `s1` rồi tìm trong `s2`: số hoán vị là giai thừa, vô vọng. Cách đỡ hơn: với mỗi đoạn dài `len(s1)` của `s2`, sắp xếp rồi so với `s1` đã sắp xếp, tốn O(n·k log k).
- **Câu hỏi then chốt:** "là hoán vị của nhau" nghĩa là gì? Là **cùng bảng đếm chữ cái**. Thứ tự không quan trọng.
- Mọi đoạn cần xét đều có **độ dài cố định** `k = len(s1)`. Đi từ đoạn này sang đoạn kế tiếp, chỉ có một chữ vào và một chữ ra. Đây là dấu hiệu của **cửa sổ trượt kích thước cố định**: cập nhật bảng đếm O(1) mỗi bước thay vì đếm lại.
- Còn việc so sánh hai bảng đếm 26 ô ở mỗi bước? Có thể làm O(26), nhưng tinh hơn là duy trì `diff` = số chữ cái mà hai bảng **còn lệch nhau**. Mỗi lần một ô thay đổi, `diff` chỉ thay đổi khi ô đó **rời khỏi 0** hoặc **về 0**. Cửa sổ khớp khi `diff == 0`.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 ô.
- Cửa sổ trượt (xem chương Cửa sổ trượt, và [3. Longest Substring Without Repeating Characters](#p0003)).
- Ý tưởng kiểm tra đảo chữ (anagram) bằng bảng đếm, như [242. Valid Anagram](01-mang-va-bang-bam.md#p0242).

### Ý tưởng và sơ đồ

Với `s1 = "ab"`, `s2 = "eidbaooo"`, cửa sổ dài 2 trượt qua `s2`:

```mermaid
flowchart LR
    W0["'ei'<br/>diff = 4"] --> W1["'id'<br/>diff = 4"]
    W1 --> W2["'db'<br/>diff = 2"]
    W2 --> W3["'ba'<br/>diff = 0"]
    W3 --> R(["true"])
```

(`diff` đếm số chữ cái có số lần xuất hiện trong `s1` khác trong cửa sổ.)

Cập nhật một ô `need[c]` (`need` = đếm trong `s1` trừ đếm trong cửa sổ):

```mermaid
flowchart TD
    A["Ô need[c] sắp thay đổi"] --> B{"Trước khi đổi, need[c] = 0?"}
    B -- "Có" --> C["diff += 1 (sắp lệch)"]
    B -- "Không" --> D["Giữ diff"]
    C --> E["need[c] += delta"]
    D --> E
    E --> F{"Sau khi đổi, need[c] = 0?"}
    F -- "Có" --> G["diff -= 1 (đã khớp)"]
    F -- "Không" --> H["Giữ diff"]
```

Chữ vào cửa sổ có `delta = -1`, chữ ra khỏi cửa sổ có `delta = +1`.

### Các bước giải

1. Nếu `s1` dài hơn `s2`, trả về `false`.
2. Cộng 1 vào `need` cho mỗi chữ của `s1`, trừ 1 cho mỗi chữ trong cửa sổ đầu tiên của `s2`; `diff` = số ô khác 0. Nếu `diff == 0`, trả về `true`.
3. Với mỗi `i` từ `k` đến hết `s2`: cập nhật ô của `s2[i]` với `-1` và ô của `s2[i - k]` với `+1` theo sơ đồ trên.
4. Ngay khi `diff == 0`, trả về `true`. Hết vòng lặp thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(len(s1) + len(s2)), mỗi bước trượt tốn O(1).
- **Bộ nhớ:** O(1), mảng 26 ô.

### Sau bài này bạn nên biết

- "Hoán vị / đảo chữ" ⇒ nghĩ ngay đến **bảng đếm**, không phải sinh hoán vị.
- **Cửa sổ trượt cố định**: mỗi bước một phần tử vào, một phần tử ra.
- Mẹo **đếm số ô lệch** (`diff`) biến phép so sánh hai bảng thành O(1); dùng lại được ở mọi bài "cửa sổ khớp bảng đếm".
- Cẩn thận thứ tự cập nhật khi chữ vào và chữ ra trùng nhau: xử lý tuần tự từng ô như sơ đồ thì vẫn đúng.

### Bài nâng cao gợi ý

- [438. Find All Anagrams in a String](#p0438): cùng bài nhưng trả về mọi vị trí bắt đầu khớp.
- [76. Minimum Window Substring](#p0076): cửa sổ trượt **thay đổi kích thước**, cũng duy trì số chữ cái còn thiếu.
- [30. Substring with Concatenation of All Words](#p0030): thay chữ cái bằng cả từ, cửa sổ trượt trên các từ có độ dài bằng nhau.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p0632"></a>632. Smallest Range Covering Elements from K Lists

**Độ khó:** Khó · **Tag:** Array, Hash Table, Greedy, Sliding Window, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/) · [Lời giải 4 ngôn ngữ](../../hard/0632-smallest-range-covering-elements-from-k-lists/) · **[▶ Xem hoạt hình](../../hard/0632-smallest-range-covering-elements-from-k-lists/animation.html)**

### Bài toán hỏi gì

Cho `k` danh sách số nguyên, mỗi danh sách đã sắp xếp tăng dần. Tìm đoạn `[a, b]` hẹp nhất chứa ít nhất một số của mọi danh sách; nếu hai đoạn rộng bằng nhau thì chọn đoạn có đầu `a` nhỏ hơn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestRange(nums: int[][]) → int[]`

```text
nums = [[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]
→ [20, 24]

nums = [[1, 2, 3], [1, 2, 3], [1, 2, 3]]
→ [1, 1]

nums = [[5]]
→ [5, 5]
```

### Giải thích ví dụ

Đoạn `[20, 24]` chứa `24` của danh sách đầu, `20` của danh sách thứ hai và `22` của danh sách thứ ba, rộng 4. Không có đoạn nào hẹp hơn chạm được cả ba danh sách; chẳng hạn quanh số 10 phải lấy từ 5 đến 10 hoặc từ 9 đến 18.

### Giới hạn

- `nums.length = k`
- `1 ≤ k ≤ 3500`
- `1 ≤ nums[i].length ≤ 50`
- `-10⁵ ≤ nums[i][j] ≤ 10⁵`
- `nums[i]` được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp giá trị làm hai đầu và kiểm tra mọi danh sách: quá chậm.
- **Đổi góc nhìn:** một đoạn hợp lệ tương ứng với việc **chọn một số từ mỗi danh sách**; đoạn hẹp nhất bao chúng là `[min, max]` của các số được chọn. Vậy ta tìm cách chọn sao cho `max - min` nhỏ nhất.
- **Câu hỏi then chốt:** từ một lựa chọn hiện tại, làm sao có hy vọng thu hẹp? Đặt một con trỏ ở mỗi danh sách. Muốn đoạn hẹp hơn thì phải **nâng `min` lên** (con trỏ chỉ đi tới, không lùi, nên không hạ `max` được). Cách duy nhất để nâng `min` là đẩy con trỏ của chính danh sách đang giữ `min`.
- Lặp lại: mỗi bước xét đoạn `[min, max]`, rồi đẩy con trỏ của `min`. Đây chính là **trộn k danh sách** ([23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023)), thêm việc theo dõi `max`.
- Cấu trúc dữ liệu: **min-heap** cho `min` và danh sách chứa nó; `max` chỉ tăng nên một biến là đủ.
- **Điểm dừng:** khi danh sách giữ `min` đã hết phần tử, mọi đoạn sau đó sẽ thiếu đại diện từ danh sách này (các giá trị của nó đều nhỏ hơn hoặc bằng `min` hiện tại), nên dừng.
- **Hòa nhau:** các đoạn được xét theo `min` tăng dần, nên chỉ cập nhật khi rộng **thực sự nhỏ hơn** là tự động giữ đoạn có đầu nhỏ hơn.

### Kiến thức cần có trước

- Heap (hàng đợi ưu tiên) với phần tử là bộ (giá trị, chỉ số danh sách, vị trí).
- Trộn k danh sách đã sắp xếp như [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023).
- Ý tưởng cửa sổ trượt bao phủ mọi loại, như [76. Minimum Window Substring](#p0076).

### Ý tưởng và sơ đồ

Một vòng lặp:

```mermaid
flowchart TD
    A["Heap chứa một số từ mỗi danh sách<br/>curMax = lớn nhất trong số đó"] --> B["Lấy min (danh sách i, vị trí p)"]
    B --> C{"curMax - min < độ rộng tốt nhất?"}
    C -- "Có" --> D["Ghi nhận [min, curMax]"]
    C -- "Không" --> E{"Danh sách i còn phần tử sau p?"}
    D --> E
    E -- "Không" --> R(["Trả về đoạn tốt nhất"])
    E -- "Có" --> F["Đẩy phần tử p+1 của danh sách i<br/>cập nhật curMax"] --> B
```

Lần theo ví dụ `[[4,10,15,24,26], [0,9,12,20], [5,18,22,30]]` (vài bước tiêu biểu):

```mermaid
flowchart LR
    S1["{0, 4, 5}<br/>[0, 5] rộng 5"] --> S2["{4, 9, 5}<br/>[4, 9] rộng 5, không hơn"]
    S2 --> S3["..."]
    S3 --> S4["{20, 24, 22}<br/>[20, 24] rộng 4"]
    S4 --> S5["lấy 20 ra: danh sách thứ hai<br/>đã hết, dừng"]
    S5 --> R(["[20, 24]"])
```

### Các bước giải

1. Đẩy phần tử đầu của mọi danh sách vào min-heap; `curMax` là lớn nhất trong chúng.
2. Lặp: lấy `lo` nhỏ nhất (danh sách `i`, vị trí `p`).
3. Nếu `curMax - lo` nhỏ hơn độ rộng tốt nhất, ghi nhận `[lo, curMax]`.
4. Nếu danh sách `i` hết phần tử sau `p`, trả về đoạn tốt nhất; ngược lại đẩy phần tử kế tiếp và cập nhật `curMax`.

### Độ phức tạp

- **Thời gian:** O(N log k), với N là tổng số phần tử; mỗi phần tử vào và ra heap tối đa một lần.
- **Bộ nhớ:** O(k) cho heap.

### Sau bài này bạn nên biết

- "Chọn một phần tử từ mỗi nhóm, tối thiểu hóa max - min" là tín hiệu của **k con trỏ + heap**: luôn đẩy con trỏ đang giữ cực tiểu.
- Biến cực đại không cần heap riêng khi các giá trị chỉ tăng.
- Cách khác: trộn mọi phần tử thành một mảng (giá trị, nhãn danh sách) rồi chạy cửa sổ trượt bao phủ đủ k nhãn, giống [76. Minimum Window Substring](#p0076).
- Thứ tự xét theo `min` tăng dần giúp xử lý điều kiện hòa mà không cần so sánh thêm.

### Bài nâng cao gợi ý

- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn k danh sách bằng heap, nền tảng trực tiếp của bài này.
- [76. Minimum Window Substring](#p0076): cửa sổ nhỏ nhất bao đủ mọi loại, chính là cách giải thứ hai sau khi trộn.
- [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373): duyệt nhiều dãy đã sắp xếp bằng heap, đẩy dần con trỏ.
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): trộn các hàng đã sắp xếp bằng heap để tìm phần tử thứ k.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1338. Reduce Array Size to The Half](11-tham-lam.md#p1338) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [2813. Maximum Elegance of a K-Length Subsequence](11-tham-lam.md#p2813) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [3572. Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values](01-mang-va-bang-bam.md#p3572) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)

---

## <a id="p0643"></a>643. Maximum Average Subarray I

**Độ khó:** Dễ · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-average-subarray-i/) · [Lời giải 4 ngôn ngữ](../../easy/0643-maximum-average-subarray-i/) · **[▶ Xem hoạt hình](../../easy/0643-maximum-average-subarray-i/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k`, tìm đoạn con liên tiếp dài đúng `k` phần tử có trung bình cộng lớn nhất và trả về giá trị trung bình đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMaxAverage(nums: int[], k: int) → float`

```text
nums = [1, 12, -5, -6, 50, 3], k = 4
→ 12.75

nums = [5], k = 1
→ 5.0

nums = [-1], k = 1
→ -1.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Đoạn `[12, -5, -6, 50]` có tổng 51, trung bình `51 / 4 = 12.75`. Hai đoạn dài 4 còn lại có tổng 2 (`[1, 12, -5, -6]`) và 42 (`[-5, -6, 50, 3]`), đều nhỏ hơn.

### Giới hạn

- `n = nums.length`
- `1 ≤ k ≤ n ≤ 10⁵`
- `-10⁴ ≤ nums[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu, cộng lại `k` phần tử: O(n · k), có thể lên tới O(n²) khi `k` khoảng n/2.
- **Quan sát 1:** mọi đoạn đều dài đúng `k`, nên so sánh trung bình cũng là so sánh **tổng**. Ta chỉ cần tìm tổng lớn nhất rồi chia một lần ở cuối.
- **Quan sát 2 (mở khóa):** hai đoạn liền kề chung nhau `k - 1` phần tử. Khi dịch đoạn sang phải một bước, chỉ có **một phần tử vào** và **một phần tử ra**. Vậy tổng mới = tổng cũ + phần tử mới − phần tử cũ nhất, chỉ tốn O(1).
- Đây là **cửa sổ trượt kích thước cố định**, dạng đơn giản nhất của kỹ thuật cửa sổ trượt.

### Kiến thức cần có trước

- Duyệt mảng và cộng dồn.
- Ý tưởng tổng tiền tố: tổng đoạn `[i, j]` có thể tính từ các tổng đã biết.
- Chia số thực ở bước cuối, tránh chia nguyên.

### Ý tưởng và sơ đồ

Với `nums = [1, 12, -5, -6, 50, 3]`, `k = 4`:

```mermaid
flowchart LR
    W0["[1, 12, -5, -6]<br/>tổng = 2"] -- "+50, -1" --> W1["[12, -5, -6, 50]<br/>tổng = 51"]
    W1 -- "+3, -12" --> W2["[-5, -6, 50, 3]<br/>tổng = 42"]
    W2 --> R(["Lớn nhất 51<br/>51 / 4 = 12.75"])
```

Mỗi bước trượt:

```mermaid
flowchart TD
    A["Cửa sổ kết thúc tại i - 1"] --> B["window += nums[i]"]
    B --> C["window -= nums[i - k]"]
    C --> D["best = max(best, window)"]
    D --> E{"Còn phần tử?"}
    E -- "Có" --> A
    E -- "Không" --> F(["Trả về best / k"])
```

### Các bước giải

1. Tính tổng `k` phần tử đầu, gán cho `window` và `best`.
2. Với `i` từ `k` đến `n - 1`: `window += nums[i] - nums[i - k]`, cập nhật `best`.
3. Trả về `best / k` dưới dạng số thực.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử vào và ra cửa sổ đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Cửa sổ cố định:** khi mọi đoạn cùng độ dài, cập nhật tổng bằng "thêm một, bớt một" thay vì tính lại.
- Biến bài toán trung bình thành bài toán tổng khi mẫu số không đổi; chỉ chia ở cuối để giảm sai số.
- Khởi tạo `best` bằng tổng cửa sổ đầu tiên, không phải 0, vì mọi số có thể âm.
- Khi độ dài đoạn **không cố định** (ví dụ "ít nhất `k` phần tử"), bài khó hơn hẳn và thường cần tìm nhị phân trên đáp án.

### Bài nâng cao gợi ý

- [209. Minimum Size Subarray Sum](#p0209): cửa sổ trượt có kích thước thay đổi.
- [239. Sliding Window Maximum](#p0239): cửa sổ cố định nhưng cần giá trị lớn nhất, dùng hàng đợi hai đầu đơn điệu.
- [1456. Maximum Number of Vowels in a Substring of Given Length](#p1456): cùng khung cửa sổ cố định trên chuỗi.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p0689"></a>689. Maximum Sum of 3 Non-Overlapping Subarrays

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/) · [Lời giải 4 ngôn ngữ](../../hard/0689-maximum-sum-of-3-non-overlapping-subarrays/) · **[▶ Xem hoạt hình](../../hard/0689-maximum-sum-of-3-non-overlapping-subarrays/animation.html)**

### Bài toán hỏi gì

Cho mảng số dương và độ dài `k`. Chọn **ba đoạn con không chồng lên nhau**, mỗi đoạn dài đúng `k`, sao cho tổng của cả ba lớn nhất, rồi trả về chỉ số bắt đầu của ba đoạn. Nếu có nhiều cách cùng tổng lớn nhất, chọn danh sách chỉ số nhỏ nhất theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSumOfThreeSubarrays(nums: int[], k: int) → int[]`

```text
nums = [1, 2, 1, 2, 6, 7, 5, 1], k = 2
→ [0, 3, 5]

nums = [1, 2, 1, 2, 1, 2, 1, 2, 1], k = 2
→ [0, 2, 4]

nums = [4, 5, 6], k = 1
→ [0, 1, 2]
```

### Giải thích ví dụ

Ba đoạn bắt đầu ở 0, 3, 5 là `[1, 2]`, `[2, 6]`, `[7, 5]`, có tổng `3 + 8 + 12 = 23`, lớn nhất có thể. Thay đoạn đầu bằng `[2, 1]` bắt đầu ở 1 cũng được 23, nhưng `[0, 3, 5]` nhỏ hơn `[1, 3, 5]` theo thứ tự từ điển nên được chọn.

### Giới hạn

- `1 ≤ nums.length ≤ 2·10⁴`
- `1 ≤ nums[i] < 2¹⁶`
- `1 ≤ k ≤ floor(nums.length / 3)`

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba điểm bắt đầu `a < b < c` với khoảng cách ít nhất `k`: O(n³) bộ, mỗi bộ tính tổng mất thêm thời gian. Quá chậm với n = 2 · 10⁴.
- **Bước 1, nén bài toán:** mọi đoạn đều dài `k`, nên thay mảng bằng mảng **tổng cửa sổ** `w[i]` (tổng đoạn bắt đầu ở `i`), tính bằng cửa sổ trượt trong O(n). Bài toán thành: chọn ba chỉ số `a, b, c` cách nhau ít nhất `k` để `w[a] + w[b] + w[c]` lớn nhất.
- **Bước 2, câu hỏi then chốt:** nếu **cố định đoạn giữa** `b` thì sao? Hai đoạn còn lại trở nên **độc lập**: đoạn trái là đoạn tốt nhất bắt đầu trong `[0, b - k]`, đoạn phải là đoạn tốt nhất bắt đầu trong `[b + k, cuối]`.
- "Tốt nhất trong một tiền tố" và "tốt nhất trong một hậu tố" là thứ tính trước được bằng một lượt quét: `left[i]` và `right[i]`. Sau đó mỗi lựa chọn `b` chỉ tốn O(1).
- Đây là mẫu **"cố định phần giữa, tiền xử lý hai phía"**, giống bài mua bán cổ phiếu hai lần.
- **Thứ tự từ điển:** cần cẩn thận dấu so sánh.
  - `left`: quét từ trái, chỉ cập nhật khi **lớn hơn hẳn**, giữ chỉ số sớm nhất khi bằng.
  - `right`: quét từ phải, cập nhật khi **lớn hơn hoặc bằng**, để chỉ số nhỏ hơn thắng khi bằng.
  - Vòng ngoài theo `b` tăng dần, chỉ cập nhật khi tổng **lớn hơn hẳn**.

### Kiến thức cần có trước

- Cửa sổ trượt / tổng tiền tố để tính tổng đoạn trong O(1).
- Mảng "max tiền tố" và "max hậu tố" (giống [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121) và [123. Best Time to Buy and Sell Stock III](10-quy-hoach-dong.md#p0123)).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 1, 2, 6, 7, 5, 1]`, `k = 2`: `w = [3, 3, 3, 8, 13, 12, 6]`.

```mermaid
flowchart LR
    W["w = 3, 3, 3, 8, 13, 12, 6"] --> L["left (chỉ số tốt nhất từ đầu)<br/>0, 0, 0, 3, 4, 4, 4"]
    W --> R["right (chỉ số tốt nhất tới cuối)<br/>4, 4, 4, 4, 4, 5, 6"]
    L --> J["Thử giữa b = 2..4"]
    R --> J
```

Thử từng đoạn giữa:

```mermaid
flowchart TD
    B2["b = 2: trái left[0] = 0, phải right[4] = 4<br/>3 + 3 + 13 = 19"] --> B3["b = 3: trái left[1] = 0, phải right[5] = 5<br/>3 + 8 + 12 = 23"]
    B3 --> B4["b = 4: trái left[2] = 0, phải right[6] = 6<br/>3 + 13 + 6 = 22"]
    B4 --> ANS(["Tốt nhất: 23 với [0, 3, 5]"])
```

### Các bước giải

1. Tính `w` bằng cửa sổ trượt; `m = n - k + 1`.
2. `left[0] = 0`; với `i` tăng: `left[i] = i` nếu `w[i] > w[left[i-1]]`, ngược lại `left[i-1]`.
3. `right[m-1] = m-1`; với `i` giảm: `right[i] = i` nếu `w[i] >= w[right[i+1]]`, ngược lại `right[i+1]`.
4. Với `b` từ `k` đến `m - k - 1`: `a = left[b-k]`, `c = right[b+k]`; nếu tổng lớn hơn hẳn kỷ lục thì lưu `[a, b, c]`.
5. Trả về bộ đã lưu.

### Độ phức tạp

- **Thời gian:** O(n): ba lượt quét tuyến tính.
- **Bộ nhớ:** O(n) cho `w`, `left`, `right`.

### Sau bài này bạn nên biết

- Khi chọn **nhiều phần không chồng nhau**, cố định phần giữa để tách bài thành các bài độc lập ở hai phía.
- Mảng "tốt nhất tới đây" từ trái và từ phải là công cụ tiền xử lý rất hay dùng.
- Yêu cầu "nhỏ nhất theo thứ tự từ điển" được xử lý hoàn toàn bằng **dấu `>` hay `>=`** đúng chỗ; viết sai một dấu là sai đáp án.
- Mở rộng cho m đoạn bất kỳ: DP `dp[j][i]` = tổng lớn nhất với j đoạn trong tiền tố i.

### Bài nâng cao gợi ý

- [123. Best Time to Buy and Sell Stock III](10-quy-hoach-dong.md#p0123): hai giao dịch không chồng nhau, cùng ý tưởng max từ trái và max từ phải.
- [1031. Maximum Sum of Two Non-Overlapping Subarrays](#p1031): hai đoạn có độ dài khác nhau, phải xét cả hai thứ tự.
- [188. Best Time to Buy and Sell Stock IV](10-quy-hoach-dong.md#p0188): tổng quát hóa thành k phần, cần DP theo số phần.
- [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013): chia mảng thành ba phần, luyện tư duy tiền tố.

### Bài liên quan (cùng tag)

- [3578. Count Partitions With Max-Min Difference at Most K](#p3578) (Array, Dynamic Programming, Prefix Sum, Sliding Window)
- [3956. Maximum Sum of M Non-Overlapping Subarrays I](10-quy-hoach-dong.md#p3956) (Array, Dynamic Programming, Prefix Sum, Sliding Window)
- [3957. Maximum Sum of M Non-Overlapping Subarrays II](10-quy-hoach-dong.md#p3957) (Array, Dynamic Programming, Prefix Sum, Sliding Window)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Prefix Sum, Sliding Window)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Prefix Sum)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Dynamic Programming, Sliding Window)

---

## <a id="p0713"></a>713. Subarray Product Less Than K

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/subarray-product-less-than-k/) · [Lời giải 4 ngôn ngữ](../../medium/0713-subarray-product-less-than-k/) · **[▶ Xem hoạt hình](../../medium/0713-subarray-product-less-than-k/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên dương và một số `k`. Đếm số mảng con liên tiếp có tích các phần tử **nhỏ hơn hẳn** `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numSubarrayProductLessThanK(nums: int[], k: int) → int`

```text
nums = [10, 5, 2, 6], k = 100
→ 8

nums = [1, 2, 3], k = 0
→ 0

nums = [1, 1, 1], k = 1
→ 0
```

### Giải thích ví dụ

Tám mảng con thỏa mãn là `[10]`, `[5]`, `[2]`, `[6]`, `[10, 5]` (tích 50), `[5, 2]` (tích 10), `[2, 6]` (tích 12) và `[5, 2, 6]` (tích 60). Mảng con `[10, 5, 2]` có tích đúng bằng 100, không nhỏ hơn hẳn `k`, nên không tính.

### Giới hạn

- `1 ≤ nums.length ≤ 3·10⁴`
- `1 ≤ nums[i] ≤ 1000`
- `0 ≤ k ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp đầu–cuối, nhân dần: O(n²). Với n = 3·10⁴ là khoảng 4,5·10⁸ phép tính, quá chậm.
- **Quan sát then chốt:** mọi số đều **dương** (≥ 1). Vậy kéo dài mảng con thì tích **không giảm**, thu ngắn thì tích **không tăng**. Tính đơn điệu này là dấu hiệu của **cửa sổ trượt**.
- Cố định đầu phải `right`. Gọi `left` là vị trí bắt đầu **xa nhất về bên trái** sao cho tích `nums[left..right]` còn nhỏ hơn `k`. Khi đó **mọi** vị trí bắt đầu từ `left` đến `right` đều hợp lệ (cửa sổ ngắn hơn có tích nhỏ hơn). Đó là `right - left + 1` mảng con, cộng một lần, không cần liệt kê.
- Khi `right` tăng, `left` chỉ có thể **đi tới**, không bao giờ lùi: nếu bắt đầu từ `left` đã quá lớn với đầu phải cũ thì với đầu phải mới còn lớn hơn. Nên cả hai con trỏ cùng đi một chiều, tổng O(n).
- **Bẫy:** nếu `k <= 1`, không tích nào của số dương nhỏ hơn `k`. Phải trả về 0 ngay, nếu không vòng thu cửa sổ sẽ đẩy `left` vượt `right`.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước thay đổi ([3. Longest Substring Without Repeating Characters](#p0003), [209. Minimum Size Subarray Sum](#p0209)).
- Cách đếm mảng con theo đầu phải: mỗi đầu phải đóng góp một số mảng con kết thúc tại nó.

### Ý tưởng và sơ đồ

Với `nums = [10, 5, 2, 6]`, `k = 100`:

```mermaid
flowchart TD
    R0["right=0: tích 10, left=0<br/>+1 → 1"] --> R1["right=1: tích 50, left=0<br/>+2 → 3"]
    R1 --> R2["right=2: tích 100 ≥ 100<br/>chia 10, left=1, tích 10<br/>+2 → 5"]
    R2 --> R3["right=3: tích 60, left=1<br/>+3 → 8"]
    R3 --> ANS(["đáp án 8"])
```

Ở `right = 3`, ba mảng con được đếm là `[6]`, `[2, 6]`, `[5, 2, 6]`: tất cả mảng con kết thúc ở 6 và bắt đầu trong cửa sổ.

Vòng lặp tổng quát:

```mermaid
flowchart TD
    S{"k <= 1?"} -- "Có" --> Z(["trả về 0"])
    S -- "Không" --> M["prod *= nums[right]"] --> Q{"prod >= k?"}
    Q -- "Có" --> SH["prod /= nums[left]<br/>left += 1"] --> Q
    Q -- "Không" --> C["count += right - left + 1"] --> N["right += 1"] --> M
```

### Các bước giải

1. Nếu `k <= 1`, trả về 0.
2. `prod = 1`, `left = 0`, `count = 0`.
3. Với mỗi `right`: nhân `nums[right]` vào `prod`.
4. Trong khi `prod >= k`: chia `prod` cho `nums[left]`, tăng `left`.
5. Cộng `right - left + 1` vào `count`.
6. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra khỏi cửa sổ đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Cửa sổ trượt dùng được khi điều kiện **đơn điệu** theo độ dài cửa sổ; ở đây nhờ mọi số dương. Có số 0 hoặc số âm thì mẫu này hỏng.
- Mẹo đếm **"mọi mảng con kết thúc tại right"** = `right - left + 1` xuất hiện rất nhiều trong bài đếm mảng con.
- Tích vẫn nhỏ (dưới `k · max`) vì ta chia ngay khi vượt `k`, nên không tràn số; trong C# dùng `long` cho chắc.
- Lối khác: lấy logarit để biến tích thành tổng rồi tìm kiếm nhị phân trên tổng tiền tố, O(n log n); nhưng dễ lỗi làm tròn số thực.

### Bài nâng cao gợi ý

- [209. Minimum Size Subarray Sum](#p0209): cùng cửa sổ trượt trên số dương, nhưng tìm độ dài nhỏ nhất với tổng ≥ target.
- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): tích lớn nhất của mảng con khi có số âm và số 0; cửa sổ trượt không dùng được, phải dùng DP.
- [992. Subarrays with K Different Integers](#p0992): đếm mảng con bằng hiệu của hai lần đếm "tối đa k".
- [904. Fruit Into Baskets](#p0904): cửa sổ trượt dài nhất với ràng buộc số loại phần tử.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1004. Max Consecutive Ones III](#p1004) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Prefix Sum, Sliding Window)
- [2106. Maximum Fruits Harvested After at Most K Steps](#p2106) (Array, Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p0718"></a>718. Maximum Length of Repeated Subarray

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Dynamic Programming, Sliding Window, Rolling Hash, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-length-of-repeated-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/0718-maximum-length-of-repeated-subarray/) · **[▶ Xem hoạt hình](../../medium/0718-maximum-length-of-repeated-subarray/animation.html)**

### Bài toán hỏi gì

Cho hai mảng số nguyên. Tìm độ dài lớn nhất của một đoạn **liên tiếp** các giá trị xuất hiện y hệt trong cả hai mảng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findLength(nums1: int[], nums2: int[]) → int`

```text
nums1 = [1, 2, 3, 2, 1], nums2 = [3, 2, 1, 4, 7]
→ 3

nums1 = [0, 0, 0, 0, 0], nums2 = [0, 0, 0, 0, 0]
→ 5

nums1 = [1], nums2 = [2]
→ 0
```

### Giải thích ví dụ

Đoạn `[3, 2, 1]` nằm ở cuối `nums1` và ở đầu `nums2`, dài 3. Không thể dài hơn vì trong `nums2` tiếp sau đó là số 4 và 7, không có trong `nums1`.

### Giới hạn

- `1 ≤ nums1.length, nums2.length ≤ 1000`
- `0 ≤ nums1[i], nums2[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp vị trí bắt đầu `(i, j)`, đi tiếp chừng nào hai bên còn bằng nhau: O(m · n · min(m, n)), tới 10⁹ phép so sánh khi hai mảng dài 1000 và giống nhau nhiều.
- **Câu hỏi then chốt:** cách ngây thơ lặp lại việc gì? Nếu đoạn chung bắt đầu ở `(i, j)` dài 5, thì đoạn bắt đầu ở `(i+1, j+1)` dài 4: ta đếm lại cùng những phép so sánh. Hãy đổi góc nhìn: thay vì cố định **điểm đầu**, cố định **điểm cuối**.
- Gọi `dp[i][j]` là độ dài đoạn chung dài nhất **kết thúc đúng tại** `nums1[i-1]` và `nums2[j-1]`:
  - Nếu hai giá trị khác nhau, không đoạn chung nào kết thúc ở đây: `0`.
  - Nếu bằng nhau, đoạn đó là đoạn kết thúc ngay trước ở **cả hai** mảng, dài thêm 1: `dp[i-1][j-1] + 1`.
- Đáp án là ô lớn nhất trong bảng. Đây là bài **xâu con chung dài nhất** (longest common substring) trên mảng.
- So với LCS ([1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143)): ở LCS, khi không khớp ta **mượn** giá trị từ ô trên hoặc trái, vì dãy con được phép bỏ qua phần tử. Ở đây đoạn phải liên tiếp nên không khớp là **về 0**. Một chữ "liên tiếp" làm thay đổi công thức.

### Kiến thức cần có trước

- Quy hoạch động trên hai dãy theo tiền tố ([72. Edit Distance](10-quy-hoach-dong.md#p0072), [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143)).
- Kỹ thuật nén bảng 2D thành một hàng, duyệt ngược để không ghi đè ô cần đọc.

### Ý tưởng và sơ đồ

Với `nums1 = [1, 2, 3, 2, 1]`, `nums2 = [3, 2, 1, 4, 7]`, đoạn chung dài nhất là `[3, 2, 1]`. Các ô khớp nối nhau theo **đường chéo**:

```mermaid
flowchart LR
    C1["nums1[2]=3, nums2[0]=3<br/>dp = 0 + 1 = 1"] -- "chéo" --> C2["nums1[3]=2, nums2[1]=2<br/>dp = 1 + 1 = 2"]
    C2 -- "chéo" --> C3["nums1[4]=1, nums2[2]=1<br/>dp = 2 + 1 = 3"]
    C3 --> ANS(["đáp án 3"])
```

Mỗi ô chỉ đọc ô chéo trên-trái. Nén thành một hàng `dp[j]` và duyệt `j` **từ phải sang trái**, để lúc tính `dp[j]` thì `dp[j-1]` vẫn là giá trị của hàng trước:

```mermaid
flowchart TD
    A["với mỗi a trong nums1"] --> J["j chạy từ m xuống 1"]
    J --> Q{"a == nums2[j-1]?"}
    Q -- "Có" --> E["dp[j] = dp[j-1] + 1<br/>cập nhật best"]
    Q -- "Không" --> Z["dp[j] = 0"]
    E --> J
    Z --> J
```

Nếu duyệt trái sang phải, `dp[j-1]` đã bị ghi giá trị của hàng **hiện tại**, và một giá trị lặp như `[0, 0, 0]` sẽ bị đếm sai.

### Các bước giải

1. Tạo `dp` dài `m + 1` toàn 0 (m là độ dài `nums2`), `best = 0`.
2. Với mỗi giá trị `a` của `nums1`, cho `j` chạy từ `m` xuống 1.
3. Nếu `a == nums2[j-1]`: `dp[j] = dp[j-1] + 1`, cập nhật `best`. Ngược lại `dp[j] = 0`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(m · n), tối đa 10⁶ ô.
- **Bộ nhớ:** O(n), một hàng.

### Sau bài này bạn nên biết

- **Dãy con** (subsequence) và **đoạn con** (substring / subarray) khác nhau ở bước "không khớp": mượn từ ô bên cạnh hay về 0.
- Định nghĩa DP "kết thúc đúng tại" là chìa khóa cho các bài đoạn liên tiếp; đáp án là **cực đại trên cả bảng**, không phải ô cuối.
- Khi nén DP còn một hàng, hướng duyệt phụ thuộc vào ô cần đọc: đọc ô chéo trái thì duyệt ngược.
- Cách khác: **tìm kiếm nhị phân trên độ dài** kết hợp **băm cuộn** (rolling hash), O((m + n) log) cho mảng rất dài; tính đơn điệu ở đây là "có đoạn chung dài L thì có đoạn chung dài L - 1".

### Bài nâng cao gợi ý

- [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143): phiên bản dãy con, khác đúng một dòng công thức.
- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044): tìm kiếm nhị phân trên độ dài cộng băm cuộn, bắt buộc vì chuỗi rất dài.
- [712. Minimum ASCII Delete Sum for Two Strings](10-quy-hoach-dong.md#p0712): một DP hai chuỗi khác với trọng số.
- [72. Edit Distance](10-quy-hoach-dong.md#p0072): DP hai chuỗi kinh điển với ba thao tác.

### Bài liên quan (cùng tag)

- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Array, Binary Search, Dynamic Programming, Hash Function, Rolling Hash)
- [3292. Minimum Number of Valid Strings to Form Target II](04-xu-ly-chuoi.md#p3292) (Array, Binary Search, Dynamic Programming, Hash Function, Rolling Hash)
- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044) (Binary Search, Hash Function, Rolling Hash, Sliding Window)
- [1477. Find Two Non-overlapping Sub-arrays Each With Target Sum](10-quy-hoach-dong.md#p1477) (Array, Binary Search, Dynamic Programming, Sliding Window)
- [1923. Longest Common Subpath](05-toan-va-bit.md#p1923) (Array, Binary Search, Hash Function, Rolling Hash)
- [3934. Smallest Unique Subarray](04-xu-ly-chuoi.md#p3934) (Array, Binary Search, Hash Function, Rolling Hash)

---

## <a id="p0862"></a>862. Shortest Subarray with Sum at Least K

**Độ khó:** Khó · **Tag:** Array, Binary Search, Queue, Sliding Window, Heap (Priority Queue), Prefix Sum, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/) · [Lời giải 4 ngôn ngữ](../../hard/0862-shortest-subarray-with-sum-at-least-k/) · **[▶ Xem hoạt hình](../../hard/0862-shortest-subarray-with-sum-at-least-k/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên (có thể âm) và số `k`. Tìm độ dài ngắn nhất của một đoạn con liên tiếp, khác rỗng, có tổng ít nhất bằng `k`; nếu không có đoạn nào thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shortestSubarray(nums: int[], k: int) → int`

```text
nums = [1], k = 1
→ 1

nums = [1, 2], k = 4
→ -1

nums = [2, -1, 2], k = 3
→ 3
```

### Giải thích ví dụ

Ở ví dụ thứ ba, từng số đứng riêng lớn nhất chỉ là 2, còn hai đoạn dài 2 là `[2, -1]` và `[-1, 2]` đều có tổng 1. Chỉ cả mảng mới đạt `2 - 1 + 2 = 3`, nên độ dài ngắn nhất là 3.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁵ ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn `[i, j]` với tổng cộng dồn: O(n²), quá chậm với `n = 10^5`.
- **Cửa sổ trượt có dùng được không?** Với mảng toàn số dương ([209. Minimum Size Subarray Sum](#p0209)) thì được: mở rộng cửa sổ làm tổng tăng, thu hẹp làm tổng giảm. Nhưng ở đây có **số âm**, tính đơn điệu đó mất, cửa sổ trượt cho kết quả sai.
- **Đổi góc nhìn sang tổng tiền tố** `P`: đoạn `(i, j]` có tổng `P[j] - P[i]`. Với mỗi điểm kết thúc `j`, ta cần điểm bắt đầu `i < j` **gần `j` nhất** sao cho `P[i] <= P[j] - k`.
- **Câu hỏi then chốt:** điểm bắt đầu nào chắc chắn vô dụng?
  1. Nếu `i1 < i2` mà `P[i1] >= P[i2]`, thì `i1` thua `i2` về mọi mặt: tổng nhỏ hơn **và** đoạn dài hơn. Bỏ `i1`. Sau khi bỏ hết các điểm như vậy, các ứng viên có chỉ số tăng **và** `P` tăng chặt: một **hàng đợi đơn điệu**.
  2. Nếu điểm đầu hàng `i` đã thỏa `P[j] - P[i] >= k`, ta ghi nhận `j - i` rồi bỏ `i` luôn: các `j` sau chỉ cho đoạn dài hơn từ cùng điểm bắt đầu.
- Mỗi chỉ số vào và ra deque nhiều nhất một lần, nên tổng thời gian tuyến tính.

### Kiến thức cần có trước

- Tổng tiền tố: [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303), [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560).
- Cửa sổ trượt trên mảng dương: [209. Minimum Size Subarray Sum](#p0209).
- Hàng đợi đơn điệu (deque): [239. Sliding Window Maximum](#p0239).

### Ý tưởng và sơ đồ

Mỗi bước `j` xử lý deque theo hai đầu:

```mermaid
flowchart TD
    J["Xét P[j]"] --> F{"Deque khác rỗng và<br/>P[j] - P[front] ≥ k?"}
    F -- "Có" --> G["Cập nhật best = j - front<br/>bỏ front"] --> F
    F -- "Không" --> B{"P[back] ≥ P[j]?"}
    B -- "Có" --> H["Bỏ back (bị j áp đảo)"] --> B
    B -- "Không" --> P["Đẩy j vào cuối deque"]
```

Dò vết `nums = [2, -1, 2]`, `k = 3`, tổng tiền tố `P = [0, 2, 1, 3]`:

```mermaid
flowchart LR
    A["j = 0: P = 0<br/>deque [0]"] --> B["j = 1: P = 2<br/>2 - 0 < 3<br/>deque [0, 1]"]
    B --> C["j = 2: P = 1<br/>bỏ 1 vì P[1] = 2 ≥ 1<br/>deque [0, 2]"]
    C --> D["j = 3: P = 3<br/>3 - P[0] = 3 ≥ 3: best = 3<br/>bỏ 0; 3 - P[2] = 2 < 3"]
    D --> R(["Kết quả 3"])
```

Ở `j = 2`, chỉ số 1 bị loại vì bắt đầu từ chỉ số 2 vừa ngắn hơn vừa cho tổng lớn hơn: đó chính là hiệu ứng của số âm `-1`.

### Các bước giải

1. Tính `P[0..n]` với `P[0] = 0` (dùng kiểu 64 bit trong C# cho an toàn).
2. Với `j` từ 0 tới `n`:
   - khi đầu deque `i` thỏa `P[j] - P[i] >= k`, cập nhật đáp án `j - i` và bỏ `i`;
   - khi cuối deque có `P >= P[j]`, bỏ nó;
   - đẩy `j` vào cuối.
3. Trả về đáp án nhỏ nhất, hoặc `-1` nếu chưa từng cập nhật.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra deque tối đa một lần.
- **Bộ nhớ:** O(n) cho mảng tiền tố và deque.

### Sau bài này bạn nên biết

- Số âm phá vỡ cửa sổ trượt; tổng tiền tố cộng **hàng đợi đơn điệu** là cách sửa chuẩn.
- Mẫu "loại ứng viên bị áp đảo": nếu một ứng viên vừa tệ hơn vừa cũ hơn ứng viên mới, nó không bao giờ được chọn nữa.
- Deque ở đây bỏ phần tử ở **cả hai đầu** vì hai lý do khác nhau: đầu là "đã dùng xong", cuối là "bị áp đảo".
- Trong JS có thể dùng mảng cố định với hai con trỏ `head`, `tail` thay cho `shift()` (vốn chậm O(n)).

### Bài nâng cao gợi ý

- [239. Sliding Window Maximum](#p0239): bài nền của hàng đợi đơn điệu.
- [1499. Max Value of Equation](#p1499): hàng đợi đơn điệu trên một biểu thức biến đổi từ cặp điểm.
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425): quy hoạch động tối ưu bằng deque đơn điệu.

### Bài liên quan (cùng tag)

- [2398. Maximum Number of Robots Within Budget](#p2398) (Array, Binary Search, Heap (Priority Queue), Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [3956. Maximum Sum of M Non-Overlapping Subarrays I](10-quy-hoach-dong.md#p3956) (Array, Binary Search, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [3957. Maximum Sum of M Non-Overlapping Subarrays II](10-quy-hoach-dong.md#p3957) (Array, Binary Search, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)

---

## <a id="p0904"></a>904. Fruit Into Baskets

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/fruit-into-baskets/) · [Lời giải 4 ngôn ngữ](../../medium/0904-fruit-into-baskets/) · **[▶ Xem hoạt hình](../../medium/0904-fruit-into-baskets/animation.html)**

### Bài toán hỏi gì

Một hàng cây, mỗi cây cho một loại quả. Ta có hai giỏ, mỗi giỏ chỉ đựng một loại. Bắt đầu ở một cây bất kỳ và hái liên tục sang phải. Hỏi đoạn cây liên tiếp dài nhất chỉ chứa **tối đa hai loại quả** dài bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `totalFruit(fruits: int[]) → int`

```text
fruits = [1, 2, 1]
→ 3

fruits = [0, 1, 2, 2]
→ 3

fruits = [1, 2, 3, 2, 2]
→ 4
```

### Giải thích ví dụ

Ở ví dụ thứ ba, bắt đầu từ cây thứ hai ta hái được `[2, 3, 2, 2]`, chỉ gồm hai loại 2 và 3, dài 4 cây. Nếu lấy thêm cây đầu tiên thì có đến ba loại quả nên không được.

### Giới hạn

- `1 ≤ fruits.length ≤ 10⁵`
- `0 ≤ fruits[i] < fruits.length`

### Cách nghĩ

- **Gỡ lớp vỏ câu chuyện:** "hai giỏ, đi sang phải, dừng khi gặp loại thứ ba" chính là: *tìm mảng con liên tiếp dài nhất có không quá 2 giá trị khác nhau*.
- **Ngây thơ:** thử mọi điểm bắt đầu và đi tới khi gặp loại thứ ba: O(n²) trong trường hợp xấu.
- **Quan sát:** nếu đoạn `[l, r]` hợp lệ thì mọi đoạn con của nó cũng hợp lệ; nếu `[l, r]` không hợp lệ thì mở rộng thêm cũng không hợp lệ. Tính chất đơn điệu này cho phép dùng **cửa sổ trượt**: đầu phải tiến từng bước, đầu trái chỉ tiến khi cửa sổ vi phạm.
- Để biết cửa sổ có bao nhiêu loại, giữ một **bảng đếm** loại → số lượng trong cửa sổ. Số loại = số khóa trong bảng. Khi một loại giảm về 0 thì xóa khóa.
- Mỗi chỉ số vào cửa sổ một lần và ra một lần, nên tổng là O(n).

### Kiến thức cần có trước

- Kỹ thuật cửa sổ trượt co giãn (xem [3. Longest Substring Without Repeating Characters](#p0003)).
- Bảng băm đếm tần suất.
- Nhận diện bài toán "mảng con dài nhất thỏa điều kiện đơn điệu".

### Ý tưởng và sơ đồ

Ví dụ `fruits = [1, 2, 3, 2, 2]`:

```mermaid
flowchart TD
    A["r=0: {1:1}, cửa sổ [0,0], dài 1"] --> B["r=1: {1:1, 2:1}, dài 2"]
    B --> C["r=2: thêm 3, có 3 loại<br/>bỏ fruits[0]=1, l=1<br/>{2:1, 3:1}, dài 2"]
    C --> D["r=3: {2:2, 3:1}, dài 3"]
    D --> E["r=4: {2:3, 3:1}, dài 4"]
    E --> R(["Đáp án 4"])
```

Vòng lặp chính của cửa sổ:

```mermaid
flowchart TD
    S["Thêm fruits[r] vào bảng đếm"] --> Q{"Số loại lớn hơn 2?"}
    Q -- "Có" --> SH["Giảm đếm fruits[l]<br/>xóa nếu về 0, l += 1"] --> Q
    Q -- "Không" --> U["best = max(best, r − l + 1)"] --> N["r += 1"] --> S
```

### Các bước giải

1. Tạo bảng `count`, đặt `l = 0`, `best = 0`.
2. Với mỗi `r`: tăng `count[fruits[r]]`.
3. Trong khi bảng có hơn 2 khóa: giảm `count[fruits[l]]`, xóa nếu về 0, tăng `l`.
4. Cập nhật `best` bằng `r − l + 1`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử vào và ra cửa sổ tối đa một lần.
- **Bộ nhớ:** O(1), bảng đếm không bao giờ quá 3 khóa.

### Sau bài này bạn nên biết

- Nhiều bài có "câu chuyện" che giấu một mẫu quen thuộc; hãy viết lại đề bằng ngôn ngữ mảng trước khi giải.
- Mẫu **"mảng con dài nhất có tối đa K giá trị khác nhau"**: cửa sổ trượt + bảng đếm, ở đây K = 2.
- Phải **xóa khóa** khi đếm về 0, nếu không số khóa sẽ sai.
- Có thể tối ưu thêm (giữ vị trí cuối của mỗi loại) nhưng cách bảng đếm tổng quát hơn và dễ mở rộng cho K bất kỳ.

### Bài nâng cao gợi ý

- [159. Longest Substring with At Most Two Distinct Characters](https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/): chính bài này trên chuỗi (bài trả phí trên LeetCode).
- [992. Subarrays with K Different Integers](#p0992): đếm số mảng con có **đúng** K giá trị khác nhau, dùng mẹo "tối đa K trừ tối đa K−1".
- [424. Longest Repeating Character Replacement](#p0424): cửa sổ trượt với điều kiện dựa trên tần suất lớn nhất.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt với giới hạn số phần tử "xấu" trong cửa sổ.

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)
- [992. Subarrays with K Different Integers](#p0992) (Array, Hash Table, Sliding Window)

---

## <a id="p0930"></a>930. Binary Subarrays With Sum

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-subarrays-with-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0930-binary-subarrays-with-sum/) · **[▶ Xem hoạt hình](../../medium/0930-binary-subarrays-with-sum/animation.html)**

### Bài toán hỏi gì

Cho một mảng chỉ gồm 0 và 1 cùng một số nguyên `goal`, đếm số **đoạn con liên tiếp, không rỗng** có tổng đúng bằng `goal`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numSubarraysWithSum(nums: int[], goal: int) → int`

```text
nums = [1, 0, 1, 0, 1], goal = 2
→ 4

nums = [0, 0, 0, 0, 0], goal = 0
→ 15

nums = [1], goal = 1
→ 1
```

### Giải thích ví dụ

Các đoạn có đúng hai số 1 là: chỉ số 0 đến 2 `[1, 0, 1]`, 0 đến 3 `[1, 0, 1, 0]`, 1 đến 4 `[0, 1, 0, 1]` và 2 đến 4 `[1, 0, 1]`, tổng cộng 4 đoạn.

### Giới hạn

- `1 ≤ nums.length ≤ 3·10⁴`
- `nums[i]` là `0` hoặc `1`
- `0 ≤ goal ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu–cuối và cộng dồn, O(n²). Với n tới 3·10^4 thì vẫn quá chậm.
- **Đổi góc nhìn sang tổng tiền tố:** gọi `P[j]` là tổng `j` phần tử đầu. Đoạn từ sau `i` tới `j` có tổng `P[j] - P[i]`. Vậy câu hỏi "có bao nhiêu đoạn kết thúc tại `j` có tổng `goal`?" trở thành "có bao nhiêu tiền tố trước đó bằng đúng `P[j] - goal`?".
- Đó chính là mẫu **phần bù** của [1. Two Sum](01-mang-va-bang-bam.md#p0001), chỉ khác là áp lên tổng tiền tố và ta **đếm** chứ không tìm một cặp.
- **Tận dụng dữ kiện 0/1:** tổng tiền tố chỉ nằm trong khoảng `0..n`, nên thay bảng băm bằng một mảng đếm, nhanh và gọn hơn.
- Một hướng khác cũng hay: số đoạn có tổng **đúng** `goal` = số đoạn có tổng **tối đa** `goal` trừ số đoạn có tổng tối đa `goal - 1`, mỗi phần đếm bằng cửa sổ trượt. Hướng tiền tố đơn giản hơn và cũng tự xử lý trường hợp `goal = 0` (nhiều số 0 liên tiếp).

### Kiến thức cần có trước

- Tổng tiền tố: tổng một đoạn bằng hiệu hai tiền tố.
- Mẫu "phần bù" với bảng băm ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Bảng đếm tần suất bằng mảng khi miền giá trị nhỏ.

### Ý tưởng và sơ đồ

Duyệt `nums = [1, 0, 1, 0, 1]`, `goal = 2`. Ban đầu `count[0] = 1` (tiền tố rỗng).

```mermaid
flowchart LR
    S["count = {0:1}"] --> A["x=1, P=1<br/>cần P-2=-1: bỏ qua<br/>count[1]=1"]
    A --> B["x=0, P=1<br/>cần -1: bỏ qua<br/>count[1]=2"]
    B --> C["x=1, P=2<br/>cần 0: +1 → kq=1<br/>count[2]=1"]
    C --> D["x=0, P=2<br/>cần 0: +1 → kq=2<br/>count[2]=2"]
    D --> E["x=1, P=3<br/>cần 1: +2 → kq=4"]
```

Mỗi bước chỉ hỏi một câu và cập nhật một ô:

```mermaid
flowchart TD
    X["Cộng x vào P"] --> Q{"P - goal ≥ 0?"}
    Q -- "Có" --> ADD["kq += count[P - goal]"] --> SAVE["count[P] += 1"]
    Q -- "Không" --> SAVE
    SAVE --> NEXT["Sang phần tử kế"] --> X
```

Lưu ý thứ tự: **tra trước, ghi sau**, để không ghép một tiền tố với chính nó (sẽ tạo đoạn rỗng).

### Các bước giải

1. Tạo mảng `count` cỡ `n + 2`, đặt `count[0] = 1`.
2. Duyệt mảng, cộng phần tử vào `P`.
3. Nếu `P - goal ≥ 0`, cộng `count[P - goal]` vào kết quả.
4. Tăng `count[P]`.
5. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt, mỗi bước O(1).
- **Bộ nhớ:** O(n) cho mảng đếm tiền tố.

### Sau bài này bạn nên biết

- "Đếm đoạn con có tổng bằng K" gần như luôn là **tiền tố + bảng đếm**; nó đúng cả khi có số âm (dùng bảng băm thay mảng).
- Kỹ thuật "**đúng K = tối đa K trừ tối đa K-1**" biến bài đếm chính xác thành hai bài cửa sổ trượt; rất hữu ích khi các phần tử không âm.
- Đừng quên tiền tố rỗng `count[0] = 1`, nếu không sẽ bỏ sót các đoạn bắt đầu từ đầu mảng.
- Với `goal = 0`, đáp án có thể tới khoảng n²/2; ở giới hạn đề bài vẫn vừa kiểu 32 bit, nhưng hãy luôn ước lượng trước.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): cùng ý tưởng nhưng có số âm, bắt buộc dùng bảng băm.
- [1248. Count Number of Nice Subarrays](#p1248): đổi số lẻ thành 1, số chẵn thành 0 là ra đúng bài này.
- [992. Subarrays with K Different Integers](#p0992): dùng mẹo "tối đa K trừ tối đa K-1" với cửa sổ trượt.
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525): biến 0 thành -1 rồi tìm tiền tố trùng nhau.

### Bài liên quan (cùng tag)

- [1248. Count Number of Nice Subarrays](#p1248) (Array, Hash Table, Prefix Sum, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Hash Table, Prefix Sum, Sliding Window)
- [2875. Minimum Size Subarray in Infinite Array](#p2875) (Array, Hash Table, Prefix Sum, Sliding Window)
- [3969. Valid Subarrays With Matching Sum Digits I](#p3969) (Array, Hash Table, Prefix Sum, Sliding Window)
- [4033. Valid K-Unique Subarrays I](18-mang-cong-don-va-cay-fenwick.md#p4033) (Array, Hash Table, Prefix Sum, Sliding Window)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Prefix Sum, Sliding Window)

---

## <a id="p0978"></a>978. Longest Turbulent Subarray

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-turbulent-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/0978-longest-turbulent-subarray/) · **[▶ Xem hoạt hình](../../medium/0978-longest-turbulent-subarray/animation.html)**

### Bài toán hỏi gì

Một mảng con gọi là "nhấp nhô" khi quan hệ giữa hai phần tử kề nhau đổi chiều liên tục: lớn hơn, nhỏ hơn, lớn hơn, ... (hoặc bắt đầu bằng nhỏ hơn), và không có hai phần tử kề nhau bằng nhau. Tìm độ dài mảng con nhấp nhô dài nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxTurbulenceSize(arr: int[]) → int`

```text
arr = [9, 4, 2, 10, 7, 8, 8, 1, 9]
→ 5

arr = [4, 8, 12, 16]
→ 2

arr = [100]
→ 1
```

### Giải thích ví dụ

Đoạn `[4, 2, 10, 7, 8]` có `4 > 2 < 10 > 7 < 8`, dấu đổi chiều liên tục, dài 5. Không thêm được số 9 ở bên trái vì `9 > 4 > 2` giảm hai lần liền, cũng không thêm được số 8 ở bên phải vì hai số 8 bằng nhau.

### Giới hạn

- `1 ≤ arr.length ≤ 4·10⁴`
- `0 ≤ arr[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** xét mọi mảng con và kiểm tra: O(n³), hoặc O(n²) nếu mở rộng dần từ mỗi điểm đầu.
- **Câu hỏi đúng:** một mảng con nhấp nhô **kết thúc tại `i`** cần biết gì từ quá khứ? Chỉ cần biết bước cuối của nó là **đi lên** hay **đi xuống**, vì bước tiếp theo phải ngược chiều.
- Từ đó có quy hoạch động hai trạng thái tại mỗi `i`:
  - `up`: độ dài lớn nhất của mảng con nhấp nhô kết thúc tại `i` với bước cuối đi lên;
  - `down`: tương tự với bước cuối đi xuống.
- Chuyển trạng thái chỉ phụ thuộc vào `i - 1`, nên hai biến là đủ, không cần mảng.
- Một cách nhìn khác là **cửa sổ trượt**: mở rộng khi luật còn đúng, reset điểm đầu khi gặp hai bước cùng chiều hoặc hai số bằng nhau. Hai cách cho cùng kết quả; quy hoạch động hai trạng thái gọn và ít điều kiện biên hơn.

### Kiến thức cần có trước

- Quy hoạch động "kết thúc tại `i`" như trong bài mảng con có tổng lớn nhất ([53. Maximum Subarray](10-quy-hoach-dong.md#p0053)).
- Quy hoạch động nhiều trạng thái (như [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152) giữ cả max và min).

### Ý tưởng và sơ đồ

Ba trường hợp chuyển trạng thái khi so sánh `arr[i]` với `arr[i-1]`:

```mermaid
stateDiagram-v2
    [*] --> Xet
    Xet: So sánh arr[i] với arr[i-1]
    Xet --> Len: lớn hơn
    Xet --> Xuong: nhỏ hơn
    Xet --> Bang: bằng nhau
    Len: up = down cũ + 1, down = 1
    Xuong: down = up cũ + 1, up = 1
    Bang: up = 1, down = 1
```

Bước đi lên chỉ nối được vào mảng con có bước cuối đi xuống, nên `up` mới lấy từ `down` cũ, và ngược lại. Ví dụ `[9, 4, 2, 10, 7, 8, 8, 1, 9]`:

```mermaid
flowchart LR
    A["9<br/>up 1, down 1"] --> B["4 ↓<br/>up 1, down 2"]
    B --> C["2 ↓<br/>up 1, down 2"]
    C --> D["10 ↑<br/>up 3, down 1"]
    D --> E["7 ↓<br/>up 1, down 4"]
    E --> F["8 ↑<br/>up 5, down 1"]
    F --> G["8 =<br/>up 1, down 1"]
    G --> H["1 ↓<br/>up 1, down 2"]
    H --> I["9 ↑<br/>up 3, down 1"]
```

Giá trị lớn nhất xuất hiện là 5, ứng với đoạn `[4, 2, 10, 7, 8]`.

### Các bước giải

1. Đặt `up = down = best = 1` (một phần tử đơn lẻ luôn nhấp nhô).
2. Với `i` từ 1: nếu đi lên thì `up = down + 1, down = 1`; nếu đi xuống thì `down = up + 1, up = 1`; nếu bằng thì cả hai về 1. Nhớ dùng giá trị **cũ** ở vế phải.
3. Cập nhật `best = max(best, up, down)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài "mảng con dài nhất thỏa luật cục bộ", hãy hỏi: *trạng thái tối thiểu tại `i` để quyết định bước tiếp theo là gì?*
- Cập nhật hai trạng thái đồng thời: dùng gán song song (Python) hoặc thứ tự gán cẩn thận để không đọc nhầm giá trị mới.
- Hai phần tử bằng nhau phá vỡ cả hai trạng thái, đừng quên trường hợp này.

### Bài nâng cao gợi ý

- [376. Wiggle Subsequence](11-tham-lam.md#p0376): cùng luật lên–xuống nhưng cho **dãy con** (được bỏ phần tử), vẫn dùng hai trạng thái up/down.
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): quy hoạch động "kết thúc tại `i`" kinh điển.
- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): giữ hai trạng thái song song (lớn nhất và nhỏ nhất) tại mỗi vị trí.

### Bài liên quan (cùng tag)

- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Dynamic Programming, Sliding Window)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](#p0689) (Array, Dynamic Programming, Sliding Window)
- [718. Maximum Length of Repeated Subarray](#p0718) (Array, Dynamic Programming, Sliding Window)
- [1031. Maximum Sum of Two Non-Overlapping Subarrays](#p1031) (Array, Dynamic Programming, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Dynamic Programming, Sliding Window)
- [1477. Find Two Non-overlapping Sub-arrays Each With Target Sum](10-quy-hoach-dong.md#p1477) (Array, Dynamic Programming, Sliding Window)

---

## <a id="p0992"></a>992. Subarrays with K Different Integers

**Độ khó:** Khó · **Tag:** Array, Hash Table, Sliding Window, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/subarrays-with-k-different-integers/) · [Lời giải 4 ngôn ngữ](../../hard/0992-subarrays-with-k-different-integers/) · **[▶ Xem hoạt hình](../../hard/0992-subarrays-with-k-different-integers/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con liên tiếp có **đúng** `k` giá trị phân biệt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subarraysWithKDistinct(nums: int[], k: int) → int`

```text
nums = [1, 2, 1, 2, 3], k = 2
→ 7

nums = [1, 2, 1, 3, 4], k = 3
→ 3

nums = [1], k = 1
→ 1
```

### Giải thích ví dụ

Các mảng con có đúng 2 giá trị phân biệt gồm bốn đoạn dài 2 là `[1, 2]`, `[2, 1]`, `[1, 2]`, `[2, 3]`, hai đoạn dài 3 là `[1, 2, 1]`, `[2, 1, 2]`, và một đoạn dài 4 là `[1, 2, 1, 2]`. Tổng là `4 + 2 + 1 = 7`; hai đoạn `[1, 2]` ở hai vị trí khác nhau được đếm riêng.

### Giới hạn

- `1 ≤ nums.length ≤ 2·10⁴`
- `1 ≤ nums[i], k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** xét mọi mảng con, đếm giá trị phân biệt bằng tập hợp: O(n²) cặp đầu cuối, quá chậm với n tới 2·10^4.
- **Cửa sổ trượt thì sao?** Với "nhiều nhất k" giá trị phân biệt, cửa sổ trượt rất đẹp: cố định đầu phải `right`, mọi đầu trái từ `left` nhỏ nhất hợp lệ tới `right` đều hợp lệ, và `left` chỉ đi tới. Nhưng với "**đúng** k", các đầu trái hợp lệ là một đoạn có **cả hai biên** di chuyển, một con trỏ `left` không mô tả được.
- **Câu hỏi mở khóa:** "đúng k" có thể viết qua "nhiều nhất k" được không? Có:

  `đúng(k) = nhiềuNhất(k) − nhiềuNhất(k − 1)`

  vì mảng con có đúng k giá trị phân biệt là những mảng có ≤ k nhưng không có ≤ k − 1.
- Vậy chỉ cần viết một hàm cửa sổ trượt đơn điệu và gọi hai lần. Đây là một mẹo cực kỳ hay dùng: **chuyển "đúng bằng" thành hiệu của hai "không vượt quá"**.

### Kiến thức cần có trước

- Cửa sổ trượt với bảng đếm tần suất ([3. Longest Substring Without Repeating Characters](#p0003)).
- Đếm số mảng con kết thúc tại mỗi vị trí: thêm `right - left + 1`.
- Nguyên lý trừ trong tổ hợp.

### Ý tưởng và sơ đồ

Hàm `nhiềuNhất(k)`: mở rộng sang phải, co bên trái khi vượt quá k giá trị phân biệt.

```mermaid
flowchart TD
    R["Thêm nums[right] vào bảng đếm"] --> Q{"Số giá trị phân biệt > k?"}
    Q -- "Có" --> L["Bỏ nums[left], left++<br/>(xóa khóa khi đếm về 0)"] --> Q
    Q -- "Không" --> A["total += right - left + 1"]
    A --> N["right++"] --> R
```

Ví dụ `nums = [1, 2, 1, 2, 3]`, `k = 2`:

```mermaid
flowchart LR
    A["nhiềuNhất(2) = 12"] --> C["đúng(2) = 12 - 5 = 7"]
    B["nhiềuNhất(1) = 5<br/>(chỉ 5 mảng con một phần tử)"] --> C
```

`nhiềuNhất(2)`: tại `right = 0..3` cửa sổ là cả đoạn đầu, cộng 1 + 2 + 3 + 4 = 10; tại `right = 4` (giá trị 3) phải co tới `left = 3`, cộng 2. Tổng 12.

### Các bước giải

1. Viết `atMost(k)`: bảng đếm rỗng, `left = 0`, `total = 0`.
2. Với mỗi `right`: tăng đếm của `nums[right]`; khi số khóa vượt `k`, giảm đếm của `nums[left]` (xóa khi về 0) và tăng `left`; cộng `right - left + 1` vào `total`.
3. Trả `atMost(k) - atMost(k - 1)`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi con trỏ đi tối đa n bước trong mỗi lần gọi.
- **Bộ nhớ:** O(n) cho bảng đếm (tối đa k + 1 khóa cùng lúc).

### Sau bài này bạn nên biết

- **"Đúng K" = "Nhiều nhất K" − "Nhiều nhất K − 1"**: dùng được cho mọi điều kiện đơn điệu (số phần tử lẻ, tổng nhị phân, số giá trị phân biệt...).
- Công thức `right - left + 1` đếm mọi mảng con kết thúc tại `right` trong cửa sổ hợp lệ.
- Nhớ **xóa khóa** khi đếm về 0, nếu không kích thước bảng băm sẽ sai.
- `atMost(0)` trả 0 một cách tự nhiên, nên k = 1 không cần xử lý riêng.

### Bài nâng cao gợi ý

- [904. Fruit Into Baskets](#p0904): cửa sổ dài nhất có nhiều nhất 2 giá trị phân biệt, nền tảng cho hàm `atMost`.
- [930. Binary Subarrays With Sum](#p0930): cùng mẹo hiệu của hai "nhiều nhất" cho tổng đúng bằng S.
- [1248. Count Number of Nice Subarrays](#p1248): đếm mảng con có đúng k số lẻ, áp dụng y hệt.
- [340. Longest Substring with At Most K Distinct Characters](https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/): cửa sổ "nhiều nhất k" trên chuỗi.

### Bài liên quan (cùng tag)

- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Counting, Hash Table, Sliding Window)
- [3679. Minimum Discards to Balance Inventory](#p3679) (Array, Counting, Hash Table, Sliding Window)
- [3859. Count Subarrays With K Distinct Integers](#p3859) (Array, Counting, Hash Table, Sliding Window)
- [4109. Count Valid Suffix Sorts II](04-xu-ly-chuoi.md#p4109) (Array, Counting, Hash Table, Sliding Window)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Hash Table)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p0995"></a>995. Minimum Number of K Consecutive Bit Flips

**Độ khó:** Khó · **Tag:** Array, Bit Manipulation, Queue, Sliding Window, Prefix Sum, Brute-Force Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/) · [Lời giải 4 ngôn ngữ](../../hard/0995-minimum-number-of-k-consecutive-bit-flips/) · **[▶ Xem hoạt hình](../../hard/0995-minimum-number-of-k-consecutive-bit-flips/animation.html)**

### Bài toán hỏi gì

Một thao tác đảo mọi bit trong một đoạn **đúng** `k` vị trí liên tiếp của mảng nhị phân. Tìm số thao tác ít nhất để mọi bit thành 1, hoặc `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minKBitFlips(nums: int[], k: int) → int`

```text
nums = [0, 1, 0], k = 1
→ 2

nums = [1, 1, 0], k = 2
→ -1

nums = [0, 0, 0, 1, 0, 1, 1, 0], k = 3
→ 3
```

### Giải thích ví dụ

Với `k = 1`, mỗi thao tác chỉ đảo một bit. Mảng có hai số 0 ở chỉ số 0 và 2, mỗi số cần một thao tác riêng, nên tổng là 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập vị trí bắt đầu, 2^(n−k+1) khả năng. Không khả thi.
- **Quan sát 1, rút gọn không gian:** các phép đảo **giao hoán** (thứ tự không quan trọng) và đảo cùng một đoạn hai lần thì triệt tiêu. Vậy lời giải chỉ là một **tập** các vị trí bắt đầu, mỗi vị trí dùng 0 hoặc 1 lần.
- **Quan sát 2, lựa chọn bị ép:** nhìn vị trí trái nhất. Chỉ có đúng một đoạn bắt đầu tại đó có thể chạm tới nó mà không dính các vị trí bên trái hơn. Quét từ trái sang phải: khi tới vị trí `i`, mọi đoạn bắt đầu trước `i` đã được quyết định, chỉ còn đoạn bắt đầu tại `i` thay đổi được bit `i`.
  - Bit hiện tại là 0: **bắt buộc** đảo đoạn bắt đầu tại `i`.
  - Bit hiện tại là 1: **bắt buộc không** đảo.

  Mọi lựa chọn đều bị ép, nên lời giải (nếu có) là duy nhất và vì vậy tối thiểu.
- **Vấn đề tốc độ:** mô phỏng thật mỗi lần đảo tốn O(k), tổng O(n·k). Ta không cần đảo thật: chỉ cần biết **có bao nhiêu phép đảo đang phủ vị trí `i`**. Giá trị thật của bit là bit gốc đảo đi chừng đó lần, tức xét tính chẵn lẻ.
- Một phép đảo bắt đầu tại `i` hết hiệu lực tại `i + k`: ghi vào **mảng hiệu** `ends[i + k]` và trừ ra khi quét tới đó. Đây là kỹ thuật "cửa sổ trượt các sự kiện đang hoạt động".

### Kiến thức cần có trước

- Tham lam với lập luận "lựa chọn bị ép".
- Mảng hiệu (difference array) để cộng trên đoạn trong O(1).
- Tính chẵn lẻ của XOR lặp lại.

### Ý tưởng và sơ đồ

Ví dụ `nums = [0,0,0,1,0,1,1,0]`, `k = 3`. Cột "đọc được" là bit gốc sau khi đảo `active` lần:

```mermaid
flowchart LR
    I0["i=0: gốc 0, active 0<br/>đọc 0 → đảo [0..2]"] --> I1["i=1,2: active 1<br/>đọc 1, 1"]
    I1 --> I3["i=3: hết hiệu lực, active 0<br/>đọc 1"]
    I3 --> I4["i=4: đọc 0 → đảo [4..6]"]
    I4 --> I5["i=5: active 1, đọc 0<br/>→ đảo [5..7], active 2"]
    I5 --> I6["i=6: active 2, đọc 1<br/>i=7: active 1, đọc 1"]
    I6 --> R(["3 lần đảo"])
```

Quyết định tại mỗi vị trí:

```mermaid
flowchart TD
    S["Vị trí i"] --> E["active -= ends[i]"]
    E --> Q{"(nums[i] + active) chẵn?<br/>(bit đang đọc là 0)"}
    Q -- "Không" --> N["Sang i + 1"]
    Q -- "Có" --> F{"i + k > n?"}
    F -- "Có" --> X(["Trả -1: đoạn không vừa"])
    F -- "Không" --> D["active++<br/>ends[i+k]++<br/>đếm++"] --> N
```

### Các bước giải

1. `active = 0`, mảng `ends` kích thước `n + 1`, `flips = 0`.
2. Với `i` từ 0 tới n − 1: `active -= ends[i]`.
3. Nếu `nums[i] + active` chẵn: nếu `i + k > n` trả `-1`; ngược lại tăng `active`, tăng `ends[i + k]`, tăng `flips`.
4. Trả `flips`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho `ends` (có thể giảm xuống O(k) bằng hàng đợi vị trí bắt đầu, hoặc O(1) nếu được đánh dấu trên mảng đầu vào).

### Sau bài này bạn nên biết

- Với các thao tác **giao hoán và tự triệt tiêu**, lời giải là một tập con; hãy tìm thứ tự xét khiến mỗi lựa chọn bị ép.
- **Đếm số thao tác đang phủ** thay vì áp dụng thật: biến O(n·k) thành O(n).
- Mảng hiệu ghi "điểm hết hiệu lực" là mẫu chung cho mọi bài cập nhật đoạn có độ dài cố định.
- Kiểm tra `i + k > n` đúng lúc: chỉ khi thật sự cần đảo mà đoạn tràn ra ngoài mới là vô nghiệm.

### Bài nâng cao gợi ý

- [3191. Minimum Operations to Make Binary Array Elements Equal to One I](10-quy-hoach-dong.md#p3191): trường hợp k = 3, cùng lập luận tham lam.
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): luyện mảng hiệu cho cập nhật đoạn.
- [1529. Minimum Suffix Flips](11-tham-lam.md#p1529): đảo cả hậu tố, đếm số lần bit thay đổi, cùng tư duy "trạng thái đang bị đảo".

### Bài liên quan (cùng tag)

- [3191. Minimum Operations to Make Binary Array Elements Equal to One I](10-quy-hoach-dong.md#p3191) (Array, Bit Manipulation, Prefix Sum, Queue, Sliding Window)
- [3845. Maximum Subarray XOR with Bounded Range](16-cay-tien-to-trie.md#p3845) (Array, Bit Manipulation, Prefix Sum, Queue, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Prefix Sum, Queue, Sliding Window)
- [2398. Maximum Number of Robots Within Budget](#p2398) (Array, Prefix Sum, Queue, Sliding Window)
- [2528. Maximize the Minimum Powered City](08-tim-kiem-nhi-phan.md#p2528) (Array, Prefix Sum, Queue, Sliding Window)
- [3578. Count Partitions With Max-Min Difference at Most K](#p3578) (Array, Prefix Sum, Queue, Sliding Window)

---

## <a id="p1004"></a>1004. Max Consecutive Ones III

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/max-consecutive-ones-iii/) · [Lời giải 4 ngôn ngữ](../../medium/1004-max-consecutive-ones-iii/) · **[▶ Xem hoạt hình](../../medium/1004-max-consecutive-ones-iii/animation.html)**

### Bài toán hỏi gì

Cho mảng nhị phân và số `k`. Được đổi tối đa `k` số 0 thành 1; hỏi đoạn liên tiếp toàn số 1 dài nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestOnes(nums: int[], k: int) → int`

```text
nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2
→ 6

nums = [0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1]
k = 3
→ 10

nums = [0, 0, 0], k = 0
→ 0
```

### Giải thích ví dụ

Đổi hai số 0 ở chỉ số 4 và 5 thành 1 thì các vị trí từ 4 tới 9 đều là 1, tạo đoạn dài 6. Muốn dài hơn thì đoạn phải chứa ít nhất ba số 0, vượt quá `k = 2`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `nums[i]` là 0 hoặc 1
- `0 ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]`, đếm số 0 bên trong, giữ đoạn dài nhất có không quá `k` số 0. O(n²) với tổng tiền tố, quá chậm với n = 10⁵.
- **Đổi góc nhìn:** "đổi số 0 nào" là câu hỏi khó; nhưng nếu đã chọn được đoạn thì cách tốt nhất luôn là đổi **mọi số 0 trong đoạn**. Vậy bài toán thành: **đoạn con dài nhất chứa nhiều nhất `k` số 0**.
- **Tính đơn điệu:** nếu đoạn `[l, r]` có quá `k` số 0 thì mọi đoạn chứa nó cũng vậy. Ngược lại, thu hẹp một đoạn hợp lệ vẫn hợp lệ. Đây chính là dấu hiệu của **cửa sổ trượt**: mở rộng bên phải, khi vi phạm thì co bên trái cho đến khi hợp lệ trở lại.
- Mỗi chỉ số vào cửa sổ một lần và ra một lần, nên tổng chỉ O(n).

### Kiến thức cần có trước

- Cửa sổ trượt hai đầu, như ở [3. Longest Substring Without Repeating Characters](#p0003).
- Bất biến của vòng lặp: điều kiện luôn đúng sau mỗi bước.

### Ý tưởng và sơ đồ

Bất biến: sau mỗi bước, cửa sổ `[left, right]` chứa không quá `k` số 0.

```mermaid
flowchart TD
    R["Đưa nums[right] vào cửa sổ"] --> Z{"Là số 0?"}
    Z -- "Có" --> INC["zeros += 1"]
    Z -- "Không" --> CHK
    INC --> CHK{"zeros > k?"}
    CHK -- "Có" --> SH["Đẩy left sang phải,<br/>nếu nums[left] là 0 thì zeros -= 1"]
    SH --> CHK
    CHK -- "Không" --> UP["best = max(best, right - left + 1)"]
    UP --> NX["right += 1"]
```

Dò `nums = [1, 0, 1, 0, 1]`, `k = 1`:

```mermaid
flowchart LR
    A["r=0: [1]<br/>zeros 0, dài 1"] --> B["r=1: [1,0]<br/>zeros 1, dài 2"]
    B --> C["r=2: [1,0,1]<br/>zeros 1, dài 3"]
    C --> D["r=3: thêm 0, zeros 2<br/>co: bỏ 1, bỏ 0<br/>còn [1,0], dài 2"]
    D --> E["r=4: [1,0,1]<br/>zeros 1, dài 3"]
    E --> F(["Kết quả 3"])
```

### Các bước giải

1. `left = 0`, `zeros = 0`, `best = 0`.
2. Với mỗi `right`: nếu `nums[right] == 0` thì tăng `zeros`.
3. Trong khi `zeros > k`: nếu `nums[left] == 0` thì giảm `zeros`; tăng `left`.
4. Cập nhật `best` bằng độ dài cửa sổ.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), hai con trỏ chỉ đi về phía trước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Biến "được sửa tối đa k lần" thành "cửa sổ chứa tối đa k phần tử xấu": mẫu rất hay gặp.
- Cửa sổ trượt dùng được khi điều kiện **đơn điệu** theo việc mở rộng / thu hẹp.
- Biến thể: chỉ cần cửa sổ không bao giờ co lại (thay `while` bằng `if`) vẫn cho đáp án đúng, vì độ dài cửa sổ chỉ tăng khi tìm được đoạn tốt hơn.
- Cách khác: tổng tiền tố số 0 cộng tìm kiếm nhị phân, O(n log n); cửa sổ trượt gọn hơn.
- Trường hợp `k = 0` trở về bài đếm dãy 1 liên tiếp dài nhất.

### Bài nâng cao gợi ý

- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): bản không được đổi, khởi động cho mẫu này.
- [424. Longest Repeating Character Replacement](#p0424): cửa sổ được phép thay tối đa k ký tự khác ký tự chiếm đa số.
- [1493. Longest Subarray of 1's After Deleting One Element](#p1493): cùng cửa sổ với k = 1 nhưng phải xoá đúng một phần tử.
- [3. Longest Substring Without Repeating Characters](#p0003): cửa sổ trượt với điều kiện không lặp ký tự.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Binary Search, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Prefix Sum, Sliding Window)
- [2106. Maximum Fruits Harvested After at Most K Steps](#p2106) (Array, Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p1031"></a>1031. Maximum Sum of Two Non-Overlapping Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/1031-maximum-sum-of-two-non-overlapping-subarrays/) · **[▶ Xem hoạt hình](../../medium/1031-maximum-sum-of-two-non-overlapping-subarrays/animation.html)**

### Bài toán hỏi gì

Từ một mảng số không âm, chọn hai đoạn con liên tiếp có độ dài cố định `firstLen` và `secondLen`, không chồng lên nhau (đoạn nào đứng trước cũng được), sao cho tổng các phần tử trong hai đoạn lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSumTwoNoOverlap(nums: int[], firstLen: int, secondLen: int) → int`

```text
nums = [0, 6, 5, 2, 2, 5, 1, 9, 4], firstLen = 1, secondLen = 2
→ 20

nums = [3, 8, 1, 3, 2, 1, 8, 9, 0], firstLen = 3, secondLen = 2
→ 29

nums = [2, 1, 5, 6, 0, 9, 5, 0, 3, 8], firstLen = 4, secondLen = 3
→ 31
```

### Giải thích ví dụ

Chọn đoạn dài 1 là `[9]` và đoạn dài 2 là `[6, 5]`. Hai đoạn không chồng lên nhau, tổng là `9 + 11 = 20`.

### Giới hạn

- `1 ≤ firstLen, secondLen ≤ 1000`
- `2 ≤ firstLen + secondLen ≤ 1000`
- `firstLen + secondLen ≤ nums.length ≤ 1000`
- `0 ≤ nums[i] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí của đoạn thứ nhất và mọi vị trí của đoạn thứ hai, kiểm tra không chồng nhau, tính tổng bằng tổng tiền tố. O(n²) cặp, chấp nhận được với n nhỏ nhưng chưa khéo.
- **Tách trường hợp:** hai đoạn không chồng nhau thì một đoạn nằm hẳn bên trái đoạn kia. Có đúng hai thứ tự: (L trước, M sau) hoặc (M trước, L sau). Giải riêng từng thứ tự rồi lấy max.
- **Câu hỏi then chốt:** cố định thứ tự (L trước M). Khi đặt đoạn M bắt đầu tại `s`, đoạn L tốt nhất là gì? Là **đoạn L có tổng lớn nhất kết thúc trước hoặc tại `s`**. Đây là một giá trị "tốt nhất tính tới giờ" (prefix max), chỉ tăng khi `s` dịch sang phải.
- Vậy chỉ cần trượt đoạn M từ trái sang phải, đồng thời cập nhật `bestLeft` với đoạn L vừa "lọt" vào vùng bên trái. Mỗi bước O(1), cả lượt O(n). Đây cũng là tư duy của bài mua bán cổ phiếu [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): giữ "giá tốt nhất trước đó" khi quét.
- Tổng một cửa sổ bất kỳ lấy trong O(1) nhờ **tổng tiền tố**: `prefix[j] − prefix[i]`.

### Kiến thức cần có trước

- Tổng tiền tố.
- Cửa sổ trượt độ dài cố định.
- Mẫu "giá trị tốt nhất phía trước" khi quét ([121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121)).

### Ý tưởng và sơ đồ

Với thứ tự (L trước, M sau), tại mỗi vị trí kết thúc `e` của đoạn M:

```mermaid
flowchart LR
    subgraph LEFT["Vùng trái: chỉ số 0 .. s−1"]
        BL["bestLeft = tổng lớn nhất<br/>của mọi đoạn dài L trong vùng này"]
    end
    subgraph RIGHT["Đoạn M: chỉ số s .. e−1"]
        M["tổng = prefix[e] − prefix[s]"]
    end
    LEFT --> RIGHT
    RIGHT --> R(["ứng viên = bestLeft + tổng M"])
```

Ví dụ `nums = [0,6,5,2,2,5,1,9,4]`, L = 1, M = 2. Thứ tự (L trước M) cho tốt nhất 6 + (9+4) = 19; thứ tự (M trước L) cho (6+5) + 9 = 20. Đáp án là 20, cho thấy phải xét **cả hai thứ tự**.

```mermaid
flowchart TD
    S["Tính prefix"] --> O1["Thứ tự 1: L trước, M sau"]
    S --> O2["Thứ tự 2: M trước, L sau"]
    O1 --> SW1["Trượt đoạn sau, cập nhật bestLeft,<br/>lấy max bestLeft + đoạn sau"]
    O2 --> SW2["Như trên với L và M đổi vai"]
    SW1 --> ANS(["max của hai kết quả"])
    SW2 --> ANS
```

### Các bước giải

1. Tính `prefix[i]` là tổng `i` phần tử đầu.
2. Hàm `best(L, M)`: với `e` từ `L + M` tới `n`, đặt `s = e − M`:
   - `bestLeft = max(bestLeft, prefix[s] − prefix[s − L])`;
   - `result = max(result, bestLeft + prefix[e] − prefix[s])`.
3. Trả về `max(best(firstLen, secondLen), best(secondLen, firstLen))`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét tuyến tính.
- **Bộ nhớ:** O(n) cho mảng tổng tiền tố.

### Sau bài này bạn nên biết

- Bài "chọn hai thứ không giao nhau" thường tách được tại một **điểm chia**: tốt nhất bên trái + tốt nhất bên phải. Giữ giá trị tốt nhất bên trái khi quét.
- Khi hai đối tượng khác vai trò (độ dài khác nhau), nhớ xét **cả hai thứ tự**.
- Mẫu này mở rộng được: ba đoạn thì giữ tốt nhất bên trái và tốt nhất bên phải, rồi duyệt đoạn giữa.

### Bài nâng cao gợi ý

- [689. Maximum Sum of 3 Non-Overlapping Subarrays](#p0689): ba đoạn cùng độ dài, kết hợp mảng "tốt nhất bên trái" và "tốt nhất bên phải".
- [123. Best Time to Buy and Sell Stock III](10-quy-hoach-dong.md#p0123): hai giao dịch không chồng nhau, cùng ý tưởng chia mảng tại một điểm.
- [643. Maximum Average Subarray I](#p0643): luyện cửa sổ trượt độ dài cố định.

### Bài liên quan (cùng tag)

- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Dynamic Programming, Sliding Window)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](#p0689) (Array, Dynamic Programming, Sliding Window)
- [718. Maximum Length of Repeated Subarray](#p0718) (Array, Dynamic Programming, Sliding Window)
- [978. Longest Turbulent Subarray](#p0978) (Array, Dynamic Programming, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Dynamic Programming, Sliding Window)
- [1477. Find Two Non-overlapping Sub-arrays Each With Target Sum](10-quy-hoach-dong.md#p1477) (Array, Dynamic Programming, Sliding Window)

---

## <a id="p1040"></a>1040. Moving Stones Until Consecutive II

**Độ khó:** Trung bình · **Tag:** Array, Math, Sliding Window, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/moving-stones-until-consecutive-ii/) · [Lời giải 4 ngôn ngữ](../../medium/1040-moving-stones-until-consecutive-ii/) · **[▶ Xem hoạt hình](../../medium/1040-moving-stones-until-consecutive-ii/animation.html)**

### Bài toán hỏi gì

Các viên đá nằm ở những vị trí nguyên khác nhau trên trục số. Mỗi lượt, ta nhấc một viên đang ở **đầu mút** (nhỏ nhất hoặc lớn nhất) và đặt vào một ô trống sao cho nó **không còn là đầu mút**. Trò chơi dừng khi các viên đá nằm liền nhau. Trả về số lượt ít nhất và nhiều nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numMovesStonesII(stones: int[]) → int[]`

```text
stones = [7, 4, 9]
→ [1, 2]

stones = [6, 5, 4, 3, 10]
→ [2, 3]

stones = [100, 101, 104, 102, 103]
→ [0, 0]
```

### Giải thích ví dụ

Xếp lại, các viên đá ở 4, 7, 9. Nhanh nhất là nhấc viên ở 4 đặt vào 8, được 7, 8, 9 sau 1 lượt. Lâu nhất là nhấc viên ở 9 đặt vào 5, được 4, 5, 7, rồi nhấc viên ở 7 đặt vào 6, được 4, 5, 6, mất 2 lượt.

### Giới hạn

- `3 ≤ stones.length ≤ 10⁴`
- `1 ≤ stones[i] ≤ 10⁹`
- Các giá trị trong `stones` đôi một khác nhau

### Cách nghĩ

Sắp xếp vị trí thành `s[0] < s[1] < ... < s[n-1]` trước, rồi tách hai câu hỏi.

- **Nhiều nhất.** Mỗi lượt lấp đúng một ô trống "bên trong", và ta muốn lãng phí càng ít ô càng tốt.
  - Lượt đầu bắt buộc nhấc một đầu mút và thả vào trong, nên khoảng trống cạnh đầu mút đó (giữa `s[0]` và `s[1]`, hoặc giữa `s[n-2]` và `s[n-1]`) bị bỏ đi mãi mãi.
  - Sau đó luôn có thể nhấc đầu mút và thả vào ô trống **sát nhất** bên trong, nên mỗi ô trống còn lại tốn đúng một lượt.
  - Số ô trống giữa `s[1]` và `s[n-1]` là `s[n-1] - s[1] - (n - 2)`; lấy bên nào lớn hơn.
- **Ít nhất.** Cuối cùng các viên đá chiếm một **cửa sổ gồm n ô liên tiếp**. Nếu một cửa sổ như vậy đã có sẵn `c` viên, ta chỉ cần đưa `n - c` viên còn lại vào. Đây chính là bài **cửa sổ trượt**: tìm cửa sổ độ rộng n chứa nhiều đá nhất.
- **Ngoại lệ phải nhớ:** `n - 1` viên đã liền nhau và viên cuối nằm xa, ví dụ `1, 2, 3, 4, 10`. Theo công thức là 1 lượt, nhưng viên 10 không thể đặt vào ô 5 (ở đó nó vẫn là đầu mút). Phải mất 2 lượt: đưa 1 sang 6, rồi 10 sang 5.

### Kiến thức cần có trước

- Sắp xếp và cửa sổ trượt hai con trỏ ([3. Longest Substring Without Repeating Characters](#p0003), [76. Minimum Window Substring](#p0076)).
- Đếm ô trống giữa hai vị trí: `b - a - 1`.
- Thói quen thử tay các trường hợp nhỏ để tìm ngoại lệ.

### Ý tưởng và sơ đồ

Cửa sổ trượt cho phần "ít nhất" với `s = [3, 4, 5, 6, 10]` (n = 5):

```mermaid
flowchart LR
    W1["j = 3: cửa sổ [3..6]<br/>4 viên, rộng 4 = n - 1<br/>ngoại lệ: ứng viên 2"] --> W2["j = 4: s[4] = 10<br/>dịch i tới 10<br/>1 viên: ứng viên 4"]
    W2 --> R(["ít nhất = 2"])
```

Phần "nhiều nhất" với cùng ví dụ: bỏ khoảng trống bên phải (7, 8, 9) hoặc bên trái (không có):

```mermaid
flowchart TD
    A["Bỏ đầu trái: ô trống trong [4..10]<br/>= 10 - 4 - 3 = 3"] --> M(["nhiều nhất = max(3, 0) = 3"])
    B["Bỏ đầu phải: ô trống trong [3..6]<br/>= 6 - 3 - 3 = 0"] --> M
```

Quyết định cho mỗi cửa sổ:

```mermaid
flowchart TD
    Q{"Cửa sổ có n - 1 viên<br/>và chúng liền nhau?"} -- "Có" --> T["ứng viên = 2"]
    Q -- "Không" --> U["ứng viên = n - số viên trong cửa sổ"]
    T --> K(["Giữ giá trị nhỏ nhất"])
    U --> K
```

### Các bước giải

1. Sắp xếp `s`.
2. `most = max(s[n-1] - s[1], s[n-2] - s[0]) - (n - 2)`.
3. Với mỗi `j`, tăng `i` khi `s[j] - s[i] + 1 > n`; cửa sổ chứa `j - i + 1` viên.
4. Nếu cửa sổ chứa `n - 1` viên trải đúng `n - 1` ô thì ứng viên là 2, ngược lại là `n - (j - i + 1)`. Lấy nhỏ nhất.
5. Trả `[least, most]`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, cửa sổ trượt O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Bài "số lượt ít/nhiều nhất" thường tách thành hai lập luận khác nhau; đừng cố dùng chung một công thức.
- Đổi câu hỏi "di chuyển ra sao" thành "trạng thái cuối trông thế nào" (một cửa sổ n ô) để dùng cửa sổ trượt.
- Luôn kiểm chứng công thức bằng **vét cạn trên ví dụ nhỏ**: ngoại lệ `n - 1` viên liền nhau chỉ lộ ra khi thử tay.
- Vị trí tới 10⁹ nhưng chỉ dùng hiệu, nên không tràn số kiểu int.

### Bài nâng cao gợi ý

- [1033. Moving Stones Until Consecutive](05-toan-va-bit.md#p1033): phiên bản ba viên đá, nên làm trước để thấy lập luận đầu mút.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt "chứa nhiều nhất" cùng khuôn mẫu.
- [424. Longest Repeating Character Replacement](#p0424): cửa sổ trượt đếm số phần tử cần thay đổi.

### Bài liên quan (cùng tag)

- [1610. Maximum Number of Visible Points](05-toan-va-bit.md#p1610) (Array, Math, Sliding Window, Sorting)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Math, Sorting)
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462) (Array, Math, Sorting)
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539) (Array, Math, Sorting)

---

## <a id="p1052"></a>1052. Grumpy Bookstore Owner

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/grumpy-bookstore-owner/) · [Lời giải 4 ngôn ngữ](../../medium/1052-grumpy-bookstore-owner/) · **[▶ Xem hoạt hình](../../medium/1052-grumpy-bookstore-owner/animation.html)**

### Bài toán hỏi gì

Một cửa hàng mở trong `n` phút, mỗi phút có một số khách ghé. Ở những phút chủ cửa hàng cáu kỉnh, khách của phút đó ra về không hài lòng. Chủ có một "bí kíp" giữ bình tĩnh trong đúng `minutes` phút liên tiếp, dùng một lần. Hãy chọn đoạn đó để số khách hài lòng là lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSatisfied(customers: int[], grumpy: int[], minutes: int) → int`

```text
customers = [1, 0, 1, 2, 1, 1, 7, 5]
grumpy = [0, 1, 0, 1, 0, 1, 0, 1]
minutes = 3
→ 16

customers = [1], grumpy = [0], minutes = 1
→ 1

customers = [4], grumpy = [1], minutes = 1
→ 4
```

### Giải thích ví dụ

Những phút không cáu kỉnh (chỉ số 0, 2, 4, 6) cho `1 + 1 + 1 + 7 = 10` khách hài lòng. Dùng bí kíp ở ba phút cuối thì giữ được thêm khách ở chỉ số 5 và 7, tức là `1 + 5 = 6`. Tổng cộng 16 khách.

### Giới hạn

- `n = customers.length = grumpy.length`
- `1 ≤ minutes ≤ n ≤ 2·10⁴`
- `0 ≤ customers[i] ≤ 1000`
- `grumpy[i]` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí bắt đầu của đoạn bình tĩnh, rồi tính lại tổng khách hài lòng cho cả ngày: O(n · minutes) hoặc O(n²). Quá chậm với n tới 2·10⁴.
- **Tách phần cố định và phần thay đổi.** Khách ở phút chủ không cáu thì luôn hài lòng, đoạn bình tĩnh đặt ở đâu cũng vậy. Gọi tổng đó là `base`. Phần duy nhất phụ thuộc vào lựa chọn là **số khách "cứu được"**: khách ở các phút cáu kỉnh nằm trong đoạn bình tĩnh.
- Vậy đáp án = `base` + (tổng lớn nhất của "khách cứu được" trên một đoạn độ dài cố định `minutes`).
- "Tổng trên mọi đoạn có độ dài cố định" là bài toán kinh điển của **cửa sổ trượt kích thước cố định**: khi dịch cửa sổ sang phải một ô, chỉ cần cộng phần tử vào và trừ phần tử ra, O(1) mỗi bước.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định.
- Kỹ thuật tách đáp án thành "phần không đổi" + "phần cần tối ưu".

### Ý tưởng và sơ đồ

Phân rã đáp án:

```mermaid
flowchart LR
    A["Tổng khách hài lòng"] --> B["base: phút không cáu<br/>(cố định)"]
    A --> C["gain: phút cáu nằm trong<br/>đoạn bình tĩnh (thay đổi)"]
    C --> D["Cửa sổ trượt độ dài minutes<br/>tìm gain lớn nhất"]
```

Ví dụ `customers = [1, 0, 1, 2, 1, 1, 7, 5]`, `grumpy = [0, 1, 0, 1, 0, 1, 0, 1]`, `minutes = 3`. `base = 1 + 1 + 1 + 7 = 10`. Khách ở phút cáu: phút 1 (0), 3 (2), 5 (1), 7 (5). Cửa sổ trượt trên phần "cứu được":

```mermaid
flowchart LR
    W0["Phút 0..2<br/>gain = 0"] --> W1["Phút 1..3<br/>gain = 2"]
    W1 --> W2["Phút 2..4<br/>gain = 2"]
    W2 --> W3["Phút 3..5<br/>gain = 3"]
    W3 --> W4["Phút 4..6<br/>gain = 1"]
    W4 --> W5["Phút 5..7<br/>gain = 6"]
    W5 --> R(["10 + 6 = 16"])
```

Mỗi bước dịch: cộng khách của phút mới vào (nếu là phút cáu), trừ khách của phút vừa rời cửa sổ (nếu là phút cáu).

### Các bước giải

1. Duyệt `i` từ 0 tới `n - 1`.
2. Nếu phút `i` cáu, cộng `customers[i]` vào `extra`; ngược lại cộng vào `base`.
3. Nếu `i >= minutes` và phút `i - minutes` là phút cáu, trừ `customers[i - minutes]` khỏi `extra`.
4. Cập nhật `bestExtra = max(bestExtra, extra)`.
5. Trả về `base + bestExtra`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phút vào và ra khỏi cửa sổ đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một lựa chọn chỉ ảnh hưởng một phần của đáp án, hãy **tách phần cố định ra** và chỉ tối ưu phần còn lại.
- Cửa sổ trượt kích thước cố định: cộng phần tử vào, trừ phần tử ra; không cần tính lại từ đầu.
- Chú ý điều kiện trừ `i >= minutes` để tránh trừ khi cửa sổ chưa đầy; khi `minutes = n`, cửa sổ phủ cả ngày.

### Bài nâng cao gợi ý

- [643. Maximum Average Subarray I](#p0643): cửa sổ trượt kích thước cố định ở dạng đơn giản nhất.
- [1423. Maximum Points You Can Obtain from Cards](#p1423): lấy bài ở hai đầu, quy về cửa sổ cố định ở giữa nhỏ nhất.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ có kích thước thay đổi, cùng tinh thần "được sửa một số vị trí".

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p1208"></a>1208. Get Equal Substrings Within Budget

**Độ khó:** Trung bình · **Tag:** String, Binary Search, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/get-equal-substrings-within-budget/) · [Lời giải 4 ngôn ngữ](../../medium/1208-get-equal-substrings-within-budget/) · **[▶ Xem hoạt hình](../../medium/1208-get-equal-substrings-within-budget/animation.html)**

### Bài toán hỏi gì

Cho hai chuỗi `s` và `t` cùng độ dài. Đổi `s[i]` thành `t[i]` tốn chi phí bằng khoảng cách giữa hai mã ký tự. Với ngân sách `maxCost`, tìm độ dài lớn nhất của một đoạn liên tiếp các vị trí mà tổng chi phí biến đổi cả đoạn không vượt ngân sách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `equalSubstring(s: string, t: string, maxCost: int) → int`

```text
s = "abcd", t = "bcdf", maxCost = 3
→ 3

s = "abcd", t = "cdef", maxCost = 3
→ 1

s = "abcd", t = "acde", maxCost = 0
→ 1
```

### Giải thích ví dụ

Chi phí tại bốn vị trí lần lượt là 1, 1, 1 và 2. Ba vị trí đầu, đổi `"abc"` thành `"bcd"`, tốn tổng cộng 3, vừa đúng ngân sách. Cả bốn vị trí tốn 5 nên vượt quá.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `t.length = s.length`
- `0 ≤ maxCost ≤ 10⁶`
- `s` và `t` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Bỏ đi lớp vỏ chuỗi:** chỉ có chi phí từng vị trí `cost[i] = |s[i] - t[i]|` là quan trọng. Bài toán trở thành: **mảng con dài nhất có tổng không vượt `maxCost`**, với mọi phần tử không âm.
- **Ngây thơ:** thử mọi điểm đầu, kéo dài điểm cuối đến khi vượt ngân sách: O(n²).
- **Quan sát mở khóa:** vì mọi chi phí **không âm**, khi cửa sổ `[left, right]` đã vượt ngân sách thì mọi cửa sổ cùng `left` mà dài hơn cũng vượt. Và khi dời `right` sang phải, `left` tốt nhất không bao giờ phải lùi về trái. Hai con trỏ đều chỉ tiến: đó là điều kiện để dùng **cửa sổ trượt**.
- Nếu chi phí có thể âm, tính đơn điệu này mất và cửa sổ trượt sai; khi đó phải dùng tổng tiền tố kết hợp cấu trúc khác. Nhận ra điều kiện "không âm" là chìa khóa.
- Một cách khác: tổng tiền tố + tìm nhị phân trên độ dài, O(n log n). Cửa sổ trượt gọn hơn và O(n).

### Kiến thức cần có trước

- Cửa sổ trượt có độ dài thay đổi ([3. Longest Substring Without Repeating Characters](#p0003)).
- Mã ký tự: `ord` trong Python, `charCodeAt` trong JS/TS, phép trừ `char` trong C#.

### Ý tưởng và sơ đồ

Ví dụ `s = "abcd"`, `t = "bcdf"`, `maxCost = 3`. Chi phí từng vị trí: `[1, 1, 1, 2]`.

```mermaid
flowchart LR
    R0["right = 0<br/>cost = 1, cửa sổ [0..0]<br/>best = 1"] --> R1["right = 1<br/>cost = 2, cửa sổ [0..1]<br/>best = 2"]
    R1 --> R2["right = 2<br/>cost = 3, cửa sổ [0..2]<br/>best = 3"]
    R2 --> R3["right = 3<br/>cost = 5 > 3, bỏ vị trí 0<br/>cost = 4 > 3, bỏ vị trí 1<br/>cost = 3, cửa sổ [2..3]"]
    R3 --> A(["best = 3"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    A["Thêm cost[right] vào cửa sổ"] --> B{"Tổng > maxCost?"}
    B -- "Có" --> C["Bỏ cost[left], left++"] --> B
    B -- "Không" --> D["best = max(best, right - left + 1)"]
    D --> E["right++"] --> A
```

### Các bước giải

1. Khởi tạo `left = 0`, `cost = 0`, `best = 0`.
2. Với mỗi `right`, cộng `|s[right] - t[right]|` vào `cost`.
3. Trong khi `cost > maxCost`, trừ chi phí ở `left` và tăng `left`.
4. Cập nhật `best` bằng độ dài cửa sổ hiện tại.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi vị trí vào cửa sổ một lần và ra tối đa một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhiều bài trên chuỗi thực chất là bài trên **mảng số dẫn xuất**; hãy chuyển đổi trước khi nghĩ thuật toán.
- Cửa sổ trượt "dài nhất có tổng ≤ K" chỉ đúng khi các phần tử **không âm**.
- Khi `maxCost = 0`, đáp án là đoạn dài nhất các vị trí có `s[i] = t[i]`; có thể bằng 0 nếu mọi vị trí khác nhau.
- Mẫu "while vượt ngưỡng thì thu hẹp" là khung chung cho cả họ bài cửa sổ trượt.

### Bài nâng cao gợi ý

- [209. Minimum Size Subarray Sum](#p0209): bài đối ngẫu, tìm cửa sổ ngắn nhất có tổng ít nhất bằng ngưỡng.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ dài nhất với ngân sách là số lần lật bit.
- [424. Longest Repeating Character Replacement](#p0424): ngân sách thay ký tự, điều kiện cửa sổ khó hơn một chút.
- [1838. Frequency of the Most Frequent Element](#p1838): sắp xếp rồi dùng cửa sổ trượt với ngân sách là tổng số lần tăng.

### Bài liên quan (cùng tag)

- [2024. Maximize the Confusion of an Exam](#p2024) (Binary Search, Prefix Sum, Sliding Window, String)
- [3261. Count Substrings That Satisfy K-Constraint II](#p3261) (Binary Search, Prefix Sum, Sliding Window, String)
- [209. Minimum Size Subarray Sum](#p0209) (Binary Search, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Binary Search, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Binary Search, Prefix Sum, Sliding Window)
- [1004. Max Consecutive Ones III](#p1004) (Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p1234"></a>1234. Replace the Substring for Balanced String

**Độ khó:** Trung bình · **Tag:** String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/replace-the-substring-for-balanced-string/) · [Lời giải 4 ngôn ngữ](../../medium/1234-replace-the-substring-for-balanced-string/) · **[▶ Xem hoạt hình](../../medium/1234-replace-the-substring-for-balanced-string/animation.html)**

### Bài toán hỏi gì

Một chuỗi chỉ gồm bốn chữ `Q`, `W`, `E`, `R`, độ dài chia hết cho 4. Được thay một đoạn con liên tiếp bằng bất kỳ chuỗi nào cùng độ dài, sao cho cuối cùng mỗi chữ xuất hiện đúng `n / 4` lần. Hỏi đoạn cần thay ngắn nhất dài bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `balancedString(s: string) → int`

```text
s = "QWER"
→ 0

s = "QQWE"
→ 1

s = "QQQW"
→ 2
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `"QQWE"` thừa một chữ `Q` và thiếu chữ `R`, chỉ cần thay một chữ `Q` bằng `R` nên đáp án là 1. Ở ví dụ đầu, mỗi chữ đã xuất hiện đúng 1 lần nên không phải thay gì.

### Giới hạn

- `n = s.length`
- `4 ≤ n ≤ 10⁵`
- `n` là bội của `4`
- `s` chỉ chứa `'Q'`, `'W'`, `'E'` và `'R'`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]`, đếm lại chữ cái rồi kiểm tra: O(n²) đoạn, mỗi đoạn tốn thêm công đếm. Với n tới 10⁵ là quá chậm.
- **Câu hỏi mở khóa:** đoạn bị thay thì ta viết lại tùy ý, vậy điều gì thực sự quyết định một đoạn có dùng được không? Chính là **phần bên ngoài đoạn**. Bên ngoài giữ nguyên, nên nếu một chữ nào đó đã xuất hiện **quá** `n / 4` lần ở bên ngoài thì không cứu được. Ngược lại, nếu mọi chữ bên ngoài đều không vượt `n / 4`, đoạn bên trong có đúng đủ chỗ để bù cho các chữ còn thiếu (vì tổng độ dài khớp).
- Điều kiện "mọi số đếm bên ngoài ≤ n/4" có tính **đơn điệu**: nếu đoạn `[l, r]` dùng được thì mọi đoạn rộng hơn chứa nó cũng dùng được (bên ngoài chỉ bớt đi). Đơn điệu là dấu hiệu của **cửa sổ trượt hai con trỏ** để tìm đoạn ngắn nhất.
- Chú ý điều bất thường: ta theo dõi số đếm của phần **ngoài** cửa sổ, chứ không phải bên trong. Khi `r` tiến, một chữ rời khỏi "bên ngoài"; khi `l` tiến, một chữ quay về "bên ngoài".
- Nếu ngay từ đầu không chữ nào vượt `n / 4` thì chuỗi đã cân bằng, đáp án 0.

### Kiến thức cần có trước

- Cửa sổ trượt tìm đoạn ngắn nhất thỏa điều kiện: [76. Minimum Window Substring](#p0076).
- Mảng đếm tần suất cho một bảng chữ cái nhỏ.

### Ý tưởng và sơ đồ

Vòng lặp của cửa sổ: mở rộng bên phải, rồi co bên trái chừng nào còn thỏa.

```mermaid
flowchart TD
    A["r tiến: bớt s[r] khỏi số đếm bên ngoài"] --> Q{"Mọi số đếm bên ngoài ≤ n/4?"}
    Q -- "Có" --> B["Ghi nhận độ dài r - l + 1<br/>trả s[l] về bên ngoài, l tiến"]
    B --> Q
    Q -- "Không" --> A
```

Ví dụ `s = "QQQW"`, `n/4 = 1`, ban đầu bên ngoài có `Q:3, W:1`:

```mermaid
flowchart LR
    R0["r=0: ngoài Q:2<br/>chưa thỏa"] --> R1["r=1: ngoài Q:1, W:1<br/>thỏa, độ dài 2<br/>l=1: ngoài Q:2"]
    R1 --> R2["r=2: ngoài Q:1<br/>thỏa, độ dài 2<br/>l=2: ngoài Q:2"]
    R2 --> R3["r=3: ngoài Q:2, W:0<br/>chưa thỏa"]
    R3 --> E(["Đáp án 2"])
```

Thay `"QQ"` bằng `"ER"` cho `"ERQW"`: cân bằng.

### Các bước giải

1. Đếm số lần xuất hiện của từng chữ. Nếu không chữ nào vượt `n / 4`, trả về 0.
2. Với mỗi `r` từ 0 đến `n - 1`: giảm số đếm của `s[r]`.
3. Trong khi `l < n` và mọi số đếm ≤ `n / 4`: cập nhật đáp án bằng `r - l + 1`, tăng số đếm của `s[l]`, tăng `l`.
4. Trả về đáp án nhỏ nhất.

### Độ phức tạp

- **Thời gian:** O(n): mỗi con trỏ đi tối đa n bước, mỗi lần kiểm tra chỉ xem 4 số đếm.
- **Bộ nhớ:** O(1): bốn bộ đếm.

### Sau bài này bạn nên biết

- Khi phần bên trong đoạn "tự do", hãy đặt điều kiện lên **phần bên ngoài**: bài toán thay đổi góc nhìn rồi trở nên dễ.
- Kiểm tra tính đơn điệu (đoạn rộng hơn vẫn thỏa) trước khi dùng cửa sổ trượt tìm đoạn ngắn nhất.
- Điều kiện `l < n` trong vòng co là cần thiết: khi cửa sổ đã rỗng mà vẫn thỏa, không được để `l` chạy quá cuối chuỗi.

### Bài nâng cao gợi ý

- [76. Minimum Window Substring](#p0076): cửa sổ ngắn nhất chứa đủ các ký tự cho trước, khuôn mẫu gốc của bài này.
- [1658. Minimum Operations to Reduce X to Zero](#p1658): cũng "lật" bài toán, tìm phần ở giữa thay vì phần bỏ đi hai đầu.
- [424. Longest Repeating Character Replacement](#p0424): cửa sổ trượt với điều kiện "số ký tự phải thay" trong đoạn.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Sliding Window, String)

---

## <a id="p1248"></a>1248. Count Number of Nice Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-nice-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/1248-count-number-of-nice-subarrays/) · **[▶ Xem hoạt hình](../../medium/1248-count-number-of-nice-subarrays/animation.html)**

### Bài toán hỏi gì

Đếm số đoạn con liên tiếp của mảng chứa **đúng** `k` số lẻ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfSubarrays(nums: int[], k: int) → int`

```text
nums = [1, 1, 2, 1, 1], k = 3
→ 2

nums = [2, 4, 6], k = 1
→ 0

nums = [2, 2, 2, 1, 2, 2, 1, 2, 2, 2], k = 2
→ 16
```

### Giải thích ví dụ

Hai đoạn chứa đúng 3 số lẻ là `[1, 1, 2, 1]` (chỉ số 0 đến 3) và `[1, 2, 1, 1]` (chỉ số 1 đến 4). Cả mảng có tới 4 số lẻ, còn các đoạn ngắn hơn thì không đủ 3.

### Giới hạn

- `1 ≤ nums.length ≤ 50000`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi cặp đầu-cuối và đếm số lẻ trong đoạn: O(n²), quá chậm với n tới 5·10⁴.
- **Bước rút gọn:** giá trị cụ thể của từng số không quan trọng, chỉ quan trọng nó lẻ hay chẵn. Thay số lẻ bằng 1, số chẵn bằng 0, bài toán trở thành "đếm đoạn con có **tổng đúng bằng k**", chính là [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560) trên mảng 0/1.
- **Câu hỏi mở khóa:** số lẻ trong đoạn `(j, i]` bằng `P[i] - P[j]` với `P` là tổng tiền tố. Đứng ở `i`, câu hỏi "có bao nhiêu đoạn kết thúc tại `i` có đúng k số lẻ?" trở thành "đã có bao nhiêu tiền tố trước đó bằng `P[i] - k`?". Đây là mẫu **phần bù** quen thuộc, giải bằng bảng đếm.
- Vì `P` chỉ nằm trong `0..n`, bảng đếm có thể là mảng thường thay cho bảng băm.
- Cách khác: "đúng k" = "nhiều nhất k" trừ "nhiều nhất k - 1", mỗi phần tính bằng cửa sổ trượt. Cũng O(n), nhưng cách tiền tố gọn hơn.

### Kiến thức cần có trước

- Tổng tiền tố và cách lấy tổng một đoạn bằng hiệu hai tiền tố.
- Mẫu đếm phần bù bằng bảng băm: [1. Two Sum](01-mang-va-bang-bam.md#p0001), [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 1, 2, 2, 1, 2]`, `k = 1`. Mảng 0/1 là `[0, 1, 0, 0, 1, 0]`, tiền tố `P = 0, 0, 1, 1, 1, 2, 2` (kể cả tiền tố rỗng).

```mermaid
flowchart LR
    I0["P=0 (rỗng)<br/>seen[0]=1"] --> I1["2: P=0<br/>cần -1: 0<br/>seen[0]=2"]
    I1 --> I2["1: P=1<br/>cần 0: +2<br/>seen[1]=1"]
    I2 --> I3["2: P=1<br/>cần 0: +2"]
    I3 --> I4["2: P=1<br/>cần 0: +2<br/>seen[1]=3"]
    I4 --> I5["1: P=2<br/>cần 1: +3"]
    I5 --> I6["2: P=2<br/>cần 1: +3"]
    I6 --> R(["Tổng 12"])
```

Có thể nhìn trực quan: mỗi số lẻ thứ `t` có một "khoảng chẵn" bên trái và bên phải. Với `k` số lẻ liên tiếp, số đoạn = (số cách chọn điểm bắt đầu trong khoảng chẵn bên trái) × (số cách chọn điểm kết thúc trong khoảng chẵn bên phải). Bảng đếm tiền tố làm đúng phép nhân này một cách tự động.

```mermaid
flowchart TD
    X["Đọc số x"] --> O["odd += x lẻ ? 1 : 0"]
    O --> Q{"odd ≥ k?"}
    Q -- "Có" --> A["total += seen[odd - k]"]
    Q -- "Không" --> S
    A --> S["seen[odd] += 1"]
```

### Các bước giải

1. `seen[0] = 1` (tiền tố rỗng), `odd = 0`, `total = 0`.
2. Với mỗi số, nếu lẻ thì tăng `odd`.
3. Nếu `odd ≥ k`, cộng `seen[odd - k]` vào `total`.
4. Tăng `seen[odd]`.
5. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho bảng đếm các giá trị tiền tố.

### Sau bài này bạn nên biết

- Khi chỉ một tính chất của phần tử quan trọng (lẻ/chẵn, lớn hơn ngưỡng...), hãy **mã hóa thành 0/1** rồi dùng tổng tiền tố.
- "Đếm đoạn có tổng đúng k" = tiền tố + bảng đếm phần bù; nhớ khởi tạo tiền tố rỗng `seen[0] = 1`.
- "Đúng k" có thể viết thành hiệu của hai bài "nhiều nhất": một mẹo hữu ích khi cửa sổ trượt không áp dụng trực tiếp cho "đúng".

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): bài gốc với mảng số nguyên bất kỳ, buộc dùng bảng băm.
- [930. Binary Subarrays With Sum](#p0930): gần như cùng bài trên mảng nhị phân.
- [992. Subarrays with K Different Integers](#p0992): "đúng k" = "nhiều nhất k" trừ "nhiều nhất k - 1", nhưng điều kiện khó hơn.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt cho phép tối đa k số 0.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Array, Hash Table, Math, Prefix Sum)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Prefix Sum, Sliding Window)
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442) (Array, Hash Table, Math, Prefix Sum)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Hash Table, Prefix Sum, Sliding Window)
- [2875. Minimum Size Subarray in Infinite Array](#p2875) (Array, Hash Table, Prefix Sum, Sliding Window)
- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Array, Hash Table, Math, Prefix Sum)

---

## <a id="p1297"></a>1297. Maximum Number of Occurrences of a Substring

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/) · [Lời giải 4 ngôn ngữ](../../medium/1297-maximum-number-of-occurrences-of-a-substring/) · **[▶ Xem hoạt hình](../../medium/1297-maximum-number-of-occurrences-of-a-substring/animation.html)**

### Bài toán hỏi gì

Xét mọi chuỗi con có độ dài từ `minSize` đến `maxSize` và dùng không quá `maxLetters` chữ cái khác nhau. Trong số đó, tìm số lần xuất hiện nhiều nhất của một chuỗi con (các lần xuất hiện được phép chồng lên nhau); không có chuỗi nào hợp lệ thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxFreq(s: string, maxLetters: int, minSize: int, maxSize: int) → int`

```text
s = "aababcaab", maxLetters = 2, minSize = 3, maxSize = 4
→ 2

s = "aaaa", maxLetters = 1, minSize = 3, maxSize = 3
→ 2

s = "a", maxLetters = 1, minSize = 1, maxSize = 1
→ 1
```

### Giải thích ví dụ

Chuỗi con `"aab"` dài 3, chỉ dùng 2 chữ `a` và `b`, xuất hiện ở đầu chuỗi (chỉ số 0) và ở cuối chuỗi (chỉ số 6), tức là 2 lần. Không chuỗi con hợp lệ nào xuất hiện 3 lần.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `1 ≤ maxLetters ≤ 26`
- `1 ≤ minSize ≤ maxSize ≤ min(26, s.length)`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** sinh mọi chuỗi con với mọi độ dài trong `[minSize, maxSize]`, kiểm tra số chữ cái khác nhau, đếm bằng bảng băm. Có tới `n·(maxSize - minSize + 1)` chuỗi con, mỗi chuỗi tốn thêm thời gian băm.
- **Câu hỏi mở khóa:** chuỗi dài hơn có bao giờ **thắng** chuỗi ngắn nhất không? Lấy một chuỗi hợp lệ `t` dài hơn `minSize`. Phần đầu dài `minSize` của nó, gọi là `p`:
  - dùng không nhiều chữ cái khác nhau hơn `t`, nên `p` cũng hợp lệ;
  - mỗi lần `t` xuất hiện thì `p` cũng xuất hiện ở cùng vị trí bắt đầu.
  
  Vậy `p` xuất hiện **ít nhất** nhiều như `t`. Đáp án luôn đạt được ở độ dài đúng `minSize`, và `maxSize` là tham số "đánh lạc hướng".
- Bài còn lại chỉ là **cửa sổ trượt độ dài cố định** `minSize`, giữ số đếm 26 chữ cái và số chữ cái khác nhau, cộng với bảng băm đếm chuỗi con.

### Kiến thức cần có trước

- Cửa sổ trượt độ dài cố định: thêm ký tự mới, bỏ ký tự rơi khỏi cửa sổ.
- Đếm số phần tử khác nhau trong cửa sổ bằng mảng tần suất, như [3. Longest Substring Without Repeating Characters](#p0003).
- Bảng băm với khóa là chuỗi.

### Ý tưởng và sơ đồ

Lập luận "chuỗi ngắn nhất luôn đủ":

```mermaid
flowchart TD
    T["t hợp lệ, độ dài L > minSize"] --> P["p = minSize ký tự đầu của t"]
    P --> A["Số chữ cái khác nhau của p ≤ của t<br/>nên p hợp lệ"]
    P --> B["Mỗi lần t xuất hiện tại i<br/>thì p cũng xuất hiện tại i"]
    A --> C(["Tần suất của p ≥ tần suất của t"])
    B --> C
```

Với `s = "aababcaab"`, `maxLetters = 2`, `minSize = 3`, cửa sổ trượt dài 3:

```mermaid
flowchart LR
    W1["aab: 2 chữ<br/>aab = 1"] --> W2["aba: 2 chữ<br/>aba = 1"]
    W2 --> W3["bab: 2 chữ<br/>bab = 1"]
    W3 --> W4["abc: 3 chữ<br/>bỏ"]
    W4 --> W5["bca, caa: 3 và 2 chữ<br/>caa = 1"]
    W5 --> W6["aab: 2 chữ<br/>aab = 2"]
    W6 --> R(["Đáp án 2"])
```

### Các bước giải

1. Dùng mảng `letters[26]` và biến `distinct` cho cửa sổ hiện tại; bảng băm `seen` đếm chuỗi con.
2. Với mỗi vị trí `i`: thêm `s[i]` (nếu số đếm từ 0 lên 1 thì tăng `distinct`).
3. Nếu `i ≥ minSize`, bỏ `s[i - minSize]` (nếu số đếm về 0 thì giảm `distinct`).
4. Khi cửa sổ đủ dài và `distinct ≤ maxLetters`, tăng `seen` của chuỗi con trong cửa sổ và cập nhật kỷ lục.
5. Trả về kỷ lục.

### Độ phức tạp

- **Thời gian:** O(n · minSize) do cắt và băm mỗi cửa sổ (`minSize` tối đa 26).
- **Bộ nhớ:** O(n · minSize) cho bảng băm.

### Sau bài này bạn nên biết

- Trước khi xử lý mọi tham số, hãy hỏi **tham số nào thực sự ảnh hưởng đến đáp án**. Lập luận "chuỗi con của chuỗi hợp lệ cũng hợp lệ và xuất hiện ít nhất bấy nhiêu lần" loại bỏ hẳn `maxSize`.
- Cửa sổ cố định duy trì "số phần tử khác nhau" chỉ bằng việc theo dõi các lần số đếm đi qua 0.
- Nếu cần nhanh hơn với cửa sổ dài, thay chuỗi con bằng **băm cuộn** (rolling hash, Rabin-Karp) để mỗi bước O(1).
- Các lần xuất hiện chồng nhau vẫn được tính: cửa sổ trượt từng ký tự một tự nhiên đếm đúng điều này.

### Bài nâng cao gợi ý

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187): đếm chuỗi con độ dài cố định xuất hiện nhiều lần, có thể dùng mã hóa bit thay chuỗi.
- [438. Find All Anagrams in a String](#p0438): cửa sổ trượt cố định với mảng tần suất 26 chữ cái.
- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044): chuỗi con lặp dài nhất, kết hợp tìm kiếm nhị phân với băm cuộn.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p1343"></a>1343. Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/) · [Lời giải 4 ngôn ngữ](../../medium/1343-number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/) · **[▶ Xem hoạt hình](../../medium/1343-number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/animation.html)**

### Bài toán hỏi gì

Đếm số đoạn con liên tiếp có đúng `k` phần tử mà trung bình cộng không nhỏ hơn một ngưỡng cho trước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numOfSubarrays(arr: int[], k: int, threshold: int) → int`

```text
arr = [2, 2, 2, 2, 5, 5, 5, 8], k = 3, threshold = 4
→ 3

arr = [11, 13, 17, 23, 29, 31, 7, 5, 2, 3], k = 3, threshold = 5
→ 6

arr = [1], k = 1, threshold = 1
→ 1
```

### Giải thích ví dụ

Có ba đoạn dài 3 đạt trung bình ít nhất 4: `[2, 5, 5]` trung bình 4, `[5, 5, 5]` trung bình 5 và `[5, 5, 8]` trung bình 6. Các đoạn đứng trước như `[2, 2, 5]` chỉ có trung bình 3.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁵`
- `1 ≤ arr[i] ≤ 10⁴`
- `1 ≤ k ≤ arr.length`
- `0 ≤ threshold ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu, cộng lại `k` phần tử. Tổng chi phí O(n·k), có thể tới 10¹⁰ phép tính.
- **Bỏ phép chia:** "trung bình ≥ ngưỡng" tương đương "tổng ≥ k · ngưỡng". So sánh số nguyên, không dính sai số số thực.
- **Quan sát then chốt:** hai cửa sổ liền nhau chung nhau `k − 1` phần tử. Tổng cửa sổ mới = tổng cũ + phần tử vừa vào − phần tử vừa ra. Mỗi lần trượt chỉ tốn O(1).
- Đây là mẫu **cửa sổ trượt kích thước cố định**, đơn giản nhất trong họ cửa sổ trượt.

### Kiến thức cần có trước

- Mảng, vòng lặp, tổng.
- Cửa sổ trượt cơ bản, ví dụ [643. Maximum Average Subarray I](#p0643).

### Ý tưởng và sơ đồ

Với `arr = [2,2,2,2,5,5,5,8]`, `k = 3`, ngưỡng 4, cần tổng ≥ 12:

```mermaid
flowchart LR
    W1["[2,2,2] tổng 6"] -- "+2 −2" --> W2["[2,2,2] tổng 6"]
    W2 -- "+5 −2" --> W3["[2,2,5] tổng 9"]
    W3 -- "+5 −2" --> W4["[2,5,5] tổng 12 ✓"]
    W4 -- "+5 −2" --> W5["[5,5,5] tổng 15 ✓"]
    W5 -- "+8 −5" --> W6["[5,5,8] tổng 18 ✓"]
```

Ba cửa sổ đạt, đáp án 3. Mỗi mũi tên chỉ là một phép cộng và một phép trừ.

```mermaid
flowchart TD
    I["target = k · threshold<br/>window = tổng k phần tử đầu"] --> C1{"window ≥ target?"}
    C1 -- "Có" --> A1["count++"] --> L
    C1 -- "Không" --> L["i = k"]
    L --> Q{"i < n?"}
    Q -- "Có" --> S["window += arr[i] − arr[i − k]"] --> C2{"window ≥ target?"}
    C2 -- "Có" --> A2["count++"] --> N["i++"] --> Q
    C2 -- "Không" --> N
    Q -- "Không" --> R(["Trả về count"])
```

### Các bước giải

1. Tính `target = k · threshold`.
2. Cộng `k` phần tử đầu; đếm nếu đạt.
3. Với `i` từ `k` tới cuối: cộng `arr[i]`, trừ `arr[i − k]`, đếm nếu đạt.
4. Trả về số đếm.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử vào và ra cửa sổ một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Biến điều kiện về trung bình thành điều kiện về tổng để tránh phép chia và số thực.
- Mẫu cửa sổ trượt cố định: khởi tạo cửa sổ đầu, rồi "vào một, ra một".
- Chú ý tràn số: `k · threshold` và tổng cửa sổ có thể lớn, C# dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [643. Maximum Average Subarray I](#p0643): cùng cửa sổ cố định, nhưng tìm trung bình lớn nhất.
- [1456. Maximum Number of Vowels in a Substring of Given Length](#p1456): cửa sổ cố định trên chuỗi, đếm nguyên âm.
- [2090. K Radius Subarray Averages](#p2090): tính trung bình cửa sổ tại mọi tâm.
- [239. Sliding Window Maximum](#p0239): cửa sổ cố định nhưng cần giá trị lớn nhất, phải dùng hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p1358"></a>1358. Number of Substrings Containing All Three Characters

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/) · [Lời giải 4 ngôn ngữ](../../medium/1358-number-of-substrings-containing-all-three-characters/) · **[▶ Xem hoạt hình](../../medium/1358-number-of-substrings-containing-all-three-characters/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm các chữ `a`, `b`, `c`. Đếm số chuỗi con (liên tiếp) chứa **mỗi** chữ trong ba chữ ấy ít nhất một lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfSubstrings(s: string) → int`

```text
s = "abcabc"
→ 10

s = "aaacb"
→ 3

s = "abc"
→ 1
```

### Giải thích ví dụ

Trong `"abcabc"`, ba ký tự liền nhau nào cũng đủ cả `a`, `b`, `c`, nên mọi chuỗi con dài từ 3 trở lên đều được tính. Có 4 chuỗi dài 3, 3 chuỗi dài 4, 2 chuỗi dài 5 và 1 chuỗi dài 6, tổng là 10.

### Giới hạn

- `3 ≤ s.length ≤ 5·10⁴`
- `s` chỉ gồm các ký tự `'a'`, `'b'` hoặc `'c'`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp đầu, cuối rồi kiểm tra: O(n²) chuỗi con, mỗi chuỗi kiểm tra thêm chi phí. Với n = 5 · 10⁴ là quá chậm.
- **Quan sát đơn điệu:** nếu `s[j..i]` đã chứa đủ ba chữ thì mọi chuỗi con **dài hơn về bên trái** `s[j'..i]` với `j' < j` cũng chứa đủ. Tính chất "đã đủ thì mở rộng vẫn đủ" là dấu hiệu của **cửa sổ trượt** dạng "ít nhất".
- **Câu hỏi mấu chốt:** cố định điểm cuối `i`. Điểm đầu `j` xa nhất về bên phải mà vẫn đủ ba chữ là ở đâu? Chuỗi `s[j..i]` chứa chữ `a` khi và chỉ khi `j ≤ last[a]` (vị trí xuất hiện gần nhất của `a` tính đến `i`). Cần cả ba chữ, nên điều kiện là `j ≤ min(last[a], last[b], last[c])`.
- Vậy số chuỗi con tốt kết thúc tại `i` là **`min(last) + 1`** (các điểm đầu từ 0 tới `min(last)`). Nếu một chữ chưa xuất hiện, `last` của nó là -1 và công thức tự cho 0. Không cần con trỏ trái tường minh, không cần vòng lặp lồng nhau.
- Đây chính là cửa sổ trượt, chỉ là vị trí con trỏ trái được tính thẳng bằng `min(last)`.

### Kiến thức cần có trước

- Cửa sổ trượt và tính đơn điệu khi mở rộng/thu hẹp cửa sổ, như [3. Longest Substring Without Repeating Characters](#p0003) và [76. Minimum Window Substring](#p0076).
- Kỹ thuật **đếm theo điểm cuối**: tổng số đối tượng = tổng theo từng điểm cuối `i`.

### Ý tưởng và sơ đồ

Vết chạy với `s = "abcabc"`:

```mermaid
flowchart LR
    I0["i = 0 'a'<br/>last = (0, -1, -1)<br/>+0"] --> I1["i = 1 'b'<br/>last = (0, 1, -1)<br/>+0"]
    I1 --> I2["i = 2 'c'<br/>last = (0, 1, 2)<br/>+1"]
    I2 --> I3["i = 3 'a'<br/>last = (3, 1, 2)<br/>+2"]
    I3 --> I4["i = 4 'b'<br/>last = (3, 4, 2)<br/>+3"]
    I4 --> I5["i = 5 'c'<br/>last = (3, 4, 5)<br/>+4"]
    I5 --> R(["Tổng 10"])
```

Tại `i = 4`, `min(last) = 2`: các điểm đầu 0, 1, 2 đều cho chuỗi con chứa đủ (`"abcab"`, `"bcab"`, `"cab"`), còn điểm đầu 3 thì `"ab"` thiếu `c`.

```mermaid
flowchart TD
    A["Đọc s[i], cập nhật last[s[i]] = i"] --> B["m = min(last[a], last[b], last[c])"]
    B --> C{"m = -1?"}
    C -- "Có: còn thiếu chữ" --> D["cộng 0"]
    C -- "Không" --> E["cộng m + 1<br/>(điểm đầu 0..m)"]
    D --> F["i = i + 1"]
    E --> F
```

### Các bước giải

1. Khởi tạo `last = [-1, -1, -1]`, `total = 0`.
2. Với mỗi `i`: gán `last[s[i]] = i`, rồi cộng `min(last) + 1` vào `total`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt, mỗi bước O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "đếm chuỗi con thỏa điều kiện **ít nhất**" thường giải bằng: cố định điểm cuối, tìm điểm đầu xa nhất còn hợp lệ, cộng số điểm đầu.
- Lưu **vị trí xuất hiện gần nhất** của từng ký tự là cách nhanh để biết cửa sổ ngắn nhất kết thúc tại `i` chứa đủ ký tự.
- Mẹo liên quan: "đúng K" = "ít nhất K" − "ít nhất K + 1" (hoặc "nhiều nhất K" − "nhiều nhất K − 1").
- Kết quả có thể tới khoảng 1,25 · 10⁹, vẫn vừa `int` 32 bit nhưng sát giới hạn; với ràng buộc lớn hơn phải dùng `long`.

### Bài nâng cao gợi ý

- [76. Minimum Window Substring](#p0076): cửa sổ ngắn nhất chứa đủ các ký tự cho trước.
- [992. Subarrays with K Different Integers](#p0992): đếm đoạn có đúng K giá trị khác nhau bằng hiệu hai lần đếm "nhiều nhất".
- [1248. Count Number of Nice Subarrays](#p1248): cùng mẫu đếm theo điểm cuối với điều kiện "đúng K".

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p1423"></a>1423. Maximum Points You Can Obtain from Cards

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/) · [Lời giải 4 ngôn ngữ](../../medium/1423-maximum-points-you-can-obtain-from-cards/) · **[▶ Xem hoạt hình](../../medium/1423-maximum-points-you-can-obtain-from-cards/animation.html)**

### Bài toán hỏi gì

Các lá bài có điểm số xếp thành một hàng. Phải lấy đúng `k` lá, mỗi lần chỉ được lấy ở đầu trái hoặc đầu phải của hàng còn lại. Tìm tổng điểm lớn nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxScore(cardPoints: int[], k: int) → int`

```text
cardPoints = [1, 2, 3, 4, 5, 6, 1], k = 3
→ 12

cardPoints = [2, 2, 2], k = 2
→ 4

cardPoints = [9, 7, 7, 9, 7, 7, 9], k = 7
→ 55
```

### Giải thích ví dụ

Lấy cả ba lá từ đầu phải được `1 + 6 + 5 = 12`. Nếu thay bằng lá bên trái thì phải bỏ lá 5 để lấy lá 1, tổng chỉ còn 8.

### Giới hạn

- `1 ≤ cardPoints.length ≤ 10⁵`
- `1 ≤ cardPoints[i] ≤ 10⁴`
- `1 ≤ k ≤ cardPoints.length`

### Cách nghĩ

- **Ngây thơ:** đệ quy thử "lấy trái" hay "lấy phải" ở mỗi bước: `2^k` nhánh. Thêm ghi nhớ theo (số lá lấy bên trái, số lá lấy bên phải) thì còn O(k²), vẫn thừa.
- **Quan sát 1:** thứ tự lấy không quan trọng. Lấy `k` lá từ hai đầu thì kết quả luôn là **một tiền tố dài `i` cộng một hậu tố dài `k - i`**, với `i` từ 0 tới `k`. Chỉ có `k + 1` khả năng, và tổng tiền tố cho mỗi khả năng trong O(1).
- **Quan sát 2 (đảo ngược bài toán):** phần **bị bỏ lại** luôn là một đoạn liên tiếp dài `n - k` ở giữa. Tối đa hóa phần lấy = tổng tất cả trừ đi **đoạn liên tiếp dài `n - k` có tổng nhỏ nhất**. Bài toán khó chịu với hai đầu trở thành bài cửa sổ trượt kích thước cố định quen thuộc.
- Kỹ thuật "nhìn vào phần bù" rất đáng nhớ: khi đối tượng cần chọn nằm rải ở hai đầu, phần còn lại thường gọn gàng hơn.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định: cộng phần tử vào, trừ phần tử ra.
- Tổng tiền tố, xem [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).
- Tư duy phần bù: tối đa phần lấy ⇔ tối thiểu phần bỏ.

### Ý tưởng và sơ đồ

Với `cardPoints = [1, 2, 3, 4, 5, 6, 1]`, `k = 3`: tổng là 22, cửa sổ bỏ lại dài 4.

```mermaid
flowchart LR
    W0["bỏ [1,2,3,4]<br/>tổng 10"] --> W1["bỏ [2,3,4,5]<br/>tổng 14"]
    W1 --> W2["bỏ [3,4,5,6]<br/>tổng 18"]
    W2 --> W3["bỏ [4,5,6,1]<br/>tổng 16"]
    W3 --> R(["nhỏ nhất 10<br/>đáp án 22 - 10 = 12"])
```

Cửa sổ nhỏ nhất `[1, 2, 3, 4]` tương ứng với việc lấy ba lá bên phải `5, 6, 1`.

Quan hệ giữa hai cách nhìn:

```mermaid
flowchart TD
    A["Lấy i lá bên trái<br/>và k - i lá bên phải"] <--> B["Bỏ lại đoạn giữa<br/>từ vị trí i, dài n - k"]
    B --> C["Tối đa tổng lấy<br/>= tổng - min tổng cửa sổ"]
```

### Các bước giải

1. `window = n - k`, `total = tổng mọi lá`.
2. Tính tổng `window` lá đầu làm `cur`, đặt `smallest = cur`.
3. Trượt cửa sổ từng bước: cộng lá mới vào bên phải, trừ lá rời bên trái, cập nhật `smallest`.
4. Trả về `total - smallest`. Khi `k = n`, cửa sổ rỗng, đáp án là `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt tính tổng và một lượt trượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Lấy từ hai đầu" luôn tương đương "giữ lại một đoạn liên tiếp ở giữa".
- **Đảo bài toán sang phần bù** thường biến bài lạ thành bài quen (ở đây là cửa sổ trượt cố định).
- Tham lam "mỗi bước lấy lá lớn hơn ở hai đầu" là sai: với `[2, 100, 1, 3]`, `k = 2`, tham lam lấy 3 rồi 2 được 5, trong khi lấy 2 rồi 100 được 102. Phải xét mọi cách chia trái/phải.

### Bài nâng cao gợi ý

- [1658. Minimum Operations to Reduce X to Zero](#p1658): cũng lấy từ hai đầu, đảo thành tìm đoạn giữa dài nhất có tổng cho trước.
- [1052. Grumpy Bookstore Owner](#p1052): cửa sổ trượt kích thước cố định để chọn đoạn mang lại lợi ích lớn nhất.
- [1696. Jump Game VI](07-ngan-xep.md#p1696): khi cửa sổ không chỉ cần tổng mà cần giá trị lớn nhất, phải dùng hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Prefix Sum, Sliding Window)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](#p0689) (Array, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Prefix Sum, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Prefix Sum, Sliding Window)
- [995. Minimum Number of K Consecutive Bit Flips](#p0995) (Array, Prefix Sum, Sliding Window)

---

## <a id="p1438"></a>1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit

**Độ khó:** Trung bình · **Tag:** Array, Queue, Sliding Window, Heap (Priority Queue), Ordered Set, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/) · [Lời giải 4 ngôn ngữ](../../medium/1438-longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/) · **[▶ Xem hoạt hình](../../medium/1438-longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/animation.html)**

### Bài toán hỏi gì

Cho mảng số nguyên và số `limit`. Tìm độ dài đoạn con liên tiếp dài nhất mà hiệu tuyệt đối giữa **hai phần tử bất kỳ** trong đoạn không vượt quá `limit`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSubarray(nums: int[], limit: int) → int`

```text
nums = [8, 2, 4, 7], limit = 4
→ 2

nums = [10, 1, 2, 4, 7, 2], limit = 5
→ 4

nums = [4, 2, 2, 2, 4, 4, 2, 2], limit = 0
→ 3
```

### Giải thích ví dụ

Đoạn `[2, 4]` có hiệu 2 và đoạn `[4, 7]` có hiệu 3, đều không quá 4. Kéo dài thành `[2, 4, 7]` thì hiệu `7 - 2 = 5` đã vượt, còn đoạn nào chứa cả 8 và 2 thì hiệu là 6. Vậy độ dài lớn nhất là 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `0 ≤ limit ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn con, với mỗi đoạn tính max và min. O(n²) nếu cập nhật max/min khi mở rộng, vẫn quá chậm với n = 10^5.
- **Đổi điều kiện:** "mọi cặp lệch nhau không quá `limit`" tương đương với **`max − min ≤ limit`**. Thay vì nghĩ về n² cặp, chỉ cần theo dõi hai giá trị.
- **Tính đơn điệu:** nếu một đoạn thỏa điều kiện thì mọi đoạn con của nó cũng thỏa (bỏ bớt phần tử chỉ làm max giảm, min tăng). Đây chính là dấu hiệu của **cửa sổ trượt**: mở rộng bên phải, khi vi phạm thì co bên trái.
- **Vấn đề còn lại:** cửa sổ thay đổi ở cả hai đầu, cần biết max và min của cửa sổ nhanh. Có hai lựa chọn:
  - Cấu trúc có thứ tự (multiset, cây cân bằng) hoặc hai heap với xóa trễ: O(log n) mỗi bước.
  - **Hàng đợi đơn điệu**: O(1) khấu hao. Đây là cách ta chọn.
- **Ý tưởng hàng đợi đơn điệu cho max:** khi phần tử mới `x` vào, mọi phần tử cũ nhỏ hơn `x` sẽ **không bao giờ** còn là max nữa (vì `x` đến sau, nên rời cửa sổ sau chúng). Vứt chúng đi từ cuối hàng đợi. Hàng đợi vì thế giảm dần (không tăng), đầu hàng là max. Hàng đợi cho min làm ngược lại.
- Giữ lại các giá trị **bằng nhau** (chỉ loại phần tử nhỏ hơn hẳn), để khi `nums[left]` rời cửa sổ, ta chỉ cần so nó với đầu hàng và bỏ đúng một bản.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ với điều kiện đơn điệu, như [3. Longest Substring Without Repeating Characters](#p0003).
- Hàng đợi hai đầu (deque).
- Hàng đợi đơn điệu cho max cửa sổ, như [239. Sliding Window Maximum](#p0239).

### Ý tưởng và sơ đồ

Với `nums = [8, 2, 4, 7]`, `limit = 4` (hàng đợi ghi theo giá trị):

```mermaid
flowchart TD
    A["right = 0, x = 8<br/>maxq = [8], minq = [8]<br/>8 − 8 = 0, độ dài 1"] --> B["right = 1, x = 2<br/>maxq = [8, 2], minq = [2]<br/>8 − 2 = 6 > 4: bỏ 8, left = 1<br/>độ dài 1"]
    B --> C["right = 2, x = 4<br/>maxq = [4], minq = [2, 4]<br/>4 − 2 = 2, độ dài 2"]
    C --> D["right = 3, x = 7<br/>maxq = [7], minq = [2, 4, 7]<br/>7 − 2 = 5 > 4: bỏ 2, left = 2<br/>7 − 4 = 3, độ dài 2"]
    D --> R(["Đáp án 2"])
```

Một bước của thuật toán:

```mermaid
flowchart TD
    S["Phần tử mới x"] --> P1["maxq: bỏ cuối khi cuối < x, rồi thêm x"]
    P1 --> P2["minq: bỏ cuối khi cuối > x, rồi thêm x"]
    P2 --> Q{"đầu maxq − đầu minq > limit?"}
    Q -- "Có" --> SH["Nếu nums[left] là đầu hàng nào thì bỏ<br/>left tăng 1"] --> Q
    Q -- "Không" --> U["Cập nhật đáp án với right − left + 1"]
```

### Các bước giải

1. Khởi tạo hai deque rỗng `maxq`, `minq`, `left = 0`, `best = 0`.
2. Với mỗi `right`: đưa `nums[right]` vào `maxq` (bỏ các phần tử cuối nhỏ hơn) và `minq` (bỏ các phần tử cuối lớn hơn).
3. Trong khi `maxq[0] − minq[0] > limit`: nếu `nums[left]` bằng đầu `maxq` thì bỏ đầu `maxq`; tương tự với `minq`; tăng `left`.
4. Cập nhật `best = max(best, right − left + 1)`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử vào và ra mỗi deque tối đa một lần.
- **Bộ nhớ:** O(n) cho hai deque trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- "Mọi cặp lệch không quá L" ⇔ "max − min ≤ L": chuyển điều kiện trên cặp thành điều kiện trên hai đại lượng.
- Điều kiện đơn điệu theo bao hàm ⇒ cửa sổ trượt.
- Hàng đợi đơn điệu cho max/min của cửa sổ trong O(1) khấu hao; cẩn thận khi có giá trị trùng.
- Trong JavaScript, `shift()` trên mảng là O(n); dùng chỉ số đầu hàng để tránh chậm.

### Bài nâng cao gợi ý

- [239. Sliding Window Maximum](#p0239): bài gốc của hàng đợi đơn điệu với cửa sổ cố định.
- [2762. Continuous Subarrays](#p2762): cùng điều kiện max − min ≤ 2 nhưng đếm số đoạn thay vì tìm đoạn dài nhất.
- [862. Shortest Subarray with Sum at Least K](#p0862): hàng đợi đơn điệu trên tổng tiền tố, khi có số âm.
- [1696. Jump Game VI](07-ngan-xep.md#p1696): hàng đợi đơn điệu tăng tốc quy hoạch động.

### Bài liên quan (cùng tag)

- [2762. Continuous Subarrays](#p2762) (Array, Heap (Priority Queue), Monotonic Queue, Ordered Set, Queue, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1499. Max Value of Equation](#p1499) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [2398. Maximum Number of Robots Within Budget](#p2398) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)

---

## <a id="p1456"></a>1456. Maximum Number of Vowels in a Substring of Given Length

**Độ khó:** Trung bình · **Tag:** String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/) · [Lời giải 4 ngôn ngữ](../../medium/1456-maximum-number-of-vowels-in-a-substring-of-given-length/) · **[▶ Xem hoạt hình](../../medium/1456-maximum-number-of-vowels-in-a-substring-of-given-length/animation.html)**

### Bài toán hỏi gì

Trong tất cả các chuỗi con có độ dài **đúng bằng `k`** của một chuỗi chữ thường, tìm số nguyên âm (`a`, `e`, `i`, `o`, `u`) lớn nhất mà một chuỗi con như vậy có thể chứa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxVowels(s: string, k: int) → int`

```text
s = "abciiidef", k = 3
→ 3

s = "aeiou", k = 2
→ 2

s = "leetcode", k = 3
→ 2
```

### Giải thích ví dụ

Chuỗi con `"iii"` ở giữa có cả 3 ký tự đều là nguyên âm. Chuỗi con dài 3 không thể có nhiều hơn 3 nguyên âm, nên đáp án là 3.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ k ≤ s.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu, đếm lại số nguyên âm trong `k` ký tự. Có khoảng `n` cửa sổ, mỗi cửa sổ tốn O(k), tổng O(n·k); với `n = k/2 = 50 000` thì là hàng tỷ phép tính.
- **Quan sát then chốt:** hai cửa sổ liền nhau **chung nhau k − 1 ký tự**. Khi dịch sang phải một bước, chỉ có đúng một ký tự rời đi ở bên trái và một ký tự đi vào ở bên phải. Vậy số nguyên âm thay đổi nhiều nhất là 1, và ta cập nhật được trong O(1) thay vì đếm lại.
- Đây là mẫu **cửa sổ trượt kích thước cố định**: tính cho cửa sổ đầu, rồi "thêm phần tử mới, bớt phần tử cũ" khi trượt. Đặc trưng nhận biết: đề hỏi về **mọi đoạn liên tiếp có độ dài cố định** và đại lượng cần tính có thể cộng/trừ dần (tổng, số đếm).
- **Dừng sớm (tùy chọn):** nếu số đếm đạt `k` thì không thể tốt hơn, có thể trả về ngay.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số, kiểm tra ký tự thuộc một tập nhỏ.
- Ý tưởng cửa sổ trượt; bài cửa sổ co giãn như [3. Longest Substring Without Repeating Characters](#p0003) là bước tiếp theo.
- Tổng tiền tố cũng giải được, nhưng cửa sổ trượt gọn hơn và chỉ cần O(1) bộ nhớ.

### Ý tưởng và sơ đồ

Với `s = "abciiidef"`, `k = 3`:

```mermaid
flowchart LR
    W0["'abc'<br/>đếm = 1"] -- "+i, −a" --> W1["'bci'<br/>đếm = 1"]
    W1 -- "+i, −b" --> W2["'cii'<br/>đếm = 2"]
    W2 -- "+i, −c" --> W3["'iii'<br/>đếm = 3"]
    W3 -- "+d, −i" --> W4["'iid'<br/>đếm = 2"]
    W4 --> R(["Lớn nhất = 3"])
```

Một bước trượt:

```mermaid
flowchart TD
    A["Cửa sổ [i − k, i − 1], đếm = c"] --> B{"s[i] là nguyên âm?"}
    B -- "Có" --> B1["c = c + 1"]
    B -- "Không" --> C
    B1 --> C{"s[i − k] là nguyên âm?"}
    C -- "Có" --> C1["c = c − 1"]
    C -- "Không" --> D
    C1 --> D["best = max(best, c)<br/>cửa sổ mới [i − k + 1, i]"]
```

### Các bước giải

1. Đếm số nguyên âm trong `k` ký tự đầu, gán cho `count` và `best`.
2. Với `i` từ `k` tới `n − 1`: cộng 1 nếu `s[i]` là nguyên âm, trừ 1 nếu `s[i − k]` là nguyên âm.
3. Cập nhật `best = max(best, count)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự vào và ra khỏi cửa sổ đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **cửa sổ trượt cố định**: khởi tạo cửa sổ đầu, rồi mỗi bước một phép thêm và một phép bớt.
- Chú ý chỉ số: ký tự rời đi là `s[i − k]` khi ký tự đi vào là `s[i]`; sai một đơn vị là lỗi phổ biến nhất.
- Kỹ thuật này áp dụng được cho mọi đại lượng "cộng trừ được" trên đoạn liên tiếp: tổng, số đếm, tần suất ký tự.

### Bài nâng cao gợi ý

- [643. Maximum Average Subarray I](#p0643): cùng mẫu cửa sổ cố định, nhưng với tổng thay vì số đếm.
- [1343. Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold](#p1343): cửa sổ cố định kết hợp điều kiện ngưỡng.
- [3. Longest Substring Without Repeating Characters](#p0003): chuyển sang cửa sổ **co giãn**, khi độ dài không cố định.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ co giãn với số "lỗi" cho phép, bước tiếp theo tự nhiên.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Sliding Window, String)

---

## <a id="p1493"></a>1493. Longest Subarray of 1's After Deleting One Element

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/) · [Lời giải 4 ngôn ngữ](../../medium/1493-longest-subarray-of-1s-after-deleting-one-element/) · **[▶ Xem hoạt hình](../../medium/1493-longest-subarray-of-1s-after-deleting-one-element/animation.html)**

### Bài toán hỏi gì

Cho một mảng nhị phân, bắt buộc xóa đúng một phần tử. Trả về độ dài đoạn liên tiếp dài nhất chỉ gồm số 1 có thể còn lại sau khi xóa (0 nếu không có).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSubarray(nums: int[]) → int`

```text
nums = [1, 1, 0, 1]
→ 3

nums = [0, 1, 1, 1, 0, 1, 1, 0, 1]
→ 5

nums = [1, 1, 1]
→ 2
```

### Giải thích ví dụ

Xóa số 0 ở chỉ số 2 thì mảng thành `[1, 1, 1]`, có đoạn ba số 1 liền nhau. Nếu xóa một số 1 thì số 0 vẫn chắn giữa và đoạn dài nhất chỉ còn tối đa 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `nums[i]` là 0 hoặc 1

### Cách nghĩ

- **Ngây thơ:** thử xóa từng vị trí, rồi đếm đoạn 1 dài nhất. O(n²).
- **Đổi góc nhìn:** sau khi xóa một phần tử, một đoạn toàn số 1 tương ứng với một **đoạn con liên tiếp của mảng gốc chứa tối đa một số 0** (số 0 đó chính là phần tử bị xóa). Độ dài kết quả là độ dài đoạn đó trừ 1.
- "Đoạn con dài nhất thỏa một ràng buộc có thể duy trì khi mở rộng / thu hẹp" là dấu hiệu của **cửa sổ trượt**: mở rộng bên phải, khi vi phạm (có hai số 0) thì co bên trái.
- **Bẫy:** mảng toàn số 1. Cửa sổ không chứa số 0 nào, nhưng ta **vẫn bắt buộc xóa** một phần tử, nên đáp án là `n - 1`. Công thức "độ dài cửa sổ trừ 1" tự động đúng cho cả trường hợp này, không cần xét riêng.
- Cách khác tương đương: với mỗi số 0, cộng độ dài khối 1 bên trái và bên phải nó. Nhưng cửa sổ trượt tổng quát hơn: đổi "tối đa một số 0" thành "tối đa `k` số 0" là ra bài khác.

### Kiến thức cần có trước

- Kỹ thuật cửa sổ trượt với hai con trỏ `left`, `right`.
- [3. Longest Substring Without Repeating Characters](#p0003): mẫu cửa sổ trượt "dài nhất thỏa điều kiện".

### Ý tưởng và sơ đồ

Với `nums = [0, 1, 1, 1, 0, 1, 1, 0, 1]`, theo dõi cửa sổ (chỉ số `left..right`):

```mermaid
flowchart TD
    A["right = 0..3: cửa sổ 0..3<br/>một số 0, ứng viên 3"] --> B["right = 4: hai số 0<br/>co left qua chỉ số 0 → left = 1"]
    B --> C["right = 6: cửa sổ 1..6<br/>một số 0 (chỉ số 4), ứng viên 5"]
    C --> D["right = 7: hai số 0<br/>co left qua chỉ số 4 → left = 5"]
    D --> E["right = 8: cửa sổ 5..8<br/>ứng viên 3"]
    E --> R(["Đáp án 5"])
```

```mermaid
flowchart LR
    R1["Thêm nums[right]"] --> Z{"Cửa sổ có<br/>hơn một số 0?"}
    Z -- "Có" --> SH["Bỏ nums[left], left++"] --> Z
    Z -- "Không" --> UP["best = max(best, right - left)"]
    UP --> R1
```

### Các bước giải

1. `left = 0`, `zeros = 0`, `best = 0`.
2. Với mỗi `right`: nếu `nums[right] == 0` thì tăng `zeros`.
3. Khi `zeros > 1`: nếu `nums[left] == 0` thì giảm `zeros`; tăng `left`.
4. Cập nhật `best = max(best, right - left)` (độ dài cửa sổ trừ phần tử bị xóa).
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ chỉ tiến tối đa `n` bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Dịch đề bài về dạng "đoạn con liên tiếp dài nhất chứa tối đa `k` phần tử xấu" là chìa khóa của cả một họ bài.
- Chú ý điều kiện **bắt buộc** (phải xóa đúng một phần tử) ảnh hưởng tới đáp án biên như mảng toàn 1.
- Trong cửa sổ trượt "dài nhất", cập nhật đáp án **sau** khi đã co cửa sổ về trạng thái hợp lệ.

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](#p1004): tổng quát lên tối đa `k` số 0 được lật.
- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): bản dễ nhất, đếm đoạn 1 dài nhất.
- [424. Longest Repeating Character Replacement](#p0424): cùng mẫu cửa sổ "tối đa `k` phần tử khác", trên chuỗi.
- [2024. Maximize the Confusion of an Exam](#p2024): chạy cửa sổ hai lần cho hai loại ký tự.

### Bài liên quan (cùng tag)

- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Dynamic Programming, Sliding Window)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](#p0689) (Array, Dynamic Programming, Sliding Window)
- [718. Maximum Length of Repeated Subarray](#p0718) (Array, Dynamic Programming, Sliding Window)
- [978. Longest Turbulent Subarray](#p0978) (Array, Dynamic Programming, Sliding Window)
- [1031. Maximum Sum of Two Non-Overlapping Subarrays](#p1031) (Array, Dynamic Programming, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Dynamic Programming, Sliding Window)

---

## <a id="p1499"></a>1499. Max Value of Equation

**Độ khó:** Khó · **Tag:** Array, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/max-value-of-equation/) · [Lời giải 4 ngôn ngữ](../../hard/1499-max-value-of-equation/) · **[▶ Xem hoạt hình](../../hard/1499-max-value-of-equation/animation.html)**

### Bài toán hỏi gì

Cho các điểm trên mặt phẳng, đã sắp theo `x` tăng ngặt, và số `k`. Trong các cặp điểm có hoành độ cách nhau không quá `k`, tìm giá trị lớn nhất của `yi + yj + |xi - xj|`. Đề đảm bảo có ít nhất một cặp hợp lệ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMaxValueOfEquation(points: int[][], k: int) → int`

```text
points = [[1, 3], [2, 0], [5, 10], [6, -10]], k = 1
→ 4

points = [[0, 0], [3, 0], [9, 2]], k = 3
→ 3

points = [[1, 5], [3, 7]], k = 2
→ 14
```

### Giải thích ví dụ

Chỉ có hai cặp cách nhau không quá 1 theo `x`. Cặp `[1, 3]` và `[2, 0]` cho `3 + 0 + |1 - 2| = 4`, cặp `[5, 10]` và `[6, -10]` cho `10 - 10 + |5 - 6| = 1`. Lớn nhất là 4.

### Giới hạn

- `2 ≤ points.length ≤ 10⁵`
- `points[i].length = 2`
- `-10⁸ ≤ x_i, y_i ≤ 10⁸`
- `0 ≤ k ≤ 2·10⁸`
- `x_i < x_j` với mọi `1 ≤ i < j ≤ points.length`
- Các `x_i` tạo thành một dãy tăng nghiêm ngặt

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp trong khoảng cách `k`, O(n²) khi điểm dày đặc.
- **Gỡ dấu giá trị tuyệt đối:** vì mảng đã sắp theo `x`, với `i < j` ta có `|xi - xj| = xj - xi`. Biểu thức tách thành **(yj + xj) + (yi − xi)**. Phần đầu chỉ phụ thuộc `j`, phần sau chỉ phụ thuộc `i`.
- **Câu hỏi mở khóa:** khi đứng ở `j`, ta chỉ cần **giá trị lớn nhất của `yi − xi`** trong các điểm trước đó có `xj − xi ≤ k`. Tập ứng viên là một **cửa sổ trượt** (đầu trái bị loại khi quá xa, đầu phải thêm điểm mới). "Max trên cửa sổ trượt" là đúng việc của **hàng đợi đơn điệu**.
- **Vì sao được loại bỏ ở cuối deque:** khi điểm mới `j` có `yj − xj` lớn hơn hoặc bằng một ứng viên cũ, ứng viên cũ vừa **kém hơn** vừa **hết hạn sớm hơn** (x nhỏ hơn). Nó không bao giờ là đáp án tốt nhất nữa, nên vứt đi. Nhờ vậy deque luôn giảm dần theo `y − x` và đầu deque là ứng viên tốt nhất.
- Thứ tự thao tác quan trọng: **truy vấn trước, rồi mới thêm** `j`, để không ghép một điểm với chính nó.

### Kiến thức cần có trước

- Biến đổi đại số để tách biến (tách biểu thức thành phần của `i` và phần của `j`).
- Hàng đợi hai đầu (deque) và mẫu **hàng đợi đơn điệu** cho max trên cửa sổ trượt.
- Heap (hàng đợi ưu tiên) như một cách thay thế.

### Ý tưởng và sơ đồ

Với `points = [[1, 3], [2, 0], [5, 10], [6, -10]]`, `k = 1`. Deque lưu `(y − x, x)`:

```mermaid
flowchart TD
    A["(1, 3): deque rỗng, không truy vấn<br/>thêm (2, 1)"] --> B["(2, 0): đầu (2, 1) hợp lệ, 2 - 1 ≤ 1<br/>ứng viên 2 + 0 + 2 = 4<br/>-2 < 2, thêm (-2, 2)"]
    B --> C["(5, 10): loại (2, 1) và (-2, 2) vì quá xa<br/>deque rỗng, thêm (5, 5)"]
    C --> D["(6, -10): đầu (5, 5) hợp lệ<br/>ứng viên 5 + (-10) + 6 = 1"]
    D --> R(["Đáp án 4"])
```

Vòng xử lý cho mỗi điểm:

```mermaid
flowchart LR
    P["Điểm (x, y)"] --> F["Bỏ đầu deque<br/>khi x - đầu.x > k"]
    F --> Q{"Deque còn phần tử?"}
    Q -- "Có" --> UPD["best = max(best, đầu.diff + y + x)"]
    Q -- "Không" --> BK
    UPD --> BK["Bỏ cuối deque<br/>khi cuối.diff <= y - x"]
    BK --> PUSH["Thêm (y - x, x) vào cuối"]
```

### Các bước giải

1. Khởi tạo deque rỗng chứa cặp `(y − x, x)`, `best = −∞`.
2. Với mỗi điểm `(x, y)` theo thứ tự:
   - bỏ phần tử đầu khi `x − đầu.x > k`;
   - nếu deque không rỗng, cập nhật `best` với `đầu.diff + y + x`;
   - bỏ phần tử cuối khi `cuối.diff ≤ y − x`, rồi thêm `(y − x, x)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi điểm vào và ra deque tối đa một lần.
- **Bộ nhớ:** O(n) cho deque trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Khi biểu thức có dạng `f(i) + g(j)` với ràng buộc cửa sổ trên `i`, hãy **tách biến** rồi tối ưu `f(i)` trên cửa sổ.
- **Hàng đợi đơn điệu** cho max/min trên cửa sổ trượt trong O(1) khấu hao; quy tắc loại bỏ: "kém hơn và hết hạn sớm hơn thì vứt".
- Dùng heap cũng được (O(n log n)), với kỹ thuật **xóa lười**: chỉ bỏ đỉnh heap khi nó đã ra ngoài cửa sổ.
- Trong JS/TS, mô phỏng deque bằng mảng và một chỉ số `head` để tránh `shift()` tốn O(n).

### Bài nâng cao gợi ý

- [239. Sliding Window Maximum](#p0239): bài gốc của hàng đợi đơn điệu.
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425): DP mà mỗi bước cần max trên cửa sổ `k` phần tử trước, dùng deque đơn điệu.
- [1696. Jump Game VI](07-ngan-xep.md#p1696): cùng mẫu DP + deque đơn điệu.
- [862. Shortest Subarray with Sum at Least K](#p0862): deque đơn điệu trên tổng tiền tố, khó hơn một bậc.

### Bài liên quan (cùng tag)

- [239. Sliding Window Maximum](#p0239) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [2398. Maximum Number of Robots Within Budget](#p2398) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [2762. Continuous Subarrays](#p2762) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)

---

## <a id="p1566"></a>1566. Detect Pattern of Length M Repeated K or More Times

**Độ khó:** Dễ · **Tag:** Array, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/) · [Lời giải 4 ngôn ngữ](../../easy/1566-detect-pattern-of-length-m-repeated-k-or-more-times/) · **[▶ Xem hoạt hình](../../easy/1566-detect-pattern-of-length-m-repeated-k-or-more-times/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên và hai số `m`, `k`. Hỏi có một khối gồm `m` phần tử liên tiếp nào được lặp lại **liền nhau** ít nhất `k` lần (không chồng lên nhau, không có khoảng trống) ở đâu đó trong mảng hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `containsPattern(arr: int[], m: int, k: int) → bool`

```text
arr = [1, 2, 4, 4, 4, 4], m = 1, k = 3
→ true

arr = [1, 2, 1, 2, 1, 1, 1, 3], m = 2, k = 2
→ true

arr = [1, 2, 1, 2, 1, 3], m = 2, k = 3
→ false
```

### Giải thích ví dụ

Với `m = 1`, khối cần tìm chỉ gồm một phần tử. Khối `[4]` xuất hiện bốn lần liền nhau ở cuối mảng, đủ yêu cầu ít nhất `k = 3` lần, nên đáp án là `true`.

### Giới hạn

- `2 ≤ arr.length ≤ 100`
- `1 ≤ arr[i] ≤ 100`
- `1 ≤ m ≤ 100`
- `2 ≤ k ≤ 100`

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí bắt đầu `i`, rồi so khối `arr[i..i+m-1]` với `k − 1` khối tiếp theo. Chi phí O(n · m · k), vẫn ổn với mảng nhỏ nhưng làm nhiều phép so sánh thừa.
- **Định nghĩa lại bằng chu kỳ:** "một khối dài `m` lặp `k` lần" nghĩa là một đoạn dài `m · k` có **chu kỳ `m`**: mỗi phần tử bằng phần tử cách nó `m` vị trí về phía sau. Chính xác hơn, cần `arr[i] == arr[i + m]` với **mọi** `i` trong `m · (k − 1)` vị trí đầu của đoạn.
- **Câu hỏi mở khóa:** vậy chỉ cần tìm một **dãy liên tiếp** các vị trí `i` thỏa `arr[i] == arr[i + m]` có độ dài ít nhất `m · (k − 1)`. Đây là bài "đếm chuỗi dài nhất thỏa điều kiện", một lượt quét là xong: thỏa thì tăng bộ đếm, không thỏa thì về 0.

### Kiến thức cần có trước

- Duyệt mảng và đếm **chuỗi liên tiếp** thỏa điều kiện (giống đếm số 1 liên tiếp dài nhất).
- Khái niệm **chu kỳ** của dãy: `p` là chu kỳ nếu `a[i] == a[i + p]` với mọi `i` hợp lệ.

### Ý tưởng và sơ đồ

Với `arr = [1, 2, 1, 2, 1, 1, 1, 3]`, `m = 2`, `k = 2`, cần chuỗi dài `m · (k − 1) = 2`:

```mermaid
flowchart LR
    I0["i = 0<br/>arr[0] = arr[2] = 1<br/>run = 1"] --> I1["i = 1<br/>arr[1] = arr[3] = 2<br/>run = 2"]
    I1 --> R(["run ≥ 2: true<br/>khối [1, 2] lặp 2 lần"])
```

Vì sao đếm chuỗi là đủ: một chuỗi khớp dài `m · (k − 1)` bắt đầu ở `s` nối các bản sao như sau:

```mermaid
flowchart TD
    B1["Khối 1: s .. s+m-1"] -- "khớp từng phần tử, cách m" --> B2["Khối 2: s+m .. s+2m-1"]
    B2 -- "khớp từng phần tử, cách m" --> B3["..."]
    B3 -- "khớp từng phần tử, cách m" --> BK(["Khối k"])
```

Mỗi mũi tên cần `m` lần khớp, có `k − 1` mũi tên, tổng `m · (k − 1)` lần khớp liên tiếp.

### Các bước giải

1. Đặt `need = m · (k − 1)`, `run = 0`.
2. Với `i` từ 0 tới `n − m − 1`:
   - nếu `arr[i] == arr[i + m]`: tăng `run`; nếu `run ≥ need` thì trả về `true`;
   - ngược lại đặt `run = 0`.
3. Trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Lặp lại khối" có thể viết lại thành "**có chu kỳ**", và điều kiện chu kỳ là điều kiện **cục bộ** `a[i] == a[i + m]`, dễ kiểm tra từng chỗ.
- Biến bài so khối thành bài **đếm chuỗi liên tiếp** giúp giảm từ O(n · m · k) xuống O(n).
- Biên: nếu `m · k > n` thì vòng lặp tự nhiên không bao giờ đạt `need`, không cần xử lý riêng.

### Bài nâng cao gợi ý

- [459. Repeated Substring Pattern](04-xu-ly-chuoi.md#p0459): kiểm tra một chuỗi có phải là một khối lặp lại hay không.
- [1668. Maximum Repeating Substring](04-xu-ly-chuoi.md#p1668): đếm số lần lặp liên tiếp tối đa của một từ.
- [686. Repeated String Match](04-xu-ly-chuoi.md#p0686): số lần lặp một chuỗi ít nhất để chứa chuỗi khác.
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028): so khớp chuỗi, nền tảng cho các bài về chu kỳ như KMP.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Array, Enumeration)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Array, Enumeration)
- [1534. Count Good Triplets](05-toan-va-bit.md#p1534) (Array, Enumeration)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Enumeration)
- [1620. Coordinate With Maximum Network Quality](05-toan-va-bit.md#p1620) (Array, Enumeration)

---

## <a id="p1658"></a>1658. Minimum Operations to Reduce X to Zero

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/) · [Lời giải 4 ngôn ngữ](../../medium/1658-minimum-operations-to-reduce-x-to-zero/) · **[▶ Xem hoạt hình](../../medium/1658-minimum-operations-to-reduce-x-to-zero/animation.html)**

### Bài toán hỏi gì

Cho mảng số nguyên dương và số `x`. Mỗi bước được lấy một phần tử ở **đầu trái** hoặc **đầu phải** của mảng rồi trừ nó khỏi `x`. Tìm số bước ít nhất để `x` về đúng 0, hoặc trả về -1 nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[], x: int) → int`

```text
nums = [1, 1, 4, 2, 3], x = 5
→ 2

nums = [5, 6, 7, 8, 9], x = 4
→ -1

nums = [3, 2, 20, 1, 1, 3], x = 10
→ 5
```

### Giải thích ví dụ

Lấy hai phần tử ở đầu phải là 3 rồi 2, `x` giảm từ 5 còn 2 rồi về 0. Một bước không đủ vì hai đầu mảng là 1 và 3, không số nào bằng 5.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁴`
- `1 ≤ x ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn lấy `l` phần tử bên trái và `r` phần tử bên phải, kiểm tra tổng bằng `x`. Với tổng tiền tố thì O(n²), vẫn quá chậm khi n tới 10^5. Đệ quy "lấy trái hay lấy phải" còn tệ hơn, O(2^n).
- **Đảo góc nhìn:** thứ bị lấy đi luôn là một **tiền tố + một hậu tố**. Vậy thứ **còn lại** là một **đoạn con liên tiếp ở giữa**. Thay vì suy nghĩ về hai đầu, hãy suy nghĩ về phần giữa.
- Phần bị lấy có tổng `x` khi và chỉ khi phần giữa có tổng `total - x`. Lấy ít phần tử nhất tương đương với giữ lại **đoạn giữa dài nhất** có tổng `target = total - x`.
- Bài toán mới "đoạn con dài nhất có tổng bằng target" với **mọi số dương** là đất diễn của **cửa sổ trượt**: thêm phần tử thì tổng tăng, bỏ phần tử thì tổng giảm, nên khi tổng vượt target ta chỉ cần co mép trái.
- Kỹ thuật "nhìn vào phần bù" này rất đáng nhớ: khi đề cho thao tác ở hai đầu, hãy thử xét phần ở giữa.

### Kiến thức cần có trước

- Cửa sổ trượt với hai con trỏ trên mảng số dương (xem [209. Minimum Size Subarray Sum](#p0209)).
- Tổng tiền tố và mẫu "phần bù" từ [1. Two Sum](01-mang-va-bang-bam.md#p0001).

### Ý tưởng và sơ đồ

Phép biến đổi bài toán:

```mermaid
flowchart LR
    A["lấy tiền tố + hậu tố<br/>tổng = x, số phần tử ít nhất"] --> B["giữ lại đoạn giữa<br/>tổng = total - x, dài nhất"]
    B --> C["cửa sổ trượt<br/>vì mọi số đều dương"]
```

Ví dụ `nums = [3, 2, 20, 1, 1, 3]`, `x = 10`. Tổng là 30 nên `target = 20`:

```mermaid
flowchart TD
    S["right = 0..1: tổng 3, 5"] --> R2["right = 2: tổng 25 > 20<br/>bỏ 3, bỏ 2: tổng 20<br/>cửa sổ [20], dài 1"]
    R2 --> R3["right = 3: tổng 21 > 20<br/>bỏ 20: tổng 1"]
    R3 --> R5["right = 4, 5: tổng 2, 5"]
    R5 --> K(["đoạn dài nhất = 1<br/>đáp án = 6 - 1 = 5"])
```

Tức là lấy 3 và 2 bên trái, cùng 1, 1, 3 bên phải: 5 bước.

### Các bước giải

1. Tính `target = total - x`. Nếu `target < 0`, trả về -1.
2. Duyệt `right` từ 0 tới n - 1, cộng `nums[right]` vào tổng cửa sổ.
3. Trong khi tổng lớn hơn `target`, trừ `nums[left]` và tăng `left`.
4. Nếu tổng bằng `target`, cập nhật độ dài lớn nhất `right - left + 1`.
5. Nếu chưa từng khớp, trả về -1; ngược lại trả về `n - dài nhất`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra khỏi cửa sổ tối đa một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"phần bù của thao tác hai đầu"**: tiền tố + hậu tố bị lấy đi ⇔ đoạn giữa được giữ lại.
- Cửa sổ trượt cho "tổng bằng K" chỉ đúng khi **mọi phần tử không âm**. Nếu có số âm, phải dùng tổng tiền tố + bảng băm (như [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560)).
- Trường hợp biên: `target = 0` cho cửa sổ rỗng, đáp án là n (lấy hết mảng). Khởi tạo "chưa tìm thấy" bằng -1 chứ không bằng 0 để phân biệt với cửa sổ rỗng hợp lệ.

### Bài nâng cao gợi ý

- [1423. Maximum Points You Can Obtain from Cards](#p1423): cũng lấy từ hai đầu, cũng giải bằng cửa sổ cố định ở giữa.
- [209. Minimum Size Subarray Sum](#p0209): cửa sổ trượt trên số dương, tìm đoạn ngắn nhất.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): khi có số âm, cửa sổ trượt không còn đúng, chuyển sang tổng tiền tố và bảng băm.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Binary Search, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Binary Search, Prefix Sum, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Prefix Sum, Sliding Window)
- [1004. Max Consecutive Ones III](#p1004) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1248. Count Number of Nice Subarrays](#p1248) (Array, Hash Table, Prefix Sum, Sliding Window)

---

## <a id="p1695"></a>1695. Maximum Erasure Value

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-erasure-value/) · [Lời giải 4 ngôn ngữ](../../medium/1695-maximum-erasure-value/) · **[▶ Xem hoạt hình](../../medium/1695-maximum-erasure-value/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên dương. Trong các đoạn con liên tiếp **không có giá trị nào lặp lại**, tìm đoạn có tổng lớn nhất và trả về tổng đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumUniqueSubarray(nums: int[]) → int`

```text
nums = [4, 2, 4, 5, 6]
→ 17

nums = [5, 2, 1, 2, 5, 2, 1, 2, 5]
→ 8

nums = [7]
→ 7
```

### Giải thích ví dụ

Đoạn `[2, 4, 5, 6]` không có số nào lặp lại và có tổng `2 + 4 + 5 + 6 = 17`. Kéo dài sang trái thì gặp thêm một số 4 nữa, bị trùng, nên không thể hơn.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn `i..j`, kiểm tra trùng lặp bằng tập hợp và tính tổng. O(n²) đoạn, mỗi đoạn kiểm tra thêm chi phí: quá chậm với n tới 10^5.
- **Nhận dạng:** "đoạn con liên tiếp thỏa một điều kiện, điều kiện bị phá khi thêm phần tử và được khôi phục khi bỏ phần tử ở đầu" là dấu hiệu của **cửa sổ trượt**. Đây chính là bài [3. Longest Substring Without Repeating Characters](#p0003) (chuỗi con dài nhất không lặp ký tự), chỉ đổi thước đo từ *độ dài* sang *tổng*.
- **Vì sao cửa sổ trượt đúng ở đây?** Với mỗi đầu phải `r`, đoạn không lặp dài nhất kết thúc tại `r` có đầu trái `left` nhỏ nhất có thể. Vì mọi phần tử đều dương, đoạn dài hơn thì tổng lớn hơn, nên đoạn dài nhất cũng là đoạn có tổng lớn nhất tại `r`. Hơn nữa `left` chỉ tiến, không bao giờ lùi.
- **Duy trì tổng** song song với cửa sổ: thêm vào khi mở rộng phải, trừ đi khi thu hẹp trái, khỏi phải tính lại.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ / cửa sổ trượt: [3. Longest Substring Without Repeating Characters](#p0003).
- Tập hợp băm (`set`) để kiểm tra phần tử có trong cửa sổ trong O(1).

### Ý tưởng và sơ đồ

Mỗi bước đưa phần tử mới `x` vào bên phải; nếu `x` đã có trong cửa sổ thì bỏ dần từ bên trái cho tới khi bản sao cũ của `x` ra ngoài:

```mermaid
flowchart TD
    X["Lấy x = nums[r]"] --> Q{"x đã có trong seen?"}
    Q -- "Có" --> SH["Bỏ nums[left] khỏi seen<br/>sum -= nums[left]<br/>left += 1"] --> Q
    Q -- "Không" --> ADD["Thêm x vào seen<br/>sum += x"]
    ADD --> B["best = max(best, sum)"] --> X
```

Lần theo ví dụ `[4, 2, 4, 5, 6]`:

```mermaid
flowchart LR
    S1["r=0: [4]<br/>sum 4"] --> S2["r=1: [4,2]<br/>sum 6"]
    S2 --> S3["r=2: 4 trùng<br/>bỏ 4 → [2,4]<br/>sum 6"]
    S3 --> S4["r=3: [2,4,5]<br/>sum 11"]
    S4 --> S5["r=4: [2,4,5,6]<br/>sum 17"]
    S5 --> R(["best = 17"])
```

### Các bước giải

1. Khởi tạo `seen` rỗng, `left = 0`, `sum = 0`, `best = 0`.
2. Với mỗi `x` từ trái sang phải: trong khi `x` thuộc `seen`, loại `nums[left]` khỏi `seen` và khỏi `sum`, rồi tăng `left`.
3. Thêm `x` vào `seen`, cộng vào `sum`, cập nhật `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi phần tử vào cửa sổ đúng một lần và ra tối đa một lần.
- **Bộ nhớ:** O(n) cho tập `seen` (hoặc O(giá trị lớn nhất) nếu dùng mảng đánh dấu).

### Sau bài này bạn nên biết

- Cùng một khung cửa sổ trượt giải được nhiều bài chỉ bằng cách đổi **đại lượng được tối ưu** (độ dài, tổng, số phần tử...).
- Cửa sổ trượt cho tổng lớn nhất đúng là nhờ **mọi giá trị dương**; với số âm, đoạn dài nhất không chắc có tổng lớn nhất và lập luận phải thay đổi.
- Thay cho vòng `while`, có thể lưu **vị trí xuất hiện gần nhất** của mỗi giá trị và nhảy `left` thẳng tới sau vị trí đó, kết hợp tổng tiền tố để tính tổng đoạn.

### Bài nâng cao gợi ý

- [3. Longest Substring Without Repeating Characters](#p0003): bài gốc của khung cửa sổ "không lặp".
- [904. Fruit Into Baskets](#p0904): cửa sổ dài nhất chứa tối đa 2 giá trị khác nhau.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ dài nhất với ngân sách số phần tử "xấu" được phép.
- [992. Subarrays with K Different Integers](#p0992): đếm đoạn có đúng K giá trị khác nhau bằng hiệu của hai cửa sổ "tối đa K".

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)

---

## <a id="p1703"></a>1703. Minimum Adjacent Swaps for K Consecutive Ones

**Độ khó:** Khó · **Tag:** Array, Greedy, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/) · [Lời giải 4 ngôn ngữ](../../hard/1703-minimum-adjacent-swaps-for-k-consecutive-ones/) · **[▶ Xem hoạt hình](../../hard/1703-minimum-adjacent-swaps-for-k-consecutive-ones/animation.html)**

### Bài toán hỏi gì

Cho một mảng chỉ gồm 0 và 1 cùng số `k`. Mỗi bước được đổi chỗ hai phần tử kề nhau. Tìm số bước ít nhất để có `k` số 1 đứng liền nhau ở đâu đó trong mảng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minMoves(nums: int[], k: int) → int`

```text
nums = [1, 0, 0, 1, 0, 1], k = 2
→ 1

nums = [1, 0, 0, 0, 0, 0, 1, 1], k = 3
→ 5

nums = [1, 1, 0, 1], k = 2
→ 0
```

### Giải thích ví dụ

Hai số 1 ở chỉ số 3 và 5 chỉ cách nhau một số 0. Đổi chỗ phần tử ở chỉ số 4 và 5 thì được `[1, 0, 0, 1, 1, 0]`, có hai số 1 liền nhau sau 1 bước.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `nums[i]` là `0` hoặc `1`
- `1 ≤ k ≤ sum(nums)`

### Cách nghĩ

- **Ngây thơ:** với mỗi nhóm `k` số 1 và mỗi vị trí đích, tính tổng quãng đường từng số 1 phải đi: O(n·k) cho mỗi lựa chọn, tổng cộng quá chậm với `n` tới `10^5`.
- **Rút gọn bài toán:** đổi chỗ hai phần tử kề nhau thì chẳng ích gì khi cho hai số 1 vượt qua nhau. Vậy chỉ cần xét danh sách vị trí các số 1 `p[0], p[1], ...` và chọn `k` phần tử **liên tiếp** trong danh sách đó. Chi phí dồn chúng về các ô `s, s+1, ..., s+k-1` là `Σ |p[l+j] - (s + j)|`.
- **Mẹo khử chỉ số:** đặt `q[i] = p[i] - i`. Khi đó `|p[l+j] - (s + j)| = |q[l+j] - (s - l)|`. Toàn bộ các số 1 phải dồn về **cùng một giá trị** `s' = s - l`. Bài toán "dồn về các ô liên tiếp" biến thành bài quen thuộc "dồn về một điểm".
- **Dồn về một điểm thì chọn trung vị:** tổng khoảng cách tuyệt đối nhỏ nhất khi điểm đích là trung vị (giống bài gặp nhau tối ưu trên một trục).
- `q` không giảm (vì `p` tăng ngặt), nên trung vị của cửa sổ `l..l+k-1` chính là `q[l + k/2]`. Với **tổng tiền tố** của `q`, tổng khoảng cách tới trung vị tính được trong O(1). Trượt cửa sổ qua mọi vị trí, lấy giá trị nhỏ nhất.

### Kiến thức cần có trước

- Tổng tiền tố để lấy tổng đoạn trong O(1), như [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).
- Tính chất trung vị tối thiểu hóa tổng khoảng cách tuyệt đối: [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462).
- Cửa sổ trượt độ dài cố định.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1,0,0,0,0,0,1,1]`, `k = 3`: vị trí số 1 là `p = [0, 6, 7]`, suy ra `q = [0, 5, 5]`. Chỉ có một cửa sổ, trung vị là 5, chi phí `|0-5| + 0 + 0 = 5`.

```mermaid
flowchart LR
    A["nums<br/>1 0 0 0 0 0 1 1"] --> B["p = vị trí số 1<br/>[0, 6, 7]"]
    B --> C["q[i] = p[i] - i<br/>[0, 5, 5]"]
    C --> D["Trung vị cửa sổ = 5"]
    D --> E(["Chi phí = 5 + 0 + 0 = 5"])
```

Công thức chi phí một cửa sổ `[l, r]` với `mid = l + k/2` và tổng tiền tố `pre`:

```mermaid
flowchart TD
    W["Cửa sổ q[l..r], trung vị m = q[mid]"] --> L["Nửa trái:<br/>m × (mid - l) - (pre[mid] - pre[l])"]
    W --> R["Nửa phải:<br/>(pre[r+1] - pre[mid+1]) - m × (r - mid)"]
    L --> S["cost = trái + phải"]
    R --> S
    S --> B(["best = min(best, cost)"])
```

Vì sao cần `q`? Nếu dồn thẳng `p` về trung vị, các số 1 sẽ chồng lên cùng một ô. Trừ đi chỉ số `i` chính là "chừa chỗ" cho mỗi số 1 một ô riêng.

### Các bước giải

1. Duyệt mảng, với số 1 thứ `i` ở vị trí `pos`, ghi `q[i] = pos - i`.
2. Lập tổng tiền tố `pre` của `q`.
3. Với mỗi `l` từ 0 tới `m - k`: `r = l + k - 1`, `mid = l + k/2`, tính chi phí theo công thức trên.
4. Trả về chi phí nhỏ nhất.

### Độ phức tạp

- **Thời gian:** O(n): một lần duyệt, một lần dựng tiền tố, một lần trượt cửa sổ.
- **Bộ nhớ:** O(n) cho `q` và `pre`.

### Sau bài này bạn nên biết

- Mẹo **`p[i] - i`** biến "xếp vào các ô liên tiếp" thành "dồn về một điểm". Gặp bài "gom phần tử thành khối" hãy nghĩ tới nó.
- **Trung vị** là đáp án của mọi bài tối thiểu hóa tổng `|x - c|`.
- Tổng khoảng cách tới trung vị trên một đoạn đã sắp xếp tính được trong O(1) nhờ tổng tiền tố: hai nửa trái và phải tách riêng.
- Tổng trung gian có thể vượt 32 bit: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): bài gốc về trung vị và tổng khoảng cách.
- [2134. Minimum Swaps to Group All 1's Together II](#p2134): gom các số 1 nhưng đổi chỗ tùy ý, giải bằng cửa sổ trượt trên mảng vòng.
- [2968. Apply Operations to Maximize Frequency Score](#p2968): cửa sổ trượt kết hợp chi phí dồn về trung vị bằng tổng tiền tố, đúng kỹ thuật của bài này.

### Bài liên quan (cùng tag)

- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Greedy, Prefix Sum, Sliding Window)
- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Greedy, Prefix Sum, Sliding Window)
- [2528. Maximize the Minimum Powered City](08-tim-kiem-nhi-phan.md#p2528) (Array, Greedy, Prefix Sum, Sliding Window)
- [3086. Minimum Moves to Pick K Ones](#p3086) (Array, Greedy, Prefix Sum, Sliding Window)
- [3413. Maximum Coins From K Consecutive Bags](#p3413) (Array, Greedy, Prefix Sum, Sliding Window)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Prefix Sum, Sliding Window)

---

## <a id="p1838"></a>1838. Frequency of the Most Frequent Element

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/frequency-of-the-most-frequent-element/) · [Lời giải 4 ngôn ngữ](../../medium/1838-frequency-of-the-most-frequent-element/) · **[▶ Xem hoạt hình](../../medium/1838-frequency-of-the-most-frequent-element/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên và một ngân sách `k`: mỗi lần được cộng thêm 1 vào một phần tử bất kỳ, tổng cộng không quá `k` lần. Hỏi sau khi thao tác, giá trị nào đó có thể xuất hiện nhiều nhất bao nhiêu lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxFrequency(nums: int[], k: int) → int`

```text
nums = [1, 2, 4], k = 5
→ 3

nums = [1, 4, 8, 13], k = 5
→ 2

nums = [3, 9, 6], k = 2
→ 1
```

### Giải thích ví dụ

Nâng 1 lên 4 tốn 3 lần cộng, nâng 2 lên 4 tốn 2 lần, tổng đúng bằng ngân sách `k = 5`. Mảng thành `[4, 4, 4]`, giá trị 4 xuất hiện 3 lần, tức toàn bộ mảng.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử từng giá trị đích `t`, rồi tham lam nâng các phần tử nhỏ hơn và gần `t` nhất lên `t` cho tới khi hết ngân sách. O(n²) hoặc tệ hơn: quá chậm với 10^5 phần tử.
- **Quan sát 1, chỉ được tăng:** muốn nhiều phần tử bằng `t` thì các phần tử đó phải `<= t`, và rẻ nhất là nâng những số **gần `t` nhất**. Đích tốt nhất luôn là một giá trị có sẵn trong mảng (nâng lên quá giá trị lớn nhất của nhóm chỉ tốn thêm tiền).
- **Quan sát 2, sắp xếp:** sau khi sắp xếp, với đích `nums[r]`, nhóm tốt nhất là một **đoạn liên tiếp** kết thúc tại `r`. Chi phí nâng đoạn `[l, r]` lên `nums[r]` là `nums[r] · (r - l + 1) - tổng(đoạn)`.
- **Quan sát 3, tính đơn điệu:** giữ nguyên `l` mà tăng `r` thì đích cao hơn và đoạn dài hơn, chi phí chỉ tăng. Vậy `l` tốt nhất không bao giờ lùi lại: đúng điều kiện của **cửa sổ trượt**. Mở rộng bên phải, khi chi phí vượt `k` thì thu hẹp bên trái.
- Duy trì tổng của cửa sổ để tính chi phí trong O(1).

### Kiến thức cần có trước

- Sắp xếp và lập luận tham lam.
- Cửa sổ trượt hai con trỏ với điều kiện đơn điệu.
- Bài [3. Longest Substring Without Repeating Characters](#p0003): cửa sổ trượt cơ bản "mở rộng phải, co trái khi vi phạm".

### Ý tưởng và sơ đồ

Chi phí của cửa sổ là phần "thiếu" để san phẳng mọi cột lên bằng cột cao nhất:

```mermaid
flowchart TD
    R["Thêm nums[right] vào cửa sổ<br/>sum += nums[right]"] --> C{"nums[right] · len - sum > k ?"}
    C -- "Có" --> L["sum -= nums[left]<br/>left += 1"]
    L --> C
    C -- "Không" --> B["best = max(best, len)"]
    B --> N["right += 1"] --> R
```

Ví dụ `nums = [1, 4, 8, 13]` (đã sắp xếp), `k = 5`:

```mermaid
flowchart LR
    A["r = 0: [1]<br/>chi phí 0, best 1"] --> B["r = 1: [1, 4]<br/>8 - 5 = 3, best 2"]
    B --> C["r = 2: [1, 4, 8]<br/>24 - 13 = 11 > 5<br/>bỏ 1: [4, 8], chi phí 4"]
    C --> D["r = 3: [4, 8, 13]<br/>39 - 25 = 14 > 5<br/>bỏ 4: [8, 13], chi phí 5"]
    D --> E(["best = 2"])
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Duyệt `right` từ trái sang phải, cộng `nums[right]` vào `sum`.
3. Trong khi `nums[right] · (right - left + 1) - sum > k`: trừ `nums[left]` khỏi `sum`, tăng `left`.
4. Cập nhật `best = max(best, right - left + 1)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; cửa sổ trượt chỉ O(n) vì mỗi con trỏ đi tối đa n bước.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- **Sắp xếp biến bài "chọn tập con" thành bài "chọn đoạn liên tiếp"** khi tập tối ưu luôn gồm các phần tử gần nhau.
- Cửa sổ trượt áp dụng được khi chi phí của cửa sổ **đơn điệu** theo cả hai đầu. Hãy chứng minh tính đơn điệu trước khi dùng.
- Có thể thay vòng `while` bằng `if` (cửa sổ không bao giờ co lại, chỉ trượt), một mẹo khiến độ dài cuối cùng chính là đáp án.
- **Tràn số:** `nums[right] · len` có thể tới 10^10, vượt `int` 32 bit; C# phải dùng `long`.
- Cách khác: tổng tiền tố kết hợp tìm kiếm nhị phân trên `l` cho mỗi `r`, O(n log n).

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt với ngân sách "được lật tối đa k số 0".
- [424. Longest Repeating Character Replacement](#p0424): cửa sổ dài nhất có thể biến thành một ký tự với tối đa k lần thay.
- [2009. Minimum Number of Operations to Make Array Continuous](#p2009): sắp xếp rồi cửa sổ trượt trên giá trị, bài khó hơn cùng mẫu.

### Bài liên quan (cùng tag)

- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window, Sorting)
- [3413. Maximum Coins From K Consecutive Bags](#p3413) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window, Sorting)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2389. Longest Subsequence With Limited Sum](08-tim-kiem-nhi-phan.md#p2389) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2528. Maximize the Minimum Powered City](08-tim-kiem-nhi-phan.md#p2528) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window)

---

## <a id="p1839"></a>1839. Longest Substring Of All Vowels in Order

**Độ khó:** Trung bình · **Tag:** String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/) · [Lời giải 4 ngôn ngữ](../../medium/1839-longest-substring-of-all-vowels-in-order/) · **[▶ Xem hoạt hình](../../medium/1839-longest-substring-of-all-vowels-in-order/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm các nguyên âm `a, e, i, o, u`. Tìm độ dài của đoạn con liên tiếp dài nhất mà các chữ cái **không bao giờ giảm** theo thứ tự bảng chữ cái và có mặt **đủ cả năm** nguyên âm; nếu không có đoạn nào như vậy, trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestBeautifulSubstring(word: string) → int`

```text
word = "aeiaaioaaaaeiiiiouuuooaauuaeiu"
→ 13

word = "aeeeiiiioooauuuaeiou"
→ 5

word = "a"
→ 0
```

### Giải thích ví dụ

Đoạn `"aaaaeiiiiouuu"` nằm giữa chuỗi có 4 chữ `a`, 1 chữ `e`, 4 chữ `i`, 1 chữ `o` và 3 chữ `u`. Nó đi đúng thứ tự bảng chữ cái và đủ năm nguyên âm, độ dài `4 + 1 + 4 + 1 + 3 = 13`. Đoạn ở cuối `"aeiu"` tuy không giảm nhưng thiếu `o` nên không tính.

### Giới hạn

- `1 ≤ word.length ≤ 5·10⁵`
- `word` chỉ gồm các ký tự `'a'`, `'e'`, `'i'`, `'o'` và `'u'`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]`, kiểm tra không giảm và đếm số loại nguyên âm: O(n²) đoạn, mỗi đoạn kiểm tra thêm O(n). Quá chậm khi chuỗi dài tới 5·10⁵.
- **Câu hỏi then chốt:** một đoạn hợp lệ trông như thế nào? Nó phải nằm gọn trong một **khúc không giảm tối đa** (khúc không kéo dài thêm được nữa), vì ở ranh giới khúc có một chỗ chữ cái giảm.
- Bên trong một khúc như vậy, đoạn dài nhất là **cả khúc**: cắt bớt chỉ làm ngắn đi và có thể mất bớt loại nguyên âm. Vậy chỉ cần xét các khúc.
- Một khúc không giảm đi qua `a < e < i < o < u` chỉ có thể "leo" lên chữ mới; số loại chữ trong khúc = 1 + số lần chữ **tăng thật sự**. Đủ năm loại nghĩa là đã leo bốn lần.
- Do đó chỉ cần duyệt một lượt, giữ hai con số: độ dài khúc hiện tại và số loại chữ trong khúc. Gặp chỗ giảm thì mở khúc mới. Đây là dạng **cửa sổ trượt** đơn giản nhất: cửa sổ chỉ bị "reset" chứ không co từng bước.

### Kiến thức cần có trước

- So sánh ký tự theo mã (thứ tự bảng chữ cái).
- Mẫu "đếm khúc liên tiếp" có đặt lại, như khi tìm đoạn tăng dài nhất.
- Ý tưởng cửa sổ trượt cơ bản, ví dụ [3. Longest Substring Without Repeating Characters](#p0003).

### Ý tưởng và sơ đồ

Mỗi bước chỉ có ba khả năng: chữ mới **lớn hơn** chữ trước (thêm một loại), **bằng** (chỉ dài thêm), hoặc **nhỏ hơn** (bắt đầu khúc mới).

```mermaid
flowchart TD
    C["Xét word[i] so với word[i-1]"] --> Q{"So sánh?"}
    Q -- "lớn hơn" --> UP["length + 1<br/>distinct + 1"]
    Q -- "bằng" --> EQ["length + 1"]
    Q -- "nhỏ hơn" --> RS["length = 1<br/>distinct = 1"]
    UP --> K{"distinct == 5?"}
    EQ --> K
    RS --> K
    K -- "Có" --> B["best = max(best, length)"]
    K -- "Không" --> N["Sang i + 1"]
    B --> N
```

Lần theo chuỗi `aeeiouua`:

```mermaid
flowchart LR
    A["a: len 1, kinds 1"] --> E1["e: len 2, kinds 2"]
    E1 --> E2["e: len 3, kinds 2"]
    E2 --> I["i: len 4, kinds 3"]
    I --> O["o: len 5, kinds 4"]
    O --> U1["u: len 6, kinds 5<br/>best 6"]
    U1 --> U2["u: len 7, kinds 5<br/>best 7"]
    U2 --> A2["a giảm: len 1, kinds 1"]
    A2 --> R(["Trả về 7"])
```

### Các bước giải

1. Đặt `best = 0`, `length = 1`, `distinct = 1`.
2. Duyệt `i` từ 1 đến cuối chuỗi.
3. Nếu `word[i] >= word[i-1]`: tăng `length`; nếu lớn hơn hẳn thì tăng cả `distinct`.
4. Ngược lại: đặt lại `length = distinct = 1`.
5. Mỗi khi `distinct == 5`, cập nhật `best`.
6. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xét đúng một lần.
- **Bộ nhớ:** O(1), chỉ vài biến đếm.

### Sau bài này bạn nên biết

- Khi ràng buộc là "không giảm" (hoặc "tăng"), lời giải tối ưu thường nằm trọn trong một **khúc tối đa**; hãy chia mảng/chuỗi thành các khúc thay vì xét mọi đoạn.
- Số loại phần tử trong một khúc đơn điệu có thể đếm bằng số lần giá trị **thay đổi**, không cần bảng băm.
- Cẩn thận phân biệt "lớn hơn" và "lớn hơn hoặc bằng": chữ lặp lại kéo dài khúc nhưng không thêm loại mới.
- Đừng quên trường hợp không có đoạn nào hợp lệ: kết quả phải là 0, không phải độ dài khúc dài nhất.

### Bài nâng cao gợi ý

- [674. Longest Continuous Increasing Subsequence](12-ma-tran-khoang-mo-phong.md#p0674): cùng mẫu đếm khúc đơn điệu, bỏ điều kiện đủ loại.
- [1800. Maximum Ascending Subarray Sum](05-toan-va-bit.md#p1800): chia thành khúc tăng rồi so tổng của các khúc.
- [1446. Consecutive Characters](04-xu-ly-chuoi.md#p1446): khúc gồm các ký tự giống nhau liên tiếp.
- [3. Longest Substring Without Repeating Characters](#p0003): cửa sổ trượt thật sự, phải co từ trái khi gặp ký tự lặp.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Sliding Window, String)

---

## <a id="p1876"></a>1876. Substrings of Size Three with Distinct Characters

**Độ khó:** Dễ · **Tag:** Hash Table, String, Sliding Window, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/) · [Lời giải 4 ngôn ngữ](../../easy/1876-substrings-of-size-three-with-distinct-characters/) · **[▶ Xem hoạt hình](../../easy/1876-substrings-of-size-three-with-distinct-characters/animation.html)**

### Bài toán hỏi gì

Đếm số chuỗi con gồm đúng ba ký tự liên tiếp mà cả ba ký tự đều khác nhau. Hai chuỗi con giống nhau ở hai vị trí khác nhau vẫn được đếm riêng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countGoodSubstrings(s: string) → int`

```text
s = "xyzzaz"
→ 1

s = "aababcabc"
→ 4

s = "a"
→ 0
```

### Giải thích ví dụ

Các chuỗi con dài 3 là `"xyz"`, `"yzz"`, `"zza"` và `"zaz"`. Chỉ `"xyz"` có ba ký tự khác nhau, ba chuỗi còn lại đều lặp chữ `z`, nên đếm được 1.

### Giới hạn

- `1 ≤ s.length ≤ 100`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Cách tổng quát:** dùng cửa sổ trượt dài `k` với bảng đếm ký tự, mỗi khi trượt thì thêm một ký tự, bớt một ký tự, và theo dõi số ký tự trùng. Cách này đúng cho mọi `k`.
- **Nhưng ở đây `k = 3`:** trong cửa sổ chỉ có ba ký tự `a, b, c`. "Đều khác nhau" chỉ là ba phép so sánh `a != b`, `b != c`, `a != c`. Không cần bảng băm.
- Vậy chỉ cần trượt cửa sổ qua mọi vị trí kết thúc `i` từ 2 đến `n - 1` và kiểm tra ba phép so sánh. Chuỗi ngắn hơn 3 thì đáp án là 0, vòng lặp tự xử lý.
- Bài học: luôn nhìn vào **kích thước cụ thể** của bài; công cụ tổng quát không phải lúc nào cũng cần.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số.
- Khái niệm cửa sổ trượt kích thước cố định.

### Ý tưởng và sơ đồ

Với `s = "xyzzaz"`, các cửa sổ dài 3:

```mermaid
flowchart LR
    A["xyz<br/>khác nhau: +1"] --> B["yzz<br/>z trùng"]
    B --> C["zza<br/>z trùng"]
    C --> D["zaz<br/>z trùng"]
    D --> R(["Đáp án 1"])
```

Kiểm tra một cửa sổ:

```mermaid
flowchart TD
    W["a = s[i-2], b = s[i-1], c = s[i]"] --> Q{"a != b và b != c và a != c?"}
    Q -- "Có" --> P["count += 1"]
    Q -- "Không" --> N["Bỏ qua"]
    P --> X["Sang i + 1"]
    N --> X
```

### Các bước giải

1. `count = 0`.
2. Với `i` từ 2 đến `n - 1`: lấy ba ký tự `s[i-2], s[i-1], s[i]`; nếu đôi một khác nhau thì tăng `count`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi cửa sổ kiểm tra O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **cửa sổ trượt kích thước cố định**: liệt kê mọi đoạn dài `k` bằng một vòng lặp theo vị trí kết thúc.
- Với `k` nhỏ và cố định, so sánh trực tiếp đơn giản và nhanh hơn bảng đếm; với `k` lớn, dùng bảng đếm và cập nhật khi trượt.
- Biên: chuỗi ngắn hơn `k` cho đáp án 0, đừng truy cập chỉ số âm.

### Bài nâng cao gợi ý

- [3. Longest Substring Without Repeating Characters](#p0003): chuỗi con dài nhất không lặp ký tự, cửa sổ trượt kích thước **thay đổi**.
- [1456. Maximum Number of Vowels in a Substring of Given Length](#p1456): cửa sổ cố định dài `k` với bộ đếm cập nhật khi trượt.
- [438. Find All Anagrams in a String](#p0438): cửa sổ cố định so khớp bảng tần suất.
- [2461. Maximum Sum of Distinct Subarrays With Length K](#p2461): cửa sổ cố định dài `k` cần mọi phần tử khác nhau, dùng bảng đếm.

### Bài liên quan (cùng tag)

- [2981. Find Longest Special Substring That Occurs Thrice I](#p2981) (Counting, Hash Table, Sliding Window, String)
- [2982. Find Longest Special Substring That Occurs Thrice II](#p2982) (Counting, Hash Table, Sliding Window, String)
- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)

---

## <a id="p1888"></a>1888. Minimum Number of Flips to Make the Binary String Alternating

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/) · [Lời giải 4 ngôn ngữ](../../medium/1888-minimum-number-of-flips-to-make-the-binary-string-alternating/) · **[▶ Xem hoạt hình](../../medium/1888-minimum-number-of-flips-to-make-the-binary-string-alternating/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi nhị phân với hai loại thao tác: chuyển ký tự đầu xuống cuối (miễn phí) và lật một ký tự (tính phí). Tìm số lần lật ít nhất để chuỗi trở thành xen kẽ, tức không có hai ký tự kề nhau bằng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minFlips(s: string) → int`

```text
s = "111000"
→ 2

s = "010"
→ 0

s = "1110"
→ 1
```

### Giải thích ví dụ

Không cần chuyển ký tự nào, chỉ lật chỉ số 1 và chỉ số 4 là `"111000"` thành `"101010"`. Một lần lật không đủ: chuỗi xen kẽ dài 6 phải có ba số `1` và ba số `0`, mà lật một ký tự sẽ làm lệch thành 4 và 2. Không lật thì ba số `1` và ba số `0` vẫn dính nhau dù chuyển ký tự kiểu gì.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s[i]` là `'0'` hoặc `'1'`

### Cách nghĩ

- **Ngây thơ:** thử mọi số lần chuyển đầu xuống cuối (n phép xoay), với mỗi chuỗi xoay đếm số ký tự lệch so với `"0101..."` và `"1010..."`: O(n²). Với n tới 10⁵ là quá chậm.
- **Quan sát 1:** chuyển đầu xuống cuối nhiều lần chỉ là **xoay vòng** chuỗi. Lật một ký tự rồi xoay hay xoay rồi lật đều như nhau (ký tự bị lật đi theo vị trí của nó). Vậy ta có thể xoay trước, lật sau: bài toán thành "trong n phép xoay, phép nào cần ít lần lật nhất".
- **Quan sát 2:** mọi phép xoay của `s` là một **cửa sổ độ dài n** trong chuỗi `s + s`. Các cửa sổ kề nhau chỉ khác một ký tự vào và một ký tự ra, nên đếm lệch có thể cập nhật O(1) mỗi bước: **cửa sổ trượt**.
- **Quan sát 3:** so với mẫu gắn theo **vị trí tuyệt đối** trong `s + s` (vị trí `i` nên là `i % 2`), mỗi cửa sổ trùng với một trong hai chuỗi xen kẽ. Chuỗi xen kẽ còn lại khác đúng ở những chỗ chuỗi này giống, nên số lệch với nó là `n - mismatch`. Chỉ cần **một bộ đếm** cho cả hai mẫu.
- Khi n chẵn, xoay không giúp gì (mọi phép xoay cho cùng đáp án); khi n lẻ, phép xoay có thể ghép hai ký tự giống nhau ở hai đầu lại thành hợp lệ. Thuật toán chung xử lý cả hai trường hợp mà không cần tách riêng.

### Kiến thức cần có trước

- Kỹ thuật **nhân đôi chuỗi/mảng** để xử lý vòng tròn.
- Cửa sổ trượt kích thước cố định: thêm phần tử vào, bỏ phần tử ra.
- Bài đơn giản hơn không có phép xoay: [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758).

### Ý tưởng và sơ đồ

Ví dụ `s = "11010"`, `n = 5`, `t = s + s = "1101011010"`. Mẫu theo vị trí tuyệt đối là `"0101010101"`.

```mermaid
flowchart LR
    W0["Cửa sổ 0..4: '11010'<br/>lệch 1, mẫu kia lệch 4<br/>best = 1"] --> W1["Cửa sổ 1..5: '10101'<br/>lệch 0, mẫu kia lệch 5<br/>best = 0"]
    W1 --> W2["Các cửa sổ còn lại<br/>không thể tốt hơn 0"]
    W2 --> R(["Trả về 0"])
```

Chuyển ký tự `'1'` đầu tiên xuống cuối cho `"10101"`, đã xen kẽ, nên không cần lật lần nào. Ngược lại, với `s = "111000"` (n chẵn) mọi cửa sổ đều có `mismatch = 4`, `n - mismatch = 2`: xoay không giúp gì và đáp án là 2.

Mỗi bước trượt chỉ cập nhật hai vị trí:

```mermaid
flowchart TD
    A["Ký tự t[i] đi vào"] --> Q1{"t[i] khác i % 2?"}
    Q1 -- "Có" --> I["mismatch + 1"]
    Q1 -- "Không" --> B
    I --> B{"i ≥ n?"}
    B -- "Có" --> Q2{"t[i-n] khác (i-n) % 2?"}
    Q2 -- "Có" --> D["mismatch - 1<br/>(ký tự rời cửa sổ)"]
    Q2 -- "Không" --> C
    D --> C
    B -- "Không" --> C{"i ≥ n - 1?"}
    C -- "Có" --> U["best = min(best, mismatch, n - mismatch)"]
```

### Các bước giải

1. Đặt `t = s + s`, `mismatch = 0`, `best = n`.
2. Với `i` từ 0 đến `2n - 1`: tăng `mismatch` nếu `t[i]` khác `i % 2`; nếu `i ≥ n`, giảm `mismatch` nếu `t[i - n]` khác `(i - n) % 2`.
3. Khi `i ≥ n - 1`: `best = min(best, mismatch, n - mismatch)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự của `s + s` vào và ra cửa sổ một lần.
- **Bộ nhớ:** O(n) cho `s + s`; dùng chỉ số modulo n thì chỉ còn O(1).

### Sau bài này bạn nên biết

- Thao tác "đưa đầu xuống cuối" = **xoay vòng**; xoay vòng ⇒ nghĩ tới **nhân đôi** rồi trượt cửa sổ độ dài n.
- Hai mẫu bù nhau (`0101...` và `1010...`): đếm lệch với một mẫu là biết luôn mẫu kia (`n - mismatch`).
- Phải căn mẫu theo **vị trí tuyệt đối**; nếu căn theo vị trí trong cửa sổ, mỗi lần trượt mẫu bị đảo và bộ đếm không cập nhật O(1) được.

### Bài nâng cao gợi ý

- [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758): bản không có phép xoay, nền tảng của bài này.
- [2134. Minimum Swaps to Group All 1's Together II](#p2134): mảng vòng tròn, cũng dùng cửa sổ trượt trên mảng nhân đôi.
- [796. Rotate String](04-xu-ly-chuoi.md#p0796): kiểm tra một chuỗi có phải phép xoay của chuỗi kia, dùng ý tưởng `s + s`.

### Bài liên quan (cùng tag)

- [1871. Jump Game VII](10-quy-hoach-dong.md#p1871) (Dynamic Programming, Sliding Window, String)
- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)

---

## <a id="p1984"></a>1984. Minimum Difference Between Highest and Lowest of K Scores

**Độ khó:** Dễ · **Tag:** Array, Sliding Window, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/) · [Lời giải 4 ngôn ngữ](../../easy/1984-minimum-difference-between-highest-and-lowest-of-k-scores/) · **[▶ Xem hoạt hình](../../easy/1984-minimum-difference-between-highest-and-lowest-of-k-scores/animation.html)**

### Bài toán hỏi gì

Cho điểm của các học sinh, chọn ra đúng `k` điểm sao cho chênh lệch giữa điểm cao nhất và thấp nhất trong nhóm được chọn là nhỏ nhất. Trả về chênh lệch đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumDifference(nums: int[], k: int) → int`

```text
nums = [90], k = 1
→ 0

nums = [9, 4, 1, 7], k = 2
→ 2

nums = [1, 5, 9], k = 3
→ 8
```

### Giải thích ví dụ

Ở ví dụ thứ hai, chọn hai điểm 9 và 7 thì chênh lệch là 2. Các cặp khác đều xa hơn, gần nhất là `4 - 1 = 3` và `7 - 4 = 3`. Còn ở ví dụ đầu chỉ chọn một điểm nên cao nhất cũng là thấp nhất, chênh lệch 0.

### Giới hạn

- `1 ≤ k ≤ nums.length ≤ 1000`
- `0 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi nhóm `k` phần tử, C(n, k) cách, quá nhiều.
- **Quan sát then chốt:** sau khi **sắp xếp**, nhóm tối ưu luôn có thể chọn là `k` phần tử **liền kề**. Lý do: nếu nhóm bỏ qua một giá trị nằm giữa min và max của nó, ta đổi phần tử ở biên lấy giá trị đó thì khoảng cách không tăng.
- Vậy bài toán trở thành: trượt một **cửa sổ** độ dài `k` trên mảng đã sắp xếp, lấy `a[i + k − 1] − a[i]` nhỏ nhất.

### Kiến thức cần có trước

- Sắp xếp mảng số (nhớ truyền hàm so sánh số trong JS/TS, nếu không sẽ sắp theo chuỗi).
- Cửa sổ trượt kích thước cố định.

### Ý tưởng và sơ đồ

Ví dụ `nums = [9, 4, 1, 7]`, `k = 2`. Sau khi sắp xếp: `[1, 4, 7, 9]`.

```mermaid
flowchart LR
    W0["Cửa sổ [1, 4]<br/>4 − 1 = 3"] --> W1["Cửa sổ [4, 7]<br/>7 − 4 = 3"]
    W1 --> W2["Cửa sổ [7, 9]<br/>9 − 7 = 2"]
    W2 --> R(["Nhỏ nhất: 2"])
```

Vì sao không cần xét nhóm không liền kề:

```mermaid
flowchart TD
    G["Nhóm có min = a[i], max = a[j]<br/>nhưng bỏ sót a[t] với i < t < j"] --> S["Thay a[j] bằng a[t]"]
    S --> N["Max mới ≤ a[j]<br/>chênh lệch không tăng"]
    N --> L(["Lặp lại tới khi nhóm liền kề"])
```

### Các bước giải

1. Sắp xếp một bản sao của mảng tăng dần.
2. Với `i` từ `0` tới `n − k`, tính `a[i + k − 1] − a[i]`.
3. Trả về giá trị nhỏ nhất (bằng 0 khi `k = 1`).

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; vòng trượt chỉ O(n).
- **Bộ nhớ:** O(n) nếu sắp xếp bản sao, O(1) thêm nếu sắp xếp tại chỗ.

### Sau bài này bạn nên biết

- Bài "chọn k phần tử để khoảng (max − min) nhỏ nhất" gần như luôn bắt đầu bằng **sắp xếp** rồi xét các đoạn liền kề.
- Lập luận "đổi chỗ" (exchange argument) là cách chứng minh nhanh rằng chỉ cần xét cấu trúc đặc biệt.
- Bẫy trong JS/TS: `arr.sort()` không có hàm so sánh sẽ sắp theo thứ tự chuỗi (`10` đứng trước `9`).

### Bài nâng cao gợi ý

- [1200. Minimum Absolute Difference](17-sap-xep-heap-chia-de-tri.md#p1200): trường hợp `k = 2`, liệt kê mọi cặp liền kề có hiệu nhỏ nhất.
- [1509. Minimum Difference Between Largest and Smallest Value in Three Moves](11-tham-lam.md#p1509): sau khi sắp xếp, chỉ xét vài cửa sổ ở hai đầu.
- [1838. Frequency of the Most Frequent Element](#p1838): sắp xếp rồi trượt cửa sổ có độ dài thay đổi.
- [561. Array Partition](05-toan-va-bit.md#p0561): cũng dựa trên sắp xếp và ghép các phần tử liền kề.

### Bài liên quan (cùng tag)

- [220. Contains Duplicate III](#p0220) (Array, Sliding Window, Sorting)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Sliding Window, Sorting)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Sliding Window, Sorting)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Sliding Window, Sorting)
- [1040. Moving Stones Until Consecutive II](#p1040) (Array, Sliding Window, Sorting)
- [1610. Maximum Number of Visible Points](05-toan-va-bit.md#p1610) (Array, Sliding Window, Sorting)

---

## <a id="p2009"></a>2009. Minimum Number of Operations to Make Array Continuous

**Độ khó:** Khó · **Tag:** Array, Hash Table, Binary Search, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/) · [Lời giải 4 ngôn ngữ](../../hard/2009-minimum-number-of-operations-to-make-array-continuous/) · **[▶ Xem hoạt hình](../../hard/2009-minimum-number-of-operations-to-make-array-continuous/animation.html)**

### Bài toán hỏi gì

Một mảng dài `n` gọi là "liên tục" khi các giá trị đôi một khác nhau và hiệu giữa lớn nhất với nhỏ nhất đúng bằng `n - 1`, tức là nó là một khối `n` số nguyên liên tiếp (theo thứ tự bất kỳ). Mỗi thao tác được thay một phần tử bằng số bất kỳ. Tìm số thao tác ít nhất để mảng trở nên liên tục.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[]) → int`

```text
nums = [4, 2, 5, 3]
→ 0

nums = [1, 2, 3, 5, 6]
→ 1

nums = [1, 10, 100, 1000]
→ 3
```

### Giải thích ví dụ

Bốn số 4, 2, 5, 3 chính là khối liên tiếp từ 2 đến 5, nên không cần thao tác nào. Ở ví dụ thứ hai, `[1, 2, 3, 5, 6]` thiếu số 4 ở giữa, chỉ cần thay 6 bằng 4 là được khối từ 1 đến 5, tốn 1 thao tác.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi khối đích `[L, L + n - 1]` rồi đếm số phần tử phải sửa. `L` có thể là bất kỳ số nào trong miền 10^9, không thể thử hết.
- **Đảo bài toán:** cực tiểu số phần tử phải sửa = `n` trừ cực đại số phần tử **được giữ**. Với khối đích cố định, ta giữ được mỗi giá trị khác nhau nằm trong khối (một bản sao), phần còn lại (kể cả các bản trùng) đem sửa để lấp chỗ trống.
- **Chỉ cần thử ít `L`:** trong một lời giải tối ưu, có thể đẩy khối sang phải cho tới khi đầu trái trùng với một giá trị được giữ mà không mất phần tử nào. Vậy chỉ cần thử `L` là từng giá trị khác nhau trong mảng.
- **Cửa sổ trượt:** sắp xếp các giá trị khác nhau. Với `L = vals[left]`, các giá trị trong khối là một đoạn liên tiếp `vals[left..right-1]`. Khi `left` tăng, `L` tăng nên biên phải `L + n - 1` cũng tăng: `right` chỉ tiến lên. Hai con trỏ cùng chiều cho O(n) sau khi sắp xếp.
- **Bẫy trùng lặp:** phải khử trùng **trước** khi trượt cửa sổ, nếu không một giá trị lặp sẽ bị tính hai lần như hai phần tử được giữ.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ cùng chiều, như [3. Longest Substring Without Repeating Characters](#p0003).
- Sắp xếp và khử trùng.
- Tư duy "cực tiểu số thay đổi = n − cực đại số giữ lại".

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 3, 5, 6]`, `n = 5`: khử trùng và sắp xếp được `[1, 2, 3, 5, 6]`.

```mermaid
flowchart LR
    A["left = 0, L = 1<br/>khối [1, 5]<br/>giữ 1,2,3,5 → 4"] --> B["left = 1, L = 2<br/>khối [2, 6]<br/>giữ 2,3,5,6 → 4"]
    B --> C["left = 2, L = 3<br/>khối [3, 7]<br/>giữ 3,5,6 → 3"]
    C --> D["... keep tối đa = 4"]
    D --> R(["Đáp án 5 - 4 = 1"])
```

Luồng xử lý:

```mermaid
flowchart TD
    S["Khử trùng + sắp xếp → vals"] --> L["Với mỗi left"]
    L --> W{"vals[right] ≤ vals[left] + n - 1?"}
    W -- "Có" --> R["right += 1"] --> W
    W -- "Không" --> K["keep = max(keep, right - left)"]
    K --> M{"Còn left?"}
    M -- "Có" --> L
    M -- "Không" --> E(["Trả về n - keep"])
```

### Các bước giải

1. Lấy các giá trị khác nhau, sắp xếp tăng dần thành `vals`.
2. Với mỗi `left`, đẩy `right` khi `vals[right] <= vals[left] + n - 1`.
3. Cập nhật `keep = max(keep, right - left)`.
4. Trả về `n - keep`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; phần cửa sổ là O(n).
- **Bộ nhớ:** O(n) cho mảng giá trị khác nhau.

### Sau bài này bạn nên biết

- **Đảo mục tiêu:** "ít thao tác nhất" thường dễ nghĩ hơn dưới dạng "giữ lại nhiều nhất".
- **Lý luận dịch chuyển:** chứng minh được rằng chỉ cần thử các điểm đầu trùng với dữ liệu là cách thu hẹp không gian tìm kiếm rất hay dùng.
- Cửa sổ có **độ rộng theo giá trị** cố định trên mảng đã sắp xếp: hai con trỏ cùng chiều.
- Khử trùng trước khi đếm; với C#, cẩn thận tràn khi cộng `vals[left] + n - 1` gần 10^9.

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): dãy số liên tiếp dài nhất, cũng xoay quanh "khối số nguyên liên tiếp".
- [1838. Frequency of the Most Frequent Element](#p1838): cửa sổ trượt trên mảng đã sắp xếp với chi phí sửa đổi.
- [424. Longest Repeating Character Replacement](#p0424): tối đa phần giữ lại khi được thay tối đa k phần tử.

### Bài liên quan (cùng tag)

- [1477. Find Two Non-overlapping Sub-arrays Each With Target Sum](10-quy-hoach-dong.md#p1477) (Array, Binary Search, Hash Table, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Binary Search, Hash Table, Sliding Window)
- [2831. Find the Longest Equal Subarray](#p2831) (Array, Binary Search, Hash Table, Sliding Window)
- [3134. Find the Median of the Uniqueness Array](#p3134) (Array, Binary Search, Hash Table, Sliding Window)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p2024"></a>2024. Maximize the Confusion of an Exam

**Độ khó:** Trung bình · **Tag:** String, Binary Search, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-the-confusion-of-an-exam/) · [Lời giải 4 ngôn ngữ](../../medium/2024-maximize-the-confusion-of-an-exam/) · **[▶ Xem hoạt hình](../../medium/2024-maximize-the-confusion-of-an-exam/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm `'T'` và `'F'` (đáp án đúng / sai của một bài thi) và được phép đổi tối đa `k` ký tự. Tìm độ dài lớn nhất của một đoạn liên tiếp toàn cùng một ký tự sau khi đổi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxConsecutiveAnswers(answerKey: string, k: int) → int`

```text
answerKey = "TTFF", k = 2
→ 4

answerKey = "TFFT", k = 1
→ 3

answerKey = "TTFTTFTT", k = 1
→ 5
```

### Giải thích ví dụ

Đổi hai chữ `F` cuối thành `T` thì cả chuỗi là `"TTTT"`, dài 4. Dùng vừa đúng `k = 2` lần đổi và đoạn đã phủ hết chuỗi.

### Giới hạn

- `n = answerKey.length`
- `1 ≤ n ≤ 5·10⁴`
- `answerKey[i]` là `'T'` hoặc `'F'`
- `1 ≤ k ≤ n`

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn `[i, j]`, đếm số `'T'` và `'F'`, O(n²) đoạn (hoặc O(n³) nếu đếm lại từ đầu).
- **Điều kiện cho một đoạn:** muốn cả đoạn thành `'T'` thì phải đổi mọi `'F'`; muốn thành `'F'` thì đổi mọi `'T'`. Cách rẻ hơn là đổi ký tự **thiểu số**. Vậy đoạn "sửa được" khi và chỉ khi `min(số T, số F) ≤ k`.
- **Tính đơn điệu:** nếu một đoạn không sửa được thì mọi đoạn chứa nó cũng không sửa được (số thiểu số chỉ tăng). Đây là dấu hiệu của **cửa sổ trượt**: mở rộng đầu phải liên tục, và chỉ thu hẹp đầu trái khi điều kiện bị vi phạm.
- Có thể chạy cửa sổ hai lần (một lần cho `'T'`, một lần cho `'F'`, mỗi lần đúng là bài [1004. Max Consecutive Ones III](#p1004)), nhưng dùng `min(t, f)` thì gộp được cả hai trong **một lượt**.

### Kiến thức cần có trước

- Kỹ thuật cửa sổ trượt với hai con trỏ, như [3. Longest Substring Without Repeating Characters](#p0003).
- Đếm tần suất trong cửa sổ khi thêm / bớt một phần tử.

### Ý tưởng và sơ đồ

Vòng lặp của cửa sổ: thêm bên phải, thu hẹp bên trái khi cần, rồi ghi nhận độ dài.

```mermaid
flowchart TD
    A["Thêm answerKey[right] vào t hoặc f"] --> Q{"min(t, f) > k?"}
    Q -- "Có" --> SH["Bỏ answerKey[left], left++"]
    SH --> Q
    Q -- "Không" --> UP["best = max(best, right - left + 1)"]
    UP --> NX["right++"]
    NX --> A
```

Trace với `"TTFTTFTT"`, `k = 1`:

```mermaid
flowchart LR
    S1["right = 4: TTFTT<br/>t = 4, f = 1, dài 5"] --> S2["right = 5: thêm F, f = 2<br/>bỏ T, T, F; còn TTF<br/>t = 2, f = 1"]
    S2 --> S3["right = 7: TTFTT<br/>t = 4, f = 1, dài 5"]
    S3 --> R(["best = 5"])
```

### Các bước giải

1. `t = f = 0`, `left = 0`, `best = 0`.
2. Với mỗi `right`: tăng `t` hoặc `f` theo ký tự `answerKey[right]`.
3. Trong khi `min(t, f) > k`: giảm đếm của `answerKey[left]`, tăng `left`.
4. Cập nhật `best` bằng `right - left + 1`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào cửa sổ một lần và ra tối đa một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"đoạn dài nhất thỏa điều kiện đơn điệu"** gần như luôn là cửa sổ trượt; việc chính là phát biểu điều kiện bằng những đại lượng cập nhật được O(1).
- Biến "chọn một trong hai mục tiêu" thành `min` / `max` của hai bộ đếm để gộp nhiều lượt chạy thành một.
- Đề có gợi ý tìm kiếm nhị phân theo độ dài, cũng làm được với O(n log n), nhưng cửa sổ trượt đơn giản và nhanh hơn.

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](#p1004): phiên bản một mục tiêu, đổi tối đa `k` số 0 thành 1.
- [424. Longest Repeating Character Replacement](#p0424): tổng quát lên 26 chữ cái, điều kiện là độ dài trừ tần suất lớn nhất.
- [1493. Longest Subarray of 1's After Deleting One Element](#p1493): cửa sổ trượt cho phép đúng một phần tử "lạ".

### Bài liên quan (cùng tag)

- [1208. Get Equal Substrings Within Budget](#p1208) (Binary Search, Prefix Sum, Sliding Window, String)
- [3261. Count Substrings That Satisfy K-Constraint II](#p3261) (Binary Search, Prefix Sum, Sliding Window, String)
- [209. Minimum Size Subarray Sum](#p0209) (Binary Search, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Binary Search, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Binary Search, Prefix Sum, Sliding Window)
- [1004. Max Consecutive Ones III](#p1004) (Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p2062"></a>2062. Count Vowel Substrings of a String

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/count-vowel-substrings-of-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/2062-count-vowel-substrings-of-a-string/) · **[▶ Xem hoạt hình](../../easy/2062-count-vowel-substrings-of-a-string/animation.html)**

### Bài toán hỏi gì

Đếm số chuỗi con liên tiếp chỉ gồm nguyên âm và chứa **đủ cả năm** nguyên âm `a`, `e`, `i`, `o`, `u` (mỗi nguyên âm ít nhất một lần).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countVowelSubstrings(word: string) → int`

```text
word = "aeiouu"
→ 2

word = "unicornarihan"
→ 0

word = "cuaieuouac"
→ 7
```

### Giải thích ví dụ

Muốn đủ cả năm nguyên âm thì phải bắt đầu từ chữ `a` duy nhất ở đầu và kéo ít nhất tới chữ `u` thứ nhất. Có hai chuỗi con như vậy: `"aeiou"` và `"aeiouu"`.

### Giới hạn

- `1 ≤ word.length ≤ 100`
- `word` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm bắt đầu, kéo dài sang phải khi còn gặp nguyên âm, giữ một tập các nguyên âm đã thấy và đếm mỗi khi tập đủ 5. Đây là O(n²) và với chuỗi ngắn là hoàn toàn chấp nhận được.
- **Câu hỏi để làm tốt hơn:** cố định **điểm kết thúc** `i`. Những điểm bắt đầu `s` nào hợp lệ?
  - Không có phụ âm trong `s..i`, tức là `s` phải **sau** phụ âm gần nhất: `s > lastConsonant`.
  - Mỗi nguyên âm phải xuất hiện trong `s..i`, tức là `s` không được vượt quá **vị trí gần nhất** của nguyên âm đó. Gộp lại: `s ≤ min(last[a], last[e], last[i], last[o], last[u])`.
- Vậy số điểm bắt đầu hợp lệ là `min(last) - lastConsonant` (nếu âm thì là 0). Cộng con số này cho mọi điểm kết thúc là xong, một lượt duyệt O(n).
- Mẫu suy nghĩ "cố định đầu phải, đếm số đầu trái hợp lệ bằng các vị trí gần nhất" áp dụng được cho rất nhiều bài đếm chuỗi con.

### Kiến thức cần có trước

- Cửa sổ trượt và đếm chuỗi con, như [3. Longest Substring Without Repeating Characters](#p0003).
- Ghi nhớ "vị trí xuất hiện gần nhất" của từng ký tự.

### Ý tưởng và sơ đồ

Với `word = "aeiouu"`, `lastConsonant = -1`:

```mermaid
flowchart LR
    A["i = 4: 'u' tại 4, đủ năm nguyên âm<br/>min(last) = 0<br/>cộng 0 - (-1) = 1"] --> B["i = 5 ('u' tại 5)<br/>min(last) = 0<br/>cộng 1"]
    B --> R(["Tổng 2"])
```

Ở `i = 0..3`, chưa đủ năm nguyên âm nên `min(last) = -1` và không cộng gì. Hai chuỗi con được đếm là `aeiou` và `aeiouu`.

Khoảng điểm bắt đầu hợp lệ cho một điểm kết thúc cố định:

```mermaid
flowchart TD
    C["lastConsonant: phụ âm gần nhất"] --> L["Điểm bắt đầu nhỏ nhất<br/>lastConsonant + 1"]
    M["min(last): nguyên âm 'xa' nhất<br/>trong năm vị trí gần nhất"] --> H["Điểm bắt đầu lớn nhất<br/>min(last)"]
    L --> K["Số cách = min(last) - lastConsonant"]
    H --> K
    K --> Q{"Âm hoặc bằng 0?"}
    Q -- "Có" --> Z(["Cộng 0"])
    Q -- "Không" --> P(["Cộng vào tổng"])
```

Khi gặp phụ âm, `lastConsonant` nhảy lên, nên mọi `last` cũ nằm trước nó đều trở nên vô dụng; công thức tự xử lý điều này vì hiệu số sẽ âm cho tới khi đủ năm nguyên âm mới.

### Các bước giải

1. Khởi tạo `last[v] = -1` cho năm nguyên âm, `lastConsonant = -1`, `total = 0`.
2. Duyệt từng chỉ số `i`: nếu là phụ âm, gán `lastConsonant = i`.
3. Nếu là nguyên âm: gán `last[word[i]] = i`, rồi cộng `max(0, min(last) - lastConsonant)` vào `total`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự lấy min của năm số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Cố định đầu phải, đếm đầu trái:** số chuỗi con thỏa điều kiện kết thúc tại `i` thường là hiệu của hai "mốc" vị trí.
- "Chứa đủ mọi loại" tương đương với "đầu trái không vượt quá vị trí gần nhất của loại xuất hiện cũ nhất".
- "Không chứa phần tử cấm" tương đương với "đầu trái nằm sau phần tử cấm gần nhất".
- Cách khác: đếm "tối đa 5 loại" trừ "tối đa 4 loại" bằng hai cửa sổ trượt, như ở bài 992 bên dưới.

### Bài nâng cao gợi ý

- [1358. Number of Substrings Containing All Three Characters](#p1358): cùng ý tưởng "vị trí gần nhất của mỗi loại" với ba ký tự.
- [992. Subarrays with K Different Integers](#p0992): kỹ thuật "tối đa K trừ tối đa K - 1" cho đếm chuỗi con.
- [1839. Longest Substring Of All Vowels in Order](#p1839): nguyên âm và cửa sổ trượt, thêm điều kiện thứ tự.
- [1456. Maximum Number of Vowels in a Substring of Given Length](#p1456): cửa sổ trượt cố định độ dài trên nguyên âm.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p2090"></a>2090. K Radius Subarray Averages

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/k-radius-subarray-averages/) · [Lời giải 4 ngôn ngữ](../../medium/2090-k-radius-subarray-averages/) · **[▶ Xem hoạt hình](../../medium/2090-k-radius-subarray-averages/animation.html)**

### Bài toán hỏi gì

Với mỗi vị trí `i` của mảng, lấy cửa sổ gồm `k` phần tử bên trái, `k` phần tử bên phải và chính `nums[i]`, rồi tính trung bình làm tròn xuống. Nếu cửa sổ tràn ra ngoài mảng thì ghi `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getAverages(nums: int[], k: int) → int[]`

```text
nums = [7, 4, 3, 9, 1, 8, 5, 2, 6], k = 3
→ [-1, -1, -1, 5, 4, 4, -1, -1, -1]

nums = [100000], k = 0
→ [100000]

nums = [8], k = 100000
→ [-1]
```

### Giải thích ví dụ

Mỗi cửa sổ có 7 phần tử nên chỉ các vị trí 3, 4, 5 đủ chỗ hai bên. Vị trí 3 có tổng `7 + 4 + 3 + 9 + 1 + 8 + 5 = 37`, chia 7 làm tròn xuống được 5; vị trí 4 có tổng 32 và vị trí 5 có tổng 34, đều cho 4. Các vị trí còn lại ghi `-1`.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 10⁵`
- `0 ≤ nums[i], k ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi tâm, cộng lại `2k + 1` phần tử: O(n · k), có thể tới 10^10 phép tính.
- **Quan sát:** mọi cửa sổ có **cùng độ rộng** `2k + 1`. Khi tâm dịch sang phải một bước, cửa sổ thêm đúng một phần tử bên phải và bỏ đúng một phần tử bên trái. Đây là dấu hiệu của **cửa sổ trượt cố định**: giữ tổng chạy, cập nhật O(1) mỗi bước.
- Một cách tương đương là **tổng tiền tố**: tổng đoạn `[l, r]` = `P[r+1] - P[l]`. Cửa sổ trượt tiết kiệm bộ nhớ hơn.
- **Bẫy tràn số:** tổng tối đa khoảng `10^5 × 10^5 = 10^10`, vượt quá `int` 32-bit. Trong C# phải dùng `long`; trong JavaScript số thực vẫn biểu diễn chính xác tới 2^53. Thêm nữa, `2k + 1` có thể lớn hơn `n` (k tới 10^5): khi đó mọi đáp án là `-1`.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định.
- Tổng tiền tố (xem [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303)).
- Kiểu số nguyên 64-bit và phép chia nguyên.

### Ý tưởng và sơ đồ

Ví dụ `nums = [7, 4, 3, 9, 1, 8, 5, 2, 6]`, `k = 3`, độ rộng 7:

```mermaid
flowchart LR
    A["tâm 3: tổng 7+4+3+9+1+8+5 = 37<br/>37 / 7 = 5"] -- "thêm 2, bỏ 7" --> B["tâm 4: tổng 32<br/>32 / 7 = 4"]
    B -- "thêm 6, bỏ 4" --> C["tâm 5: tổng 34<br/>34 / 7 = 4"]
    C --> R(["[-1,-1,-1,5,4,4,-1,-1,-1]"])
```

Quyết định ở mỗi vị trí:

```mermaid
flowchart TD
    S{"2k + 1 lớn hơn n?"} -- "Có" --> ALL(["Tất cả -1"])
    S -- "Không" --> I{"k ≤ i ≤ n-k-1?"}
    I -- "Không" --> M["kết quả -1"]
    I -- "Có" --> W["cập nhật tổng cửa sổ<br/>kết quả = tổng / (2k+1)"]
```

### Các bước giải

1. Tạo mảng kết quả toàn `-1`. Nếu `2k + 1 > n`, trả về luôn.
2. Tính tổng `2k + 1` phần tử đầu: đó là cửa sổ của tâm `k`.
3. Với tâm `i` từ `k` đến `n - k - 1`: nếu `i > k`, cộng `nums[i + k]` và trừ `nums[i - k - 1]`; ghi `tổng / (2k + 1)` (chia nguyên).

### Độ phức tạp

- **Thời gian:** O(n): mỗi phần tử vào và ra cửa sổ đúng một lần.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Cửa sổ có độ rộng cố định → **cập nhật tổng bằng một phép cộng và một phép trừ**.
- Luôn ước lượng độ lớn của tổng: `n × giá trị lớn nhất` có thể tràn `int`.
- Cũng nên tính `2k + 1` bằng kiểu đủ lớn và kiểm tra trường hợp cửa sổ lớn hơn cả mảng.
- Với số không âm, chia nguyên chính là làm tròn xuống; với số âm cần cẩn thận vì các ngôn ngữ làm tròn khác nhau.

### Bài nâng cao gợi ý

- [643. Maximum Average Subarray I](#p0643): cửa sổ cố định, tìm trung bình lớn nhất.
- [1343. Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold](#p1343): cùng kỹ thuật, đếm cửa sổ thoả điều kiện.
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303): tổng tiền tố cho truy vấn đoạn bất kỳ.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p2106"></a>2106. Maximum Fruits Harvested After at Most K Steps

**Độ khó:** Khó · **Tag:** Array, Binary Search, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/) · [Lời giải 4 ngôn ngữ](../../hard/2106-maximum-fruits-harvested-after-at-most-k-steps/) · **[▶ Xem hoạt hình](../../hard/2106-maximum-fruits-harvested-after-at-most-k-steps/animation.html)**

### Bài toán hỏi gì

Các đống trái cây nằm ở những vị trí khác nhau trên trục số (đã sắp theo vị trí). Đứng ở `startPos`, ta được đi tổng cộng tối đa `k` bước sang trái hoặc phải và nhặt hết trái cây ở mọi vị trí đi qua. Hỏi nhặt được nhiều nhất bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxTotalFruits(fruits: int[][], startPos: int, k: int) → int`

```text
fruits = [[2, 8], [6, 3], [8, 6]], startPos = 5, k = 4
→ 9

fruits = [[0, 9], [4, 1], [5, 7], [6, 2], [7, 4], [10, 9]]
startPos = 5
k = 4
→ 14

fruits = [[0, 3], [6, 4], [8, 5]], startPos = 3, k = 2
→ 0
```

### Giải thích ví dụ

Từ vị trí 5, đi sang phải tới 6 (1 bước) nhặt 3 quả, rồi tới 8 (thêm 2 bước) nhặt 6 quả: tổng 9 quả với 3 bước. Đi sang trái tới vị trí 2 mất 3 bước và chỉ được 8 quả; bước còn lại không đủ để quay về vị trí 6.

### Giới hạn

- `1 ≤ fruits.length ≤ 10⁵`
- `fruits[i].length = 2`
- `0 ≤ startPos, position_i ≤ 2·10⁵`
- `position_i-1 < position_i` với mọi `i > 0` (chỉ số tính từ 0)
- `1 ≤ amount_i ≤ 10⁴`
- `0 ≤ k ≤ 2·10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi lộ trình. Số lộ trình là vô hạn về mặt hình thức (đi tới đi lui), nên cần thu gọn không gian tìm kiếm trước.
- **Quan sát 1:** dù đi thế nào, tập vị trí đã đi qua là **một đoạn liên tục** `[L, R]` chứa `startPos`. Vậy số trái cây nhặt được chỉ phụ thuộc vào đoạn đó, tức là một **dãy đống liên tiếp** trong mảng.
- **Quan sát 2:** để phủ đoạn `[L, R]` với ít bước nhất, ta **quay đầu tối đa một lần**: đi tới đầu gần hơn trước, rồi quét sang đầu kia. Chi phí là
  `(R − L) + min(|startPos − L|, |R − startPos|)`.
  Công thức này vẫn đúng khi cả đoạn nằm về một phía của `startPos` (khi đó nó bằng khoảng cách tới đầu xa).
- **Quan sát 3:** chi phí tăng khi `R` dịch phải và giảm (hoặc giữ nguyên) khi `L` dịch phải. Đây chính là điều kiện để dùng **cửa sổ trượt**: mở rộng phải, co trái cho tới khi hợp lệ, và biên trái không bao giờ phải lùi.
- Cách khác là thử mọi số bước đi sang trái rồi dùng tổng tiền tố với tìm kiếm nhị phân; cửa sổ trượt cho cùng kết quả mà gọn hơn, O(n).

### Kiến thức cần có trước

- Cửa sổ trượt kích thước thay đổi, ví dụ [1004. Max Consecutive Ones III](#p1004).
- Tư duy "lộ trình tối ưu chỉ quay đầu một lần" trên trục số.
- Hàm chi phí đơn điệu là điều kiện để hai con trỏ chỉ tiến, không lùi.

### Ý tưởng và sơ đồ

Hai cách phủ đoạn `[L, R]` khi `startPos` nằm giữa:

```mermaid
flowchart LR
    S["startPos"] -- "|startPos − L|" --> L["L"]
    L -- "R − L" --> R["R"]
    S2["startPos"] -- "|R − startPos|" --> R2["R"]
    R2 -- "R − L" --> L2["L"]
    R --> C(["chi phí = (R − L) + min của hai đoạn đầu"])
    L2 --> C
```

Truy vết với `fruits = [[2,8],[6,3],[8,6]]`, `startPos = 5`, `k = 4`:

```mermaid
flowchart TD
    A["r=0: [2..2], chi phí 3 ≤ 4, tổng 8"] --> B["r=1: [2..6], chi phí 4 + min(3,1) = 5 > 4<br/>bỏ đống ở 2 → [6..6], chi phí 1, tổng 3"]
    B --> C["r=2: [6..8], chi phí 2 + min(1,3) = 3 ≤ 4<br/>tổng 3 + 6 = 9"]
    C --> R(["Đáp án 9"])
```

### Các bước giải

1. Định nghĩa `steps(L, R) = (R − L) + min(|startPos − L|, |R − startPos|)`.
2. Duy trì cửa sổ `[l, r]` trên mảng đống và tổng trái cây trong cửa sổ.
3. Với mỗi `r`: cộng đống `r`; trong khi `l ≤ r` và `steps(pos[l], pos[r]) > k`, trừ đống `l` và tăng `l`.
4. Cập nhật đáp án bằng tổng hiện tại (cửa sổ rỗng có tổng 0).

### Độ phức tạp

- **Thời gian:** O(n): mỗi đống vào và ra khỏi cửa sổ một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Rút gọn "mọi lộ trình" thành "mọi **đoạn** được phủ" là bước then chốt; sau đó mới có cấu trúc để khai thác.
- Trên trục số, lộ trình tối ưu phủ một đoạn chỉ **quay đầu một lần**, và nên đi về phía gần hơn trước.
- Cửa sổ trượt dùng được khi chi phí của đoạn **đơn điệu** theo cả hai biên.
- Cửa sổ có thể rỗng (mọi đống đều quá xa); đừng quên đáp án 0.

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt với ràng buộc ngân sách, mẫu cơ bản.
- [1423. Maximum Points You Can Obtain from Cards](#p1423): chọn một phần bên trái và một phần bên phải, cùng tinh thần "chia ngân sách cho hai phía".
- [904. Fruit Into Baskets](#p0904): cửa sổ trượt với ràng buộc số loại trái cây.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Binary Search, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1004. Max Consecutive Ones III](#p1004) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p2134"></a>2134. Minimum Swaps to Group All 1's Together II

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2134-minimum-swaps-to-group-all-1s-together-ii/) · **[▶ Xem hoạt hình](../../medium/2134-minimum-swaps-to-group-all-1s-together-ii/animation.html)**

### Bài toán hỏi gì

Cho một mảng nhị phân **vòng tròn** (phần tử cuối kề phần tử đầu). Mỗi lần ta được đổi chỗ hai phần tử bất kỳ. Tìm số lần đổi chỗ ít nhất để mọi số 1 nằm liền nhau thành một khối (khối có thể vắt qua chỗ nối cuối - đầu).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSwaps(nums: int[]) → int`

```text
nums = [0, 1, 0, 1, 1, 0, 0]
→ 1

nums = [0, 1, 1, 1, 0, 0, 1, 1, 0]
→ 2

nums = [1, 1, 0, 0, 1]
→ 0
```

### Giải thích ví dụ

Mảng có ba số 1 ở chỉ số 1, 3, 4. Đổi chỗ phần tử ở chỉ số 1 và 2 thì được `[0, 0, 1, 1, 1, 0, 0]`, ba số 1 liền nhau. Ban đầu chúng chưa liền khối nên ít nhất phải đổi 1 lần.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `nums[i]` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí bắt đầu của khối kết quả, với mỗi vị trí đếm lại số 0 bên trong. Có `n` vị trí, mỗi lần đếm O(k), tổng O(n·k), có thể tới O(n²).
- **Câu hỏi then chốt 1:** khối kết quả dài bao nhiêu? Đúng bằng `k`, **tổng số chữ số 1**. Vậy kết quả là một cửa sổ vòng dài `k` nào đó.
- **Câu hỏi then chốt 2:** đã chọn cửa sổ thì cần bao nhiêu lần đổi? Mỗi số 0 trong cửa sổ phải đổi với một số 1 ở ngoài cửa sổ, và một lần đổi xử lý đúng một số 0. Vậy chi phí = **số 0 trong cửa sổ** = `k - (số 1 trong cửa sổ)`.
- Bài toán quy về: tìm cửa sổ vòng dài `k` có **nhiều số 1 nhất**. Đây là **cửa sổ trượt kích thước cố định**: dịch một bước thì chỉ có một phần tử vào, một phần tử ra.
- **Xử lý vòng:** dùng chỉ số `(start + k - 1) % n` cho phần tử đi vào, khỏi phải nhân đôi mảng.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định, như [643. Maximum Average Subarray I](#p0643).
- Chỉ số modulo để mô phỏng mảng vòng.
- Lập luận "một lần đổi sửa được một chỗ sai" để đếm số thao tác.

### Ý tưởng và sơ đồ

Ví dụ `[0,1,1,1,0,0,1,1,0]`: `k = 5`. Một vài trong chín cửa sổ vòng dài 5:

```mermaid
flowchart LR
    W0["start = 0<br/>0 1 1 1 0<br/>3 số 1"] --> W4["start = 4<br/>0 0 1 1 0<br/>2 số 1"]
    W4 --> W6["start = 6 (vắt vòng)<br/>1 1 0 0 1<br/>3 số 1"]
    W6 --> W8["start = 8 (vắt vòng)<br/>0 0 1 1 1<br/>3 số 1"]
    W8 --> B(["Tốt nhất 3 số 1<br/>đáp án 5 - 3 = 2"])
```

Mỗi bước trượt chỉ cần hai phép tính:

```mermaid
flowchart TD
    S["Cửa sổ [start-1, start+k-2] có ones số 1"] --> OUT["ones -= nums[start - 1]<br/>(phần tử rời cửa sổ)"]
    OUT --> IN["ones += nums[(start + k - 1) % n]<br/>(phần tử vào, có thể vắt vòng)"]
    IN --> MX["best = max(best, ones)"]
```

### Các bước giải

1. Đếm `k` = số chữ số 1. Nếu `k = 0`, trả về 0.
2. Đếm số 1 trong cửa sổ đầu tiên `nums[0..k-1]`, gán cho `ones` và `best`.
3. Với `start` từ 1 đến `n - 1`: trừ `nums[start - 1]`, cộng `nums[(start + k - 1) % n]`, cập nhật `best`.
4. Trả về `k - best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi vị trí bắt đầu xử lý O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi kết quả cuối có **độ dài xác định trước**, hãy nghĩ tới cửa sổ trượt kích thước cố định.
- Đếm số thao tác đổi chỗ: thường bằng số phần tử "sai chỗ" trong vùng đích.
- Mảng vòng: dùng `% n` hoặc nhân đôi mảng; `% n` tiết kiệm bộ nhớ.
- Trường hợp biên: không có số 1 nào, hoặc toàn số 1 (`k = n`, mọi cửa sổ là cả mảng, đáp án 0).

### Bài nâng cao gợi ý

- [1423. Maximum Points You Can Obtain from Cards](#p1423): lấy từ hai đầu tương đương với một cửa sổ cố định ở giữa, cùng tư duy "vòng".
- [1658. Minimum Operations to Reduce X to Zero](#p1658): đảo góc nhìn, tìm đoạn giữa dài nhất thay vì hai đầu.
- [918. Maximum Sum Circular Subarray](10-quy-hoach-dong.md#p0918): đoạn con trên mảng vòng nhưng độ dài không cố định.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt kích thước thay đổi trên mảng nhị phân.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p2156"></a>2156. Find Substring With Given Hash Value

**Độ khó:** Khó · **Tag:** String, Sliding Window, Rolling Hash, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/find-substring-with-given-hash-value/) · [Lời giải 4 ngôn ngữ](../../hard/2156-find-substring-with-given-hash-value/) · **[▶ Xem hoạt hình](../../hard/2156-find-substring-with-given-hash-value/animation.html)**

### Bài toán hỏi gì

Mỗi chữ cái có giá trị từ 1 (`a`) đến 26 (`z`). Hàm băm của một chuỗi độ dài `k` là tổng của giá trị ký tự thứ `j` nhân `power^j`, lấy dư cho `modulo`. Tìm chuỗi con độ dài `k` **đầu tiên** (vị trí nhỏ nhất) trong `s` có hàm băm bằng `hashValue`; đề đảm bảo luôn có đáp án.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subStrHash(s: string, power: int, modulo: int, k: int, hashValue: int) → string`

```text
s = "leetcode", power = 7, modulo = 20, k = 2, hashValue = 0
→ "ee"

s = "fbxzaad", power = 31, modulo = 100, k = 3, hashValue = 32
→ "fbx"

s = "abc", power = 2, modulo = 1000, k = 3, hashValue = 17
→ "abc"
```

### Giải thích ví dụ

Chữ `e` có giá trị 5 nên `"ee"` có hàm băm `(5 × 1 + 5 × 7) mod 20 = 40 mod 20 = 0`, đúng bằng `hashValue`. Chuỗi con đứng trước nó là `"le"` cho `(12 + 5 × 7) mod 20 = 7`, không khớp.

### Giới hạn

- `1 ≤ k ≤ s.length ≤ 2·10⁴`
- `1 ≤ power, modulo ≤ 10⁹`
- `0 ≤ hashValue < modulo`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- Dữ liệu được tạo sao cho luôn có đáp án

### Cách nghĩ

- **Ngây thơ:** tính lại hàm băm cho từng cửa sổ độ dài `k`: O(k) mỗi cửa sổ, tổng O(n·k), quá chậm khi cả hai cỡ 10^4 đến 2·10^4.
- **Băm cuộn (rolling hash):** khi cửa sổ trượt một bước, chỉ một ký tự vào và một ký tự ra; nếu cập nhật được trong O(1) thì tổng là O(n).
- **Cái bẫy:** ở đây ký tự **bên trái** có trọng số nhỏ nhất (`power^0`). Nếu trượt từ trái sang phải, ký tự bên trái rời đi và mọi ký tự còn lại phải **giảm** một bậc trọng số, tức là **chia** cho `power` theo modulo. Nhưng `modulo` không nhất thiết nguyên tố và `power` có thể không khả nghịch, nên phép chia không làm được.
- **Đổi chiều:** trượt từ **phải sang trái**. Khi cửa sổ lùi sang trái một bước:
  - mọi ký tự cũ tăng một bậc trọng số → **nhân** với `power` (luôn làm được);
  - ký tự mới ở đầu trái vào với trọng số `power^0 = 1`;
  - ký tự ở đầu phải rời đi, nó đang có trọng số `power^k` (sau khi nhân), ta trừ đi `val · power^k`.
- Vì duyệt từ phải sang, vị trí khớp **cuối cùng** ta gặp chính là vị trí **nhỏ nhất**, đúng là "chuỗi con đầu tiên" mà đề yêu cầu.

### Kiến thức cần có trước

- Số học modulo: `(a + b) mod m`, `(a · b) mod m`, và cách đưa số âm về `[0, m)`.
- Cửa sổ trượt độ dài cố định.
- Thuật toán Rabin-Karp cho bài tìm chuỗi con, như [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028).
- Tràn số: tích hai số cỡ 10^9 là 10^18, vừa `long` 64 bit nhưng vượt độ chính xác của `number` trong JS (cần `BigInt`).

### Ý tưởng và sơ đồ

Cập nhật khi cửa sổ lùi từ `[i+1, i+k]` về `[i, i+k-1]`:

```mermaid
flowchart LR
    A["h của cửa sổ [i+1, i+k]"] --> B["h · power<br/>(mọi trọng số tăng một bậc)"]
    B --> C["+ val(s[i])<br/>(ký tự mới, trọng số 1)"]
    C --> D["- val(s[i+k]) · power^k<br/>(ký tự rời khỏi đầu phải)"]
    D --> E["mod modulo, đưa về không âm"]
    E --> F(["h của cửa sổ [i, i+k-1]"])
```

Vì sao không trượt từ trái sang phải:

```mermaid
flowchart TD
    Q{"Chiều trượt?"} -- "Trái sang phải" --> L["Bỏ ký tự trọng số 1<br/>rồi phải chia cho power"]
    L --> X["Cần nghịch đảo modulo<br/>không tồn tại khi modulo bất kỳ"]
    Q -- "Phải sang trái" --> R["Chỉ cần nhân với power<br/>và trừ val · power^k"]
    R --> OK(["Luôn làm được, O(1) mỗi bước"])
```

### Các bước giải

1. Tính `pk = power^k mod modulo`.
2. Đặt `h = 0`, duyệt `i` từ `n - 1` về 0: `h = (h · power + val(s[i])) mod modulo`.
3. Nếu `i + k < n`, trừ `val(s[i+k]) · pk` rồi đưa `h` về `[0, modulo)`.
4. Khi cửa sổ `[i, i+k)` đã đủ (`i + k ≤ n`) và `h == hashValue`, ghi `best = i`.
5. Trả về `s[best : best + k]`.

### Độ phức tạp

- **Thời gian:** O(n + k): tính `pk` mất O(k) (hoặc O(log k) bằng luỹ thừa nhanh), mỗi bước trượt O(1).
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- Băm cuộn chỉ cần **nhân** nếu ta trượt theo chiều làm trọng số tăng; hãy chọn chiều trượt để tránh phép chia theo modulo.
- Khi duyệt ngược mà cần vị trí nhỏ nhất, cứ ghi đè mỗi lần khớp: lần ghi cuối là đáp án.
- Phép trừ theo modulo có thể ra số âm (đặc biệt trong C#, JS); luôn cộng thêm `modulo` rồi lấy dư lần nữa.
- Kiểm tra tràn số: `h · power` và `val · pk` đều có thể tới 10^18.

### Bài nâng cao gợi ý

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187): băm cuộn (hoặc mã hoá bit) cho các cửa sổ độ dài cố định.
- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044): băm cuộn kết hợp tìm kiếm nhị phân theo độ dài.
- [1316. Distinct Echo Substrings](04-xu-ly-chuoi.md#p1316): so sánh nhanh hai nửa chuỗi con bằng băm tiền tố.

### Bài liên quan (cùng tag)

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Function, Rolling Hash, Sliding Window, String)
- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044) (Hash Function, Rolling Hash, Sliding Window, String)
- [214. Shortest Palindrome](04-xu-ly-chuoi.md#p0214) (Hash Function, Rolling Hash, String)
- [718. Maximum Length of Repeated Subarray](#p0718) (Hash Function, Rolling Hash, Sliding Window)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Hash Function, Rolling Hash, String)
- [1316. Distinct Echo Substrings](04-xu-ly-chuoi.md#p1316) (Hash Function, Rolling Hash, String)

---

## <a id="p2200"></a>2200. Find All K-Distant Indices in an Array

**Độ khó:** Dễ · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/2200-find-all-k-distant-indices-in-an-array/) · **[▶ Xem hoạt hình](../../easy/2200-find-all-k-distant-indices-in-an-array/animation.html)**

### Bài toán hỏi gì

Trả về, theo thứ tự tăng dần, mọi chỉ số nằm cách một vị trí chứa giá trị `key` không quá `k` bước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findKDistantIndices(nums: int[], key: int, k: int) → int[]`

```text
nums = [3, 4, 9, 1, 3, 9, 5], key = 9, k = 1
→ [1, 2, 3, 4, 5, 6]

nums = [2, 2, 2, 2, 2], key = 2, k = 2
→ [0, 1, 2, 3, 4]

nums = [7], key = 7, k = 1
→ [0]
```

### Giải thích ví dụ

Số `9` nằm ở chỉ số 2 và 5. Trong phạm vi 1 bước, chỉ số 2 cho `1, 2, 3` và chỉ số 5 cho `4, 5, 6`. Chỉ số 0 cách chỗ gần nhất có số `9` hai bước nên bị loại.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ 1000`
- `key` là một số nguyên có trong mảng `nums`
- `1 ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi chỉ số `i`, quét mọi `j` để xem có `nums[j] == key` với `|i - j| ≤ k` không: O(n²). Với n ≤ 1000 vẫn qua, nhưng có cách gọn hơn.
- **Đổi góc nhìn:** thay vì hỏi "chỉ số `i` có gần một `key` nào không", hãy hỏi "mỗi `key` ở vị trí `j` **phủ** những chỉ số nào?". Câu trả lời là đoạn `[j - k, j + k]`, cắt theo biên mảng.
- Đáp án là **hợp của các đoạn**. Vì duyệt `j` từ trái sang phải nên các đoạn có đầu mút trái tăng dần, đúng là tình huống gộp khoảng đã sắp xếp như [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).
- Chỉ cần một con trỏ `next` = chỉ số nhỏ nhất chưa được thêm. Với mỗi đoạn, bắt đầu từ `max(next, j - k)` để không thêm trùng, rồi đẩy `next` qua cuối đoạn. Mỗi chỉ số được thêm nhiều nhất một lần và tự nhiên theo thứ tự tăng.

### Kiến thức cần có trước

- Duyệt mảng và cắt chỉ số theo biên bằng `max`/`min`.
- Gộp các khoảng đã sắp xếp, như [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 4, 9, 1, 3, 9, 5]`, `key = 9`, `k = 1`:

```mermaid
flowchart LR
    A["key ở j = 2<br/>đoạn [1, 3]<br/>thêm 1, 2, 3; next = 4"] --> B["key ở j = 5<br/>đoạn [4, 6]<br/>bắt đầu từ max(4, 4)<br/>thêm 4, 5, 6; next = 7"]
    B --> R(["[1, 2, 3, 4, 5, 6]"])
```

Khi hai đoạn chồng nhau, con trỏ `next` cắt bỏ phần đã thêm:

```mermaid
flowchart TD
    J["Gặp key ở j"] --> L["lo = max(next, j - k)<br/>hi = min(n - 1, j + k)"]
    L --> Q{"lo ≤ hi?"}
    Q -- "Có" --> A["Thêm lo..hi vào kết quả"]
    Q -- "Không" --> S["Không thêm gì"]
    A --> N["next = max(next, hi + 1)"]
    S --> N
```

### Các bước giải

1. `next = 0`, kết quả rỗng.
2. Với mỗi `j` có `nums[j] == key`: thêm mọi chỉ số từ `max(next, j - k)` tới `min(n - 1, j + k)`, rồi đặt `next` là vị trí ngay sau đoạn đó.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n): một lượt duyệt, mỗi chỉ số được thêm nhiều nhất một lần.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Đảo câu hỏi từ "điểm này có gần mục tiêu không" sang "mục tiêu phủ những điểm nào" thường biến O(n²) thành O(n).
- **Hợp các đoạn đã sắp xếp** chỉ cần một con trỏ "đã phủ tới đâu".
- Nhớ cắt đoạn theo biên `0` và `n - 1`; `k` có thể lớn hơn độ dài mảng.

### Bài nâng cao gợi ý

- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp các khoảng chồng nhau, mẫu tổng quát của bài này.
- [821. Shortest Distance to a Character](02-hai-con-tro.md#p0821): khoảng cách từ mỗi vị trí tới ký tự đích gần nhất, quét hai chiều.
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219): điều kiện "cách nhau không quá k" với cửa sổ trượt.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Two Pointers)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Two Pointers)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](02-hai-con-tro.md#p0026) (Array, Two Pointers)
- [27. Remove Element](02-hai-con-tro.md#p0027) (Array, Two Pointers)

---

## <a id="p2269"></a>2269. Find the K-Beauty of a Number

**Độ khó:** Dễ · **Tag:** Math, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-k-beauty-of-a-number/) · [Lời giải 4 ngôn ngữ](../../easy/2269-find-the-k-beauty-of-a-number/) · **[▶ Xem hoạt hình](../../easy/2269-find-the-k-beauty-of-a-number/animation.html)**

### Bài toán hỏi gì

Viết số `num` dưới dạng thập phân, xét mọi khối gồm `k` chữ số liên tiếp (đọc thành số nguyên, chấp nhận số 0 ở đầu) và đếm xem bao nhiêu khối là ước khác 0 của `num`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `divisorSubstrings(num: int, k: int) → int`

```text
num = 240, k = 2
→ 2

num = 430043, k = 2
→ 2

num = 7, k = 1
→ 1
```

### Giải thích ví dụ

Hai khối 2 chữ số của `240` là `24` và `40`. Vì `240 = 24 × 10 = 40 × 6`, cả hai đều là ước, kết quả là 2.

### Giới hạn

- `1 ≤ num ≤ 10⁹`
- `1 ≤ k ≤ num.length` (coi `num` là một chuỗi)

### Cách nghĩ

- Bài này nhỏ: `num` có tối đa 10 chữ số, nên chỉ có tối đa 10 khối. Cách trực tiếp đã đủ nhanh.
- Điều cần nhận ra là cấu trúc: "mọi khối `k` phần tử liên tiếp" chính là **cửa sổ trượt kích thước cố định**. Chuyển số thành chuỗi giúp lấy từng cửa sổ dễ dàng.
- Hai bẫy nhỏ: khối có thể bằng 0 (ví dụ `"00"`), phải bỏ qua để tránh chia cho 0; và khối có số 0 ở đầu như `"04"` vẫn hợp lệ, có giá trị 4.
- Nếu muốn tránh chuyển chuỗi, có thể tính giá trị cửa sổ bằng số học: bỏ chữ số đầu, nhân 10, cộng chữ số mới, đúng như kỹ thuật băm lăn. Với 10 chữ số thì không cần.

### Kiến thức cần có trước

- Chuyển số thành chuỗi và ngược lại.
- Phép chia lấy dư và điều kiện chia hết.
- Ý niệm cửa sổ trượt kích thước cố định.

### Ý tưởng và sơ đồ

Với `num = 240`, `k = 2`:

```mermaid
flowchart LR
    S["s = '240'"] --> W1["cửa sổ '24'<br/>240 % 24 = 0<br/>đếm = 1"]
    W1 --> W2["cửa sổ '40'<br/>240 % 40 = 0<br/>đếm = 2"]
    W2 --> R(["Trả về 2"])
```

Mỗi cửa sổ đi qua cùng một phép kiểm tra:

```mermaid
flowchart TD
    P["part = giá trị của s[i..i+k-1]"] --> Z{"part == 0?"}
    Z -- "Có" --> SKIP["bỏ qua"]
    Z -- "Không" --> D{"num % part == 0?"}
    D -- "Có" --> C["đếm + 1"]
    D -- "Không" --> SKIP
```

### Các bước giải

1. `s = str(num)`, `count = 0`.
2. Với mỗi `i` từ 0 đến `len(s) - k`: đọc `part = int(s[i:i+k])`.
3. Nếu `part != 0` và `num % part == 0` thì tăng `count`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(d · k) với `d` là số chữ số (tối đa 10), thực tế là hằng số.
- **Bộ nhớ:** O(d) cho chuỗi.

### Sau bài này bạn nên biết

- "Mọi đoạn liên tiếp độ dài `k`" là tín hiệu của cửa sổ trượt kích thước cố định.
- Luôn kiểm tra mẫu số bằng 0 trước khi chia hoặc lấy dư.
- Khi dữ liệu nhỏ, lời giải đơn giản và rõ ràng là lựa chọn tốt; hãy để dành kỹ thuật phức tạp cho dữ liệu lớn.

### Bài nâng cao gợi ý

- [643. Maximum Average Subarray I](#p0643): cửa sổ trượt kích thước cố định trên mảng, cập nhật tổng trong O(1).
- [1456. Maximum Number of Vowels in a Substring of Given Length](#p1456): cùng mẫu cửa sổ cố định trên chuỗi.
- [1461. Check If a String Contains All Binary Codes of Size K](04-xu-ly-chuoi.md#p1461): cửa sổ cố định kết hợp tính giá trị cửa sổ bằng phép dịch bit.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)

---

## <a id="p2271"></a>2271. Maximum White Tiles Covered by a Carpet

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/) · [Lời giải 4 ngôn ngữ](../../medium/2271-maximum-white-tiles-covered-by-a-carpet/) · **[▶ Xem hoạt hình](../../medium/2271-maximum-white-tiles-covered-by-a-carpet/animation.html)**

### Bài toán hỏi gì

Các ô trắng tạo thành những đoạn rời nhau trên trục số. Đặt một tấm thảm có độ dài cố định ở bất kỳ đâu; hỏi tấm thảm phủ được nhiều nhất bao nhiêu ô trắng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumWhiteTiles(tiles: int[][], carpetLen: int) → int`

```text
tiles = [[1, 5], [10, 11], [12, 18], [20, 25], [30, 32]]
carpetLen = 10
→ 9

tiles = [[10, 11], [1, 1]], carpetLen = 2
→ 2

tiles = [[1, 1]], carpetLen = 5
→ 1
```

### Giải thích ví dụ

Đặt thảm phủ từ ô 10 đến ô 19. Nó phủ trọn hai đoạn `[10, 11]` và `[12, 18]`, tức `2 + 7 = 9` ô trắng, chỉ có ô 19 không trắng. Muốn đủ 10 thì cần 10 ô trắng liền nhau, mà không có đoạn nào như vậy.

### Giới hạn

- `1 ≤ tiles.length ≤ 5·10⁴`
- `tiles[i].length = 2`
- `1 ≤ l_i ≤ r_i ≤ 10⁹`
- `1 ≤ carpetLen ≤ 10⁹`
- Các đoạn trong `tiles` không chồng lên nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí đặt thảm. Tọa độ lên tới 10^9 nên không thể duyệt từng vị trí.
- **Thu hẹp ứng viên:** có cần thử mọi vị trí không? Nếu thảm bắt đầu trong một khoảng trống, dịch nó sang phải tới đầu đoạn trắng kế tiếp: bên trái chỉ mất ô trống, bên phải chỉ có thể thêm ô trắng. Nếu thảm bắt đầu giữa một đoạn trắng, dịch sang trái về đầu đoạn đó: bên trái thêm ô trắng, bên phải mất tối đa từng ấy ô. Vậy **luôn có một lời giải tối ưu bắt đầu đúng ở đầu một đoạn trắng**: chỉ còn `n` ứng viên.
- **Tính nhanh mỗi ứng viên:** sắp xếp các đoạn. Thảm bắt đầu ở đầu đoạn `i` kết thúc tại `last = start_i + len - 1`. Các đoạn `i..j-1` nằm trọn trong thảm, đoạn `j` có thể bị cắt một phần.
- Khi chuyển sang đoạn `i + 1`, `last` chỉ tăng nên `j` chỉ tiến sang phải. Đó là **cửa sổ trượt hai con trỏ** với tổng chạy các đoạn được phủ trọn.

### Kiến thức cần có trước

- Sắp xếp các đoạn theo điểm đầu, như trong [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).
- Kỹ thuật hai con trỏ / cửa sổ trượt trên mảng đã sắp xếp.
- Lập luận "dịch nghiệm tối ưu" để giảm số ứng viên (một dạng lập luận tham lam).

### Ý tưởng và sơ đồ

Lập luận vì sao chỉ cần thử đầu các đoạn:

```mermaid
flowchart TD
    P["Một vị trí đặt thảm bất kỳ"] --> Q{"Điểm đầu thảm nằm ở đâu?"}
    Q -- "Trong khoảng trống" --> R1["Dịch phải tới đầu đoạn kế tiếp<br/>không mất ô trắng nào"]
    Q -- "Giữa một đoạn trắng" --> R2["Dịch trái về đầu đoạn đó<br/>thêm bao nhiêu thì mất tối đa bấy nhiêu"]
    Q -- "Đúng đầu một đoạn" --> OK(["Đã là ứng viên"])
    R1 --> OK
    R2 --> OK
```

Với các đoạn `[1,5] [10,11] [12,18] [20,25] [30,32]` và thảm dài 10:

```mermaid
flowchart LR
    A["i = 0: thảm [1, 10]<br/>trọn [1,5] = 5<br/>cắt [10,11]: 1<br/>tổng 6"] --> B["i = 1: thảm [10, 19]<br/>trọn [10,11], [12,18] = 9<br/>cắt [20,25]: 0<br/>tổng 9"]
    B --> C["i = 2: thảm [12, 21]<br/>trọn [12,18] = 7<br/>cắt [20,25]: 2<br/>tổng 9"]
    C --> D["i = 3, 4: không tốt hơn"]
    D --> R(["Trả về 9"])
```

Mỗi lần `i` tiến, ta trừ độ dài đoạn `i` khỏi tổng phủ trọn; `j` không bao giờ lùi.

### Các bước giải

1. Sắp xếp các đoạn theo điểm đầu.
2. Với mỗi `i`: tính `last = start_i + carpetLen - 1`; trong khi đoạn `j` kết thúc không quá `last`, cộng độ dài của nó vào `covered` và tăng `j`.
3. Ứng viên = `covered` + `max(0, last - start_j + 1)` nếu còn đoạn `j`. Cập nhật đáp án; nếu đạt `carpetLen` thì dừng sớm.
4. Bỏ đoạn `i` khỏi `covered` (nếu `j == i` thì đặt `j = i + 1`).

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần cửa sổ là O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Khi vị trí liên tục quá nhiều, hãy chứng minh rằng nghiệm tối ưu có thể "dịch" về một tập ứng viên rời rạc nhỏ.
- Hai con trỏ cùng chiều hoạt động được khi biên phải chỉ tăng theo biên trái.
- Chú ý trường hợp một đoạn dài hơn cả thảm: khi đó `j == i`, phần cắt chính là cả thảm.
- Cách khác: tổng tiền tố độ dài các đoạn và tìm kiếm nhị phân đoạn chứa `last`, cùng độ phức tạp.

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt có biên phải chỉ tiến, giữ một bất biến trong cửa sổ.
- [2379. Minimum Recolors to Get K Consecutive Black Blocks](#p2379): cửa sổ kích thước cố định trên dãy ô, phiên bản rời rạc đơn giản.
- [2555. Maximize Win From Two Segments](#p2555): hai đoạn có độ dài cố định thay vì một, kết hợp cửa sổ trượt với DP tiền tố.

### Bài liên quan (cùng tag)

- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window, Sorting)
- [3413. Maximum Coins From K Consecutive Bags](#p3413) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window, Sorting)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2389. Longest Subsequence With Limited Sum](08-tim-kiem-nhi-phan.md#p2389) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2528. Maximize the Minimum Powered City](08-tim-kiem-nhi-phan.md#p2528) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window)

---

## <a id="p2302"></a>2302. Count Subarrays With Score Less Than K

**Độ khó:** Khó · **Tag:** Array, Binary Search, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-score-less-than-k/) · [Lời giải 4 ngôn ngữ](../../hard/2302-count-subarrays-with-score-less-than-k/) · **[▶ Xem hoạt hình](../../hard/2302-count-subarrays-with-score-less-than-k/animation.html)**

### Bài toán hỏi gì

Cho mảng số nguyên dương `nums` và số `k`. "Điểm" của một mảng con liên tiếp bằng tổng các phần tử nhân với độ dài của nó. Đếm số mảng con khác rỗng có điểm nhỏ hơn hẳn `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countSubarrays(nums: int[], k: int) → int`

```text
nums = [2, 1, 4, 3, 5], k = 10
→ 6

nums = [1, 1, 1], k = 5
→ 5

nums = [5], k = 5
→ 0
```

### Giải thích ví dụ

Năm mảng con một phần tử có điểm `2, 1, 4, 3, 5`, đều nhỏ hơn 10. Mảng `[2, 1]` có điểm `3 × 2 = 6`, cũng đạt. `[1, 4]` có điểm `5 × 2 = 10`, không nhỏ hơn hẳn 10; các mảng con còn lại đều lớn hơn. Tổng cộng 6.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ 10¹⁵`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi cặp đầu–cuối, dùng tổng tiền tố để tính tổng O(1): vẫn O(n²) mảng con, quá chậm với n cỡ 10⁵.
- **Câu hỏi then chốt:** nếu kéo dài một mảng con thì điểm thay đổi thế nào? Vì mọi phần tử **dương**, thêm phần tử làm **cả tổng lẫn độ dài** đều tăng, nên điểm **chỉ tăng**. Ngược lại, bỏ bớt phần tử ở đầu thì điểm chỉ giảm.
- **Hệ quả của tính đơn điệu:** cố định đầu phải `right`, các đầu trái hợp lệ tạo thành một **đoạn liên tục** `[left, right]`. Khi `right` tăng, điểm của mọi mảng con đều tăng, nên `left` nhỏ nhất hợp lệ **không bao giờ lùi lại**. Đây chính là dấu hiệu của **cửa sổ trượt kích thước thay đổi**.
- **Cách đếm:** với mỗi `right`, sau khi thu hẹp cửa sổ cho đến khi hợp lệ, có đúng `right − left + 1` mảng con kết thúc tại `right` thỏa mãn (bắt đầu ở `left`, `left + 1`, ..., `right`). Cộng dồn lại là xong.
- **Cách khác:** với mỗi `right`, tìm nhị phân `left` trên tổng tiền tố (vì điểm đơn điệu). Được O(n log n), đúng nhưng cửa sổ trượt gọn hơn.
- **Tràn số:** điểm có thể tới cỡ 10¹⁵, phải dùng số nguyên 64 bit (trong JavaScript, số thực vẫn chính xác ở mức này).

### Kiến thức cần có trước

- Cửa sổ trượt với hai con trỏ, như [3. Longest Substring Without Repeating Characters](#p0003) hay [209. Minimum Size Subarray Sum](#p0209).
- Mẹo đếm "số mảng con kết thúc tại `right`" bằng độ dài cửa sổ.
- Tính đơn điệu khi mọi phần tử dương.

### Ý tưởng và sơ đồ

Vết chạy với `nums = [2, 1, 4, 3, 5]`, `k = 10`:

```mermaid
flowchart TD
    R0["right=0: cửa sổ [2], điểm 2·1=2<br/>đếm +1 → 1"] --> R1["right=1: [2,1], điểm 3·2=6<br/>đếm +2 → 3"]
    R1 --> R2["right=2: [2,1,4], điểm 21 ≥ 10<br/>bỏ 2: [1,4] điểm 10 ≥ 10<br/>bỏ 1: [4] điểm 4"]
    R2 --> R2b["đếm +1 → 4"]
    R2b --> R3["right=3: [4,3], điểm 14 ≥ 10<br/>bỏ 4: [3] điểm 3<br/>đếm +1 → 5"]
    R3 --> R4["right=4: [3,5], điểm 16 ≥ 10<br/>bỏ 3: [5] điểm 5<br/>đếm +1 → 6"]
    R4 --> E(["Kết quả 6"])
```

Vòng lặp tổng quát của cửa sổ trượt:

```mermaid
flowchart TD
    A["Thêm nums[right] vào total"] --> Q{"total · (right − left + 1) ≥ k?"}
    Q -- "Có" --> S["Bỏ nums[left], left = left + 1"] --> Q
    Q -- "Không" --> C["count += right − left + 1"]
    C --> N["right = right + 1"] --> A
```

### Các bước giải

1. Khởi tạo `left = 0`, `total = 0`, `count = 0`.
2. Với mỗi `right` từ trái sang phải: cộng `nums[right]` vào `total`.
3. Trong khi cửa sổ khác rỗng và `total · (right − left + 1) ≥ k`: trừ `nums[left]` khỏi `total`, tăng `left`.
4. Cộng `right − left + 1` vào `count` (bằng 0 nếu ngay cả phần tử đơn lẻ cũng không đạt).
5. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào cửa sổ một lần và ra tối đa một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đơn điệu là chìa khóa của cửa sổ trượt:** khi "mở rộng thì xấu đi, thu hẹp thì tốt lên", hai con trỏ cùng chiều cho lời giải O(n).
- Mẫu đếm "**số mảng con hợp lệ kết thúc tại `right` = độ dài cửa sổ**" xuất hiện rất thường xuyên.
- Nếu mảng có số âm hoặc số 0 làm mất tính đơn điệu, cửa sổ trượt có thể sai; khi đó nghĩ đến tổng tiền tố kèm cấu trúc dữ liệu.
- Luôn kiểm tra giới hạn để chọn kiểu dữ liệu: tích tổng × độ dài dễ vượt 32 bit.

### Bài nâng cao gợi ý

- [713. Subarray Product Less Than K](#p0713): cùng mẫu đếm mảng con với cửa sổ trượt, điều kiện là tích.
- [209. Minimum Size Subarray Sum](#p0209): cửa sổ trượt tìm độ dài nhỏ nhất thay vì đếm.
- [1248. Count Number of Nice Subarrays](#p1248): đếm mảng con bằng cửa sổ trượt kết hợp mẹo "nhiều nhất k trừ nhiều nhất k−1".
- [2444. Count Subarrays With Fixed Bounds](#p2444): đếm mảng con theo đầu phải với điều kiện phức tạp hơn.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Binary Search, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1004. Max Consecutive Ones III](#p1004) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p2379"></a>2379. Minimum Recolors to Get K Consecutive Black Blocks

**Độ khó:** Dễ · **Tag:** String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/) · [Lời giải 4 ngôn ngữ](../../easy/2379-minimum-recolors-to-get-k-consecutive-black-blocks/) · **[▶ Xem hoạt hình](../../easy/2379-minimum-recolors-to-get-k-consecutive-black-blocks/animation.html)**

### Bài toán hỏi gì

Có một dãy ô màu đen (`B`) và trắng (`W`). Hỏi cần sơn lại ít nhất bao nhiêu ô trắng thành đen để có `k` ô **liên tiếp** đều màu đen.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumRecolors(blocks: string, k: int) → int`

```text
blocks = "WBBWWBBWBW", k = 7
→ 3

blocks = "WBWBBBW", k = 2
→ 0

blocks = "W", k = 1
→ 1
```

### Giải thích ví dụ

Đoạn 7 ô đầu tiên `"WBBWWBB"` có 3 ô trắng, sơn cả 3 thành đen là đủ 7 ô đen liên tiếp. Các đoạn 7 ô khác có 3 hoặc 4 ô trắng nên không thể tốt hơn 3.

### Giới hạn

- `n = blocks.length`
- `1 ≤ n ≤ 100`
- `blocks[i]` là `'W'` hoặc `'B'`
- `1 ≤ k ≤ n`

### Cách nghĩ

- **Quan sát đầu tiên:** nếu đã chọn trước đoạn `k` ô cần làm đen, chi phí chính là **số ô trắng trong đoạn đó**, không hơn không kém. Vậy bài toán thành: tìm đoạn độ dài `k` có **ít ô trắng nhất**.
- **Ngây thơ:** với mỗi vị trí bắt đầu, đếm lại `k` ô: O(n·k).
- **Cửa sổ trượt cố định:** hai đoạn liền nhau chỉ khác nhau đúng hai ô: một ô **đi vào** bên phải, một ô **rời đi** bên trái. Cập nhật số ô trắng trong O(1) thay vì đếm lại.
- Đây là dạng **cửa sổ kích thước cố định**, đơn giản hơn cửa sổ co giãn: không cần con trỏ trái riêng, vì vị trí rời đi luôn là `i − k`.

### Kiến thức cần có trước

- Duyệt chuỗi và đếm.
- Ý tưởng cửa sổ trượt, như ở [3. Longest Substring Without Repeating Characters](#p0003) (cửa sổ co giãn) hoặc các bài cửa sổ độ dài cố định.

### Ý tưởng và sơ đồ

Ví dụ `blocks = "WBBWWBBWBW"`, `k = 7`:

```mermaid
flowchart LR
    W0["Cửa sổ 0..6<br/>WBBWWBB<br/>3 ô trắng"] --> W1["Cửa sổ 1..7<br/>vào W, ra W<br/>vẫn 3"]
    W1 --> W2["Cửa sổ 2..8<br/>vào B, ra B<br/>vẫn 3"]
    W2 --> W3["Cửa sổ 3..9<br/>vào W, ra B<br/>4"]
    W3 --> R(["Nhỏ nhất: 3"])
```

Mỗi bước trượt chỉ nhìn hai ô:

```mermaid
flowchart TD
    S["Bước i (i ≥ k)"] --> A{"blocks[i] là W?"}
    A -- "Có" --> A1["whites + 1"] --> B
    A -- "Không" --> B{"blocks[i − k] là W?"}
    B -- "Có" --> B1["whites − 1"] --> M
    B -- "Không" --> M["best = min(best, whites)"]
```

### Các bước giải

1. Đếm số ô trắng trong `k` ô đầu, gán cho `whites` và `best`.
2. Với `i` từ `k` đến `n − 1`: cộng 1 nếu `blocks[i]` trắng, trừ 1 nếu `blocks[i − k]` trắng.
3. Cập nhật `best = min(best, whites)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ô vào và ra cửa sổ đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi chi phí của một đoạn là **tổng/đếm** trên đoạn đó, hãy nghĩ ngay đến cửa sổ trượt hoặc tổng tiền tố.
- Cửa sổ cố định: phần tử rời đi luôn ở `i − k`; nhớ khởi tạo bằng `k` phần tử đầu trước khi trượt.
- Biến bài "ít thao tác nhất" thành "chọn đoạn tốt nhất" bằng cách nhận ra chi phí của mỗi lựa chọn là độc lập.

### Bài nâng cao gợi ý

- [643. Maximum Average Subarray I](#p0643): cửa sổ cố định, tính tổng thay vì đếm.
- [1456. Maximum Number of Vowels in a Substring of Given Length](#p1456): cùng khuôn, đếm nguyên âm trong cửa sổ.
- [1004. Max Consecutive Ones III](#p1004): phiên bản ngược: cho số lần sửa tối đa, tìm đoạn dài nhất, cần cửa sổ co giãn.
- [2269. Find the K-Beauty of a Number](#p2269): cửa sổ cố định trên các chữ số.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Sliding Window, String)

---

## <a id="p2398"></a>2398. Maximum Number of Robots Within Budget

**Độ khó:** Khó · **Tag:** Array, Binary Search, Queue, Sliding Window, Heap (Priority Queue), Prefix Sum, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-robots-within-budget/) · [Lời giải 4 ngôn ngữ](../../hard/2398-maximum-number-of-robots-within-budget/) · **[▶ Xem hoạt hình](../../hard/2398-maximum-number-of-robots-within-budget/animation.html)**

### Bài toán hỏi gì

Mỗi robot có thời gian sạc và chi phí chạy. Chạy một nhóm `k` robot **liên tiếp** tốn: thời gian sạc **lớn nhất** trong nhóm cộng `k` nhân **tổng** chi phí chạy của nhóm. Tìm `k` lớn nhất sao cho có một nhóm liên tiếp với chi phí không vượt ngân sách (trả về 0 nếu không có).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumRobots(chargeTimes: int[], runningCosts: int[], budget: int) → int`

```text
chargeTimes = [3, 6, 1, 3, 4]
runningCosts = [2, 1, 3, 4, 5]
budget = 25
→ 3

chargeTimes = [11, 12, 19], runningCosts = [10, 8, 7], budget = 19
→ 0

chargeTimes = [5], runningCosts = [5], budget = 10
→ 1
```

### Giải thích ví dụ

Ba robot đầu tốn `max(3, 6, 1) + 3 * (2 + 1 + 3) = 6 + 18 = 24`, không vượt ngân sách 25. Nhóm 4 robot thì quá đắt: bốn robot đầu tốn `6 + 4 * 10 = 46`, bốn robot cuối tốn `6 + 4 * 13 = 58`. Vậy `k` lớn nhất là 3.

### Giới hạn

- `chargeTimes.length = runningCosts.length = n`
- `1 ≤ n ≤ 5·10⁴`
- `1 ≤ chargeTimes[i], runningCosts[i] ≤ 10⁵`
- `1 ≤ budget ≤ 10¹⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[l, r]`, tính max và tổng: O(n²) đoạn (dùng tổng tiền tố và cập nhật max dần), với `n = 5·10⁴` là khoảng 10⁹ phép tính. Quá chậm.
- **Quan sát đơn điệu:** khi mở rộng đoạn, cả ba thành phần đều **không giảm**: max chỉ có thể tăng, `k` tăng, tổng tăng (mọi giá trị dương). Vậy nếu một đoạn đã vượt ngân sách, **mọi đoạn chứa nó** cũng vượt. Đây là điều kiện để dùng **cửa sổ trượt hai con trỏ**: mở rộng bên phải, khi vượt thì thu hẹp bên trái.
- **Khó khăn còn lại:** duy trì **max của cửa sổ** khi cả hai đầu đều di chuyển. Tổng thì dễ (cộng vào, trừ ra), nhưng max thì không "trừ ra" được.
- **Hàng đợi hai đầu đơn điệu (monotonic deque):** lưu các chỉ số có thời gian sạc **giảm dần** từ đầu tới cuối. Khi thêm robot mới, bỏ khỏi đuôi mọi robot có sạc `≤` robot mới: chúng đứng trước và yếu hơn nên **không bao giờ** còn là max. Đầu deque luôn là max hiện tại; khi `left` vượt qua chỉ số ở đầu thì bỏ nó đi.
- **Cách khác:** tìm kiếm nhị phân trên `k` (nếu `k` khả thi thì `k − 1` cũng khả thi), mỗi lần kiểm tra bằng cửa sổ cố định + deque: O(n log n). Cửa sổ trượt co giãn gọn hơn và đạt O(n).

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ với điều kiện đơn điệu.
- Hàng đợi đơn điệu tìm max cửa sổ: [239. Sliding Window Maximum](#p0239).
- Tràn số: chi phí có thể tới khoảng 2,5·10¹⁴, cần `long` trong C#.

### Ý tưởng và sơ đồ

Ví dụ `chargeTimes = [3, 6, 1, 3, 4]`, `runningCosts = [2, 1, 3, 4, 5]`, `budget = 25`:

```mermaid
flowchart TD
    A["r = 0: cửa sổ [0,0]<br/>max 3 + 1·2 = 5 ≤ 25"] --> B["r = 1: [0,1]<br/>max 6 + 2·3 = 12"]
    B --> C["r = 2: [0,2]<br/>max 6 + 3·6 = 24 → dài 3"]
    C --> D["r = 3: [0,3]<br/>6 + 4·10 = 46 > 25"]
    D --> E["Thu hẹp: [1,3] 6 + 3·8 = 30<br/>[2,3] 3 + 2·7 = 17"]
    E --> F["r = 4: [2,4]<br/>4 + 3·12 = 40 > 25 → [3,4] 4 + 2·9 = 22"]
    F --> R(["Đáp án: 3"])
```

Cách deque giữ max khi thêm phần tử mới và khi thu hẹp trái:

```mermaid
flowchart TD
    N["Thêm chỉ số right"] --> Q{"Đuôi deque có sạc ≤ sạc[right]?"}
    Q -- "Có" --> P["Bỏ đuôi"] --> Q
    Q -- "Không" --> U["Đẩy right vào đuôi<br/>runSum += cost[right]"]
    U --> C{"sạc[đầu] + k·runSum > budget?"}
    C -- "Có" --> L["Nếu đầu = left thì bỏ đầu<br/>runSum −= cost[left], left++"] --> C
    C -- "Không" --> B(["best = max(best, k)"])
```

### Các bước giải

1. Khởi tạo `left = 0`, deque rỗng, `runSum = 0`, `best = 0`.
2. Với mỗi `right`: bỏ khỏi đuôi deque các chỉ số có sạc `≤ chargeTimes[right]`, đẩy `right` vào, cộng `runningCosts[right]` vào `runSum`.
3. Trong khi `chargeTimes[đầu deque] + (right − left + 1) · runSum > budget`: nếu đầu deque là `left` thì bỏ nó, trừ `runningCosts[left]`, tăng `left`.
4. Cập nhật `best = max(best, right − left + 1)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào và ra khỏi deque, vào và ra khỏi cửa sổ tối đa một lần.
- **Bộ nhớ:** O(n) cho deque.

### Sau bài này bạn nên biết

- Cửa sổ trượt áp dụng được khi **chi phí đơn điệu theo việc mở rộng**; hãy kiểm tra từng thành phần của công thức chi phí.
- **Max/min của cửa sổ trượt** → hàng đợi đơn điệu, O(1) khấu hao mỗi bước. Lưu **chỉ số**, không lưu giá trị, để biết khi nào phần tử rời cửa sổ.
- Vòng `while` thu hẹp phải kiểm tra deque khác rỗng; khi cửa sổ rỗng (`left = right + 1`) chi phí bằng 0 nên điều kiện tự dừng.
- Trong JS, cài deque bằng mảng và hai chỉ số `head`, `tail` thay vì `shift()` (O(n) mỗi lần).
- Kết hợp được: đơn điệu theo `k` cũng cho phép **tìm kiếm nhị phân trên đáp án**.

### Bài nâng cao gợi ý

- [239. Sliding Window Maximum](#p0239): bài gốc của hàng đợi đơn điệu với cửa sổ cố định.
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438): cửa sổ co giãn với hai deque cho max và min.
- [862. Shortest Subarray with Sum at Least K](#p0862): deque đơn điệu trên tổng tiền tố, khi có số âm.
- [2302. Count Subarrays With Score Less Than K](#p2302): cửa sổ trượt với chi phí "độ dài × tổng" tương tự.

### Bài liên quan (cùng tag)

- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Binary Search, Heap (Priority Queue), Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [3956. Maximum Sum of M Non-Overlapping Subarrays I](10-quy-hoach-dong.md#p3956) (Array, Binary Search, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [3957. Maximum Sum of M Non-Overlapping Subarrays II](10-quy-hoach-dong.md#p3957) (Array, Binary Search, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)

---

## <a id="p2401"></a>2401. Longest Nice Subarray

**Độ khó:** Trung bình · **Tag:** Array, Bit Manipulation, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-nice-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/2401-longest-nice-subarray/) · **[▶ Xem hoạt hình](../../medium/2401-longest-nice-subarray/animation.html)**

### Bài toán hỏi gì

Tìm đoạn con liên tiếp dài nhất của mảng sao cho **mọi cặp** phần tử trong đoạn có phép AND bằng 0, tức là không có bit nào bật ở hai phần tử khác nhau trong cùng đoạn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestNiceSubarray(nums: int[]) → int`

```text
nums = [1, 3, 8, 48, 10]
→ 3

nums = [3, 1, 5, 11, 13]
→ 1

nums = [7]
→ 1
```

### Giải thích ví dụ

Đoạn `[3, 8, 48]` có `3 AND 8 = 0`, `3 AND 48 = 0` và `8 AND 48 = 0`, nên độ dài 3 là hợp lệ. Không kéo dài thêm được: sang trái thì `1 AND 3 = 1`, sang phải thì `8 AND 10 = 8`, đều khác 0.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[l, r]` và kiểm tra mọi cặp bên trong: O(n³), hoặc O(n²) nếu kiểm tra tăng dần. Quá chậm với n = 10⁵.
- **Đổi góc nhìn từ "cặp" sang "tập bit":** điều kiện "mọi cặp AND bằng 0" nghĩa là các phần tử trong đoạn chiếm những **tập bit rời nhau**. Khi các tập rời nhau, phép OR của cả đoạn cho biết chính xác những bit nào đã bị chiếm. Một phần tử mới `x` thêm được vào đoạn khi và chỉ khi `used & x == 0`. Câu hỏi về O(k) cặp biến thành **một phép AND**.
- **Tính đơn điệu:** nếu một đoạn là "đẹp" thì mọi đoạn con của nó cũng đẹp. Đây chính là dấu hiệu của **cửa sổ trượt**: mở rộng bên phải, khi vi phạm thì co bên trái.
- **Gỡ phần tử ra khỏi OR thế nào?** Thông thường OR không đảo ngược được (không biết bit nào còn do phần tử khác bật). Nhưng ở đây các bit **rời nhau**, nên bit của `nums[left]` chỉ thuộc về nó: dùng XOR (hoặc `used & ~nums[left]`) là gỡ sạch.
- Thêm một nhận xét thú vị: mỗi bit chỉ thuộc tối đa một phần tử (trừ số 0), nên một cửa sổ đẹp gồm các số khác 0 dài không quá 30. Điều này không cần cho thuật toán nhưng giúp ta tin rằng vòng `while` co cửa sổ không tốn kém.

### Kiến thức cần có trước

- Phép toán bit AND, OR, XOR và cách nhìn một số như một tập bit.
- Cửa sổ trượt hai con trỏ, như ở [3. Longest Substring Without Repeating Characters](#p0003).

### Ý tưởng và sơ đồ

Theo dõi `used` (OR của cửa sổ) với `nums = [1, 3, 8, 48, 10]` (nhị phân: 1 = 000001, 3 = 000011, 8 = 001000, 48 = 110000, 10 = 001010):

```mermaid
flowchart TD
    A["r = 0, x = 1<br/>used = 000001, cửa sổ [1]"] --> B["r = 1, x = 3<br/>3 & used ≠ 0 → bỏ 1<br/>used = 000011, cửa sổ [3]"]
    B --> C["r = 2, x = 8: rời nhau<br/>used = 001011, cửa sổ [3, 8]"]
    C --> D["r = 3, x = 48: rời nhau<br/>used = 111011, dài 3"]
    D --> E["r = 4, x = 10 trùng bit với 3 và 8<br/>bỏ 3, rồi bỏ 8<br/>cửa sổ [48, 10]"]
    E --> R(["Đáp án 3"])
```

Quy tắc ở mỗi bước:

```mermaid
flowchart LR
    X["Phần tử mới x"] --> Q{"used & x == 0?"}
    Q -- "Không" --> S["used ^= nums[left]<br/>left++"] --> Q
    Q -- "Có" --> ADD["used |= x<br/>cập nhật độ dài tốt nhất"]
```

### Các bước giải

1. Khởi tạo `used = 0`, `left = 0`, `best = 0`.
2. Duyệt `right` từ trái sang phải với `x = nums[right]`.
3. Trong khi `used & x != 0`: XOR `nums[left]` ra khỏi `used`, tăng `left`.
4. `used |= x`, cập nhật `best = max(best, right - left + 1)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử vào và ra cửa sổ đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Điều kiện "từng cặp rời nhau" thường gom được thành một **trạng thái tổng hợp** (ở đây là OR) để kiểm tra một phần tử mới trong O(1).
- OR thường **không gỡ ra được**; chỉ gỡ được bằng XOR khi chắc chắn các bit rời nhau. Nếu không rời nhau, phải đếm số lần xuất hiện của từng bit (xem [2411. Smallest Subarrays With Maximum Bitwise OR](05-toan-va-bit.md#p2411)).
- Cửa sổ trượt dùng được khi tính chất "tốt" **đóng với đoạn con**.

### Bài nâng cao gợi ý

- [3. Longest Substring Without Repeating Characters](#p0003): cùng khung cửa sổ trượt, điều kiện "không lặp ký tự" thay cho "không trùng bit".
- [1695. Maximum Erasure Value](#p1695): cửa sổ trượt với các phần tử khác nhau, tối đa hóa tổng thay vì độ dài.
- [2411. Smallest Subarrays With Maximum Bitwise OR](05-toan-va-bit.md#p2411): làm việc với OR khi bit có thể trùng, theo dõi vị trí gần nhất của từng bit.
- [2275. Largest Combination With Bitwise AND Greater Than Zero](05-toan-va-bit.md#p2275): một bài khác suy nghĩ theo từng bit độc lập.

### Bài liên quan (cùng tag)

- [995. Minimum Number of K Consecutive Bit Flips](#p0995) (Array, Bit Manipulation, Sliding Window)
- [2411. Smallest Subarrays With Maximum Bitwise OR](05-toan-va-bit.md#p2411) (Array, Bit Manipulation, Sliding Window)
- [2932. Maximum Strong Pair XOR I](05-toan-va-bit.md#p2932) (Array, Bit Manipulation, Sliding Window)
- [2935. Maximum Strong Pair XOR II](16-cay-tien-to-trie.md#p2935) (Array, Bit Manipulation, Sliding Window)
- [3095. Shortest Subarray With OR at Least K I](#p3095) (Array, Bit Manipulation, Sliding Window)
- [3097. Shortest Subarray With OR at Least K II](#p3097) (Array, Bit Manipulation, Sliding Window)

---

## <a id="p2444"></a>2444. Count Subarrays With Fixed Bounds

**Độ khó:** Khó · **Tag:** Array, Queue, Sliding Window, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-fixed-bounds/) · [Lời giải 4 ngôn ngữ](../../hard/2444-count-subarrays-with-fixed-bounds/) · **[▶ Xem hoạt hình](../../hard/2444-count-subarrays-with-fixed-bounds/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con liên tiếp có giá trị nhỏ nhất **đúng bằng** `minK` và giá trị lớn nhất **đúng bằng** `maxK`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countSubarrays(nums: int[], minK: int, maxK: int) → int`

```text
nums = [1, 3, 5, 2, 7, 5], minK = 1, maxK = 5
→ 2

nums = [1, 1, 1, 1], minK = 1, maxK = 1
→ 10

nums = [2, 3, 4], minK = 1, maxK = 5
→ 0
```

### Giải thích ví dụ

Hai mảng con thỏa là `[1, 3, 5]` và `[1, 3, 5, 2]`, đều có nhỏ nhất là 1 và lớn nhất là 5. Mảng con phải chứa số 1 ở đầu, và không thể kéo tới số 7 vì khi đó giá trị lớn nhất vượt quá 5.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i], minK, maxK ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi cặp đầu–cuối và theo dõi min, max khi mở rộng: O(n²). Với n tới 10⁵ là quá chậm.
- **Cố định đầu phải `i`, hỏi: những đầu trái `l` nào hợp lệ?** Ba điều kiện quyết định:
  1. Đoạn `[l, i]` không được chứa phần tử nào nằm ngoài `[minK, maxK]`. Gọi `bad` là chỉ số gần nhất của phần tử "xấu" như vậy: cần `l > bad`.
  2. Đoạn phải chứa ít nhất một `minK`: cần `l ≤ lastMin` (vị trí gần nhất của `minK`).
  3. Đoạn phải chứa ít nhất một `maxK`: cần `l ≤ lastMax`.
- Vậy các đầu trái hợp lệ là `bad + 1, ..., min(lastMin, lastMax)`, tổng cộng **`max(0, min(lastMin, lastMax) − bad)`** cách. Chỉ cần ba biến chỉ số, cập nhật khi duyệt một lượt.
- Bài được gắn thẻ "hàng đợi đơn điệu", nhưng ở đây min và max là **giá trị cố định**, nên không cần cửa sổ trượt hay hàng đợi: chỉ cần nhớ **lần gặp gần nhất**.
- Khi `minK == maxK`, một phần tử cập nhật cả hai chỉ số, công thức vẫn đúng.

### Kiến thức cần có trước

- Kỹ thuật "cố định đầu phải, đếm số đầu trái hợp lệ" để đếm mảng con.
- Ghi nhớ chỉ số gần nhất của một loại phần tử.
- Mảng con có giới hạn trên, như [795. Number of Subarrays with Bounded Maximum](02-hai-con-tro.md#p0795).

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 5, 2, 7, 5]`, `minK = 1`, `maxK = 5`:

```mermaid
flowchart LR
    I0["i=0, x=1<br/>lastMin=0, lastMax=−1<br/>+0"] --> I1["i=1, x=3<br/>+0"]
    I1 --> I2["i=2, x=5<br/>lastMax=2<br/>min(0,2) − (−1) = 1"]
    I2 --> I3["i=3, x=2<br/>vẫn +1"]
    I3 --> I4["i=4, x=7 xấu<br/>bad=4, +0"]
    I4 --> I5["i=5, x=5<br/>lastMax=5, lastMin=0 < bad<br/>+0"]
    I5 --> R(["Tổng = 2"])
```

Vị trí tương đối của ba chỉ số với một đầu phải `i`:

```mermaid
flowchart LR
    B["bad<br/>phần tử xấu gần nhất"] --> L["các đầu trái hợp lệ<br/>bad+1 … min(lastMin, lastMax)"]
    L --> M["min(lastMin, lastMax)<br/>cả minK và maxK còn trong đoạn"]
    M --> I["i<br/>đầu phải"]
```

### Các bước giải

1. Đặt `bad = lastMin = lastMax = −1`, `count = 0` (64-bit).
2. Với mỗi chỉ số `i`, giá trị `x`:
   - nếu `x < minK` hoặc `x > maxK` thì `bad = i`;
   - nếu `x == minK` thì `lastMin = i`; nếu `x == maxK` thì `lastMax = i`;
   - cộng `max(0, min(lastMin, lastMax) − bad)` vào `count`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu đếm mảng con: **cố định đầu phải, đếm đầu trái**; số đầu trái thường là hiệu của hai chỉ số.
- Khi ràng buộc là "phải chứa phần tử X", hãy nhớ **vị trí gần nhất** của X.
- Kết quả có thể tới khoảng 5·10⁹: dùng `long` trong C#.
- Đừng để thẻ của đề dẫn dắt: hàng đợi đơn điệu chỉ cần khi min/max thay đổi theo cửa sổ.

### Bài nâng cao gợi ý

- [795. Number of Subarrays with Bounded Maximum](02-hai-con-tro.md#p0795): đếm mảng con có max trong một khoảng, cùng kỹ thuật chỉ số gần nhất.
- [992. Subarrays with K Different Integers](#p0992): đếm mảng con "đúng bằng" bằng hiệu của hai lần đếm "nhiều nhất".
- [2762. Continuous Subarrays](#p2762): min và max thay đổi theo cửa sổ, cần hàng đợi đơn điệu thật sự.
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438): cửa sổ trượt với hai hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [239. Sliding Window Maximum](#p0239) (Array, Monotonic Queue, Queue, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Monotonic Queue, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Monotonic Queue, Queue, Sliding Window)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438) (Array, Monotonic Queue, Queue, Sliding Window)
- [1499. Max Value of Equation](#p1499) (Array, Monotonic Queue, Queue, Sliding Window)
- [2398. Maximum Number of Robots Within Budget](#p2398) (Array, Monotonic Queue, Queue, Sliding Window)

---

## <a id="p2461"></a>2461. Maximum Sum of Distinct Subarrays With Length K

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/) · [Lời giải 4 ngôn ngữ](../../medium/2461-maximum-sum-of-distinct-subarrays-with-length-k/) · **[▶ Xem hoạt hình](../../medium/2461-maximum-sum-of-distinct-subarrays-with-length-k/animation.html)**

### Bài toán hỏi gì

Trong các đoạn con liên tiếp dài đúng `k` phần tử mà **mọi giá trị đều khác nhau**, tìm tổng lớn nhất. Nếu không có đoạn nào như vậy thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumSubarraySum(nums: int[], k: int) → int`

```text
nums = [1, 5, 4, 2, 9, 9, 9], k = 3
→ 15

nums = [4, 4, 4], k = 3
→ 0

nums = [7], k = 1
→ 7
```

### Giải thích ví dụ

Ba đoạn dài 3 có giá trị khác nhau hết là `[1, 5, 4]` tổng 10, `[5, 4, 2]` tổng 11 và `[4, 2, 9]` tổng 15. Hai đoạn `[2, 9, 9]` và `[9, 9, 9]` có tổng lớn hơn nhưng bị lặp số 9 nên không được tính.

### Giới hạn

- `1 ≤ k ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu, lấy `k` phần tử, kiểm tra trùng bằng tập hợp và tính tổng: O(n·k), tới 10¹⁰ khi n = k = 10⁵.
- **Quan sát:** hai đoạn liên tiếp dài `k` chỉ khác nhau **một phần tử ở đầu và một ở cuối**. Vậy không cần tính lại từ đầu: cộng phần tử mới vào, trừ phần tử cũ ra. Đây là **cửa sổ trượt kích thước cố định**.
- **Câu hỏi then chốt:** làm sao biết cửa sổ có toàn giá trị khác nhau trong O(1)? Giữ một bảng đếm `giá trị → số lần xuất hiện trong cửa sổ`, và **xóa khóa khi số đếm về 0**. Khi đó số khóa trong bảng = số giá trị khác nhau. Cửa sổ dài `k` hợp lệ khi và chỉ khi bảng có đúng `k` khóa.
- Cách này tránh được việc đếm "số phần tử trùng" phức tạp: chỉ cần so kích thước bảng với `k`.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định: [643. Maximum Average Subarray I](#p0643).
- Bảng đếm tần suất và thao tác xóa khóa.
- Số nguyên 64 bit: tổng có thể tới 10⁵ · 10⁵ = 10¹⁰, vượt `int` 32 bit.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 5, 4, 2, 9, 9, 9]`, `k = 3`:

```mermaid
flowchart LR
    W1["[1, 5, 4]<br/>3 khóa, tổng 10"] --> W2["[5, 4, 2]<br/>3 khóa, tổng 11"]
    W2 --> W3["[4, 2, 9]<br/>3 khóa, tổng 15"]
    W3 --> W4["[2, 9, 9]<br/>2 khóa: bỏ qua"]
    W4 --> W5["[9, 9, 9]<br/>1 khóa: bỏ qua"]
    W5 --> R(["Đáp án 15"])
```

Mỗi bước trượt:

```mermaid
flowchart TD
    A["Thêm nums[i]:<br/>count[x] += 1, sum += x"] --> B{"i ≥ k?"}
    B -- "Có" --> C["Bỏ nums[i − k]:<br/>count[y] −= 1, xóa khóa nếu về 0<br/>sum −= y"]
    B -- "Không" --> D{"Cửa sổ đủ k và<br/>số khóa = k?"}
    C --> D
    D -- "Có" --> E["best = max(best, sum)"]
    D -- "Không" --> F["Sang i tiếp theo"]
    E --> F
```

### Các bước giải

1. Khởi tạo bảng đếm rỗng, `sum = 0`, `best = 0`.
2. Với mỗi chỉ số `i`: thêm `nums[i]` vào bảng và vào `sum`.
3. Nếu `i ≥ k`: bớt `nums[i − k]` khỏi `sum` và bảng, xóa khóa khi số đếm về 0.
4. Nếu `i ≥ k − 1` và bảng có đúng `k` khóa: cập nhật `best`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi phần tử được thêm và bớt đúng một lần.
- **Bộ nhớ:** O(k) cho bảng đếm.

### Sau bài này bạn nên biết

- Cửa sổ cố định: **thêm một, bớt một**, cập nhật thông tin tổng hợp trong O(1).
- "Số giá trị khác nhau trong cửa sổ" = **số khóa của bảng đếm**, miễn là luôn xóa khóa có số đếm 0.
- Đáp án mặc định 0 khi không có cửa sổ hợp lệ; vì các giá trị dương nên 0 không bao giờ lấn át một tổng thật.
- Dùng `long` cho tổng trong C# (và Java) để tránh tràn số.

### Bài nâng cao gợi ý

- [3. Longest Substring Without Repeating Characters](#p0003): cửa sổ **co giãn** không chứa ký tự lặp, cùng ý tưởng theo dõi trùng lặp.
- [1695. Maximum Erasure Value](#p1695): tổng lớn nhất của đoạn con có giá trị khác nhau, nhưng độ dài tùy ý.
- [2841. Maximum Sum of Almost Unique Subarray](#p2841): cửa sổ dài `k` cần ít nhất `m` giá trị khác nhau, tổng quát hóa trực tiếp bài này.

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)

---

## <a id="p2516"></a>2516. Take K of Each Character From Left and Right

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/) · [Lời giải 4 ngôn ngữ](../../medium/2516-take-k-of-each-character-from-left-and-right/) · **[▶ Xem hoạt hình](../../medium/2516-take-k-of-each-character-from-left-and-right/animation.html)**

### Bài toán hỏi gì

Có một chuỗi chỉ gồm ba chữ `a`, `b`, `c`. Mỗi phút ta được lấy đi một ký tự ở **đầu trái hoặc đầu phải** của chuỗi. Hỏi cần ít nhất bao nhiêu phút để trong tay có ít nhất `k` chữ mỗi loại; nếu lấy hết cả chuỗi vẫn không đủ thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `takeCharacters(s: string, k: int) → int`

```text
s = "aabaaaacaabc", k = 2
→ 8

s = "a", k = 1
→ -1

s = "abc", k = 0
→ 0
```

### Giải thích ví dụ

Chuỗi chỉ có hai chữ `b` và hai chữ `c` nên phải lấy hết cả bốn chữ này. Lấy 3 ký tự bên trái `"aab"` và 5 ký tự bên phải `"caabc"` là đủ, tổng 8 phút. Phần bỏ lại là `"aaaa"`, đoạn dài nhất không chứa `b` hay `c`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm các chữ cái `'a'`, `'b'` và `'c'`
- `0 ≤ k ≤ s.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia "lấy `i` ký tự bên trái, `j` ký tự bên phải", đếm xem đủ chưa. Có O(n²) cặp `(i, j)`, quá chậm với chuỗi dài 10^5.
- **Cải tiến nửa vời:** cố định số ký tự lấy bên trái, rồi tìm số ký tự bên phải ít nhất bằng hai con trỏ. Làm được, nhưng hai đầu cùng biến đổi khiến lập luận rối.
- **Quan sát then chốt: đổi góc nhìn sang phần còn lại.** Lấy từ hai đầu thì phần **không bị lấy** luôn là một **đoạn liên tiếp ở giữa**. Thay vì chọn tiền tố và hậu tố, ta chọn đoạn giữa để giữ lại.
- Đoạn giữa hợp lệ khi phần bên ngoài còn đủ `k` mỗi chữ, tức trong đoạn có **không quá `total[c] - k`** chữ `c`. Muốn lấy ít phút nhất ⇔ muốn đoạn giữa **dài nhất**.
- "Đoạn liên tiếp dài nhất thỏa giới hạn số lần xuất hiện" là bài **cửa sổ trượt** kinh điển: nới phải, khi vi phạm thì co trái. Điều kiện có tính đơn điệu (co cửa sổ chỉ làm số đếm giảm), nên cửa sổ trượt đúng.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ: [3. Longest Substring Without Repeating Characters](#p0003), [76. Minimum Window Substring](#p0076).
- Đếm tần suất ký tự bằng mảng nhỏ.
- Kỹ thuật "lấy phần bù": tối ưu phần bị lấy bằng cách tối ưu phần còn lại.

### Ý tưởng và sơ đồ

Phần bị lấy và phần còn lại bù trừ nhau:

```mermaid
flowchart LR
    L["Lấy từ trái<br/>(tiền tố)"] --- M["Đoạn giữa giữ lại<br/>mỗi chữ c ≤ total[c] - k"] --- R["Lấy từ phải<br/>(hậu tố)"]
    M --> A(["Đáp án = n - độ dài đoạn giữa dài nhất"])
```

Vòng lặp cửa sổ trượt cho mỗi vị trí `right`:

```mermaid
flowchart TD
    S["Thêm s[right] vào cửa sổ"] --> Q{"Số chữ s[right] trong cửa sổ<br/>vượt total - k?"}
    Q -- "Có" --> SH["Bỏ s[left] ra, left tăng 1"] --> Q
    Q -- "Không" --> U["best = max(best, right - left + 1)"]
    U --> N["right tăng 1"] --> S
```

Ví dụ `s = "ccbaab"`, `k = 1`: mỗi chữ xuất hiện 2 lần, nên đoạn giữa chứa tối đa 1 chữ mỗi loại. Đoạn dài nhất là `"cba"` (độ dài 3), vậy cần `6 - 3 = 3` phút.

### Các bước giải

1. Đếm `total[c]` cho cả chuỗi. Nếu có chữ nào ít hơn `k`, trả về `-1`.
2. Đặt `limit[c] = total[c] - k`.
3. Duyệt `right` từ trái sang phải, tăng số đếm của `s[right]` trong cửa sổ.
4. Khi số đếm của chữ đó vượt `limit`, bỏ `s[left]` ra và tăng `left` cho tới khi hợp lệ.
5. Cập nhật `best` là độ dài cửa sổ lớn nhất.
6. Trả về `n - best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra khỏi cửa sổ đúng một lần.
- **Bộ nhớ:** O(1), chỉ có ba bộ đếm.

### Sau bài này bạn nên biết

- Khi chỉ được lấy **từ hai đầu**, phần còn lại là một đoạn liên tiếp. Đổi bài toán "lấy ít nhất" thành "giữ đoạn giữa dài nhất" thường biến nó thành cửa sổ trượt.
- Kiểm tra trường hợp không thể (`total[c] < k`) **trước**, nếu không `limit` âm sẽ khiến cửa sổ luôn rỗng và cho đáp án sai.
- Với `k = 0` thì đoạn giữa là cả chuỗi, đáp án 0: công thức tự xử lý đúng.

### Bài nâng cao gợi ý

- [1658. Minimum Operations to Reduce X to Zero](#p1658): cùng mẹo lấy từ hai đầu, đổi thành tìm đoạn giữa dài nhất có tổng cố định.
- [1423. Maximum Points You Can Obtain from Cards](#p1423): lấy đúng `k` lá từ hai đầu, đổi thành cửa sổ giữa có tổng nhỏ nhất.
- [76. Minimum Window Substring](#p0076): cửa sổ trượt với điều kiện "đủ số lượng mỗi ký tự", phiên bản khó hơn.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p2537"></a>2537. Count the Number of Good Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-good-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/2537-count-the-number-of-good-subarrays/) · **[▶ Xem hoạt hình](../../medium/2537-count-the-number-of-good-subarrays/animation.html)**

### Bài toán hỏi gì

Một mảng con (liên tiếp) được gọi là "tốt" nếu bên trong nó có ít nhất `k` cặp vị trí mang cùng giá trị. Đếm số mảng con tốt của mảng đã cho.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countGood(nums: int[], k: int) → int`

```text
nums = [1, 1, 1, 1, 1], k = 10
→ 1

nums = [3, 1, 4, 3, 2, 2, 4], k = 2
→ 4

nums = [1], k = 1
→ 0
```

### Giải thích ví dụ

Cả mảng có 5 số 1, tạo thành `4 + 3 + 2 + 1 = 10` cặp vị trí bằng nhau, vừa đủ `k = 10`. Mảng con dài 4 chỉ có 6 cặp nên không đủ, vì vậy chỉ có 1 mảng con tốt.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i], k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** xét mọi mảng con O(n²), mỗi cái đếm số cặp bằng nhau. Kể cả khi đếm tăng dần thì vẫn O(n²), quá chậm với `n = 10^5`.
- **Tính đơn điệu:** mở rộng một mảng con không bao giờ làm mất cặp nào. Vậy nếu `nums[left..right]` đã tốt thì mọi `nums[left..r]` với `r ≥ right` cũng tốt: có ngay `n - right` mảng con tốt bắt đầu tại `left`. Ngược lại, thu hẹp từ trái chỉ làm số cặp giảm.
- Đơn điệu theo cả hai đầu là dấu hiệu của **cửa sổ trượt (sliding window)**: con trỏ phải đi tới, con trỏ trái đuổi theo, mỗi con trỏ đi tổng cộng n bước.
- **Cập nhật số cặp O(1):** khi giá trị `x` bước vào cửa sổ đang có `c` bản sao của `x`, nó tạo thêm đúng `c` cặp mới. Khi một bản sao rời đi và còn lại `c` bản, ta mất đúng `c` cặp. Chỉ cần một bảng băm đếm tần suất.
- Đây là mẫu "**đếm mảng con có ít nhất ...**": với mỗi `right`, thu hẹp `left` chừng nào còn tốt, và mỗi lần thu hẹp lại cộng `n - right` cho vị trí `left` hiện tại.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ.
- Bảng băm đếm tần suất.
- Số cặp trong nhóm `c` phần tử bằng nhau là `c(c-1)/2`, tăng thêm `c` khi thêm phần tử thứ `c + 1`.

### Ý tưởng và sơ đồ

Vòng lặp chính:

```mermaid
flowchart TD
    R["right tiến 1 bước, x = nums[right]"] --> A["pairs += cnt[x]<br/>cnt[x] += 1"]
    A --> Q{"pairs >= k?"}
    Q -- "Có" --> C["ans += n - right"]
    C --> L["y = nums[left]<br/>cnt[y] -= 1, pairs -= cnt[y]<br/>left += 1"]
    L --> Q
    Q -- "Không" --> R
```

Lần theo `nums = [3, 1, 4, 3, 2, 2, 4]`, `k = 2`, `n = 7`:

```mermaid
flowchart LR
    S0["right = 0..4<br/>chỉ có cặp (3,3): pairs = 1"] --> S1["right = 5, thêm 2<br/>pairs = 2, tốt"]
    S1 --> S2["left = 0: ans += 2<br/>bỏ 3: pairs = 1"]
    S2 --> S3["right = 6, thêm 4<br/>pairs = 2, tốt"]
    S3 --> S4["left = 1: ans += 1<br/>left = 2: ans += 1<br/>bỏ 4: pairs = 1"]
    S4 --> E(["ans = 4"])
```

### Các bước giải

1. Khởi tạo bảng đếm rỗng, `pairs = 0`, `left = 0`, `ans = 0`.
2. Với mỗi `right`: `pairs += cnt[x]`, rồi `cnt[x] += 1`.
3. Trong khi `pairs >= k`: `ans += n - right`; giảm `cnt[nums[left]]`, trừ số đếm mới khỏi `pairs`, tăng `left`.
4. Trả về `ans` (kiểu 64 bit vì có thể tới khoảng `n²/2`).

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào và ra cửa sổ đúng một lần.
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- Mẫu **"ít nhất K"** với cửa sổ trượt: khi cửa sổ đã đạt, mọi phần mở rộng sang phải đều đạt, nên cộng `n - right`.
- Một cách khác tương đương: đếm số mảng con **không** tốt rồi lấy tổng trừ đi.
- Số cặp được duy trì bằng **delta**: thêm thì cộng số bản sao đang có, bớt thì trừ số bản sao còn lại.
- Đáp án có thể vượt 2^31, dùng `long`.

### Bài nâng cao gợi ý

- [2962. Count Subarrays Where Max Element Appears at Least K Times](#p2962): cùng mẫu "ít nhất K" với cửa sổ trượt.
- [1358. Number of Substrings Containing All Three Characters](#p1358): cộng `n - right` khi cửa sổ thỏa điều kiện.
- [2799. Count Complete Subarrays in an Array](#p2799): đếm mảng con theo số giá trị phân biệt bằng cửa sổ.
- [992. Subarrays with K Different Integers](#p0992): "đúng K" = "nhiều nhất K" trừ "nhiều nhất K - 1".

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)

---

## <a id="p2555"></a>2555. Maximize Win From Two Segments

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-win-from-two-segments/) · [Lời giải 4 ngôn ngữ](../../medium/2555-maximize-win-from-two-segments/) · **[▶ Xem hoạt hình](../../medium/2555-maximize-win-from-two-segments/animation.html)**

### Bài toán hỏi gì

Các phần quà nằm trên trục số tại những vị trí đã sắp xếp (nhiều quà có thể chung một vị trí). Chọn hai đoạn, mỗi đoạn dài `k` (đầu mút nguyên, tính cả hai đầu), và nhận mọi phần quà nằm trong ít nhất một đoạn. Tìm số quà lớn nhất có thể nhận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximizeWin(prizePositions: int[], k: int) → int`

```text
prizePositions = [1, 1, 2, 2, 3, 3, 5], k = 2
→ 7

prizePositions = [1, 2, 3, 4], k = 0
→ 2

prizePositions = [7], k = 5
→ 1
```

### Giải thích ví dụ

Đoạn `[1, 3]` chứa 6 phần quà ở các vị trí 1, 1, 2, 2, 3, 3. Đoạn `[3, 5]` chứa thêm phần quà ở vị trí 5. Hai đoạn này nhận được cả 7 phần quà.

### Giới hạn

- `1 ≤ prizePositions.length ≤ 10⁵`
- `1 ≤ prizePositions[i] ≤ 10⁹`
- `0 ≤ k ≤ 10⁹`
- `prizePositions` được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp điểm bắt đầu cho hai đoạn, rồi đếm. Với n = 10^5 vị trí là O(n²) cặp, quá chậm.
- **Bài một đoạn trước:** nếu chỉ có một đoạn, đây là cửa sổ trượt kinh điển: với mỗi đầu phải `right`, dời `left` tới khi `pos[right] - pos[left] ≤ k`; cửa sổ chứa `right - left + 1` quà.
- **Hai đoạn chồng nhau không bao giờ có lợi hơn:** nếu hai đoạn giao nhau, có thể dời một đoạn ra xa mà không mất quà. Vậy giả sử chúng rời nhau, một đoạn nằm hoàn toàn bên trái đoạn kia.
- **Câu hỏi then chốt:** cố định đoạn bên phải là cửa sổ `[left, right]`. Đoạn bên trái tốt nhất là gì? Chính là cửa sổ tốt nhất chỉ dùng các quà có chỉ số **nhỏ hơn `left`**. Giá trị này có thể ghi sẵn trong mảng `best[i]` = số quà tối đa một đoạn gom được trong `i` phần quà đầu tiên.
- Đây là mẫu **"phần bên phải + tốt nhất bên trái"**, giống bài mua bán cổ phiếu hai lần.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ trên mảng đã sắp xếp.
- Mảng "tốt nhất tiền tố" (prefix max), như trong [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121) và [123. Best Time to Buy and Sell Stock III](10-quy-hoach-dong.md#p0123).

### Ý tưởng và sơ đồ

Cấu trúc lời giải: mỗi cửa sổ vừa là ứng viên cho đoạn phải, vừa cập nhật bảng `best` cho các đoạn phải về sau:

```mermaid
flowchart TD
    R["Với mỗi right: dời left<br/>tới khi pos[right] - pos[left] ≤ k"] --> W["window = right - left + 1"]
    W --> A["ans = max(ans, window + best[left])"]
    W --> B["best[right + 1] = max(best[right], window)"]
    A --> N["right tiếp theo"]
    B --> N
```

Lần theo `pos = [1, 1, 2, 2, 3, 3, 5]`, `k = 2`:

```mermaid
flowchart LR
    S1["right = 5 (pos 3)<br/>left = 0, window = 6<br/>best[0] = 0, ans = 6"] --> S2["right = 6 (pos 5)<br/>left = 4 (pos 3), window = 3<br/>best[4] = 4, ans = 7"]
    S2 --> R(["ans = 7: mọi quà đều được nhận"])
```

Đoạn phải `[3, 5]` gom ba quà cuối (chỉ số 4 đến 6), còn đoạn trái, ví dụ `[0, 2]`, gom bốn quà ở vị trí 1 và 2, đúng bằng `best[4] = 4`.

### Các bước giải

1. `best = [0] * (n + 1)`, `left = 0`, `ans = 0`.
2. Với mỗi `right`: tăng `left` khi `pos[right] - pos[left] > k`.
3. `window = right - left + 1`; `ans = max(ans, window + best[left])`.
4. `best[right + 1] = max(best[right], window)`.
5. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi con trỏ chỉ đi tới, tối đa n bước.
- **Bộ nhớ:** O(n) cho mảng `best`.

### Sau bài này bạn nên biết

- Mẫu **"chọn hai đối tượng không giao nhau"**: duyệt đối tượng bên phải, tra bảng tốt nhất tiền tố cho đối tượng bên trái.
- `best` dùng chỉ số lệch một (`best[i]` là `i` phần tử đầu) để biểu diễn "trước `left`" mà không phải xử lý trường hợp `left = 0` riêng.
- Vị trí trùng nhau không gây khó khăn với cửa sổ trượt vì ta đếm theo chỉ số, không theo vị trí.
- Có thể thay cửa sổ trượt bằng tìm kiếm nhị phân (`bisect`) để tìm `left`, độ phức tạp O(n log n).

### Bài nâng cao gợi ý

- [123. Best Time to Buy and Sell Stock III](10-quy-hoach-dong.md#p0123): hai giao dịch không chồng nhau, cùng ý tưởng "tốt nhất bên trái + hiện tại".
- [1031. Maximum Sum of Two Non-Overlapping Subarrays](#p1031): hai đoạn con có độ dài cố định, dùng tổng tiền tố và max tiền tố.
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](#p0689): mở rộng lên ba đoạn với max từ hai phía.
- [2054. Two Best Non-Overlapping Events](17-sap-xep-heap-chia-de-tri.md#p2054): chọn hai sự kiện không giao nhau, sắp xếp kết hợp max tiền tố.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Sliding Window)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Binary Search, Sliding Window)
- [718. Maximum Length of Repeated Subarray](#p0718) (Array, Binary Search, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Binary Search, Sliding Window)
- [1004. Max Consecutive Ones III](#p1004) (Array, Binary Search, Sliding Window)

---

## <a id="p2653"></a>2653. Sliding Subarray Beauty

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/sliding-subarray-beauty/) · [Lời giải 4 ngôn ngữ](../../medium/2653-sliding-subarray-beauty/) · **[▶ Xem hoạt hình](../../medium/2653-sliding-subarray-beauty/animation.html)**

### Bài toán hỏi gì

Với mỗi đoạn con liên tiếp dài `k`, tính "độ đẹp": nếu phần tử nhỏ thứ `x` của đoạn là số âm thì độ đẹp bằng nó, còn không thì bằng 0. Trả về độ đẹp của mọi đoạn theo thứ tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getSubarrayBeauty(nums: int[], k: int, x: int) → int[]`

```text
nums = [1, -1, -3, -2, 3], k = 3, x = 2
→ [-1, -2, -2]

nums = [-1, -2, -3, -4, -5], k = 2, x = 2
→ [-1, -2, -3, -4]

nums = [-3, 1, 2, -3, 0, -3], k = 2, x = 1
→ [-3, 0, -3, -3, -3]
```

### Giải thích ví dụ

Đoạn `[1, -1, -3]` có số nhỏ thứ 2 là `-1`. Đoạn `[-1, -3, -2]` xếp lại thành `-3, -2, -1` nên số nhỏ thứ 2 là `-2`, đoạn `[-3, -2, 3]` cũng cho `-2`. Cả ba đều âm nên giữ nguyên làm độ đẹp.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ k ≤ n`
- `1 ≤ x ≤ k`
- `-50 ≤ nums[i] ≤ 50`

### Cách nghĩ

- **Ngây thơ:** với mỗi cửa sổ, sắp xếp rồi lấy phần tử thứ `x`: O(n · k log k), quá chậm khi `n`, `k` tới 10^5.
- **Cửa sổ trượt** gợi ý cấu trúc dữ liệu cập nhật được: thêm một phần tử, bỏ một phần tử, và hỏi "phần tử nhỏ thứ `x`". Cấu trúc tổng quát (hai heap, cây cân bằng) làm được nhưng phức tạp.
- **Quan sát then chốt:** giá trị chỉ nằm trong `[-50, 50]`, và **chỉ số âm** mới có thể là độ đẹp. Vậy chỉ cần một mảng đếm 50 ô cho các giá trị `-50..-1`.
- **Tìm phần tử nhỏ thứ `x`:** đi từ -50 lên, cộng dồn số đếm; ô đầu tiên làm tổng đạt `x` chính là đáp án. Nếu đi hết 50 ô mà tổng vẫn nhỏ hơn `x`, cửa sổ có ít hơn `x` số âm, nên phần tử thứ `x` không âm và độ đẹp là 0.
- Mỗi cửa sổ tốn 50 bước, một hằng số, nên tổng gần như tuyến tính.

### Kiến thức cần có trước

- Kỹ thuật cửa sổ trượt kích thước cố định.
- Sắp xếp đếm (counting sort) và tìm phần tử thứ `k` trên mảng đếm.
- Dịch chỉ số: giá trị `v` lưu ở ô `v + 50`.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, -1, -3, -2, 3]`, `k = 3`, `x = 2`:

```mermaid
flowchart LR
    W1["[1, -1, -3]<br/>âm: -3, -1<br/>thứ 2 = -1"] --> W2["[-1, -3, -2]<br/>âm: -3, -2, -1<br/>thứ 2 = -2"]
    W2 --> W3["[-3, -2, 3]<br/>âm: -3, -2<br/>thứ 2 = -2"]
    W3 --> R(["[-1, -2, -2]"])
```

Mỗi bước trượt:

```mermaid
flowchart TD
    A["Thêm nums[i]:<br/>nếu âm thì cnt[v + 50] += 1"] --> B["Nếu i >= k: bỏ nums[i - k]<br/>nếu âm thì cnt -= 1"]
    B --> C{"i >= k - 1?"}
    C -- "Có" --> D["Quét cnt từ -50 lên,<br/>cộng dồn tới khi đạt x"]
    D --> E{"Đạt x?"}
    E -- "Có, ở ô b" --> F["độ đẹp = b - 50"]
    E -- "Không" --> G["độ đẹp = 0"]
    C -- "Không" --> A
```

### Các bước giải

1. Tạo mảng đếm `cnt` 50 ô.
2. Với mỗi chỉ số `i`: thêm `nums[i]` nếu âm; nếu `i >= k`, bỏ `nums[i - k]` nếu âm.
3. Khi cửa sổ đủ `k` phần tử (`i >= k - 1`), quét `cnt` với tổng dồn để tìm phần tử âm nhỏ thứ `x`, mặc định 0.
4. Ghi độ đẹp vào kết quả và trả về.

### Độ phức tạp

- **Thời gian:** O(n · 50) = O(n · R), R là số giá trị âm có thể có.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Khi miền giá trị **rất nhỏ**, mảng đếm thay thế được heap hay cây cân bằng, vừa nhanh vừa dễ viết.
- Đọc kỹ đề để thu hẹp thêm: ở đây chỉ số âm mới quan trọng, nên mảng đếm chỉ cần nửa miền giá trị.
- Cửa sổ trượt cố định: thêm phần tử mới **và** bỏ phần tử `i - k` trong cùng một bước, rồi chỉ ghi kết quả khi cửa sổ đã đủ dài.
- Với miền giá trị lớn, cùng bài toán cần cây Fenwick trên giá trị đã nén hoặc hai heap.

### Bài nâng cao gợi ý

- [239. Sliding Window Maximum](#p0239): truy vấn cực trị trên cửa sổ trượt bằng hàng đợi đơn điệu.
- [480. Sliding Window Median](#p0480): truy vấn thứ tự trên cửa sổ trượt khi miền giá trị lớn, cần hai heap.
- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): nền tảng kỹ thuật hai heap cho truy vấn thứ tự.
- [2090. K Radius Subarray Averages](#p2090): luyện cửa sổ trượt kích thước cố định.

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)

---

## <a id="p2730"></a>2730. Find the Longest Semi-Repetitive Substring

**Độ khó:** Trung bình · **Tag:** String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/) · [Lời giải 4 ngôn ngữ](../../medium/2730-find-the-longest-semi-repetitive-substring/) · **[▶ Xem hoạt hình](../../medium/2730-find-the-longest-semi-repetitive-substring/animation.html)**

### Bài toán hỏi gì

Một chuỗi chữ số được gọi là "bán lặp" nếu trong nó có nhiều nhất **một** chỗ hai ký tự kề nhau giống nhau. Tìm độ dài chuỗi con liên tiếp dài nhất của `s` có tính chất này.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSemiRepetitiveSubstring(s: string) → int`

```text
s = "52233"
→ 4

s = "5494"
→ 4

s = "1111111"
→ 2
```

### Giải thích ví dụ

Chuỗi con `"5223"` dài 4 chỉ có một cặp kề giống nhau là `22`. Cả chuỗi `"52233"` có hai cặp `22` và `33` nên không được, vì vậy 4 là dài nhất.

### Giới hạn

- `1 ≤ s.length ≤ 50`
- `'0' ≤ s[i] ≤ '9'`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp đầu–cuối rồi đếm số cặp kề bằng nhau bên trong, mất O(n³), hoặc O(n²) nếu đếm cộng dồn. Với chuỗi ngắn thì được, nhưng ta muốn hiểu cấu trúc bài.
- **Câu hỏi then chốt:** điều kiện "hợp lệ" phụ thuộc vào cái gì? Chỉ phụ thuộc vào **số chỗ kề bằng nhau** nằm trong đoạn. Thu hẹp một đoạn hợp lệ thì số chỗ đó chỉ giảm, nên đoạn con của đoạn hợp lệ vẫn hợp lệ.
- Tính chất "co lại thì vẫn hợp lệ" chính là dấu hiệu của **cửa sổ trượt**: mở rộng mép phải từng bước, khi cửa sổ vượt quá giới hạn (từ hai chỗ kề bằng nhau trở lên) thì đẩy mép trái cho tới khi hợp lệ trở lại.
- Mỗi cặp kề `(i, i+1)` chỉ cần được đếm khi mép phải đi qua `i+1`, và bỏ đếm khi mép trái vượt qua `i`. Vì thế cập nhật mỗi bước là O(1).

### Kiến thức cần có trước

- Cửa sổ trượt với điều kiện "tối đa k lỗi", như [3. Longest Substring Without Repeating Characters](#p0003) hay [1004. Max Consecutive Ones III](#p1004).
- Duyệt chuỗi theo chỉ số và so sánh hai ký tự liền nhau.

### Ý tưởng và sơ đồ

Gọi `pairs` là số chỗ `s[i] == s[i+1]` nằm trọn trong cửa sổ `[left, right]`. Ví dụ `s = "52233"`:

```mermaid
flowchart LR
    A["right = 1: '52'<br/>pairs = 0, dài 2"] --> B["right = 2: '522'<br/>pairs = 1, dài 3"]
    B --> C["right = 3: '5223'<br/>pairs = 1, dài 4"]
    C --> D["right = 4: '52233'<br/>pairs = 2, quá giới hạn"]
    D --> E["Đẩy left qua '5', qua '2'<br/>bỏ cặp '22': pairs = 1"]
    E --> F(["Cửa sổ '233', đáp án tốt nhất 4"])
```

Vòng lặp chính cho mỗi bước của mép phải:

```mermaid
flowchart TD
    R["Tăng right"] --> Q1{"s[right] == s[right-1]?"}
    Q1 -- "Có" --> P["pairs += 1"] --> Q2
    Q1 -- "Không" --> Q2{"pairs > 1?"}
    Q2 -- "Có" --> L["Nếu s[left] == s[left+1] thì pairs -= 1<br/>left += 1"] --> Q2
    Q2 -- "Không" --> U["best = max(best, right - left + 1)"] --> R
```

### Các bước giải

1. Khởi tạo `left = 0`, `pairs = 0`, `best = 1` (một ký tự luôn hợp lệ).
2. Với mỗi `right` từ 1: nếu `s[right] == s[right-1]` thì tăng `pairs`.
3. Trong khi `pairs > 1`: nếu `s[left] == s[left+1]` thì giảm `pairs`; tăng `left`.
4. Cập nhật `best` bằng độ dài cửa sổ hiện tại.

### Độ phức tạp

- **Thời gian:** O(n), mỗi mép chỉ tiến về phía trước tối đa n bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu "cửa sổ dài nhất có tối đa k vi phạm": đếm vi phạm khi mở rộng, trả lại khi thu hẹp.
- Ở đây "vi phạm" gắn với **cặp** phần tử kề nhau chứ không phải một phần tử, nên khi bỏ mép trái phải kiểm tra cặp `(left, left+1)`.
- Một cách khác cùng O(n): nhớ vị trí của cặp kề bằng nhau gần nhất và nhảy `left` thẳng tới đó, tránh vòng `while`.

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](#p1004): cùng khung "tối đa k lỗi" với mảng nhị phân.
- [424. Longest Repeating Character Replacement](#p0424): điều kiện hợp lệ phức tạp hơn, dựa trên tần suất ký tự nhiều nhất.
- [1493. Longest Subarray of 1's After Deleting One Element](#p1493): cửa sổ cho phép đúng một số 0.
- [2024. Maximize the Confusion of an Exam](#p2024): chạy cửa sổ "tối đa k lỗi" hai lần cho hai loại ký tự.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Sliding Window, String)

---

## <a id="p2747"></a>2747. Count Zero Request Servers

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-zero-request-servers/) · [Lời giải 4 ngôn ngữ](../../medium/2747-count-zero-request-servers/) · **[▶ Xem hoạt hình](../../medium/2747-count-zero-request-servers/animation.html)**

### Bài toán hỏi gì

Có `n` máy chủ và một danh sách nhật ký, mỗi dòng ghi một máy chủ nhận yêu cầu vào một thời điểm. Với mỗi truy vấn thời điểm `q`, đếm số máy chủ **không nhận yêu cầu nào** trong đoạn thời gian `[q - x, q]` (tính cả hai đầu).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countServers(n: int, logs: int[][], x: int, queries: int[]) → int[]`

```text
n = 3, logs = [[1, 3], [2, 6], [1, 5]], x = 5, queries = [10, 11]
→ [1, 2]

n = 3
logs = [[2, 4], [2, 1], [1, 2], [3, 1]]
x = 2
queries = [3, 4]
→ [0, 1]

n = 1, logs = [[1, 1]], x = 1, queries = [2, 3]
→ [0, 1]
```

### Giải thích ví dụ

Với `q = 10`, đoạn xét là `[5, 10]`: máy 1 có yêu cầu lúc 5, máy 2 có lúc 6, chỉ máy 3 không có, nên kết quả là 1. Với `q = 11`, đoạn `[6, 11]` chỉ còn yêu cầu của máy 2, nên máy 1 và máy 3 đều trống, kết quả là 2.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `1 ≤ logs.length ≤ 10⁵`
- `1 ≤ queries.length ≤ 10⁵`
- `logs[i].length = 2`
- `1 ≤ logs[i][0] ≤ n`
- `1 ≤ logs[i][1] ≤ 10⁶`
- `1 ≤ x ≤ 10⁵`
- `x < queries[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, duyệt toàn bộ nhật ký và đánh dấu máy chủ nào có yêu cầu trong khoảng. Mất O(Q · L), với Q và L tới 10^5 là quá chậm.
- **Quan sát:** mọi khoảng đều có cùng độ dài `x`. Nếu xử lý các truy vấn theo thứ tự thời gian tăng dần, cửa sổ `[q - x, q]` chỉ **trượt sang phải**: cả đầu trái lẫn đầu phải đều không lùi.
- Thứ tự trả lời không quan trọng vì ta có thể lưu đáp án theo chỉ số gốc. Đây là kỹ thuật **xử lý truy vấn ngoại tuyến (offline)**: sắp xếp truy vấn để biến bài toán thành cửa sổ trượt.
- Trong cửa sổ, cần biết "bao nhiêu máy chủ có ít nhất một yêu cầu". Giữ mảng đếm số yêu cầu của từng máy chủ và một biến `active`: tăng khi một số đếm đi từ 0 lên 1, giảm khi đi từ 1 về 0. Đáp án là `n - active`.

### Kiến thức cần có trước

- Cửa sổ trượt với hai con trỏ, như [3. Longest Substring Without Repeating Characters](#p0003).
- Sắp xếp chỉ số theo giá trị (sắp truy vấn mà vẫn nhớ vị trí gốc).
- Đếm phần tử phân biệt trong cửa sổ bằng mảng đếm.

### Ý tưởng và sơ đồ

Ví dụ `n = 3`, nhật ký đã sắp theo thời gian `[(1,3), (1,5), (2,6)]`, `x = 5`, truy vấn `10` và `11`:

```mermaid
flowchart LR
    Q1["q = 10, cửa sổ [5, 10]<br/>thêm (1,3), (1,5), (2,6)<br/>bỏ (1,3) vì 3 < 5"] --> R1["Đếm: máy 1 → 1, máy 2 → 1<br/>active = 2, đáp án 3 - 2 = 1"]
    R1 --> Q2["q = 11, cửa sổ [6, 11]<br/>bỏ (1,5) vì 5 < 6"]
    Q2 --> R2(["máy 1 → 0, active = 1<br/>đáp án 3 - 1 = 2"])
```

```mermaid
flowchart TD
    A["Lấy truy vấn q tiếp theo<br/>(theo thứ tự tăng dần)"] --> B["Con trỏ phải: thêm mọi log có time ≤ q<br/>cnt 0 → 1 thì active++"]
    B --> C["Con trỏ trái: bỏ mọi log có time < q - x<br/>cnt 1 → 0 thì active--"]
    C --> D["ans[chỉ số gốc] = n - active"]
    D --> A
```

### Các bước giải

1. Sắp nhật ký theo thời gian; sắp danh sách chỉ số truy vấn theo giá trị truy vấn.
2. Khởi tạo `cnt` (theo máy chủ), `active = 0`, hai con trỏ `lo = hi = 0`.
3. Với mỗi truy vấn theo thứ tự: đẩy `hi` qua các log có thời gian `≤ q`; đẩy `lo` qua các log có thời gian `< q - x`; cập nhật `cnt` và `active`.
4. Ghi `n - active` vào vị trí gốc của truy vấn.

### Độ phức tạp

- **Thời gian:** O(L log L + Q log Q + n): sắp xếp là chính, mỗi log vào và ra cửa sổ đúng một lần.
- **Bộ nhớ:** O(n + L + Q).

### Sau bài này bạn nên biết

- Khi các truy vấn độc lập và hỏi về khoảng có cùng độ dài, **sắp truy vấn** thường biến bài toán thành cửa sổ trượt.
- Mẹo "đếm phân biệt": chỉ thay đổi `active` khi số đếm đi qua mốc 0.
- Đừng nhầm biên: khoảng là đóng `[q - x, q]`, nên bỏ log khi `time < q - x` và thêm log khi `time ≤ q`.
- Phải sắp **bản sao** chỉ số để trả đáp án đúng thứ tự gốc.

### Bài nâng cao gợi ý

- [1851. Minimum Interval to Include Each Query](17-sap-xep-heap-chia-de-tri.md#p1851): truy vấn ngoại tuyến kết hợp hàng đợi ưu tiên.
- [2070. Most Beautiful Item for Each Query](08-tim-kiem-nhi-phan.md#p2070): sắp cả truy vấn lẫn dữ liệu rồi quét một lượt.
- [992. Subarrays with K Different Integers](#p0992): đếm số giá trị phân biệt trong cửa sổ trượt, khó hơn một bậc.

### Bài liên quan (cùng tag)

- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window, Sorting)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](01-mang-va-bang-bam.md#p0217) (Array, Hash Table, Sorting)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p2760"></a>2760. Longest Even Odd Subarray With Threshold

**Độ khó:** Dễ · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/) · [Lời giải 4 ngôn ngữ](../../easy/2760-longest-even-odd-subarray-with-threshold/) · **[▶ Xem hoạt hình](../../easy/2760-longest-even-odd-subarray-with-threshold/animation.html)**

### Bài toán hỏi gì

Tìm đoạn con liên tiếp dài nhất thỏa ba điều kiện: phần tử đầu là số chẵn, hai phần tử kề nhau luôn khác tính chẵn lẻ, và không phần tử nào vượt quá `threshold`. Trả về độ dài đoạn đó (0 nếu không có).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestAlternatingSubarray(nums: int[], threshold: int) → int`

```text
nums = [3, 2, 5, 4], threshold = 5
→ 3

nums = [1, 2], threshold = 2
→ 1

nums = [2, 3, 4, 5], threshold = 4
→ 3
```

### Giải thích ví dụ

Đoạn `[2, 5, 4]` bắt đầu bằng số chẵn, tính chẵn lẻ xen kẽ chẵn, lẻ, chẵn, và không số nào vượt quá 5, nên dài 3. Không thể lấy cả mảng vì phần tử đầu là `3`, một số lẻ.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 100`
- `1 ≤ threshold ≤ 100`

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm đầu chẵn, kéo dài sang phải đến khi vi phạm. Mất O(n²) trong trường hợp xấu; với n ≤ 100 vẫn qua, nhưng có cách một lượt gọn hơn.
- **Câu hỏi then chốt:** nếu biết đoạn hợp lệ dài nhất **kết thúc tại** `i - 1`, có suy ra được đoạn dài nhất kết thúc tại `i` không? Có, vì điều kiện chỉ ràng buộc **cặp kề nhau** và **từng phần tử riêng lẻ**.
- Gọi `cur` là độ dài đoạn hợp lệ dài nhất kết thúc tại vị trí hiện tại. Với phần tử `x`:
  - `x > threshold`: không đoạn nào chứa `x` hợp lệ, `cur = 0`.
  - `cur > 0` và `x` khác tính chẵn lẻ với phần tử trước: nối dài, `cur + 1`.
  - Ngược lại, `x` chỉ có thể **mở đầu** một đoạn mới, và điều đó cần `x` chẵn: `cur = 1`, nếu lẻ thì `cur = 0`.
- Đây là dạng "cửa sổ trượt" đơn giản nhất: đầu trái chỉ nhảy tới, không bao giờ lùi, và ta chỉ cần lưu độ dài.

### Kiến thức cần có trước

- Tính chẵn lẻ bằng `x % 2`.
- Mẫu "đoạn dài nhất kết thúc tại i", như trong [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (thuật toán Kadane).
- Cửa sổ trượt cơ bản.

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 2, 5, 4]`, `threshold = 5`:

```mermaid
flowchart LR
    A["x = 3, lẻ<br/>không mở đầu được<br/>cur = 0"] --> B["x = 2, chẵn<br/>mở đầu<br/>cur = 1"]
    B --> C["x = 5, đổi chẵn lẻ<br/>cur = 2"]
    C --> D["x = 4, đổi chẵn lẻ<br/>cur = 3"]
    D --> R(["best = 3"])
```

```mermaid
flowchart TD
    X["Phần tử x tại i"] --> T{"x > threshold?"}
    T -- "Có" --> Z["cur = 0"]
    T -- "Không" --> E{"cur > 0 và x khác<br/>chẵn lẻ với nums[i-1]?"}
    E -- "Có" --> I["cur = cur + 1"]
    E -- "Không" --> S{"x chẵn?"}
    S -- "Có" --> O["cur = 1"]
    S -- "Không" --> Z
    Z --> B["best = max(best, cur)"]
    I --> B
    O --> B
```

Lưu ý trường hợp hai số chẵn liền nhau như `[2, 4, 5]`: tại `4`, không nối được, nhưng `4` chẵn nên mở đoạn mới, sau đó `5` nối thành độ dài 2.

### Các bước giải

1. Khởi tạo `best = cur = 0`.
2. Duyệt từng phần tử, cập nhật `cur` theo ba trường hợp ở trên.
3. Cập nhật `best = max(best, cur)` sau mỗi phần tử.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi mọi điều kiện của đoạn con chỉ là điều kiện **cục bộ** (từng phần tử, từng cặp kề nhau), đoạn dài nhất kết thúc tại `i` suy ra trực tiếp từ đoạn kết thúc tại `i - 1`.
- Khi không nối được, đừng vội đặt `cur = 0`: phần tử hiện tại có thể tự mở đầu đoạn mới.
- Điều kiện "phần tử đầu phải chẵn" chỉ áp dụng lúc mở đầu, không áp dụng lúc nối dài.

### Bài nâng cao gợi ý

- [2765. Longest Alternating Subarray](01-mang-va-bang-bam.md#p2765): cùng kiểu đoạn "luân phiên", nhưng luân phiên về hiệu +1, -1.
- [978. Longest Turbulent Subarray](#p0978): đoạn có dấu so sánh đổi chiều liên tục, cùng mẫu "nối dài hoặc mở mới".
- [674. Longest Continuous Increasing Subsequence](12-ma-tran-khoang-mo-phong.md#p0674): dạng đơn giản nhất của mẫu này.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p2762"></a>2762. Continuous Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Queue, Sliding Window, Heap (Priority Queue), Ordered Set, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/continuous-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/2762-continuous-subarrays/) · **[▶ Xem hoạt hình](../../medium/2762-continuous-subarrays/animation.html)**

### Bài toán hỏi gì

Đếm số đoạn con liên tiếp mà trong đó hai phần tử bất kỳ chênh nhau không quá 2, tức là **max - min ≤ 2**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `continuousSubarrays(nums: int[]) → int`

```text
nums = [5, 4, 2, 4]
→ 8

nums = [1, 2, 3]
→ 6

nums = [7]
→ 1
```

### Giải thích ví dụ

Có 4 đoạn một phần tử, 3 đoạn hai phần tử `[5, 4]`, `[4, 2]`, `[2, 4]` và đoạn `[4, 2, 4]`, tổng cộng 8. Đoạn `[5, 4, 2]` và cả mảng bị loại vì `5 - 2 = 3` vượt quá 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi điểm đầu, kéo dài sang phải và cập nhật max, min cho đến khi vi phạm. Trường hợp xấu (mọi phần tử gần bằng nhau) mất O(n²), với n tới 10^5 là quá chậm.
- **Quan sát 1, tính đơn điệu:** nếu một đoạn hợp lệ thì mọi đoạn con của nó cũng hợp lệ (bỏ bớt phần tử không làm max tăng hay min giảm). Do đó với mỗi đầu phải `right`, có một đầu trái nhỏ nhất `left` sao cho `[left, right]` hợp lệ, và `left` **không bao giờ lùi** khi `right` tăng. Đây là dấu hiệu của **cửa sổ trượt**.
- **Quan sát 2, cách đếm:** khi đã có `left` cho `right`, mọi điểm đầu trong `[left, right]` đều cho một đoạn hợp lệ kết thúc tại `right`. Cộng `right - left + 1` vào đáp án.
- **Vấn đề còn lại:** biết max và min của cửa sổ trong O(1) khi cửa sổ cứ thêm bên phải, bớt bên trái. Dùng **hai hàng đợi đơn điệu**: một hàng giữ chỉ số với giá trị giảm dần (đầu hàng là max), một hàng giữ giá trị tăng dần (đầu hàng là min). Phần tử bị "đè" bởi phần tử mới tốt hơn sẽ không bao giờ là max/min nữa, nên bỏ đi.
- Cách khác là dùng cây cân bằng hay bảng đếm (vì cửa sổ chỉ chứa tối đa 3 giá trị khác nhau), nhưng hàng đợi đơn điệu là mẫu tổng quát nhất.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ, như [3. Longest Substring Without Repeating Characters](#p0003).
- Hàng đợi đơn điệu, như trong [239. Sliding Window Maximum](#p0239).
- Đếm số đoạn con bằng cách cộng `right - left + 1` cho mỗi đầu phải.

### Ý tưởng và sơ đồ

Ví dụ `nums = [5, 4, 2, 4]`:

```mermaid
flowchart LR
    A["right = 0 (5)<br/>max 5, min 5<br/>left = 0, +1"] --> B["right = 1 (4)<br/>max 5, min 4<br/>left = 0, +2"]
    B --> C["right = 2 (2)<br/>max 5, min 2: lệch 3<br/>left → 1: max 4, min 2<br/>+2"]
    C --> D["right = 3 (4)<br/>max 4, min 2<br/>left = 1, +3"]
    D --> R(["Tổng 8"])
```

Mỗi vòng lặp duy trì hai hàng đợi như sau:

```mermaid
flowchart TD
    X["Thêm right"] --> M1["Hàng max: bỏ cuối khi nums[cuối] ≤ nums[right]<br/>rồi thêm right"]
    M1 --> M2["Hàng min: bỏ cuối khi nums[cuối] ≥ nums[right]<br/>rồi thêm right"]
    M2 --> Q{"nums[đầu max] - nums[đầu min] > 2?"}
    Q -- "Có" --> L["left++<br/>bỏ đầu hàng nào có chỉ số < left"]
    L --> Q
    Q -- "Không" --> C["ans += right - left + 1"]
```

### Các bước giải

1. Khởi tạo hai hàng đợi rỗng, `left = 0`, `ans = 0` (kiểu 64 bit).
2. Với mỗi `right`: cập nhật hai hàng đợi đơn điệu với chỉ số `right`.
3. Trong khi max - min của cửa sổ > 2, tăng `left` và loại bỏ các đầu hàng có chỉ số nhỏ hơn `left`.
4. Cộng `right - left + 1` vào `ans`.

### Độ phức tạp

- **Thời gian:** O(n); mỗi chỉ số vào và ra khỏi mỗi hàng đợi tối đa một lần, `left` chỉ tăng.
- **Bộ nhớ:** O(n) cho hai hàng đợi.

### Sau bài này bạn nên biết

- Điều kiện "đóng với phép thu nhỏ" (đoạn hợp lệ thì đoạn con cũng hợp lệ) cho phép dùng cửa sổ trượt để **đếm** mọi đoạn con, không chỉ tìm đoạn dài nhất.
- Cần max và min của cửa sổ trượt: dùng **hai hàng đợi đơn điệu**.
- Đáp án có thể tới khoảng n²/2 ≈ 5 · 10^9, vượt 32 bit: dùng `long` trong C#.
- Trong JS/TS, tránh `Array.shift()` (O(n)); dùng mảng với con trỏ đầu.

### Bài nâng cao gợi ý

- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438): cùng hai hàng đợi đơn điệu, nhưng tìm đoạn dài nhất với giới hạn tùy ý.
- [239. Sliding Window Maximum](#p0239): hàng đợi đơn điệu ở dạng cơ bản.
- [713. Subarray Product Less Than K](#p0713): cùng mẫu đếm `right - left + 1` trên cửa sổ trượt.
- [2398. Maximum Number of Robots Within Budget](#p2398): cửa sổ trượt kết hợp hàng đợi đơn điệu cho max.

### Bài liên quan (cùng tag)

- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438) (Array, Heap (Priority Queue), Monotonic Queue, Ordered Set, Queue, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1499. Max Value of Equation](#p1499) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [2398. Maximum Number of Robots Within Budget](#p2398) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)

---

## <a id="p2779"></a>2779. Maximum Beauty of an Array After Applying Operation

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sliding Window, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/) · [Lời giải 4 ngôn ngữ](../../medium/2779-maximum-beauty-of-an-array-after-applying-operation/) · **[▶ Xem hoạt hình](../../medium/2779-maximum-beauty-of-an-array-after-applying-operation/animation.html)**

### Bài toán hỏi gì

Mỗi phần tử được phép thay, nhiều nhất một lần, bằng bất kỳ giá trị nào cách nó không quá `k`. Sau khi thay, "độ đẹp" là độ dài dãy con dài nhất gồm các giá trị bằng nhau. Tìm độ đẹp lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumBeauty(nums: int[], k: int) → int`

```text
nums = [4, 6, 1, 2], k = 2
→ 3

nums = [1, 1, 1, 1], k = 10
→ 4

nums = [5], k = 0
→ 1
```

### Giải thích ví dụ

Đổi `6` thành `4` và `2` thành `4` (đều cách 2, không quá `k`), cùng với `4` có sẵn là ba số bằng nhau. Số `1` chỉ lên được tối đa 3 còn `6` chỉ xuống được tối thiểu 4, nên không thể làm cả bốn số bằng nhau.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i], k ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi giá trị đích `t` và đếm số phần tử với `|x - t| ≤ k`. Giá trị có thể tới 10^5 cộng `k`, nhân với n phần tử là quá chậm.
- **Đổi thành khoảng:** phần tử `x` có thể biến thành bất kỳ số nào trong đoạn `[x - k, x + k]`. Một nhóm phần tử cùng biến thành một giá trị chung khi và chỉ khi **các đoạn của chúng có điểm chung**.
- Các đoạn đều dài `2k`, nên có điểm chung khi và chỉ khi `max - min ≤ 2k` trong nhóm. Bài toán trở thành: chọn nhiều phần tử nhất sao cho chênh lệch lớn nhất và nhỏ nhất không quá `2k`.
- **Dãy con không cần liên tiếp** nên thứ tự ban đầu không quan trọng: **sắp xếp** mảng. Sau khi sắp xếp, nhóm tốt nhất luôn là một **đoạn liên tiếp** (nếu chọn a và c thì chọn luôn mọi b ở giữa cũng không làm hỏng điều kiện).
- Tìm đoạn liên tiếp dài nhất có `values[right] - values[left] ≤ 2k`: **cửa sổ trượt** hai con trỏ kinh điển.

### Kiến thức cần có trước

- Sắp xếp và lý do sắp xếp hợp lệ khi đề hỏi về dãy con (không phụ thuộc thứ tự).
- Cửa sổ trượt với điều kiện đơn điệu, như [3. Longest Substring Without Repeating Characters](#p0003).
- Giao của các khoảng: các khoảng cùng độ dài giao nhau khi tâm cách nhau không quá độ dài đó.

### Ý tưởng và sơ đồ

Từ phần tử sang khoảng, rồi sang cửa sổ:

```mermaid
flowchart TD
    A["Phần tử x"] --> B["Khoảng [x-k, x+k]"]
    B --> C{"Nhóm có điểm chung?"}
    C --> D["max - min ≤ 2k"]
    D --> E["Sắp xếp: nhóm là<br/>đoạn liên tiếp"]
    E --> F(["Cửa sổ trượt dài nhất"])
```

Ví dụ `nums = [4, 6, 1, 2]`, `k = 2`, sau sắp xếp `[1, 2, 4, 6]`, ngưỡng `2k = 4`:

```mermaid
flowchart LR
    W1["right = 1 (2)<br/>cửa sổ [1, 2]<br/>dài 2"] --> W2["right = 2 (4)<br/>4 - 1 = 3 ≤ 4<br/>dài 3"]
    W2 --> W3["right = 3 (6)<br/>6 - 1 = 5 > 4: left sang 2<br/>6 - 2 = 4: dài 3"]
    W3 --> R(["Đáp án 3"])
```

### Các bước giải

1. Sắp xếp một bản sao của mảng.
2. `left = 0`; với mỗi `right`, trong khi `values[right] - values[left] > 2k` thì tăng `left`.
3. Cập nhật đáp án bằng `right - left + 1`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; cửa sổ trượt chỉ O(n) vì mỗi con trỏ đi tới một lần.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(log n) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- "Mỗi phần tử thay đổi trong ±k" → nghĩ về **khoảng**, rồi về điều kiện giao nhau.
- Khi đề hỏi **dãy con** (không cần liên tiếp) và chỉ quan tâm tập giá trị, sắp xếp thường biến nó thành bài **đoạn liên tiếp**.
- Cửa sổ trượt áp dụng được khi điều kiện đơn điệu: nới rộng cửa sổ chỉ làm chênh lệch lớn hơn.

### Bài nâng cao gợi ý

- [1838. Frequency of the Most Frequent Element](#p1838): sắp xếp rồi cửa sổ trượt, điều kiện là tổng chi phí tăng giá trị.
- [2009. Minimum Number of Operations to Make Array Continuous](#p2009): sắp xếp, khử trùng rồi cửa sổ theo độ rộng giá trị.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt với ngân sách thay đổi phần tử.

### Bài liên quan (cùng tag)

- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Sliding Window, Sorting)
- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Sliding Window, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Binary Search, Sliding Window, Sorting)
- [2968. Apply Operations to Maximize Frequency Score](#p2968) (Array, Binary Search, Sliding Window, Sorting)
- [3346. Maximum Frequency of an Element After Performing Operations I](#p3346) (Array, Binary Search, Sliding Window, Sorting)
- [3347. Maximum Frequency of an Element After Performing Operations II](#p3347) (Array, Binary Search, Sliding Window, Sorting)

---

## <a id="p2781"></a>2781. Length of the Longest Valid Substring

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/length-of-the-longest-valid-substring/) · [Lời giải 4 ngôn ngữ](../../hard/2781-length-of-the-longest-valid-substring/) · **[▶ Xem hoạt hình](../../hard/2781-length-of-the-longest-valid-substring/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi và danh sách các "từ cấm". Tìm độ dài chuỗi con liên tiếp dài nhất mà không chứa bất kỳ từ cấm nào bên trong (trả về 0 nếu không có chuỗi con nào hợp lệ).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestValidSubstring(word: string, forbidden: string[]) → int`

```text
word = "cbaaaabc", forbidden = ["aaa", "cb"]
→ 4

word = "leetcode", forbidden = ["de", "le", "e"]
→ 4

word = "a", forbidden = ["a"]
→ 0
```

### Giải thích ví dụ

Chuỗi con `"aabc"` ở cuối dài 4, không chứa `"aaa"` cũng không chứa `"cb"`. Kéo dài thêm một chữ sang trái thành `"aaabc"` thì chứa `"aaa"`. Phía đầu chuỗi, bỏ `c` để tránh `"cb"` thì cũng chỉ được `"baa"` dài 3.

### Giới hạn

- `1 ≤ word.length ≤ 10⁵`
- `word` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ forbidden.length ≤ 10⁵`
- `1 ≤ forbidden[i].length ≤ 10`
- `forbidden[i]` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** xét mọi chuỗi con (O(n²) chuỗi) và kiểm tra từng từ cấm bên trong. Với n tới 10^5 thì quá chậm.
- **Tính đơn điệu:** nếu một chuỗi con hợp lệ thì mọi chuỗi con của nó cũng hợp lệ. Đây là dấu hiệu của **cửa sổ trượt**: giữ `[left, right]` luôn hợp lệ; khi mở rộng `right` mà vi phạm thì đẩy `left` sang phải.
- **Khi `right` tăng một bước, cái gì mới xuất hiện?** Chỉ những chuỗi con **kết thúc tại `right`**. Mọi chuỗi con khác đã được kiểm tra trước đó.
- **Quan sát quyết định:** từ cấm dài tối đa 10 ký tự. Vậy chỉ cần kiểm tra tối đa 10 chuỗi con kết thúc tại `right`, mỗi chuỗi tra trong một **tập băm** chứa các từ cấm.
- **Đẩy `left` tới đâu?** Duyệt điểm bắt đầu `start` từ `right` lùi về trái. Gặp từ cấm đầu tiên (ngắn nhất) tại `start` thì phải có `left = start + 1`. Các từ cấm dài hơn bắt đầu xa hơn về bên trái nên cũng bị loại theo, ta dừng luôn. Và không cần lùi quá `left` hiện tại, vì những điểm đó đã nằm ngoài cửa sổ.

### Kiến thức cần có trước

- Cửa sổ trượt với điều kiện đơn điệu, như [3. Longest Substring Without Repeating Characters](#p0003) và [76. Minimum Window Substring](#p0076).
- Tập băm của chuỗi; chi phí băm một chuỗi tỉ lệ với độ dài của nó.
- Tận dụng ràng buộc nhỏ (độ dài từ cấm ≤ 10) để giới hạn công việc mỗi bước.

### Ý tưởng và sơ đồ

Kiểm tra tại mỗi vị trí `right`:

```mermaid
flowchart TD
    R["right tăng 1"] --> S["start = right"]
    S --> Q1{"start ≥ max(left, right-L+1)?"}
    Q1 -- "Không" --> UP["best = max(best, right-left+1)"]
    Q1 -- "Có" --> Q2{"word[start..right]<br/>là từ cấm?"}
    Q2 -- "Có" --> L["left = start + 1"] --> UP
    Q2 -- "Không" --> DEC["start -= 1"] --> Q1
```

Ví dụ `word = "cbaaaabc"`, từ cấm `["aaa", "cb"]`:

```mermaid
flowchart LR
    A["right = 1: 'cb' cấm<br/>left = 1"] --> B["right = 4: 'aaa' cấm<br/>(start 2) left = 3"]
    B --> C["right = 5: 'aaa' cấm<br/>(start 3) left = 4"]
    C --> D["right = 7: cửa sổ<br/>'aabc', dài 4"]
    D --> E(["Đáp án 4"])
```

### Các bước giải

1. Đưa các từ cấm vào tập `banned`, ghi lại độ dài lớn nhất `L`.
2. `left = 0`, `best = 0`. Với mỗi `right`:
   - Với `start` từ `right` lùi về `max(left, right - L + 1)`: nếu `word[start..right]` thuộc `banned` thì `left = start + 1` và dừng.
   - `best = max(best, right - left + 1)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n · L²) với L ≤ 10: mỗi vị trí tạo tối đa L chuỗi con, mỗi chuỗi dài tối đa L để băm (cộng chi phí dựng tập băm).
- **Bộ nhớ:** O(tổng độ dài các từ cấm) cho tập băm.

### Sau bài này bạn nên biết

- "Chuỗi con hợp lệ thì chuỗi con của nó cũng hợp lệ" → cửa sổ trượt.
- Khi mở rộng cửa sổ, chỉ kiểm tra **phần mới**: những chuỗi con kết thúc tại vị trí vừa thêm.
- Ràng buộc nhỏ ẩn trong đề (từ dài ≤ 10) thường là chìa khoá độ phức tạp; hãy đọc kỹ giới hạn.
- Nếu từ cấm dài hơn, có thể thay tập băm bằng **trie của các từ đảo ngược** hoặc Aho-Corasick để tránh băm lại nhiều lần.

### Bài nâng cao gợi ý

- [3. Longest Substring Without Repeating Characters](#p0003): cửa sổ trượt kinh điển, điều kiện "không lặp ký tự".
- [1032. Stream of Characters](16-cay-tien-to-trie.md#p1032): kiểm tra hậu tố của luồng ký tự với tập từ, dùng trie đảo ngược.
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): cấu trúc dữ liệu để tăng tốc khi từ cấm dài.
- [76. Minimum Window Substring](#p0076): cửa sổ trượt với điều kiện phức tạp hơn, tìm đoạn ngắn nhất.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)

---

## <a id="p2799"></a>2799. Count Complete Subarrays in an Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-complete-subarrays-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/2799-count-complete-subarrays-in-an-array/) · **[▶ Xem hoạt hình](../../medium/2799-count-complete-subarrays-in-an-array/animation.html)**

### Bài toán hỏi gì

Gọi một mảng con liên tiếp là "đầy đủ" nếu nó chứa **mọi** giá trị phân biệt có trong cả mảng. Đếm số mảng con đầy đủ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countCompleteSubarrays(nums: int[]) → int`

```text
nums = [1, 3, 1, 2, 2]
→ 4

nums = [5, 5, 5, 5]
→ 10

nums = [1]
→ 1
```

### Giải thích ví dụ

Cả mảng có ba giá trị phân biệt `1, 2, 3`. Các mảng con chứa đủ cả ba là `[1, 3, 1, 2]`, `[1, 3, 1, 2, 2]`, `[3, 1, 2]` và `[3, 1, 2, 2]`, tổng cộng 4.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ 2000`

### Cách nghĩ

- **Ngây thơ:** với mỗi điểm đầu `i`, kéo dài điểm cuối và đếm số giá trị phân biệt bằng tập hợp, O(n²). Chạy được với n = 1000 của đề, nhưng có cách tốt hơn và tổng quát hơn.
- **Quan sát đơn điệu:** nếu `nums[i..r]` đã đầy đủ thì mở rộng sang trái (`i' < i`) vẫn đầy đủ, vì chỉ thêm phần tử. Vậy với mỗi điểm cuối `r`, các điểm đầu hợp lệ là một **tiền tố** `0..left-1`.
- Hơn nữa khi `r` tăng, ranh giới `left` chỉ tiến sang phải, không bao giờ lùi. Hai tính chất này là dấu hiệu của **cửa sổ trượt**.
- Cách đếm: thêm `nums[r]` vào cửa sổ; **trong khi** cửa sổ `[left, r]` vẫn đủ `total` giá trị phân biệt thì bỏ `nums[left]` và tăng `left`. Khi dừng, mọi điểm đầu `0..left-1` đều cho mảng con đầy đủ kết thúc tại `r`, nên cộng `left` vào đáp án.
- Mẹo này ("co cửa sổ đến khi vừa hết hợp lệ, rồi cộng `left`") đếm các mảng con **có ít nhất** một điều kiện, một biến thể rất hay gặp.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ, như [3. Longest Substring Without Repeating Characters](#p0003) hay [76. Minimum Window Substring](#p0076).
- Bảng băm đếm tần suất trong cửa sổ và biến `have` đếm số giá trị phân biệt.

### Ý tưởng và sơ đồ

Một bước của vòng lặp:

```mermaid
flowchart TD
    A["Thêm nums[r] vào cửa sổ"] --> Q{"have == total?"}
    Q -- "Có" --> D["Bỏ nums[left], left = left + 1"] --> Q
    Q -- "Không" --> C["Cộng left vào đáp án"]
    C --> N["r = r + 1"]
```

Lần theo `nums = [1, 3, 1, 2, 2]`, `total = 3`:

```mermaid
flowchart LR
    R0["r = 0: {1}<br/>left = 0, +0"] --> R1["r = 1: {1,3}<br/>left = 0, +0"]
    R1 --> R2["r = 2: {1,3}<br/>left = 0, +0"]
    R2 --> R3["r = 3: đủ 3 giá trị<br/>co tới left = 2, +2"]
    R3 --> R4["r = 4: [1,2,2] thiếu 3<br/>left = 2, +2"]
    R4 --> T(["Tổng = 4"])
```

Ở `r = 3`, cửa sổ `[0..3]` và `[1..3]` đều đầy đủ; bỏ thêm `nums[1] = 3` thì mất giá trị 3, nên dừng ở `left = 2`: có 2 điểm đầu hợp lệ.

### Các bước giải

1. `total` = số giá trị phân biệt của cả mảng.
2. Duy trì bảng đếm của cửa sổ và `have` = số giá trị phân biệt trong cửa sổ.
3. Với mỗi `r`: thêm `nums[r]`; trong khi `have == total`, bỏ `nums[left]` và tăng `left`; cộng `left` vào đáp án.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra khỏi cửa sổ đúng một lần.
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- Điều kiện **đơn điệu** theo việc mở rộng mảng con là chìa khóa để dùng cửa sổ trượt.
- Hai cách đếm: "cộng `left` sau khi co" (đếm mảng con có ít nhất điều kiện) và "cộng `r - left + 1`" (đếm mảng con có nhiều nhất điều kiện).
- Một bài "đúng bằng k" thường giải bằng `atMost(k) - atMost(k - 1)`.

### Bài nâng cao gợi ý

- [1358. Number of Substrings Containing All Three Characters](#p1358): y hệt mẫu "chứa đủ mọi loại", trên chuỗi.
- [992. Subarrays with K Different Integers](#p0992): đúng `k` giá trị phân biệt, dùng hiệu của hai lần "nhiều nhất".
- [2537. Count the Number of Good Subarrays](#p2537): cùng mẹo cộng `left`, nhưng điều kiện là số cặp bằng nhau.
- [76. Minimum Window Substring](#p0076): cửa sổ nhỏ nhất chứa đủ ký tự, cùng cơ chế co cửa sổ.

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)

---

## <a id="p2831"></a>2831. Find the Longest Equal Subarray

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-longest-equal-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/2831-find-the-longest-equal-subarray/) · **[▶ Xem hoạt hình](../../medium/2831-find-the-longest-equal-subarray/animation.html)**

### Bài toán hỏi gì

Được xóa tối đa `k` phần tử khỏi mảng. Sau khi xóa, tìm độ dài lớn nhất của một đoạn liên tiếp mà mọi phần tử đều bằng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestEqualSubarray(nums: int[], k: int) → int`

```text
nums = [1, 3, 2, 3, 1, 3], k = 3
→ 3

nums = [1, 1, 2, 2, 1, 1], k = 2
→ 4

nums = [1], k = 0
→ 1
```

### Giải thích ví dụ

Xóa số `2` ở chỉ số 2 và số `1` ở chỉ số 4, còn lại `[1, 3, 3, 3]`, có ba số `3` liền nhau. Mảng chỉ có ba số `3` và hai số `1` nên không thể dài hơn 3.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ nums.length`
- `0 ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi đoạn `[l, r]`, đếm giá trị xuất hiện nhiều nhất; nếu số phần tử còn lại ≤ `k` thì có thể xóa chúng. O(n²) đoạn, quá chậm với n = 10^5.
- **Câu hỏi mở khóa:** đoạn bằng nhau cuối cùng gồm toàn giá trị nào? Nếu **cố định giá trị `v`**, đoạn đó đến từ một khúc của mảng gốc bắt đầu và kết thúc ở hai bản sao của `v`; mọi thứ ở giữa không phải `v` đều phải xóa.
- Gọi các vị trí của `v` là `pos[0] < pos[1] < ...`. Giữ các bản sao từ `left` tới `right` tốn `pos[right] − pos[left] − (right − left)` lần xóa (độ dài khúc trừ số bản sao `v`), và cho `right − left + 1` phần tử bằng nhau.
- Chi phí này **tăng** khi `right` tăng hoặc `left` giảm: đúng điều kiện đơn điệu để dùng **cửa sổ trượt** trên danh sách vị trí của từng giá trị.
- Mỗi chỉ số thuộc đúng một danh sách, nên tổng công việc của mọi cửa sổ là O(n).

### Kiến thức cần có trước

- Cửa sổ trượt với điều kiện đơn điệu, như [3. Longest Substring Without Repeating Characters](#p0003) hay [1004. Max Consecutive Ones III](#p1004).
- Gom chỉ số theo giá trị bằng bảng băm.

### Ý tưởng và sơ đồ

Biến đổi bài toán:

```mermaid
flowchart TD
    A["Mảng nums, ngân sách k"] --> B["Gom chỉ số theo giá trị:<br/>v -> pos[]"]
    B --> C["Với mỗi danh sách pos[]"]
    C --> D["Cửa sổ left..right<br/>chi phí = pos[right] - pos[left] - (right - left)"]
    D --> Q{"chi phí > k?"}
    Q -- "Có" --> L["left = left + 1"] --> D
    Q -- "Không" --> U["cập nhật đáp án: right - left + 1"]
```

Lần theo `nums = [1, 3, 2, 3, 1, 3]`, `k = 3`, giá trị 3 có `pos = [1, 3, 5]`:

```mermaid
flowchart LR
    W0["right=0: [1]<br/>chi phí 0, độ dài 1"] --> W1["right=1: [1,3]<br/>chi phí 3-1-1 = 1, độ dài 2"]
    W1 --> W2["right=2: [1,3,5]<br/>chi phí 5-1-2 = 2, độ dài 3"]
    W2 --> R(["Giá trị 3 cho 3"])
```

Xóa hai phần tử (số 2 và số 1 ở giữa) là được ba số 3 liền nhau; giá trị 1 chỉ cho tối đa 2, nên đáp án là 3.

### Các bước giải

1. Gom chỉ số của từng giá trị vào một danh sách (đã tăng dần sẵn).
2. Với mỗi danh sách, trượt `right`; trong khi chi phí của `left..right` vượt `k`, tăng `left`.
3. Cập nhật đáp án bằng `right − left + 1`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra khỏi một cửa sổ một lần.
- **Bộ nhớ:** O(n) cho các danh sách vị trí.

### Sau bài này bạn nên biết

- Mẹo **cố định giá trị đích** rồi xét riêng các vị trí của nó biến bài "đoạn bằng nhau sau khi xóa" thành cửa sổ trượt đơn giản.
- Chi phí "số phần tử khác `v` giữa hai bản sao" = khoảng cách chỉ số trừ số bản sao: công thức gọn, không cần đếm lại.
- Phân biệt với [424. Longest Repeating Character Replacement](#p0424): ở đó phần tử bị **thay**, nên độ dài đoạn tính cả phần bị thay; ở đây phần tử bị **xóa**, nên chỉ tính số bản sao giữ lại.
- Có thể giải bằng tìm nhị phân trên đáp án, nhưng cửa sổ trượt trên danh sách vị trí gọn hơn.

### Bài nâng cao gợi ý

- [424. Longest Repeating Character Replacement](#p0424): biến thể "thay thế" thay cho "xóa".
- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt với ngân sách lật bit.
- [1838. Frequency of the Most Frequent Element](#p1838): cửa sổ trượt với chi phí tăng giá trị để bằng nhau.

### Bài liên quan (cùng tag)

- [1477. Find Two Non-overlapping Sub-arrays Each With Target Sum](10-quy-hoach-dong.md#p1477) (Array, Binary Search, Hash Table, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Binary Search, Hash Table, Sliding Window)
- [2009. Minimum Number of Operations to Make Array Continuous](#p2009) (Array, Binary Search, Hash Table, Sliding Window)
- [3134. Find the Median of the Uniqueness Array](#p3134) (Array, Binary Search, Hash Table, Sliding Window)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p2841"></a>2841. Maximum Sum of Almost Unique Subarray

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/2841-maximum-sum-of-almost-unique-subarray/) · **[▶ Xem hoạt hình](../../medium/2841-maximum-sum-of-almost-unique-subarray/animation.html)**

### Bài toán hỏi gì

Xét mọi đoạn con liên tiếp dài đúng `k` phần tử. Trong các đoạn có ít nhất `m` giá trị khác nhau, tìm tổng lớn nhất; nếu không có đoạn nào thỏa thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSum(nums: int[], m: int, k: int) → int`

```text
nums = [2, 6, 7, 3, 1, 7], m = 3, k = 4
→ 18

nums = [5, 9, 9, 2, 4, 5, 4], m = 1, k = 3
→ 23

nums = [1, 2, 1, 2, 1, 2, 1], m = 3, k = 3
→ 0
```

### Giải thích ví dụ

Có ba đoạn dài 4: `[2, 6, 7, 3]` tổng 18, `[6, 7, 3, 1]` tổng 17 và `[7, 3, 1, 7]` tổng 18. Đoạn nào cũng có ít nhất 3 giá trị khác nhau, nên lấy tổng lớn nhất là 18.

### Giới hạn

- `1 ≤ nums.length ≤ 2·10⁴`
- `1 ≤ m ≤ k ≤ nums.length`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi điểm bắt đầu, cộng `k` phần tử và đưa chúng vào một tập để đếm số giá trị khác nhau. Có khoảng `n` đoạn, mỗi đoạn tốn O(k), tổng O(n·k), quá chậm khi cả `n` và `k` cỡ 2·10⁴.
- **Quan sát:** hai đoạn liền nhau `[i-k+1..i]` và `[i-k+2..i+1]` chỉ khác nhau đúng hai phần tử: một phần tử ra, một phần tử vào. Tính lại từ đầu là lãng phí.
- Vậy dùng **cửa sổ trượt kích thước cố định**, cập nhật hai đại lượng theo từng bước:
  - tổng của cửa sổ: cộng phần tử vào, trừ phần tử ra;
  - số giá trị khác nhau: giữ bảng băm "giá trị → số lần xuất hiện trong cửa sổ", xóa khóa khi đếm về 0. Số khóa chính là số giá trị khác nhau.
- Khác với cửa sổ co giãn, ở đây độ dài cố định nên không cần vòng `while`: mỗi bước chỉ thêm một, bớt một.

### Kiến thức cần có trước

- Cửa sổ trượt độ dài cố định, ví dụ [643. Maximum Average Subarray I](#p0643).
- Bảng băm đếm tần suất, xóa khóa khi đếm về 0.
- Tràn số: tổng có thể tới `k·10⁹`, cần số nguyên 64 bit trong C#.

### Ý tưởng và sơ đồ

Một bước trượt của cửa sổ:

```mermaid
flowchart TD
    A["Thêm nums[i]: sum += x, cnt[x] += 1"] --> Q{"i >= k?"}
    Q -- "có" --> R["Bỏ y = nums[i-k]: sum -= y, cnt[y] -= 1<br/>xóa khóa nếu cnt[y] = 0"]
    Q -- "không" --> C
    R --> C{"Cửa sổ đủ k và số khóa >= m?"}
    C -- "có" --> B["best = max(best, sum)"]
    C -- "không" --> N["i + 1"]
    B --> N
```

Lần theo `nums = [2, 6, 7, 3, 1, 7]`, `m = 3`, `k = 4`:

```mermaid
flowchart LR
    W1["[2,6,7,3]<br/>4 giá trị, tổng 18"] --> W2["[6,7,3,1]<br/>4 giá trị, tổng 17"]
    W2 --> W3["[7,3,1,7]<br/>3 giá trị, tổng 18"]
    W3 --> R(["best = 18"])
```

### Các bước giải

1. Khởi tạo bảng đếm rỗng, `sum = 0`, `best = 0`.
2. Với mỗi `i`: thêm `nums[i]` vào tổng và bảng đếm.
3. Nếu `i >= k`: bỏ `nums[i - k]` khỏi tổng và bảng đếm, xóa khóa khi đếm về 0.
4. Nếu `i >= k - 1` và bảng có ít nhất `m` khóa: cập nhật `best`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử vào và ra cửa sổ một lần, thao tác băm trung bình O(1).
- **Bộ nhớ:** O(k) cho bảng đếm.

### Sau bài này bạn nên biết

- Cửa sổ **cố định** chỉ cần "thêm một, bớt một"; cửa sổ **co giãn** mới cần vòng `while`.
- Duy trì "số giá trị khác nhau" bằng kích thước bảng băm, nhớ **xóa khóa** khi đếm về 0, nếu không kích thước sẽ sai.
- Giá trị mặc định khi không có đoạn hợp lệ (ở đây là 0) phải đọc kỹ từ đề.

### Bài nâng cao gợi ý

- [2461. Maximum Sum of Distinct Subarrays With Length K](#p2461): gần như y hệt, nhưng yêu cầu mọi phần tử trong cửa sổ đều khác nhau.
- [3. Longest Substring Without Repeating Characters](#p0003): cửa sổ co giãn với điều kiện không lặp ký tự.
- [992. Subarrays with K Different Integers](#p0992): đếm đoạn có đúng `k` giá trị khác nhau, khó hơn một bậc.

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)

---

## <a id="p2875"></a>2875. Minimum Size Subarray in Infinite Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/) · [Lời giải 4 ngôn ngữ](../../medium/2875-minimum-size-subarray-in-infinite-array/) · **[▶ Xem hoạt hình](../../medium/2875-minimum-size-subarray-in-infinite-array/animation.html)**

### Bài toán hỏi gì

Tưởng tượng mảng số dương `nums` được nối với chính nó vô hạn lần. Tìm độ dài đoạn con liên tiếp ngắn nhất của mảng vô hạn đó có tổng đúng bằng `target`, hoặc -1 nếu không có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSizeSubarray(nums: int[], target: int) → int`

```text
nums = [1, 2, 3], target = 5
→ 2

nums = [1, 1, 1, 2, 3], target = 4
→ 2

nums = [2, 4, 6, 8], target = 3
→ -1
```

### Giải thích ví dụ

Đoạn `[2, 3]` có tổng 5 và dài 2; không có số `5` nào nên không thể chỉ dùng một phần tử. Ở ví dụ thứ hai, số `3` cuối một bản sao đứng cạnh số `1` đầu bản sao kế tiếp, `3 + 1 = 4`, cũng dài 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ target ≤ 10⁹`

### Cách nghĩ

- **Vấn đề:** mảng vô hạn, `target` có thể rất lớn (tới 10^9), nên không thể trượt cửa sổ trên một mảng "đủ dài" nào đó cho chắc.
- **Quan sát 1, tách các bản sao trọn vẹn:** gọi `total` là tổng của `nums`, `n` là độ dài. Một đoạn dài `L = q·n + r` (với `r < n`) gồm đúng `q` bản sao trọn vẹn (tổng `q·total`) cộng một phần `r` phần tử liên tiếp vòng quanh. Vì mọi số đều dương, phần lẻ có tổng nhỏ hơn `total`. Từ `q·total + phần lẻ = target` suy ra `q` buộc phải là `target // total` và phần lẻ phải có tổng `rem = target % total`.
- **Quan sát 2, phần lẻ nằm gọn trong hai bản sao:** phần lẻ dài dưới `n` phần tử, nên nó là một đoạn con của `nums + nums`. Bài toán còn lại là: tìm đoạn ngắn nhất có tổng đúng `rem` trong mảng dài `2n` toàn số dương.
- **Số dương thì dùng cửa sổ trượt:** mở rộng bên phải, khi tổng vượt `rem` thì co bên trái. Mỗi lần tổng đúng bằng `rem`, cập nhật độ dài ngắn nhất.
- Trường hợp `rem = 0`: chỉ cần `q` bản sao, đáp án là `q·n`.

### Kiến thức cần có trước

- Cửa sổ trượt trên mảng số dương, như [209. Minimum Size Subarray Sum](#p0209).
- Kỹ thuật "nhân đôi mảng" để xử lý đoạn vòng (chỉ số `i % n`).
- Phép chia lấy nguyên và lấy dư.

### Ý tưởng và sơ đồ

Phân rã đáp án:

```mermaid
flowchart TD
    T["target"] --> D["q = target // total<br/>rem = target % total"]
    D --> Q{"rem == 0?"}
    Q -- "Có" --> A(["Đáp án q * n"])
    Q -- "Không" --> W["Cửa sổ trượt trên nums + nums<br/>tìm đoạn ngắn nhất tổng rem"]
    W --> F{"Tìm thấy?"}
    F -- "Có, độ dài w" --> B(["Đáp án q * n + w"])
    F -- "Không" --> C(["Trả về -1"])
```

Ví dụ `nums = [1, 1, 1, 2, 3]`, `target = 4`: `total = 8`, `q = 0`, `rem = 4`. Trên mảng nhân đôi `1 1 1 2 3 | 1 1 1 2 3`:

```mermaid
flowchart LR
    A["[1 1 1] tổng 3"] --> B["[1 1 1 2] tổng 5<br/>vượt, co trái"]
    B --> C["[1 1 2] tổng 4<br/>độ dài 3"]
    C --> D["... [3 | 1] tổng 4<br/>vắt qua ranh giới<br/>độ dài 2"]
    D --> R(["Đáp án 2"])
```

Đoạn tốt nhất `[3, 1]` vắt qua chỗ nối giữa hai bản sao: đó là lý do cần nhân đôi mảng.

### Các bước giải

1. Tính `total`, `q = target // total`, `rem = target % total`. Nếu `rem == 0`, trả về `q·n`.
2. Trượt cửa sổ trên các chỉ số `0..2n-1` (phần tử `nums[i % n]`): cộng phần tử mới vào tổng; trong khi tổng `> rem`, bỏ phần tử trái.
3. Mỗi khi tổng `== rem`, cập nhật độ dài ngắn nhất `w`.
4. Trả về `q·n + w`, hoặc -1 nếu không có `w`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số trong `2n` vào và ra cửa sổ một lần.
- **Bộ nhớ:** O(1), không cần dựng mảng nhân đôi thật.

### Sau bài này bạn nên biết

- Với cấu trúc lặp vô hạn, hãy **tách phần lặp trọn vẹn** ra bằng phép chia, phần còn lại thường nhỏ và hữu hạn.
- Đoạn vòng ngắn hơn `n` luôn nằm trong `nums + nums`; dùng `i % n` thay vì sao chép mảng.
- Cửa sổ trượt "co khi vượt" chỉ đúng khi mọi phần tử **dương**; với số âm phải chuyển sang tổng tiền tố + bảng băm.
- `total` có thể tới 10^10: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [209. Minimum Size Subarray Sum](#p0209): cửa sổ trượt cơ bản trên số dương.
- [918. Maximum Sum Circular Subarray](10-quy-hoach-dong.md#p0918): một bài khác về đoạn vòng trên mảng.
- [1590. Make Sum Divisible by P](18-mang-cong-don-va-cay-fenwick.md#p1590): tổng tiền tố modulo + bảng băm, khi cửa sổ trượt không áp dụng được.
- [862. Shortest Subarray with Sum at Least K](#p0862): đoạn ngắn nhất khi có số âm, cần hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Prefix Sum, Sliding Window)
- [1248. Count Number of Nice Subarrays](#p1248) (Array, Hash Table, Prefix Sum, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Hash Table, Prefix Sum, Sliding Window)
- [3969. Valid Subarrays With Matching Sum Digits I](#p3969) (Array, Hash Table, Prefix Sum, Sliding Window)
- [4033. Valid K-Unique Subarrays I](18-mang-cong-don-va-cay-fenwick.md#p4033) (Array, Hash Table, Prefix Sum, Sliding Window)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Prefix Sum, Sliding Window)

---

## <a id="p2904"></a>2904. Shortest and Lexicographically Smallest Beautiful String

**Độ khó:** Trung bình · **Tag:** String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/) · [Lời giải 4 ngôn ngữ](../../medium/2904-shortest-and-lexicographically-smallest-beautiful-string/) · **[▶ Xem hoạt hình](../../medium/2904-shortest-and-lexicographically-smallest-beautiful-string/animation.html)**

### Bài toán hỏi gì

Trong một chuỗi nhị phân, xét các chuỗi con chứa **đúng `k` chữ số 1**. Trả về chuỗi con ngắn nhất trong số đó; nếu nhiều chuỗi cùng độ dài thì lấy chuỗi nhỏ nhất theo thứ tự từ điển; nếu không có thì trả về chuỗi rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shortestBeautifulSubstring(s: string, k: int) → string`

```text
s = "100011001", k = 3
→ "11001"

s = "1011", k = 2
→ "11"

s = "000", k = 1
→ ""
```

### Giải thích ví dụ

Các số 1 nằm ở vị trí 0, 4, 5, 8. Chuỗi con chứa ba số 1 đầu ngắn nhất là `"100011"` dài 6, còn chứa ba số 1 cuối là `"11001"` dài 5. Chuỗi thứ hai ngắn hơn nên được chọn.

### Giới hạn

- `1 ≤ s.length ≤ 100`
- `1 ≤ k ≤ s.length`

### Cách nghĩ

- **Ngây thơ:** sinh mọi chuỗi con O(n²), đếm số 1 của mỗi chuỗi O(n): O(n³). Với `n ≤ 100` vẫn chạy, nhưng có cách gọn hơn.
- **Quan sát:** một chuỗi con ngắn nhất có `k` số 1 thì **bắt đầu và kết thúc bằng 1**: nếu đầu hay cuối là 0 thì bỏ nó đi vẫn còn đủ `k` số 1 và ngắn hơn. Vậy ứng viên chỉ là các đoạn từ một số 1 đến số 1 thứ `k` tính từ nó.
- Các đoạn đó được liệt kê tự nhiên bằng **cửa sổ trượt**: đẩy đầu phải lần lượt, và mỗi lần đầu trái phải bỏ bớt khi (a) có quá `k` số 1, hoặc (b) ký tự ở đầu trái là 0 (số 0 thừa ở đầu không bao giờ có ích).
- Khi cửa sổ có đúng `k` số 1, so sánh với đáp án tốt nhất theo cặp **(độ dài, chuỗi)**. Cửa sổ có thể kết thúc bằng số 0, nhưng khi đó nó dài hơn cửa sổ đã kết thúc ở số 1 trước đó, nên không bao giờ thắng: không cần xử lý riêng.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ, ví dụ [76. Minimum Window Substring](#p0076).
- So sánh chuỗi theo thứ tự từ điển (C# dùng `string.CompareOrdinal`).
- Đếm chuỗi con có đúng `k` phần tử thỏa điều kiện, như [1248. Count Number of Nice Subarrays](#p1248).

### Ý tưởng và sơ đồ

Vòng lặp của cửa sổ:

```mermaid
flowchart TD
    R["right tiến 1 bước<br/>cập nhật ones"] --> Q{"ones > k hoặc s[left] == '0'?"}
    Q -- "Có" --> L["bỏ s[left], left++"]
    L --> Q
    Q -- "Không" --> C{"ones == k?"}
    C -- "Có" --> U["so sánh s[left..right] với best<br/>theo (độ dài, chuỗi)"]
    C -- "Không" --> R
    U --> R
```

Vết chạy với `s = "100011001"`, `k = 3`:

```mermaid
flowchart LR
    A["right=5: '100011'<br/>dài 6, best đầu tiên"] --> B["right=6, 7: thêm số 0<br/>cửa sổ dài hơn, không thắng"]
    B --> C["right=8: số 1 thứ tư<br/>bỏ '1000' ở đầu trái"]
    C --> D["cửa sổ '11001'<br/>dài 5 < 6, best mới"]
    D --> E(["Đáp án '11001'"])
```

### Các bước giải

1. `left = 0`, `ones = 0`, `best = ""`.
2. Với mỗi `right`: nếu `s[right] == '1'` thì tăng `ones`.
3. Trong khi `ones > k` hoặc `s[left] == '0'`: bớt `s[left]` khỏi bộ đếm và tăng `left`.
4. Nếu `ones == k`: lấy `s[left..right]`, thay `best` nếu ngắn hơn, hoặc cùng độ dài mà nhỏ hơn theo từ điển.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n²) trong trường hợp xấu vì mỗi lần so sánh chuỗi tốn O(n); bản thân cửa sổ chỉ O(n).
- **Bộ nhớ:** O(n) cho chuỗi tốt nhất.

### Sau bài này bạn nên biết

- Với yêu cầu "ngắn nhất", hãy hỏi: **hai đầu của đáp án phải trông thế nào?** Câu trả lời thường thu hẹp tập ứng viên rất mạnh.
- Thứ tự từ điển phụ xử lý gọn bằng cách so theo cặp `(độ dài, chuỗi)`.
- Một cách khác: lưu vị trí các số 1 vào mảng `pos`, ứng viên là `s[pos[i] .. pos[i+k-1]]`; cách này còn rõ ràng hơn cửa sổ.

### Bài nâng cao gợi ý

- [76. Minimum Window Substring](#p0076): cửa sổ ngắn nhất chứa đủ một tập ký tự, dạng tổng quát của ý "co đầu trái khi thừa".
- [930. Binary Subarrays With Sum](#p0930): đếm mảng con nhị phân có đúng tổng cho trước.
- [1248. Count Number of Nice Subarrays](#p1248): đếm mảng con có đúng `k` số lẻ, kỹ thuật "đúng k = nhiều nhất k trừ nhiều nhất k-1".
- [992. Subarrays with K Different Integers](#p0992): cùng mẹo "đúng k" nhưng với số giá trị khác nhau.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Sliding Window, String)

---

## <a id="p2953"></a>2953. Count Complete Substrings

**Độ khó:** Khó · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-complete-substrings/) · [Lời giải 4 ngôn ngữ](../../hard/2953-count-complete-substrings/) · **[▶ Xem hoạt hình](../../hard/2953-count-complete-substrings/animation.html)**

### Bài toán hỏi gì

Đếm số chuỗi con thỏa hai điều kiện: mỗi chữ cái có mặt trong đó xuất hiện đúng `k` lần, và hai ký tự kề nhau bất kỳ cách nhau không quá 2 vị trí trong bảng chữ cái.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countCompleteSubstrings(word: string, k: int) → int`

```text
word = "igigee", k = 2
→ 3

word = "aaabbbccc", k = 3
→ 6

word = "a", k = 1
→ 1
```

### Giải thích ví dụ

Ba chuỗi con đạt yêu cầu là `"igig"` (mỗi chữ `i`, `g` hai lần), `"ee"` (chữ `e` hai lần) và cả chuỗi `"igigee"` (ba chữ, mỗi chữ hai lần). Các cặp kề nhau `i, g` và `g, e` đều cách đúng 2 vị trí trong bảng chữ cái nên hợp lệ.

### Giới hạn

- `1 ≤ word.length ≤ 10⁵`
- `word` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ k ≤ word.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi điểm đầu, kéo dài và kiểm tra bảng tần suất 26 chữ: O(26·n²). Với n = 10⁵ là quá chậm.
- **Tách hai điều kiện:** điều kiện "kề nhau cách ≤ 2" không phụ thuộc vào tần suất. Nếu hai ký tự liền nhau cách nhau > 2 thì **không** chuỗi hợp lệ nào đi qua chỗ đó. Vậy cắt chuỗi tại các chỗ đó thành các **mảnh** độc lập, và trong mỗi mảnh chỉ còn lo điều kiện tần suất.
- **Câu hỏi then chốt:** chuỗi con có `m` chữ cái khác nhau, mỗi chữ đúng `k` lần, thì dài bao nhiêu? Đúng `m·k`. Độ dài bị **cố định** khi biết `m`, và `m` chỉ từ 1 tới 26.
- **Cửa sổ cố định độ dài:** với mỗi `m`, trượt một cửa sổ dài `m·k` trên mảnh. Đếm `exact` = số chữ cái có tần suất đúng bằng `k` trong cửa sổ. Cửa sổ hợp lệ khi `exact == m`: khi đó `m` chữ ấy chiếm trọn `m·k` vị trí nên không còn chữ nào khác.
- Cửa sổ trượt "co giãn" thông thường không dùng được vì điều kiện "đúng `k` lần" không đơn điệu; cố định độ dài là cách gỡ nút thắt đó.

### Kiến thức cần có trước

- Cửa sổ trượt độ dài cố định, như [438. Find All Anagrams in a String](#p0438).
- Bảng tần suất 26 chữ cái.
- Kỹ thuật chia bài toán theo một tham số nhỏ (ở đây là số chữ cái khác nhau `m`), như [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395).

### Ý tưởng và sơ đồ

Toàn cảnh lời giải:

```mermaid
flowchart TD
    A["word"] --> B["Cắt tại chỗ hai ký tự kề nhau cách > 2"]
    B --> C["Mỗi mảnh xử lý độc lập"]
    C --> D["Với m = 1..26: cửa sổ dài m·k"]
    D --> E{"exact == m?"}
    E -- "Có" --> F["Đếm cửa sổ"]
    E -- "Không" --> G["Trượt tiếp"]
```

Lần theo `word = "igigee"`, `k = 2`. Không có chỗ cắt (i, g, e cách nhau ≤ 2).

```mermaid
flowchart LR
    M1["m = 1, độ dài 2<br/>'ig' 'gi' 'ig' 'ge' 'ee'<br/>chỉ 'ee' hợp lệ"] --> M2["m = 2, độ dài 4<br/>'igig' hợp lệ<br/>'gige', 'igee' không"]
    M2 --> M3["m = 3, độ dài 6<br/>'igigee' hợp lệ"]
    M3 --> R(["Tổng = 3"])
```

Cập nhật `exact` khi một ký tự vào hoặc ra: nếu tần suất vừa thành `k` thì `exact` tăng; nếu vừa rời khỏi `k` (thành `k+1` hoặc `k-1`) thì `exact` giảm. Mỗi bước O(1).

### Các bước giải

1. Duyệt `word`, cắt thành các mảnh tối đại mà hai ký tự liền nhau cách nhau ≤ 2.
2. Với mỗi mảnh và mỗi `m` từ 1 tới 26 sao cho `m·k` không vượt độ dài mảnh: trượt cửa sổ dài `m·k`.
3. Duy trì mảng tần suất và `exact`; đếm cửa sổ có `exact == m`.
4. Cộng tất cả lại.

### Độ phức tạp

- **Thời gian:** O(26·n): với mỗi `m`, mỗi mảnh được trượt qua một lần.
- **Bộ nhớ:** O(1) ngoài chuỗi đầu vào (26 bộ đếm).

### Sau bài này bạn nên biết

- Khi có nhiều điều kiện, tách điều kiện "cục bộ" (kề nhau) ra trước để chia nhỏ bài toán.
- Điều kiện "đúng k" không đơn điệu; cố định thêm một tham số nhỏ (số loại phân biệt) để có cửa sổ độ dài cố định.
- Biến đếm `exact` tránh phải quét lại 26 chữ ở mỗi bước.

### Bài nâng cao gợi ý

- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395): cũng lặp theo số chữ cái khác nhau rồi trượt cửa sổ.
- [438. Find All Anagrams in a String](#p0438): cửa sổ độ dài cố định với bảng tần suất.
- [1297. Maximum Number of Occurrences of a Substring](#p1297): cửa sổ cố định kèm giới hạn số chữ cái phân biệt.
- [76. Minimum Window Substring](#p0076): cửa sổ co giãn với biến đếm số loại đã đủ, đối chiếu với cách làm ở đây.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p2958"></a>2958. Length of Longest Subarray With at Most K Frequency

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/) · [Lời giải 4 ngôn ngữ](../../medium/2958-length-of-longest-subarray-with-at-most-k-frequency/) · **[▶ Xem hoạt hình](../../medium/2958-length-of-longest-subarray-with-at-most-k-frequency/animation.html)**

### Bài toán hỏi gì

Tìm độ dài mảng con liên tiếp dài nhất mà trong đó không giá trị nào xuất hiện quá `k` lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSubarrayLength(nums: int[], k: int) → int`

```text
nums = [1, 2, 3, 1, 2, 3, 1, 2], k = 2
→ 6

nums = [1, 2, 1, 2, 1, 2, 1, 2], k = 1
→ 2

nums = [5, 5, 5, 5, 5, 5, 5], k = 4
→ 4
```

### Giải thích ví dụ

Sáu phần tử đầu `[1, 2, 3, 1, 2, 3]` chứa mỗi giá trị đúng 2 lần, vừa đủ `k = 2`. Lấy 7 phần tử thì đoạn đầu có ba số 1, đoạn cuối có ba số 2, đều vượt giới hạn, nên độ dài lớn nhất là 6.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm đầu, kéo dài và đếm tần suất cho tới khi vi phạm: O(n²). Với n = 10⁵ là quá chậm.
- **Câu hỏi then chốt:** tính hợp lệ có **đơn điệu** không? Nếu một mảng con hợp lệ thì mọi mảng con nằm trong nó cũng hợp lệ (bớt phần tử chỉ làm tần suất giảm). Ngược lại, nếu một mảng con vi phạm thì mở rộng nó vẫn vi phạm. Đây đúng là điều kiện để dùng **cửa sổ trượt** hai con trỏ.
- **Chỉ một giá trị có thể vượt:** khi thêm `nums[right]`, chỉ tần suất của chính giá trị đó tăng. Nên nếu cửa sổ vi phạm thì thủ phạm là `nums[right]`; co trái cho tới khi tần suất của nó về `k` là đủ, không cần kiểm tra lại các giá trị khác.
- Vì `left` chỉ tiến, không lùi, tổng số bước co là O(n).

### Kiến thức cần có trước

- Cửa sổ trượt co giãn, như [3. Longest Substring Without Repeating Characters](#p0003).
- Bảng băm đếm tần suất.

### Ý tưởng và sơ đồ

Một bước của vòng lặp:

```mermaid
flowchart TD
    A["Thêm x = nums[right]<br/>freq[x] + 1"] --> Q{"freq[x] > k?"}
    Q -- "Có" --> S["Bỏ nums[left]<br/>left = left + 1"] --> Q
    Q -- "Không" --> B["best = max(best, right - left + 1)"]
    B --> N["right = right + 1"]
```

Lần theo `nums = [1, 2, 3, 1, 2, 3, 1, 2]`, `k = 2`:

```mermaid
flowchart LR
    R5["right = 5<br/>[1,2,3,1,2,3]<br/>mỗi số 2 lần, dài 6"] --> R6["right = 6: thêm 1<br/>số 1 lên 3 lần<br/>bỏ nums[0], left = 1"]
    R6 --> R7["right = 7: thêm 2<br/>số 2 lên 3 lần<br/>bỏ nums[1], left = 2"]
    R7 --> T(["best = 6"])
```

### Các bước giải

1. Bảng tần suất rỗng, `left = 0`, `best = 0`.
2. Với mỗi `right`: tăng tần suất của `nums[right]`; trong khi tần suất đó lớn hơn `k`, giảm tần suất của `nums[left]` và tăng `left`.
3. Cập nhật `best` với `right - left + 1`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra cửa sổ tối đa một lần.
- **Bộ nhớ:** O(n) cho bảng tần suất trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Kiểm tra tính đơn điệu trước khi chọn cửa sổ trượt: "co lại thì vẫn hợp lệ".
- Khi chỉ phần tử vừa thêm có thể gây vi phạm, điều kiện vòng `while` chỉ cần nhìn phần tử đó.
- Với bài "đếm số mảng con hợp lệ" thay vì "dài nhất", cộng `right - left + 1` ở mỗi bước.

### Bài nâng cao gợi ý

- [3. Longest Substring Without Repeating Characters](#p0003): trường hợp `k = 1` trên chuỗi, bài cửa sổ trượt kinh điển.
- [424. Longest Repeating Character Replacement](#p0424): cửa sổ dài nhất với điều kiện dựa trên tần suất lớn nhất.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ chứa tối đa `k` phần tử "xấu".
- [2962. Count Subarrays Where Max Element Appears at Least K Times](#p2962): điều kiện tần suất đảo chiều, đếm thay vì tìm dài nhất.

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)

---

## <a id="p2962"></a>2962. Count Subarrays Where Max Element Appears at Least K Times

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/) · [Lời giải 4 ngôn ngữ](../../medium/2962-count-subarrays-where-max-element-appears-at-least-k-times/) · **[▶ Xem hoạt hình](../../medium/2962-count-subarrays-where-max-element-appears-at-least-k-times/animation.html)**

### Bài toán hỏi gì

Gọi `M` là giá trị lớn nhất của **cả mảng**. Đếm số mảng con liên tiếp chứa `M` ít nhất `k` lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countSubarrays(nums: int[], k: int) → int`

```text
nums = [1, 3, 2, 3, 3], k = 2
→ 6

nums = [1, 4, 2, 1], k = 3
→ 0

nums = [7], k = 1
→ 1
```

### Giải thích ví dụ

Giá trị lớn nhất là 3, nằm ở các chỉ số 1, 3, 4. Các đoạn chỉ số chứa ít nhất hai số 3 là `0..3`, `0..4`, `1..3`, `1..4`, `2..4` và `3..4`, tổng cộng 6 mảng con.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁶`
- `1 ≤ k ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp đầu/cuối và đếm số lần `M` xuất hiện: O(n²) cặp, quá chậm khi n tới 10^5.
- **Quan sát 1:** `M` là cố định cho cả mảng (không phải max của từng mảng con), nên điều kiện chỉ phụ thuộc vào **số bản sao của `M`** trong mảng con. Các phần tử khác chỉ là "đệm".
- **Quan sát 2 (tính đơn điệu):** nếu `nums[l..r]` hợp lệ thì kéo dài sang trái, `nums[l'..r]` với `l' < l`, cũng hợp lệ vì số bản sao chỉ tăng. Với mỗi đầu phải `r`, tập các đầu trái hợp lệ là một **tiền tố** `0..p`.
- Vậy với mỗi `r` chỉ cần biết `p`, và khi `r` tăng thì `p` không giảm: đây chính là **cửa sổ trượt**. Ta đẩy `left` sang phải chừng nào cửa sổ còn đủ `k` bản sao; sau đó `left` là đầu trái **đầu tiên không còn hợp lệ**, nên có đúng `left` đầu trái hợp lệ.
- Mẹo đếm "số mảng con kết thúc tại `r`" thay vì liệt kê từng mảng con là chìa khóa của cả một họ bài đếm mảng con.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ / cửa sổ trượt.
- Đếm mảng con theo đầu phải: tổng số mảng con = tổng theo `r` của số đầu trái hợp lệ.
- [3. Longest Substring Without Repeating Characters](#p0003): cửa sổ trượt co giãn kinh điển.

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 2, 3, 3]`, `k = 2`, `M = 3`:

```mermaid
flowchart TD
    A["r=0 (1): đếm=0, left=0, cộng 0"] --> B["r=1 (3): đếm=1, left=0, cộng 0"]
    B --> C["r=2 (2): đếm=1, left=0, cộng 0"]
    C --> D["r=3 (3): đếm=2 → co: bỏ 1, bỏ 3<br/>đếm=1, left=2, cộng 2"]
    D --> E["r=4 (3): đếm=2 → co: bỏ 2, bỏ 3<br/>đếm=1, left=4, cộng 4"]
    E --> R(["Tổng = 6"])
```

Vì sao cộng `left`: sau khi co, mọi đầu trái `0..left-1` đều cho cửa sổ chứa ít nhất `k` bản sao.

```mermaid
flowchart LR
    L["Đầu trái 0 .. left-1<br/>đủ k bản sao: hợp lệ"] --> X["left .. r<br/>chưa đủ k: không hợp lệ"]
```

### Các bước giải

1. Tìm `M = max(nums)`; đặt `count = 0`, `left = 0`, `total = 0`.
2. Với mỗi `r`: nếu `nums[r] == M` thì tăng `count`.
3. Trong khi `count >= k`: nếu `nums[left] == M` thì giảm `count`; tăng `left`.
4. Cộng `left` vào `total`.
5. Trả về `total` (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ đi tối đa n bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "đếm mảng con thỏa **ít nhất**" thường giải bằng cửa sổ co đến khi **vừa hết** thỏa, rồi cộng `left`.
- Bài "đếm mảng con thỏa **nhiều nhất**" thì ngược lại: co đến khi thỏa, rồi cộng `r - left + 1`.
- Kết quả có thể vượt 32 bit (cỡ n²/2), nhớ dùng `long` trong C#.

### Bài nâng cao gợi ý

- [713. Subarray Product Less Than K](#p0713): cửa sổ trượt đếm mảng con với điều kiện "nhiều nhất".
- [1358. Number of Substrings Containing All Three Characters](#p1358): cùng mẫu "ít nhất", cộng số đầu trái hợp lệ.
- [795. Number of Subarrays with Bounded Maximum](02-hai-con-tro.md#p0795): đếm mảng con theo giá trị lớn nhất, kết hợp hai lần đếm.
- [2302. Count Subarrays With Score Less Than K](#p2302): cửa sổ trượt với điều kiện phụ thuộc cả tổng lẫn độ dài.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p2968"></a>2968. Apply Operations to Maximize Frequency Score

**Độ khó:** Khó · **Tag:** Array, Binary Search, Sliding Window, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/) · [Lời giải 4 ngôn ngữ](../../hard/2968-apply-operations-to-maximize-frequency-score/) · **[▶ Xem hoạt hình](../../hard/2968-apply-operations-to-maximize-frequency-score/animation.html)**

### Bài toán hỏi gì

Được thực hiện tối đa `k` thao tác, mỗi thao tác tăng hoặc giảm một phần tử đi 1. Sau đó, điểm là số lần xuất hiện của giá trị phổ biến nhất. Tìm điểm lớn nhất có thể đạt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxFrequencyScore(nums: int[], k: int) → int`

```text
nums = [1, 2, 6, 4], k = 3
→ 3

nums = [1, 4, 4, 2, 4], k = 0
→ 3

nums = [5], k = 0
→ 1
```

### Giải thích ví dụ

Tăng `1` lên `2` tốn 1 thao tác, giảm `4` xuống `2` tốn 2 thao tác, vừa hết `k = 3`. Mảng thành `[2, 2, 6, 2]` với số 2 xuất hiện 3 lần. Để cả bốn số bằng nhau cần ít nhất 7 thao tác nên không đạt được 4.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `0 ≤ k ≤ 10¹⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi giá trị đích, với mỗi đích chọn các phần tử gần nhất cho đến khi hết ngân sách. Quá chậm.
- **Quan sát 1 (nhóm liền kề):** các phần tử ta gom về cùng một giá trị nên **gần nhau về giá trị**. Sau khi sắp xếp, nhóm tốt nhất luôn có thể chọn là một **đoạn liên tiếp**: nếu bỏ một phần tử ở giữa mà lấy một phần tử xa hơn, chi phí chỉ tăng.
- **Quan sát 2 (đích là trung vị):** để biến cả đoạn `a[l..r]` thành một giá trị với ít thao tác nhất, đích tối ưu là **trung vị** của đoạn (tổng khoảng cách tuyệt đối nhỏ nhất).
- **Quan sát 3 (tính đơn điệu):** bỏ bớt phần tử ở hai đầu không bao giờ làm chi phí tăng. Vậy nếu `a[l..r]` vừa túi tiền thì mọi đoạn con cũng vừa: điều kiện để dùng **cửa sổ trượt**.
- **Tính chi phí O(1):** với trung vị ở vị trí `m`, chi phí = (phần trái cần nâng lên) + (phần phải cần hạ xuống), tính từ **tổng tiền tố**: `a[m]·(m-l) - (pre[m]-pre[l])` cộng `(pre[r+1]-pre[m+1]) - a[m]·(r-m)`.
- Ghép lại: sắp xếp, tổng tiền tố, cửa sổ trượt với hàm chi phí O(1). Một bài "Khó" được giải bằng ba công cụ quen thuộc.

### Kiến thức cần có trước

- Sắp xếp và tổng tiền tố.
- Trung vị tối thiểu tổng khoảng cách tuyệt đối ([462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462)).
- Cửa sổ trượt co giãn ([3. Longest Substring Without Repeating Characters](#p0003)).

### Ý tưởng và sơ đồ

Chi phí của một đoạn, đưa về trung vị:

```mermaid
flowchart LR
    L["a[l..m-1]<br/>nâng lên a[m]"] --> M["a[m]<br/>trung vị"]
    R["a[m+1..r]<br/>hạ xuống a[m]"] --> M
    M --> C(["cost = phần trái + phần phải<br/>tính bằng tổng tiền tố"])
```

Ví dụ `nums = [1, 4, 4, 2, 10]`, `k = 4`, sau sắp xếp `[1, 2, 4, 4, 10]`:

```mermaid
flowchart TD
    A["r=2: [1,2,4] về 2, cost 3 ≤ 4<br/>độ dài 3"] --> B["r=3: [1,2,4,4] về 2, cost 5 > 4<br/>co: [2,4,4] về 4, cost 2"]
    B --> C["r=4: [2,4,4,10] cost 8 > 4<br/>co dần đến [10], cost 0"]
    C --> R(["Đáp án 3"])
```

### Các bước giải

1. Sắp xếp `nums` thành `a`, dựng tổng tiền tố `pre`.
2. Viết `cost(l, r)`: `m = (l + r) / 2`, trả về chi phí đưa `a[l..r]` về `a[m]` theo công thức trên.
3. Với mỗi `r`, trong khi `cost(l, r) > k` thì tăng `l`.
4. Cập nhật đáp án bằng `r - l + 1`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; cửa sổ trượt O(n) vì mỗi lần gọi `cost` là O(1).
- **Bộ nhớ:** O(n) cho bản sao và tổng tiền tố.

### Sau bài này bạn nên biết

- "Gom các phần tử về cùng một giá trị" + sắp xếp gần như luôn cho ra đoạn liên tiếp.
- Tổng tiền tố biến "chi phí đưa cả đoạn về một giá trị" thành phép tính O(1).
- `k` và chi phí có thể tới cỡ 10^14: dùng kiểu 64 bit.
- Có thể thay cửa sổ trượt bằng tìm kiếm nhị phân trên độ dài đáp án (O(n log n)), nhưng cửa sổ trượt gọn hơn.

### Bài nâng cao gợi ý

- [1838. Frequency of the Most Frequent Element](#p1838): phiên bản chỉ được tăng, đích là phần tử lớn nhất của cửa sổ.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): chi phí đưa cả mảng về trung vị.
- [2602. Minimum Operations to Make All Array Elements Equal](08-tim-kiem-nhi-phan.md#p2602): nhiều truy vấn đích, tính chi phí bằng tổng tiền tố và tìm kiếm nhị phân.
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448): thêm trọng số cho từng phần tử.

### Bài liên quan (cùng tag)

- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [3346. Maximum Frequency of an Element After Performing Operations I](#p3346) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [3347. Maximum Frequency of an Element After Performing Operations II](#p3347) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [3413. Maximum Coins From K Consecutive Bags](#p3413) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p2981"></a>2981. Find Longest Special Substring That Occurs Thrice I

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Binary Search, Sliding Window, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-i/) · [Lời giải 4 ngôn ngữ](../../medium/2981-find-longest-special-substring-that-occurs-thrice-i/) · **[▶ Xem hoạt hình](../../medium/2981-find-longest-special-substring-that-occurs-thrice-i/animation.html)**

### Bài toán hỏi gì

Một chuỗi gọi là "đặc biệt" nếu chỉ gồm một chữ cái lặp lại. Tìm độ dài lớn nhất của chuỗi con đặc biệt xuất hiện **ít nhất ba lần** trong `s` (các lần xuất hiện được phép chồng lên nhau), hoặc -1 nếu không có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumLength(s: string) → int`

```text
s = "aaaa"
→ 2

s = "abcdef"
→ -1

s = "abcaba"
→ 1
```

### Giải thích ví dụ

Chuỗi con `"aa"` xuất hiện ba lần trong `"aaaa"`, bắt đầu ở các vị trí 0, 1, 2 (được chồng lên nhau). Chuỗi `"aaa"` chỉ xuất hiện hai lần, nên độ dài lớn nhất là 2.

### Giới hạn

- `3 ≤ s.length ≤ 50`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** với mỗi độ dài `k` và mỗi chữ cái, đếm số lần chuỗi `k` chữ giống nhau xuất hiện. Với chuỗi ngắn (bản I) cách này chạy được, nhưng tốn O(n²) trở lên.
- **Quan sát 1:** một chuỗi con đặc biệt luôn nằm gọn trong một **đoạn chạy** (run), tức một khối tối đa các ký tự giống nhau liên tiếp. Một đoạn chạy độ dài `L` chứa `L - k + 1` bản sao của khối độ dài `k`.
- **Quan sát 2:** với một chữ cái, chỉ **ba đoạn chạy dài nhất** `a ≥ b ≥ c` là quan trọng, vì một đoạn ngắn hơn không bao giờ cho nhiều bản sao hơn đoạn dài hơn. Có ba cách gom đủ ba bản sao:
  - lấy cả ba từ đoạn dài nhất: độ dài `a - 2`;
  - hai từ đoạn dài nhất, một từ đoạn thứ hai: độ dài `min(a - 1, b)`;
  - mỗi đoạn một bản: độ dài `c`.
- Lấy giá trị lớn nhất qua mọi chữ cái. Công thức này tuyến tính, dùng được cho cả bản II.

### Kiến thức cần có trước

- Tách chuỗi thành các đoạn chạy bằng hai con trỏ `i`, `j`.
- Giữ "top 3" bằng một mảng nhỏ đã sắp xếp.
- Đếm số chuỗi con độ dài `k` trong một khối độ dài `L`: `L - k + 1`.

### Ý tưởng và sơ đồ

Ví dụ `s = "aaabaaa"`: chữ `a` có hai đoạn chạy độ dài 3 và 3, nên `a = 3, b = 3, c = 0`:

```mermaid
flowchart LR
    S["aaa | b | aaa"] --> R1["Đoạn a: 3, 3, 0"]
    R1 --> O1["a - 2 = 1"]
    R1 --> O2["min(a - 1, b) = 2"]
    R1 --> O3["c = 0"]
    O1 --> M(["Lớn nhất: 2<br/>'aa' xuất hiện 4 lần"])
    O2 --> M
    O3 --> M
```

Ba cách lấy đủ ba bản sao:

```mermaid
flowchart TD
    T["Ba đoạn dài nhất a ≥ b ≥ c"] --> C1["Cả ba bản trong đoạn a<br/>a - k + 1 ≥ 3 ⇒ k = a - 2"]
    T --> C2["Hai bản trong a, một trong b<br/>k ≤ a - 1 và k ≤ b"]
    T --> C3["Mỗi đoạn một bản<br/>k = c"]
    C1 --> R(["Đáp án của chữ cái = max ba giá trị"])
    C2 --> R
    C3 --> R
```

### Các bước giải

1. Duyệt `s`, tách thành các đoạn chạy `(chữ cái, độ dài)`.
2. Với mỗi chữ cái, giữ ba độ dài lớn nhất (mặc định 0).
3. Tính `max(a - 2, min(a - 1, b), c)` cho từng chữ cái.
4. Trả về giá trị lớn nhất nếu dương, ngược lại -1.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự thuộc đúng một đoạn chạy.
- **Bộ nhớ:** O(26 · 3) = O(1).

### Sau bài này bạn nên biết

- Bài về "chuỗi con chỉ một ký tự" gần như luôn quy về **đoạn chạy**.
- Khi chỉ cần "ít nhất 3 lần", chỉ vài ứng viên lớn nhất là đáng xét: giữ top-k thay vì mọi thứ.
- Cẩn thận trường hợp `a == b`: công thức `min(a - 1, b)` vẫn đúng và cho `a - 1`.

### Bài nâng cao gợi ý

- [2982. Find Longest Special Substring That Occurs Thrice II](#p2982): cùng bài với chuỗi dài hơn, đòi hỏi đúng lời giải tuyến tính này.
- [1446. Consecutive Characters](04-xu-ly-chuoi.md#p1446): tìm đoạn chạy dài nhất, bước khởi động.
- [1759. Count Number of Homogenous Substrings](04-xu-ly-chuoi.md#p1759): đếm chuỗi con đồng nhất từ độ dài đoạn chạy.

### Bài liên quan (cùng tag)

- [2982. Find Longest Special Substring That Occurs Thrice II](#p2982) (Binary Search, Counting, Hash Table, Sliding Window, String)
- [1876. Substrings of Size Three with Distinct Characters](#p1876) (Counting, Hash Table, Sliding Window, String)
- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)

---

## <a id="p2982"></a>2982. Find Longest Special Substring That Occurs Thrice II

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Binary Search, Sliding Window, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2982-find-longest-special-substring-that-occurs-thrice-ii/) · **[▶ Xem hoạt hình](../../medium/2982-find-longest-special-substring-that-occurs-thrice-ii/animation.html)**

### Bài toán hỏi gì

Giống hệt bài [2981. Find Longest Special Substring That Occurs Thrice I](#p2981): tìm độ dài lớn nhất của chuỗi con chỉ gồm một chữ cái mà xuất hiện ít nhất ba lần (được chồng nhau), hoặc -1. Khác biệt duy nhất là chuỗi dài hơn rất nhiều, cỡ hàng trăm nghìn ký tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumLength(s: string) → int`

```text
s = "aaaa"
→ 2

s = "abcdef"
→ -1

s = "abcaba"
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ ba, `"a"` xuất hiện ở các vị trí 0, 3 và 5 của `"abcaba"`, đủ ba lần. Không có hai chữ giống nhau nào đứng cạnh nhau nên không có chuỗi đặc biệt dài hơn 1, và kết quả là 1.

### Giới hạn

- `3 ≤ s.length ≤ 5·10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- Với chuỗi dài, mọi cách đếm theo từng độ dài `k` đều quá chậm. Ta cần một lời giải gần tuyến tính.
- **Hướng 1, tìm kiếm nhị phân:** nếu độ dài `k` đạt (có chuỗi xuất hiện ≥ 3 lần) thì `k - 1` cũng đạt, vì mỗi bản sao độ dài `k` chứa ít nhất một bản sao độ dài `k - 1` ở cùng vị trí bắt đầu. Tính đơn điệu này cho phép tìm nhị phân trên `k`, mỗi lần kiểm tra O(n). Tổng O(n log n), chạy được.
- **Hướng 2, gọn hơn:** dùng lại phân tích đoạn chạy của bản I. Mỗi chuỗi con đặc biệt nằm trong một đoạn chạy; với mỗi chữ cái chỉ cần ba đoạn dài nhất `a ≥ b ≥ c`, và đáp án là `max(a - 2, min(a - 1, b), c)`. Đây là O(n), không cần tìm nhị phân.
- Bài học: khi bản "khó" chỉ khác bản "dễ" ở giới hạn, hãy kiểm tra xem lời giải thông minh của bản dễ đã đủ nhanh chưa, trước khi nghĩ thêm kỹ thuật mới.

### Kiến thức cần có trước

- Lời giải của [2981. Find Longest Special Substring That Occurs Thrice I](#p2981).
- Tìm kiếm nhị phân trên đáp án (để hiểu hướng 1).
- Tách chuỗi thành đoạn chạy.

### Ý tưởng và sơ đồ

So sánh hai hướng:

```mermaid
flowchart TD
    P["Chuỗi rất dài"] --> H1["Tìm nhị phân trên k<br/>kiểm tra O(n) mỗi lần"]
    P --> H2["Top 3 đoạn chạy mỗi chữ cái<br/>một công thức"]
    H1 --> C1["O(n log n)"]
    H2 --> C2["O(n), chọn hướng này"]
```

Ví dụ chuỗi gồm 10 chữ `z` liên tiếp: chỉ có một đoạn chạy `a = 10`, `b = c = 0`:

```mermaid
flowchart LR
    Z["zzzzzzzzzz<br/>a = 10, b = 0, c = 0"] --> X1["a - 2 = 8"]
    Z --> X2["min(a - 1, b) = 0"]
    Z --> X3["c = 0"]
    X1 --> R(["Đáp án 8: 'zzzzzzzz' xuất hiện 3 lần"])
```

### Các bước giải

1. Tách `s` thành các đoạn chạy.
2. Với mỗi chữ cái, giữ ba độ dài lớn nhất (thêm phần tử mới vào vị trí cuối nếu lớn hơn rồi sắp xếp lại mảng 3 phần tử).
3. Tính `max(a - 2, min(a - 1, b), c)` cho từng chữ cái, lấy lớn nhất.
4. Trả về kết quả, hoặc -1 nếu bằng 0.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1) ngoài chuỗi đầu vào.

### Sau bài này bạn nên biết

- Tính đơn điệu "đạt ở `k` thì đạt ở `k - 1`" là tín hiệu cho **tìm kiếm nhị phân trên đáp án**, nhưng không phải lúc nào cũng cần dùng.
- Một lời giải tuyến tính ở bản dễ thường là chìa khóa của bản khó.
- Bộ test nên có một chuỗi rất dài gồm toàn một chữ cái để kiểm tra tốc độ và trường hợp `a - 2`.

### Bài nâng cao gợi ý

- [1759. Count Number of Homogenous Substrings](04-xu-ly-chuoi.md#p1759): đếm theo đoạn chạy với số rất lớn.
- [424. Longest Repeating Character Replacement](#p0424): cửa sổ trượt quanh "chuỗi một ký tự" khi được phép thay một số ký tự.
- [1446. Consecutive Characters](04-xu-ly-chuoi.md#p1446): đoạn chạy dài nhất, nền tảng của cả hai bài.

### Bài liên quan (cùng tag)

- [2981. Find Longest Special Substring That Occurs Thrice I](#p2981) (Binary Search, Counting, Hash Table, Sliding Window, String)
- [1876. Substrings of Size Three with Distinct Characters](#p1876) (Counting, Hash Table, Sliding Window, String)
- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)

---

## <a id="p3013"></a>3013. Divide an Array Into Subarrays With Minimum Cost II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Sliding Window, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3013-divide-an-array-into-subarrays-with-minimum-cost-ii/) · **[▶ Xem hoạt hình](../../hard/3013-divide-an-array-into-subarrays-with-minimum-cost-ii/animation.html)**

### Bài toán hỏi gì

Chia mảng thành `k` đoạn liên tiếp, chi phí mỗi đoạn là phần tử đầu của nó. Ràng buộc thêm: điểm bắt đầu của đoạn thứ hai và của đoạn cuối cách nhau không quá `dist`. Tìm tổng chi phí nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumCost(nums: int[], k: int, dist: int) → int`

```text
nums = [1, 3, 2, 6, 4, 2], k = 3, dist = 3
→ 5

nums = [10, 1, 2, 2, 2, 1], k = 4, dist = 3
→ 15

nums = [10, 8, 18, 9], k = 3, dist = 1
→ 36
```

### Giải thích ví dụ

Chia thành `[1, 3]`, `[2, 6, 4]`, `[2]`, chi phí là `1 + 2 + 2 = 5`. Đoạn thứ hai bắt đầu ở chỉ số 2, đoạn cuối bắt đầu ở chỉ số 5, cách nhau `3 ≤ dist`. Hai số 2 là hai giá trị nhỏ nhất sau phần tử đầu nên không thể rẻ hơn.

### Giới hạn

- `3 ≤ n ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `3 ≤ k ≤ n`
- `k - 2 ≤ dist ≤ n - 2`

### Cách nghĩ

- **Từ bài I:** như [3010. Divide an Array Into Subarrays With Minimum Cost I](01-mang-va-bang-bam.md#p3010), đoạn đầu luôn bắt đầu ở 0 nên `nums[0]` bắt buộc; các đoạn còn lại tương ứng với `k - 1` chỉ số bắt đầu tăng dần trong `1..n-1`.
- **Dịch ràng buộc:** "đoạn thứ hai và đoạn cuối cách nhau ≤ `dist`" nghĩa là cả `k - 1` chỉ số nằm gọn trong một **cửa sổ** dài `dist + 1`. Ngược lại, bất kỳ `k - 1` chỉ số nào trong một cửa sổ như vậy đều hợp lệ.
- Bài toán thành: trượt cửa sổ `[s, s + dist]` trên `1..n-1`, với mỗi cửa sổ tính **tổng `k - 1` giá trị nhỏ nhất**, lấy min.
- **Ngây thơ:** mỗi cửa sổ sắp xếp lại, O(n · dist log dist), quá chậm khi `n = 10^5`.
- **Cần cấu trúc dữ liệu:** mỗi bước trượt chỉ có một phần tử ra, một phần tử vào. Ta cần thêm, xóa, và hỏi "tổng `t` phần tử nhỏ nhất" đều trong O(log n).
  - Cách phổ biến: hai tập có thứ tự (một tập giữ `k - 1` phần tử nhỏ nhất kèm tổng, một tập giữ phần còn lại) và cân bằng sau mỗi bước.
  - Cách ở đây, dễ viết như nhau trong cả bốn ngôn ngữ: **nén tọa độ + hai cây Fenwick**. Sắp các chỉ số theo `(giá trị, chỉ số)` để mỗi phần tử có hạng riêng. Một cây đếm số phần tử có mặt, một cây cộng giá trị. Đi xuống cây Fenwick theo lũy thừa của 2 tìm được phần tử thứ `t` và tổng các phần tử trước nó.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định.
- Cây Fenwick (Binary Indexed Tree): cập nhật điểm, tổng tiền tố, và tìm phần tử thứ `k` bằng cách đi xuống theo bit.
- Nén tọa độ (đổi giá trị thành hạng).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, 2, 6, 4, 2]`, `k = 3`, `dist = 3`: cần 2 giá trị nhỏ nhất trong mỗi cửa sổ 4 chỉ số trên `1..5`.

```mermaid
flowchart LR
    W1["Cửa sổ 1..4: [3,2,6,4]<br/>2 nhỏ nhất: 2 + 3 = 5"] --> W2["Cửa sổ 2..5: [2,6,4,2]<br/>2 nhỏ nhất: 2 + 2 = 4"]
    W2 --> R(["1 + min(5, 4) = 5"])
```

Một bước trượt và truy vấn:

```mermaid
flowchart TD
    A["Cửa sổ [s, s+dist] trong Fenwick"] --> B["Xóa hạng của s - 1<br/>Thêm hạng của s + dist"]
    B --> C["Đi xuống cây: pos = 0, step = lũy thừa 2 lớn nhất"]
    C --> D{"cnt[pos+step] nhỏ hơn t?"}
    D -- "Có" --> E["pos += step, t -= cnt, acc += tot"]
    D -- "Không" --> F["Giữ pos"]
    E --> G{"step = step / 2 còn dương?"}
    F --> G
    G -- "Có" --> D
    G -- "Không" --> H(["Tổng = acc + giá trị hạng pos+1"])
```

Vì các hạng là duy nhất, khi dừng thì phần tử thứ `t` chính là hạng `pos + 1`, còn `acc` là tổng của `t - 1` phần tử nhỏ hơn nó.

### Các bước giải

1. Sắp chỉ số `1..n-1` theo `(nums[i], i)`, gán hạng `1..n-1`.
2. Thêm các chỉ số `1..dist+1` vào hai cây Fenwick; truy vấn tổng `k - 1` nhỏ nhất.
3. Với `s = 2, 3, ...` khi `s + dist ≤ n - 1`: xóa `s - 1`, thêm `s + dist`, truy vấn, cập nhật min.
4. Trả về `nums[0] + min`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và mỗi bước trượt O(log n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Dịch ràng buộc "điểm đầu và điểm cuối cách nhau ≤ d" thành **cửa sổ trượt** là bước quan trọng nhất.
- "Tổng `t` phần tử nhỏ nhất trong cửa sổ" là bài thống kê thứ tự động; có thể giải bằng hai tập có thứ tự hoặc Fenwick trên hạng.
- Phá thế hòa bằng chỉ số để mọi hạng khác nhau, tránh lỗi khi có giá trị trùng.
- Tổng có thể tới cỡ 10^14: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [480. Sliding Window Median](#p0480): cửa sổ trượt với truy vấn thứ tự, kỹ thuật hai tập cân bằng.
- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): hai heap giữ nửa nhỏ và nửa lớn.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): cây Fenwick trên giá trị đã nén.
- [2163. Minimum Difference in Sums After Removal of Elements](17-sap-xep-heap-chia-de-tri.md#p2163): duy trì tổng `n` phần tử nhỏ nhất (và lớn nhất) của tiền tố bằng heap.

### Bài liên quan (cùng tag)

- [480. Sliding Window Median](#p0480) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3318. Find X-Sum of All K-Long Subarrays I](#p3318) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3321. Find X-Sum of All K-Long Subarrays II](#p3321) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3505. Minimum Operations to Make Elements Within K Subarrays Equal](10-quy-hoach-dong.md#p3505) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p3086"></a>3086. Minimum Moves to Pick K Ones

**Độ khó:** Khó · **Tag:** Array, Greedy, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-pick-k-ones/) · [Lời giải 4 ngôn ngữ](../../hard/3086-minimum-moves-to-pick-k-ones/) · **[▶ Xem hoạt hình](../../hard/3086-minimum-moves-to-pick-k-ones/animation.html)**

### Bài toán hỏi gì

Alice chọn một vị trí trong mảng nhị phân và đứng yên ở đó; nếu vị trí ấy có số 1 thì nhặt miễn phí. Mỗi bước, hoặc biến một ô 0 (không phải chỗ Alice đứng) thành 1, tối đa `maxChanges` lần, hoặc đẩy một số 1 sang ô 0 kề bên, và số 1 bị đẩy vào đúng chỗ Alice thì được nhặt. Tìm số bước ít nhất để nhặt đủ `k` số 1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumMoves(nums: int[], k: int, maxChanges: int) → int`

```text
nums = [1, 1, 0, 0, 0, 1, 1, 0, 0, 1], k = 3, maxChanges = 1
→ 3

nums = [0, 0, 0, 0], k = 2, maxChanges = 3
→ 4

nums = [1, 1], k = 2, maxChanges = 0
→ 1
```

### Giải thích ví dụ

Alice đứng ở chỉ số 1 và nhặt ngay số 1 tại đó. Đẩy số 1 từ chỉ số 0 sang chỗ Alice, tốn 1 bước. Biến ô 0 ở chỉ số 2 thành 1 rồi đẩy nó sang chỗ Alice, tốn 2 bước. Nhặt đủ 3 số 1 sau 3 bước, dùng đúng một lần biến đổi cho phép.

### Giới hạn

- `2 ≤ n ≤ 10⁵`
- `0 ≤ nums[i] ≤ 1`
- `1 ≤ k ≤ 10⁵`
- `0 ≤ maxChanges ≤ 10⁵`
- `maxChanges + sum(nums) ≥ k`

### Cách nghĩ

- **Ngây thơ:** mô phỏng trạng thái cả mảng với BFS: số trạng thái mũ, chỉ dùng được để kiểm tra trên mảng rất nhỏ.
- **Định giá từng số 1 nhặt được** khi Alice đứng ở `a`:
  - số 1 ngay dưới chân: **0** bước;
  - số 1 thật cách `d` ô: đẩy dần vào, **d** bước;
  - số 1 tạo ra: tạo ngay cạnh Alice rồi đẩy vào, **2** bước.
- So sánh: số 1 thật ở khoảng cách 0 hoặc 1 rẻ hơn tạo mới; tạo mới (2) không bao giờ tệ hơn số 1 thật ở khoảng cách từ 2 trở lên. Từ đó chỉ còn hai trường hợp.
- **Trường hợp 1, đủ số 1 rẻ:** gọi `near` là độ dài đoạn số 1 liên tiếp dài nhất, chặn ở 3 và ở `k`. Đứng giữa một đoạn như vậy, ta lấy `near` số 1 với chi phí `near - 1` (0 + 1 + 1). Nếu `near + maxChanges ≥ k`, phần còn lại lấy bằng tạo mới: đáp án `max(near - 1, 0) + 2(k - near)`.
- **Trường hợp 2, không đủ:** dùng hết `maxChanges` lần tạo mới (mỗi lần 2 bước, không bao giờ tệ hơn số 1 xa). Còn `need = k - maxChanges` số 1 thật phải kéo về với chi phí bằng khoảng cách. Đây chính là bài "gom `need` điểm về một chỗ": tập tốt nhất là `need` số 1 **liên tiếp** trong danh sách vị trí, và chỗ đứng tốt nhất là **trung vị** của chúng. Với tổng tiền tố, chi phí mỗi cửa sổ tính trong O(1).
- Một cái bẫy dễ mắc: lấy `near` là số số 1 trong một cửa sổ 3 ô bất kỳ. Với `1 0 1`, hai số 1 đều cách tâm 1 ô, tốn 2 bước chứ không phải 1; phải dùng **đoạn liên tiếp**.

### Kiến thức cần có trước

- Tổng khoảng cách tới một điểm nhỏ nhất khi điểm đó là trung vị ([462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462)).
- Tổng tiền tố để tính tổng khoảng cách trong một cửa sổ.
- Cửa sổ trượt độ dài cố định.
- Lập luận tham lam bằng cách so sánh "giá" của từng nguồn.

### Ý tưởng và sơ đồ

Cây quyết định:

```mermaid
flowchart TD
    A["near = đoạn 1 liên tiếp dài nhất<br/>chặn ở 3 và k"] --> Q{"near + maxChanges không nhỏ hơn k?"}
    Q -- "Có" --> C1(["max(near - 1, 0) + 2 · (k - near)"])
    Q -- "Không" --> B["need = k - maxChanges<br/>dùng hết lượt tạo mới"]
    B --> W["Trượt cửa sổ need số 1 liên tiếp<br/>Alice đứng ở trung vị"]
    W --> C2(["min chi phí cửa sổ + 2 · maxChanges"])
```

Chi phí một cửa sổ, với `pos` là vị trí các số 1, `mid` là trung vị và `pre` là tổng tiền tố của `pos`:

```mermaid
flowchart LR
    L["Nửa trái<br/>pos[mid] · (mid - l) - (pre[mid] - pre[l])"] --> T(["Chi phí cửa sổ"])
    R["Nửa phải<br/>(pre[r+1] - pre[mid+1]) - pos[mid] · (r - mid)"] --> T
```

Ví dụ `nums = [1,1,0,0,0,1,1,0,0,1]`, `k = 3`, `maxChanges = 1`: `near = 2`, `2 + 1 ≥ 3`, đáp án `1 + 2 = 3`.

### Các bước giải

1. Tính `near` từ đoạn số 1 liên tiếp dài nhất (chặn 3, chặn `k`).
2. Nếu `near + maxChanges ≥ k`, trả về `max(near - 1, 0) + 2(k - near)`.
3. Ngược lại, lập danh sách vị trí số 1 và tổng tiền tố; với mỗi cửa sổ `need` vị trí liên tiếp, tính tổng khoảng cách tới trung vị.
4. Trả về chi phí nhỏ nhất cộng `2 · maxChanges`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho danh sách vị trí và tổng tiền tố.

### Sau bài này bạn nên biết

- Với bài nhiều loại thao tác, hãy quy mọi thứ về **giá của mỗi đơn vị kết quả** rồi so sánh các nguồn.
- "Gom các điểm về một chỗ với tổng khoảng cách nhỏ nhất" luôn gợi đến trung vị và cửa sổ liên tiếp trên danh sách vị trí đã sắp xếp.
- Kiểm tra công thức tham lam bằng BFS vét cạn trên mảng nhỏ trước khi tin nó; chính cách đó lộ ra cái bẫy `1 0 1`.
- Kết quả có thể tới khoảng 2.5 · 10^9: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): nền tảng "trung vị tối thiểu hóa tổng khoảng cách".
- [1703. Minimum Adjacent Swaps for K Consecutive Ones](#p1703): cửa sổ trên vị trí số 1, trung vị và tổng tiền tố.
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448): trung vị có trọng số.

### Bài liên quan (cùng tag)

- [1703. Minimum Adjacent Swaps for K Consecutive Ones](#p1703) (Array, Greedy, Prefix Sum, Sliding Window)
- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Greedy, Prefix Sum, Sliding Window)
- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Greedy, Prefix Sum, Sliding Window)
- [2528. Maximize the Minimum Powered City](08-tim-kiem-nhi-phan.md#p2528) (Array, Greedy, Prefix Sum, Sliding Window)
- [3413. Maximum Coins From K Consecutive Bags](#p3413) (Array, Greedy, Prefix Sum, Sliding Window)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Prefix Sum, Sliding Window)

---

## <a id="p3095"></a>3095. Shortest Subarray With OR at Least K I

**Độ khó:** Dễ · **Tag:** Array, Bit Manipulation, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-i/) · [Lời giải 4 ngôn ngữ](../../easy/3095-shortest-subarray-with-or-at-least-k-i/) · **[▶ Xem hoạt hình](../../easy/3095-shortest-subarray-with-or-at-least-k-i/animation.html)**

### Bài toán hỏi gì

Tìm độ dài của mảng con khác rỗng ngắn nhất có phép OR từng bit của các phần tử đạt ít nhất `k`; nếu không có thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumSubarrayLength(nums: int[], k: int) → int`

```text
nums = [1, 2, 3], k = 2
→ 1

nums = [2, 1, 8], k = 10
→ 3

nums = [1, 2], k = 0
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ hai, cả mảng cho `2 OR 1 OR 8 = 11 ≥ 10`. Các đoạn ngắn hơn đều không đủ: từng số riêng lẻ lớn nhất là 8, còn `2 OR 1 = 3` và `1 OR 8 = 9`. Vì vậy độ dài nhỏ nhất là 3.

### Giới hạn

- `1 ≤ nums.length ≤ 50`
- `0 ≤ nums[i] ≤ 50`
- `0 ≤ k < 64`

### Cách nghĩ

- Mảng chỉ có tối đa 50 phần tử, nên thử mọi điểm bắt đầu là đủ nhanh.
- **Quan sát quan trọng:** khi kéo dài mảng con sang phải, OR chỉ có thể **bật thêm bit**, không bao giờ tắt bit nào. Vậy OR **không giảm**.
- Hệ quả: với một điểm bắt đầu cố định, điểm kết thúc **đầu tiên** làm OR đạt `k` cho mảng con ngắn nhất từ điểm đó. Đi tiếp chỉ làm dài thêm, nên dừng ngay.
- Thêm một cắt tỉa nhỏ: không cần xét độ dài không ngắn hơn đáp án hiện có.
- Tính đơn điệu này cũng là chìa khóa cho phiên bản lớn [3097. Shortest Subarray With OR at Least K II](#p3097), nơi ta dùng cửa sổ trượt.

### Kiến thức cần có trước

- Phép OR từng bit và tính chất "chỉ bật thêm bit".
- Hai vòng lặp liệt kê mảng con.

### Ý tưởng và sơ đồ

Với `nums = [2, 1, 8]`, `k = 10`:

```mermaid
flowchart LR
    I0["Bắt đầu ở 0<br/>2 → 2|1 = 3 → 3|8 = 11<br/>đạt ở độ dài 3"] --> I1["Bắt đầu ở 1<br/>chỉ xét độ dài nhỏ hơn 3:<br/>1 → 1|8 = 9, chưa đạt"]
    I1 --> I2["Bắt đầu ở 2<br/>8, chưa đạt"]
    I2 --> R(["Đáp án 3"])
```

### Các bước giải

1. Đặt `best = n + 1`.
2. Với mỗi `i`, cộng dồn OR từ `j = i` trở đi, chỉ khi `j - i + 1 < best`.
3. Gặp `j` đầu tiên có OR ≥ `k` thì gán `best = j - i + 1` và dừng vòng trong.
4. Trả về `best` nếu `best ≤ n`, ngược lại `-1`.

### Độ phức tạp

- **Thời gian:** O(n²), với n ≤ 50 là rất nhỏ.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- OR (và AND) trên mảng con là **đơn điệu** theo độ dài: OR không giảm, AND không tăng. Đây là tín hiệu để nghĩ tới cửa sổ trượt hoặc dừng sớm.
- `k = 0` luôn thỏa ngay với một phần tử, đáp án là 1.
- Với giới hạn nhỏ, lời giải vét cạn có cắt tỉa là lựa chọn đúng; giữ thuật toán tinh vi cho bản lớn.

### Bài nâng cao gợi ý

- [3097. Shortest Subarray With OR at Least K II](#p3097): cùng bài với n tới 2·10^5, cần cửa sổ trượt có đếm bit.
- [898. Bitwise ORs of Subarrays](05-toan-va-bit.md#p0898): tập các giá trị OR của mảng con kết thúc tại mỗi vị trí có không quá 32 phần tử.
- [209. Minimum Size Subarray Sum](#p0209): mẫu "mảng con ngắn nhất đạt ngưỡng" với tổng thay cho OR.

### Bài liên quan (cùng tag)

- [995. Minimum Number of K Consecutive Bit Flips](#p0995) (Array, Bit Manipulation, Sliding Window)
- [2401. Longest Nice Subarray](#p2401) (Array, Bit Manipulation, Sliding Window)
- [2411. Smallest Subarrays With Maximum Bitwise OR](05-toan-va-bit.md#p2411) (Array, Bit Manipulation, Sliding Window)
- [2932. Maximum Strong Pair XOR I](05-toan-va-bit.md#p2932) (Array, Bit Manipulation, Sliding Window)
- [2935. Maximum Strong Pair XOR II](16-cay-tien-to-trie.md#p2935) (Array, Bit Manipulation, Sliding Window)
- [3097. Shortest Subarray With OR at Least K II](#p3097) (Array, Bit Manipulation, Sliding Window)

---

## <a id="p3097"></a>3097. Shortest Subarray With OR at Least K II

**Độ khó:** Trung bình · **Tag:** Array, Bit Manipulation, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3097-shortest-subarray-with-or-at-least-k-ii/) · **[▶ Xem hoạt hình](../../medium/3097-shortest-subarray-with-or-at-least-k-ii/animation.html)**

### Bài toán hỏi gì

Giống bài [3095. Shortest Subarray With OR at Least K I](#p3095): tìm mảng con ngắn nhất có OR từng bit ít nhất `k`, hoặc `-1`. Nhưng giờ mảng dài tới 2·10^5 phần tử, nên cách thử mọi điểm bắt đầu không còn dùng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumSubarrayLength(nums: int[], k: int) → int`

```text
nums = [1, 2, 3], k = 2
→ 1

nums = [2, 1, 8], k = 10
→ 3

nums = [1, 2], k = 0
→ 1
```

### Giải thích ví dụ

Mảng con `[2]` chỉ có một phần tử và giá trị 2 đã đạt `k = 2`, nên độ dài nhỏ nhất là 1. Ở ví dụ thứ hai với `k = 10`, phải lấy cả ba số `2, 1, 8` mới được OR bằng 11, vì hai số kề nhau chỉ cho nhiều nhất là 9.

### Giới hạn

- `1 ≤ nums.length ≤ 2·10⁵`
- `0 ≤ nums[i] ≤ 10⁹`
- `0 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** O(n²) như bản I, quá chậm.
- **Tính đơn điệu:** mở rộng cửa sổ thì OR không giảm, thu hẹp thì OR không tăng. Đây đúng là điều kiện để dùng **cửa sổ trượt**: đẩy đầu phải tới khi đạt ngưỡng, rồi co đầu trái càng nhiều càng tốt.
- **Trở ngại:** phép OR **không đảo ngược được**. Biết `OR(cửa sổ)` và phần tử bị bỏ ra, ta không suy ra được OR mới, vì một bit có thể còn được bật bởi phần tử khác.
- **Gỡ nút:** thay vì giữ một số OR, giữ **bộ đếm cho từng bit**: `cnt[b]` là số phần tử trong cửa sổ có bit `b`. Thêm phần tử thì tăng đếm, bỏ phần tử thì giảm đếm; bit `b` chỉ biến mất khỏi OR khi `cnt[b]` về 0. Nói cách khác, ta biến OR thành 31 phép **cộng**, mà phép cộng thì đảo ngược được.
- Mỗi phần tử vào và ra cửa sổ đúng một lần, mỗi lần tốn 31 thao tác bit.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ với điều kiện đơn điệu, ví dụ [209. Minimum Size Subarray Sum](#p0209).
- Tách số thành các bit: `(x >> b) & 1`.
- Bản dễ [3095. Shortest Subarray With OR at Least K I](#p3095).

### Ý tưởng và sơ đồ

Vì sao cần bộ đếm bit: cửa sổ `[3, 1]` có OR = 3 (nhị phân `11`). Bỏ số 3 ra thì bit 0 **vẫn còn** nhờ số 1, chỉ bit 1 tắt.

```mermaid
flowchart LR
    W["Cửa sổ [3, 1]<br/>cnt bit0 = 2, cnt bit1 = 1<br/>OR = 3"] -- "bỏ 3 ra" --> W2["Cửa sổ [1]<br/>cnt bit0 = 1, cnt bit1 = 0<br/>OR = 1"]
```

Vòng lặp cửa sổ trượt:

```mermaid
flowchart TD
    R["Đưa nums[right] vào:<br/>tăng cnt, cur |= nums[right]"] --> Q{"left ≤ right và cur ≥ k?"}
    Q -- "Có" --> U["best = min(best, right - left + 1)"]
    U --> D["Bỏ nums[left]: giảm cnt,<br/>tắt bit nào có cnt về 0<br/>left = left + 1"]
    D --> Q
    Q -- "Không" --> N["right = right + 1"] --> R
```

### Các bước giải

1. Khởi tạo `cnt[0..30] = 0`, `cur = 0`, `left = 0`, `best = n + 1`.
2. Với mỗi `right`: tăng `cnt` cho các bit của `nums[right]`, gộp vào `cur`.
3. Trong khi `left ≤ right` và `cur ≥ k`: cập nhật `best`, giảm `cnt` cho các bit của `nums[left]` (bit nào về 0 thì xóa khỏi `cur`), tăng `left`.
4. Trả về `best` nếu tìm được, ngược lại `-1`.

### Độ phức tạp

- **Thời gian:** O(31·n), mỗi phần tử vào ra một lần.
- **Bộ nhớ:** O(31) cho bộ đếm bit.

### Sau bài này bạn nên biết

- Phép gộp **không đảo được** (OR, AND, max, gcd) vẫn dùng được cửa sổ trượt nếu ta giữ **thông tin đủ để hoàn tác**: đếm bit cho OR/AND, multiset hoặc hàng đợi đơn điệu cho max.
- Với `k = 0`, cửa sổ một phần tử đã thỏa, đáp án 1; vòng `while` xử lý tự nhiên trường hợp này.
- Giá trị tới 10^9 nên cần 30 bit; dùng 31 cho an toàn.

### Bài nâng cao gợi ý

- [2411. Smallest Subarrays With Maximum Bitwise OR](05-toan-va-bit.md#p2411): với mỗi điểm bắt đầu, mảng con ngắn nhất đạt OR lớn nhất, theo dõi vị trí gần nhất của từng bit.
- [898. Bitwise ORs of Subarrays](05-toan-va-bit.md#p0898): mỗi vị trí chỉ có tối đa khoảng 30 giá trị OR khác nhau cho các mảng con kết thúc tại đó.
- [209. Minimum Size Subarray Sum](#p0209): khuôn mẫu cửa sổ trượt "ngắn nhất đạt ngưỡng" gốc.

### Bài liên quan (cùng tag)

- [995. Minimum Number of K Consecutive Bit Flips](#p0995) (Array, Bit Manipulation, Sliding Window)
- [2401. Longest Nice Subarray](#p2401) (Array, Bit Manipulation, Sliding Window)
- [2411. Smallest Subarrays With Maximum Bitwise OR](05-toan-va-bit.md#p2411) (Array, Bit Manipulation, Sliding Window)
- [2932. Maximum Strong Pair XOR I](05-toan-va-bit.md#p2932) (Array, Bit Manipulation, Sliding Window)
- [2935. Maximum Strong Pair XOR II](16-cay-tien-to-trie.md#p2935) (Array, Bit Manipulation, Sliding Window)
- [3095. Shortest Subarray With OR at Least K I](#p3095) (Array, Bit Manipulation, Sliding Window)

---

## <a id="p3134"></a>3134. Find the Median of the Uniqueness Array

**Độ khó:** Khó · **Tag:** Array, Hash Table, Binary Search, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/) · [Lời giải 4 ngôn ngữ](../../hard/3134-find-the-median-of-the-uniqueness-array/) · **[▶ Xem hoạt hình](../../hard/3134-find-the-median-of-the-uniqueness-array/animation.html)**

### Bài toán hỏi gì

Với mỗi mảng con của `nums`, đếm số giá trị phân biệt trong nó. Gom tất cả các con số đó, sắp xếp tăng dần, rồi trả về trung vị (nếu số phần tử chẵn thì lấy phần tử giữa nhỏ hơn).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `medianOfUniquenessArray(nums: int[]) → int`

```text
nums = [1, 2, 3]
→ 1

nums = [3, 4, 3, 4, 5]
→ 2

nums = [4, 3, 5, 4]
→ 2
```

### Giải thích ví dụ

Ba mảng con một phần tử có 1 giá trị phân biệt, hai mảng con dài 2 có 2, cả mảng có 3. Dãy sắp xếp là `[1, 1, 1, 2, 2, 3]`; có 6 số nên lấy số nhỏ hơn trong hai số giữa `1` và `2`, tức là 1.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** liệt kê n(n+1)/2 mảng con, đếm phân biệt, sắp xếp. Với n = 10^5 có khoảng 5·10^9 mảng con, không thể.
- **Đổi câu hỏi:** thay vì liệt kê, hãy hỏi *"có bao nhiêu mảng con có **không quá k** giá trị phân biệt?"*. Đây là bài cửa sổ trượt kinh điển, trả lời trong O(n).
- **Tính đơn điệu:** số đó tăng theo `k`. Trung vị là phần tử thứ `need = (total + 1) / 2` trong dãy đã sắp xếp, nên nó chính là **`k` nhỏ nhất** sao cho số mảng con có không quá `k` giá trị phân biệt đạt ít nhất `need`.
- "Tìm giá trị nhỏ nhất thỏa một điều kiện đơn điệu" là dấu hiệu của **tìm kiếm nhị phân trên đáp án**. Mỗi bước tìm kiếm gọi hàm đếm O(n), tổng O(n log n).

### Kiến thức cần có trước

- Cửa sổ trượt với bảng băm đếm tần suất: [3. Longest Substring Without Repeating Characters](#p0003).
- Tìm kiếm nhị phân trên đáp án.
- Đếm mảng con theo đầu phải: với mỗi `right`, có `right - left + 1` mảng con kết thúc tại đó.

### Ý tưởng và sơ đồ

Khung tìm kiếm nhị phân:

```mermaid
flowchart TD
    S["lo = 1, hi = số giá trị phân biệt"] --> Q{"lo < hi?"}
    Q -- "Không" --> R(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi) / 2<br/>c = atMost(mid)"]
    M --> C{"c >= need?"}
    C -- "Có" --> H["hi = mid"]
    C -- "Không" --> L["lo = mid + 1"]
    H --> Q
    L --> Q
```

Hàm `atMost(k)`: mở rộng cửa sổ sang phải; khi số giá trị phân biệt vượt `k`, thu hẹp bên trái; mỗi vị trí phải đóng góp độ dài cửa sổ.

```mermaid
flowchart LR
    A["Thêm nums[right]<br/>vào bảng đếm"] --> B{"Số khóa > k?"}
    B -- "Có" --> C["Giảm nums[left],<br/>xóa nếu về 0, left++"]
    C --> B
    B -- "Không" --> D["res += right - left + 1"]
```

Ví dụ `[3, 4, 3, 4, 5]`: có 15 mảng con, `need = 8`. `atMost(1) = 5` (chỉ các mảng con một phần tử), chưa đủ 8. `atMost(2) = 12`, đủ. Vậy trung vị là 2.

### Các bước giải

1. `total = n(n+1)/2`, `need = (total + 1) / 2`.
2. Viết `atMost(k)` bằng cửa sổ trượt với bảng băm đếm.
3. Tìm kiếm nhị phân `k` trong `[1, số giá trị phân biệt]`, tìm `k` nhỏ nhất có `atMost(k) >= need`.
4. Trả về `k` đó.

### Độ phức tạp

- **Thời gian:** O(n log n): O(log n) lần gọi `atMost`, mỗi lần O(n) (mỗi phần tử vào và ra cửa sổ một lần).
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- Muốn tìm **phần tử thứ k** của một tập khổng lồ không liệt kê được, hãy đếm "có bao nhiêu phần tử ≤ v" rồi tìm kiếm nhị phân theo `v`.
- Mẫu "đếm mảng con có không quá k giá trị phân biệt" là nền của nhiều bài; "đúng k" = `atMost(k) - atMost(k-1)`.
- Tổng số mảng con tới khoảng 5·10^9, vượt 32 bit: dùng `long` trong C#.
- Chú ý định nghĩa trung vị của đề: chọn phần tử giữa **nhỏ hơn**, tức hạng `(total + 1) / 2` tính từ 1.

### Bài nâng cao gợi ý

- [992. Subarrays with K Different Integers](#p0992): đếm mảng con có đúng k giá trị phân biệt bằng hiệu hai lần `atMost`.
- [719. Find K-th Smallest Pair Distance](02-hai-con-tro.md#p0719): tìm kiếm nhị phân trên đáp án kết hợp đếm bằng hai con trỏ.
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): cùng mẫu "đếm số phần tử ≤ v" để tìm phần tử thứ k.

### Bài liên quan (cùng tag)

- [1477. Find Two Non-overlapping Sub-arrays Each With Target Sum](10-quy-hoach-dong.md#p1477) (Array, Binary Search, Hash Table, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Binary Search, Hash Table, Sliding Window)
- [2009. Minimum Number of Operations to Make Array Continuous](#p2009) (Array, Binary Search, Hash Table, Sliding Window)
- [2831. Find the Longest Equal Subarray](#p2831) (Array, Binary Search, Hash Table, Sliding Window)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p3171"></a>3171. Find Subarray With Bitwise OR Closest to K

**Độ khó:** Khó · **Tag:** Array, Binary Search, Bit Manipulation, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/) · [Lời giải 4 ngôn ngữ](../../hard/3171-find-subarray-with-bitwise-or-closest-to-k/) · **[▶ Xem hoạt hình](../../hard/3171-find-subarray-with-bitwise-or-closest-to-k/animation.html)**

### Bài toán hỏi gì

Xét mọi mảng con liên tiếp khác rỗng, lấy phép OR theo bit của các phần tử trong đó. Tìm giá trị nhỏ nhất của `|k - OR|`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumDifference(nums: int[], k: int) → int`

```text
nums = [1, 2, 4, 5], k = 3
→ 0

nums = [1, 3, 1, 3], k = 2
→ 1

nums = [1], k = 10
→ 9
```

### Giải thích ví dụ

Mảng con `[1, 2]` có `1 OR 2 = 3`, đúng bằng `k`, nên chênh lệch là 0 và không thể nhỏ hơn. Ở ví dụ thứ hai, các phép OR chỉ có thể bằng 1 hoặc 3, đều cách `k = 2` đúng 1.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** có O(n²) mảng con; cố định đầu trái rồi kéo dài đầu phải, cập nhật OR dần là O(n²) tổng cộng. Với `n = 10^5` thì quá chậm.
- **Quan sát then chốt:** cố định **đầu phải** `r` và kéo đầu trái sang trái. Phép OR chỉ có thể **thêm bit**, không bao giờ mất bit. Mỗi lần giá trị thay đổi thì có ít nhất một bit mới bật lên. Giá trị nhỏ hơn 2^30 nên có tối đa khoảng 31 giá trị OR **khác nhau** kết thúc tại `r`.
- Vậy dù có `r + 1` mảng con kết thúc tại `r`, chúng chỉ sinh ra tối đa ~31 giá trị. Ta chỉ cần lưu danh sách các giá trị khác nhau đó.
- **Chuyển từ `r - 1` sang `r`:** mọi mảng con kết thúc tại `r` hoặc là `[nums[r]]`, hoặc là một mảng con kết thúc tại `r - 1` nối thêm `nums[r]`. Nên danh sách mới = `nums[r]` cộng mỗi giá trị cũ OR với `nums[r]`. Danh sách luôn tăng dần (đầu trái càng xa, OR càng lớn), nên giá trị trùng nằm cạnh nhau và loại bỏ dễ dàng.
- Các tag gợi ý tìm kiếm nhị phân hay cây phân đoạn, nhưng mẹo "tập OR khác nhau" vừa đơn giản vừa nhanh hơn.

### Kiến thức cần có trước

- Phép OR theo bit và tính chất đơn điệu: `a | b ≥ a`.
- Duyệt mảng con theo đầu phải cố định.
- Đếm số bit để chặn số trạng thái.

### Ý tưởng và sơ đồ

Lần theo `nums = [1, 2, 4, 5]`, `k = 3`:

```mermaid
flowchart LR
    A["r = 0, x = 1<br/>ors = [1]<br/>sai số 2"] --> B["r = 1, x = 2<br/>ors = [2, 3]<br/>3 khớp k: sai số 0"]
    B --> C["r = 2, x = 4<br/>ors = [4, 6, 7]"]
    C --> D["r = 3, x = 5<br/>ors = [5, 7]<br/>(bỏ các giá trị trùng)"]
    D --> R(["Đáp án 0"])
```

Cách dựng danh sách mới từ danh sách cũ:

```mermaid
flowchart TD
    S["Phần tử x tại r"] --> N["nxt = [x]"]
    N --> L{"Còn giá trị v trong ors cũ?"}
    L -- "Có" --> W["w = v OR x"]
    W --> Q{"w khác phần tử cuối của nxt?"}
    Q -- "Có" --> ADD["Thêm w vào nxt"] --> L
    Q -- "Không" --> L
    L -- "Hết" --> U["ors = nxt<br/>cập nhật best với từng giá trị"]
```

Vì mỗi danh sách có tối đa ~31 phần tử, mỗi bước chỉ tốn O(31).

### Các bước giải

1. `ors = []`, `best = ∞`.
2. Với mỗi `x`: tạo `nxt = [x]`; với mỗi `v` trong `ors`, tính `w = v | x` và thêm vào `nxt` nếu khác phần tử cuối.
3. Gán `ors = nxt`, cập nhật `best = min(best, |k - v|)` cho mọi `v` trong `ors`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n · log(max)), khoảng 31 giá trị cho mỗi chỉ số.
- **Bộ nhớ:** O(log(max)) cho danh sách hiện tại.

### Sau bài này bạn nên biết

- Mẫu **"tập giá trị khác nhau của các mảng con kết thúc tại r"** áp dụng cho mọi phép đơn điệu theo bit: OR (chỉ thêm bit), AND (chỉ mất bit), cả GCD (mỗi lần đổi ít nhất chia đôi).
- Số giá trị khác nhau bị chặn bởi số bit, không bởi độ dài mảng: đây là cách biến O(n²) thành O(n log V).
- Một biến thể khác là cập nhật tại chỗ: đi ngược từ `r - 1` và dừng khi `nums[j] | x == nums[j]`, vì từ đó trở về trước không còn gì thay đổi.

### Bài nâng cao gợi ý

- [898. Bitwise ORs of Subarrays](05-toan-va-bit.md#p0898): đếm số giá trị OR khác nhau, đúng kỹ thuật này.
- [1521. Find a Value of a Mysterious Function Closest to Target](05-toan-va-bit.md#p1521): cùng bài nhưng với AND, tính chất đơn điệu ngược lại.
- [2411. Smallest Subarrays With Maximum Bitwise OR](05-toan-va-bit.md#p2411): theo dõi vị trí gần nhất của từng bit.
- [3097. Shortest Subarray With OR at Least K II](#p3097): cửa sổ trượt với bộ đếm bit.

### Bài liên quan (cùng tag)

- [1521. Find a Value of a Mysterious Function Closest to Target](05-toan-va-bit.md#p1521) (Array, Binary Search, Bit Manipulation, Segment Tree)
- [3117. Minimum Sum of Values by Dividing Array](10-quy-hoach-dong.md#p3117) (Array, Binary Search, Bit Manipulation, Segment Tree)
- [3209. Number of Subarrays With AND Value of K](05-toan-va-bit.md#p3209) (Array, Binary Search, Bit Manipulation, Segment Tree)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Bit Manipulation)
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Binary Search, Bit Manipulation)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Search, Segment Tree)

---

## <a id="p3206"></a>3206. Alternating Groups I

**Độ khó:** Dễ · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/alternating-groups-i/) · [Lời giải 4 ngôn ngữ](../../easy/3206-alternating-groups-i/) · **[▶ Xem hoạt hình](../../easy/3206-alternating-groups-i/animation.html)**

### Bài toán hỏi gì

Các viên gạch màu 0 hoặc 1 xếp thành **vòng tròn**. Đếm số bộ ba viên liên tiếp (có thể vòng qua cuối mảng về đầu) mà viên ở giữa khác màu với cả hai viên bên cạnh.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfAlternatingGroups(colors: int[]) → int`

```text
colors = [1, 1, 1]
→ 0

colors = [0, 1, 0, 0, 1]
→ 3

colors = [0, 1, 0, 1]
→ 4
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `[0, 1, 0, 0, 1]` xếp vòng tròn. Các viên giữa hợp lệ là chỉ số 0 (hai bên là 1 và 1), chỉ số 1 (hai bên là 0 và 0) và chỉ số 4 (hai bên là 0 và 0). Hai viên ở chỉ số 2 và 3 cùng màu 0 đứng cạnh nhau nên không viên nào được tính, còn lại 3 bộ.

### Giới hạn

- `3 ≤ colors.length ≤ 100`
- `0 ≤ colors[i] ≤ 1`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu, lấy ba viên liên tiếp và kiểm tra. Cách này đã là O(n), chỉ cần cẩn thận phần vòng tròn.
- **Quan sát:** mỗi bộ ba được xác định duy nhất bởi **viên ở giữa**. Vậy câu hỏi trở thành: có bao nhiêu viên khác màu với cả hàng xóm trái lẫn hàng xóm phải?
- **Vòng tròn:** hàng xóm trái của viên 0 là viên cuối, hàng xóm phải của viên cuối là viên 0. Dùng phép lấy dư `(i - 1 + n) % n` và `(i + 1) % n` là xong, không cần nhân đôi mảng.

### Kiến thức cần có trước

- Chỉ số vòng tròn bằng phép lấy dư, như trong [189. Rotate Array](02-hai-con-tro.md#p0189).
- Duyệt mảng một lượt.

### Ý tưởng và sơ đồ

Kiểm tra từng viên với hai hàng xóm vòng tròn:

```mermaid
flowchart TD
    I["Viên i"] --> L["Trái: (i - 1 + n) % n"]
    I --> R["Phải: (i + 1) % n"]
    L --> Q{"colors[i] khác cả hai?"}
    R --> Q
    Q -- "Có" --> C["count += 1"]
    Q -- "Không" --> N["Bỏ qua"]
```

Ví dụ `colors = [0, 1, 0, 0, 1]` (vòng tròn, viên 4 kề viên 0):

```mermaid
flowchart LR
    A["i=0: trái 1, phải 1<br/>khác cả hai: đếm"] --> B["i=1: trái 0, phải 0<br/>đếm"]
    B --> C["i=2: phải là 0, giống<br/>bỏ"]
    C --> D["i=3: trái là 0, giống<br/>bỏ"]
    D --> E["i=4: trái 0, phải 0<br/>đếm"]
    E --> R(["Kết quả 3"])
```

Bộ ba đếm được ở `i = 0` là `(4, 0, 1)`, chính là bộ ba vòng qua cuối mảng. Thiếu phép lấy dư, ta sẽ bỏ sót nó.

### Các bước giải

1. `count = 0`.
2. Với mỗi `i` từ 0 đến `n - 1`: nếu `colors[i]` khác `colors[(i - 1 + n) % n]` và khác `colors[(i + 1) % n]` thì tăng `count`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm "cửa sổ" có độ dài cố định nhỏ: hãy gắn mỗi cửa sổ với một **phần tử đại diện** (ở đây là phần tử giữa) để đếm không trùng.
- Mảng vòng tròn: dùng `% n`; trong JavaScript/C#, `(i - 1) % n` có thể âm, nên cộng `n` trước khi lấy dư.
- Với mảng có đúng 3 phần tử, cả ba viên đều là "viên giữa" của một bộ ba vòng tròn khác nhau.

### Bài nâng cao gợi ý

- [3208. Alternating Groups II](#p3208): cùng bài nhưng cửa sổ dài `k` bất kỳ, cần đếm độ dài đoạn xen kẽ.
- [3245. Alternating Groups III](18-mang-cong-don-va-cay-fenwick.md#p3245): thêm các truy vấn đổi màu và hỏi theo `k`, cần cấu trúc dữ liệu.
- [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758): biến cả chuỗi thành xen kẽ với ít thay đổi nhất.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p3208"></a>3208. Alternating Groups II

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/alternating-groups-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3208-alternating-groups-ii/) · **[▶ Xem hoạt hình](../../medium/3208-alternating-groups-ii/animation.html)**

### Bài toán hỏi gì

Các viên gạch màu 0 hoặc 1 xếp thành **vòng tròn**. Đếm số vị trí bắt đầu sao cho `k` viên liên tiếp từ đó (có thể vòng qua cuối) có màu xen kẽ: hai viên kề nhau luôn khác màu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfAlternatingGroups(colors: int[], k: int) → int`

```text
colors = [0, 1, 0, 1, 0], k = 3
→ 3

colors = [0, 1, 0, 0, 1, 0, 1], k = 6
→ 2

colors = [1, 1, 0, 1], k = 4
→ 0
```

### Giải thích ví dụ

Bắt đầu từ chỉ số 0, 1, 2 ta được `010`, `101`, `010`, đều xen kẽ. Bắt đầu từ chỉ số 3 được `1, 0, 0`, từ chỉ số 4 được `0, 0, 1`: hai viên đầu và cuối mảng cùng màu 0 nên bị loại. Tổng cộng có 3 vị trí.

### Giới hạn

- `3 ≤ colors.length ≤ 10⁵`
- `0 ≤ colors[i] ≤ 1`
- `3 ≤ k ≤ colors.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu, kiểm tra `k - 1` cặp kề nhau: O(n·k). Với n, k tới 10^5 là 10^10 phép, quá chậm.
- **Câu hỏi mở khóa:** cửa sổ kết thúc ở vị trí `i` là xen kẽ khi nào? Khi **đoạn xen kẽ dài nhất kết thúc tại `i`** dài ít nhất `k`. Và độ dài đoạn đó cập nhật O(1) từ vị trí trước:
  - màu đổi so với viên trước: `run += 1`;
  - màu lặp lại: `run = 1`.
- **Vòng tròn:** "trải phẳng" vòng tròn thành dãy dài `n + k - 1` bằng chỉ số `i % n`, không cần cấp phát mảng nhân đôi.
- **Đếm không trùng:** cửa sổ kết thúc tại `i` bắt đầu tại `i - k + 1`. Cho `i` chạy từ `k - 1` tới `n + k - 2`, mỗi vị trí bắt đầu `0..n-1` xuất hiện đúng một lần.
- Đây là kỹ thuật **cửa sổ trượt** dạng đơn giản nhất: không cần hai con trỏ, chỉ cần độ dài đoạn hợp lệ đang kéo dài.

### Kiến thức cần có trước

- Bản `k = 3`: [3206. Alternating Groups I](#p3206).
- Duyệt mảng vòng tròn bằng `% n`.
- Ý tưởng "độ dài đoạn tốt kết thúc tại i", như trong [978. Longest Turbulent Subarray](#p0978).

### Ý tưởng và sơ đồ

Cập nhật độ dài đoạn xen kẽ và quyết định đếm:

```mermaid
flowchart TD
    I["Vị trí i (1 tới n + k - 2)"] --> Q{"màu[i % n] khác<br/>màu[(i - 1) % n]?"}
    Q -- "Có" --> U["run += 1"]
    Q -- "Không" --> Z["run = 1"]
    U --> C{"i >= k - 1 và run >= k?"}
    Z --> C
    C -- "Có" --> P["count += 1"]
    C -- "Không" --> N["Sang i + 1"]
    P --> N
```

Vết chạy với `colors = [0, 1, 0, 1, 0]`, `k = 3` (duyệt `i = 1..6`, viên ở chỉ số 5, 6 chính là viên 0, 1):

```mermaid
flowchart LR
    A["i=1: 0→1<br/>run 2"] --> B["i=2: 1→0<br/>run 3, đếm"]
    B --> C["i=3: 0→1<br/>run 4, đếm"]
    C --> D["i=4: 1→0<br/>run 5, đếm"]
    D --> E["i=5: viên 0 sau viên 4<br/>0→0, run 1"]
    E --> F["i=6: 0→1<br/>run 2"]
    F --> R(["count = 3"])
```

Chỗ nối vòng (viên 4 màu 0 kề viên 0 màu 0) cắt đứt đoạn xen kẽ, nên chỉ có 3 cửa sổ hợp lệ.

### Các bước giải

1. `run = 1`, `count = 0`.
2. Với `i` từ 1 tới `n + k - 2`: so sánh `colors[i % n]` và `colors[(i - 1) % n]`, cập nhật `run`.
3. Nếu `i >= k - 1` và `run >= k`, tăng `count`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n + k), một lượt qua dãy đã trải phẳng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu "đếm cửa sổ độ dài `k` thỏa tính chất cục bộ giữa hai phần tử kề": theo dõi độ dài đoạn tốt kết thúc tại `i`, cửa sổ tốt khi đoạn đó `>= k`.
- Xử lý vòng tròn bằng cách duyệt thêm `k - 1` phần tử với `% n`.
- Kiểm tra số lần đếm: phải là đúng `n` cửa sổ được xét, không hơn (tránh đếm trùng khi đi vòng) không kém.
- Trường hợp `k = n` với `n` chẵn và màu xen kẽ hoàn hảo: cả `n` vị trí đều hợp lệ.

### Bài nâng cao gợi ý

- [3245. Alternating Groups III](18-mang-cong-don-va-cay-fenwick.md#p3245): có truy vấn đổi màu, cần quản lý các đoạn xen kẽ bằng cấu trúc dữ liệu.
- [1888. Minimum Number of Flips to Make the Binary String Alternating](#p1888): chuỗi có thể quay vòng, dùng cửa sổ trượt trên chuỗi nhân đôi.
- [978. Longest Turbulent Subarray](#p0978): đoạn con dài nhất có dấu chênh lệch đổi liên tục, cùng ý tưởng "độ dài đoạn tốt kết thúc tại i".

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p3254"></a>3254. Find the Power of K-Size Subarrays I

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-power-of-k-size-subarrays-i/) · [Lời giải 4 ngôn ngữ](../../medium/3254-find-the-power-of-k-size-subarrays-i/) · **[▶ Xem hoạt hình](../../medium/3254-find-the-power-of-k-size-subarrays-i/animation.html)**

### Bài toán hỏi gì

Với mỗi cửa sổ gồm `k` phần tử liên tiếp, nếu các phần tử trong cửa sổ tăng đúng 1 đơn vị ở mỗi bước (kiểu `4, 5, 6`) thì ghi lại phần tử lớn nhất của cửa sổ, ngược lại ghi `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `resultsArray(nums: int[], k: int) → int[]`

```text
nums = [1, 2, 3, 4, 3, 2, 5], k = 3
→ [3, 4, -1, -1, -1]

nums = [2, 2, 2, 2, 2], k = 4
→ [-1, -1]

nums = [3, 2, 3, 2, 3, 2], k = 2
→ [-1, 3, -1, 3, -1]
```

### Giải thích ví dụ

Hai cửa sổ đầu `[1, 2, 3]` và `[2, 3, 4]` tăng đúng 1 ở mỗi bước, nên ghi 3 và 4. Ba cửa sổ sau `[3, 4, 3]`, `[4, 3, 2]`, `[3, 2, 5]` đều có chỗ giảm, nên ghi `-1`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 500`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ n`

### Cách nghĩ

- **Ngây thơ:** với mỗi cửa sổ, đi lại `k - 1` bước để kiểm tra, tổng O(n·k). Với giới hạn của bài này (n ≤ 500) vẫn chạy được, nhưng ta đang kiểm tra đi kiểm tra lại cùng một cặp phần tử kề nhau rất nhiều lần.
- **Câu hỏi then chốt:** điều kiện "tăng đúng 1 ở mọi bước" chỉ phụ thuộc vào các **cặp kề nhau** `nums[i-1], nums[i]`. Một cửa sổ đạt yêu cầu khi và chỉ khi `k - 1` cặp kề nhau bên trong nó đều là bước `+1`.
- Vậy chỉ cần biết: **chuỗi bước `+1` liên tục kết thúc tại vị trí `i` dài bao nhiêu?** Gọi là `run`. Cửa sổ kết thúc tại `i` hợp lệ khi `run >= k`.
- `run` cập nhật trong O(1): nếu `nums[i] == nums[i-1] + 1` thì `run + 1`, ngược lại đặt lại `run = 1`.
- Khi cửa sổ hợp lệ, nó tăng dần nên phần tử lớn nhất chính là phần tử cuối `nums[i]`. Không cần tìm max.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định.
- Kỹ thuật "độ dài chuỗi liên tục kết thúc tại i", giống khi đếm dãy con tăng liên tục.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 4, 3, 2, 5]`, `k = 3`:

```mermaid
flowchart LR
    A["i=0, x=1<br/>run=1"] --> B["i=1, x=2<br/>run=2"]
    B --> C["i=2, x=3<br/>run=3 ≥ 3<br/>ghi 3"]
    C --> D["i=3, x=4<br/>run=4<br/>ghi 4"]
    D --> E["i=4, x=3<br/>run=1<br/>ghi -1"]
    E --> F["i=5, x=2<br/>run=1<br/>ghi -1"]
    F --> G["i=6, x=5<br/>run=1<br/>ghi -1"]
```

Kết quả `[3, 4, -1, -1, -1]`. Quy tắc cho mỗi vị trí:

```mermaid
flowchart TD
    S["Xét nums[i]"] --> Q{"i > 0 và nums[i] = nums[i-1] + 1?"}
    Q -- "Có" --> U["run = run + 1"]
    Q -- "Không" --> R["run = 1"]
    U --> W{"i ≥ k - 1?"}
    R --> W
    W -- "Chưa" --> N["Sang i tiếp theo"]
    W -- "Rồi" --> V{"run ≥ k?"}
    V -- "Có" --> O1["Ghi nums[i]"]
    V -- "Không" --> O2["Ghi -1"]
```

### Các bước giải

1. Khởi tạo `run = 0` và mảng kết quả rỗng.
2. Duyệt `i` từ 0: cập nhật `run` theo quy tắc trên.
3. Khi `i >= k - 1`, thêm `nums[i]` nếu `run >= k`, ngược lại thêm `-1`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử xét một lần.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Khi điều kiện của cửa sổ là "mọi cặp kề nhau đều thỏa", hãy duy trì **độ dài chuỗi thỏa liên tục kết thúc tại i** thay vì kiểm tra lại cả cửa sổ.
- Một dãy tăng thì phần tử lớn nhất nằm ở cuối, tận dụng cấu trúc để bỏ bước tìm max.
- Trường hợp `k = 1`: mọi cửa sổ đều hợp lệ, kết quả chính là mảng ban đầu; công thức `run >= 1` tự xử lý.

### Bài nâng cao gợi ý

- [3255. Find the Power of K-Size Subarrays II](#p3255): cùng bài với n lớn hơn nhiều, lời giải O(n) này dùng nguyên vẹn.
- [674. Longest Continuous Increasing Subsequence](12-ma-tran-khoang-mo-phong.md#p0674): cùng kỹ thuật độ dài chuỗi liên tục.
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413): đếm đoạn có bước nhảy không đổi, cũng dựa vào chuỗi kết thúc tại i.
- [239. Sliding Window Maximum](#p0239): khi cửa sổ không có cấu trúc đặc biệt, cần hàng đợi đơn điệu để lấy max.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p3255"></a>3255. Find the Power of K-Size Subarrays II

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3255-find-the-power-of-k-size-subarrays-ii/) · **[▶ Xem hoạt hình](../../medium/3255-find-the-power-of-k-size-subarrays-ii/animation.html)**

### Bài toán hỏi gì

Giống phiên bản I: với mỗi cửa sổ `k` phần tử liên tiếp, trả về phần tử lớn nhất nếu cửa sổ tăng đúng 1 ở mỗi bước, ngược lại `-1`. Khác biệt là mảng có thể dài tới 10^5 phần tử, nên lời giải O(n·k) không còn dùng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `resultsArray(nums: int[], k: int) → int[]`

```text
nums = [1, 2, 3, 4, 3, 2, 5], k = 3
→ [3, 4, -1, -1, -1]

nums = [2, 2, 2, 2, 2], k = 4
→ [-1, -1]

nums = [3, 2, 3, 2, 3, 2], k = 2
→ [-1, 3, -1, 3, -1]
```

### Giải thích ví dụ

Ở ví dụ thứ ba với `k = 2`, các cửa sổ lần lượt là `[3, 2]`, `[2, 3]`, `[3, 2]`, `[2, 3]`, `[3, 2]`. Chỉ cặp `[2, 3]` tăng đúng 1, nên cửa sổ thứ hai và thứ tư ghi 3, ba cửa sổ còn lại ghi `-1`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁶`
- `1 ≤ k ≤ n`

### Cách nghĩ

- **Ngây thơ:** kiểm tra từng cửa sổ, O(n·k). Với n và k cùng cỡ 10^5, đó là 10^10 phép so sánh: quá chậm.
- **Quan sát:** hai cửa sổ liền nhau chung nhau `k - 1` phần tử, và điều kiện chỉ phụ thuộc vào từng cặp kề nhau. Thông tin cần mang theo từ cửa sổ này sang cửa sổ kế tiếp chỉ là: **chuỗi bước `+1` liên tục kết thúc ở vị trí hiện tại dài bao nhiêu?**
- Gọi độ dài đó là `run`. Cửa sổ kết thúc tại `i` hợp lệ khi và chỉ khi `run >= k`, vì khi đó `k` phần tử cuối nằm trọn trong một chuỗi tăng từng bước 1.
- Cửa sổ hợp lệ là dãy tăng nên max chính là `nums[i]`.
- Một biến đếm thay cho cả cửa sổ: đây là dạng "nén trạng thái cửa sổ thành một con số".

### Kiến thức cần có trước

- Lời giải của [3254. Find the Power of K-Size Subarrays I](#p3254).
- Cửa sổ trượt kích thước cố định; tư duy "chuỗi liên tục kết thúc tại i".

### Ý tưởng và sơ đồ

Với `nums = [3, 2, 3, 2, 3, 2]`, `k = 2`, `run` lên xuống theo từng bước:

```mermaid
flowchart LR
    A["x=3<br/>run=1"] --> B["x=2<br/>run=1<br/>ghi -1"]
    B --> C["x=3<br/>run=2<br/>ghi 3"]
    C --> D["x=2<br/>run=1<br/>ghi -1"]
    D --> E["x=3<br/>run=2<br/>ghi 3"]
    E --> F["x=2<br/>run=1<br/>ghi -1"]
```

Kết quả `[-1, 3, -1, 3, -1]`.

Vì sao `run >= k` là đủ: chuỗi tăng từng bước 1 dài `run` phần tử kết thúc tại `i`, nên đoạn `[i-k+1, i]` nằm gọn trong chuỗi đó khi `run >= k`.

```mermaid
flowchart TD
    R["Chuỗi bước +1 kết thúc tại i<br/>dài run phần tử"] --> Q{"run ≥ k?"}
    Q -- "Có" --> Y["k phần tử cuối nằm trong chuỗi<br/>→ cửa sổ hợp lệ, max = nums[i]"]
    Q -- "Không" --> N["Có một chỗ đứt bên trong cửa sổ<br/>→ ghi -1"]
```

### Các bước giải

1. `run = 0`.
2. Với mỗi `i`: nếu `i > 0` và `nums[i] == nums[i-1] + 1` thì `run += 1`, ngược lại `run = 1`.
3. Khi `i >= k - 1`: ghi `nums[i]` nếu `run >= k`, ngược lại `-1`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1) ngoài kết quả.

### Sau bài này bạn nên biết

- Phiên bản "II" thường chỉ tăng giới hạn; nếu lời giải phiên bản I đã là O(n) thì dùng lại được ngay. Khi luyện, hãy giải bản I bằng cách tối ưu ngay từ đầu.
- Nén thông tin cửa sổ thành **một đại lượng cập nhật O(1)** (ở đây là `run`) là cách phổ biến để bỏ hệ số `k`.
- Cẩn thận với điều kiện "tăng đúng 1": `[1, 3, 4]` tăng nhưng không liên tiếp, phải trả `-1`.

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): dãy số liên tiếp dài nhất nhưng không cần đứng cạnh nhau, phải dùng bảng băm.
- [674. Longest Continuous Increasing Subsequence](12-ma-tran-khoang-mo-phong.md#p0674): độ dài chuỗi tăng liên tục, cùng kiểu biến `run`.
- [1446. Consecutive Characters](04-xu-ly-chuoi.md#p1446): chuỗi ký tự giống nhau liên tục dài nhất, cùng mẫu đếm chuỗi.
- [239. Sliding Window Maximum](#p0239): lấy max mọi cửa sổ khi không có cấu trúc tăng dần.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Sliding Window)

---

## <a id="p3258"></a>3258. Count Substrings That Satisfy K-Constraint I

**Độ khó:** Dễ · **Tag:** String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/) · [Lời giải 4 ngôn ngữ](../../easy/3258-count-substrings-that-satisfy-k-constraint-i/) · **[▶ Xem hoạt hình](../../easy/3258-count-substrings-that-satisfy-k-constraint-i/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi nhị phân và số `k`. Đếm số chuỗi con thỏa "ràng buộc k": số ký tự `0` không quá `k`, **hoặc** số ký tự `1` không quá `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countKConstraintSubstrings(s: string, k: int) → int`

```text
s = "10101", k = 1
→ 12

s = "1010101", k = 2
→ 25

s = "11111", k = 1
→ 15
```

### Giải thích ví dụ

Chuỗi dài 5 có tất cả 15 chuỗi con. Ba chuỗi con vi phạm là `"1010"`, `"0101"` (mỗi chuỗi có hai số 0 và hai số 1) và cả chuỗi `"10101"` (hai số 0, ba số 1), vì cả hai loại ký tự đều vượt quá 1. Còn lại `15 - 3 = 12`.

### Giới hạn

- `1 ≤ s.length ≤ 50`
- `1 ≤ k ≤ s.length`
- `s[i]` là `'0'` hoặc `'1'`

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi con và đếm, O(n²) nếu đếm dần, O(n³) nếu đếm lại từ đầu. Với n ≤ 50 thì chạy được, nhưng ta nên tìm cách tổng quát.
- **Tính chất đơn điệu:** nếu một chuỗi con hợp lệ thì mọi chuỗi con nằm bên trong nó cũng hợp lệ (số `0` và số `1` chỉ có thể giảm). Ngược lại, chuỗi con **không** hợp lệ khi **cả hai** số đếm đều vượt `k`, và mở rộng thêm chỉ làm tệ hơn.
- Vì thế, với mỗi đầu phải `right`, các điểm bắt đầu hợp lệ tạo thành một đoạn liền `left..right`, và `left` chỉ tiến về phía phải khi `right` tăng. Đó chính là dấu hiệu của **cửa sổ trượt**.
- Mỗi lần thêm `s[right]`, nếu cả hai số đếm vượt `k` thì đẩy `left` lên cho đến khi hợp lệ lại. Khi đó có đúng `right - left + 1` chuỗi con hợp lệ kết thúc tại `right`.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước thay đổi, ví dụ [3. Longest Substring Without Repeating Characters](#p0003) hay [76. Minimum Window Substring](#p0076).
- Mẹo đếm "số đoạn con kết thúc tại right" bằng độ dài cửa sổ.

### Ý tưởng và sơ đồ

Với `s = "10101"`, `k = 1`:

```mermaid
flowchart LR
    A["r=0 '1'<br/>0:0 1:1<br/>left=0, +1"] --> B["r=1 '0'<br/>0:1 1:1<br/>left=0, +2"]
    B --> C["r=2 '1'<br/>0:1 1:2<br/>left=0, +3"]
    C --> D["r=3 '0'<br/>0:2 1:2 → bỏ s[0]<br/>0:2 1:1, left=1, +3"]
    D --> E["r=4 '1'<br/>0:2 1:2 → bỏ s[1]<br/>0:1 1:2, left=2, +3"]
    E --> T(["Tổng 12"])
```

Vòng lặp cho một bước:

```mermaid
flowchart TD
    X["Thêm s[right] vào số đếm"] --> Q{"số 0 > k và số 1 > k?"}
    Q -- "Đúng" --> M["Bỏ s[left], left += 1"] --> Q
    Q -- "Sai" --> A["total += right - left + 1"]
```

### Các bước giải

1. `cnt = [0, 0]`, `left = 0`, `total = 0`.
2. Với mỗi `right`: tăng `cnt[s[right]]`.
3. Trong khi cả `cnt[0]` và `cnt[1]` đều lớn hơn `k`: giảm `cnt[s[left]]`, `left += 1`.
4. Cộng `right - left + 1` vào `total`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra cửa sổ tối đa một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Điều kiện "hoặc" khi bị phủ định thành "và": cửa sổ chỉ hỏng khi **cả hai** số đếm vượt ngưỡng. Viết điều kiện thu hẹp cho đúng là chỗ dễ sai nhất.
- Mẫu "đếm số đoạn con thỏa điều kiện đơn điệu" = tổng độ dài cửa sổ tại mỗi đầu phải.
- Ghi nhớ mảng `left` của từng đầu phải sẽ là chìa khóa cho phiên bản có truy vấn.

### Bài nâng cao gợi ý

- [3261. Count Substrings That Satisfy K-Constraint II](#p3261): cùng điều kiện nhưng trả lời nhiều truy vấn trên đoạn.
- [713. Subarray Product Less Than K](#p0713): đếm đoạn con bằng cùng mẫu cửa sổ.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ giới hạn số ký tự `0`.
- [2302. Count Subarrays With Score Less Than K](#p2302): đếm đoạn con với điều kiện đơn điệu phức tạp hơn.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Sliding Window, String)

---

## <a id="p3261"></a>3261. Count Substrings That Satisfy K-Constraint II

**Độ khó:** Khó · **Tag:** Array, String, Binary Search, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3261-count-substrings-that-satisfy-k-constraint-ii/) · **[▶ Xem hoạt hình](../../hard/3261-count-substrings-that-satisfy-k-constraint-ii/animation.html)**

### Bài toán hỏi gì

Cùng điều kiện như phiên bản I (chuỗi con có không quá `k` ký tự `0` hoặc không quá `k` ký tự `1`), nhưng giờ có nhiều truy vấn `[l, r]`: với mỗi truy vấn, đếm số chuỗi con hợp lệ nằm trọn trong `s[l..r]`. Kết quả có thể vượt 32 bit.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countKConstraintSubstrings(s: string, k: int, queries: int[][]) → int[]`

```text
s = "0001111", k = 2, queries = [[0, 6]]
→ [26]

s = "010101", k = 1, queries = [[0, 5], [1, 4], [2, 3]]
→ [15, 9, 3]

s = "1", k = 1, queries = [[0, 0]]
→ [1]
```

### Giải thích ví dụ

Cả chuỗi dài 7 có 28 chuỗi con. Chỉ hai chuỗi vi phạm vì có từ 3 số 0 và từ 3 số 1 trở lên: `"000111"` và `"0001111"`. Kết quả là `28 - 2 = 26`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s[i]` là `'0'` hoặc `'1'`
- `1 ≤ k ≤ s.length`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i] = [l_i, r_i]`
- `0 ≤ l_i ≤ r_i < s.length`
- Các truy vấn đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** chạy cửa sổ trượt của phiên bản I cho từng truy vấn, O(n) mỗi truy vấn, tổng O(n·q) = 10^10. Quá chậm.
- **Tái sử dụng:** chạy cửa sổ trượt **một lần** trên cả chuỗi và ghi lại `left[e]`: điểm bắt đầu nhỏ nhất để `s[left[e]..e]` hợp lệ. Mảng này không giảm.
- Trong truy vấn `[l, r]`, đầu phải `e` đóng góp `e - max(left[e], l) + 1` chuỗi con. Cái `max` làm khó việc cộng nhanh, nên hãy **chia làm hai nhóm**:
  - Các `e` có `left[e] <= l`: bị chặn bởi `l`, đóng góp `e - l + 1`. Vì `left` không giảm, nhóm này là một đoạn đầu `l..j-1`, tổng là `1 + 2 + ... + (j - l)`.
  - Các `e` từ `j` đến `r`: `left[e] > l`, đóng góp đúng `e - left[e] + 1` như trên toàn chuỗi. Dùng **tổng tiền tố** để lấy tổng đoạn trong O(1).
- Điểm chia `j = min(r + 1, first[l])`, với `first[l]` là đầu phải đầu tiên có `left[e] > l`. Tính `first` cho mọi `l` bằng hai con trỏ (hoặc tìm kiếm nhị phân trên `left`).

### Kiến thức cần có trước

- Lời giải [3258. Count Substrings That Satisfy K-Constraint I](#p3258).
- Tổng tiền tố để trả lời tổng đoạn trong O(1).
- Hai con trỏ / tìm kiếm nhị phân trên mảng đơn điệu.

### Ý tưởng và sơ đồ

Sơ đồ tiền xử lý và trả lời truy vấn:

```mermaid
flowchart TD
    W["Cửa sổ trượt một lần<br/>→ left[e] cho mọi e"] --> P["pre[e+1] = pre[e] + (e - left[e] + 1)"]
    W --> F["Hai con trỏ:<br/>first[l] = e đầu tiên có left[e] > l"]
    P --> Q["Truy vấn [l, r]"]
    F --> Q
    Q --> J["j = min(r + 1, first[l]), m = j - l"]
    J --> A(["m·(m+1)/2 + pre[r+1] - pre[j]"])
```

Ví dụ `s = "010101"`, `k = 1`: `left = [0, 0, 0, 1, 2, 3]`. Truy vấn `[1, 4]`:

```mermaid
flowchart LR
    A["first[1] = 4<br/>(left[4] = 2 > 1)"] --> B["j = min(5, 4) = 4<br/>m = 3"]
    B --> C["Nhóm 1: e = 1..3<br/>1 + 2 + 3 = 6"]
    B --> D["Nhóm 2: e = 4<br/>4 - 2 + 1 = 3"]
    C --> R(["6 + 3 = 9"])
    D --> R
```

### Các bước giải

1. Cửa sổ trượt như phiên bản I, lưu `left[e]` cho mọi `e`.
2. Tổng tiền tố `pre` của `e - left[e] + 1`.
3. Duyệt `l` tăng dần với con trỏ `e`: tiến `e` khi `left[e] <= l`; `first[l] = e`.
4. Mỗi truy vấn: `j = min(r + 1, first[l])`, `m = j - l`, đáp án `m·(m+1)/2 + pre[r+1] - pre[j]`.

### Độ phức tạp

- **Thời gian:** O(n + q).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi một đại lượng có dạng `max(a[e], l)`, hãy tìm điểm chia nơi `max` đổi nhánh; mảng đơn điệu giúp điểm chia đó là một ranh giới duy nhất.
- Cửa sổ trượt không chỉ cho đáp án cuối cùng: mảng `left[e]` của nó là dữ liệu tiền xử lý quý giá cho truy vấn.
- Dùng 64 bit cho kết quả: n = 10^5 cho tới khoảng 5·10^9 chuỗi con.

### Bài nâng cao gợi ý

- [2302. Count Subarrays With Score Less Than K](#p2302): đếm đoạn con bằng cửa sổ trượt, nền cho dạng truy vấn.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ giới hạn số ký tự xấu.
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303): tổng tiền tố cho truy vấn đoạn ở dạng cơ bản nhất.
- [2958. Length of Longest Subarray With at Most K Frequency](#p2958): cửa sổ trượt với ràng buộc tần suất.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Binary Search, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1004. Max Consecutive Ones III](#p1004) (Array, Binary Search, Prefix Sum, Sliding Window)
- [1208. Get Equal Substrings Within Budget](#p1208) (Binary Search, Prefix Sum, Sliding Window, String)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p3297"></a>3297. Count Substrings That Can Be Rearranged to Contain a String I

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/) · [Lời giải 4 ngôn ngữ](../../medium/3297-count-substrings-that-can-be-rearranged-to-contain-a-string-i/) · **[▶ Xem hoạt hình](../../medium/3297-count-substrings-that-can-be-rearranged-to-contain-a-string-i/animation.html)**

### Bài toán hỏi gì

Đếm số xâu con của `word1` mà sau khi sắp xếp lại các ký tự có thể nhận `word2` làm tiền tố. Điều đó tương đương: xâu con chứa mỗi chữ cái của `word2` ít nhất bằng số lần nó xuất hiện trong `word2`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validSubstringCount(word1: string, word2: string) → int`

```text
word1 = "bcca", word2 = "abc"
→ 1

word1 = "abcabc", word2 = "abc"
→ 10

word1 = "abcabc", word2 = "aaabc"
→ 0
```

### Giải thích ví dụ

Chữ `b` chỉ có ở đầu và chữ `a` chỉ có ở cuối `"bcca"`, nên xâu con phải là cả từ. Nó chứa đủ `a`, `b`, `c` và sắp lại được thành `"abcc"`, có `"abc"` ở đầu. Vậy chỉ có 1 xâu con.

### Giới hạn

- `1 ≤ word1.length ≤ 10⁵`
- `1 ≤ word2.length ≤ 10⁴`
- `word1` và `word2` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Dịch đề:** "sắp xếp lại để có tiền tố `word2`" chỉ phụ thuộc vào **số lượng** từng chữ cái. Xâu con hợp lệ khi và chỉ khi nó "phủ" được bảng đếm của `word2`.
- **Ngây thơ:** duyệt mọi xâu con, O(n²) cặp đầu cuối, mỗi cặp kiểm tra 26 chữ cái. Với `n = 10^5` là quá chậm.
- **Tính đơn điệu:** nếu `word1[l..r]` hợp lệ thì kéo dài về bên phải vẫn hợp lệ. Vậy với mỗi điểm đầu `l` có một điểm cuối nhỏ nhất, và mọi điểm cuối từ đó tới hết xâu đều được tính.
- **Hai con trỏ:** khi `l` tăng, điểm cuối nhỏ nhất không bao giờ lùi lại (bỏ bớt ký tự đầu chỉ làm cửa sổ "nghèo" đi). Do đó `right` chỉ đi tới, tổng cộng O(n).
- **Kiểm tra O(1):** giữ `need[c]` (còn thiếu bao nhiêu chữ `c`, có thể âm khi thừa) và `missing` = tổng số chữ của `word2` chưa được phủ. Cửa sổ hợp lệ khi `missing == 0`.

### Kiến thức cần có trước

- Cửa sổ trượt với bảng đếm, như [76. Minimum Window Substring](#p0076).
- Đếm số xâu con bằng cách cộng `n - right + 1` cho mỗi điểm đầu.

### Ý tưởng và sơ đồ

Vòng lặp cho mỗi điểm đầu `left` (cửa sổ là `word1[left, right)`):

```mermaid
flowchart TD
    L["Điểm đầu left"] --> E{"missing > 0 và right < n?"}
    E -- "Có" --> X["Thêm word1[right]<br/>need giảm, missing giảm nếu còn cần<br/>right += 1"]
    X --> E
    E -- "Không" --> Q{"missing > 0?"}
    Q -- "Có" --> STOP(["Dừng: không điểm đầu nào sau đó hợp lệ"])
    Q -- "Không" --> C["Cộng n - right + 1"]
    C --> D["Bỏ word1[left]<br/>need tăng, missing tăng nếu thành thiếu"]
    D --> L
```

Ví dụ `word1 = "abcabc"`, `word2 = "abc"`, `n = 6`:

```mermaid
flowchart LR
    A["left = 0: cửa sổ 'abc'<br/>right = 3, cộng 4"] --> B["left = 1: 'bca'<br/>right = 4, cộng 3"]
    B --> C["left = 2: 'cab'<br/>right = 5, cộng 2"]
    C --> D["left = 3: 'abc'<br/>right = 6, cộng 1"]
    D --> R(["Tổng 10"])
```

### Các bước giải

1. Đếm `need` từ `word2`, đặt `missing = len(word2)`, `right = 0`.
2. Với mỗi `left`: mở rộng `right` tới khi `missing == 0` hoặc hết xâu.
3. Nếu vẫn thiếu thì dừng hẳn. Ngược lại cộng `n - right + 1`.
4. Bỏ `word1[left]` ra khỏi cửa sổ, cập nhật `need` và `missing`.
5. Trả về tổng (64 bit).

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi con trỏ đi qua xâu một lần.
- **Bộ nhớ:** O(1), chỉ 26 bộ đếm.

### Sau bài này bạn nên biết

- "Có thể sắp xếp lại thành..." gần như luôn có nghĩa là **chỉ quan tâm bảng đếm ký tự**.
- Đếm xâu con thoả điều kiện đơn điệu: tìm điểm cuối nhỏ nhất cho mỗi điểm đầu, cộng phần còn lại.
- Biến `missing` giúp kiểm tra "đã phủ đủ chưa" trong O(1), không cần so 26 ô mỗi bước.
- Kết quả có thể tới khoảng 5·10^9: cần 64 bit.

### Bài nâng cao gợi ý

- [3298. Count Substrings That Can Be Rearranged to Contain a String II](#p3298): cùng bài với giới hạn bộ nhớ chặt, lời giải này vẫn dùng được.
- [1358. Number of Substrings Containing All Three Characters](#p1358): cùng mẫu đếm "điểm cuối nhỏ nhất rồi cộng phần còn lại".
- [76. Minimum Window Substring](#p0076): tìm cửa sổ ngắn nhất phủ một xâu, cùng cơ chế `need` và `missing`.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p3298"></a>3298. Count Substrings That Can Be Rearranged to Contain a String II

**Độ khó:** Khó · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3298-count-substrings-that-can-be-rearranged-to-contain-a-string-ii/) · **[▶ Xem hoạt hình](../../hard/3298-count-substrings-that-can-be-rearranged-to-contain-a-string-ii/animation.html)**

### Bài toán hỏi gì

Giống phiên bản I: đếm số xâu con của `word1` có thể sắp xếp lại để nhận `word2` làm tiền tố, tức là chứa đủ mọi chữ cái của `word2` theo đúng số lượng. Phiên bản này đòi hỏi lời giải tuyến tính và tiết kiệm bộ nhớ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validSubstringCount(word1: string, word2: string) → int`

```text
word1 = "bcca", word2 = "abc"
→ 1

word1 = "abcabc", word2 = "abc"
→ 10

word1 = "abcabc", word2 = "aaabc"
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, mọi xâu con dài từ 3 trở lên của `"abcabc"` đều chứa đủ `a`, `b`, `c`. Có 4 xâu dài 3, 3 xâu dài 4, 2 xâu dài 5 và 1 xâu dài 6, tổng cộng 10.

### Giới hạn

- `1 ≤ word1.length ≤ 10⁶`
- `1 ≤ word2.length ≤ 10⁴`
- `word1` và `word2` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Điều kiện chỉ là bảng đếm:** thứ tự ký tự không quan trọng vì được phép sắp xếp lại; chỉ cần với mọi chữ `c`, số lần `c` trong xâu con ≥ số lần `c` trong `word2`.
- **Những hướng không đạt:** duyệt mọi cặp đầu cuối là O(n²). Tiền tố đếm 26 chữ cộng tìm kiếm nhị phân điểm cuối cho mỗi điểm đầu là O(26 · n log n) thời gian và O(26 · n) bộ nhớ, đúng loại bộ nhớ mà đề muốn loại bỏ.
- **Nhận xét then chốt, hai chiều đơn điệu:**
  - Cố định điểm đầu, kéo dài điểm cuối thì xâu chỉ "giàu" thêm: hợp lệ rồi thì mãi hợp lệ.
  - Dịch điểm đầu sang phải thì điểm cuối nhỏ nhất không lùi.
  Hai điều này cho phép một cửa sổ trượt với hai con trỏ cùng chiều, mỗi con trỏ đi qua xâu đúng một lần.
- **Phần đếm:** khi cửa sổ `word1[left, right)` là cửa sổ ngắn nhất hợp lệ bắt đầu từ `left`, mọi điểm cuối (tính cả) từ `right - 1` tới `n - 1` đều hợp lệ: `n - right + 1` xâu con.
- **Bộ nhớ O(1):** chỉ giữ `need[26]` và một biến `missing`, không cần mảng phụ theo `n`.

### Kiến thức cần có trước

- Lời giải phiên bản I: [3297. Count Substrings That Can Be Rearranged to Contain a String I](#p3297).
- Cửa sổ trượt với bộ đếm "còn thiếu": [76. Minimum Window Substring](#p0076).
- Lý luận đơn điệu để chứng minh hai con trỏ không bỏ sót.

### Ý tưởng và sơ đồ

Vì sao hai con trỏ đủ dùng:

```mermaid
flowchart TD
    A["Cửa sổ [l, r) hợp lệ"] --> B["Mọi [l, r') với r' > r cũng hợp lệ<br/>nên đếm cả loạt n - r + 1"]
    A --> C["Bỏ word1[l]: cửa sổ [l+1, r) có thể thiếu"]
    C --> D["Điểm cuối mới nhỏ nhất >= r<br/>nên right không bao giờ lùi"]
    D --> E(["Tổng số bước của right <= n"])
```

Trạng thái của biến `missing` khi thêm và bỏ một ký tự `c`:

```mermaid
flowchart LR
    ADD["Thêm c"] --> Q1{"need[c] > 0 trước khi thêm?"}
    Q1 -- "Có" --> M1["missing -= 1"]
    Q1 -- "Không" --> K1["missing giữ nguyên<br/>(chữ thừa)"]
    REM["Bỏ c"] --> Q2{"need[c] > 0 sau khi bỏ?"}
    Q2 -- "Có" --> M2["missing += 1"]
    Q2 -- "Không" --> K2["missing giữ nguyên"]
```

Ví dụ `word1 = "bcca"`, `word2 = "abc"`: chỉ khi cửa sổ là toàn bộ `"bcca"` mới đủ `a`, `b`, `c`. Với `left = 0` cộng `4 - 4 + 1 = 1`; với `left = 1` không còn đủ `b`, dừng. Đáp án 1.

### Các bước giải

1. Đếm `need` từ `word2`; `missing = len(word2)`; `right = 0`.
2. Với mỗi `left`, mở rộng `right` khi còn thiếu.
3. Còn thiếu khi đã hết xâu thì dừng vòng lặp.
4. Cộng `n - right + 1`, rồi bỏ `word1[left]` khỏi cửa sổ.
5. Trả về tổng dưới dạng số 64 bit.

### Độ phức tạp

- **Thời gian:** O(n + m).
- **Bộ nhớ:** O(1), 26 bộ đếm và vài biến.

### Sau bài này bạn nên biết

- Phiên bản "II" thường siết thời gian hoặc bộ nhớ; nếu lời giải bản I đã tuyến tính và O(1) bộ nhớ thì dùng lại được nguyên vẹn.
- Hai con trỏ cùng chiều đúng khi có **hai** tính chất đơn điệu: theo điểm cuối và theo điểm đầu.
- Cập nhật `missing` phải kiểm tra `need[c]` đúng thời điểm (trước khi thêm, sau khi bỏ), sai thứ tự là đếm lệch.
- Đáp án lớn tới khoảng `n²/2`, phải dùng 64 bit.

### Bài nâng cao gợi ý

- [1358. Number of Substrings Containing All Three Characters](#p1358): bản thu nhỏ với ba chữ cái.
- [2962. Count Subarrays Where Max Element Appears at Least K Times](#p2962): cùng mẫu đếm đoạn con "ít nhất" bằng cửa sổ trượt.
- [76. Minimum Window Substring](#p0076): cửa sổ phủ ngắn nhất, dùng cùng cặp `need` và `missing`.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p3305"></a>3305. Count of Substrings Containing Every Vowel and K Consonants I

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/) · [Lời giải 4 ngôn ngữ](../../medium/3305-count-of-substrings-containing-every-vowel-and-k-consonants-i/) · **[▶ Xem hoạt hình](../../medium/3305-count-of-substrings-containing-every-vowel-and-k-consonants-i/animation.html)**

### Bài toán hỏi gì

Đếm số chuỗi con (liên tiếp) của một từ chứa **đủ cả năm nguyên âm** `a, e, i, o, u` (mỗi cái ít nhất một lần) và có **đúng `k` phụ âm**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countOfSubstrings(word: string, k: int) → int`

```text
word = "aeioqq", k = 1
→ 0

word = "aeiou", k = 0
→ 1

word = "ieaouqqieaouqq", k = 1
→ 3
```

### Giải thích ví dụ

Ở ví dụ thứ ba, từ là `"ieaouqqieaouqq"`. Ba chuỗi con hợp lệ là `"ieaouq"` ở đầu từ, `"qieaou"` bắt đầu ở chỉ số 6 và `"ieaouq"` bắt đầu ở chỉ số 7, mỗi chuỗi có đủ năm nguyên âm và đúng một chữ `q`. Ở ví dụ đầu, `"aeioqq"` không có `u` nên kết quả là 0.

### Giới hạn

- `5 ≤ word.length ≤ 250`
- `word` chỉ gồm chữ cái tiếng Anh viết thường
- `0 ≤ k ≤ word.length - 5`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu, cuối và đếm; với độ dài 250 thì O(n²) vẫn chạy được, nhưng phiên bản II ([3306. Count of Substrings Containing Every Vowel and K Consonants II](#p3306)) có độ dài 2·10^5, nên nên học luôn cách tuyến tính.
- **Vướng mắc của cửa sổ trượt:** điều kiện "đúng `k`" không **đơn điệu**. Kéo dài cửa sổ có thể làm nó từ sai thành đúng rồi lại sai, nên không biết khi nào co con trỏ trái.
- **Câu hỏi then chốt:** có điều kiện nào gần giống mà đơn điệu không? Có: "**ít nhất** `k` phụ âm và đủ nguyên âm". Nếu một cửa sổ thỏa, mọi cửa sổ dài hơn có cùng đầu phải (bắt đầu sớm hơn) cũng thỏa.
- Khi đó: `đúng(k) = ítNhất(k) - ítNhất(k + 1)`. Đây là mẹo kinh điển biến "đúng bằng" thành hiệu của hai bài "ít nhất" (hoặc "nhiều nhất").
- Đếm `ítNhất(k)`: với mỗi đầu phải, đẩy con trỏ trái lên **chừng nào cửa sổ vẫn còn hợp lệ**. Khi dừng, mọi điểm bắt đầu `0 .. left-1` đều cho chuỗi con hợp lệ, nên cộng `left`.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ.
- Mẹo "đúng k = ít nhất k trừ ít nhất k + 1" như trong [992. Subarrays with K Different Integers](#p0992).
- Đếm tần suất bằng mảng nhỏ (5 nguyên âm).

### Ý tưởng và sơ đồ

Logic của hàm `ítNhất(k)` tại mỗi bước:

```mermaid
flowchart TD
    A["Thêm word[right] vào cửa sổ"] --> Q{"Đủ 5 nguyên âm<br/>và phụ âm >= k ?"}
    Q -- "Có" --> D["Bỏ word[left], left += 1"] --> Q
    Q -- "Không" --> C["total += left<br/>(mọi điểm đầu trước left đều hợp lệ)"]
    C --> N["right += 1"] --> A
```

Ví dụ `word = "ieaouqqieaouqq"`, `k = 1`: kết quả là `ítNhất(1) - ítNhất(2)`.

```mermaid
flowchart LR
    A["ítNhất(1)<br/>đủ nguyên âm, >= 1 phụ âm"] --> C["Hiệu"]
    B["ítNhất(2)<br/>đủ nguyên âm, >= 2 phụ âm"] --> C
    C --> R(["Đúng 1 phụ âm: 3 chuỗi<br/>ieaouq, qieaou, ieaouq"])
```

### Các bước giải

1. Viết hàm `ítNhất(k)`: giữ đếm cho 5 nguyên âm, số nguyên âm khác nhau đang có, số phụ âm, `left = 0`, `total = 0`.
2. Với mỗi ký tự bên phải: cập nhật đếm; trong khi cửa sổ đủ 5 nguyên âm và có ít nhất `k` phụ âm, bỏ ký tự ở `left` và tăng `left`.
3. Cộng `left` vào `total`.
4. Trả về `ítNhất(k) - ítNhất(k + 1)`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ đi tối đa n bước trong mỗi lần gọi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Điều kiện "đúng bằng" thường không đơn điệu; hãy đổi thành hiệu của hai điều kiện đơn điệu.
- Kiểu cửa sổ "co khi còn hợp lệ, rồi cộng `left`" đếm số điểm đầu hợp lệ cho mỗi điểm cuối.
- Theo dõi "đủ 5 loại" bằng một biến đếm số loại khác 0, tránh kiểm cả mảng mỗi bước.

### Bài nâng cao gợi ý

- [3306. Count of Substrings Containing Every Vowel and K Consonants II](#p3306): cùng bài với dữ liệu lớn, kết quả cần 64 bit.
- [1358. Number of Substrings Containing All Three Characters](#p1358): phần "chứa đủ mọi loại" với cùng cách cộng `left`.
- [1248. Count Number of Nice Subarrays](#p1248): "đúng k số lẻ", lại là hiệu của hai lần đếm.
- [2062. Count Vowel Substrings of a String](#p2062): chuỗi con chỉ gồm nguyên âm và đủ năm loại.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p3306"></a>3306. Count of Substrings Containing Every Vowel and K Consonants II

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3306-count-of-substrings-containing-every-vowel-and-k-consonants-ii/) · **[▶ Xem hoạt hình](../../medium/3306-count-of-substrings-containing-every-vowel-and-k-consonants-ii/animation.html)**

### Bài toán hỏi gì

Giống [3305. Count of Substrings Containing Every Vowel and K Consonants I](#p3305): đếm chuỗi con chứa đủ năm nguyên âm và đúng `k` phụ âm, nhưng từ có thể dài tới 2·10^5 nên số chuỗi con có thể vượt quá 32 bit.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countOfSubstrings(word: string, k: int) → int`

```text
word = "aeioqq", k = 1
→ 0

word = "aeiou", k = 0
→ 1

word = "ieaouqqieaouqq", k = 1
→ 3
```

### Giải thích ví dụ

Từ `"aeioqq"` thiếu nguyên âm `u`, nên không chuỗi con nào chứa đủ năm nguyên âm và kết quả là 0. Ở ví dụ thứ hai với `k = 0`, cả từ `"aeiou"` có đủ năm nguyên âm, không có phụ âm nào, nên đếm được 1.

### Giới hạn

- `5 ≤ word.length ≤ 2·10⁵`
- `word` chỉ gồm chữ cái tiếng Anh viết thường
- `0 ≤ k ≤ word.length - 5`

### Cách nghĩ

- **Ngây thơ O(n²):** với n = 2·10^5 là khoảng 2·10^10 cặp, không thể.
- **Vì sao không trượt thẳng "đúng k"?** Khi cửa sổ có đúng `k` phụ âm và đủ nguyên âm, việc co trái có thể giữ nó hợp lệ (bỏ một nguyên âm thừa) hoặc làm hỏng nó; kéo phải có thể thêm nguyên âm (vẫn hợp lệ) hoặc thêm phụ âm (hỏng). Không có hướng di chuyển đơn điệu.
- **Then chốt:** "đủ nguyên âm và **ít nhất** `k` phụ âm" thì đơn điệu theo điểm bắt đầu: bắt đầu càng sớm càng dễ thỏa. Vậy với mỗi điểm cuối, các điểm đầu hợp lệ là một **tiền tố** `0 .. left-1`, và `left` chỉ tăng.
- Lấy hiệu: `đúng(k) = ítNhất(k) - ítNhất(k + 1)`. Hai lần quét tuyến tính.
- Một cách khác là giữ thêm "độ dài chuỗi nguyên âm liền sau `left`" để đếm trực tiếp, nhưng cách hiệu hai lần đếm dễ chứng minh và khó sai hơn.
- **Tràn số:** chuỗi toàn nguyên âm dài 2·10^5 với `k = 0` có khoảng 2·10^10 chuỗi con hợp lệ, phải dùng `long` (C#) hay số 64 bit.

### Kiến thức cần có trước

- Lời giải [3305. Count of Substrings Containing Every Vowel and K Consonants I](#p3305).
- Mẹo hiệu hai lần đếm trong [992. Subarrays with K Different Integers](#p0992).
- Kiểu số nguyên 64 bit.

### Ý tưởng và sơ đồ

Vì sao `left` chỉ tăng: tập điểm đầu hợp lệ cho mỗi điểm cuối là một tiền tố.

```mermaid
flowchart LR
    A["Điểm cuối r cố định"] --> B["Bắt đầu tại 0, 1, ..., left-1<br/>đủ nguyên âm, >= k phụ âm"]
    A --> C["Bắt đầu tại left, ..., r<br/>không đủ"]
    B --> D["Đóng góp: left chuỗi con"]
    E["r tăng thêm 1"] --> F["Cửa sổ chỉ dài thêm<br/>nên left không lùi"]
```

Luồng tổng thể:

```mermaid
flowchart TD
    S["word, k"] --> A["X = ítNhất(k)"]
    S --> B["Y = ítNhất(k + 1)"]
    A --> R(["Kết quả = X - Y (số 64 bit)"])
    B --> R
```

### Các bước giải

1. Hàm `ítNhất(k)`: đếm 5 nguyên âm, số loại nguyên âm có mặt, số phụ âm; `left = 0`, `total = 0` (64 bit).
2. Với mỗi ký tự bên phải: thêm vào cửa sổ; khi cửa sổ đủ 5 nguyên âm và có ít nhất `k` phụ âm thì bỏ ký tự trái, tăng `left`.
3. Cộng `left` vào `total` sau mỗi bước.
4. Trả về `ítNhất(k) - ítNhất(k + 1)`.

### Độ phức tạp

- **Thời gian:** O(n), hai lần quét, mỗi con trỏ đi tối đa n bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi bản "dễ" chạy được O(n²), hãy tự hỏi lời giải tuyến tính cho bản "khó" có cùng cấu trúc không.
- Điều kiện đơn điệu theo điểm đầu cho phép cộng thẳng `left` thay vì liệt kê.
- Đếm chuỗi con dễ tràn 32 bit: số lượng có thể cỡ n²/2.

### Bài nâng cao gợi ý

- [930. Binary Subarrays With Sum](#p0930): "tổng đúng bằng goal" bằng hiệu hai cửa sổ "nhiều nhất".
- [992. Subarrays with K Different Integers](#p0992): bài gốc của mẹo "đúng k = nhiều nhất k trừ nhiều nhất k - 1".
- [1358. Number of Substrings Containing All Three Characters](#p1358): đếm chuỗi con chứa đủ mọi loại ký tự.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p3318"></a>3318. Find X-Sum of All K-Long Subarrays I

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sliding Window, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/) · [Lời giải 4 ngôn ngữ](../../easy/3318-find-x-sum-of-all-k-long-subarrays-i/) · **[▶ Xem hoạt hình](../../easy/3318-find-x-sum-of-all-k-long-subarrays-i/animation.html)**

### Bài toán hỏi gì

Với mỗi cửa sổ gồm `k` phần tử liên tiếp, chỉ giữ lại `x` giá trị xuất hiện nhiều nhất (nếu số lần bằng nhau thì giá trị lớn hơn được ưu tiên), rồi cộng tất cả các lần xuất hiện của chúng trong cửa sổ. Cửa sổ có ít hơn `x` giá trị khác nhau thì giữ toàn bộ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findXSum(nums: int[], k: int, x: int) → int[]`

```text
nums = [1, 1, 2, 2, 3, 4, 2, 3], k = 6, x = 2
→ [6, 10, 12]

nums = [3, 8, 7, 8, 7, 5], k = 2, x = 2
→ [11, 15, 15, 15, 12]

nums = [5], k = 1, x = 1
→ [5]
```

### Giải thích ví dụ

Cửa sổ đầu `[1, 1, 2, 2, 3, 4]` giữ 1 và 2 (mỗi số hai lần), tổng `1 + 1 + 2 + 2 = 6`. Cửa sổ thứ hai `[1, 2, 2, 3, 4, 2]` giữ 2 (ba lần) và 4 (hòa một lần với 1 và 3 nhưng lớn nhất), tổng `6 + 4 = 10`. Cửa sổ cuối `[2, 2, 3, 4, 2, 3]` giữ 2 và 3, tổng `6 + 6 = 12`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 50`
- `1 ≤ nums[i] ≤ 50`
- `1 ≤ x ≤ k ≤ nums.length`

### Cách nghĩ

- **Đọc kỹ định nghĩa:** "x-sum" không phải tổng `x` phần tử lớn nhất, mà là tổng của **mọi lần xuất hiện** của `x` giá trị "mạnh" nhất. Độ mạnh được so theo cặp `(số lần, giá trị)`: số lần trước, giá trị sau.
- **Nhìn giới hạn trước khi tối ưu:** mảng chỉ có tối đa 50 phần tử. Có tối đa 50 cửa sổ, mỗi cửa sổ tối đa 50 phần tử. Làm lại từ đầu cho từng cửa sổ chỉ tốn vài nghìn phép tính.
- Vậy cách đơn giản nhất cũng là cách đúng: với mỗi cửa sổ, đếm tần suất, sắp xếp các cặp `(giá trị, số lần)` theo khóa `(-số lần, -giá trị)`, lấy `x` cặp đầu.
- Bài này là "phiên bản dễ" của [3321. Find X-Sum of All K-Long Subarrays II](#p3321). Hiểu rõ phép so sánh ở đây giúp bài khó chỉ còn là chuyện cấu trúc dữ liệu.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm, như [1. Two Sum](01-mang-va-bang-bam.md#p0001) hay [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347).
- Sắp xếp theo khóa ghép (so sánh nhiều tiêu chí).
- Khái niệm cửa sổ trượt cố định độ dài.

### Ý tưởng và sơ đồ

Với `nums = [1, 1, 2, 2, 3, 4, 2, 3]`, `k = 6`, `x = 2`, cửa sổ đầu là `[1, 1, 2, 2, 3, 4]`:

```mermaid
flowchart LR
    W["Cửa sổ [1,1,2,2,3,4]"] --> C["Đếm: 1→2, 2→2, 3→1, 4→1"]
    C --> S["Xếp theo (số lần, giá trị) giảm dần:<br/>(2, giá trị 2), (2, giá trị 1), (1, giá trị 4), (1, giá trị 3)"]
    S --> T["Lấy 2 cặp đầu: giá trị 2 và 1"]
    T --> R(["Tổng = 2·2 + 1·2 = 6"])
```

Quy trình cho mọi cửa sổ:

```mermaid
flowchart TD
    A["start = 0"] --> B{"start + k ≤ n?"}
    B -- "Không" --> E(["Trả về danh sách kết quả"])
    B -- "Có" --> C["Đếm tần suất trong nums[start .. start+k-1]"]
    C --> D["Sắp xếp các cặp theo số lần giảm, rồi giá trị giảm"]
    D --> F["Cộng giá trị × số lần của tối đa x cặp đầu"]
    F --> G["start = start + 1"] --> B
```

Lưu ý: khi hai giá trị có cùng số lần, giá trị **lớn hơn** thắng. Ở cửa sổ trên, 3 và 4 đều xuất hiện một lần, nên nếu `x = 3` thì giá trị 4 được chọn chứ không phải 3.

### Các bước giải

1. Duyệt mọi chỉ số bắt đầu `start` từ 0 tới `n - k`.
2. Đếm tần suất các giá trị trong cửa sổ.
3. Sắp xếp các cặp theo `(số lần giảm dần, giá trị giảm dần)`.
4. Cộng `giá trị × số lần` của tối đa `x` cặp đầu tiên, thêm vào kết quả.

### Độ phức tạp

- **Thời gian:** O((n - k + 1) · k log k), mỗi cửa sổ đếm và sắp xếp lại từ đầu.
- **Bộ nhớ:** O(k) cho bảng đếm của một cửa sổ.

### Sau bài này bạn nên biết

- **Đọc giới hạn để chọn độ phức tạp:** với n ≤ 50, giải pháp "làm lại từ đầu" là lựa chọn đúng, gọn và ít lỗi.
- Khóa sắp xếp ghép `(-số lần, -giá trị)` là cách chuẩn để diễn đạt quy tắc phá hòa.
- Khi gặp phiên bản lớn hơn, câu hỏi tự nhiên là: khi cửa sổ trượt một bước, **cái gì thực sự thay đổi?** Chỉ hai giá trị đổi tần suất, đó là chìa khóa của bài II.

### Bài nâng cao gợi ý

- [3321. Find X-Sum of All K-Long Subarrays II](#p3321): cùng định nghĩa nhưng n tới 10^5, cần cấu trúc dữ liệu cập nhật được.
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): chọn k phần tử xuất hiện nhiều nhất trên toàn mảng.
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692): top k theo tần suất với quy tắc phá hòa theo thứ tự từ điển.
- [480. Sliding Window Median](#p0480): thống kê theo thứ tự trên cửa sổ trượt, cần hai tập có thứ tự.

### Bài liên quan (cùng tag)

- [480. Sliding Window Median](#p0480) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3013. Divide an Array Into Subarrays With Minimum Cost II](#p3013) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3321. Find X-Sum of All K-Long Subarrays II](#p3321) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3505. Minimum Operations to Make Elements Within K Subarrays Equal](10-quy-hoach-dong.md#p3505) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p3321"></a>3321. Find X-Sum of All K-Long Subarrays II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Sliding Window, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3321-find-x-sum-of-all-k-long-subarrays-ii/) · **[▶ Xem hoạt hình](../../hard/3321-find-x-sum-of-all-k-long-subarrays-ii/animation.html)**

### Bài toán hỏi gì

Giống hệt [3318. Find X-Sum of All K-Long Subarrays I](#p3318): với mỗi cửa sổ dài `k`, cộng mọi lần xuất hiện của `x` giá trị "mạnh" nhất (xếp theo số lần, rồi theo giá trị). Khác biệt là mảng giờ dài tới cỡ 10^5, nên không thể đếm lại từ đầu cho từng cửa sổ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findXSum(nums: int[], k: int, x: int) → int[]`

```text
nums = [1, 1, 2, 2, 3, 4, 2, 3], k = 6, x = 2
→ [6, 10, 12]

nums = [3, 8, 7, 8, 7, 5], k = 2, x = 2
→ [11, 15, 15, 15, 12]

nums = [1000000000], k = 1, x = 1
→ [1000000000]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `k = x = 2` nên mỗi cửa sổ có hai giá trị khác nhau và đều được giữ hết. Các tổng lần lượt là `3 + 8 = 11`, `8 + 7 = 15`, `7 + 8 = 15`, `8 + 7 = 15`, `7 + 5 = 12`.

### Giới hạn

- `nums.length = n`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ x ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** làm như bài I, mỗi cửa sổ tốn O(k log k), tổng có thể tới O(n · k log k), quá chậm.
- **Cái gì thay đổi khi trượt?** Chỉ hai giá trị: giá trị vừa vào tăng tần suất 1, giá trị vừa ra giảm tần suất 1. Mọi thứ khác giữ nguyên.
- Hãy coi mỗi giá trị đang có mặt là một **cặp `(f, v)`** (tần suất, giá trị). Câu hỏi của mỗi cửa sổ thành: *tổng `f · v` của `x` cặp lớn nhất là bao nhiêu?* Mỗi bước trượt chỉ xóa hai cặp cũ và chèn hai cặp mới.
- Cần một tập có thứ tự hỗ trợ chèn, xóa và "tổng của `x` phần tử lớn nhất". Cách phổ biến là hai tập có thứ tự (top `x` và phần còn lại), nhưng JavaScript không có sẵn cây cân bằng.
- **Quan sát then chốt:** số cặp khác nhau từng xuất hiện trong suốt quá trình chỉ khoảng `2n` (mỗi bước tạo tối đa hai cặp mới). Vậy có thể **chạy trước một lượt** để thu thập mọi cặp, sắp xếp chúng một lần, gán mỗi cặp một vị trí cố định. Khi đó "tập có thứ tự động" trở thành **cây Fenwick** trên các vị trí cố định, lưu số lượng và tổng.
- "Tổng của `x` cặp đầu" là bài toán tìm tiền tố có đúng `x` phần tử: hạ bậc (binary lifting) trên cây Fenwick để tìm tiền tố dài nhất có ít hơn `x` cặp, rồi lấy tổng tiền tố tới vị trí kế tiếp.

### Kiến thức cần có trước

- Lời giải và định nghĩa của bài I.
- Cây Fenwick (Binary Indexed Tree): cập nhật điểm, tổng tiền tố, và tìm vị trí theo tổng tích lũy, như [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307).
- Nén tọa độ ngoại tuyến (offline coordinate compression).

### Ý tưởng và sơ đồ

Mã hóa cặp thành một số: `key = f · m + hạng(v)` với `m` là số giá trị khác nhau. Key lớn hơn nghĩa là ưu tiên cao hơn, và key là duy nhất cho mỗi cặp.

```mermaid
flowchart TD
    A["Lượt 1: trượt cửa sổ, ghi lại mọi key (f, v) với f ≥ 1"] --> B["Sắp các key giảm dần<br/>vị trí 1 = ưu tiên cao nhất"]
    B --> C["Lượt 2: trượt lại cửa sổ"]
    C --> D["Tần suất của v đổi từ f sang f'"]
    D --> E["Fenwick: xóa vị trí của (f, v): đếm -1, tổng -f·v<br/>chèn vị trí của (f', v): đếm +1, tổng +f'·v"]
    E --> F["Cửa sổ đủ k: hạ bậc tìm tiền tố có < x cặp<br/>đáp án = tổng tiền tố tới vị trí kế tiếp"]
    F --> C
```

Ví dụ với `x = 2`, giả sử các cặp có mặt nằm ở vị trí 2, 3, 5 (vị trí nhỏ là mạnh hơn):

```mermaid
flowchart LR
    P1["vị trí 1: trống"] --> P2["vị trí 2: có"] --> P3["vị trí 3: có"] --> P4["vị trí 4: trống"] --> P5["vị trí 5: có"]
    P3 -- "tiền tố dài nhất có < 2 cặp là [1..2]<br/>cặp thứ 2 ở vị trí 3" --> R(["x-sum = tổng tiền tố [1..3]"])
```

Khi cửa sổ có ít hơn `x` giá trị, phép hạ bậc đi hết cây và đáp án là tổng toàn bộ, đúng như định nghĩa.

### Các bước giải

1. Nén các giá trị thành hạng `0..m-1`; định nghĩa `key(f, v) = f · m + hạng(v)`.
2. Lượt 1: mô phỏng cửa sổ trượt, thêm mọi `key(f, v)` với `f ≥ 1` vào một tập.
3. Sắp các key giảm dần, ánh xạ mỗi key sang vị trí `1..size`.
4. Lượt 2: mô phỏng lại; mỗi khi tần suất của `v` đổi, cập nhật hai mảng Fenwick `cnt` và `sum`.
5. Khi cửa sổ đủ `k`, hạ bậc tìm `p` lớn nhất có `cnt(1..p) < x`, ghi `sum(1..min(p+1, size))`.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp O(n) key và O(n) thao tác Fenwick.
- **Bộ nhớ:** O(n) cho các key, bảng ánh xạ và cây Fenwick.

### Sau bài này bạn nên biết

- **Ngoại tuyến hóa:** khi mọi phần tử sẽ từng xuất hiện có thể biết trước, một tập có thứ tự động có thể thay bằng cây Fenwick trên tọa độ đã nén. Kỹ thuật này đặc biệt hữu ích trong ngôn ngữ không có cây cân bằng sẵn.
- Phép **hạ bậc trên Fenwick** tìm "phần tử thứ x" trong O(log n), không cần tìm kiếm nhị phân lồng nhau.
- Tổng có thể vượt 2^31 (tới khoảng 10^14), nên C# dùng `long`; JavaScript vẫn chính xác vì nhỏ hơn 2^53.
- Mã hóa cặp `(f, v)` thành một số nguyên duy nhất giúp so sánh và băm đơn giản hơn.

### Bài nâng cao gợi ý

- [480. Sliding Window Median](#p0480): thống kê thứ tự trên cửa sổ trượt, cách cổ điển dùng hai heap hoặc hai tập có thứ tự.
- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): duy trì hai nửa của một tập động.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): Fenwick trên tọa độ đã nén.
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): phiên bản tĩnh của việc chọn theo tần suất.

### Bài liên quan (cùng tag)

- [480. Sliding Window Median](#p0480) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3013. Divide an Array Into Subarrays With Minimum Cost II](#p3013) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3318. Find X-Sum of All K-Long Subarrays I](#p3318) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [3505. Minimum Operations to Make Elements Within K Subarrays Equal](10-quy-hoach-dong.md#p3505) (Array, Hash Table, Heap (Priority Queue), Sliding Window)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p3325"></a>3325. Count Substrings With K-Frequency Characters I

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/) · [Lời giải 4 ngôn ngữ](../../medium/3325-count-substrings-with-k-frequency-characters-i/) · **[▶ Xem hoạt hình](../../medium/3325-count-substrings-with-k-frequency-characters-i/animation.html)**

### Bài toán hỏi gì

Đếm số chuỗi con mà trong đó có ít nhất một chữ cái xuất hiện từ `k` lần trở lên.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfSubstrings(s: string, k: int) → int`

```text
s = "abacb", k = 2
→ 4

s = "abcde", k = 1
→ 15

s = "a", k = 1
→ 1
```

### Giải thích ví dụ

Bốn chuỗi con hợp lệ là `"aba"`, `"abac"`, `"abacb"` (có hai chữ `a`) và `"bacb"` (có hai chữ `b`). Mọi chuỗi con khác đều gồm các chữ cái khác nhau.

### Giới hạn

- `1 ≤ s.length ≤ 3000`
- `1 ≤ k ≤ s.length`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp `(l, r)` và đếm tần suất, O(n²) cặp với chi phí đếm tăng dần; dù tối ưu được thành O(26 · n²) vẫn khá nặng.
- **Tính đơn điệu:** nếu `s[l..r]` đã có một chữ đạt `k` lần thì mọi chuỗi dài hơn `s[l..r']` với `r' ≥ r` cũng đạt. Vậy với mỗi `l`, chỉ cần tìm `r` **nhỏ nhất** thỏa mãn, rồi cộng `n - r`.
- Khi `l` tăng, `r` nhỏ nhất đó không bao giờ lùi lại. Đây là dấu hiệu của **cửa sổ trượt hai con trỏ**.
- Cách cài đặt gọn: tăng `right`; khi chữ **vừa thêm** đạt `k` lần, mọi điểm kết thúc từ `right` tới `n - 1` đều hợp lệ với `left` hiện tại, nên cộng `n - right`, rồi bỏ `s[left]` và tăng `left`. Lặp cho tới khi chữ vừa thêm xuống dưới `k`.
- Vì sao chỉ cần theo dõi chữ vừa thêm? Trước khi thêm, cửa sổ không có chữ nào đạt `k` (vòng lặp đã co nó lại), nên chỉ chữ mới có thể vừa chạm ngưỡng.

### Kiến thức cần có trước

- Cửa sổ trượt hai con trỏ, như [3. Longest Substring Without Repeating Characters](#p0003) hay [76. Minimum Window Substring](#p0076).
- Kỹ thuật đếm "số chuỗi con chứa ít nhất ..." bằng cách cộng `n - right`.

### Ý tưởng và sơ đồ

Với `s = "abacb"`, `k = 2` (n = 5):

```mermaid
flowchart TD
    A["right = 0 'a': a=1"] --> B["right = 1 'b': b=1"]
    B --> C["right = 2 'a': a=2 ≥ 2<br/>cộng 5 - 2 = 3 (l = 0)<br/>bỏ 'a', l = 1, a=1"]
    C --> D["right = 3 'c': c=1"]
    D --> E["right = 4 'b': b=2 ≥ 2<br/>cộng 5 - 4 = 1 (l = 1)<br/>bỏ 'b', l = 2, b=1"]
    E --> R(["Tổng = 4"])
```

Vòng điều khiển của cửa sổ:

```mermaid
flowchart TD
    X["Thêm s[right], c = chữ đó"] --> Q{"cnt[c] ≥ k?"}
    Q -- "Có" --> Y["ans += n - right<br/>bỏ s[left], left++"] --> Q
    Q -- "Không" --> Z["right++"] --> X
```

### Các bước giải

1. Mảng đếm 26 phần tử, `left = 0`, `ans = 0`.
2. Với mỗi `right`, tăng `cnt[s[right]]`.
3. Trong khi `cnt[s[right]] ≥ k`: cộng `n - right` vào `ans`, giảm `cnt[s[left]]`, tăng `left`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra khỏi cửa sổ đúng một lần.
- **Bộ nhớ:** O(1), chỉ 26 bộ đếm.

### Sau bài này bạn nên biết

- Mẫu **"đếm chuỗi con có ít nhất ..."**: khi điều kiện đơn điệu theo việc mở rộng, cộng `n - right` cho mỗi `left` thay vì đếm từng chuỗi.
- Chỉ cần kiểm tra phần tử vừa thay đổi, không cần quét cả bảng đếm.
- Đếm phần bù (tổng số chuỗi con trừ đi số chuỗi mà mọi chữ đều dưới `k`) là một cách nghĩ tương đương.

### Bài nâng cao gợi ý

- [1358. Number of Substrings Containing All Three Characters](#p1358): cùng mẹo cộng phần còn lại của chuỗi.
- [2962. Count Subarrays Where Max Element Appears at Least K Times](#p2962): cửa sổ trượt với ngưỡng "ít nhất k lần".
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395): điều kiện "mọi chữ đều ≥ k", khó hơn vì không đơn điệu trực tiếp.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p3346"></a>3346. Maximum Frequency of an Element After Performing Operations I

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sliding Window, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-i/) · [Lời giải 4 ngôn ngữ](../../medium/3346-maximum-frequency-of-an-element-after-performing-operations-i/) · **[▶ Xem hoạt hình](../../medium/3346-maximum-frequency-of-an-element-after-performing-operations-i/animation.html)**

### Bài toán hỏi gì

Cho một mảng, số `k` và số lượt `numOperations`. Mỗi lượt chọn một chỉ số **chưa từng được chọn** và cộng vào phần tử đó một số nguyên bất kỳ trong đoạn `[-k, k]`. Hỏi sau tối đa `numOperations` lượt, một giá trị có thể xuất hiện nhiều nhất bao nhiêu lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxFrequency(nums: int[], k: int, numOperations: int) → int`

```text
nums = [1, 4, 5], k = 1, numOperations = 2
→ 2

nums = [5, 11, 20, 20], k = 5, numOperations = 1
→ 2

nums = [7], k = 0, numOperations = 0
→ 1
```

### Giải thích ví dụ

Trừ 1 khỏi số 5 được 4, mảng thành `[1, 4, 4]` và số 4 xuất hiện 2 lần. Muốn cả ba bằng nhau thì không được, vì với `k = 1` số 1 chỉ lên tới 2 còn số 5 chỉ xuống tới 4.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `0 ≤ k ≤ 10⁵`
- `0 ≤ numOperations ≤ nums.length`

### Cách nghĩ

- **Đổi góc nhìn: cố định đích đến.** Giả sử ta muốn nhiều phần tử cùng bằng `x`. Phần tử nào đã bằng `x` thì không tốn lượt. Phần tử nào cách `x` không quá `k` thì kéo về `x` bằng đúng một lượt. Phần tử xa hơn thì chịu.
- Vậy với đích `x`: gọi `reach(x)` là số phần tử trong đoạn `[x - k, x + k]` và `same(x)` là số phần tử đã bằng `x`. Tần suất đạt được là `min(reach(x), same(x) + numOperations)`.
- **Ngây thơ:** thử mọi `x` trong khoảng giá trị, mỗi lần đếm lại cả mảng: O(giá trị · n), quá chậm với n = 10^5.
- **Câu hỏi then chốt:** có cần thử mọi `x` không? Chia làm hai loại:
  - `x` **là một giá trị có trong mảng**: lúc này `same(x)` có thể lớn hơn 0. Chỉ có tối đa `n` giá trị như vậy, và sau khi sắp xếp, `reach(x)` tính bằng hai lần tìm kiếm nhị phân.
  - `x` **không có trong mảng**: `same(x) = 0`, tần suất là `min(reach(x), numOperations)`. Lúc này chỉ cần biết `reach` lớn nhất, tức là **nhiều phần tử nhất nằm gọn trong một đoạn độ rộng `2k`**, một bài cửa sổ trượt kinh điển trên mảng đã sắp xếp.
- Hai loại này phủ hết mọi đích, nên đáp án là giá trị lớn nhất của cả hai.

### Kiến thức cần có trước

- Sắp xếp và tìm kiếm nhị phân cận dưới/cận trên (`bisect_left`, `bisect_right`).
- Cửa sổ trượt trên mảng đã sắp xếp, như [2779. Maximum Beauty of an Array After Applying Operation](#p2779).
- Đếm tần suất bằng bảng băm.

### Ý tưởng và sơ đồ

Phân loại đích đến:

```mermaid
flowchart TD
    X{"Đích x có trong mảng?"} -- "Có" --> A["same(x) = số bản sao<br/>reach(x) bằng hai lần tìm nhị phân<br/>kết quả min(reach, same + ops)"]
    X -- "Không" --> B["same(x) = 0<br/>reach lớn nhất = cửa sổ rộng 2k<br/>kết quả min(cửa sổ, ops)"]
    A --> M(["Lấy giá trị lớn nhất"])
    B --> M
```

Ví dụ `nums = [1, 4, 5]`, `k = 1`, `numOperations = 2` (đã sắp xếp):

```mermaid
flowchart LR
    V1["x = 1: đoạn [0, 2] chứa 1 phần tử<br/>min(1, 1 + 2) = 1"] --> M(["Đáp án 2"])
    V4["x = 4: đoạn [3, 5] chứa 4, 5<br/>min(2, 1 + 2) = 2"] --> M
    V5["x = 5: đoạn [4, 6] chứa 4, 5<br/>min(2, 1 + 2) = 2"] --> M
    W["Cửa sổ rộng 2: tối đa {4, 5}<br/>min(2, 2) = 2"] --> M
```

### Các bước giải

1. Sắp xếp mảng.
2. Với mỗi giá trị phân biệt `v` có `f` bản sao: `reach = (vị trí đầu tiên > v + k) - (vị trí đầu tiên ≥ v - k)`; cập nhật đáp án bằng `min(reach, f + numOperations)`.
3. Trượt hai con trỏ `left`, `right`: tăng `left` khi `a[right] - a[left] > 2k`; cập nhật đáp án bằng `min(right - left + 1, numOperations)`.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và các lần tìm nhị phân; cửa sổ trượt O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Bài "biến đổi để nhiều phần tử bằng nhau" thường giải bằng cách **cố định giá trị đích** rồi đếm ai với tới được.
- Khi không gian đích lớn, hãy hỏi đích nào **thực sự cần thử**: ở đây là các giá trị có sẵn (vì được miễn phí) và "đích tốt nhất cho cửa sổ".
- Giới hạn `numOperations` biến mọi tần suất thành dạng `min(...)`: đừng quên trường hợp số phần tử với tới được nhiều hơn số lượt.
- Cách này không phụ thuộc độ lớn giá trị, nên dùng nguyên được cho bản khó.

### Bài nâng cao gợi ý

- [3347. Maximum Frequency of an Element After Performing Operations II](#p3347): cùng bài với giá trị và `k` tới 10^9; lời giải này áp dụng nguyên vẹn.
- [2779. Maximum Beauty of an Array After Applying Operation](#p2779): trường hợp được biến đổi mọi phần tử, chỉ còn phần cửa sổ trượt.
- [1838. Frequency of the Most Frequent Element](#p1838): chỉ được tăng, có ngân sách tổng; cửa sổ trượt kết hợp tổng tiền tố.

### Bài liên quan (cùng tag)

- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [2968. Apply Operations to Maximize Frequency Score](#p2968) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [3347. Maximum Frequency of an Element After Performing Operations II](#p3347) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [3413. Maximum Coins From K Consecutive Bags](#p3413) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p3347"></a>3347. Maximum Frequency of an Element After Performing Operations II

**Độ khó:** Khó · **Tag:** Array, Binary Search, Sliding Window, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3347-maximum-frequency-of-an-element-after-performing-operations-ii/) · **[▶ Xem hoạt hình](../../hard/3347-maximum-frequency-of-an-element-after-performing-operations-ii/animation.html)**

### Bài toán hỏi gì

Giống phần I: tối đa `numOperations` lượt, mỗi lượt chọn một chỉ số chưa chọn và cộng vào đó một số trong `[-k, k]`; tìm tần suất lớn nhất của một giá trị. Khác biệt là giá trị phần tử và `k` lên tới 10^9, nên không thể thử từng giá trị đích.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxFrequency(nums: int[], k: int, numOperations: int) → int`

```text
nums = [1, 4, 5], k = 1, numOperations = 2
→ 2

nums = [5, 11, 20, 20], k = 5, numOperations = 1
→ 2

nums = [7], k = 0, numOperations = 0
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ hai, số 20 đã có sẵn 2 lần. Số 11 cộng nhiều nhất 5 chỉ được 16 nên không thể thành 20. Hai số 5 và 11 cách nhau 6, một lượt với `k = 5` cũng không đưa về bằng nhau được. Vì vậy tần suất lớn nhất là 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `0 ≤ k ≤ 10⁹`
- `0 ≤ numOperations ≤ nums.length`

### Cách nghĩ

- **Lời giải "thử mọi đích" của phần I hỏng ở đâu?** Nếu phần I được giải bằng mảng đếm trên toàn miền giá trị (tới khoảng 2·10^5), thì ở đây miền giá trị là 2·10^9, không thể cấp phát hay duyệt.
- **Câu hỏi then chốt:** trong vô số đích `x`, những đích nào có thể là tối ưu?
  - Với đích `x`, tần suất là `min(reach(x), same(x) + numOperations)`, trong đó `reach(x)` đếm phần tử trong `[x - k, x + k]` và `same(x)` đếm phần tử đã bằng `x`.
  - Nếu `x` **có trong mảng**, chỉ có tối đa `n` giá trị như vậy: thử hết, mỗi cái hai lần tìm nhị phân.
  - Nếu `x` **không có trong mảng**, `same(x) = 0` và chỉ còn `reach(x)` cần lớn nhất. Một đoạn `[x - k, x + k]` có độ rộng `2k`; số phần tử lớn nhất trong một đoạn độ rộng `2k` tìm được bằng **cửa sổ trượt**, không cần biết `x` cụ thể là bao nhiêu.
- Hai nhóm ứng viên phủ mọi đích có thể, và cả hai đều không phụ thuộc độ lớn giá trị. Đây chính là lời giải O(n log n) đã dùng ở phần I.
- **Bẫy tràn số:** `v + k` và `2k` có thể tới 2·10^9, vượt `int` 32 bit. Trong C# phải đổi sang `long`; Python và JavaScript không gặp vấn đề ở độ lớn này.

### Kiến thức cần có trước

- Phần I: [3346. Maximum Frequency of an Element After Performing Operations I](#p3346).
- Tìm kiếm nhị phân cận dưới/cận trên trên mảng đã sắp xếp.
- Cửa sổ trượt với điều kiện "hiệu hai đầu không vượt ngưỡng".

### Ý tưởng và sơ đồ

Vì sao không cần thử mọi đích: mỗi đích thuộc một trong hai nhóm, và mỗi nhóm có cách tính riêng.

```mermaid
flowchart TD
    I["Vô số đích x trong khoảng 10^9"] --> G1["Nhóm 1: x là giá trị có trong mảng<br/>tối đa n ứng viên"]
    I --> G2["Nhóm 2: x không có trong mảng<br/>same = 0"]
    G1 --> C1["reach bằng tìm nhị phân<br/>min(reach, same + ops)"]
    G2 --> C2["reach lớn nhất = số phần tử nhiều nhất<br/>trong cửa sổ rộng 2k<br/>min(cửa sổ, ops)"]
    C1 --> R(["Đáp án = max của hai nhóm"])
    C2 --> R
```

Ví dụ `nums = [1, 1000000000]`, `k = 1000000000`, `numOperations = 2`:

```mermaid
flowchart LR
    A["x = 1: đoạn [-999999999, 1000000001]<br/>chứa cả 2, same = 1<br/>min(2, 3) = 2"] --> R(["Đáp án 2"])
    B["Cửa sổ: 10^9 - 1 ≤ 2k<br/>chứa cả 2<br/>min(2, 2) = 2"] --> R
```

### Các bước giải

1. Sắp xếp mảng.
2. Với mỗi giá trị phân biệt `v` (gặp theo nhóm liên tiếp sau khi sắp xếp) có `f` bản sao, tính `reach` bằng hai lần tìm nhị phân cho `v - k` và `v + k`; cập nhật đáp án với `min(reach, f + numOperations)`.
3. Cửa sổ trượt: với mỗi `right`, tăng `left` khi `a[right] - a[left] > 2k`; cập nhật đáp án với `min(right - left + 1, numOperations)`.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n log n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Khi miền giá trị quá lớn, đừng duyệt giá trị; hãy duyệt **các điểm quan trọng** (các phần tử, các mép đoạn) nơi đáp án có thể thay đổi.
- Một lời giải không phụ thuộc độ lớn giá trị thường dùng được cho cả hai phiên bản I và II.
- Luôn kiểm tra tràn số khi cộng hai đại lượng có thể tới 10^9 trong ngôn ngữ dùng số nguyên 32 bit.

### Bài nâng cao gợi ý

- [2779. Maximum Beauty of an Array After Applying Operation](#p2779): phần cửa sổ trượt rộng `2k` khi được biến đổi mọi phần tử.
- [1838. Frequency of the Most Frequent Element](#p1838): biến thể chỉ được tăng, ràng buộc bằng tổng chi phí.
- [2856. Minimum Array Length After Pair Removals](02-hai-con-tro.md#p2856): một bài khác lập luận bằng tần suất lớn nhất trên mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [2968. Apply Operations to Maximize Frequency Score](#p2968) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [3346. Maximum Frequency of an Element After Performing Operations I](#p3346) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [3413. Maximum Coins From K Consecutive Bags](#p3413) (Array, Binary Search, Prefix Sum, Sliding Window, Sorting)
- [209. Minimum Size Subarray Sum](#p0209) (Array, Binary Search, Prefix Sum, Sliding Window)

---

## <a id="p3364"></a>3364. Minimum Positive Sum Subarray

**Độ khó:** Dễ · **Tag:** Array, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-positive-sum-subarray/) · [Lời giải 4 ngôn ngữ](../../easy/3364-minimum-positive-sum-subarray/) · **[▶ Xem hoạt hình](../../easy/3364-minimum-positive-sum-subarray/animation.html)**

### Bài toán hỏi gì

Xét các đoạn con có độ dài từ `l` tới `r`. Trong số đó, tìm tổng nhỏ nhất mà vẫn **dương hẳn**; nếu không đoạn nào có tổng dương thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumSumSubarray(nums: int[], l: int, r: int) → int`

```text
nums = [3, -2, 1, 4], l = 2, r = 3
→ 1

nums = [-2, 2, -3, 1], l = 2, r = 3
→ -1

nums = [1, 2, 3, 4], l = 2, r = 4
→ 3
```

### Giải thích ví dụ

Các đoạn dài 2 có tổng 1, -1, 5; các đoạn dài 3 có tổng 2, 3. Tổng dương nhỏ nhất là 1, của đoạn `[3, -2]`.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `1 ≤ l ≤ r ≤ nums.length`
- `-1000 ≤ nums[i] ≤ 1000`

### Cách nghĩ

- Ràng buộc "tổng nhỏ nhất nhưng phải dương" phá vỡ các kỹ thuật quen thuộc: cửa sổ trượt cần tính đơn điệu (không có vì có số âm), còn "tổng nhỏ nhất" thuần túy kiểu Kadane thì không quan tâm điều kiện dương.
- **Nhìn ràng buộc:** mảng chỉ dài tối đa 100. Số đoạn con khoảng 5000, nên **thử hết** là lựa chọn đúng: đơn giản, chắc chắn đúng.
- Thử hết vẫn nên thông minh: cố định điểm đầu `i`, kéo dài điểm cuối `j` và cộng dồn, mỗi đoạn mới có tổng trong O(1). Tổng cộng O(n²) thay vì O(n³).
- Với `n` lớn hơn nhiều, có thể dùng tổng tiền tố kèm một tập có thứ tự để tìm "tiền tố lớn nhất nhỏ hơn `P[j]`" trong cửa sổ độ dài hợp lệ, đạt O(n log n). Ở đây không cần.

### Kiến thức cần có trước

- Tổng đoạn con bằng cộng dồn hoặc tổng tiền tố, như [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560).
- Thói quen đọc ràng buộc để chọn độ phức tạp phù hợp.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    I["Cố định điểm đầu i, s = 0"] --> J["Kéo dài j từ i tới i + r - 1"]
    J --> A["s += nums[j]"]
    A --> Q{"Độ dài >= l và s > 0 ?"}
    Q -- "Có" --> U["best = min(best, s)"]
    Q -- "Không" --> J
    U --> J
```

Với `nums = [3, -2, 1, 4]`, `l = 2`, `r = 3`:

```mermaid
flowchart LR
    A["i = 0: [3,-2] = 1, [3,-2,1] = 2"] --> B["i = 1: [-2,1] = -1, [-2,1,4] = 3"]
    B --> C["i = 2: [1,4] = 5"]
    C --> R(["Nhỏ nhất dương: 1"])
```

### Các bước giải

1. `best = -1`.
2. Với mỗi `i`, đặt `s = 0`; với `j` từ `i` tới `min(n - 1, i + r - 1)`: `s += nums[j]`.
3. Nếu `j - i + 1 >= l` và `s > 0` và (`best == -1` hoặc `s < best`) thì `best = s`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n · r), tối đa O(n²).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc giới hạn trước khi tối ưu: n = 100 cho phép O(n²) hoặc O(n³) thoải mái.
- Cộng dồn khi kéo dài đoạn là cách duyệt mọi đoạn con trong O(n²) mà không cần mảng tiền tố.
- Mảng có số âm thì cửa sổ trượt hai con trỏ không còn đúng; hãy nhận ra điều này sớm.
- Dùng -1 làm "chưa có" thì nhớ kiểm tra riêng khi so sánh.

### Bài nâng cao gợi ý

- [209. Minimum Size Subarray Sum](#p0209): mảng toàn số dương, cửa sổ trượt dùng được.
- [862. Shortest Subarray with Sum at Least K](#p0862): có số âm, cần tổng tiền tố và hàng đợi đơn điệu.
- [643. Maximum Average Subarray I](#p0643): cửa sổ độ dài cố định, bước đệm cho ràng buộc độ dài.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Prefix Sum, Sliding Window)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](#p0689) (Array, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Prefix Sum, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Prefix Sum, Sliding Window)
- [995. Minimum Number of K Consecutive Bit Flips](#p0995) (Array, Prefix Sum, Sliding Window)

---

## <a id="p3411"></a>3411. Maximum Subarray With Equal Products

**Độ khó:** Dễ · **Tag:** Array, Math, Sliding Window, Enumeration, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subarray-with-equal-products/) · [Lời giải 4 ngôn ngữ](../../easy/3411-maximum-subarray-with-equal-products/) · **[▶ Xem hoạt hình](../../easy/3411-maximum-subarray-with-equal-products/animation.html)**

### Bài toán hỏi gì

Một mảng con gọi là "tốt" nếu tích các phần tử của nó bằng bội chung nhỏ nhất nhân ước chung lớn nhất của chúng. Tìm độ dài mảng con tốt dài nhất (các phần tử là số nguyên dương nhỏ).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxLength(nums: int[]) → int`

```text
nums = [1, 2, 1, 2, 1, 1, 1]
→ 5

nums = [2, 3, 4, 5, 6]
→ 3

nums = [1, 2, 3, 1, 4, 5, 1]
→ 5
```

### Giải thích ví dụ

Năm phần tử cuối `[1, 2, 1, 1, 1]` có tích 2, bội chung nhỏ nhất 2 và ước chung lớn nhất 1, mà `2 * 1 = 2` nên mảng con này tốt. Mảng con dài hơn sẽ chứa cả hai số 2, tích thành 4 trong khi bội chung nhỏ nhất vẫn là 2.

### Giới hạn

- `2 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 10`

### Cách nghĩ

- **Mảng ngắn (n ≤ 100)** nên thử mọi điểm đầu `i` và kéo dài điểm cuối `j` là hợp lý: O(n²) mảng con. Tích, gcd và lcm đều cập nhật được từ bước trước trong O(1), không cần tính lại từ đầu.
- **Vấn đề:** tích tăng rất nhanh và có thể tràn số. Cần một điểm dừng.
- **Chặn vế phải:** các giá trị ≤ 10, nên lcm luôn là ước của `2520` (lcm của 1..10), còn gcd ≤ 10. Vậy `lcm · gcd ≤ 25200`.
- **Chặn vế trái:** mọi phần tử ≥ 1 nên tích **không giảm** khi kéo dài. Một khi tích vượt 25200, không mảng con nào dài hơn từ cùng điểm đầu còn tốt được: dừng ngay. Nhờ đó mọi số đều nhỏ, không lo tràn.
- **Nhận xét phụ:** với hai số bất kỳ `a · b = lcm(a, b) · gcd(a, b)`, nên mọi cặp liền nhau đều tốt; đáp án ít nhất là 2.

### Kiến thức cần có trước

- Ước chung lớn nhất (Euclid) và `lcm(a, b) = a · b / gcd(a, b)`.
- Duyệt mọi mảng con với giá trị cộng dồn.
- Kỹ thuật "cắt tỉa sớm" khi một đại lượng đơn điệu vượt ngưỡng.

### Ý tưởng và sơ đồ

Kéo dài từ một điểm đầu, ví dụ `[1, 2, 1, 2, 1, 1, 1]` bắt đầu tại `i = 2`:

```mermaid
flowchart LR
    A["[1]<br/>tích 1, lcm 1, gcd 1<br/>tốt"] --> B["[1, 2]<br/>2 = 2 · 1<br/>tốt"]
    B --> C["[1, 2, 1]<br/>2 = 2 · 1<br/>tốt"]
    C --> D["[1, 2, 1, 1]<br/>tốt"]
    D --> E["[1, 2, 1, 1, 1]<br/>tốt, độ dài 5"]
```

Còn nếu có hai số 2, tích là 4 nhưng `lcm · gcd = 2`, mảng con không tốt. Luồng xử lý:

```mermaid
flowchart TD
    S["Điểm đầu i: tích = 1, g = 0, l = 1"] --> J["Thêm nums[j]: tích = tích · nums[j]"]
    J --> Q{"tích > 25200 ?"}
    Q -- "Có" --> N(["Dừng, sang i + 1"])
    Q -- "Không" --> U["g = gcd(g, x), l = lcm(l, x)"]
    U --> C{"tích = l · g ?"}
    C -- "Có" --> R["Cập nhật đáp án j - i + 1"] --> J
    C -- "Không" --> J
```

### Các bước giải

1. Với mỗi `i`: `tích = 1`, `g = 0`, `l = 1`.
2. Với `j` từ `i`: nhân tích; nếu vượt 25200 thì dừng; cập nhật `g`, `l`; nếu `tích == l · g` thì ghi nhận độ dài.
3. Trả về độ dài lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n² · log V) trong trường hợp xấu (nhiều số 1 liên tiếp), rất nhỏ với n ≤ 100.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tận dụng **ràng buộc nhỏ của giá trị** để chặn trên một vế, rồi dùng **tính đơn điệu** của vế kia để cắt tỉa.
- `gcd(0, x) = x` nên khởi tạo `g = 0` là phần tử trung hòa tiện lợi.
- Đẳng thức `tích = lcm · gcd` với từ ba số trở lên đòi hỏi các số "gần như nguyên tố cùng nhau từng đôi"; với hai số thì luôn đúng.

### Bài nâng cao gợi ý

- [2447. Number of Subarrays With GCD Equal to K](05-toan-va-bit.md#p2447): duyệt mảng con với gcd cộng dồn và dừng sớm.
- [2470. Number of Subarrays With LCM Equal to K](05-toan-va-bit.md#p2470): cùng kỹ thuật với lcm.
- [1979. Find Greatest Common Divisor of Array](05-toan-va-bit.md#p1979): bài khởi động về gcd.
- [2654. Minimum Number of Operations to Make All Array Elements Equal to 1](05-toan-va-bit.md#p2654): gcd trên mảng con, khó hơn.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Enumeration, Math, Number Theory)
- [2761. Prime Pairs With Target Sum](05-toan-va-bit.md#p2761) (Array, Enumeration, Math, Number Theory)
- [3044. Most Frequent Prime](01-mang-va-bang-bam.md#p3044) (Array, Enumeration, Math, Number Theory)
- [3574. Maximize Subarray GCD Score](05-toan-va-bit.md#p3574) (Array, Enumeration, Math, Number Theory)
- [3589. Count Prime-Gap Balanced Subarrays](#p3589) (Array, Math, Number Theory, Sliding Window)
- [3953. Maximum Score with Co-Prime Element](05-toan-va-bit.md#p3953) (Array, Enumeration, Math, Number Theory)

---

## <a id="p3413"></a>3413. Maximum Coins From K Consecutive Bags

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/) · [Lời giải 4 ngôn ngữ](../../medium/3413-maximum-coins-from-k-consecutive-bags/) · **[▶ Xem hoạt hình](../../medium/3413-maximum-coins-from-k-consecutive-bags/animation.html)**

### Bài toán hỏi gì

Trên trục số, mỗi vị trí nguyên là một túi. Các đoạn rời nhau `[l, r, c]` cho biết mọi túi từ `l` đến `r` chứa `c` đồng xu; túi khác rỗng. Chọn `k` túi liên tiếp sao cho tổng xu lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumCoins(coins: int[][], k: int) → int`

```text
coins = [[8, 10, 1], [1, 3, 2], [5, 6, 4]], k = 4
→ 10

coins = [[1, 10, 3]], k = 2
→ 6

coins = [[1, 1, 5]], k = 1
→ 5
```

### Giải thích ví dụ

Chọn các túi từ vị trí 3 đến 6: túi 3 có 2 xu, túi 4 rỗng, túi 5 và 6 mỗi túi có 4 xu. Tổng là `2 + 0 + 4 + 4 = 10`.

### Giới hạn

- `1 ≤ coins.length ≤ 10⁵`
- `1 ≤ k ≤ 10⁹`
- `coins[i] = [l_i, r_i, c_i]`
- `1 ≤ l_i ≤ r_i ≤ 10⁹`
- `1 ≤ c_i ≤ 1000`
- Các đoạn đã cho không chồng lên nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm bắt đầu của cửa sổ: tọa độ tới 10^9, không thể.
- **Câu hỏi then chốt:** cửa sổ tối ưu có thể nằm ở **đâu**? Khi trượt cửa sổ sang phải một bước, tổng thay đổi bằng (giá trị ô vào bên phải) trừ (giá trị ô ra bên trái). Giữa hai "sự kiện" (một mép cửa sổ đi qua ranh giới đoạn) mức thay đổi này là hằng số, nên tổng là **hàm tuyến tính** theo vị trí bắt đầu. Hàm tuyến tính đạt cực đại ở **đầu mút** của khoảng.
- Từ đó: luôn có cửa sổ tối ưu **bắt đầu tại mép trái** của một đoạn, hoặc **kết thúc tại mép phải** của một đoạn. Chỉ còn `2n` ứng viên.
- **Trường hợp 1 (bắt đầu tại `l_i`):** sắp xếp các đoạn, dùng **hai con trỏ**. Con trỏ `j` tiến khi đoạn `j` nằm trọn trong cửa sổ, cộng cả đoạn vào `cur`; đoạn `j` nhô ra bên phải chỉ đóng góp phần giao. Trước khi sang `i + 1`, trừ đoạn `i` khỏi `cur`.
- **Trường hợp 2 (kết thúc tại `r_i`):** thay vì viết vòng lặp đối xứng, **lật trục số**: `[l, r]` thành `[-r, -l]`. Cửa sổ kết thúc tại `r_i` trở thành cửa sổ bắt đầu tại `-r_i`. Chạy lại đúng hàm cũ.

### Kiến thức cần có trước

- Cửa sổ trượt và hai con trỏ trên các đoạn đã sắp xếp.
- Lập luận "cực trị của hàm tuyến tính từng khúc nằm ở điểm gãy".
- Bài cửa sổ trên đoạn: [2271. Maximum White Tiles Covered by a Carpet](#p2271).

### Ý tưởng và sơ đồ

Ví dụ các đoạn `[1,3,2]`, `[5,6,4]`, `[8,10,1]`, `k = 4`:

```mermaid
flowchart LR
    A["Cửa sổ bắt đầu tại 1: [1..4]<br/>đoạn 1 trọn: 6"] --> B["Bắt đầu tại 5: [5..8]<br/>đoạn 2 trọn 8 + 1 ô đoạn 3: 9"]
    B --> C["Bắt đầu tại 8: [8..11]<br/>đoạn 3 trọn: 3"]
    C --> D["Lật trục: kết thúc tại 6: [3..6]<br/>1 ô đoạn 1 (2) + đoạn 2 (8) = 10"]
    D --> R(["Đáp án 10"])
```

Một bước của hai con trỏ:

```mermaid
flowchart TD
    S["Đoạn i, cửa sổ [l_i, l_i + k - 1]"] --> Q{"Đoạn j nằm trọn<br/>trong cửa sổ?"}
    Q -- "Có" --> A["cur += cả đoạn j, j = j + 1"] --> Q
    Q -- "Không" --> P["Phần giao của đoạn j (nếu có)"]
    P --> U["ans = max(ans, cur + phần giao)"]
    U --> M["Nếu j > i: cur -= đoạn i<br/>(đoạn i rời cửa sổ)"]
```

### Các bước giải

1. Hàm `best(segs)`: sắp xếp theo `l`, chạy hai con trỏ như trên, trả về giá trị lớn nhất.
2. Gọi `best` trên các đoạn gốc.
3. Gọi `best` trên các đoạn lật `[-r, -l, c]`.
4. Trả về giá trị lớn hơn.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; hai con trỏ tuyến tính.
- **Bộ nhớ:** O(n) cho các bản sao.

### Sau bài này bạn nên biết

- Cửa sổ độ dài cố định trên dữ liệu "từng khúc hằng số": tối ưu luôn ở một **mép đoạn**, không cần thử mọi vị trí.
- Thủ thuật **lật trục** (đổi dấu tọa độ) để tái dùng một hàm cho trường hợp đối xứng, tránh viết mã gương dễ sai.
- Chú ý trường hợp một đoạn dài hơn `k`: cửa sổ nằm gọn trong nó, con trỏ `j` không tiến.
- Tổng tới khoảng 10^12: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [2271. Maximum White Tiles Covered by a Carpet](#p2271): gần như cùng bài với mọi `c = 1`, chỉ cần một chiều.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt cơ bản.
- [2779. Maximum Beauty of an Array After Applying Operation](#p2779): cửa sổ trượt sau khi sắp xếp.

### Bài liên quan (cùng tag)

- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window, Sorting)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2389. Longest Subsequence With Limited Sum](08-tim-kiem-nhi-phan.md#p2389) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2528. Maximize the Minimum Powered City](08-tim-kiem-nhi-phan.md#p2528) (Array, Binary Search, Greedy, Prefix Sum, Sliding Window)

---

## <a id="p3439"></a>3439. Reschedule Meetings for Maximum Free Time I

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/) · [Lời giải 4 ngôn ngữ](../../medium/3439-reschedule-meetings-for-maximum-free-time-i/) · **[▶ Xem hoạt hình](../../medium/3439-reschedule-meetings-for-maximum-free-time-i/animation.html)**

### Bài toán hỏi gì

Trong khoảng thời gian `[0, eventTime]` có `n` cuộc họp không chồng nhau. Ta được dời tối đa `k` cuộc họp (giữ nguyên độ dài, giữ nguyên thứ tự, vẫn không chồng nhau). Hỏi khoảng trống liên tục dài nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxFreeTime(eventTime: int, k: int, startTime: int[], endTime: int[]) → int`

```text
eventTime = 5, k = 1, startTime = [1, 3], endTime = [2, 5]
→ 2

eventTime = 10, k = 1, startTime = [0, 2, 9], endTime = [1, 4, 10]
→ 6

eventTime = 5
k = 2
startTime = [0, 1, 2, 3, 4]
endTime = [1, 2, 3, 4, 5]
→ 0
```

### Giải thích ví dụ

Hai cuộc họp là `[1, 2]` và `[3, 5]`. Dời cuộc đầu về `[0, 1]` thì khoảng từ 1 đến 3 trống liên tục, dài 2. Tổng thời gian trống chỉ là `5 - 1 - 2 = 2` nên không thể dài hơn.

### Giới hạn

- `1 ≤ eventTime ≤ 10⁹`
- `n = startTime.length = endTime.length`
- `2 ≤ n ≤ 10⁵`
- `1 ≤ k ≤ n`
- `0 ≤ startTime[i] < endTime[i] ≤ eventTime`
- `endTime[i] ≤ startTime[i + 1]` với `i` nằm trong khoảng `[0, n - 2]`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn `k` cuộc họp và mọi vị trí mới cho chúng: bùng nổ tổ hợp.
- **Đổi góc nhìn:** đừng nhìn vào các cuộc họp, hãy nhìn vào **các khoảng trống**. Có đúng `n + 1` khoảng trống: trước cuộc họp đầu, giữa hai cuộc họp liên tiếp, sau cuộc họp cuối.
- **Câu hỏi then chốt:** dời một cuộc họp thì các khoảng trống thay đổi thế nào? Đẩy cuộc họp sát sang trái hoặc phải sẽ **gộp hai khoảng trống kề nó** thành một.
- Dời `k` cuộc họp **liên tiếp** (đẩy chúng dồn về một phía) sẽ gộp `k + 1` khoảng trống liên tiếp. Ngược lại, một đoạn trống dài chỉ có thể "nuốt" các khoảng trống mà mọi cuộc họp ngăn cách chúng đều đã bị dời, nên không thể tốt hơn.
- Vậy bài toán trở thành: **tổng lớn nhất của `k + 1` phần tử liên tiếp** trong mảng khoảng trống. Đó chính là cửa sổ trượt kích thước cố định.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định: [643. Maximum Average Subarray I](#p0643).
- Biểu diễn các đoạn trên trục thời gian bằng khoảng trống giữa chúng.

### Ý tưởng và sơ đồ

Ví dụ `eventTime = 10`, `k = 1`, các cuộc họp `[0,1]`, `[2,4]`, `[9,10]`. Khoảng trống là `[0, 1, 5, 0]`.

```mermaid
flowchart LR
    G["gaps = [0, 1, 5, 0]<br/>cửa sổ k+1 = 2"] --> W1["gaps[0..1] = 0 + 1 = 1"]
    W1 --> W2["gaps[1..2] = 1 + 5 = 6"]
    W2 --> W3["gaps[2..3] = 5 + 0 = 5"]
    W3 --> R(["Đáp án 6"])
```

Cửa sổ `gaps[1..2]` ứng với việc dời cuộc họp `[2,4]` sang sát trái thành `[1,3]`, để lại khoảng trống `[3,9]` dài 6.

```mermaid
flowchart TD
    M["Dời cuộc họp i sát sang một bên"] --> E["gaps[i] và gaps[i+1] nhập làm một"]
    E --> K["Dời k cuộc họp liên tiếp"]
    K --> F["k + 1 khoảng trống liên tiếp nhập làm một"]
    F --> S(["Tìm tổng cửa sổ k+1 lớn nhất"])
```

Nếu `k >= n` thì cửa sổ là toàn bộ mảng: dồn hết các cuộc họp về một phía.

### Các bước giải

1. Tính `gaps[0] = start[0]`, `gaps[i] = start[i] - end[i-1]`, `gaps[n] = eventTime - end[n-1]`.
2. Kích thước cửa sổ `w = min(k + 1, n + 1)`.
3. Tính tổng `w` phần tử đầu, rồi trượt: cộng phần tử mới, trừ phần tử rời khỏi cửa sổ, cập nhật giá trị lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho mảng khoảng trống (có thể giảm về O(1)).

### Sau bài này bạn nên biết

- Bài về các đoạn không chồng nhau thường dễ hơn khi chuyển sang **mảng khoảng trống**.
- "Dời k phần tử" hay "đổi k vị trí" thường dẫn tới cửa sổ có kích thước liên quan đến `k`.
- Chú ý cận: khi `k` lớn hơn số cuộc họp, cửa sổ không thể vượt `n + 1`.

### Bài nâng cao gợi ý

- [3440. Reschedule Meetings for Maximum Free Time II](11-tham-lam.md#p3440): chỉ dời một cuộc họp nhưng được đặt ở bất cứ đâu, cần thêm max tiền tố và hậu tố.
- [1423. Maximum Points You Can Obtain from Cards](#p1423): cửa sổ cố định, nhìn bài theo phần bù.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt với ngân sách `k` thay đổi.

### Bài liên quan (cùng tag)

- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Greedy, Sliding Window)
- [1703. Minimum Adjacent Swaps for K Consecutive Ones](#p1703) (Array, Greedy, Sliding Window)
- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Greedy, Sliding Window)
- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Greedy, Sliding Window)
- [2528. Maximize the Minimum Powered City](08-tim-kiem-nhi-phan.md#p2528) (Array, Greedy, Sliding Window)
- [3086. Minimum Moves to Pick K Ones](#p3086) (Array, Greedy, Sliding Window)

---

## <a id="p3445"></a>3445. Maximum Difference Between Even and Odd Frequency II

**Độ khó:** Khó · **Tag:** String, Sliding Window, Enumeration, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3445-maximum-difference-between-even-and-odd-frequency-ii/) · **[▶ Xem hoạt hình](../../hard/3445-maximum-difference-between-even-and-odd-frequency-ii/animation.html)**

### Bài toán hỏi gì

Chuỗi chỉ gồm các chữ số 0 đến 4. Xét mọi chuỗi con dài ít nhất `k`; trong chuỗi con đó chọn một ký tự `a` xuất hiện số **lẻ** lần và một ký tự `b` xuất hiện số **chẵn dương** lần. Tìm giá trị lớn nhất của `tần suất(a) - tần suất(b)`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxDifference(s: string, k: int) → int`

```text
s = "12233", k = 4
→ -1

s = "1122211", k = 3
→ 1

s = "110", k = 3
→ -1
```

### Giải thích ví dụ

`k = 4` nên chỉ xét được cả chuỗi `"12233"` và hai chuỗi con dài 4. Cả chuỗi có `1` xuất hiện 1 lần (lẻ), còn `2` và `3` đều 2 lần (chẵn), cho hiệu `1 - 2 = -1`. `"1223"` cũng cho `-1`, còn `"2233"` không có ký tự nào xuất hiện lẻ lần nên bị loại.

### Giới hạn

- `3 ≤ s.length ≤ 3·10⁴`
- `s` chỉ gồm các chữ số từ `'0'` đến `'4'`
- Dữ liệu đảm bảo có ít nhất một chuỗi con chứa một ký tự có tần suất chẵn và một ký tự có tần suất lẻ
- `1 ≤ k ≤ s.length`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi chuỗi con O(n²), đếm tần suất: quá chậm với n cỡ 3·10^4.
- **Bảng chữ cái rất nhỏ:** chỉ 5 ký tự, nên cố định cặp có thứ tự `(a, b)`: 20 cặp. Với mỗi cặp, bài toán trở thành một bài một chiều.
- **Tổng tiền tố:** gọi `A[i]`, `B[i]` là số lần `a`, `b` trong `i` ký tự đầu. Chuỗi con `(l, r]` có giá trị `(A[r] - B[r]) - (A[l] - B[l])`. Muốn lớn nhất thì với mỗi `r`, cần `A[l] - B[l]` **nhỏ nhất** trong các `l` hợp lệ.
- **Điều kiện chẵn lẻ thành trạng thái:** `A[r] - A[l]` lẻ nghĩa là `A[l]` và `A[r]` **khác** tính chẵn lẻ; `B[r] - B[l]` chẵn nghĩa là **cùng** tính chẵn lẻ. Vậy chia các `l` vào 4 ngăn theo cặp chẵn lẻ `(A[l] mod 2, B[l] mod 2)`, mỗi ngăn chỉ giữ giá trị nhỏ nhất.
- **Hai điều kiện còn lại** là `r - l ≥ k` và `B[l] < B[r]` (để `b` xuất hiện ít nhất một lần, cùng chẵn lẻ nên thực ra ≥ 2). Khi `r` tăng, cả hai chỉ dễ thỏa hơn, nên tập `l` dùng được là một **tiền tố** ngày càng dài: một con trỏ trái chỉ tiến, không lùi.

### Kiến thức cần có trước

- Tổng tiền tố và mẫu "max hiệu = giá trị hiện tại - min quá khứ" (như [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121)).
- Mã hóa tính chẵn lẻ thành trạng thái: [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371).
- Hai con trỏ đơn điệu.
- [3442. Maximum Difference Between Even and Odd Frequency I](04-xu-ly-chuoi.md#p3442): phiên bản trên cả chuỗi.

### Ý tưởng và sơ đồ

Với một cặp `(a, b)` cố định, mỗi bước của con trỏ phải:

```mermaid
flowchart TD
    R["right tiến 1, cập nhật A, B"] --> Q{"right - left ≥ k<br/>và b xuất hiện ≥ 2 lần<br/>trong cửa sổ?"}
    Q -- "Có" --> P["Đưa tiền tố left vào ngăn<br/>(A[l] mod 2, B[l] mod 2), giữ min<br/>left tiến 1"]
    P --> Q
    Q -- "Không" --> U["Tra ngăn (1 - A[r] mod 2, B[r] mod 2)<br/>ứng viên = A[r] - B[r] - min ngăn"]
    U --> R
```

Ví dụ `s = "1122211"`, `k = 3`: đáp án 1 đến từ chuỗi con `"11222"` (dài 5 ≥ 3), với `a = '2'` xuất hiện 3 lần (lẻ) và `b = '1'` xuất hiện 2 lần (chẵn dương). Lời giải tìm ra nó khi xét cặp `(a, b) = ('2', '1')`.

```mermaid
flowchart LR
    C["Cố định a = 2, b = 1"] --> S["Chuỗi con 11222<br/>A = 3 (lẻ), B = 2 (chẵn dương)"]
    S --> V["3 - 2 = 1"]
    V --> R(["Đáp án 1"])
```

Vì sao chỉ cần min trong từng ngăn? Các `l` trong cùng ngăn đều thỏa điều kiện chẵn lẻ như nhau với `r`, và mọi `l` đã vào ngăn đều thỏa điều kiện độ dài và số lần `b`, nên chỉ giá trị nhỏ nhất là quan trọng.

### Các bước giải

1. Với mỗi cặp có thứ tự `(a, b)`, `a ≠ b`:
2. Khởi tạo 4 ngăn bằng vô cùng, `left = -1`, các bộ đếm bằng 0.
3. Cho `right` chạy từ trái sang phải, cập nhật `A`, `B`.
4. Trong khi cửa sổ đủ dài và chứa `b` ít nhất 2 lần: ghi `A[l] - B[l]` vào ngăn của nó, tiến `left`.
5. Lấy ngăn đối chẵn lẻ của `a`, cùng chẵn lẻ của `b`; nếu khác vô cùng thì cập nhật đáp án.

### Độ phức tạp

- **Thời gian:** O(20·n): mỗi cặp hai con trỏ chạy tuyến tính.
- **Bộ nhớ:** O(1) ngoài chuỗi đầu vào.

### Sau bài này bạn nên biết

- Bảng chữ cái nhỏ: **cố định cặp ký tự** để biến bài nhiều chiều thành nhiều bài một chiều.
- Điều kiện chẵn lẻ trên chuỗi con = điều kiện trên **tính chẵn lẻ của tiền tố**; gom tiền tố theo trạng thái.
- Khi tập chỉ số trái hợp lệ lớn dần theo `r`, dùng con trỏ đơn điệu thay vì cấu trúc dữ liệu phức tạp.
- Nhớ điều kiện `b` phải **dương**: tần suất 0 tuy chẵn nhưng không hợp lệ.

### Bài nâng cao gợi ý

- [2272. Substring With Largest Variance](10-quy-hoach-dong.md#p2272): cũng cố định cặp ký tự và tối đa hóa hiệu tần suất trên chuỗi con.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): tiền tố với trạng thái chẵn lẻ.
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915): đếm chuỗi con theo mặt nạ chẵn lẻ.

### Bài liên quan (cùng tag)

- [1208. Get Equal Substrings Within Budget](#p1208) (Prefix Sum, Sliding Window, String)
- [1871. Jump Game VII](10-quy-hoach-dong.md#p1871) (Prefix Sum, Sliding Window, String)
- [2024. Maximize the Confusion of an Exam](#p2024) (Prefix Sum, Sliding Window, String)
- [2947. Count Beautiful Substrings I](04-xu-ly-chuoi.md#p2947) (Enumeration, Prefix Sum, String)
- [3261. Count Substrings That Satisfy K-Constraint II](#p3261) (Prefix Sum, Sliding Window, String)
- [3694. Distinct Points Reachable After Substring Removal](#p3694) (Prefix Sum, Sliding Window, String)

---

## <a id="p3578"></a>3578. Count Partitions With Max-Min Difference at Most K

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/) · [Lời giải 4 ngôn ngữ](../../medium/3578-count-partitions-with-max-min-difference-at-most-k/) · **[▶ Xem hoạt hình](../../medium/3578-count-partitions-with-max-min-difference-at-most-k/animation.html)**

### Bài toán hỏi gì

Đếm số cách cắt mảng thành các đoạn liên tiếp khác rỗng sao cho trong mỗi đoạn, hiệu giữa giá trị lớn nhất và nhỏ nhất không vượt quá `k`. Lấy dư 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countPartitions(nums: int[], k: int) → int`

```text
nums = [9, 4, 1, 3, 7], k = 4
→ 6

nums = [3, 3, 4], k = 0
→ 2

nums = [1, 2, 3], k = 0
→ 1
```

### Giải thích ví dụ

Số `9` phải đứng riêng vì `9 - 4 = 5 > 4`. Phần còn lại `4, 1, 3, 7` có 6 cách cắt: `[4][1][3][7]`, `[4, 1][3][7]`, `[4][1, 3][7]`, `[4][1][3, 7]`, `[4, 1][3, 7]` và `[4, 1, 3][7]`. Đoạn `[1, 3, 7]` không dùng được vì hiệu là 6.

### Giới hạn

- `2 ≤ nums.length ≤ 5·10⁴`
- `1 ≤ nums[i] ≤ 10⁹`
- `0 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Đếm cách cắt mảng** gợi ý ngay **DP tiền tố**: `dp[i]` = số cách cắt hợp lệ `i` phần tử đầu. Đoạn cuối là `nums[j..i-1]`, nên `dp[i] = Σ dp[j]` với mọi `j` mà đoạn đó hợp lệ.
- **Ngây thơ:** với mỗi `i` thử mọi `j`, kiểm tra max − min: O(n²) hoặc tệ hơn; n tới 5·10^4 là chậm.
- **Quan sát 1 — tính đơn điệu:** đoạn hợp lệ thu ngắn lại vẫn hợp lệ. Vậy các `j` hợp lệ tạo thành **một khoảng liên tiếp** `[left, i-1]`. Hơn nữa khi `i` tăng, `left` chỉ tiến về phải. Đây là **cửa sổ trượt**.
- **Quan sát 2:** max và min của cửa sổ trượt duy trì bằng hai **hàng đợi đơn điệu** (deque giảm cho max, deque tăng cho min), mỗi chỉ số vào ra một lần.
- **Quan sát 3:** tổng `dp` trên một khoảng → **tổng tiền tố** `pre`, một phép trừ.
- Ba công cụ quen thuộc ghép lại thành O(n).

### Kiến thức cần có trước

- Hàng đợi đơn điệu cho max/min cửa sổ: [239. Sliding Window Maximum](#p0239).
- Cửa sổ "max − min ≤ limit": [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438).
- DP đếm cách cắt chuỗi: [91. Decode Ways](10-quy-hoach-dong.md#p0091).

### Ý tưởng và sơ đồ

Ví dụ `nums = [9, 4, 1, 3, 7]`, `k = 4`:

```mermaid
flowchart LR
    D0["dp[0] = 1"] --> D1["i=1: [9]<br/>left=0, dp[1]=1"]
    D1 --> D2["i=2: [9,4] hiệu 5 > 4<br/>left=1, dp[2]=dp[1]=1"]
    D2 --> D3["i=3: [4,1] hiệu 3<br/>left=1, dp[3]=dp[1]+dp[2]=2"]
    D3 --> D4["i=4: [4,1,3] hiệu 3<br/>left=1, dp[4]=1+1+2=4"]
    D4 --> D5["i=5: [3,7] hiệu 4<br/>left=3, dp[5]=dp[3]+dp[4]=6"]
```

Đáp án `dp[5] = 6`. Ở bước `i=5`, cửa sổ `[1,3,7]` có hiệu 6 nên `left` phải tiến tới vị trí của 3.

Một bước xử lý phần tử mới:

```mermaid
flowchart TD
    A["Phần tử mới nums[i]"] --> B["Đẩy i vào deque max (bỏ đuôi ≤ nó)<br/>và deque min (bỏ đuôi ≥ nó)"]
    B --> C{"max - min > k ?"}
    C -- "Có" --> D["left += 1; bỏ đầu deque nếu chỉ số < left"] --> C
    C -- "Không" --> E["dp[i+1] = pre[i+1] - pre[left]"]
    E --> F["pre[i+2] = pre[i+1] + dp[i+1]"]
```

### Các bước giải

1. `dp[0] = 1`, `pre[1] = 1`.
2. Với mỗi `i`: cập nhật hai deque với chỉ số `i`.
3. Khi `max − min > k`, tăng `left` và bỏ phần tử đầu deque nằm ngoài cửa sổ.
4. `dp[i+1] = (pre[i+1] − pre[left]) mod M`; `pre[i+2] = pre[i+1] + dp[i+1]`.
5. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào/ra mỗi deque một lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- "Đếm cách cắt" + "đoạn hợp lệ đóng dưới phép thu ngắn" = DP với **khoảng chuyển trạng thái trượt**; tổng tiền tố làm mỗi bước O(1).
- Hai deque đơn điệu là công cụ chuẩn cho max/min cửa sổ trượt.
- Trừ modulo có thể ra âm: cộng thêm `M` trước khi lấy dư (JS, C#).

### Bài nâng cao gợi ý

- [2762. Continuous Subarrays](#p2762): cùng cửa sổ max − min nhưng đếm mảng con thay vì cách cắt.
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438): tìm cửa sổ dài nhất, hai deque.
- [239. Sliding Window Maximum](#p0239): nền tảng hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [3956. Maximum Sum of M Non-Overlapping Subarrays I](10-quy-hoach-dong.md#p3956) (Array, Dynamic Programming, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [3957. Maximum Sum of M Non-Overlapping Subarrays II](10-quy-hoach-dong.md#p3957) (Array, Dynamic Programming, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Dynamic Programming, Monotonic Queue, Queue, Sliding Window)
- [1687. Delivering Boxes from Storage to Ports](10-quy-hoach-dong.md#p1687) (Array, Dynamic Programming, Monotonic Queue, Prefix Sum, Queue)
- [2398. Maximum Number of Robots Within Budget](#p2398) (Array, Monotonic Queue, Prefix Sum, Queue, Sliding Window)

---

## <a id="p3589"></a>3589. Count Prime-Gap Balanced Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Math, Queue, Sliding Window, Number Theory, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/count-prime-gap-balanced-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/3589-count-prime-gap-balanced-subarrays/) · **[▶ Xem hoạt hình](../../medium/3589-count-prime-gap-balanced-subarrays/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con chứa **ít nhất hai** số nguyên tố, đồng thời hiệu giữa số nguyên tố lớn nhất và nhỏ nhất bên trong không vượt quá `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `primeSubarray(nums: int[], k: int) → int`

```text
nums = [1, 2, 3], k = 1
→ 2

nums = [2, 3, 5, 7], k = 3
→ 4

nums = [1], k = 0
→ 0
```

### Giải thích ví dụ

Các số nguyên tố trong mảng là `2` và `3`, hiệu `3 - 2 = 1` không vượt `k = 1`. Mảng con phải chứa cả hai, nên chỉ có `[2, 3]` và `[1, 2, 3]`.

### Giới hạn

- `1 ≤ nums.length ≤ 5·10⁴`
- `1 ≤ nums[i] ≤ 5·10⁴`
- `0 ≤ k ≤ 5·10⁴`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi mảng con O(n²), mỗi cái kiểm tra thêm O(n) hoặc duy trì tăng dần: tổng O(n²), vẫn chậm với n = 5·10^4.
- **Cố định đầu phải `r`:** khi kéo đầu trái sang trái, mảng con chỉ **thêm** số nguyên tố, nên hiệu max − min chỉ tăng. Do đó các đầu trái thỏa điều kiện "hiệu ≤ k" tạo thành một đoạn liên tục `[left, r]`, và khi `r` tăng thì `left` không bao giờ lùi: đó là **cửa sổ trượt**.
- **Lấy max/min nhanh trong cửa sổ:** dùng hai **hàng đợi đơn điệu** chứa chỉ số các số nguyên tố, một giảm dần (max ở đầu), một tăng dần (min ở đầu).
- **Điều kiện "ít nhất hai số nguyên tố"** là một ràng buộc khác: đầu trái phải nằm ở hoặc trước `second`, vị trí số nguyên tố gần thứ nhì tính từ `r`. Hai ràng buộc cắt nhau thành đoạn `[left, second]`, nên số mảng con tốt kết thúc tại `r` là `second − left + 1` (nếu dương).
- Kiểm tra nguyên tố nhanh bằng **sàng Eratosthenes** tới `max(nums)`.

### Kiến thức cần có trước

- Sàng Eratosthenes: [204. Count Primes](05-toan-va-bit.md#p0204).
- Hàng đợi đơn điệu: [239. Sliding Window Maximum](#p0239).
- Đếm mảng con bằng cách cố định đầu phải và đếm số đầu trái hợp lệ.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, 5, 7]`, `k = 3`:

```mermaid
flowchart LR
    R0["r=0 (2)<br/>left=0, second=-1<br/>+0"] --> R1["r=1 (3)<br/>max-min=1, second=0<br/>+1"]
    R1 --> R2["r=2 (5)<br/>max-min=3, second=1<br/>+2"]
    R2 --> R3["r=3 (7)<br/>7-2>3 → left=1, 7-3>3 → left=2<br/>second=2, +1"]
    R3 --> S(["Tổng 4"])
```

Xử lý mỗi phần tử:

```mermaid
flowchart TD
    A["Xét nums[r]"] --> P{"Là số nguyên tố?"}
    P -- "Không" --> C
    P -- "Có" --> B["second = last, last = r<br/>đẩy r vào hai hàng đợi đơn điệu"]
    B --> W{"max - min > k ?"}
    W -- "Có" --> M["left++, bỏ đầu hàng đợi có chỉ số < left"] --> W
    W -- "Không" --> C{"second ≥ left ?"}
    C -- "Có" --> D["cộng second - left + 1"]
    C -- "Không" --> E["cộng 0"]
```

### Các bước giải

1. Sàng nguyên tố tới `max(nums)`.
2. Duyệt `r` từ trái sang phải; với số nguyên tố, cập nhật `last`, `second`, hai hàng đợi và thu hẹp `left` khi hiệu vượt `k`.
3. Cộng `second − left + 1` nếu `second ≥ left`.

### Độ phức tạp

- **Thời gian:** O(n + M log log M) với `M = max(nums)`: mỗi chỉ số vào/ra hàng đợi tối đa một lần.
- **Bộ nhớ:** O(n + M) cho sàng và hàng đợi.

### Sau bài này bạn nên biết

- "Đếm mảng con thỏa điều kiện đơn điệu theo đầu trái" = cửa sổ trượt + cộng số đầu trái hợp lệ tại mỗi `r`.
- Khi có hai ràng buộc (một chặn trái, một chặn phải của đầu trái), giao của chúng cho ngay số lượng.
- Phần tử không phải số nguyên tố không ảnh hưởng max/min, nhưng vẫn là đầu trái hợp lệ.

### Bài nâng cao gợi ý

- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438): cùng cặp hàng đợi đơn điệu cho max − min.
- [2762. Continuous Subarrays](#p2762): đếm mảng con có max − min ≤ 2, mẫu đếm giống hệt.
- [2444. Count Subarrays With Fixed Bounds](#p2444): đếm mảng con với ràng buộc vị trí gần nhất của các phần tử đặc biệt.

### Bài liên quan (cùng tag)

- [239. Sliding Window Maximum](#p0239) (Array, Monotonic Queue, Queue, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Monotonic Queue, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Monotonic Queue, Queue, Sliding Window)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438) (Array, Monotonic Queue, Queue, Sliding Window)
- [1499. Max Value of Equation](#p1499) (Array, Monotonic Queue, Queue, Sliding Window)
- [2398. Maximum Number of Robots Within Budget](#p2398) (Array, Monotonic Queue, Queue, Sliding Window)

---

## <a id="p3634"></a>3634. Minimum Removals to Balance Array

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Sliding Window, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-removals-to-balance-array/) · [Lời giải 4 ngôn ngữ](../../medium/3634-minimum-removals-to-balance-array/) · **[▶ Xem hoạt hình](../../medium/3634-minimum-removals-to-balance-array/animation.html)**

### Bài toán hỏi gì

Một mảng được gọi là cân bằng khi phần tử lớn nhất không vượt quá `k` lần phần tử nhỏ nhất. Hãy xóa ít phần tử nhất để phần còn lại cân bằng và trả về số phần tử phải xóa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minRemoval(nums: int[], k: int) → int`

```text
nums = [2, 1, 5], k = 2
→ 1

nums = [1, 6, 2, 9], k = 3
→ 2

nums = [4, 6], k = 2
→ 0
```

### Giải thích ví dụ

Trong `[2, 1, 5]`, phần tử lớn nhất `5` vượt quá `2 · 1 = 2` nên mảng chưa cân bằng. Xóa `5` còn `[2, 1]`, có `2 ≤ 2 · 1`, nên chỉ cần xóa `1` phần tử.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ 10⁵`

### Cách nghĩ

- **Đổi mục tiêu:** xóa ít nhất ⇔ **giữ nhiều nhất**.
- **Ngây thơ:** thử mọi tập con, 2^n. Hoặc thử mọi cặp (nhỏ nhất, lớn nhất) rồi đếm phần tử nằm giữa, O(n²) hoặc hơn.
- **Quan sát 1:** điều kiện chỉ phụ thuộc vào min và max của tập giữ lại. Nếu đã giữ min `a` và max `b`, thì giữ thêm mọi phần tử nằm giữa `a` và `b` không làm hỏng điều kiện. Vì vậy sau khi **sắp xếp**, tập giữ lại tối ưu là một **đoạn liên tiếp**.
- **Quan sát 2:** cần đoạn dài nhất `[l, r)` với `a[r − 1] ≤ k · a[l]`. Khi `l` tăng, `a[l]` tăng nên giới hạn `k · a[l]` tăng, đầu phải `r` không bao giờ lùi. Đó chính là **cửa sổ trượt hai con trỏ**, tổng cộng O(n).

### Kiến thức cần có trước

- Sắp xếp.
- Cửa sổ trượt với hai con trỏ đơn điệu: [1838. Frequency of the Most Frequent Element](#p1838).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 6, 2, 9]`, `k = 3`, sắp thành `[1, 2, 6, 9]`:

```mermaid
flowchart LR
    L0["l = 0 (1): giới hạn 3<br/>r đi tới 2, giữ [1, 2]"] --> L1["l = 1 (2): giới hạn 6<br/>r đi tới 3, giữ [2, 6]"]
    L1 --> L2["l = 2 (6): giới hạn 18<br/>r đi tới 4, giữ [6, 9]"]
    L2 --> R(["Giữ tối đa 2, xóa 4 − 2 = 2"])
```

Vì sao đoạn liên tiếp là đủ:

```mermaid
flowchart TD
    A["Tập giữ có min a, max b<br/>thỏa b ≤ k·a"] --> B{"Phần tử x với a ≤ x ≤ b<br/>có làm hỏng điều kiện?"}
    B -- "Không: min, max giữ nguyên" --> C["Luôn nên giữ x"]
    C --> D(["Tập tối ưu là một đoạn của mảng đã sắp"])
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Với `l` từ 0 tới `n − 1`: đẩy `r` (không bao giờ lùi, ít nhất bằng `l`) trong khi `a[r] ≤ k · a[l]`.
3. Cập nhật `best = max(best, r − l)`.
4. Trả về `n − best`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; cửa sổ trượt chỉ O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp.

### Sau bài này bạn nên biết

- Khi điều kiện chỉ phụ thuộc vào **min và max**, sắp xếp biến tập con thành **đoạn liên tiếp**.
- "Xóa ít nhất" thường dễ nghĩ hơn dưới dạng "giữ nhiều nhất".
- Tích `k · a[l]` có thể tới 10^14: dùng 64 bit trong C# (và Java).

### Bài nâng cao gợi ý

- [2779. Maximum Beauty of an Array After Applying Operation](#p2779): sắp xếp rồi tìm cửa sổ dài nhất có max − min trong ngưỡng.
- [1838. Frequency of the Most Frequent Element](#p1838): cửa sổ trượt trên mảng đã sắp với ràng buộc tổng.
- [2009. Minimum Number of Operations to Make Array Continuous](#p2009): "thay ít nhất" quy về "giữ nhiều nhất" trong một cửa sổ giá trị.

### Bài liên quan (cùng tag)

- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Sliding Window, Sorting)
- [1838. Frequency of the Most Frequent Element](#p1838) (Array, Binary Search, Sliding Window, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](#p2271) (Array, Binary Search, Sliding Window, Sorting)
- [2779. Maximum Beauty of an Array After Applying Operation](#p2779) (Array, Binary Search, Sliding Window, Sorting)
- [2968. Apply Operations to Maximize Frequency Score](#p2968) (Array, Binary Search, Sliding Window, Sorting)
- [3346. Maximum Frequency of an Element After Performing Operations I](#p3346) (Array, Binary Search, Sliding Window, Sorting)

---

## <a id="p3652"></a>3652. Best Time to Buy and Sell Stock using Strategy

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-using-strategy/) · [Lời giải 4 ngôn ngữ](../../medium/3652-best-time-to-buy-and-sell-stock-using-strategy/) · **[▶ Xem hoạt hình](../../medium/3652-best-time-to-buy-and-sell-stock-using-strategy/animation.html)**

### Bài toán hỏi gì

Mỗi ngày có một giá và một hành động: mua (-1), giữ (0) hoặc bán (1); lợi nhuận là tổng của hành động nhân giá. Bạn được phép sửa **một** khối đúng `k` ngày liên tiếp (k chẵn) sao cho nửa đầu thành "giữ" và nửa sau thành "bán", hoặc không sửa gì. Hãy tìm lợi nhuận lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxProfit(prices: int[], strategy: int[], k: int) → int`

```text
prices = [4, 2, 8], strategy = [-1, 0, 1], k = 2
→ 10

prices = [5, 4, 3], strategy = [1, 1, 0], k = 2
→ 9

prices = [1, 2], strategy = [1, 1], k = 2
→ 3
```

### Giải thích ví dụ

Ban đầu lợi nhuận là `-4 + 0 + 8 = 4`. Sửa hai ngày đầu thành giữ rồi bán, các hành động là `[0, 1, 1]` và lợi nhuận là `0 + 2 + 8 = 10`. Nếu sửa hai ngày cuối thì vẫn chỉ được `-4 + 0 + 8 = 4`.

### Giới hạn

- `2 ≤ prices.length = strategy.length ≤ 10⁵`
- `1 ≤ prices[i] ≤ 10⁵`
- `-1 ≤ strategy[i] ≤ 1`
- `2 ≤ k ≤ prices.length`
- `k` là số chẵn

### Cách nghĩ

- **Ngây thơ:** thử từng vị trí bắt đầu của khối, sửa mảng rồi tính lại toàn bộ lợi nhuận: O(n) cho mỗi vị trí, tổng O(n·k) hoặc O(n²). Quá chậm khi n tới 10⁵.
- **Câu hỏi đúng:** khi sửa khối `[l, l+k)`, phần ngoài khối **không đổi**. Vậy chỉ cần biết sửa khối làm lợi nhuận *tăng thêm bao nhiêu*.
- Phần tăng thêm = (lợi nhuận mới trong khối) − (lợi nhuận cũ trong khối). Lợi nhuận mới chỉ là **tổng giá của nửa sau** (vì nửa đầu là 0, nửa sau là 1). Lợi nhuận cũ là tổng `strategy[i]·prices[i]` trên khối.
- Cả hai đều là **tổng trên một đoạn**, nên tổng tiền tố cho mỗi khối trong O(1). Đây đúng là mẫu "cửa sổ kích thước cố định + tổng tiền tố".
- Đừng quên lựa chọn "không sửa": phần tăng thêm tốt nhất ít nhất là 0.

### Kiến thức cần có trước

- Tổng tiền tố: tổng đoạn `[a, b)` là `P[b] − P[a]`.
- Cửa sổ trượt kích thước cố định, như [643. Maximum Average Subarray I](#p0643).
- Kiểu `long`: lợi nhuận có thể vượt 2³¹.

### Ý tưởng và sơ đồ

Gọi `pp` là tổng tiền tố của giá, `ps` là tổng tiền tố của `strategy[i]·prices[i]`. Với khối bắt đầu tại `l`:

`gain(l) = (pp[l+k] − pp[l+k/2]) − (ps[l+k] − ps[l])`

```mermaid
flowchart LR
    A["Khối [l, l+k)"] --> B["Nửa đầu [l, l+k/2)<br/>thành giữ: đóng góp 0"]
    A --> C["Nửa sau [l+k/2, l+k)<br/>thành bán: + tổng giá"]
    A --> D["Bỏ đóng góp cũ:<br/>− tổng strategy·price"]
    B --> G(["gain(l) tính trong O(1)"])
    C --> G
    D --> G
```

Ví dụ `prices = [4, 2, 8]`, `strategy = [-1, 0, 1]`, `k = 2`. Lợi nhuận gốc là `-4 + 0 + 8 = 4`.

```mermaid
flowchart TD
    S["Lợi nhuận gốc = 4"] --> L0["l = 0: mới = giá[1] = 2<br/>cũ = -4 + 0 = -4<br/>gain = 6"]
    S --> L1["l = 1: mới = giá[2] = 8<br/>cũ = 0 + 8 = 8<br/>gain = 0"]
    L0 --> R(["Đáp án = 4 + max(0, 6, 0) = 10"])
    L1 --> R
```

### Các bước giải

1. Dựng `pp` (tổng giá) và `ps` (tổng `strategy[i]·prices[i]`), mỗi mảng dài `n + 1`.
2. `best = 0` (ứng với không sửa).
3. Với mỗi `l` từ 0 đến `n − k`: tính `gain(l)` theo công thức, cập nhật `best`.
4. Trả về `ps[n] + best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi khối tính trong O(1).
- **Bộ nhớ:** O(n) cho hai mảng tiền tố (có thể giảm còn O(1) bằng cửa sổ trượt thật sự).

### Sau bài này bạn nên biết

- Khi một thao tác chỉ thay đổi **một đoạn**, hãy tính *độ chênh lệch* do thao tác gây ra thay vì tính lại toàn bộ.
- Mọi đại lượng "tổng trên đoạn" đều quy về hiệu hai tổng tiền tố; có thể dùng nhiều mảng tiền tố song song cho nhiều đại lượng.
- Bẫy thường gặp: quên lựa chọn "không làm gì" (gain = 0), và tràn số khi giá và n đều lớn.

### Bài nâng cao gợi ý

- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): bài gốc của chuỗi bài mua bán cổ phiếu, tư duy "giá trị tốt nhất đến hiện tại".
- [1423. Maximum Points You Can Obtain from Cards](#p1423): cũng là chọn một cửa sổ kích thước cố định tối ưu bằng tổng tiền tố.
- [643. Maximum Average Subarray I](#p0643): bài nhập môn về cửa sổ trượt kích thước cố định.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Prefix Sum, Sliding Window)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](#p0689) (Array, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Prefix Sum, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Prefix Sum, Sliding Window)
- [995. Minimum Number of K Consecutive Bit Flips](#p0995) (Array, Prefix Sum, Sliding Window)

---

## <a id="p3679"></a>3679. Minimum Discards to Balance Inventory

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window, Simulation, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-discards-to-balance-inventory/) · [Lời giải 4 ngôn ngữ](../../medium/3679-minimum-discards-to-balance-inventory/) · **[▶ Xem hoạt hình](../../medium/3679-minimum-discards-to-balance-inventory/animation.html)**

### Bài toán hỏi gì

Mỗi ngày có đúng một món hàng đến, mang một loại nào đó. Trong số hàng được **giữ lại**, mọi cửa sổ gồm `w` ngày liên tiếp không được chứa quá `m` món cùng loại. Món hàng chỉ có thể bị loại bỏ ngay ngày nó đến. Tìm số món phải loại ít nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minArrivalsToDiscard(arrivals: int[], w: int, m: int) → int`

```text
arrivals = [1, 2, 1, 3, 1], w = 4, m = 2
→ 0

arrivals = [1, 2, 3, 3, 3, 4], w = 3, m = 2
→ 1

arrivals = [5], w = 1, m = 1
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, ba ngày 3, 4, 5 đều có hàng loại `3`, tức là một cửa sổ 3 ngày chứa 3 món cùng loại, vượt quá `m = 2`. Loại món đến ngày 5 thì mọi cửa sổ đều hợp lệ, nên chỉ phải loại `1` món.

### Giới hạn

- `1 ≤ arrivals.length ≤ 10⁵`
- `1 ≤ arrivals[i] ≤ 10⁵`
- `1 ≤ w ≤ arrivals.length`
- `1 ≤ m ≤ w`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn giữ/loại: 2^n khả năng, không khả thi.
- **Câu hỏi then chốt:** khi một món đến và việc giữ nó **không** vi phạm giới hạn, có lý do gì để loại nó không? Không: một món giữ sớm hơn sẽ **rời cửa sổ sớm hơn** một món cùng loại đến sau. Giả sử một phương án tối ưu giống tham lam tới hôm qua nhưng loại món hôm nay. Gọi `j` là món cùng loại **đầu tiên** mà phương án đó giữ sau hôm nay (nếu có). Đổi chỗ (giữ hôm nay, loại `j`): các cửa sổ chứa cả hai không đổi, cửa sổ chỉ chứa `j` bớt đi một, còn cửa sổ chỉ chứa món hôm nay thì số món cùng loại trong đó không vượt quá số trong cửa sổ kết thúc hôm nay, vốn nhỏ hơn `m`. Mọi cửa sổ vẫn hợp lệ và số món loại không tăng.
- Vậy **tham lam**: giữ nếu được, chỉ loại khi bắt buộc.
- Để kiểm tra "được hay không" nhanh, cần biết trong cửa sổ `[i - w + 1, i]` mỗi loại có bao nhiêu món **đang được giữ**: đây là **cửa sổ trượt** với bảng đếm. Khi ngày `i - w` rời cửa sổ, chỉ trừ đếm nếu món ngày đó đã được giữ.

### Kiến thức cần có trước

- Cửa sổ trượt độ dài cố định với bảng đếm: [3. Longest Substring Without Repeating Characters](#p0003) là bài khởi động tốt.
- Bảng băm đếm tần suất.
- Lập luận đổi chỗ (exchange argument) để chứng minh tham lam.

### Ý tưởng và sơ đồ

Với `arrivals = [1, 2, 3, 3, 3, 4]`, `w = 3`, `m = 2`:

```mermaid
flowchart TD
    A["Ngày 1..3: giữ 1, 2, 3"] --> B["Ngày 4 (3): ngày 1 rời cửa sổ<br/>đếm[3] = 1 nhỏ hơn 2 → giữ"]
    B --> C["Ngày 5 (3): ngày 2 rời cửa sổ<br/>đếm[3] = 2 → phải loại"]
    C --> D["Ngày 6 (4): ngày 3 rời, đếm[3] = 1<br/>đếm[4] = 0 → giữ"]
    D --> R(["Đáp án 1"])
```

Quy trình cho mỗi ngày:

```mermaid
flowchart LR
    S["Ngày i, loại t"] --> O{"i ≥ w và ngày i - w<br/>đã được giữ?"}
    O -- "Có" --> DEC["giảm đếm loại của ngày i - w"] --> CHK
    O -- "Không" --> CHK{"đếm[t] ≥ m ?"}
    CHK -- "Có" --> DIS["loại, ans + 1"]
    CHK -- "Không" --> KEEP["giữ, đếm[t] + 1"]
```

### Các bước giải

1. Chuẩn bị bảng đếm `count` và mảng cờ `kept`.
2. Với mỗi ngày `i` (đánh số từ 0): nếu `i ≥ w` và `kept[i - w]`, giảm `count` của loại ngày `i - w`.
3. Nếu `count[t] ≥ m` thì tăng số món loại; ngược lại giữ: `count[t] += 1`, `kept[i] = true`.
4. Trả về số món loại.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ngày vào và ra cửa sổ một lần.
- **Bộ nhớ:** O(n) cho cờ và bảng đếm.

### Sau bài này bạn nên biết

- Trong cửa sổ trượt có loại bỏ, chỉ những phần tử **được giữ** mới tính; cần nhớ trạng thái từng phần tử để trừ đúng khi nó rời cửa sổ.
- Lập luận đổi chỗ là cách chuẩn để chứng minh "giữ sớm luôn tốt hơn giữ muộn".
- Chú ý chỉ số: cửa sổ ngày `i` là `[i - w + 1, i]`, nên phần tử rời đi là `i - w`.

### Bài nâng cao gợi ý

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219): cửa sổ trượt với tập hợp, giới hạn một lần xuất hiện.
- [220. Contains Duplicate III](#p0220): cửa sổ trượt kèm điều kiện giá trị gần nhau.
- [1004. Max Consecutive Ones III](#p1004): cửa sổ trượt với ngân sách "được phép vi phạm".

### Bài liên quan (cùng tag)

- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Counting, Hash Table, Sliding Window)
- [992. Subarrays with K Different Integers](#p0992) (Array, Counting, Hash Table, Sliding Window)
- [3859. Count Subarrays With K Distinct Integers](#p3859) (Array, Counting, Hash Table, Sliding Window)
- [4065. Rearrange Array by Removing Distinct Values](17-sap-xep-heap-chia-de-tri.md#p4065) (Array, Counting, Hash Table, Simulation)
- [4109. Count Valid Suffix Sorts II](04-xu-ly-chuoi.md#p4109) (Array, Counting, Hash Table, Sliding Window)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Hash Table)

---

## <a id="p3694"></a>3694. Distinct Points Reachable After Substring Removal

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/distinct-points-reachable-after-substring-removal/) · [Lời giải 4 ngôn ngữ](../../medium/3694-distinct-points-reachable-after-substring-removal/) · **[▶ Xem hoạt hình](../../medium/3694-distinct-points-reachable-after-substring-removal/animation.html)**

### Bài toán hỏi gì

Cho chuỗi lệnh di chuyển `U`, `D`, `L`, `R` xuất phát từ gốc tọa độ. Bắt buộc xóa đúng một đoạn liên tiếp dài `k`, rồi đi theo các lệnh còn lại. Hỏi có bao nhiêu điểm kết thúc khác nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `distinctPoints(s: string, k: int) → int`

```text
s = "LUL", k = 1
→ 2

s = "UDLR", k = 4
→ 1

s = "UU", k = 1
→ 1
```

### Giải thích ví dụ

Xóa chữ `L` đầu còn `"UL"`, kết thúc ở `(-1, 1)`. Xóa `U` còn `"LL"`, kết thúc ở `(-2, 0)`. Xóa chữ `L` cuối còn `"LU"`, cũng kết thúc ở `(-1, 1)`. Vậy có `2` điểm khác nhau.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm các ký tự `'U'`, `'D'`, `'L'` và `'R'`
- `1 ≤ k ≤ s.length`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí xóa, mô phỏng lại toàn bộ đường đi: O(n · (n − k)), quá chậm khi n tới 10⁵.
- **Câu hỏi then chốt:** điểm kết thúc phụ thuộc vào đoạn bị xóa như thế nào? Các lệnh di chuyển cộng với nhau như **vectơ**, thứ tự không quan trọng. Nên điểm cuối = (tổng dịch chuyển của cả chuỗi) − (dịch chuyển của đoạn bị xóa).
- Phần "tổng cả chuỗi" giống nhau cho mọi lựa chọn. Vậy hai cách xóa cho cùng điểm cuối **khi và chỉ khi** hai đoạn bị xóa có cùng dịch chuyển. Bài toán trở thành: đếm số **dịch chuyển khác nhau** của các cửa sổ độ dài `k`.
- Các cửa sổ cùng độ dài nối tiếp nhau chỉ khác một lệnh vào và một lệnh ra: **cửa sổ trượt cố định** cập nhật dịch chuyển trong O(1). Bỏ mỗi dịch chuyển vào một tập hợp để đếm giá trị khác nhau.

### Kiến thức cần có trước

- Cửa sổ trượt kích thước cố định: [643. Maximum Average Subarray I](#p0643).
- Tổng tiền tố trên vectơ (mỗi lệnh là một vectơ `(dx, dy)`).
- Tập hợp (set) để đếm giá trị khác nhau; mã hóa cặp số thành một khóa.

### Ý tưởng và sơ đồ

Chuyển bài toán từ "điểm cuối" sang "dịch chuyển của cửa sổ":

```mermaid
flowchart LR
    A["Điểm cuối"] --> B["= Tổng cả chuỗi − dịch chuyển đoạn xóa"]
    B --> C["Tổng cả chuỗi cố định"]
    C --> D(["Đếm dịch chuyển khác nhau<br/>của các cửa sổ dài k"])
```

Lần theo `s = "LUL"`, `k = 1` (mỗi cửa sổ là một lệnh):

```mermaid
flowchart TD
    W0["Cửa sổ 'L' → (−1, 0)<br/>tập = {(−1,0)}"] --> W1["Trượt: ra 'L', vào 'U'<br/>→ (0, 1), tập thêm (0,1)"]
    W1 --> W2["Trượt: ra 'U', vào 'L'<br/>→ (−1, 0), đã có"]
    W2 --> R(["Kích thước tập = 2"])
```

Trong JS/TS/C#, cặp `(dx, dy)` được gói thành một số: `(dx + k) · (2k + 1) + (dy + k)`, vì mỗi thành phần nằm trong `[−k, k]`.

### Các bước giải

1. Tính dịch chuyển `(dx, dy)` của `k` lệnh đầu, đưa vào tập.
2. Với `i` từ `k` đến `n − 1`: cộng vectơ của `s[i]`, trừ vectơ của `s[i − k]`, đưa `(dx, dy)` mới vào tập.
3. Trả về kích thước tập.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước trượt O(1) trung bình.
- **Bộ nhớ:** O(n) cho tập hợp.

### Sau bài này bạn nên biết

- Khi kết quả là "toàn bộ trừ một phần", hãy tập trung vào phần bị bỏ: phần cố định không ảnh hưởng việc so sánh.
- Phép cộng vectơ không phụ thuộc thứ tự, nên xóa một đoạn ở giữa chỉ trừ đi tổng của đoạn đó.
- Mã hóa cặp số thành một số nguyên giúp set/hash nhanh và tránh tạo đối tượng.

### Bài nâng cao gợi ý

- [657. Robot Return to Origin](04-xu-ly-chuoi.md#p0657): nền tảng, cộng các vectơ di chuyển.
- [1496. Path Crossing](01-mang-va-bang-bam.md#p1496): theo dõi tập điểm đã đi qua bằng bảng băm.
- [1658. Minimum Operations to Reduce X to Zero](#p1658): "bỏ hai đầu" được chuyển thành "giữ một đoạn giữa", cùng kiểu lật góc nhìn.
- [438. Find All Anagrams in a String](#p0438): cửa sổ trượt cố định kèm so sánh trạng thái cửa sổ.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p3795"></a>3795. Minimum Subarray Length With Distinct Sum At Least K

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/) · [Lời giải 4 ngôn ngữ](../../medium/3795-minimum-subarray-length-with-distinct-sum-at-least-k/) · **[▶ Xem hoạt hình](../../medium/3795-minimum-subarray-length-with-distinct-sum-at-least-k/animation.html)**

### Bài toán hỏi gì

Với một đoạn con liên tiếp của mảng, cộng các giá trị nhưng mỗi giá trị khác nhau chỉ tính một lần. Tìm độ dài ngắn nhất của đoạn con có tổng như vậy đạt ít nhất `k`, hoặc `-1` nếu không có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minLength(nums: int[], k: int) → int`

```text
nums = [2, 2, 3, 1], k = 4
→ 2

nums = [3, 2, 3, 4], k = 5
→ 2

nums = [5, 5, 4], k = 5
→ 1
```

### Giải thích ví dụ

Đoạn `[2, 3]` có hai giá trị khác nhau với tổng `2 + 3 = 5`, đạt ít nhất 4. Không phần tử đơn lẻ nào đạt 4 (lớn nhất là 3), nên độ dài ngắn nhất là 2. Lưu ý đoạn `[2, 2]` chỉ được tính tổng là 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]` và tính tổng giá trị phân biệt: O(n²) đoạn, quá chậm với n = 10^5.
- **Câu hỏi then chốt: tổng có đơn điệu theo độ rộng cửa sổ không?** Mọi giá trị đều dương. Mở rộng cửa sổ chỉ có thể thêm giá trị mới (tổng tăng) hoặc thêm giá trị đã có (tổng giữ nguyên); thu hẹp thì ngược lại. Vậy tổng phân biệt **không giảm khi mở rộng, không tăng khi thu hẹp**.
- Tính đơn điệu đó đúng là điều kiện để dùng **cửa sổ trượt**: với mỗi đầu phải, đẩy đầu trái lên chừng nào cửa sổ vẫn còn đạt `k`, ghi lại độ dài mỗi lần.
- **Duy trì tổng phân biệt:** giữ bảng đếm số lần mỗi giá trị nằm trong cửa sổ. Giá trị được cộng vào tổng khi đếm của nó từ 0 lên 1, bị trừ ra khi đếm về 0.

### Kiến thức cần có trước

- Cửa sổ trượt tìm đoạn ngắn nhất: [209. Minimum Size Subarray Sum](#p0209).
- Bảng đếm tần suất trong cửa sổ: [3. Longest Substring Without Repeating Characters](#p0003).

### Ý tưởng và sơ đồ

Với `nums = [2, 2, 3, 1]`, `k = 4`:

```mermaid
flowchart LR
    A["r = 0: {2}<br/>tổng 2"] --> B["r = 1: {2, 2}<br/>tổng 2"]
    B --> C["r = 2: {2, 2, 3}<br/>tổng 5 ≥ 4, ghi 3<br/>bỏ 2: {2, 3} tổng 5, ghi 2<br/>bỏ 2: {3} tổng 3"]
    C --> D["r = 3: {3, 1}<br/>tổng 4 ≥ 4, ghi 2<br/>bỏ 3: {1} tổng 1"]
    D --> R(["Ngắn nhất: 2"])
```

Để ý ở bước `r = 2`: bỏ một số 2 đầu tiên **không** làm tổng giảm, vì trong cửa sổ vẫn còn một số 2 khác. Bảng đếm chính là thứ phân biệt hai tình huống đó.

```mermaid
flowchart TD
    X["Thêm nums[r]: count[x]++"] --> Y{"count[x] vừa thành 1?"}
    Y -- "Có" --> Z["distinctSum += x"]
    Y -- "Không" --> W
    Z --> W{"distinctSum ≥ k?"}
    W -- "Có" --> V["Ghi r - l + 1<br/>bỏ nums[l]: nếu đếm về 0 thì trừ khỏi tổng<br/>l++"] --> W
    W -- "Không" --> N(["Sang r tiếp theo"])
```

### Các bước giải

1. Khởi tạo `count` rỗng, `distinctSum = 0`, `left = 0`, `best = vô cực`.
2. Với mỗi `right`: thêm `nums[right]`, cập nhật tổng nếu đó là giá trị mới trong cửa sổ.
3. Trong khi `distinctSum ≥ k`: cập nhật `best`, gỡ `nums[left]` (trừ khỏi tổng nếu đếm về 0), tăng `left`.
4. Trả `best`, hoặc `-1` nếu chưa từng ghi nhận.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra khỏi cửa sổ đúng một lần.
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- Trước khi dùng cửa sổ trượt, hãy kiểm tra **tính đơn điệu**: điều kiện phải "giữ nguyên khi mở rộng" hoặc "giữ nguyên khi thu hẹp".
- Các đại lượng "phân biệt" (số giá trị khác nhau, tổng giá trị khác nhau) được duy trì bằng bảng đếm với hai sự kiện 0 → 1 và 1 → 0.
- Nếu mảng có số âm, tính đơn điệu mất và cửa sổ trượt không còn đúng; khi đó phải nghĩ tới tổng tiền tố với hàng đợi đơn điệu.

### Bài nâng cao gợi ý

- [209. Minimum Size Subarray Sum](#p0209): cùng khung cửa sổ ngắn nhất, với tổng thường.
- [2461. Maximum Sum of Distinct Subarrays With Length K](#p2461): cửa sổ cố định độ dài, cần bảng đếm để biết các phần tử có phân biệt không.
- [862. Shortest Subarray with Sum at Least K](#p0862): khi có số âm, cửa sổ trượt thất bại và phải dùng deque đơn điệu trên tổng tiền tố.

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)

---

## <a id="p3835"></a>3835. Count Subarrays With Cost Less Than or Equal to K

**Độ khó:** Trung bình · **Tag:** Array, Queue, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/) · [Lời giải 4 ngôn ngữ](../../medium/3835-count-subarrays-with-cost-less-than-or-equal-to-k/) · **[▶ Xem hoạt hình](../../medium/3835-count-subarrays-with-cost-less-than-or-equal-to-k/animation.html)**

### Bài toán hỏi gì

Chi phí của một đoạn con là (giá trị lớn nhất trừ giá trị nhỏ nhất) nhân với độ dài đoạn. Đếm số đoạn con có chi phí không vượt quá `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countSubarrays(nums: int[], k: int) → int`

```text
nums = [1, 3, 2], k = 4
→ 5

nums = [5, 5, 5, 5], k = 0
→ 10

nums = [1, 2, 3], k = 0
→ 3
```

### Giải thích ví dụ

Ba đoạn một phần tử có chi phí 0. Đoạn `[1, 3]` có chi phí `2 * 2 = 4` và đoạn `[3, 2]` có chi phí `1 * 2 = 2`, đều không vượt 4. Cả mảng có chi phí `2 * 3 = 6`, vượt quá, nên đáp án là 5.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `0 ≤ k ≤ 10¹⁵`

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn, duy trì max/min khi mở rộng: O(n²), quá chậm với n = 10^5.
- **Câu hỏi mở khóa:** khi mở rộng một đoạn, chi phí thay đổi ra sao? Max không giảm, min không tăng, độ dài tăng: **chi phí chỉ có thể tăng**. Hệ quả:
  - Với mỗi đầu phải `right`, các đầu trái hợp lệ tạo thành một khoảng liên tục `[left, right]`.
  - Khi `right` tăng, `left` không bao giờ phải lùi lại.
  - Đó chính là điều kiện để dùng **cửa sổ trượt hai con trỏ**.
- **Vấn đề còn lại:** cần max và min của cửa sổ đang trượt trong O(1). Dùng hai **hàng đợi đơn điệu**: một hàng giữ chỉ số với giá trị giảm dần (đầu hàng là max), một hàng giữ giá trị tăng dần (đầu hàng là min).
- Với mỗi `right`, số đoạn hợp lệ kết thúc tại `right` là `right - left + 1`.
- Chi phí tới khoảng 10^14 và số đoạn có thể vượt 2^31: dùng 64-bit (vẫn chính xác trong `number` của JS vì dưới 2^53).

### Kiến thức cần có trước

- Hàng đợi đơn điệu cho max cửa sổ trượt: [239. Sliding Window Maximum](#p0239).
- Cửa sổ trượt đếm số đoạn con thỏa điều kiện đơn điệu: [713. Subarray Product Less Than K](#p0713).

### Ý tưởng và sơ đồ

Vòng lặp chính:

```mermaid
flowchart TD
    A["Thêm right vào hai hàng đợi<br/>(bỏ các phần tử bị lấn át ở cuối)"] --> Q{"(max - min) · (right - left + 1) > k?"}
    Q -- "Có" --> S["left += 1<br/>bỏ đầu hàng đợi nếu chỉ số < left"] --> Q
    Q -- "Không" --> C["answer += right - left + 1"]
    C --> N["right += 1"] --> A
```

Lần theo `nums = [1, 3, 2]`, `k = 4`:

```mermaid
flowchart LR
    R0["right = 0: cửa sổ [1]<br/>chi phí 0, cộng 1"] --> R1["right = 1: cửa sổ [1, 3]<br/>chi phí 2·2 = 4, cộng 2"]
    R1 --> R2["right = 2: [1, 3, 2] chi phí 6 > 4<br/>left = 1: [3, 2] chi phí 2, cộng 2"]
    R2 --> T(["Tổng 5"])
```

### Các bước giải

1. Hai hàng đợi chỉ số `maxq` (giá trị giảm dần), `minq` (giá trị tăng dần); `left = 0`, `answer = 0`.
2. Với mỗi `right`: bỏ khỏi cuối `maxq` các chỉ số có giá trị `≤ nums[right]`, rồi thêm `right`; làm tương tự với `minq` cho giá trị `≥ nums[right]`.
3. Trong khi `(nums[maxq đầu] - nums[minq đầu]) · (right - left + 1) > k`: tăng `left`, bỏ đầu hàng đợi nào có chỉ số `< left`.
4. Cộng `right - left + 1` vào `answer`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào và ra mỗi hàng đợi một lần, `left` chỉ tiến.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Trước khi dùng cửa sổ trượt, hãy chứng minh tính **đơn điệu**: mở rộng đoạn không bao giờ làm điều kiện từ sai thành đúng.
- Một tích của các đại lượng đơn điệu cùng chiều (hiệu max-min và độ dài) vẫn đơn điệu.
- "Đếm số đoạn con" với cửa sổ: cộng độ dài cửa sổ tại mỗi đầu phải.
- Hàng đợi đơn điệu là công cụ chuẩn để lấy max/min của cửa sổ trong O(1) khấu hao.

### Bài nâng cao gợi ý

- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438): cùng hai hàng đợi max/min, điều kiện chỉ là hiệu.
- [2762. Continuous Subarrays](#p2762): đếm đoạn con có max - min không vượt 2, cùng khung đếm.
- [239. Sliding Window Maximum](#p0239): bài gốc của hàng đợi đơn điệu.
- [713. Subarray Product Less Than K](#p0713): đếm đoạn con bằng cửa sổ trượt với điều kiện tích.

### Bài liên quan (cùng tag)

- [239. Sliding Window Maximum](#p0239) (Array, Monotonic Queue, Queue)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Monotonic Queue, Queue)
- [918. Maximum Sum Circular Subarray](10-quy-hoach-dong.md#p0918) (Array, Monotonic Queue, Queue)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Monotonic Queue, Queue)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438) (Array, Monotonic Queue, Queue)
- [1499. Max Value of Equation](#p1499) (Array, Monotonic Queue, Queue)

---

## <a id="p3859"></a>3859. Count Subarrays With K Distinct Integers

**Độ khó:** Khó · **Tag:** Array, Hash Table, Sliding Window, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-k-distinct-integers/) · [Lời giải 4 ngôn ngữ](../../hard/3859-count-subarrays-with-k-distinct-integers/) · **[▶ Xem hoạt hình](../../hard/3859-count-subarrays-with-k-distinct-integers/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con liên tiếp chứa **đúng** `k` giá trị khác nhau, đồng thời mỗi giá trị trong đó xuất hiện **ít nhất** `m` lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countSubarrays(nums: int[], k: int, m: int) → int`

```text
nums = [1, 2, 1, 2, 2], k = 2, m = 2
→ 2

nums = [3, 1, 2, 4], k = 2, m = 1
→ 3

nums = [5], k = 1, m = 1
→ 1
```

### Giải thích ví dụ

Đoạn `[1, 2, 1, 2]` có hai số 1 và hai số 2, cả mảng `[1, 2, 1, 2, 2]` có hai số 1 và ba số 2, đều đạt. Đoạn cần ít nhất 4 phần tử, và đoạn dài 4 còn lại `[2, 1, 2, 2]` chỉ có một số 1, nên đáp án là 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ k, m ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp `(l, r)` với bộ đếm tần suất: O(n²), quá chậm với n = 10^5.
- **Cố định đầu phải `r`, hỏi tập đầu trái hợp lệ trông như thế nào.** Đây là câu hỏi mở khóa mọi bài đếm mảng con.
- **Điều kiện 1 (đúng k giá trị):** khi `l` tăng, tập giá trị trong `[l, r]` chỉ co lại. Nên các `l` cho đúng `k` giá trị tạo thành một **đoạn** `[L1, L2]`. Hai cửa sổ trượt cổ điển cho ta hai đầu mút: `lo1` = `l` nhỏ nhất có tối đa `k` giá trị (`L1 = lo1`), `lo2` = `l` nhỏ nhất có tối đa `k - 1` giá trị (`L2 = lo2 - 1`). Cả hai chỉ tiến về phải.
- **Quan sát then chốt:** với mọi `l` trong `[L1, L2]`, các tập giá trị lồng nhau và cùng kích thước `k`, nên chúng **là cùng một tập** `V`.
- **Điều kiện 2 (mỗi giá trị ít nhất m lần):** giá trị `v` xuất hiện ít nhất `m` lần trong `[l, r]` khi và chỉ khi `l ≤ key(v)`, với `key(v)` là vị trí lần xuất hiện thứ `m` tính từ cuối (tới `r`), hoặc `-1` nếu chưa đủ `m` lần. Với tập `V` cố định, điều kiện thành `l ≤ C = min key(v)`.
- Vậy số đầu trái hợp lệ là độ dài đoạn `[L1, min(L2, C)]`.
- **Duy trì C:** `key(v)` chỉ đổi khi `v` xuất hiện lại, đúng lúc ta xử lý `r` với `nums[r] = v`; giá trị cũng chỉ vào `V` vào lúc đó. Nên mỗi bước đẩy `(key, giá trị)` vào một min-heap, và khi đọc đỉnh thì bỏ các mục lỗi thời (giá trị đã rời cửa sổ, hoặc key đã cũ). Đây là kỹ thuật **xóa lười**.

### Kiến thức cần có trước

- Cửa sổ trượt "tối đa k giá trị khác nhau" và mẹo đúng k = (tối đa k) trừ (tối đa k - 1), như [992. Subarrays with K Different Integers](#p0992).
- Hàng đợi ưu tiên (heap) và xóa lười.
- Lưu danh sách vị trí của từng giá trị để tra lần xuất hiện thứ `m` từ cuối.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 1, 2, 2]`, `k = 2`, `m = 2`, xét `r = 3` (mảng con kết thúc ở phần tử thứ tư):

```mermaid
flowchart TD
    W["r = 3: lo1 = 0, lo2 = 3<br/>đoạn đúng 2 giá trị: l thuộc [0, 2]"] --> V["Tập V = {1, 2}"]
    V --> K1["key(1): vị trí của 1 là 0, 2<br/>lần thứ 2 từ cuối ở 0"]
    V --> K2["key(2): vị trí của 2 là 1, 3<br/>lần thứ 2 từ cuối ở 1"]
    K1 --> C["C = min(0, 1) = 0"]
    K2 --> C
    C --> R(["l thuộc [0, min(2, 0)]: 1 mảng con [1,2,1,2]"])
```

Mỗi bước của vòng lặp:

```mermaid
flowchart LR
    A["Thêm nums[r] vào hai cửa sổ"] --> B["Co cửa sổ 1 về tối đa k,<br/>cửa sổ 2 về tối đa k-1"]
    B --> H["Đẩy (key, nums[r]) vào heap"]
    H --> Q{"Cửa sổ 1 có đúng k giá trị?"}
    Q -- "Không" --> N["Sang r tiếp theo"]
    Q -- "Có" --> P["Bỏ đỉnh heap lỗi thời<br/>C = key ở đỉnh"]
    P --> S["Cộng max(0, min(lo2-1, C) - lo1 + 1)"]
```

### Các bước giải

1. Với mỗi giá trị lưu danh sách vị trí đã gặp.
2. Với mỗi `r`: thêm `nums[r]` vào cả hai cửa sổ; co cửa sổ 1 đến khi còn tối đa `k` giá trị, cửa sổ 2 đến khi còn tối đa `k - 1`.
3. Đẩy `(key(nums[r]), nums[r])` vào min-heap.
4. Nếu cửa sổ 1 có đúng `k` giá trị: bỏ các đỉnh heap mà giá trị không còn trong cửa sổ 1 hoặc key không còn đúng; `limit = min(lo2 - 1, key đỉnh)`; cộng `max(0, limit - lo1 + 1)`.
5. Trả về tổng (dùng số 64-bit, có thể tới khoảng 5·10^9).

### Độ phức tạp

- **Thời gian:** O(n log n): mỗi bước một lần đẩy heap, mỗi mục bị lấy ra nhiều nhất một lần; hai cửa sổ là tuyến tính.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Bài đếm mảng con: **cố định đầu phải**, mô tả tập đầu trái hợp lệ (thường là một đoạn), rồi cộng độ dài.
- "Đúng k giá trị khác nhau" cho một đoạn đầu trái lấy từ hai cửa sổ "tối đa k" và "tối đa k - 1".
- Điều kiện "mỗi giá trị ít nhất m lần" **không đơn điệu** trên toàn bộ `l`, nhưng lại đơn điệu khi tập giá trị đã cố định. Tìm vùng mà điều kiện trở nên đơn điệu là một kỹ năng quan trọng.
- Heap với xóa lười là cách gọn để duy trì min của một tập có phần tử thay đổi khóa.

### Bài nâng cao gợi ý

- [992. Subarrays with K Different Integers](#p0992): nền tảng "đúng k = tối đa k trừ tối đa k - 1".
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395): điều kiện "mỗi ký tự ít nhất k lần", giải bằng chia để trị hoặc cố định số ký tự khác nhau.
- [2537. Count the Number of Good Subarrays](#p2537): đếm mảng con thỏa điều kiện tần suất bằng cửa sổ trượt.
- [2799. Count Complete Subarrays in an Array](#p2799): đếm mảng con chứa đủ mọi giá trị khác nhau của mảng.

### Bài liên quan (cùng tag)

- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Counting, Hash Table, Sliding Window)
- [992. Subarrays with K Different Integers](#p0992) (Array, Counting, Hash Table, Sliding Window)
- [3679. Minimum Discards to Balance Inventory](#p3679) (Array, Counting, Hash Table, Sliding Window)
- [4109. Count Valid Suffix Sorts II](04-xu-ly-chuoi.md#p4109) (Array, Counting, Hash Table, Sliding Window)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Hash Table)
- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)

---

## <a id="p3969"></a>3969. Valid Subarrays With Matching Sum Digits I

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window, Enumeration, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/) · [Lời giải 4 ngôn ngữ](../../medium/3969-valid-subarrays-with-matching-sum-digits-i/) · **[▶ Xem hoạt hình](../../medium/3969-valid-subarrays-with-matching-sum-digits-i/animation.html)**

### Bài toán hỏi gì

Cho mảng số nguyên dương và một chữ số `x`. Đếm số đoạn con liên tiếp mà tổng của đoạn có chữ số đầu tiên và chữ số cuối cùng đều bằng `x`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countValidSubarrays(nums: int[], x: int) → int`

```text
nums = [1, 100, 1], x = 1
→ 4

nums = [1], x = 2
→ 0

nums = [5], x = 5
→ 1
```

### Giải thích ví dụ

Có bốn đoạn hợp lệ: hai đoạn `[1]` ở hai đầu có tổng 1, cùng `[1, 100]` và `[100, 1]` đều có tổng 101, đầu và cuối đều là chữ số 1. Đoạn `[100]` kết thúc bằng 0, còn cả mảng có tổng 102 kết thúc bằng 2, nên không tính.

### Giới hạn

- `1 ≤ nums.length ≤ 1500`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ x ≤ 9`

### Cách nghĩ

- **Nhìn ràng buộc trước:** n ≤ 1500, nên số đoạn con khoảng n²/2 ≈ 1.1 triệu. Duyệt hết là khả thi, miễn mỗi đoạn được xử lý O(1) (hoặc gần O(1)).
- **Ngây thơ thật sự:** với mỗi đoạn lại cộng từ đầu: O(n³), khoảng 5·10^8 phép, quá chậm.
- **Câu hỏi mở khóa:** tổng của đoạn `[l..r]` có tính lại được từ tổng `[l..r-1]` không? Có: chỉ cộng thêm `nums[r]`. Vậy cố định `l`, kéo `r` sang phải với một **tổng chạy**.
- Chữ số cuối là `sum % 10`, rẻ. Chữ số đầu cần chia 10 nhiều lần (tối đa khoảng 13 lần vì tổng ≤ 1.5·10^12). Kiểm tra chữ số cuối trước làm **bộ lọc**: chỉ khoảng 1/10 số đoạn đi tiếp đến bước tìm chữ số đầu.
- Vì sao không dùng tổng tiền tố + bảng băm như các bài "đếm đoạn có tổng bằng K"? Điều kiện "chữ số đầu bằng x" không phải là đẳng thức đơn giản trên hiệu hai tổng tiền tố, nên mẹo bảng băm không áp dụng trực tiếp. Với n nhỏ, liệt kê là lựa chọn đúng.
- Tổng có thể vượt 2^31, phải dùng số nguyên 64 bit.

### Kiến thức cần có trước

- Liệt kê mọi đoạn con bằng hai vòng lặp với tổng chạy.
- Lấy chữ số đầu/cuối của một số.
- Ước lượng độ phức tạp từ ràng buộc đề bài.

### Ý tưởng và sơ đồ

Với `nums = [1, 100, 1]`, `x = 1`:

```mermaid
flowchart TD
    L0["l = 0"] --> A["r = 0: sum = 1 → hợp lệ"]
    A --> B["r = 1: sum = 101 → hợp lệ"]
    B --> C["r = 2: sum = 102 → đuôi 2, loại"]
    L1["l = 1"] --> D["r = 1: sum = 100 → đuôi 0, loại"]
    D --> E["r = 2: sum = 101 → hợp lệ"]
    L2["l = 2"] --> F["r = 2: sum = 1 → hợp lệ"]
```

Tổng cộng 4 đoạn hợp lệ. Thứ tự kiểm tra cho mỗi đoạn:

```mermaid
flowchart LR
    S["sum mới"] --> Q1{"sum % 10 = x?"}
    Q1 -- "Không" --> SKIP(["Bỏ qua, O(1)"])
    Q1 -- "Có" --> Q2["Chia 10 đến khi còn 1 chữ số"]
    Q2 --> Q3{"Chữ số đầu = x?"}
    Q3 -- "Có" --> CNT(["count += 1"])
    Q3 -- "Không" --> SKIP
```

### Các bước giải

1. Với mỗi `l` từ 0 đến n - 1, đặt `total = 0`.
2. Với mỗi `r` từ `l`, cộng `nums[r]` vào `total`.
3. Nếu `total % 10 == x`, chia `total` (bản sao) cho 10 đến khi nhỏ hơn 10; nếu bằng `x` thì tăng biến đếm.
4. Trả về biến đếm.

### Độ phức tạp

- **Thời gian:** O(n² · d), d ≤ 13, và phần nhân d chỉ áp dụng cho các đoạn qua được bộ lọc chữ số cuối.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc ràng buộc để chọn thuật toán: n ≤ 2000 thường cho phép O(n²).
- Tổng chạy biến O(n³) thành O(n²) khi liệt kê đoạn con.
- Đặt kiểm tra rẻ trước kiểm tra đắt (lọc sớm).
- Tổng của nhiều số lớn cần kiểu 64 bit; trong JS, số thực vẫn chính xác đến 2^53.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): đếm đoạn có tổng bằng K bằng tổng tiền tố + bảng băm, O(n).
- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974): điều kiện theo số dư, dùng được bảng băm trên tổng tiền tố modulo K.
- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523): tương tự nhưng thêm ràng buộc độ dài đoạn.

### Bài liên quan (cùng tag)

- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Prefix Sum, Sliding Window)
- [1248. Count Number of Nice Subarrays](#p1248) (Array, Hash Table, Prefix Sum, Sliding Window)
- [1658. Minimum Operations to Reduce X to Zero](#p1658) (Array, Hash Table, Prefix Sum, Sliding Window)
- [2025. Maximum Number of Ways to Partition an Array](18-mang-cong-don-va-cay-fenwick.md#p2025) (Array, Enumeration, Hash Table, Prefix Sum)
- [2875. Minimum Size Subarray in Infinite Array](#p2875) (Array, Hash Table, Prefix Sum, Sliding Window)
- [3434. Maximum Frequency After Subarray Operation](10-quy-hoach-dong.md#p3434) (Array, Enumeration, Hash Table, Prefix Sum)

---

## <a id="p4032"></a>4032. Longest Subarray With at Most K Distinct Prime Factors

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Sliding Window, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/) · [Lời giải 4 ngôn ngữ](../../medium/4032-longest-subarray-with-at-most-k-distinct-prime-factors/) · **[▶ Xem hoạt hình](../../medium/4032-longest-subarray-with-at-most-k-distinct-prime-factors/animation.html)**

### Bài toán hỏi gì

Tìm độ dài mảng con dài nhất sao cho hợp các thừa số nguyên tố phân biệt của mọi phần tử trong nó có không quá `k` số.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSubarray(nums: int[], k: int) → int`

```text
nums = [7, 6, 10, 12, 11], k = 3
→ 3

nums = [4, 6, 9, 18], k = 4
→ 4

nums = [6, 10, 15], k = 2
→ 1
```

### Giải thích ví dụ

Mảng con `[6, 10, 12]` chỉ dùng các thừa số nguyên tố `2, 3, 5`, vừa đủ 3 số. Kéo dài sang trái thì thêm thừa số 7, sang phải thì thêm thừa số 11, đều thành 4 thừa số, nên độ dài lớn nhất là 3.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `2 ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** xét mọi mảng con và hợp tập thừa số: O(n²), quá chậm với 10^5.
- **Tính đơn điệu:** thêm phần tử chỉ làm tập nguyên tố lớn lên. Nếu một cửa sổ hợp lệ thì mọi cửa sổ con của nó cũng hợp lệ. Đây chính là điều kiện để dùng **cửa sổ trượt** hai con trỏ.
- **Duy trì gì trong cửa sổ?** Với mỗi số nguyên tố, đếm có bao nhiêu phần tử trong cửa sổ chứa nó. Số khóa của bảng đếm chính là số nguyên tố phân biệt. Khi bớt phần tử bên trái, giảm đếm và xóa khóa về 0.
- **Phân tích nhanh:** sàng ước nguyên tố nhỏ nhất (SPF) tới `max(nums)`; mỗi số ≤ 10^5 có nhiều nhất 6 thừa số nguyên tố phân biệt, nên mỗi bước cửa sổ là O(1) thực tế.
- Một phần tử tự nó đã có hơn `k` nguyên tố thì cửa sổ co về rỗng, độ dài 0 ở vị trí đó.

### Kiến thức cần có trước

- Cửa sổ trượt với bảng đếm: [3. Longest Substring Without Repeating Characters](#p0003) Longest Substring Without Repeating Characters, [904. Fruit Into Baskets](#p0904).
- Sàng Eratosthenes và ước nguyên tố nhỏ nhất.
- Thừa số nguyên tố phân biệt: [2521. Distinct Prime Factors of Product of Array](05-toan-va-bit.md#p2521).

### Ý tưởng và sơ đồ

Ví dụ `nums = [7, 6, 10, 12, 11]`, `k = 3`:

```mermaid
flowchart TD
    A["[7]: {7}"] --> B["[7, 6]: {7, 2, 3}"]
    B --> C["thêm 10: {7, 2, 3, 5} quá 3<br/>bỏ 7: {2, 3, 5}, độ dài 2"]
    C --> D["thêm 12: {2, 3, 5}, độ dài 3"]
    D --> E["thêm 11: {2, 3, 5, 11} quá 3<br/>bỏ 6, 10: còn {2, 3, 11}"]
    E --> R(["dài nhất = 3"])
```

```mermaid
flowchart LR
    R1["right tiến:<br/>tăng đếm các nguyên tố của nums[right]"] --> Q{"số khóa > k?"}
    Q -- "Có" --> L1["left tiến:<br/>giảm đếm, xóa khóa về 0"]
    L1 --> Q
    Q -- "Không" --> U["cập nhật độ dài lớn nhất"]
```

### Các bước giải

1. Sàng SPF tới `max(nums)`; lập danh sách nguyên tố phân biệt của từng phần tử.
2. Với mỗi `right`: tăng đếm các nguyên tố của `nums[right]`.
3. Khi số nguyên tố phân biệt vượt `k`: giảm đếm các nguyên tố của `nums[left]`, xóa khóa về 0, tăng `left`.
4. Cập nhật đáp án với `right - left + 1`.

### Độ phức tạp

- **Thời gian:** O(M log log M + n·w), với `M = max(nums)` và `w ≤ 6`.
- **Bộ nhớ:** O(M + n).

### Sau bài này bạn nên biết

- "Ràng buộc chỉ xấu đi khi cửa sổ lớn lên" là dấu hiệu của cửa sổ trượt "nhiều nhất k loại".
- Đếm theo khóa và xóa khóa khi về 0 để kích thước bảng đúng bằng số loại.
- Sàng SPF cho phép phân tích nhiều số trong O(log x) mỗi số.

### Bài nâng cao gợi ý

- [904. Fruit Into Baskets](#p0904): cửa sổ trượt với nhiều nhất 2 loại.
- [992. Subarrays with K Different Integers](#p0992): đếm mảng con có đúng k loại bằng hiệu hai cửa sổ "nhiều nhất".
- [2521. Distinct Prime Factors of Product of Array](05-toan-va-bit.md#p2521): thực hành phân tích thừa số phân biệt.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Hash Table, Math, Number Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Hash Table, Math, Number Theory)
- [1248. Count Number of Nice Subarrays](#p1248) (Array, Hash Table, Math, Sliding Window)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Hash Table, Math, Number Theory)
- [2001. Number of Pairs of Interchangeable Rectangles](01-mang-va-bang-bam.md#p2001) (Array, Hash Table, Math, Number Theory)
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Hash Table, Math, Number Theory)

---

## <a id="p4043"></a>4043. Count Rotations With Exactly K Equal Adjacent Pairs

**Độ khó:** Dễ · **Tag:** String, Sliding Window, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/) · [Lời giải 4 ngôn ngữ](../../easy/4043-count-rotations-with-exactly-k-equal-adjacent-pairs/) · **[▶ Xem hoạt hình](../../easy/4043-count-rotations-with-exactly-k-equal-adjacent-pairs/animation.html)**

### Bài toán hỏi gì

Xét cả `n` phép xoay vòng của một chuỗi. Điểm của một phép xoay là số vị trí mà ký tự bằng ký tự ngay sau nó. Đếm số phép xoay có điểm đúng bằng `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countRotations(s: string, k: int) → int`

```text
s = "aab", k = 1
→ 2

s = "abca", k = 0
→ 1

s = "aa", k = 1
→ 2
```

### Giải thích ví dụ

Ba phép xoay là `aab`, `aba`, `baa`. `aab` và `baa` mỗi chuỗi có đúng một cặp `aa` kề nhau, còn `aba` không có cặp nào. Vậy có 2 phép xoay đạt điểm `k = 1`.

### Giới hạn

- `2 ≤ n = s.length ≤ 100`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `0 ≤ k ≤ n - 1`

### Cách nghĩ

- **Ngây thơ:** dựng từng phép xoay và đếm, O(n²). Với `n ≤ 100` vẫn chạy tốt, nhưng có cách nhìn hay hơn và O(n).
- **Nhìn chuỗi như một vòng tròn:** mọi phép xoay đều là cùng một vòng tròn ký tự, chỉ khác **chỗ cắt**. Trên vòng tròn có `total` cặp kề bằng nhau, kể cả cặp (ký tự cuối, ký tự đầu).
- Phép xoay bắt đầu tại `r` là vòng tròn bị cắt giữa vị trí `r - 1` và `r`. Mọi cặp kề khác vẫn còn nguyên; chỉ cặp bị cắt biến mất. Vậy điểm = `total - [s[r-1] == s[r]]`.
- Đây là mẫu tư duy "đừng mô phỏng từng biến thể, hãy tìm phần chung và phần khác nhau".

### Kiến thức cần có trước

- Chỉ số vòng (modulo `n`).
- Đếm cặp kề bằng nhau trong chuỗi.

### Ý tưởng và sơ đồ

Với `s = "abca"`: vòng tròn có đúng một cặp bằng nhau là (a cuối, a đầu), nên `total = 1`.

```mermaid
flowchart LR
    R0["r = 0: cắt cặp (a, a)<br/>điểm = 1 - 1 = 0"] --> K["k = 0: đếm 1"]
    R1["r = 1: cắt (a, b)<br/>điểm = 1"]
    R2["r = 2: cắt (b, c)<br/>điểm = 1"]
    R3["r = 3: cắt (c, a)<br/>điểm = 1"]
```

Quy trình chung:

```mermaid
flowchart TD
    A["same[i] = 1 nếu s[i] = s[(i+1) mod n]"] --> B["total = tổng same"]
    B --> C["Với mỗi r: điểm = total - same[r-1]"]
    C --> D{"điểm = k?"}
    D -- "Có" --> E["đếm + 1"]
```

### Các bước giải

1. Tính `same[i]` cho mọi `i` theo chỉ số vòng, và `total`.
2. Với mỗi `r` từ 0 tới `n - 1`, điểm là `total - same[(r - 1 + n) % n]`.
3. Đếm các `r` có điểm bằng `k`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho mảng `same` (có thể O(1) nếu tính lại khi cần).

### Sau bài này bạn nên biết

- Các phép xoay là "một vòng tròn, nhiều chỗ cắt": tính đại lượng trên vòng tròn một lần, rồi chỉ điều chỉnh phần bị cắt.
- Cẩn thận chỉ số `r - 1` khi `r = 0`: phải lấy theo modulo.
- Chuỗi toàn một ký tự: mọi phép xoay đều có điểm `n - 1`.

### Bài nâng cao gợi ý

- [796. Rotate String](04-xu-ly-chuoi.md#p0796): nhận diện phép xoay bằng chuỗi nhân đôi.
- [1888. Minimum Number of Flips to Make the Binary String Alternating](#p1888): xét mọi phép xoay bằng cửa sổ trượt trên chuỗi nhân đôi.
- [2134. Minimum Swaps to Group All 1's Together II](#p2134): bài toán trên mảng vòng với cửa sổ trượt.

### Bài liên quan (cùng tag)

- [3445. Maximum Difference Between Even and Odd Frequency II](#p3445) (Enumeration, Sliding Window, String)
- [3. Longest Substring Without Repeating Characters](#p0003) (Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Sliding Window, String)

---

## <a id="p4044"></a>4044. Count Good Cyclic Rotations

**Độ khó:** Trung bình · **Tag:** Array, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-good-cyclic-rotations/) · [Lời giải 4 ngôn ngữ](../../medium/4044-count-good-cyclic-rotations/) · **[▶ Xem hoạt hình](../../medium/4044-count-good-cyclic-rotations/animation.html)**

### Bài toán hỏi gì

Cho mảng độ dài chẵn `n`. Đếm số phép xoay vòng mà tổng nửa đầu **lớn hơn hẳn** tổng nửa sau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countGoodRotations(nums: int[]) → int`

```text
nums = [1, 2, 3, 4, 5, 6]
→ 3

nums = [1, 2, 1, 2]
→ 0

nums = [1, 1]
→ 0
```

### Giải thích ví dụ

Tổng cả mảng là 21, nên nửa đầu phải có tổng từ 11 trở lên. Sáu phép xoay có nửa đầu là `1+2+3 = 6`, `2+3+4 = 9`, `3+4+5 = 12`, `4+5+6 = 15`, `5+6+1 = 12`, `6+1+2 = 9`; có 3 phép thỏa mãn.

### Giới hạn

- `2 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `n` là số chẵn

### Cách nghĩ

- **Ngây thơ:** với mỗi phép xoay, cộng lại hai nửa: O(n) mỗi phép, tổng O(n²) = 10^10 khi `n = 10^5`. Quá chậm.
- **Một tổng là đủ:** nửa sau = `total - nửa đầu`. Điều kiện `nửa đầu > total - nửa đầu` tương đương `2 · nửa đầu > total`. Chỉ cần theo dõi tổng nửa đầu.
- **Nửa đầu của phép xoay bắt đầu tại `r`** là `n/2` phần tử liên tiếp trên vòng tròn từ `r`. Khi `r` tăng 1, cửa sổ trượt một bước: thêm phần tử `(r + n/2) mod n`, bỏ phần tử `r`. Đây là **cửa sổ trượt cố định độ dài** trên mảng vòng.
- Tổng lên tới 10^14, cần số nguyên 64 bit (C# `long`; double của JavaScript vẫn chính xác vì nhỏ hơn 2^53).

### Kiến thức cần có trước

- Cửa sổ trượt độ dài cố định.
- Chỉ số vòng bằng modulo (hoặc nhân đôi mảng).
- Biến đổi bất đẳng thức để bớt đại lượng phải theo dõi.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 4, 5, 6]`, `total = 21`, cửa sổ dài 3:

```mermaid
flowchart LR
    A["r = 0: 1+2+3 = 6<br/>12 > 21? không"] --> B["r = 1: 9<br/>18 > 21? không"]
    B --> C["r = 2: 12<br/>24 > 21: tốt"]
    C --> D["r = 3: 15: tốt"]
    D --> E["r = 4: 12: tốt"]
    E --> F["r = 5: 9: không"]
    F --> R(["3 phép xoay tốt"])
```

Một bước trượt:

```mermaid
flowchart TD
    W["window = tổng nums[r .. r + n/2 - 1] (vòng)"] --> C{"2 · window > total?"}
    C -- "Có" --> G["good + 1"]
    C -- "Không" --> S["giữ nguyên"]
    G --> M["window += nums[(r + n/2) mod n] - nums[r]"]
    S --> M
    M --> W
```

### Các bước giải

1. Tính `total` và `window` = tổng `n/2` phần tử đầu.
2. Với `r` từ 0 tới `n - 1`: nếu `2 · window > total` thì tăng `good`; rồi trượt cửa sổ.
3. Trả về `good`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- So sánh hai phần bù nhau của một tổng cố định chỉ cần một phần: `A > total - A` ⇔ `2A > total`.
- Mảng vòng + đoạn liên tiếp độ dài cố định ⇒ cửa sổ trượt với chỉ số modulo.
- Để ý dấu "lớn hơn hẳn": trường hợp bằng nhau không được đếm.

### Bài nâng cao gợi ý

- [1423. Maximum Points You Can Obtain from Cards](#p1423): lấy hai đầu mảng, đổi góc nhìn thành cửa sổ ở giữa.
- [918. Maximum Sum Circular Subarray](10-quy-hoach-dong.md#p0918): mảng vòng và phần bù của tổng.
- [396. Rotate Function](05-toan-va-bit.md#p0396): tính đại lượng cho mọi phép xoay bằng công thức truy hồi O(1) mỗi bước.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](#p0209) (Array, Prefix Sum, Sliding Window)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](#p0689) (Array, Prefix Sum, Sliding Window)
- [713. Subarray Product Less Than K](#p0713) (Array, Prefix Sum, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](#p0862) (Array, Prefix Sum, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Prefix Sum, Sliding Window)
- [995. Minimum Number of K Consecutive Bit Flips](#p0995) (Array, Prefix Sum, Sliding Window)

---

## <a id="p4067"></a>4067. Longest Subarray With Restricted Pair Sums

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/) · [Lời giải 4 ngôn ngữ](../../medium/4067-longest-subarray-with-restricted-pair-sums/) · **[▶ Xem hoạt hình](../../medium/4067-longest-subarray-with-restricted-pair-sums/animation.html)**

### Bài toán hỏi gì

Một mảng con là tốt nếu không có phần tử nào trong nó bằng tổng của hai phần tử khác (ở hai vị trí khác nhau) cũng trong mảng con đó. Tìm độ dài lớn nhất của mảng con tốt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSubarray(nums: int[]) → int`

```text
nums = [2, 3, 5, 3, 2, 1]
→ 3

nums = [3, 4, 5, 6]
→ 4

nums = [1]
→ 1
```

### Giải thích ví dụ

Mảng con `[3, 5, 3]` là tốt: các tổng hai phần tử là `8, 6, 8`, không trùng phần tử nào. Mọi mảng con dài 4 đều chứa cả `2`, `3` và `5`, mà `2 + 3 = 5`, nên không tốt. Vậy đáp án là 3.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ 500`

### Cách nghĩ

- **Ngây thơ:** với mỗi mảng con, kiểm tra mọi bộ ba: O(n^2 · n^3), hoàn toàn không khả thi.
- **Tính đơn điệu:** nếu một mảng con tốt thì mọi mảng con nhỏ hơn của nó cũng tốt (bỏ phần tử không tạo ra bộ ba mới). Đây là dấu hiệu của **cửa sổ trượt**: mở rộng phải, khi xấu thì thu hẹp trái.
- **Khó khăn:** cần biết *ngay lập tức* cửa sổ có xấu không, kể cả sau khi bỏ phần tử bên trái.
- **Câu hỏi mở khóa:** giá trị chỉ từ 1 tới 500. Một bộ ba xấu thực chất là phát biểu về **giá trị**: có `a ≤ b` sao cho cửa sổ chứa `a`, `b` (hai bản sao nếu `a == b`) và cả `a + b`. Vì mọi giá trị dương, `a + b` lớn hơn cả `a` lẫn `b`, nên ba vị trí tự động khác nhau.
- **Đếm tăng dần:** giữ `bad` = số cặp giá trị `(a, b)` đang "thành hiện thực" trong cửa sổ. Khi số lượng của một giá trị `v` thay đổi, chỉ những cặp nhắc tới `v` mới đổi trạng thái: `v` là một số hạng (cặp `(a, v)`) hoặc `v` là tổng (cặp `(a, v - a)`). Trừ đóng góp của chúng trước khi đổi, cộng lại sau khi đổi: O(500) mỗi lần.

### Kiến thức cần có trước

- Cửa sổ trượt với điều kiện đơn điệu ([3. Longest Substring Without Repeating Characters](#p0003), [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](#p1438)).
- Mảng đếm khi miền giá trị nhỏ.
- Kỹ thuật "trừ đóng góp cũ, cộng đóng góp mới" khi cập nhật một bộ đếm tổng hợp.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, 5, 3, 2, 1]`:

```mermaid
flowchart LR
    W1["[2, 3]<br/>bad = 0"] --> W2["thêm 5: [2, 3, 5]<br/>2 + 3 = 5, bad = 1"]
    W2 --> W3["bỏ 2: [3, 5]<br/>bad = 0"]
    W3 --> W4["thêm 3: [3, 5, 3]<br/>bad = 0, dài 3"]
    W4 --> W5["thêm 2: 2 + 3 = 5<br/>thu hẹp tới [3, 2]"]
```

Cập nhật khi số lượng của `v` thay đổi:

```mermaid
flowchart TD
    A["bad -= số cặp xấu chứa v"] --> B["cnt[v] += delta"]
    B --> C["bad += số cặp xấu chứa v"]
    C --> D{"bad > 0?"}
    D -- "Có" --> E["bỏ nums[left], left += 1"]
    E --> D
    D -- "Không" --> F["best = max(best, độ dài cửa sổ)"]
```

### Các bước giải

1. `cnt[v]` đếm giá trị trong cửa sổ, `bad` đếm cặp giá trị xấu đang thành hiện thực.
2. Hàm cập nhật `v`: `bad -= touching(v)`, đổi `cnt[v]`, `bad += touching(v)`, trong đó `touching(v)` đếm các cặp `(a, v)` có `a + v ≤ max` và các cặp `(a, v - a)` đang xấu.
3. Với mỗi đầu phải, thêm `nums[right]`; khi `bad > 0` thì bỏ `nums[left]` và tăng `left`.
4. Cập nhật độ dài lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n · V) với `V = max(nums) ≤ 500`: mỗi phần tử vào và ra cửa sổ một lần.
- **Bộ nhớ:** O(V).

### Sau bài này bạn nên biết

- Điều kiện "tồn tại bộ ba thỏa X" trên một cửa sổ có thể được duy trì bằng **số lượng chứng cứ** thay vì kiểm tra lại từ đầu.
- Khi miền giá trị nhỏ, chuyển bài toán về giá trị (không phải chỉ số) giúp bỏ qua chuyện vị trí trùng nhau.
- Trường hợp `a == b` cần hai bản sao: đừng quên.

### Bài nâng cao gợi ý

- [2401. Longest Nice Subarray](#p2401): cửa sổ trượt với điều kiện trên mọi cặp phần tử.
- [2367. Number of Arithmetic Triplets](01-mang-va-bang-bam.md#p2367): đếm bộ ba theo giá trị bằng tập hợp.
- [15. 3Sum](02-hai-con-tro.md#p0015): tìm bộ ba có tổng cho trước, nền tảng cho bài toán `a + b = c`.
- [2958. Length of Longest Subarray With at Most K Frequency](#p2958): cửa sổ trượt dài nhất với bộ đếm tần suất.

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](01-mang-va-bang-bam.md#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](#p0930) (Array, Hash Table, Sliding Window)
