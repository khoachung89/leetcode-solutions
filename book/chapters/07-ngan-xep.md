# Chương 7. Ngăn xếp và ngăn xếp đơn điệu

Ngăn xếp (stack) là cấu trúc "vào sau, ra trước" (LIFO): chỉ thao tác ở **đỉnh**, gồm đẩy vào (push), lấy ra (pop) và xem đỉnh (peek), mỗi thao tác O(1). Nghe đơn giản, nhưng ngăn xếp là câu trả lời tự nhiên cho mọi bài toán mà **thứ việc mở ra gần nhất phải được đóng lại trước**: dấu ngoặc lồng nhau, thư mục cha/con, lời gọi hàm, biểu thức.

Biến thể quan trọng thứ hai là **ngăn xếp đơn điệu** (monotonic stack): ngăn xếp mà các phần tử luôn tăng (hoặc luôn giảm) từ đáy lên đỉnh. Nó trả lời câu hỏi "phần tử gần nhất bên trái/phải lớn hơn hoặc nhỏ hơn tôi là ai?" cho **mọi** phần tử chỉ trong một lượt.

## Kiến thức nền

- **Trong code:** Python dùng `list` với `append`/`pop`/`[-1]`; JS/TS dùng mảng với `push`/`pop`/`at(-1)`; C# dùng `Stack<T>` với `Push`/`Pop`/`Peek`.
- **Lưu giá trị hay lưu chỉ số?** Lưu **chỉ số** khi cần tính độ dài, khoảng cách hay chiều rộng; giá trị luôn lấy lại được từ chỉ số.
- **Phân tích khấu hao:** dù có vòng `while` lồng trong vòng `for`, mỗi phần tử được đẩy vào và lấy ra tối đa một lần, nên tổng chi phí vẫn là O(n).
- **Lính canh (sentinel):** đặt sẵn một phần tử giả ở đáy ngăn xếp (như chỉ số `-1`) hoặc thêm một phần tử giả ở cuối dãy (như cột cao 0) để không phải xử lý riêng ngăn xếp rỗng hay phần dư cuối cùng.

## Các mẫu tư duy thường gặp

1. **Ghép cặp mở/đóng:** gặp ký hiệu mở thì đẩy vào, gặp ký hiệu đóng thì đỉnh phải là đối tác của nó. Dùng cho dấu ngoặc, thẻ HTML, khối lệnh.
2. **Ngăn xếp chỉ số để đo độ dài:** đỉnh ngăn xếp cho biết "điểm bắt đầu" của đoạn hợp lệ đang xét, nên độ dài là `i - đỉnh`.
3. **Mô phỏng đi vào / đi ra:** đường dẫn thư mục, lịch sử duyệt web, thao tác hoàn tác: tiến một cấp là push, lùi một cấp là pop. Nội dung ngăn xếp chính là trạng thái hiện tại.
4. **Ngăn xếp đơn điệu:** giữ ngăn xếp tăng (hoặc giảm); khi phần tử mới phá vỡ thứ tự, các phần tử bị lấy ra vừa **tìm thấy biên phải** của chúng, và phần tử nằm ngay dưới là **biên trái**.
5. **Đưa bài 2D về nhiều bài 1D:** cố định một hàng làm "đáy", tích lũy chiều cao theo cột, rồi giải bài 1D bằng ngăn xếp đơn điệu cho từng hàng.

```mermaid
flowchart TD
    P["Bài toán có cấu trúc lồng nhau<br/>hoặc hỏi về phần tử gần nhất?"] --> Q1{"Có cặp mở/đóng<br/>phải khớp nhau?"}
    Q1 -- "Có, chỉ cần đúng/sai" --> M1["Ngăn xếp ký hiệu mở"]
    Q1 -- "Có, cần độ dài đoạn hợp lệ" --> M2["Ngăn xếp chỉ số + lính canh"]
    Q1 -- "Không" --> Q2{"Có thao tác tiến/lùi một cấp<br/>trên một trạng thái?"}
    Q2 -- "Có" --> M3["Mô phỏng bằng ngăn xếp:<br/>tiến = push, lùi = pop"]
    Q2 -- "Không" --> Q3{"Với mỗi phần tử, cần phần tử<br/>gần nhất lớn hơn / nhỏ hơn?"}
    Q3 -- "Có" --> M4["Ngăn xếp đơn điệu"]
    Q3 -- "Không" --> Q4{"Lưới 2D, tìm hình chữ nhật?"}
    Q4 -- "Có" --> M5["Mỗi hàng thành một histogram,<br/>rồi dùng ngăn xếp đơn điệu"]
    Q4 -- "Không" --> O["Xem các chương khác"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 20 | [Valid Parentheses](#p0020) · [▶ Hoạt hình](../../easy/0020-valid-parentheses/animation.html) | Dễ | Stack of open brackets, matched against each closer |
| 32 | [Longest Valid Parentheses](#p0032) · [▶ Hoạt hình](../../hard/0032-longest-valid-parentheses/animation.html) | Khó | Stack of indices with a sentinel marking the last unmatched position |
| 71 | [Simplify Path](#p0071) · [▶ Hoạt hình](../../medium/0071-simplify-path/animation.html) | Trung bình | Split on slashes and keep a stack of directory names |
| 84 | [Largest Rectangle in Histogram](#p0084) · [▶ Hoạt hình](../../hard/0084-largest-rectangle-in-histogram/animation.html) | Khó | Increasing monotonic stack; each popped bar's width runs between its smaller neighbours |
| 85 | [Maximal Rectangle](#p0085) · [▶ Hoạt hình](../../hard/0085-maximal-rectangle/animation.html) | Khó | Row-by-row column heights, then largest rectangle in a histogram per row |
| 150 | [Evaluate Reverse Polish Notation](#p0150) · [▶ Hoạt hình](../../medium/0150-evaluate-reverse-polish-notation/animation.html) | Trung bình | Operand stack: pop two on each operator |
| 224 | [Basic Calculator](#p0224) · [▶ Hoạt hình](../../hard/0224-basic-calculator/animation.html) | Khó | Running sum with a stack saving (result, sign) at each parenthesis |
| 227 | [Basic Calculator II](#p0227) · [▶ Hoạt hình](../../medium/0227-basic-calculator-ii/animation.html) | Trung bình | One pass keeping the pending term instead of a stack |
| 316 | [Remove Duplicate Letters](#p0316) · [▶ Hoạt hình](../../medium/0316-remove-duplicate-letters/animation.html) | Trung bình | Greedy monotonic stack using each letter's last occurrence |
| 385 | [Mini Parser](#p0385) · [▶ Hoạt hình](../../medium/0385-mini-parser/animation.html) | Trung bình | Stack of open lists while scanning the string |
| 388 | [Longest Absolute File Path](#p0388) · [▶ Hoạt hình](../../medium/0388-longest-absolute-file-path/animation.html) | Trung bình | Stack of path lengths indexed by depth |
| 394 | [Decode String](#p0394) · [▶ Hoạt hình](../../medium/0394-decode-string/animation.html) | Trung bình | Stack of (prefix, count) frames |
| 402 | [Remove K Digits](#p0402) · [▶ Hoạt hình](../../medium/0402-remove-k-digits/animation.html) | Trung bình | Greedy monotonic increasing stack |
| 456 | [132 Pattern](#p0456) · [▶ Hoạt hình](../../medium/0456-132-pattern/animation.html) | Trung bình | Monotonic stack from the right |
| 496 | [Next Greater Element I](#p0496) · [▶ Hoạt hình](../../easy/0496-next-greater-element-i/animation.html) | Dễ | Monotonic stack plus hash map |
| 503 | [Next Greater Element II](#p0503) · [▶ Hoạt hình](../../medium/0503-next-greater-element-ii/animation.html) | Trung bình | Monotonic stack over two passes of the circular array |
| 636 | [Exclusive Time of Functions](#p0636) · [▶ Hoạt hình](../../medium/0636-exclusive-time-of-functions/animation.html) | Trung bình | Call stack simulation with a running timestamp |
| 678 | [Valid Parenthesis String](#p0678) · [▶ Hoạt hình](../../medium/0678-valid-parenthesis-string/animation.html) | Trung bình | Greedy: track the range [lo, hi] of possible open-bracket counts |
| 682 | [Baseball Game](#p0682) · [▶ Hoạt hình](../../easy/0682-baseball-game/animation.html) | Dễ | Simulate the record with a stack of scores |
| 735 | [Asteroid Collision](#p0735) · [▶ Hoạt hình](../../medium/0735-asteroid-collision/animation.html) | Trung bình | Stack simulation |
| 739 | [Daily Temperatures](#p0739) · [▶ Hoạt hình](../../medium/0739-daily-temperatures/animation.html) | Trung bình | Monotonic decreasing stack of indices |
| 768 | [Max Chunks To Make Sorted II](#p0768) · [▶ Hoạt hình](../../hard/0768-max-chunks-to-make-sorted-ii/animation.html) | Khó | Monotonic stack of chunk maxima |
| 769 | [Max Chunks To Make Sorted](#p0769) · [▶ Hoạt hình](../../medium/0769-max-chunks-to-make-sorted/animation.html) | Trung bình | Prefix maximum equals index |
| 853 | [Car Fleet](#p0853) · [▶ Hoạt hình](../../medium/0853-car-fleet/animation.html) | Trung bình | Sort by position from the target back, count strictly slower arrival times |
| 901 | [Online Stock Span](#p0901) · [▶ Hoạt hình](../../medium/0901-online-stock-span/animation.html) | Trung bình | Monotonic decreasing stack of (price, span) pairs |
| 907 | [Sum of Subarray Minimums](#p0907) · [▶ Hoạt hình](../../medium/0907-sum-of-subarray-minimums/animation.html) | Trung bình | Monotonic stack: count subarrays where each element is the minimum |
| 921 | [Minimum Add to Make Parentheses Valid](#p0921) · [▶ Hoạt hình](../../medium/0921-minimum-add-to-make-parentheses-valid/animation.html) | Trung bình | Greedy balance counter |
| 946 | [Validate Stack Sequences](#p0946) · [▶ Hoạt hình](../../medium/0946-validate-stack-sequences/animation.html) | Trung bình | Stack simulation with greedy pops |
| 962 | [Maximum Width Ramp](#p0962) · [▶ Hoạt hình](../../medium/0962-maximum-width-ramp/animation.html) | Trung bình | Decreasing stack of start candidates, scan ends from the right |
| 1003 | [Check If Word Is Valid After Substitutions](#p1003) · [▶ Hoạt hình](../../medium/1003-check-if-word-is-valid-after-substitutions/animation.html) | Trung bình | Stack that removes each completed "abc" |
| 1019 | [Next Greater Node In Linked List](#p1019) · [▶ Hoạt hình](../../medium/1019-next-greater-node-in-linked-list/animation.html) | Trung bình | Copy to array, then a decreasing monotonic stack of indices |
| 1021 | [Remove Outermost Parentheses](#p1021) · [▶ Hoạt hình](../../easy/1021-remove-outermost-parentheses/animation.html) | Dễ | Depth counter instead of a stack |
| 1047 | [Remove All Adjacent Duplicates In String](#p1047) · [▶ Hoạt hình](../../easy/1047-remove-all-adjacent-duplicates-in-string/animation.html) | Dễ | Stack of kept characters |
| 1081 | [Smallest Subsequence of Distinct Characters](#p1081) · [▶ Hoạt hình](../../medium/1081-smallest-subsequence-of-distinct-characters/animation.html) | Trung bình | Greedy monotonic stack with last-occurrence indexes |
| 1106 | [Parsing A Boolean Expression](#p1106) · [▶ Hoạt hình](../../hard/1106-parsing-a-boolean-expression/animation.html) | Khó | Stack: reduce each group when its ')' arrives |
| 1111 | [Maximum Nesting Depth of Two Valid Parentheses Strings](#p1111) · [▶ Hoạt hình](../../medium/1111-maximum-nesting-depth-of-two-valid-parentheses-strings/animation.html) | Trung bình | Split by parity of nesting level |
| 1130 | [Minimum Cost Tree From Leaf Values](#p1130) · [▶ Hoạt hình](../../medium/1130-minimum-cost-tree-from-leaf-values/animation.html) | Trung bình | Greedy: remove the smallest leaf first, with a decreasing monotonic stack |
| 1190 | [Reverse Substrings Between Each Pair of Parentheses](#p1190) · [▶ Hoạt hình](../../medium/1190-reverse-substrings-between-each-pair-of-parentheses/animation.html) | Trung bình | Stack-matched pairs, then a wormhole walk that flips direction |
| 1209 | [Remove All Adjacent Duplicates in String II](#p1209) · [▶ Hoạt hình](../../medium/1209-remove-all-adjacent-duplicates-in-string-ii/animation.html) | Trung bình | Stack of (character, run length) pairs |
| 1249 | [Minimum Remove to Make Valid Parentheses](#p1249) · [▶ Hoạt hình](../../medium/1249-minimum-remove-to-make-valid-parentheses/animation.html) | Trung bình | Stack of open-bracket indexes, drop unmatched brackets |
| 1381 | [Design a Stack With Increment Operation](#p1381) · [▶ Hoạt hình](../../medium/1381-design-a-stack-with-increment-operation/animation.html) | Trung bình | Lazy increments on an array stack |
| 1441 | [Build an Array With Stack Operations](#p1441) · [▶ Hoạt hình](../../medium/1441-build-an-array-with-stack-operations/animation.html) | Trung bình | Simulation: push every number up to the last target, pop the unwanted ones |
| 1475 | [Final Prices With a Special Discount in a Shop](#p1475) · [▶ Hoạt hình](../../easy/1475-final-prices-with-a-special-discount-in-a-shop/animation.html) | Dễ | Monotonic stack of indexes waiting for a discount |
| 1504 | [Count Submatrices With All Ones](#p1504) · [▶ Hoạt hình](../../medium/1504-count-submatrices-with-all-ones/animation.html) | Trung bình | Column heights per row plus a monotonic stack counting submatrices per bottom-right corner |
| 1673 | [Find the Most Competitive Subsequence](#p1673) · [▶ Hoạt hình](../../medium/1673-find-the-most-competitive-subsequence/animation.html) | Trung bình | Monotonic increasing stack with a length budget |
| 1696 | [Jump Game VI](#p1696) · [▶ Hoạt hình](../../medium/1696-jump-game-vi/animation.html) | Trung bình | DP with a monotonic deque over the last k states |
| 1776 | [Car Fleet II](#p1776) · [▶ Hoạt hình](../../hard/1776-car-fleet-ii/animation.html) | Khó | Monotonic stack from the front car backwards |
| 1856 | [Maximum Subarray Min-Product](#p1856) · [▶ Hoạt hình](../../medium/1856-maximum-subarray-min-product/animation.html) | Trung bình | Monotonic stack with prefix sums |
| 1896 | [Minimum Cost to Change the Final Value of Expression](#p1896) · [▶ Hoạt hình](../../hard/1896-minimum-cost-to-change-the-final-value-of-expression/animation.html) | Khó | Stack evaluation of (value, flip cost) pairs |
| 1910 | [Remove All Occurrences of a Substring](#p1910) · [▶ Hoạt hình](../../medium/1910-remove-all-occurrences-of-a-substring/animation.html) | Trung bình | Stack of characters, pop when the top spells the pattern |
| 1944 | [Number of Visible People in a Queue](#p1944) · [▶ Hoạt hình](../../hard/1944-number-of-visible-people-in-a-queue/animation.html) | Khó | Monotonic decreasing stack scanned from the right |
| 1963 | [Minimum Number of Swaps to Make the String Balanced](#p1963) · [▶ Hoạt hình](../../medium/1963-minimum-number-of-swaps-to-make-the-string-balanced/animation.html) | Trung bình | Greedy bracket matching: count unmatched closers |
| 2104 | [Sum of Subarray Ranges](#p2104) · [▶ Hoạt hình](../../medium/2104-sum-of-subarray-ranges/animation.html) | Trung bình | Monotonic stack: contribution of each element as max and as min |
| 2116 | [Check if a Parentheses String Can Be Valid](#p2116) · [▶ Hoạt hình](../../medium/2116-check-if-a-parentheses-string-can-be-valid/animation.html) | Trung bình | Two greedy balance scans (left and right) |
| 2197 | [Replace Non-Coprime Numbers in Array](#p2197) · [▶ Hoạt hình](../../hard/2197-replace-non-coprime-numbers-in-array/animation.html) | Khó | Stack merging with gcd/lcm |
| 2211 | [Count Collisions on a Road](#p2211) · [▶ Hoạt hình](../../medium/2211-count-collisions-on-a-road/animation.html) | Trung bình | Trim escaping cars at both ends, count the remaining movers |
| 2281 | [Sum of Total Strength of Wizards](#p2281) · [▶ Hoạt hình](../../hard/2281-sum-of-total-strength-of-wizards/animation.html) | Khó | Monotonic stack for each minimum's range plus prefix sums of prefix sums |
| 2289 | [Steps to Make Array Non-decreasing](#p2289) · [▶ Hoạt hình](../../medium/2289-steps-to-make-array-non-decreasing/animation.html) | Trung bình | Monotonic stack storing the step each value is removed |
| 2334 | [Subarray With Elements Greater Than Varying Threshold](#p2334) · [▶ Hoạt hình](../../hard/2334-subarray-with-elements-greater-than-varying-threshold/animation.html) | Khó | Monotonic stack: widest window per minimum |
| 2375 | [Construct Smallest Number From DI String](#p2375) · [▶ Hoạt hình](../../medium/2375-construct-smallest-number-from-di-string/animation.html) | Trung bình | Greedy: write 1..n+1 in order and reverse each run under a 'D' block (stack) |
| 2434 | [Using a Robot to Print the Lexicographically Smallest String](#p2434) · [▶ Hoạt hình](../../medium/2434-using-a-robot-to-print-the-lexicographically-smallest-string/animation.html) | Trung bình | Greedy stack with suffix minimums |
| 2454 | [Next Greater Element IV](#p2454) · [▶ Hoạt hình](../../hard/2454-next-greater-element-iv/animation.html) | Khó | Two monotonic stacks (waiting for first and second greater) |
| 2696 | [Minimum String Length After Removing Substrings](#p2696) · [▶ Hoạt hình](../../easy/2696-minimum-string-length-after-removing-substrings/animation.html) | Dễ | Stack cancels matching pairs |
| 2736 | [Maximum Sum Queries](#p2736) · [▶ Hoạt hình](../../hard/2736-maximum-sum-queries/animation.html) | Khó | Offline queries sorted by x with a monotonic stack and binary search |
| 2751 | [Robot Collisions](#p2751) · [▶ Hoạt hình](../../hard/2751-robot-collisions/animation.html) | Khó | Sort by position, stack of right-moving robots |
| 2818 | [Apply Operations to Maximize Score](#p2818) · [▶ Hoạt hình](../../hard/2818-apply-operations-to-maximize-score/animation.html) | Khó | Prime-factor sieve, monotonic stack for subarray counts, greedy by value with fast power |
| 2865 | [Beautiful Towers I](#p2865) · [▶ Hoạt hình](../../medium/2865-beautiful-towers-i/animation.html) | Trung bình | Try every peak, spread running minimums outward |
| 2866 | [Beautiful Towers II](#p2866) · [▶ Hoạt hình](../../medium/2866-beautiful-towers-ii/animation.html) | Trung bình | Monotonic stack for prefix and suffix mountain sums |
| 2940 | [Find Building Where Alice and Bob Can Meet](#p2940) · [▶ Hoạt hình](../../hard/2940-find-building-where-alice-and-bob-can-meet/animation.html) | Khó | Offline queries, right-to-left monotonic stack with binary search |
| 2945 | [Find Maximum Non-decreasing Array Length](#p2945) · [▶ Hoạt hình](../../hard/2945-find-maximum-non-decreasing-array-length/animation.html) | Khó | Prefix-sum DP with a monotonic queue of split points |
| 3113 | [Find the Number of Subarrays Where Boundary Elements Are Maximum](#p3113) · [▶ Hoạt hình](../../hard/3113-find-the-number-of-subarrays-where-boundary-elements-are-maximum/animation.html) | Khó | Monotonic decreasing stack with counts of equal values |
| 3170 | [Lexicographically Minimum String After Removing Stars](#p3170) · [▶ Hoạt hình](../../medium/3170-lexicographically-minimum-string-after-removing-stars/animation.html) | Trung bình | Greedy with one stack of positions per letter |
| 3229 | [Minimum Operations to Make Array Equal to Target](#p3229) · [▶ Hoạt hình](../../hard/3229-minimum-operations-to-make-array-equal-to-target/animation.html) | Khó | Greedy on the difference array (rising edges) |
| 3412 | [Find Mirror Score of a String](#p3412) · [▶ Hoạt hình](../../medium/3412-find-mirror-score-of-a-string/animation.html) | Trung bình | One stack of unmarked indexes per letter |
| 3420 | [Count Non-Decreasing Subarrays After K Operations](#p3420) · [▶ Hoạt hình](../../hard/3420-count-non-decreasing-subarrays-after-k-operations/animation.html) | Khó | Two pointers with a deque of prefix-maximum blocks |
| 3430 | [Maximum and Minimum Sums of at Most Size K Subarrays](#p3430) · [▶ Hoạt hình](../../hard/3430-maximum-and-minimum-sums-of-at-most-size-k-subarrays/animation.html) | Khó | Monotonic stack contribution with a length cap |
| 3523 | [Make Array Non-decreasing](#p3523) · [▶ Hoạt hình](../../medium/3523-make-array-non-decreasing/animation.html) | Trung bình | Greedy: count prefix-maximum elements |
| 3542 | [Minimum Operations to Convert All Elements to Zero](#p3542) · [▶ Hoạt hình](../../medium/3542-minimum-operations-to-convert-all-elements-to-zero/animation.html) | Trung bình | Monotonic stack |
| 3561 | [Resulting String After Adjacent Removals](#p3561) · [▶ Hoạt hình](../../medium/3561-resulting-string-after-adjacent-removals/animation.html) | Trung bình | Stack cancellation |
| 3676 | [Count Bowl Subarrays](#p3676) · [▶ Hoạt hình](../../medium/3676-count-bowl-subarrays/animation.html) | Trung bình | Monotonic decreasing stack (pairs that see each other) |
| 3703 | [Remove K-Balanced Substrings](#p3703) · [▶ Hoạt hình](../../medium/3703-remove-k-balanced-substrings/animation.html) | Trung bình | Stack of character runs |
| 3746 | [Minimum String Length After Balanced Removals](#p3746) · [▶ Hoạt hình](../../medium/3746-minimum-string-length-after-balanced-removals/animation.html) | Trung bình | Counting: balanced removals cancel a/b pairs |
| 3834 | [Merge Adjacent Equal Elements](#p3834) · [▶ Hoạt hình](../../medium/3834-merge-adjacent-equal-elements/animation.html) | Trung bình | Stack that merges the top pair while equal |
| 3878 | [Count Good Subarrays](#p3878) · [▶ Hoạt hình](../../hard/3878-count-good-subarrays/animation.html) | Khó | Contribution counting with per-bit nearest blockers |
| 4045 | [Count Robot Groups](#p4045) · [▶ Hoạt hình](../../medium/4045-count-robot-groups/animation.html) | Trung bình | Right-to-left monotonic stack with exact catch-up times |
| 4054 | [Count Shadow Pairs I](#p4054) · [▶ Hoạt hình](../../medium/4054-count-shadow-pairs-i/animation.html) | Trung bình | Next smaller element with a monotonic stack |
| 4103 | [Remove Elements by Type and Color](#p4103) · [▶ Hoạt hình](../../medium/4103-remove-elements-by-type-and-color/animation.html) | Trung bình | Stack of runs (confluent removal) |
| 4151 | [Sum of Subarray Extremum Ratios IV](#p4151) · [▶ Hoạt hình](../../hard/4151-sum-of-subarray-extremum-ratios-iv/animation.html) | Khó | Min contribution, harmonic thresholds, offline DSU |

---

## <a id="p0020"></a>20. Valid Parentheses

**Độ khó:** Dễ · **Tag:** String, Stack, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-parentheses/) · [Lời giải 4 ngôn ngữ](../../easy/0020-valid-parentheses/) · **[▶ Xem hoạt hình](../../easy/0020-valid-parentheses/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm sáu ký tự `()[]{}`, kiểm tra xem các dấu ngoặc có cân bằng đúng cách không: mỗi dấu mở được đóng bởi dấu đóng **cùng loại**, và các cặp lồng vào nhau chứ không đan chéo nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isValid(s: string) → bool`

```text
s = "()"
→ true

s = "()[]{}"
→ true

s = "(]"
→ false
```

### Giải thích ví dụ

Ở ví dụ thứ hai, ba cặp `()`, `[]`, `{}` đứng cạnh nhau, dấu mở nào cũng được đóng ngay bằng dấu cùng loại nên hợp lệ. Ở ví dụ thứ ba, dấu `(` lại gặp dấu đóng `]` khác loại nên kết quả là `false`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁴`
- `s` chỉ gồm các dấu ngoặc `'()[]{}'`

### Cách nghĩ

- **Ngây thơ 1:** đếm số dấu mở và đóng của từng loại. Sai: `([)]` có số lượng cân bằng nhưng các cặp đan chéo nhau.
- **Ngây thơ 2:** lặp đi lặp lại việc xóa các cặp liền nhau `()`, `[]`, `{}` cho tới khi không xóa được nữa; chuỗi hợp lệ nếu cuối cùng rỗng. Đúng, nhưng có thể mất O(n²).
- **Câu hỏi mở khóa:** khi gặp một dấu đóng, nó **phải** khớp với dấu mở nào? Với dấu mở **gần nhất mà chưa được đóng**. Đó là "vào sau, ra trước": đúng định nghĩa của ngăn xếp.
- Vậy chỉ cần đẩy dấu mở vào ngăn xếp; gặp dấu đóng thì lấy đỉnh ra và kiểm tra có cùng loại không. Thực chất đây là cách ngây thơ 2 nhưng làm thông minh: ngăn xếp luôn giữ phần "chưa xóa được" của chuỗi.

### Kiến thức cần có trước

- Ngăn xếp và ba thao tác push, pop, peek.
- Bảng tra (dictionary) để ánh xạ dấu đóng về dấu mở tương ứng.

### Ý tưởng và sơ đồ

Ví dụ `{[()]}` (hợp lệ) và `([)]` (không hợp lệ):

```mermaid
flowchart LR
    subgraph OK["Chuỗi {[()]}"]
        A1["{ : đẩy<br/>[{]"] --> A2["[ : đẩy<br/>[{, []"] --> A3["( : đẩy<br/>[{, [, (]"] --> A4[") : lấy ( khớp"] --> A5["] : lấy [ khớp"] --> A6["} : lấy { khớp<br/>ngăn xếp rỗng: hợp lệ"]
    end
    subgraph BAD["Chuỗi ([)]"]
        B1["( : đẩy"] --> B2["[ : đẩy"] --> B3[") : lấy [ không khớp<br/>không hợp lệ"]
    end
```

Có ba cách một chuỗi trở nên không hợp lệ, và lời giải phải bắt cả ba:

```mermaid
flowchart TD
    C["Đọc ký tự ch"] --> Q1{"ch là dấu mở?"}
    Q1 -- "Có" --> PUSH["Đẩy ch vào ngăn xếp"] --> C
    Q1 -- "Không" --> Q2{"Ngăn xếp rỗng?"}
    Q2 -- "Có" --> F1(["Sai: dấu đóng thừa"])
    Q2 -- "Không" --> Q3{"Đỉnh lấy ra là đối tác của ch?"}
    Q3 -- "Không" --> F2(["Sai: đóng nhầm loại / đan chéo"])
    Q3 -- "Có" --> C
    C -- "hết chuỗi" --> Q4{"Ngăn xếp rỗng?"}
    Q4 -- "Không" --> F3(["Sai: còn dấu mở chưa đóng"])
    Q4 -- "Có" --> T(["Hợp lệ"])
```

### Các bước giải

1. Tạo bảng ánh xạ dấu đóng → dấu mở, và một ngăn xếp rỗng.
2. Duyệt từng ký tự:
   - Dấu mở: đẩy vào.
   - Dấu đóng: nếu ngăn xếp rỗng, hoặc phần tử lấy ra không phải đối tác, trả về sai.
3. Kết thúc: hợp lệ khi và chỉ khi ngăn xếp rỗng.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(n) trong trường hợp xấu nhất (chuỗi toàn dấu mở).

### Sau bài này bạn nên biết

- **Cấu trúc lồng nhau ⇒ ngăn xếp.** Đây là dấu hiệu nhận biết quan trọng nhất của chương.
- Ba kiểu lỗi: đóng thừa (ngăn xếp rỗng), đóng nhầm loại, mở thừa (còn lại cuối cùng). Quên kiểm tra ngăn xếp rỗng lúc cuối là lỗi phổ biến.
- Mẹo nhỏ: nếu độ dài chuỗi lẻ thì chắc chắn sai, có thể trả về sớm.
- Khi chỉ có **một loại** ngoặc, một bộ đếm số nguyên là đủ thay cho ngăn xếp.

### Bài nâng cao gợi ý

- [22. Generate Parentheses](09-quay-lui.md#p0022): sinh mọi chuỗi ngoặc hợp lệ bằng quay lui, dùng bộ đếm thay cho ngăn xếp.
- [32. Longest Valid Parentheses](#p0032): độ dài đoạn ngoặc hợp lệ dài nhất; ngăn xếp lưu chỉ số.
- [1249. Minimum Remove to Make Valid Parentheses](#p1249): tìm và xóa các dấu ngoặc thừa bằng ngăn xếp chỉ số.
- [921. Minimum Add to Make Parentheses Valid](#p0921): đếm số dấu cần thêm, chỉ cần bộ đếm.

### Bài liên quan (cùng tag)

- [32. Longest Valid Parentheses](#p0032) (Bracket Sequences, Stack, String)
- [678. Valid Parenthesis String](#p0678) (Bracket Sequences, Stack, String)
- [856. Score of Parentheses](04-xu-ly-chuoi.md#p0856) (Bracket Sequences, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](#p0921) (Bracket Sequences, Stack, String)
- [1021. Remove Outermost Parentheses](#p1021) (Bracket Sequences, Stack, String)
- [1111. Maximum Nesting Depth of Two Valid Parentheses Strings](#p1111) (Bracket Sequences, Stack, String)

---

## <a id="p0032"></a>32. Longest Valid Parentheses

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Stack, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-valid-parentheses/) · [Lời giải 4 ngôn ngữ](../../hard/0032-longest-valid-parentheses/) · **[▶ Xem hoạt hình](../../hard/0032-longest-valid-parentheses/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm `(` và `)`, tìm độ dài của **đoạn con liên tiếp** dài nhất là một dãy ngoặc cân bằng đúng cách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestValidParentheses(s: string) → int`

```text
s = "(()"
→ 2

s = ")()())"
→ 4

s = ""
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, bỏ dấu `)` ở đầu và ở cuối thì đoạn giữa `"()()"` là một dãy ngoặc cân bằng dài 4. Lấy thêm dấu đầu hoặc dấu cuối đều thừa một dấu đóng, nên không thể dài hơn.

### Giới hạn

- `0 ≤ s.length ≤ 3·10⁴`
- `s[i]` là `'('` hoặc `')'`

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn con `[i, j]`, kiểm tra hợp lệ bằng bộ đếm. O(n²) đoạn, mỗi đoạn kiểm tra O(n): O(n³), hoặc O(n²) nếu mở rộng dần từ mỗi `i`.
- **Từ bài [20. Valid Parentheses](#p0020):** ngăn xếp đã cho biết dấu `)` nào khớp với dấu `(` nào. Nhưng giờ ta cần **độ dài**, nên ngăn xếp phải lưu **chỉ số** chứ không lưu ký tự.
- **Câu hỏi mở khóa:** khi một dấu `)` tại `i` được khớp, đoạn hợp lệ kết thúc tại `i` bắt đầu từ đâu? Nó kéo dài về trái cho tới ngay sau **vị trí "chưa giải quyết" gần nhất**, tức là phần tử nằm trên đỉnh ngăn xếp sau khi pop. Độ dài là `i - đỉnh`.
- Để công thức này luôn đúng, đáy ngăn xếp phải là một **"rào chắn"**: chỉ số của vị trí cuối cùng không thể thuộc đoạn hợp lệ nào. Ban đầu rào chắn là `-1` (ngay trước chuỗi). Mỗi khi gặp `)` không có đối tác, chính nó trở thành rào chắn mới.
- **Hai cách khác cũng O(n):** quy hoạch động với `dp[i]` = độ dài đoạn hợp lệ dài nhất kết thúc tại `i`; hoặc hai lượt quét trái-phải và phải-trái với hai bộ đếm (O(1) bộ nhớ). Cách ngăn xếp dễ lập luận nhất.

### Kiến thức cần có trước

- Kiểm tra dấu ngoặc bằng ngăn xếp: [20. Valid Parentheses](#p0020).
- Kỹ thuật lính canh (sentinel) ở đáy ngăn xếp.

### Ý tưởng và sơ đồ

Bất biến: ngăn xếp = [rào chắn, các chỉ số `(` đang chờ đóng].

```mermaid
flowchart TD
    S["stack = [-1], best = 0"] --> R["Đọc s[i]"]
    R --> Q1{"s[i] == '('?"}
    Q1 -- "Có" --> PU["push i"] --> R
    Q1 -- "Không" --> PO["pop"]
    PO --> Q2{"Ngăn xếp rỗng?"}
    Q2 -- "Có: ')' không có đối tác" --> BAR["push i (rào chắn mới)"] --> R
    Q2 -- "Không" --> LEN["best = max(best, i - đỉnh)"] --> R
```

Ví dụ `)()())`, chỉ số 0..5:

```mermaid
flowchart LR
    I0["i=0 ')'<br/>pop -1, rỗng<br/>stack [0]"] --> I1["i=1 '('<br/>stack [0, 1]"]
    I1 --> I2["i=2 ')'<br/>pop 1, stack [0]<br/>len 2 - 0 = 2"]
    I2 --> I3["i=3 '('<br/>stack [0, 3]"]
    I3 --> I4["i=4 ')'<br/>pop 3, stack [0]<br/>len 4 - 0 = 4"]
    I4 --> I5["i=5 ')'<br/>pop 0, rỗng<br/>stack [5]"]
    I5 --> A(["Đáp án 4"])
```

Chú ý bước `i=4`: đoạn `()()` được đo trọn vẹn vì rào chắn 0 vẫn nằm ở đáy; hai cặp liền nhau tự động "nối" lại mà không cần xử lý gì thêm.

### Các bước giải

1. `stack = [-1]`, `best = 0`.
2. Với mỗi chỉ số `i`:
   - Nếu `s[i] == '('`: đẩy `i`.
   - Ngược lại: pop. Nếu ngăn xếp rỗng, đẩy `i` làm rào chắn mới; nếu không, `best = max(best, i - stack.top)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được đẩy và lấy ra tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- **Lưu chỉ số thay vì giá trị** khi cần đo độ dài: đỉnh ngăn xếp cho biết biên trái của đoạn.
- Lính canh `-1` biến "đoạn bắt đầu từ đầu chuỗi" thành trường hợp thường.
- Ngăn xếp có thể mang **hai vai trò** (rào chắn ở đáy, phần tử chờ ở trên) miễn là ta giữ được bất biến rõ ràng.
- Cùng một bài có thể giải bằng ngăn xếp, quy hoạch động hoặc đếm hai chiều; luyện cả ba giúp hiểu sâu cấu trúc của dãy ngoặc.

### Bài nâng cao gợi ý

- [20. Valid Parentheses](#p0020): bài nền kiểm tra ngoặc hợp lệ.
- [22. Generate Parentheses](09-quay-lui.md#p0022): sinh mọi dãy ngoặc hợp lệ.
- [301. Remove Invalid Parentheses](09-quay-lui.md#p0301): xóa ít nhất dấu ngoặc để hợp lệ, liệt kê mọi kết quả bằng BFS/quay lui.
- [678. Valid Parenthesis String](#p0678): thêm ký tự `*` đại diện cho nhiều khả năng; tham lam với khoảng số dấu mở.

### Bài liên quan (cùng tag)

- [678. Valid Parenthesis String](#p0678) (Bracket Sequences, Dynamic Programming, Stack, String)
- [20. Valid Parentheses](#p0020) (Bracket Sequences, Stack, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Bracket Sequences, Dynamic Programming, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Bracket Sequences, Dynamic Programming, String)
- [488. Zuma Game](14-do-thi-bfs-dfs.md#p0488) (Dynamic Programming, Stack, String)
- [856. Score of Parentheses](04-xu-ly-chuoi.md#p0856) (Bracket Sequences, Stack, String)

---

## <a id="p0071"></a>71. Simplify Path

**Độ khó:** Trung bình · **Tag:** String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/simplify-path/) · [Lời giải 4 ngôn ngữ](../../medium/0071-simplify-path/) · **[▶ Xem hoạt hình](../../medium/0071-simplify-path/animation.html)**

### Bài toán hỏi gì

Chuẩn hóa một đường dẫn tuyệt đối kiểu Unix: giữa các tên chỉ có một dấu `/`, không có `/` thừa ở cuối, bỏ `.` (thư mục hiện tại), và xử lý `..` bằng cách lùi về thư mục cha. `..` ở gốc thì vẫn ở gốc; các tên khác chỉ gồm dấu chấm như `...` là tên thư mục bình thường.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `simplifyPath(path: string) → string`

```text
path = "/home/"
→ "/home"

path = "/home//foo/"
→ "/home/foo"

path = "/home/user/Documents/../Pictures"
→ "/home/user/Pictures"
```

### Giải thích ví dụ

Ở ví dụ thứ ba, `..` đứng sau `Documents` nghĩa là lùi về thư mục cha `/home/user`, rồi đi tiếp vào `Pictures`, nên được `"/home/user/Pictures"`. Ở ví dụ thứ hai, hai dấu `/` liền nhau rút lại còn một và dấu `/` cuối bị bỏ.

### Giới hạn

- `1 ≤ path.length ≤ 3000`
- `path` gồm chữ cái tiếng Anh, chữ số, dấu chấm `'.'`, dấu gạch chéo `'/'` hoặc `'_'`
- `path` là một đường dẫn tuyệt đối hợp lệ kiểu Unix

### Cách nghĩ

- **Ngây thơ:** dùng thay thế chuỗi: đổi `//` thành `/`, xóa `/./`, rồi tìm `/tên/..` để xóa... Rất dễ sai với các ca như `/../`, `/a/../../b`, hay tên `...`, và phải lặp nhiều lần.
- **Đổi góc nhìn:** đừng xem đường dẫn là chuỗi ký tự, hãy xem nó là **dãy bước đi** trong cây thư mục. Cắt theo `/` ta được các mảnh:
  - mảnh rỗng (do `//` hoặc `/` ở đầu/cuối) và `.`: đứng yên;
  - `..`: lùi lên một cấp;
  - tên khác: đi xuống một cấp.
- "Đi xuống" rồi "lùi lên" theo kiểu vào sau ra trước: thư mục vừa vào gần nhất là thư mục bị bỏ đầu tiên. Đó là ngăn xếp. Nội dung ngăn xếp từ đáy lên đỉnh **chính là** đường dẫn chuẩn.

### Kiến thức cần có trước

- Tách chuỗi theo ký tự phân cách (`split`) và nối lại (`join`).
- Ngăn xếp; ý tưởng "trạng thái hiện tại = nội dung ngăn xếp".

### Ý tưởng và sơ đồ

Quy tắc xử lý từng mảnh:

```mermaid
flowchart TD
    P["Mảnh tiếp theo"] --> Q1{"Rỗng hoặc '.'?"}
    Q1 -- "Có" --> SKIP["Bỏ qua"]
    Q1 -- "Không" --> Q2{"Là '..'?"}
    Q2 -- "Có" --> Q3{"Ngăn xếp có phần tử?"}
    Q3 -- "Có" --> POP["pop (lên thư mục cha)"]
    Q3 -- "Không" --> ROOT["Đang ở gốc: đứng yên"]
    Q2 -- "Không" --> PUSH["push tên (kể cả '...')"]
```

Ví dụ `/a/./b/../../c/` tách thành `["", "a", ".", "b", "..", "..", "c", ""]`:

```mermaid
flowchart LR
    S0["'' : bỏ<br/>[]"] --> S1["a : push<br/>[a]"] --> S2[". : bỏ<br/>[a]"] --> S3["b : push<br/>[a, b]"] --> S4[".. : pop<br/>[a]"] --> S5[".. : pop<br/>[]"] --> S6["c : push<br/>[c]"] --> S7["'' : bỏ<br/>[c]"] --> R(["Kết quả /c"])
```

Kết quả là `"/"` nối với các phần tử ngăn xếp bằng `"/"`; ngăn xếp rỗng cho ra đúng `"/"`.

### Các bước giải

1. Tách `path` theo `/`.
2. Với mỗi mảnh:
   - `""` hoặc `"."`: bỏ qua.
   - `".."`: pop nếu ngăn xếp không rỗng.
   - Còn lại: push.
3. Trả về `"/" + "/".join(stack)`.

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài đường dẫn.
- **Bộ nhớ:** O(n) cho các mảnh và ngăn xếp.

### Sau bài này bạn nên biết

- Trước khi xử lý chuỗi, hãy **tách thành đơn vị có nghĩa** (token). Rất nhiều bài chuỗi trở nên dễ khi làm việc với token thay vì ký tự.
- Ngăn xếp mô phỏng mọi thao tác "vào một cấp / ra một cấp": thư mục, lịch sử trình duyệt, hoàn tác.
- Các ca biên của đề (`..` ở gốc, `...` là tên hợp lệ, nhiều dấu `/` liên tiếp) đều được giải quyết bởi đúng một quy tắc, không cần `if` đặc biệt.

### Bài nâng cao gợi ý

- [1598. Crawler Log Folder](01-mang-va-bang-bam.md#p1598): cùng mô hình vào/ra thư mục, chỉ cần đếm độ sâu.
- [388. Longest Absolute File Path](#p0388): dựng lại đường dẫn từ cấu trúc thụt lề, dùng ngăn xếp độ dài theo cấp.
- [394. Decode String](#p0394): ngăn xếp cho cấu trúc lồng nhau kiểu `k[...]`.
- [150. Evaluate Reverse Polish Notation](#p0150): token hóa rồi xử lý bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [224. Basic Calculator](#p0224) (Stack, String)
- [227. Basic Calculator II](#p0227) (Stack, String)
- [316. Remove Duplicate Letters](#p0316) (Stack, String)
- [331. Verify Preorder Serialization of a Binary Tree](04-xu-ly-chuoi.md#p0331) (Stack, String)

---

## <a id="p0084"></a>84. Largest Rectangle in Histogram

**Độ khó:** Khó · **Tag:** Array, Stack, Monotonic Stack, Range Minimum/Maximum Query · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-rectangle-in-histogram/) · [Lời giải 4 ngôn ngữ](../../hard/0084-largest-rectangle-in-histogram/) · **[▶ Xem hoạt hình](../../hard/0084-largest-rectangle-in-histogram/animation.html)**

### Bài toán hỏi gì

Một mảng cho chiều cao của các cột đứng sát nhau, mỗi cột rộng 1. Tìm diện tích lớn nhất của một hình chữ nhật (cạnh song song trục) nằm trọn bên trong các cột.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestRectangleArea(heights: int[]) → int`

```text
heights = [2, 1, 5, 6, 2, 3]
→ 10

heights = [2, 4]
→ 4

heights = [0]
→ 0
```

### Giải thích ví dụ

Hai cột cao 5 và 6 đứng cạnh nhau chứa được hình chữ nhật cao 5, rộng 2, diện tích `5 × 2 = 10`. Muốn rộng hơn thì phải lấn sang cột cao 1 hoặc cao 2, chiều cao tụt hẳn: rộng 4 với chiều cao 2 chỉ được 8.

### Giới hạn

- `1 ≤ heights.length ≤ 10⁵`
- `0 ≤ heights[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ 1:** xét mọi cặp biên `(l, r)`, chiều cao là cột thấp nhất trong đoạn: O(n²) nếu cập nhật min khi mở rộng `r`. Với n = 10⁵ thì quá chậm.
- **Đổi câu hỏi:** thay vì liệt kê đoạn, hãy liệt kê **chiều cao**. Hình chữ nhật tối ưu luôn cao bằng một cột nào đó (cột thấp nhất của nó, nếu không ta kéo cao lên được). Vậy với mỗi cột `i`, hỏi: *hình chữ nhật rộng nhất có chiều cao đúng bằng `heights[i]` là bao nhiêu?* Nó lan sang trái và phải cho tới khi gặp cột **thấp hơn**. Diện tích = `heights[i] * (right - left - 1)` với `left`, `right` là chỉ số cột thấp hơn gần nhất hai bên.
- Bài toán quy về: **với mỗi phần tử, tìm phần tử nhỏ hơn gần nhất bên trái và bên phải**. Quét từng cột thì vẫn O(n²); đây đúng là việc của **ngăn xếp đơn điệu**.
- **Cơ chế:** giữ ngăn xếp chỉ số với chiều cao tăng dần. Khi cột `i` không cao hơn đỉnh, đỉnh đã tìm được biên phải là `i`. Biên trái của nó là phần tử ngay dưới nó trong ngăn xếp, vì mọi cột ở giữa đã bị lấy ra trước đó do cao hơn. Lấy ra và tính diện tích ngay.
- Một cột giả cao 0 ở vị trí `n` buộc mọi cột còn lại phải được lấy ra ở cuối.

### Kiến thức cần có trước

- Ngăn xếp lưu chỉ số: [32. Longest Valid Parentheses](#p0032).
- Bài toán "phần tử lớn hơn/nhỏ hơn kế tiếp" (next greater/smaller element).
- Phân tích khấu hao: mỗi phần tử vào và ra ngăn xếp một lần.

### Ý tưởng và sơ đồ

Mỗi bước của vòng lặp:

```mermaid
flowchart TD
    S["i = 0..n, h = heights[i] (h = 0 khi i = n)"] --> Q{"Ngăn xếp không rỗng và<br/>heights[đỉnh] >= h?"}
    Q -- "Có" --> POP["top = pop()<br/>left = đỉnh mới (hoặc -1)<br/>rộng = i - left - 1"]
    POP --> AREA["best = max(best, heights[top] * rộng)"] --> Q
    Q -- "Không" --> PUSH["push i"] --> S
```

Ví dụ `heights = [2, 1, 5, 6, 2, 3]`:

```mermaid
flowchart LR
    A["i=0 h=2<br/>stack [0]"] --> B["i=1 h=1<br/>pop 0: cao 2, rộng 1, S=2<br/>stack [1]"]
    B --> C["i=2 h=5, i=3 h=6<br/>stack [1, 2, 3]"]
    C --> D["i=4 h=2<br/>pop 3: cao 6, rộng 1, S=6<br/>pop 2: cao 5, rộng 2, S=10<br/>stack [1, 4]"]
    D --> E["i=5 h=3<br/>stack [1, 4, 5]"]
    E --> F["i=6 h=0 (giả)<br/>pop 5: S=3; pop 4: cao 2, rộng 4, S=8<br/>pop 1: cao 1, rộng 6, S=6"]
    F --> R(["Đáp án 10"])
```

Khi cột 2 (cao 5) bị lấy ra tại `i = 4`, phần tử dưới nó là chỉ số 1 (cao 1): đó là cột thấp hơn gần nhất bên trái. Hình chữ nhật cao 5 trải từ chỉ số 2 tới 3, rộng `4 - 1 - 1 = 2`.

Với các cột cao bằng nhau, lấy ra khi `>=` vẫn đúng: cột bị lấy sớm có chiều rộng bị tính thiếu, nhưng cột cuối cùng cùng chiều cao sẽ được tính đủ rộng.

### Các bước giải

1. `stack = []`, `best = 0`.
2. Với `i` từ 0 tới `n` (`h = 0` khi `i = n`):
   - Khi ngăn xếp không rỗng và `heights[top] >= h`: lấy `top` ra, `left` là đỉnh mới (hoặc `-1`), cập nhật `best` với `heights[top] * (i - left - 1)`.
   - Đẩy `i`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số được đẩy vào và lấy ra đúng một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Kỹ thuật **"cố định phần tử là giá trị nhỏ nhất (hoặc lớn nhất)"** rồi hỏi nó lan được bao xa: biến bài liệt kê đoạn O(n²) thành bài tìm biên.
- Ngăn xếp đơn điệu cho **cả hai biên** cùng lúc: biên phải là phần tử làm nó bị lấy ra, biên trái là phần tử nằm ngay dưới nó.
- Cột giả cao 0 ở cuối (lính canh) giúp khỏi viết vòng lặp dọn dẹp riêng.
- Cẩn thận với phần tử bằng nhau: chọn `>=` hay `>` phải nhất quán với cách tính chiều rộng.

### Bài nâng cao gợi ý

- [85. Maximal Rectangle](#p0085): áp dụng bài này cho từng hàng của ma trận nhị phân.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): nước đọng giữa các cột; có lời giải bằng ngăn xếp đơn điệu (hoặc hai con trỏ).
- [739. Daily Temperatures](#p0739): bài nhập môn "phần tử lớn hơn kế tiếp" bằng ngăn xếp đơn điệu.
- [907. Sum of Subarray Minimums](#p0907): cùng kỹ thuật tìm biên nhỏ hơn hai phía, nhưng đếm số đoạn nhận mỗi phần tử làm min.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)
- [503. Next Greater Element II](#p0503) (Array, Monotonic Stack, Stack)

---

## <a id="p0085"></a>85. Maximal Rectangle

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Stack, Matrix, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/maximal-rectangle/) · [Lời giải 4 ngôn ngữ](../../hard/0085-maximal-rectangle/) · **[▶ Xem hoạt hình](../../hard/0085-maximal-rectangle/animation.html)**

### Bài toán hỏi gì

Cho một lưới gồm các ký tự `"0"` và `"1"`, tìm diện tích của hình chữ nhật lớn nhất (cạnh song song với lưới) chỉ chứa toàn ô `"1"`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximalRectangle(matrix: string[][]) → int`

```text
matrix = [["1", "0", "1", "0", "0"],
          ["1", "0", "1", "1", "1"],
          ["1", "1", "1", "1", "1"],
          ["1", "0", "0", "1", "0"]]
→ 6

matrix = [["0"]]
→ 0

matrix = [["1"]]
→ 1
```

### Giải thích ví dụ

Lấy hàng thứ hai và thứ ba, ở ba cột cuối cả sáu ô đều là `"1"`, tạo thành hình chữ nhật 2 × 3 có diện tích 6. Hàng thứ ba toàn `"1"` nhưng chỉ cao 1 nên được 5.

### Giới hạn

- `rows = matrix.length`
- `cols = matrix[i].length`
- `1 ≤ rows, cols ≤ 200`
- `matrix[i][j]` là `'0'` hoặc `'1'`

### Cách nghĩ

- **Ngây thơ:** chọn hai góc đối diện, kiểm tra toàn bộ hình. Có O(R²C²) hình, mỗi hình kiểm tra tốn thêm: quá chậm ngay cả với lưới 200 × 200. Dùng tổng tiền tố 2D để kiểm tra O(1) vẫn còn O(R²C²).
- **Câu hỏi mở khóa:** bài 2D khó, nhưng ta vừa có một bài 1D rất mạnh: [84. Largest Rectangle in Histogram](#p0084) (hình chữ nhật lớn nhất trong histogram, O(n)). Có cách nào nhìn ma trận như một histogram không?
- **Cố định cạnh đáy.** Giả sử hình chữ nhật có cạnh dưới nằm trên hàng `r`. Với mỗi cột `c`, đếm số ô `"1"` liên tiếp **kết thúc tại hàng `r`** khi đi ngược lên trên: đó là "chiều cao cột" `heights[c]`. Mọi hình chữ nhật toàn `1` có đáy ở hàng `r` chính là một hình chữ nhật nằm trong histogram `heights`. Vậy đáp án cho hàng `r` = lời giải bài 84 trên `heights`.
- **Cập nhật chiều cao rất rẻ** (một bước quy hoạch động nhỏ): sang hàng mới, ô `"1"` thì `heights[c] += 1`, ô `"0"` thì `heights[c] = 0`. Không cần tính lại từ đầu.
- Tổng cộng: R lần giải bài 84, mỗi lần O(C).

### Kiến thức cần có trước

- Hình chữ nhật lớn nhất trong histogram bằng ngăn xếp đơn điệu: [84. Largest Rectangle in Histogram](#p0084).
- Tư duy "cố định một chiều để giảm số chiều" của bài toán.
- Quy hoạch động đơn giản theo hàng.

### Ý tưởng và sơ đồ

Chuỗi biến đổi: ma trận → histogram theo từng hàng → bài 84:

```mermaid
flowchart LR
    G["Lưới R × C"] --> H["Hàng r: cập nhật heights<br/>'1' thì +1, '0' thì về 0"]
    H --> L["Bài 84 trên heights<br/>(ngăn xếp đơn điệu, O(C))"]
    L --> B["best = max(best, kết quả)"]
    B -- "hàng tiếp theo" --> H
    B -- "hết hàng" --> R(["Trả về best"])
```

Ví dụ lưới 4 × 5:

```mermaid
flowchart TD
    R0["Hàng 0: 1 0 1 0 0<br/>heights = 1 0 1 0 0<br/>lớn nhất: 1"] --> R1["Hàng 1: 1 0 1 1 1<br/>heights = 2 0 2 1 1<br/>lớn nhất: 3"]
    R1 --> R2["Hàng 2: 1 1 1 1 1<br/>heights = 3 1 3 2 2<br/>lớn nhất: 6 (cao 2, rộng 3 ở cột 2..4)"]
    R2 --> R3["Hàng 3: 1 0 0 1 0<br/>heights = 4 0 0 3 0<br/>lớn nhất: 4"]
    R3 --> A(["Đáp án 6"])
```

Lưu ý hàng 3: ô `"0"` ở cột 1, 2, 4 làm chiều cao về 0 ngay, vì một hình chữ nhật có đáy ở hàng 3 không thể đi qua các ô đó.

### Các bước giải

1. Nếu lưới rỗng, trả về 0. Khởi tạo `heights = [0] * cols`, `best = 0`.
2. Với mỗi hàng:
   - Cập nhật `heights[c]` = `heights[c] + 1` nếu ô là `"1"`, ngược lại 0.
   - `best = max(best, largestRectangleArea(heights))` với hàm của bài 84.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(R · C): mỗi hàng tốn O(C) để cập nhật và O(C) cho ngăn xếp.
- **Bộ nhớ:** O(C) cho `heights` và ngăn xếp.

### Sau bài này bạn nên biết

- **Giảm chiều:** cố định một biên (ở đây là cạnh đáy) để biến bài 2D thành R bài 1D đã biết cách giải.
- Hãy nhận ra "bài con quen thuộc" bên trong bài khó; nhiều bài Hard là ghép hai bài Medium.
- Trạng thái tích lũy theo hàng (`heights`) là một dạng quy hoạch động: hàng sau chỉ phụ thuộc hàng trước.
- Khi lưới là ký tự `"1"`/`"0"`, nhớ so sánh với ký tự chứ không phải số.

### Bài nâng cao gợi ý

- [84. Largest Rectangle in Histogram](#p0084): bài con cốt lõi, nên làm trước.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): chỉ tìm hình vuông, có lời giải quy hoạch động O(R · C) gọn hơn.
- [1504. Count Submatrices With All Ones](#p1504): đếm (thay vì tìm lớn nhất) các hình chữ nhật toàn 1, cũng dùng chiều cao theo cột và ngăn xếp đơn điệu.
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363): cùng kỹ thuật cố định biên để giảm chiều, kết hợp tìm kiếm có thứ tự.

### Bài liên quan (cùng tag)

- [1504. Count Submatrices With All Ones](#p1504) (Array, Dynamic Programming, Matrix, Monotonic Stack, Stack)
- [2617. Minimum Number of Visited Cells in a Grid](14-do-thi-bfs-dfs.md#p2617) (Array, Dynamic Programming, Matrix, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [907. Sum of Subarray Minimums](#p0907) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [975. Odd Even Jump](10-quy-hoach-dong.md#p0975) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [1130. Minimum Cost Tree From Leaf Values](#p1130) (Array, Dynamic Programming, Monotonic Stack, Stack)

---

## <a id="p0150"></a>150. Evaluate Reverse Polish Notation

**Độ khó:** Trung bình · **Tag:** Array, Math, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/evaluate-reverse-polish-notation/) · [Lời giải 4 ngôn ngữ](../../medium/0150-evaluate-reverse-polish-notation/) · **[▶ Xem hoạt hình](../../medium/0150-evaluate-reverse-polish-notation/animation.html)**

### Bài toán hỏi gì

Tính giá trị của một biểu thức số học viết theo **ký pháp Ba Lan ngược** (hậu tố), tức là mỗi toán tử đứng **sau** hai toán hạng của nó. Có bốn phép `+ - * /`, và phép chia số nguyên làm tròn về phía 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `evalRPN(tokens: string[]) → int`

```text
tokens = ["2", "1", "+", "3", "*"]
→ 9

tokens = ["4", "13", "5", "/", "+"]
→ 6

tokens = ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]
→ 22
```

### Giải thích ví dụ

Dấu `+` đứng sau 2 và 1 nên tính `2 + 1 = 3`, sau đó `*` áp dụng cho kết quả này và số 3 tiếp theo: `3 × 3 = 9`. Ở ví dụ thứ hai, `13 / 5` làm tròn về phía 0 được 2, rồi `4 + 2 = 6`.

### Giới hạn

- `1 ≤ tokens.length ≤ 10⁴`
- `tokens[i]` là một toán tử: `"+"`, `"-"`, `"*"` hoặc `"/"`, hoặc là một số nguyên trong khoảng `[-200, 200]`

### Cách nghĩ

- **Cách quen thuộc với trung tố** (`(2 + 1) * 3`) cần xử lý ngoặc và độ ưu tiên. Ký pháp hậu tố (`2 1 + 3 *`) được thiết kế để **không cần** cả hai thứ đó.
- **Câu hỏi then chốt:** khi gặp một toán tử, nó áp dụng cho những giá trị nào? Cho **hai giá trị gần nhất chưa được dùng**. "Gần nhất chưa dùng" chính là đỉnh của một **ngăn xếp**.
- Vậy: gặp số thì đẩy vào; gặp toán tử thì lấy ra hai số, tính, đẩy kết quả trở lại. Kết quả trung gian lại trở thành một "toán hạng gần nhất chưa dùng" cho toán tử sau. Cuối cùng ngăn xếp còn đúng một số.
- **Hai cái bẫy:**
  - **Thứ tự toán hạng:** số lấy ra **đầu tiên** là toán hạng **bên phải**. Với `a b -` ta lấy `b` trước, rồi `a`, tính `a - b`. Sai thứ tự chỉ lộ ra với `-` và `/`.
  - **Làm tròn khi chia:** đề yêu cầu cắt về phía 0. `//` của Python làm tròn **xuống** (`-7 // 2 = -4`), nên phải tự tính trên trị tuyệt đối rồi gắn dấu; JS/TS dùng `Math.trunc`; C# chia số nguyên vốn đã cắt về 0.

### Kiến thức cần có trước

- Ngăn xếp (xem chương Ngăn xếp, [20. Valid Parentheses](#p0020)).
- Ba kiểu ký pháp: tiền tố, trung tố, hậu tố.
- Quy tắc làm tròn của phép chia số nguyên trong từng ngôn ngữ.

### Ý tưởng và sơ đồ

Biểu thức `4 13 5 / +` (tức `4 + 13 / 5`). Ngăn xếp ghi với đỉnh bên phải:

```mermaid
flowchart LR
    T1["'4'<br/>[4]"] --> T2["'13'<br/>[4, 13]"]
    T2 --> T3["'5'<br/>[4, 13, 5]"]
    T3 --> T4["'/': b = 5, a = 13<br/>13 / 5 = 2<br/>[4, 2]"]
    T4 --> T5["'+': b = 2, a = 4<br/>4 + 2 = 6<br/>[6]"]
    T5 --> R(["Trả về 6"])
```

Biểu thức hậu tố thực chất là cách đọc **hậu thứ tự** của cây biểu thức; ngăn xếp làm đúng việc tính cây từ lá lên gốc:

```mermaid
flowchart TD
    P["+"] --> L["4"]
    P --> D["/"]
    D --> A["13"]
    D --> B["5"]
```

Duyệt hậu thứ tự cây trên (con trái, con phải, rồi nút) cho đúng dãy `4 13 5 / +`.

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Với mỗi ký hiệu:
   - Nếu là toán tử: lấy `b` ra, rồi lấy `a` ra, đẩy `a op b` (chia thì cắt về 0).
   - Nếu là số: chuyển thành số nguyên và đẩy vào.
3. Trả về phần tử duy nhất còn lại trên ngăn xếp.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký hiệu được xử lý một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp trong trường hợp xấu nhất (nhiều số liên tiếp).

### Sau bài này bạn nên biết

- Ngăn xếp là công cụ tự nhiên cho mọi cấu trúc "**cái gần nhất chưa xử lý**": ngoặc ([20. Valid Parentheses](#p0020)), biểu thức, đường dẫn ([71. Simplify Path](#p0071)).
- Ký pháp hậu tố = hậu thứ tự của cây biểu thức ([145. Binary Tree Postorder Traversal](13-cay-nhi-phan.md#p0145)); trung tố = trung thứ tự. Bộ máy tính trung tố thường chuyển về hậu tố (thuật toán shunting-yard) rồi dùng đúng lời giải này.
- Luôn kiểm tra **thứ tự toán hạng** với phép không giao hoán và **quy tắc làm tròn** của ngôn ngữ đang dùng; đây là hai lỗi kinh điển.
- Nhận biết số âm như `-11`: so khớp cả chuỗi với bốn toán tử, đừng chỉ nhìn ký tự đầu.

### Bài nâng cao gợi ý

- [224. Basic Calculator](#p0224): biểu thức trung tố với ngoặc và dấu cộng trừ; ngăn xếp lưu dấu và kết quả tạm.
- [227. Basic Calculator II](#p0227): trung tố không ngoặc nhưng có độ ưu tiên `* /` cao hơn `+ -`.
- [20. Valid Parentheses](#p0020): bài ngăn xếp nền tảng về khớp ngoặc.
- [145. Binary Tree Postorder Traversal](13-cay-nhi-phan.md#p0145): hậu thứ tự trên cây, góc nhìn cây của ký pháp hậu tố.

### Bài liên quan (cùng tag)

- [1776. Car Fleet II](#p1776) (Array, Math, Stack)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Array, Math, Stack)
- [2197. Replace Non-Coprime Numbers in Array](#p2197) (Array, Math, Stack)
- [2818. Apply Operations to Maximize Score](#p2818) (Array, Math, Stack)
- [3430. Maximum and Minimum Sums of at Most Size K Subarrays](#p3430) (Array, Math, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Stack)

---

## <a id="p0224"></a>224. Basic Calculator

**Độ khó:** Khó · **Tag:** Math, String, Stack, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/basic-calculator/) · [Lời giải 4 ngôn ngữ](../../hard/0224-basic-calculator/) · **[▶ Xem hoạt hình](../../hard/0224-basic-calculator/animation.html)**

### Bài toán hỏi gì

Tính giá trị của một chuỗi biểu thức hợp lệ gồm số nguyên không âm, dấu `+`, `-`, ngoặc tròn và khoảng trắng. Dấu `-` có thể đứng một mình như dấu âm. Không được dùng hàm `eval` có sẵn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `calculate(s: string) → int`

```text
s = "1 + 1"
→ 2

s = " 2-1 + 2 "
→ 3

s = "(1+(4+5+2)-3)+(6+8)"
→ 23
```

### Giải thích ví dụ

Ở ví dụ thứ ba, ngoặc trong cùng là `4 + 5 + 2 = 11`, nên ngoặc thứ nhất bằng `1 + 11 - 3 = 9`. Ngoặc thứ hai là `6 + 8 = 14`, tổng cộng `9 + 14 = 23`.

### Giới hạn

- `1 ≤ s.length ≤ 3·10⁵`
- `s` gồm chữ số, `'+'`, `'-'`, `'('`, `')'` và `' '`
- `s` là một biểu thức hợp lệ
- `'+'` không được dùng làm dấu một ngôi (tức `"+1"` và `"+(2 + 3)"` là không hợp lệ)
- `'-'` có thể được dùng làm dấu một ngôi (tức `"-1"` và `"-(2 + 3)"` là hợp lệ)
- Đầu vào không có hai toán tử đứng liền nhau
- Mọi số và mọi kết quả trung gian đều vừa trong số nguyên có dấu 32 bit

### Cách nghĩ

- **Hướng tổng quát:** chuyển sang ký pháp Ba Lan ngược (thuật toán shunting-yard) rồi tính, hoặc viết bộ phân tích đệ quy. Cả hai đều đúng, nhưng nặng nề so với một bài chỉ có `+` và `-`.
- **Quan sát 1:** khi chỉ có cộng và trừ, biểu thức là một **tổng có dấu**: mỗi số được cộng với dấu đứng ngay trước nó. Ta chỉ cần một biến `result` và một biến `sign`.
- **Quan sát 2:** ngoặc chỉ tạo ra một **tổng con**, rồi tổng con đó được nhân với dấu đứng trước `(`. Ví dụ `5 - (2 - 3)` = `5 + (-1)·(2 - 3)`.
- **Câu hỏi then chốt:** khi gặp `(`, ta phải "tạm gác" những gì? Câu trả lời: giá trị đã tính được ở tầng ngoài và dấu trước ngoặc. Gác lại rồi lấy ra theo thứ tự ngược là đúng hình dạng của **ngăn xếp**.
- Dấu âm đơn (`-(2+3)` hay `1-( -2)`) không cần xử lý riêng: nó giống như một phép trừ đứng sau số 0 ngầm định.

### Kiến thức cần có trước

- Ngăn xếp và bài kiểm tra ngoặc: [20. Valid Parentheses](#p0020).
- Đọc số nhiều chữ số từ chuỗi: `num = num * 10 + chữ số`, như trong [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008).
- Tính biểu thức hậu tố bằng ngăn xếp: [150. Evaluate Reverse Polish Notation](#p0150).

### Ý tưởng và sơ đồ

Máy trạng thái theo từng ký tự:

```mermaid
flowchart TD
    C{"Ký tự hiện tại?"}
    C -- "chữ số" --> D["num = num·10 + d"]
    C -- "+ hoặc -" --> P["result += sign·num<br/>num = 0, sign = ±1"]
    C -- "(" --> O["push result, push sign<br/>result = 0, sign = 1"]
    C -- ")" --> Q["result += sign·num, num = 0<br/>result = result·pop() + pop()"]
    C -- "khoảng trắng" --> SK["bỏ qua"]
```

Lần theo `10 - (2 - (3 - 4))`:

```mermaid
sequenceDiagram
    participant E as Biểu thức
    participant R as result, sign
    participant S as Ngăn xếp
    E->>R: đọc 10, gặp '-': result = 10, sign = -1
    E->>S: '(' : push 10, push -1
    E->>R: đọc 2, gặp '-': result = 2, sign = -1
    E->>S: '(' : push 2, push -1
    E->>R: 3 - 4: result = -1
    S->>R: ')' : result = -1·(-1) + 2 = 3
    S->>R: ')' : result = 3·(-1) + 10 = 7
```

### Các bước giải

1. `result = 0`, `sign = 1`, `num = 0`, ngăn xếp rỗng.
2. Duyệt từng ký tự:
   - chữ số: cập nhật `num`;
   - `+`/`-`: cộng `sign * num` vào `result`, đặt lại `num`, đổi `sign`;
   - `(`: đẩy `result` rồi `sign`, bắt đầu tầng mới với `result = 0`, `sign = 1`;
   - `)`: chốt số đang đọc, rồi `result = result * pop() + pop()`;
   - khoảng trắng: bỏ qua.
3. Trả về `result + sign * num`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xử lý một lần.
- **Bộ nhớ:** O(n) trong trường hợp ngoặc lồng nhau rất sâu.

### Sau bài này bạn nên biết

- Ngăn xếp dùng để **lưu ngữ cảnh** khi đi vào một tầng lồng nhau, rồi khôi phục khi đi ra. Mẫu này lặp lại ở rất nhiều bài phân tích chuỗi.
- Thứ tự đẩy và lấy ra phải khớp: đẩy `result` trước `sign` thì lấy `sign` ra trước.
- Đừng quên "chốt" số cuối cùng sau vòng lặp (`result + sign * num`); đây là lỗi off-by-one kinh điển của bài đọc số.
- Cách viết đệ quy (gặp `(` thì gọi hàm tính tầng trong) tương đương, vì ngăn xếp gọi hàm thay cho ngăn xếp tường minh.

### Bài nâng cao gợi ý

- [227. Basic Calculator II](#p0227): thêm `*` và `/` với độ ưu tiên, bỏ ngoặc.
- [772. Basic Calculator III](https://leetcode.com/problems/basic-calculator-iii/): kết hợp cả ngoặc lẫn bốn phép tính.
- [394. Decode String](#p0394): cùng mẫu "đẩy ngữ cảnh khi gặp ngoặc mở".
- [282. Expression Add Operators](09-quay-lui.md#p0282): sinh biểu thức và theo dõi "số hạng cuối" để xử lý phép nhân.

### Bài liên quan (cùng tag)

- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Math, Recursion, Stack, String)
- [227. Basic Calculator II](#p0227) (Math, Stack, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Math, Recursion, String)
- [273. Integer to English Words](04-xu-ly-chuoi.md#p0273) (Math, Recursion, String)
- [394. Decode String](#p0394) (Recursion, Stack, String)
- [736. Parse Lisp Expression](04-xu-ly-chuoi.md#p0736) (Recursion, Stack, String)

---

## <a id="p0227"></a>227. Basic Calculator II

**Độ khó:** Trung bình · **Tag:** Math, String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/basic-calculator-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0227-basic-calculator-ii/) · **[▶ Xem hoạt hình](../../medium/0227-basic-calculator-ii/animation.html)**

### Bài toán hỏi gì

Tính giá trị một chuỗi biểu thức hợp lệ gồm số nguyên không âm, bốn phép `+ - * /` và khoảng trắng, không có ngoặc. Phép chia chỉ giữ phần nguyên, làm tròn về phía 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `calculate(s: string) → int`

```text
s = "3+2*2"
→ 7

s = " 3/2 "
→ 1

s = " 3+5 / 2 "
→ 5
```

### Giải thích ví dụ

Phép nhân được tính trước phép cộng: `2*2 = 4`, rồi `3 + 4 = 7`. Ở ví dụ thứ ba, `5 / 2` chỉ giữ phần nguyên là `2`, nên kết quả là `3 + 2 = 5`.

### Giới hạn

- `1 ≤ s.length ≤ 3·10⁵`
- `s` gồm các số nguyên và các phép toán `('+', '-', '*', '/')`, có thể cách nhau bởi một số dấu cách
- `s` là một biểu thức hợp lệ
- Mọi số trong biểu thức là số nguyên không âm trong khoảng `[0, 2³¹ - 1]`
- Đáp án chắc chắn vừa trong số nguyên 32 bit

### Cách nghĩ

- **Khó khăn:** `*` và `/` ưu tiên hơn `+` và `-`, nên không thể tính trái sang phải một cách ngây thơ: `3 + 2 * 2` phải ra 7 chứ không phải 10.
- **Quan sát 1:** biểu thức là **tổng của các số hạng**, mỗi số hạng là một chuỗi nhân/chia liên tiếp. Ví dụ `1 - 2*3 + 4/2` = `(1) + (-2·3) + (4/2)`.
- **Cách kinh điển:** đẩy các số có dấu vào ngăn xếp; gặp `*` hoặc `/` thì lấy đỉnh ra, tính với số mới rồi đẩy lại; cuối cùng cộng tất cả.
- **Câu hỏi then chốt:** ta có thực sự cần cả ngăn xếp? Chỉ **đỉnh** ngăn xếp bao giờ bị động tới; mọi phần tử bên dưới chỉ chờ để được cộng. Vậy thay bằng hai biến: `total` (tổng các số hạng đã xong) và `last` (số hạng đang dựng).
- **Thời điểm xử lý:** một số chỉ được "chốt" khi ta gặp **toán tử phía sau** nó (hoặc hết chuỗi), và áp dụng **toán tử phía trước** nó (biến `op`). Đây là mẹo giúp tránh phải nhìn trước.

### Kiến thức cần có trước

- Bài chỉ có cộng trừ và ngoặc: [224. Basic Calculator](#p0224).
- Đọc số nhiều chữ số từ chuỗi, như [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008).
- Chia nguyên làm tròn về 0 khác chia làm tròn xuống với số âm (Python `//` làm tròn xuống!).

### Ý tưởng và sơ đồ

Mỗi khi chốt một số `num` với toán tử trước nó là `op`:

```mermaid
flowchart TD
    Q{"op là gì?"}
    Q -- "+" --> A["total += last<br/>last = num"]
    Q -- "-" --> B["total += last<br/>last = -num"]
    Q -- "*" --> C["last = last · num"]
    Q -- "/" --> D["last = last / num<br/>(làm tròn về 0)"]
```

Lần theo `14-3/2`:

```mermaid
flowchart LR
    S["total 0, last 0, op +"] --> A["chốt 14 với +<br/>total 0, last 14"]
    A --> B["chốt 3 với -<br/>total 14, last -3"]
    B --> C["chốt 2 với /<br/>last = trunc(-3/2) = -1"]
    C --> R(["total + last = 13"])
```

Ví dụ này cho thấy vì sao phải làm tròn về 0: `-3 // 2` trong Python ra `-2`, dẫn tới kết quả sai 12.

### Các bước giải

1. `total = 0`, `last = 0`, `num = 0`, `op = '+'`.
2. Duyệt từng ký tự: nếu là chữ số thì cập nhật `num`.
3. Nếu là toán tử, hoặc là ký tự cuối chuỗi: áp dụng `op` cho `num` theo sơ đồ trên, rồi `op = ký tự hiện tại`, `num = 0`.
4. Trả về `total + last`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ vài biến thay cho ngăn xếp.

### Sau bài này bạn nên biết

- Độ ưu tiên toán tử = cấu trúc hai tầng "tổng của các tích". Nhận ra cấu trúc này là đủ, không cần thuật toán tổng quát.
- Mẹo "xử lý số khi gặp toán tử **sau** nó, dùng toán tử **trước** nó" và nhớ chốt ở ký tự cuối cùng.
- Khi ngăn xếp chỉ bị đụng ở đỉnh và cuối cùng chỉ để cộng dồn, thường có thể rút gọn thành biến.
- Mỗi ngôn ngữ chia số âm khác nhau: C# và JS (`Math.trunc`) làm tròn về 0, Python `//` làm tròn xuống.

### Bài nâng cao gợi ý

- [224. Basic Calculator](#p0224): thêm ngoặc và dấu âm đơn, cần ngăn xếp lưu ngữ cảnh.
- [772. Basic Calculator III](https://leetcode.com/problems/basic-calculator-iii/): vừa có ngoặc vừa có bốn phép tính; ghép hai kỹ thuật.
- [150. Evaluate Reverse Polish Notation](#p0150): tính biểu thức ký pháp Ba Lan ngược bằng ngăn xếp.
- [282. Expression Add Operators](09-quay-lui.md#p0282): cũng giữ "số hạng cuối" để có thể hoàn tác khi gặp phép nhân.

### Bài liên quan (cùng tag)

- [224. Basic Calculator](#p0224) (Math, Stack, String)
- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Math, Stack, String)
- [1896. Minimum Cost to Change the Final Value of Expression](#p1896) (Math, Stack, String)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Math, Stack, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)

---

## <a id="p0316"></a>316. Remove Duplicate Letters

**Độ khó:** Trung bình · **Tag:** String, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-duplicate-letters/) · [Lời giải 4 ngôn ngữ](../../medium/0316-remove-duplicate-letters/) · **[▶ Xem hoạt hình](../../medium/0316-remove-duplicate-letters/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ thường. Xóa bớt ký tự sao cho mỗi chữ cái khác nhau còn lại **đúng một lần**, giữ nguyên thứ tự tương đối, và trong mọi kết quả như vậy, trả về chuỗi **nhỏ nhất theo thứ tự từ điển**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeDuplicateLetters(s: string) → string`

```text
s = "bcabc"
→ "abc"

s = "cbacdcbc"
→ "acdb"

s = "a"
→ "a"
```

### Giải thích ví dụ

Chuỗi có ba chữ cái khác nhau là `a`, `b`, `c`. Bỏ hai ký tự đầu `b` và `c` thì phần còn lại là `"abc"`, đủ mỗi chữ một lần và cũng là cách xếp nhỏ nhất có thể của ba chữ này.

### Giới hạn

- `1 ≤ s.length ≤ 10⁴`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Vét cạn:** thử mọi cách chọn mỗi chữ cái một vị trí rồi so sánh, số tổ hợp bùng nổ.
- **Tư duy tham lam theo từ điển:** chuỗi nhỏ nhất là chuỗi có **ký tự đầu nhỏ nhất có thể**, rồi ký tự thứ hai nhỏ nhất có thể, ... Vì vậy, mỗi khi một chữ nhỏ hơn xuất hiện, ta muốn đẩy nó lên càng sớm càng tốt.
- **Câu hỏi mở khóa:** *khi chữ `c` đến và cuối kết quả đang là chữ lớn hơn `c`, có được bỏ chữ lớn đó đi không?* Chỉ được nếu chữ đó **còn xuất hiện ở phía sau**; nếu không, bỏ đi là mất nó vĩnh viễn.
- Kết quả được xây như một **ngăn xếp đơn điệu**: trước khi đẩy `c`, bật mọi chữ ở đỉnh vừa lớn hơn `c` vừa còn xuất hiện sau vị trí hiện tại.
- **Chi tiết dễ quên:** nếu `c` đã nằm trong ngăn xếp thì **bỏ qua** nó. Vị trí hiện có của `c` đã là tốt nhất: khi `c` được đẩy vào, mọi chữ lớn hơn có thể bật đã bị bật rồi.
- Cần biết trước **vị trí xuất hiện cuối cùng** của mỗi chữ: một lượt quét là đủ.

### Kiến thức cần có trước

- Ngăn xếp và ngăn xếp đơn điệu (chương Ngăn xếp, ví dụ [84. Largest Rectangle in Histogram](#p0084)).
- So sánh chuỗi theo thứ tự từ điển.
- Mảng/bảng băm ghi vị trí cuối cùng của mỗi ký tự.

### Ý tưởng và sơ đồ

Quyết định cho mỗi ký tự:

```mermaid
flowchart TD
    C["Ký tự c tại vị trí i"] --> IN{"c đã có trong ngăn xếp?"}
    IN -- "có" --> SKIP(["Bỏ qua"])
    IN -- "không" --> TOP{"đỉnh > c và<br/>đỉnh còn xuất hiện sau i?"}
    TOP -- "có" --> POP["Bật đỉnh, đánh dấu chưa có"] --> TOP
    TOP -- "không" --> PUSH(["Đẩy c, đánh dấu đã có"])
```

Chạy với `s = "cbacdcbc"` (vị trí cuối: a→2, b→6, c→7, d→4):

```mermaid
flowchart LR
    A["c: [c]"] --> B["b: bật c (còn ở 7)<br/>[b]"]
    B --> C2["a: bật b (còn ở 6)<br/>[a]"]
    C2 --> D["c: [a, c]"]
    D --> E["d: [a, c, d]"]
    E --> F["c: đã có, bỏ qua"]
    F --> G["b: d không còn sau, dừng<br/>[a, c, d, b]"]
    G --> H["c: đã có, bỏ qua"]
    H --> R(["'acdb'"])
```

Ở bước chữ `b` thứ hai, đỉnh là `d` lớn hơn `b` nhưng `d` không còn xuất hiện nữa, nên phải giữ `d`.

### Các bước giải

1. Ghi `last[ch]` = vị trí cuối cùng của mỗi chữ.
2. Duyệt `i`, ký tự `c`:
   - nếu `c` đã trong ngăn xếp, bỏ qua;
   - khi đỉnh lớn hơn `c` và `last[đỉnh] > i`: bật đỉnh, bỏ đánh dấu;
   - đẩy `c`, đánh dấu.
3. Ghép ngăn xếp từ đáy lên đỉnh thành kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đẩy và bật tối đa một lần.
- **Bộ nhớ:** O(1) ngoài kết quả: ngăn xếp có tối đa 26 chữ.

### Sau bài này bạn nên biết

- Mẫu **"chuỗi con nhỏ nhất theo từ điển"**: ngăn xếp đơn điệu tăng, bật phần tử lớn khi còn "hàng dự trữ" phía sau.
- Điều kiện bật luôn gồm hai phần: **có lợi** (đỉnh lớn hơn) và **an toàn** (còn cơ hội lấy lại).
- Mảng đánh dấu "đã có trong ngăn xếp" tránh chèn trùng và là chìa khóa đúng đắn.

### Bài nâng cao gợi ý

- [1081. Smallest Subsequence of Distinct Characters](#p1081): cùng bài với cách phát biểu khác.
- [402. Remove K Digits](#p0402): ngăn xếp đơn điệu với ngân sách xóa k chữ số.
- [321. Create Maximum Number](11-tham-lam.md#p0321): ngăn xếp đơn điệu để chọn dãy con lớn nhất, rồi trộn hai dãy.

### Bài liên quan (cùng tag)

- [402. Remove K Digits](#p0402) (Greedy, Monotonic Stack, Stack, String)
- [1081. Smallest Subsequence of Distinct Characters](#p1081) (Greedy, Monotonic Stack, Stack, String)
- [2030. Smallest K-Length Subsequence With Occurrences of a Letter](04-xu-ly-chuoi.md#p2030) (Greedy, Monotonic Stack, Stack, String)
- [3816. Lexicographically Smallest String After Deleting Duplicate Characters](04-xu-ly-chuoi.md#p3816) (Greedy, Monotonic Stack, Stack, String)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Greedy, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Greedy, Monotonic Stack, Stack)

---

## <a id="p0385"></a>385. Mini Parser

**Độ khó:** Trung bình · **Tag:** String, Stack, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/mini-parser/) · [Lời giải 4 ngôn ngữ](../../medium/0385-mini-parser/) · **[▶ Xem hoạt hình](../../medium/0385-mini-parser/animation.html)**

### Bài toán hỏi gì

Một chuỗi mô tả hoặc một số nguyên, hoặc một danh sách trong ngoặc vuông, các phần tử cách nhau bởi dấu phẩy, mỗi phần tử lại là số nguyên hoặc danh sách cùng dạng (không có khoảng trắng, luôn hợp lệ). Hãy dựng cấu trúc `NestedInteger` tương ứng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deserialize(s: string) → NestedInteger`

```text
s = "324"
→ 324

s = "[123,[456,[789]]]"
→ [123, [456, [789]]]

s = "[]"
→ []
```

- `NestedInteger` là một số nguyên hoặc một danh sách các `NestedInteger`.

### Giải thích ví dụ

Ở ví dụ thứ hai, danh sách ngoài cùng có hai phần tử: số `123` và một danh sách con. Danh sách con lại gồm số `456` và danh sách `[789]`. Ở ví dụ đầu, chuỗi không có ngoặc vuông nên kết quả chỉ là số nguyên `324`.

### Giới hạn

- `1 ≤ s.length ≤ 5·10⁴`
- `s` gồm các chữ số, dấu ngoặc vuông `"[]"`, dấu âm `'-'` và dấu phẩy `','`
- `s` là dạng chuỗi hóa của một `NestedInteger` hợp lệ
- Mọi giá trị trong dữ liệu vào nằm trong khoảng `[-10⁶, 10⁶]`

### Cách nghĩ

- **Nhận ra ngữ pháp:** một *giá trị* là một *số*, hoặc `[` rồi các *giá trị* cách nhau bởi `,` rồi `]`. Định nghĩa đệ quy như vậy gợi ngay hai hướng: **đệ quy đi xuống** (mỗi lần gặp `[` gọi lại hàm phân tích), hoặc **ngăn xếp**.
- **Vì sao ngăn xếp hợp:** ngoặc mở **sau cùng** thì đóng **trước tiên**, đúng kiểu vào sau ra trước. Tại mỗi thời điểm, các danh sách "đang mở" xếp chồng lên nhau, và danh sách ở đỉnh là nơi phần tử mới phải được thêm vào.
- **Câu hỏi then chốt:** mỗi ký tự đòi ta làm gì với ngăn xếp?
  - `[`: mở một danh sách mới, đẩy lên đỉnh;
  - chữ số hoặc `-`: đọc trọn một số rồi thêm vào danh sách ở đỉnh;
  - `]`: danh sách ở đỉnh đã xong, lấy ra và thêm vào danh sách bên dưới (cha của nó); nếu không còn gì bên dưới thì đó là kết quả;
  - `,`: không cần làm gì, vì số tự kết thúc khi hết chữ số.
- **Trường hợp riêng:** chuỗi không bắt đầu bằng `[` là một số đơn, xử lý ngay từ đầu.
- Đệ quy đi xuống cũng đúng và bám sát ngữ pháp; ngăn xếp tường minh thì tránh được đệ quy quá sâu với chuỗi kiểu `[[[[...]]]]`.

### Kiến thức cần có trước

- Ngăn xếp và bài toán ngoặc ([20. Valid Parentheses](#p0020)).
- Đọc một số nguyên có dấu từ chuỗi ([8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008)).
- Giao diện `NestedInteger`: khởi tạo rỗng là danh sách, `NestedInteger(v)` là một số, `add(elem)` thêm phần tử.

### Ý tưởng và sơ đồ

Hành động theo từng ký tự:

```mermaid
flowchart TD
    C{"Ký tự hiện tại?"} -- "'['" --> O["đẩy NestedInteger() rỗng"]
    C -- "chữ số hoặc '-'" --> N["đọc hết chữ số<br/>đỉnh.add(NestedInteger(số))"]
    C -- "']'" --> P["done = lấy đỉnh ra"]
    P --> Q{"Ngăn xếp còn phần tử?"}
    Q -- "Có" --> A["đỉnh.add(done)"]
    Q -- "Không" --> R(["kết quả = done"])
    C -- "','" --> K["bỏ qua"]
```

Lần theo chuỗi `[123,[456,[789]]]`, ghi nội dung ngăn xếp từ đáy lên đỉnh:

```mermaid
flowchart LR
    A["'[': [ ]"] --> B["123: [123]"]
    B --> C["'[': [123] [ ]"]
    C --> D["456: [123] [456]"]
    D --> E["'[': [123] [456] [ ]"]
    E --> F["789: [123] [456] [789]"]
    F --> G["']': [123] [456,[789]]"]
    G --> H["']': [123,[456,[789]]]"]
    H --> I(["']': ngăn xếp rỗng<br/>trả kết quả"])
```

`NestedInteger` có sẵn trong `tools/` cho cả bốn ngôn ngữ; bộ kiểm thử đọc cấu trúc trả về thành JSON lồng nhau để so sánh.

### Các bước giải

1. Nếu `s[0]` không phải `[`: trả `NestedInteger(int(s))`.
2. Duyệt chỉ số `i` từ đầu chuỗi:
   - `[`: đẩy `NestedInteger()`;
   - `-` hoặc chữ số: tìm vị trí `j` hết số, thêm `NestedInteger(int(s[i:j]))` vào đỉnh, tiếp tục từ `j`;
   - `]`: lấy `done` ra; nếu ngăn xếp còn thì thêm `done` vào đỉnh, ngược lại `result = done`.
3. Trả `result`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đọc một lần.
- **Bộ nhớ:** O(d) cho ngăn xếp với d là độ sâu lồng nhau (chưa kể kết quả).

### Sau bài này bạn nên biết

- Mẫu **phân tích cú pháp bằng ngăn xếp**: mở ngoặc thì đẩy một "khung" mới, đóng ngoặc thì gộp khung đỉnh vào khung bên dưới. Cùng mẫu này giải bài máy tính có ngoặc và giải mã chuỗi lồng nhau.
- Viết ngữ pháp ra trước (dù chỉ trong đầu) giúp chọn giữa đệ quy đi xuống và ngăn xếp.
- Đọc số: nhớ dấu `-`, nhiều chữ số liên tiếp, và số `0`.
- Bài này là chiều ngược của [341. Flatten Nested List Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0341): một bên dựng cấu trúc lồng nhau, một bên duỗi nó ra; cả hai đều dùng ngăn xếp thay cho đệ quy.

### Bài nâng cao gợi ý

- [341. Flatten Nested List Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0341): duyệt lười cấu trúc `NestedInteger` vừa dựng.
- [394. Decode String](#p0394): chuỗi có ngoặc lồng nhau, mỗi khung trên ngăn xếp giữ phần chuỗi đang dựng và số lần lặp.
- [224. Basic Calculator](#p0224): biểu thức có ngoặc, mở ngoặc thì lưu trạng thái lên ngăn xếp.
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): thiết kế cả hai chiều chuyển đổi giữa cấu trúc và chuỗi.

### Bài liên quan (cùng tag)

- [388. Longest Absolute File Path](#p0388) (Depth-First Search, Stack, String)
- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [71. Simplify Path](#p0071) (Stack, String)
- [79. Word Search](09-quay-lui.md#p0079) (Depth-First Search, String)
- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Depth-First Search, Stack)

---

## <a id="p0388"></a>388. Longest Absolute File Path

**Độ khó:** Trung bình · **Tag:** String, Stack, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-absolute-file-path/) · [Lời giải 4 ngôn ngữ](../../medium/0388-longest-absolute-file-path/) · **[▶ Xem hoạt hình](../../medium/0388-longest-absolute-file-path/animation.html)**

### Bài toán hỏi gì

Một cây thư mục được ghi thành nhiều dòng; số ký tự tab ở đầu dòng cho biết độ sâu. Tên có dấu chấm là tệp, còn lại là thư mục. Hãy tìm độ dài lớn nhất của đường dẫn đầy đủ (nối bằng `/`) dẫn tới một **tệp**; không có tệp thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lengthLongestPath(input: string) → int`

```text
input = "dir\n\tsubdir1\n\tsubdir2\n\t\tfile.ext"
→ 20

input = "dir\n\tsubdir1\n\t\tfile1.ext\n\t\tsubsubdir1\n\tsubdir2\n\t\tsubsubdir2\n\t\t\tfile2.ext"
→ 32

input = "a"
→ 0
```

### Giải thích ví dụ

Tệp duy nhất `file.ext` nằm trong `subdir2`, còn `subdir2` nằm trong `dir`. Đường dẫn đầy đủ là `dir/subdir2/file.ext`, dài `3 + 1 + 7 + 1 + 8 = 20` ký tự, tính cả hai dấu `/`.

### Giới hạn

- `1 ≤ input.length ≤ 10⁴`
- `input` có thể chứa chữ cái tiếng Anh viết thường hoặc viết hoa, ký tự xuống dòng `'\n'`, ký tự tab `'\t'`, dấu chấm `'.'`, dấu cách `' '` và chữ số
- Mọi tên tệp và tên thư mục đều có độ dài dương

### Cách nghĩ

- **Ngây thơ:** dựng hẳn cây thư mục (nút, con, cha) rồi DFS để tính độ dài mọi đường dẫn. Làm được, nhưng tốn công và tốn bộ nhớ không cần thiết.
- **Nhận xét quan trọng:** thứ tự các dòng chính là thứ tự **duyệt trước (pre-order)** của cây. Khi đọc một mục ở độ sâu `d`, tổ tiên của nó chính là **thư mục cuối cùng đã gặp** ở mỗi độ sâu `0, 1, ..., d-1`. Mọi thư mục sâu hơn `d` đã gặp trước đó thuộc về nhánh đã đóng, không bao giờ cần nữa.
- "Giữ phần nông, bỏ phần sâu khi quay lên" là hành vi của một **ngăn xếp**, và ở đây ngăn xếp được đánh chỉ số theo độ sâu.
- **Câu hỏi mở khóa:** *"Ta cần nhớ gì về mỗi tổ tiên?"* Không cần tên, chỉ cần **độ dài đường dẫn tới nó** (kể cả dấu `/`). Gọi `prefix[d]` là độ dài đường dẫn cha của một mục ở độ sâu `d`.
- Gặp thư mục ở độ sâu `d`: cắt ngăn xếp còn `d + 1` phần tử rồi đẩy `prefix[d] + len + 1`. Gặp tệp: chỉ cập nhật đáp án `prefix[d] + len`, không đẩy gì.

### Kiến thức cần có trước

- Ngăn xếp và ý tưởng "đóng mở" theo độ sâu (như [20. Valid Parentheses](#p0020)).
- Duyệt cây theo thứ tự trước (pre-order), xem [144. Binary Tree Preorder Traversal](13-cay-nhi-phan.md#p0144).
- Tách chuỗi theo `\n` và đếm ký tự `\t` đầu dòng.

### Ý tưởng và sơ đồ

Cây trong ví dụ thứ hai của đề:

```mermaid
flowchart TD
    D["dir (độ sâu 0)"] --> S1["subdir1"]
    D --> S2["subdir2"]
    S1 --> F1["file1.ext"]
    S1 --> SS1["subsubdir1"]
    S2 --> SS2["subsubdir2"]
    SS2 --> F2["file2.ext"]
```

Ngăn xếp `prefix` thay đổi theo từng dòng (giá trị là độ dài tích lũy kèm dấu `/`):

```mermaid
flowchart TD
    A["dir: prefix = [0, 4]"] --> B["subdir1: prefix = [0, 4, 12]"]
    B --> C["file1.ext (tệp): 12 + 9 = 21, best = 21"]
    C --> E["subsubdir1: prefix = [0, 4, 12, 23]"]
    E --> F["subdir2 (độ sâu 1): cắt rồi đẩy → [0, 4, 12]"]
    F --> G["subsubdir2: prefix = [0, 4, 12, 23]"]
    G --> H["file2.ext: 23 + 9 = 32, best = 32"]
    H --> R(["Trả về 32"])
```

Chú ý dòng `subdir2`: ngăn xếp bị cắt về độ sâu 1 trước khi đẩy, nên thông tin của `subsubdir1` biến mất đúng lúc.

### Các bước giải

1. Khởi tạo `prefix = [0]`, `best = 0`.
2. Tách đầu vào theo `\n`. Với mỗi dòng, đếm tab đầu dòng để có `depth`, phần còn lại có độ dài `len`.
3. Nếu tên chứa dấu chấm: `best = max(best, prefix[depth] + len)`.
4. Nếu không: giữ lại `depth + 1` phần tử đầu của `prefix`, rồi đẩy `prefix[depth] + len + 1`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài chuỗi đầu vào; mỗi ký tự được xem một số lần hằng.
- **Bộ nhớ:** O(độ sâu) cho ngăn xếp, cộng O(n) cho các dòng đã tách.

### Sau bài này bạn nên biết

- Dữ liệu dạng cây được **tuần tự hóa theo pre-order kèm độ sâu** có thể xử lý bằng ngăn xếp mà không cần dựng cây.
- Chỉ lưu **thông tin tổng hợp** (độ dài) thay vì cả chuỗi đường dẫn.
- Bẫy: thư mục cũng có thể chứa dấu chấm trong một số biến thể, nhưng ở bài này dấu chấm nghĩa là tệp. Đừng quên `+1` cho dấu `/` và đừng cộng `/` cho tệp.
- Bẫy: chuỗi đầu vào chứa ký tự xuống dòng và tab **thật**, không phải chuỗi gồm dấu `\` và chữ `n`.

### Bài nâng cao gợi ý

- [71. Simplify Path](#p0071): chuẩn hóa đường dẫn Unix bằng ngăn xếp.
- [394. Decode String](#p0394): ngăn xếp lưu "trạng thái tạm dừng" khi đi sâu vào ngoặc lồng nhau.
- [331. Verify Preorder Serialization of a Binary Tree](04-xu-ly-chuoi.md#p0331): lập luận trên chuỗi pre-order mà không dựng cây.

### Bài liên quan (cùng tag)

- [385. Mini Parser](#p0385) (Depth-First Search, Stack, String)
- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [71. Simplify Path](#p0071) (Stack, String)
- [79. Word Search](09-quay-lui.md#p0079) (Depth-First Search, String)
- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Depth-First Search, Stack)

---

## <a id="p0394"></a>394. Decode String

**Độ khó:** Trung bình · **Tag:** String, Stack, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/decode-string/) · [Lời giải 4 ngôn ngữ](../../medium/0394-decode-string/) · **[▶ Xem hoạt hình](../../medium/0394-decode-string/animation.html)**

### Bài toán hỏi gì

Giải nén một chuỗi được mã hóa theo quy tắc `k[đoạn]`, nghĩa là `đoạn` được lặp `k` lần. Các cặp ngoặc có thể lồng nhau và số `k` có thể có nhiều chữ số.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `decodeString(s: string) → string`

```text
s = "3[a]2[bc]"
→ "aaabcbc"

s = "3[a2[c]]"
→ "accaccacc"

s = "2[abc]3[cd]ef"
→ "abcabccdcdcdef"
```

### Giải thích ví dụ

`3[a]` thành `aaa` và `2[bc]` thành `bcbc`, nối lại được `"aaabcbc"`. Ở ví dụ thứ hai, bên trong ngoặc ngoài là `a2[c] = acc`, lặp 3 lần thành `"accaccacc"`.

### Giới hạn

- `1 ≤ s.length ≤ 30`
- `s` gồm chữ cái tiếng Anh viết thường, chữ số và dấu ngoặc vuông `'[]'`
- `s` chắc chắn là chuỗi hợp lệ
- Mọi số nguyên trong `s` nằm trong khoảng `[1, 300]`

### Cách nghĩ

- **Cách nghĩ tự nhiên là đệ quy:** gặp `k[` thì gọi hàm giải nén phần bên trong cho tới `]` tương ứng, lấy kết quả lặp `k` lần rồi đi tiếp. Lời giải này đúng và đẹp.
- **Nhận xét:** mọi đệ quy đều có thể biến thành vòng lặp với **ngăn xếp tường minh**. Ở đây, khi gặp `[`, ta đang "tạm dừng" công việc hiện tại (phần chuỗi đã dựng được và con số đứng trước dấu ngoặc) để đi vào bên trong. Khi gặp `]`, ta "quay lại" công việc đã tạm dừng.
- **Câu hỏi mở khóa:** *"Lúc mở ngoặc, cần cất đi những gì để khi đóng ngoặc có thể ghép lại?"* Đúng hai thứ: **chuỗi trước ngoặc** (`prefix`) và **số lần lặp** (`k`). Vậy ngăn xếp chứa các cặp `(prefix, k)`.
- Khi đóng ngoặc: `cur = prefix + cur * k`. Chuỗi bên trong đã hoàn chỉnh (mọi ngoặc lồng sâu hơn đã được xử lý trước), nên phép ghép này luôn đúng.
- Số nhiều chữ số được đọc dần: `num = num * 10 + chữ số`, giống như đọc số nguyên từ chuỗi.

### Kiến thức cần có trước

- Ngăn xếp và bài khớp ngoặc [20. Valid Parentheses](#p0020).
- Đệ quy và mối liên hệ giữa đệ quy với ngăn xếp.
- Đọc số nhiều chữ số từ chuỗi, như ở [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008).

### Ý tưởng và sơ đồ

Theo dõi `"3[a2[c]]"`:

```mermaid
flowchart TD
    A["'3': num = 3"] --> B["'[': đẩy ('', 3)<br/>cur = '', num = 0"]
    B --> C["'a': cur = 'a'"]
    C --> D["'2': num = 2"]
    D --> E["'[': đẩy ('a', 2)<br/>cur = ''"]
    E --> F["'c': cur = 'c'"]
    F --> G["']': lấy ('a', 2)<br/>cur = 'a' + 'cc' = 'acc'"]
    G --> H["']': lấy ('', 3)<br/>cur = 'accaccacc'"]
    H --> R(["Kết quả 'accaccacc'"])
```

Cách xử lý từng loại ký tự:

```mermaid
flowchart LR
    X{"Ký tự?"} -- "chữ số" --> N["num = num·10 + d"]
    X -- "'['" --> P["đẩy (cur, num)<br/>cur = '', num = 0"]
    X -- "']'" --> Q["lấy (prefix, k)<br/>cur = prefix + cur·k"]
    X -- "chữ cái" --> C["cur += ký tự"]
```

### Các bước giải

1. Khởi tạo `cur = ""`, `num = 0`, ngăn xếp rỗng.
2. Duyệt từng ký tự:
   - chữ số: `num = num * 10 + chữ số`;
   - `[`: đẩy `(cur, num)`, đặt lại `cur = ""`, `num = 0`;
   - `]`: lấy `(prefix, k)`, gán `cur = prefix + cur` lặp `k` lần;
   - chữ cái: nối vào `cur`.
3. Trả về `cur`.

### Độ phức tạp

- **Thời gian:** O(L · d) trong trường hợp xấu, với L là độ dài kết quả và d là độ sâu lồng ngoặc, vì mỗi lần đóng ngoặc sao chép lại phần đã giải nén.
- **Bộ nhớ:** O(L) cho các chuỗi tạm và ngăn xếp.

### Sau bài này bạn nên biết

- Mẫu **"ngăn xếp lưu ngữ cảnh"**: mỗi khi đi vào một cấp lồng nhau, cất ngữ cảnh hiện tại; khi ra, lấy lại và ghép.
- Đệ quy và ngăn xếp tường minh là hai cách viết của cùng một ý tưởng; chọn cách dễ viết đúng hơn.
- Bẫy: số có nhiều chữ số (`10[a]`), và chữ cái nằm ngoài mọi ngoặc (`ab2[c]`).
- Dùng bộ dựng chuỗi (`StringBuilder`, mảng rồi `join`) để tránh nối chuỗi lặp lại quá tốn kém.

### Bài nâng cao gợi ý

- [224. Basic Calculator](#p0224): cùng mẫu ngăn xếp lưu ngữ cảnh khi gặp ngoặc, áp dụng cho biểu thức có dấu.
- [726. Number of Atoms](04-xu-ly-chuoi.md#p0726): ngoặc lồng nhau kèm hệ số nhân, gần như anh em sinh đôi của bài này.
- [1190. Reverse Substrings Between Each Pair of Parentheses](#p1190): đảo chuỗi theo từng cấp ngoặc bằng ngăn xếp.
- [150. Evaluate Reverse Polish Notation](#p0150): tính biểu thức hậu tố, bài ngăn xếp cơ bản cần nắm.

### Bài liên quan (cùng tag)

- [224. Basic Calculator](#p0224) (Recursion, Stack, String)
- [736. Parse Lisp Expression](04-xu-ly-chuoi.md#p0736) (Recursion, Stack, String)
- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Recursion, Stack, String)
- [1106. Parsing A Boolean Expression](#p1106) (Recursion, Stack, String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion, String)
- [20. Valid Parentheses](#p0020) (Stack, String)

---

## <a id="p0402"></a>402. Remove K Digits

**Độ khó:** Trung bình · **Tag:** String, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-k-digits/) · [Lời giải 4 ngôn ngữ](../../medium/0402-remove-k-digits/) · **[▶ Xem hoạt hình](../../medium/0402-remove-k-digits/animation.html)**

### Bài toán hỏi gì

Cho một số nguyên dạng chuỗi chữ số và số `k`. Xóa đúng `k` chữ số (giữ nguyên thứ tự các chữ số còn lại) sao cho số thu được nhỏ nhất, trả về không có số 0 ở đầu, hoặc `"0"` nếu không còn gì.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeKdigits(num: string, k: int) → string`

```text
num = "1432219", k = 3
→ "1219"

num = "10200", k = 1
→ "200"

num = "10", k = 2
→ "0"
```

### Giải thích ví dụ

Xóa `4`, `3` và một chữ số `2` khỏi `"1432219"` thì còn `"1219"`, nhỏ nhất trong các số 4 chữ số tạo được. Ở ví dụ thứ hai, xóa `1` khỏi `"10200"` còn `"0200"`, bỏ số 0 ở đầu thành `"200"`.

### Giới hạn

- `1 ≤ k ≤ num.length ≤ 10⁵`
- `num` chỉ gồm các chữ số
- `num` không có số 0 ở đầu, trừ trường hợp chính nó là số 0

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn `k` vị trí để xóa, có C(n, k) cách, quá lớn.
- **Tham lam từng bước:** mỗi lần xóa một chữ số, xóa chữ số nào? So sánh hai số cùng độ dài thì **chữ số bên trái quyết định trước**. Vậy ta muốn chữ số đầu tiên nhỏ nhất có thể, rồi chữ số thứ hai, v.v.
- **Quan sát then chốt:** nếu có một chỗ `a > b` với `b` đứng ngay sau `a`, thì xóa `a` làm số nhỏ đi ngay tại vị trí đó. Chỗ "đỉnh" đầu tiên (chữ số lớn hơn chữ số kế tiếp) là chữ số nên xóa.
- Lặp lại "tìm đỉnh đầu tiên" k lần sẽ mất O(nk). Nhận xét thêm: sau khi xóa, phần bên trái luôn **không giảm**, nên ta chỉ cần nhìn chữ số cuối của phần đã giữ. Đó chính là **ngăn xếp đơn điệu tăng**: chữ số mới nhỏ hơn đỉnh ngăn xếp thì bật đỉnh ra (đó là một lần xóa), cho tới khi hết lượt xóa.
- Nếu duyệt xong mà vẫn còn lượt xóa, dãy trong ngăn xếp không giảm, nên những chữ số lớn nhất nằm ở cuối: cắt bỏ `k` chữ số cuối.

### Kiến thức cần có trước

- Ngăn xếp và mẫu **ngăn xếp đơn điệu** ([84. Largest Rectangle in Histogram](#p0084), [739. Daily Temperatures](#p0739)).
- So sánh số dưới dạng chuỗi: cùng độ dài thì so từ trái sang.
- Xử lý số 0 ở đầu chuỗi.

### Ý tưởng và sơ đồ

Vết chạy với `num = "1432219"`, `k = 3`:

```mermaid
flowchart LR
    A["1 → [1]"] --> B["4 → [1,4]"]
    B --> C["3 < 4: bỏ 4 (k=2)<br/>[1,3]"]
    C --> D["2 < 3: bỏ 3 (k=1)<br/>[1,2]"]
    D --> E["2 → [1,2,2]"]
    E --> F["1 < 2: bỏ 2 (k=0)<br/>[1,2,1]"]
    F --> G["9 → [1,2,1,9]"]
    G --> R(["Kết quả 1219"])
```

Quy tắc xử lý mỗi chữ số:

```mermaid
flowchart TD
    X["Chữ số c"] --> Q{"k > 0 và đỉnh > c?"}
    Q -- "Có" --> P["Bật đỉnh, k = k - 1"] --> Q
    Q -- "Không" --> PUSH["Đẩy c vào ngăn xếp"]
    PUSH --> DONE{"Hết chuỗi?"}
    DONE -- "Chưa" --> X
    DONE -- "Rồi" --> CUT["Cắt k chữ số cuối<br/>bỏ số 0 đầu, rỗng thì '0'"]
```

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Với mỗi chữ số `c`: khi còn `k > 0` và đỉnh lớn hơn `c`, bật đỉnh và giảm `k`. Sau đó đẩy `c`.
3. Nếu `k` còn dư, bỏ `k` chữ số cuối.
4. Bỏ các số 0 đầu; nếu rỗng trả `"0"`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chữ số vào và ra ngăn xếp tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Bài "chọn dãy con giữ thứ tự sao cho nhỏ nhất/lớn nhất theo thứ tự từ điển" gần như luôn dùng **ngăn xếp đơn điệu tham lam**.
- Đừng quên hai trường hợp biên: còn lượt xóa sau khi duyệt (dãy đã không giảm) và số 0 ở đầu.
- Không chuyển chuỗi sang số nguyên: chuỗi có thể dài hàng chục nghìn chữ số.

### Bài nâng cao gợi ý

- [316. Remove Duplicate Letters](#p0316): cùng ngăn xếp đơn điệu, thêm điều kiện mỗi chữ cái xuất hiện đúng một lần.
- [1673. Find the Most Competitive Subsequence](#p1673): gần như cùng bài, giữ lại đúng k phần tử thay vì xóa k.
- [321. Create Maximum Number](11-tham-lam.md#p0321): ghép hai dãy lớn nhất từ hai mảng, dùng mẫu này làm bước con.

### Bài liên quan (cùng tag)

- [316. Remove Duplicate Letters](#p0316) (Greedy, Monotonic Stack, Stack, String)
- [1081. Smallest Subsequence of Distinct Characters](#p1081) (Greedy, Monotonic Stack, Stack, String)
- [2030. Smallest K-Length Subsequence With Occurrences of a Letter](04-xu-ly-chuoi.md#p2030) (Greedy, Monotonic Stack, Stack, String)
- [3816. Lexicographically Smallest String After Deleting Duplicate Characters](04-xu-ly-chuoi.md#p3816) (Greedy, Monotonic Stack, Stack, String)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Greedy, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Greedy, Monotonic Stack, Stack)

---

## <a id="p0456"></a>456. 132 Pattern

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Stack, Monotonic Stack, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/132-pattern/) · [Lời giải 4 ngôn ngữ](../../medium/0456-132-pattern/) · **[▶ Xem hoạt hình](../../medium/0456-132-pattern/animation.html)**

### Bài toán hỏi gì

Kiểm tra xem mảng có ba vị trí `i < j < k` mà giá trị có "hình dạng 1-3-2" không: phần tử đầu nhỏ nhất, phần tử giữa lớn nhất, phần tử cuối nằm **chặt** giữa hai giá trị kia.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `find132pattern(nums: int[]) → bool`

```text
nums = [1, 2, 3, 4]
→ false

nums = [3, 1, 4, 2]
→ true

nums = [-1, 3, 2, 0]
→ true
```

### Giải thích ví dụ

Ở ví dụ thứ hai, lấy `1`, `4`, `2` theo đúng thứ tự trong mảng: `1` nhỏ nhất, `4` lớn nhất, còn `2` nằm giữa hai số đó. Ở ví dụ đầu, mảng luôn tăng nên phần tử đứng sau không bao giờ nhỏ hơn phần tử đứng giữa, kết quả là `false`.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 2·10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** ba vòng lặp, O(n³). Cải tiến dễ: cố định `j` làm "3", lấy "1" là giá trị nhỏ nhất bên trái `j` (tiền tố nhỏ nhất), rồi quét bên phải tìm "2": O(n²).
- **Câu hỏi then chốt:** cố định phần tử nào thì thông tin cần nhớ là **đơn điệu**? Hãy quét **từ phải sang trái** và thử để mỗi phần tử làm "1". Khi đó ta chỉ cần biết: *trong các cặp `(3, 2)` ở bên phải, giá trị "2" lớn nhất có thể là bao nhiêu?* Gọi nó là `third`. Phần tử hiện tại là "1" hợp lệ nếu nó nhỏ hơn `third`.
- Duy trì `third` bằng **ngăn xếp đơn điệu**: ngăn xếp giữ các giá trị đã gặp (bên phải), không tăng từ đáy lên đỉnh. Khi gặp `x` mới, mọi giá trị trên đỉnh nhỏ hơn `x` đều nằm bên phải `x` và nhỏ hơn nó, tức là "2" hợp lệ cho "3" là `x`. Bật hết chúng ra, và giá trị bật ra sau cùng (lớn nhất) thành `third`.
- **Vì sao vứt được các giá trị đã bật?** Chúng đã được "tiêu thụ" làm "2"; còn vai trò "3" của chúng thì `x` (lớn hơn và nằm bên trái) làm tốt hơn. Mỗi phần tử vào và ra ngăn xếp một lần, nên tổng là O(n).
- `third` chỉ có thể **tăng**: mọi giá trị còn trong ngăn xếp, hoặc được đẩy vào sau mà không kết thúc thuật toán, đều không nhỏ hơn `third` hiện tại.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu ([739. Daily Temperatures](#p0739), [496. Next Greater Element I](#p0496)).
- Tư duy "cố định một vai trò, nhớ thông tin tốt nhất cho các vai trò còn lại".
- Tiền tố nhỏ nhất ([121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121)) cho lời giải O(n²) trung gian.

### Ý tưởng và sơ đồ

Xử lý mỗi phần tử khi quét từ phải sang trái:

```mermaid
flowchart TD
    X["Phần tử x (từ phải sang trái)"] --> Q1{"x < third?"}
    Q1 -- "Có" --> T(["Tìm thấy: x là 1, third là 2"])
    Q1 -- "Không" --> Q2{"Đỉnh stack < x?"}
    Q2 -- "Có" --> P["third = pop()<br/>(x làm 3 cho giá trị đó)"] --> Q2
    Q2 -- "Không" --> PU["push(x)"]
```

Lần theo `[3, 1, 4, 2]` (đọc từ phải sang trái):

```mermaid
flowchart LR
    A["x = 2<br/>stack = [2]<br/>third = -∞"] --> B["x = 4: bật 2<br/>third = 2<br/>stack = [4]"]
    B --> C["x = 1: 1 < 2"]
    C --> R(["true: bộ (1, 4, 2)"])
```

### Các bước giải

1. `third = -∞`, ngăn xếp rỗng.
2. Duyệt `x` từ cuối mảng về đầu:
   1. Nếu `x < third`, trả về true.
   2. Khi đỉnh ngăn xếp nhỏ hơn `x`, bật ra và gán vào `third`.
   3. Đẩy `x` vào ngăn xếp.
3. Trả về false.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được đẩy và bật tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Với bài tìm mẫu nhiều phần tử, hãy chọn **vai trò để cố định** và **hướng quét** sao cho thông tin cần nhớ là một giá trị tốt nhất đơn điệu.
- Ngăn xếp đơn điệu không chỉ tìm "phần tử lớn hơn kế tiếp" mà còn duy trì được "cặp tốt nhất" như ở đây.
- Giá trị khởi tạo `-∞` phải nhỏ hơn mọi phần tử; trong C# dùng `long.MinValue` để tránh trùng với `int.MinValue`.
- Điều kiện là **chặt** (`1 < 2 < 3`): các giá trị bằng nhau không tạo mẫu.

### Bài nâng cao gợi ý

- [84. Largest Rectangle in Histogram](#p0084): ngăn xếp đơn điệu kinh điển, tìm biên trái phải gần nhất nhỏ hơn.
- [503. Next Greater Element II](#p0503): ngăn xếp đơn điệu trên mảng vòng.
- [334. Increasing Triplet Subsequence](11-tham-lam.md#p0334): mẫu "1-2-3" chỉ cần hai biến tham lam, so sánh để thấy vì sao "1-3-2" khó hơn.
- [907. Sum of Subarray Minimums](#p0907): ngăn xếp đơn điệu để đếm đóng góp của mỗi phần tử.

### Bài liên quan (cùng tag)

- [975. Odd Even Jump](10-quy-hoach-dong.md#p0975) (Array, Monotonic Stack, Ordered Set, Stack)
- [1574. Shortest Subarray to be Removed to Make Array Sorted](02-hai-con-tro.md#p1574) (Array, Binary Search, Monotonic Stack, Stack)
- [1793. Maximum Score of a Good Subarray](02-hai-con-tro.md#p1793) (Array, Binary Search, Monotonic Stack, Stack)
- [2454. Next Greater Element IV](#p2454) (Array, Binary Search, Monotonic Stack, Stack)
- [2736. Maximum Sum Queries](#p2736) (Array, Binary Search, Monotonic Stack, Stack)
- [2940. Find Building Where Alice and Bob Can Meet](#p2940) (Array, Binary Search, Monotonic Stack, Stack)

---

## <a id="p0496"></a>496. Next Greater Element I

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/next-greater-element-i/) · [Lời giải 4 ngôn ngữ](../../easy/0496-next-greater-element-i/) · **[▶ Xem hoạt hình](../../easy/0496-next-greater-element-i/animation.html)**

### Bài toán hỏi gì

Mảng `nums1` là tập con của `nums2`, các giá trị đều phân biệt. Với mỗi giá trị trong `nums1`, tìm giá trị **lớn hơn đầu tiên** nằm bên phải nó trong `nums2`; nếu không có thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `nextGreaterElement(nums1: int[], nums2: int[]) → int[]`

```text
nums1 = [4, 1, 2], nums2 = [1, 3, 4, 2]
→ [-1, 3, -1]

nums1 = [2, 4], nums2 = [1, 2, 3, 4]
→ [3, -1]

nums1 = [5], nums2 = [5]
→ [-1]
```

### Giải thích ví dụ

Trong `nums2 = [1, 3, 4, 2]`, bên phải `4` chỉ có `2`, nhỏ hơn, nên là `-1`. Bên phải `1` gặp ngay `3` lớn hơn, nên là `3`. Số `2` đứng cuối, không có gì bên phải, nên là `-1`.

### Giới hạn

- `1 ≤ nums1.length ≤ nums2.length ≤ 1000`
- `0 ≤ nums1[i], nums2[i] ≤ 10⁴`
- Các số nguyên trong `nums1` và trong `nums2` đôi một khác nhau
- Mọi số nguyên của `nums1` đều có trong `nums2`

### Cách nghĩ

- **Ngây thơ:** với mỗi giá trị của `nums1`, tìm vị trí của nó trong `nums2` rồi quét sang phải. Mất O(n · m).
- **Tách bài toán:** câu hỏi thực chất là "phần tử lớn hơn kế tiếp" cho **mọi** phần tử của `nums2`; `nums1` chỉ chọn ra một số câu trả lời. Tính hết cho `nums2` một lần, lưu vào bảng băm, rồi tra cứu.
- **Câu hỏi mở khóa:** *khi đọc một giá trị `x` mới, nó là đáp án cho ai?* Cho mọi phần tử đứng trước còn **chưa tìm được** đáp án và **nhỏ hơn `x`**. Những phần tử chưa có đáp án luôn tạo thành một dãy **giảm dần**: nếu một phần tử nhỏ đứng trước một phần tử lớn hơn nó, thì phần tử lớn hơn đó đã là đáp án của nó, và nó đã rời khỏi danh sách chờ.
- Vì vậy giữ chúng trong một **ngăn xếp đơn điệu giảm**: phần tử mới `x` lần lượt "giải phóng" các đỉnh nhỏ hơn nó, rồi tự nằm vào ngăn xếp chờ.

### Kiến thức cần có trước

- Ngăn xếp (xem [20. Valid Parentheses](#p0020)).
- Bảng băm để tra cứu theo giá trị (xem [1. Two Sum](01-mang-va-bang-bam.md#p0001)).

### Ý tưởng và sơ đồ

Duyệt `nums2 = [1, 3, 4, 2]`:

```mermaid
flowchart LR
    A["x=1<br/>stack: [1]"] --> B["x=3: pop 1, next[1]=3<br/>stack: [3]"]
    B --> C["x=4: pop 3, next[3]=4<br/>stack: [4]"]
    C --> D["x=2: 4 > 2, không pop<br/>stack: [4, 2]"]
    D --> E(["còn lại 4, 2: không có đáp án"])
```

Với `nums1 = [4, 1, 2]` ta tra bảng: `[-1, 3, -1]`.

Quy tắc khi gặp phần tử mới:

```mermaid
flowchart TD
    S["Đọc x"] --> Q{"stack khác rỗng và đỉnh < x?"}
    Q -- "Có" --> P["pop đỉnh v, next[v] = x"] --> Q
    Q -- "Không" --> U["push x"]
```

### Các bước giải

1. Duyệt `nums2`. Với mỗi `x`: khi đỉnh ngăn xếp nhỏ hơn `x`, lấy ra và ghi `next[đỉnh] = x`. Sau đó đẩy `x` vào.
2. Các giá trị còn lại trong ngăn xếp không có phần tử lớn hơn phía sau.
3. Với mỗi giá trị của `nums1`, trả về `next` của nó hoặc -1.

### Độ phức tạp

- **Thời gian:** O(n + m): mỗi phần tử của `nums2` được đẩy vào và lấy ra tối đa một lần.
- **Bộ nhớ:** O(m) cho ngăn xếp và bảng băm, với `m` là độ dài `nums2`.

### Sau bài này bạn nên biết

- **Ngăn xếp đơn điệu** là công cụ chuẩn cho câu hỏi "phần tử lớn hơn / nhỏ hơn gần nhất về một phía".
- Phân tích **khấu hao**: vòng `while` bên trong không làm thuật toán thành O(n²), vì tổng số lần `pop` không vượt quá số lần `push`.
- Tách "tính cho tất cả" khỏi "trả lời truy vấn" bằng bảng băm khi truy vấn là tập con.

### Bài nâng cao gợi ý

- [503. Next Greater Element II](#p0503): mảng vòng tròn, duyệt hai lượt với cùng ngăn xếp.
- [739. Daily Temperatures](#p0739): trả về khoảng cách tới phần tử lớn hơn, lưu chỉ số thay vì giá trị.
- [84. Largest Rectangle in Histogram](#p0084): ngăn xếp đơn điệu tìm biên trái phải để tính diện tích hình chữ nhật lớn nhất.

### Bài liên quan (cùng tag)

- [1124. Longest Well-Performing Interval](18-mang-cong-don-va-cay-fenwick.md#p1124) (Array, Hash Table, Monotonic Stack, Stack)
- [3542. Minimum Operations to Convert All Elements to Zero](#p3542) (Array, Hash Table, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)

---

## <a id="p0503"></a>503. Next Greater Element II

**Độ khó:** Trung bình · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/next-greater-element-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0503-next-greater-element-ii/) · **[▶ Xem hoạt hình](../../medium/0503-next-greater-element-ii/animation.html)**

### Bài toán hỏi gì

Mảng được xem là **vòng tròn**: đi qua phần tử cuối thì quay lại phần tử đầu. Với mỗi vị trí, tìm giá trị **lớn hơn đầu tiên** gặp được khi đi tiếp về phía trước (có quay vòng); nếu không có thì là -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `nextGreaterElements(nums: int[]) → int[]`

```text
nums = [1, 2, 1]
→ [2, -1, 2]

nums = [1, 2, 3, 4, 3]
→ [2, 3, 4, -1, 4]

nums = [5]
→ [-1]
```

### Giải thích ví dụ

Số `1` đầu gặp ngay `2` ở bên phải. Số `2` lớn nhất mảng nên không có số nào lớn hơn, là `-1`. Số `1` cuối vòng về đầu mảng, qua số `1` rồi gặp `2`, nên kết quả là `2`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-10⁹ ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** từ mỗi vị trí, đi tiếp tối đa `n - 1` bước (theo chỉ số `% n`) để tìm số lớn hơn. O(n²).
- **Nhớ lại bài không vòng tròn** ([496. Next Greater Element I](#p0496)): một ngăn xếp đơn điệu giữ các phần tử **còn đang chờ** đáp án; giá trị mới `x` trả lời cho mọi phần tử đang chờ nhỏ hơn nó. Mỗi phần tử vào ra một lần, O(n).
- **Câu hỏi mở khóa:** *vòng tròn thay đổi điều gì?* Chỉ thêm một khả năng: phần tử ở cuối có thể tìm được đáp án **ở phía đầu mảng**. Vậy sau lượt đầu, những phần tử còn trong ngăn xếp chỉ cần "nhìn" thêm phần đầu mảng một lần nữa.
- **Mẹo:** duyệt `2n` bước với chỉ số `i % n`, như thể nối mảng với chính nó. Lượt hai **chỉ trả lời**, không đẩy thêm, vì mọi vị trí đã nằm trong ngăn xếp từ lượt một.
- Lưu **chỉ số** chứ không lưu giá trị, vì có thể có giá trị trùng và ta cần ghi đáp án vào đúng ô.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu cho "phần tử lớn hơn kế tiếp" (xem [496. Next Greater Element I](#p0496)).
- Phép chia lấy dư để mô phỏng mảng vòng.

### Ý tưởng và sơ đồ

Mảng vòng được "trải phẳng" thành hai bản sao; lượt hai chỉ dùng để trả lời:

```mermaid
flowchart LR
    subgraph L1["Lượt 1: trả lời và đẩy"]
        a0["i=0"] --> a1["i=1"] --> a2["..."] --> a3["i=n-1"]
    end
    subgraph L2["Lượt 2: chỉ trả lời"]
        b0["i=n (0)"] --> b1["i=n+1 (1)"] --> b2["..."] --> b3["i=2n-1 (n-1)"]
    end
    a3 --> b0
```

Lần theo `nums = [3, 1, 2, 3, 0]` (ngăn xếp ghi giá trị cho dễ đọc, thực tế lưu chỉ số):

```mermaid
flowchart TD
    S1["i=0, x=3: đẩy<br/>stack: 3"] --> S2["i=1, x=1: đẩy<br/>stack: 3,1"]
    S2 --> S3["i=2, x=2: pop 1, ans[1]=2<br/>stack: 3,2"]
    S3 --> S4["i=3, x=3: pop 2, ans[2]=3<br/>3 không nhỏ hơn 3<br/>stack: 3,3"]
    S4 --> S5["i=4, x=0: đẩy<br/>stack: 3,3,0"]
    S5 --> S6["lượt 2, x=3: pop 0, ans[4]=3<br/>không đẩy"]
    S6 --> R(["còn 3,3 trong stack: -1<br/>kết quả [-1,2,3,-1,3]"])
```

Hai số 3 đều không có số lớn **hơn hẳn**, nên giữ -1. Đó là lý do so sánh dùng dấu `<` chặt.

### Các bước giải

1. Khởi tạo `result` toàn -1, ngăn xếp chỉ số rỗng.
2. Với `i` từ 0 đến `2n - 1`, đặt `x = nums[i % n]`.
3. Trong khi giá trị tại chỉ số ở đỉnh ngăn xếp nhỏ hơn `x`: lấy chỉ số đó ra, ghi `result[chỉ số] = x`.
4. Nếu `i < n`, đẩy `i` vào ngăn xếp.
5. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số được đẩy một lần và lấy ra tối đa một lần trong 2n bước.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- **Mảng vòng = duyệt hai lần với `i % n`**: mẹo chung, không cần thật sự sao chép mảng.
- Khi có giá trị trùng hoặc cần ghi vào vị trí, hãy lưu **chỉ số** trong ngăn xếp đơn điệu.
- Phân biệt `<` và `<=`: đề hỏi "lớn hơn hẳn" thì phần tử bằng nhau không trả lời cho nhau.
- Phần tử còn lại cuối cùng trong ngăn xếp luôn là giá trị lớn nhất (hoặc bằng nó), đáp án -1 là hợp lý.

### Bài nâng cao gợi ý

- [739. Daily Temperatures](#p0739): cùng ngăn xếp đơn điệu, trả về khoảng cách thay vì giá trị.
- [901. Online Stock Span](#p0901): ngăn xếp đơn điệu chạy trực tuyến, gộp các phần tử bị "nuốt".
- [84. Largest Rectangle in Histogram](#p0084): dùng ngăn xếp đơn điệu để tìm biên nhỏ hơn ở hai phía của mỗi cột.
- [556. Next Greater Element III](05-toan-va-bit.md#p0556): cùng tên nhưng là bài hoán vị kế tiếp của các chữ số.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p0636"></a>636. Exclusive Time of Functions

**Độ khó:** Trung bình · **Tag:** Array, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/exclusive-time-of-functions/) · [Lời giải 4 ngôn ngữ](../../medium/0636-exclusive-time-of-functions/) · **[▶ Xem hoạt hình](../../medium/0636-exclusive-time-of-functions/animation.html)**

### Bài toán hỏi gì

Một CPU đơn luồng ghi nhật ký mỗi khi một hàm bắt đầu hoặc kết thúc (có thể gọi lồng nhau, kể cả đệ quy). Với mỗi hàm, tính tổng thời gian CPU thực sự chạy **chính** hàm đó, không tính thời gian nằm trong các hàm con mà nó gọi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `exclusiveTime(n: int, logs: string[]) → int[]`

```text
n = 2, logs = ["0:start:0", "1:start:2", "1:end:5", "0:end:6"]
→ [3, 4]

n = 1
logs = ["0:start:0", "0:start:2", "0:end:5", "0:start:6", "0:end:6", "0:end:7"]
→ [8]

n = 2
logs = ["0:start:0", "0:start:2", "0:end:5", "1:start:6", "1:end:6", "0:end:7"]
→ [7, 1]
```

### Giải thích ví dụ

Hàm 0 chạy ở các đơn vị thời gian 0 và 1, rồi gọi hàm 1. Hàm 1 chiếm từ đầu đơn vị 2 đến hết đơn vị 5, tức 4 đơn vị. Sau đó hàm 0 chạy nốt đơn vị 6, tổng cộng `2 + 1 = 3`. Kết quả là `[3, 4]`.

### Giới hạn

- `1 ≤ n ≤ 100`
- `2 ≤ logs.length ≤ 500`
- `0 ≤ function_id < n`
- `0 ≤ timestamp ≤ 10⁹`
- Không có hai sự kiện bắt đầu nào xảy ra cùng một thời điểm
- Không có hai sự kiện kết thúc nào xảy ra cùng một thời điểm
- Mỗi bản ghi `"start"` của một hàm đều có một bản ghi `"end"` tương ứng

### Cách nghĩ

- **Ngây thơ:** với mỗi hàm, lấy thời điểm kết thúc trừ thời điểm bắt đầu rồi trừ đi thời gian của các hàm con. Cách này phải ghép cặp start/end và tính lại thời gian con, rất rối khi lồng nhiều tầng hoặc đệ quy.
- **Quan sát:** CPU đơn luồng nên tại mỗi thời điểm chỉ có **đúng một** hàm đang chạy: hàm được gọi gần nhất mà chưa kết thúc. "Gọi gần nhất, kết thúc trước" chính là **ngăn xếp** (call stack).
- **Câu hỏi mở khóa:** thay vì tính thời gian của từng hàm từ đầu đến cuối, hãy hỏi *"đoạn thời gian giữa hai dòng nhật ký liên tiếp thuộc về ai?"* Câu trả lời luôn là hàm đang ở đỉnh ngăn xếp. Ta chỉ cần một biến `prev` đánh dấu đầu đoạn chưa được tính.
- **Cái bẫy là quy ước thời gian:** `start` tại `t` nghĩa là đơn vị `t` đã thuộc hàm mới; `end` tại `t` nghĩa là đơn vị `t` vẫn thuộc hàm đang kết thúc. Vì vậy khi gặp `end` ta cộng `t - prev + 1` và đặt `prev = t + 1`.

### Kiến thức cần có trước

- Ngăn xếp và mô phỏng lời gọi hàm, như [20. Valid Parentheses](#p0020) (ghép ngoặc) và [155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155).
- Tách chuỗi theo ký tự phân cách.
- Cẩn thận với khoảng đóng và khoảng nửa mở khi đếm đơn vị thời gian.

### Ý tưởng và sơ đồ

Ví dụ: `0:start:0`, `1:start:2`, `1:end:5`, `0:end:6` với hai hàm.

```mermaid
sequenceDiagram
    participant S as Ngăn xếp
    participant R as Kết quả
    Note over S: 0:start:0, prev = 0
    S->>S: đẩy 0
    Note over S: 1:start:2, đỉnh là 0
    S->>R: hàm 0 nhận 2 - 0 = 2
    S->>S: đẩy 1, prev = 2
    Note over S: 1:end:5
    S->>R: hàm 1 nhận 5 - 2 + 1 = 4
    S->>S: lấy ra 1, prev = 6
    Note over S: 0:end:6
    S->>R: hàm 0 nhận 6 - 6 + 1 = 1
    Note over R: Kết quả [3, 4]
```

Xử lý một dòng nhật ký:

```mermaid
flowchart TD
    L["Đọc id, loại, t"] --> Q{"Loại?"}
    Q -- "start" --> S1{"Ngăn xếp rỗng?"}
    S1 -- "Không" --> S2["res[đỉnh] += t - prev"]
    S1 -- "Có" --> S3["Đẩy id, prev = t"]
    S2 --> S3
    Q -- "end" --> E1["Lấy đỉnh ra<br/>res[đỉnh] += t - prev + 1<br/>prev = t + 1"]
```

Đệ quy (cùng `id` xuất hiện nhiều lần trong ngăn xếp) không cần xử lý riêng: mỗi lần chạy vẫn cộng dồn vào cùng ô kết quả.

### Các bước giải

1. Tạo mảng kết quả `n` số 0, ngăn xếp rỗng, `prev = 0`.
2. Với mỗi dòng, tách thành `id`, loại và `t`.
3. Nếu là `start`: nếu ngăn xếp có phần tử, cộng `t - prev` cho đỉnh; đẩy `id`; `prev = t`.
4. Nếu là `end`: lấy đỉnh ra, cộng `t - prev + 1`; `prev = t + 1`.
5. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(L) với L dòng nhật ký, mỗi dòng xử lý O(1) sau khi tách chuỗi.
- **Bộ nhớ:** O(L) cho ngăn xếp khi các hàm lồng nhau sâu.

### Sau bài này bạn nên biết

- Mẫu **"đoạn giữa hai sự kiện thuộc về ai"**: duyệt các sự kiện theo thời gian và gán đoạn vừa qua cho trạng thái hiện tại, thay vì tính từng đối tượng riêng.
- Ngăn xếp là mô hình tự nhiên của mọi thứ lồng nhau: lời gọi hàm, ngoặc, thẻ HTML, thư mục.
- Luôn kiểm tra quy ước đầu mút (bao gồm hay không bao gồm) bằng một ví dụ nhỏ trước khi viết công thức.

### Bài nâng cao gợi ý

- [71. Simplify Path](#p0071): rút gọn đường dẫn bằng ngăn xếp, một dạng "lồng nhau" khác.
- [394. Decode String](#p0394): ngăn xếp lưu ngữ cảnh của từng tầng lồng nhau.
- [150. Evaluate Reverse Polish Notation](#p0150): tính biểu thức hậu tố, luyện thêm mô phỏng bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Stack)
- [150. Evaluate Reverse Polish Notation](#p0150) (Array, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Stack)
- [456. 132 Pattern](#p0456) (Array, Stack)

---

## <a id="p0678"></a>678. Valid Parenthesis String

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Stack, Greedy, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-parenthesis-string/) · [Lời giải 4 ngôn ngữ](../../medium/0678-valid-parenthesis-string/) · **[▶ Xem hoạt hình](../../medium/0678-valid-parenthesis-string/animation.html)**

### Bài toán hỏi gì

Một chuỗi gồm `(`, `)` và `*`, trong đó mỗi `*` có thể đóng vai `(`, `)` hoặc chuỗi rỗng. Hỏi có cách gán nào cho các `*` để chuỗi thành dãy ngoặc hợp lệ không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkValidString(s: string) → bool`

```text
s = "()"
→ true

s = "(*)"
→ true

s = "(*))"
→ true
```

### Giải thích ví dụ

Ở ví dụ thứ ba, `"(*))"` có hai dấu đóng nhưng chỉ có một dấu mở. Cho `*` đóng vai `(` thì chuỗi thành `"(())"`, hợp lệ. Ở ví dụ thứ hai, chỉ cần coi `*` là chuỗi rỗng để được `"()"`.

### Giới hạn

- `1 ≤ s.length ≤ 100`
- `s[i]` là `'('`, `')'` hoặc `'*'`

### Cách nghĩ

- **Ngây thơ:** thử cả 3 vai cho mỗi `*`, tức `3^k` cách. Quá chậm khi có nhiều `*`.
- **Nhớ lại bài không có `*`:** dãy ngoặc hợp lệ khi bộ đếm "số ngoặc mở chưa đóng" không bao giờ âm và kết thúc bằng 0. Không cần ngăn xếp, chỉ cần **một số nguyên**.
- **Khi có `*`:** sau mỗi tiền tố, bộ đếm không còn là một số mà là **một tập giá trị có thể**. Điều đẹp là tập này luôn là một **đoạn liên tiếp** `[lo, hi]`: `(` dời cả đoạn lên 1, `)` dời xuống 1, `*` mở rộng đoạn ra mỗi phía 1 (trừ 1, giữ nguyên, cộng 1).
- Hai quy tắc cắt:
  - Nếu `hi < 0`: kể cả khi mọi `*` đều là `(`, số `)` vẫn quá nhiều. Không cứu được, trả về false ngay.
  - Nếu `lo < 0`: những lựa chọn làm bộ đếm âm là không hợp lệ, ta chỉ bỏ chúng đi, tức là kẹp `lo = max(lo, 0)`.
- Cuối cùng chuỗi hợp lệ khi 0 nằm trong đoạn, tức `lo == 0`.
- Lời giải này là **tham lam**, nhưng thực chất là DP trên tập trạng thái được nén thành hai đầu mút.

### Kiến thức cần có trước

- Kiểm tra dãy ngoặc hợp lệ bằng bộ đếm hoặc ngăn xếp ([20. Valid Parentheses](#p0020)).
- Ý tưởng theo dõi **tập trạng thái có thể** thay vì một trạng thái.

### Ý tưởng và sơ đồ

Với `s = "(*))"`:

```mermaid
flowchart LR
    S["Bắt đầu<br/>[0, 0]"] --> A["'('<br/>[1, 1]"]
    A --> B["'*'<br/>[0, 2]"]
    B --> C["')'<br/>[-1, 1] → kẹp [0, 1]"]
    C --> D["')'<br/>[-1, 0] → kẹp [0, 0]"]
    D --> R(["lo = 0: hợp lệ"])
```

Quy tắc cho từng ký tự:

```mermaid
flowchart TD
    X["Ký tự ch"] --> Q{"ch là gì?"}
    Q -- "'('" --> O["lo += 1, hi += 1"]
    Q -- "')'" --> C["lo -= 1, hi -= 1"]
    Q -- "'*'" --> W["lo -= 1, hi += 1"]
    O --> H{"hi < 0?"}
    C --> H
    W --> H
    H -- "Có" --> F(["Trả về false"])
    H -- "Không" --> K["lo = max(lo, 0)<br/>sang ký tự tiếp"]
```

### Các bước giải

1. Đặt `lo = hi = 0`.
2. Với mỗi ký tự, cập nhật `lo`, `hi` như sơ đồ.
3. Nếu `hi < 0` trả về false; sau đó kẹp `lo = max(lo, 0)`.
4. Hết chuỗi, trả về `lo == 0`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một ký tự "có nhiều vai", hãy theo dõi **khoảng giá trị** thay vì thử từng khả năng; nếu tập trạng thái luôn liên tục thì hai số là đủ.
- Kẹp `lo` về 0 là cách loại những nhánh vi phạm "không bao giờ âm" mà không cần nhớ chúng.
- Một cách khác dễ chứng minh hơn: duyệt hai lượt (trái sang phải coi `*` là `(`, phải sang trái coi `*` là `)`), hoặc dùng hai ngăn xếp chỉ số.
- Lưu ý `"*("` là sai: `(` cuối không có gì đóng, và thuật toán bắt được nhờ `lo = 1` ở cuối.

### Bài nâng cao gợi ý

- [20. Valid Parentheses](#p0020): kiểm tra ngoặc cơ bản với nhiều loại ngoặc.
- [32. Longest Valid Parentheses](#p0032): đoạn con ngoặc hợp lệ dài nhất, dùng ngăn xếp hoặc DP.
- [921. Minimum Add to Make Parentheses Valid](#p0921): đếm số ngoặc thiếu bằng cùng bộ đếm số ngoặc mở.
- [1249. Minimum Remove to Make Valid Parentheses](#p1249): xóa ít ngoặc nhất để hợp lệ, cần nhớ vị trí bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [32. Longest Valid Parentheses](#p0032) (Bracket Sequences, Dynamic Programming, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](#p0921) (Bracket Sequences, Greedy, Stack, String)
- [1541. Minimum Insertions to Balance a Parentheses String](04-xu-ly-chuoi.md#p1541) (Bracket Sequences, Greedy, Stack, String)
- [1963. Minimum Number of Swaps to Make the String Balanced](#p1963) (Bracket Sequences, Greedy, Stack, String)
- [2116. Check if a Parentheses String Can Be Valid](#p2116) (Bracket Sequences, Greedy, Stack, String)
- [2645. Minimum Additions to Make Valid String](10-quy-hoach-dong.md#p2645) (Dynamic Programming, Greedy, Stack, String)

---

## <a id="p0682"></a>682. Baseball Game

**Độ khó:** Dễ · **Tag:** Array, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/baseball-game/) · [Lời giải 4 ngôn ngữ](../../easy/0682-baseball-game/) · **[▶ Xem hoạt hình](../../easy/0682-baseball-game/animation.html)**

### Bài toán hỏi gì

Mô phỏng sổ ghi điểm của một trận đấu theo danh sách thao tác: một số nguyên là ghi điểm mới, `+` ghi tổng hai điểm gần nhất, `D` ghi gấp đôi điểm gần nhất, `C` hủy điểm gần nhất. Trả về tổng các điểm còn lại cuối cùng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `calPoints(operations: string[]) → int`

```text
operations = ["5", "2", "C", "D", "+"]
→ 30

operations = ["5", "-2", "4", "C", "D", "9", "+", "+"]
→ 27

operations = ["1", "C"]
→ 0
```

### Giải thích ví dụ

Ghi 5, ghi 2, rồi `C` hủy số 2. `D` ghi gấp đôi điểm gần nhất là `2 · 5 = 10`, `+` ghi `5 + 10 = 15`. Sổ còn lại 5, 10, 15, tổng là `30`.

### Giới hạn

- `1 ≤ operations.length ≤ 1000`
- `operations[i]` là `"C"`, `"D"`, `"+"` hoặc một chuỗi biểu diễn số nguyên trong khoảng `[-3·10⁴, 3·10⁴]`
- Với thao tác `"+"`, trong sổ luôn có sẵn ít nhất hai điểm trước đó
- Với các thao tác `"C"` và `"D"`, trong sổ luôn có sẵn ít nhất một điểm trước đó

### Cách nghĩ

- Mọi thao tác chỉ đụng tới **những điểm mới nhất**: đọc một hoặc hai phần tử cuối, thêm vào cuối, hoặc bỏ phần tử cuối.
- `C` hủy điểm mới nhất, sau đó điểm "gần nhất" lại là điểm trước nó. Đây đúng là hành vi **vào sau ra trước** (LIFO) của **ngăn xếp**.
- Vì vậy chỉ cần mô phỏng thẳng với một ngăn xếp, cuối cùng cộng tất cả. Không có mẹo nào hơn, cái cần học là **nhận ra cấu trúc dữ liệu phù hợp** từ cách thao tác truy cập dữ liệu.

### Kiến thức cần có trước

- Ngăn xếp: `push`, `pop`, đọc đỉnh và phần tử ngay dưới đỉnh.
- Chuyển chuỗi thành số nguyên (kể cả số âm như `"-2"`).

### Ý tưởng và sơ đồ

Với thao tác `["5", "2", "C", "D", "+"]`:

```mermaid
flowchart LR
    A["'5'<br/>[5]"] --> B["'2'<br/>[5, 2]"]
    B --> C["'C'<br/>[5]"]
    C --> D["'D'<br/>[5, 10]"]
    D --> E["'+'<br/>[5, 10, 15]"]
    E --> R(["Tổng 30"])
```

Phân loại thao tác:

```mermaid
flowchart TD
    O["Thao tác op"] --> Q{"op là gì?"}
    Q -- "'+'" --> P["push(top + phần tử dưới top)"]
    Q -- "'D'" --> D["push(2 * top)"]
    Q -- "'C'" --> C["pop()"]
    Q -- "số" --> N["push(int(op))"]
```

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Duyệt từng thao tác và xử lý theo sơ đồ.
3. Trả về tổng các phần tử trong ngăn xếp.

### Độ phức tạp

- **Thời gian:** O(n) với n thao tác.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Dấu hiệu nhận ra ngăn xếp: chỉ truy cập **phần tử mới nhất**, và có thao tác "hủy cái vừa làm".
- Kiểm tra thứ tự so sánh chuỗi: so `"+"`, `"D"`, `"C"` trước, phần còn lại mới là số (vì số có thể bắt đầu bằng `-`).
- Đề đảm bảo các thao tác luôn hợp lệ (đủ phần tử khi cần); bài thực tế thì phải tự kiểm tra.

### Bài nâng cao gợi ý

- [150. Evaluate Reverse Polish Notation](#p0150): tính biểu thức ký pháp Ba Lan ngược, cùng kiểu "đọc thao tác, thao tác trên đỉnh ngăn xếp".
- [155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155): thiết kế ngăn xếp hỗ trợ lấy min trong O(1).
- [227. Basic Calculator II](#p0227): dùng ngăn xếp để xử lý thứ tự ưu tiên phép toán.
- [1047. Remove All Adjacent Duplicates In String](#p1047): ngăn xếp với thao tác "hủy" phần tử trên đỉnh.

### Bài liên quan (cùng tag)

- [735. Asteroid Collision](#p0735) (Array, Simulation, Stack)
- [946. Validate Stack Sequences](#p0946) (Array, Simulation, Stack)
- [1441. Build an Array With Stack Operations](#p1441) (Array, Simulation, Stack)
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700) (Array, Simulation, Stack)
- [2289. Steps to Make Array Non-decreasing](#p2289) (Array, Simulation, Stack)
- [2751. Robot Collisions](#p2751) (Array, Simulation, Stack)

---

## <a id="p0735"></a>735. Asteroid Collision

**Độ khó:** Trung bình · **Tag:** Array, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/asteroid-collision/) · [Lời giải 4 ngôn ngữ](../../medium/0735-asteroid-collision/) · **[▶ Xem hoạt hình](../../medium/0735-asteroid-collision/animation.html)**

### Bài toán hỏi gì

Các thiên thạch nằm trên một đường thẳng; dấu cho biết hướng bay (dương sang phải, âm sang trái), trị tuyệt đối là kích thước. Khi hai thiên thạch gặp nhau, cái nhỏ hơn nổ, bằng nhau thì cả hai cùng nổ. Trả về trạng thái cuối cùng sau mọi va chạm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `asteroidCollision(asteroids: int[]) → int[]`

```text
asteroids = [5, 10, -5]
→ [5, 10]

asteroids = [8, -8]
→ []

asteroids = [10, 2, -5]
→ [10]
```

### Giải thích ví dụ

Thiên thạch `10` bay sang phải gặp `-5` bay sang trái. Vì 10 lớn hơn 5 nên `-5` nổ. `5` và `10` cùng bay sang phải, không bao giờ gặp nhau, nên còn lại `[5, 10]`.

### Giới hạn

- `2 ≤ asteroids.length ≤ 10⁴`
- `-1000 ≤ asteroids[i] ≤ 1000`
- `asteroids[i] ≠ 0`

### Cách nghĩ

- **Ngây thơ:** mô phỏng lặp đi lặp lại: tìm một cặp "phải rồi trái" kề nhau, xử lý va chạm, làm lại từ đầu. Mỗi lượt tốn O(n) và có thể cần O(n) lượt: O(n²).
- **Ai có thể gặp ai?** Chỉ một thiên thạch **bay sang phải** đứng **trước** một thiên thạch **bay sang trái**. Hai cái cùng hướng không bao giờ gặp; trái-rồi-phải thì bay xa nhau.
- Đọc từ trái sang và giữ các thiên thạch "còn sống" trong một **ngăn xếp**. Một thiên thạch bay trái mới tới sẽ đụng các thiên thạch bay phải **gần nó nhất trước**, tức là đỉnh ngăn xếp, rồi tới cái tiếp theo... Đúng thứ tự LIFO.
- Vòng va chạm: đỉnh nhỏ hơn thì đỉnh nổ, tiếp tục; bằng nhau thì cả hai nổ, dừng; đỉnh lớn hơn thì thiên thạch mới nổ, dừng. Nếu nó đi qua hết các thiên thạch bay phải (hoặc gặp đáy, hoặc gặp một thiên thạch bay trái) thì nó sống và được đẩy vào.
- Mỗi thiên thạch vào và ra ngăn xếp nhiều nhất một lần, nên tổng là O(n) dù có vòng `while` lồng bên trong.

### Kiến thức cần có trước

- Ngăn xếp ([20. Valid Parentheses](#p0020)).
- Phân tích khấu hao: vòng lặp lồng nhưng tổng số thao tác tuyến tính.

### Ý tưởng và sơ đồ

Ví dụ `[3, 5, -6, 2, -1, 4]`:

```mermaid
flowchart LR
    A["3, 5<br/>ngăn xếp [3, 5]"] --> B["-6 đụng 5: 5 nổ<br/>-6 đụng 3: 3 nổ<br/>[-6]"]
    B --> C["2<br/>[-6, 2]"]
    C --> D["-1 đụng 2: -1 nổ<br/>[-6, 2]"]
    D --> E["4<br/>[-6, 2, 4]"]
```

Quyết định khi một thiên thạch `a` tới:

```mermaid
flowchart TD
    S["Thiên thạch a tới"] --> Q{"a < 0 và đỉnh > 0?"}
    Q -- "Không" --> P(["Đẩy a vào"])
    Q -- "Có" --> C{"So sánh đỉnh với |a|"}
    C -- "đỉnh < |a|" --> POP["Bỏ đỉnh"] --> Q
    C -- "đỉnh == |a|" --> BOTH(["Bỏ đỉnh, a cũng nổ"])
    C -- "đỉnh > |a|" --> DIE(["a nổ"])
```

### Các bước giải

1. Ngăn xếp rỗng.
2. Với mỗi `a`: đặt `alive = True`; trong khi `alive`, `a < 0`, ngăn xếp khác rỗng và đỉnh > 0:
   - đỉnh < `-a`: bỏ đỉnh, lặp tiếp;
   - đỉnh == `-a`: bỏ đỉnh, `alive = False`;
   - đỉnh > `-a`: `alive = False`.
3. Nếu `alive` thì đẩy `a`.
4. Ngăn xếp là kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử vào/ra ngăn xếp tối đa một lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi phần tử mới chỉ "tương tác" với các phần tử **gần nhất còn sống** bên trái nó, ngăn xếp là cấu trúc phù hợp.
- Cẩn thận ba nhánh của phép so sánh, đặc biệt trường hợp **bằng nhau** (cả hai cùng biến mất).
- Đừng quên các trường hợp không va chạm: `[-2, -1, 1, 2]` giữ nguyên.

### Bài nâng cao gợi ý

- [739. Daily Temperatures](#p0739): ngăn xếp đơn điệu, phần tử mới "đánh bật" các phần tử nhỏ hơn.
- [496. Next Greater Element I](#p0496): cùng khuôn ngăn xếp đơn điệu.
- [2211. Count Collisions on a Road](#p2211): biến thể va chạm trên đường thẳng, đếm số lần va chạm.

### Bài liên quan (cùng tag)

- [682. Baseball Game](#p0682) (Array, Simulation, Stack)
- [946. Validate Stack Sequences](#p0946) (Array, Simulation, Stack)
- [1441. Build an Array With Stack Operations](#p1441) (Array, Simulation, Stack)
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700) (Array, Simulation, Stack)
- [2289. Steps to Make Array Non-decreasing](#p2289) (Array, Simulation, Stack)
- [2751. Robot Collisions](#p2751) (Array, Simulation, Stack)

---

## <a id="p0739"></a>739. Daily Temperatures

**Độ khó:** Trung bình · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/daily-temperatures/) · [Lời giải 4 ngôn ngữ](../../medium/0739-daily-temperatures/) · **[▶ Xem hoạt hình](../../medium/0739-daily-temperatures/animation.html)**

### Bài toán hỏi gì

Cho dãy nhiệt độ theo ngày. Với mỗi ngày, cho biết phải đợi bao nhiêu ngày nữa mới có một ngày **ấm hơn hẳn**; nếu không bao giờ có thì ghi 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `dailyTemperatures(temperatures: int[]) → int[]`

```text
temperatures = [73, 74, 75, 71, 69, 72, 76, 73]
→ [1, 1, 4, 2, 1, 1, 0, 0]

temperatures = [30, 40, 50, 60]
→ [1, 1, 1, 0]

temperatures = [30, 60, 90]
→ [1, 1, 0]
```

### Giải thích ví dụ

Ngày đầu 73 độ, hôm sau đã 74 độ nên ghi 1. Ngày có 75 độ phải đợi qua 71, 69, 72 mới tới 76 độ, tức 4 ngày. Hai ngày cuối 76 và 73 độ không còn ngày nào ấm hơn phía sau nên ghi 0.

### Giới hạn

- `1 ≤ temperatures.length ≤ 10⁵`
- `30 ≤ temperatures[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** với mỗi ngày, quét về phía sau tới khi gặp ngày ấm hơn. Trường hợp xấu (nhiệt độ giảm dần) mất O(n²).
- **Đổi góc nhìn:** thay vì mỗi ngày đi tìm "ngày ấm hơn của mình", hãy để mỗi ngày mới **trả lời** cho những ngày cũ đang chờ. Khi ngày `i` đến, nó là ngày ấm hơn đầu tiên của mọi ngày đang chờ mà lạnh hơn nó.
- **Quan sát then chốt:** tập các ngày đang chờ luôn có nhiệt độ **không tăng** (tính từ cũ đến mới). Lý do: nếu có ngày cũ lạnh hơn một ngày mới hơn, thì ngày mới hơn kia đã trả lời nó rồi, nó không còn chờ nữa.
- Vì dãy chờ đơn điệu, ngày mới chỉ cần so với **ngày chờ gần nhất** (đỉnh ngăn xếp): nếu đỉnh lạnh hơn thì bật ra và ghi đáp án, lặp lại; gặp đỉnh không lạnh hơn thì dừng, vì các ngày bên dưới còn ấm hơn nữa.
- Đây chính là mẫu **ngăn xếp đơn điệu** cho câu hỏi "phần tử lớn hơn kế tiếp" (next greater element). Ta lưu **chỉ số** chứ không lưu nhiệt độ, vì đáp án là khoảng cách `i - j`.

### Kiến thức cần có trước

- Ngăn xếp (stack): push, pop, xem đỉnh trong O(1).
- Mẫu ngăn xếp đơn điệu, ví dụ [84. Largest Rectangle in Histogram](#p0084) (hình chữ nhật lớn nhất trong biểu đồ cột).

### Ý tưởng và sơ đồ

Lần theo `[73, 74, 75, 71, 69, 72, 76, 73]` (ngăn xếp ghi dạng chỉ số(nhiệt độ)):

```mermaid
flowchart TD
    A["i=0 (73): ngăn xếp [0(73)]"] --> B["i=1 (74): bật 0, ans[0]=1<br/>[1(74)]"]
    B --> C["i=2 (75): bật 1, ans[1]=1<br/>[2(75)]"]
    C --> D["i=3 (71), i=4 (69): chỉ đẩy vào<br/>[2(75), 3(71), 4(69)]"]
    D --> E["i=5 (72): bật 4 → ans[4]=1, bật 3 → ans[3]=2<br/>[2(75), 5(72)]"]
    E --> F["i=6 (76): bật 5 → ans[5]=1, bật 2 → ans[2]=4<br/>[6(76)]"]
    F --> G["i=7 (73): đẩy vào<br/>[6(76), 7(73)] giữ đáp án 0"]
```

Vòng xử lý cho mỗi ngày:

```mermaid
flowchart TD
    X["Ngày i đến"] --> Q{"Ngăn xếp khác rỗng và<br/>T[đỉnh] < T[i]?"}
    Q -- "Có" --> P["j = pop()<br/>ans[j] = i - j"] --> Q
    Q -- "Không" --> PUSH["push(i)"]
```

### Các bước giải

1. Tạo mảng đáp án toàn 0 và ngăn xếp rỗng chứa chỉ số.
2. Duyệt `i` từ trái sang phải. Trong khi đỉnh ngăn xếp có nhiệt độ nhỏ hơn `T[i]`: bật đỉnh `j`, gán `ans[j] = i - j`.
3. Đẩy `i` vào ngăn xếp.
4. Những chỉ số còn lại cuối cùng giữ đáp án 0.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số được đẩy vào và bật ra nhiều nhất một lần, dù có vòng `while` lồng bên trong.
- **Bộ nhớ:** O(n) cho ngăn xếp trong trường hợp nhiệt độ giảm dần.

### Sau bài này bạn nên biết

- Dấu hiệu nhận ra ngăn xếp đơn điệu: "với mỗi phần tử, tìm phần tử **gần nhất** về một phía mà lớn hơn/nhỏ hơn nó".
- Lập luận O(n) bằng **phân tích khấu trừ**: đếm số lần push/pop, không nhân số vòng lặp.
- Chú ý dấu so sánh: "ấm hơn hẳn" dùng `<` nghiêm ngặt, nên hai ngày bằng nhau không trả lời nhau.
- Lưu chỉ số trên ngăn xếp cho phép đọc lại cả giá trị lẫn khoảng cách.

### Bài nâng cao gợi ý

- [496. Next Greater Element I](#p0496): cùng mẫu, kết hợp với bảng băm để tra cứu.
- [503. Next Greater Element II](#p0503): mảng vòng, duyệt hai lần với cùng ngăn xếp.
- [901. Online Stock Span](#p0901): ngăn xếp đơn điệu theo kiểu trực tuyến, nhìn về phía trước.
- [84. Largest Rectangle in Histogram](#p0084): dùng ngăn xếp đơn điệu để tìm biên trái và phải của mỗi cột.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p0768"></a>768. Max Chunks To Make Sorted II

**Độ khó:** Khó · **Tag:** Array, Stack, Greedy, Sorting, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/max-chunks-to-make-sorted-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0768-max-chunks-to-make-sorted-ii/) · **[▶ Xem hoạt hình](../../hard/0768-max-chunks-to-make-sorted-ii/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên (có thể lặp giá trị). Chia mảng thành nhiều khúc liên tiếp nhất sao cho sắp xếp riêng từng khúc rồi ghép lại thì được đúng mảng đã sắp xếp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxChunksToSorted(arr: int[]) → int`

```text
arr = [5, 4, 3, 2, 1]
→ 1

arr = [2, 1, 3, 4, 4]
→ 4

arr = [7]
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ hai, chia thành `[2, 1]`, `[3]`, `[4]`, `[4]`: chỉ khúc đầu cần sắp xếp là được `[1, 2, 3, 4, 4]`. Ở ví dụ đầu, số 1 nằm cuối mảng nhưng phải về đầu nên không cắt được ở đâu, chỉ có một khúc.

### Giới hạn

- `1 ≤ arr.length ≤ 2000`
- `0 ≤ arr[i] ≤ 10⁸`

### Cách nghĩ

- **Khác bài [769. Max Chunks To Make Sorted](#p0769):** giá trị không còn là hoán vị của `0..n-1`, nên mẹo "cực đại tiền tố bằng chỉ số" không dùng được.
- **Điều kiện cắt tổng quát:** được cắt giữa vị trí `i` và `i + 1` khi và chỉ khi **mọi phần tử bên trái ≤ mọi phần tử bên phải**, tức `max(arr[0..i]) ≤ min(arr[i+1..])`. Cách thứ nhất: tính trước mảng cực tiểu hậu tố rồi đếm, O(n) thời gian và O(n) bộ nhớ.
- **Cách nghĩ bằng ngăn xếp:** duyệt từ trái và duy trì danh sách các khúc hiện có, mỗi khúc chỉ cần nhớ **giá trị lớn nhất** của nó. Các giá trị này tạo thành dãy không giảm (nếu không thì hai khúc đã phải gộp).
- Khi gặp phần tử mới `x`:
  - Nếu `x ≥` cực đại của khúc cuối, `x` có thể đứng riêng thành một khúc mới.
  - Nếu `x <` cực đại khúc cuối, `x` sau khi sắp phải nằm **trước** cực đại đó, nên `x` phải cùng khúc với khúc cuối. Hơn nữa mọi khúc có cực đại `> x` cũng phải gộp vào. Ta bật chúng ra khỏi ngăn xếp và đẩy lại một khúc gộp có cực đại là cực đại lớn nhất (chính là đỉnh cũ).
- Đây là **ngăn xếp đơn điệu**: mỗi phần tử vào và ra tối đa một lần, nên tổng thời gian O(n). Số khúc cuối cùng là kích thước ngăn xếp.
- **Giá trị bằng nhau:** dùng `x ≥ đỉnh` để tạo khúc mới, vì hai giá trị bằng nhau có thể nằm ở hai khúc khác nhau mà vẫn sắp đúng.

### Kiến thức cần có trước

- Ngăn xếp và mẫu ngăn xếp đơn điệu, ví dụ [84. Largest Rectangle in Histogram](#p0084).
- Cực đại tiền tố, cực tiểu hậu tố.
- Bài dễ hơn [769. Max Chunks To Make Sorted](#p0769).

### Ý tưởng và sơ đồ

Với `arr = [2, 1, 3, 4, 4]`, ngăn xếp lưu cực đại của từng khúc:

```mermaid
flowchart LR
    A["x = 2<br/>ngăn xếp: [2]"] --> B["x = 1 < 2<br/>gộp: [2]"]
    B --> C["x = 3 ≥ 2<br/>[2, 3]"]
    C --> D["x = 4 ≥ 3<br/>[2, 3, 4]"]
    D --> E["x = 4 ≥ 4<br/>[2, 3, 4, 4]"]
    E --> R(["4 khúc"])
```

Trường hợp gộp nhiều khúc, ví dụ ngăn xếp `[1, 3, 5]` và gặp `x = 2`:

```mermaid
flowchart TD
    X["x = 2, ngăn xếp [1, 3, 5]"] --> P["Bật đỉnh 5, giữ làm cực đại khúc gộp"]
    P --> Q{"Đỉnh mới 3 > 2?"}
    Q -- "Có" --> P2["Bật 3"]
    P2 --> Q2{"Đỉnh mới 1 > 2?"}
    Q2 -- "Không" --> PUSH["Đẩy lại 5<br/>ngăn xếp [1, 5]"]
```

Hai khúc có cực đại 3 và 5 bị gộp với `x = 2`, vì sau khi sắp 2 phải đứng trước cả 3 lẫn 5.

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Với mỗi `x`: nếu ngăn xếp rỗng hoặc `x ≥ đỉnh`, đẩy `x`.
3. Ngược lại: bật đỉnh ra biến `top`; bật tiếp khi đỉnh `> x`; đẩy lại `top`.
4. Trả về kích thước ngăn xếp.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được đẩy và bật tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Khi "phần tử mới có thể làm gộp nhiều nhóm trước đó", hãy nghĩ tới ngăn xếp: các nhóm bị ảnh hưởng luôn nằm ở đỉnh.
- Mỗi nhóm chỉ cần lưu thông tin tóm tắt quyết định việc gộp (ở đây là cực đại).
- Cách thay thế: so `max tiền tố` với `min hậu tố`; cũng O(n) và dễ chứng minh hơn.
- Cẩn thận với giá trị bằng nhau: so sánh `≥` hay `>` ở đây quyết định đáp án.

### Bài nâng cao gợi ý

- [769. Max Chunks To Make Sorted](#p0769): phiên bản hoán vị, chỉ cần cực đại tiền tố.
- [739. Daily Temperatures](#p0739): bài nhập môn ngăn xếp đơn điệu.
- [84. Largest Rectangle in Histogram](#p0084): ngăn xếp đơn điệu để tìm hình chữ nhật lớn nhất trong biểu đồ cột.
- [915. Partition Array into Disjoint Intervals](18-mang-cong-don-va-cay-fenwick.md#p0915): dùng đúng điều kiện `max trái ≤ min phải` để tìm điểm cắt.

### Bài liên quan (cùng tag)

- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [769. Max Chunks To Make Sorted](#p0769) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [1996. The Number of Weak Characters in the Game](01-mang-va-bang-bam.md#p1996) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [2818. Apply Operations to Maximize Score](#p2818) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack)
- [853. Car Fleet](#p0853) (Array, Monotonic Stack, Sorting, Stack)

---

## <a id="p0769"></a>769. Max Chunks To Make Sorted

**Độ khó:** Trung bình · **Tag:** Array, Stack, Greedy, Sorting, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/max-chunks-to-make-sorted/) · [Lời giải 4 ngôn ngữ](../../medium/0769-max-chunks-to-make-sorted/) · **[▶ Xem hoạt hình](../../medium/0769-max-chunks-to-make-sorted/animation.html)**

### Bài toán hỏi gì

Mảng là một hoán vị của `0..n-1`. Chia mảng thành nhiều khúc liên tiếp nhất sao cho sắp xếp riêng từng khúc rồi ghép lại thì được mảng đã sắp xếp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxChunksToSorted(arr: int[]) → int`

```text
arr = [4, 3, 2, 1, 0]
→ 1

arr = [1, 0, 2, 3, 4]
→ 4

arr = [0]
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ hai, chia thành `[1, 0]`, `[2]`, `[3]`, `[4]`: sắp xếp khúc đầu là được `[0, 1, 2, 3, 4]`. Không cắt được giữa 1 và 0 vì số 0 phải đứng trước số 1, nên nhiều nhất là `4` khúc.

### Giới hạn

- `n = arr.length`
- `1 ≤ n ≤ 10`
- `0 ≤ arr[i] < n`
- Các phần tử trong `arr` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi cách cắt (2^(n-1) cách) và kiểm tra, quá chậm.
- **Khi nào được cắt sau vị trí `i`?** Sau khi sắp, vị trí `0..i` phải chứa đúng các giá trị `0..i`. Mà sắp từng khúc không đưa phần tử nào qua ranh giới, nên điều kiện cắt là: **tiền tố `arr[0..i]` chứa đúng tập `{0, 1, ..., i}`**.
- **Kiểm tra nhanh điều kiện đó:** tiền tố có `i + 1` phần tử khác nhau lấy từ `0..n-1`. Nó bằng tập `{0..i}` khi và chỉ khi phần tử lớn nhất của nó bằng `i` (không có giá trị nào vượt quá `i`, và đủ `i + 1` giá trị phân biệt thì phải là cả tập).
- Vậy chỉ cần giữ **cực đại tiền tố** và đếm số vị trí `i` có cực đại bằng `i`. Mỗi vị trí như vậy là một điểm cắt hợp lệ, và cắt ở mọi điểm hợp lệ cho nhiều khúc nhất.

### Kiến thức cần có trước

- Hoán vị và tính chất "các giá trị phân biệt trong một miền".
- Cực đại tiền tố (prefix max).
- Mẫu "cắt khi chạm biên" như bài [763. Partition Labels](11-tham-lam.md#p0763).

### Ý tưởng và sơ đồ

Với `arr = [1, 0, 2, 3, 4]`:

```mermaid
flowchart LR
    A["i = 0, x = 1<br/>max = 1 ≠ 0"] --> B["i = 1, x = 0<br/>max = 1 = i: cắt"]
    B --> C["i = 2, x = 2<br/>max = 2 = i: cắt"]
    C --> D["i = 3, x = 3<br/>max = 3 = i: cắt"]
    D --> E["i = 4, x = 4<br/>max = 4 = i: cắt"]
    E --> R(["4 khúc: [1,0] [2] [3] [4]"])
```

Ngược lại với `[4, 3, 2, 1, 0]`, cực đại là 4 ngay từ đầu nên chỉ chạm `i` ở vị trí cuối: một khúc duy nhất.

```mermaid
flowchart TD
    X["Đọc arr[i], cập nhật max"] --> Q{"max == i?"}
    Q -- "Có" --> C["Đếm thêm một khúc"]
    Q -- "Không" --> N["Đi tiếp"]
    C --> N
```

### Các bước giải

1. Đặt `best = -1`, `đếm = 0`.
2. Với mỗi `i`: `best = max(best, arr[i])`; nếu `best == i` thì tăng `đếm`.
3. Trả về `đếm`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Điều kiện "cắt được" thường là một bất biến của tiền tố; tìm cách kiểm tra bất biến đó bằng một đại lượng tích lũy (max, tổng, số dư).
- Với hoán vị của `0..n-1`, "tiền tố là `{0..i}`" tương đương "max tiền tố bằng `i`", hoặc "tổng tiền tố bằng `i(i+1)/2`".
- Khi giá trị có thể lặp hoặc tùy ý, mẹo này không còn đúng; cần so cực đại trái với cực tiểu phải hoặc dùng ngăn xếp, xem bài II.

### Bài nâng cao gợi ý

- [768. Max Chunks To Make Sorted II](#p0768): giá trị tùy ý và có thể lặp, cần ngăn xếp đơn điệu.
- [763. Partition Labels](11-tham-lam.md#p0763): cùng mẫu "đẩy biên xa nhất rồi cắt".
- [915. Partition Array into Disjoint Intervals](18-mang-cong-don-va-cay-fenwick.md#p0915): tìm điểm cắt đầu tiên mà mọi phần tử bên trái không lớn hơn bên phải.

### Bài liên quan (cùng tag)

- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [768. Max Chunks To Make Sorted II](#p0768) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [1996. The Number of Weak Characters in the Game](01-mang-va-bang-bam.md#p1996) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [2818. Apply Operations to Maximize Score](#p2818) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack)
- [853. Car Fleet](#p0853) (Array, Monotonic Stack, Sorting, Stack)

---

## <a id="p0853"></a>853. Car Fleet

**Độ khó:** Trung bình · **Tag:** Array, Stack, Sorting, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/car-fleet/) · [Lời giải 4 ngôn ngữ](../../medium/0853-car-fleet/) · **[▶ Xem hoạt hình](../../medium/0853-car-fleet/animation.html)**

### Bài toán hỏi gì

Nhiều xe trên một làn đường cùng chạy về một đích, mỗi xe có vị trí xuất phát và vận tốc riêng. Xe không được vượt xe phía trước; khi đuổi kịp thì nó chạy chậm lại và cả hai thành một **đoàn**. Đếm số đoàn xe về tới đích.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `carFleet(target: int, position: int[], speed: int[]) → int`

```text
target = 12, position = [10, 8, 0, 5, 3], speed = [2, 4, 1, 1, 3]
→ 3

target = 10, position = [3], speed = [3]
→ 1

target = 100, position = [0, 2, 4], speed = [4, 2, 1]
→ 1
```

### Giải thích ví dụ

Xe ở vị trí 10 và xe ở vị trí 8 cùng cần 1 giờ nên gặp nhau đúng ở đích, thành một đoàn. Xe ở vị trí 5 cần 7 giờ, xe ở vị trí 3 nhanh hơn, đuổi kịp nó trên đường và nhập đoàn. Xe ở vị trí 0 cần 12 giờ, không đuổi kịp ai nên đi một mình. Tổng cộng 3 đoàn.

### Giới hạn

- `n = position.length = speed.length`
- `1 ≤ n ≤ 10⁵`
- `0 < target ≤ 10⁶`
- `0 ≤ position[i] < target`
- Các giá trị trong `position` đôi một khác nhau
- `0 < speed[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** mô phỏng theo thời gian, từng bước nhỏ: thời gian và độ chính xác đều có vấn đề.
- **Quan sát 1:** chỉ có **thứ tự trên đường** là quan trọng, và nó không bao giờ đổi (không vượt). Hãy xét xe theo vị trí từ **gần đích nhất** trở về sau.
- **Quan sát 2:** với mỗi xe, tính thời gian về đích nếu chạy tự do: `t = (target - position) / speed`. Xe phía sau bắt kịp xe phía trước trước hoặc đúng lúc về đích **khi và chỉ khi** thời gian tự do của nó **không lớn hơn**. Khi bắt kịp, nó nhập đoàn và thời gian về của đoàn vẫn là thời gian của xe dẫn đầu (xe chậm hơn quyết định).
- **Hệ quả:** đi từ đích trở về, ta chỉ cần nhớ thời gian của **đoàn gần nhất**. Một xe có thời gian lớn hơn hẳn sẽ không bao giờ đuổi kịp ai ở phía trước, nên nó dẫn một đoàn mới. Đáp án là số lần thời gian **tăng ngặt** dọc theo thứ tự này. Đây là ngăn xếp đơn điệu thu gọn thành một biến.
- **So sánh chính xác:** thời gian là phân số; so sánh `d1 / s1 > d2 / s2` bằng `d1 · s2 > d2 · s1` để tránh sai số số thực (tích tối đa 10¹², vẫn an toàn).

### Kiến thức cần có trước

- Sắp xếp theo khóa và duyệt theo thứ tự.
- Ngăn xếp đơn điệu, như trong [739. Daily Temperatures](#p0739).
- So sánh phân số bằng nhân chéo (khi mẫu dương).

### Ý tưởng và sơ đồ

Ví dụ `target = 12`, vị trí `[10, 8, 0, 5, 3]`, vận tốc `[2, 4, 1, 1, 3]`. Sắp theo vị trí giảm dần và tính thời gian tự do:

```mermaid
flowchart LR
    A["vị trí 10<br/>t = 1<br/>đoàn mới (1)"] --> B["vị trí 8<br/>t = 1<br/>không lớn hơn 1: nhập đoàn"]
    B --> C["vị trí 5<br/>t = 7<br/>đoàn mới (2)"]
    C --> D["vị trí 3<br/>t = 3<br/>nhập đoàn t = 7"]
    D --> E["vị trí 0<br/>t = 12<br/>đoàn mới (3)"]
    E --> R(["3 đoàn"])
```

Quyết định cho mỗi xe:

```mermaid
flowchart TD
    X["Xe tiếp theo (từ đích trở về)<br/>t = (target - pos) / speed"] --> Q{"t > thời gian đoàn phía trước?"}
    Q -- "Có" --> N["fleets++<br/>đoàn phía trước = xe này"]
    Q -- "Không" --> J["Bắt kịp, nhập đoàn<br/>thời gian đoàn giữ nguyên"]
```

### Các bước giải

1. Sắp xếp các xe theo vị trí giảm dần.
2. Lưu khoảng cách và vận tốc của đoàn dẫn đầu gần nhất (ban đầu thời gian 0).
3. Với mỗi xe: nếu thời gian của nó lớn hơn ngặt thời gian đoàn dẫn đầu, tăng số đoàn và đặt nó làm đoàn dẫn đầu.
4. Trả về số đoàn.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần duyệt O(n).
- **Bộ nhớ:** O(n) cho thứ tự đã sắp.

### Sau bài này bạn nên biết

- Bài "va chạm, nhập lại, không vượt" thường giải bằng cách **duyệt từ phía bị chặn** (gần đích trước) và chỉ nhớ phần tử đang chặn.
- Chuyển bài toán động học sang **thời gian về đích** giúp bỏ hẳn việc mô phỏng.
- Bẫy: hai xe về **đúng cùng lúc** là một đoàn (dùng so sánh ngặt); dùng số thực có thể làm hai thời gian bằng nhau bị coi là khác nhau, nên nhân chéo an toàn hơn.

### Bài nâng cao gợi ý

- [1776. Car Fleet II](#p1776): hỏi thời điểm mỗi xe va chạm, cần ngăn xếp đơn điệu thật sự.
- [739. Daily Temperatures](#p0739): mẫu ngăn xếp đơn điệu cơ bản.
- [84. Largest Rectangle in Histogram](#p0084): ngăn xếp đơn điệu để tìm phần tử chặn ở hai phía.

### Bài liên quan (cùng tag)

- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Monotonic Stack, Sorting, Stack)
- [768. Max Chunks To Make Sorted II](#p0768) (Array, Monotonic Stack, Sorting, Stack)
- [769. Max Chunks To Make Sorted](#p0769) (Array, Monotonic Stack, Sorting, Stack)
- [975. Odd Even Jump](10-quy-hoach-dong.md#p0975) (Array, Monotonic Stack, Sorting, Stack)
- [1996. The Number of Weak Characters in the Game](01-mang-va-bang-bam.md#p1996) (Array, Monotonic Stack, Sorting, Stack)
- [2454. Next Greater Element IV](#p2454) (Array, Monotonic Stack, Sorting, Stack)

---

## <a id="p0901"></a>901. Online Stock Span

**Độ khó:** Trung bình · **Tag:** Stack, Design, Monotonic Stack, Data Stream · [Đề bài trên LeetCode](https://leetcode.com/problems/online-stock-span/) · [Lời giải 4 ngôn ngữ](../../medium/0901-online-stock-span/) · **[▶ Xem hoạt hình](../../medium/0901-online-stock-span/animation.html)**

### Bài toán hỏi gì

Giá cổ phiếu đến từng ngày một. Sau mỗi giá mới, cho biết **nhịp (span)** của ngày hôm nay: tính từ hôm nay lùi về quá khứ, có bao nhiêu ngày liên tiếp (kể cả hôm nay) có giá không vượt quá giá hôm nay.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
StockSpanner()
next(price: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
StockSpanner()
next(100) → 1
next(80) → 1
next(60) → 1
next(70) → 2
next(60) → 1
next(75) → 4
next(85) → 6
```

### Giải thích ví dụ

Ngày có giá 75, lùi về trước gặp 60, 70, 60 đều không vượt quá 75, rồi gặp 80 thì dừng, nên nhịp là 4. Ngày có giá 85 lùi qua được cả 75, 60, 70, 60, 80, chỉ dừng ở giá 100, nên nhịp là 6.

### Giới hạn

- `1 ≤ price ≤ 10⁵`
- Có tối đa `10⁴` lệnh gọi `next`

### Cách nghĩ

- **Ngây thơ:** với mỗi giá mới, lùi từng ngày cho tới khi gặp ngày có giá cao hơn. Với dãy giá tăng dần, mỗi lần gọi phải lùi về tận đầu, tổng cộng O(n²).
- **Câu hỏi then chốt:** *ngày nào trong quá khứ còn có thể là "bức tường" chặn nhịp của một ngày tương lai?* Giả sử hôm nay giá `p` và một ngày trước đó có giá `q ≤ p`. Bất kỳ ngày tương lai nào lùi về tới ngày đó thì cũng phải đi qua hôm nay trước; nếu nó vượt được `p` thì chắc chắn vượt được `q`. Vậy ngày giá `q` **không bao giờ** còn là bức tường nữa: ta có thể "nuốt" nó vào hôm nay.
- Sau khi nuốt hết, những ngày còn giữ lại có giá **giảm dần nghiêm ngặt** tính từ cũ tới mới. Đó chính là **ngăn xếp đơn điệu (monotonic stack)**.
- Mỗi phần tử trong ngăn xếp phải nhớ nó đã nuốt bao nhiêu ngày, nên ta lưu cặp `(giá, nhịp)`. Khi giá mới đến, ta pop mọi phần tử có giá `≤ p` và cộng dồn nhịp của chúng.
- **Khấu hao:** mỗi ngày được push đúng một lần và bị pop tối đa một lần, nên dù một lần gọi có thể pop nhiều, tổng chi phí vẫn là O(n).

### Kiến thức cần có trước

- Ngăn xếp và thao tác push/pop ([155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155) là bài thiết kế ngăn xếp cơ bản).
- Ý tưởng "phần tử lớn hơn kế tiếp" (next greater element) bằng ngăn xếp đơn điệu.
- Phân tích khấu hao: tổng số lần pop không vượt quá tổng số lần push.

### Ý tưởng và sơ đồ

Dãy giá `100, 80, 60, 70, 60, 75, 85`. Ngăn xếp được ghi từ đáy tới đỉnh dưới dạng `(giá, nhịp)`:

```mermaid
flowchart TD
    A["100: rỗng, push (100,1)<br/>trả 1"] --> B["80: push (80,1), trả 1"]
    B --> C["60: push (60,1), trả 1"]
    C --> D["70: pop (60,1)<br/>push (70,2), trả 2"]
    D --> E["60: push (60,1), trả 1"]
    E --> F["75: pop (60,1), pop (70,2)<br/>push (75,4), trả 4"]
    F --> G["85: pop (75,4), pop (80,1)<br/>push (85,6), trả 6"]
```

Mỗi lần gọi `next(p)` đi theo vòng lặp sau:

```mermaid
flowchart TD
    S["next(p): span = 1"] --> Q{"Ngăn xếp rỗng<br/>hoặc giá đỉnh lớn hơn p?"}
    Q -- "Đúng" --> P["push (p, span)"] --> R(["Trả span"])
    Q -- "Sai" --> M["pop đỉnh (q, s)<br/>span += s"] --> Q
```

Nhờ "nuốt" ngày cũ, phần tử `(85, 6)` đại diện cho 6 ngày cùng lúc; một ngày tương lai có giá ≥ 85 sẽ cộng ngay 6 mà không cần nhìn lại từng ngày.

### Các bước giải

1. Giữ ngăn xếp các cặp `(giá, nhịp)`, giá giảm nghiêm ngặt từ đáy lên đỉnh.
2. Khi có giá `p`: đặt `span = 1`.
3. Trong khi đỉnh có giá `≤ p`: pop và cộng nhịp của nó vào `span`.
4. Push `(p, span)` và trả về `span`.

### Độ phức tạp

- **Thời gian:** O(1) khấu hao mỗi lần gọi, vì mỗi ngày vào và ra ngăn xếp tối đa một lần.
- **Bộ nhớ:** O(n) trong trường hợp xấu nhất (giá giảm liên tục, không ai bị nuốt).

### Sau bài này bạn nên biết

- **Ngăn xếp đơn điệu** trả lời câu hỏi "phần tử gần nhất bên trái/phải lớn hơn (hoặc nhỏ hơn) là ai" trong O(n) tổng cộng.
- Mẹo **gộp thông tin khi pop**: thay vì lưu chỉ số rồi tính khoảng cách, ta lưu luôn "số ngày đã nuốt". Cách lưu chỉ số cũng đúng (nhịp = chỉ số hôm nay − chỉ số bức tường).
- Chú ý dấu so sánh: đề tính cả ngày **bằng** giá, nên pop khi `≤`, không phải `<`. Sai dấu sẽ hỏng với các giá trùng nhau.
- Bài dạng "luồng dữ liệu" (data stream) thường đòi cấu trúc cập nhật dần, và khấu hao là công cụ chính để chứng minh nó nhanh.

### Bài nâng cao gợi ý

- [739. Daily Temperatures](#p0739): cùng ngăn xếp đơn điệu, nhưng tìm ngày ấm hơn kế tiếp ở phía bên phải.
- [84. Largest Rectangle in Histogram](#p0084): dùng ngăn xếp đơn điệu để tìm biên trái/phải của mỗi cột, bài kinh điển khó hơn.
- [907. Sum of Subarray Minimums](#p0907): đếm số đoạn con mà mỗi phần tử là cực tiểu, cũng bằng hai lượt ngăn xếp đơn điệu.
- [503. Next Greater Element II](#p0503): phần tử lớn hơn kế tiếp trên mảng vòng.

### Bài liên quan (cùng tag)

- [1472. Design Browser History](15-thiet-ke-cau-truc-du-lieu.md#p1472) (Data Stream, Design, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Monotonic Stack, Stack)
- [155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155) (Design, Stack)
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173) (Design, Stack)

---

## <a id="p0907"></a>907. Sum of Subarray Minimums

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-subarray-minimums/) · [Lời giải 4 ngôn ngữ](../../medium/0907-sum-of-subarray-minimums/) · **[▶ Xem hoạt hình](../../medium/0907-sum-of-subarray-minimums/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên dương. Lấy **mọi mảng con liên tiếp**, tìm giá trị nhỏ nhất của từng mảng con rồi cộng tất cả lại. Trả về tổng đó lấy dư cho 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumSubarrayMins(arr: int[]) → int`

```text
arr = [3, 1, 2, 4]
→ 17

arr = [11, 81, 94, 43, 3]
→ 444

arr = [5]
→ 5
```

### Giải thích ví dụ

Bốn mảng con một phần tử góp `3 + 1 + 2 + 4 = 10`. Ba mảng con dài 2 có giá trị nhỏ nhất là 1, 1, 2, góp 4. Hai mảng con dài 3 và cả mảng đều có giá trị nhỏ nhất là 1, góp 3. Tổng là `10 + 4 + 3 = 17`.

### Giới hạn

- `1 ≤ arr.length ≤ 3·10⁴`
- `1 ≤ arr[i] ≤ 3·10⁴`

### Cách nghĩ

- **Ngây thơ:** có O(n²) mảng con; duyệt từng điểm đầu và mở rộng dần, giữ min chạy: O(n²). Với `n = 3·10^4` là khoảng 4,5·10^8 phép, quá chậm.
- **Đảo câu hỏi (kỹ thuật đóng góp, contribution technique):** thay vì hỏi "mảng con này có min là gì", hãy hỏi *"phần tử `arr[i]` là min của bao nhiêu mảng con?"*. Nếu biết con số đó là `cnt[i]` thì đáp án là tổng `arr[i] · cnt[i]`.
- `arr[i]` là min của đoạn `[l, r]` khi đoạn chứa `i` và không chứa phần tử nào nhỏ hơn nó. Gọi `left[i]` là số cách chọn đầu trái (lùi tới trước phần tử nhỏ hơn gần nhất bên trái), `right[i]` là số cách chọn đầu phải. Khi đó `cnt[i] = left[i] · right[i]`.
- "Phần tử nhỏ hơn gần nhất bên trái/phải" là câu hỏi kinh điển của **ngăn xếp đơn điệu**, giải trong O(n).
- **Bẫy giá trị trùng:** với `[2, 2]`, đoạn cả hai phần tử có min là 2 nhưng không được tính hai lần. Cách chữa: bên trái dừng ở phần tử **nhỏ hơn hẳn**, bên phải dừng ở phần tử **nhỏ hơn hoặc bằng**. Như vậy mỗi đoạn chỉ được gán cho **lần xuất hiện cuối cùng** của giá trị min.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu để tìm phần tử nhỏ hơn gần nhất ([901. Online Stock Span](#p0901)).
- Đếm số mảng con chứa một vị trí: (số cách chọn đầu trái) × (số cách chọn đầu phải).
- Phép modulo với tích lớn.

### Ý tưởng và sơ đồ

Ví dụ `arr = [3, 1, 2, 4]`:

```mermaid
flowchart TD
    A["i=0, giá trị 3<br/>left = 1, right = 1<br/>đóng góp 3 × 1 = 3"] --> S["Tổng"]
    B["i=1, giá trị 1<br/>left = 2, right = 3<br/>đóng góp 1 × 6 = 6"] --> S
    C["i=2, giá trị 2<br/>left = 1, right = 2<br/>đóng góp 2 × 2 = 4"] --> S
    D["i=3, giá trị 4<br/>left = 1, right = 1<br/>đóng góp 4 × 1 = 4"] --> S
    S --> R(["3 + 6 + 4 + 4 = 17"])
```

Lượt trái của ngăn xếp (giữ chỉ số có giá trị tăng dần):

```mermaid
flowchart TD
    X["Xét i"] --> Q{"Đỉnh có giá trị<br/>lớn hơn arr[i]?"}
    Q -- "Có" --> P["pop"] --> Q
    Q -- "Không" --> L["left[i] = i − (đỉnh, hoặc −1 nếu rỗng)"]
    L --> PU["push i"]
```

Lượt phải giống hệt nhưng đi từ cuối về đầu và pop khi `≥`; `right[i] = (đỉnh hoặc n) − i`.

### Các bước giải

1. Lượt trái: ngăn xếp chỉ số; pop khi giá trị đỉnh `> arr[i]`; `left[i] = i − đỉnh` (đỉnh là −1 nếu rỗng); push `i`.
2. Lượt phải từ cuối: pop khi giá trị đỉnh `≥ arr[i]`; `right[i] = đỉnh − i` (đỉnh là `n` nếu rỗng); push `i`.
3. Cộng `arr[i] · left[i] · right[i]` cho mọi `i`, lấy dư 10^9 + 7.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được push và pop tối đa một lần trong mỗi lượt.
- **Bộ nhớ:** O(n) cho ngăn xếp và hai mảng `left`, `right`.

### Sau bài này bạn nên biết

- **Kỹ thuật đóng góp:** "tổng trên mọi mảng con" thường đổi thành "mỗi phần tử đóng góp bao nhiêu lần".
- Cặp so sánh **bất đối xứng** (`>` một bên, `≥` bên kia) là cách chuẩn để tránh đếm trùng khi có giá trị bằng nhau.
- Kiểm tra tràn: tích `arr[i] · left · right` có thể tới khoảng 6,75·10^12, vượt `int` 32 bit nhưng vẫn an toàn với `long` và với `number` của JS.

### Bài nâng cao gợi ý

- [84. Largest Rectangle in Histogram](#p0084): cùng hai lượt ngăn xếp đơn điệu để tìm phạm vi mà mỗi cột là thấp nhất.
- [2104. Sum of Subarray Ranges](#p2104): áp dụng kỹ thuật này hai lần (cho max và cho min).
- [828. Count Unique Characters of All Substrings of a Given String](10-quy-hoach-dong.md#p0828): kỹ thuật đóng góp trên chuỗi.
- [1856. Maximum Subarray Min-Product](#p1856): ngăn xếp đơn điệu kết hợp tổng tiền tố.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [975. Odd Even Jump](10-quy-hoach-dong.md#p0975) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [1130. Minimum Cost Tree From Leaf Values](#p1130) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [1504. Count Submatrices With All Ones](#p1504) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526) (Array, Dynamic Programming, Monotonic Stack, Stack)

---

## <a id="p0921"></a>921. Minimum Add to Make Parentheses Valid

**Độ khó:** Trung bình · **Tag:** String, Stack, Greedy, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/) · [Lời giải 4 ngôn ngữ](../../medium/0921-minimum-add-to-make-parentheses-valid/) · **[▶ Xem hoạt hình](../../medium/0921-minimum-add-to-make-parentheses-valid/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm `(` và `)`. Hỏi phải chèn thêm ít nhất bao nhiêu dấu ngoặc (ở vị trí bất kỳ) để chuỗi trở thành dãy ngoặc hợp lệ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minAddToMakeValid(s: string) → int`

```text
s = "())"
→ 1

s = "((("
→ 3

s = "()"
→ 0
```

### Giải thích ví dụ

Trong `"())"`, hai dấu đầu đã khớp thành một cặp, dấu `)` cuối cùng không có dấu mở tương ứng. Thêm một dấu `(` ở đầu thành `"(())"` là hợp lệ, nên cần 1 dấu.

### Giới hạn

- `1 ≤ s.length ≤ 1000`
- `s[i]` là `'('` hoặc `')'`

### Cách nghĩ

- **Ngây thơ:** thử chèn từng dấu ở mọi vị trí rồi kiểm tra, bùng nổ tổ hợp. Hoặc dùng ngăn xếp thật để ghép cặp rồi đếm phần thừa: đúng, nhưng tốn O(n) bộ nhớ.
- **Nhìn vào ngăn xếp khi kiểm tra ngoặc hợp lệ** ([20. Valid Parentheses](#p0020)): với chỉ một loại ngoặc, ngăn xếp chỉ chứa toàn `(`, nên chỉ cần nhớ **kích thước** của nó: một bộ đếm `open`.
- **Hai loại lỗi không thể tránh:**
  - Gặp `)` khi `open = 0`: không có `(` nào ở bên trái để ghép, và dấu ngoặc ở bên phải không bao giờ ghép được với nó. Bắt buộc chèn một `(`.
  - Hết chuỗi mà `open > 0`: mỗi `(` còn treo bắt buộc cần một `)`.
- Mỗi lần sửa ở trên đều **bị ép**, và mỗi lần sửa chỉ giải quyết đúng một dấu lỗi, nên tổng số lần sửa là tối thiểu. Đây là tham lam có chứng minh.

### Kiến thức cần có trước

- Kiểm tra dãy ngoặc hợp lệ bằng ngăn xếp: [20. Valid Parentheses](#p0020).
- Ý tưởng "số dư" (balance) của dãy ngoặc: số `(` trừ số `)` của mọi tiền tố không được âm.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Đọc ký tự ch"] --> Q{"ch là '('?"}
    Q -- "Có" --> O["open++"]
    Q -- "Không" --> P{"open > 0?"}
    P -- "Có" --> M["open-- (ghép cặp)"]
    P -- "Không" --> A["added++ (chèn một '(')"]
    O --> N["Ký tự tiếp"]
    M --> N
    A --> N
    N --> F(["Hết chuỗi: trả về added + open"])
```

Lần theo `"()))(("`:

```mermaid
flowchart LR
    A["'(' open=1"] --> B["')' open=0"]
    B --> C["')' thiếu '(' added=1"]
    C --> D["')' thiếu '(' added=2"]
    D --> E["'(' open=1"]
    E --> F["'(' open=2"]
    F --> R(["2 + 2 = 4"])
```

### Các bước giải

1. `open = 0`, `added = 0`.
2. Duyệt chuỗi: gặp `(` thì `open++`; gặp `)` thì `open--` nếu `open > 0`, ngược lại `added++`.
3. Trả về `added + open`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với **một loại** ngoặc, ngăn xếp thu gọn thành một **bộ đếm**.
- Có hai nguồn lỗi tách biệt: `)` thừa (phát hiện ngay khi duyệt) và `(` thừa (chỉ biết ở cuối). Đừng gộp chúng thành một con số `|số '(' - số ')'|`: chuỗi `")("` cân bằng về số lượng nhưng cần 2 lần chèn.
- Lập luận "mỗi lần sửa đều bị ép" là cách chứng minh nhanh cho thuật toán tham lam.

### Bài nâng cao gợi ý

- [1249. Minimum Remove to Make Valid Parentheses](#p1249): thay vì chèn thì xóa, và phải trả ra chuỗi kết quả.
- [1541. Minimum Insertions to Balance a Parentheses String](04-xu-ly-chuoi.md#p1541): mỗi `(` cần hai `)`, cùng khung bộ đếm nhưng nhiều trường hợp hơn.
- [32. Longest Valid Parentheses](#p0032): đoạn ngoặc hợp lệ dài nhất, dùng ngăn xếp chỉ số hoặc hai lượt đếm.
- [678. Valid Parenthesis String](#p0678): có ký tự đại diện, dùng khoảng `[min, max]` của `open`.

### Bài liên quan (cùng tag)

- [678. Valid Parenthesis String](#p0678) (Bracket Sequences, Greedy, Stack, String)
- [1541. Minimum Insertions to Balance a Parentheses String](04-xu-ly-chuoi.md#p1541) (Bracket Sequences, Greedy, Stack, String)
- [1963. Minimum Number of Swaps to Make the String Balanced](#p1963) (Bracket Sequences, Greedy, Stack, String)
- [2116. Check if a Parentheses String Can Be Valid](#p2116) (Bracket Sequences, Greedy, Stack, String)
- [20. Valid Parentheses](#p0020) (Bracket Sequences, Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Bracket Sequences, Stack, String)

---

## <a id="p0946"></a>946. Validate Stack Sequences

**Độ khó:** Trung bình · **Tag:** Array, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/validate-stack-sequences/) · [Lời giải 4 ngôn ngữ](../../medium/0946-validate-stack-sequences/) · **[▶ Xem hoạt hình](../../medium/0946-validate-stack-sequences/animation.html)**

### Bài toán hỏi gì

Cho thứ tự các giá trị (đôi một khác nhau) được đẩy vào một ngăn xếp rỗng, và một thứ tự lấy ra được đề xuất. Hỏi có cách xen kẽ các thao tác đẩy và lấy nào cho ra đúng thứ tự lấy ra đó không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validateStackSequences(pushed: int[], popped: int[]) → bool`

```text
pushed = [1, 2, 3, 4, 5], popped = [4, 5, 3, 2, 1]
→ true

pushed = [1, 2, 3, 4, 5], popped = [4, 3, 5, 1, 2]
→ false

pushed = [1], popped = [1]
→ true
```

### Giải thích ví dụ

Đẩy 1, 2, 3, 4 rồi lấy 4 ra; đẩy 5 rồi lấy 5 ra; sau đó lấy lần lượt 3, 2, 1. Ở ví dụ thứ hai, sau khi lấy 4, 3, 5 thì số 2 nằm trên số 1, nên không thể lấy 1 trước 2.

### Giới hạn

- `1 ≤ pushed.length ≤ 1000`
- `0 ≤ pushed[i] ≤ 1000`
- Các phần tử trong `pushed` đôi một khác nhau
- `popped.length = pushed.length`
- `popped` là một hoán vị của `pushed`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách xen kẽ đẩy/lấy. Số cách tăng theo số Catalan, quá lớn.
- **Quan sát:** ta không cần đoán. Hãy **chạy thật** một ngăn xếp. Mỗi khi đỉnh ngăn xếp trùng với giá trị tiếp theo cần lấy ra, ta lấy nó ra **ngay lập tức**.
- **Vì sao lấy ngay là đúng:** nếu chờ, giá trị nào được đẩy sau sẽ nằm đè lên nó, và nó chỉ lấy ra được sau giá trị đó, trái với thứ tự yêu cầu (mọi giá trị khác nhau nên không có "giá trị khác cũng khớp"). Vì vậy không có lựa chọn nào tốt hơn việc lấy ngay.
- Khi đã đẩy hết mà vẫn còn giá trị chưa lấy được, nghĩa là có một giá trị bị kẹt dưới đáy: thứ tự không hợp lệ.

### Kiến thức cần có trước

- Ngăn xếp (LIFO): đẩy, lấy, xem đỉnh.
- Mô phỏng (simulation) và lập luận "tham lam không mất gì".
- Bài kiểm tra ngoặc hợp lệ [20. Valid Parentheses](#p0020) là bài khởi động tốt cho tư duy ngăn xếp.

### Ý tưởng và sơ đồ

Với `pushed = [1, 2, 3, 4, 5]`, `popped = [4, 5, 3, 2, 1]`:

```mermaid
flowchart LR
    A["Đẩy 1, 2, 3, 4<br/>đỉnh 4 = cần 4: lấy"] --> B["Đỉnh 3 ≠ cần 5<br/>đẩy 5"]
    B --> C["Đỉnh 5 = cần 5: lấy<br/>đỉnh 3: lấy<br/>đỉnh 2: lấy, đỉnh 1: lấy"]
    C --> R(["Lấy đủ 5 giá trị: true"])
```

Với `popped = [4, 3, 5, 1, 2]`, sau khi lấy 4, 3, 5 thì ngăn xếp còn `[1, 2]` với đỉnh là 2, nhưng cần lấy 1: kẹt, trả về false.

Vòng lặp chính:

```mermaid
flowchart TD
    P["Đẩy pushed[i]"] --> Q{"Ngăn xếp khác rỗng và<br/>đỉnh = popped[j]?"}
    Q -- "Có" --> POP["Lấy ra, j = j + 1"] --> Q
    Q -- "Không" --> N{"Còn giá trị để đẩy?"}
    N -- "Có" --> P
    N -- "Không" --> R(["Trả về j == độ dài popped"])
```

### Các bước giải

1. Tạo ngăn xếp rỗng và chỉ số `j = 0` trên `popped`.
2. Duyệt `pushed`: đẩy từng giá trị vào.
3. Sau mỗi lần đẩy, trong khi đỉnh bằng `popped[j]`, lấy ra và tăng `j`.
4. Kết thúc, trả về `j == len(popped)`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi giá trị được đẩy một lần và lấy ra nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp (có thể giảm về O(1) nếu dùng chính mảng `pushed` làm ngăn xếp).

### Sau bài này bạn nên biết

- Khi bài hỏi "có tồn tại một trình tự thao tác không", hãy thử xem có **lựa chọn bị ép buộc** ở mỗi bước không; nếu có, mô phỏng trực tiếp là đủ.
- Vòng `while` bên trong vòng `for` vẫn là O(n) tổng cộng: đếm theo số lần mỗi phần tử được xử lý, không đếm theo số vòng lồng nhau.
- Điều kiện "các giá trị khác nhau" chính là thứ làm cho tham lam đúng; với giá trị trùng, cần suy nghĩ lại.

### Bài nâng cao gợi ý

- [1441. Build an Array With Stack Operations](#p1441): sinh ra chuỗi thao tác đẩy/lấy để đạt một mảng mục tiêu.
- [331. Verify Preorder Serialization of a Binary Tree](04-xu-ly-chuoi.md#p0331): kiểm tra tính hợp lệ của một chuỗi bằng cách đếm "chỗ trống" như mô phỏng ngăn xếp.
- [232. Implement Queue using Stacks](15-thiet-ke-cau-truc-du-lieu.md#p0232): hiểu sâu hơn hành vi LIFO khi ghép hai ngăn xếp.

### Bài liên quan (cùng tag)

- [682. Baseball Game](#p0682) (Array, Simulation, Stack)
- [735. Asteroid Collision](#p0735) (Array, Simulation, Stack)
- [1441. Build an Array With Stack Operations](#p1441) (Array, Simulation, Stack)
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700) (Array, Simulation, Stack)
- [2289. Steps to Make Array Non-decreasing](#p2289) (Array, Simulation, Stack)
- [2751. Robot Collisions](#p2751) (Array, Simulation, Stack)

---

## <a id="p0962"></a>962. Maximum Width Ramp

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-width-ramp/) · [Lời giải 4 ngôn ngữ](../../medium/0962-maximum-width-ramp/) · **[▶ Xem hoạt hình](../../medium/0962-maximum-width-ramp/animation.html)**

### Bài toán hỏi gì

Một "con dốc" là cặp chỉ số `i < j` với `nums[i] <= nums[j]`, độ rộng của nó là `j - i`. Tìm độ rộng lớn nhất, hoặc 0 nếu không có con dốc nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxWidthRamp(nums: int[]) → int`

```text
nums = [6, 0, 8, 2, 1, 5]
→ 4

nums = [9, 8, 1, 0, 1, 9, 4, 0, 4, 1]
→ 7

nums = [5, 4, 3, 2, 1]
→ 0
```

### Giải thích ví dụ

Cặp chỉ số `(1, 5)` có `nums[1] = 0 ≤ nums[5] = 5`, độ rộng `5 - 1 = 4`. Độ rộng 5 chỉ có thể là cặp `(0, 5)`, nhưng `6 > 5` nên không phải con dốc.

### Giới hạn

- `2 ≤ nums.length ≤ 5·10⁴`
- `0 ≤ nums[i] ≤ 5·10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp, O(n²). Với n = 5·10⁴ là quá chậm.
- **Cách trung gian:** sắp xếp các chỉ số theo giá trị, rồi duyệt và giữ chỉ số nhỏ nhất đã gặp; O(n log n). Đúng, nhưng còn cách tốt hơn.
- **Câu hỏi then chốt 1: chỗ bắt đầu nào đáng xét?** Nếu có `i' < i` với `nums[i'] <= nums[i]`, thì mọi con dốc bắt đầu ở `i` đều có thể bắt đầu ở `i'` mà rộng hơn. Vậy chỉ những vị trí tạo ra **giá trị nhỏ nhất mới** (tính từ trái) mới đáng làm điểm bắt đầu. Các giá trị đó giảm ngặt, tạo thành một **ngăn xếp đơn điệu giảm**.
- **Câu hỏi then chốt 2: ghép điểm kết thúc thế nào?** Duyệt `j` từ **phải sang trái**. Với điểm bắt đầu ở đỉnh ngăn xếp (giá trị nhỏ nhất, chỉ số lớn nhất), `j` đầu tiên từ phải sang có `nums[j] >= nums[top]` chính là điểm kết thúc **xa nhất** của nó. Ghi nhận `j - top` rồi bỏ nó ra: các `j` nhỏ hơn chỉ cho độ rộng ngắn hơn. Tiếp tục bỏ khi đỉnh mới vẫn hợp với `j` này.
- Mỗi chỉ số vào và ra ngăn xếp tối đa một lần, nên tổng là O(n).

### Kiến thức cần có trước

- Ngăn xếp đơn điệu ([84. Largest Rectangle in Histogram](#p0084) dùng cùng kỹ thuật).
- Lập luận "bị trội" (dominated): loại các ứng viên chắc chắn không bao giờ tốt hơn ứng viên khác.

### Ý tưởng và sơ đồ

Với `nums = [6, 0, 8, 2, 1, 5]`: các ứng viên bắt đầu là chỉ số `0` (giá trị 6) và `1` (giá trị 0), ngăn xếp `[0, 1]`.

```mermaid
flowchart TD
    S["Ngăn xếp ứng viên: [0 (6), 1 (0)]"] --> J5["j = 5, nums = 5"]
    J5 --> P1["0 <= 5: rộng 5 - 1 = 4, bỏ 1"]
    P1 --> P2["6 > 5: dừng"]
    P2 --> J4["j = 4, 3: 6 > 1, 6 > 2: không bỏ"]
    J4 --> J2["j = 2, nums = 8"]
    J2 --> P3["6 <= 8: rộng 2 - 0 = 2, bỏ 0"]
    P3 --> R(["Đáp án 4"])
```

Hai pha của thuật toán:

```mermaid
flowchart LR
    A["Pha 1: trái sang phải<br/>đẩy i nếu nums[i] nhỏ hơn đỉnh"] --> B["Pha 2: phải sang trái<br/>với mỗi j, bỏ đỉnh khi nums[đỉnh] <= nums[j]<br/>và cập nhật j - đỉnh"]
    B --> C(["Độ rộng lớn nhất"])
```

### Các bước giải

1. Duyệt trái sang phải; đẩy `i` vào ngăn xếp nếu ngăn xếp rỗng hoặc `nums[i]` nhỏ hơn giá trị ở đỉnh.
2. Duyệt `j` từ cuối về 0; trong khi ngăn xếp khác rỗng và `nums[đỉnh] <= nums[j]`, cập nhật đáp án bằng `j - đỉnh` và bỏ đỉnh.
3. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được đẩy và bỏ tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Ngăn xếp đơn điệu không chỉ để tìm "phần tử lớn hơn kế tiếp"; nó còn dùng để **giữ tập ứng viên không bị trội**.
- Hướng duyệt quan trọng: duyệt điểm kết thúc từ phải sang giúp mỗi ứng viên gặp **điểm kết thúc xa nhất** của nó trước tiên.
- Dùng `<=` chứ không phải `<` (con dốc cho phép bằng nhau); nhầm chỗ này làm sai các mảng có giá trị lặp như `[3, 3, 3]`.
- Một cách khác O(n): mảng max hậu tố kết hợp hai con trỏ; đáng thử tự viết lại.

### Bài nâng cao gợi ý

- [1124. Longest Well-Performing Interval](18-mang-cong-don-va-cay-fenwick.md#p1124): đưa về tổng tiền tố rồi tìm "con dốc" rộng nhất, cùng kỹ thuật ngăn xếp.
- [739. Daily Temperatures](#p0739): bài nhập môn về ngăn xếp đơn điệu.
- [84. Largest Rectangle in Histogram](#p0084): ngăn xếp đơn điệu tìm biên trái phải cho từng cột.
- [11. Container With Most Water](02-hai-con-tro.md#p0011): một bài "rộng nhất" khác giải bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack, Two Pointers)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Monotonic Stack, Stack, Two Pointers)
- [1574. Shortest Subarray to be Removed to Make Array Sorted](02-hai-con-tro.md#p1574) (Array, Monotonic Stack, Stack, Two Pointers)
- [1793. Maximum Score of a Good Subarray](02-hai-con-tro.md#p1793) (Array, Monotonic Stack, Stack, Two Pointers)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)

---

## <a id="p1003"></a>1003. Check If Word Is Valid After Substitutions

**Độ khó:** Trung bình · **Tag:** String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-word-is-valid-after-substitutions/) · [Lời giải 4 ngôn ngữ](../../medium/1003-check-if-word-is-valid-after-substitutions/) · **[▶ Xem hoạt hình](../../medium/1003-check-if-word-is-valid-after-substitutions/animation.html)**

### Bài toán hỏi gì

Bắt đầu từ chuỗi rỗng, ta được phép chèn chuỗi `"abc"` vào bất kỳ vị trí nào, lặp lại bao nhiêu lần tuỳ ý. Hỏi một chuỗi cho trước có thể tạo ra theo cách đó hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isValid(s: string) → bool`

```text
s = "aabcbc"
→ true

s = "abcabcababcc"
→ true

s = "abccba"
→ false
```

### Giải thích ví dụ

Từ chuỗi rỗng, chèn lần đầu được `"abc"`. Chèn thêm `"abc"` vào ngay sau chữ `a` thì được `"a" + "abc" + "bc" = "aabcbc"`, đúng bằng `s`.

### Giới hạn

- `1 ≤ s.length ≤ 2·10⁴`
- `s` chỉ gồm các chữ cái `'a'`, `'b'` và `'c'`

### Cách nghĩ

- **Ngây thơ:** lặp lại việc tìm `"abc"` trong chuỗi và xoá nó cho tới khi không còn. Mỗi lần tìm và xoá tốn O(n), có thể lặp n/3 lần: O(n²).
- **Nghĩ ngược quá trình:** nếu chuỗi hợp lệ thì lần chèn cuối cùng để lại một khối `"abc"` liền nhau ở đâu đó; xoá nó đi được một chuỗi hợp lệ khác. Vậy hỏi "xây được không" tương đương "xoá dần các khối `abc` có về rỗng không".
- **Quan sát then chốt:** đây giống hệt bài **ngoặc hợp lệ** nhưng với "ngoặc ba phần": `a` là mở, `b` là bước giữa, `c` là đóng. Một `c` chỉ hợp lệ nếu ngay trước nó (sau khi đã xoá các khối hoàn chỉnh) là `"ab"`.
- **Ngăn xếp** giữ phần "đang mở". Khi gặp `c`, kiểm tra đỉnh là `b` và dưới nó là `a`, rồi bỏ cả hai: khối `abc` vừa hoàn chỉnh biến mất ngay lập tức, mỗi ký tự chỉ vào và ra một lần.

### Kiến thức cần có trước

- Ngăn xếp: đẩy vào, lấy ra, xem đỉnh.
- Bài ngoặc hợp lệ [20. Valid Parentheses](#p0020): mẫu "đóng phải khớp với mở gần nhất".

### Ý tưởng và sơ đồ

Dò `"aabcbc"`:

```mermaid
flowchart LR
    S0["Ngăn xếp: rỗng"] -- "a" --> S1["a"]
    S1 -- "a" --> S2["a a"]
    S2 -- "b" --> S3["a a b"]
    S3 -- "c: đỉnh là a b" --> S4["a"]
    S4 -- "b" --> S5["a b"]
    S5 -- "c: đỉnh là a b" --> S6(["rỗng: hợp lệ"])
```

Quy tắc cho từng ký tự:

```mermaid
flowchart TD
    X["Ký tự ch"] --> Q{"ch là c?"}
    Q -- "Không" --> P["Đẩy ch vào ngăn xếp"]
    Q -- "Có" --> T{"Hai phần tử trên cùng<br/>là a rồi b?"}
    T -- "Đúng" --> POP["Lấy ra cả hai"]
    T -- "Sai" --> F(["Trả về false"])
```

Với `"abccba"`: sau `abc` ngăn xếp rỗng, rồi gặp `c` thứ hai khi không có gì để khớp, trả false ngay.

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Duyệt từng ký tự: `a` hoặc `b` thì đẩy vào.
3. Gặp `c`: nếu ngăn xếp có ít hơn hai phần tử, hoặc đỉnh không phải `b`, hoặc phần tử dưới đỉnh không phải `a`, trả false; ngược lại lấy ra hai phần tử.
4. Kết thúc: hợp lệ khi và chỉ khi ngăn xếp rỗng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đẩy và lấy ra nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Bài "xoá dần một mẫu cho tới khi hết" thường giải bằng **ngăn xếp**: mẫu vừa hoàn chỉnh ở đỉnh thì xoá ngay, không cần quét lại.
- Nghĩ ngược (từ chuỗi đích về chuỗi rỗng) giúp biến câu hỏi "xây được không" thành mô phỏng xác định.
- Đừng quên điều kiện cuối: ngăn xếp phải rỗng, nếu không `"ab"` thừa sẽ bị coi là hợp lệ.
- Kiểm tra cả thứ tự: đỉnh là `b`, dưới là `a`; chỉ đếm số lượng `a`, `b`, `c` là chưa đủ (ví dụ `"acb"`).

### Bài nâng cao gợi ý

- [20. Valid Parentheses](#p0020): bản gốc của mẫu khớp mở và đóng bằng ngăn xếp.
- [1047. Remove All Adjacent Duplicates In String](#p1047): xoá cặp kề nhau giống nhau, cùng kỹ thuật xoá ở đỉnh ngăn xếp.
- [1209. Remove All Adjacent Duplicates in String II](#p1209): xoá nhóm k ký tự giống nhau, ngăn xếp lưu thêm bộ đếm.
- [32. Longest Valid Parentheses](#p0032): ngoặc hợp lệ dài nhất, ngăn xếp lưu chỉ số.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [71. Simplify Path](#p0071) (Stack, String)
- [224. Basic Calculator](#p0224) (Stack, String)
- [227. Basic Calculator II](#p0227) (Stack, String)
- [316. Remove Duplicate Letters](#p0316) (Stack, String)

---

## <a id="p1019"></a>1019. Next Greater Node In Linked List

**Độ khó:** Trung bình · **Tag:** Array, Linked List, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/next-greater-node-in-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/1019-next-greater-node-in-linked-list/) · **[▶ Xem hoạt hình](../../medium/1019-next-greater-node-in-linked-list/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết đơn. Với mỗi nút, tìm giá trị của nút **đầu tiên phía sau** nó có giá trị lớn hơn hẳn; nếu không có thì ghi 0. Kết quả trả về là một mảng theo đúng thứ tự các nút.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `nextLargerNodes(head: ListNode) → int[]`

```text
head = [2, 1, 5]
→ [5, 5, 0]

head = [2, 7, 4, 3, 5]
→ [7, 0, 5, 5, 0]

head = [1]
→ [0]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Ở ví dụ thứ hai, sau `2` gặp ngay `7` lớn hơn. Sau `7` không còn số nào lớn hơn nên ghi 0. Với `4` và `3`, số đầu tiên lớn hơn ở phía sau đều là `5`. Nút cuối `5` không có gì phía sau nên cũng ghi 0.

### Giới hạn

- Số nút của danh sách là `n`
- `1 ≤ n ≤ 10⁴`
- `1 ≤ Node.val ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, đi tiếp về phía sau cho đến khi gặp giá trị lớn hơn. Trường hợp xấu (danh sách giảm dần) mỗi nút phải đi tới cuối, tốn O(n²).
- **Gỡ rối phần "danh sách liên kết":** đề trả về một mảng, nên ta cần đánh chỉ số. Chép giá trị sang mảng trước là cách đơn giản nhất; lúc đó bài trở thành đúng bài "phần tử lớn hơn kế tiếp" kinh điển như [739. Daily Temperatures](#p0739).
- **Câu hỏi then chốt:** khi đọc tới giá trị `v`, những nút nào **có thể** nhận `v` làm đáp án? Chỉ những nút phía trước **chưa có đáp án**. Và các nút chưa có đáp án luôn có giá trị **không tăng** từ cũ đến mới: nếu một nút cũ nhỏ hơn một nút mới hơn thì nút cũ đã được nút mới kia trả lời rồi.
- Vậy tập "đang chờ" là một **ngăn xếp đơn điệu giảm**. Giá trị mới `v` lần lượt trả lời các nút ở đỉnh nhỏ hơn `v`, rồi tự vào hàng chờ. Mỗi chỉ số vào và ra ngăn xếp tối đa một lần, nên tổng chi phí là O(n).

### Kiến thức cần có trước

- Duyệt danh sách liên kết ([2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002), [206. Reverse Linked List](06-danh-sach-lien-ket.md#p0206)).
- Ngăn xếp và mẫu **ngăn xếp đơn điệu** ([739. Daily Temperatures](#p0739), [496. Next Greater Element I](#p0496)).

### Ý tưởng và sơ đồ

Lần theo ví dụ giá trị `[2, 7, 4, 3, 5]`. Ngăn xếp chứa **chỉ số**, ở đây ghi kèm giá trị cho dễ đọc:

```mermaid
flowchart TD
    A["i=0, v=2<br/>stack: [2]"] --> B["i=1, v=7<br/>7 > 2: ans[0]=7<br/>stack: [7]"]
    B --> C["i=2, v=4<br/>4 < 7: chờ<br/>stack: [7, 4]"]
    C --> D["i=3, v=3<br/>stack: [7, 4, 3]"]
    D --> E["i=4, v=5<br/>5 > 3: ans[3]=5<br/>5 > 4: ans[2]=5<br/>stack: [7, 5]"]
    E --> F(["Còn lại 7 và 5: đáp án 0<br/>ans = [7, 0, 5, 5, 0]"])
```

Quyết định cho mỗi giá trị mới:

```mermaid
flowchart TD
    S["Đọc vals[i]"] --> Q{"Ngăn xếp khác rỗng và<br/>vals[đỉnh] < vals[i]?"}
    Q -- "Có" --> P["Lấy đỉnh ra,<br/>ans[đỉnh] = vals[i]"] --> Q
    Q -- "Không" --> U["Đẩy i vào ngăn xếp"] --> N["Sang i + 1"]
```

Chú ý dấu so sánh **ngặt** `<`: hai giá trị bằng nhau không trả lời nhau, nên `[3, 3, 3, 4]` cho `[4, 4, 4, 0]`.

### Các bước giải

1. Duyệt danh sách, chép giá trị vào mảng `vals`; tạo `ans` toàn số 0.
2. Duyệt `i` từ trái sang phải: trong khi đỉnh ngăn xếp có giá trị nhỏ hơn `vals[i]`, lấy đỉnh ra và gán `ans[đỉnh] = vals[i]`.
3. Đẩy `i` vào ngăn xếp.
4. Các chỉ số còn lại trong ngăn xếp giữ đáp án 0. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được đẩy và lấy ra nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho mảng giá trị, ngăn xếp và kết quả.

### Sau bài này bạn nên biết

- Khi cấu trúc đầu vào (danh sách liên kết) gây khó, hãy **đổi sang cấu trúc dễ hơn** (mảng) nếu chi phí chuyển đổi không vượt độ phức tạp chung.
- Dấu hiệu của ngăn xếp đơn điệu: "phần tử **gần nhất** về một phía mà lớn hơn / nhỏ hơn".
- Lưu **chỉ số** chứ không lưu giá trị trong ngăn xếp, để còn biết ghi đáp án vào ô nào.
- Phân tích khấu hao: vòng `while` lồng trong `for` vẫn là O(n) vì tổng số lần lấy ra không vượt số lần đẩy vào.

### Bài nâng cao gợi ý

- [503. Next Greater Element II](#p0503): mảng vòng tròn, phải duyệt hai vòng.
- [901. Online Stock Span](#p0901): ngăn xếp đơn điệu dùng trực tuyến, gộp các phần tử đã bị "che".
- [84. Largest Rectangle in Histogram](#p0084): tìm phần tử nhỏ hơn gần nhất ở cả hai phía để tính hình chữ nhật lớn nhất.

### Bài liên quan (cùng tag)

- [2289. Steps to Make Array Non-decreasing](#p2289) (Array, Linked List, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)

---

## <a id="p1021"></a>1021. Remove Outermost Parentheses

**Độ khó:** Dễ · **Tag:** String, Stack, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-outermost-parentheses/) · [Lời giải 4 ngôn ngữ](../../easy/1021-remove-outermost-parentheses/) · **[▶ Xem hoạt hình](../../easy/1021-remove-outermost-parentheses/animation.html)**

### Bài toán hỏi gì

Một chuỗi ngoặc hợp lệ có thể cắt thành các khối "nguyên thủy": mỗi khối cân bằng và không tách nhỏ hơn được nữa. Hãy bỏ cặp ngoặc ngoài cùng của từng khối rồi nối phần còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeOuterParentheses(s: string) → string`

```text
s = "(()())(())"
→ "()()()"

s = "(()())(())(()(()))"
→ "()()()()(())"

s = "()()"
→ ""
```

### Giải thích ví dụ

Chuỗi được cắt thành hai khối `"(()())"` và `"(())"`. Bỏ cặp ngoặc ngoài cùng của từng khối còn `"()()"` và `"()"`, nối lại thành `"()()()"`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s[i]` là `'('` hoặc `')'`
- `s` là một chuỗi ngoặc hợp lệ

### Cách nghĩ

- **Ngây thơ:** tách chuỗi thành từng khối (tìm chỗ số ngoặc mở bằng số ngoặc đóng), rồi cắt bỏ ký tự đầu và cuối của mỗi khối. Đúng, O(n), nhưng phải làm hai bước và tạo nhiều chuỗi con.
- **Câu hỏi then chốt:** làm sao biết **một ký tự** có phải ngoặc ngoài cùng không, chỉ bằng thông tin hiện tại? Ngoặc mở ngoài cùng là ngoặc mở khi **độ sâu đang là 0**; ngoặc đóng ngoài cùng là ngoặc đóng đưa **độ sâu về 0**.
- Ngăn xếp kiểm tra ngoặc ([20. Valid Parentheses](#p0020)) chỉ chứa một loại ký tự `(`, nên kích thước của nó là đủ: thay ngăn xếp bằng một **biến đếm độ sâu**.
- Vậy chỉ cần một lượt duyệt, giữ ký tự khi nó nằm "bên trong" (độ sâu khác 0 trước khi mở hoặc sau khi đóng).

### Kiến thức cần có trước

- Chuỗi ngoặc hợp lệ và cách kiểm tra bằng ngăn xếp ([20. Valid Parentheses](#p0020)).
- Ý tưởng độ sâu lồng nhau (số ngoặc mở chưa đóng).

### Ý tưởng và sơ đồ

Lần theo `(()())(())`, mỗi ô ghi độ sâu **trước → sau** khi đọc ký tự:

```mermaid
flowchart LR
    A["( 0→1<br/>bỏ"] --> B["( 1→2<br/>giữ"] --> C[") 2→1<br/>giữ"] --> D["( 1→2<br/>giữ"] --> E[") 2→1<br/>giữ"] --> F[") 1→0<br/>bỏ"]
    F --> G["( 0→1<br/>bỏ"] --> H["( 1→2<br/>giữ"] --> I[") 2→1<br/>giữ"] --> J[") 1→0<br/>bỏ"]
```

Kết quả nối các ký tự "giữ": `()()()`.

Quy tắc cho từng ký tự:

```mermaid
flowchart TD
    X["Đọc ký tự ch"] --> Q{"ch là '('?"}
    Q -- "Có" --> O{"depth > 0?"}
    O -- "Có" --> K1["Giữ ch"] --> P["depth += 1"]
    O -- "Không" --> P
    Q -- "Không" --> M["depth -= 1"] --> C{"depth > 0?"}
    C -- "Có" --> K2["Giữ ch"]
    C -- "Không" --> SK["Bỏ ch"]
```

Thứ tự "kiểm tra rồi tăng" với ngoặc mở và "giảm rồi kiểm tra" với ngoặc đóng chính là chỗ dễ sai nhất.

### Các bước giải

1. Đặt `depth = 0`, kết quả rỗng.
2. Gặp `(`: nếu `depth > 0` thì giữ; sau đó tăng `depth`.
3. Gặp `)`: giảm `depth`; nếu vẫn `> 0` thì giữ.
4. Trả về chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho chuỗi kết quả, ngoài ra O(1).

### Sau bài này bạn nên biết

- Khi ngăn xếp chỉ chứa một loại phần tử, **một biến đếm** thay được nó.
- Độ sâu là "trạng thái" của chuỗi ngoặc: rất nhiều bài ngoặc giải được chỉ bằng cách theo dõi nó.
- Cẩn thận thứ tự cập nhật trạng thái và quyết định (trước hay sau khi tăng/giảm).
- Dùng bộ đệm (danh sách ký tự, `StringBuilder`) thay vì cộng chuỗi liên tục.

### Bài nâng cao gợi ý

- [1614. Maximum Nesting Depth of the Parentheses](04-xu-ly-chuoi.md#p1614): chính biến độ sâu, lấy giá trị lớn nhất.
- [921. Minimum Add to Make Parentheses Valid](#p0921): biến đếm độ sâu kèm đếm số lần nó muốn âm.
- [856. Score of Parentheses](04-xu-ly-chuoi.md#p0856): điểm của mỗi cặp `()` phụ thuộc độ sâu của nó.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Bracket Sequences, Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Bracket Sequences, Stack, String)
- [678. Valid Parenthesis String](#p0678) (Bracket Sequences, Stack, String)
- [856. Score of Parentheses](04-xu-ly-chuoi.md#p0856) (Bracket Sequences, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](#p0921) (Bracket Sequences, Stack, String)
- [1111. Maximum Nesting Depth of Two Valid Parentheses Strings](#p1111) (Bracket Sequences, Stack, String)

---

## <a id="p1047"></a>1047. Remove All Adjacent Duplicates In String

**Độ khó:** Dễ · **Tag:** String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/) · [Lời giải 4 ngôn ngữ](../../easy/1047-remove-all-adjacent-duplicates-in-string/) · **[▶ Xem hoạt hình](../../easy/1047-remove-all-adjacent-duplicates-in-string/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ thường. Liên tục xóa hai ký tự **giống nhau đứng cạnh nhau** cho tới khi không còn cặp nào như vậy, rồi trả về chuỗi còn lại. Đề đảm bảo kết quả là duy nhất, không phụ thuộc thứ tự xóa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeDuplicates(s: string) → string`

```text
s = "abbaca"
→ "ca"

s = "azxxzy"
→ "ay"

s = "a"
→ "a"
```

### Giải thích ví dụ

Trong `"abbaca"`, xoá cặp `bb` được `"aaca"`. Lúc này hai chữ `a` đầu lại đứng cạnh nhau, xoá tiếp được `"ca"`. Không còn cặp nào giống nhau nên dừng.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** quét chuỗi, tìm một cặp kề nhau giống nhau, xóa, rồi quét lại từ đầu. Mỗi lần xóa có thể làm lộ ra cặp mới (`abba` thành `aa` rồi thành rỗng), nên có thể phải quét O(n) lần, tổng O(n²).
- **Câu hỏi mở khóa:** khi đọc từ trái sang phải, ký tự mới chỉ có thể bị xóa cùng với **ký tự còn sống gần nhất bên trái nó**. Đó chính là phần tử ở **đỉnh của một ngăn xếp** chứa những ký tự đã đọc và chưa bị xóa.
- Ký tự mới bằng đỉnh thì cả hai cùng biến mất (bỏ đỉnh); khác thì đẩy vào. Chuỗi xóa dây chuyền tự động được xử lý, vì sau khi bỏ đỉnh, ký tự lộ ra lại trở thành "hàng xóm" của ký tự tiếp theo.
- Đây là cùng cơ chế với kiểm tra ngoặc hợp lệ: một ký tự "khớp" với ký tự mở gần nhất chưa được khớp.

### Kiến thức cần có trước

- Ngăn xếp: đẩy, lấy ra, xem đỉnh.
- Bài kiểm tra ngoặc hợp lệ [20. Valid Parentheses](#p0020).
- Ghép chuỗi hiệu quả (`join`, `StringBuilder`) thay vì nối chuỗi trong vòng lặp.

### Ý tưởng và sơ đồ

Vết chạy với `"abbaca"`:

```mermaid
flowchart LR
    A["đọc a<br/>[a]"] --> B["đọc b<br/>[a, b]"]
    B --> C["đọc b: trùng đỉnh<br/>[a]"]
    C --> D["đọc a: trùng đỉnh<br/>[]"]
    D --> E["đọc c<br/>[c]"]
    E --> F["đọc a<br/>[c, a]"]
    F --> R(["Kết quả 'ca'"])
```

Quyết định cho mỗi ký tự:

```mermaid
flowchart TD
    X["Đọc ký tự c"] --> Q{"Ngăn xếp khác rỗng<br/>và đỉnh bằng c?"}
    Q -- "Có" --> P["Bỏ đỉnh: hai ký tự triệt tiêu"]
    Q -- "Không" --> U["Đẩy c vào"]
```

### Các bước giải

1. Tạo ngăn xếp rỗng (C# dùng luôn `StringBuilder` làm ngăn xếp).
2. Với mỗi ký tự `c`: nếu đỉnh bằng `c` thì bỏ đỉnh, ngược lại đẩy `c`.
3. Ghép ngăn xếp từ đáy lên đỉnh thành chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đẩy và lấy ra nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp, cũng chính là kết quả.

### Sau bài này bạn nên biết

- Mẫu **"triệt tiêu với phần tử còn sống gần nhất"** luôn gợi đến ngăn xếp: ngoặc, va chạm tiểu hành tinh, xóa ký tự lùi.
- Ngăn xếp biến một quá trình "lặp lại đến khi ổn định" thành **một lượt quét**.
- Một chuỗi có thể đóng vai trò ngăn xếp (`StringBuilder`, mảng ký tự với con trỏ đỉnh), tiết kiệm bước ghép cuối.

### Bài nâng cao gợi ý

- [1209. Remove All Adjacent Duplicates in String II](#p1209): xóa nhóm k ký tự giống nhau, ngăn xếp lưu thêm số đếm.
- [844. Backspace String Compare](02-hai-con-tro.md#p0844): ký tự lùi xóa phần tử gần nhất, giải bằng ngăn xếp hoặc hai con trỏ từ cuối.
- [735. Asteroid Collision](#p0735): triệt tiêu theo luật phức tạp hơn với ngăn xếp.
- [20. Valid Parentheses](#p0020): bài ngăn xếp kinh điển cùng cơ chế khớp gần nhất.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [71. Simplify Path](#p0071) (Stack, String)
- [224. Basic Calculator](#p0224) (Stack, String)
- [227. Basic Calculator II](#p0227) (Stack, String)
- [316. Remove Duplicate Letters](#p0316) (Stack, String)

---

## <a id="p1081"></a>1081. Smallest Subsequence of Distinct Characters

**Độ khó:** Trung bình · **Tag:** String, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/) · [Lời giải 4 ngôn ngữ](../../medium/1081-smallest-subsequence-of-distinct-characters/) · **[▶ Xem hoạt hình](../../medium/1081-smallest-subsequence-of-distinct-characters/animation.html)**

### Bài toán hỏi gì

Từ một chuỗi chữ thường, chọn ra một dãy con (giữ thứ tự) chứa **mỗi chữ cái khác nhau đúng một lần**, sao cho dãy con đó nhỏ nhất theo thứ tự từ điển. Đây cũng chính là bài [316. Remove Duplicate Letters](#p0316).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestSubsequence(s: string) → string`

```text
s = "bcabc"
→ "abc"

s = "cbacdcbc"
→ "acdb"

s = "a"
→ "a"
```

### Giải thích ví dụ

Chuỗi `"bcabc"` có ba chữ khác nhau là `a`, `b`, `c`. Lấy ba ký tự cuối, ở chỉ số 2, 3, 4, ta được `"abc"`, là thứ tự nhỏ nhất có thể của ba chữ này.

### Giới hạn

- `1 ≤ s.length ≤ 1000`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn vị trí cho từng chữ cái rồi so sánh, số khả năng tăng theo hàm mũ.
- **Nguyên lý tham lam của thứ tự từ điển:** chuỗi nhỏ hơn là chuỗi có ký tự đầu tiên khác nhau nhỏ hơn. Vậy ta muốn các chữ nhỏ đứng càng sớm càng tốt.
- **Câu hỏi mở khóa:** khi đang xây đáp án và gặp chữ `c`, chữ cuối cùng đã chọn là `t > c`. Có nên bỏ `t` để `c` lên trước không? Bỏ được **chỉ khi** `t` còn xuất hiện ở phía sau, vì mỗi chữ phải có mặt. Nếu còn, bỏ `t` bây giờ và lấy lại sau luôn có lợi: `c` lùi lên một vị trí, chuỗi nhỏ đi.
- Áp dụng lặp lại: tiếp tục bỏ chữ cuối chừng nào nó lớn hơn `c` và còn xuất hiện về sau. Cấu trúc "chỉ nhìn và xóa phần tử cuối" chính là **ngăn xếp**, và nội dung ngăn xếp có xu hướng tăng dần: đó là **ngăn xếp đơn điệu**.
- Chữ đã có trong ngăn xếp thì bỏ qua: vị trí hiện tại của nó đã là lựa chọn tốt nhất tính đến lúc này (các chữ đứng sau nó trong ngăn xếp đều không thể pop nó ra).

### Kiến thức cần có trước

- Ngăn xếp và ý tưởng ngăn xếp đơn điệu.
- Mảng "vị trí xuất hiện cuối cùng" của từng chữ.
- So sánh chuỗi theo thứ tự từ điển.

### Ý tưởng và sơ đồ

Quy tắc xử lý một chữ `c` tại vị trí `i`:

```mermaid
flowchart TD
    C["Gặp chữ c tại i"] --> IN{"c đã trong ngăn xếp?"}
    IN -- "Có" --> SKIP(["bỏ qua"])
    IN -- "Không" --> TOP{"đỉnh t > c và<br/>last[t] > i?"}
    TOP -- "Có" --> POP["pop t, đánh dấu chưa dùng"] --> TOP
    TOP -- "Không" --> PUSH(["push c, đánh dấu đã dùng"])
```

Vết chạy với `"cbacdcbc"` (đáp án `"acdb"`):

```mermaid
flowchart LR
    S1["c: [c]"] --> S2["b: c còn sau → pop<br/>[b]"]
    S2 --> S3["a: b còn sau → pop<br/>[a]"]
    S3 --> S4["c: [a, c]"]
    S4 --> S5["d: [a, c, d]"]
    S5 --> S6["c: đã có, bỏ qua"]
    S6 --> S7["b: d không còn sau<br/>→ không pop: [a, c, d, b]"]
    S7 --> S8["c: đã có → 'acdb'"]
```

Tại bước gặp `b` thứ hai, `d > b` nhưng `d` không xuất hiện nữa, nên phải giữ `d`: đây là chỗ điều kiện `last[t] > i` phát huy tác dụng.

### Các bước giải

1. Ghi `last[ch]` = vị trí cuối cùng của mỗi chữ.
2. Duyệt chuỗi; nếu chữ hiện tại đã nằm trong ngăn xếp thì bỏ qua.
3. Trong khi đỉnh ngăn xếp lớn hơn chữ hiện tại và còn xuất hiện sau vị trí hiện tại: pop và bỏ đánh dấu.
4. Push chữ hiện tại, đánh dấu đã dùng.
5. Nối ngăn xếp thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chữ được push và pop nhiều nhất một lần mỗi lần xuất hiện.
- **Bộ nhớ:** O(1) ngoài kết quả: ngăn xếp tối đa 26 chữ.

### Sau bài này bạn nên biết

- Mẫu **"xóa phần tử trước để được thứ tự từ điển nhỏ hơn"**: ngăn xếp đơn điệu cộng một điều kiện cho phép xóa (ở đây: còn xuất hiện sau; ở bài khác: còn lượt xóa k).
- Phải có mảng "đã trong ngăn xếp" để không thêm một chữ hai lần; quên bước này là lỗi thường gặp nhất.
- Điều kiện so sánh dùng `>` nghiêm ngặt; với các chữ khác nhau thì không có bằng nhau, nhưng ở bài số có lặp cần cân nhắc.

### Bài nâng cao gợi ý

- [316. Remove Duplicate Letters](#p0316): đúng bài này dưới tên khác.
- [402. Remove K Digits](#p0402): ngăn xếp đơn điệu với giới hạn số lần xóa.
- [321. Create Maximum Number](11-tham-lam.md#p0321): ghép hai dãy con lớn nhất, dùng lại kỹ thuật này làm bước con.
- [84. Largest Rectangle in Histogram](#p0084): một ứng dụng kinh điển khác của ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [316. Remove Duplicate Letters](#p0316) (Greedy, Monotonic Stack, Stack, String)
- [402. Remove K Digits](#p0402) (Greedy, Monotonic Stack, Stack, String)
- [2030. Smallest K-Length Subsequence With Occurrences of a Letter](04-xu-ly-chuoi.md#p2030) (Greedy, Monotonic Stack, Stack, String)
- [3816. Lexicographically Smallest String After Deleting Duplicate Characters](04-xu-ly-chuoi.md#p3816) (Greedy, Monotonic Stack, Stack, String)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Greedy, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Greedy, Monotonic Stack, Stack)

---

## <a id="p1106"></a>1106. Parsing A Boolean Expression

**Độ khó:** Khó · **Tag:** String, Stack, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/parsing-a-boolean-expression/) · [Lời giải 4 ngôn ngữ](../../hard/1106-parsing-a-boolean-expression/) · **[▶ Xem hoạt hình](../../hard/1106-parsing-a-boolean-expression/animation.html)**

### Bài toán hỏi gì

Tính giá trị của một chuỗi biểu thức logic gồm hằng `t` (đúng), `f` (sai), phép phủ định `!(x)`, phép AND nhiều ngôi `&(x, y, ...)` và phép OR nhiều ngôi `|(x, y, ...)`, có thể lồng nhau tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `parseBoolExpr(expression: string) → bool`

```text
expression = "&(|(f))"
→ false

expression = "|(f,f,f,t)"
→ true

expression = "!(&(f,t))"
→ true
```

### Giải thích ví dụ

Phần trong `|(f)` là phép OR chỉ có một giá trị sai nên cho sai. Biểu thức còn lại `&(f)` là phép AND của một giá trị sai, cũng cho sai, vì thế kết quả là `false`.

### Giới hạn

- `1 ≤ expression.length ≤ 2·10⁴`
- `expression[i]` là một trong các ký tự `'('`, `')'`, `'&'`, `'|'`, `'!'`, `'t'`, `'f'` và `','`

### Cách nghĩ

- **Đệ quy tự nhiên:** biểu thức được định nghĩa đệ quy, nên một bộ phân tích đệ quy (recursive descent) là lời giải hiển nhiên: đọc toán tử, đọc dấu `(`, đọc từng biểu thức con ngăn bởi dấu phẩy, đọc `)`. Cách này đúng và O(n), nhưng phải quản lý vị trí đọc chung và độ sâu đệ quy có thể lớn (chuỗi dài 2 · 10⁴ toàn `!(!(...))`).
- **Quan sát then chốt:** toán tử luôn đứng **trước** các toán hạng, và một nhóm hoàn tất đúng lúc gặp dấu `)` của nó. Khi đó mọi nhóm con bên trong đã đóng trước rồi, nên đã thu gọn thành một giá trị `t` hoặc `f`. Đây là dấu hiệu của **ngăn xếp**: cứ đẩy vào, gặp dấu đóng thì "rút gọn" phần trên cùng.
- **Không cần lưu danh sách toán hạng:** với AND, OR, NOT ta chỉ cần biết hai điều: *có toán hạng nào là `t` không, có toán hạng nào là `f` không*. AND đúng khi không có `f`; OR đúng khi có `t`; NOT đúng khi toán hạng duy nhất là `f`.
- Dấu phẩy chỉ để phân cách, có thể bỏ qua hoàn toàn vì mỗi toán hạng là một ký tự `t`/`f` sau khi rút gọn.

### Kiến thức cần có trước

- Ngăn xếp và bài khớp ngoặc [20. Valid Parentheses](#p0020).
- Tính biểu thức hậu tố bằng ngăn xếp: [150. Evaluate Reverse Polish Notation](#p0150).
- Đệ quy trên cấu trúc lồng nhau (để so sánh hai cách làm).

### Ý tưởng và sơ đồ

Mỗi ký tự được xử lý theo một trong ba nhánh:

```mermaid
flowchart TD
    C["Đọc ký tự ch"] --> Q1{"ch là dấu phẩy?"}
    Q1 -- "Có" --> SKIP["Bỏ qua"]
    Q1 -- "Không" --> Q2{"ch là ')'?"}
    Q2 -- "Không" --> PUSH["Đẩy ch vào ngăn xếp<br/>(toán tử, '(' , 't' hoặc 'f')"]
    Q2 -- "Có" --> POP["Rút các giá trị tới '('<br/>ghi nhận hasTrue, hasFalse"]
    POP --> OP["Rút '(' và toán tử op"]
    OP --> EV["Tính: '!' → hasFalse<br/>'&' → không có f<br/>'|' → có t"]
    EV --> BACK["Đẩy kết quả 't' hoặc 'f'"]
```

Lần theo biểu thức `|(&(t,f,t),!(t))`:

```mermaid
flowchart LR
    A["Đẩy | ( & ( t f t<br/>ngăn xếp: | ( & ( t f t"] --> B["Gặp ')': nhóm & có f<br/>→ f; ngăn xếp: | ( f"]
    B --> C["Đẩy ! ( t<br/>ngăn xếp: | ( f ! ( t"]
    C --> D["Gặp ')': ! của t → f<br/>ngăn xếp: | ( f f"]
    D --> E["Gặp ')': | không có t → f<br/>ngăn xếp: f"]
    E --> R(["Kết quả: false"])
```

### Các bước giải

1. Tạo ngăn xếp rỗng; duyệt từng ký tự.
2. Gặp `,` thì bỏ qua; gặp ký tự khác `)` thì đẩy vào.
3. Gặp `)`: rút dần tới `(`, đánh dấu `hasTrue` / `hasFalse`; rút `(` và toán tử.
4. Tính giá trị theo toán tử, đẩy `t` hoặc `f` trở lại.
5. Kết thúc, đỉnh ngăn xếp là đáp án: trả về `đỉnh == 't'`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đẩy và rút nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- **Biểu thức có ngoặc → ngăn xếp, rút gọn khi gặp dấu đóng.** Đây là cách khử đệ quy chuẩn cho các bài phân tích cú pháp.
- Chỉ lưu đúng thông tin cần cho phép tính (hai cờ thay vì cả danh sách) giúp mã gọn và nhanh.
- Ngăn xếp tường minh tránh được tràn ngăn xếp gọi hàm khi biểu thức lồng rất sâu.
- Khi viết bản đệ quy, cẩn thận quản lý chỉ số đọc chung giữa các lời gọi.

### Bài nâng cao gợi ý

- [224. Basic Calculator](#p0224): biểu thức số học có ngoặc và dấu trừ một ngôi, cùng tư duy ngăn xếp.
- [394. Decode String](#p0394): chuỗi lồng nhau dạng `k[...]`, rút gọn khi gặp `]`.
- [736. Parse Lisp Expression](04-xu-ly-chuoi.md#p0736): phân tích biểu thức tiền tố có biến và phạm vi, phiên bản khó hơn nhiều.
- [1096. Brace Expansion II](09-quay-lui.md#p1096): ngữ pháp lồng nhau với hai phép toán hợp và nối, luyện phân tích cú pháp đệ quy.

### Bài liên quan (cùng tag)

- [224. Basic Calculator](#p0224) (Recursion, Stack, String)
- [394. Decode String](#p0394) (Recursion, Stack, String)
- [736. Parse Lisp Expression](04-xu-ly-chuoi.md#p0736) (Recursion, Stack, String)
- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Recursion, Stack, String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion, String)
- [20. Valid Parentheses](#p0020) (Stack, String)

---

## <a id="p1111"></a>1111. Maximum Nesting Depth of Two Valid Parentheses Strings

**Độ khó:** Trung bình · **Tag:** String, Stack, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-nesting-depth-of-two-valid-parentheses-strings/) · [Lời giải 4 ngôn ngữ](../../medium/1111-maximum-nesting-depth-of-two-valid-parentheses-strings/) · **[▶ Xem hoạt hình](../../medium/1111-maximum-nesting-depth-of-two-valid-parentheses-strings/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi ngoặc đúng, gán cho mỗi ký tự nhãn 0 hoặc 1 sao cho các ký tự nhãn 0 ghép lại là chuỗi ngoặc đúng, các ký tự nhãn 1 cũng vậy, và độ sâu lồng nhau lớn hơn trong hai chuỗi là nhỏ nhất có thể. Mọi cách gán đạt mức nhỏ nhất đó đều được chấp nhận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxDepthAfterSplit(seq: string) → int[]`

```text
seq = "(()())"
→ [1, 0, 0, 0, 0, 1]

seq = "()(())()"
→ [1, 1, 1, 0, 0, 1, 1, 1]

seq = "()"
→ [1, 1]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Các ký tự nhãn 1 là dấu đầu và dấu cuối, ghép lại thành `"()"`. Các ký tự nhãn 0 ở giữa ghép lại thành `"()()"`. Cả hai chuỗi đều có độ sâu 1, trong khi chuỗi ban đầu sâu 2, và một chuỗi ngoặc khác rỗng không thể có độ sâu nhỏ hơn 1.

### Giới hạn

- `1 ≤ seq.size ≤ 10000`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách gán 0/1 cho n ký tự, kiểm tra từng cách: O(2ⁿ · n). Không khả thi.
- **Tìm cận dưới trước:** nếu chuỗi gốc đạt độ sâu `D`, tại điểm sâu nhất có `D` dấu `(` đang mở cùng lúc. Chia `D` dấu đó cho hai chuỗi thì một chuỗi phải giữ ít nhất `⌈D/2⌉` dấu, nên không thể làm tốt hơn `⌈D/2⌉`.
- **Câu hỏi then chốt:** có cách chia nào luôn đạt đúng cận đó không? Hãy nghĩ theo **tầng lồng nhau** thay vì theo từng ký tự: mỗi cặp ngoặc khớp nhau nằm ở một tầng. Nếu chia **xen kẽ các tầng** (tầng lẻ cho chuỗi này, tầng chẵn cho chuỗi kia), mỗi chuỗi chỉ nhận một nửa số tầng, nên độ sâu khoảng `D/2`.
- Mỗi chuỗi vẫn đúng vì nó nhận **nguyên cặp** ngoặc khớp nhau: `(` và `)` của cùng một cặp luôn cùng tầng nên cùng nhãn.
- Vậy chỉ cần biết tầng của từng ký tự, việc mà một bộ đếm độ sâu làm được trong một lượt, không cần ngăn xếp thật.

### Kiến thức cần có trước

- Chuỗi ngoặc đúng và cách kiểm tra bằng bộ đếm hoặc ngăn xếp ([20. Valid Parentheses](#p0020)).
- Khái niệm độ sâu lồng nhau của chuỗi ngoặc ([1614. Maximum Nesting Depth of the Parentheses](04-xu-ly-chuoi.md#p1614)).
- Phép chia lấy dư để phân loại chẵn lẻ.

### Ý tưởng và sơ đồ

Quy tắc đếm để `(` và `)` của cùng một cặp nhìn thấy cùng một số: gặp `(` thì **tăng rồi dùng**, gặp `)` thì **dùng rồi giảm**. Nhãn là số đó lấy dư 2.

```mermaid
flowchart TD
    C["Đọc ký tự ch"] --> Q{"ch là '('?"}
    Q -- "Có" --> O["depth += 1<br/>nhãn = depth % 2"]
    Q -- "Không" --> X["nhãn = depth % 2<br/>depth -= 1"]
    O --> N["Sang ký tự tiếp theo"]
    X --> N
    N --> C
```

Vết chạy với `seq = "(()())"` (độ sâu 2, cận dưới là 1):

```mermaid
flowchart LR
    A["'(' depth 1<br/>nhãn 1"] --> B["'(' depth 2<br/>nhãn 0"]
    B --> C["')' depth 2<br/>nhãn 0"]
    C --> D["'(' depth 2<br/>nhãn 0"]
    D --> E["')' depth 2<br/>nhãn 0"]
    E --> F["')' depth 1<br/>nhãn 1"]
```

Kết quả `[1, 0, 0, 0, 0, 1]`: chuỗi nhãn 1 là `"()"`, chuỗi nhãn 0 là `"()()"`, cả hai có độ sâu 1, đúng bằng cận `⌈2/2⌉`.

### Các bước giải

1. Đặt `depth = 0`, danh sách kết quả rỗng.
2. Với mỗi `(`: tăng `depth`, ghi `depth % 2`.
3. Với mỗi `)`: ghi `depth % 2`, rồi giảm `depth`.
4. Trả về danh sách nhãn.

### Độ phức tạp

- **Thời gian:** O(n), duyệt chuỗi một lần.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Với bài tối ưu, hãy **tìm cận dưới** trước; nếu dựng được lời giải đạt cận, bài toán xong mà không cần tìm kiếm.
- Chuỗi ngoặc đúng có cấu trúc **tầng**; nhiều bài trở nên dễ khi nghĩ theo tầng thay vì theo ký tự.
- Mẹo "tăng rồi dùng cho `(`, dùng rồi giảm cho `)`" giúp hai ngoặc khớp nhau cùng nhìn thấy một độ sâu; quên mẹo này sẽ làm `)` bị lệch một tầng và phá tính đúng của chuỗi con.
- Đề cho phép nhiều đáp án; khi kiểm thử cần kiểm tra **tính chất** (hai chuỗi con đúng, độ sâu lớn nhất bằng cận) chứ không so với một đáp án cố định.

### Bài nâng cao gợi ý

- [1614. Maximum Nesting Depth of the Parentheses](04-xu-ly-chuoi.md#p1614): chỉ tính độ sâu, phần nền của bài này.
- [921. Minimum Add to Make Parentheses Valid](#p0921): dùng bộ đếm độ sâu để đếm số ngoặc thiếu.
- [856. Score of Parentheses](04-xu-ly-chuoi.md#p0856): tính điểm theo tầng lồng nhau, cùng cách nhìn theo độ sâu.
- [32. Longest Valid Parentheses](#p0032): chuỗi ngoặc đúng dài nhất, khó hơn, cần ngăn xếp hoặc quy hoạch động.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Bracket Sequences, Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Bracket Sequences, Stack, String)
- [678. Valid Parenthesis String](#p0678) (Bracket Sequences, Stack, String)
- [856. Score of Parentheses](04-xu-ly-chuoi.md#p0856) (Bracket Sequences, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](#p0921) (Bracket Sequences, Stack, String)
- [1021. Remove Outermost Parentheses](#p1021) (Bracket Sequences, Stack, String)

---

## <a id="p1130"></a>1130. Minimum Cost Tree From Leaf Values

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Stack, Greedy, Monotonic Stack, Cartesian Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/) · [Lời giải 4 ngôn ngữ](../../medium/1130-minimum-cost-tree-from-leaf-values/) · **[▶ Xem hoạt hình](../../medium/1130-minimum-cost-tree-from-leaf-values/animation.html)**

### Bài toán hỏi gì

Dựng một cây nhị phân mà mỗi nút trong có đúng hai con, các lá đọc từ trái sang phải đúng bằng mảng cho trước. Giá trị một nút trong là tích của lá lớn nhất bên trái và lá lớn nhất bên phải nó. Tìm tổng giá trị các nút trong nhỏ nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mctFromLeafValues(arr: int[]) → int`

```text
arr = [6, 2, 4]
→ 32

arr = [4, 11]
→ 44

arr = [5, 5]
→ 25
```

### Giải thích ví dụ

Ghép `2` với `4` trước được nút có giá trị `2 * 4 = 8`, rồi ghép với `6` được `6 * 4 = 24`, tổng là 32. Cách kia ghép `6` với `2` trước cho `12 + 24 = 36`, lớn hơn.

### Giới hạn

- `2 ≤ arr.length ≤ 40`
- `1 ≤ arr[i] ≤ 15`
- Đảm bảo đáp án nằm trong phạm vi số nguyên có dấu 32 bit (tức là nhỏ hơn `2³¹`)

### Cách nghĩ

- **Ngây thơ (DP khoảng):** `dp[i][j]` là chi phí nhỏ nhất cho đoạn lá `i..j`; thử mọi điểm chia `k`: `dp[i][k] + dp[k+1][j] + max(i..k) * max(k+1..j)`. Đúng và chạy được với n ≤ 40, nhưng O(n³) và chưa cho thấy bản chất.
- **Nhìn lại từ dưới lên:** tạo một nút trong từ hai phần kề nhau giống như **gộp hai phần tử kề nhau** của mảng: trả giá `a * b` và để lại `max(a, b)` (vì cha chỉ "nhìn thấy" lá lớn nhất). Mỗi lần gộp thực chất là **xóa phần tử nhỏ hơn**, trả giá bằng nó nhân với hàng xóm được ghép.
- **Câu hỏi then chốt:** xóa phần tử nào trước? Phần tử **nhỏ nhất**: nó không bao giờ đại diện cho cây con nào lớn hơn, nên xóa sớm là rẻ nhất, và ghép nó với **hàng xóm nhỏ hơn** trong hai hàng xóm. Lập luận hoán đổi cho thấy tham lam này không làm kết quả tệ đi.
- **Làm nhanh bằng ngăn xếp đơn điệu:** tìm phần tử nhỏ nhất rồi xóa lặp lại là O(n²). Thay vào đó giữ một ngăn xếp **giảm dần**: khi phần tử mới `a` lớn hơn hoặc bằng đỉnh `mid`, thì `mid` là một cực tiểu cục bộ, hai hàng xóm của nó là phần tử ngay dưới trong ngăn xếp và `a`. Xóa `mid` với giá `mid * min(dưới, a)`. Cuối cùng ngăn xếp giảm dần, mỗi phần tử còn lại gộp với hàng xóm bên trái.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu và ý nghĩa "phần tử lớn hơn gần nhất bên trái / bên phải", như [84. Largest Rectangle in Histogram](#p0084).
- Quy hoạch động trên khoảng, để hiểu lời giải O(n³) và đối chiếu.
- Lập luận tham lam bằng hoán đổi (exchange argument).

### Ý tưởng và sơ đồ

Ví dụ `arr = [6, 2, 4]`. Hai cây có thể dựng:

```mermaid
flowchart TD
    T1["Cây 1: gộp (6,2) trước"] --> C1["6*2 = 12, còn [6, 4]<br/>rồi 6*4 = 24<br/>tổng 36"]
    T2["Cây 2: gộp (2,4) trước"] --> C2["2*4 = 8, còn [6, 4]<br/>rồi 6*4 = 24<br/>tổng 32"]
    C2 --> R(["Xóa 2 (nhỏ nhất) cùng hàng xóm nhỏ hơn là 4 → tối ưu 32"])
```

Ngăn xếp chạy trên cùng ví dụ (∞ là lính canh):

```mermaid
flowchart LR
    S0["[∞]"] -- "đẩy 6" --> S1["[∞, 6]"]
    S1 -- "đẩy 2" --> S2["[∞, 6, 2]"]
    S2 -- "4 ≥ 2: bỏ 2<br/>cost += 2 * min(6, 4) = 8" --> S3["[∞, 6, 4]"]
    S3 -- "kết thúc: bỏ 4<br/>cost += 4 * 6 = 24" --> S4(["cost = 32"])
```

### Các bước giải

1. Khởi tạo ngăn xếp với một lính canh lớn hơn mọi giá trị, `cost = 0`.
2. Với mỗi `a`: trong khi đỉnh `<= a`, lấy đỉnh ra làm `mid` và cộng `mid * min(đỉnh mới, a)`; sau đó đẩy `a`.
3. Khi còn hơn một giá trị thật trong ngăn xếp, lấy đỉnh ra và cộng `đỉnh * đỉnh mới`.
4. Trả về `cost`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được đẩy và lấy ra một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- **Đổi góc nhìn**: dựng cây từ dưới lên tương đương gộp phần tử kề nhau; nhiều bài "cây" thực ra là bài trên mảng.
- Cực tiểu cục bộ trong ngăn xếp đơn điệu giảm có sẵn hai hàng xóm lớn hơn gần nhất, đúng thứ tham lam cần.
- Khi gặp giá trị bằng nhau, dùng `<=` để bỏ phần tử cũ; kết quả không đổi vì hai phần tử bằng nhau có thể gộp theo thứ tự nào cũng được.
- Lời giải DP khoảng O(n³) vẫn đáng nhớ: nó là khuôn mẫu chung cho các bài "chia đoạn, gộp hai nửa".

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](#p0907): ngăn xếp đơn điệu để biết mỗi phần tử là cực tiểu của bao nhiêu đoạn.
- [1000. Minimum Cost to Merge Stones](10-quy-hoach-dong.md#p1000): gộp đoạn kề nhau với chi phí, giải bằng DP khoảng.
- [312. Burst Balloons](10-quy-hoach-dong.md#p0312): DP khoảng kinh điển, chọn phần tử "xử lý cuối cùng" trong đoạn.
- [84. Largest Rectangle in Histogram](#p0084): nền tảng về ngăn xếp đơn điệu và hàng xóm nhỏ hơn gần nhất.

### Bài liên quan (cùng tag)

- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [3229. Minimum Operations to Make Array Equal to Target](#p3229) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [3638. Maximum Balanced Shipments](11-tham-lam.md#p3638) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack)

---

## <a id="p1190"></a>1190. Reverse Substrings Between Each Pair of Parentheses

**Độ khó:** Trung bình · **Tag:** String, Stack, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/) · [Lời giải 4 ngôn ngữ](../../medium/1190-reverse-substrings-between-each-pair-of-parentheses/) · **[▶ Xem hoạt hình](../../medium/1190-reverse-substrings-between-each-pair-of-parentheses/animation.html)**

### Bài toán hỏi gì

Chuỗi gồm chữ thường và các cặp ngoặc tròn cân bằng. Đảo ngược phần chữ nằm trong mỗi cặp ngoặc, làm từ cặp trong cùng ra ngoài, rồi trả về chuỗi kết quả không còn dấu ngoặc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseParentheses(s: string) → string`

```text
s = "(abcd)"
→ "dcba"

s = "(u(love)i)"
→ "iloveu"

s = "(ed(et(oc))el)"
→ "leetcode"
```

### Giải thích ví dụ

Ở ví dụ thứ hai, cặp ngoặc trong cùng chứa `love`, đảo lại thành `evol`. Khi đó cặp ngoài chứa `uevoli`, đảo lại thành `iloveu`. Ở ví dụ đầu chỉ có một cặp ngoặc nên `abcd` thành `dcba`.

### Giới hạn

- `1 ≤ s.length ≤ 2000`
- `s` chỉ gồm chữ cái tiếng Anh viết thường và dấu ngoặc tròn
- Đảm bảo mọi dấu ngoặc đều cân bằng

### Cách nghĩ

- **Cách tự nhiên (dùng ngăn xếp):** gặp `(` thì mở một "tầng" mới; gặp `)` thì lấy tầng hiện tại ra, đảo ngược, nối vào tầng bên ngoài. Cách này đúng và dễ viết, nhưng mỗi ký tự có thể bị đảo lại một lần cho mỗi tầng ngoặc bao quanh nó: O(n²) khi lồng sâu.
- **Câu hỏi mở khóa:** cuối cùng mỗi chữ nằm ở đâu? Một chữ nằm trong **lẻ** tầng ngoặc thì bị đọc ngược, **chẵn** tầng thì đọc xuôi. Thay vì thực sự đảo chuỗi, ta có thể **đọc** chuỗi theo đúng thứ tự cuối cùng.
- Hãy hình dung một con trỏ có **hướng**. Khi nó chạm vào một dấu ngoặc, nó **nhảy sang dấu ngoặc ghép cặp** và **quay đầu**. Như đi qua một "lỗ sâu" (wormhole): vào ở cửa này, ra ở cửa kia, đi ngược chiều.
- Vì sao đúng? Đi xuôi tới `(`, nhảy sang `)` tương ứng và đi ngược: ta đọc nội dung cặp ngoặc từ phải sang trái, đúng là phép đảo. Gặp cặp lồng bên trong khi đang đi ngược, ta nhảy và quay đầu lần nữa, nên phần bên trong được đọc xuôi: hai lần đảo triệt tiêu nhau.
- Chỉ cần biết mỗi dấu ngoặc ghép với dấu nào: một lượt ngăn xếp như ở [20. Valid Parentheses](#p0020).

### Kiến thức cần có trước

- Ghép cặp ngoặc bằng ngăn xếp: [20. Valid Parentheses](#p0020).
- Quan sát "đảo hai lần thì như không đảo" (tính chẵn lẻ).
- Duyệt mảng với bước nhảy `+1` / `-1`.

### Ý tưởng và sơ đồ

Với `s = "(u(love)i)"` (chỉ số 0..9), bảng ghép cặp: `0 ↔ 9`, `2 ↔ 7`.

```mermaid
flowchart LR
    A["i=0 '('<br/>nhảy tới 9, đi ngược"] --> B["i=8 'i'<br/>ghi i"]
    B --> C["i=7 ')'<br/>nhảy tới 2, đi xuôi"]
    C --> D["i=3..6<br/>ghi l,o,v,e"]
    D --> E["i=7 ')'<br/>nhảy tới 2, đi ngược"]
    E --> F["i=1 'u'<br/>ghi u"]
    F --> G["i=0 '('<br/>nhảy tới 9, đi xuôi"]
    G --> H["i=10: hết chuỗi"]
    H --> R(["iloveu"])
```

Quy tắc của con trỏ:

```mermaid
flowchart TD
    S["Vị trí i, hướng step"] --> Q{"s[i] là dấu ngoặc?"}
    Q -- "Có" --> J["i = vị trí ghép cặp<br/>step = -step"]
    Q -- "Không" --> W["Ghi s[i] vào kết quả"]
    J --> MOVE["i = i + step"]
    W --> MOVE
    MOVE --> C{"i còn trong chuỗi?"}
    C -- "Có" --> S
    C -- "Không" --> DONE(["Trả kết quả"])
```

Mỗi cặp ngoặc bị chạm đúng hai lần tính chung cho cả hai dấu (một lần mỗi chiều), mỗi chữ được ghi đúng một lần, nên tổng số bước là O(n).

### Các bước giải

1. Duyệt chuỗi với ngăn xếp chỉ số `(`; gặp `)` thì lấy chỉ số đỉnh ra và ghi `pair[i] = j`, `pair[j] = i`.
2. Đặt `i = 0`, `step = 1`.
3. Trong khi `i` còn trong chuỗi: nếu `s[i]` là ngoặc thì `i = pair[i]` và đổi dấu `step`; ngược lại ghi `s[i]`. Sau đó `i += step`.
4. Trả về các chữ đã ghi.

### Độ phức tạp

- **Thời gian:** O(n): một lượt ghép cặp và một lượt đi, mỗi vị trí được thăm số lần bị chặn.
- **Bộ nhớ:** O(n) cho bảng ghép cặp, ngăn xếp và kết quả.

### Sau bài này bạn nên biết

- Thay vì **biến đổi** dữ liệu nhiều lần, đôi khi chỉ cần **đọc** nó theo thứ tự đúng.
- Đảo lồng nhau tuân theo tính chẵn lẻ: hai lần đảo triệt tiêu nhau.
- Tiền xử lý "dấu ngoặc nào ghép với dấu nào" là một kỹ thuật dùng lại được ở nhiều bài phân tích chuỗi có ngoặc.
- Lời giải ngăn xếp O(n²) vẫn đủ nhanh với đầu vào nhỏ; hãy biết cả hai và hiểu vì sao cách "lỗ sâu" tốt hơn.

### Bài nâng cao gợi ý

- [394. Decode String](#p0394): ngăn xếp theo tầng ngoặc, mỗi tầng lặp lại chuỗi bên trong.
- [856. Score of Parentheses](04-xu-ly-chuoi.md#p0856): giá trị phụ thuộc độ sâu lồng nhau, có lời giải O(1) bộ nhớ nhờ đếm độ sâu.
- [1249. Minimum Remove to Make Valid Parentheses](#p1249): ghép cặp bằng ngăn xếp để biết ngoặc nào thừa.
- [32. Longest Valid Parentheses](#p0032): chuỗi ngoặc hợp lệ dài nhất, ngăn xếp chỉ số hoặc DP.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Bracket Sequences, Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Bracket Sequences, Stack, String)
- [678. Valid Parenthesis String](#p0678) (Bracket Sequences, Stack, String)
- [856. Score of Parentheses](04-xu-ly-chuoi.md#p0856) (Bracket Sequences, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](#p0921) (Bracket Sequences, Stack, String)
- [1021. Remove Outermost Parentheses](#p1021) (Bracket Sequences, Stack, String)

---

## <a id="p1209"></a>1209. Remove All Adjacent Duplicates in String II

**Độ khó:** Trung bình · **Tag:** String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/) · [Lời giải 4 ngôn ngữ](../../medium/1209-remove-all-adjacent-duplicates-in-string-ii/) · **[▶ Xem hoạt hình](../../medium/1209-remove-all-adjacent-duplicates-in-string-ii/animation.html)**

### Bài toán hỏi gì

Cho chuỗi `s` và số `k`. Lặp lại việc xóa một khối gồm `k` ký tự giống nhau đứng liền nhau (hai phần hai bên sau đó nối lại) cho tới khi không xóa được nữa. Trả về chuỗi còn lại; kết quả là duy nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeDuplicates(s: string, k: int) → string`

```text
s = "abcd", k = 2
→ "abcd"

s = "deeedbbcccbdaa", k = 3
→ "aa"

s = "pbbcggttciiippooaais", k = 2
→ "ps"
```

### Giải thích ví dụ

Ở ví dụ thứ hai, xoá `eee` được `"ddbbcccbdaa"`, xoá `ccc` được `"ddbbbdaa"`, xoá `bbb` được `"dddaa"`, xoá `ddd` còn `"aa"`. Hai chữ `a` không đủ 3 nên dừng.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `2 ≤ k ≤ 10⁴`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** quét tìm khối `k` ký tự giống nhau, xóa, rồi quét lại từ đầu. Mỗi lần xóa tốn O(n), có thể có tới n/k lần xóa: O(n²/k), quá chậm khi n = 10^5 và k nhỏ.
- **Quan sát:** việc xóa chỉ tác động **cục bộ ở chỗ nối**: sau khi xóa, ký tự ngay trước và ngay sau khối có thể ghép lại thành khối mới. Đây là dấu hiệu của **ngăn xếp**: phần đã xử lý nằm trong ngăn xếp, đỉnh ngăn xếp là "ký tự ngay trước" chỗ nối.
- **Chỉ lưu ký tự thì chưa đủ** (khác [1047. Remove All Adjacent Duplicates In String](#p1047) với k = 2): ta cần biết đỉnh đang có bao nhiêu ký tự giống nhau liên tiếp. Thay vì đếm lại, lưu mỗi phần tử ngăn xếp là một **đoạn chạy** `[ký tự, độ dài]`.
- Khi đoạn trên đỉnh đạt độ dài `k`, bỏ nó đi. Đoạn bên dưới lộ ra và có thể tiếp tục được nối dài bởi ký tự tiếp theo: đó chính là hiệu ứng "nối lại" của việc xóa.
- Vì sao thứ tự xóa không ảnh hưởng kết quả: đề đã đảm bảo kết quả duy nhất, và ngăn xếp xóa ngay khi một khối vừa đủ `k`, mô phỏng đúng một thứ tự xóa hợp lệ.

### Kiến thức cần có trước

- Ngăn xếp và mẫu "so với đỉnh" ([20. Valid Parentheses](#p0020)).
- Nén đoạn chạy (run-length encoding).

### Ý tưởng và sơ đồ

Ví dụ `s = "deeedbbcccbdaa"`, `k = 3` (ngăn xếp viết từ đáy lên đỉnh):

```mermaid
flowchart TD
    A["d: [d1]"] --> B["e e e: [d1, e3]<br/>e đủ 3, bỏ: [d1]"]
    B --> C["d: [d2]"]
    C --> D["b b: [d2, b2]"]
    D --> E["c c c: [d2, b2, c3]<br/>c đủ 3, bỏ: [d2, b2]"]
    E --> F["b: [d2, b3]<br/>b đủ 3, bỏ: [d2]"]
    F --> G["d: [d3]<br/>d đủ 3, bỏ: []"]
    G --> H["a a: [a2]"]
    H --> R(["Kết quả: aa"])
```

Quyết định cho mỗi ký tự:

```mermaid
flowchart LR
    X["Ký tự ch"] --> Q{"Đỉnh có cùng ký tự ch?"}
    Q -- "Có" --> U["Tăng độ dài đỉnh"] --> K{"Độ dài = k?"}
    K -- "Có" --> P["Bỏ đỉnh"]
    K -- "Không" --> N["Sang ký tự tiếp"]
    Q -- "Không" --> S["Đẩy [ch, 1]"]
```

### Các bước giải

1. Tạo ngăn xếp rỗng các cặp `[ký tự, độ dài]`.
2. Với mỗi ký tự `ch`: nếu đỉnh cùng ký tự thì tăng độ dài và bỏ đỉnh khi độ dài bằng `k`; ngược lại đẩy `[ch, 1]`.
3. Dựng kết quả bằng cách viết mỗi đoạn trong ngăn xếp (từ đáy lên) đúng số lần bằng độ dài của nó.

### Độ phức tạp

- **Thời gian:** O(n): mỗi ký tự được xử lý một lần, mỗi đoạn được đẩy và bỏ tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Bài "xóa rồi hai bên nối lại" gần như luôn giải bằng ngăn xếp: đỉnh ngăn xếp là phần tử láng giềng sau khi nối.
- Lưu **thông tin tóm tắt** (độ dài đoạn) cùng với phần tử trong ngăn xếp giúp tránh phải đếm lại.
- Khi dựng chuỗi kết quả, dùng `StringBuilder` (C#) hoặc `join` (Python/JS) để tránh nối chuỗi O(n²).

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](#p1047): trường hợp k = 2, ngăn xếp chỉ cần lưu ký tự.
- [1544. Make The String Great](04-xu-ly-chuoi.md#p1544): cùng mẫu ngăn xếp, điều kiện xóa là cặp chữ hoa - chữ thường.
- [735. Asteroid Collision](#p0735): ngăn xếp với quy tắc "va chạm" phức tạp hơn giữa đỉnh và phần tử mới.
- [394. Decode String](#p0394): ngăn xếp lưu trạng thái tóm tắt (chuỗi và số lần lặp) cho mỗi tầng ngoặc.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [71. Simplify Path](#p0071) (Stack, String)
- [224. Basic Calculator](#p0224) (Stack, String)
- [227. Basic Calculator II](#p0227) (Stack, String)
- [316. Remove Duplicate Letters](#p0316) (Stack, String)

---

## <a id="p1249"></a>1249. Minimum Remove to Make Valid Parentheses

**Độ khó:** Trung bình · **Tag:** String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/) · [Lời giải 4 ngôn ngữ](../../medium/1249-minimum-remove-to-make-valid-parentheses/) · **[▶ Xem hoạt hình](../../medium/1249-minimum-remove-to-make-valid-parentheses/animation.html)**

### Bài toán hỏi gì

Một chuỗi gồm chữ thường xen lẫn dấu `(` và `)`. Hãy xoá **ít dấu ngoặc nhất** để phần ngoặc còn lại cân bằng, rồi trả về chuỗi kết quả (nếu có nhiều đáp án thì trả về đáp án nào cũng được).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minRemoveToMakeValid(s: string) → string`

```text
s = "lee(t(c)o)de)"
→ "lee(t(c)o)de"

s = "a)b(c)d"
→ "ab(c)d"

s = "))(("
→ ""
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Chuỗi có 2 dấu `(` nhưng 3 dấu `)`, nên phải xoá ít nhất một dấu `)`. Bỏ dấu `)` cuối cùng được `"lee(t(c)o)de"`, phần ngoặc còn lại đã cân bằng.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s[i]` là `'('`, `')'` hoặc chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử xoá 0 dấu, rồi 1 dấu, rồi 2 dấu... và kiểm tra chuỗi nào hợp lệ. Đó chính là BFS của bài [301. Remove Invalid Parentheses](09-quay-lui.md#p0301), số tập con bùng nổ theo hàm mũ. Nhưng bài này chỉ cần **một** đáp án, nên chắc chắn có đường tắt.
- **Câu hỏi then chốt:** dấu ngoặc nào *bắt buộc* phải xoá? Khi đọc từ trái sang phải, một `)` mà không còn `(` nào đang mở để ghép thì không có cách gì cứu được nó: nó phải đi. Ngược lại, khi đọc hết chuỗi, mỗi `(` còn mở cũng không bao giờ được đóng nữa: nó cũng phải đi.
- Vì mỗi dấu bị xoá đều là dấu *bị ép* phải xoá, tổng số dấu xoá là nhỏ nhất. Không cần thử gì cả.
- Để biết `(` nào còn mở và xoá đúng vị trí, ta cần **chỉ số** của chúng, nên dùng **ngăn xếp chỉ số** thay vì chỉ một biến đếm. `)` ghép với `(` gần nhất đang mở, đúng thứ tự vào sau ra trước của ngăn xếp.

### Kiến thức cần có trước

- Kiểm tra dấu ngoặc hợp lệ bằng ngăn xếp hoặc biến đếm số dư ([20. Valid Parentheses](#p0020)).
- Ngăn xếp lưu chỉ số thay vì lưu giá trị ([32. Longest Valid Parentheses](#p0032)).

### Ý tưởng và sơ đồ

Mỗi ký tự được xử lý theo một trong ba nhánh:

```mermaid
flowchart TD
    C["Đọc ký tự s[i]"] --> Q{"Loại ký tự?"}
    Q -- "Chữ cái" --> K["Giữ nguyên"]
    Q -- "'('" --> P["Đẩy i vào ngăn xếp"]
    Q -- "')'" --> E{"Ngăn xếp rỗng?"}
    E -- "Không" --> POP["Lấy ra: ghép cặp thành công"]
    E -- "Có" --> X["Đánh dấu xoá s[i]"]
    K --> N["i + 1"]
    P --> N
    POP --> N
    X --> N
    N --> F["Hết chuỗi: mọi chỉ số còn trong ngăn xếp<br/>là '(' thừa, đánh dấu xoá"]
```

Lần theo `s = "a)b(c)d("`:

```mermaid
flowchart LR
    A["i=1 ')'<br/>ngăn xếp rỗng<br/>xoá"] --> B["i=3 '('<br/>đẩy 3"]
    B --> C["i=5 ')'<br/>lấy 3 ra"]
    C --> D["i=7 '('<br/>đẩy 7"]
    D --> E["Hết chuỗi<br/>còn 7: xoá"]
    E --> R(["Kết quả 'ab(c)d'"])
```

### Các bước giải

1. Chuyển chuỗi thành mảng ký tự, tạo ngăn xếp rỗng.
2. Duyệt `i`: gặp `(` thì đẩy `i`; gặp `)` thì lấy ra nếu ngăn xếp có phần tử, ngược lại đánh dấu xoá `i`.
3. Sau vòng lặp, đánh dấu xoá mọi chỉ số còn trong ngăn xếp.
4. Ghép các ký tự không bị đánh dấu thành chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự vào và ra ngăn xếp nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp và chuỗi kết quả.

### Sau bài này bạn nên biết

- Mẫu **"phần tử bị ép"**: khi mọi lựa chọn bỏ đi đều bắt buộc, phép tham lam tự nhiên cho ra số lần bỏ nhỏ nhất.
- Ngăn xếp **chỉ số** cho biết cả "còn bao nhiêu" lẫn "ở đâu", điều mà một biến đếm không làm được.
- Đáp án không duy nhất: bỏ `(` nào trong số các `(` thừa cũng có thể hợp lệ. Bài kiểm thử phải chấp nhận nhiều đáp án.
- Có thể làm với O(1) bộ nhớ phụ bằng hai lượt: lượt trái sang phải bỏ `)` thừa, lượt phải sang trái bỏ `(` thừa.

### Bài nâng cao gợi ý

- [301. Remove Invalid Parentheses](09-quay-lui.md#p0301): cùng số dấu xoá tối thiểu nhưng phải liệt kê **mọi** đáp án, cần BFS hoặc quay lui.
- [921. Minimum Add to Make Parentheses Valid](#p0921): đếm số dấu cần thêm, cùng lập luận "dấu bị ép".
- [32. Longest Valid Parentheses](#p0032): đoạn con ngoặc hợp lệ dài nhất, dùng ngăn xếp chỉ số theo cách tinh tế hơn.
- [1541. Minimum Insertions to Balance a Parentheses String](04-xu-ly-chuoi.md#p1541): biến thể mỗi `(` cần hai `)`.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [71. Simplify Path](#p0071) (Stack, String)
- [224. Basic Calculator](#p0224) (Stack, String)
- [227. Basic Calculator II](#p0227) (Stack, String)
- [316. Remove Duplicate Letters](#p0316) (Stack, String)

---

## <a id="p1381"></a>1381. Design a Stack With Increment Operation

**Độ khó:** Trung bình · **Tag:** Array, Stack, Design · [Đề bài trên LeetCode](https://leetcode.com/problems/design-a-stack-with-increment-operation/) · [Lời giải 4 ngôn ngữ](../../medium/1381-design-a-stack-with-increment-operation/) · **[▶ Xem hoạt hình](../../medium/1381-design-a-stack-with-increment-operation/animation.html)**

### Bài toán hỏi gì

Thiết kế một ngăn xếp có sức chứa tối đa, hỗ trợ: đẩy vào (bỏ qua nếu đầy), lấy ra (trả về -1 nếu rỗng), và một thao tác cộng thêm một giá trị cho `k` phần tử **ở đáy** ngăn xếp (hoặc cho tất cả nếu ít hơn `k`).

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
CustomStack(maxSize: int)
push(x: int)
pop() → int
increment(k: int, val: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
CustomStack(3)
push(1)
push(2)
pop() → 2
push(2)
push(3)
push(4)
increment(5, 100)
increment(2, 100)
pop() → 103
pop() → 202
pop() → 201
pop() → -1
```

### Giải thích ví dụ

Ngăn xếp đang là `[1, 2, 3]` và đã đầy nên `push(4)` bị bỏ qua. `increment(5, 100)` cộng cho cả ba phần tử thành `[101, 102, 103]`, `increment(2, 100)` cộng tiếp cho hai phần tử ở đáy thành `[201, 202, 103]`. Vì thế lần lượt lấy ra 103, 202, 201, rồi -1 vì đã rỗng.

### Giới hạn

- `1 ≤ maxSize, x, k ≤ 1000`
- `0 ≤ val ≤ 100`
- Có tối đa `1000` lệnh gọi cho riêng từng phương thức `increment`, `push` và `pop`

### Cách nghĩ

- **Ngây thơ:** `increment(k, val)` duyệt `k` phần tử đầu mảng và cộng trực tiếp. Mỗi lần O(k), với nhiều lệnh tăng liên tiếp sẽ thành O(k) mỗi thao tác. Với giới hạn của bài vẫn qua được, nhưng có cách đẹp hơn.
- **Câu hỏi mở khóa:** ta có thật sự cần giá trị mới của các phần tử ở đáy **ngay bây giờ** không? Không. Ta chỉ **nhìn thấy** một phần tử khi nó lên đỉnh và bị `pop`. Vậy có thể **ghi nợ** phần cộng thêm và chỉ thanh toán lúc lấy ra. Đây là tư duy **lan truyền lười** (lazy propagation).
- Ghi nợ ở đâu? Thao tác tăng ảnh hưởng một **đoạn liên tục từ đáy** `0..i`. Chỉ cần ghi tại biên trên: `inc[i] += val`, nghĩa là "mọi phần tử từ `i` trở xuống còn nợ `val`".
- Khi `pop` phần tử ở chỉ số `i`: nó nhận `inc[i]`. Phần tử ngay dưới (chỉ số `i-1`) cũng nằm trong mọi đoạn đó, nên **chuyển khoản nợ xuống**: `inc[i-1] += inc[i]`. Mọi thao tác thành O(1).
- Lưu ý đoạn tăng bị cắt bởi kích thước hiện tại: `i = min(k, size) - 1`. Phần tử đẩy vào **sau** lệnh tăng thì không được hưởng: nó mang ô `inc` riêng bằng 0, còn các khoản nợ bên dưới chỉ được chuyển **xuống**, không bao giờ chuyển lên.

### Kiến thức cần có trước

- Ngăn xếp cài bằng mảng: [155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155).
- Ý tưởng mảng hiệu (difference array): ghi thay đổi tại biên của đoạn thay vì cập nhật cả đoạn.

### Ý tưởng và sơ đồ

Sức chứa 3. Đẩy 1, 2, 3; tăng 2 phần tử đáy thêm 100; rồi lấy ra lần lượt:

```mermaid
flowchart TD
    A["items = [1, 2, 3]<br/>inc = [0, 0, 0]"] --> B["increment(2, 100)<br/>i = 1: inc = [0, 100, 0]"]
    B --> C["pop: lấy 3 + inc[2] = 3<br/>chuyển 0 xuống: inc = [0, 100]"]
    C --> D["pop: lấy 2 + inc[1] = 102<br/>chuyển 100 xuống: inc = [100]"]
    D --> E["pop: lấy 1 + inc[0] = 101<br/>inc = []"]
    E --> F["pop: rỗng, trả về -1"]
```

Vòng đời của một khoản nợ:

```mermaid
stateDiagram-v2
    [*] --> GhiNo: increment ghi vào inc[i]
    GhiNo --> ThanhToan: phần tử i bị pop
    ThanhToan --> ChuyenXuong: cộng dồn vào inc[i-1]
    ChuyenXuong --> GhiNo: chờ phần tử i-1 bị pop
    ThanhToan --> [*]: ngăn xếp đã rỗng
```

### Các bước giải

1. Giữ hai mảng song song `items` và `inc`.
2. `push(x)`: nếu chưa đầy, thêm `x` vào `items` và `0` vào `inc`.
3. `pop()`: nếu rỗng trả về -1. Ngược lại lấy `add = inc` của đỉnh, cộng `add` vào `inc` của phần tử mới ở đỉnh (nếu còn), trả về `items` đỉnh cộng `add`.
4. `increment(k, val)`: `i = min(k, size) - 1`; nếu `i >= 0` thì `inc[i] += val`.

### Độ phức tạp

- **Thời gian:** O(1) cho mỗi thao tác.
- **Bộ nhớ:** O(maxSize).

### Sau bài này bạn nên biết

- **Lười có chủ đích:** chỉ tính khi thật sự cần đọc. Đây là ý tưởng nền của cây phân đoạn có lazy propagation.
- Một cập nhật trên **đoạn tiền tố** có thể ghi tại **một điểm** (biên phải), rồi "trượt" dần khi cấu trúc co lại.
- Khi `push` phải đặt `inc` mới bằng **0**: phần tử vào sau không hưởng các lần tăng trước đó. Quên điều này là lỗi phổ biến nếu tái sử dụng mảng cố định.
- Cẩn thận `k` lớn hơn kích thước hiện tại và trường hợp ngăn xếp rỗng khi `increment`.

### Bài nâng cao gợi ý

- [155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155): ngăn xếp kèm thông tin phụ (min) cho mỗi tầng, cùng kỹ thuật "lưu thêm một mảng song song".
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): mảng hiệu thuần túy, cộng vào cả đoạn bằng hai điểm biên.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): mảng hiệu trên trục thời gian để kiểm tra sức chứa.
- [895. Maximum Frequency Stack](15-thiet-ke-cau-truc-du-lieu.md#p0895): thiết kế ngăn xếp khó hơn, kết hợp bảng băm và nhiều ngăn xếp.

### Bài liên quan (cùng tag)

- [1472. Design Browser History](15-thiet-ke-cau-truc-du-lieu.md#p1472) (Array, Design, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Stack)
- [150. Evaluate Reverse Polish Notation](#p0150) (Array, Stack)
- [155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155) (Design, Stack)

---

## <a id="p1441"></a>1441. Build an Array With Stack Operations

**Độ khó:** Trung bình · **Tag:** Array, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/build-an-array-with-stack-operations/) · [Lời giải 4 ngôn ngữ](../../medium/1441-build-an-array-with-stack-operations/) · **[▶ Xem hoạt hình](../../medium/1441-build-an-array-with-stack-operations/animation.html)**

### Bài toán hỏi gì

Các số 1, 2, 3, … lần lượt đến theo thứ tự; mỗi số đến chỉ có thể được đẩy vào ngăn xếp, và ta có thể lấy phần tử trên cùng ra. Cho một dãy đích tăng ngặt, hãy liệt kê chuỗi thao tác "Push"/"Pop" để ngăn xếp chứa đúng dãy đích, và dừng ngay khi đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `buildArray(target: int[], n: int) → string[]`

```text
target = [1, 3], n = 3
→ ["Push", "Push", "Pop", "Push"]

target = [1, 2, 3], n = 3
→ ["Push", "Push", "Push"]

target = [1, 2], n = 4
→ ["Push", "Push"]
```

### Giải thích ví dụ

Đẩy 1 vào và giữ lại. Số 2 đến bắt buộc phải đẩy vào, nhưng dãy đích không có 2 nên lấy ra ngay. Đẩy tiếp 3 thì ngăn xếp là `[1, 3]`, đúng dãy đích.

### Giới hạn

- `1 ≤ target.length ≤ 100`
- `1 ≤ n ≤ 100`
- `1 ≤ target[i] ≤ n`
- `target` tăng nghiêm ngặt

### Cách nghĩ

- Đây là bài **mô phỏng**: không cần tìm kiếm hay tối ưu, chỉ cần hiểu đúng luật chơi và làm theo.
- **Luật quan trọng:** dòng số chỉ đi tới, không quay lại. Muốn "đi qua" một số, cách duy nhất là đẩy nó vào ngăn xếp.
- **Hệ quả:** với mỗi số `cur` đến:
  - nếu `cur` thuộc dãy đích: đẩy vào và giữ lại;
  - nếu không: vẫn phải đẩy vào, rồi **lấy ra ngay**, để nó không nằm đè dưới các số cần giữ về sau.
- Vì dãy đích tăng ngặt, ta xử lý các giá trị đích theo thứ tự: trước mỗi giá trị `t`, mọi số từ `cur` đến `t − 1` đều là "rác" và cần cặp Push, Pop.
- Dừng khi đã đẩy giá trị đích cuối cùng; tham số `n` chỉ là giới hạn trên và không cần đi tới.

### Kiến thức cần có trước

- Ngăn xếp: đẩy vào, lấy ra phần tử trên cùng, như [20. Valid Parentheses](#p0020).
- Mô phỏng quá trình theo từng bước với một con trỏ.

### Ý tưởng và sơ đồ

Với `target = [2, 4]`:

```mermaid
flowchart LR
    A["cur = 1, không cần<br/>Push, Pop"] --> B["cur = 2, cần<br/>Push<br/>ngăn xếp: [2]"]
    B --> C["cur = 3, không cần<br/>Push, Pop"]
    C --> D["cur = 4, cần<br/>Push<br/>ngăn xếp: [2, 4]"]
    D --> R(["Dừng: đã đủ dãy đích"])
```

Logic cho mỗi giá trị đích:

```mermaid
flowchart TD
    S["Lấy giá trị đích t tiếp theo"] --> Q{"cur < t?"}
    Q -- "Có" --> J["Ghi Push, Pop<br/>cur tăng 1"] --> Q
    Q -- "Không" --> K["Ghi Push<br/>cur tăng 1"] --> S
```

### Các bước giải

1. Khởi tạo `cur = 1` và danh sách thao tác rỗng.
2. Với mỗi `t` trong dãy đích: trong khi `cur < t`, thêm "Push", "Pop" và tăng `cur`; sau đó thêm "Push" và tăng `cur`.
3. Trả về danh sách thao tác.

### Độ phức tạp

- **Thời gian:** O(t_max), với t_max là giá trị đích cuối cùng; mỗi số tới đó sinh một hoặc hai thao tác.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Với bài mô phỏng, hãy viết rõ **luật chơi** trước (cái gì được làm, cái gì bắt buộc), lời giải thường tự hiện ra.
- Không cần dựng ngăn xếp thật khi chỉ cần ghi lại thao tác; chỉ cần một biến `cur`.
- Chú ý điều kiện dừng sớm: đừng sinh thêm thao tác sau khi đã đạt dãy đích.

### Bài nâng cao gợi ý

- [946. Validate Stack Sequences](#p0946): kiểm tra một dãy lấy ra có hợp lệ với một dãy đẩy vào không, cũng mô phỏng ngăn xếp.
- [155. Min Stack](15-thiet-ke-cau-truc-du-lieu.md#p0155): thiết kế ngăn xếp trả về phần tử nhỏ nhất trong O(1).
- [1381. Design a Stack With Increment Operation](#p1381): mô phỏng ngăn xếp có thêm thao tác cộng vào k phần tử đáy.

### Bài liên quan (cùng tag)

- [682. Baseball Game](#p0682) (Array, Simulation, Stack)
- [735. Asteroid Collision](#p0735) (Array, Simulation, Stack)
- [946. Validate Stack Sequences](#p0946) (Array, Simulation, Stack)
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700) (Array, Simulation, Stack)
- [2289. Steps to Make Array Non-decreasing](#p2289) (Array, Simulation, Stack)
- [2751. Robot Collisions](#p2751) (Array, Simulation, Stack)

---

## <a id="p1475"></a>1475. Final Prices With a Special Discount in a Shop

**Độ khó:** Dễ · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/) · [Lời giải 4 ngôn ngữ](../../easy/1475-final-prices-with-a-special-discount-in-a-shop/) · **[▶ Xem hoạt hình](../../easy/1475-final-prices-with-a-special-discount-in-a-shop/animation.html)**

### Bài toán hỏi gì

Mỗi món hàng có một giá. Món thứ `i` được giảm đúng bằng giá của món **gần nhất bên phải** có giá không lớn hơn nó; nếu không có món nào như vậy thì giữ nguyên giá. Trả về mảng giá sau khi giảm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `finalPrices(prices: int[]) → int[]`

```text
prices = [8, 4, 6, 2, 3]
→ [4, 2, 4, 2, 3]

prices = [1, 2, 3, 4, 5]
→ [1, 2, 3, 4, 5]

prices = [10, 1, 1, 6]
→ [9, 0, 1, 6]
```

### Giải thích ví dụ

Món giá 8 được giảm 4 (món giá 4 ngay sau), còn 4. Món giá 4 được giảm 2, còn 2; món giá 6 cũng được giảm 2, còn 4. Hai món 2 và 3 không có món nào rẻ hơn hoặc bằng ở bên phải nên giữ nguyên giá.

### Giới hạn

- `1 ≤ prices.length ≤ 500`
- `1 ≤ prices[i] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** với mỗi món, quét sang phải cho tới khi gặp giá `≤` giá của nó. Hai vòng lặp lồng nhau, O(n²). Với giới hạn nhỏ của bài thì vẫn chạy được, nhưng đây là cơ hội tốt để học một mẫu quan trọng.
- **Nhận ra dạng bài:** "phần tử gần nhất bên phải thỏa điều kiện so sánh" chính là họ bài **next smaller / next greater element**. Dấu hiệu nhận biết: câu trả lời của mỗi vị trí là *phần tử đầu tiên* về một phía vượt qua (hoặc thấp hơn) nó.
- **Đảo góc nhìn:** thay vì mỗi món đi *tìm* người giảm giá cho mình, hãy để mỗi món mới *đến* và hỏi: "những món nào đang chờ mà mình có thể giảm cho?". Các món đang chờ được giữ trong một **ngăn xếp**.
- Vì sao ngăn xếp luôn tăng dần từ đáy lên đỉnh? Nếu một món mới có giá `p`, mọi món đang chờ có giá `≥ p` đều được giải quyết ngay và bị lấy ra. Món còn lại trên đỉnh chắc chắn có giá `< p`, rồi `p` được đẩy vào. Nhờ vậy, chỉ cần so với **đỉnh** là đủ: nếu đỉnh không được giảm thì các món bên dưới (rẻ hơn nữa) cũng không.
- Mỗi chỉ số vào ngăn xếp một lần, ra một lần, nên tổng chi phí là O(n).

### Kiến thức cần có trước

- Ngăn xếp (stack): đẩy vào, lấy ra ở đỉnh, O(1).
- Ý tưởng duyệt một lần và "giải quyết muộn" các phần tử đang chờ.
- Bài mở đầu về ngăn xếp: [20. Valid Parentheses](#p0020).

### Ý tưởng và sơ đồ

Với `prices = [8, 4, 6, 2, 3]`, ngăn xếp lưu **chỉ số** của các món chưa tìm được người giảm giá:

```mermaid
flowchart LR
    A["j=0, p=8<br/>stack: [0]"] --> B["j=1, p=4<br/>8 ≥ 4: món 0 = 8-4 = 4<br/>stack: [1]"]
    B --> C["j=2, p=6<br/>4 < 6: dừng<br/>stack: [1, 2]"]
    C --> D["j=3, p=2<br/>6 ≥ 2: món 2 = 4<br/>4 ≥ 2: món 1 = 2<br/>stack: [3]"]
    D --> E["j=4, p=3<br/>2 < 3: dừng<br/>stack: [3, 4]"]
    E --> R(["Kết quả: [4, 2, 4, 2, 3]"])
```

Hai món còn lại trong ngăn xếp (chỉ số 3 và 4) không có ai bên phải rẻ hơn hoặc bằng, nên giữ nguyên giá.

Quy tắc xử lý mỗi món mới:

```mermaid
flowchart TD
    N["Món mới j, giá p"] --> Q{"Ngăn xếp khác rỗng<br/>và giá ở đỉnh ≥ p?"}
    Q -- "Có" --> P["Lấy đỉnh i ra<br/>ans[i] -= p"] --> Q
    Q -- "Không" --> PUSH["Đẩy j vào ngăn xếp"] --> NEXT["Sang món tiếp theo"]
```

### Các bước giải

1. Sao chép `prices` sang `ans`; tạo ngăn xếp rỗng chứa chỉ số.
2. Duyệt `j` từ trái sang phải với giá `p = prices[j]`.
3. Trong khi đỉnh ngăn xếp có giá `≥ p`: lấy chỉ số `i` ra và trừ `ans[i]` đi `p`.
4. Đẩy `j` vào ngăn xếp.
5. Trả về `ans` (các món còn trong ngăn xếp giữ nguyên giá).

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được đẩy và lấy ra nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp trong trường hợp giá tăng dần.

### Sau bài này bạn nên biết

- **Ngăn xếp đơn điệu** là công cụ chuẩn cho câu hỏi "phần tử gần nhất bên trái/phải lớn hơn/nhỏ hơn".
- Chọn đúng dấu so sánh: ở đây là `≥` (giá *bằng* cũng được tính), nên ngăn xếp giữ thứ tự **tăng chặt**. Đổi `≥` thành `>` sẽ cho đáp án sai với các giá trùng nhau như `[5, 5, 5]`.
- Lưu **chỉ số** chứ không lưu giá trị, để còn biết cần ghi kết quả vào đâu.
- Phân tích khấu hao (amortized): vòng `while` bên trong trông như lồng nhau nhưng tổng số lần chạy chỉ là O(n).

### Bài nâng cao gợi ý

- [496. Next Greater Element I](#p0496): cùng mẫu, tìm phần tử lớn hơn tiếp theo kết hợp bảng băm.
- [739. Daily Temperatures](#p0739): thay vì giá trị, trả về khoảng cách tới ngày ấm hơn; ngăn xếp đơn điệu giảm.
- [901. Online Stock Span](#p0901): phiên bản trực tuyến, nhìn sang trái thay vì sang phải.
- [84. Largest Rectangle in Histogram](#p0084): ứng dụng kinh điển, dùng cả "nhỏ hơn bên trái" và "nhỏ hơn bên phải" để tính diện tích lớn nhất.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p1504"></a>1504. Count Submatrices With All Ones

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Stack, Matrix, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/count-submatrices-with-all-ones/) · [Lời giải 4 ngôn ngữ](../../medium/1504-count-submatrices-with-all-ones/) · **[▶ Xem hoạt hình](../../medium/1504-count-submatrices-with-all-ones/animation.html)**

### Bài toán hỏi gì

Cho một ma trận gồm 0 và 1, đếm xem có bao nhiêu hình chữ nhật con (các hàng liên tiếp, các cột liên tiếp) mà mọi ô bên trong đều là 1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numSubmat(mat: int[][]) → int`

```text
mat = [[1, 0, 1], [1, 1, 0], [1, 1, 0]]
→ 13

mat = [[0, 1, 1, 0], [0, 1, 1, 1], [1, 1, 1, 0]]
→ 24

mat = [[0]]
→ 0
```

### Giải thích ví dụ

Đếm theo kích thước (hàng x cột): có 6 hình `1 x 1`, 2 hình `1 x 2`, 3 hình `2 x 1`, 1 hình `3 x 1` là cả cột đầu, và 1 hình `2 x 2` ở góc dưới bên trái. Tổng là `6 + 2 + 3 + 1 + 1 = 13`.

### Giới hạn

- `1 ≤ m, n ≤ 150`
- `mat[i][j]` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** chọn hai hàng và hai cột làm biên rồi kiểm tra cả khối: O(m²n²) hình chữ nhật, mỗi hình kiểm tra thêm tới O(mn). Dùng tổng tiền tố 2D thì kiểm tra còn O(1), nhưng vẫn O(m²n²) — quá chậm khi m, n tới 150.
- **Đếm mỗi hình đúng một lần:** gắn mỗi hình chữ nhật với **góc dưới phải** của nó. Khi đó chỉ cần, với mỗi ô `(i, j)`, đếm số hình kết thúc ở đó.
- **Đưa 2D về 1D:** cố định hàng đáy `i`. Gọi `h[j]` là số ô 1 liên tiếp kéo lên từ hàng `i` ở cột `j` — đây là "biểu đồ cột" quen thuộc của bài [85. Maximal Rectangle](#p0085). Một hình có góc dưới phải `(i, j)` và cạnh trái ở cột `l` thì cao tối đa `min(h[l..j])`, và mọi chiều cao từ 1 tới giá trị ấy đều hợp lệ. Vậy số hình ở góc `j` là `Σ min(h[l..j])` theo mọi `l ≤ j`.
- **Câu hỏi mở khoá:** tổng các min của mọi đoạn kết thúc tại `j` có công thức truy hồi không? Gọi `p` là cột gần nhất bên trái có `h[p] < h[j]`. Với `l` từ `p+1` tới `j`, min chính là `h[j]` → đóng góp `h[j] · (j - p)`. Với `l ≤ p`, min không còn phụ thuộc `h[j]` và giống hệt khi góc là `p` → đóng góp `cnt[p]`.
- Vậy `cnt[j] = cnt[p] + h[j] · (j - p)`. Tìm "phần tử nhỏ hơn gần nhất bên trái" chính là việc của **ngăn xếp đơn điệu**. Tổng thể O(mn).
- Cách trung gian O(m²n) (với mỗi ô, đi ngược sang trái và giữ min) cũng qua được giới hạn 150, nhưng ngăn xếp đơn điệu là kỹ thuật đáng học hơn.

### Kiến thức cần có trước

- Kỹ thuật biến ma trận thành các biểu đồ cột theo từng hàng, như [85. Maximal Rectangle](#p0085).
- Ngăn xếp đơn điệu để tìm phần tử nhỏ hơn gần nhất, như [84. Largest Rectangle in Histogram](#p0084).
- Ý tưởng "tổng min của mọi đoạn con" của [907. Sum of Subarray Minimums](#p0907).

### Ý tưởng và sơ đồ

Với ma trận
```
1 0 1
1 1 0
1 1 0
```
khi xét hàng đáy cuối cùng, `h = [3, 2, 0]`. Tính `cnt` từ trái sang phải:

```mermaid
flowchart LR
    J0["j = 0, h = 3<br/>ngăn xếp rỗng<br/>cnt = 3 × 1 = 3"] --> J1["j = 1, h = 2<br/>pop cột 0 (3 ≥ 2)<br/>ngăn xếp rỗng<br/>cnt = 2 × 2 = 4"]
    J1 --> J2["j = 2, h = 0<br/>pop cột 1<br/>cnt = 0"]
    J2 --> S["Hàng này góp 3 + 4 + 0 = 7"]
```

Ba hàng lần lượt góp 2, 4, 7, tổng là 13. Công thức truy hồi tách các cạnh trái thành hai vùng:

```mermaid
flowchart TD
    G["Góc dưới phải ở cột j"] --> Q{"Cạnh trái l nằm ở đâu?"}
    Q -- "p < l ≤ j" --> A["min = h[j]<br/>có (j - p) lựa chọn<br/>góp h[j] × (j - p)"]
    Q -- "l ≤ p" --> B["min giống như khi góc ở p<br/>góp cnt[p]"]
    A --> C["cnt[j] = cnt[p] + h[j] × (j - p)"]
    B --> C
```

### Các bước giải

1. Khởi tạo `h` toàn 0 và `total = 0`.
2. Với mỗi hàng: cập nhật `h[j] = h[j] + 1` nếu ô là 1, ngược lại `h[j] = 0`.
3. Quét các cột với một ngăn xếp chỉ số có chiều cao tăng ngặt:
   - bỏ khỏi đỉnh mọi cột có `h ≥ h[j]`;
   - nếu ngăn xếp rỗng thì `cnt[j] = h[j] · (j + 1)`, ngược lại với đỉnh `p`, `cnt[j] = cnt[p] + h[j] · (j - p)`;
   - đẩy `j` vào và cộng `cnt[j]` vào `total`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi cột được đẩy vào và lấy ra tối đa một lần trong mỗi hàng.
- **Bộ nhớ:** O(n) cho `h`, `cnt` và ngăn xếp.

### Sau bài này bạn nên biết

- Mẹo **"đếm theo góc dưới phải"** giúp mỗi đối tượng được đếm đúng một lần, rồi lời giải chỉ còn là tính một đại lượng cục bộ cho mỗi ô.
- Mẹo **"cố định hàng đáy, xem cột như biểu đồ"** biến bài 2D thành chuỗi bài 1D.
- Ngăn xếp đơn điệu không chỉ tìm hình lớn nhất mà còn tính được **tổng các min** qua công thức truy hồi với "phần tử nhỏ hơn gần nhất".
- Kết quả lớn nhất (ma trận 150 × 150 toàn 1) là `(150·151/2)² ≈ 1,28 · 10⁸`, vẫn vừa số nguyên 32 bit; với kích thước lớn hơn cần kiểu 64 bit.

### Bài nâng cao gợi ý

- [85. Maximal Rectangle](#p0085): cùng biểu đồ cột theo hàng, nhưng tìm hình chữ nhật toàn 1 có diện tích lớn nhất.
- [1277. Count Square Submatrices with All Ones](10-quy-hoach-dong.md#p1277): chỉ đếm hình vuông, giải bằng quy hoạch động `min` của ba ô lân cận.
- [907. Sum of Subarray Minimums](#p0907): phiên bản 1D thuần của công thức truy hồi tổng min dùng ngăn xếp đơn điệu.
- [84. Largest Rectangle in Histogram](#p0084): bài gốc của ngăn xếp đơn điệu trên biểu đồ cột.

### Bài liên quan (cùng tag)

- [85. Maximal Rectangle](#p0085) (Array, Dynamic Programming, Matrix, Monotonic Stack, Stack)
- [2617. Minimum Number of Visited Cells in a Grid](14-do-thi-bfs-dfs.md#p2617) (Array, Dynamic Programming, Matrix, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [907. Sum of Subarray Minimums](#p0907) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [975. Odd Even Jump](10-quy-hoach-dong.md#p0975) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [1130. Minimum Cost Tree From Leaf Values](#p1130) (Array, Dynamic Programming, Monotonic Stack, Stack)

---

## <a id="p1673"></a>1673. Find the Most Competitive Subsequence

**Độ khó:** Trung bình · **Tag:** Array, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-most-competitive-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/1673-find-the-most-competitive-subsequence/) · **[▶ Xem hoạt hình](../../medium/1673-find-the-most-competitive-subsequence/animation.html)**

### Bài toán hỏi gì

Chọn ra `k` phần tử của mảng, giữ nguyên thứ tự xuất hiện, sao cho dãy được chọn là **nhỏ nhất theo thứ tự từ điển**: so sánh từng vị trí từ trái sang, vị trí khác nhau đầu tiên quyết định dãy nào nhỏ hơn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mostCompetitive(nums: int[], k: int) → int[]`

```text
nums = [3, 5, 2, 6], k = 2
→ [2, 6]

nums = [2, 4, 3, 3, 5, 4, 9, 6], k = 4
→ [2, 3, 3, 4]

nums = [7], k = 1
→ [7]
```

### Giải thích ví dụ

Số nhỏ nhất là 2, và sau nó vẫn còn số 6 để đủ hai phần tử, nên chọn được `[2, 6]`. Mọi cách chọn khác như `[3, 5]`, `[3, 2]` hay `[5, 2]` đều có phần tử đầu lớn hơn 2.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi tổ hợp `k` phần tử: C(n, k) cách, quá nhiều.
- **Tham lam theo vị trí:** vị trí đầu tiên quan trọng hơn tất cả các vị trí sau cộng lại. Vậy ô đầu phải là số nhỏ nhất **còn chọn được**, tức nhỏ nhất trong đoạn mà sau nó vẫn còn đủ `k - 1` phần tử. Rồi lặp lại cho ô thứ hai... Cách này đúng nhưng mỗi ô tìm min trên một đoạn, dễ thành O(n · k).
- **Câu hỏi then chốt:** khi đang duyệt và gặp `x` nhỏ hơn phần tử cuối đã chọn, giữ phần tử cuối đó có lợi gì không? Không: thay nó bằng `x` làm vị trí đó nhỏ đi, và vị trí đó đứng trước mọi thứ phía sau. Điều kiện duy nhất là **vẫn còn đủ phần tử** để lấp đủ `k` chỗ: `(số đang giữ - 1) + (số phần tử từ i trở đi) ≥ k`.
- Thao tác "bỏ phần tử cuối khi gặp số nhỏ hơn" lặp nhiều lần chính là **ngăn xếp đơn điệu tăng**. Mỗi phần tử vào và ra ngăn xếp tối đa một lần nên tổng chi phí O(n).
- Đây là bài "xóa `n - k` chữ số để được số nhỏ nhất" viết dưới dạng khác: ngân sách là độ dài cần giữ thay vì số lần được xóa.

### Kiến thức cần có trước

- Ngăn xếp và mẫu **ngăn xếp đơn điệu** ([84. Largest Rectangle in Histogram](#p0084), [402. Remove K Digits](#p0402)).
- So sánh dãy theo thứ tự từ điển.
- Lập luận tham lam bằng "đổi chỗ không làm tệ hơn" (exchange argument).

### Ý tưởng và sơ đồ

Với `nums = [2, 4, 3, 3, 5, 4, 9, 6]`, `k = 4` (n = 8). Điều kiện được bỏ: `len(stack) - 1 + (n - i) ≥ 4`.

```mermaid
flowchart TD
    A["i=0, x=2: push → [2]"] --> B["i=1, x=4: push → [2, 4]"]
    B --> C["i=2, x=3: 4 > 3 và 1 + 6 ≥ 4<br/>bỏ 4, push → [2, 3]"]
    C --> D["i=3, x=3: không lớn hơn<br/>push → [2, 3, 3]"]
    D --> E["i=4, x=5: push → [2, 3, 3, 5]"]
    E --> F["i=5, x=4: 5 > 4 và 3 + 3 ≥ 4<br/>bỏ 5, push → [2, 3, 3, 4]"]
    F --> G["i=6, x=9: đã đủ 4, không push"]
    G --> H["i=7, x=6: 4 < 6, đã đủ 4, không push"]
    H --> R(["Kết quả [2, 3, 3, 4]"])
```

Quyết định tại mỗi phần tử:

```mermaid
flowchart TD
    X["Xét x tại i"] --> Q{"Đỉnh ngăn xếp > x<br/>và vẫn đủ phần tử để lấp k?"}
    Q -- "Có" --> P["Bỏ đỉnh"] --> Q
    Q -- "Không" --> S{"Ngăn xếp chưa đủ k?"}
    S -- "Có" --> PU["Đẩy x vào"]
    S -- "Không" --> SK["Bỏ qua x"]
```

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Duyệt `i` từ 0 tới `n - 1` với `x = nums[i]`:
   - khi ngăn xếp khác rỗng, đỉnh lớn hơn `x` và `len(stack) - 1 + (n - i) ≥ k` thì bỏ đỉnh;
   - nếu ngăn xếp có ít hơn `k` phần tử thì đẩy `x`.
3. Trả về ngăn xếp (đúng `k` phần tử).

### Độ phức tạp

- **Thời gian:** O(n): mỗi phần tử được đẩy và bỏ tối đa một lần.
- **Bộ nhớ:** O(k) cho ngăn xếp.

### Sau bài này bạn nên biết

- "Nhỏ nhất theo từ điển, giữ thứ tự" là tín hiệu mạnh của **ngăn xếp đơn điệu + ngân sách**.
- Ngân sách phải được kiểm tra **mỗi lần bỏ**, không chỉ một lần; quên điều kiện này sẽ bỏ quá tay và không còn đủ `k` phần tử.
- Phần tử bằng nhau thì **không** bỏ (so sánh `>` chứ không phải `≥`): giữ số bằng nhau sớm không bao giờ làm dãy tệ hơn.
- Muốn dãy **lớn nhất** thì chỉ cần đảo chiều so sánh (ngăn xếp đơn điệu giảm).

### Bài nâng cao gợi ý

- [402. Remove K Digits](#p0402): cùng mẫu trên chuỗi chữ số, thêm xử lý số 0 ở đầu.
- [316. Remove Duplicate Letters](#p0316): ngăn xếp đơn điệu với ràng buộc mỗi chữ xuất hiện đúng một lần.
- [1081. Smallest Subsequence of Distinct Characters](#p1081): cùng bài với 316, luyện lại để thành phản xạ.
- [321. Create Maximum Number](11-tham-lam.md#p0321): ghép hai dãy lớn nhất lấy từ hai mảng, dùng mẫu này làm bước con.

### Bài liên quan (cùng tag)

- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Monotonic Stack, Stack)
- [768. Max Chunks To Make Sorted II](#p0768) (Array, Greedy, Monotonic Stack, Stack)
- [769. Max Chunks To Make Sorted](#p0769) (Array, Greedy, Monotonic Stack, Stack)
- [1130. Minimum Cost Tree From Leaf Values](#p1130) (Array, Greedy, Monotonic Stack, Stack)
- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526) (Array, Greedy, Monotonic Stack, Stack)

---

## <a id="p1696"></a>1696. Jump Game VI

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Queue, Heap (Priority Queue), Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/jump-game-vi/) · [Lời giải 4 ngôn ngữ](../../medium/1696-jump-game-vi/) · **[▶ Xem hoạt hình](../../medium/1696-jump-game-vi/animation.html)**

### Bài toán hỏi gì

Bắt đầu ở chỉ số 0 của một mảng số nguyên (có thể âm), mỗi bước nhảy tiến từ 1 đến `k` ô, và phải tới được ô cuối. Điểm là tổng giá trị các ô đã đặt chân (kể cả ô đầu và ô cuối). Tìm điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxResult(nums: int[], k: int) → int`

```text
nums = [1, -1, -2, 4, -7, 3], k = 2
→ 7

nums = [10, -5, -2, 4, 0, 3], k = 3
→ 17

nums = [1, -5, -20, 4, -1, 3, -6, -3], k = 2
→ 0
```

### Giải thích ví dụ

Với `k = 2`, đặt chân lên các ô có giá trị 1, -1, 4, 3: từ 1 sang -1, nhảy 2 ô tới 4, rồi nhảy 2 ô qua -7 để tới 3. Điểm là `1 - 1 + 4 + 3 = 7`.

### Giới hạn

- `1 ≤ nums.length, k ≤ 10⁵`
- `-10⁴ ≤ nums[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ (đệ quy):** thử mọi cách nhảy: số đường đi tăng theo hàm mũ.
- **DP:** gọi `dp[i]` là điểm tốt nhất của một đường đi kết thúc tại `i`. Ô `i` chỉ có thể được nhảy tới từ một trong `k` ô ngay trước, nên `dp[i] = nums[i] + max(dp[i-k..i-1])`. Tính trực tiếp mất O(n·k), có thể tới 10^10 phép tính: vẫn quá chậm.
- **Câu hỏi then chốt:** phần `max(dp[i-k..i-1])` là gì? Đó là **giá trị lớn nhất trong một cửa sổ trượt** độ dài `k` trên mảng `dp`. Bài [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) đã có lời giải O(n) cho đúng việc này: **hàng đợi hai đầu đơn điệu**.
- **Ý tưởng hàng đợi đơn điệu:** nếu `j1 < j2` và `dp[j1] <= dp[j2]` thì `j1` vô dụng mãi mãi: nó rời cửa sổ sớm hơn mà lại không tốt hơn. Bỏ các chỉ số vô dụng đi, phần còn lại có `dp` **giảm dần** từ đầu tới cuối, và phần tử đầu chính là giá trị lớn nhất.
- Có thể dùng heap (O(n log n)) cũng đạt, nhưng hàng đợi đơn điệu gọn và nhanh hơn.

### Kiến thức cần có trước

- Quy hoạch động một chiều trên mảng, như trong [55. Jump Game](11-tham-lam.md#p0055) và [45. Jump Game II](11-tham-lam.md#p0045).
- Hàng đợi hai đầu (deque).
- Cửa sổ trượt lấy max: [239. Sliding Window Maximum](03-cua-so-truot.md#p0239).

### Ý tưởng và sơ đồ

Xử lý từng chỉ số `i` với deque chứa chỉ số có `dp` giảm dần:

```mermaid
flowchart TD
    A["Chỉ số i"] --> B{"Đầu deque < i - k?"}
    B -- "Có" --> C["Bỏ đầu deque<br/>(ra khỏi tầm nhảy)"] --> D
    B -- "Không" --> D["dp[i] = nums[i] + dp[đầu deque]"]
    D --> E{"dp[cuối deque] <= dp[i]?"}
    E -- "Có" --> F["Bỏ cuối deque<br/>(bị i lấn át)"] --> E
    E -- "Không" --> G["Đẩy i vào cuối deque"] --> A
```

Lần theo `nums = [1, -1, -2, 4, -7, 3]`, `k = 2` (deque ghi các cặp chỉ số:dp):

```mermaid
flowchart LR
    S0["i=0: dp=1<br/>deque 0:1"] --> S1["i=1: dp=1-1=0<br/>deque 0:1, 1:0"]
    S1 --> S2["i=2: dp=1-2=-1<br/>deque 0:1, 1:0, 2:-1"]
    S2 --> S3["i=3: dp=0+4=4<br/>deque 3:4"]
    S3 --> S4["i=4: dp=4-7=-3<br/>deque 3:4, 4:-3"]
    S4 --> S5["i=5: dp=4+3=7<br/>deque 5:7"]
    S5 --> R(["Đáp án 7"])
```

Ở `i = 2`, chỉ số 0 vẫn còn trong tầm (nhảy 2 ô) nên được dùng. Ở `i = 3`, chỉ số 0 bị loại vì `0 < 3 - 2`, đầu deque là chỉ số 1, và sau khi tính `dp[3] = 4` thì mọi chỉ số cũ đều bị lấn át.

### Các bước giải

1. `dp[0] = nums[0]`; deque chứa `0`.
2. Với `i` từ 1 tới `n-1`:
   - nếu chỉ số đầu deque nhỏ hơn `i - k` thì bỏ nó;
   - `dp[i] = nums[i] + dp[đầu deque]`;
   - bỏ từ cuối deque mọi chỉ số có `dp <= dp[i]`;
   - đẩy `i` vào cuối.
3. Trả về `dp[n-1]`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào và ra deque tối đa một lần.
- **Bộ nhớ:** O(n) cho `dp` và deque (deque có thể giới hạn O(k)).

### Sau bài này bạn nên biết

- Mẫu **"DP + max trên cửa sổ trượt"**: khi công thức chuyển là `dp[i] = f(i) + max(dp[i-k..i-1])`, hãy tối ưu bằng hàng đợi đơn điệu để đưa O(n·k) về O(n).
- Trong deque lưu **chỉ số** chứ không lưu giá trị, để biết khi nào phần tử ra khỏi cửa sổ.
- Mỗi bước chỉ cần bỏ tối đa một phần tử ở đầu, vì `i` tăng đúng 1 mỗi lần.
- Giá trị âm có mặt nên không thể "nhảy xa nhất có thể" theo tham lam; nhưng tổng có thể tới cỡ 10^9, vẫn vừa số nguyên 32 bit (C# dùng `long` cho an toàn).

### Bài nâng cao gợi ý

- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): bài gốc của hàng đợi đơn điệu.
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425): gần như cùng công thức, nhưng được phép bắt đầu và dừng ở bất kỳ đâu.
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862): hàng đợi đơn điệu trên tổng tiền tố, khó hơn một bậc.
- [1871. Jump Game VII](10-quy-hoach-dong.md#p1871): nhảy trong một khoảng, tối ưu bằng cửa sổ trượt đếm số ô tới được.

### Bài liên quan (cùng tag)

- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Dynamic Programming, Heap (Priority Queue), Monotonic Queue, Queue)
- [1687. Delivering Boxes from Storage to Ports](10-quy-hoach-dong.md#p1687) (Array, Dynamic Programming, Heap (Priority Queue), Monotonic Queue, Queue)
- [2944. Minimum Number of Coins for Fruits](10-quy-hoach-dong.md#p2944) (Array, Dynamic Programming, Heap (Priority Queue), Monotonic Queue, Queue)
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Heap (Priority Queue), Monotonic Queue, Queue)
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862) (Array, Heap (Priority Queue), Monotonic Queue, Queue)
- [918. Maximum Sum Circular Subarray](10-quy-hoach-dong.md#p0918) (Array, Dynamic Programming, Monotonic Queue, Queue)

---

## <a id="p1776"></a>1776. Car Fleet II

**Độ khó:** Khó · **Tag:** Array, Math, Stack, Heap (Priority Queue), Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/car-fleet-ii/) · [Lời giải 4 ngôn ngữ](../../hard/1776-car-fleet-ii/) · **[▶ Xem hoạt hình](../../hard/1776-car-fleet-ii/animation.html)**

### Bài toán hỏi gì

Các xe chạy cùng chiều trên một đường thẳng, được liệt kê từ xe sau cùng tới xe đầu tiên, mỗi xe có vị trí và tốc độ. Khi một xe bắt kịp xe ngay trước, hai xe nhập thành một đoàn và đi tiếp với tốc độ của xe chậm hơn. Với mỗi xe, cho biết thời điểm nó đâm vào xe phía trước lần đầu, hoặc `-1` nếu không bao giờ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getCollisionTimes(cars: int[][]) → float[]`

```text
cars = [[1, 2], [2, 1], [4, 3], [7, 2]]
→ [1.0, -1.0, 3.0, -1.0]

cars = [[3, 4], [5, 4], [6, 3], [9, 1]]
→ [2.0, 1.0, 1.5, -1.0]

cars = [[5, 3]]
→ [-1.0]
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Xe 0 cách xe 1 một đơn vị và nhanh hơn 1, nên đâm sau 1 giây. Xe 1 chậm hơn xe 2 nên không bao giờ đâm. Xe 2 cách xe 3 ba đơn vị và nhanh hơn 1, nên đâm sau 3 giây. Xe 3 không có xe nào phía trước.

### Giới hạn

- `1 ≤ cars.length ≤ 10⁵`
- `1 ≤ position_i, speed_i ≤ 10⁶`
- `position_i < position_i+1`

### Cách nghĩ

- **Ngây thơ:** mô phỏng theo sự kiện: tính thời điểm va chạm giữa mọi cặp liền kề, lấy sự kiện sớm nhất, nhập hai xe, tính lại. Làm được với hàng đợi ưu tiên và danh sách liên kết (O(n log n)) nhưng dễ sai ở chi tiết cập nhật.
- **Quan sát 1:** số phận của một xe chỉ phụ thuộc vào **các xe phía trước** nó; các xe phía sau không bao giờ làm nó chậm lại trước khi va chạm. Vậy hãy xử lý **từ xe đầu đoàn ngược về sau**: khi xét xe `i`, mọi đáp án phía trước đã biết.
- **Quan sát 2:** xe `i` đâm vào "ai"? Không nhất thiết là xe `i+1` theo nghĩa vật lý ban đầu, vì `i+1` có thể đã nhập vào một đoàn chậm hơn trước khi `i` tới. Ta cần tìm xe `j` phía trước sao cho `i` bắt kịp `j` **trước khi `j` kịp va chạm** với ai khác.
- **Quan sát 3 (loại bỏ vĩnh viễn):** một đoàn chỉ có thể chậm đi, không bao giờ nhanh lên. Nên nếu `i` không nhanh hơn `j`, `i` không bao giờ đuổi kịp `j` hay đoàn của `j`, và mọi xe phía sau `i` sẽ đụng `i` trước khi chạm `j`. Tương tự, nếu `i` chỉ đuổi kịp `j` sau lúc `j` đã nhập đoàn, thì `j` hết vai trò. Cả hai trường hợp: **bỏ `j` khỏi danh sách ứng viên mãi mãi**.
- Danh sách ứng viên thêm vào và loại ra ở cùng một đầu, đó chính là **ngăn xếp đơn điệu**. Mỗi xe vào và ra tối đa một lần nên tổng chi phí O(n).

### Kiến thức cần có trước

- Ngăn xếp và mẫu ngăn xếp đơn điệu (xem [84. Largest Rectangle in Histogram](#p0084), [42. Trapping Rain Water](02-hai-con-tro.md#p0042)).
- Bài toán gặp nhau cơ bản: thời gian đuổi kịp `= khoảng cách / hiệu vận tốc`.
- So sánh số thực và cách trả về `-1` như giá trị đặc biệt.

### Ý tưởng và sơ đồ

Với xe `i` và đỉnh ngăn xếp `j`:

```mermaid
flowchart TD
    A["Xét xe i, nhìn đỉnh ngăn xếp j"] --> E{"Ngăn xếp rỗng?"}
    E -- "Có" --> N["đáp án i = -1"]
    E -- "Không" --> S{"tốc độ i <= tốc độ j?"}
    S -- "Có: không bao giờ đuổi kịp" --> P1["Bỏ j"] --> E
    S -- "Không" --> T["t = (vị trí j - vị trí i) / (tốc độ i - tốc độ j)"]
    T --> C{"j đã va chạm trước t?<br/>(đáp án j khác -1 và nhỏ hơn t)"}
    C -- "Có: j đã nhập đoàn chậm hơn" --> P2["Bỏ j"] --> E
    C -- "Không" --> OK["đáp án i = t"]
    N --> PUSH(["Đẩy i vào ngăn xếp"])
    OK --> PUSH
```

Lần theo ví dụ `[[3,4],[5,4],[6,3],[9,1]]` (vị trí, tốc độ), xét từ xe 3 về xe 0:

```mermaid
flowchart LR
    X3["Xe 3 (9, 1)<br/>ngăn xếp rỗng<br/>đáp án -1"] --> X2["Xe 2 (6, 3)<br/>đuổi xe 3: t = 3/2 = 1.5<br/>xe 3 không va chạm: nhận 1.5"]
    X2 --> X1["Xe 1 (5, 4)<br/>đuổi xe 2: t = 1/1 = 1<br/>1 < 1.5: nhận 1"]
    X1 --> X0["Xe 0 (3, 4)<br/>xe 1 cùng tốc độ: bỏ<br/>đuổi xe 2: t = 3/1 = 3 > 1.5: bỏ<br/>đuổi xe 3: t = 6/3 = 2: nhận 2"]
```

Kết quả `[2, 1, 1.5, -1]`. Ở xe 0, ứng viên đúng là xe 3, đầu đoàn mà xe 1 và xe 2 đã nhập vào; ngăn xếp tìm ra nó sau khi loại hai ứng viên sai.

### Các bước giải

1. Khởi tạo `answer` toàn `-1` và một ngăn xếp rỗng chứa chỉ số xe.
2. Duyệt `i` từ `n - 1` về `0`:
   - Trong khi ngăn xếp không rỗng: lấy đỉnh `j`. Nếu `i` không nhanh hơn `j`, bỏ `j`. Ngược lại tính `t`; nếu `j` có đáp án khác `-1` và đáp án đó nhỏ hơn `t`, bỏ `j`; nếu không, gán `answer[i] = t` và dừng.
   - Đẩy `i` vào ngăn xếp.
3. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi xe được đẩy và lấy ra khỏi ngăn xếp nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp và mảng kết quả.

### Sau bài này bạn nên biết

- Khi đáp án của một phần tử chỉ phụ thuộc vào một phía, hãy **duyệt từ phía đó** để có sẵn thông tin.
- Lập luận "loại vĩnh viễn" là linh hồn của ngăn xếp đơn điệu: phải chứng minh được phần tử bị loại vô dụng cho **mọi** phần tử xét sau, không chỉ phần tử hiện tại.
- Cẩn thận dấu bằng: hai xe cùng tốc độ không bao giờ gặp; thời điểm `t` đúng bằng lúc `j` va chạm vẫn hợp lệ (ba xe gặp nhau cùng lúc).
- Trong C#, nhớ ép kiểu sang `double` trước khi chia để không bị chia nguyên.

### Bài nâng cao gợi ý

- [853. Car Fleet](#p0853): phiên bản dễ hơn, chỉ đếm số đoàn tới đích; cũng sắp theo vị trí và xét từ đầu đoàn.
- [735. Asteroid Collision](#p0735): va chạm giữa các vật thể mô phỏng bằng ngăn xếp.
- [2211. Count Collisions on a Road](#p2211): đếm va chạm của xe đi hai chiều, luyện lập luận "ai sẽ dừng lại".
- [84. Largest Rectangle in Histogram](#p0084): bài kinh điển của ngăn xếp đơn điệu, cùng ý loại bỏ ứng viên vô dụng.

### Bài liên quan (cùng tag)

- [2454. Next Greater Element IV](#p2454) (Array, Heap (Priority Queue), Monotonic Stack, Stack)
- [2617. Minimum Number of Visited Cells in a Grid](14-do-thi-bfs-dfs.md#p2617) (Array, Heap (Priority Queue), Monotonic Stack, Stack)
- [2818. Apply Operations to Maximize Score](#p2818) (Array, Math, Monotonic Stack, Stack)
- [2940. Find Building Where Alice and Bob Can Meet](#p2940) (Array, Heap (Priority Queue), Monotonic Stack, Stack)
- [3430. Maximum and Minimum Sums of at Most Size K Subarrays](#p3430) (Array, Math, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)

---

## <a id="p1856"></a>1856. Maximum Subarray Min-Product

**Độ khó:** Trung bình · **Tag:** Array, Stack, Monotonic Stack, Prefix Sum, Cartesian Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subarray-min-product/) · [Lời giải 4 ngôn ngữ](../../medium/1856-maximum-subarray-min-product/) · **[▶ Xem hoạt hình](../../medium/1856-maximum-subarray-min-product/animation.html)**

### Bài toán hỏi gì

Với một đoạn con liên tiếp của mảng số dương, "tích min" là phần tử nhỏ nhất của đoạn nhân với tổng của đoạn. Hãy tìm tích min lớn nhất trên mọi đoạn khác rỗng, rồi trả về nó theo modulo 10^9 + 7 (so sánh trên giá trị thật, chỉ lấy modulo ở cuối).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSumMinProduct(nums: int[]) → int`

```text
nums = [1, 2, 3, 2]
→ 14

nums = [2, 3, 3, 1, 2]
→ 18

nums = [3, 1, 5, 6, 4, 2]
→ 60
```

### Giải thích ví dụ

Đoạn `[2, 3, 2]` có phần tử nhỏ nhất là 2 và tổng là 7, tích min là `2 * 7 = 14`. Để so sánh, cả mảng cho `1 * 8 = 8`, đoạn `[2, 3]` cho `2 * 5 = 10`, riêng `[3]` cho `3 * 3 = 9`, đều nhỏ hơn.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** có O(n²) đoạn; duy trì min và tổng khi kéo dài đầu phải thì mỗi đoạn O(1), tổng O(n²). Với n = 10^5 là quá chậm.
- **Đổi góc nhìn:** thay vì liệt kê đoạn, hãy **cố định phần tử đóng vai min**. Giả sử `nums[k]` là min. Đoạn nào cho tích lớn nhất?
- Vì mọi số đều **dương**, tổng chỉ tăng khi đoạn rộng ra. Vậy với min là `nums[k]`, ta muốn đoạn **rộng nhất có thể** mà vẫn giữ `nums[k]` là min: kéo sang trái tới ngay sau phần tử nhỏ hơn gần nhất, kéo sang phải tới ngay trước phần tử nhỏ hơn gần nhất.
- Bài toán thành: với mỗi phần tử, tìm "phần tử nhỏ hơn gần nhất" ở hai phía. Đó đúng là việc của **ngăn xếp đơn điệu**, giống hệt bài hình chữ nhật lớn nhất trong biểu đồ cột [84. Largest Rectangle in Histogram](#p0084) (ở đó nhân với độ rộng, ở đây nhân với tổng).
- Tổng của đoạn lấy O(1) nhờ **tổng tiền tố**.
- **Bẫy tràn số:** tích có thể tới 10^7 · 10^12 = 10^19, vượt `long` có dấu (khoảng 9,2 · 10^18). Python không lo; JS/TS dùng `BigInt` cho tích; C# dùng `ulong`. Và không được lấy modulo trước khi so sánh, vì modulo phá vỡ thứ tự.

### Kiến thức cần có trước

- Tổng tiền tố: tổng đoạn `[l, r]` là `prefix[r + 1] - prefix[l]`.
- Ngăn xếp đơn điệu tìm phần tử nhỏ hơn gần nhất, như [84. Largest Rectangle in Histogram](#p0084) và [739. Daily Temperatures](#p0739).
- Giới hạn kiểu số nguyên trong từng ngôn ngữ.

### Ý tưởng và sơ đồ

Ngăn xếp giữ các chỉ số có giá trị **tăng dần**. Khi gặp `nums[i]` không lớn hơn đỉnh, đỉnh `k` bị lấy ra: `i` chính là biên phải (phần tử nhỏ hơn hoặc bằng đầu tiên bên phải), còn phần tử ngay dưới `k` trong ngăn xếp là biên trái. Ta thêm một lính canh giá trị 0 ở cuối để mọi phần tử đều được lấy ra.

Ví dụ `nums = [3, 1, 5, 6, 4, 2]`, tổng tiền tố `[0, 3, 4, 9, 15, 19, 21]`:

```mermaid
flowchart TD
    A["i=1 (1): lấy 3, đoạn [0,0]<br/>3 × 3 = 9"] --> B["i=4 (4): lấy 6, đoạn [3,3]<br/>6 × 6 = 36"]
    B --> C["i=4: lấy 5, đoạn [2,3]<br/>5 × 11 = 55"]
    C --> D["i=5 (2): lấy 4, đoạn [2,4]<br/>4 × 15 = 60"]
    D --> E["i=6 (lính canh 0): lấy 2, đoạn [2,5]<br/>2 × 17 = 34; lấy 1, đoạn [0,5]: 1 × 21"]
    E --> R(["Lớn nhất: 60"])
```

Cơ chế lấy ra và xác định đoạn của một phần tử:

```mermaid
flowchart LR
    X["Xét i, cur = nums[i]<br/>(0 nếu i = n)"] --> Q{"đỉnh có nums ≥ cur?"}
    Q -- "Có" --> P["k = pop()<br/>left = đỉnh mới + 1 (hoặc 0)"]
    P --> U["best = max(best,<br/>nums[k] × (prefix[i] - prefix[left]))"]
    U --> Q
    Q -- "Không" --> S["push(i)"]
```

Với các giá trị bằng nhau, bản sao đầu tiên bị lấy ra sớm nên đoạn của nó bị cắt ngắn, nhưng bản sao cuối cùng nhận đủ đoạn rộng nhất, nên đáp án không bị sót.

### Các bước giải

1. Tính tổng tiền tố.
2. Duyệt `i` từ 0 đến `n` (tại `i = n` dùng giá trị lính canh 0).
3. Khi đỉnh ngăn xếp có giá trị `>=` giá trị hiện tại: lấy `k` ra, tính biên trái, cập nhật `best` với `nums[k]` nhân tổng đoạn.
4. Đẩy `i` vào ngăn xếp.
5. Trả về `best % (10^9 + 7)`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra ngăn xếp đúng một lần.
- **Bộ nhớ:** O(n) cho tổng tiền tố và ngăn xếp.

### Sau bài này bạn nên biết

- Mẫu **"cố định phần tử làm min (hoặc max)"**: biến bài toán trên mọi đoạn thành n bài toán "đoạn rộng nhất quanh mỗi phần tử".
- Ngăn xếp đơn điệu cho **cả hai biên** trong một lượt: biên phải là phần tử đẩy nó ra, biên trái là phần tử nằm dưới nó.
- Chọn `>=` hay `>` khi lấy ra quyết định cách xử lý giá trị trùng; ở bài tìm max thì cách nào cũng được, ở bài đếm tổng (như [907. Sum of Subarray Minimums](#p0907)) phải tránh đếm trùng.
- Luôn ước lượng độ lớn kết quả trước khi chọn kiểu số; "modulo ở cuối" nghĩa là phải giữ giá trị thật khi so sánh.

### Bài nâng cao gợi ý

- [84. Largest Rectangle in Histogram](#p0084): cùng khung ngăn xếp đơn điệu, nhân min với độ rộng.
- [907. Sum of Subarray Minimums](#p0907): cộng min của mọi đoạn, cần xử lý trùng cẩn thận.
- [2104. Sum of Subarray Ranges](#p2104): áp dụng cùng kỹ thuật cho cả min và max.
- [2281. Sum of Total Strength of Wizards](#p2281): bản khó, cộng tích min nhân tổng trên mọi đoạn, cần tổng tiền tố của tổng tiền tố.

### Bài liên quan (cùng tag)

- [654. Maximum Binary Tree](13-cay-nhi-phan.md#p0654) (Array, Cartesian Tree, Monotonic Stack, Stack)
- [1124. Longest Well-Performing Interval](18-mang-cong-don-va-cay-fenwick.md#p1124) (Array, Monotonic Stack, Prefix Sum, Stack)
- [1130. Minimum Cost Tree From Leaf Values](#p1130) (Array, Cartesian Tree, Monotonic Stack, Stack)
- [1793. Maximum Score of a Good Subarray](02-hai-con-tro.md#p1793) (Array, Cartesian Tree, Monotonic Stack, Stack)
- [2281. Sum of Total Strength of Wizards](#p2281) (Array, Monotonic Stack, Prefix Sum, Stack)
- [2945. Find Maximum Non-decreasing Array Length](#p2945) (Array, Monotonic Stack, Prefix Sum, Stack)

---

## <a id="p1896"></a>1896. Minimum Cost to Change the Final Value of Expression

**Độ khó:** Khó · **Tag:** Math, String, Dynamic Programming, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/) · [Lời giải 4 ngôn ngữ](../../hard/1896-minimum-cost-to-change-the-final-value-of-expression/) · **[▶ Xem hoạt hình](../../hard/1896-minimum-cost-to-change-the-final-value-of-expression/animation.html)**

### Bài toán hỏi gì

Cho một biểu thức logic gồm `0`, `1`, `&`, `|` và dấu ngoặc, tính từ trái sang phải (ngoặc trước, `&` và `|` ngang hàng nhau). Mỗi thao tác đổi một chữ số (0 ↔ 1) hoặc đổi một toán tử (`&` ↔ `|`). Tìm số thao tác ít nhất để **giá trị cuối cùng** của biểu thức bị đảo.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperationsToFlip(expression: string) → int`

```text
expression = "1&(0|1)"
→ 1

expression = "(0&0)&(0&0&0)"
→ 3

expression = "(0|(1|0&1))"
→ 1
```

### Giải thích ví dụ

Biểu thức ban đầu có giá trị `1 & (0 | 1) = 1`. Chỉ cần đổi `|` thành `&` là được `1 & (0 & 1) = 0`, giá trị đã đảo sau 1 thao tác.

### Giới hạn

- `1 ≤ expression.length ≤ 10⁵`
- `expression` chỉ chứa `'1'`,`'0'`,`'&'`,`'|'`,`'('` và `')'`
- Mọi dấu ngoặc đều được ghép cặp đúng
- Không có cặp ngoặc rỗng (tức `"()"` không là chuỗi con của `expression`)

### Cách nghĩ

- **Ngây thơ:** thử mọi tập ký tự bị đổi rồi tính lại biểu thức: số tập con là hàm mũ theo độ dài, hoàn toàn bất khả thi với chuỗi dài 10^5.
- **Câu hỏi mở khóa:** để đảo một biểu thức con, ta cần biết gì về các phần của nó? Chỉ hai thứ: **giá trị hiện tại** và **chi phí nhỏ nhất để đảo** giá trị đó. Đây là tư duy quy hoạch động trên cây biểu thức: mỗi nút được tóm tắt bằng cặp `(giá trị, chi phí đảo)`.
- Một chữ số: `(d, 1)`. Ghép hai cặp `(v1, c1)` và `(v2, c2)` bằng toán tử, ta suy luận theo từng trường hợp:
  - `&`, cả hai bằng 1: kết quả 1; chỉ cần kéo một bên về 0, chi phí `min(c1, c2)`.
  - `&`, cả hai bằng 0: kết quả 0; muốn ra 1 thì phải biến `&` thành `|` **và** một bên thành 1: `min(c1, c2) + 1`. (Đổi cả hai bên tốn `c1 + c2`, không bao giờ rẻ hơn vì mỗi chi phí ≥ 1.)
  - `&`, hai bên khác nhau: kết quả 0; chỉ cần đổi `&` thành `|`: chi phí 1.
  - `|` đối xứng: cả hai 0 tốn `min`, cả hai 1 tốn `min + 1`, khác nhau tốn 1.
- **Đánh giá biểu thức:** vì không có độ ưu tiên, chỉ cần một ngăn xếp cho dấu ngoặc. Gặp `(` thì cất cặp hiện tại và toán tử đang chờ; gặp `)` thì biểu thức bên trong trở thành một toán hạng, ghép vào cặp vừa lấy ra.
- Không cần dựng cây thật; ngăn xếp chính là cách duyệt cây theo thứ tự sau.

### Kiến thức cần có trước

- Đánh giá biểu thức có ngoặc bằng ngăn xếp, như [150. Evaluate Reverse Polish Notation](#p0150) hay [224. Basic Calculator](#p0224).
- Phép logic AND/OR và bảng chân trị.
- Tư duy quy hoạch động "mỗi bài toán con trả về một bản tóm tắt đủ dùng".

### Ý tưởng và sơ đồ

Biểu thức `1&(0|1)`: phần trong ngoặc `0|1` có giá trị 1, đảo tốn 1 (đổi `|` thành `&`). Sau đó `1 & 1`:

```mermaid
flowchart TD
    R["1 AND (0 OR 1)<br/>giá trị 1, chi phí min(1, 1) = 1"] --> L["chữ số 1<br/>(1, 1)"]
    R --> P["(0 OR 1)<br/>hai bên khác nhau: (1, 1)"]
    P --> A["chữ số 0<br/>(0, 1)"]
    P --> B["chữ số 1<br/>(1, 1)"]
```

Đáp án là 1: đổi một chữ số 1 thành 0, hoặc đổi `|` thành `&` trong ngoặc. Bảng quyết định khi ghép hai cặp:

```mermaid
flowchart LR
    G["Ghép (v1, c1) op (v2, c2)"] --> Q{"v1 = v2?"}
    Q -- "Khác nhau" --> X(["chi phí 1:<br/>chỉ đổi toán tử"])
    Q -- "Bằng nhau" --> S{"Toán tử làm kết quả<br/>'bám' vào giá trị đó?<br/>AND với 1, OR với 0"}
    S -- "Có" --> M(["chi phí min(c1, c2):<br/>đổi một bên là đủ"])
    S -- "Không" --> P(["chi phí min(c1, c2) + 1:<br/>đổi toán tử và một bên"])
```

Vòng đọc biểu thức với ngăn xếp:

```mermaid
flowchart TD
    C["Đọc ký tự ch"] --> D{"ch là gì?"}
    D -- "0 hoặc 1" --> E["toán hạng (d, 1)<br/>cur rỗng: cur = toán hạng<br/>ngược lại: cur = ghép(cur, op, toán hạng)"]
    D -- "AND / OR" --> F["op = ch"]
    D -- "(" --> G["đẩy (cur, op), bắt đầu tầng mới"]
    D -- ")" --> H["toán hạng = cur<br/>lấy (cur, op) ra, ghép như trên"]
```

### Các bước giải

1. Giữ `cur` (cặp của phần đã đọc ở tầng hiện tại, ban đầu rỗng), `op` (toán tử đang chờ) và ngăn xếp `saved`.
2. Chữ số: tạo `(d, 1)` rồi gán hoặc ghép vào `cur`.
3. Toán tử: lưu vào `op`.
4. `(`: đẩy `(cur, op)` vào ngăn xếp, đặt lại tầng mới.
5. `)`: lấy cặp bên trong làm toán hạng, lấy `(cur, op)` ngoài ra và ghép.
6. Trả về chi phí của cặp cuối cùng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xử lý một lần, mỗi phép ghép O(1).
- **Bộ nhớ:** O(n) cho ngăn xếp khi lồng ngoặc sâu.

### Sau bài này bạn nên biết

- **DP trên cây biểu thức:** mỗi biểu thức con được tóm tắt bằng một bộ nhỏ (ở đây là giá trị và chi phí đảo); nút cha chỉ cần bộ của hai con.
- **Phân tích theo trường hợp** là cốt lõi: liệt kê đủ các tổ hợp giá trị của hai bên và toán tử, chứng minh vì sao phương án được chọn là rẻ nhất.
- Biểu thức **không có độ ưu tiên** chỉ cần một ngăn xếp cho ngoặc; nếu có ưu tiên (như `*` trước `+`), cần thêm ngăn xếp toán tử.
- Chi phí của mỗi toán hạng luôn ≥ 1, đó là lý do "đổi toán tử + một bên" luôn không tệ hơn "đổi cả hai bên".

### Bài nâng cao gợi ý

- [1106. Parsing A Boolean Expression](#p1106): đánh giá biểu thức logic có ngoặc bằng ngăn xếp, nền tảng trực tiếp của bài này.
- [224. Basic Calculator](#p0224): ngăn xếp cho ngoặc và dấu trong biểu thức số học.
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241): mỗi biểu thức con trả về tập kết quả, tư duy "tóm tắt bài toán con" tương tự.
- [150. Evaluate Reverse Polish Notation](#p0150): đánh giá biểu thức hậu tố, bài khởi động cho kỹ thuật ngăn xếp.

### Bài liên quan (cùng tag)

- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Dynamic Programming, Math, Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Dynamic Programming, Stack, String)
- [224. Basic Calculator](#p0224) (Math, Stack, String)
- [227. Basic Calculator II](#p0227) (Math, Stack, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, String)
- [488. Zuma Game](14-do-thi-bfs-dfs.md#p0488) (Dynamic Programming, Stack, String)

---

## <a id="p1910"></a>1910. Remove All Occurrences of a Substring

**Độ khó:** Trung bình · **Tag:** String, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-all-occurrences-of-a-substring/) · [Lời giải 4 ngôn ngữ](../../medium/1910-remove-all-occurrences-of-a-substring/) · **[▶ Xem hoạt hình](../../medium/1910-remove-all-occurrences-of-a-substring/animation.html)**

### Bài toán hỏi gì

Cho chuỗi `s` và chuỗi mẫu `part`. Lặp lại việc xóa lần xuất hiện **trái nhất** của `part` trong `s` cho tới khi `part` không còn xuất hiện, rồi trả về phần còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeOccurrences(s: string, part: string) → string`

```text
s = "daabcbaabcbc", part = "abc"
→ "dab"

s = "axxxxyyyyb", part = "xy"
→ "ab"

s = "abc", part = "abc"
→ ""
```

### Giải thích ví dụ

Xóa `"abc"` trái nhất trong `"daabcbaabcbc"` còn `"dabaabcbc"`, xóa tiếp còn `"dababc"`, xóa lần nữa còn `"dab"`. Chuỗi này không còn chứa `"abc"` nên dừng lại.

### Giới hạn

- `1 ≤ s.length ≤ 1000`
- `1 ≤ part.length ≤ 1000`
- `s` và `part` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** đúng như đề: tìm `part`, cắt đi, rồi tìm lại từ đầu. Mỗi lần tìm và cắt tốn O(n), có thể phải lặp O(n / m) lần, tổng O(n² / m). Với n = 1000 vẫn qua, nhưng cách này không mở rộng được.
- **Vì sao không thể xóa một lượt rồi thôi?** Vì khi xóa một đoạn, hai phần hai bên **dính lại** và có thể tạo ra một lần xuất hiện mới. Ví dụ `"axxxxyyyyb"` với `part = "xy"`: xóa `xy` ở giữa làm lộ ra `xy` mới, cứ thế cho tới khi còn `"ab"`.
- **Câu hỏi mở khóa:** một lần xuất hiện mới chỉ có thể sinh ra ở đâu? Tại **chỗ nối** vừa tạo. Nếu ta đọc `s` từ trái sang phải và giữ kết quả trong một **ngăn xếp**, thì mọi lần xuất hiện mới đều phải **kết thúc ở ký tự vừa đẩy vào**.
- Vậy sau mỗi lần đẩy, chỉ cần so `m` ký tự trên đỉnh với `part`; trùng thì bỏ `m` ký tự đó. Đây chính là mẫu "xóa cặp kề nhau" của bài [1047. Remove All Adjacent Duplicates In String](#p1047), mở rộng từ 2 ký tự lên chuỗi `part`.
- Đọc từ trái sang, lần xuất hiện trái nhất luôn hoàn tất trước, nên kết quả giống hệt quy trình của đề.

### Kiến thức cần có trước

- Ngăn xếp: đẩy và lấy ra ở đỉnh trong O(1).
- So sánh đuôi chuỗi với một mẫu.
- (Tùy chọn) Thuật toán KMP nếu muốn đạt O(n + m).

### Ý tưởng và sơ đồ

Mô phỏng với `s = "daabcbaabcbc"`, `part = "abc"`:

```mermaid
flowchart TD
    A["đẩy d, a, a, b → 'daab'"] --> B["đẩy c → 'daabc'<br/>đỉnh 'abc' trùng: bỏ → 'da'"]
    B --> C["đẩy b, a, a, b → 'dabaab'"]
    C --> D["đẩy c → 'dabaabc'<br/>đỉnh 'abc' trùng: bỏ → 'daba'"]
    D --> E["đẩy b → 'dabab'"]
    E --> F["đẩy c → 'dababc'<br/>đỉnh 'abc' trùng: bỏ → 'dab'"]
    F --> R(["Kết quả 'dab'"])
```

Bước F cho thấy lợi ích của ngăn xếp: `"ab"` còn sót từ trước ghép với `"c"` mới tới thành một lần xuất hiện mới, và ta phát hiện ngay mà không phải quét lại từ đầu.

Quyết định sau mỗi lần đẩy:

```mermaid
flowchart LR
    P["Đẩy ký tự ch"] --> Q{"Đủ m ký tự và<br/>ch = ký tự cuối của part?"}
    Q -- "Không" --> N(["Đọc ký tự tiếp"])
    Q -- "Có" --> M{"m ký tự trên đỉnh = part?"}
    M -- "Có" --> X["Bỏ m ký tự"] --> N
    M -- "Không" --> N
```

### Các bước giải

1. Tạo ngăn xếp ký tự `out` (mảng, `StringBuilder`).
2. Với mỗi ký tự của `s`: đẩy vào `out`.
3. Nếu `out` có ít nhất `m` ký tự, ký tự vừa đẩy bằng ký tự cuối của `part`, và `m` ký tự cuối bằng `part`, thì bỏ `m` ký tự cuối.
4. Trả về `out` dưới dạng chuỗi.

### Độ phức tạp

- **Thời gian:** O(n · m) trong trường hợp xấu nhất (mỗi lần đẩy có thể so sánh `m` ký tự). Phép kiểm tra nhanh "ký tự cuối có khớp không" giúp bỏ qua đa số lần so sánh. Lưu trạng thái KMP cho từng vị trí trong ngăn xếp sẽ cho O(n + m).
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Bài "xóa lặp đi lặp lại cho tới khi hết" thường là bài **ngăn xếp**: thứ mới sinh ra chỉ có thể nằm ở chỗ nối, tức là ở đỉnh.
- Dùng **mảng hoặc StringBuilder** làm ngăn xếp ký tự để cắt đuôi O(1), tránh tạo chuỗi mới mỗi lần.
- Có thể nâng cấp so khớp đuôi bằng KMP khi `part` dài.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](#p1047): phiên bản đơn giản nhất của mẫu ngăn xếp "xóa rồi nối lại".
- [1209. Remove All Adjacent Duplicates in String II](#p1209): ngăn xếp lưu thêm số lần lặp, xóa khi đủ k ký tự giống nhau.
- [1717. Maximum Score From Removing Substrings](04-xu-ly-chuoi.md#p1717): kết hợp ngăn xếp với tham lam chọn mẫu nào xóa trước.
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028): tìm chuỗi con, nơi học KMP để tăng tốc phần so khớp.

### Bài liên quan (cùng tag)

- [844. Backspace String Compare](02-hai-con-tro.md#p0844) (Simulation, Stack, String)
- [2211. Count Collisions on a Road](#p2211) (Simulation, Stack, String)
- [2296. Design a Text Editor](15-thiet-ke-cau-truc-du-lieu.md#p2296) (Simulation, Stack, String)
- [2390. Removing Stars From a String](04-xu-ly-chuoi.md#p2390) (Simulation, Stack, String)
- [2696. Minimum String Length After Removing Substrings](#p2696) (Simulation, Stack, String)
- [3174. Clear Digits](01-mang-va-bang-bam.md#p3174) (Simulation, Stack, String)

---

## <a id="p1944"></a>1944. Number of Visible People in a Queue

**Độ khó:** Khó · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-visible-people-in-a-queue/) · [Lời giải 4 ngôn ngữ](../../hard/1944-number-of-visible-people-in-a-queue/) · **[▶ Xem hoạt hình](../../hard/1944-number-of-visible-people-in-a-queue/animation.html)**

### Bài toán hỏi gì

Một hàng người có chiều cao đôi một khác nhau, tất cả nhìn về bên phải. Một người nhìn thấy người khác ở phía phải nếu mọi người đứng giữa họ đều thấp hơn cả hai. Với từng người, đếm số người mà họ nhìn thấy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canSeePersonsCount(heights: int[]) → int[]`

```text
heights = [10, 6, 8, 5, 11, 9]
→ [3, 1, 2, 1, 1, 0]

heights = [5, 1, 2, 3, 10]
→ [4, 1, 1, 1, 0]

heights = [7]
→ [0]
```

### Giải thích ví dụ

Người cao 10 nhìn thấy 6, 8 và 11; người cao 5 bị 8 che, người cao 9 bị 11 che. Người cao 6 chỉ thấy 8; người cao 8 thấy 5 và 11; người cao 5 thấy 11; người cao 11 thấy 9; người cuối không thấy ai. Kết quả là `[3, 1, 2, 1, 1, 0]`.

### Giới hạn

- `n = heights.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ heights[i] ≤ 10⁵`
- Các giá trị trong `heights` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với mỗi người, đi sang phải và giữ chiều cao lớn nhất đã gặp; đếm những ai cao hơn mức đó, dừng khi gặp người cao hơn mình. Trường hợp xấu O(n²) với 10^5 người.
- **Quan sát then chốt:** người `i` nhìn thấy đúng một chuỗi "kỷ lục tăng dần" tính từ `i + 1`: người kế bên, rồi người tiếp theo cao hơn người đó, rồi tiếp nữa..., cho tới người **đầu tiên cao hơn `i`** (thấy được người này nhưng không thấy ai sau nữa).
- **Câu hỏi mở khóa:** nếu một người `j` bị che bởi một người cao hơn đứng gần hơn, liệu ai đứng xa hơn bên trái còn nhìn thấy `j`? Không bao giờ. Vậy ta có thể **vứt bỏ** `j` vĩnh viễn.
- Những người chưa bị vứt bỏ tạo thành một dãy chiều cao **giảm dần** khi đi từ xa về gần: đó chính là một **ngăn xếp đơn điệu** khi quét từ phải sang trái.
- Khi người `i` (cao `h`) đến: mọi phần tử trên đỉnh thấp hơn `h` đều được `i` nhìn thấy, và sau `i` chúng bị che vĩnh viễn, nên **đếm và bỏ ra cùng lúc**. Nếu ngăn xếp còn phần tử, đỉnh là người đầu tiên cao hơn `i`, cũng được nhìn thấy: cộng thêm 1.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu và mẫu "phần tử lớn hơn tiếp theo": [496. Next Greater Element I](#p0496), [739. Daily Temperatures](#p0739).
- Lập luận "mỗi phần tử vào và ra ngăn xếp tối đa một lần" để chứng minh O(n).

### Ý tưởng và sơ đồ

Mỗi bước quét từ phải sang trái:

```mermaid
flowchart TD
    A["Xét người i, cao h"] --> B{"Đỉnh ngăn xếp thấp hơn h?"}
    B -- "Có" --> C["Bỏ đỉnh ra, đếm += 1<br/>(i thấy người này)"] --> B
    B -- "Không" --> D{"Ngăn xếp còn phần tử?"}
    D -- "Có" --> E["đếm += 1<br/>(người cao hơn đầu tiên)"]
    D -- "Không" --> F["Không cộng thêm"]
    E --> G["ans[i] = đếm; đẩy h vào"]
    F --> G
```

Vết chạy với `heights = [10, 6, 8, 5, 11, 9]` (ngăn xếp ghi từ đáy lên đỉnh):

```mermaid
flowchart LR
    S5["i=5, h=9<br/>rỗng → 0<br/>[9]"] --> S4["i=4, h=11<br/>bỏ 9 → 1<br/>[11]"]
    S4 --> S3["i=3, h=5<br/>còn 11 → 1<br/>[11, 5]"]
    S3 --> S2["i=2, h=8<br/>bỏ 5, còn 11 → 2<br/>[11, 8]"]
    S2 --> S1["i=1, h=6<br/>còn 8 → 1<br/>[11, 8, 6]"]
    S1 --> S0["i=0, h=10<br/>bỏ 6, 8, còn 11 → 3<br/>[11, 10]"]
```

Kết quả `[3, 1, 2, 1, 1, 0]`.

### Các bước giải

1. Tạo mảng kết quả và ngăn xếp rỗng.
2. Duyệt `i` từ `n - 1` về `0`; đặt `đếm = 0`.
3. Trong khi đỉnh ngăn xếp thấp hơn `heights[i]`: bỏ ra, `đếm += 1`.
4. Nếu ngăn xếp còn phần tử: `đếm += 1`.
5. Gán `ans[i] = đếm` rồi đẩy `heights[i]` vào.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chiều cao được đẩy vào và bỏ ra tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Mẫu **"phần tử bị che thì vô dụng mãi mãi"** là dấu hiệu của ngăn xếp đơn điệu.
- Lúc bỏ một phần tử ra khỏi ngăn xếp cũng là lúc **thu thông tin** về nó (ở đây: đếm một người nhìn thấy được).
- Phân biệt rõ hai phần của đáp án: những người bị bỏ ra (thấp hơn) và **một** người chặn tầm nhìn (cao hơn đầu tiên).
- Nếu chiều cao có thể bằng nhau, điều kiện bỏ ra và cách cộng thêm phải được xem xét lại; bài này dựa vào giả thiết chiều cao phân biệt.

### Bài nâng cao gợi ý

- [739. Daily Temperatures](#p0739): bài nhập môn ngăn xếp đơn điệu, tìm phần tử lớn hơn tiếp theo.
- [84. Largest Rectangle in Histogram](#p0084): dùng ngăn xếp đơn điệu để tìm biên trái phải của mỗi cột.
- [1856. Maximum Subarray Min-Product](#p1856): kết hợp ngăn xếp đơn điệu với tổng tiền tố.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): một lời giải khác dựa trên ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p1963"></a>1963. Minimum Number of Swaps to Make the String Balanced

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Stack, Greedy, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/) · [Lời giải 4 ngôn ngữ](../../medium/1963-minimum-number-of-swaps-to-make-the-string-balanced/) · **[▶ Xem hoạt hình](../../medium/1963-minimum-number-of-swaps-to-make-the-string-balanced/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi độ dài chẵn gồm số dấu `[` và `]` bằng nhau. Mỗi lần ta được đổi chỗ hai ký tự bất kỳ. Hỏi cần ít nhất bao nhiêu lần đổi để chuỗi thành dãy ngoặc hợp lệ (mở và đóng lồng nhau đúng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSwaps(s: string) → int`

```text
s = "][]["
→ 1

s = "]]][[["
→ 2

s = "[]"
→ 0
```

### Giải thích ví dụ

Đổi chỗ ký tự đầu `]` với ký tự cuối `[`, chuỗi `"][]["` thành `"[[]]"`, một dãy ngoặc hợp lệ. Chuỗi ban đầu mở đầu bằng dấu đóng nên không thể để nguyên, vì vậy cần đúng 1 lần.

### Giới hạn

- `n = s.length`
- `2 ≤ n ≤ 10⁶`
- `n` là số chẵn
- `s[i]` là `'['` hoặc `']'`
- Số dấu ngoặc mở `'['` bằng `n / 2` và số dấu ngoặc đóng `']'` bằng `n / 2`

### Cách nghĩ

- **Ngây thơ:** BFS trên mọi chuỗi có thể đạt được bằng các phép đổi chỗ. Số trạng thái bùng nổ theo cấp số mũ.
- **Câu hỏi mở khóa:** phần nào của chuỗi **đã ổn** và không cần đụng tới? Ghép ngoặc từ trái sang phải như dùng ngăn xếp: mỗi `]` gặp một `[` đang chờ thì ghép cặp và biến mất khỏi bài toán.
- Sau khi gạch bỏ mọi cặp đã ghép, phần còn lại luôn có dạng `]]]...[[[`: `m` dấu đóng "lạc" rồi `m` dấu mở "lạc". Bài toán gốc thu về bài toán trên đúng chuỗi này.
- Với `]]][[[`, đổi dấu `]` đầu tiên với dấu `[` cuối cùng tạo ra `[]][[]`: hai cặp mới ghép được ngay ở hai đầu, chỉ còn lại `][` ở giữa. Một lần đổi sửa được **hai** cặp. Không lần đổi nào sửa được nhiều hơn hai (mỗi lần chỉ động tới hai ký tự). Vậy đáp án là `ceil(m / 2)`.
- Không cần ngăn xếp thật: chỉ cần đếm số `[` đang chờ, vì mọi `[` đều như nhau.

### Kiến thức cần có trước

- Kiểm tra dãy ngoặc hợp lệ bằng ngăn xếp hoặc bộ đếm: [20. Valid Parentheses](#p0020).
- Tư duy "rút gọn phần đã đúng, chỉ xét phần còn sai".

### Ý tưởng và sơ đồ

Quá trình đếm trên `s = "]]][[["`:

```mermaid
flowchart LR
    A["']' : open = 0<br/>unmatched = 1"] --> B["']' : unmatched = 2"]
    B --> C["']' : unmatched = 3"]
    C --> D["'[' x3 : open = 3"]
    D --> R(["m = 3<br/>đáp án (3 + 1) / 2 = 2"])
```

Vì sao một lần đổi sửa được hai cặp:

```mermaid
flowchart TD
    S["Phần còn lại: ] ] ] [ [ ["] --> W["Đổi ] đầu tiên với [ cuối cùng"]
    W --> T["[ ] ] [ [ ]"]
    T --> P["Ghép được hai cặp mới:<br/>vị trí 0-1 và vị trí 4-5"]
    P --> L["Còn lại 1 cặp lạc: ] ["]
    L --> F(["Thêm 1 lần đổi: tổng 2"])
```

### Các bước giải

1. Đặt `open = 0`, `unmatched = 0`.
2. Duyệt từng ký tự: gặp `[` thì `open++`; gặp `]` thì nếu `open > 0` giảm `open`, ngược lại `unmatched++`.
3. Trả về `(unmatched + 1) / 2` (chia nguyên).

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ hai bộ đếm.

### Sau bài này bạn nên biết

- **Ghép ngoặc tham lam từ trái sang phải** luôn để lại dạng chuẩn `)))(((` (hay `]]][[[`); đó là "lõi" thực sự của mọi bài sửa ngoặc.
- Với ngoặc một loại, ngăn xếp có thể thay bằng **một bộ đếm**.
- Đếm "mỗi thao tác sửa được tối đa bao nhiêu" cho ra cả cận dưới lẫn cách đạt cận: một mẫu chứng minh tham lam rất hay gặp.
- Bẫy: đừng nhầm với bài **chèn** ngoặc ([921. Minimum Add to Make Parentheses Valid](#p0921)), ở đó mỗi ngoặc lạc tốn một thao tác, không chia đôi.

### Bài nâng cao gợi ý

- [921. Minimum Add to Make Parentheses Valid](#p0921): cùng cách đếm ngoặc lạc nhưng thao tác là chèn.
- [1541. Minimum Insertions to Balance a Parentheses String](04-xu-ly-chuoi.md#p1541): biến thể một `(` cần hai `)`, đếm phức tạp hơn.
- [32. Longest Valid Parentheses](#p0032): dãy ngoặc hợp lệ dài nhất, dùng ngăn xếp chỉ số hoặc quy hoạch động.
- [1249. Minimum Remove to Make Valid Parentheses](#p1249): xóa ít nhất để hợp lệ, cần nhớ vị trí ngoặc lạc.

### Bài liên quan (cùng tag)

- [678. Valid Parenthesis String](#p0678) (Bracket Sequences, Greedy, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](#p0921) (Bracket Sequences, Greedy, Stack, String)
- [1541. Minimum Insertions to Balance a Parentheses String](04-xu-ly-chuoi.md#p1541) (Bracket Sequences, Greedy, Stack, String)
- [2116. Check if a Parentheses String Can Be Valid](#p2116) (Bracket Sequences, Greedy, Stack, String)
- [20. Valid Parentheses](#p0020) (Bracket Sequences, Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Bracket Sequences, Stack, String)

---

## <a id="p2104"></a>2104. Sum of Subarray Ranges

**Độ khó:** Trung bình · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-subarray-ranges/) · [Lời giải 4 ngôn ngữ](../../medium/2104-sum-of-subarray-ranges/) · **[▶ Xem hoạt hình](../../medium/2104-sum-of-subarray-ranges/animation.html)**

### Bài toán hỏi gì

"Biên độ" của một mảng con là phần tử lớn nhất trừ phần tử nhỏ nhất. Tính tổng biên độ của tất cả các mảng con liên tiếp, khác rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subArrayRanges(nums: int[]) → int`

```text
nums = [1, 2, 3]
→ 4

nums = [1, 3, 3]
→ 4

nums = [4, -2, -3, 4, 1]
→ 59
```

### Giải thích ví dụ

Ba mảng con một phần tử có biên độ 0. Còn lại `[1, 2]` có biên độ 1, `[2, 3]` có biên độ 1 và `[1, 2, 3]` có biên độ `3 - 1 = 2`. Tổng là `1 + 1 + 2 = 4`.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `-10⁹ ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** cố định đầu trái `i`, mở rộng đầu phải `j` và cập nhật max, min dần: O(n²). Với n ≤ 1000 thì đã đủ qua, và đó là lời giải nên nghĩ ra đầu tiên.
- **Câu hỏi để đi xa hơn:** tổng của `(max − min)` bằng **(tổng các max) − (tổng các min)**. Hai tổng này tính độc lập được. Vậy câu hỏi trở thành: *mỗi phần tử là max của bao nhiêu mảng con?*
- **Đổi góc nhìn sang "đóng góp":** phần tử `nums[j]` là max của mọi mảng con bắt đầu sau phần tử lớn hơn gần nhất bên trái (`left`) và kết thúc trước phần tử lớn hơn gần nhất bên phải (`right`). Số mảng con đó là `(j − left) × (right − j)`, nên nó đóng góp `nums[j] × (j − left) × (right − j)`.
- "Phần tử lớn hơn gần nhất hai bên" là việc của **ngăn xếp đơn điệu**: khi một phần tử bị đẩy ra khỏi ngăn xếp, kẻ đẩy nó ra chính là biên phải, và phần tử nằm ngay dưới nó trong ngăn xếp là biên trái.
- **Bẫy giá trị bằng nhau:** với `[3, 3]`, mảng con `[3, 3]` có hai "max". Để không đếm hai lần, một phía dùng so sánh ngặt, phía kia không ngặt. Ở đây ta pop khi `top ≤ nums[i]` (với max), nên biên phải dừng ở phần tử **≥**, biên trái dừng ở phần tử **>**.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu để tìm "phần tử lớn hơn gần nhất", như trong [84. Largest Rectangle in Histogram](#p0084).
- Kỹ thuật đếm đóng góp: thay vì duyệt mọi mảng con, hỏi mỗi phần tử góp mặt bao nhiêu lần.
- Tổng có thể vượt 2^31: C# cần `long`.

### Ý tưởng và sơ đồ

Biên của phần tử `nums[j]` khi nó là max:

```mermaid
flowchart LR
    L["left: phần tử > nums[j]<br/>gần nhất bên trái"] --> J["nums[j] là max<br/>của mọi đoạn con trong (left, right)<br/>có chứa j"]
    J --> R["right: phần tử ≥ nums[j]<br/>gần nhất bên phải"]
    J --> F["đóng góp = nums[j] × (j − left) × (right − j)"]
```

Truy vết phần max với `nums = [3, 1, 2]` (chỉ số sentinel 3 đẩy hết ra):

```mermaid
flowchart TD
    A["i=0: stack [0]"] --> B["i=1: 3 > 1, push → [0, 1]"]
    B --> C["i=2: pop 1 (val 1), left=0, right=2<br/>+1×1×1 = 1 → stack [0, 2]"]
    C --> D["i=3 sentinel: pop 2 (val 2), left=0<br/>+2×2×1 = 4"]
    D --> E["pop 0 (val 3), left=-1<br/>+3×1×3 = 9"]
    E --> S(["Tổng max = 14"])
```

Làm tương tự cho phần min: sáu mảng con `[3]`, `[1]`, `[2]`, `[3,1]`, `[1,2]`, `[3,1,2]` có min lần lượt 3, 1, 2, 1, 1, 1, tổng 9. Đáp án `14 − 9 = 5`.

### Các bước giải

1. Viết hàm `sumOfExtremes(nums, useMax)` duyệt `i` từ 0 đến `n` (chỉ số `n` là sentinel).
2. Trong khi ngăn xếp không rỗng và (`i == n` hoặc đỉnh "thua" `nums[i]`): pop `j`, `left` là đỉnh mới (hoặc −1), cộng `nums[j] × (j − left) × (i − j)`.
3. Push `i`.
4. Trả về `sumOfExtremes(nums, max) − sumOfExtremes(nums, min)`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào và ra ngăn xếp một lần trong mỗi lượt.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- **Tách tổng:** tổng của hiệu bằng hiệu của tổng; hãy tách để mỗi phần dễ tính hơn.
- **Đếm đóng góp** với ngăn xếp đơn điệu là mẫu chung cho "tổng của max/min qua mọi mảng con".
- Luôn quyết định rõ phía nào ngặt, phía nào không, để xử lý giá trị trùng.
- Một chỉ số sentinel ở cuối giúp không phải viết thêm vòng lặp dọn ngăn xếp.

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](#p0907): một nửa của bài này, kèm lấy dư.
- [84. Largest Rectangle in Histogram](#p0084): cùng ngăn xếp đơn điệu tìm biên trái phải của mỗi cột.
- [1856. Maximum Subarray Min-Product](#p1856): biên của min kết hợp tổng tiền tố.
- [2281. Sum of Total Strength of Wizards](#p2281): đóng góp của min nhân với tổng mảng con, cần tổng tiền tố của tổng tiền tố.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p2116"></a>2116. Check if a Parentheses String Can Be Valid

**Độ khó:** Trung bình · **Tag:** String, Stack, Greedy, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/) · [Lời giải 4 ngôn ngữ](../../medium/2116-check-if-a-parentheses-string-can-be-valid/) · **[▶ Xem hoạt hình](../../medium/2116-check-if-a-parentheses-string-can-be-valid/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi ngoặc và một chuỗi `locked` cùng độ dài. Vị trí có `locked = 1` bị khoá, giữ nguyên ký tự; vị trí có `locked = 0` được tự do đổi thành `(` hoặc `)`. Hỏi có cách chọn nào cho các vị trí tự do để cả chuỗi thành một dãy ngoặc hợp lệ không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canBeValid(s: string, locked: string) → bool`

```text
s = "))()))", locked = "010100"
→ true

s = "()()", locked = "0000"
→ true

s = ")", locked = "0"
→ false
```

### Giải thích ví dụ

Vị trí 1 và 3 bị khoá, đều là `)`; các vị trí 0, 2, 4, 5 được tự chọn. Đặt `(` ở vị trí 0, 2, 4 và `)` ở vị trí 5 thì được `()()()`, một dãy ngoặc hợp lệ.

### Giới hạn

- `n = s.length = locked.length`
- `1 ≤ n ≤ 10⁵`
- `s[i]` là `'('` hoặc `')'`
- `locked[i]` là `'0'` hoặc `'1'`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách gán cho k ô tự do: 2^k khả năng, không khả thi khi k lên tới hàng chục nghìn.
- **Điều kiện cần hiển nhiên:** độ dài lẻ thì không bao giờ cân bằng.
- **Nhìn từ trái sang phải:** một `)` bị khoá cần một `(` nào đó **ở bên trái** để ghép. Nếu ở một tiền tố nào đó, số `)` bị khoá nhiều hơn số (`(` + ô tự do), thì dù chọn thế nào cũng có `)` không được ghép. Vậy: đếm số dư `bal` (ô tự do và `(` cộng 1, `)` khoá trừ 1), không được âm.
- **Nhìn từ phải sang trái** một cách đối xứng: mỗi `(` bị khoá cần một `)` ở bên phải. Đếm ngược với vai trò đảo lại.
- **Điểm mấu chốt:** hai điều kiện cần này cũng là **đủ** (khi độ dài chẵn). Trực giác: biến các ô tự do ở đầu thành `(` và ở cuối thành `)` theo đúng số lượng cần để tổng bằng 0; lượt trái bảo đảm tiền tố không âm ở phần đầu, lượt phải bảo đảm phần đuôi không làm số dư âm. Đây là dạng **tham lam với biên trên/biên dưới** quen thuộc của bài ngoặc có ký tự đại diện (giống [678. Valid Parenthesis String](#p0678)).

### Kiến thức cần có trước

- Kiểm tra dãy ngoặc hợp lệ bằng bộ đếm: [20. Valid Parentheses](#p0020) (bản một loại ngoặc chỉ cần đếm).
- Ý tưởng "tiền tố không được âm, tổng cuối bằng 0".
- Quét hai chiều (trái sang phải và phải sang trái).

### Ý tưởng và sơ đồ

Ví dụ `s = "))()))"`, `locked = "010100"` (ô tự do ở vị trí 0, 2, 4, 5):

```mermaid
flowchart LR
    A["vị trí: 0 1 2 3 4 5"] --> B["ký tự: ) ) ( ) ) )"]
    B --> C["khoá: 0 1 0 1 0 0"]
    C --> D["lượt trái: bal = 1, 0, 1, 0, 1, 2<br/>không âm"]
    C --> E["lượt phải (từ 5 về 0): bal = 1, 2, 3, 4, 5, 6<br/>không âm"]
    D --> R(["true, ví dụ (())()"])
    E --> R
```

Quy tắc cập nhật cho mỗi lượt:

```mermaid
flowchart TD
    X["Xét vị trí i"] --> F{"ô tự do?"}
    F -- "Có" --> P["bal + 1"]
    F -- "Không" --> G{"ký tự 'có lợi'?<br/>lượt trái: (<br/>lượt phải: )"}
    G -- "Có" --> P
    G -- "Không" --> M["bal - 1"]
    M --> N{"bal < 0?"}
    N -- "Có" --> NO(["false"])
    N -- "Không" --> NEXT["sang vị trí kế"]
    P --> NEXT
```

### Các bước giải

1. Nếu độ dài lẻ, trả về `false`.
2. Lượt trái sang phải: ô tự do hoặc `(` thì `bal++`, ngược lại `bal--`; nếu `bal < 0` trả về `false`.
3. Lượt phải sang trái: ô tự do hoặc `)` thì `bal++`, ngược lại `bal--`; nếu `bal < 0` trả về `false`.
4. Trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n): hai lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài ngoặc có "ký tự đại diện" thường giải bằng **hai lượt quét** hoặc **khoảng [min, max] số ngoặc mở**, không cần quay lui.
- Kiểm tra độ dài lẻ trước: nó loại ngay những trường hợp mà hai lượt quét có thể để lọt (ví dụ một ô tự do duy nhất).
- Hai điều kiện cần có thể cùng nhau thành điều kiện đủ; khi chứng minh, hãy thử xây dựng nghiệm tham lam.
- Đừng nhầm: ô tự do được tính là "có lợi" ở **cả hai** lượt, vì ta chưa quyết định nó là ngoặc nào.

### Bài nâng cao gợi ý

- [678. Valid Parenthesis String](#p0678): `*` có thể là `(`, `)` hoặc rỗng; dùng khoảng số ngoặc mở thấp nhất và cao nhất.
- [921. Minimum Add to Make Parentheses Valid](#p0921): đếm số ngoặc cần thêm, cùng bộ đếm số dư.
- [1963. Minimum Number of Swaps to Make the String Balanced](#p1963): tham lam trên số dư âm lớn nhất.
- [32. Longest Valid Parentheses](#p0032): đoạn ngoặc hợp lệ dài nhất, cũng có lời giải quét hai chiều.

### Bài liên quan (cùng tag)

- [678. Valid Parenthesis String](#p0678) (Bracket Sequences, Greedy, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](#p0921) (Bracket Sequences, Greedy, Stack, String)
- [1541. Minimum Insertions to Balance a Parentheses String](04-xu-ly-chuoi.md#p1541) (Bracket Sequences, Greedy, Stack, String)
- [1963. Minimum Number of Swaps to Make the String Balanced](#p1963) (Bracket Sequences, Greedy, Stack, String)
- [20. Valid Parentheses](#p0020) (Bracket Sequences, Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Bracket Sequences, Stack, String)

---

## <a id="p2197"></a>2197. Replace Non-Coprime Numbers in Array

**Độ khó:** Khó · **Tag:** Array, Math, Stack, Number Theory, Least Common Multiple, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/replace-non-coprime-numbers-in-array/) · [Lời giải 4 ngôn ngữ](../../hard/2197-replace-non-coprime-numbers-in-array/) · **[▶ Xem hoạt hình](../../hard/2197-replace-non-coprime-numbers-in-array/animation.html)**

### Bài toán hỏi gì

Liên tục chọn hai số kề nhau có ước chung lớn hơn 1 và thay cặp đó bằng bội chung nhỏ nhất của chúng, cho tới khi mọi cặp kề nhau đều nguyên tố cùng nhau. Trả về mảng cuối cùng (kết quả không phụ thuộc thứ tự gộp).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `replaceNonCoprimes(nums: int[]) → int[]`

```text
nums = [6, 4, 3, 2, 7, 6, 2]
→ [12, 7, 6]

nums = [2, 2, 1, 1, 3, 3, 3]
→ [2, 1, 1, 3]

nums = [5]
→ [5]
```

### Giải thích ví dụ

Gộp `6` và `4` thành bội chung nhỏ nhất 12; 12 gộp với `3` vẫn là 12, gộp tiếp với `2` vẫn là 12. Ở cuối mảng, `6` và `2` gộp thành 6. Còn `[12, 7, 6]`: 7 nguyên tố cùng nhau với cả hai số bên cạnh nên dừng.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- Dữ liệu được tạo sao cho các giá trị trong mảng cuối cùng không vượt quá `10⁸`

### Cách nghĩ

- **Ngây thơ:** quét mảng, gặp cặp không nguyên tố cùng nhau thì gộp, rồi quét lại từ đầu. Mỗi lần gộp có thể phải quét lại cả mảng: O(n²) lần gọi gcd.
- **Quan sát:** sau khi gộp, giá trị mới **lớn hơn** và có thể "dính" với phần tử bên trái nó. Ảnh hưởng chỉ lan ngược về phía trái, từng bước một, giống hệt bài xoá cặp ký tự kề nhau trùng nhau.
- Đó là dấu hiệu của **ngăn xếp**: giữ phần đã xử lý trên ngăn xếp sao cho các phần tử kề nhau trong ngăn xếp luôn nguyên tố cùng nhau. Số mới `x` đến: so với đỉnh; nếu có ước chung thì lấy đỉnh ra, `x = lcm(đỉnh, x)`, và so tiếp với đỉnh mới. Khi không gộp được nữa thì đẩy `x` vào.
- Mỗi phần tử vào ngăn xếp một lần và ra nhiều nhất một lần, nên tổng số thao tác là tuyến tính (nhân với chi phí gcd).
- **Tính lcm an toàn:** `lcm(a, b) = a / gcd(a, b) * b`, chia trước rồi mới nhân để giá trị trung gian nhỏ. Đề đảm bảo kết quả cuối vừa 32 bit; trong C# dùng `long` cho trung gian cho chắc.

### Kiến thức cần có trước

- Thuật toán Euclid tính `gcd`, và công thức `lcm = a / gcd · b`.
- Mẫu ngăn xếp "gộp với đỉnh cho tới khi ổn định", như [1047. Remove All Adjacent Duplicates In String](#p1047) hay [735. Asteroid Collision](#p0735).

### Ý tưởng và sơ đồ

Ví dụ `nums = [6, 4, 3, 2, 7, 6, 2]`:

```mermaid
flowchart TD
    A["6 vào: ngăn xếp [6]"] --> B["4: gcd(6,4)=2, gộp → 12<br/>ngăn xếp [12]"]
    B --> C["3: gcd(12,3)=3, gộp → 12<br/>[12]"]
    C --> D["2: gcd(12,2)=2, gộp → 12<br/>[12]"]
    D --> E["7: gcd(12,7)=1, đẩy vào<br/>[12, 7]"]
    E --> F["6: gcd(7,6)=1, đẩy vào<br/>[12, 7, 6]"]
    F --> G["2: gcd(6,2)=2, gộp → 6<br/>gcd(7,6)=1, dừng: [12, 7, 6]"]
    G --> R(["Kết quả [12, 7, 6]"])
```

Vòng xử lý cho mỗi số mới:

```mermaid
flowchart TD
    X["Số mới x"] --> Q{"Ngăn xếp rỗng?"}
    Q -- "Có" --> P["Đẩy x vào"]
    Q -- "Không" --> G{"g = gcd(đỉnh, x) > 1?"}
    G -- "Không" --> P
    G -- "Có" --> M["Lấy đỉnh ra<br/>x = đỉnh / g * x"]
    M --> Q
```

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Với mỗi `x` trong `nums`: khi ngăn xếp khác rỗng và `g = gcd(đỉnh, x) > 1`, lấy đỉnh ra và đặt `x = đỉnh / g * x`.
3. Đẩy `x` vào ngăn xếp.
4. Trả về ngăn xếp từ đáy lên đỉnh.

### Độ phức tạp

- **Thời gian:** O(n log V): mỗi phần tử vào và ra ngăn xếp nhiều nhất một lần, mỗi lần gộp tốn một phép gcd trên giá trị tới V.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Khi một thao tác gộp chỉ ảnh hưởng **lùi về bên trái từng bước**, ngăn xếp biến O(n²) thành gần tuyến tính.
- Bất biến của ngăn xếp (ở đây: các phần tử kề nhau nguyên tố cùng nhau) là chìa khoá để lập luận tính đúng.
- Tính lcm theo kiểu **chia trước, nhân sau** để tránh tràn số.
- Số 1 nguyên tố cùng nhau với mọi số nên không bao giờ bị gộp, kể cả `[1, 1, 1]`.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](#p1047): phiên bản đơn giản nhất của mẫu "gộp với đỉnh".
- [1209. Remove All Adjacent Duplicates in String II](#p1209): ngăn xếp lưu thêm số lần lặp.
- [735. Asteroid Collision](#p0735): phần tử mới va chạm liên tiếp với đỉnh ngăn xếp.
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914): luyện thêm gcd trên một tập số.

### Bài liên quan (cùng tag)

- [3378. Count Connected Components in LCM Graph](05-toan-va-bit.md#p3378) (Array, Greatest Common Divisor, Least Common Multiple, Math, Number Theory)
- [858. Mirror Reflection](05-toan-va-bit.md#p0858) (Greatest Common Divisor, Least Common Multiple, Math, Number Theory)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Greatest Common Divisor, Math, Number Theory)
- [1201. Ugly Number III](05-toan-va-bit.md#p1201) (Greatest Common Divisor, Least Common Multiple, Math, Number Theory)
- [1250. Check If It Is a Good Array](05-toan-va-bit.md#p1250) (Array, Greatest Common Divisor, Math, Number Theory)
- [1819. Number of Different Subsequences GCDs](05-toan-va-bit.md#p1819) (Array, Greatest Common Divisor, Math, Number Theory)

---

## <a id="p2211"></a>2211. Count Collisions on a Road

**Độ khó:** Trung bình · **Tag:** String, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/count-collisions-on-a-road/) · [Lời giải 4 ngôn ngữ](../../medium/2211-count-collisions-on-a-road/) · **[▶ Xem hoạt hình](../../medium/2211-count-collisions-on-a-road/animation.html)**

### Bài toán hỏi gì

Các xe trên một đường thẳng, mỗi xe đi sang trái (`L`), sang phải (`R`) hoặc đứng yên (`S`), cùng tốc độ. Hai xe chạy ngược chiều đâm nhau được 2 điểm, một xe chạy đâm vào xe đứng yên được 1 điểm, và xe đã va chạm thì dừng tại chỗ. Tính tổng điểm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countCollisions(directions: string) → int`

```text
directions = "RLRSLL"
→ 5

directions = "LLRR"
→ 0

directions = "S"
→ 0
```

### Giải thích ví dụ

Xe 0 (`R`) và xe 1 (`L`) đâm nhau được 2 điểm. Xe 2 (`R`) đâm vào xe 3 đang đứng yên được 1 điểm. Xe 4 và xe 5 cùng chạy sang trái, lần lượt đâm vào đám xe đã dừng, mỗi xe thêm 1 điểm. Tổng là `2 + 1 + 1 + 1 = 5`.

### Giới hạn

- `1 ≤ directions.length ≤ 10⁵`
- `directions[i]` là `'L'`, `'R'` hoặc `'S'`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng thời điểm, hoặc dùng ngăn xếp như bài va chạm thiên thạch. Làm được, nhưng phải xử lý nhiều trường hợp.
- **Đổi câu hỏi:** thay vì theo dõi *các vụ va chạm*, hãy hỏi *mỗi xe góp bao nhiêu điểm*. Va chạm hai xe chạy được 2 = mỗi xe chạy 1 điểm; xe chạy đâm xe đứng được 1 = xe chạy 1 điểm. Và sau va chạm đầu tiên xe dừng hẳn, không góp thêm. Vậy **tổng điểm = số xe đang chạy mà sẽ va chạm**.
- **Xe nào thoát được?** Chỉ có các xe `L` ở **đầu** dãy (bên trái không còn ai) và các xe `R` ở **cuối** dãy (bên phải không còn ai).
- **Mọi xe chạy khác đều va chạm:** một xe `L` không thuộc khối đầu thì phía trái nó có một xe `S` hoặc `R`. Xe `S` đứng yên chờ sẵn; xe `R` thì hoặc đâm vào xe `L` này, hoặc va chạm thứ khác và dừng lại trước. Dù thế nào xe `L` cũng gặp một vật đứng yên. Lý luận đối xứng cho xe `R`.
- Kết quả: cắt bỏ `L` ở đầu và `R` ở cuối, rồi đếm các ký tự khác `S`.

### Kiến thức cần có trước

- Duyệt chuỗi bằng hai con trỏ từ hai đầu.
- Tư duy "đóng góp của từng phần tử" thay cho mô phỏng sự kiện.

### Ý tưởng và sơ đồ

Ví dụ `directions = "RLRSLL"`:

```mermaid
flowchart LR
    A["RLRSLL"] -- "không có L ở đầu<br/>không có R ở cuối" --> B["Giữ nguyên RLRSLL"]
    B --> C["Đếm ký tự khác S:<br/>R, L, R, L, L = 5"]
    C --> R(["Đáp án 5"])
```

Kiểm tra bằng mô phỏng: `R` và `L` đầu đâm nhau (2), `R` thứ hai đâm `S` (1), hai xe `L` cuối lần lượt đâm vào khối đã dừng (1 + 1). Tổng 5.

Ví dụ có xe thoát, `"LRSRL"`:

```mermaid
flowchart TD
    S0["LRSRL"] --> S1["Bỏ L ở đầu: RSRL"]
    S1 --> S2["Không có R ở cuối"]
    S2 --> S3["Ký tự khác S: R, R, L = 3"]
    S3 --> R(["Đáp án 3"])
```

### Các bước giải

1. Tăng `lo` khi `directions[lo] == 'L'`.
2. Giảm `hi` khi `directions[hi] == 'R'` (và `hi ≥ lo`).
3. Đếm các ký tự khác `'S'` trong `directions[lo..hi]` và trả về.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm **đóng góp của từng phần tử** thường đơn giản hơn nhiều so với mô phỏng sự kiện.
- Hỏi "phần tử nào **không** tham gia" đôi khi dễ trả lời hơn "phần tử nào tham gia".
- Bài va chạm trên đường thẳng thường có lời giải ngăn xếp; nếu chỉ cần con số tổng, hãy tìm một bất biến gọn hơn.

### Bài nâng cao gợi ý

- [735. Asteroid Collision](#p0735): va chạm có kích thước, cần ngăn xếp để biết ai sống sót.
- [853. Car Fleet](#p0853): các xe đuổi kịp nhau và gộp thành đoàn, sắp xếp theo vị trí.
- [1503. Last Moment Before All Ants Fall Out of a Plank](05-toan-va-bit.md#p1503): mẹo "va chạm rồi quay đầu cũng như đi xuyên qua nhau".
- [838. Push Dominoes](04-xu-ly-chuoi.md#p0838): lực đẩy hai chiều trên một hàng, xử lý từng đoạn giữa các quân đã đẩy.

### Bài liên quan (cùng tag)

- [844. Backspace String Compare](02-hai-con-tro.md#p0844) (Simulation, Stack, String)
- [1910. Remove All Occurrences of a Substring](#p1910) (Simulation, Stack, String)
- [2296. Design a Text Editor](15-thiet-ke-cau-truc-du-lieu.md#p2296) (Simulation, Stack, String)
- [2390. Removing Stars From a String](04-xu-ly-chuoi.md#p2390) (Simulation, Stack, String)
- [2696. Minimum String Length After Removing Substrings](#p2696) (Simulation, Stack, String)
- [3174. Clear Digits](01-mang-va-bang-bam.md#p3174) (Simulation, Stack, String)

---

## <a id="p2281"></a>2281. Sum of Total Strength of Wizards

**Độ khó:** Khó · **Tag:** Array, Stack, Monotonic Stack, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-total-strength-of-wizards/) · [Lời giải 4 ngôn ngữ](../../hard/2281-sum-of-total-strength-of-wizards/) · **[▶ Xem hoạt hình](../../hard/2281-sum-of-total-strength-of-wizards/animation.html)**

### Bài toán hỏi gì

Với mọi mảng con liên tiếp của một mảng số dương, lấy phần tử nhỏ nhất nhân với tổng của mảng con đó; cộng tất cả các tích này lại và trả về kết quả theo modulo `10^9 + 7`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `totalStrength(strength: int[]) → int`

```text
strength = [1, 3, 1, 2]
→ 44

strength = [5, 4, 6]
→ 213

strength = [7]
→ 49
```

### Giải thích ví dụ

Ở ví dụ thứ hai, ba mảng con một phần tử cho `5 × 5 + 4 × 4 + 6 × 6 = 77`. Mảng `[5, 4]` cho `4 × 9 = 36`, `[4, 6]` cho `4 × 10 = 40`, cả mảng cho `4 × 15 = 60`. Tổng là `77 + 36 + 40 + 60 = 213`.

### Giới hạn

- `1 ≤ strength.length ≤ 10⁵`
- `1 ≤ strength[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi cặp `(a, b)`, duy trì min và tổng khi mở rộng `b`: O(n²). Với n tới 10^5 là quá chậm.
- **Đổi góc nhìn:** thay vì hỏi "mảng con này có min là gì", hãy hỏi ngược lại: **"phần tử `i` là min của những mảng con nào?"**. Đây là mẫu "đóng góp" (contribution technique) quen thuộc từ bài tổng các min của mảng con.
- Gọi `l` là chỉ số gần nhất bên trái có giá trị **nhỏ hơn hẳn**, `r` là chỉ số gần nhất bên phải có giá trị **nhỏ hơn hoặc bằng**. Khi đó `strength[i]` là min của đúng các mảng con `[a, b]` với `l < a <= i <= b < r`. Sự lệch nhau "nhỏ hơn hẳn / nhỏ hơn hoặc bằng" đảm bảo mảng con có nhiều min bằng nhau chỉ được tính một lần (cho min nằm bên phải nhất). Cả `l` và `r` tìm được bằng **ngăn xếp đơn điệu** trong một lượt.
- Khác với bài tổng các min, ở đây mỗi mảng con còn nhân với **tổng** của nó, nên cần tổng của tất cả các tổng mảng con trong vùng `(l, r)` chứa `i`. Dùng tổng tiền tố `pre[k] = strength[0] + ... + strength[k-1]`: tổng mảng con `[a, b]` là `pre[b+1] - pre[a]`.
- Cộng trên mọi cặp `(a, b)`: mỗi `pre[b+1]` xuất hiện với `i - l` lựa chọn của `a`, mỗi `pre[a]` xuất hiện với `r - i` lựa chọn của `b`. Vậy
  `tổng = (i - l) · Σ pre[i+1..r] - (r - i) · Σ pre[l+1..i]`.
- Hai tổng bên phải là tổng một đoạn của mảng `pre`, nên lại dùng **tổng tiền tố lần hai** `pp[k] = pre[0] + ... + pre[k-1]` để trả lời O(1). Đây là điểm mấu chốt của bài: tiền tố của tiền tố.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu để tìm phần tử nhỏ hơn gần nhất hai phía, như [84. Largest Rectangle in Histogram](#p0084).
- Kỹ thuật đóng góp: [907. Sum of Subarray Minimums](#p0907).
- Tổng tiền tố và số học modulo (xử lý số âm khi trừ).

### Ý tưởng và sơ đồ

Phạm vi mà phần tử `i` làm min, và cách các tổng mảng con được gom lại:

```mermaid
flowchart LR
    L["l: nhỏ hơn hẳn<br/>(biên trái, không tính)"] --> A["a chạy trong (l, i]<br/>i - l lựa chọn"]
    A --> I["i: phần tử min"]
    I --> B["b chạy trong [i, r)<br/>r - i lựa chọn"]
    B --> R["r: nhỏ hơn hoặc bằng<br/>(biên phải, không tính)"]
```

Ví dụ `strength = [1, 3, 1, 2]`, xét `i = 2` (giá trị 1): `l = -1` (không có gì nhỏ hơn hẳn bên trái), `r = 4`. Phần tử 1 ở chỉ số 0 bằng nó, nên mảng con chứa cả hai số 1 được tính cho chỉ số 2; còn ở chỉ số 0 thì `r = 2`, chỉ được các mảng con `[0..0]`, `[0..1]`.

```mermaid
flowchart TD
    P["pre = [0, 1, 4, 5, 7]"] --> Q["pp = [0, 0, 1, 5, 10, 17]"]
    Q --> C["i = 2, l = -1, r = 4<br/>(i - l) = 3, (r - i) = 2"]
    C --> S1["Σ pre[3..4] = pp[5] - pp[3] = 12"]
    C --> S2["Σ pre[0..2] = pp[3] - pp[0] = 5"]
    S1 --> T["3·12 - 2·5 = 26<br/>đóng góp = 1 · 26"]
    S2 --> T
```

Kiểm tra: các mảng con nhận chỉ số 2 làm min là `[0..2], [0..3], [1..2], [1..3], [2..2], [2..3]` với tổng 5 + 7 + 4 + 6 + 1 + 3 = 26. Khớp.

### Các bước giải

1. Dùng ngăn xếp đơn điệu: `left[i]` = chỉ số trước gần nhất có giá trị nhỏ hơn hẳn (hoặc -1), `right[i]` = chỉ số sau gần nhất có giá trị nhỏ hơn hoặc bằng (hoặc n).
2. Tính `pre` (độ dài n+1) và `pp` (độ dài n+2), đều lấy modulo M.
3. Với mỗi `i`, cộng `strength[i] · ((i - l)·(pp[r+1] - pp[i+1]) - (r - i)·(pp[i+1] - pp[l+1]))` vào kết quả, lấy modulo và đưa về số không âm.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào và ra ngăn xếp một lần, cộng vài lượt tuyến tính.
- **Bộ nhớ:** O(n) cho các biên và hai mảng tiền tố.

### Sau bài này bạn nên biết

- Mẫu **"mỗi phần tử là min của bao nhiêu mảng con"** biến bài O(n²) thành O(n) với ngăn xếp đơn điệu.
- Xử lý **phần tử bằng nhau** bằng cách dùng "nhỏ hơn hẳn" một bên và "nhỏ hơn hoặc bằng" bên kia, tránh đếm trùng.
- **Tiền tố của tiền tố** cho phép cộng tổng của rất nhiều đoạn con trong O(1).
- Số học modulo: sau phép trừ phải cộng lại M; trong JS tích hai số dưới 10^9 + 7 vượt 2^53 nên phải dùng `BigInt`, trong C# dùng `long`.

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](#p0907): phiên bản đơn giản hơn, chỉ cộng các min; nên làm trước bài này.
- [2104. Sum of Subarray Ranges](#p2104): áp dụng kỹ thuật đóng góp cho cả max và min.
- [1856. Maximum Subarray Min-Product](#p1856): min nhân tổng nhưng tìm giá trị lớn nhất thay vì cộng tất cả.
- [84. Largest Rectangle in Histogram](#p0084): Largest Rectangle in Histogram, nền tảng của ngăn xếp đơn điệu tìm biên hai phía.

### Bài liên quan (cùng tag)

- [1124. Longest Well-Performing Interval](18-mang-cong-don-va-cay-fenwick.md#p1124) (Array, Monotonic Stack, Prefix Sum, Stack)
- [1856. Maximum Subarray Min-Product](#p1856) (Array, Monotonic Stack, Prefix Sum, Stack)
- [2945. Find Maximum Non-decreasing Array Length](#p2945) (Array, Monotonic Stack, Prefix Sum, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)

---

## <a id="p2289"></a>2289. Steps to Make Array Non-decreasing

**Độ khó:** Trung bình · **Tag:** Array, Linked List, Dynamic Programming, Stack, Monotonic Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/steps-to-make-array-non-decreasing/) · [Lời giải 4 ngôn ngữ](../../medium/2289-steps-to-make-array-non-decreasing/) · **[▶ Xem hoạt hình](../../medium/2289-steps-to-make-array-non-decreasing/animation.html)**

### Bài toán hỏi gì

Mỗi bước, **đồng thời** xoá mọi phần tử nhỏ hơn hẳn phần tử đứng ngay bên trái nó. Hỏi cần bao nhiêu bước thì mảng thôi thay đổi (tức đã không giảm).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `totalSteps(nums: int[]) → int`

```text
nums = [5, 3, 4, 4, 7, 3, 6, 11, 8, 5, 11]
→ 3

nums = [4, 5, 7, 7, 13]
→ 0

nums = [1]
→ 0
```

### Giải thích ví dụ

Bước 1 xoá hai số `3`, số `8` và số `5` đứng sau nó, còn `[5, 4, 4, 7, 6, 11, 11]`. Bước 2 xoá số `4` đầu và số `6`, còn `[5, 4, 7, 11, 11]`. Bước 3 xoá nốt số `4`, còn `[5, 7, 11, 11]`, đã không giảm.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng bước. Mỗi bước O(n), nhưng có thể cần tới gần n bước (ví dụ `[10, 1, 2, 3, ..., n]` mỗi bước chỉ xoá được một phần tử), nên tổng O(n²).
- **Đổi góc nhìn:** thay vì hỏi "sau mỗi bước mảng ra sao", hãy hỏi cho **từng phần tử**: *nó bị xoá ở bước thứ mấy?* (0 nếu không bao giờ bị xoá). Đáp án là giá trị lớn nhất trong các con số đó.
- **Ai xoá `x`?** Chính là phần tử **lớn hơn `x` gần nhất bên trái**. Những phần tử nằm giữa hai số này đều `≤ x`, nên chừng nào còn một trong số chúng đứng ngay trái `x`, `x` vẫn an toàn. Khi kẻ cuối cùng trong số đó biến mất, `x` kề sát số lớn hơn và bị xoá ngay bước sau. Vậy:
  `bước(x) = 1 + max(bước của các phần tử nằm giữa)`, với max của tập rỗng là 0; và `bước(x) = 0` nếu bên trái không có số nào lớn hơn.
- "Phần tử lớn hơn gần nhất bên trái" là dấu hiệu của **ngăn xếp đơn điệu giảm**. Điều tuyệt vời là khi `x` đến, những phần tử bị lấy ra khỏi ngăn xếp (các giá trị `≤ x`) chính là những phần tử "nằm giữa" còn có ý nghĩa, nên ta lấy max bước của chúng ngay lúc lấy ra. Phần tử nằm giữa nhưng đã bị lấy ra trước đó thì bước của nó đã được "gộp" vào một phần tử vẫn còn trên ngăn xếp.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu để tìm phần tử lớn hơn gần nhất, như [739. Daily Temperatures](#p0739) hay [503. Next Greater Element II](#p0503).
- Ý tưởng quy hoạch động: giá trị của một phần tử tính từ giá trị của các phần tử trước nó.

### Ý tưởng và sơ đồ

Ngăn xếp lưu cặp `(giá trị, bước bị xoá)`, giá trị giảm dần từ đáy lên đỉnh. Vòng xử lý cho mỗi số mới:

```mermaid
flowchart TD
    X["Số mới x, steps = 0"] --> Q{"Đỉnh ngăn xếp ≤ x?"}
    Q -- "Có" --> P["Lấy đỉnh ra<br/>steps = max(steps, bước của đỉnh)"]
    P --> Q
    Q -- "Không, hoặc rỗng" --> E{"Ngăn xếp rỗng?"}
    E -- "Có" --> Z["steps = 0 (x không bao giờ bị xoá)"]
    E -- "Không" --> O["steps = steps + 1"]
    Z --> PUSH["Đẩy (x, steps); cập nhật đáp án"]
    O --> PUSH
```

Dò trên `[5, 3, 4, 4, 7, 3, 6, 11, 8, 5, 11]` (cặp `giá trị:bước`):

```mermaid
flowchart LR
    A["5 → 5:0"] --> B["3 → 3:1"]
    B --> C["4: lấy 3:1<br/>→ 4:2"]
    C --> D["4: lấy 4:2<br/>→ 4:3"]
    D --> E["7: lấy hết<br/>→ 7:0"]
    E --> F["3 → 3:1"]
    F --> G["6: lấy 3:1<br/>→ 6:2"]
    G --> H["11: lấy hết<br/>→ 11:0"]
    H --> I["8 → 8:1, 5 → 5:1<br/>11 → 11:0"]
    I --> R(["max = 3"])
```

Kiểm tra bằng mô phỏng: bước 1 xoá `3, 3, 8, 5`; bước 2 xoá số `4` đầu và `6`; bước 3 xoá số `4` thứ hai. Đúng 3 bước, và đúng số `4` thứ hai mang nhãn 3.

### Các bước giải

1. Tạo ngăn xếp rỗng các cặp `(giá trị, bước)`; `answer = 0`.
2. Với mỗi `x`: `steps = 0`; khi đỉnh có giá trị `≤ x`, lấy ra và `steps = max(steps, bước của nó)`.
3. Nếu ngăn xếp rỗng thì `steps = 0`, ngược lại `steps += 1`.
4. `answer = max(answer, steps)`; đẩy `(x, steps)`.
5. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi phần tử được đẩy vào và lấy ra nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Bài "mô phỏng nhiều vòng đồng thời" thường giải được bằng cách tính **thời điểm** mỗi phần tử bị ảnh hưởng, rồi lấy max.
- Ngăn xếp đơn điệu không chỉ tìm "phần tử lớn hơn gần nhất" mà còn **gom thông tin** (ở đây là max bước) của các phần tử bị lấy ra.
- Chú ý dấu so sánh: lấy ra khi `≤ x` (số bằng nhau không xoá nhau), còn số lớn hơn hẳn mới xoá được `x`.
- Kiểm tra lời giải bằng mô phỏng ngây thơ trên mảng ngẫu nhiên nhỏ là cách tốt để bắt lỗi ở dạng bài này.

### Bài nâng cao gợi ý

- [739. Daily Temperatures](#p0739): nền tảng của ngăn xếp đơn điệu.
- [1944. Number of Visible People in a Queue](#p1944): vừa lấy ra vừa đếm thông tin từ các phần tử bị lấy ra.
- [2211. Count Collisions on a Road](#p2211): một bài "mô phỏng đồng thời" khác có thể quy về quan sát đơn giản.
- [1673. Find the Most Competitive Subsequence](#p1673): ngăn xếp đơn điệu với quyết định xoá phần tử.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [907. Sum of Subarray Minimums](#p0907) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [975. Odd Even Jump](10-quy-hoach-dong.md#p0975) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [1019. Next Greater Node In Linked List](#p1019) (Array, Linked List, Monotonic Stack, Stack)
- [1130. Minimum Cost Tree From Leaf Values](#p1130) (Array, Dynamic Programming, Monotonic Stack, Stack)

---

## <a id="p2334"></a>2334. Subarray With Elements Greater Than Varying Threshold

**Độ khó:** Khó · **Tag:** Array, Stack, Union-Find, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/) · [Lời giải 4 ngôn ngữ](../../hard/2334-subarray-with-elements-greater-than-varying-threshold/) · **[▶ Xem hoạt hình](../../hard/2334-subarray-with-elements-greater-than-varying-threshold/animation.html)**

### Bài toán hỏi gì

Tìm độ dài `k` của một mảng con bất kỳ mà **mọi** phần tử đều lớn hơn `threshold / k`; nếu không có thì trả về −1. Có nhiều đáp án thì trả về đáp án nào cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validSubarraySize(nums: int[], threshold: int) → int`

```text
nums = [1, 3, 4, 3, 1], threshold = 6
→ 3

nums = [6, 5, 6, 5, 8], threshold = 7
→ 1

nums = [1], threshold = 1
→ -1
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Mảng con `[3, 4, 3]` có độ dài 3, và `6 / 3 = 2`. Cả ba phần tử đều lớn hơn 2 nên `k = 3` hợp lệ.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i], threshold ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi mảng con, tính min, kiểm tra: O(n²) với n tới 10⁵. Quá chậm.
- **Rút gọn điều kiện:** "mọi phần tử > threshold / k" tương đương "**phần tử nhỏ nhất** > threshold / k", tức `min · k > threshold`. Chỉ min và độ dài quan trọng.
- **Quan sát đơn điệu:** với cùng một giá trị min, mảng con **càng dài** thì ngưỡng `threshold / k` càng thấp, càng dễ thỏa. Vậy với mỗi phần tử `nums[i]` đóng vai min, chỉ cần xét cửa sổ **rộng nhất** mà nó vẫn là min.
- Cửa sổ rộng nhất đó trải từ sau phần tử nhỏ hơn gần nhất bên trái đến trước phần tử nhỏ hơn gần nhất bên phải. Tìm "phần tử nhỏ hơn gần nhất" cho mọi vị trí là việc của **ngăn xếp đơn điệu**, O(n) tổng cộng. Đây đúng là khung của [84. Largest Rectangle in Histogram](#p0084).
- **Vì sao đủ?** Mọi mảng con hợp lệ có một min tại vị trí `i`, và cửa sổ rộng nhất của `i` chứa nó, cùng min, dài hơn hoặc bằng, nên cũng hợp lệ. Vậy nếu không cửa sổ rộng nhất nào thỏa thì không có đáp án.
- So sánh bằng phép nhân `nums[i] · k > threshold` để tránh chia số thực.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu tìm phần tử nhỏ hơn gần nhất, như [84. Largest Rectangle in Histogram](#p0084) hay [739. Daily Temperatures](#p0739).
- Mẫu "mỗi phần tử làm min trên cửa sổ rộng nhất của nó": [907. Sum of Subarray Minimums](#p0907).
- Chuyển bất đẳng thức có phép chia sang phép nhân.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, 4, 3, 1]`, `threshold = 6`:

```mermaid
flowchart TD
    I0["i = 0, giá trị 1: cửa sổ cả mảng, k = 5<br/>1 · 5 = 5 ≤ 6, không được"] --> I1["i = 1, giá trị 3: cửa sổ [3, 4, 3], k = 3<br/>3 · 3 = 9 > 6"]
    I1 --> R(["Trả về 3"])
```

Ngăn xếp tăng dần xác định biên của mỗi phần tử:

```mermaid
flowchart TD
    S["Xét chỉ số i"] --> Q{"Đỉnh ngăn xếp có giá trị > nums[i]?"}
    Q -- "Có" --> P["Lấy đỉnh ra: biên phải của nó là i"] --> Q
    Q -- "Không" --> L["Biên trái của i = đỉnh hiện tại (hoặc −1)"]
    L --> PU["Đẩy i vào ngăn xếp"]
```

Phần tử còn lại trong ngăn xếp khi kết thúc có biên phải là `n`.

### Các bước giải

1. Duyệt mảng với ngăn xếp chỉ số tăng dần theo giá trị; tính `left[i]` (gần nhất bên trái không lớn hơn, hoặc −1) và `right[i]` (gần nhất bên phải nhỏ hơn ngặt, hoặc `n`).
2. Với mỗi `i`: `k = right[i] − left[i] − 1`; nếu `nums[i] · k > threshold` thì trả về `k`.
3. Không có `i` nào thỏa: trả về −1.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số được đẩy vào và lấy ra tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp và hai mảng biên.

### Sau bài này bạn nên biết

- Điều kiện "mọi phần tử của mảng con" thường quy về **min** (hoặc max) của mảng con.
- Mẫu kinh điển: **liệt kê theo phần tử làm min**, mỗi phần tử một cửa sổ rộng nhất, tìm bằng ngăn xếp đơn điệu.
- Xử lý giá trị bằng nhau: một phía dừng ở phần tử bằng, phía kia dừng ở phần tử nhỏ hơn ngặt. Ở bài này chỉ cần không bỏ sót; phần tử bằng bên trái sẽ có cửa sổ đầy đủ.
- Tràn số: `nums[i] · k` tới khoảng 10¹⁴, cần `long` trong C#.
- Bài cho phép nhiều đáp án: trả về đáp án đầu tiên tìm được là đủ.

### Bài nâng cao gợi ý

- [84. Largest Rectangle in Histogram](#p0084): diện tích hình chữ nhật lớn nhất, cùng khung "chiều cao làm min, cửa sổ rộng nhất".
- [1856. Maximum Subarray Min-Product](#p1856): min nhân tổng mảng con, kết hợp ngăn xếp đơn điệu với tổng tiền tố.
- [907. Sum of Subarray Minimums](#p0907): đếm số mảng con nhận mỗi phần tử làm min, phải xử lý giá trị bằng nhau thật cẩn thận.
- [2104. Sum of Subarray Ranges](#p2104): áp dụng cùng kỹ thuật cho cả min và max.

### Bài liên quan (cùng tag)

- [2617. Minimum Number of Visited Cells in a Grid](14-do-thi-bfs-dfs.md#p2617) (Array, Monotonic Stack, Stack, Union-Find)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)

---

## <a id="p2375"></a>2375. Construct Smallest Number From DI String

**Độ khó:** Trung bình · **Tag:** String, Backtracking, Stack, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-smallest-number-from-di-string/) · [Lời giải 4 ngôn ngữ](../../medium/2375-construct-smallest-number-from-di-string/) · **[▶ Xem hoạt hình](../../medium/2375-construct-smallest-number-from-di-string/animation.html)**

### Bài toán hỏi gì

Một chuỗi gồm `I` (chữ số kế tiếp lớn hơn) và `D` (chữ số kế tiếp nhỏ hơn) độ dài `n` mô tả `n + 1` chữ số. Dùng mỗi chữ số từ 1 tới 9 nhiều nhất một lần, hãy tạo số nhỏ nhất khớp với mẫu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestNumber(pattern: string) → string`

```text
pattern = "IIIDIDDD"
→ "123549876"

pattern = "DDD"
→ "4321"

pattern = "I"
→ "12"
```

### Giải thích ví dụ

Số `123549876` khớp mẫu: `1 < 2 < 3 < 5` ứng với `III`, `5 > 4` ứng với `D`, `4 < 9` ứng với `I`, và `9 > 8 > 7 > 6` ứng với `DDD`. Chữ số thứ tư không thể là 4: khi đó chữ số nhỏ hơn đứng sau phải là 1, 2 hoặc 3, mà cả ba đã dùng ở đầu.

### Giới hạn

- `1 ≤ pattern.length ≤ 8`
- `pattern` chỉ gồm các chữ cái `'I'` và `'D'`

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị theo thứ tự từ điển (quay lui) và lấy hoán vị đầu tiên khớp mẫu. Với tối đa 9 chữ số, 9! ≈ 3,6 · 10⁵ hoán vị, vẫn chạy được. Nhưng có một lời giải tham lam O(n) rất đẹp.
- **Điểm xuất phát:** muốn số nhỏ nhất thì chữ số nhỏ phải đứng trước. Viết sẵn `1 2 3 ... n+1`: dãy này đã thỏa **mọi** chữ `I`.
- **Câu hỏi then chốt:** một đoạn `D` liên tiếp phá vỡ điều gì, và sửa rẻ nhất thế nào? Một đoạn `m` chữ `D` cần `m + 1` chữ số giảm dần. Cách sửa rẻ nhất là **đảo ngược đúng đoạn đó** trong dãy tăng: vẫn dùng đúng các chữ số nhỏ nhất có thể cho vị trí ấy, chỉ đổi thứ tự trong đoạn.
- **Ngăn xếp làm việc đảo ngược:** đẩy chữ số tiếp theo vào ngăn xếp ở mỗi vị trí; khi gặp `I` (hoặc hết mẫu) thì lấy hết ra. Các chữ số được đẩy trong một đoạn `D` sẽ ra theo thứ tự ngược lại.

### Kiến thức cần có trước

- Ngăn xếp (vào sau ra trước) và tính chất đảo ngược thứ tự.
- Thứ tự từ điển: số nhỏ nhất là số có chữ số đầu nhỏ nhất, rồi tới chữ số thứ hai, ...

### Ý tưởng và sơ đồ

Ví dụ `pattern = "IIIDIDDD"`: dãy gốc `1 2 3 4 5 6 7 8 9`, đảo các đoạn ứng với `D`:

```mermaid
flowchart LR
    A["1 2 3 | 4 5 | 6 7 8 9"] --> B["đảo '4 5' (một D)"]
    B --> C["đảo '6 7 8 9' (ba D)"]
    C --> R(["1 2 3 5 4 9 8 7 6"])
```

Hoạt động của ngăn xếp:

```mermaid
flowchart TD
    S["i = 0..n: đẩy chữ số i + 1"] --> Q{"i = n hoặc pattern[i] = 'I'?"}
    Q -- "Có" --> P["Lấy hết ngăn xếp ra kết quả<br/>(đoạn D bị đảo ngược)"]
    Q -- "Không ('D')" --> W["Giữ trong ngăn xếp, chờ tiếp"]
    P --> S
    W --> S
```

Với `"DDD"`: đẩy 1, 2, 3, 4 rồi mới lấy ra một lần, được `4321`.

### Các bước giải

1. Chuỗi kết quả rỗng, ngăn xếp rỗng.
2. Với `i` từ 0 tới `n`: đẩy chữ số `i + 1`.
3. Nếu `i == n` hoặc `pattern[i] == 'I'`: lấy hết ngăn xếp nối vào kết quả.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chữ số được đẩy và lấy ra một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp và kết quả.

### Sau bài này bạn nên biết

- Bắt đầu từ lời giải "tốt nhất khi không có ràng buộc" rồi sửa **cục bộ** chỗ vi phạm là một cách nghĩ tham lam mạnh.
- Ngăn xếp là công cụ tự nhiên để **đảo ngược một đoạn** khi chưa biết đoạn dài bao nhiêu.
- Quay lui vẫn là phương án dự phòng khi miền nhỏ (9 chữ số), hữu ích để kiểm tra lời giải tham lam.

### Bài nâng cao gợi ý

- [942. DI String Match](02-hai-con-tro.md#p0942): cùng mẫu `I`/`D` nhưng chỉ cần một hoán vị bất kỳ, tham lam với hai đầu.
- [402. Remove K Digits](#p0402): tạo số nhỏ nhất bằng ngăn xếp đơn điệu.
- [31. Next Permutation](02-hai-con-tro.md#p0031): tìm hoán vị kế tiếp theo thứ tự từ điển, nền tảng cho cách quay lui.
- [60. Permutation Sequence](05-toan-va-bit.md#p0060): tìm hoán vị thứ k theo thứ tự từ điển mà không liệt kê hết.

### Bài liên quan (cùng tag)

- [316. Remove Duplicate Letters](#p0316) (Greedy, Stack, String)
- [402. Remove K Digits](#p0402) (Greedy, Stack, String)
- [678. Valid Parenthesis String](#p0678) (Greedy, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](#p0921) (Greedy, Stack, String)
- [936. Stamping The Sequence](04-xu-ly-chuoi.md#p0936) (Greedy, Stack, String)
- [1081. Smallest Subsequence of Distinct Characters](#p1081) (Greedy, Stack, String)

---

## <a id="p2434"></a>2434. Using a Robot to Print the Lexicographically Smallest String

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Stack, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/) · [Lời giải 4 ngôn ngữ](../../medium/2434-using-a-robot-to-print-the-lexicographically-smallest-string/) · **[▶ Xem hoạt hình](../../medium/2434-using-a-robot-to-print-the-lexicographically-smallest-string/animation.html)**

### Bài toán hỏi gì

Robot có một chuỗi phụ `t` ban đầu rỗng. Mỗi bước nó có thể chuyển ký tự **đầu** của `s` vào **cuối** `t`, hoặc lấy ký tự **cuối** của `t` ghi ra giấy. Khi cả hai chuỗi đều rỗng, chuỗi trên giấy phải nhỏ nhất theo thứ tự từ điển. Trả về chuỗi đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `robotWithString(s: string) → string`

```text
s = "zza"
→ "azz"

s = "bac"
→ "abc"

s = "bdda"
→ "addb"
```

### Giải thích ví dụ

Robot chuyển cả ba ký tự vào `t`, được `t = "zza"`. Sau đó nó ghi từ cuối `t` ra: `a`, `z`, `z`, thành `"azz"`. Đây là chuỗi nhỏ nhất vì chữ `a` duy nhất đã đứng đầu.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Nhận diện cấu trúc:** `t` chỉ thêm và lấy ở cùng một đầu, nên `t` là **ngăn xếp**. Bài toán trở thành: với thứ tự đẩy cố định (thứ tự của `s`), chọn thời điểm bật ra để dãy bật ra nhỏ nhất.
- **Ngây thơ:** thử mọi cách xen kẽ đẩy và bật: số khả năng tăng theo hàm mũ (số Catalan). Không khả thi.
- **Tư duy tham lam theo từng vị trí:** chuỗi nhỏ nhất từ điển được quyết định bởi ký tự đầu tiên, rồi ký tự thứ hai... Ở mỗi thời điểm, ký tự tiếp theo ghi ra giấy chỉ có thể là **đỉnh ngăn xếp** hoặc một ký tự **còn trong `s`** (phải đẩy vào trước rồi mới bật).
- **Câu hỏi then chốt:** có nên ghi đỉnh ngăn xếp `c` ngay bây giờ? Nếu trong phần còn lại của `s` có ký tự **nhỏ hơn** `c`, ta nên chờ: đẩy tiếp để đưa ký tự nhỏ đó ra trước. Nếu không có ký tự nào nhỏ hơn `c`, ghi `c` ngay là an toàn: không cách nào đặt được ký tự nhỏ hơn vào vị trí này. Khi bằng nhau, ghi luôn cũng không thiệt.
- Để trả lời "phần còn lại có ký tự nhỏ hơn không" trong O(1), ta tính trước **min của mọi hậu tố**: `suffixMin[i]` là ký tự nhỏ nhất trong `s[i:]`.
- Một lính canh lớn hơn `'z'` cho hậu tố rỗng giúp ngăn xếp tự bật hết ở cuối.

### Kiến thức cần có trước

- Ngăn xếp: đẩy, bật, xem đỉnh.
- Mảng min/max theo hậu tố (tiền xử lý từ phải sang trái).
- So sánh chuỗi theo thứ tự từ điển; tham lam theo từng vị trí.

### Ý tưởng và sơ đồ

Quy tắc ra quyết định sau mỗi lần đẩy `s[i]`:

```mermaid
flowchart TD
    P["Đẩy s[i] vào ngăn xếp"] --> Q{"Ngăn xếp khác rỗng và<br/>đỉnh ≤ suffixMin[i+1]?"}
    Q -- "Có" --> W["Bật đỉnh, ghi ra giấy"] --> Q
    Q -- "Không" --> N["Sang ký tự tiếp theo i + 1"]
```

Ví dụ `s = "bdda"`, `suffixMin = [a, a, a, a, {]`:

```mermaid
flowchart LR
    S1["Đẩy b<br/>stack: b<br/>min sau: a"] --> S2["Đẩy d<br/>stack: b d<br/>min sau: a"]
    S2 --> S3["Đẩy d<br/>stack: b d d<br/>min sau: a"]
    S3 --> S4["Đẩy a<br/>stack: b d d a<br/>min sau: {"]
    S4 --> O(["Bật hết: a d d b<br/>kết quả 'addb'"])
```

Ba ký tự đầu đều phải chờ, vì chữ `a` ở cuối nhỏ hơn tất cả. Khi `a` đã vào ngăn xếp, không còn gì nhỏ hơn nên bật toàn bộ.

### Các bước giải

1. Tính `suffixMin[i]` từ phải sang trái; `suffixMin[n]` là lính canh `'{'`.
2. Duyệt `i` từ 0 đến `n − 1`: đẩy `s[i]`.
3. Trong khi ngăn xếp khác rỗng và đỉnh `≤ suffixMin[i + 1]`: bật đỉnh và nối vào kết quả.
4. Trả về chuỗi kết quả (lính canh bảo đảm ngăn xếp rỗng ở cuối).

### Độ phức tạp

- **Thời gian:** O(n): mỗi ký tự được đẩy một lần và bật một lần.
- **Bộ nhớ:** O(n) cho `suffixMin` và ngăn xếp.

### Sau bài này bạn nên biết

- Khi đề mô tả "thêm vào cuối, lấy ra từ cuối", hãy nhận ra **ngăn xếp** ngay.
- Tham lam cho chuỗi nhỏ nhất từ điển: chốt từng vị trí từ trái sang, mỗi lần chọn ký tự nhỏ nhất **còn có thể** đặt vào.
- Mẫu **min hậu tố** trả lời câu hỏi "phía sau còn gì nhỏ hơn không" trong O(1).
- Cẩn thận dấu `≤` chứ không phải `<`: với ký tự bằng nhau, bật ngay không làm kết quả tệ hơn, còn chờ có thể khiến một ký tự lớn hơn bị kẹt bên dưới.

### Bài nâng cao gợi ý

- [316. Remove Duplicate Letters](#p0316): ngăn xếp tham lam cho chuỗi nhỏ nhất từ điển, có thêm ràng buộc mỗi chữ một lần.
- [402. Remove K Digits](#p0402): ngăn xếp đơn điệu để có số nhỏ nhất.
- [946. Validate Stack Sequences](#p0946): kiểm tra một dãy bật có thể đạt được với thứ tự đẩy cho trước.

### Bài liên quan (cùng tag)

- [3170. Lexicographically Minimum String After Removing Stars](#p3170) (Greedy, Hash Table, Stack, String)
- [3816. Lexicographically Smallest String After Deleting Duplicate Characters](04-xu-ly-chuoi.md#p3816) (Greedy, Hash Table, Stack, String)
- [316. Remove Duplicate Letters](#p0316) (Greedy, Stack, String)
- [402. Remove K Digits](#p0402) (Greedy, Stack, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, Hash Table, String)
- [678. Valid Parenthesis String](#p0678) (Greedy, Stack, String)

---

## <a id="p2454"></a>2454. Next Greater Element IV

**Độ khó:** Khó · **Tag:** Array, Binary Search, Stack, Sorting, Heap (Priority Queue), Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/next-greater-element-iv/) · [Lời giải 4 ngôn ngữ](../../hard/2454-next-greater-element-iv/) · **[▶ Xem hoạt hình](../../hard/2454-next-greater-element-iv/animation.html)**

### Bài toán hỏi gì

Với mỗi vị trí của mảng, nhìn sang phải và tìm phần tử **thứ hai** lớn hơn hẳn nó (không cần liền kề). Trả về giá trị đó, hoặc `-1` nếu bên phải có ít hơn hai phần tử lớn hơn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `secondGreaterElement(nums: int[]) → int[]`

```text
nums = [2, 4, 0, 9, 6]
→ [9, 6, 6, -1, -1]

nums = [3, 3]
→ [-1, -1]

nums = [7]
→ [-1]
```

### Giải thích ví dụ

Bên phải số 2 có 4 rồi 9 lớn hơn nó, nên số thứ hai là 9. Với số 4 là 9 rồi 6, với số 0 cũng là 9 rồi 6, đều cho kết quả 6. Hai số cuối 9 và 6 không có đủ hai số lớn hơn ở bên phải nên là `-1`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, quét sang phải đếm các phần tử lớn hơn tới khi gặp cái thứ hai: O(n²).
- **Nhớ lại bài "phần tử lớn hơn kế tiếp"** ([496. Next Greater Element I](#p0496), [739. Daily Temperatures](#p0739)): giữ một **ngăn xếp đơn điệu giảm** chứa các chỉ số "đang chờ" gặp phần tử lớn hơn. Khi giá trị mới `x` tới, mọi chỉ số trên đỉnh có giá trị nhỏ hơn `x` đều được "giải quyết".
- **Câu hỏi then chốt:** ở bài này mỗi chỉ số phải được "vượt qua" **hai lần**. Vậy sau lần thứ nhất, nó chưa xong mà chuyển sang trạng thái "đã gặp một số lớn hơn, chờ số thứ hai". Ý tưởng: dùng **hai ngăn xếp**, giống hai phòng chờ:
  - `first`: chưa gặp số lớn hơn nào.
  - `second`: đã gặp đúng một số lớn hơn.
- **Thứ tự xử lý rất quan trọng:** khi `x` tới, phải giải quyết `second` **trước**, rồi mới chuyển các chỉ số từ `first` sang `second`. Nếu làm ngược lại, chính `x` sẽ vừa là số lớn hơn thứ nhất vừa là thứ hai của cùng một chỉ số: sai.
- **Giữ tính đơn điệu:** khối chỉ số rời `first` là phần đỉnh, có giá trị giảm dần từ đáy lên đỉnh và đều nhỏ hơn `x`. Còn những gì còn lại trong `second` đều ≥ `x`. Vậy đẩy khối này vào `second` **theo đúng thứ tự cũ** thì `second` vẫn giảm dần. Không cần heap hay sắp xếp.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu cho bài phần tử lớn hơn kế tiếp: [496. Next Greater Element I](#p0496), [503. Next Greater Element II](#p0503).
- Lập luận "mỗi phần tử vào ra ngăn xếp tối đa một lần" để chứng minh O(n).

### Ý tưởng và sơ đồ

Mỗi chỉ số đi qua ba trạng thái:

```mermaid
stateDiagram-v2
    [*] --> First: được đẩy vào first
    First --> Second: gặp số lớn hơn thứ nhất
    Second --> Done: gặp số lớn hơn thứ hai, ghi đáp án
    First --> [*]: hết mảng, đáp án -1
    Second --> [*]: hết mảng, đáp án -1
```

Theo dõi `nums = [2, 4, 0, 9, 6]` (ghi giá trị cho dễ đọc):

```mermaid
flowchart TD
    S0["x = 2: first = [2], second = []"] --> S1["x = 4: 2 sang second<br/>first = [4], second = [2]"]
    S1 --> S2["x = 0: không ai nhỏ hơn 0<br/>first = [4, 0], second = [2]"]
    S2 --> S3["x = 9: second giải quyết 2 → đáp án 9<br/>rồi 4, 0 sang second<br/>first = [9], second = [4, 0]"]
    S3 --> S4["x = 6: second giải quyết 0 và 4 → đáp án 6<br/>first = [9, 6], second = []"]
    S4 --> R(["Kết quả [9, 6, 6, -1, -1]"])
```

### Các bước giải

1. Khởi tạo `ans` toàn `-1`, hai ngăn xếp rỗng `first`, `second`.
2. Với mỗi chỉ số `i`, giá trị `x`:
   1. Khi đỉnh `second` có giá trị nhỏ hơn `x`: lấy ra, gán đáp án là `x`.
   2. Khi đỉnh `first` có giá trị nhỏ hơn `x`: lấy ra và gom vào danh sách tạm.
   3. Đẩy danh sách tạm vào `second` theo thứ tự ban đầu (đảo ngược thứ tự đã lấy ra).
   4. Đẩy `i` vào `first`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào và ra mỗi ngăn xếp tối đa một lần.
- **Bộ nhớ:** O(n) cho hai ngăn xếp và mảng đáp án.

### Sau bài này bạn nên biết

- Ngăn xếp đơn điệu có thể **xếp tầng**: muốn "lớn hơn thứ k" thì dùng k phòng chờ, mỗi phòng là một ngăn xếp.
- Thứ tự cập nhật giữa các tầng là điểm dễ sai: xử lý tầng cao trước để một phần tử không được đếm hai lần.
- Khi chuyển một khối từ ngăn xếp này sang ngăn xếp khác, hãy **giữ nguyên thứ tự** để bảo toàn tính đơn điệu.
- "Lớn hơn hẳn" (strict): hai giá trị bằng nhau không giải quyết nhau, nên dùng `<` chứ không phải `<=`.
- Cách khác: một ngăn xếp cho tầng một và một **min-heap** cho tầng hai, O(n log n); hai ngăn xếp gọn và nhanh hơn.

### Bài nâng cao gợi ý

- [503. Next Greater Element II](#p0503): mảng vòng, vẫn một ngăn xếp đơn điệu.
- [739. Daily Temperatures](#p0739): khoảng cách tới phần tử lớn hơn kế tiếp.
- [84. Largest Rectangle in Histogram](#p0084): ngăn xếp đơn điệu để tìm biên trái và phải cho mỗi cột.
- [901. Online Stock Span](#p0901): ngăn xếp đơn điệu theo kiểu trực tuyến.

### Bài liên quan (cùng tag)

- [2736. Maximum Sum Queries](#p2736) (Array, Binary Search, Monotonic Stack, Sorting, Stack)
- [2940. Find Building Where Alice and Bob Can Meet](#p2940) (Array, Binary Search, Heap (Priority Queue), Monotonic Stack, Stack)
- [4055. Count Shadow Pairs II](17-sap-xep-heap-chia-de-tri.md#p4055) (Array, Binary Search, Monotonic Stack, Sorting, Stack)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [456. 132 Pattern](#p0456) (Array, Binary Search, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Monotonic Stack, Sorting, Stack)

---

## <a id="p2696"></a>2696. Minimum String Length After Removing Substrings

**Độ khó:** Dễ · **Tag:** String, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-string-length-after-removing-substrings/) · [Lời giải 4 ngôn ngữ](../../easy/2696-minimum-string-length-after-removing-substrings/) · **[▶ Xem hoạt hình](../../easy/2696-minimum-string-length-after-removing-substrings/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ in hoa. Bạn được xoá bất kỳ chuỗi con `"AB"` hoặc `"CD"` nào, bao nhiêu lần tuỳ ý; sau mỗi lần xoá, các ký tự hai bên ghép lại có thể tạo cặp mới. Hãy tìm độ dài ngắn nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minLength(s: string) → int`

```text
s = "ABFCACDB"
→ 2

s = "ACBBD"
→ 5

s = "A"
→ 1
```

### Giải thích ví dụ

Xóa `"AB"` ở đầu được `"FCACDB"`, xóa `"CD"` được `"FCAB"`, lúc này `A` và `B` ghép lại thành cặp mới, xóa tiếp còn `"FC"`. Không còn cặp nào để xóa nên độ dài ngắn nhất là 2.

### Giới hạn

- `1 ≤ s.length ≤ 100`
- `s` chỉ gồm chữ cái tiếng Anh viết hoa

### Cách nghĩ

- **Ngây thơ:** lặp lại việc tìm và xoá `"AB"` hoặc `"CD"` cho đến khi không còn. Mỗi lần tìm và dựng lại chuỗi tốn O(n), có thể lặp O(n) lần: O(n²).
- **Nhận ra mẫu quen:** `A` như dấu mở ngoặc mà `B` đóng, `C` như dấu mở mà `D` đóng. Xoá một cặp làm lộ ra ký tự phía trước, đúng như khi khớp ngoặc lồng nhau: `"CABD"` → xoá `AB` → `"CD"` → xoá tiếp.
- Mẫu "phần tử mới có thể triệt tiêu phần tử **gần nhất còn sót lại** bên trái" là dấu hiệu kinh điển của **ngăn xếp**: đỉnh ngăn xếp chính là ký tự gần nhất chưa bị xoá.
- **Thứ tự xoá có quan trọng không?** Hai cặp không dùng chung chữ cái nào, và một ký tự chỉ có thể ghép với đúng một loại hàng xóm, nên không có xung đột lựa chọn. Xoá tham lam ngay khi gặp là tối ưu.

### Kiến thức cần có trước

- Ngăn xếp: đẩy vào, lấy ra, xem đỉnh.
- Bài khớp ngoặc [20. Valid Parentheses](#p0020).

### Ý tưởng và sơ đồ

Lần theo `"ABFCACDB"`:

```mermaid
flowchart TD
    S["Ngăn xếp rỗng"] --> A1["'A': đẩy → [A]"]
    A1 --> A2["'B': đỉnh là A, xoá → []"]
    A2 --> A3["'F': đẩy → [F]"]
    A3 --> A4["'C', 'A', 'C': đẩy → [F, C, A, C]"]
    A4 --> A5["'D': đỉnh là C, xoá → [F, C, A]"]
    A5 --> A6["'B': đỉnh là A, xoá → [F, C]"]
    A6 --> R(["Còn lại 2 ký tự"])
```

Quy tắc xử lý mỗi ký tự:

```mermaid
flowchart LR
    X["Ký tự ch"] --> Q{"(đỉnh, ch) là (A, B) hoặc (C, D)?"}
    Q -- "Có" --> P["Lấy đỉnh ra"]
    Q -- "Không" --> U["Đẩy ch vào"]
```

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Với mỗi ký tự `ch`: nếu đỉnh là `A` và `ch` là `B`, hoặc đỉnh là `C` và `ch` là `D`, thì lấy đỉnh ra.
3. Ngược lại đẩy `ch` vào.
4. Trả về kích thước ngăn xếp.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đẩy và lấy ra nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- "Xoá cặp kề nhau, lặp đến khi hết" hầu như luôn giải bằng **ngăn xếp** trong một lượt.
- Ngăn xếp cho phép phản ứng dây chuyền mà không phải dựng lại chuỗi.
- Hãy tự hỏi thứ tự xoá có ảnh hưởng không; ở đây không, nhưng với các luật xoá chồng chéo chữ cái thì có thể cần lập luận kỹ hơn.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](#p1047): xoá hai ký tự giống nhau kề nhau bằng ngăn xếp.
- [1209. Remove All Adjacent Duplicates in String II](#p1209): xoá nhóm `k` ký tự giống nhau, ngăn xếp lưu thêm số lượng.
- [1003. Check If Word Is Valid After Substitutions](#p1003): xoá lặp chuỗi `"abc"`, cùng ý tưởng ngăn xếp.

### Bài liên quan (cùng tag)

- [844. Backspace String Compare](02-hai-con-tro.md#p0844) (Simulation, Stack, String)
- [1910. Remove All Occurrences of a Substring](#p1910) (Simulation, Stack, String)
- [2211. Count Collisions on a Road](#p2211) (Simulation, Stack, String)
- [2296. Design a Text Editor](15-thiet-ke-cau-truc-du-lieu.md#p2296) (Simulation, Stack, String)
- [2390. Removing Stars From a String](04-xu-ly-chuoi.md#p2390) (Simulation, Stack, String)
- [3174. Clear Digits](01-mang-va-bang-bam.md#p3174) (Simulation, Stack, String)

---

## <a id="p2736"></a>2736. Maximum Sum Queries

**Độ khó:** Khó · **Tag:** Array, Binary Search, Stack, Binary Indexed Tree, Segment Tree, Sorting, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-queries/) · [Lời giải 4 ngôn ngữ](../../hard/2736-maximum-sum-queries/) · **[▶ Xem hoạt hình](../../hard/2736-maximum-sum-queries/animation.html)**

### Bài toán hỏi gì

Hai mảng cùng độ dài tạo thành các điểm `(nums1[j], nums2[j])`. Mỗi truy vấn `(x, y)` hỏi giá trị lớn nhất của `nums1[j] + nums2[j]` trong các điểm có `nums1[j] ≥ x` và `nums2[j] ≥ y`, hoặc `-1` nếu không có điểm nào thỏa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumSumQueries(nums1: int[], nums2: int[], queries: int[][]) → int[]`

```text
nums1 = [4, 3, 1, 2]
nums2 = [2, 4, 9, 5]
queries = [[4, 1], [1, 3], [2, 5]]
→ [6, 10, 7]

nums1 = [3, 2, 5]
nums2 = [2, 3, 4]
queries = [[4, 4], [3, 2], [1, 1]]
→ [9, 9, 9]

nums1 = [2, 1], nums2 = [2, 3], queries = [[3, 3]]
→ [-1]
```

### Giải thích ví dụ

Các điểm là `(4, 2)`, `(3, 4)`, `(1, 9)`, `(2, 5)`. Truy vấn `(4, 1)` chỉ có `(4, 2)` thỏa, tổng 6. Truy vấn `(1, 3)` có ba điểm thỏa, lớn nhất là `1 + 9 = 10`. Truy vấn `(2, 5)` chỉ có `(2, 5)` thỏa, tổng 7.

### Giới hạn

- `nums1.length = nums2.length`
- `n = nums1.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ nums1[i], nums2[i] ≤ 10⁹`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[i].length = 2`
- `x_i = queries[i][0]`
- `y_i = queries[i][1]`
- `1 ≤ x_i, y_i ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn duyệt mọi điểm, O(n · q), tới 10^10 phép tính. Không được.
- **Hai điều kiện cùng lúc là khó.** Mẹo quen thuộc: **xử lý ngoại tuyến** (offline) để khử một điều kiện. Sắp các điểm giảm dần theo `nums1`, sắp truy vấn giảm dần theo `x`. Khi đi qua các truy vấn theo thứ tự đó, tập điểm thỏa `nums1 ≥ x` chỉ **lớn thêm**: ta chỉ cần thêm điểm, không bao giờ bỏ.
- Còn lại một bài một chiều: trong các điểm đã thêm, điểm nào có `nums2 ≥ y` và tổng lớn nhất? Có thể dùng cây phân đoạn sau khi nén tọa độ, nhưng có cách gọn hơn.
- **Quan sát về sự trội:** điểm mới `(a, b)` có `a` không lớn hơn mọi điểm đã thêm. Một điểm cũ có tổng `≤ a + b` thì `nums2` của nó cũng `≤ b`, nghĩa là điểm mới **trội hơn** hẳn: ở mọi truy vấn sau, hễ điểm cũ thỏa thì điểm mới cũng thỏa và tổng không kém. Bỏ điểm cũ đi.
- Ngược lại, nếu đỉnh ngăn xếp đã có `nums2 ≥ b` với tổng lớn hơn, điểm mới vô dụng.
- Kết quả: một **ngăn xếp đơn điệu** với `nums2` tăng dần và tổng giảm dần từ đáy lên đỉnh. Truy vấn `y` chỉ cần tìm nhị phân phần tử đầu tiên có `nums2 ≥ y`; tổng của nó là lớn nhất trong các phần tử thỏa.

### Kiến thức cần có trước

- Sắp xếp truy vấn để xử lý ngoại tuyến.
- Ngăn xếp đơn điệu và khái niệm điểm bị trội (Pareto).
- Tìm nhị phân cận dưới (lower bound).

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [4, 3, 1, 2]`, `nums2 = [2, 4, 9, 5]`. Điểm theo `nums1` giảm dần: `(4,2), (3,4), (2,5), (1,9)`. Truy vấn theo `x` giảm dần: `(4,1), (2,5), (1,3)`.

```mermaid
flowchart TD
    Q1["Truy vấn (4,1): thêm (4,2)<br/>ngăn xếp: [y=2, tổng 6]"] --> A1(["y ≥ 1 đầu tiên: tổng 6"])
    Q1 --> Q2["Truy vấn (2,5): thêm (3,4) tổng 7 → bỏ tổng 6<br/>thêm (2,5) tổng 7 → bỏ tổng 7<br/>ngăn xếp: [y=5, tổng 7]"]
    Q2 --> A2(["y ≥ 5 đầu tiên: tổng 7"])
    Q2 --> Q3["Truy vấn (1,3): thêm (1,9) tổng 10 → bỏ tổng 7<br/>ngăn xếp: [y=9, tổng 10]"]
    Q3 --> A3(["y ≥ 3 đầu tiên: tổng 10"])
```

Quy tắc khi thêm một điểm:

```mermaid
flowchart TD
    P["Điểm mới (a, b), tổng s = a + b"] --> C1{"Đỉnh có tổng ≤ s?"}
    C1 -- "Có" --> POP["Bỏ đỉnh (bị trội)"] --> C1
    C1 -- "Không" --> C2{"Ngăn xếp rỗng hoặc<br/>y ở đỉnh < b?"}
    C2 -- "Có" --> PUSH(["Đẩy (b, s)"])
    C2 -- "Không" --> SKIP(["Bỏ qua điểm mới"])
```

### Các bước giải

1. Sắp điểm giảm dần theo `nums1`; sắp chỉ số truy vấn giảm dần theo `x`.
2. Với mỗi truy vấn: thêm mọi điểm chưa thêm có `nums1 ≥ x` theo quy tắc trên.
3. Tìm nhị phân phần tử đầu tiên có `y ≥ y_query`; nếu có, đáp án là tổng của nó, ngược lại `-1`.
4. Ghi đáp án vào đúng vị trí ban đầu của truy vấn.

### Độ phức tạp

- **Thời gian:** O((n + q) log(n + q)): sắp xếp và tìm nhị phân; mỗi điểm vào và ra ngăn xếp nhiều nhất một lần.
- **Bộ nhớ:** O(n + q).

### Sau bài này bạn nên biết

- Truy vấn hai điều kiện: sắp xếp ngoại tuyến để một điều kiện trở thành "tiền tố tăng dần".
- Loại bỏ phần tử bị trội tạo ra cấu trúc đơn điệu, nhờ đó tìm nhị phân được.
- Nhớ trả đáp án theo thứ tự gốc của truy vấn, lỗi hay gặp khi xử lý ngoại tuyến.
- Tổng tới 2 * 10^9 vẫn vừa kiểu `int` 32 bit có dấu, nhưng sát giới hạn.

### Bài nâng cao gợi ý

- [2070. Most Beautiful Item for Each Query](08-tim-kiem-nhi-phan.md#p2070): truy vấn ngoại tuyến một điều kiện, bước khởi động tốt.
- [1847. Closest Room](17-sap-xep-heap-chia-de-tri.md#p1847): sắp truy vấn theo một điều kiện, cấu trúc có thứ tự cho điều kiện còn lại.
- [1851. Minimum Interval to Include Each Query](17-sap-xep-heap-chia-de-tri.md#p1851): truy vấn ngoại tuyến kết hợp hàng đợi ưu tiên.
- [2940. Find Building Where Alice and Bob Can Meet](#p2940): truy vấn ngoại tuyến với ngăn xếp đơn điệu và tìm nhị phân.

### Bài liên quan (cùng tag)

- [4055. Count Shadow Pairs II](17-sap-xep-heap-chia-de-tri.md#p4055) (Array, Binary Indexed Tree, Binary Search, Monotonic Stack, Segment Tree, Sorting, Stack)
- [2940. Find Building Where Alice and Bob Can Meet](#p2940) (Array, Binary Indexed Tree, Binary Search, Monotonic Stack, Segment Tree, Stack)
- [2454. Next Greater Element IV](#p2454) (Array, Binary Search, Monotonic Stack, Sorting, Stack)
- [2659. Make Array Empty](18-mang-cong-don-va-cay-fenwick.md#p2659) (Array, Binary Indexed Tree, Binary Search, Segment Tree, Sorting)
- [3762. Minimum Operations to Equalize Subarrays](18-mang-cong-don-va-cay-fenwick.md#p3762) (Array, Binary Indexed Tree, Binary Search, Segment Tree, Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree, Sorting)

---

## <a id="p2751"></a>2751. Robot Collisions

**Độ khó:** Khó · **Tag:** Array, Stack, Sorting, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/robot-collisions/) · [Lời giải 4 ngôn ngữ](../../hard/2751-robot-collisions/) · **[▶ Xem hoạt hình](../../hard/2751-robot-collisions/animation.html)**

### Bài toán hỏi gì

Các robot đứng ở những vị trí khác nhau trên một đường thẳng, mỗi robot có máu và hướng đi (trái hoặc phải), tất cả cùng tốc độ. Khi hai robot gặp nhau, robot yếu hơn bị hủy và robot mạnh hơn mất 1 máu; nếu bằng máu thì cả hai bị hủy. Trả về máu của các robot còn sống, **theo thứ tự trong dữ liệu vào**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `survivedRobotsHealths(positions: int[], healths: int[], directions: string) → int[]`

```text
positions = [5, 4, 3, 2, 1]
healths = [2, 17, 9, 15, 10]
directions = "RRRRR"
→ [2, 17, 9, 15, 10]

positions = [3, 5, 2, 6]
healths = [10, 10, 15, 12]
directions = "RLRL"
→ [14]

positions = [1, 2, 5, 6]
healths = [10, 10, 11, 11]
directions = "RLRL"
→ []
```

### Giải thích ví dụ

Ở ví dụ thứ hai, robot ở vị trí 3 (đi phải) gặp robot ở vị trí 5 (đi trái), cả hai cùng 10 máu nên đều bị hủy. Sau đó robot ở vị trí 2 có 15 máu gặp robot ở vị trí 6 có 12 máu, robot 15 máu thắng và còn 14. Ở ví dụ đầu, tất cả cùng đi sang phải nên không ai va chạm.

### Giới hạn

- `1 ≤ positions.length = healths.length = directions.length = n ≤ 10⁵`
- `1 ≤ positions[i], healths[i] ≤ 10⁹`
- `directions[i] = 'L'` hoặc `directions[i] = 'R'`
- Các giá trị trong `positions` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** mô phỏng theo thời gian, mỗi đơn vị thời gian di chuyển mọi robot và kiểm tra va chạm. Vị trí tới 10^9 nên không thể mô phỏng từng bước.
- **Quan sát 1:** chỉ có một kiểu va chạm: robot đi **phải** nằm bên trái một robot đi **trái**. Hai robot cùng hướng không bao giờ gặp (cùng tốc độ), robot đi trái nằm bên trái robot đi phải thì đi xa nhau.
- **Quan sát 2:** khi sắp theo vị trí, một robot đi trái sẽ gặp trước tiên robot đi phải **gần nó nhất** về bên trái (còn sống). Đánh xong, nếu còn sống, nó gặp robot đi phải gần kế tiếp. Đây đúng là hành vi của **ngăn xếp**: robot đi phải được đẩy vào, robot đi trái "ăn" dần từ đỉnh.
- Đây là bài [735. Asteroid Collision](#p0735) với thêm hai chi tiết: luật trừ máu, và phải trả về theo thứ tự gốc. Chi tiết thứ hai xử lý bằng cách sắp **chỉ số** thay vì sắp chính các robot, rồi cập nhật máu theo chỉ số gốc.
- Thứ tự thời gian thực có thể khác thứ tự ta xử lý, nhưng kết quả không đổi: những va chạm giữa các cặp "phải–trái" lồng nhau xảy ra từ trong ra ngoài, đúng như ngăn xếp mô tả.

### Kiến thức cần có trước

- Ngăn xếp và mẫu "phần tử mới đánh bật đỉnh ngăn xếp", như [20. Valid Parentheses](#p0020).
- Sắp xếp chỉ số theo một khóa (giữ nguyên vị trí gốc).
- Bài [735. Asteroid Collision](#p0735).

### Ý tưởng và sơ đồ

Ví dụ vị trí `[3, 5, 2, 6]`, máu `[10, 10, 15, 12]`, hướng `"RLRL"`. Sắp theo vị trí: robot 2 (vị trí 2, R, 15), robot 0 (3, R, 10), robot 1 (5, L, 10), robot 3 (6, L, 12).

```mermaid
flowchart LR
    A["Đẩy robot 2 (15)<br/>Đẩy robot 0 (10)<br/>stack = [2, 0]"] --> B["Robot 1 (L, 10) gặp đỉnh 0 (10)<br/>bằng máu: cả hai bị hủy<br/>stack = [2]"]
    B --> C["Robot 3 (L, 12) gặp đỉnh 2 (15)<br/>15 > 12: robot 3 bị hủy<br/>robot 2 còn 14"]
    C --> R(["Còn sống: [14]"])
```

```mermaid
flowchart TD
    X["Robot i theo thứ tự vị trí"] --> D{"Hướng?"}
    D -- "R" --> P["Đẩy i vào stack"]
    D -- "L" --> W{"i còn sống và<br/>stack khác rỗng?"}
    W -- "Không" --> NEXT["Robot tiếp theo"]
    W -- "Có" --> C{"So máu với đỉnh j"}
    C -- "h[j] < h[i]" --> C1["Hủy j, pop<br/>h[i] giảm 1"] --> W
    C -- "h[j] > h[i]" --> C2["Hủy i<br/>h[j] giảm 1"] --> W
    C -- "Bằng nhau" --> C3["Hủy cả hai, pop"] --> W
    P --> NEXT
```

### Các bước giải

1. Sao chép mảng máu; sắp các chỉ số theo vị trí.
2. Duyệt theo thứ tự đó: robot đi phải thì đẩy vào ngăn xếp; robot đi trái thì đánh với đỉnh ngăn xếp cho đến khi nó chết hoặc ngăn xếp rỗng, áp dụng luật trừ máu.
3. Duyệt mảng máu theo chỉ số gốc, lấy những giá trị còn lớn hơn 0.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp; mỗi trận đấu hủy ít nhất một robot nên tổng số trận là O(n).
- **Bộ nhớ:** O(n) cho ngăn xếp và bản sao máu.

### Sau bài này bạn nên biết

- Va chạm "đi phải gặp đi trái" trên đường thẳng là dấu hiệu của **ngăn xếp**.
- Khi đề yêu cầu trả kết quả theo thứ tự gốc, hãy **sắp chỉ số** và lưu trạng thái theo chỉ số, thay vì sắp chính dữ liệu.
- Phân tích độ phức tạp kiểu "khấu hao": vòng `while` lồng trong `for` vẫn tuyến tính vì mỗi phần tử bị loại tối đa một lần.
- Robot đi trái thắng một trận thì mất 1 máu, nên trận kế tiếp phải so với **máu mới**; máu của nó không bao giờ về 0 chỉ vì thắng (máu đối thủ ít nhất là 1, nên máu của nó trước trận ít nhất là 2).

### Bài nâng cao gợi ý

- [735. Asteroid Collision](#p0735): phiên bản gốc, không có trừ máu.
- [2211. Count Collisions on a Road](#p2211): đếm va chạm, có thêm xe đứng yên.
- [853. Car Fleet](#p0853): xe cùng hướng khác tốc độ, cũng sắp theo vị trí rồi dùng ngăn xếp.

### Bài liên quan (cùng tag)

- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Sorting, Stack)
- [682. Baseball Game](#p0682) (Array, Simulation, Stack)
- [735. Asteroid Collision](#p0735) (Array, Simulation, Stack)
- [768. Max Chunks To Make Sorted II](#p0768) (Array, Sorting, Stack)
- [769. Max Chunks To Make Sorted](#p0769) (Array, Sorting, Stack)
- [853. Car Fleet](#p0853) (Array, Sorting, Stack)

---

## <a id="p2818"></a>2818. Apply Operations to Maximize Score

**Độ khó:** Khó · **Tag:** Array, Math, Stack, Greedy, Sorting, Monotonic Stack, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/apply-operations-to-maximize-score/) · [Lời giải 4 ngôn ngữ](../../hard/2818-apply-operations-to-maximize-score/) · **[▶ Xem hoạt hình](../../hard/2818-apply-operations-to-maximize-score/animation.html)**

### Bài toán hỏi gì

"Điểm nguyên tố" của một số là số ước nguyên tố phân biệt của nó. Bắt đầu với điểm 1, bạn được tối đa `k` lần chọn một mảng con chưa chọn trước đó và nhân điểm với phần tử có điểm nguyên tố cao nhất trong mảng con (nếu hoà thì lấy phần tử bên trái nhất). Tìm điểm lớn nhất, lấy modulo 1e9+7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumScore(nums: int[], k: int) → int`

```text
nums = [8, 3, 9, 3, 8], k = 2
→ 81

nums = [19, 12, 14, 6, 10, 18], k = 3
→ 4788

nums = [1], k = 1
→ 1
```

### Giải thích ví dụ

Mọi số trong mảng đều có đúng một ước nguyên tố nên điểm nguyên tố bằng nhau, mảng con nào cũng lấy phần tử bên trái nhất. Chọn `[9]` rồi chọn `[9, 3]`, cả hai lần đều nhân với 9, được `9 · 9 = 81`. Số 9 là lớn nhất mảng nên không thể hơn.

### Giới hạn

- `1 ≤ nums.length = n ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- `1 ≤ k ≤ min(n * (n + 1) / 2, 10⁹)`

### Cách nghĩ

- **Ngây thơ:** liệt kê O(n²) mảng con, tìm phần tử được chọn của từng mảng, sắp xếp các hệ số giảm dần và nhân `k` cái lớn nhất. Với n = 10⁵ thì không thể.
- **Đảo câu hỏi:** thay vì hỏi "mảng con này chọn phần tử nào", hãy hỏi "phần tử `i` được chọn bởi **bao nhiêu** mảng con?". Mọi hệ số đều `>= 1`, nên muốn điểm lớn thì dùng phần tử lớn nhất càng nhiều lần càng tốt, rồi tới phần tử lớn thứ hai, v.v. Chỉ cần biết số lần mỗi phần tử có thể được dùng.
- **Đếm bằng ngăn xếp đơn điệu:** `i` thắng trên `[l, r]` khi mọi phần tử bên trái trong đoạn có điểm **nhỏ hơn hẳn** (vì hoà thì bên trái thắng) và mọi phần tử bên phải có điểm **không lớn hơn**. Gọi `left[i]` là chỉ số gần nhất bên trái có điểm `>=`, `right[i]` là chỉ số gần nhất bên phải có điểm `>`. Số mảng con là `(i - left[i]) × (right[i] - i)`. Sự bất đối xứng `>=` / `>` chính là cách xử lý hoà để mỗi mảng con được đếm đúng một lần.
- **Tham lam theo giá trị:** duyệt chỉ số theo `nums` giảm dần, dùng `min(k, số mảng con)` lần, nhân bằng **lũy thừa nhanh** modulo.
- Điểm nguyên tố cho mọi giá trị đến 10⁵ lấy từ **sàng**: với mỗi số nguyên tố `p`, cộng 1 cho mọi bội của `p`.

### Kiến thức cần có trước

- Sàng Eratosthenes, như [204. Count Primes](05-toan-va-bit.md#p0204).
- Ngăn xếp đơn điệu tìm phần tử lớn hơn gần nhất, như [739. Daily Temperatures](#p0739) và [907. Sum of Subarray Minimums](#p0907).
- Lũy thừa nhanh modulo, như [50. Pow(x, n)](05-toan-va-bit.md#p0050).

### Ý tưởng và sơ đồ

Ba pha của lời giải:

```mermaid
flowchart TD
    A["Sàng: điểm nguyên tố của mọi giá trị"] --> B["Ngăn xếp đơn điệu:<br/>left (trước, điểm >=), right (sau, điểm >)"]
    B --> C["count[i] = (i - left[i]) × (right[i] - i)"]
    C --> D["Duyệt i theo nums giảm dần"]
    D --> E["take = min(k, count[i])<br/>ans = ans × nums[i]^take mod p<br/>k = k - take"]
    E --> F{"k = 0?"}
    F -- "Chưa" --> D
    F -- "Rồi" --> R(["Trả về ans"])
```

Ví dụ `[8, 3, 9, 3, 8]`, `k = 2`: điểm nguyên tố đều bằng 1 (8 = 2³, 3, 9 = 3²). Vì hoà thì bên trái thắng, số 9 ở giữa chỉ thắng các mảng con bắt đầu tại chính nó:

```mermaid
flowchart LR
    N["9 ở vị trí 2"] --> L["left = 1 (điểm 1 >= 1)"]
    N --> Rr["right = 5 (không ai có điểm > 1)"]
    L --> C["count = (2 - 1) × (5 - 2) = 3"]
    Rr --> C
    C --> T["k = 2 nên take = 2:<br/>9 × 9 = 81"]
```

### Các bước giải

1. Sàng đến `max(nums)` để có điểm nguyên tố `s[i]` của mỗi phần tử.
2. Một lượt ngăn xếp đơn điệu: khi `s[đỉnh] < s[i]` thì `right[đỉnh] = i` và lấy ra; sau đó `left[i]` là đỉnh còn lại (hoặc -1).
3. Sắp xếp chỉ số theo `nums` giảm dần.
4. Với mỗi chỉ số khi `k > 0`: `take = min(k, (i - left[i]) × (right[i] - i))`, nhân đáp án với `nums[i]^take`, trừ `k`.

### Độ phức tạp

- **Thời gian:** O(M log log M + n log n + n log k), với M là giá trị lớn nhất.
- **Bộ nhớ:** O(M + n).

### Sau bài này bạn nên biết

- Mẫu "mỗi phần tử đóng góp cho bao nhiêu mảng con" bằng ngăn xếp đơn điệu, với một phía so sánh chặt và phía kia không chặt để tránh đếm trùng khi hoà.
- Số mảng con có thể tới khoảng 2.5 × 10⁹: dùng `long` trong C#; trong JavaScript phép nhân modulo vượt 2⁵³ nên cần `BigInt`.
- Tham lam "dùng giá trị lớn nhất nhiều nhất có thể" đúng vì mọi hệ số đều `>= 1`.

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](#p0907): bài gốc của kỹ thuật đếm mảng con bằng ngăn xếp đơn điệu và xử lý hoà.
- [2104. Sum of Subarray Ranges](#p2104): áp dụng hai lần cho cả giá trị lớn nhất và nhỏ nhất.
- [204. Count Primes](05-toan-va-bit.md#p0204): luyện sàng Eratosthenes.
- [1856. Maximum Subarray Min-Product](#p1856): ngăn xếp đơn điệu kết hợp tổng tiền tố.

### Bài liên quan (cùng tag)

- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [768. Max Chunks To Make Sorted II](#p0768) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [769. Max Chunks To Make Sorted](#p0769) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [1996. The Number of Weak Characters in the Game](01-mang-va-bang-bam.md#p1996) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [2607. Make K-Subarray Sums Equal](11-tham-lam.md#p2607) (Array, Greedy, Math, Number Theory, Sorting)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack)

---

## <a id="p2865"></a>2865. Beautiful Towers I

**Độ khó:** Trung bình · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/beautiful-towers-i/) · [Lời giải 4 ngôn ngữ](../../medium/2865-beautiful-towers-i/) · **[▶ Xem hoạt hình](../../medium/2865-beautiful-towers-i/animation.html)**

### Bài toán hỏi gì

Ta xây một tháp ở mỗi vị trí, cao ít nhất 1 và không quá giới hạn `maxHeights[i]`. Dãy chiều cao phải có dạng "núi": không giảm cho tới một đỉnh, rồi không tăng sau đỉnh. Tìm tổng chiều cao lớn nhất. Ở phiên bản này `n` không quá 1000.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumSumOfHeights(maxHeights: int[]) → int`

```text
maxHeights = [5, 3, 4, 1, 1]
→ 13

maxHeights = [6, 5, 3, 9, 2, 7]
→ 22

maxHeights = [3, 2, 5, 5, 2, 3]
→ 18
```

### Giải thích ví dụ

Lấy đỉnh ở vị trí 0 với chiều cao `[5, 3, 3, 1, 1]`: tháp thứ ba phải hạ từ 4 xuống 3 để không cao hơn tháp trước, tổng là 13. Nếu lấy đỉnh ở vị trí 2 thì tháp đầu phải hạ xuống 3, được `[3, 3, 4, 1, 1]` với tổng 12.

### Giới hạn

- `1 ≤ n = maxHeights.length ≤ 10³`
- `1 ≤ maxHeights[i] ≤ 10⁹`

### Cách nghĩ

- **Câu hỏi khó:** chọn chiều cao cho cả dãy cùng lúc thì có quá nhiều khả năng.
- **Cố định đỉnh:** nếu biết đỉnh ở `p`, mọi thứ trở nên tham lam rõ ràng. Đỉnh lấy trọn giới hạn `maxHeights[p]`.
- **Đi ra xa đỉnh:** tháp `i` bên trái phải không cao hơn giới hạn của nó và không cao hơn tháp bên phải nó (gần đỉnh hơn). Chọn chiều cao **lớn nhất cho phép** không bao giờ gây hại cho các tháp xa hơn, vì nó chỉ nới lỏng giới hạn của chúng. Vậy chiều cao tốt nhất tại `i` là **giá trị nhỏ nhất** của các giới hạn từ `i` tới đỉnh: một min chạy (running minimum).
- Bên phải đỉnh làm đối xứng.
- Thử cả `n` đỉnh, mỗi đỉnh tốn O(n): tổng O(n²), khoảng một triệu phép tính, vừa đủ cho `n <= 1000`. Phiên bản II với `n` tới 10⁵ cần ngăn xếp đơn điệu (xem bài 2866).

### Kiến thức cần có trước

- Duyệt mảng hai chiều từ một vị trí.
- Min chạy (running minimum).
- Khái niệm mảng hình núi, xem [845. Longest Mountain in Array](02-hai-con-tro.md#p0845).

### Ý tưởng và sơ đồ

Với `maxHeights = [5, 3, 4, 1, 1]`, chọn đỉnh ở chỉ số 0:

```mermaid
flowchart LR
    P["đỉnh i = 0<br/>cao 5"] --> A["i = 1: min(5, 3) = 3"]
    A --> B["i = 2: min(3, 4) = 3"]
    B --> C["i = 3: min(3, 1) = 1"]
    C --> D["i = 4: min(1, 1) = 1"]
    D --> R(["tổng 5 + 3 + 3 + 1 + 1 = 13"])
```

Ý tưởng tổng quát cho mỗi đỉnh:

```mermaid
flowchart TD
    S["Chọn đỉnh p, total = cap = h[p]"] --> L["Đi trái: cap = min(cap, h[i]), cộng cap"]
    S --> R["Đi phải: cap = min(cap, h[i]), cộng cap"]
    L --> T["total của đỉnh p"]
    R --> T
    T --> M(["Lấy max qua mọi p"])
```

So sánh các đỉnh trong ví dụ trên: đỉnh 0 cho 13, đỉnh 2 cho `3 + 3 + 4 + 1 + 1 = 12`, nên đáp án là 13.

### Các bước giải

1. Với mỗi đỉnh `p`, đặt `total = cap = maxHeights[p]`.
2. Đi sang trái từ `p - 1` về 0: `cap = min(cap, maxHeights[i])`, cộng `cap` vào `total`.
3. Đặt lại `cap` rồi đi sang phải tương tự.
4. Giữ `total` lớn nhất; dùng số 64 bit vì tổng có thể vượt 2³¹.

### Độ phức tạp

- **Thời gian:** O(n²).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Cố định đỉnh** (hoặc một điểm đặc biệt) thường biến bài toán tối ưu toàn cục thành hai bài tham lam một chiều.
- Ràng buộc "không tăng khi đi xa đỉnh" dẫn tới min chạy.
- Khi giới hạn `n` nhỏ, lời giải O(n²) gọn gàng là lựa chọn tốt; hiểu nó rồi mới tối ưu.

### Bài nâng cao gợi ý

- [2866. Beautiful Towers II](#p2866): cùng bài với `n` lớn, cần ngăn xếp đơn điệu.
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671): cũng tách núi tại đỉnh, kết hợp tiền tố và hậu tố.
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845): tìm dãy con liên tiếp dạng núi dài nhất.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p2866"></a>2866. Beautiful Towers II

**Độ khó:** Trung bình · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/beautiful-towers-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2866-beautiful-towers-ii/) · **[▶ Xem hoạt hình](../../medium/2866-beautiful-towers-ii/animation.html)**

### Bài toán hỏi gì

Giống Beautiful Towers I: chọn chiều cao trong khoảng `1..maxHeights[i]` sao cho dãy đi lên tới một đỉnh rồi đi xuống, tối đa hóa tổng. Nhưng giờ `n` lên tới 10⁵, nên cách thử từng đỉnh rồi đi bộ O(n) là quá chậm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumSumOfHeights(maxHeights: int[]) → int`

```text
maxHeights = [5, 3, 4, 1, 1]
→ 13

maxHeights = [6, 5, 3, 9, 2, 7]
→ 22

maxHeights = [3, 2, 5, 5, 2, 3]
→ 18
```

### Giải thích ví dụ

Ở ví dụ thứ hai, đặt đỉnh ở tháp cao 9 (vị trí 3). Bên trái, hai tháp đầu phải hạ xuống 3 vì tháp ở vị trí 2 chỉ cao tối đa 3; bên phải, tháp cuối phải hạ xuống 2. Dãy `[3, 3, 3, 9, 2, 2]` có tổng 22, hơn phương án lấy đỉnh ở đầu `[6, 5, 3, 3, 2, 2]` có tổng 21.

### Giới hạn

- `1 ≤ n = maxHeights.length ≤ 10⁵`
- `1 ≤ maxHeights[i] ≤ 10⁹`

### Cách nghĩ

- **Từ bài 2865:** với đỉnh `i`, đáp án là `left[i] + right[i] - h[i]`, trong đó `left[i]` là tổng tốt nhất của đoạn `0..i` không giảm với tháp `i` cao đúng `h[i]`, và `right[i]` là phần đối xứng. (Đỉnh được tính ở cả hai bên nên trừ đi một lần.)
- **Câu hỏi then chốt:** tính `left[i]` cho mọi `i` nhanh thế nào? Nhìn vào `j` là chỉ số **gần nhất bên trái** có `h[j] < h[i]`:
  - Mọi tháp trong `j+1..i` có giới hạn ít nhất `h[i]`, nên bị chặn đúng bằng `h[i]`: đóng góp `h[i] · (i - j)`.
  - Tháp `j` có giới hạn nhỏ hơn `h[i]`, nên được dựng cao đúng `h[j]`, và đó đúng là bài toán con `left[j]` đã giải.
  - Vậy `left[i] = left[j] + h[i] · (i - j)`.
- "Phần tử nhỏ hơn gần nhất bên trái" chính là việc của **ngăn xếp đơn điệu**: giữ các chỉ số có chiều cao tăng dần, gặp `h[i]` thì bật hết những chỉ số cao bằng hoặc hơn. Mỗi chỉ số vào và ra đúng một lần, nên tổng O(n).
- Đây là cùng một khuôn với [84. Largest Rectangle in Histogram](#p0084) và Sum of Subarray Minimums: ngăn xếp đơn điệu cho biết **mỗi phần tử làm "trần" cho đoạn nào**.

### Kiến thức cần có trước

- Lời giải O(n²) của [2865. Beautiful Towers I](#p2865).
- Ngăn xếp đơn điệu: phần tử nhỏ hơn gần nhất, xem [84. Largest Rectangle in Histogram](#p0084).
- Tách bài toán thành tiền tố và hậu tố rồi ghép lại.

### Ý tưởng và sơ đồ

Công thức truy hồi với ngăn xếp:

```mermaid
flowchart TD
    A["Xét i, ngăn xếp tăng dần"] --> Q{"h[đỉnh ngăn xếp] >= h[i]?"}
    Q -- "Có" --> P["Bật ra"] --> Q
    Q -- "Không" --> J["j = đỉnh ngăn xếp, hoặc -1 nếu rỗng"]
    J --> F["left[i] = left[j] + h[i] * (i - j)"]
    F --> U["Đẩy i vào ngăn xếp"]
```

Lần theo `h = [6, 5, 3, 9, 2, 7]` cho mảng `left`:

```mermaid
flowchart LR
    L0["i = 0: j = -1<br/>left = 6"] --> L1["i = 1: bật 0, j = -1<br/>left = 5 * 2 = 10"]
    L1 --> L2["i = 2: bật 1, j = -1<br/>left = 3 * 3 = 9"]
    L2 --> L3["i = 3: j = 2<br/>left = 9 + 9 = 18"]
    L3 --> L4["i = 4: bật 3, 2, j = -1<br/>left = 2 * 5 = 10"]
    L4 --> L5["i = 5: j = 4<br/>left = 10 + 7 = 17"]
```

Làm tương tự từ phải được `right = [21, 15, 10, 13, 4, 7]` (với `right[3] = 9 + 2 + 2`). Tại đỉnh `i = 3`: `18 + 13 - 9 = 22`, lớn nhất, chính là đáp án.

### Các bước giải

1. Từ trái sang phải với ngăn xếp: bật khi `h[top] >= h[i]`; `j` là đỉnh hoặc `-1`; `left[i] = left[j] + h[i] · (i - j)` (với `left[-1] = 0`); đẩy `i`.
2. Từ phải sang trái tương tự cho `right[i]`, dùng `n` làm chỉ số khi ngăn xếp rỗng.
3. Trả về max của `left[i] + right[i] - h[i]`. Tổng tới khoảng 10¹⁴ nên C# dùng `long`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra mỗi ngăn xếp một lần.
- **Bộ nhớ:** O(n) cho hai mảng và ngăn xếp.

### Sau bài này bạn nên biết

- Khi lời giải O(n²) có dạng "min chạy từ mỗi điểm", ngăn xếp đơn điệu thường đưa về O(n).
- Mẫu truy hồi `f[i] = f[j] + h[i] · (i - j)` với `j` là phần tử nhỏ hơn gần nhất xuất hiện ở rất nhiều bài.
- Phân biệt `>=` và `>` khi bật ngăn xếp: ở đây bật cả phần tử bằng nhau để `j` là phần tử **nhỏ hơn hẳn**.
- Tách "núi" tại đỉnh thành tiền tố tăng và hậu tố giảm là kỹ thuật dùng lại được.

### Bài nâng cao gợi ý

- [84. Largest Rectangle in Histogram](#p0084): hình chữ nhật lớn nhất trong biểu đồ cột, bài gốc của ngăn xếp đơn điệu.
- [907. Sum of Subarray Minimums](#p0907): cùng ý tưởng "mỗi phần tử làm min cho bao nhiêu đoạn".
- [1856. Maximum Subarray Min-Product](#p1856): ngăn xếp đơn điệu kết hợp tổng tiền tố.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): một bài khác dùng tiền tố/hậu tố hoặc ngăn xếp trên các cột.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p2940"></a>2940. Find Building Where Alice and Bob Can Meet

**Độ khó:** Khó · **Tag:** Array, Binary Search, Stack, Binary Indexed Tree, Segment Tree, Heap (Priority Queue), Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/) · [Lời giải 4 ngôn ngữ](../../hard/2940-find-building-where-alice-and-bob-can-meet/) · **[▶ Xem hoạt hình](../../hard/2940-find-building-where-alice-and-bob-can-meet/animation.html)**

### Bài toán hỏi gì

Các tòa nhà xếp thành hàng với chiều cao cho trước. Từ tòa `i` có thể nhảy sang tòa `j > i` nếu tòa `j` **cao hơn hẳn**. Mỗi truy vấn cho vị trí của Alice và Bob; tìm chỉ số **nhỏ nhất** của tòa nhà mà cả hai cùng đến được (đứng yên cũng tính), hoặc `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `leftmostBuildingQueries(heights: int[], queries: int[][]) → int[]`

```text
heights = [6, 4, 8, 5, 2, 7]
queries = [[0, 1], [0, 3], [2, 4], [3, 4], [2, 2]]
→ [2, 5, -1, 5, 2]

heights = [5, 3, 8, 2, 6, 1, 4, 6]
queries = [[0, 7], [3, 5], [5, 2], [3, 0], [1, 6]]
→ [7, 6, -1, 4, 6]

heights = [1], queries = [[0, 0]]
→ [0]
```

### Giải thích ví dụ

Truy vấn `[0, 1]`: từ tòa cao 6 và tòa cao 4 đều nhảy được tới tòa 2 cao 8. Truy vấn `[0, 3]`: gặp nhau ở tòa 5, vì 7 cao hơn cả 6 lẫn 5. Truy vấn `[2, 4]`: Alice ở tòa cao nhất nên kẹt lại, còn Bob ở bên phải không quay lại được, kết quả `-1`. Truy vấn `[3, 4]` gặp ở tòa 5, còn `[2, 2]` đã đứng chung ở tòa 2.

### Giới hạn

- `1 ≤ heights.length ≤ 5·10⁴`
- `1 ≤ heights[i] ≤ 10⁹`
- `1 ≤ queries.length ≤ 5·10⁴`
- `queries[i] = [a_i, b_i]`
- `0 ≤ a_i, b_i ≤ heights.length - 1`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, quét sang phải tìm tòa đầu tiên phù hợp: O(n) mỗi truy vấn, tổng O(n·q) với n, q tới 5·10⁴. Quá chậm.
- **Rút gọn từng truy vấn:** sắp sao cho `a ≤ b`.
  - `a = b`: gặp nhau ngay tại `b`.
  - `heights[a] < heights[b]`: Alice nhảy thẳng tới `b`; Bob không đi lùi được, nên không có tòa nào bên trái `b` mà Bob đến được. Đáp án là `b`.
  - Còn lại `heights[a] ≥ heights[b]`: điểm gặp phải là một `j > b` cao hơn `heights[a]` (tự động cao hơn `heights[b]`). Câu hỏi trở thành: **tòa đầu tiên sau `b` cao hơn ngưỡng `need`**.
- **Câu hỏi "phần tử lớn hơn đầu tiên bên phải"** gợi ý **ngăn xếp đơn điệu**. Nhưng ngưỡng ở đây không phải `heights[b]` mà là `heights[a]` bất kỳ, nên cần thêm **tìm kiếm nhị phân** trên ngăn xếp.
- **Xử lý ngoại tuyến:** gom truy vấn theo `b`, quét `i` từ phải sang trái. Khi đứng ở `i`, ngăn xếp chứa các tòa bên phải `i` không bị một tòa gần hơn và cao bằng hoặc hơn che khuất; chiều cao tăng dần từ đỉnh (gần nhất) xuống đáy (xa nhất). Tòa đầu tiên cao hơn `need` chắc chắn nằm trong ngăn xếp, và các tòa cao hơn `need` tạo thành một khối liền ở phía đáy, nên tìm nhị phân lấy phần tử gần nhất của khối đó.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu cho bài "phần tử lớn hơn kế tiếp" ([739. Daily Temperatures](#p0739)).
- Tìm kiếm nhị phân trên dãy đơn điệu.
- Xử lý truy vấn ngoại tuyến: sắp xếp hoặc gom truy vấn theo một khóa.

### Ý tưởng và sơ đồ

Phân loại truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn (a, b), sắp a ≤ b"] --> E{"a = b ?"}
    E -- "Có" --> R1(["Đáp án b"])
    E -- "Không" --> L{"heights[a] < heights[b] ?"}
    L -- "Có" --> R2(["Đáp án b"])
    L -- "Không" --> P["Gửi (need = heights[a]) vào danh sách chờ của b"]
```

Lần theo `heights = [6, 4, 8, 5, 2, 7]`, truy vấn `(0, 3)` với `need = 6`, xử lý khi quét tới `i = 3`:

```mermaid
flowchart LR
    S5["i = 5: đẩy 5<br/>stack = [5]"] --> S4["i = 4: đẩy 4<br/>stack = [5, 4]"]
    S4 --> S3["i = 3: trả lời need = 6<br/>chiều cao 7, 2: chỉ tòa 5 lớn hơn 6"]
    S3 --> R(["Đáp án 5"])
```

Sau khi trả lời, ở `i = 3` ta bỏ tòa 4 (cao 2 ≤ 5) rồi đẩy 3, ngăn xếp thành `[5, 3]` với chiều cao `7, 5`.

### Các bước giải

1. Với mỗi truy vấn: sắp `a ≤ b`, trả lời ngay hai trường hợp dễ, còn lại thêm `(heights[a], chỉ số truy vấn)` vào danh sách chờ của `b`.
2. Quét `i` từ `n - 1` về `0`:
   - với mỗi truy vấn chờ ở `i`, tìm nhị phân trên ngăn xếp phần tử gần nhất có chiều cao `> need`, không có thì `-1`;
   - bỏ khỏi đỉnh các tòa có chiều cao `≤ heights[i]`, rồi đẩy `i`.
3. Trả về mảng đáp án.

### Độ phức tạp

- **Thời gian:** O((n + q) log n): mỗi tòa vào ra ngăn xếp một lần, mỗi truy vấn một lần tìm nhị phân.
- **Bộ nhớ:** O(n + q).

### Sau bài này bạn nên biết

- Rút gọn truy vấn bằng phân tích trường hợp trước, rồi mới chọn cấu trúc dữ liệu.
- Ngăn xếp đơn điệu được duy trì từ phải sang trái là **danh sách mọi ứng viên "lớn hơn kế tiếp"**, và vì nó đơn điệu nên có thể tìm nhị phân với ngưỡng tùy ý.
- Cách khác: quét trái sang phải với **hàng đợi ưu tiên** theo `need`, hoặc cây phân đoạn lưu giá trị lớn nhất rồi đi xuống tìm vị trí đầu tiên.
- Cẩn thận "cao hơn hẳn" là `>` chứ không phải `≥`.

### Bài nâng cao gợi ý

- [739. Daily Temperatures](#p0739): ngăn xếp đơn điệu cơ bản cho "lớn hơn kế tiếp".
- [496. Next Greater Element I](#p0496): biến thể đơn giản với truy vấn trên một tập con.
- [2736. Maximum Sum Queries](#p2736): truy vấn ngoại tuyến kết hợp ngăn xếp đơn điệu và tìm kiếm nhị phân, mức khó tương tự.

### Bài liên quan (cùng tag)

- [2736. Maximum Sum Queries](#p2736) (Array, Binary Indexed Tree, Binary Search, Monotonic Stack, Segment Tree, Stack)
- [4055. Count Shadow Pairs II](17-sap-xep-heap-chia-de-tri.md#p4055) (Array, Binary Indexed Tree, Binary Search, Monotonic Stack, Segment Tree, Stack)
- [2454. Next Greater Element IV](#p2454) (Array, Binary Search, Heap (Priority Queue), Monotonic Stack, Stack)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Heap (Priority Queue), Segment Tree)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Indexed Tree, Binary Search, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Indexed Tree, Binary Search, Segment Tree)

---

## <a id="p2945"></a>2945. Find Maximum Non-decreasing Array Length

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Stack, Queue, Monotonic Stack, Prefix Sum, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/find-maximum-non-decreasing-array-length/) · [Lời giải 4 ngôn ngữ](../../hard/2945-find-maximum-non-decreasing-array-length/) · **[▶ Xem hoạt hình](../../hard/2945-find-maximum-non-decreasing-array-length/animation.html)**

### Bài toán hỏi gì

Cho mảng số dương. Mỗi thao tác thay một đoạn liên tiếp bằng tổng của nó, làm bao nhiêu lần tùy ý. Tìm độ dài lớn nhất mà mảng có thể có khi nó **không giảm**. Nói cách khác: cắt mảng thành nhiều đoạn liên tiếp nhất sao cho tổng các đoạn không giảm từ trái sang phải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMaximumLength(nums: int[]) → int`

```text
nums = [5, 2, 2]
→ 1

nums = [1, 2, 3, 4]
→ 4

nums = [4, 3, 2, 6]
→ 3
```

### Giải thích ví dụ

Giữ nguyên `[5, 2, 2]` thì bị giảm từ 5 xuống 2. Cắt làm hai đoạn cũng không được: `5` và `2 + 2 = 4` giảm, `5 + 2 = 7` và `2` cũng giảm. Chỉ còn cách gộp tất cả thành `[9]`, độ dài 1.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách cắt, 2ⁿ⁻¹ khả năng. Quy hoạch động O(n²) theo điểm cắt cuối cũng quá chậm với n tới 10⁵.
- **Tham lam cắt sớm thì sai:** cắt đoạn ngắn nhất có thể từ trái sang không phải lúc nào cũng tốt. Với `[3, 1, 4, 4]`, cắt `[3]` trước buộc đoạn sau là `[1, 4] = 5`, rồi `4` cuối nhỏ hơn 5 nên chỉ được 2 đoạn; trong khi `[3, 1], [4], [4]` cho 3 đoạn. Đoạn đầu dài hơn một chút lại giúp các đoạn sau nhỏ hơn. Cần trạng thái ghi nhớ nhiều hơn.
- **Trạng thái:** với `pre` là tổng tiền tố, gọi `f[i]` = số đoạn nhiều nhất cho `i` phần tử đầu, `last[i]` = tổng của đoạn cuối trong cách cắt đó.
- **Quan sát 1 (tham lam trên đoạn cuối):** trong các cách cắt tiền tố, cách tốt nhất là cách có nhiều đoạn nhất, và giữa chúng chọn **đoạn cuối nhỏ nhất**: đoạn cuối nhỏ thì đoạn tiếp theo dễ thỏa điều kiện hơn. Thêm nữa, `f` không giảm theo `i` (gộp phần thừa vào đoạn cuối).
- **Quan sát 2 (chọn điểm cắt muộn nhất):** điểm cắt `j` nối được đoạn `nums[j..i)` khi `pre[i] - pre[j] ≥ last[j]`, tức `pre[i] ≥ pre[j] + last[j]`. Vì `f` không giảm, `j` **muộn nhất** thỏa điều kiện vừa cho nhiều đoạn nhất vừa cho đoạn mới nhỏ nhất.
- **Quan sát 3 (hàng đợi đơn điệu):** đặt `key[j] = pre[j] + last[j]`. Nếu `j1 < j2` mà `key[j1] ≥ key[j2]` thì `j1` vô dụng: lúc nào `j1` thỏa thì `j2` cũng thỏa và muộn hơn. Giữ hàng đợi các `j` có `key` tăng dần. Vì `pre[i]` chỉ tăng, điểm nào đã thỏa thì luôn thỏa: đẩy đầu hàng đợi tiến lên khi phần tử **thứ hai** cũng thỏa.

### Kiến thức cần có trước

- Tổng tiền tố.
- Quy hoạch động với tối ưu hóa bằng hàng đợi đơn điệu ([1696. Jump Game VI](#p1696)).
- Lập luận "trội" (dominance): loại bỏ ứng viên không bao giờ tốt hơn ứng viên khác.

### Ý tưởng và sơ đồ

Một bước tính `f[i]`:

```mermaid
flowchart TD
    A["Xét i, biết pre[i]"] --> Q{"Phần tử thứ hai q[1] có<br/>key ≤ pre[i] ?"}
    Q -- "Có" --> P["Bỏ đầu hàng đợi"] --> Q
    Q -- "Không" --> J["j = đầu hàng đợi"]
    J --> F["f[i] = f[j] + 1<br/>last[i] = pre[i] - pre[j]"]
    F --> T["Bỏ ở đuôi các điểm có key ≥ pre[i] + last[i]"]
    T --> U["Đẩy i vào đuôi"]
```

Lần theo `nums = [4, 3, 2, 6]`, `pre = [0, 4, 7, 9, 15]`:

```mermaid
flowchart LR
    I1["i=1: j=0<br/>f=1, last=4, key=8"] --> I2["i=2: pre=7 < 8, j=0<br/>f=1, last=7, key=14"]
    I2 --> I3["i=3: pre=9 ≥ 8, j=1<br/>f=2, last=5, key=14"]
    I3 --> I4["i=4: pre=15 ≥ 14, j=3<br/>f=3, last=6"]
    I4 --> R(["Đáp án 3: [4], [3,2], [6]"])
```

Ở `i = 3`, điểm 2 có `key = 14` không nhỏ hơn `key` mới 14 nên bị loại khỏi đuôi; đến `i = 4` đầu hàng đợi tiến tới điểm 3.

### Các bước giải

1. Tính `pre`; hàng đợi bắt đầu với điểm `0` (`f[0] = last[0] = 0`).
2. Với `i = 1..n`: tiến đầu hàng đợi khi phần tử thứ hai có `key ≤ pre[i]`; lấy `j` là đầu; `f[i] = f[j] + 1`, `last[i] = pre[i] - pre[j]`; bỏ đuôi có `key ≥ pre[i] + last[i]`; đẩy `i`.
3. Trả về `f[n]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra hàng đợi một lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Kết hợp "số đoạn lớn nhất" với "đoạn cuối nhỏ nhất" là cách chọn trạng thái tham lam bên trong quy hoạch động.
- Khi điều kiện chuyển có dạng `pre[i] ≥ key[j]` với `pre[i]` tăng dần, nghĩ tới hàng đợi đơn điệu (hoặc tìm kiếm nhị phân trên ngăn xếp đơn điệu).
- Tổng có thể tới khoảng 10¹⁰: dùng `long` trong C#.
- Một lời giải O(n log n) bằng tìm kiếm nhị phân cũng được chấp nhận; hàng đợi chỉ là bước tối ưu cuối.

### Bài nâng cao gợi ý

- [1696. Jump Game VI](#p1696): quy hoạch động tối ưu bằng hàng đợi đơn điệu, bước đệm dễ hơn.
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862): tổng tiền tố kết hợp hàng đợi đơn điệu với lập luận trội tương tự.
- [2289. Steps to Make Array Non-decreasing](#p2289): một bài khác về mảng không giảm, dùng ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [3826. Minimum Partition Score](10-quy-hoach-dong.md#p3826) (Array, Binary Search, Dynamic Programming, Monotonic Queue, Prefix Sum, Queue)
- [3956. Maximum Sum of M Non-Overlapping Subarrays I](10-quy-hoach-dong.md#p3956) (Array, Binary Search, Dynamic Programming, Monotonic Queue, Prefix Sum, Queue)
- [3957. Maximum Sum of M Non-Overlapping Subarrays II](10-quy-hoach-dong.md#p3957) (Array, Binary Search, Dynamic Programming, Monotonic Queue, Prefix Sum, Queue)
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862) (Array, Binary Search, Monotonic Queue, Prefix Sum, Queue)
- [1687. Delivering Boxes from Storage to Ports](10-quy-hoach-dong.md#p1687) (Array, Dynamic Programming, Monotonic Queue, Prefix Sum, Queue)
- [2398. Maximum Number of Robots Within Budget](03-cua-so-truot.md#p2398) (Array, Binary Search, Monotonic Queue, Prefix Sum, Queue)

---

## <a id="p3113"></a>3113. Find the Number of Subarrays Where Boundary Elements Are Maximum

**Độ khó:** Khó · **Tag:** Array, Binary Search, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/) · [Lời giải 4 ngôn ngữ](../../hard/3113-find-the-number-of-subarrays-where-boundary-elements-are-maximum/) · **[▶ Xem hoạt hình](../../hard/3113-find-the-number-of-subarrays-where-boundary-elements-are-maximum/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con mà **phần tử đầu và phần tử cuối đều bằng giá trị lớn nhất** của mảng con đó. Mảng con một phần tử luôn được tính.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfSubarrays(nums: int[]) → int`

```text
nums = [1, 4, 3, 3, 2]
→ 6

nums = [3, 3, 3]
→ 6

nums = [1]
→ 1
```

### Giải thích ví dụ

Năm mảng con một phần tử đều được tính. Ngoài ra chỉ có `[3, 3]` có hai đầu bằng nhau và bằng giá trị lớn nhất của nó. Tổng cộng 6.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp `(i, j)`, vừa đi vừa giữ max, O(n²). Với n cỡ 10^5 là quá chậm.
- **Cố định đầu phải:** đứng ở `j` với giá trị `x`. Đầu trái `i` hợp lệ khi `nums[i] == x` và **không có phần tử nào ở giữa lớn hơn `x`**. Vậy câu hỏi là: có bao nhiêu bản sao của `x` ở bên trái mà chưa bị một giá trị lớn hơn "che khuất"?
- **Ai bị che khuất mãi mãi?** Khi `x` xuất hiện, mọi giá trị nhỏ hơn `x` ở bên trái sẽ không bao giờ làm đầu trái hợp lệ cho bất kỳ `j` nào sau này nữa, vì `x` nằm giữa và lớn hơn chúng. Có thể vứt chúng đi.
- Đây chính là điều kiện của **ngăn xếp đơn điệu giảm**: giữ các giá trị giảm ngặt từ đáy lên đỉnh, mỗi giá trị kèm **số bản sao còn nhìn thấy được**. Khi `x` tới: bỏ các giá trị nhỏ hơn, rồi nếu đỉnh bằng `x` thì tăng bộ đếm, nếu không thì đẩy `(x, 1)`. Bộ đếm ở đỉnh chính là số đầu trái hợp lệ cho `j` (kể cả chính `j`).
- Tag "Binary Search" gợi ý một cách khác (gom chỉ số theo giá trị rồi tìm phần tử lớn hơn gần nhất), nhưng ngăn xếp cho lời giải O(n) gọn hơn.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu, như trong [739. Daily Temperatures](#p0739).
- Kỹ thuật đếm mảng con bằng cách cố định đầu phải.
- Đếm cặp phần tử bằng nhau: thêm bản sao thứ `c` tạo ra `c` cặp mới (kể cả với chính nó).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 1, 2, 1, 2]`, kết quả 8:

```mermaid
flowchart LR
    A["2: đẩy (2,1)<br/>+1, tổng 1"] --> B["1: đẩy (1,1)<br/>+1, tổng 2"]
    B --> C["2: bỏ (1,1)<br/>(2,2), +2, tổng 4"]
    C --> D["1: đẩy (1,1)<br/>+1, tổng 5"]
    D --> E["2: bỏ (1,1)<br/>(2,3), +3, tổng 8"]
```

Các bước cho mỗi phần tử:

```mermaid
flowchart TD
    X["Đọc x"] --> P{"Đỉnh nhỏ hơn x?"}
    P -- "Có" --> POP["Bỏ đỉnh"] --> P
    P -- "Không" --> Q{"Đỉnh bằng x?"}
    Q -- "Có" --> INC["Tăng bộ đếm ở đỉnh"]
    Q -- "Không" --> PUSH["Đẩy (x, 1)"]
    INC --> ADD["Cộng bộ đếm ở đỉnh vào đáp án"]
    PUSH --> ADD
```

### Các bước giải

1. Ngăn xếp các cặp `(giá trị, số lượng)`, giá trị giảm ngặt từ đáy lên.
2. Với mỗi `x`: bỏ đỉnh khi giá trị đỉnh nhỏ hơn `x`.
3. Nếu đỉnh bằng `x`, tăng số lượng; nếu không, đẩy `(x, 1)`.
4. Cộng số lượng ở đỉnh vào đáp án.
5. Trả về đáp án dưới dạng số 64 bit.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử vào và ra ngăn xếp nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Đếm mảng con theo điều kiện về max/min: cố định một đầu rồi hỏi "phần tử nào còn **nhìn thấy được**" là lối dẫn tự nhiên tới ngăn xếp đơn điệu.
- Gộp các giá trị bằng nhau thành một ô có bộ đếm giúp ngăn xếp gọn và đếm nhanh.
- Kết quả có thể tới khoảng n²/2 (mảng toàn giá trị bằng nhau), cần `long`.

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](#p0907): ngăn xếp đơn điệu để tính đóng góp của mỗi phần tử khi là min.
- [2104. Sum of Subarray Ranges](#p2104): dùng hai ngăn xếp cho cả max và min.
- [1856. Maximum Subarray Min-Product](#p1856): ngăn xếp đơn điệu kết hợp tổng tiền tố.

### Bài liên quan (cùng tag)

- [456. 132 Pattern](#p0456) (Array, Binary Search, Monotonic Stack, Stack)
- [1574. Shortest Subarray to be Removed to Make Array Sorted](02-hai-con-tro.md#p1574) (Array, Binary Search, Monotonic Stack, Stack)
- [1793. Maximum Score of a Good Subarray](02-hai-con-tro.md#p1793) (Array, Binary Search, Monotonic Stack, Stack)
- [2454. Next Greater Element IV](#p2454) (Array, Binary Search, Monotonic Stack, Stack)
- [2736. Maximum Sum Queries](#p2736) (Array, Binary Search, Monotonic Stack, Stack)
- [2940. Find Building Where Alice and Bob Can Meet](#p2940) (Array, Binary Search, Monotonic Stack, Stack)

---

## <a id="p3170"></a>3170. Lexicographically Minimum String After Removing Stars

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Stack, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/) · [Lời giải 4 ngôn ngữ](../../medium/3170-lexicographically-minimum-string-after-removing-stars/) · **[▶ Xem hoạt hình](../../medium/3170-lexicographically-minimum-string-after-removing-stars/animation.html)**

### Bài toán hỏi gì

Chuỗi gồm chữ thường và dấu `*`. Mỗi dấu `*` phải bị xóa cùng với một chữ **nhỏ nhất** nằm bên trái nó. Cần chọn xóa những chữ nào để chuỗi còn lại nhỏ nhất theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `clearStars(s: string) → string`

```text
s = "aaba*"
→ "aab"

s = "abc"
→ "abc"

s = "a*"
→ ""
```

### Giải thích ví dụ

Dấu `*` buộc xóa một chữ `a`, chữ nhỏ nhất trong `"aaba"`. Xóa chữ `a` ngay trước dấu `*` thì còn `"aab"`; xóa một trong hai chữ `a` ở đầu thì còn `"aba"`, lớn hơn. Vì vậy chọn `"aab"`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường và `'*'`
- Dữ liệu bảo đảm có thể xóa hết mọi ký tự `'*'`

### Cách nghĩ

- **Phần bị ép buộc:** giá trị chữ bị xóa đã cố định, đó là chữ nhỏ nhất bên trái dấu `*`. Tự do duy nhất là chọn **bản sao nào** khi chữ nhỏ nhất xuất hiện nhiều lần.
- **Thử với ví dụ nhỏ:** `"aba*"`. Xóa chữ `a` đầu tiên được `"ba"`; xóa chữ `a` thứ hai được `"ab"`. Rõ ràng xóa bản **muộn nhất** tốt hơn.
- **Vì sao luôn như vậy:** xóa một bản sao sớm khiến các chữ phía sau dịch lên chiếm chỗ của nó. Chữ dịch lên không nhỏ hơn chữ bị xóa (vì chữ bị xóa là nhỏ nhất), nên tiền tố bị "đội giá" sớm hơn. Xóa bản muộn nhất giữ nguyên tiền tố lâu nhất có thể. Đây là lập luận tham lam theo vị trí đầu tiên khác nhau.
- **Cấu trúc dữ liệu:** ta cần trả lời nhanh "chữ nhỏ nhất còn sống là gì, và bản sao muộn nhất của nó ở đâu". Giữ **26 ngăn xếp**, mỗi chữ một ngăn chứa các vị trí còn sống. Đỉnh ngăn xếp chính là bản muộn nhất. Duyệt từ `a` đến `z` tìm ngăn khác rỗng đầu tiên mất tối đa 26 bước.
- Có thể dùng hàng đợi ưu tiên theo cặp (chữ, -vị trí), nhưng 26 ngăn xếp đơn giản và nhanh hơn.

### Kiến thức cần có trước

- Ngăn xếp: lấy phần tử thêm vào gần nhất.
- So sánh chuỗi theo thứ tự từ điển: quyết định bởi vị trí đầu tiên khác nhau.
- Kỹ thuật đánh dấu xóa rồi dựng lại chuỗi, tránh xóa giữa chuỗi tốn O(n).

### Ý tưởng và sơ đồ

Lần theo `s = "aaba*"`: các ngăn xếp sau khi đọc bốn chữ đầu là `a: [0, 1, 3]`, `b: [2]`. Dấu `*` tìm ngăn `a` và lấy đỉnh là vị trí 3.

```mermaid
flowchart LR
    A["Đọc a, a, b, a<br/>a: [0,1,3]<br/>b: [2]"] --> B["Gặp *<br/>chữ nhỏ nhất còn: a"]
    B --> C["Lấy đỉnh ngăn a:<br/>xóa vị trí 3"]
    C --> R(["Còn lại 'aab'"])
```

Quy trình cho mỗi ký tự:

```mermaid
flowchart TD
    X["Ký tự tại i"] --> Q{"Là dấu *?"}
    Q -- "Không" --> P["Đẩy i vào ngăn của chữ đó"]
    Q -- "Có" --> S["Đánh dấu xóa i"]
    S --> F["Tìm ngăn khác rỗng<br/>từ a đến z"]
    F --> POP["Lấy đỉnh, đánh dấu xóa vị trí đó"]
```

### Các bước giải

1. Tạo 26 ngăn xếp rỗng và mảng `removed` toàn `false`.
2. Duyệt `i` từ trái sang phải: chữ thì đẩy `i` vào ngăn của nó.
3. Gặp `*`: đánh dấu `removed[i]`, tìm chữ nhỏ nhất có ngăn khác rỗng, lấy đỉnh và đánh dấu xóa vị trí đó.
4. Ghép các ký tự chưa bị đánh dấu thành chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(26 · n): mỗi dấu `*` quét tối đa 26 ngăn.
- **Bộ nhớ:** O(n) cho các ngăn xếp và mảng đánh dấu.

### Sau bài này bạn nên biết

- Khi tham lam có phần "bị ép" và phần "tự chọn", hãy tách riêng phần tự chọn và lập luận bằng vị trí khác nhau đầu tiên.
- Bảng chữ cái nhỏ (26) cho phép thay hàng đợi ưu tiên bằng mảng 26 ngăn xếp.
- Đừng xóa trực tiếp trong chuỗi khi duyệt; đánh dấu rồi dựng lại một lần là O(n).

### Bài nâng cao gợi ý

- [3174. Clear Digits](01-mang-va-bang-bam.md#p3174): bản dễ hơn, mỗi ký tự xóa chữ gần nhất bên trái, chỉ cần một ngăn xếp.
- [2390. Removing Stars From a String](04-xu-ly-chuoi.md#p2390): dấu `*` xóa ký tự gần nhất bên trái, cùng mẫu ngăn xếp.
- [402. Remove K Digits](#p0402): tham lam theo thứ tự từ điển với ngăn xếp đơn điệu.
- [316. Remove Duplicate Letters](#p0316): chuỗi nhỏ nhất theo từ điển với ràng buộc mỗi chữ giữ đúng một lần.

### Bài liên quan (cùng tag)

- [767. Reorganize String](11-tham-lam.md#p0767) (Greedy, Hash Table, Heap (Priority Queue), String)
- [2182. Construct String With Repeat Limit](04-xu-ly-chuoi.md#p2182) (Greedy, Hash Table, Heap (Priority Queue), String)
- [2434. Using a Robot to Print the Lexicographically Smallest String](#p2434) (Greedy, Hash Table, Stack, String)
- [2813. Maximum Elegance of a K-Length Subsequence](11-tham-lam.md#p2813) (Greedy, Hash Table, Heap (Priority Queue), Stack)
- [3081. Replace Question Marks in String to Minimize Its Value](11-tham-lam.md#p3081) (Greedy, Hash Table, Heap (Priority Queue), String)
- [3816. Lexicographically Smallest String After Deleting Duplicate Characters](04-xu-ly-chuoi.md#p3816) (Greedy, Hash Table, Stack, String)

---

## <a id="p3229"></a>3229. Minimum Operations to Make Array Equal to Target

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-equal-to-target/) · [Lời giải 4 ngôn ngữ](../../hard/3229-minimum-operations-to-make-array-equal-to-target/) · **[▶ Xem hoạt hình](../../hard/3229-minimum-operations-to-make-array-equal-to-target/animation.html)**

### Bài toán hỏi gì

Mỗi thao tác chọn một đoạn con liên tiếp và cộng 1 vào mọi phần tử của đoạn, hoặc trừ 1 khỏi mọi phần tử của đoạn. Tìm số thao tác ít nhất để biến `nums` thành `target`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumOperations(nums: int[], target: int[]) → int`

```text
nums = [3, 5, 1, 2], target = [4, 6, 2, 4]
→ 2

nums = [1, 3, 2], target = [2, 1, 4]
→ 5

nums = [5], target = [5]
→ 0
```

### Giải thích ví dụ

Các phần tử cần tăng thêm lần lượt 1, 1, 1, 2. Cộng 1 cho cả mảng được `[4, 6, 2, 3]`, rồi cộng 1 cho riêng phần tử cuối được `[4, 6, 2, 4]`. Phần tử cuối cần tăng 2 nên không thể ít hơn 2 thao tác.

### Giới hạn

- `1 ≤ nums.length = target.length ≤ 10⁵`
- `1 ≤ nums[i], target[i] ≤ 10⁸`

### Cách nghĩ

- **Rút gọn:** chỉ lượng cần thay đổi `d[i] = target[i] - nums[i]` là quan trọng. Bài trở thành: từ mảng toàn 0, dùng ít thao tác cộng/trừ 1 trên đoạn nhất để tạo ra `d`.
- **Trường hợp chỉ có số dương:** đây là bài "xếp gạch" kinh điển. Hình dung `d` như các cột cao; một thao tác là đặt một thanh gạch nằm ngang phủ một đoạn. Đi từ trái sang phải: nếu cột `i` không cao hơn cột `i-1`, mọi thanh gạch cần cho cột `i` có thể là **kéo dài** của thanh gạch ở cột `i-1`. Chỉ khi cột cao lên, phần chênh `d[i] - d[i-1]` mới cần thanh gạch mới.
- **Có cả số âm:** một thao tác cộng và một thao tác trừ không bao giờ nên phủ lên nhau (chúng triệt tiêu nhau, lãng phí). Vậy các đoạn dương và đoạn âm được xử lý độc lập, cùng một quy tắc với giá trị tuyệt đối.
- **Khi đổi dấu** (hoặc phần tử trước bằng 0), không có thao tác nào kéo dài được, nên phải trả toàn bộ `|d[i]|`.
- Kết hợp lại: một lượt duyệt, mỗi bước cộng `max(0, |d[i]| - |d[i-1]|)` nếu cùng dấu, ngược lại cộng `|d[i]|`.

### Kiến thức cần có trước

- Mảng hiệu: thao tác trên đoạn tương ứng với hai thay đổi ở hai đầu.
- Bài nền tảng [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526) (chỉ có thao tác cộng).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, 2]`, `target = [2, 1, 4]`: `d = [1, -2, 2]`.

```mermaid
flowchart LR
    S["prev = 0, res = 0"] --> A["d = 1<br/>khác dấu với 0<br/>res += 1 → 1"]
    A --> B["d = -2<br/>đổi dấu<br/>res += 2 → 3"]
    B --> C["d = 2<br/>đổi dấu<br/>res += 2 → 5"]
    C --> R(["5 thao tác"])
```

Ví dụ `nums = [3, 5, 1, 2]`, `target = [4, 6, 2, 4]`: `d = [1, 1, 1, 2]`, toàn dương.

```mermaid
flowchart LR
    A["d = 1<br/>res = 1"] --> B["d = 1<br/>cùng dấu, không cao hơn<br/>kéo dài, res = 1"]
    B --> C["d = 1<br/>kéo dài, res = 1"]
    C --> D["d = 2<br/>cao hơn 1<br/>res += 1 → 2"]
    D --> R(["2 thao tác"])
```

Quy tắc mỗi bước:

```mermaid
flowchart TD
    X["d = target[i] - nums[i]"] --> Q{"d và prev cùng dấu (khác 0)?"}
    Q -- "Có" --> U["res += max(0, |d| - |prev|)"]
    Q -- "Không" --> V["res += |d|"]
    U --> P["prev = d"]
    V --> P
```

### Các bước giải

1. Đặt `prev = 0`, `res = 0` (kiểu 64 bit).
2. Với mỗi `i`, tính `d = target[i] - nums[i]`.
3. Nếu `d` và `prev` cùng dấu dương hoặc cùng dấu âm: `res += max(0, |d| - |prev|)`; ngược lại `res += |d|`.
4. Gán `prev = d`, sang phần tử tiếp theo. Cuối cùng trả về `res`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu "xếp gạch": số thao tác trên đoạn ít nhất để tạo một dãy không âm bằng tổng các **bước tăng** (rising edges) của dãy, tính từ 0.
- Khi có hai loại thao tác ngược nhau, hãy kiểm tra xem chúng có nên chồng lên nhau không; thường là không, và bài tách thành các phần độc lập.
- Tổng có thể tới 10^8 * 10^5: cần 64 bit trong C#; JavaScript an toàn vì nhỏ hơn 2^53.
- Kiểm tra "cùng dấu" bằng `d * prev > 0` gọn nhưng có thể tràn ở ngôn ngữ khác; so sánh từng dấu an toàn hơn.

### Bài nâng cao gợi ý

- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526): phiên bản chỉ có thao tác cộng, chính là mẫu xếp gạch.
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): chiều ngược lại, áp dụng nhiều thao tác trên đoạn bằng mảng hiệu.
- [3224. Minimum Array Changes to Make Differences Equal](01-mang-va-bang-bam.md#p3224): cũng dùng tư duy mảng hiệu để đếm chi phí.

### Bài liên quan (cùng tag)

- [1130. Minimum Cost Tree From Leaf Values](#p1130) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [3638. Maximum Balanced Shipments](11-tham-lam.md#p3638) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack)

---

## <a id="p3412"></a>3412. Find Mirror Score of a String

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-mirror-score-of-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/3412-find-mirror-score-of-a-string/) · **[▶ Xem hoạt hình](../../medium/3412-find-mirror-score-of-a-string/animation.html)**

### Bài toán hỏi gì

"Gương" của một chữ cái là chữ đối xứng với nó ở đầu kia bảng chữ cái (`a` với `z`, `b` với `y`, ...). Duyệt chuỗi từ trái sang phải; tại mỗi vị trí, nếu phía trước còn vị trí **chưa đánh dấu** chứa chữ gương thì ghép với vị trí gần nhất như vậy, đánh dấu cả hai và cộng khoảng cách vào điểm. Trả về tổng điểm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `calculateScore(s: string) → int`

```text
s = "aczzx"
→ 5

s = "abcdef"
→ 0

s = "az"
→ 1
```

### Giải thích ví dụ

Chữ `z` ở chỉ số 2 ghép với `a` ở chỉ số 0, được 2 điểm. Chữ `z` ở chỉ số 3 không còn `a` nào chưa đánh dấu. Chữ `x` ở chỉ số 4 ghép với chữ gương `c` ở chỉ số 1, được 3 điểm. Tổng là 5.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** tại mỗi `i`, quét ngược tìm vị trí gần nhất chưa đánh dấu có chữ gương: O(n²) với n = 10^5 là quá chậm.
- **Đặt câu hỏi đúng:** ta cần "phần tử **gần đây nhất** còn khả dụng, và dùng xong thì loại bỏ". Đó chính là định nghĩa của **ngăn xếp**: phần tử vào sau được lấy ra trước.
- Vì việc ghép chỉ phụ thuộc chữ cái, ta dùng **26 ngăn xếp**, mỗi chữ một ngăn, chứa các chỉ số chưa đánh dấu của chữ đó.
- Tại `i` với chữ `c`: nếu ngăn của `gương(c)` không rỗng, bóc đỉnh `j` (gần nhất), cộng `i - j`; vị trí `i` đã được đánh dấu nên **không** đẩy vào. Ngược lại, đẩy `i` vào ngăn của `c` để chờ ghép sau.
- Một vị trí đã đánh dấu không bao giờ được dùng lại, và việc bóc ra đã loại nó khỏi ngăn xếp, nên các ngăn luôn chứa đúng các vị trí chưa đánh dấu.

### Kiến thức cần có trước

- Ngăn xếp (LIFO).
- Mã ký tự: `gương(c) = 25 - (c - 'a')`.
- Bài ghép cặp bằng ngăn xếp: [20. Valid Parentheses](#p0020).

### Ý tưởng và sơ đồ

Ví dụ `s = "aczzx"`:

```mermaid
flowchart TD
    A["i = 0, 'a': ngăn 'z' rỗng<br/>đẩy 0 vào ngăn 'a'"] --> B["i = 1, 'c': ngăn 'x' rỗng<br/>đẩy 1 vào ngăn 'c'"]
    B --> C["i = 2, 'z': ngăn 'a' có 0<br/>bóc, +2"]
    C --> D["i = 3, 'z': ngăn 'a' rỗng<br/>đẩy 3 vào ngăn 'z'"]
    D --> E["i = 4, 'x': ngăn 'c' có 1<br/>bóc, +3"]
    E --> R(["Tổng 5"])
```

Quyết định tại mỗi vị trí:

```mermaid
flowchart LR
    X["Vị trí i, chữ c"] --> Q{"Ngăn của gương(c)<br/>còn phần tử?"}
    Q -- "Có" --> P["Bóc j, điểm += i - j"]
    Q -- "Không" --> U["Đẩy i vào ngăn của c"]
```

### Các bước giải

1. Tạo 26 ngăn xếp rỗng, `score = 0`.
2. Với mỗi `i`: `m = 25 - c`. Nếu `stacks[m]` không rỗng thì `score += i - stacks[m].pop()`, ngược lại `stacks[c].push(i)`.
3. Trả về `score`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số được đẩy và bóc nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho các ngăn xếp.

### Sau bài này bạn nên biết

- Cụm từ "**gần nhất về phía trước, chưa dùng**" là tín hiệu của ngăn xếp.
- Khi việc ghép chỉ phụ thuộc vào "loại" phần tử, dùng **một ngăn xếp cho mỗi loại** thay vì một ngăn chung.
- Điểm có thể vượt 32 bit (ví dụ nửa đầu toàn `a`, nửa sau toàn `z`): dùng `long` trong C#.

### Bài nâng cao gợi ý

- [20. Valid Parentheses](#p0020): ghép ngoặc bằng ngăn xếp, cùng tinh thần "ghép với phần tử mở gần nhất".
- [1249. Minimum Remove to Make Valid Parentheses](#p1249): ngăn xếp lưu chỉ số để ghép và loại bỏ.
- [2390. Removing Stars From a String](04-xu-ly-chuoi.md#p2390): ngăn xếp mô phỏng việc xóa phần tử gần nhất.
- [1047. Remove All Adjacent Duplicates In String](#p1047): ghép và hủy phần tử liền kề bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [726. Number of Atoms](04-xu-ly-chuoi.md#p0726) (Hash Table, Stack, String)
- [736. Parse Lisp Expression](04-xu-ly-chuoi.md#p0736) (Hash Table, Stack, String)
- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Hash Table, Stack, String)
- [844. Backspace String Compare](02-hai-con-tro.md#p0844) (Simulation, Stack, String)
- [1096. Brace Expansion II](09-quay-lui.md#p1096) (Hash Table, Stack, String)
- [1910. Remove All Occurrences of a Substring](#p1910) (Simulation, Stack, String)

---

## <a id="p3420"></a>3420. Count Non-Decreasing Subarrays After K Operations

**Độ khó:** Khó · **Tag:** Array, Stack, Segment Tree, Queue, Sliding Window, Monotonic Stack, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/count-non-decreasing-subarrays-after-k-operations/) · [Lời giải 4 ngôn ngữ](../../hard/3420-count-non-decreasing-subarrays-after-k-operations/) · **[▶ Xem hoạt hình](../../hard/3420-count-non-decreasing-subarrays-after-k-operations/animation.html)**

### Bài toán hỏi gì

Với mỗi mảng con, ta được tăng các phần tử của nó lên 1 đơn vị, tổng cộng không quá `k` lần (mỗi mảng con xét độc lập). Đếm số mảng con có thể biến thành dãy không giảm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countNonDecreasingSubarrays(nums: int[], k: int) → int`

```text
nums = [6, 3, 1, 2, 4, 4], k = 7
→ 17

nums = [6, 3, 1, 3, 6], k = 4
→ 12

nums = [5], k = 1
→ 1
```

### Giải thích ví dụ

Mảng có 21 mảng con. Bốn mảng cần quá 7 lần tăng là `[6, 3, 1]` (3 + 5 = 8 lần), `[6, 3, 1, 2]` (12 lần), `[6, 3, 1, 2, 4]` (14 lần) và cả mảng (16 lần), vì mọi số sau số 6 đều phải nâng lên 6. Còn lại `21 - 4 = 17`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Chi phí của một mảng con:** cách rẻ nhất là nâng mỗi phần tử lên bằng **giá trị lớn nhất tính từ đầu mảng con tới nó** (prefix max). Vậy chi phí = tổng `prefixMax(i) - nums[i]`. Không bao giờ có lợi khi nâng cao hơn, vì như vậy chỉ làm các phần tử sau phải nâng thêm.
- **Ngây thơ:** tính chi phí cho mọi cặp `(l, r)`: O(n²) với n tới 10^5, quá chậm.
- **Quan sát đơn điệu:** cắt bớt một mảng con ở đầu nào cũng không làm chi phí tăng (bỏ phần tử bên phải thì bớt một số hạng không âm; bỏ phần tử bên trái thì các prefix max chỉ có thể giảm). Vậy với mỗi `l`, các `r` hợp lệ tạo thành một đoạn `l..r(l)`, và khi `l` lùi sang trái thì `r(l)` không tăng. Đây là **hai con trỏ**, với `l` chạy từ phải sang trái.
- **Khó khăn thật sự:** duy trì chi phí khi thêm một phần tử vào **bên trái**: `nums[l]` có thể trở thành prefix max của cả một dải phía sau. Ý tưởng: chia cửa sổ thành các **khối**, mỗi khối là một dải vị trí có cùng prefix max. Giá trị các khối tăng dần từ trái sang phải. Thêm `nums[l]` thì nuốt các khối đầu có giá trị ≤ `nums[l]`, mỗi khối cộng thêm `(nums[l] - giá trị) × độ dài` vào chi phí.
- **Bỏ phần tử bên phải** `nums[r]`: prefix max của nó chính là giá trị khối cuối, nên chi phí giảm `giá trị khối cuối - nums[r]`; khối cuối ngắn đi 1.
- Cấu trúc cần thao tác ở cả hai đầu: một **deque** các khối. Mỗi khối vào và ra một lần, nên tổng thời gian là O(n) khấu hao.

### Kiến thức cần có trước

- Hai con trỏ / cửa sổ trượt với điều kiện đơn điệu.
- Ngăn xếp đơn điệu và kỹ thuật gộp khối: [907. Sum of Subarray Minimums](#p0907).
- Hàng đợi hai đầu (deque): [239. Sliding Window Maximum](03-cua-so-truot.md#p0239).

### Ý tưởng và sơ đồ

Minh họa với một phần của `nums = [6, 3, 1, 2, 4, 4]`: giả sử cửa sổ đang là `[3, 1, 2, 4]`, các khối là `(3, dài 3)` cho `3, 1, 2` và `(4, dài 1)`; chi phí `0 + 2 + 1 + 0 = 3`. Thêm `6` vào bên trái:

```mermaid
flowchart LR
    A["Deque trước:<br/>(3, dài 3) | (4, dài 1)<br/>chi phí 3"] --> B["Thêm 6 bên trái:<br/>nuốt (3, dài 3): +3×3<br/>nuốt (4, dài 1): +2×1"]
    B --> C["Deque sau:<br/>(6, dài 5)<br/>chi phí 3 + 9 + 2 = 14"]
```

Vòng lặp chính cho mỗi `l`:

```mermaid
flowchart TD
    S["l lùi sang trái một bước"] --> G["Gộp các khối đầu có giá trị ≤ nums[l],<br/>cộng chênh lệch × độ dài vào chi phí"]
    G --> P["Đẩy khối mới (nums[l], tổng độ dài) vào đầu deque"]
    P --> Q{"chi phí > k ?"}
    Q -- "Có" --> R["Bỏ nums[r]: chi phí -= giá trị khối cuối - nums[r],<br/>khối cuối ngắn đi 1, r -= 1"]
    R --> Q
    Q -- "Không" --> C["Cộng r - l + 1 vào đáp án"]
```

### Các bước giải

1. `r = n - 1`, `cost = 0`, deque khối rỗng, đáp án `0`.
2. Với `l` từ `n - 1` về `0`:
   - Gộp các khối đầu deque có giá trị ≤ `nums[l]`, cộng `(nums[l] - giá trị) × độ dài` vào `cost`; đẩy khối mới vào đầu.
   - Trong khi `cost > k`: trừ `giá trị khối cuối - nums[r]`, giảm độ dài khối cuối (bỏ khối nếu rỗng), `r -= 1`.
   - Cộng `r - l + 1` vào đáp án.
3. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n) khấu hao: mỗi khối được đẩy và lấy ra nhiều nhất một lần, `r` chỉ đi một chiều.
- **Bộ nhớ:** O(n) cho deque.

### Sau bài này bạn nên biết

- "Chi phí làm dãy không giảm" = tổng `prefixMax - giá trị`. Đây là công thức nền cho nhiều bài tăng/giảm phần tử.
- Khi cửa sổ trượt cần thêm phần tử ở phía "khó" (phía làm thay đổi cả dải giá trị), hãy cho con trỏ chạy theo chiều ngược lại và dùng khối gộp kiểu ngăn xếp đơn điệu.
- Chi phí có thể tới khoảng 10^14 và số mảng con khoảng 5·10^9: dùng kiểu 64 bit.

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](#p0907): nền tảng của ngăn xếp đơn điệu theo khối.
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838): hai con trỏ với chi phí "nâng lên bằng phần tử lớn nhất".
- [2945. Find Maximum Non-decreasing Array Length](#p2945): một bài khó khác về biến dãy thành không giảm, cần DP kết hợp hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [2945. Find Maximum Non-decreasing Array Length](#p2945) (Array, Monotonic Queue, Monotonic Stack, Queue, Stack)
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Monotonic Queue, Queue, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862) (Array, Monotonic Queue, Queue, Sliding Window)
- [1425. Constrained Subsequence Sum](10-quy-hoach-dong.md#p1425) (Array, Monotonic Queue, Queue, Sliding Window)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](03-cua-so-truot.md#p1438) (Array, Monotonic Queue, Queue, Sliding Window)
- [1499. Max Value of Equation](03-cua-so-truot.md#p1499) (Array, Monotonic Queue, Queue, Sliding Window)

---

## <a id="p3430"></a>3430. Maximum and Minimum Sums of at Most Size K Subarrays

**Độ khó:** Khó · **Tag:** Array, Math, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/) · [Lời giải 4 ngôn ngữ](../../hard/3430-maximum-and-minimum-sums-of-at-most-size-k-subarrays/) · **[▶ Xem hoạt hình](../../hard/3430-maximum-and-minimum-sums-of-at-most-size-k-subarrays/animation.html)**

### Bài toán hỏi gì

Xét mọi mảng con có độ dài không quá `k`. Với mỗi mảng con, cộng phần tử lớn nhất và phần tử nhỏ nhất của nó. Trả về tổng tất cả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minMaxSubarraySum(nums: int[], k: int) → int`

```text
nums = [1, 2, 3], k = 2
→ 20

nums = [1, -3, 1], k = 2
→ -6

nums = [5], k = 1
→ 10
```

### Giải thích ví dụ

Các mảng con dài 1 là `[1]`, `[2]`, `[3]` góp 2, 4, 6. Các mảng con dài 2 là `[1, 2]` góp `2 + 1 = 3` và `[2, 3]` góp `3 + 2 = 5`. Tổng là 20; `[1, 3]` không liên tiếp nên không được tính.

### Giới hạn

- `1 ≤ nums.length ≤ 80000`
- `1 ≤ k ≤ nums.length`
- `-10⁶ ≤ nums[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi mảng con độ dài ≤ k: O(nk), với n = 8·10^4 và k có thể bằng n thì quá chậm.
- **Kỹ thuật đóng góp quen thuộc** (như [907. Sum of Subarray Minimums](#p0907)): với mỗi `i`, đếm số mảng con nhận `nums[i]` làm max. Dùng ngăn xếp đơn điệu tìm:
  - `a` = số vị trí bắt đầu có thể (từ `i` lùi về tới ngay sau phần tử trước đó `≥ nums[i]`),
  - `b` = số vị trí kết thúc có thể (từ `i` tới ngay trước phần tử sau đó `> nums[i]`).
  - Một bên dùng `≥`, bên kia dùng `>` để mảng con có nhiều max bằng nhau chỉ được gán cho đúng một chỉ số.
- **Điểm mới: giới hạn độ dài.** Không có giới hạn thì số mảng con là `a × b`. Có giới hạn, ta cần đếm cặp `(x, y)` với `0 ≤ x < a` (độ lùi trái), `0 ≤ y < b` (độ tiến phải) và `x + y + 1 ≤ k`.
- **Đếm cặp trong O(1):** với mỗi `x`, số `y` hợp lệ là `min(b, k - x)`. Khi `x` nhỏ, giá trị là `b` (phần "hình chữ nhật"); khi `x` lớn hơn, nó giảm đều 1 mỗi bước (phần "tam giác", là cấp số cộng). Cả hai có công thức đóng.
- Min làm y hệt với phép so sánh đảo ngược.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu tìm phần tử lớn hơn gần nhất hai phía: [907. Sum of Subarray Minimums](#p0907).
- Đếm điểm nguyên trong miền `x + y ≤ K` bị chặn bởi hình chữ nhật: tổng cấp số cộng.

### Ý tưởng và sơ đồ

Miền cần đếm cho một chỉ số: mỗi ô `(x, y)` là một mảng con, chỉ giữ các ô có `x + y ≤ k - 1`.

```mermaid
flowchart TD
    R["Hình chữ nhật a × b:<br/>x trong [0, a), y trong [0, b)"] --> C["Cắt bởi đường x + y ≤ k - 1"]
    C --> P1["x ≤ k - b: cả cột hợp lệ,<br/>mỗi x góp b"]
    C --> P2["x > k - b: góp k - x,<br/>giảm đều 1 mỗi bước"]
    P1 --> S(["Tổng = phần chữ nhật + cấp số cộng"])
    P2 --> S
```

Ví dụ `nums = [1, 2, 3]`, `k = 2`: các mảng con là `[1]`, `[2]`, `[3]`, `[1,2]`, `[2,3]`.

```mermaid
flowchart LR
    M["Phần max:<br/>1 làm max 1 lần, 2 làm max 2 lần, 3 làm max 2 lần<br/>1 + 4 + 6 = 11"] --> T(["11 + 9 = 20"])
    N["Phần min:<br/>1 làm min 2 lần, 2 làm min 2 lần, 3 làm min 1 lần<br/>2 + 4 + 3 = 9"] --> T
```

Với `3` làm max: `a = 3` (bắt đầu ở 0, 1, 2), `b = 1`; nhưng chỉ `x ≤ 1` hợp lệ vì độ dài ≤ 2, nên chỉ có 2 mảng con thay vì 3.

### Các bước giải

1. Với phần max: duyệt trái sang phải bằng ngăn xếp đơn điệu để có `left[i]` (dừng ở phần tử `≥`), duyệt phải sang trái để có `right[i]` (dừng ở phần tử `>`).
2. Cộng `nums[i] × pairs(left[i], right[i])`, với `pairs(a, b)` đếm số `(x, y)` thỏa `x + y ≤ k - 1` bằng công thức chữ nhật + cấp số cộng.
3. Làm tương tự cho phần min với so sánh đảo ngược; cộng hai tổng.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào và ra ngăn xếp một lần, `pairs` là O(1).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Kỹ thuật đóng góp với ngăn xếp đơn điệu mở rộng được cho ràng buộc độ dài: chỉ thay "a × b" bằng phép đếm điểm nguyên có điều kiện.
- Quy tắc phá hòa `≥` một bên, `>` bên kia là bắt buộc khi có giá trị trùng.
- Tổng có thể tới khoảng 6·10^15: dùng kiểu 64 bit (vẫn nằm trong vùng số nguyên chính xác của JavaScript).

### Bài nâng cao gợi ý

- [2104. Sum of Subarray Ranges](#p2104): tổng `max - min` trên mọi mảng con, cùng kỹ thuật không có giới hạn độ dài.
- [3428. Maximum and Minimum Sums of at Most Size K Subsequences](10-quy-hoach-dong.md#p3428): phiên bản dãy con, giải bằng tổ hợp.
- [1856. Maximum Subarray Min-Product](#p1856): ngăn xếp đơn điệu kết hợp tổng tiền tố.

### Bài liên quan (cùng tag)

- [1776. Car Fleet II](#p1776) (Array, Math, Monotonic Stack, Stack)
- [2818. Apply Operations to Maximize Score](#p2818) (Array, Math, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [150. Evaluate Reverse Polish Notation](#p0150) (Array, Math, Stack)

---

## <a id="p3523"></a>3523. Make Array Non-decreasing

**Độ khó:** Trung bình · **Tag:** Array, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/make-array-non-decreasing/) · [Lời giải 4 ngôn ngữ](../../medium/3523-make-array-non-decreasing/) · **[▶ Xem hoạt hình](../../medium/3523-make-array-non-decreasing/animation.html)**

### Bài toán hỏi gì

Ta được phép nhiều lần gộp một đoạn liên tiếp của mảng thành một phần tử duy nhất bằng giá trị lớn nhất của đoạn. Mảng cuối cùng phải không giảm. Hỏi độ dài lớn nhất có thể của mảng cuối.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumPossibleSize(nums: int[]) → int`

```text
nums = [4, 2, 5, 3, 5]
→ 3

nums = [1, 2, 3]
→ 3

nums = [7]
→ 1
```

### Giải thích ví dụ

Gộp `[4, 2]` thành `4` và gộp `[5, 3]` thành `5`, mảng trở thành `[4, 5, 5]`, không giảm và dài 3. Hai chỗ giảm `4, 2` và `5, 3` tách rời nhau nên mỗi chỗ đều phải mất ít nhất một phần tử, không thể giữ được nhiều hơn.

### Giới hạn

- `1 ≤ nums.length ≤ 2·10⁵`
- `1 ≤ nums[i] ≤ 2·10⁵`

### Cách nghĩ

- **Nhìn lại kết quả:** sau mọi thao tác, mảng cuối tương ứng với một cách **chia mảng gốc thành các khối liên tiếp**, mỗi khối thay bằng max của nó. Muốn mảng dài nhất là muốn càng nhiều khối càng tốt, với điều kiện dãy max các khối không giảm.
- **Phần tử nào không thể đứng riêng?** Nếu `x` nhỏ hơn một phần tử nào đó đứng trước nó, thì khối chứa phần tử lớn kia có max lớn hơn `x`, nên khối riêng của `x` sẽ làm dãy giảm. Vậy `x` buộc phải bị "nuốt" vào khối phía trước.
- **Phần tử nào có thể đứng riêng?** Những phần tử **lớn hơn hoặc bằng mọi phần tử trước nó** (gọi là "kỷ lục", prefix max). Cho mỗi kỷ lục mở một khối mới, các phần tử không phải kỷ lục gom vào khối của kỷ lục gần nhất bên trái. Max của mỗi khối chính là kỷ lục của nó, và các kỷ lục không giảm theo định nghĩa.
- Hai nhận xét trên khớp nhau: số khối tối đa đúng bằng **số kỷ lục**. Bài toán trông như cần ngăn xếp đơn điệu, nhưng thực ra chỉ là một vòng lặp.

### Kiến thức cần có trước

- Giá trị lớn nhất tiền tố (prefix max).
- Lập luận "chặn trên + xây dựng đạt chặn" để chứng minh tham lam.
- Tư duy chia mảng thành khối: [769. Max Chunks To Make Sorted](#p0769).

### Ý tưởng và sơ đồ

Ví dụ `[4, 2, 5, 3, 5]`: kỷ lục là `4`, `5`, `5`.

```mermaid
flowchart LR
    A["4: kỷ lục<br/>mở khối 1"] --> B["2: nhỏ hơn 4<br/>gộp vào khối 1"]
    B --> C["5: kỷ lục<br/>mở khối 2"]
    C --> D["3: nhỏ hơn 5<br/>gộp vào khối 2"]
    D --> E["5: bằng max<br/>mở khối 3"]
    E --> R(["Mảng cuối [4, 5, 5], độ dài 3"])
```

Quy tắc cho từng phần tử:

```mermaid
flowchart TD
    X["Phần tử x, best = max các phần tử trước"] --> Q{"x lớn hơn hoặc bằng best?"}
    Q -- "Có" --> K["count += 1, best = x"]
    Q -- "Không" --> G["Gộp vào khối trước"]
```

### Các bước giải

1. `best = 0`, `count = 0`.
2. Duyệt mảng; nếu `x ≥ best` thì tăng `count` và gán `best = x`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "gộp đoạn thành max/min" thường quy về **chia khối**, và câu hỏi đúng là "phần tử nào có thể là đại diện của khối?".
- Chứng minh tham lam bằng hai chiều: không thể hơn (chặn trên) và luôn đạt được (xây dựng cụ thể).
- Dùng `≥` chứ không phải `>`: các giá trị bằng nhau vẫn được đứng riêng vì mảng chỉ cần không giảm.

### Bài nâng cao gợi ý

- [769. Max Chunks To Make Sorted](#p0769): chia mảng thành nhiều khối nhất sao cho sắp từng khối thì cả mảng được sắp.
- [768. Max Chunks To Make Sorted II](#p0768): cùng ý nhưng có giá trị lặp, cần prefix max và suffix min.
- [2289. Steps to Make Array Non-decreasing](#p2289): xóa phần tử nhỏ hơn bên trái theo từng bước, cần ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Monotonic Stack, Stack)
- [768. Max Chunks To Make Sorted II](#p0768) (Array, Greedy, Monotonic Stack, Stack)
- [769. Max Chunks To Make Sorted](#p0769) (Array, Greedy, Monotonic Stack, Stack)
- [1130. Minimum Cost Tree From Leaf Values](#p1130) (Array, Greedy, Monotonic Stack, Stack)
- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526) (Array, Greedy, Monotonic Stack, Stack)

---

## <a id="p3542"></a>3542. Minimum Operations to Convert All Elements to Zero

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/) · [Lời giải 4 ngôn ngữ](../../medium/3542-minimum-operations-to-convert-all-elements-to-zero/) · **[▶ Xem hoạt hình](../../medium/3542-minimum-operations-to-convert-all-elements-to-zero/animation.html)**

### Bài toán hỏi gì

Mỗi thao tác chọn một đoạn con và biến mọi phần tử bằng giá trị nhỏ nhất của đoạn đó thành 0. Cho mảng số nguyên không âm, tìm số thao tác ít nhất để cả mảng thành 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[]) → int`

```text
nums = [0, 2]
→ 1

nums = [3, 1, 2, 1]
→ 3

nums = [1, 2, 1, 2, 1, 2]
→ 4
```

### Giải thích ví dụ

Ở ví dụ thứ hai, chọn cả mảng `[3, 1, 2, 1]` thì hai số `1` thành 0 cùng lúc, còn `[3, 0, 2, 0]`. Số `3` và số `2` bị số 0 ngăn cách nên phải xử lý riêng, thêm 2 thao tác. Tổng là `3`.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** mỗi giá trị dương khác nhau một thao tác? Sai: hai số 1 bị một số 0 chen giữa không thể xóa cùng lúc. Mỗi phần tử một thao tác? Cũng thừa: `[3, 5, 3]` xóa hai số 3 trong một lần.
- **Câu hỏi then chốt:** khi nào hai phần tử bằng nhau `v` dùng chung được một thao tác? Khi đoạn nối chúng **không chứa giá trị nhỏ hơn `v`** (kể cả số 0), vì nếu có thì giá trị nhỏ hơn đó mới là min. Giá trị lớn hơn ở giữa không cản trở.
- Vậy mỗi phần tử dương `x` cần thêm một thao tác **trừ khi** có một bản sao `x` trước nó mà giữa hai bên không có gì nhỏ hơn `x`.
- Câu hỏi "phần tử trước đó, bị chặn bởi giá trị nhỏ hơn" là dấu hiệu của **ngăn xếp đơn điệu**: giữ ngăn xếp tăng nghiêm ngặt; khi `x` đến, bỏ mọi giá trị lớn hơn `x` (chúng bị `x` chặn với mọi phần tử bên phải). Nếu đỉnh bằng `x` thì dùng chung thao tác; nếu không thì `x` mở thao tác mới.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu (monotonic stack), ví dụ [84. Largest Rectangle in Histogram](#p0084).
- Lập luận tham lam: đếm "điểm bắt đầu mới" thay vì mô phỏng.

### Ý tưởng và sơ đồ

Duyệt `nums = [1, 2, 1, 2, 1, 2]`:

```mermaid
flowchart LR
    A["x=1: ngăn xếp rỗng<br/>ops=1, push → [1]"] --> B["x=2: đỉnh 1 nhỏ hơn<br/>ops=2 → [1,2]"]
    B --> C["x=1: pop 2, đỉnh 1 bằng x<br/>dùng chung → [1]"]
    C --> D["x=2: ops=3 → [1,2]"]
    D --> E["x=1: pop 2 → [1]"]
    E --> F["x=2: ops=4 → [1,2]"]
    F --> R(["Đáp án 4"])
```

Hai số 2 không dùng chung được vì số 1 chen giữa; còn ba số 1 dùng chung một thao tác. Quy tắc cho mỗi phần tử:

```mermaid
flowchart TD
    X["Phần tử x"] --> P["Pop khi đỉnh > x"]
    P --> Q{"x > 0 và (rỗng hoặc đỉnh < x) ?"}
    Q -- "Có" --> N["ops += 1, push x"]
    Q -- "Không" --> S["Đỉnh bằng x (dùng chung)<br/>hoặc x = 0: không đếm"]
```

### Các bước giải

1. `ops = 0`, ngăn xếp rỗng.
2. Với mỗi `x`: pop khi đỉnh lớn hơn `x`.
3. Nếu `x > 0` và (ngăn xếp rỗng hoặc đỉnh nhỏ hơn `x`): tăng `ops`, push `x`.
4. Trả về `ops`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử push và pop tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Khi một thao tác bị "chặn" bởi phần tử nhỏ hơn nằm giữa, nghĩ ngay tới **ngăn xếp đơn điệu**.
- Số 0 đóng vai trò bức tường: nó pop sạch ngăn xếp và không bao giờ được đếm.
- Chỉ pop phần tử **lớn hơn** (không pop phần tử bằng) để giữ lại bản sao có thể dùng chung.

### Bài nâng cao gợi ý

- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526): đếm thao tác trên đoạn con bằng cách chỉ cộng phần "leo dốc".
- [907. Sum of Subarray Minimums](#p0907): ngăn xếp đơn điệu để biết mỗi phần tử là min của bao nhiêu đoạn.
- [664. Strange Printer](10-quy-hoach-dong.md#p0664): thao tác tô theo đoạn, các ký tự bằng nhau dùng chung một lần in.

### Bài liên quan (cùng tag)

- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Hash Table, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Monotonic Stack, Stack)
- [768. Max Chunks To Make Sorted II](#p0768) (Array, Greedy, Monotonic Stack, Stack)
- [769. Max Chunks To Make Sorted](#p0769) (Array, Greedy, Monotonic Stack, Stack)
- [1124. Longest Well-Performing Interval](18-mang-cong-don-va-cay-fenwick.md#p1124) (Array, Hash Table, Monotonic Stack, Stack)

---

## <a id="p3561"></a>3561. Resulting String After Adjacent Removals

**Độ khó:** Trung bình · **Tag:** String, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/resulting-string-after-adjacent-removals/) · [Lời giải 4 ngôn ngữ](../../medium/3561-resulting-string-after-adjacent-removals/) · **[▶ Xem hoạt hình](../../medium/3561-resulting-string-after-adjacent-removals/animation.html)**

### Bài toán hỏi gì

Lặp lại việc xóa cặp ký tự kề nhau **ở vị trí trái nhất** mà hai chữ đứng liền nhau trong bảng chữ cái (coi `a` và `z` cũng liền nhau), cho tới khi không xóa được nữa. Trả về chuỗi còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `resultingString(s: string) → string`

```text
s = "abc"
→ "c"

s = "adcb"
→ ""

s = "zadb"
→ "db"
```

### Giải thích ví dụ

Trong `"abc"`, cặp trái nhất có hai chữ liền nhau là `"ab"`, xóa đi còn `"c"`. Cặp `"bc"` cũng liền nhau nhưng nằm bên phải hơn nên không được chọn trước.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như mô tả: mỗi lần quét tìm cặp trái nhất rồi cắt chuỗi. Mỗi lần O(n), tối đa n/2 lần: O(n²).
- **Nhận dạng:** xóa một cặp làm hai ký tự hai bên "chạm" nhau và có thể tạo cặp mới. Đây chính là hành vi của **dấu ngoặc** triệt tiêu, công cụ chuẩn là **ngăn xếp**.
- **Vì sao ngăn xếp khớp quy tắc "trái nhất"?** Khi quét từ trái, ngăn xếp luôn chứa phần đã xử lý và **không còn cặp nào xóa được**. Ký tự mới chỉ có thể tạo cặp với đỉnh ngăn xếp, và đó đúng là cặp trái nhất lúc ấy. Nên kết quả trùng với mô phỏng.
- Kiểm tra "liền nhau vòng tròn": hiệu mã ký tự bằng 1 hoặc 25.

### Kiến thức cần có trước

- Ngăn xếp và bài dấu ngoặc hợp lệ: [20. Valid Parentheses](#p0020).
- So sánh ký tự qua mã ASCII.

### Ý tưởng và sơ đồ

Ví dụ `s = "zadb"`:

```mermaid
flowchart LR
    A["đẩy z<br/>[z]"] --> B["a: |z - a| = 25<br/>xóa → []"]
    B --> C["đẩy d<br/>[d]"] --> D["b: |d - b| = 2<br/>đẩy → [d, b]"]
    D --> R(["kết quả 'db'"])
```

Quyết định cho mỗi ký tự:

```mermaid
flowchart TD
    X["ký tự ch"] --> E{"ngăn xếp rỗng?"}
    E -- "Có" --> P["đẩy ch"]
    E -- "Không" --> Q{"|đỉnh - ch| là 1 hoặc 25?"}
    Q -- "Có" --> O["bỏ đỉnh, không đẩy ch"]
    Q -- "Không" --> P
```

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Với mỗi ký tự: nếu đỉnh ngăn xếp liền với nó (hiệu 1 hoặc 25) thì bỏ đỉnh; ngược lại đẩy ký tự vào.
3. Ghép ngăn xếp thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(n): mỗi ký tự được đẩy và bỏ tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- "Xóa cặp kề nhau rồi hai bên chạm nhau" là tín hiệu của ngăn xếp.
- Bảng chữ cái vòng tròn: nhớ trường hợp `a`–`z` (hiệu 25).
- Nếu được chọn cặp **bất kỳ** thay vì trái nhất, kết quả có thể khác và bài trở nên khó hơn nhiều (xem bài 3563).

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](#p1047): cùng mẫu ngăn xếp với điều kiện "hai ký tự bằng nhau".
- [1544. Make The String Great](04-xu-ly-chuoi.md#p1544): triệt tiêu cặp chữ hoa và chữ thường cùng loại, gần giống hệt.
- [3563. Lexicographically Smallest String After Adjacent Removals](10-quy-hoach-dong.md#p3563): được chọn thứ tự xóa tùy ý, cần quy hoạch động khoảng.

### Bài liên quan (cùng tag)

- [844. Backspace String Compare](02-hai-con-tro.md#p0844) (Simulation, Stack, String)
- [1910. Remove All Occurrences of a Substring](#p1910) (Simulation, Stack, String)
- [2211. Count Collisions on a Road](#p2211) (Simulation, Stack, String)
- [2296. Design a Text Editor](15-thiet-ke-cau-truc-du-lieu.md#p2296) (Simulation, Stack, String)
- [2390. Removing Stars From a String](04-xu-ly-chuoi.md#p2390) (Simulation, Stack, String)
- [2696. Minimum String Length After Removing Substrings](#p2696) (Simulation, Stack, String)

---

## <a id="p3676"></a>3676. Count Bowl Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/count-bowl-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/3676-count-bowl-subarrays/) · **[▶ Xem hoạt hình](../../medium/3676-count-bowl-subarrays/animation.html)**

### Bài toán hỏi gì

Mảng gồm các giá trị đôi một khác nhau. Một đoạn con dài ít nhất 3 được gọi là "cái bát" nếu cả hai phần tử ở hai đầu đều lớn hơn mọi phần tử nằm giữa. Đếm số đoạn con như vậy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `bowlSubarrays(nums: int[]) → int`

```text
nums = [2, 5, 3, 1, 4]
→ 2

nums = [5, 1, 2, 3, 4]
→ 3

nums = [1000000000, 999999999, 999999998]
→ 0
```

### Giải thích ví dụ

Đoạn `[3, 1, 4]` là cái bát vì `3` và `4` đều lớn hơn `1`. Đoạn `[5, 3, 1, 4]` cũng vậy vì `5` và `4` đều lớn hơn `3` và `1`. Các đoạn dài ít nhất 3 bắt đầu bằng `2` đều có `5` ở giữa, còn `[5, 3, 1]` có đầu phải `1` nhỏ hơn `3`, nên chỉ có `2` đoạn.

### Giới hạn

- `3 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `nums` gồm các phần tử đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu `(l, r)` và kiểm tra phần giữa: O(n²) hoặc O(n³). Quá chậm với n tới 10^5.
- **Diễn đạt lại:** cặp `(l, r)` là cái bát khi mọi giá trị ở giữa nhỏ hơn **cả hai** đầu. Nói hình ảnh: đứng ở `l` và `r` thì hai người "nhìn thấy nhau" qua những người thấp hơn ở giữa.
- Câu hỏi "ai nhìn thấy ai" là địa bàn của **ngăn xếp đơn điệu giảm**. Khi xét `r` từ trái sang phải:
  - mọi chỉ số bị **pop** (giá trị nhỏ hơn `nums[r]`) đều nhìn thấy `r`: giữa chúng chỉ có các giá trị nhỏ hơn giá trị bị pop;
  - sau khi pop xong, phần tử còn ở **đỉnh** ngăn xếp là phần tử lớn hơn gần nhất bên trái, cũng nhìn thấy `r`;
  - mọi `l` khác đều bị một phần tử ở giữa che khuất.
- Vậy mỗi cặp nhìn thấy nhau được phát hiện đúng một lần. Chỉ cần loại các cặp kề nhau (`r - l = 1`) vì đoạn phải dài ít nhất 3.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu và bài "phần tử lớn hơn tiếp theo": [496. Next Greater Element I](#p0496).
- Phân tích amortized: mỗi phần tử vào và ra ngăn xếp một lần.

### Ý tưởng và sơ đồ

Với `nums = [2, 5, 3, 1, 4]`, ngăn xếp lưu chỉ số, giá trị giảm dần từ đáy lên đỉnh:

```mermaid
flowchart TD
    A["r=0 (2): đẩy → [2]"] --> B["r=1 (5): pop 2 (kề nhau, bỏ)<br/>→ [5]"]
    B --> C["r=2 (3): đỉnh 5 kề nhau, bỏ<br/>→ [5, 3]"]
    C --> D["r=3 (1): đỉnh 3 kề nhau, bỏ<br/>→ [5, 3, 1]"]
    D --> E["r=4 (4): pop 1 (kề, bỏ), pop 3 → bát [3,1,4]<br/>đỉnh 5 → bát [5,3,1,4]"]
    E --> R(["Đáp án 2"])
```

Quy tắc xử lý mỗi `r`:

```mermaid
flowchart TD
    S["Xét r"] --> Q{"Đỉnh có giá trị nhỏ hơn nums[r]?"}
    Q -- "Có" --> P["pop l; nếu r - l ≥ 2 thì đếm 1"] --> Q
    Q -- "Không" --> T{"Ngăn xếp khác rỗng<br/>và r - đỉnh ≥ 2?"}
    T -- "Có" --> C1["đếm 1"] --> PUSH["đẩy r"]
    T -- "Không" --> PUSH
```

### Các bước giải

1. Khởi tạo ngăn xếp rỗng (chứa chỉ số) và `ans = 0`.
2. Với mỗi `r`: trong khi đỉnh có giá trị nhỏ hơn `nums[r]`, pop `l` và đếm nếu `r - l ≥ 2`.
3. Nếu ngăn xếp còn phần tử và `r - đỉnh ≥ 2`, đếm thêm 1.
4. Đẩy `r` vào ngăn xếp. Kết thúc trả về `ans` (dùng kiểu 64 bit trong C#).

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra ngăn xếp tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Mẫu **"cặp nhìn thấy nhau"**: số cặp như vậy chỉ là O(n), và ngăn xếp đơn điệu liệt kê hết chúng.
- Phần tử bị pop và phần tử còn lại ở đỉnh đều tạo cặp với phần tử mới, đừng quên vế thứ hai.
- Đề cho giá trị phân biệt nên không phải xử lý trường hợp bằng nhau; nếu có giá trị trùng, cần suy nghĩ kỹ dùng `<` hay `≤` khi pop.

### Bài nâng cao gợi ý

- [1944. Number of Visible People in a Queue](#p1944): gần như cùng cấu trúc "ai nhìn thấy ai" bằng ngăn xếp đơn điệu.
- [84. Largest Rectangle in Histogram](#p0084): ngăn xếp đơn điệu để tìm biên trái phải của mỗi cột.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): nước đọng giữa hai bức tường cao hơn, một dạng "cái bát" khác.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p3703"></a>3703. Remove K-Balanced Substrings

**Độ khó:** Trung bình · **Tag:** String, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-k-balanced-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/3703-remove-k-balanced-substrings/) · **[▶ Xem hoạt hình](../../medium/3703-remove-k-balanced-substrings/animation.html)**

### Bài toán hỏi gì

Cho chuỗi chỉ gồm ngoặc mở và ngoặc đóng cùng số `k`. Một khối gồm đúng `k` ngoặc mở liền nhau rồi đúng `k` ngoặc đóng liền nhau bị cắt khỏi chuỗi, hai phần hai bên ghép lại; lặp lại cho tới khi không còn khối nào. Trả về chuỗi còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeSubstring(s: string, k: int) → string`

```text
s = "(())", k = 1
→ ""

s = "(()(", k = 1
→ "(("

s = "((()))()()()", k = 3
→ "()()()"
```

### Giải thích ví dụ

Ở ví dụ thứ ba, khối `((()))` ở đầu chuỗi có đúng 3 ngoặc mở rồi 3 ngoặc đóng nên bị cắt. Phần còn lại `()()()` không có chỗ nào đủ 3 ngoặc mở liền nhau, nên giữ nguyên.

### Giới hạn

- `2 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm các ký tự `'('` và `')'`
- `1 ≤ k ≤ s.length / 2`

### Cách nghĩ

- **Ngây thơ:** tìm khối, cắt, ghép, rồi tìm lại từ đầu. Mỗi lần cắt tốn O(n), có thể phải cắt O(n/k) lần, tổng O(n²/k): chậm khi `k` nhỏ.
- **Nhận dạng:** "xóa một mẫu rồi để hai bên chạm nhau, có thể tạo ra mẫu mới" là dấu hiệu kinh điển của **ngăn xếp**, giống bài xóa các ký tự trùng kề nhau. Phần đã xử lý nằm trên ngăn xếp ở trạng thái "đã sạch", ký tự mới chỉ có thể tạo khối với phần đỉnh.
- **Nén theo dãy ký tự giống nhau (run):** thay vì đẩy từng ký tự, lưu cặp `(ký tự, số lượng)`. Khối `k` mở + `k` đóng chỉ có thể xuất hiện đúng **lúc một run ngoặc đóng vừa đạt `k`**, và chỉ xóa được khi run ngay dưới là ngoặc mở với ít nhất `k` ký tự.
- **Vì sao chỉ kiểm tra lúc đạt đúng `k`?** Nếu lúc đó run ngoặc mở bên dưới chưa đủ `k`, nó sẽ không bao giờ lớn thêm (đã bị đè), nên run ngoặc đóng này vĩnh viễn không xóa được.
- Sau khi xóa, phần lộ ra vẫn là một run hợp lệ; ký tự kế tiếp tự gộp vào nó.

### Kiến thức cần có trước

- Ngăn xếp và bài ngoặc hợp lệ: [20. Valid Parentheses](#p0020).
- Kỹ thuật nén run `(ký tự, số lượng)` trên ngăn xếp.

### Ý tưởng và sơ đồ

Ví dụ `s = "((()))()()()"`, `k = 3`. Trạng thái ngăn xếp run:

```mermaid
flowchart TD
    A["Đọc '(((' :<br/>[( ×3]"] --> B["Đọc ')))' :<br/>[( ×3, ) ×3]"]
    B --> C{"Run ')' đạt k = 3<br/>và run dưới có ≥ 3 '(' ?"}
    C -- "Có: xóa" --> D["Ngăn xếp rỗng"]
    D --> E["Đọc '()()()':<br/>các run chỉ dài 1, chưa đủ 3"]
    E --> R(["Kết quả '()()()'"])
```

Quy tắc xử lý một ký tự:

```mermaid
flowchart TD
    S["Ký tự c"] --> M{"Đỉnh cùng ký tự c ?"}
    M -- "Có" --> I["Tăng số lượng đỉnh"]
    M -- "Không" --> P["Đẩy run (c, 1)"]
    I --> Q{"c là ')' , đỉnh = k<br/>và run dưới ≥ k ?"}
    P --> Q
    Q -- "Có" --> X["Bỏ run đỉnh<br/>run dưới trừ k<br/>bằng 0 thì bỏ luôn"]
    Q -- "Không" --> N(["Đọc ký tự tiếp"])
    X --> N
```

Ví dụ `"(()(", k = 1`: đọc `((` rồi `)` tạo khối `()` (run dưới có 2 ≥ 1), xóa còn `(`; đọc `(` gộp thành `((`.

### Các bước giải

1. Duyệt từng ký tự; gộp vào run đỉnh nếu cùng ký tự, ngược lại đẩy run mới.
2. Nếu ký tự là `)`, run đỉnh có đúng `k` và run dưới có ít nhất `k`: bỏ run đỉnh, trừ `k` khỏi run dưới, bỏ nó nếu còn 0.
3. Ghép các run còn lại thành chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đẩy/xóa không quá một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- "Xóa mẫu rồi ghép lại, lặp tới khi hết" gần như luôn giải bằng ngăn xếp một lượt.
- Nén run giúp kiểm tra "đủ `k` ký tự liên tiếp" trong O(1).
- Cẩn thận khi run dưới bị trừ về 0: phải bỏ nó để run bên dưới nữa lộ ra đúng.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](#p1047): phiên bản đơn giản nhất của "xóa rồi ghép".
- [1209. Remove All Adjacent Duplicates in String II](#p1209): ngăn xếp run với ngưỡng `k`, rất giống bài này.
- [1003. Check If Word Is Valid After Substitutions](#p1003): xóa mẫu "abc" lặp lại bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [844. Backspace String Compare](02-hai-con-tro.md#p0844) (Simulation, Stack, String)
- [1910. Remove All Occurrences of a Substring](#p1910) (Simulation, Stack, String)
- [2211. Count Collisions on a Road](#p2211) (Simulation, Stack, String)
- [2296. Design a Text Editor](15-thiet-ke-cau-truc-du-lieu.md#p2296) (Simulation, Stack, String)
- [2390. Removing Stars From a String](04-xu-ly-chuoi.md#p2390) (Simulation, Stack, String)
- [2696. Minimum String Length After Removing Substrings](#p2696) (Simulation, Stack, String)

---

## <a id="p3746"></a>3746. Minimum String Length After Balanced Removals

**Độ khó:** Trung bình · **Tag:** String, Stack, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-string-length-after-balanced-removals/) · [Lời giải 4 ngôn ngữ](../../medium/3746-minimum-string-length-after-balanced-removals/) · **[▶ Xem hoạt hình](../../medium/3746-minimum-string-length-after-balanced-removals/animation.html)**

### Bài toán hỏi gì

Chuỗi chỉ gồm `'a'` và `'b'`. Ta được xóa nhiều lần, mỗi lần xóa một đoạn liên tiếp có số `'a'` bằng số `'b'`. Hỏi độ dài nhỏ nhất của chuỗi còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minLengthAfterRemovals(s: string) → int`

```text
s = "aabbab"
→ 0

s = "aaaa"
→ 4

s = "aaabb"
→ 1
```

### Giải thích ví dụ

Ở ví dụ thứ ba, `"aaabb"` có đoạn `"aabb"` ở cuối gồm 2 chữ `a` và 2 chữ `b`, xóa đi còn lại một chữ `a`. Không thể xóa sạch vì mỗi lần xóa bỏ số `a` và số `b` bằng nhau, mà chuỗi thừa một chữ `a`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s[i]` là `'a'` hoặc `'b'`

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự xóa bằng tìm kiếm, số trạng thái bùng nổ.
- **Tìm bất biến:** mỗi lần xóa bỏ đi số `'a'` bằng số `'b'`, nên hiệu `#a − #b` **không đổi**. Chuỗi cuối có độ dài ít nhất là `|#a − #b|` (vì nó vẫn phải chứa phần chênh lệch đó).
- **Có đạt được không?** Chừng nào còn cả hai chữ, chắc chắn có một chỗ `'a'` đứng cạnh `'b'`; đoạn hai ký tự đó cân bằng, xóa được. Mỗi lần xóa giảm 2 ký tự mà hiệu không đổi, lặp đến khi chỉ còn một loại chữ, lúc đó độ dài đúng bằng `|#a − #b|`.
- Cận dưới bằng cận trên, nên đáp án chỉ là phép đếm. Đây là mẫu tư duy "bất biến + xây dựng".

### Kiến thức cần có trước

- Đếm ký tự trong chuỗi.
- Ý niệm **bất biến** (invariant): đại lượng không đổi qua mọi thao tác.
- Ngăn xếp triệt tiêu cặp, như [20. Valid Parentheses](#p0020) hay bài xóa ký tự kề nhau.

### Ý tưởng và sơ đồ

Mô phỏng `"aaabb"` bằng cách luôn xóa một cặp kề nhau khác chữ:

```mermaid
flowchart LR
    A["aaabb<br/>#a-#b = 1"] -- "xóa 'ab' ở giữa" --> B["aab<br/>#a-#b = 1"]
    B -- "xóa 'ab'" --> C["a<br/>#a-#b = 1"]
    C --> R(["Độ dài 1"])
```

Lập luận hai chiều:

```mermaid
flowchart TD
    I["Bất biến: #a - #b không đổi"] --> LB["Cận dưới: độ dài cuối >= |#a - #b|"]
    K["Còn cả hai chữ thì có cặp kề 'ab' hoặc 'ba'"] --> UB["Luôn xóa tiếp được đến khi còn một loại chữ"]
    LB --> ANS(["Đáp án = |#a - #b|"])
    UB --> ANS
```

### Các bước giải

1. Đếm số chữ `'a'`, suy ra số `'b'` = `n − #a`.
2. Trả về `|#a − #b|`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài "thực hiện thao tác tùy ý, hỏi kết quả tốt nhất", hãy tìm **bất biến** để có cận, rồi chỉ ra một chiến lược đạt cận đó.
- Thao tác "xóa đoạn cân bằng" mạnh hơn nhiều so với "xóa cặp kề nhau", nhưng ở đây hai thứ cho cùng kết quả; điều kiện bài lớn không có nghĩa lời giải phải phức tạp.
- Cách dùng ngăn xếp (gặp chữ khác loại với đỉnh thì bỏ cả hai) cũng cho cùng đáp án và minh họa quá trình.

### Bài nâng cao gợi ý

- [2696. Minimum String Length After Removing Substrings](#p2696): chỉ được xóa "AB" hoặc "CD", cần ngăn xếp thật sự.
- [1047. Remove All Adjacent Duplicates In String](#p1047): mẫu ngăn xếp triệt tiêu cặp kề nhau.
- [1653. Minimum Deletions to Make String Balanced](11-tham-lam.md#p1653): chuỗi a/b với định nghĩa "cân bằng" khác, giải bằng đếm tiền tố.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [71. Simplify Path](#p0071) (Stack, String)
- [224. Basic Calculator](#p0224) (Stack, String)
- [227. Basic Calculator II](#p0227) (Stack, String)
- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, String)

---

## <a id="p3834"></a>3834. Merge Adjacent Equal Elements

**Độ khó:** Trung bình · **Tag:** Array, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-adjacent-equal-elements/) · [Lời giải 4 ngôn ngữ](../../medium/3834-merge-adjacent-equal-elements/) · **[▶ Xem hoạt hình](../../medium/3834-merge-adjacent-equal-elements/animation.html)**

### Bài toán hỏi gì

Lặp lại thao tác: tìm cặp hai phần tử kề nhau bằng nhau nằm bên trái nhất, thay cả cặp bằng tổng của chúng. Dừng khi không còn cặp nào; trả về mảng cuối cùng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mergeAdjacent(nums: int[]) → int[]`

```text
nums = [3, 1, 1, 2]
→ [3, 4]

nums = [2, 2, 4]
→ [8]

nums = [3, 7, 5]
→ [3, 7, 5]
```

### Giải thích ví dụ

Hai số 1 kề nhau gộp thành 2, mảng thành `[3, 2, 2]`. Lúc này lại xuất hiện hai số 2 kề nhau, gộp tiếp thành 4, được `[3, 4]` và không còn cặp bằng nhau nào.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như đề, mỗi lần quét từ đầu để tìm cặp bên trái nhất. Mỗi lần gộp mất O(n), có tới n - 1 lần gộp: O(n²).
- **Câu hỏi mở khóa:** sau một lần gộp, cặp bằng nhau mới có thể xuất hiện ở đâu? Chỉ ở **ngay cạnh phần tử vừa gộp**. Phần bên trái của nó đã "sạch" (không có cặp nào), vì nếu có thì cặp đó đã bị gộp trước.
- Điều này gợi ý **ngăn xếp**: giữ phần đầu mảng đã xử lý trên ngăn xếp, luôn ở trạng thái không có hai phần tử kề nhau bằng nhau. Khi một phần tử mới vào:
  - nếu nó bằng đỉnh, cặp (đỉnh, mới) chính là cặp bên trái nhất của cả mảng → gộp;
  - giá trị gấp đôi có thể lại bằng đỉnh mới → tiếp tục gộp;
  - khi khác nhau, phần ngăn xếp lại "sạch", nhận phần tử tiếp theo.
- Giá trị có thể nhân đôi nhiều lần: `10^5 · 2^16` đã vượt 32 bit, nên dùng số 64-bit.

### Kiến thức cần có trước

- Ngăn xếp để xử lý tương tác giữa các phần tử kề nhau: [20. Valid Parentheses](#p0020).
- Bài gộp/xóa cặp kề nhau: [1047. Remove All Adjacent Duplicates In String](#p1047).
- Phân tích khấu hao: mỗi lần gộp làm giảm số phần tử đi 1.

### Ý tưởng và sơ đồ

Lần theo `nums = [3, 1, 1, 2]`:

```mermaid
flowchart LR
    A["đẩy 3<br/>[3]"] --> B["đẩy 1<br/>[3, 1]"]
    B --> C["đẩy 1<br/>[3, 1, 1] → gộp<br/>[3, 2]"]
    C --> D["đẩy 2<br/>[3, 2, 2] → gộp<br/>[3, 4]"]
    D --> R(["[3, 4]"])
```

Vòng xử lý mỗi phần tử:

```mermaid
flowchart TD
    X["Đẩy x vào ngăn xếp"] --> Q{"Có ít nhất 2 phần tử<br/>và hai đỉnh bằng nhau?"}
    Q -- "Có" --> M["Bỏ đỉnh, nhân đôi đỉnh mới"] --> Q
    Q -- "Không" --> N["Sang phần tử tiếp theo"]
```

Ví dụ dây chuyền `[2, 2, 4]`: `2, 2` gộp thành 4, lại bằng 4 kế tiếp khi nó vào, gộp thành 8.

### Các bước giải

1. Ngăn xếp rỗng.
2. Với mỗi `x`: đẩy vào; trong khi hai đỉnh bằng nhau, bỏ một và nhân đôi cái còn lại.
3. Trả về ngăn xếp (từ đáy lên đỉnh) làm mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(n): mỗi lần gộp giảm một phần tử, nên tổng số lần gộp không quá n - 1.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi một thao tác chỉ tạo ra thay đổi **cục bộ** (ngay cạnh chỗ vừa sửa), hãy nghĩ tới ngăn xếp thay vì quét lại từ đầu.
- Bất biến "phần trên ngăn xếp không còn cặp vi phạm" là chìa khóa để chứng minh thứ tự gộp đúng với luật "trái nhất trước".
- Chú ý tràn số khi giá trị có thể nhân đôi liên tục.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](#p1047): cùng khung ngăn xếp, xóa thay vì gộp.
- [1209. Remove All Adjacent Duplicates in String II](#p1209): ngăn xếp lưu thêm số lần lặp.
- [735. Asteroid Collision](#p0735): tương tác giữa phần tử mới và đỉnh ngăn xếp, có thể lan dây chuyền.
- [2197. Replace Non-Coprime Numbers in Array](#p2197): gộp dây chuyền theo điều kiện ƯCLN, cùng lập luận "trái nhất".

### Bài liên quan (cùng tag)

- [682. Baseball Game](#p0682) (Array, Simulation, Stack)
- [735. Asteroid Collision](#p0735) (Array, Simulation, Stack)
- [946. Validate Stack Sequences](#p0946) (Array, Simulation, Stack)
- [1441. Build an Array With Stack Operations](#p1441) (Array, Simulation, Stack)
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700) (Array, Simulation, Stack)
- [2289. Steps to Make Array Non-decreasing](#p2289) (Array, Simulation, Stack)

---

## <a id="p3878"></a>3878. Count Good Subarrays

**Độ khó:** Khó · **Tag:** Array, Stack, Bit Manipulation, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/count-good-subarrays/) · [Lời giải 4 ngôn ngữ](../../hard/3878-count-good-subarrays/) · **[▶ Xem hoạt hình](../../hard/3878-count-good-subarrays/animation.html)**

### Bài toán hỏi gì

Một mảng con được gọi là tốt nếu OR theo bit của mọi phần tử trong nó bằng chính một phần tử nào đó của mảng con. Đếm số mảng con tốt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countGoodSubarrays(nums: int[]) → int`

```text
nums = [4, 2, 3]
→ 4

nums = [1, 3, 1]
→ 6

nums = [0]
→ 1
```

### Giải thích ví dụ

Ba đoạn một phần tử luôn tốt. Đoạn `[2, 3]` có `2 OR 3 = 3`, và 3 nằm trong đoạn nên cũng tốt. Đoạn `[4, 2]` cho 6 và cả mảng cho 7, đều không có mặt trong đoạn, nên đáp án là 4.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** xét mọi mảng con, tính OR và kiểm tra có phần tử nào bằng OR: O(n²) trở lên với n tới 10^5, quá chậm.
- **Diễn đạt lại điều kiện:** OR bằng phần tử `e` khi và chỉ khi mọi phần tử khác đều là **mặt nạ con** của `e` (không có bit nào mà `e` không có). Vậy mảng con tốt là mảng con có một phần tử "bao" tất cả.
- **Đếm theo đóng góp:** thay vì duyệt mảng con, gán mỗi mảng con tốt cho một "chủ" và đếm, với mỗi chỉ số `i`, số mảng con mà `i` làm chủ. Đây là đúng mẫu của bài tổng các min trên mọi mảng con.
- **Tránh đếm trùng:** nếu có nhiều phần tử bằng nhau cùng bằng OR, quy ước chủ là phần tử **bên trái nhất**. Khi đó mảng con `[a, b]` thuộc về `i` khi `L < a <= i <= b < R`, trong đó:
  - `R`: chỉ số gần nhất bên phải có bit mà `nums[i]` không có;
  - `L`: chỉ số gần nhất bên trái có bit mà `nums[i]` không có, **hoặc** có cùng giá trị với `nums[i]` (vì bản sao đó mới là chủ).
- **Tìm chặn nhanh:** với mỗi bit (31 bit), nhớ vị trí gần nhất có bit đó. Chặn của `i` là vị trí gần nhất trong các bit mà `nums[i]` **thiếu**. Thẻ bài gợi ý ngăn xếp đơn điệu, nhưng cách theo từng bit này gọn và cũng tuyến tính.

### Kiến thức cần có trước

- Đếm đóng góp với biên trái phải: [907. Sum of Subarray Minimums](#p0907).
- Thao tác bit, khái niệm mặt nạ con (`a & ~b == 0`).
- Tính chất OR chỉ bật thêm bit: [898. Bitwise ORs of Subarrays](05-toan-va-bit.md#p0898).

### Ý tưởng và sơ đồ

Với `nums = [4, 2, 3]` (nhị phân 100, 010, 011):

```mermaid
flowchart LR
    A["i = 0, giá trị 4<br/>L = -1, R = 1 (2 có bit 1)<br/>đóng góp 1 · 1 = 1"] --> B["i = 1, giá trị 2<br/>L = 0 (4 có bit 2)<br/>R = 2 (3 có bit 0)<br/>đóng góp 1 · 1 = 1"]
    B --> C["i = 2, giá trị 3<br/>L = 0, R = 3<br/>đóng góp 2 · 1 = 2"]
    C --> T(["Tổng 4"])
```

Quy tắc chọn biên cho chủ `i`:

```mermaid
flowchart TD
    I["Chủ i, giá trị v"] --> LQ{"Bên trái: phần tử j"}
    LQ -- "có bit ngoài v" --> LB["Dừng: L = j"]
    LQ -- "bằng v" --> LB
    LQ -- "là mặt nạ con thực sự" --> LC["Đi tiếp sang trái"]
    I --> RQ{"Bên phải: phần tử j"}
    RQ -- "có bit ngoài v" --> RB["Dừng: R = j"]
    RQ -- "là mặt nạ con (kể cả bằng v)" --> RC["Đi tiếp sang phải"]
    LB --> S(["Đóng góp (i - L) · (R - i)"])
    RB --> S
```

### Các bước giải

1. Duyệt trái sang phải: `L[i] = max(vị trí trước đó của cùng giá trị, lastBit[k] với mọi bit k không có trong nums[i])`; rồi cập nhật bảng giá trị và `lastBit` cho các bit của `nums[i]`.
2. Duyệt phải sang trái: `R = min(nextBit[k] với mọi bit k không có trong nums[i])`; cộng `(i - L[i]) · (R - i)`; cập nhật `nextBit`.
3. Trả về tổng (kiểu 64-bit).

### Độ phức tạp

- **Thời gian:** O(31 · n).
- **Bộ nhớ:** O(n) cho mảng `L` và bảng băm giá trị.

### Sau bài này bạn nên biết

- "Kết quả bằng một phần tử của mảng con" gợi ý **đếm theo phần tử chủ** và tìm biên trái, phải.
- Khi có giá trị bằng nhau, phá hòa bằng cách cho một phía chặn ở giá trị bằng và phía kia không chặn: mỗi mảng con được đếm đúng một lần.
- Các truy vấn "phần tử gần nhất có bit ngoài tập S" tách được theo từng bit, chỉ 31 bit.
- Số mảng con có thể tới khoảng 5 · 10^9, cần `long`.

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](#p0907): mẫu đóng góp với biên trái phải và quy tắc phá hòa.
- [2104. Sum of Subarray Ranges](#p2104): áp dụng cùng kỹ thuật cho cả min và max.
- [3097. Shortest Subarray With OR at Least K II](03-cua-so-truot.md#p3097): theo dõi số lần xuất hiện từng bit trong cửa sổ trượt.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p4045"></a>4045. Count Robot Groups

**Độ khó:** Trung bình · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/count-robot-groups/) · [Lời giải 4 ngôn ngữ](../../medium/4045-count-robot-groups/) · **[▶ Xem hoạt hình](../../medium/4045-count-robot-groups/animation.html)**

### Bài toán hỏi gì

Các robot đứng ở các vị trí tăng dần, cùng chạy sang phải với vận tốc riêng. Khi hai robot hoặc hai nhóm cách nhau không quá `distance`, chúng nhập thành một nhóm; nhóm sau đó đi theo đúng vị trí và vận tốc của **robot ngoài cùng bên phải**. Hỏi cuối cùng còn bao nhiêu nhóm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countGroups(position: int[], speed: int[], distance: int) → int`

```text
position = [1, 5, 6, 20], speed = [4, 3, 2, 3], distance = 1
→ 2

position = [1, 5, 9], speed = [3, 2, 2], distance = 2
→ 2

position = [9], speed = [8], distance = 5
→ 1
```

### Giải thích ví dụ

Robot ở vị trí 5 và 6 cách nhau 1 nên nhập nhóm ngay, chạy với vận tốc 2. Robot ở vị trí 1 có vận tốc 4 đuổi kịp rồi nhập vào nhóm này. Robot ở vị trí 20 chạy với vận tốc 3, nhanh hơn nhóm phía sau nên không bao giờ bị đuổi kịp. Cuối cùng còn 2 nhóm.

### Giới hạn

- `1 ≤ position.length = speed.length ≤ 10⁵`
- `1 ≤ position[i], speed[i], distance ≤ 10⁹`
- `position` tăng nghiêm ngặt

### Cách nghĩ

- **Ngây thơ:** mô phỏng theo sự kiện thời gian: tìm cặp kề nhau sẽ gặp sớm nhất, nhập lại, lặp. Cần hàng đợi ưu tiên, xử lý các lần nhập đồng thời, và so sánh thời gian chính xác. Làm được nhưng dễ sai.
- **Quan sát 1, nhóm chính là robot dẫn đầu:** vị trí của nhóm luôn là vị trí của robot phải nhất, và robot đó không đổi khi nhóm nuốt thêm robot bên trái. Vậy mỗi nhóm đi đúng quỹ đạo thẳng `p + v·t` của robot dẫn đầu.
- **Quan sát 2, bên trái không ảnh hưởng bên phải:** robot bên trái chỉ bị nuốt vào nhóm phía trước, không bao giờ làm thay đổi quỹ đạo của nhóm đó. Nên có thể xử lý **từ phải sang trái**, giống bài Car Fleet.
- **Robot `i` nhìn thấy gì phía trước?** Tại thời điểm `t`, nhóm ngay trước nó được dẫn bởi robot gần nhất bên phải **chưa bị nuốt**. Gọi `T[j]` là thời điểm robot `j` bị nuốt. Khi đó các "người dẫn" lần lượt là một dãy `j1, j2, ...` với `T` tăng dần: `j1` dẫn trong `[0, T[j1]]`, `j2` dẫn trong `[T[j1], T[j2]]`, v.v. Dãy này chính là một **ngăn xếp đơn điệu**.
- **Trên mỗi khoảng, khoảng cách là hàm bậc nhất theo t**, nên robot `i` bị nuốt trong khoảng đó khi: khoảng cách ngay đầu khoảng đã `≤ distance`, hoặc `i` nhanh hơn và thời điểm đuổi kịp `(khoảng cách - distance) / (hiệu vận tốc)` không vượt quá cuối khoảng. Người dẫn nào hết khoảng mà `i` chưa tới được thì bị bỏ khỏi ngăn xếp, vì với mọi robot bên trái hơn nó cũng đã biến mất trước lúc đó.
- **Thời gian chính xác:** các lần nhập đồng thời (ví dụ chạm `distance` đúng lúc người dẫn bị nuốt) đòi hỏi so sánh phân số chính xác: lưu thời gian dạng tử/mẫu và so sánh bằng nhân chéo (tích tới 10^18, vừa `long`; JavaScript dùng `BigInt`).

### Kiến thức cần có trước

- Bài [853. Car Fleet](#p0853): xử lý xe từ phải sang trái bằng ngăn xếp.
- Ngăn xếp đơn điệu và phân tích khấu hao.
- So sánh phân số bằng nhân chéo, tránh sai số số thực.

### Ý tưởng và sơ đồ

Ví dụ vị trí `[1, 5, 6, 20]`, vận tốc `[4, 3, 2, 3]`, `distance = 1`, xử lý từ phải:

```mermaid
flowchart TD
    R4["R4 (20, v3): không ai phía trước<br/>không bị nuốt"] --> R3["R3 (6, v2): chậm hơn R4, cách 14<br/>không bị nuốt, ngăn xếp chỉ còn R3"]
    R3 --> R2["R2 (5, v3): cách R3 đúng 1<br/>bị nuốt tại t = 0"]
    R2 --> R1["R1 (1, v4): người dẫn R2 trong [0, 0]: chưa tới<br/>người dẫn R3 trong [0, vô cùng]: đuổi kịp tại t = 2"]
    R1 --> A(["Không bị nuốt: R4, R3, đáp án 2"])
```

Xét một người dẫn `j` trên khoảng `[start, end]`:

```mermaid
flowchart TD
    S["Đỉnh ngăn xếp j, khoảng [start, T[j]]"] --> G{"khoảng cách tại start ≤ distance?"}
    G -- "Có" --> H["i bị nuốt tại start"]
    G -- "Không" --> F{"v_i > v_j và thời điểm đuổi kịp ≤ T[j]?"}
    F -- "Có" --> H2["i bị nuốt tại thời điểm đó"]
    F -- "Không" --> P["bỏ j, start = T[j], xét người dẫn kế"]
    P --> S
    H --> PU["Nếu T[j] = T[i] thì bỏ j; đẩy i vào ngăn xếp"]
    H2 --> PU
```

### Các bước giải

1. Duyệt `i` từ `n - 1` về 0, `start = 0`.
2. Lặp với đỉnh ngăn xếp `j`: kiểm tra khoảng cách tại `start`; nếu không, và `i` nhanh hơn, tính thời điểm đuổi kịp và so với `T[j]`. Nếu bị nuốt: ghi `T[i]`, bỏ `j` nếu `T[j] = T[i]`, dừng. Nếu không: bỏ `j`, `start = T[j]`.
3. Nếu `i` không bao giờ bị nuốt, xóa sạch ngăn xếp (nó che mọi robot phía sau). Đẩy `i`.
4. Đáp án = số robot không bao giờ bị nuốt.

### Độ phức tạp

- **Thời gian:** O(n): mỗi robot vào và ra ngăn xếp tối đa một lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi đối tượng phía sau không ảnh hưởng đối tượng phía trước, hãy xử lý từ phía trước về: mỗi bài toán con trở nên "tĩnh".
- "Người gần nhất còn sống tại thời điểm t" là cấu trúc ngăn xếp đơn điệu theo thời điểm biến mất.
- Bài có sự kiện đồng thời: dùng số học chính xác (phân số) và khoảng đóng ở hai đầu.

### Bài nâng cao gợi ý

- [853. Car Fleet](#p0853): phiên bản có đích cố định và nhập khi đuổi kịp hẳn.
- [1776. Car Fleet II](#p1776): thời điểm va chạm của từng xe, cùng kỹ thuật ngăn xếp từ phải sang.
- [735. Asteroid Collision](#p0735): mô phỏng va chạm bằng ngăn xếp.
- [2211. Count Collisions on a Road](#p2211): đếm va chạm bằng lập luận về hướng chuyển động.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p4054"></a>4054. Count Shadow Pairs I

**Độ khó:** Trung bình · **Tag:** Array, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/count-shadow-pairs-i/) · [Lời giải 4 ngôn ngữ](../../medium/4054-count-shadow-pairs-i/) · **[▶ Xem hoạt hình](../../medium/4054-count-shadow-pairs-i/animation.html)**

### Bài toán hỏi gì

Đếm số cặp chỉ số `i < j` có `nums[i] < nums[j]` mà giữa chúng không có phần tử nào **nhỏ hơn** `nums[i]`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shadowPairs(nums: int[]) → int`

```text
nums = [3, 1, 4, 1, 5]
→ 3

nums = [6, 7, 6, 6, 7]
→ 4

nums = [1, 2, 3, 4]
→ 6
```

### Giải thích ví dụ

Ba cặp hợp lệ, viết theo chỉ số, là `(1, 2)`, `(1, 4)` và `(3, 4)`, đều có số đầu là `1` nên không thể có số nào nhỏ hơn ở giữa. Các cặp bắt đầu từ `3` hay `4` với số lớn hơn ở sau đều bị một số `1` chen giữa nên bị loại.

### Giới hạn

- `3 ≤ n = nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp và quét đoạn giữa: O(n³), hoặc O(n²) nếu duy trì giá trị nhỏ nhất khi kéo `j`. Với n = 10^5 vẫn quá chậm.
- **Cố định đầu trái `i`:** đi dần sang phải từ `i`. Các cặp còn hợp lệ cho tới khi gặp phần tử **đầu tiên nhỏ hơn** `nums[i]`, gọi vị trí đó là `s`. Từ `s` trở đi, mọi đối tác đều bị `s` chặn. Vậy đối tác của `i` nằm gọn trong cửa sổ `(i, s)`.
- **Trong cửa sổ có gì?** Không có gì nhỏ hơn `nums[i]` (đó là định nghĩa của `s`), nên mỗi phần tử hoặc **bằng** hoặc **lớn hơn** `nums[i]`. Số đối tác = độ dài cửa sổ trừ số phần tử bằng `nums[i]` trong cửa sổ.
- `s` chính là bài toán kinh điển **phần tử nhỏ hơn kế tiếp**, giải cho mọi `i` bằng một **ngăn xếp đơn điệu** trong O(n).
- Số phần tử bằng nhau: lưu danh sách chỉ số của từng giá trị (đã tăng dần), tìm kiếm nhị phân xem bao nhiêu chỉ số rơi vào `(i, s)`.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu tìm phần tử nhỏ hơn/lớn hơn kế tiếp ([496. Next Greater Element I](#p0496)).
- Gom chỉ số theo giá trị bằng bảng băm và tìm kiếm nhị phân.

### Ý tưởng và sơ đồ

Ví dụ `nums = [6, 7, 6, 6, 7]`. Không có phần tử nào nhỏ hơn 6 nên cửa sổ của mọi số 6 kéo tới hết mảng; số 7 ở chỉ số 1 bị số 6 ngay sau chặn:

```mermaid
flowchart LR
    I0["i = 0 (6): cửa sổ (0, 5)<br/>4 ô, có 2 số 6 → 2 cặp"] --> I1["i = 1 (7): s = 2<br/>cửa sổ rỗng → 0"]
    I1 --> I2["i = 2 (6): cửa sổ (2, 5)<br/>2 ô, có 1 số 6 → 1"]
    I2 --> I3["i = 3 (6): cửa sổ (3, 5)<br/>1 ô → 1"]
    I3 --> I4["i = 4 (7): rỗng → 0"]
    I4 --> R(["Tổng 4"])
```

Ngăn xếp tìm phần tử nhỏ hơn kế tiếp: chỉ số nằm trong ngăn xếp cho tới khi gặp giá trị **nhỏ hơn hẳn** nó.

```mermaid
flowchart TD
    A["Xét chỉ số i"] --> Q{"đỉnh ngăn xếp có giá trị > nums[i]?"}
    Q -- "Có" --> P["next[đỉnh] = i, bỏ đỉnh"] --> Q
    Q -- "Không" --> PUSH["đẩy i vào ngăn xếp"] --> NXT["sang i + 1"]
```

Chú ý: dùng `>` chặt. Giá trị bằng nhau không chặn nhau (ví dụ cặp `(0, 4)` ở trên vẫn hợp lệ dù giữa có hai số 6).

### Các bước giải

1. Tính `next[i]` (mặc định `n`) bằng ngăn xếp tăng dần.
2. Gom chỉ số theo giá trị.
3. Với mỗi `i`: `eq` = số chỉ số cùng giá trị trong `(i, next[i])` (tìm kiếm nhị phân); cộng `next[i] - i - 1 - eq`.
4. Trả về tổng (64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n), ngăn xếp O(n) và một tìm kiếm nhị phân cho mỗi `i`.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Mẫu **"cố định một đầu, tìm biên chặn"**: điều kiện "không có phần tử nào nhỏ hơn ở giữa" biến thành một cửa sổ kết thúc tại phần tử nhỏ hơn kế tiếp.
- Khi biết mọi phần tử trong cửa sổ đều `≥ x`, đếm phần tử `> x` chỉ cần trừ đi các phần tử bằng `x`.
- Phân biệt so sánh chặt và không chặt trong ngăn xếp đơn điệu; đây là nguồn lỗi phổ biến khi có giá trị trùng.

### Bài nâng cao gợi ý

- [4055. Count Shadow Pairs II](17-sap-xep-heap-chia-de-tri.md#p4055): điều kiện chặn đổi thành "nằm giữa hai giá trị", khó hơn hẳn, cần chia để trị.
- [907. Sum of Subarray Minimums](#p0907): dùng phần tử nhỏ hơn trước/sau để đếm vùng ảnh hưởng của mỗi phần tử.
- [503. Next Greater Element II](#p0503): ngăn xếp đơn điệu trên mảng vòng.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack)
- [456. 132 Pattern](#p0456) (Array, Monotonic Stack, Stack)
- [496. Next Greater Element I](#p0496) (Array, Monotonic Stack, Stack)

---

## <a id="p4103"></a>4103. Remove Elements by Type and Color

**Độ khó:** Trung bình · **Tag:** Array, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-elements-by-type-and-color/) · [Lời giải 4 ngôn ngữ](../../medium/4103-remove-elements-by-type-and-color/) · **[▶ Xem hoạt hình](../../medium/4103-remove-elements-by-type-and-color/animation.html)**

### Bài toán hỏi gì

Mỗi phần tử có một loại và một màu. Một thao tác xóa đúng `groupSize[t]` phần tử **liền nhau** cùng loại `t` và cùng màu; sau đó phần còn lại khép lại. Hỏi có xóa hết được mảng không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canRemoveAll(types: int[], colors: int[], groupSize: int[]) → bool`

```text
types = [0, 1, 1, 0], colors = [5, 3, 3, 5], groupSize = [2, 2]
→ true

types = [0, 1, 0], colors = [9, 9, 9], groupSize = [3, 2]
→ false

types = [2, 0, 1, 2], colors = [7, 5, 4, 7], groupSize = [3, 1, 2]
→ false
```

### Giải thích ví dụ

Hai phần tử ở giữa cùng loại 1, cùng màu 3, và `groupSize[1] = 2` nên xóa được cả hai. Khi mảng khép lại, hai phần tử ở hai đầu đứng cạnh nhau, cùng loại 0 và màu 5, lại đủ nhóm 2 nên xóa nốt. Mảng rỗng, trả về `true`.

### Giới hạn

- `1 ≤ n = types.length = colors.length ≤ 10⁵`
- `1 ≤ m = groupSize.length ≤ 10⁵`
- `0 ≤ types[i] ≤ m - 1`
- `1 ≤ colors[i] ≤ 10⁵`
- `1 ≤ groupSize[t] ≤ n`

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự xóa là tìm kiếm hàm mũ. Câu hỏi đặt ra: **thứ tự xóa có quan trọng không?**
- Coi mỗi cặp (loại, màu) là một "chữ cái". Thao tác là luật viết lại: một khối `g` chữ cái giống nhau liền nhau thì biến mất (`g` phụ thuộc chữ cái).
- **Quan sát then chốt:** hai lần xóa có thể chồng lên nhau chỉ khi chúng cùng một chữ cái, trên một khối dài hơn `g`; khi đó xóa khối nào cũng để lại cùng một chuỗi. Các lần xóa không chồng nhau thì độc lập. Hệ viết lại như vậy là **hợp lưu**: mọi cách xóa đến khi không xóa được nữa đều dẫn tới **cùng một chuỗi cuối**.
- Vậy chỉ cần **một** chiến lược xóa tham lam bất kỳ, rồi xem chuỗi cuối có rỗng không. Chiến lược tự nhiên nhất là ngăn xếp các "khối" (như bài xóa ký tự trùng kề nhau): đẩy từng phần tử vào, khối trên đỉnh vừa đủ `g` thì xóa ngay, khối bên dưới lộ ra và có thể tiếp tục lớn lên khi gặp phần tử cùng loại.

### Kiến thức cần có trước

- Ngăn xếp và bài xóa ký tự trùng kề nhau (xóa từng cặp, xóa từng nhóm k).
- Nén chuỗi thành các khối (giá trị, độ dài).
- Ý tưởng "kết quả không phụ thuộc thứ tự" (bất biến) để biện minh cho tham lam.

### Ý tưởng và sơ đồ

Ví dụ 1: loại `[0,1,1,0]`, màu `[5,3,3,5]`, kích thước nhóm `[2,2]`:

```mermaid
flowchart LR
    S0["Ngăn xếp rỗng"] --> S1["+(0,5): [(0,5)×1]"]
    S1 --> S2["+(1,3): [(0,5)×1, (1,3)×1]"]
    S2 --> S3["+(1,3): (1,3)×2 = nhóm 2<br/>→ xóa, còn [(0,5)×1]"]
    S3 --> S4["+(0,5): (0,5)×2 = nhóm 2<br/>→ xóa, rỗng"]
    S4 --> R(["true"])
```

Xử lý một phần tử:

```mermaid
flowchart TD
    E["Phần tử (t, màu)"] --> Q{"Đỉnh ngăn xếp cùng (t, màu)?"}
    Q -- "Có" --> INC["Tăng độ dài khối đỉnh"]
    Q -- "Không" --> PUSH["Đẩy khối mới độ dài 1"]
    INC --> F{"Độ dài = groupSize[t]?"}
    PUSH --> F
    F -- "Có" --> POP["Xóa khối đỉnh"]
    F -- "Không" --> NEXT["Phần tử tiếp theo"]
    POP --> NEXT
```

Một điểm dễ sai: khối dài hơn `g` không bao giờ xuất hiện trên ngăn xếp, vì ta xóa ngay khi độ dài chạm `g`. Điều này đúng với tính hợp lưu: xóa sớm hay muộn đều cho cùng kết quả.

### Các bước giải

1. Dùng ngăn xếp các khối `(loại, màu, độ dài)`.
2. Với mỗi phần tử, nếu khối đỉnh cùng loại và màu thì tăng độ dài, ngược lại đẩy khối mới độ dài 1.
3. Nếu độ dài khối đỉnh bằng `groupSize[loại]` thì lấy khối đó ra.
4. Trả về `true` khi ngăn xếp rỗng ở cuối.

### Độ phức tạp

- **Thời gian:** O(n): mỗi phần tử được đẩy và lấy ra tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Khi các thao tác "xóa cục bộ" không xung đột (hợp lưu), kết quả cuối là duy nhất và **một** chiến lược tham lam bất kỳ là đủ.
- Ngăn xếp các khối là công cụ chuẩn cho bài "xóa nhóm liền nhau rồi khép lại".
- Khóa so sánh ở đây là **cặp** (loại, màu): hai phần tử cùng màu khác loại không gộp được.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](#p1047): phiên bản xóa từng cặp.
- [1209. Remove All Adjacent Duplicates in String II](#p1209): xóa nhóm k ký tự bằng ngăn xếp khối, gần nhất với bài này.
- [488. Zuma Game](14-do-thi-bfs-dfs.md#p0488): khi được chèn thêm phần tử, thứ tự lại quan trọng và cần tìm kiếm.
- [546. Remove Boxes](10-quy-hoach-dong.md#p0546): xóa nhóm có tính điểm, cần quy hoạch động khoảng.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Stack)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Stack)
- [150. Evaluate Reverse Polish Notation](#p0150) (Array, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Stack)
- [456. 132 Pattern](#p0456) (Array, Stack)

---

## <a id="p4151"></a>4151. Sum of Subarray Extremum Ratios IV

**Độ khó:** Khó · **Tag:** Array, Math, Monotonic Stack, Union Find · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iv/) · [Lời giải 4 ngôn ngữ](../../hard/4151-sum-of-subarray-extremum-ratios-iv/) · **[▶ Xem hoạt hình](../../hard/4151-sum-of-subarray-extremum-ratios-iv/animation.html)**

### Bài toán hỏi gì

Mảng gồm các giá trị **phân biệt** (tới `10^5`). Với mỗi mảng con, lấy phần nguyên của max chia min; tính tổng trên mọi mảng con.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `extremumRatioSum(nums: int[]) → int`

```text
nums = [2, 5, 3]
→ 8

nums = [2, 10]
→ 7

nums = [1]
→ 1
```

### Giải thích ví dụ

Ba mảng con một phần tử cho tổng 3. `[2, 5]` cho phần nguyên của `5 / 2` là 2, `[5, 3]` cho phần nguyên của `5 / 3` là 1, cả mảng cho phần nguyên của `5 / 2` là 2. Tổng là `3 + 2 + 1 + 2 = 8`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`
- Các số nguyên trong `nums` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** O(n²) mảng con, không khả thi.
- **Chia để trị như bản II?** Khối giữa cần `Σ floor(RM[r] / Lm)`, không có tổng tiền tố cho phép chia làm tròn với mẫu thay đổi. Hướng này bế tắc.
- **Đóng góp theo phần tử nhỏ nhất:** giá trị phân biệt nên mỗi mảng con có đúng một vị trí min. Với ngăn xếp đơn điệu, phần tử `v = nums[i]` là min của mọi `[l, r]` với `L[i] < l ≤ i ≤ r < R[i]` (`L`, `R` là phần tử nhỏ hơn gần nhất hai bên).
- **Biến phép chia làm tròn thành phép đếm:** `floor(mx / v) = số k ≥ 1 sao cho mx ≥ k·v`. Đổi thứ tự tổng: với mỗi ngưỡng `T = k·v`, đếm số mảng con của `i` có max `≥ T`. Phần bù (max `< T`) dễ đếm: tìm vị trí gần nhất hai bên có giá trị `≥ T`, gọi `a`, `b` (kẹp trong `L[i]`, `R[i]`), có `(i - a)(b - i)` mảng con toàn giá trị nhỏ hơn `T`.
- **Vì sao không quá nhiều ngưỡng?** `k` chỉ chạy tới khi `k·v` vượt max của cửa sổ `(L[i], R[i])`, tức nhiều nhất `10^5 / v` lần. Giá trị phân biệt nên tổng là chuỗi điều hoà: khoảng `10^5 · ln(10^5) ≈ 1,2·10^6` truy vấn.
- **Trả lời truy vấn "gần nhất có giá trị ≥ T" thật nhanh:** xử lý ngoại tuyến theo `T` tăng dần. Tại ngưỡng `T`, mọi vị trí có giá trị `< T` coi như bị xoá; vị trí còn lại gần nhất chính là đáp án. Xoá dần và tìm phần tử chưa xoá gần nhất là việc của **DSU "nhảy qua phần tử đã xoá"**, gần như O(1).

### Kiến thức cần có trước

- Ngăn xếp đơn điệu tìm phần tử nhỏ hơn gần nhất: [907. Sum of Subarray Minimums](#p0907).
- Sparse table cho truy vấn max đoạn O(1).
- Chuỗi điều hoà `Σ N/v ≈ N ln N`.
- DSU dùng để "nhảy tới phần tử chưa bị xoá kế tiếp".

### Ý tưởng và sơ đồ

Với `nums = [2, 5, 3]`, xét `v = 2` tại `i = 0`: cửa sổ là toàn mảng, có 3 mảng con `[2]`, `[2,5]`, `[2,5,3]`, max của cửa sổ là 5 nên `k` chạy 1, 2:

```mermaid
flowchart LR
    K1["k=1, T=2<br/>mọi 3 mảng con đều đạt<br/>+3"] --> K2["k=2, T=4<br/>chỉ [2] có max < 4<br/>+3 - 1 = 2"]
    K2 --> K3["k=3, T=6 vượt max 5<br/>dừng"]
    K3 --> S(["Đóng góp của 2: 5"])
```

Hai phần tử còn lại: `5` đóng góp 1 (`[5]`), `3` có cửa sổ `[5, 3]` và `[3]`: `k = 1` cho 2. Tổng `5 + 1 + 2 = 8`.

Luồng xử lý ngoại tuyến:

```mermaid
flowchart TD
    PRE["Ngăn xếp đơn điệu: L, R<br/>sparse table: max cửa sổ"] --> BK["Với mỗi i: cộng (i-L)(R-i)<br/>đưa i vào giỏ T = 2v, 3v, ... ≤ max cửa sổ"]
    BK --> TL["T = 2, 3, ..., maxV"]
    TL --> DEL["Xoá vị trí của giá trị T-1 khỏi hai DSU"]
    DEL --> QRY["Với i trong giỏ T: a = gần nhất bên trái còn lại,<br/>b = gần nhất bên phải còn lại"]
    QRY --> ADD["cộng (i-L)(R-i) - (i-a)(b-i)"]
    ADD --> TL
```

### Các bước giải

1. Ngăn xếp đơn điệu tính `L[i]`, `R[i]`; sparse table cho max đoạn; mảng `pos[giá trị]`.
2. Với mỗi `i`: cộng `(i - L[i])(R[i] - i)` (ứng với `k = 1`) và đưa `i` vào giỏ của từng ngưỡng `T = 2v, 3v, ...` không vượt max cửa sổ.
3. Duyệt `T` từ 2 tới max: xoá `pos[T - 1]` khỏi DSU trái và DSU phải.
4. Với mỗi `i` trong giỏ `T`: tìm `a`, `b` qua DSU (kẹp bởi `L[i]`, `R[i]`), cộng `(i - L[i])(R[i] - i) - (i - a)(b - i)`.

### Độ phức tạp

- **Thời gian:** O(n log n + V log V · α(n)), với `V = max(nums)`; phần thứ hai đến từ chuỗi điều hoà.
- **Bộ nhớ:** O(n log n + V log V) cho sparse table và các giỏ truy vấn.

### Sau bài này bạn nên biết

- Mẹo **`floor(x / y) = số k ≥ 1 với x ≥ k·y`** biến phép chia làm tròn thành tổng các câu hỏi ngưỡng.
- Giá trị **phân biệt** + bước nhảy theo bội số → tổng điều hoà, một cận rất hay gặp.
- Truy vấn "phần tử gần nhất ≥ T" với T tăng dần = xoá dần + DSU nhảy; xử lý ngoại tuyến thường đơn giản hơn cấu trúc trực tuyến.
- Đáp án có thể tới khoảng 10^14, cần số 64 bit.

### Bài nâng cao gợi ý

- [4147. Sum of Subarray Extremum Ratios II](17-sap-xep-heap-chia-de-tri.md#p4147): cùng đại lượng nhưng chia số thực, giải bằng chia để trị.
- [907. Sum of Subarray Minimums](#p0907): nền tảng của kỹ thuật đóng góp theo min.
- [1856. Maximum Subarray Min-Product](#p1856): lại là "mỗi phần tử làm min của cửa sổ của nó", kết hợp tổng tiền tố.
- [2281. Sum of Total Strength of Wizards](#p2281): đóng góp theo min ở mức khó, cần tổng tiền tố bậc hai.

### Bài liên quan (cùng tag)

- [1776. Car Fleet II](#p1776) (Array, Math, Monotonic Stack)
- [2818. Apply Operations to Maximize Score](#p2818) (Array, Math, Monotonic Stack)
- [3430. Maximum and Minimum Sums of at Most Size K Subarrays](#p3430) (Array, Math, Monotonic Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
